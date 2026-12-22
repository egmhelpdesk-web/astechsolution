import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { cx } from '../../utils/helpers';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/80 text-gold-400 shadow-soft backdrop-blur transition-all hover:bg-black hover:shadow-lift"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href="https://wa.me/9779861185140?text=Hi%20AS%20Tech%20Solution%2C%20I%27d%20like%20a%20quote."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={cx(
          'group relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lift transition-transform hover:scale-110'
        )}
        style={{
          backgroundImage: 'linear-gradient(135deg, #F59E0B, #D97706)',
        }}
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#F59E0B]" />
        <MessageCircle className="relative h-6 w-6" />
      </a>
    </div>
  );
}




