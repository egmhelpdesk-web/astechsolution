import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { ArrowRight, Check, Sparkles, ArrowLeft, Share2, Download, ChevronRight, Home } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SmartImage from '../components/ui/SmartImage';
import { fadeUp, staggerContainer, staggerItem, VIEWPORT } from '../animations/variants';
import { subProducts } from '../data/subProducts';
import surveillanceHero from '../components/ui/Surveillance.png';
import asRmsHero from '../components/ui/AS RMS.jpeg';
import hotelManagementHero from '../components/ui/AS HMS.jpeg';
import techSupportHero from '../components/ui/Technical Support.jpeg';
import asCmsHero from '../components/ui/AS CMS.jpeg';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = subProducts.find((p) => p.id === slug);

  if (!product) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[60vh] items-center justify-center bg-black"
      >
        <div className="text-center px-6">
          <h1 className="font-display text-3xl font-bold text-white">Product Not Found</h1>
          <p className="mt-2 text-[#D4D4D4]">The product you're looking for doesn't exist.</p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-[9px] bg-[#E8A800] px-7 py-3 font-display font-bold text-black transition-colors hover:bg-[#C48F00]"
          >
            <ArrowLeft className="h-5 w-5" /> Back to Products
          </Link>
        </div>
      </motion.div>
    );
  }

  useSEO({
    title: `${product.name} | AS Tech Solution`,
    description: product.tagline,
  });

  return (
    <>
      {/* Breadcrumb - below navbar */}
      <section className="border-b border-[#343434] bg-black/30 backdrop-blur-sm">
        <div className="container-x">
          <nav className="flex items-center gap-2 text-sm py-3" aria-label="Breadcrumb">
            <Link
              to="/"
              className="flex items-center gap-1.5 text-[#D4D4D4] hover:text-[#E8A800] transition-colors"
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-[#343434]" />
            <Link
              to="/products"
              className="flex items-center gap-1.5 text-[#D4D4D4] hover:text-[#E8A800] transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="h-4 w-4 text-[#343434]" />
            <span className="text-white truncate max-w-[300px]" aria-current="page">
              {product.name}
            </span>
          </nav>
        </div>
      </section>

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0 mesh-strong" />
        <div className="absolute inset-x-0 top-0 h-px divider-glow" />
        <div className="container-x relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <Badge tone="gold" dot size="lg" className="mb-4">
                {product.category}
              </Badge>
              <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                {product.fullName}
              </h1>
              <p className="mt-4 text-xl leading-relaxed text-[#F5B400] font-medium">
                {product.tagline}
              </p>
              <p className="mt-6 text-base leading-relaxed text-[#D4D4D4] max-w-xl">
                {product.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/contact" rightIcon={<ArrowRight className="h-5 w-5" />} size="lg">
                  Request a Quote
                </Button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-[9px] border-2 border-[#E8A800]/50 bg-transparent px-7 py-3 font-display font-bold text-[#E8A800] transition-colors hover:bg-[#E8A800]/10"
                >
                  Contact Sales
                </Link>
              </div>
            </motion.div>
<motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
              <div className="relative">
                {product.id === 'surveillance-system' ? (
                  <img
                    src={surveillanceHero}
                    alt={product.name}
                    className="aspect-[4/3] w-full object-contain rounded-3xl"
                  />
                ) : product.id === 'as-rms' || product.id === 'hotel-management-system' || product.id === 'technical-support' || product.id === 'as-cms' ? (
                  <div
                    className="aspect-[4/3] w-full relative overflow-hidden rounded-3xl"
                    style={{
                      WebkitMaskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                      maskImage: 'radial-gradient(ellipse at center, black 60%, transparent 100%)',
                    }}
                  >
                    <img
                      src={product.id === 'as-rms' ? asRmsHero : product.id === 'hotel-management-system' ? hotelManagementHero : product.id === 'technical-support' ? techSupportHero : asCmsHero}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <SmartImage
                    name={product.heroImage || product.image}
                    alt={product.name}
                    className="aspect-[4/3]"
                    imgClassName="object-contain"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Billboard Display Section - Winning Number Display only */}
      {product.id === 'winning-number-display' && (
        <section className="relative overflow-hidden bg-[#FFFDF9]">
          <div className="container-x billboard-section-one relative py-16 lg:py-24">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                <div className="relative">
                  <SmartImage
                    name="billboard-box"
                    ext="png"
                    alt="Winning Number Display System"
                    className="w-full h-auto"
                    imgClassName="object-contain w-full h-auto"
                  />
                </div>
                <div className="space-y-6">
                  <h2 className="font-display text-3xl lg:text-4xl font-bold text-black">
                    One Unit for Everything
                  </h2>
                  <p className="text-lg leading-relaxed text-[#343434]">
                    A high-performance display solution supporting up to 100 customizable screen layouts, with seamless switching and centralized control for your entire gaming floor. Upgrade your casino with smarter display technology!
                  </p>
                  <h3 className="font-display text-xl font-bold text-black pt-4 border-t border-[#E8A800]/30">
                    Games
                  </h3>
                  <div className="space-y-2 text-base leading-relaxed text-[#343434]">
                    <div className="flex items-start gap-2"><span>•</span> Roulette (major 3rd party wheels supported)</div>
                    <div className="flex items-start gap-2"><span>•</span> Baccarat (i-Shoe, Angel Eye and Bee-tek card shoes supported)</div>
                    <div className="flex items-start gap-2"><span>•</span> Punto Banco (i-Shoe, Angel Eye and Bee-tek card shoes supported)</div>
                    <div className="flex items-start gap-2"><span>•</span> Blackjack (Keypad entry for dealer-only hand totals)</div>
                    <div className="flex items-start gap-2"><span>•</span> Sic Bo (Keypad entry for dice values)</div>
                    <div className="flex items-start gap-2"><span>•</span> Other games can be reproduced using graphics and pay tables</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Billboard Display Section 2 - Winning Number Display only */}
      {product.id === 'winning-number-display' && (
        <section className="relative overflow-hidden bg-[#1c1911]">
          <div className="absolute inset-0 bg-[var(--mesh-strong)]" />
          <div className="container-x billboard-section-two relative py-16 lg:py-24">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                <div className="space-y-6">
                  <h2 className="font-display text-3xl lg:text-4xl font-bold text-white">
                    Beautiful HD Displays
                  </h2>
                  <p className="text-lg leading-relaxed text-[#D4D4D4]">
                    Billboard Displays have been completely redesigned for 2020. Now built around an easy-access clamshell chassis, displays have far greater internal space and can fully house a Billboard Display controller, with a single power cable supplying the entire unit. LED strips are brighter and protrude slightly from the sides for greater visibility, and a new anti-reflective coating further enhances the look of the display.
                  </p>
                  <h3 className="font-display text-xl font-bold text-white pt-4 border-t border-[#E8A800]/30">
                    Features
                  </h3>
                  <div className="space-y-2 text-base leading-relaxed text-[#D4D4D4]">
                    <div className="flex items-start gap-2"><span>•</span> Single-sided, dual-sided (cloned) or dual-sided (independent)</div>
                    <div className="flex items-start gap-2"><span>•</span> Coloured LED strips with intelligent software integration</div>
                    <div className="flex items-start gap-2"><span>•</span> Full range of finishes, including black and gold</div>
                    <div className="flex items-start gap-2"><span>•</span> 23.8″, 27″ or 32″, portrait or landscape</div>
                    <div className="flex items-start gap-2"><span>•</span> Custom poles and mounting</div>
                    <div className="flex items-start gap-2"><span>•</span> Anti-reflective glass</div>
                  </div>
                </div>
                <div className="relative">
                  <SmartImage
                    name="billboard-1"
                    ext="png"
                    alt="Winning Number Display System"
                    className="w-full h-auto"
                    imgClassName="object-contain w-full h-auto"
                  />
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-px divider-glow" />
          </div>
        </section>
      )}
    </>
  );
}