import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { MultiStepRfqForm } from '../components/rfq/MultiStepRfqForm';
import { SectionHeader } from '../components/common/SectionHeader';

export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedCategory = searchParams.get('category') || undefined;

  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <SectionHeader
            eyebrow="PROCUREMENT INTAKE DESK"
            title="Request A Formal Quotation (RFQ)"
            description="Submit your product specifications, target quantities, manufacturer SKUs, or bid documents. Our sourcing specialists will format and issue a structured line-item quote."
            align="center"
          />
        </div>

        {/* Multi-Step RFQ Intake Form */}
        <MultiStepRfqForm initialCategory={preselectedCategory} />

      </div>
    </div>
  );
};
