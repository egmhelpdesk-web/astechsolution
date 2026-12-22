import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cx } from '../../utils/helpers';

export default function Accordion({
  items = [],
  defaultOpen = null,
  tone = 'primary',
  className,
}) {
  const [openId, setOpenId] = useState(defaultOpen);

  const activeColor =
    tone === 'accent'
      ? 'text-accent-600'
      : tone === 'gold'
      ? 'text-gold-600'
      : 'text-primary-600';

  return (
    <div className={cx('flex flex-col gap-3', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={cx(
              'card-surface overflow-hidden rounded-2xl transition-all duration-300',
              isOpen && 'border-primary-200 shadow-lift'
            )}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base font-semibold text-ink-900 sm:text-lg">
                {item.question}
              </span>
              <span
                className={cx(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-200 bg-ink-100 transition-all duration-300',
                  isOpen ? `${activeColor} rotate-45 border-transparent` : 'text-ink-500'
                )}
              >
                <Plus className="h-5 w-5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-500 sm:px-6">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}




