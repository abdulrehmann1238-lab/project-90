import { AudienceSector, ProcessStep, ValuePillar } from '../types';

export const COMPANY_INFO = {
  name: 'REANAE LLC',
  legalName: 'REANAE LLC',
  tagline: 'Procurement • Sourcing • Delivery',
  positioningHeadline: 'Procurement That Keeps Government Moving.',
  positioningSubtext: 'REANAE provides responsive multi-category procurement, sourcing, and logistical delivery for public sector, municipal, and institutional buyers.',
  editorialQuote: 'From essential supplies to specialized sourcing, REANAE is built around one simple idea: make procurement easier, clearer, and more dependable.',
  
  // Government Contracting Placeholders (NO FABRICATED FACTS)
  governmentProfile: {
    uei: '[CLIENT TO PROVIDE]',
    cageCode: '[CLIENT TO PROVIDE]',
    businessType: 'Small Business Entity',
    samRegistration: 'Active SAM.gov Profile Placeholder',
    primaryNaics: [
      { code: '423840', title: 'Industrial Supplies Merchant Wholesalers' },
      { code: '423450', title: 'Medical, Dental, & Hospital Equipment Merchant Wholesalers' },
      { code: '423830', title: 'Industrial Machinery & Equipment Merchant Wholesalers' },
      { code: '423850', title: 'Service Establishment Equipment & Supplies Merchant Wholesalers' },
      { code: '423390', title: 'Other Construction Material Merchant Wholesalers' },
      { code: '423420', title: 'Office Equipment Merchant Wholesalers' }
    ],
    certifications: '[CLIENT TO PROVIDE]',
    gsaSchedule: '[CLIENT TO PROVIDE / IN PROGRESS]'
  },

  contactInfo: {
    email: '[CLIENT EMAIL]',
    phone: '[CLIENT PHONE]',
    address: '[CLIENT LOCATION]',
    operatingHours: 'Monday – Friday, 8:00 AM – 5:00 PM EST'
  }
};

export const VALUE_PILLARS: ValuePillar[] = [
  {
    title: 'Multi-Category Scope',
    description: 'A single, accountable procurement channel spanning medical, safety, industrial MRO, hardware, and operational logistics.',
    iconName: 'Layers',
    badge: 'Versatility'
  },
  {
    title: 'Responsive Sourcing',
    description: 'Rapid turnaround on formal Requests for Quotation (RFQ) with precise item matching and clear pricing structures.',
    iconName: 'Zap',
    badge: 'Speed'
  },
  {
    title: 'Quality & Compliance',
    description: 'Verifiable product specifications, manufacturer lot tracking, and rigorous vendor compliance auditing.',
    iconName: 'ShieldCheck',
    badge: 'Integrity'
  },
  {
    title: 'Nationwide Delivery',
    description: 'Dock-to-dock and freight logistics capabilities serving municipal, state, and federal sites across the country.',
    iconName: 'Truck',
    badge: 'Logistics'
  },
  {
    title: 'Procurement Transparency',
    description: 'Clear documentation, itemized SKU breakdown, tax-exempt institutional handling, and direct communication.',
    iconName: 'FileText',
    badge: 'Clarity'
  },
  {
    title: 'Institutional Accountability',
    description: 'Every procurement request is assigned dedicated oversight to verify spec adherence prior to dispatch.',
    iconName: 'CheckCircle2',
    badge: 'Accountability'
  }
];

export const AUDIENCE_SECTORS: AudienceSector[] = [
  {
    id: 'federal-agencies',
    title: 'Federal Agencies & Defense Support',
    description: 'Supporting federal civilian departments and defense logistics buyers with compliant multi-category product sourcing.',
    capabilities: ['FAR-Aligned Quote Submission', 'MIL-SPEC Packaging Sourcing', 'Palletized Freight Logistics'],
    icon: 'Landmark'
  },
  {
    id: 'state-local',
    title: 'State & Local Government',
    description: 'Equipping state departments of transportation, public works, and regional administrative divisions.',
    capabilities: ['Formal Sealed Bid RFQs', 'Term Contract Sourcing', 'Emergency Supply Dispatch'],
    icon: 'Building2'
  },
  {
    id: 'municipalities',
    title: 'Municipal & Public Works',
    description: 'Serving city infrastructure, water utilities, municipal facilities, and local maintenance departments.',
    capabilities: ['Fast-Turnaround Hardware/MRO', 'Local Delivery Coordination', 'Item Cross-Referencing'],
    icon: 'Compass'
  },
  {
    id: 'healthcare-edu',
    title: 'Healthcare & Educational Systems',
    description: 'Delivering clinical consumables, safety PPE, and facility supplies for public health and school districts.',
    capabilities: ['Batch Consumable Fulfillment', 'Schedule Delivery Contracts', 'Institutional Billing'],
    icon: 'GraduationCap'
  }
];

export const RFQ_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Request',
    description: 'Submit specifications, manufacturer SKUs, or target descriptions via our intake portal.',
    detail: 'Complete input parameters with optional attachment of procurement drawings or specs.'
  },
  {
    step: '02',
    title: 'Source',
    description: 'Our sourcing team identifies verified supply channels and evaluates lead times.',
    detail: 'Direct outreach to primary manufacturers and distributor networks.'
  },
  {
    step: '03',
    title: 'Verify',
    description: 'Product specifications and quality standards are audited against requirement specs.',
    detail: 'Compliance checks for ANSI, NIOSH, ASTM, or custom agency requirements.'
  },
  {
    step: '04',
    title: 'Quote',
    description: 'Formal line-item quotation issued with transparent pricing, lead times, and terms.',
    detail: 'All quotes structured for institutional purchasing review.'
  },
  {
    step: '05',
    title: 'Fulfill',
    description: 'Order confirmed, consolidated, and staged for dispatch.',
    detail: 'Logistics coordination with dock scheduling and shipping notifications.'
  },
  {
    step: '06',
    title: 'Deliver',
    description: 'Final delivery to designated site with full documentation.',
    detail: 'Packing slips, tracking numbers, and compliance documentation delivered.'
  }
];
