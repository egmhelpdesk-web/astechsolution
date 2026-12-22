import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { fadeLeft, fadeRight, VIEWPORT } from '../../animations/variants';
import { products } from '../../data/products';

export default function ProductsPreview() {
  const [first, second] = products.slice(0, 2);

  const ProductBlock = ({ product, flip }) => (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <motion.div
        variants={flip ? fadeRight : fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="relative"
      >
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#E8A800]/20 blur-2xl" />
        <SmartImage
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] rounded-3xl shadow-lift"
        />
      </motion.div>

      <motion.div
        variants={flip ? fadeLeft : fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        <span className="text-xs font-bold uppercase tracking-widest text-[#E8A800]">
          {product.category}
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
          {product.name}
        </h3>
        <p className="mt-1 font-medium text-[#E8A800]">{product.tagline}</p>
        <p className="mt-4 text-[#D4D4D4]">{product.description}</p>

        <ul className="mt-5 space-y-2">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5 text-sm font-medium text-[#D4D4D4]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E8A800]/10 text-[#E8A800]">
                <Check className="h-3 w-3" />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Button to="/products" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
            View {product.name}
          </Button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <section className="section relative overflow-hidden bg-black scroll-margin">
      <div className="container-x">
        <SectionHeader
          eyebrow="Signature Products"
          title="Powering the Future of Gaming"
          description="Explore our specialized range of casino technology and IT solutions, engineered for performance, reliability, and seamless operations."
        />

        <div className="mt-16 flex flex-col gap-20">
          <ProductBlock product={first} flip={false} />
          <ProductBlock product={second} flip />
        </div>

        <div className="mt-16 flex justify-center">
          <Button to="/products" rightIcon={<ArrowRight className="h-4 w-4" />}>
            Browse All Products
          </Button>
        </div>
      </div>
    </section>
  );
}