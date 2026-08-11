import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Clock, MapPin, PackageCheck, FileSpreadsheet } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';

export const DeliveryLogistics: React.FC = () => {
  const steps = [
    {
      icon: <FileSpreadsheet className="w-5 h-5 text-brand-blue" />,
      title: '1. Specification Matching',
      desc: 'Technical specs, manufacturer part numbers, or ASTM/ANSI requirements cross-checked before vendor placement.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-blue" />,
      title: '2. Lot & Quality Audit',
      desc: 'Vendor lot verification, material test reports, and certificate of compliance checks.'
    },
    {
      icon: <Truck className="w-5 h-5 text-brand-blue" />,
      title: '3. Freight Logistics',
      desc: 'Consolidated LTL/FTL pallet shipping, liftgate coordination, and dock delivery scheduling.'
    },
    {
      icon: <PackageCheck className="w-5 h-5 text-brand-blue" />,
      title: '4. Verified Delivery',
      desc: 'Complete delivery documentation, itemized packing slips, and order reconciliation.'
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-brand-bg border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Information */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeader
              eyebrow="NATIONWIDE CAPABILITY"
              title="Responsive Sourcing & Dependable Fulfillment"
              description="REANAE operates with a streamlined procurement structure built to minimize order friction and deliver consistent logistics support for municipal, state, and federal buyers."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-5 rounded-card border border-brand-border shadow-subtle space-y-2">
                <div className="flex items-center space-x-2 text-brand-blue font-bold text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>Nationwide Distribution</span>
                </div>
                <p className="text-xs text-brand-slate leading-relaxed">
                  Freight and parcel delivery capabilities servicing public facilities across all 50 states.
                </p>
              </div>

              <div className="bg-white p-5 rounded-card border border-brand-border shadow-subtle space-y-2">
                <div className="flex items-center space-x-2 text-brand-blue font-bold text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Rapid RFQ Turnaround</span>
                </div>
                <p className="text-xs text-brand-slate leading-relaxed">
                  Formal line-item quotations provided within 24–48 hours for standard product lines.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Process Card Infographic */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-card border border-brand-border p-8 shadow-elevated"
            >
              <div className="flex items-center justify-between border-b border-brand-border/60 pb-6 mb-8">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-blue block">
                    OPERATIONAL METHODOLOGY
                  </span>
                  <h3 className="text-xl font-bold text-brand-navy">
                    Logistics & Verification Process
                  </h3>
                </div>
                <span className="bg-brand-sage text-brand-navy text-xs font-mono font-bold px-3 py-1 rounded-full">
                  STANDARD PROCEDURE
                </span>
              </div>

              <div className="space-y-6 relative">
                {steps.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 relative">
                    <div className="w-10 h-10 rounded-precise bg-brand-blue-light flex items-center justify-center shrink-0 border border-brand-blue/20">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-brand-navy">{item.title}</h4>
                      <p className="text-xs text-brand-slate mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};
