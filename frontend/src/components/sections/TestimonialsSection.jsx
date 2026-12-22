import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import Marquee from '../ui/Marquee';
import { staggerContainer, staggerItem, VIEWPORT } from '../../animations/variants';
import elegant from '../ui/Elegant.png';
import logo from '../ui/Logo.png';
import sevenHorse from '../ui/Seven Horse.png';
import tigerCasino from '../ui/Tiger Palace Casino.png';
import tigerResort from '../ui/Tiger Palace Resort.png';
import vegas from '../ui/Vegas.png';

const venues = [
  { id: 1, image: elegant, name: 'Elegant Casino' },
  { id: 2, image: tigerResort, name: 'Tiger Palace Resort' },
  { id: 3, image: logo, name: 'AS Tech Solution PVT LTD' },
  { id: 4, image: sevenHorse, name: 'Seven Horse' },
  { id: 5, image: tigerCasino, name: 'Tiger Palace Casino' },
  { id: 6, image: vegas, name: 'Vegas' },
];

export default function TestimonialsSection() {
  const doubled = [...venues, ...venues];

  // const descContent = (
  //   <>
  //     {/* Behind the success of leading casinos, resorts, and nightclubs{' '} */}
  //     {/* <br /> */}
  //     <strong><span className="text-white text-lg"><span>Our</span></span>{' '}</strong>
  //     <strong><span className="text-white text-lg ">Clients </span></strong>
  //   </>
  // );

  return (
    <section className="section relative overflow-hidden bg-black scroll-margin">
      <div className="container-x relative">
        <SectionHeader
          eyebrow="Loyal Customers"
          title="Trusted Clients"
          // description={descContent}
        />
      </div>

      <motion.div
        variants={staggerContainer(0.05)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="relative mt-14"
      >
        <Marquee>
          {doubled.map((v, i) => (
            <motion.div
              key={`${v.id}-${i}`}
              variants={staggerItem}
              className="shrink-0"
            >
              <img
                src={v.image}
                alt={v.name}
                className="h-20 w-auto object-contain"
              />
            </motion.div>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}