import { cx } from '../../utils/helpers';

/**
 * Decorative floating casino elements — poker chips, playing cards,
 * roulette wheel and dice — with parallax float animations.
 */
export default function FloatingElements({ className, count = 6 }) {
  return (
    <div className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {/* Poker chip */}
      <div className="absolute left-[6%] top-[18%] animate-float-slow opacity-80">
        <Chip size={54} color="#F59E0B" />
      </div>
      <div className="absolute right-[10%] top-[14%] animate-float opacity-70" style={{ animationDelay: '0.8s' }}>
        <Chip size={44} color="#0A0A0A" />
      </div>

      {/* Playing card */}
      <div className="absolute right-[6%] top-[55%] animate-float-slow opacity-80" style={{ animationDelay: '1.6s' }}>
        <CardMini />
      </div>
      <div className="absolute left-[4%] top-[62%] animate-float opacity-70" style={{ animationDelay: '0.4s' }}>
        <CardMini suit="♦" />
      </div>

      {/* Roulette wheel */}
      <div className="absolute right-[16%] top-[38%] animate-spin-slower opacity-60">
        <RouletteMini size={64} />
      </div>

      {/* Dice */}
      <div className="absolute left-[14%] top-[42%] animate-float opacity-70" style={{ animationDelay: '1.2s' }}>
        <Dice />
      </div>
    </div>
  );
}

function Chip({ size = 48, color = '#F59E0B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="22" fill={color} stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="24" r="14" fill="none" stroke="#fff" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="24" cy="24" r="6" fill="#fff" opacity="0.9" />
      <circle cx="24" cy="24" r="3" fill={color} />
    </svg>
  );
}

function CardMini({ suit = '♠' }) {
  const red = suit === '♦' || suit === '♥';
  return (
    <div className="flex h-16 w-12 rotate-12 items-center justify-center rounded-lg border border-white/10 bg-black/85 shadow-card backdrop-blur">
      <span className={`font-display text-2xl font-bold ${red ? 'text-[#E8A800]' : 'text-white'}`}>
        {suit}
      </span>
    </div>
  );
}

function RouletteMini({ size = 64 }) {
  const segments = Array.from({ length: 12 });
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="30" fill="#0A0A0A" />
      {segments.map((_, i) => {
        const angle = (i * 360) / segments.length;
        const color = i % 2 === 0 ? '#F59E0B' : '#FDE68A';
        return (
          <path
            key={i}
            d="M32 32 L32 4 A28 28 0 0 1 56.6 14 Z"
            fill={color}
            transform={`rotate(${angle} 32 32)`}
          />
        );
      })}
      <circle cx="32" cy="32" r="12" fill="#0A0A0A" />
      <circle cx="32" cy="32" r="4" fill="#F59E0B" />
    </svg>
  );
}

function Dice() {
  return (
    <div className="grid h-11 w-11 grid-cols-2 grid-rows-2 place-items-center gap-1 rounded-lg border border-white/10 bg-black/90 p-2 shadow-card backdrop-blur">
      {[0, 1, 1, 0].map((v, i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full ${v ? 'bg-primary-500' : 'bg-transparent'}`}
        />
      ))}
    </div>
  );
}




