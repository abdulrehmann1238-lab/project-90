import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { SectionHeader } from '../components/common/SectionHeader';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeader
              eyebrow="PROCUREMENT DESK INQUIRY"
              title="Connect With REANAE"
              description="Our procurement team supports contracting officers, purchasing directors, and facility managers nationwide."
            />

            <div className="bg-white rounded-card p-8 border border-brand-border shadow-subtle space-y-6">
              <h3 className="text-xl font-bold text-brand-navy border-b border-brand-border pb-4">
                Primary Intake Contact Details
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center shrink-0 border border-brand-blue/20">
                    <Mail className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-brand-slate block">
                      EMAIL INTAKE DESK
                    </span>
                    <span className="font-mono font-bold text-brand-navy text-base">
                      {COMPANY_INFO.contactInfo.email}
                    </span>
                    <p className="text-xs text-brand-slate mt-0.5">Send formal RFQs, solicitations, or spec sheets.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center shrink-0 border border-brand-blue/20">
                    <Phone className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-brand-slate block">
                      TELEPHONE DESK
                    </span>
                    <span className="font-mono font-bold text-brand-navy text-base">
                      {COMPANY_INFO.contactInfo.phone}
                    </span>
                    <p className="text-xs text-brand-slate mt-0.5">Direct phone support for active procurement inquiries.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center shrink-0 border border-brand-blue/20">
                    <MapPin className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-brand-slate block">
                      CORPORATE LOCATION
                    </span>
                    <span className="font-bold text-brand-navy text-base">
                      {COMPANY_INFO.contactInfo.address}
                    </span>
                    <p className="text-xs text-brand-slate mt-0.5">Client location placeholder.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-blue-light rounded-precise flex items-center justify-center shrink-0 border border-brand-blue/20">
                    <Clock className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-brand-slate block">
                      DESK OPERATING HOURS
                    </span>
                    <span className="font-mono font-bold text-brand-navy text-sm">
                      {COMPANY_INFO.contactInfo.operatingHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct RFQ Intake Prompt */}
          <div className="lg:col-span-6 bg-brand-navy text-white rounded-card p-8 sm:p-10 shadow-elevated border border-brand-navy-light/40 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-sage block mb-1">
                FAST-TRACK PROCUREMENT
              </span>
              <h3 className="text-2xl font-bold">Have a formal RFQ document ready?</h3>
              <p className="text-sm text-brand-slate-muted leading-relaxed mt-2">
                For line-item requests, bid specifications, or bill of materials attachments, use our dedicated multi-step RFQ intake portal.
              </p>
            </div>

            <div className="p-4 bg-brand-navy-dark rounded-precise border border-brand-navy-light/50 space-y-2 text-xs text-brand-slate-muted">
              <p className="font-bold text-white uppercase font-mono">SUPPORTED INTAKE PARAMETERS:</p>
              <p>✓ Multi-step spec entry</p>
              <p>✓ Drag-and-drop document attachments (PDF, Excel, Word)</p>
              <p>✓ Instant reference code generation</p>
            </div>

            <div>
              <Link
                to="/request-a-quote"
                className="inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-brand-blue-bright text-white px-7 py-4 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-elevated w-full"
              >
                <span>OPEN RFQ INTAKE FORM</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
