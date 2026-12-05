import { pool } from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/errors.js';
import { minGroupSize } from '../utils/privacy.js';
import { logAudit } from '../utils/audit.js';
import * as analytics from '../models/analyticsModel.js';

// GET /api/analytics/overview  (admin)
export const overview = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await analytics.getOverview(pool) });
});

// GET /api/analytics/distribution?days=30&granularity=day|week  (admin)
export const distribution = asyncHandler(async (req, res) => {
  const days = req.query.days === undefined ? 30 : Number(req.query.days);
  const granularity = req.query.granularity || 'day';
  if (!Number.isInteger(days) || days < 7 || days > 365) throw new HttpError(400, 'days must be a whole number between 7 and 365');
  if (!['day', 'week'].includes(granularity)) throw new HttpError(400, "granularity must be 'day' or 'week'");

  const data = await analytics.getDistribution(pool, { days, granularity });
  await logAudit(pool, { userId: req.user.id, action: 'analytics.viewed', resourceType: 'analytics' });
  res.json({ success: true, min_group_size: minGroupSize(), data });
});

// GET /api/analytics/geographic  (admin) region-level only
export const geographic = asyncHandler(async (req, res) => {
  const data = await analytics.getGeographic(pool);
  res.json({
    success: true,
    min_group_size: minGroupSize(),
    note: 'Region-level counts only. Bubble positions are approximate region centers, not real locations.',
    data,
  });
});
