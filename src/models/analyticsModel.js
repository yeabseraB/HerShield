// Aggregate queries only. No query here ever selects description, contact info or reference codes.
import { matchRegion } from '../config/regions.js';
import { suppressSmallGroups } from '../utils/privacy.js';

const one = async (db, sql, params = []) => {
  const [rows] = await db.execute(sql, params);
  return rows[0];
};

export async function getOverview(db) {
  const [total, pending, active, completed, providers, response] = await Promise.all([
    one(db, `SELECT COUNT(*) AS n FROM assistance_requests`),
    one(db, `SELECT COUNT(*) AS n FROM assistance_requests WHERE status = 'submitted'`),
    one(db, `SELECT COUNT(*) AS n FROM referrals WHERE status IN ('pending','accepted','in_progress')`),
    one(db, `SELECT COUNT(*) AS n FROM referrals WHERE status = 'completed'`),
    one(db, `SELECT COUNT(*) AS n FROM providers WHERE verification_status = 'verified'`),
    // Response time = referral created -> first 'accepted' or 'declined' update
    one(db, `
      SELECT AVG(TIMESTAMPDIFF(MINUTE, r.created_at, u.first_response)) AS minutes
      FROM referrals r
      JOIN (SELECT referral_id, MIN(created_at) AS first_response
            FROM referral_updates WHERE status IN ('accepted','declined')
            GROUP BY referral_id) u ON u.referral_id = r.id`),
  ]);
  return {
    total_requests: Number(total.n),
    pending_requests: Number(pending.n),
    active_referrals: Number(active.n),
    completed_referrals: Number(completed.n),
    registered_providers: Number(providers.n),
    avg_referral_response_hours:
      response.minutes === null ? null : Math.round((Number(response.minutes) / 60) * 10) / 10,
  };
}

// Column names are a fixed whitelist (never user input), so inlining them is safe.
const GROUPABLE = { support_category: 'support_category', urgency: 'urgency', preferred_language: 'preferred_language' };

async function groupRequests(db, key) {
  const col = GROUPABLE[key];
  const [rows] = await db.execute(
    `SELECT COALESCE(${col}, 'unknown') AS label, COUNT(*) AS count
     FROM assistance_requests GROUP BY label ORDER BY count DESC`
  );
  return suppressSmallGroups(rows);
}

async function referralOutcomes(db) {
  const [rows] = await db.execute(
    `SELECT status AS label, COUNT(*) AS count FROM referrals GROUP BY status ORDER BY count DESC`
  );
  return suppressSmallGroups(rows);
}

async function requestsOverTime(db, days, granularity) {
  const bucket = granularity === 'week'
    ? `DATE_SUB(DATE(created_at), INTERVAL WEEKDAY(created_at) DAY)` // Monday of that week
    : `DATE(created_at)`;
  const [rows] = await db.execute(
    `SELECT DATE_FORMAT(${bucket}, '%Y-%m-%d') AS label, COUNT(*) AS count
     FROM assistance_requests
     WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL ? DAY)
     GROUP BY label ORDER BY label ASC`,
    [days]
  );
  return suppressSmallGroups(rows);
}

export async function getDistribution(db, { days, granularity }) {
  const [by_category, by_urgency, by_language, referral_outcomes, over_time] = await Promise.all([
    groupRequests(db, 'support_category'),
    groupRequests(db, 'urgency'),
    groupRequests(db, 'preferred_language'),
    referralOutcomes(db),
    requestsOverTime(db, days, granularity),
  ]);
  return { by_category, by_urgency, by_language, referral_outcomes, over_time };
}

// Region-level only. Free-text locations are mapped to a region; anything else is "Other/Unspecified".
export async function getGeographic(db) {
  const [rows] = await db.execute(
    `SELECT optional_location AS loc, COUNT(*) AS count FROM assistance_requests GROUP BY optional_location`
  );
  const totals = new Map();
  for (const r of rows) {
    const region = matchRegion(r.loc);
    const key = region ? region.name : 'Other / unspecified';
    const cur = totals.get(key) || { label: key, count: 0, lat: region?.lat ?? null, lng: region?.lng ?? null };
    cur.count += Number(r.count);
    totals.set(key, cur);
  }
  return suppressSmallGroups([...totals.values()].sort((a, b) => b.count - a.count));
}
