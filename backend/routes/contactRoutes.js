import { Router } from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validate.js';
import {
  createContactMessage,
  listContactMessages,
} from '../controllers/contactController.js';

const router = Router();

const contactRules = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters.'),
  body('email').trim().isEmail().withMessage('A valid email address is required.'),
  body('phone')
    .optional({ values: 'falsy' })
    .isLength({ min: 7, max: 20 })
    .withMessage('Phone must be between 7 and 20 digits.')
    .matches(/^[+\d\s()-]+$/)
    .withMessage('Phone contains invalid characters.'),
  body('company').optional({ values: 'falsy' }).isLength({ max: 100 }).withMessage('Company must be under 100 characters.'),
  body('subject')
    .optional({ values: 'falsy' })
    .isLength({ max: 120 })
    .withMessage('Subject must be under 120 characters.'),
  body('message')
    .trim()
    .isLength({ min: 10, max: 5000 })
    .withMessage('Message must be between 10 and 5000 characters.'),
];

// GET list (internal/debug)
router.get('/messages', listContactMessages);

// POST create
router.post('/', validate(contactRules), createContactMessage);

export default router;

