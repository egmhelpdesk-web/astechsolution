import { useMemo } from 'react';

/**
 * Lightweight floating particle / sparkle field rendered with deterministic
 * pseudo-random positions. Pure CSS animations — no canvas.
 */
export default function Particles({ count = 18, className }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      // Deterministic pseudo-random from index
      const seed = (i * 9301 + 49297) % 233280;
      const rand = seed / 233280;
      const left = 4 + rand * 92;
      const size = 4 + ((i * 7) % 6);
      const delay = ((i * 13) % 40) / 10;
      const duration = 5 + ((i * 11) % 40) / 10;
      const opacity = 0.25 + ((i * 17) % 50) / 100;
      const color = i % 3 === 0 ? '#E8A800' : i % 3 === 1 ? '#FDE68A' : '#E8A800';
      return { left, size, delay, duration, opacity, color, id: i };
    });
  }, [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className || ''}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: '100%',
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}




