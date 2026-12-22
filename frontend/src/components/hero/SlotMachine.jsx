import { cx } from '../../utils/helpers';

const REELS = [
  ['A', '♠', '7', '♦', 'A', '♠', '7', '♦', 'A'],
  ['7', '♥', 'A', '♣', '7', '♥', 'A', '♣', '7'],
  ['♣', 'A', '♦', '7', '♣', 'A', '♦', '7', '♣'],
];

/**
 * Animated SVG slot-machine with spinning reels, neon gradient frame
 * and pulsing "JACKPOT" banner.
 */
export default function SlotMachine({ className }) {
  return (
    <div
      className={cx(
        'relative w-full max-w-[340px] sm:max-w-[380px] select-none',
        className
      )}
      aria-hidden="true"
    >
      {/* Glow behind */}
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-primary-500/25 via-secondary-500/20 to-accent-500/15 blur-2xl" />

      <svg viewBox="0 0 340 420" className="w-full drop-shadow-2xl">
        <defs>
          <linearGradient id="slot-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F59E0B" />
            <stop offset="0.5" stopColor="#FDE68A" />
            <stop offset="1" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="slot-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="slot-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FDE68A" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
          <radialGradient id="slot-lever" cx="0.4" cy="0.3" r="1">
            <stop offset="0" stopColor="#F59E0B" />
            <stop offset="1" stopColor="#B45309" />
          </radialGradient>
          <clipPath id="reel-window">
            <rect x="38" y="86" width="264" height="132" rx="18" />
          </clipPath>
        </defs>

        {/* Body */}
        <rect x="12" y="12" width="316" height="396" rx="38" fill="url(#slot-frame)" opacity="0.25" />
        <rect x="20" y="20" width="300" height="380" rx="32" fill="url(#slot-frame)" />

        {/* Top light strip */}
        <circle cx="66" cy="44" r="6" className="animate-pulse-glow" fill="#FDE68A" />
        <circle cx="170" cy="38" r="8" className="animate-pulse-glow" fill="#F59E0B" />
        <circle cx="274" cy="44" r="6" className="animate-pulse-glow" fill="#FDE68A" />

        {/* Marquee text */}
        <rect x="46" y="52" width="248" height="24" rx="12" fill="#0A0A0A" />
        <text
          x="170"
          y="69"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontSize="14"
          letterSpacing="4"
          fill="url(#slot-gold)"
          className="shimmer-text"
        >
          JACKPOT
        </text>

        {/* Reel window */}
        <rect x="34" y="80" width="272" height="144" rx="22" fill="#0A0A0A" />
        <g clipPath="url(#reel-window)">
          {REELS.map((reel, r) => (
            <g key={r}>
              <rect
                x={38 + r * 90}
                y="86"
                width="84"
                height="132"
                rx="14"
                fill="url(#slot-glass)"
              />
              <g className="animate-slot-spin" style={{ animationDelay: `${r * 0.25}s` }}>
                {reel.map((sym, i) => (
                  <text
                    key={i}
                    x={38 + r * 90 + 42}
                    y={104 + i * 30}
                    textAnchor="middle"
                    fontFamily="Poppins, sans-serif"
                    fontWeight="800"
                    fontSize="24"
                    fill={i % 2 === 0 ? '#F59E0B' : '#D97706'}
                  >
                    {sym}
                  </text>
                ))}
              </g>
            </g>
          ))}
        </g>
        {/* Window divider lines */}
        <line x1="128" y1="84" x2="128" y2="220" stroke="#0A0A0A" strokeWidth="3" opacity="0.5" />
        <line x1="218" y1="84" x2="218" y2="220" stroke="#0A0A0A" strokeWidth="3" opacity="0.5" />
        <rect x="34" y="80" width="272" height="144" rx="22" fill="none" stroke="#FDE68A" strokeWidth="3" opacity="0.85" />

        {/* Buttons */}
        <circle cx="86" cy="286" r="16" fill="#0A0A0A" />
        <circle cx="86" cy="286" r="11" fill="url(#slot-lever)" />
        <circle cx="170" cy="292" r="14" fill="#0A0A0A" />
        <circle cx="170" cy="292" r="10" fill="#FDE68A" />
        <circle cx="254" cy="286" r="16" fill="#0A0A0A" />
        <circle cx="254" cy="286" r="11" fill="#F59E0B" />

        {/* Coin slot + lever */}
        <rect x="148" y="252" width="44" height="14" rx="7" fill="#0A0A0A" />
        <rect x="154" y="254" width="32" height="10" rx="5" fill="url(#slot-gold)" />
        <path d="M300 130 L312 118 Q322 108 322 92 Q322 74 306 76 Q298 77 300 88 Z" fill="#0A0A0A" />
        <circle cx="307" cy="92" r="12" fill="url(#slot-lever)" stroke="#0A0A0A" strokeWidth="4" />

        {/* Base */}
        <rect x="60" y="330" width="220" height="52" rx="20" fill="#0A0A0A" />
        <text
          x="170"
          y="362"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="3"
          fill="url(#slot-gold)"
        >
          AS
        </text>

        {/* Bottom lights */}
        <circle cx="86" cy="412" r="6" className="animate-pulse-glow" fill="#FDE68A" />
        <circle cx="170" cy="416" r="6" className="animate-pulse-glow" fill="#F59E0B" style={{ animationDelay: '0.6s' }} />
        <circle cx="254" cy="412" r="6" className="animate-pulse-glow" fill="#FDE68A" style={{ animationDelay: '1.2s' }} />
      </svg>
    </div>
  );
}





