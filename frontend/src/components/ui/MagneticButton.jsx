import { useRef, useState } from 'react';
import { cx } from '../../utils/helpers';

/**
 * Button that magnetically follows the cursor within its bounds.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.35,
  as: Tag = 'button',
  ...rest
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const onMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  return (
    <Tag
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        reset();
      }}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: hovering ? 'transform 0.15s ease-out' : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={cx('inline-block', className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}




