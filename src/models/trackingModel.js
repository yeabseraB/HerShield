import { hashReferenceCode } from '../utils/referenceCode.js';

// Used by tracking AND consent endpoints to turn a code into a request row.
export async function findRequestByReferenceCode(db, code) {
  const [rows] = await db.execute(
    `SELECT id, status, created_at FROM assistance_requests WHERE reference_code_hash = ?`,
    [hashReferenceCode(code)]
  );
  return rows[0] || null;
}

export async function findLatestReferral(db, requestId) {
  const [rows] = await db.execute(
    `SELECT id, status, created_at, updated_at FROM referrals
     WHERE assistance_request_id = ? ORDER BY created_at DESC LIMIT 1`,
    [requestId]
  );
  return rows[0] || null;
}

// Only status + timestamp. update_note is deliberately NOT selected.
export async function listPublicUpdates(db, referralId) {
  const [rows] = await db.execute(
    `SELECT status, created_at FROM referral_updates
     WHERE referral_id = ? ORDER BY created_at ASC`,
    [referralId]
  );
  return rows;
}
