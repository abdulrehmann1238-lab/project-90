import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, AlertCircle, FileText } from 'lucide-react';
import { RfqFormData, UploadedFile } from '../../types';
import { FileUploadZone } from './FileUploadZone';
import { RfqSuccessView } from './RfqSuccessView';
import { PRODUCT_CATEGORIES } from '../../data/categoriesData';

interface MultiStepRfqFormProps {
  initialCategory?: string;
}

export const MultiStepRfqForm: React.FC<MultiStepRfqFormProps> = ({ initialCategory }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceNum, setReferenceNum] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const [formData, setFormData] = useState<RfqFormData>({
    fullName: '',
    title: '',
    organization: '',
    email: '',
    phone: '',
    category: initialCategory || 'general-sourcing',
    productDescription: '',
    manufacturer: '',
    partNumberSku: '',
    quantity: '',
    unitOfMeasure: 'EA',
    requiredDeliveryDate: '',
    deliveryCityStateZip: '',
    setAsidePreference: 'None',
    specialInstructions: '',
    files: [],
  });

  const steps = [
    { num: 1, label: 'Contact Info' },
    { num: 2, label: 'Requirements' },
    { num: 3, label: 'Delivery' },
    { num: 4, label: 'Documents' },
    { num: 5, label: 'Review & Submit' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg('');
  };

  const handleFilesChange = (files: UploadedFile[]) => {
    setFormData((prev) => ({ ...prev, files }));
  };

  const validateCurrentStep = () => {
    if (currentStep === 1) {
      if (!formData.fullName.trim()) {
        setErrorMsg('Please enter your full name.');
        return false;
      }
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setErrorMsg('Please enter a valid email address.');
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.productDescription.trim()) {
        setErrorMsg('Please enter a description of the products or requirements.');
        return false;
      }
    }
    setErrorMsg('');
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < 5) {
        setCurrentStep((prev) => prev + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      setErrorMsg('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    // Generate Demo Ref Number
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ref = `RFQ-DEMO-${randomCode}`;
    setReferenceNum(ref);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    setFormData({
      fullName: '',
      title: '',
      organization: '',
      email: '',
      phone: '',
      category: 'general-sourcing',
      productDescription: '',
      manufacturer: '',
      partNumberSku: '',
      quantity: '',
      unitOfMeasure: 'EA',
      requiredDeliveryDate: '',
      deliveryCityStateZip: '',
      setAsidePreference: 'None',
      specialInstructions: '',
      files: [],
    });
  };

  if (isSubmitted) {
    return <RfqSuccessView formData={formData} referenceNumber={referenceNum} onReset={handleReset} />;
  }

  return (
    <div className="bg-white rounded-card p-6 sm:p-10 border border-brand-border shadow-elevated max-w-3xl mx-auto">
      
      {/* Form Step Progress Bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs font-mono mb-3">
          <span className="font-bold text-brand-blue uppercase">
            STEP 0{currentStep} OF 05
          </span>
          <span className="text-brand-slate font-semibold">
            {steps[currentStep - 1].label}
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {steps.map((step) => {
            const isDone = step.num < currentStep;
            const isCurrent = step.num === currentStep;
            return (
              <div
                key={step.num}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isDone
                    ? 'bg-brand-blue'
                    : isCurrent
                    ? 'bg-brand-navy'
                    : 'bg-brand-border'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Validation Error Banner */}
      {errorMsg && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-precise flex items-center space-x-3 text-xs font-medium">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Step Form Content */}
      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Contact Information */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-1">Buyer Contact Details</h3>
                <p className="text-xs text-brand-slate">Provide your contact information so our sourcing desk can respond with formal pricing.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Full Name <span className="text-brand-blue">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Title / Position
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Procurement Officer"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Email Address <span className="text-brand-blue">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. s.jenkins@agency.gov"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. (555) 019-2831"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                  Agency / Organization / Company Name
                </label>
                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="e.g. Department of Transportation / City of Austin"
                  className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 2: Requirement Specifications */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-1">Product Specifications</h3>
                <p className="text-xs text-brand-slate">Specify the target category, manufacturer part numbers, or required supply description.</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                  Procurement Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors font-medium"
                >
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} (CAT-{cat.number})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                  Detailed Product Description <span className="text-brand-blue">*</span>
                </label>
                <textarea
                  name="productDescription"
                  rows={4}
                  value={formData.productDescription}
                  onChange={handleChange}
                  placeholder="Describe items, specifications, materials, or target standards (e.g., N95 masks, MERV-13 air filters, Grade 8 bolts, etc.)."
                  className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Target Manufacturer (Optional)
                  </label>
                  <input
                    type="text"
                    name="manufacturer"
                    value={formData.manufacturer}
                    onChange={handleChange}
                    placeholder="e.g. 3M, Honeywell, Fluke"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Part Number / SKU (Optional)
                  </label>
                  <input
                    type="text"
                    name="partNumberSku"
                    value={formData.partNumberSku}
                    onChange={handleChange}
                    placeholder="e.g. SKU-88021 / MPN-940"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Target Quantity
                  </label>
                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 500"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Unit of Measure
                  </label>
                  <select
                    name="unitOfMeasure"
                    value={formData.unitOfMeasure}
                    onChange={handleChange}
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  >
                    <option value="EA">Each (EA)</option>
                    <option value="BX">Box (BX)</option>
                    <option value="CS">Case (CS)</option>
                    <option value="PLT">Pallet (PLT)</option>
                    <option value="LOT">Lot (LOT)</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Delivery & Timeline */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-1">Delivery & Preferences</h3>
                <p className="text-xs text-brand-slate">Define your target timeline, shipping location, and procurement parameters.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Required Delivery Date
                  </label>
                  <input
                    type="date"
                    name="requiredDeliveryDate"
                    value={formData.requiredDeliveryDate}
                    onChange={handleChange}
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                    Destination City / State / Zip
                  </label>
                  <input
                    type="text"
                    name="deliveryCityStateZip"
                    value={formData.deliveryCityStateZip}
                    onChange={handleChange}
                    placeholder="e.g. Austin, TX 78701"
                    className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                  Small Business Set-Aside Preference
                </label>
                <select
                  name="setAsidePreference"
                  value={formData.setAsidePreference}
                  onChange={handleChange}
                  className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                >
                  <option value="None">Full & Open / Standard Commercial</option>
                  <option value="SmallBusiness">Small Business Set-Aside</option>
                  <option value="MicroPurchase">Micro-Purchase (&lt; $10,000)</option>
                  <option value="Emergency">Emergency Sourcing Protocol</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase mb-1.5">
                  Special Delivery Instructions / Dock Requirements
                </label>
                <textarea
                  name="specialInstructions"
                  rows={3}
                  value={formData.specialInstructions}
                  onChange={handleChange}
                  placeholder="Specify dock access, liftgate requirement, inside delivery, or specialized receiving hours."
                  className="w-full bg-brand-bg border border-brand-border rounded-precise px-3.5 py-2.5 text-xs text-brand-navy focus:bg-white transition-colors"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 4: Document Attachment */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-1">Attach Procurement Specs</h3>
                <p className="text-xs text-brand-slate">Upload formal RFQ documentation, technical specs, or bill of materials (Optional).</p>
              </div>

              <FileUploadZone files={formData.files} onFilesChange={handleFilesChange} />
            </motion.div>
          )}

          {/* STEP 5: Review & Submit */}
          {currentStep === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-brand-navy mb-1">Review Procurement Intake</h3>
                <p className="text-xs text-brand-slate">Review your submitted parameters before finalizing the RFQ demo intake.</p>
              </div>

              <div className="bg-brand-bg border border-brand-border rounded-precise p-5 text-xs space-y-4 font-mono">
                <div className="border-b border-brand-border pb-3">
                  <span className="text-[10px] text-brand-slate font-bold uppercase block">BUYER IDENTIFICATION</span>
                  <p className="font-bold text-brand-navy text-sm mt-0.5">{formData.fullName || 'Not provided'} ({formData.organization || 'Individual'})</p>
                  <p className="text-brand-slate font-sans mt-0.5">{formData.email} • {formData.phone || 'No phone provided'}</p>
                </div>

                <div className="border-b border-brand-border pb-3">
                  <span className="text-[10px] text-brand-slate font-bold uppercase block">PRODUCT REQUIREMENT</span>
                  <p className="font-sans text-brand-navy text-xs mt-1 leading-relaxed">{formData.productDescription}</p>
                  <p className="text-brand-slate mt-1">Category: <strong className="text-brand-blue uppercase">{formData.category}</strong> | Qty: {formData.quantity || 'TBD'} {formData.unitOfMeasure}</p>
                </div>

                <div>
                  <span className="text-[10px] text-brand-slate font-bold uppercase block">DELIVERY & ATTACHMENTS</span>
                  <p className="text-brand-slate mt-0.5">Location: {formData.deliveryCityStateZip || 'Standard Delivery'}</p>
                  <p className="text-brand-slate">Attached Documents: {formData.files.length} file(s)</p>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Navigation Control Buttons */}
        <div className="mt-8 pt-6 border-t border-brand-border flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center space-x-2 text-xs font-bold text-brand-navy hover:text-brand-blue uppercase tracking-wider py-2.5 px-4 rounded-precise border border-brand-border hover:bg-brand-bg-alt transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>PREVIOUS</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center space-x-2 bg-brand-navy hover:bg-brand-blue text-white px-6 py-3 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-subtle"
            >
              <span>CONTINUE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-brand-blue-bright text-white px-7 py-3 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-elevated cursor-pointer"
            >
              <span>SUBMIT RFQ DEMO</span>
              <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

    </div>
  );
};
