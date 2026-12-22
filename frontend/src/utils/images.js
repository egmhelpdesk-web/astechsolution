/**
 * Centralised image helpers.
 * Uses a deterministic gradient/SVG placeholder so the site works without
 * binary assets. Swap out to real image URLs by editing `imageFor`.
 */

const PALETTES = [
  ['#F59E0B', '#FDE68A'],
  ['#D97706', '#F59E0B'],
  ['#FDE68A', '#F59E0B'],
  ['#F59E0B', '#D97706'],
  ['#F59E0B', '#D97706'],
  ['#FDE68A', '#F59E0B'],
];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

/**
 * Return a full URL for a named image.
 * @param {string} name  key like 'roulette-1'
 * @param {string} ext   optional extension
 */
export function imageFor(name, ext = 'jpg') {
  return `/images/${name}.${ext}`;
}

/**
 * Deterministic SVG placeholder based on the image name. Used as `src`
 * fallback / blur / preview.
 */
export function placeholderFor(name, w = 800, h = 600) {
  const palette = PALETTES[hashString(name) % PALETTES.length];
  const label = name
    .split(/[-_]/)
    .map((w) => w[0]?.toUpperCase() + w.slice(1))
    .join(' ');

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${palette[0]}"/>
          <stop offset="1" stop-color="${palette[1]}"/>
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <rect width="${w}" height="${h}" fill="url(#g)" opacity="0"/>
      <circle cx="${w / 2}" cy="${h / 2}" r="${Math.min(w, h) / 5}" fill="#ffffff" opacity="0.18"/>
      <circle cx="${w / 2}" cy="${h / 2}" r="${Math.min(w, h) / 8}" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.4"/>
      <text x="${w / 2}" y="${h / 2 + 14}" font-family="Poppins, Arial, sans-serif" font-size="${Math.round(Math.min(w, h) / 16)}" font-weight="700" fill="#ffffff" text-anchor="middle">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Deterministic aspect-ratio object for masonry layouts. */
export function ratioFor(name) {
  const h = 55 + (hashString(name) % 45); // 55% – 99% of width
  return { width: 800, height: Math.round((800 * h) / 100) };
}


