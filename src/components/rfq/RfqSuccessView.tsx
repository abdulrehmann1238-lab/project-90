import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, FileText, RotateCcw, Home } from 'lucide-react';
import { RfqFormData } from '../../types';

interface RfqSuccessViewProps {
  formData: RfqFormData;
  referenceNumber: string;
  onReset: () => void;
}

export const RfqSuccessView: React.FC<RfqSuccessViewProps> = ({
  formData,
  referenceNumber,
  onReset,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-card p-8 sm:p-12 border border-brand-border shadow-elevated text-center max-w-2xl mx-auto"
    >
      {/* High-end Minimal Success Icon Badge */}
      <div className="w-16 h-16 bg-brand-blue-light border border-brand-blue/30 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-10 h-10 text-brand-blue" />
      </div>

      {/* Headline */}
      <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-blue block mb-2">
        REQUEST SUBMITTED SUCCESSFULLY
      </span>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-3">
        Request Received
      </h2>
      <p className="text-sm text-brand-slate max-w-md mx-auto leading-relaxed mb-8">
        Your procurement intake request has been formatted and staged for evaluation by our sourcing desk.
      </p>

      {/* Demo Reference Number Card */}
      <div className="bg-brand-bg border border-brand-border p-6 rounded-precise mb-8 text-left space-y-4 font-mono">
        <div className="flex items-center justify-between border-b border-brand-border pb-3">
          <span className="text-xs text-brand-slate uppercase font-bold">DEMO REFERENCE NUMBER</span>
          <span className="text-sm font-bold text-brand-blue">{referenceNumber}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[10px] text-brand-slate uppercase block">BUYER NAME</span>
            <span className="font-bold text-brand-navy">{formData.fullName || 'Not specified'}</span>
          </div>
          <div>
            <span className="text-[10px] text-brand-slate uppercase block">ORGANIZATION</span>
            <span className="font-bold text-brand-navy">{formData.organization || 'Not specified'}</span>
          </div>
          <div>
            <span className="text-[10px] text-brand-slate uppercase block">CATEGORY</span>
            <span className="font-bold text-brand-navy uppercase">{formData.category || 'General Procurement'}</span>
          </div>
          <div>
            <span className="text-[10px] text-brand-slate uppercase block">ATTACHMENTS</span>
            <span className="font-bold text-brand-navy">{formData.files.length} document(s)</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center justify-center space-x-2 bg-brand-navy hover:bg-brand-blue text-white px-6 py-3.5 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-subtle w-full sm:w-auto"
        >
          <Home className="w-4 h-4" />
          <span>BACK TO HOME</span>
        </Link>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center space-x-2 bg-white hover:bg-brand-bg-alt text-brand-navy border border-brand-border px-6 py-3.5 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-subtle w-full sm:w-auto"
        >
          <RotateCcw className="w-4 h-4 text-brand-blue" />
          <span>SUBMIT ANOTHER REQUEST</span>
        </button>
      </div>

      <p className="mt-6 text-[11px] text-brand-slate opacity-60">
        This is a client presentation demonstration. No real financial or contractual order was submitted.
      </p>
    </motion.div>
  );
};
