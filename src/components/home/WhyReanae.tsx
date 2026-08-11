import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, ShieldCheck, Truck, FileText, CheckCircle2 } from 'lucide-react';
import { VALUE_PILLARS } from '../../data/companyData';
import { SectionHeader } from '../common/SectionHeader';

const iconMap: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-5 h-5 text-brand-blue" />,
  Zap: <Zap className="w-5 h-5 text-brand-blue" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-brand-blue" />,
  Truck: <Truck className="w-5 h-5 text-brand-blue" />,
  FileText: <FileText className="w-5 h-5 text-brand-blue" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-brand-blue" />,
};

export const WhyReanae: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-brand-bg-alt border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <SectionHeader
          eyebrow="PROCUREMENT ADVANTAGE"
          title="Why Buyers Trust REANAE"
          description="Built upon institutional principles of clarity, speed, and strict specification adherence."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUE_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="bg-white rounded-card p-8 border border-brand-border shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center border border-brand-blue/20">
                    {iconMap[pillar.iconName]}
                  </div>
                  {pillar.badge && (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-navy bg-brand-sage/60 px-2.5 py-1 rounded-full">
                      {pillar.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-brand-navy mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-brand-border/50 flex items-center space-x-2 text-[11px] font-mono text-brand-blue font-bold uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                <span>VERIFIED STANDARD</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
