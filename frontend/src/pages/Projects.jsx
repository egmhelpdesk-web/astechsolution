import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapPin, CalendarDays, ArrowUpRight } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { fadeUp, staggerContainer, staggerItem, VIEWPORT } from '../animations/variants';
import { projects } from '../data/projects';

const CATEGORIES = ['All', 'Full Venue', 'Poker Room', 'Slot Floor', 'VIP Interiors', 'Renovation'];

export default function Projects() {
  useSEO({
    title: 'Projects',
    description:
      "Explore AS Tech Solution's flagship casino projects — full venue fit-outs, poker rooms, slot floors, VIP interiors and heritage renovations across 40+ countries.",
  });

  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="absolute inset-0 mesh-strong" />
        <div className="absolute inset-x-0 top-0 h-px divider-glow" />
        <div className="container-x relative text-center">
          <motion.div variants={staggerContainer(0.12)} initial="hidden" animate="visible">
            <motion.div variants={staggerItem}>
              <Badge tone="primary" dot size="lg" className="mx-auto">
                Our Portfolio
              </Badge>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl"
            >
              Venues we’re <span className="text-gradient">proud of</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
            >
              From 40,000 sq ft full venues to sensitive heritage renovations — a portfolio
              spanning 40+ countries and 250+ delivered projects.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="section relative overflow-hidden bg-black/60 pt-0">
        <div className="absolute inset-0 mesh opacity-40" />
        <div className="container-x relative">
          {/* Filters */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                  active === cat
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-soft'
                    : 'border border-ink-200 bg-ink-100 text-ink-600 hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Masonry grid */}
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                variants={staggerItem}
                className={`group relative overflow-hidden rounded-3xl shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift ${
                  i % 3 === 1 ? 'lg:translate-y-8' : ''
                }`}
              >
                <img
                  src={`/images/${project.image}.jpg`}
                  alt={project.title}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-all duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent" />

                {/* Overlay content */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-black/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      <CalendarDays className="h-3 w-3" /> {project.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
                    <MapPin className="h-3.5 w-3.5" /> {project.location}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-white/70">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-4 border-t border-white/15 pt-3 text-sm text-white/85">
                    {Object.entries(project.stats).map(([key, val]) => (
                      <span key={key} className="capitalize">
                        <strong className="font-display text-base font-bold text-white">{val}</strong>{' '}
                        {key}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/15 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </motion.article>
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <p className="mt-14 text-center text-ink-500">No projects in this category yet.</p>
          )}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-20 flex justify-center"
          >
            <Button to="/contact" variant="secondary" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}




