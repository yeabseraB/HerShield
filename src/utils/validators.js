import { HttpError } from './errors.js';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PHONE_RE = /^\+?[0-9\s-]{7,20}$/;

export const isUuid = (v) => typeof v === 'string' && UUID_RE.test(v);
export const isString = (v, min = 1, max = 255) =>
  typeof v === 'string' && v.trim().length >= min && v.trim().length <= max;
export const isOneOf = (v, list) => list.includes(v);
export const isPhone = (v) => typeof v === 'string' && PHONE_RE.test(v);

const isNum = (v) => v !== null && v !== '' && v !== undefined && Number.isFinite(Number(v));
export const isLatitude = (v) => isNum(v) && Number(v) >= -90 && Number(v) <= 90;
export const isLongitude = (v) => isNum(v) && Number(v) >= -180 && Number(v) <= 180;

// Usage: const errors = {}; if (bad) errors.field = 'msg'; assertValid(errors);
export function assertValid(errors) {
  if (Object.keys(errors).length > 0) {
    throw new HttpError(400, 'Validation failed', errors);
  }
}
