import { HttpError } from '../utils/errors.js';

export function notFound(req, res) {
  res.status(404).json({ success: false, message: 'Route not found' });
}

// Agreed error format: { success:false, message, errors? }
export function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  if (err instanceof HttpError) {
    return res.status(err.status).json({
      success: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    });
  }
  // Log the error type only. NEVER log request bodies: they may hold sensitive details.
  console.error('Unexpected error:', err.code || err.message);
  res.status(500).json({ success: false, message: 'Something went wrong' });
}
