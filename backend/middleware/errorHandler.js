import { isProd } from '../config/env.js';
import ApiError from '../utils/ApiError.js';

/**
 * 404 handler — for unmatched routes.
 */
export function notFound(req, res, next) {
  next(new ApiError(404, `Route not found — ${req.method} ${req.originalUrl}`));
}

/**
 * Central error handler.
 */
export function errorHandler(err, req, res, _next) {
  // Validation errors from express-validator
  if (Array.isArray(err) && err.length > 0 && err[0].msg) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.map((e) => ({ field: e.path, message: e.msg })),
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  if (statusCode >= 500) {
    console.error('✖ Unhandled error:', err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(err.details ? { details: err.details } : {}),
    ...(isProd ? {} : { stack: err.stack }),
  });
}

