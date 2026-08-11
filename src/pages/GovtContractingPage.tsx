import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, FileText, Download, CheckCircle2, ArrowUpRight, Building2, Globe } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SectionHeader } from '../components/common/SectionHeader';

export const GovtContractingPage: React.FC = () => {
  const profile = COMPANY_INFO.governmentProfile;

  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <SectionHeader
            eyebrow="PUBLIC SECTOR & DEFENSE DESK"
            title="Government Contracting Profile"
            description="Institutional vendor profile for federal, state, regional, and municipal contracting officers. Built for clarity, spec verification, and fast turnaround."
          />
        </div>

        {/* Primary Capability Sheet Document Layout */}
        <div className="bg-white rounded-card p-8 sm:p-12 border border-brand-border shadow-elevated mb-16">
          
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 mb-8 border-b border-brand-border gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-8 h-8 bg-brand-navy text-white font-extrabold flex items-center justify-center rounded-precise text-sm">
                  R
                </div>
                <span className="font-extrabold text-2xl text-brand-navy tracking-tight">
                  REANAE LLC
                </span>
                <span className="bg-brand-sage text-brand-navy text-xs font-mono font-bold px-3 py-1 rounded-full">
                  {profile.businessType}
                </span>
              </div>
              <p className="text-xs font-mono text-brand-slate">
                PROCUREMENT • SOURCING • NATIONWIDE DELIVERY
              </p>
            </div>

            {/* Simulated Download Capability Statement PDF */}
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => alert('Demo Mode: Download Capability Statement PDF triggered.')}
                className="inline-flex items-center space-x-2 bg-brand-bg hover:bg-brand-border text-brand-navy border border-brand-border px-5 py-3 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-brand-blue" />
                <span>DOWNLOAD CAPABILITY STATEMENT (PDF)</span>
              </button>
            </div>
          </div>

          {/* Primary Vendor Identifiers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 font-mono text-xs">
            <div className="bg-brand-bg p-5 rounded-precise border border-brand-border">
              <span className="text-brand-slate uppercase text-[10px] font-bold block mb-1">
                UNIQUE ENTITY ID (UEI)
              </span>
              <span className="text-base font-bold text-brand-navy">
                {profile.uei}
              </span>
            </div>

            <div className="bg-brand-bg p-5 rounded-precise border border-brand-border">
              <span className="text-brand-slate uppercase text-[10px] font-bold block mb-1">
                CAGE CODE
              </span>
              <span className="text-base font-bold text-brand-navy">
                {profile.cageCode}
              </span>
            </div>

            <div className="bg-brand-bg p-5 rounded-precise border border-brand-border">
              <span className="text-brand-slate uppercase text-[10px] font-bold block mb-1">
                BUSINESS STRUCTURE
              </span>
              <span className="text-base font-bold text-brand-blue">
                {profile.businessType}
              </span>
            </div>
          </div>

          {/* NAICS Codes Grid */}
          <div className="mb-12">
            <h3 className="text-lg font-bold text-brand-navy mb-4 uppercase tracking-wide text-xs font-mono">
              NORTH AMERICAN INDUSTRY CLASSIFICATION SYSTEM (NAICS CODES)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans">
              {profile.primaryNaics.map((item) => (
                <div key={item.code} className="bg-brand-bg-alt p-4 rounded-precise border border-brand-border flex items-start space-x-3">
                  <span className="font-mono font-bold text-brand-blue text-sm shrink-0 bg-white px-2 py-0.5 rounded border border-brand-border">
                    {item.code}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-brand-navy">{item.title}</h4>
                    <p className="text-[11px] text-brand-slate mt-0.5">Commercial & Public Sector Merchant Wholesale</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Differentiators & Procurement Desk */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-brand-border">
            <div>
              <h3 className="text-sm font-bold text-brand-navy mb-3 uppercase tracking-wider font-mono">
                CORE CONTRACTING ADVANTAGES
              </h3>
              <ul className="space-y-2.5 text-xs text-brand-slate">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Direct Request for Quotation (RFQ) intake & rapid turnaround.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Cross-referencing capability for hard-to-find manufacturer SKUs.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Structured dock-to-dock freight logistics coordination.</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                  <span>Tax-exempt institutional invoicing & documentation.</span>
                </li>
              </ul>
            </div>

            <div className="bg-brand-bg p-6 rounded-precise border border-brand-border space-y-4">
              <h3 className="text-sm font-bold text-brand-navy uppercase tracking-wider font-mono">
                CONTRACTING DESK CONTACT
              </h3>
              <p className="text-xs text-brand-slate leading-relaxed">
                For urgent bid solicitations, micro-purchases, or formal market research requests, contact our intake desk directly:
              </p>
              <div className="text-xs font-mono text-brand-navy space-y-1.5 pt-2">
                <p>Email: <span className="text-brand-blue font-bold">{COMPANY_INFO.contactInfo.email}</span></p>
                <p>Phone: <span className="font-bold">{COMPANY_INFO.contactInfo.phone}</span></p>
                <p>Location: <span className="font-bold">{COMPANY_INFO.contactInfo.address}</span></p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
