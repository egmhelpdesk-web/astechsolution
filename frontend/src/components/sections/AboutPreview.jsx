import { motion } from 'framer-motion';
import { ArrowRight, Award, Globe2, HandshakeIcon, Sparkles } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import ImageCard from '../ui/ImageCard';
import { fadeLeft, fadeRight, staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';

// const points = [
//   { icon: Award, text: 'Three decades of world-class delivery' },
//   { icon: Globe2, text: 'Trusted in 35+ countries' },
//   { icon: HandshakeIcon, text: '200+ sites equipped end-to-end' },
// ];

export default function AboutPreview() {
  return (
    <section className="section relative overflow-hidden bg-black scroll-margin">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="relative"
          >
            <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-[#E8A800]/15 blur-2xl" />
            <ImageCard
              src="/images/CCTV.jpg"
              alt="AS Tech Solution craftsmanship"
              className="aspect-[4/3] shadow-lift"
            />
            {/* <div className="glass-strong absolute -bottom-6 -right-4 flex items-center gap-4 rounded-2xl px-5 py-4 sm:-right-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8A800] text-black">
                <Sparkles className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">200+</p>
                <p className="text-xs text-[#888]">Sites delivered</p>
              </div>
            </div> */}
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <SectionHeader
              align="left"
              eyebrow="About AS Tech Solution"
              title="Advanced Casino Surveillance & Security Systems"
              description="We are a trusted provider of specialized casino surveillance and monitoring solutions. Our skilled technicians design, install, and maintain precision camera networks, command centers, and 24/7 security infrastructure to safeguard gaming floors and high-value assets."
            />

            <motion.ul
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mt-6 space-y-3"
            >
              {/* {points.map(({ icon: Icon, text }) => (
                <motion.li
                  key={text}
                  variants={staggerItem}
                  className="flex items-center gap-3 text-[#D4D4D4]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8A800]/10 text-[#E8A800]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-medium">{text}</span>
                </motion.li>
              ))} */}
            </motion.ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/about" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Discover Our Story
              </Button>
              {/* <Badge tone="gold">Est. 1992</Badge> */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}