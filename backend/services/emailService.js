import nodemailer from 'nodemailer';
import { env, isProd } from '../config/env.js';

/**
 * Email service — sends contact form notifications via SMTP when configured.
 * Falls back to console logging in development / when no SMTP is set.
 */
const smtpConfigured = Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);

const transporter = smtpConfigured
  ? nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    })
  : null;

/**
 * @param {{name: string, company?: string, phone?: string, email: string, subject: string, message: string}} data
 */
export async function sendContactEmail(data) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #f59e0b, #d97706); padding: 24px 32px;">
        <h2 style="color: #fff; margin: 0; font-size: 20px;">New Contact Message — ACE SOLUTION</h2>
      </div>
      <div style="padding: 32px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #525252; width: 120px;"><strong>Name</strong></td><td style="padding: 8px 0; color: #0a0a0a;">${escapeHtml(data.name)}</td></tr>
          ${data.company ? `<tr><td style="padding: 8px 0; color: #525252;"><strong>Company</strong></td><td style="padding: 8px 0; color: #0a0a0a;">${escapeHtml(data.company)}</td></tr>` : ''}
          ${data.phone ? `<tr><td style="padding: 8px 0; color: #525252;"><strong>Phone</strong></td><td style="padding: 8px 0; color: #0a0a0a;">${escapeHtml(data.phone)}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #525252;"><strong>Email</strong></td><td style="padding: 8px 0; color: #0a0a0a;">${escapeHtml(data.email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #525252;"><strong>Subject</strong></td><td style="padding: 8px 0; color: #0a0a0a;">${escapeHtml(data.subject)}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 12px; color: #0a0a0a; line-height: 1.6;">
          ${escapeHtml(data.message).replace(/\n/g, '<br/>')}
        </div>
      </div>
    </div>
  `;

  const text = [
    'New Contact Message — ACE SOLUTION',
    '-----------------------------------',
    `Name: ${data.name}`,
    data.company ? `Company: ${data.company}` : '',
    data.phone ? `Phone: ${data.phone}` : '',
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    '',
    data.message,
  ]
    .filter(Boolean)
    .join('\n');

  // If SMTP not configured, log the message (dev mode)
  if (!smtpConfigured || !transporter) {
    console.log('\n📨 [emailService] SMTP not configured — contact message logged:');
    console.log(text);
    console.log('-----------------------------------\n');
    return { delivered: false, mode: 'log' };
  }

  try {
    await transporter.sendMail({
      from: env.mailFrom,
      to: env.mailTo,
      replyTo: data.email,
      subject: `[ACE Website] ${data.subject} — ${data.name}`,
      text,
      html,
    });
    return { delivered: true, mode: 'smtp' };
  } catch (error) {
    console.error('✖ [emailService] Failed to send email:', error.message);
    // Don't fail the request — still return success to the client
    return { delivered: false, mode: 'smtp', error: error.message };
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, '&#039;');
}


