import crypto from 'crypto';

// Record a granted consent. Idempotent: if an active grant already exists, reuse it.
export async function grantConsent(db, requestId, type) {
  if (await hasActiveConsent(db, requestId, type)) return { created: false };
  await db.execute(
    `INSERT INTO consents (id, assistance_request_id, consent_type, granted)
     VALUES (?, ?, ?, 1)`,
    [crypto.randomUUID(), requestId, type]
  );
  return { created: true };
}

// Consent verification: granted AND not revoked.
export async function hasActiveConsent(db, requestId, type) {
  const [rows] = await db.execute(
    `SELECT 1 FROM consents
     WHERE assistance_request_id = ? AND consent_type = ?
       AND granted = 1 AND revoked_at IS NULL
     LIMIT 1`,
    [requestId, type]
  );
  return rows.length > 0;
}

// Consent withdrawal: we keep the row (audit trail) and stamp revoked_at.
export async function revokeConsent(db, requestId, type) {
  const [result] = await db.execute(
    `UPDATE consents SET revoked_at = NOW()
     WHERE assistance_request_id = ? AND consent_type = ?
       AND granted = 1 AND revoked_at IS NULL`,
    [requestId, type]
  );
  return result.affectedRows;
}

export async function listConsents(db, requestId) {
  const [rows] = await db.execute(
    `SELECT id, consent_type, granted, created_at, revoked_at
     FROM consents WHERE assistance_request_id = ? ORDER BY created_at ASC`,
    [requestId]
  );
  return rows;
}
