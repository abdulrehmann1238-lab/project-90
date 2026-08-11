import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Shield, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { SectionHeader } from '../common/SectionHeader';

export const GovtCredibility: React.FC = () => {
  const profile = COMPANY_INFO.governmentProfile;

  return (
    <section className="py-24 sm:py-32 bg-brand-navy text-white relative overflow-hidden border-b border-brand-navy-light/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="GOVERNMENT CONTRACTING PROFILE"
              title="Institutional Procurement Identification"
              description="REANAE provides structured vendor profiles for federal, state, and local contracting officers."
              lightText
            />

            <div className="space-y-3 pt-2 text-sm text-brand-slate-muted">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-brand-sage shrink-0" />
                <span>Multi-NAICS Merchant Wholesaler Capability</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-brand-sage shrink-0" />
                <span>Small Business Entity Designation</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-brand-sage shrink-0" />
                <span>Active RFQ & Bid Intake Desk</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/government-contracting"
                className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue-bright text-white px-6 py-3.5 rounded-precise text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-elevated"
              >
                <span>EXPLORE CONTRACTING PAGE</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Institutional Profile Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white text-brand-navy rounded-card p-8 shadow-elevated border border-brand-border"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-brand-border gap-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-blue block">
                    VENDOR DATA RECORD
                  </span>
                  <h3 className="text-2xl font-extrabold text-brand-navy">
                    {COMPANY_INFO.legalName}
                  </h3>
                </div>
                <div className="inline-flex items-center space-x-2 bg-brand-sage-light text-brand-navy border border-brand-sage px-3 py-1.5 rounded-full text-xs font-mono font-bold">
                  <Shield className="w-3.5 h-3.5 text-brand-blue" />
                  <span>{profile.businessType}</span>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 font-mono text-xs">
                <div className="bg-brand-bg p-4 rounded-precise border border-brand-border">
                  <span className="text-brand-slate uppercase text-[10px] font-bold block mb-1">
                    UNIQUE ENTITY ID (UEI)
                  </span>
                  <span className="text-sm font-bold text-brand-navy">
                    {profile.uei}
                  </span>
                </div>

                <div className="bg-brand-bg p-4 rounded-precise border border-brand-border">
                  <span className="text-brand-slate uppercase text-[10px] font-bold block mb-1">
                    CAGE CODE
                  </span>
                  <span className="text-sm font-bold text-brand-navy">
                    {profile.cageCode}
                  </span>
                </div>
              </div>

              {/* NAICS List */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-slate font-bold block">
                  PRIMARY NAICS CODES:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                  {profile.primaryNaics.slice(0, 4).map((item) => (
                    <div key={item.code} className="bg-brand-bg-alt p-2.5 rounded-precise border border-brand-border/60 flex items-start space-x-2">
                      <span className="font-mono font-bold text-brand-blue shrink-0">{item.code}</span>
                      <span className="text-brand-slate text-[11px] truncate">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download Capability Simulation */}
              <div className="mt-8 pt-6 border-t border-brand-border flex items-center justify-between text-xs text-brand-slate">
                <span>Certifications: <strong className="text-brand-navy font-mono">{profile.certifications}</strong></span>
                <span className="font-mono text-brand-blue font-bold flex items-center space-x-1 cursor-pointer hover:underline">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Profile Spec PDF</span>
                </span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
