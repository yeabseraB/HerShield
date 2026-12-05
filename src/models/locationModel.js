// Provider search with distance. Raw SQL only; filtering rules live in controllers.

// Haversine distance in km. LEAST/GREATEST guard against rounding errors that push ACOS out of range.
const DISTANCE_SQL = `(6371 * ACOS(LEAST(1, GREATEST(-1,
  COS(RADIANS(?)) * COS(RADIANS(p.latitude)) * COS(RADIANS(p.longitude) - RADIANS(?))
  + SIN(RADIANS(?)) * SIN(RADIANS(p.latitude))))))`;

function toProvider(row) {
  return {
    id: row.id,
    organization_id: row.organization_id,
    name: row.name,
    organization_type: row.organization_type,
    address: row.address,
    service_category: row.service_category,
    description: row.description,
    phone: row.phone,
    availability: row.availability,
    latitude: Number(row.latitude),
    longitude: Number(row.longitude),
    distance_km: row.distance_km === null || row.distance_km === undefined
      ? null : Math.round(Number(row.distance_km) * 10) / 10,
    is_demo: String(row.name).startsWith('DEMO'),
  };
}

/**
 * Verified providers, optionally ranked by distance from a point.
 * The survivor's coordinates are used for this query only. They are never stored or logged.
 */
export async function searchVerifiedProviders(db, opts = {}) {
  const {
    lat = null, lng = null, radiusKm = null, categories = null, availability = null,
    organizationType = null, excludeUnavailable = false, bbox = null, limit = 50,
  } = opts;
  const hasPoint = lat !== null && lng !== null;

  const params = [];
  let sql = `
    SELECT p.id, p.organization_id, o.name, o.organization_type, o.address,
           p.service_category, p.description, p.phone, p.availability,
           p.latitude, p.longitude,
           ${hasPoint ? DISTANCE_SQL : 'NULL'} AS distance_km
    FROM providers p
    JOIN organizations o ON o.id = p.organization_id
    WHERE p.verification_status = 'verified'`;
  if (hasPoint) params.push(lat, lng, lat);

  if (categories && categories.length) {
    sql += ` AND p.service_category IN (${categories.map(() => '?').join(',')})`;
    params.push(...categories);
  }
  if (availability) { sql += ` AND p.availability = ?`; params.push(availability); }
  if (excludeUnavailable) sql += ` AND p.availability <> 'unavailable'`;
  if (organizationType) { sql += ` AND o.organization_type = ?`; params.push(organizationType); }
  if (bbox) {
    sql += ` AND p.latitude BETWEEN ? AND ? AND p.longitude BETWEEN ? AND ?`;
    params.push(bbox.south, bbox.north, bbox.west, bbox.east);
  }
  if (hasPoint && radiusKm) { sql += ` HAVING distance_km <= ?`; params.push(radiusKm); }

  sql += hasPoint ? ` ORDER BY distance_km ASC` : ` ORDER BY o.name ASC`;
  sql += ` LIMIT ${Math.min(Math.max(parseInt(limit, 10) || 50, 1), 200)}`; // validated integer, safe to inline

  const [rows] = await db.execute(sql, params);
  return rows.map(toProvider);
}
