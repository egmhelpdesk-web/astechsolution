import { createMessage, listMessages } from '../models/Message.js';
import { sendContactEmail } from '../services/emailService.js';

/**
 * POST /api/contact
 * Validated fields: name, email, subject, message (+ optional company, phone)
 */
export async function createContactMessage(req, res, next) {
  try {
    const data = {
      name: req.body.name,
      company: req.body.company || '',
      phone: req.body.phone || '',
      email: req.body.email,
      subject: req.body.subject || 'General Enquiry',
      message: req.body.message,
    };

    // Persist message (in-memory model)
    const saved = createMessage(data);

    // Send email notification (non-blocking failure)
    const emailResult = await sendContactEmail(data);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received. Our team will respond within one business day.',
      data: {
        id: saved.id,
        receivedAt: saved.createdAt,
      },
      email: emailResult.delivered ? 'sent' : 'queued',
    });
  } catch (error) {
    console.error('✖ [contactController] Error creating message:', error);
    return next(error);
  }
}

/**
 * GET /api/contact/messages — list messages (for internal use / debugging).
 */
export async function listContactMessages(req, res, next) {
  try {
    const messages = listMessages();
    return res.json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    return next(error);
  }
}

