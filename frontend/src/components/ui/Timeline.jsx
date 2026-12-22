import { motion } from 'framer-motion';
import { fadeUp, VIEWPORT } from '../../animations/variants';
import { cx } from '../../utils/helpers';

/**
 * Vertical milestone timeline.
 */
export default function Timeline({ items = [], className }) {
  return (
    <div className={cx('relative', className)}>
      {/* Vertical line */}
      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#E8A800] via-[#E8A800] to-[#E8A800] sm:left-1/2 sm:-translate-x-1/2" />

      <div className="flex flex-col gap-10">
        {items.map((item, i) => {
          const left = i % 2 === 0;
          return (
            <motion.div
              key={item.year}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              transition={{ delay: i * 0.05 }}
              className={cx(
                'relative flex items-start gap-6 sm:w-1/2 sm:items-center',
                left
                  ? 'sm:mr-auto sm:flex-row-reverse sm:text-right sm:pr-12'
                  : 'sm:ml-auto sm:flex-row sm:pl-12',
                'pl-10 sm:pl-0'
              )}
            >
              {/* Dot */}
              <span className="absolute left-0 top-1.5 sm:top-1/2 sm:-translate-y-1/2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-primary-500 to-secondary-500 shadow-soft ring-4 ring-primary-500/15">
                  <span className="h-2 w-2 rounded-full bg-ink-100" />
                </span>
              </span>

              <div
                className={cx(
                  'card-surface rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:flex-1',
                  left ? 'sm:items-end' : ''
                )}
              >
                <span className="font-display text-sm font-bold text-gradient">{item.year}</span>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}




