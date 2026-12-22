import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SmartImage from '../components/ui/SmartImage';
import { fadeLeft, fadeRight, staggerContainer, staggerItem, VIEWPORT } from '../animations/variants';
import { products } from '../data/products';

export default function Products() {
  useSEO({
    title: 'Products',
    description:
      "Browse AS Tech Solution's flagship products — precision roulette tables, tournament blackjack, platinum poker sets, slot terminals, craps tables and VIP interiors.",
  });

  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="absolute inset-0 mesh-strong" />
        <div className="absolute inset-x-0 top-0 h-px divider-glow" />
        <div className="container-x relative text-center">
          <motion.div variants={staggerContainer(0.12)} initial="hidden" animate="visible">
            <motion.div variants={staggerItem}>
              <Badge tone="primary" dot size="lg" className="mx-auto">
                Signature Products
              </Badge>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl"
            >
            <span className='text-white'>Engineering the</span> <span className="text-gradient">finest gaming equipment</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
            >
              A curated portfolio of our flagship products & designed in-house, built to
              tournament standards and trusted by venues across the globe.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Alternating showcase */}
      <section className="section relative overflow-hidden bg-black/60 pt-0">
        <div className="absolute inset-0 mesh opacity-40" />
        <div className="container-x relative">
          <div className="flex flex-col gap-20 lg:gap-28">
            {products.map((product, i) => {
              const flip = i % 2 === 1;
              return (
                <div
                  key={product.id}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  {/* Visual */}
                  <motion.div
                    variants={flip ? fadeRight : fadeLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT}
                    className="relative"
                  >
                    <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-gold-400/20 blur-2xl" />
                    <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-secondary-500/20 blur-2xl" />
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      className="aspect-[4/3] rounded-3xl shadow-lift"
                    />
                    <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wide text-white shadow-soft">
                      {product.category}
                    </span>
                  </motion.div>

                  {/* Copy */}
                  <motion.div
                    variants={flip ? fadeLeft : fadeRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary-700">
                      {String(i + 1).padStart(2, '0')} — {product.category}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-white-900 sm:text-3xl">
                      {product.name}
                    </h2>
                    <p className="mt-1 font-medium text-gold-600">{product.tagline}</p>
                    <p className="mt-4 text-white-500">{product.description}</p>

                    <ul className="mt-5 space-y-2.5">
                      {product.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2.5 text-sm font-medium text-white-700"
                        >
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-500/10 text-primary-600">
                            <Check className="h-3 w-3" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <Button to="/contact" rightIcon={<ArrowRight className="h-4 w-4" />}>
                        Request a Quote
                      </Button>
                      <Link
                        to={`/products/${product.id}`}
                        className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#E8A800]/50 bg-transparent px-6 py-3 font-display font-bold text-[#E8A800] transition-colors hover:bg-[#E8A800]/10"
                      >
                        View Details <ArrowRight className="h-4 w-4" />
                      </Link>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600">
                      </span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Category badges */}
          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-20 flex flex-wrap items-center justify-center gap-3"
          >
            {['Roulette', 'Table Games', 'Poker Accessories', 'Slot Machines', 'Interiors'].map(
              (cat) => (
                <motion.span key={cat} variants={staggerItem}>
                  <Badge tone="white">{cat}</Badge>
                </motion.span>
              )
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}




