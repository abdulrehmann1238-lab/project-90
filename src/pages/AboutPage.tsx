import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, CheckCircle2, Award, Users, Target } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SectionHeader } from '../components/common/SectionHeader';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <SectionHeader
            eyebrow="ABOUT REANAE LLC"
            title="Built For Procurement Precision & Operational Dependability"
            description="REANAE was established to provide public sector, institutional, and enterprise buyers with a responsive, accountable procurement channel."
          />
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-6 text-brand-slate text-base sm:text-lg leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
              A Credibility-First Sourcing Partner
            </h2>
            <p>
              In government contracting and institutional supply, delays and specification discrepancies carry real operational consequences. REANAE operates as a focused procurement conduit—evaluating product specifications, auditing manufacturer lots, and coordinating delivery logistics with rigor.
            </p>
            <p>
              Whether sourcing routine administrative consumables or specialized multi-category equipment, our team prioritizes direct communication, transparent lead times, and line-item clarity.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-card p-2 border border-brand-border shadow-elevated">
              <div className="aspect-[16/10] rounded-precise overflow-hidden img-zoom-container">
                <img
                  src="/images/govt_facility.png"
                  alt="REANAE Corporate Procurement Operations"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Operational Values Grid */}
        <div className="mb-20">
          <SectionHeader
            eyebrow="CORE OPERATING PRINCIPLES"
            title="Our Commitment To Procurement Standards"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-card p-8 border border-brand-border shadow-subtle space-y-4">
              <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center text-brand-blue font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">Specification Accuracy</h3>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                We verify manufacturer part numbers, technical drawings, and standards compliance (ANSI, NIOSH, ASTM) before placing orders.
              </p>
            </div>

            <div className="bg-white rounded-card p-8 border border-brand-border shadow-subtle space-y-4">
              <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center text-brand-blue font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">Vendor Accountability</h3>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                Our supply channels are regularly audited for lead-time accuracy, packaging integrity, and lot traceability.
              </p>
            </div>

            <div className="bg-white rounded-card p-8 border border-brand-border shadow-subtle space-y-4">
              <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center text-brand-blue font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-brand-navy">Logistical Oversight</h3>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                Every shipment is tracked from freight staging to final receiving dock, with complete packing slip documentation.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="bg-brand-navy text-white rounded-card p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-elevated">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-sage block mb-1">
              GET IN TOUCH
            </span>
            <h3 className="text-2xl font-bold">Discuss your upcoming procurement requirement</h3>
            <p className="text-brand-slate-muted text-sm mt-1">Our sourcing desk is ready to review your specifications.</p>
          </div>

          <Link
            to="/request-a-quote"
            className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue-bright text-white px-6 py-3.5 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            <span>SUBMIT AN RFQ</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};
