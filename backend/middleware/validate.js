import { validationResult } from 'express-validator';
import ApiError from '../utils/ApiError.js';

/**
 * Runs the express-validator chain and returns 400 with structured
 * field errors if validation fails.
 *
 * Usage: `validate([body('email').isEmail()])`
 */
export const validate = (rules) => async (req, res, next) => {
  await Promise.all(rules.map((rule) => rule.run(req)));

  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((e) => ({
    field: e.path,
    message: e.msg,
  }));

  return next(new ApiError(400, 'Validation failed', errors));
};

