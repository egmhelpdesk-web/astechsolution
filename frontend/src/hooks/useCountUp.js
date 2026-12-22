import { useEffect, useRef, useState } from 'react';

/**
 * Animated number counter that eases from 0 to `end` when `start` becomes true
 * (or on mount when `startOnView` is used with an IntersectionObserver).
 *
 * @param {number} end        Target value.
 * @param {{duration?: number, decimals?: number, start?: boolean, startOnView?: boolean, suffix?: string, prefix?: string}} options
 */
export default function useCountUp(end, {
  duration = 1800,
  decimals = 0,
  start = false,
  startOnView = false,
  suffix = '',
  prefix = '',
} = {}) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(start);
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!startOnView) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!started) return undefined;

    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [started, end, duration]);

  const formatted = `${prefix}${value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}${suffix}`;

  return { value, formatted, ref };
}

