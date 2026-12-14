import { motion } from 'motion/react';
import ContactForm from './ContactForm';

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="bg-premium-black rounded-3xl p-3 sm:rounded-[48px] sm:p-8 lg:p-24 relative overflow-hidden">
          {/* Background Decoration */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: false }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
