import crypto from 'crypto';

// db can be the pool or a transaction connection. userId is null for public/survivor actions.
export async function logAudit(db, { userId = null, action, resourceType, resourceId = null }) {
  await db.execute(
    `INSERT INTO audit_logs (id, user_id, action, resource_type, resource_id)
     VALUES (?, ?, ?, ?, ?)`,
    [crypto.randomUUID(), userId, action, resourceType, resourceId]
  );
}
