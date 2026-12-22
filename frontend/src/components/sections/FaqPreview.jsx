import { motion } from 'framer-motion';
import { ArrowRight, MessageCircleQuestion } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Accordion from '../ui/Accordion';
import { fadeRight, VIEWPORT } from '../../animations/variants';
import { faqs } from '../../data/faqs';

export default function FaqPreview() {
  // Show first five FAQs on the home page
  const preview = faqs.slice(0, 5);

  return (
    <section className="section relative overflow-hidden bg-black/60">
      <div className="absolute inset-0 mesh opacity-40" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="lg:sticky lg:top-28"
        >
          <SectionHeader
            align="left"
            eyebrow="FAQ"
            title="Answers to your questions"
            description="Everything you need to know about working with AS Tech Solution — equipment, compliance, support and timelines."
          />
          <div className="mt-8">
            <Button to="/faq" variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
              View All FAQs
            </Button>
          </div>
        </motion.div>

        <div className="flex flex-col gap-4">
          <Accordion items={preview} defaultOpen={preview[0]?.id} />
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-secondary-200 bg-secondary-50/60 px-5 py-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-500/15 text-secondary-700">
              <MessageCircleQuestion className="h-5 w-5" />
            </span>
            <p className="text-sm text-ink-600">
              Still have questions? Our team responds within one business day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}




