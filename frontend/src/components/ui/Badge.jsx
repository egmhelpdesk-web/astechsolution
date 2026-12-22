import { cx } from '../../utils/helpers';

const tones = {
  primary:
    'bg-primary-500/10 text-primary-600 ring-primary-500/20',
  secondary:
    'bg-secondary-500/10 text-secondary-700 ring-secondary-500/20',
  accent: 'bg-accent-500/10 text-accent-600 ring-accent-500/20',
  gold: 'bg-gold-500/10 text-gold-700 ring-gold-500/25',
  ink: 'bg-ink-800/5 text-ink-700 ring-ink-800/10',
  white: 'bg-black/15 text-white ring-white/30',
};

const sizes = {
  sm: 'px-2.5 py-0.5 text-[11px]',
  md: 'px-3.5 py-1 text-xs',
  lg: 'px-4 py-1.5 text-sm',
};

export default function Badge({
  children,
  tone = 'primary',
  size = 'md',
  className,
  icon,
  dot = false,
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-wide ring-1 ring-inset',
        tones[tone],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}




