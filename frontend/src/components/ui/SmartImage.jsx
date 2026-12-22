import { useState } from 'react';
import { placeholderFor, imageFor } from '../../utils/images';
import { cx } from '../../utils/helpers';

/**
 * Image that shows a blurred deterministic placeholder while loading,
 * then fades in the real image. Falls back to placeholder on error.
 */
export default function SmartImage({
  src,
  name = 'image',
  ext = 'jpg',
  alt = '',
  className,
  imgClassName,
  eager = false,
  width = 800,
  height = 600,
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const placeholder = placeholderFor(name, width, height);
  const finalSrc = !error ? src || imageFor(name, ext) : placeholder;

  return (
    <div className={cx('relative overflow-hidden', className)}>
      {/* Blur placeholder */}
      <img
        src={placeholder}
        alt=""
        aria-hidden="true"
        className={cx(
          'absolute inset-0 h-full w-full transition-all duration-700',
          imgClassName,
          loaded ? 'scale-105 blur-xl opacity-0' : 'scale-100 blur-0 opacity-100'
        )}
      />
      <img
        src={finalSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cx(
          'relative h-full w-full transition-all duration-700',
          imgClassName,
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
        )}
      />
    </div>
  );
}




