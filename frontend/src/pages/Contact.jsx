import { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, Loader2, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import { isValidEmail } from '../utils/helpers';
import { sendContactMessage } from '../services/api';

const SOCIALS = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'X', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
];

export default function Contact() {
  useSEO({
    title: 'Contact',
    description:
      'Contact AS Tech Solution Pvt. Ltd. — get a free quote, request equipment supply, casino interiors, installation or support. Our team responds within one business day.',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!isValidEmail(form.email)) next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) next.message = 'Please enter a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      await sendContactMessage({
        ...form,
        subject: 'General Enquiry',
      });
      setStatus('success');
      setForm({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section className="relative overflow-hidden bg-black py-16 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-[#E8A800]/30" />
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
        {/* ── Left: Contact info ─────────────────────────── */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#E8A800]">
            Contact Us
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#D4D4D4]">
            We welcome your questions and feedback. Our team is always happy to help
            with casino management systems, software solutions, and technical support.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#343434] bg-[#1E1E1E] text-[#E8A800]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Email</p>
                <a
                  href="mailto:egmhelpdesk@gmail.com"
                  className="text-[15px] text-[#D4D4D4] hover:text-[#E8A800]"
                >
                  egmhelpdesk@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#343434] bg-[#1E1E1E] text-[#E8A800]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Phone</p>
                <a
                  href="tel:+9779861185140"
                  className="text-[15px] text-[#D4D4D4] hover:text-[#E8A800]"
                >
                  +977 9861185140
                </a>
              </div>
            </div>
          </div>

          <p className="mt-8 text-lg font-medium text-white">Reach out to us on:</p>
          <div className="mt-5 flex gap-4">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
            <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#343434] bg-black/5 text-[#888] transition-all hover:border-transparent hover:bg-[#E8A800] hover:text-black"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
            ))}
          </div>
        </div>

        {/* ── Right: Contact form ─────────────────────────── */}
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-white">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Your name"
              className="w-full rounded-md border border-[#343434] bg-[#1E1E1E] px-4 py-3 text-[15px] text-white placeholder:text-[#666] focus:border-[#E8A800] focus:outline-none focus:ring-1 focus:ring-[#E8A800]"
            />
            {errors.name && <p className="mt-1 text-xs text-[#E8A800]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="Your email address"
              className="w-full rounded-md border border-[#343434] bg-[#1E1E1E] px-4 py-3 text-[15px] text-white placeholder:text-[#666] focus:border-[#E8A800] focus:outline-none focus:ring-1 focus:ring-[#E8A800]"
            />
            {errors.email && <p className="mt-1 text-xs text-[#E8A800]">{errors.email}</p>}
          </div>

                    <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-white">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={onChange}
              placeholder="Your phone number"
              className="w-full rounded-md border border-[#343434] bg-[#1E1E1E] px-4 py-3 text-[15px] text-white placeholder:text-[#666] focus:border-[#E8A800] focus:outline-none focus:ring-1 focus:ring-[#E8A800]"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#E8A800]">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-white">
              Company <span className="font-normal text-[#666]">(optional)</span>
            </label>
            <input
              id="company"
              name="company"
              value={form.company}
              onChange={onChange}
              placeholder="Company name"
              className="w-full rounded-md border border-[#343434] bg-[#1E1E1E] px-4 py-3 text-[15px] text-white placeholder:text-[#666] focus:border-[#E8A800] focus:outline-none focus:ring-1 focus:ring-[#E8A800]"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white">
              Leave us a message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={onChange}
              placeholder="Write your message here..."
              className="w-full resize-none rounded-md border border-[#343434] bg-[#1E1E1E] px-4 py-3 text-[15px] text-white placeholder:text-[#666] focus:border-[#E8A800] focus:outline-none focus:ring-1 focus:ring-[#E8A800]"
            />
            {errors.message && <p className="mt-1 text-xs text-[#E8A800]">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 rounded-md bg-[#E8A800] px-8 py-3 text-[15px] font-semibold text-black transition-colors hover:bg-[#D49700] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending...
              </>
            ) : (
              <>
                Send Message <Send className="h-4 w-4" />
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="flex items-center gap-2 text-sm font-medium text-[#E8A800]">
              <CheckCircle2 className="h-4 w-4" /> Thank you! Your message has been sent. We&rsquo;ll
              respond within one business day.
            </p>
          )}
          {status === 'error' && (
            <p className="text-sm font-medium text-[#E8A800]">
              Something went wrong. Please try again or email us directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}