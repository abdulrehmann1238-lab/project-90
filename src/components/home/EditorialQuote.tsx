import React from 'react';
import { motion } from 'framer-motion';

export const EditorialQuote: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-brand-bg-alt border-b border-brand-border/60 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 text-center">
        
        {/* Eyebrow Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
          <span className="text-[11px] font-bold tracking-widest text-brand-blue uppercase">
            OUR POSITIONING PRINCIPLE
          </span>
        </motion.div>

        {/* Enormous Editorial Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-brand-navy tracking-tight leading-[1.12] max-w-5xl mx-auto"
        >
          “From essential supplies to specialized sourcing, <span className="text-brand-blue">REANAE</span> is built around one simple idea: make procurement easier, clearer and more dependable.”
        </motion.blockquote>

        {/* Supporting Caption */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 text-base sm:text-lg text-brand-slate max-w-2xl mx-auto"
        >
          We bridge operational requirements with verified supply networks—delivering accountability on every purchase order.
        </motion.p>

      </div>
    </section>
  );
};
