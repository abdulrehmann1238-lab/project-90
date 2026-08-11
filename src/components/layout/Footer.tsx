import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { PRODUCT_CATEGORIES } from '../../data/categoriesData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy-dark text-white border-t border-brand-navy-light/40 overflow-hidden">
      {/* Strategic Pre-Footer CTA Bar */}
      <div className="bg-brand-navy border-b border-brand-navy-light/50 py-14 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <span className="text-[11px] font-semibold tracking-widest text-brand-sage uppercase">
              READY TO SOURCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              Have a procurement requirement?
            </h2>
            <p className="text-brand-slate-muted text-base max-w-xl mt-2 font-normal">
              Submit your product specifications, SKU requests, or agency bids. Our sourcing specialists provide rapid, structured quotations.
            </p>
          </div>

          <div>
            <Link
              to="/request-a-quote"
              className="inline-flex items-center space-x-3 bg-brand-blue hover:bg-brand-blue-bright text-white px-7 py-4 rounded-precise font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-elevated group"
            >
              <span>REQUEST A QUOTE</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Brand Overview Column */}
        <div className="lg:col-span-2 space-y-5">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-brand-blue flex items-center justify-center text-white font-extrabold text-base rounded-precise">
              R
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white">
              REANAE<span className="text-brand-blue font-light ml-0.5">LLC</span>
            </span>
          </Link>

          <p className="text-brand-slate-muted text-sm leading-relaxed max-w-sm">
            High-reliability procurement, sourcing, and logistics delivery supporting government agencies, municipalities, and institutional buyers nationwide.
          </p>

          <div className="pt-2 text-xs space-y-1.5 text-brand-slate-muted font-mono">
            <p>UEI: <span className="text-white">{COMPANY_INFO.governmentProfile.uei}</span></p>
            <p>CAGE CODE: <span className="text-white">{COMPANY_INFO.governmentProfile.cageCode}</span></p>
            <p>STATUS: <span className="text-brand-sage">{COMPANY_INFO.governmentProfile.businessType}</span></p>
          </div>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm text-brand-slate-muted">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-white transition-colors">Capabilities Catalog</Link></li>
            <li><Link to="/government-contracting" className="hover:text-white transition-colors">Government Contracting</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About REANAE</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Intake</Link></li>
            <li><Link to="/request-a-quote" className="hover:text-white transition-colors">Request a Quote (RFQ)</Link></li>
          </ul>
        </div>

        {/* Procurement Capabilities */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
            Capabilities
          </h4>
          <ul className="space-y-2.5 text-sm text-brand-slate-muted">
            <li><Link to="/products/medical-healthcare" className="hover:text-white transition-colors">Medical & Healthcare</Link></li>
            <li><Link to="/products/safety-ppe" className="hover:text-white transition-colors">Safety & PPE Gear</Link></li>
            <li><Link to="/products/industrial-mro" className="hover:text-white transition-colors">Industrial & MRO</Link></li>
            <li><Link to="/products/hardware-fasteners" className="hover:text-white transition-colors">Hardware & Fasteners</Link></li>
            <li><Link to="/products/tools-equipment" className="hover:text-white transition-colors">Tools & Equipment</Link></li>
            <li><Link to="/products/office-supplies" className="hover:text-white transition-colors">Office & Administrative</Link></li>
            <li><Link to="/products/facility-operational" className="hover:text-white transition-colors">Facility & Operational</Link></li>
            <li><Link to="/products/general-sourcing" className="hover:text-white transition-colors">General Sourcing</Link></li>
          </ul>
        </div>

        {/* Contact & Legal */}
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
            Procurement Desk
          </h4>
          <div className="space-y-3 text-xs text-brand-slate-muted">
            <div className="flex items-start space-x-2">
              <Mail className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.contactInfo.email}</span>
            </div>
            <div className="flex items-start space-x-2">
              <Phone className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.contactInfo.phone}</span>
            </div>
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.contactInfo.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-navy-light/40 py-6 px-6 sm:px-8 text-xs text-brand-slate-muted">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} REANAE LLC. All rights reserved. Government Procurement & Sourcing Solutions.</p>
          <p className="text-[11px] font-mono opacity-60">Client Presentation Frontend Demo Mode</p>
        </div>
      </div>
    </footer>
  );
};
