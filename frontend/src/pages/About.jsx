import { motion } from 'framer-motion';
import { Target, Eye, Hammer, ShieldCheck, Lightbulb, Handshake } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import ImageCard from '../components/ui/ImageCard';
import Counter from '../components/ui/Counter';
import { staggerContainer, staggerItem, fadeUp, VIEWPORT } from '../animations/variants';
import { stats } from '../data/stats';
import { values } from '../data/timeline';

const valueIcons = {
  Hammer,
  ShieldCheck,
  Lightbulb,
  Handshake,
};

const mission = {
  icon: Target,
  title: 'Our Mission',
  text: 'To equip and elevate the world’s most prestigious gaming venues with premium equipment, breathtaking interiors and uncompromising service — end to end.',
};

const vision = {
  icon: Eye,
  title: 'Our Vision',
  text: 'To be the global benchmark for casino supply and interior solutions — the first name operators think of when building a world-class venue.',
};

export default function About() {
  useSEO({
    title: 'About Us',
    description:
      'Learn about AS Tech Solution Pvt. Ltd. — our story since 2013, mission, vision, values and the milestones that shaped a global leader in casino equipment and interiors.',
  });

  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40 bg-black">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-x-0 top-0 h-px bg-[#E8A800]/30" />
        <div className="container-x relative text-center">
          <motion.div variants={staggerContainer(0.12)} initial="hidden" animate="visible">
            <motion.div variants={staggerItem}>
              <Badge tone="gold" dot size="lg" className="mx-auto">
                About AS Tech Solution
              </Badge>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="mx-auto mt-5 max-w-full text-balance font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            >
              Powering the Gaming Industry <span className="text-gradient">casino venues</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mx-auto mt-5 max-w-full text-base leading-relaxed text-[#D4D4D4] sm:text-lg"
            >
             AS Tech Solution Pvt. Ltd. has grown from a specialist supplier into a
              complete end-to-end partner for casino equipment, interiors, installation and
              lifetime support.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="mx-auto mt-10 grid max-w-full grid-cols-2 gap-6 border-t border-[#343434] pt-8 sm:grid-cols-4"
            >
              {stats.map((s) => (
                <Counter key={s.id} value={s.value} suffix={s.suffix} label={s.label} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Story */}
<section className="section relative overflow-x:auto bg-black">
        <div className="container-x relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
            <div className="text-center">
              <Badge tone="gold" dot className="mb-5">
                Our Story
              </Badge>
            </div>
<div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <span className="text-gradient">AS TECH </span> SOLUTION
                </h2>
               <p className="mt-3 text- [#D4D4D4] font-medium"><b>WHAT WE STAND FOR</b></p>
                <p className="mt-3 text-[#D4D4D4]">
                  AS Tech Solution delivers integrated technology solutions for the casino and hospitality industries, specializing in casino management systems, table game software, reception management systems (RMS), IT infrastructure, slot technology, and gaming equipment support. With a focus on innovation, technical expertise, and reliable service, we provide complete solutions from installation and configuration to maintenance and ongoing technical support, helping businesses operate efficiently and confidently.
                </p>
         
              </div>
              <div className="overflow-hidden rounded-2xl shadow-lift">
                <img
                  src="/images/Nepal_Highlighted.png"
                  alt="AS Tech Solution global presence"
                  className="w-full scale-90"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section relative overflow-hidden bg-black">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our Values"
            title="What we stand for"
            description="Four principles guide every table we build, every venue we deliver and every relationship we build."
          />

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((value) => {
              const Icon = valueIcons[value.icon] || Hammer;
              return (
                <motion.div
                  key={value.id}
                  variants={staggerItem}
                  className="card-surface group rounded-xl p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E8A800]"
                >
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-[#E8A800]/10 p-4 text-[#E8A800] shadow-soft transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">{value.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}




