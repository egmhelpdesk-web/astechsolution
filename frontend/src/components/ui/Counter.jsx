import useCountUp from '../../hooks/useCountUp';
import { cx } from '../../utils/helpers';

/**
 * Animated stat counter.
 */
export default function Counter({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 1800,
  className,
  label,
}) {
  const { formatted, ref } = useCountUp(value, {
    suffix,
    prefix,
    decimals,
    duration,
    startOnView: true,
  });

  return (
    <div ref={ref} className={cx('flex flex-col', className)}>
      <span className="font-display text-4xl font-bold text-white lg:text-5xl">
        <span className="text-gradient">{formatted}</span>
      </span>
      {label && <span className="mt-2 text-sm font-medium text-[#888]">{label}</span>}
    </div>
  );
}




