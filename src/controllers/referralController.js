import { pool, withTransaction } from '../config/db.js';
import { REFERRAL_STATUSES, REFERRAL_TRANSITIONS, ROLES } from '../config/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/errors.js';
import { assertValid, isOneOf, isUuid } from '../utils/validators.js';
import { logAudit } from '../utils/audit.js';
import { hasActiveConsent } from '../models/consentModel.js';
import { findProviderById } from '../models/providerModel.js';
import * as referrals from '../models/referralModel.js';

const isProviderUser = (user) => user.role === ROLES.PROVIDER;

// POST /api/referrals (admin): match a request with a provider
export const createReferral = asyncHandler(async (req, res) => {
  const { assistance_request_id, provider_id } = req.body || {};
  const errors = {};
  if (!isUuid(assistance_request_id)) errors.assistance_request_id = 'Invalid id';
  if (!isUuid(provider_id)) errors.provider_id = 'Invalid id';
  assertValid(errors);

  const result = await withTransaction(async (conn) => {
    const request = await referrals.findRequestById(conn, assistance_request_id);
    if (!request) throw new HttpError(404, 'Assistance request not found');

    const provider = await findProviderById(conn, provider_id);
    if (!provider) throw new HttpError(404, 'Provider not found');
    if (provider.verification_status !== 'verified')
      throw new HttpError(409, 'Provider is not verified');
    if (provider.availability === 'unavailable')
      throw new HttpError(409, 'Provider is currently unavailable');

    // The key privacy rule: no active consent, no referral.
    if (!(await hasActiveConsent(conn, assistance_request_id, 'referral')))
      throw new HttpError(403, 'The survivor has not given (or has withdrawn) referral consent');

    if (await referrals.hasOpenReferral(conn, assistance_request_id, provider_id))
      throw new HttpError(409, 'An open referral to this provider already exists');

    const id = await referrals.insertReferral(conn, {
      requestId: assistance_request_id, providerId: provider_id, assignedBy: req.user.id,
    });
    await referrals.insertUpdate(conn, { referralId: id, status: 'pending', updatedBy: req.user.id });
    await referrals.syncRequestStatus(conn, assistance_request_id, 'pending');
    await logAudit(conn, { userId: req.user.id, action: 'referral.created', resourceType: 'referral', resourceId: id });
    return id;
  });

  res.status(201).json({
    success: true,
    data: { referral_id: result, status: 'pending', created_at: new Date().toISOString() },
  });
});

// GET /api/referrals (admin: all, provider: own organization only)
export const listReferrals = asyncHandler(async (req, res) => {
  const { status } = req.query;
  if (status && !isOneOf(status, REFERRAL_STATUSES)) throw new HttpError(400, 'Invalid status');
  const orgScope = isProviderUser(req.user) ? req.user.organization_id : null;
  if (isProviderUser(req.user) && !orgScope) throw new HttpError(403, 'No organization linked to this account');
  const data = await referrals.listReferrals(pool, { orgScope, status });
  res.json({ success: true, data });
});

// GET /api/referrals/:id (with status history)
export const getReferral = asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) throw new HttpError(400, 'Invalid referral id');
  const r = await referrals.getReferralDetail(pool, req.params.id);
  // Same 404 for "doesn't exist" and "not yours", so ids can't be probed.
  if (!r || (isProviderUser(req.user) && r.provider_org_id !== req.user.organization_id))
    throw new HttpError(404, 'Referral not found');

  if (r.status === 'cancelled') r.description = null; // consent withdrawn: hide details
  const updates = await referrals.listUpdates(pool, r.id);
  await logAudit(pool, { userId: req.user.id, action: 'referral.viewed', resourceType: 'referral', resourceId: r.id });
  res.json({ success: true, data: { ...r, updates } });
});

// PATCH /api/referrals/:id (admin or the provider that owns it)
export const updateReferralStatus = asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) throw new HttpError(400, 'Invalid referral id');
  const { status, note } = req.body || {};
  const errors = {};
  if (!isOneOf(status, REFERRAL_STATUSES)) errors.status = `Must be one of: ${REFERRAL_STATUSES.join(', ')}`;
  if (note !== undefined && (typeof note !== 'string' || note.length > 500)) errors.note = 'Max 500 characters';
  assertValid(errors);

  const ref = await referrals.findReferralBasic(pool, req.params.id);
  if (!ref || (isProviderUser(req.user) && ref.provider_org_id !== req.user.organization_id))
    throw new HttpError(404, 'Referral not found');

  if (!REFERRAL_TRANSITIONS[ref.status].includes(status)) {
    throw new HttpError(409, `Cannot change status from '${ref.status}' to '${status}'`);
  }

  await withTransaction(async (conn) => {
    const changed = await referrals.changeStatus(conn, ref.id, ref.status, status);
    if (!changed) throw new HttpError(409, 'Referral was updated by someone else. Refresh and retry.');
    await referrals.insertUpdate(conn, {
      referralId: ref.id, status, note: note ? note.trim() : null, updatedBy: req.user.id,
    });
    await referrals.syncRequestStatus(conn, ref.assistance_request_id, status);
    await logAudit(conn, { userId: req.user.id, action: `referral.${status}`, resourceType: 'referral', resourceId: ref.id });
  });

  res.json({ success: true, data: { referral_id: ref.id, status } });
});
