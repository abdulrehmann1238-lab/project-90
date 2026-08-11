import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Building2, Compass, GraduationCap, ArrowUpRight } from 'lucide-react';
import { AUDIENCE_SECTORS } from '../../data/companyData';
import { SectionHeader } from '../common/SectionHeader';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Landmark: <Landmark className="w-6 h-6 text-brand-blue" />,
  Building2: <Building2 className="w-6 h-6 text-brand-blue" />,
  Compass: <Compass className="w-6 h-6 text-brand-blue" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-brand-blue" />,
};

export const WhoWeServe: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-brand-bg-alt border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <SectionHeader
          eyebrow="TARGET AUDIENCE SCOPE"
          title="Designed to Support Procurement Requirements Across Sector Channels"
          description="REANAE aligns procurement workflows with institutional purchasing standards, tax-exempt entity requirements, and municipal oversight."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {AUDIENCE_SECTORS.map((sector, index) => (
            <motion.div
              key={sector.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white rounded-card p-8 border border-brand-border shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-brand-blue-light rounded-precise flex items-center justify-center">
                    {iconMap[sector.icon]}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-slate bg-brand-bg px-2.5 py-1 rounded-full border border-brand-border">
                    PUBLIC SECTOR FOCUS
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-brand-navy mb-3">
                  {sector.title}
                </h3>
                <p className="text-sm text-brand-slate leading-relaxed mb-6">
                  {sector.description}
                </p>
              </div>

              <div className="pt-6 border-t border-brand-border/50">
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-blue font-bold block mb-3">
                  KEY PROCUREMENT ADVANTAGES:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-medium text-brand-navy">
                  {sector.capabilities.map((cap, i) => (
                    <div key={i} className="bg-brand-bg px-3 py-2 rounded-precise border border-brand-border/60 flex items-center justify-center text-center">
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Direct RFQ Callout Banner */}
        <div className="mt-12 bg-brand-navy text-white rounded-card p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-1">
            <h4 className="text-xl font-bold">Require a customized procurement capability statement?</h4>
            <p className="text-sm text-brand-slate-muted">Our team can issue structured company profiles for formal agency buyer reviews.</p>
          </div>
          <Link
            to="/government-contracting"
            className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue-bright text-white px-5 py-3 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            <span>VIEW GOVT CONTRACTING PROFILE</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
