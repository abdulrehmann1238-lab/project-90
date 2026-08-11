import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Truck, Layers, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-brand-bg overflow-hidden border-b border-brand-border/60">
      {/* Subtle background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#102A43 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Positioning */}
          <div className="lg:col-span-7 space-y-8">
            {/* Eyebrow Tag */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white px-3.5 py-1.5 rounded-full border border-brand-border shadow-subtle"
            >
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              <span className="text-[11px] font-bold tracking-widest text-brand-navy uppercase">
                GOVERNMENT PROCUREMENT • SOURCING • SUPPLY
              </span>
            </motion.div>

            {/* Giant Confident Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-brand-navy tracking-tight leading-[1.05]"
            >
              Procurement That <br />
              <span className="text-brand-blue">Keeps Government</span> Moving.
            </motion.h1>

            {/* Supporting Positioning Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-brand-slate max-w-2xl font-normal leading-relaxed"
            >
              {COMPANY_INFO.positioningSubtext}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <Link
                to="/request-a-quote"
                className="inline-flex items-center justify-center space-x-3 bg-brand-navy hover:bg-brand-blue text-white px-7 py-4 rounded-precise text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-elevated group"
              >
                <span>REQUEST A QUOTE</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-brand-bg-alt text-brand-navy border border-brand-border hover:border-brand-navy px-6 py-4 rounded-precise text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-subtle"
              >
                <span>EXPLORE CAPABILITIES</span>
              </Link>
            </motion.div>

            {/* Credibility Indicator Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="pt-6 border-t border-brand-border/70 grid grid-cols-3 gap-4 text-xs font-medium text-brand-slate"
            >
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Multi-Category Scope</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Nationwide Logistics</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span>Direct RFQ Intake</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Visual Photography & Specification Card */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-card overflow-hidden bg-white border border-brand-border shadow-elevated p-2 group"
            >
              <div className="relative aspect-[4/3] rounded-precise overflow-hidden img-zoom-container">
                <img
                  src="/images/hero_logistics.png"
                  alt="REANAE Logistics Warehouse Sourcing Facility"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent opacity-80" />
                
                {/* Embedded Floating Spec Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-precise border border-brand-border shadow-card flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-blue block">
                      PROCUREMENT PROFILE
                    </span>
                    <span className="text-sm font-bold text-brand-navy">
                      REANAE Sourcing Operations
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold bg-brand-sage text-brand-navy px-2.5 py-1 rounded-full">
                    ACTIVE DESK
                  </span>
                </div>
              </div>

              {/* Detail Info Strip Below Image */}
              <div className="p-4 flex items-center justify-between text-xs font-mono text-brand-slate border-t border-brand-border/40 mt-1">
                <span>UEI: {COMPANY_INFO.governmentProfile.uei}</span>
                <span>CAGE: {COMPANY_INFO.governmentProfile.cageCode}</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
