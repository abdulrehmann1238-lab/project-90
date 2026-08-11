import React from 'react';
import { motion } from 'framer-motion';
import { RFQ_PROCESS_STEPS } from '../../data/companyData';
import { SectionHeader } from '../common/SectionHeader';

export const RfqTimeline: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-brand-bg border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <SectionHeader
          eyebrow="PROCUREMENT WORKFLOW"
          title="End-to-End Sourcing Lifecycle"
          description="How REANAE handles procurement requests from initial inquiry through site delivery."
          align="center"
        />

        {/* 6-Step Progressive Process Track */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative">
          {RFQ_PROCESS_STEPS.map((stepItem, index) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white rounded-card p-6 border border-brand-border shadow-subtle flex flex-col justify-between relative group hover:border-brand-blue/60 transition-all duration-300"
            >
              <div>
                {/* Step Number Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-precise bg-brand-navy text-white text-xs font-mono font-bold flex items-center justify-center group-hover:bg-brand-blue transition-colors">
                    {stepItem.step}
                  </span>
                  <span className="text-[10px] font-mono text-brand-slate uppercase font-semibold">
                    STAGE {index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                  {stepItem.title}
                </h3>
                <p className="text-xs text-brand-slate leading-relaxed mb-4">
                  {stepItem.description}
                </p>
              </div>

              <div className="pt-4 border-t border-brand-border/40 text-[11px] font-mono text-brand-slate">
                <span>{stepItem.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
