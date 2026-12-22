import { cx } from '../../utils/helpers';

export default function Card({
  children,
  className,
  hover = true,
  as: Tag = 'div',
  ...rest
}) {
  return (
    <Tag
      className={cx(
        'card-surface relative overflow-hidden transition-all duration-300',
        hover && 'hover:-translate-y-1.5 hover:shadow-lift hover:border-primary-200',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}




