import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';

const galleryItems = [
  { name: 'gallery-vip-suite', alt: 'VIP casino suite interior', span: 'md:col-span-2 md:row-span-2' },
  { name: 'gallery-blackjack', alt: 'Custom blackjack table', span: '' },
  { name: 'gallery-slot-floor', alt: 'Slot machine floor', span: '' },
  { name: 'gallery-roulette', alt: 'Roulette table detail', span: '' },
  { name: 'gallery-poker-room', alt: 'Tournament poker room', span: 'md:col-span-2' },
];

export default function GalleryPreview() {
  return (
    <section className="section relative overflow-hidden bg-black/60">
      <div className="absolute inset-0 mesh opacity-40" />
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Gallery"
          title="Inside our world"
          description="A glimpse of the craftsmanship, interiors and installations behind AS Tech Solution."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4"
        >
          {galleryItems.map((item) => (
            <motion.div
              key={item.name}
              variants={staggerItem}
              className={`group relative overflow-hidden rounded-3xl ${item.span}`}
            >
              <SmartImage
                name={item.name}
                alt={item.alt}
                className="h-full w-full"
                imgClassName="transition-all duration-500 group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 translate-y-2 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.alt}
              </span>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button to="/gallery" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Explore Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
}




