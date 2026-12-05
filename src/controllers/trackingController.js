import { pool } from '../config/db.js';
import { GENERIC_NOT_FOUND } from '../config/constants.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/errors.js';
import { assertValid } from '../utils/validators.js';
import { isValidReferenceCode } from '../utils/referenceCode.js';
import { logAudit } from '../utils/audit.js';
import {
  findRequestByReferenceCode, findLatestReferral, listPublicUpdates,
} from '../models/trackingModel.js';

// Maps referral updates to survivor-friendly stages. Only stages that happened are returned.
function buildTimeline(request, referral, updates) {
  const timeline = [{ stage: 'request_submitted', at: request.created_at }];
  if (!referral) return timeline;

  timeline.push({ stage: 'provider_assigned', at: referral.created_at });
  const first = (s) => updates.find((u) => u.status === s);

  if (first('accepted')) timeline.push({ stage: 'provider_responded', at: first('accepted').created_at });
  if (first('in_progress')) timeline.push({ stage: 'assistance_in_progress', at: first('in_progress').created_at });
  if (first('completed')) timeline.push({ stage: 'completed', at: first('completed').created_at });

  const closed = first('declined') || first('cancelled');
  if (closed) timeline.push({ stage: 'awaiting_new_provider', at: closed.created_at });
  return timeline;
}

// POST /api/tracking/lookup (public)
export const lookupReference = asyncHandler(async (req, res) => {
  const { reference_code } = req.body || {};
  const errors = {};
  if (!isValidReferenceCode(reference_code)) errors.reference_code = 'Invalid reference code format';
  assertValid(errors);

  const request = await findRequestByReferenceCode(pool, reference_code);
  if (!request) throw new HttpError(404, GENERIC_NOT_FOUND); // same message for every failure

  const referral = await findLatestReferral(pool, request.id);
  const updates = referral ? await listPublicUpdates(pool, referral.id) : [];
  const timeline = buildTimeline(request, referral, updates);
  const last_updated = timeline[timeline.length - 1].at;

  await logAudit(pool, { action: 'tracking.lookup', resourceType: 'assistance_request', resourceId: request.id });

  // Deliberately NOT returned: description, contact info, provider notes, provider identity.
  res.json({
    success: true,
    request_status: request.status,
    referral_status: referral ? referral.status : null,
    last_updated,
    timeline,
  });
});
