import crypto from 'crypto';
import { REQUEST_STATUS_FOR_REFERRAL } from '../config/constants.js';

export async function insertReferral(db, { requestId, providerId, assignedBy }) {
  const id = crypto.randomUUID();
  await db.execute(
    `INSERT INTO referrals (id, assistance_request_id, provider_id, assigned_by, status)
     VALUES (?, ?, ?, ?, 'pending')`,
    [id, requestId, providerId, assignedBy]
  );
  return id;
}

export async function insertUpdate(db, { referralId, status, note = null, updatedBy = null }) {
  await db.execute(
    `INSERT INTO referral_updates (id, referral_id, status, update_note, updated_by)
     VALUES (?, ?, ?, ?, ?)`,
    [crypto.randomUUID(), referralId, status, note, updatedBy]
  );
}

export async function syncRequestStatus(db, requestId, referralStatus) {
  await db.execute(
    `UPDATE assistance_requests SET status = ? WHERE id = ?`,
    [REQUEST_STATUS_FOR_REFERRAL[referralStatus], requestId]
  );
}

export async function findRequestById(db, id) {
  const [rows] = await db.execute(
    `SELECT id, status FROM assistance_requests WHERE id = ?`, [id]
  );
  return rows[0] || null;
}

export async function hasOpenReferral(db, requestId, providerId) {
  const [rows] = await db.execute(
    `SELECT 1 FROM referrals
     WHERE assistance_request_id = ? AND provider_id = ?
       AND status IN ('pending','accepted','in_progress') LIMIT 1`,
    [requestId, providerId]
  );
  return rows.length > 0;
}

// Compare-and-set: only changes the row if it is still in the status we expect.
export async function changeStatus(db, id, fromStatus, toStatus) {
  const [r] = await db.execute(
    `UPDATE referrals SET status = ? WHERE id = ? AND status = ?`,
    [toStatus, id, fromStatus]
  );
  return r.affectedRows;
}

// Lightweight row used for permission + transition checks.
export async function findReferralBasic(db, id) {
  const [rows] = await db.execute(
    `SELECT r.id, r.status, r.assistance_request_id, p.organization_id AS provider_org_id
     FROM referrals r JOIN providers p ON p.id = r.provider_id
     WHERE r.id = ?`,
    [id]
  );
  return rows[0] || null;
}

// orgScope = organization_id for provider users, null for admins (see everything).
export async function listReferrals(db, { orgScope, status }) {
  let sql = `
    SELECT r.id, r.assistance_request_id, r.provider_id, r.status, r.created_at, r.updated_at,
           o.name AS provider_name, p.service_category,
           ar.support_category, ar.urgency, ar.preferred_language
    FROM referrals r
    JOIN providers p ON p.id = r.provider_id
    JOIN organizations o ON o.id = p.organization_id
    JOIN assistance_requests ar ON ar.id = r.assistance_request_id
    WHERE 1 = 1`;
  const params = [];
  if (orgScope) { sql += ` AND p.organization_id = ?`; params.push(orgScope); }
  if (status) { sql += ` AND r.status = ?`; params.push(status); }
  sql += ` ORDER BY r.created_at DESC LIMIT 200`;
  const [rows] = await db.execute(sql, params);
  return rows;
}

export async function getReferralDetail(db, id) {
  const [rows] = await db.execute(
    `SELECT r.id, r.assistance_request_id, r.provider_id, r.status, r.created_at, r.updated_at,
            o.name AS provider_name, p.service_category, p.organization_id AS provider_org_id,
            ar.support_category, ar.urgency, ar.preferred_language, ar.description
     FROM referrals r
     JOIN providers p ON p.id = r.provider_id
     JOIN organizations o ON o.id = p.organization_id
     JOIN assistance_requests ar ON ar.id = r.assistance_request_id
     WHERE r.id = ?`,
    [id]
  );
  return rows[0] || null;
}

export async function listUpdates(db, referralId) {
  const [rows] = await db.execute(
    `SELECT status, update_note, updated_by, created_at
     FROM referral_updates WHERE referral_id = ? ORDER BY created_at ASC`,
    [referralId]
  );
  return rows;
}

// Called when a survivor withdraws referral consent: stop all open referrals.
export async function cancelOpenReferralsForRequest(db, requestId, note) {
  const [rows] = await db.execute(
    `SELECT id FROM referrals
     WHERE assistance_request_id = ? AND status IN ('pending','accepted','in_progress')`,
    [requestId]
  );
  for (const r of rows) {
    await db.execute(`UPDATE referrals SET status = 'cancelled' WHERE id = ?`, [r.id]);
    await insertUpdate(db, { referralId: r.id, status: 'cancelled', note, updatedBy: null });
  }
  if (rows.length > 0) await syncRequestStatus(db, requestId, 'cancelled');
  return rows.length;
}
