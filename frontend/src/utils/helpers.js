/** Small shared helpers */

export const cx = (...classes) => classes.filter(Boolean).join(' ');

export const formatPhone = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 15);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

export const isValidPhone = (phone) => /\d{7,15}/.test(phone.replace(/\D/g, ''));

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 88;
  window.scrollTo({ top: y, behavior: 'smooth' });
};

export const scrollToTop = (behavior = 'smooth') =>
  window.scrollTo({ top: 0, behavior });

/** Debounce helper */
export const debounce = (fn, wait = 200) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

export const truncate = (str, len = 120) =>
  str.length > len ? `${str.slice(0, len).trimEnd()}…` : str;

export const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

