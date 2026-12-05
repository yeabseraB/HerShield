import { pool } from '../config/db.js';
import { SERVICE_CATEGORIES, AVAILABILITY } from '../config/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { assertValid, isOneOf, isLatitude, isLongitude } from '../utils/validators.js';
import { searchVerifiedProviders } from '../models/locationModel.js';

function checkFilters(q, errors) {
  if (q.category !== undefined && !isOneOf(q.category, SERVICE_CATEGORIES))
    errors.category = `Must be one of: ${SERVICE_CATEGORIES.join(', ')}`;
  if (q.availability !== undefined && !isOneOf(q.availability, AVAILABILITY))
    errors.availability = `Must be one of: ${AVAILABILITY.join(', ')}`;
}

// GET /api/locations/providers?lat=9.03&lng=38.74&radius_km=25&category=legal
export const nearbyProviders = asyncHandler(async (req, res) => {
  const q = req.query;
  const errors = {};
  if (!isLatitude(q.lat)) errors.lat = 'Required, between -90 and 90';
  if (!isLongitude(q.lng)) errors.lng = 'Required, between -180 and 180';
  const radius = q.radius_km === undefined ? 25 : Number(q.radius_km);
  if (!(radius > 0 && radius <= 500)) errors.radius_km = 'Must be between 1 and 500';
  checkFilters(q, errors);
  assertValid(errors);

  const data = await searchVerifiedProviders(pool, {
    lat: Number(q.lat), lng: Number(q.lng), radiusKm: radius,
    categories: q.category ? [q.category] : null, availability: q.availability || null,
    limit: q.limit,
  });
  res.json({ success: true, count: data.length, radius_km: radius, data });
});

// GET /api/locations/map  ->  GeoJSON FeatureCollection for Leaflet
export const mapData = asyncHandler(async (req, res) => {
  const q = req.query;
  const errors = {};
  checkFilters(q, errors);

  // Optional visible-map box: all four edges or none
  let bbox = null;
  const edges = ['north', 'south', 'east', 'west'];
  if (edges.some((e) => q[e] !== undefined)) {
    for (const e of edges) {
      const ok = e === 'north' || e === 'south' ? isLatitude(q[e]) : isLongitude(q[e]);
      if (!ok) errors[e] = 'Provide all of north, south, east, west as valid coordinates';
    }
    if (Object.keys(errors).length === 0) {
      bbox = { north: Number(q.north), south: Number(q.south), east: Number(q.east), west: Number(q.west) };
    }
  }
  assertValid(errors);

  const providers = await searchVerifiedProviders(pool, {
    categories: q.category ? [q.category] : null, availability: q.availability || null, bbox, limit: 200,
  });

  res.json({
    type: 'FeatureCollection',
    features: providers.map((p) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [p.longitude, p.latitude] }, // GeoJSON order is [lng, lat]
      properties: {
        id: p.id, name: p.name, service_category: p.service_category, phone: p.phone,
        availability: p.availability, address: p.address, organization_type: p.organization_type,
        is_demo: p.is_demo, // frontend should label demo data clearly
      },
    })),
  });
});
