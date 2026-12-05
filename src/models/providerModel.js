import crypto from 'crypto';

const SELECT_PROVIDER = `
  SELECT p.id, p.organization_id, o.name, o.organization_type, o.address,
         p.service_category, p.description, p.latitude, p.longitude, p.phone,
         p.availability, p.verification_status, p.created_at, p.updated_at
  FROM providers p
  JOIN organizations o ON o.id = p.organization_id`;

export async function createOrganization(db, { name, organization_type, address }) {
  const id = crypto.randomUUID();
  await db.execute(
    `INSERT INTO organizations (id, name, organization_type, address) VALUES (?, ?, ?, ?)`,
    [id, name.trim(), organization_type.trim(), address ? address.trim() : null]
  );
  return id;
}

export async function organizationExists(db, id) {
  const [rows] = await db.execute(`SELECT 1 FROM organizations WHERE id = ?`, [id]);
  return rows.length > 0;
}

export async function insertProvider(db, p) {
  const id = crypto.randomUUID();
  await db.execute(
    `INSERT INTO providers
       (id, organization_id, service_category, description, latitude, longitude, phone, availability)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, p.organization_id, p.service_category, p.description.trim(),
     Number(p.latitude), Number(p.longitude), p.phone.trim(), p.availability || 'available']
  );
  return id;
}

export async function findProviderById(db, id) {
  const [rows] = await db.execute(`${SELECT_PROVIDER} WHERE p.id = ?`, [id]);
  return rows[0] || null;
}

// Public directory: verified providers only.
export async function listVerifiedProviders(db, { category } = {}) {
  let sql = `${SELECT_PROVIDER} WHERE p.verification_status = 'verified'`;
  const params = [];
  if (category) { sql += ` AND p.service_category = ?`; params.push(category); }
  sql += ` ORDER BY o.name ASC LIMIT 200`;
  const [rows] = await db.execute(sql, params);
  return rows;
}

// Admin view: any verification status.
export async function listAllProviders(db, { category, verification_status } = {}) {
  let sql = `${SELECT_PROVIDER} WHERE 1 = 1`;
  const params = [];
  if (category) { sql += ` AND p.service_category = ?`; params.push(category); }
  if (verification_status) { sql += ` AND p.verification_status = ?`; params.push(verification_status); }
  sql += ` ORDER BY p.created_at DESC LIMIT 200`;
  const [rows] = await db.execute(sql, params);
  return rows;
}

// Whitelist of columns that may be edited. Prevents SQL injection via column names.
const UPDATABLE = ['service_category', 'description', 'latitude', 'longitude', 'phone', 'availability'];

export async function updateProvider(db, id, fields) {
  const sets = [];
  const params = [];
  for (const key of UPDATABLE) {
    if (fields[key] !== undefined) {
      sets.push(`${key} = ?`);
      params.push(typeof fields[key] === 'string' ? fields[key].trim() : fields[key]);
    }
  }
  if (sets.length === 0) return 0;
  params.push(id);
  const [r] = await db.execute(`UPDATE providers SET ${sets.join(', ')} WHERE id = ?`, params);
  return r.affectedRows;
}

export async function setVerificationStatus(db, id, status) {
  const [r] = await db.execute(
    `UPDATE providers SET verification_status = ? WHERE id = ?`, [status, id]
  );
  return r.affectedRows;
}
