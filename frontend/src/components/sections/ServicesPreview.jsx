import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MonitorPlay,
  Table2,
  Layers,
  CircleDot,
  Wrench,
  LayoutDashboard,
} from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';

const featured = [
  {
    icon: MonitorPlay,
    title: 'Casino Management System',
    text: 'A turnkey Casino Management System for slots, tables, cashiering, administration, membership, promotions, reporting, monitoring, and compliance.',
    color: 'from-[#E8A800] to-[#E8A800]',
  },
  {
    icon: Table2,
    title: 'Server-Based Software',
    text: 'A Server-Based Gaming platform for land-based casinos and game providers, built for faster rollouts, stronger compliance, and lower operational overhead.',
    color: 'from-[#E8A800] to-[#E8A800]',
  },
  {
    icon: CircleDot,
    title: 'Game Accessory & Metering',
    text: 'A Central Electronic Monitoring System delivering trusted meter collection and compliance reporting delivering on strict regulatory standards and audit-ready transparency.',
    color: 'from-[#E8A800] to-[#E8A800]',
  },
  {
    icon: Layers,
    title: 'Multi-Purpose Terminals',
    text: 'A Multi-Purpose Terminal for Server-Based Gaming, built to showcase games and promotions in crisp full HD graphics that draw attention and keep players engaged.',
    color: 'from-[#E8A800] to-[#E8A800]',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    text: 'A comprehensive maintenance and support service for all our products, ensuring optimal performance and minimal downtime.',
    color: 'from-[#E8A800] to-[#E8A800]',
  },
  {
    icon: LayoutDashboard,
    title: 'Surveillance & Analytics',
    text: 'A self-service terminal for player promotions and cash transactions, delivering fast, convenient service while reducing queues and operational workload.',
    color: 'from-[#E8A800] to-[#E8A800]',
  },
];

export default function ServicesPreview() {
  return (
    <section className="section relative overflow-hidden bg-black">
      <div className="container-x relative">
        <div className="flex flex-col items-start gap-4">
          <div>
            <p className="year-record text-[#E8A800] text-xs font-bold uppercase tracking-[3px] mb-2">
              Products
            </p>
            <SectionHeader
              align="left"
              eyebrow=""
              title="Featured Products"
              description="Innovative systems and platforms for land-based operators, built to scale, integrate, and perform."
            />
          </div>
          <Badge tone="gold" className="shrink-0 self-center justify-center min-w-[150px]">
            6 Core Products
          </Badge>

        </div>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featured.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              className="card-surface group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E8A800]"
            >
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-xl bg-[#E8A800]/10 p-3 text-[#E8A800] shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">{text}</p>
              {/* <div className="mt-4 flex items-center gap-2 text-[#E8A800] font-medium text-sm">
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div> */}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}