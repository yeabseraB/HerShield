import { pool, withTransaction } from '../config/db.js';
import {
  SERVICE_CATEGORIES, VERIFICATION_STATUSES, AVAILABILITY,
} from '../config/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/errors.js';
import {
  assertValid, isString, isOneOf, isUuid, isPhone, isLatitude, isLongitude,
} from '../utils/validators.js';
import { logAudit } from '../utils/audit.js';
import * as providers from '../models/providerModel.js';

function validateProviderFields(b, partial) {
  const e = {};
  const check = (key) => !partial || b[key] !== undefined;

  if (check('service_category') && !isOneOf(b.service_category, SERVICE_CATEGORIES))
    e.service_category = `Must be one of: ${SERVICE_CATEGORIES.join(', ')}`;
  if (check('description') && !isString(b.description, 10, 1000))
    e.description = 'Required, 10-1000 characters';
  if (check('latitude') && !isLatitude(b.latitude)) e.latitude = 'Must be between -90 and 90';
  if (check('longitude') && !isLongitude(b.longitude)) e.longitude = 'Must be between -180 and 180';
  if (check('phone') && !isPhone(b.phone)) e.phone = 'Invalid phone number';
  if (b.availability !== undefined && !isOneOf(b.availability, AVAILABILITY))
    e.availability = `Must be one of: ${AVAILABILITY.join(', ')}`;
  return e;
}

// POST /api/providers (admin): register a provider (starts as 'pending')
export const registerProvider = asyncHandler(async (req, res) => {
  const b = req.body || {};
  const errors = validateProviderFields(b, false);

  if (b.organization_id !== undefined) {
    if (!isUuid(b.organization_id)) errors.organization_id = 'Invalid organization id';
  } else {
    const o = b.organization || {};
    if (!isString(o.name, 2, 150)) errors['organization.name'] = 'Required, 2-150 characters';
    if (!isString(o.organization_type, 2, 100)) errors['organization.organization_type'] = 'Required';
    if (o.address !== undefined && !isString(o.address, 0, 255)) errors['organization.address'] = 'Too long';
  }
  assertValid(errors);

  const id = await withTransaction(async (conn) => {
    let orgId = b.organization_id;
    if (orgId) {
      if (!(await providers.organizationExists(conn, orgId))) {
        throw new HttpError(404, 'Organization not found');
      }
    } else {
      orgId = await providers.createOrganization(conn, b.organization);
    }
    const providerId = await providers.insertProvider(conn, { ...b, organization_id: orgId });
    await logAudit(conn, { userId: req.user.id, action: 'provider.registered', resourceType: 'provider', resourceId: providerId });
    return providerId;
  });

  const data = await providers.findProviderById(pool, id);
  res.status(201).json({ success: true, data });
});

// GET /api/providers (public): verified providers only
export const listPublicProviders = asyncHandler(async (req, res) => {
  const { category } = req.query;
  if (category && !isOneOf(category, SERVICE_CATEGORIES)) throw new HttpError(400, 'Invalid category');
  const data = await providers.listVerifiedProviders(pool, { category });
  res.json({ success: true, data });
});

// GET /api/providers/admin/all (admin): every provider, any status
export const listAdminProviders = asyncHandler(async (req, res) => {
  const { category, verification_status } = req.query;
  if (category && !isOneOf(category, SERVICE_CATEGORIES)) throw new HttpError(400, 'Invalid category');
  if (verification_status && !isOneOf(verification_status, VERIFICATION_STATUSES))
    throw new HttpError(400, 'Invalid verification_status');
  const data = await providers.listAllProviders(pool, { category, verification_status });
  res.json({ success: true, data });
});

// GET /api/providers/:id (public, but unverified providers are hidden)
export const getProvider = asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) throw new HttpError(400, 'Invalid provider id');
  const p = await providers.findProviderById(pool, req.params.id);
  if (!p || p.verification_status !== 'verified') throw new HttpError(404, 'Provider not found');
  res.json({ success: true, data: p });
});

// PATCH /api/providers/:id (admin): edit details
export const updateProviderDetails = asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) throw new HttpError(400, 'Invalid provider id');
  const b = req.body || {};
  assertValid(validateProviderFields(b, true));

  const changed = await providers.updateProvider(pool, req.params.id, b);
  const p = await providers.findProviderById(pool, req.params.id);
  if (!p) throw new HttpError(404, 'Provider not found');
  if (changed) await logAudit(pool, { userId: req.user.id, action: 'provider.updated', resourceType: 'provider', resourceId: p.id });
  res.json({ success: true, data: p });
});

// PATCH /api/providers/:id/verification (admin): verify / reject / suspend
export const changeVerification = asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) throw new HttpError(400, 'Invalid provider id');
  const { verification_status } = req.body || {};
  if (!isOneOf(verification_status, VERIFICATION_STATUSES)) {
    throw new HttpError(400, 'Validation failed', {
      verification_status: `Must be one of: ${VERIFICATION_STATUSES.join(', ')}`,
    });
  }
  const affected = await providers.setVerificationStatus(pool, req.params.id, verification_status);
  if (!affected) throw new HttpError(404, 'Provider not found');
  await logAudit(pool, { userId: req.user.id, action: `provider.${verification_status}`, resourceType: 'provider', resourceId: req.params.id });
  res.json({ success: true, data: await providers.findProviderById(pool, req.params.id) });
});
