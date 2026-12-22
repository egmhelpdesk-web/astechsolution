import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submit a contact message.
 * @param {{name: string, company?: string, phone?: string, email: string, subject: string, message: string}} payload
 */
export async function sendContactMessage(payload) {
  const { data } = await api.post('/contact', payload);
  return data;
}

export default api;

