import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';
import { cx } from '../../utils/helpers';
import Badge from './Badge';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'primary',
  className,
}) {
  const alignClasses = {
    center: 'text-center items-center mx-auto',
    left: 'text-left items-start',
    right: 'text-right items-end ml-auto',
  };

  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={cx(
        'flex max-w-2xl flex-col gap-4',
        alignClasses[align],
        className
      )}
    >
      {eyebrow && (
        <motion.div variants={staggerItem}>
          <Badge tone={tone} dot>
            {eyebrow}
          </Badge>
        </motion.div>
      )}
      {title && (
        <motion.h2
          variants={staggerItem}
          className="text-balance font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]"
        >
          {title}
        </motion.h2>
      )}
      {description && (
        <motion.p
          variants={staggerItem}
          className={cx(
            'text-base leading-relaxed text-[#D4D4D4] sm:text-lg',
            align === 'center' && 'mx-auto max-w-xl'
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}




