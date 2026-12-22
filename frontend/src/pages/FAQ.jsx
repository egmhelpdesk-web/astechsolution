import { motion } from 'framer-motion';
import { MessageCircleQuestion, PhoneCall, MailQuestion } from 'lucide-react';
import useSEO from '../hooks/useSEO';
import Badge from '../components/ui/Badge';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import { fadeUp, staggerContainer, staggerItem } from '../animations/variants';
import { faqs } from '../data/faqs';

export default function FAQ() {
  useSEO({
    title: 'FAQ',
    description:
      'Frequently asked questions about AS Tech Solution — online casino clarification, custom tables, certification, after-sales support, training and project timelines.',
  });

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
                FAQ
              </Badge>
            </motion.div>
            <motion.h1
              variants={staggerItem}
              className="mx-auto mt-5 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.1] text-ink-900 sm:text-5xl lg:text-6xl"
            >
              Frequently asked <span className="text-gradient">questions</span>
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
            >
              Everything you need to know about working with AS Tech Solution — equipment,
              compliance, support and timelines.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="section relative overflow-hidden bg-black/60 pt-0">
        <div className="absolute inset-0 mesh opacity-40" />
        <div className="container-x relative mx-auto max-w-4xl">
          <Accordion items={faqs} defaultOpen={faqs[0].id} tone="primary" />

          {/* Still have questions */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-4 sm:grid-cols-3"
          >
            {[
              {
                icon: MessageCircleQuestion,
                title: 'Ask a Question',
                text: 'Reach out via the contact form and our team responds within one business day.',
              },
              {
                icon: PhoneCall,
                title: 'Call Us',
                text: '+977 9861185140 — Monday to Friday, 9am–6pm.',
              },
              {
                icon: MailQuestion,
                title: 'Email Us',
                text: 'hello@acesolution.example.com for sales, quotes and partnerships.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="card-surface rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900">{title}</h3>
                <p className="mt-1.5 text-sm text-ink-500">{text}</p>
              </div>
            ))}
          </motion.div>

          <div className="mt-10 flex justify-center">
            <Button to="/contact" variant="secondary">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}




