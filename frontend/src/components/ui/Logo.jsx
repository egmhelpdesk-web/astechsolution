
import { Link } from 'react-router-dom';
import { cx } from '../../utils/helpers';
import logo from './logo.png';

/**
 * AS Tech Solution Logo
 * Uses custom logo image with AS TECH SOLUTION PVT. LTD. text.
 */
export default function Logo({ className, compact = false, asClassName = 'text-black' }) {
  return (
    <Link
      to="/"
      className={cx(
        'group inline-flex items-center gap-2',
        className
      )}
      aria-label="AS TECH SOLUTION — Home"
    >
      {/* Logo Image */}
      <img
        src={logo}
        alt="AS TECH SOLUTION Logo"
        className={cx(
          'object-contain transition-all duration-300',
          compact ? 'h-14 w-auto' : 'h-10 w-auto'
        )}
      />

      {/* Company Name */}
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-bold tracking-tight">
        <span className={asClassName}>AS</span> <span className="text-gradient">TECH SOLUTION</span> <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.25em] text-[#888] text-right">
    PVT. LTD.
  </span>
          </span>

 
        </span>
      )}
    </Link>
  );
}



