import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  MonitorPlay,
  Table,
  Layers,
  CircleDot,
  LayoutDashboard,
  Wrench,
  ShieldCheck,
  Headset,
  Building2,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import useSEO from '../hooks/useSEO';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { staggerContainer, staggerItem, VIEWPORT } from '../animations/variants';
import { services } from '../data/services';

const iconMap = {
  Slots: MonitorPlay,
  Table,
  Cards: Layers,
  Roulette: CircleDot,
  Layout: LayoutDashboard,
  Wrench,
  ShieldCheck,
  Headset,
  Building: Building2,
  Graduation: GraduationCap,
  Briefcase,
};

const colorMap = {
  primary: 'from-primary-500 to-secondary-500',
  secondary: 'from-secondary-500 to-primary-500',
  gold: 'from-gold-500 to-accent-500',
  accent: 'from-accent-500 to-gold-500',
};

export default function Services() {
  useSEO({
    title: 'Services',
    description:
      'Explore 12 core AS Tech Solution services — equipment supply, custom gaming tables, poker accessories, roulette, slots, interiors, installation, maintenance, support, training and consulting.',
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
                What We Do
              </Badge>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            >
              Integrated Casino <span className="text-gradient">Technology</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#D4D4D4] sm:text-lg"
            >
              We deliver integrated casino technology and IT services, ensuring seamless operations through innovation, expertise, and dependable support.
            </motion.p>
            <motion.div variants={staggerItem} className="mt-8">
              {/* <Badge tone="gold" size="lg">
                12 Core Services
              </Badge> */}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section relative overflow-hidden bg-black/60 pt-0">
        <div className="absolute inset-0 mesh opacity-40" />
        <div className="container-x relative">
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = iconMap[service.icon] || MonitorPlay;
              return (
                <motion.div
                  key={service.id}
                  variants={staggerItem}
                  className="group relative flex flex-col rounded-3xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${colorMap[service.color]} p-3.5 text-white shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    {/* <ArrowRight className="h-5 w-5 text-[#D4D4D4] transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary-500" /> */}
                  </div>

                  <h2 className="mt-3 font-display text-xl font-semibold text-white">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">{service.description}</p>

                  <ul className="mt-3 space-y-2 border-t border-[#343434] pt-3">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#D4D4D4]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-500/10 text-primary-600">
                          <Check className="h-3 w-3" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <Button to="/contact" variant="secondary" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Request This Service
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process strip */}
      <section className="section relative overflow-hidden">
        <div className="container-x">
          <SectionHeader
            eyebrow="How We Work"
            title="A proven delivery process"
            description="From first consultation to grand opening — a clear, transparent journey."
          />
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              { step: '01', title: 'Consult', text: 'We understand your vision, scope and compliance requirements.' },
              { step: '02', title: 'Design', text: 'Floor plans, product selection and bespoke design tailored to your venue.' },
              { step: '03', title: 'Deliver', text: 'Procurement, fabrication, installation and calibration by certified teams.' },
              { step: '04', title: 'Support', text: 'Training, maintenance plans and 24/7 technical assistance for life.' },
            ].map(({ step, title, text }) => (
              <motion.div
                key={step}
                variants={staggerItem}
                className="relative overflow-hidden rounded-3xl p-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span className="font-display text-4xl font-extrabold text-[#E8A800]">
                  {step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}




