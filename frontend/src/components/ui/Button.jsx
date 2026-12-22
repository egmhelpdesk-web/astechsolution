import { Link } from 'react-router-dom';
import { cx } from '../../utils/helpers';

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  ghost:
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-display font-semibold text-[#D4D4D4] transition-all duration-300 hover:bg-[#1E1E1E] hover:text-white',
  white:
    'inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 font-display font-semibold text-black shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift',
};

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-sm sm:text-base',
  lg: 'px-9 py-4 text-base',
};

/**
 * Polymorphic button — renders <Link>, <a>, or <button>.
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  leftIcon,
  rightIcon,
  ...rest
}) {
  const classes = cx(variants[variant], sizes[size], className);

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}




