import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import ImageCard from '../ui/ImageCard';
import { staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';
import { projects } from '../../data/projects';

export default function ProjectsPreview() {
  // Show first three featured projects
  const featured = projects.slice(0, 3);

  return (
    <section className="section relative overflow-hidden">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            align="left"
            eyebrow="Featured Projects"
            title="Venues we’re proud of"
            description="Flagship casinos, poker rooms and resort gaming halls delivered across the globe."
          />
          <Badge tone="accent" className="shrink-0">
            40+ Countries
          </Badge>
        </div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {featured.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ImageCard
                name={project.image}
                alt={project.title}
                className="aspect-[4/5] shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span className="inline-flex rounded-full bg-black/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur">
                  {project.category}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">{project.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/85">
                  <MapPin className="h-3.5 w-3.5" /> {project.location}
                </p>
                <p className="mt-2 line-clamp-2 text-sm text-white/75">{project.description}</p>
              </ImageCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button to="/projects" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}




