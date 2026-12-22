import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
} from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { isValidEmail } from '../../utils/helpers';

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Services', to: '/services' },
      { label: 'Products', to: '/products' },
    ],
  },

];

const SOCIALS = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden">
      {/* CTA banner */}
      <div className="relative z-10 -mb-20">
        <div className="bg-black px-8 py-12 text-white shadow-lift sm:px-14 border-t border-b border-[#E8A800]/30">
          <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-[#E8A800]/5 to-transparent blur-2xl" />
          <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-[#E8A800]/10 blur-2xl" />
          <div className="container-x relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="text-left lg:text-left">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Ready to build your dream casino venue?
              </h2>
              <p className="mt-2 max-w-xl text-[#D4D4D4]">
                Connect with our experts for full-service equipment, interiors, and installation.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 lg:justify-end lg:flex-nowrap">
              <Button to="/contact" variant="primary" className="shrink-0">
                Get a Free Quote
              </Button>
              <a
href="tel:+9779861185140"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-[#E8A800]/50 px-7 py-3 font-display font-semibold text-[#E8A800] transition-all hover:bg-[#E8A800]/10"
              >
                <Phone className="h-4 w-4" /> Call Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-black pb-10 pt-40 text-white">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
            <div>
              <div className="[&_a]:text-white">
                <Logo asClassName="text-white" />
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#888]">
                International premium provider of casino equipment, gaming tables,
                poker accessories, slot machines and luxury casino interiors.
              </p>
              <div className="mt-5 flex gap-2">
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

            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-[#888] transition-colors hover:text-[#E8A800]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="md:mr-0">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/90">
                Newsletter
              </h3>
              <p className="mt-4 text-sm text-[#888]">
                Product launches, industry insights and project showcases.
              </p>
              <form onSubmit={onSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full rounded-full border border-[#343434] bg-black/5 px-4 py-2.5 text-sm text-white placeholder:text-[#666] outline-none focus:border-[#E8A800]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8A800] text-black transition-transform hover:scale-105"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs text-[#E8A800]">Thanks for subscribing!</p>
              )}
              <div className="mt-6 space-y-2.5 text-sm text-[#888]">
                <a href="mailto:egmhelpdesk@gmail.com" className="flex items-center gap-2 transition-colors hover:text-[#E8A800]">
                  <Mail className="h-4 w-4" /> egmhelpdesk@gmail.com
                </a>
                <a href="tel:+9779861185140" className="flex items-center gap-2 transition-colors hover:text-[#E8A800]">
                  <Phone className="h-4 w-4" /> +977 9861185140
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#343434] pt-6 sm:flex-row">
            <p className="text-xs text-[#666]">
              © {new Date().getFullYear()} AS Tech Solution Pvt. Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}




