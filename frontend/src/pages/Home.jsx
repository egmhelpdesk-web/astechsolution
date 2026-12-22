import useSEO from '../hooks/useSEO';
import Hero from '../components/sections/Hero';
import ServicesPreview from '../components/sections/ServicesPreview';
import AboutPreview from '../components/sections/AboutPreview';
import TestimonialsSection from '../components/sections/TestimonialsSection';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview className="scroll-margin" />
      <AboutPreview className="scroll-margin" />
      <TestimonialsSection className="scroll-margin" />
    </>
  );
}




