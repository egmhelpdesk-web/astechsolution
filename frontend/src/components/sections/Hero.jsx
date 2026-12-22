import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../animations/variants';
import asTechSolution from '../ui/AS Tech Solution.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#050505]" style={{ minHeight: '617px' }}>
      {/* Background glows */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 75% 30%, rgba(0, 65, 140, 0.15) 0%, transparent 55%), radial-gradient(ellipse at 80% 20%, rgba(190, 151, 42, 0.20) 0%, transparent 50%)',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,180,0,0.06)_0%,_transparent_60%)]" />

      <div
        className="hero-container mx-auto w-full px-6 lg:px-8"
        style={{ width: 'min(1158px, calc(100% - 40px))', marginInline: 'auto', minHeight: '617px', display: 'grid', gridTemplateColumns: '530px minmax(0, 1fr)', alignItems: 'center', position: 'relative' }}
      >
        {/* Left — text content */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
          className="hero-content flex flex-col items-start w-full"
          style={{ maxWidth: '560px', position: 'relative', zIndex: 2 }}
        >
          {/* <motion.div variants={staggerItem}>
            <span className="inline-flex items-center gap-2 text-sm font-medium border border-[#F5B400]/40 rounded-full px-4 py-1.5 text-[#F5B400] bg-black/40">
              <span className="h-2 w-2 rounded-full bg-[#F5B400]" />
              Since 2018
            </span>
          </motion.div> */}

          <motion.h1
            variants={staggerItem}
            className="font-sans font-bold text-[42px] leading-[1.25] tracking-tight text-white"
            style={{ lineHeight: '1.25', whiteSpace: 'pre-line' }}
          >
            Enhancing Customer Experience{'\n'}
            <span style={{ color: '#F5B400' }}>to Provide the Best Possible</span>{'\n'}
            Gaming Experience
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="font-sans text-[16px] leading-[1.8] text-[#D1D5DB]"
            style={{ marginTop: '48px', maxWidth: '560px' }}
          >
            AS Tech Solution pioneered card-based cashless gaming and continues to lead with a
            portfolio of innovative gaming products across cashless gaming, player
            engagement, kiosks and terminals, and analytics. Trusted by operators
            worldwide since 2018.
          </motion.p>

          <motion.div variants={staggerItem}>
            <strong className="block text-[14px] font-bold text-white mb-6 tracking-wider">
              INNOVATIVE · TRUSTED · SECURE · PROFESSIONAL · SOLUTIONS
            </strong>
          </motion.div>

          <motion.div variants={staggerItem} className="flex items-center gap-[30px]">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[9px] bg-[#EBA900] px-7 py-3.5 font-sans font-bold text-black transition-all duration-300 hover:bg-[#C48F00]"
              style={{ width: '192px', height: '52px' }}
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[9px] border-2 border-[#EBA900] bg-transparent px-6 py-3.5 font-sans font-bold text-[#EBA900] transition-all duration-300 hover:bg-[#EBA900]/10"
              style={{ width: '167px', height: '52px' }}
            >
              Contact Sales
            </Link>
          </motion.div>
        </motion.div>

        {/* Right — technology image (absolute, behind text) */}
        <div
          className="hero-image pointer-events-none"
          style={{
            position: 'absolute',
            right: '-210px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '840px',
            height: '472px',
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: '840px',
              height: '472px',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 90%, transparent 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 15%, black 90%, transparent 100%)',
              WebkitMaskComposite: 'source-in',
              maskComposite: 'intersect',
            }}
          >
            <img
              src={asTechSolution}
              alt="AS Tech Solution"
              style={{
                width: '840px',
                height: '472px',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5B400]/50 to-transparent" />
    </section>
  );
}