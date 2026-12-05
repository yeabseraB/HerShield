import { pool, withTransaction } from '../config/db.js';
import { CONSENT_TYPES, GENERIC_NOT_FOUND } from '../config/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/errors.js';
import { assertValid, isOneOf, isUuid } from '../utils/validators.js';
import { isValidReferenceCode } from '../utils/referenceCode.js';
import { logAudit } from '../utils/audit.js';
import { findRequestByReferenceCode } from '../models/trackingModel.js';
import * as consents from '../models/consentModel.js';
import { cancelOpenReferralsForRequest } from '../models/referralModel.js';

function validateCodeAndType(body) {
  const { reference_code, consent_type } = body || {};
  const errors = {};
  if (!isValidReferenceCode(reference_code)) errors.reference_code = 'Invalid reference code format';
  if (!isOneOf(consent_type, CONSENT_TYPES)) {
    errors.consent_type = `Must be one of: ${CONSENT_TYPES.join(', ')}`;
  }
  assertValid(errors);
  return { reference_code, consent_type };
}

// POST /api/consents (public): survivor grants consent using their reference code
export const recordConsent = asyncHandler(async (req, res) => {
  const { reference_code, consent_type } = validateCodeAndType(req.body);
  const request = await findRequestByReferenceCode(pool, reference_code);
  if (!request) throw new HttpError(404, GENERIC_NOT_FOUND);

  const { created } = await consents.grantConsent(pool, request.id, consent_type);
  await logAudit(pool, { action: 'consent.granted', resourceType: 'assistance_request', resourceId: request.id });
  res.status(created ? 201 : 200).json({ success: true, consent_type, message: 'Consent recorded.' });
});

// POST /api/consents/withdraw (public): survivor withdraws consent
export const withdrawConsent = asyncHandler(async (req, res) => {
  const { reference_code, consent_type } = validateCodeAndType(req.body);
  const request = await findRequestByReferenceCode(pool, reference_code);
  if (!request) throw new HttpError(404, GENERIC_NOT_FOUND);

  const withdrawn = await withTransaction(async (conn) => {
    const revoked = await consents.revokeConsent(conn, request.id, consent_type);
    if (revoked > 0 && consent_type === 'referral') {
      await cancelOpenReferralsForRequest(conn, request.id, 'Survivor withdrew consent');
    }
    await logAudit(conn, { action: 'consent.withdrawn', resourceType: 'assistance_request', resourceId: request.id });
    return revoked > 0;
  });

  res.json({
    success: true,
    withdrawn,
    message: withdrawn ? 'Consent withdrawn.' : 'No active consent of this type was found.',
  });
});

// GET /api/consents/request/:requestId (admin)
export const getConsentsForRequest = asyncHandler(async (req, res) => {
  if (!isUuid(req.params.requestId)) throw new HttpError(400, 'Invalid request id');
  const data = await consents.listConsents(pool, req.params.requestId);
  await logAudit(pool, { userId: req.user.id, action: 'consent.viewed', resourceType: 'assistance_request', resourceId: req.params.requestId });
  res.json({ success: true, data });
});

// GET /api/consents/request/:requestId/verify?type=referral (admin)
export const verifyConsent = asyncHandler(async (req, res) => {
  const type = req.query.type || 'referral';
  if (!isUuid(req.params.requestId)) throw new HttpError(400, 'Invalid request id');
  if (!isOneOf(type, CONSENT_TYPES)) throw new HttpError(400, 'Invalid consent type');
  const hasConsent = await consents.hasActiveConsent(pool, req.params.requestId, type);
  res.json({ success: true, consent_type: type, has_consent: hasConsent });
});
