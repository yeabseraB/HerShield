import { pool } from '../config/db.js';
import { ONE_STOP_CENTER_TYPE } from '../config/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { assertValid, isLatitude, isLongitude } from '../utils/validators.js';
import { searchVerifiedProviders } from '../models/locationModel.js';

function readPoint(q) {
  if (q.lat === undefined && q.lng === undefined) return { lat: null, lng: null };
  const errors = {};
  if (!isLatitude(q.lat)) errors.lat = 'Between -90 and 90';
  if (!isLongitude(q.lng)) errors.lng = 'Between -180 and 180';
  assertValid(errors);
  return { lat: Number(q.lat), lng: Number(q.lng) };
}

// GET /api/directory/one-stop-centers  (one entry per center, with all services it offers)
export const oneStopCenters = asyncHandler(async (req, res) => {
  const { lat, lng } = readPoint(req.query);
  const rows = await searchVerifiedProviders(pool, { lat, lng, organizationType: ONE_STOP_CENTER_TYPE, limit: 200 });

  const centers = new Map(); // keeps distance order because rows are already sorted
  for (const r of rows) {
    if (!centers.has(r.organization_id)) {
      centers.set(r.organization_id, {
        organization_id: r.organization_id, name: r.name, address: r.address,
        latitude: r.latitude, longitude: r.longitude, distance_km: r.distance_km,
        is_demo: r.is_demo, services: [],
      });
    }
    centers.get(r.organization_id).services.push({
      provider_id: r.id, service_category: r.service_category, description: r.description,
      phone: r.phone, availability: r.availability,
    });
  }
  const data = [...centers.values()];
  res.json({ success: true, count: data.length, data });
});

// GET /api/directory/legal
export const legalServices = asyncHandler(async (req, res) => {
  const { lat, lng } = readPoint(req.query);
  const data = await searchVerifiedProviders(pool, { lat, lng, categories: ['legal'], limit: req.query.limit || 100 });
  res.json({ success: true, count: data.length, data });
});
