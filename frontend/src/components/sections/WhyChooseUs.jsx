import { motion } from 'framer-motion';
import { Award, ShieldCheck, Lightbulb, Handshake, Star, Timer } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { fadeUp, staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';

const reasons = [
  {
    icon: Award,
    title: 'World-Class Quality',
    text: 'Certified, tournament-grade equipment from the world’s leading manufacturers — every item built and tested to the highest standards.',
  },
  {
    icon: Timer,
    title: 'On-Time Delivery',
    text: 'Proven turnkey execution. We plan meticulously so your venue opens on schedule — from procurement to final calibration.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & Trust',
    text: 'Full regulatory compliance, complete documentation and transparent processes. No shortcuts, no compromises.',
  },
  {
    icon: Lightbulb,
    title: 'Bespoke Innovation',
    text: 'Custom tables, smart technology and forward-looking design that future-proof your venue and elevate the player experience.',
  },
  {
    icon: Handshake,
    title: 'Lifetime Partnership',
    text: 'We stay with you after opening — preventive maintenance, genuine parts, 24/7 helpdesk and long-term support contracts.',
  },
  {
    icon: Star,
    title: 'Global Track Record',
    text: '250+ venues equipped across 40+ countries, trusted by flagship operators, integrated resorts and boutique clubs alike.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section relative overflow-hidden bg-black scroll-margin">
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="The AS Tech Solution advantage"
          description="What sets AS Tech Solution apart — a rare combination of craftsmanship, technology and true end-to-end partnership."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {reasons.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              className="card-surface group relative overflow-hidden rounded-xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E8A800]"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8A800]/10 p-3.5 text-[#E8A800] shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">{text}</p>
              <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#E8A800]/5 transition-all duration-300 group-hover:scale-150" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}