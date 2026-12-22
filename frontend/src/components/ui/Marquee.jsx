import { cx } from '../../utils/helpers';

/**
 * Infinite scrolling marquee. Items are duplicated for a seamless loop.
 */
export default function Marquee({
  children,
  className,
  speed = 'animate-marquee',
  reverse = false,
}) {
  const items = Array.isArray(children) ? children : [children];

  const Row = () => (
    <div className="flex shrink-0 items-center gap-[120px]">
      {items.map((child, i) => (
        <div key={i} className="shrink-0">
          {child}
        </div>
      ))}
    </div>
  );

  return (
    <div className={cx('mask-fade-x group overflow-hidden', className)}>
      <div
        className={cx(
          'flex w-max gap-[120px]',
          speed,
          reverse && '[animation-direction:reverse]'
        )}
      >
        <Row />
        <Row />
      </div>
    </div>
  );
}