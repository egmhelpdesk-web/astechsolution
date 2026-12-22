/**
 * In-memory message model.
 *
 * Kept intentionally simple — stores contact messages in memory for the
 * session. Swap in a database (Mongo/Postgres/Prisma) by replacing the
 * persistence layer while keeping the same API.
 */

const messages = [];

export function createMessage(data) {
  const message = {
    id: messages.length + 1,
    name: data.name,
    company: data.company || '',
    phone: data.phone || '',
    email: data.email,
    subject: data.subject || 'General Enquiry',
    message: data.message,
    createdAt: new Date().toISOString(),
  };
  messages.push(message);
  return message;
}

export function listMessages() {
  return messages;
}

