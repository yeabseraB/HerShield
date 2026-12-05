// Dev 1 owns this file. This version matches the agreed JWT payload so Dev 2 can test.
// Payload contract: { id, role: 'admin'|'provider', organization_id }
import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/errors.js';

export function authenticate(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Authentication required'));
  }
  try {
    const p = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    req.user = { id: p.id, role: p.role, organization_id: p.organization_id || null };
    next();
  } catch {
    next(new HttpError(401, 'Invalid or expired token'));
  }
}

export const authorize = (...roles) => (req, res, next) =>
  roles.includes(req.user?.role)
    ? next()
    : next(new HttpError(403, 'You do not have permission to do this'));
