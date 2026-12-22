import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import Badge from '../components/ui/Badge';
import { staggerContainer, staggerItem, VIEWPORT } from '../animations/variants';

const galleryItems = [
  { name: 'gallery-vip-suite', label: 'VIP Suite', category: 'Interiors', ratio: 'aspect-[4/5]' },
  { name: 'gallery-blackjack', label: 'Custom Blackjack', category: 'Tables', ratio: 'aspect-[3/4]' },
  { name: 'gallery-slot-floor', label: 'Slot Floor', category: 'Slots', ratio: 'aspect-[3/4]' },
  { name: 'gallery-roulette', label: 'Roulette Table', category: 'Tables', ratio: 'aspect-[4/3]' },
  { name: 'gallery-poker-room', label: 'Poker Room', category: 'Interiors', ratio: 'aspect-[3/4]' },
  { name: 'gallery-interior-bar', label: 'Casino Bar', category: 'Interiors', ratio: 'aspect-[4/5]' },
  { name: 'gallery-craps', label: 'Craps Table', category: 'Tables', ratio: 'aspect-[3/4]' },
  { name: 'gallery-casino-lobby', label: 'Grand Lobby', category: 'Interiors', ratio: 'aspect-[16/10]' },
  { name: 'gallery-slot-cabinet', label: 'Slot Cabinet', category: 'Slots', ratio: 'aspect-[4/3]' },
  { name: 'gallery-baccarat', label: 'Baccarat Table', category: 'Tables', ratio: 'aspect-[3/4]' },
  { name: 'gallery-vip-salons', label: 'VIP Salons', category: 'Interiors', ratio: 'aspect-[4/5]' },
  { name: 'gallery-light-arch', label: 'Lighting Arch', category: 'Interiors', ratio: 'aspect-[3/4]' },
];

const CATEGORIES = ['All', 'Tables', 'Slots', 'Interiors'];

export default function Gallery() {
  useSEO({
    title: 'Gallery',
    description:
      'Browse the AS Tech Solution gallery — custom tables, slot floors, VIP interiors and casino craftsmanship from around the world.',
  });

  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = useMemo(
    () => (active === 'All' ? galleryItems : galleryItems.filter((g) => g.category === active)),
    [active]
  );

  // Close lightbox with Escape
  useEffect(() => {
    if (lightbox === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % filtered.length);
      if (e.key === 'ArrowLeft') setLightbox((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, filtered.length]);

  const prev = () => setLightbox((lightbox - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox((lightbox + 1) % filtered.length);

  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="absolute inset-0 mesh-strong" />
        <div className="absolute inset-x-0 top-0 h-px divider-glow" />
        <div className="container-x relative text-center">
          <motion.div variants={staggerContainer(0.12)} initial="hidden" animate="visible">
            <motion.div variants={staggerItem}>
              <Badge tone="primary" dot size="lg" className="mx-auto">
                Gallery
              </Badge>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl"
            >
              Inside <span className="text-gradient">our world</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
            >
              A glimpse of the craftsmanship, interiors and installations behind AS Tech Solution.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section relative overflow-hidden bg-black/60 pt-0">
        <div className="absolute inset-0 mesh opacity-40" />
        <div className="container-x relative">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActive(cat);
                  setLightbox(null);
                }}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                  active === cat
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-soft'
                    : 'border border-ink-200 bg-ink-100 text-ink-600 hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry */}
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((item, i) => (
              <motion.button
                key={item.name}
                variants={staggerItem}
                type="button"
                onClick={() => setLightbox(i)}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 to-secondary-500 ${item.ratio} ${
                  i % 5 === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
              >
                <img
                  src={`/images/${item.name}.jpg`}
                  alt={item.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback to placeholder-style gradient
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-left opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <span>
                    <span className="block font-display text-sm font-bold text-white">
                      {item.label}
                    </span>
                    <span className="block text-xs text-white/75">{item.category}</span>
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/95 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-black/10 text-white transition-colors hover:bg-black/20"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(null);
              }}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-black/10 text-white transition-colors hover:bg-black/20 sm:left-8"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.figure
              key={filtered[lightbox].name}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`/images/${filtered[lightbox].name}.jpg`}
                alt={filtered[lightbox].label}
                className="max-h-[78vh] w-auto rounded-2xl object-contain shadow-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <figcaption className="mt-4 text-center">
                <span className="font-display text-lg font-bold text-white">
                  {filtered[lightbox].label}
                </span>
                <span className="ml-3 text-sm text-white/60">{filtered[lightbox].category}</span>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-black/10 text-white transition-colors hover:bg-black/20 sm:right-8"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}




