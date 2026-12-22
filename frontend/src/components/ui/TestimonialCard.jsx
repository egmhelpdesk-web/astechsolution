import { Star, Quote } from 'lucide-react';
import { cx } from '../../utils/helpers';

export default function TestimonialCard({ testimonial, className }) {
  return (
    <div
      className={cx(
        'card-surface relative flex h-full flex-col gap-4 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E8A800] sm:p-7',
        className
      )}
    >
      <Quote className="absolute right-5 top-5 h-8 w-8 text-[#E8A800]/10" />

      <div className="flex items-center gap-1">
        {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-[#E8A800] text-[#E8A800]" />
        ))}
      </div>

      <p className="text-[15px] leading-relaxed text-[#D4D4D4]">
        “{testimonial.quote}”
      </p>

      <div className="mt-auto flex items-center gap-3 border-t border-[#222] pt-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8A800] font-display text-sm font-bold text-black">
          {testimonial.avatar}
        </span>
        <div>
          <p className="font-display text-sm font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs text-[#888]">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
}




