import { cx } from '../../utils/helpers';

export default function GlassCard({
  children,
  className,
  strong = false,
  hover = true,
  ...rest
}) {
  return (
    <div
      className={cx(
        strong ? 'glass-strong' : 'glass',
        'rounded-3xl transition-all duration-300',
        hover && 'hover:-translate-y-1 hover:shadow-lift',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}




