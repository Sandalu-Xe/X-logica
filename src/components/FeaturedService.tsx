import { businessSolutions } from '../data/businessSolutions';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';


export default function FeaturedProduct() {
  return (
    <section id="products" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: false, margin: "-100px" }}
          >
            <span className="text-3xl font-hand text-accent-violet mb-6 block">{businessSolutions.subtitle}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-premium-black mb-8 leading-tight">
              {businessSolutions.title}
            </h2>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed">
              {businessSolutions.introduction}
            </p>

            <ul className="space-y-4 mb-10">
              {businessSolutions.features.map(([label, detail], index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: false }}
                  className="flex items-center gap-3 text-gray-700 font-medium"
                >
                  <div className="w-6 h-6 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span><strong>{label}</strong> — {detail}</span>
                </motion.li>
              ))}
            </ul>

            <Link
              to="/solutions"
              className="bg-premium-black text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-95 group w-fit"
            >
              See it in Action <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="relative"
          >
            <div className="relative rounded-[40px] overflow-hidden border border-[#2C3E2C]/5 bg-white p-4 md:p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)]">
              <img
                src="/images/nexus-dashboard.png"
                alt="Human-Centric Data Interface"
                className="w-full h-auto rounded-[32px] pointer-events-none select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
