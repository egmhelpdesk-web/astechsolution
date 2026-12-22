import { placeholderFor } from '../../utils/images';
import { cx } from '../../utils/helpers';

/**
 * Image with gradient overlay + optional caption. Uses deterministic
 * SVG placeholders when no real image is available.
 */
export default function ImageCard({
  src,
  name = 'cctv',
  alt = '',
  overlay = true,
  className,
  children,
  imgClassName,
}) {
  return (
    <div
      className={cx(
        'relative overflow-hidden rounded-5xl bg-gradient-to-br from-[#E8A800]/20 to-black',
        className
      )}
    >
      <img
        src={src || placeholderFor(name, 800, 600)}
        alt={alt}
        loading="lazy"
        className={cx('h-full w-full object-cover', imgClassName)}
      />
      {overlay && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      )}
      {children && (
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">{children}</div>
      )}
    </div>
  );
}




