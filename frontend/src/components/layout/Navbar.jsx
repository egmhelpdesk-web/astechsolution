import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import Logo from '../ui/Logo';
import { cx } from '../../utils/helpers';

const PRODUCTS = [
  { name: 'AS CMS', slug: 'as-cms' },
  { name: 'AS RMS', slug: 'as-rms' },
  { name: 'AS HMS', slug: 'hotel-management-system' },
  // { name: 'Self Services Kiosks', slug: 'self-services-kiosks' },
  { name: 'Winning Number Display', slug: 'winning-number-display' },
  { name: 'Surveillance System', slug: 'surveillance-system' },
  { name: 'Technical Support', slug: 'technical-support' },
];

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();
  const productsRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClick = (e) => {
      if (productsRef.current && !productsRef.current.contains(e.target)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header
      className={cx(
        'sticky top-0 z-50 w-full border-b transition-all duration-300',
        scrolled
          ? 'border-black/10 bg-[#FFFDF9]/95 backdrop-blur-xl'
          : 'border-transparent bg-[#FFFDF9]'
      )}
    >
      <nav className="mx-auto flex h-[72px] w-full max-w-[1160px] items-center justify-between px-5 xl:px-0">

        {/* Logo */}
        <div className="shrink-0">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-[35px] lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cx(
                    'relative py-2 text-[15px] font-bold transition-colors duration-200',
                    isActive
                      ? 'text-[#E8A800]'
                      : 'text-black hover:text-[#E8A800]'
                  )
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          {/* Products Dropdown */}
          <li
            ref={productsRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((v) => !v)}
              className={cx(
                'flex items-center gap-1 py-2 text-[15px] font-bold transition-colors duration-200',
                location.pathname.startsWith('/products')
                  ? 'text-[#E8A800]'
                  : 'text-black hover:text-[#E8A800]'
              )}
            >
              Products
              <ChevronDown
                size={16}
                className={cx(
                  'transition-transform duration-200',
                  productsOpen && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-xl border border-black/10 bg-[#FFFDF9] shadow-lift">
                    <div className="flex flex-col py-2">
                      {PRODUCTS.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/products/${p.slug}`}
                          className="px-5 py-3 text-[14px] font-bold text-black transition-colors hover:bg-[#E8A800]/10 hover:text-[#E8A800]"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                    {/* <div className="border-t border-black/10 p-2">
                      <Link
                        to="/products"
                        className="flex h-[44px] items-center justify-center rounded-lg bg-[#E8A800] text-[14px] font-bold text-black transition-colors hover:bg-[#C48F00]"
                      >
                        View All Products
                      </Link>
                    </div> */}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* Request Demo */}
        <div className="hidden lg:flex">
          <Link
            to="/contact"
            className="inline-flex h-[51px] min-w-[175px] items-center justify-center rounded-[9px] bg-[#E8A800] px-7 text-[15px] font-bold text-black transition-all duration-300 hover:bg-[#C48F00]"
          >
            Request Demo
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 bg-white text-black lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-black/10 bg-[#FFFDF9] lg:hidden"
          >
            <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4">
              {NAV_LINKS.slice(0, 2).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cx(
                      'rounded-lg px-4 py-3 font-bold transition-colors',
                      isActive
                        ? 'bg-[#E8A800]/10 text-[#E8A800]'
                        : 'text-black hover:bg-black/5'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {/* Mobile Products Accordion */}
              <button
                type="button"
                onClick={() => setProductsOpen((v) => !v)}
                className={cx(
                  'flex items-center justify-between rounded-lg px-4 py-3 font-bold transition-colors',
                  location.pathname.startsWith('/products')
                    ? 'bg-[#E8A800]/10 text-[#E8A800]'
                    : 'text-black hover:bg-black/5'
                )}
              >
                Products
                <ChevronDown
                  size={18}
                  className={cx(
                    'transition-transform duration-200',
                    productsOpen && 'rotate-180'
                  )}
                />
              </button>
              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 flex flex-col border-l border-black/10 pl-4">
                      {PRODUCTS.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/products/${p.slug}`}
                          className="rounded-lg px-4 py-2.5 text-[14px] font-bold text-black transition-colors hover:bg-black/5"
                        >
                          {p.name}
                        </Link>
                      ))}
                      <Link
                        to="/products"
                        className="mt-1 rounded-lg px-4 py-2.5 text-[14px] font-bold text-[#E8A800] transition-colors hover:bg-[#E8A800]/10"
                      >
                        View All Products
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {NAV_LINKS.slice(2).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cx(
                      'rounded-lg px-4 py-3 font-bold transition-colors',
                      isActive
                        ? 'bg-[#E8A800]/10 text-[#E8A800]'
                        : 'text-black hover:bg-black/5'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="mt-3 border-t border-black/10 pt-4">
                <Link
                  to="/contact"
                  className="flex h-[50px] w-full items-center justify-center rounded-lg bg-[#E8A800] font-bold text-black"
                >
                  Request Demo
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}