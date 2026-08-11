import { ProductCategory } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'medical-healthcare',
    number: '01',
    name: 'Medical & Healthcare Supplies',
    shortDesc: 'Clinical consumables, diagnostic devices, facility hygiene, surgical PPE, and patient support equipment.',
    fullDesc: 'REANAE provides multi-tier medical and healthcare sourcing for clinical facilities, public health departments, emergency response teams, and institutional healthcare centers. Our sourcing covers both high-turnover consumables and specialized equipment.',
    image: '/images/medical_supplies.png',
    examples: [
      'Diagnostic & Patient Monitoring Instruments',
      'Clinical Consumables & Surgical Gauze',
      'Personal Protective Equipment (N95, Nitrile Gloves, Surgical Gowns)',
      'Facility Sanitization & Bio-waste Containment',
      'Emergency Response & First Aid Logistics Kits'
    ],
    attributes: ['Rapid Dispatch Available', 'Lot/Batch Traceability', 'Bulk Container Packaging', 'Institutional Grade'],
    popularSkus: ['SKU-MED-9402: Nitrile Examination Gloves (Box/100)', 'SKU-MED-1029: Medical Grade Disinfectant Wipes', 'SKU-MED-4801: Digital Diagnostic Monitor Set'],
    procurementNotes: 'Sourced strictly through audited manufacturing channels. Packaging options tailored for federal, state, and institutional procurement requirements.'
  },
  {
    id: 'safety-ppe',
    number: '02',
    name: 'Safety & PPE Equipment',
    shortDesc: 'Head-to-toe personal protective gear, fall restraint, respiratory safety, and high-visibility apparel.',
    fullDesc: 'Comprehensive industrial and environmental safety supplies designed to protect personnel in demanding operational environments. We source compliant protective gear across all major hazard categories.',
    image: '/images/hero_logistics.png',
    examples: [
      'Respiratory Protection & Cartridge Filtration',
      'Fall Arrest Systems & OSHA-Compliant Harnesses',
      'High-Visibility Class 2 & 3 Safety Apparel',
      'Head, Eye, and Hearing Protection Hardware',
      'Hazmat Spill Response & Environmental Containment'
    ],
    attributes: ['ANSI / NIOSH Compliant Specs', 'Multi-Size Range Logistics', 'Departmental Pallet Sourcing'],
    popularSkus: ['SKU-SAF-2041: NIOSH N95 Respirator Mask (Pack/50)', 'SKU-SAF-8830: ANSI Class 3 High-Vis Thermal Jacket', 'SKU-SAF-1104: Full Body Industrial Fall Harness'],
    procurementNotes: 'All PPE categories feature full compliance specification sheets upon request.'
  },
  {
    id: 'industrial-mro',
    number: '03',
    name: 'Industrial & MRO',
    shortDesc: 'Maintenance, repair, and operational parts, mechanical bearings, fluid handling, and power transmission.',
    fullDesc: 'Supporting facility up-time and infrastructure operations through streamlined sourcing of heavy mechanical components, electrical spares, hydraulic fittings, and routine operational supplies.',
    image: '/images/industrial_mro.png',
    examples: [
      'Precision Mechanical Bearings & Seals',
      'Hydraulic Hoses, Valves, and Fluid Transfer Assemblies',
      'Industrial Lubricants & Maintenance Chemicals',
      'Power Transmission Belts & Gearbox Spares',
      'Pneumatic Controls & Air Handling Components'
    ],
    attributes: ['Direct SKU Replacement', 'OEM Cross-Reference Support', 'High-Tolerance Machined Parts'],
    popularSkus: ['SKU-MRO-5510: Heavy Duty Ball Bearing Assembly', 'SKU-MRO-7721: Industrial Hydraulic Valve 3/4"', 'SKU-MRO-3304: Synthetic Gear Lubricant 5-Gal'],
    procurementNotes: 'Cross-referencing available for exact OEM part numbers or functional equivalents.'
  },
  {
    id: 'hardware-fasteners',
    number: '04',
    name: 'Hardware & Fasteners',
    shortDesc: 'Architectural hardware, structural steel fasteners, concrete anchors, and custom specification bolts.',
    fullDesc: 'Grade-certified structural and architectural hardware for civil infrastructure, facility renovation, and municipal public works projects.',
    image: '/images/industrial_mro.png',
    examples: [
      'Grade 8 & Stainless Steel Heavy Hex Bolts',
      'Seismic & Concrete Anchor Systems',
      'Architectural Door Hardware & Commercial Locks',
      'Threaded Rods, Strut Channels & Hangers',
      'Corrosion-Resistant Marine Fasteners'
    ],
    attributes: ['ASTM Spec Compliant', 'Bulk Box / Container Sourcing', 'Galvanized & Stainless Coatings'],
    popularSkus: ['SKU-HWD-8812: 1/2"-13 x 3" Grade 8 Hex Cap Screws', 'SKU-HWD-4409: Wedge Anchor Zinc Plated 5/8"', 'SKU-HWD-1022: Stainless Steel Strut Channel 10ft'],
    procurementNotes: 'Traceable lot numbers and material test reports available for structural hardware orders.'
  },
  {
    id: 'tools-equipment',
    number: '05',
    name: 'Tools & Commercial Equipment',
    shortDesc: 'Industrial hand tools, calibrated testing meters, pneumatic machinery, and shop equipment.',
    fullDesc: 'Equipping operational crews and maintenance facilities with commercial-grade hand tools, power tool systems, calibration meters, and heavy shop machinery.',
    image: '/images/hero_logistics.png',
    examples: [
      'Calibrated Electrical & Digital Test Instruments',
      'Heavy-Duty Pneumatic Impact & Drilling Equipment',
      'Insulated 1000V Electrician Hand Tool Kits',
      'Commercial Pressure Washers & Generators',
      'Precision Torque Wrenches & Measurement Tools'
    ],
    attributes: ['Factory Warrantied', 'Industrial Duty Rating', 'Kit & Custom Case Options'],
    popularSkus: ['SKU-TL-9011: 1000V Insulated Electrician Kit (26-Piece)', 'SKU-TL-4033: Digital Multimeter & Clamp Meter Combo', 'SKU-TL-7720: Industrial 1/2" Cordless Impact Driver'],
    procurementNotes: 'Tool kits can be customized to match agency-specific equipment lists.'
  },
  {
    id: 'office-supplies',
    number: '06',
    name: 'Office & Administrative Logistics',
    shortDesc: 'Commercial paper goods, office electronics, ergonomic furniture, and administrative consumables.',
    fullDesc: 'Streamlined procurement for administrative headquarters, municipal offices, and agency operational centers.',
    image: '/images/govt_facility.png',
    examples: [
      'Commercial Copy Paper & Specialty Print Stocks',
      'Administrative Tech Hardware & Display Accessories',
      'Ergonomic Workstation Chairs & Modular Desking',
      'Secure Document Shredding & Filing Infrastructure',
      'Breakroom & Operational Office Amenities'
    ],
    attributes: ['Recycled Content Options', 'Pallet Quantity Delivery', 'Scheduled Fulfillment'],
    popularSkus: ['SKU-OFF-1002: Premium Copy Paper 20lb (Pallet/40 Cartons)', 'SKU-OFF-5509: Ergonomic Mesh Executive Task Chair', 'SKU-OFF-3310: Heavy Duty Document Shredder'],
    procurementNotes: 'Bulk paper and administrative supplies delivered nationwide with dock-to-dock scheduling.'
  },
  {
    id: 'facility-operational',
    number: '07',
    name: 'Facility & Operational Infrastructure',
    shortDesc: 'Janitorial systems, HVAC filtration, waste handling, lighting, and building automation supplies.',
    fullDesc: 'Comprehensive facility maintenance solutions designed to ensure uninterrupted building operations and environmental cleanliness.',
    image: '/images/govt_facility.png',
    examples: [
      'Commercial MERV-13 HVAC Air Filtration Media',
      'Automated Janitorial Dispensing & Floor Maintenance',
      'Industrial Trash Receptacles & Waste Handling Containers',
      'LED High-Bay & Commercial Architectural Lighting',
      'Building Electrical Panels & Disconnect Switches'
    ],
    attributes: ['Energy Star Rated Specs', 'Bulk Facility Bundles', 'Environmental Focus'],
    popularSkus: ['SKU-FAC-6601: MERV-13 HVAC Filter 24x24x2 (Case/12)', 'SKU-FAC-2204: Industrial 55-Gallon Heavy Trash Can', 'SKU-FAC-9910: 150W LED High Bay Light Fixture'],
    procurementNotes: 'Facilitating continuous operational fulfillment for municipal and federal facilities.'
  },
  {
    id: 'general-sourcing',
    number: '08',
    name: 'General & Custom Sourcing',
    shortDesc: 'Specialized item procurement, custom specifications, hard-to-find supplies, and rapid emergency response.',
    fullDesc: 'When requirements fall outside standard catalog categories, REANAE provides dedicated procurement research and sourcing for custom specifications.',
    image: '/images/hero_logistics.png',
    examples: [
      'Custom Manufactured & Spec-Built Components',
      'Hard-to-Find Legacy Replacement Parts',
      'Emergency Relief & Rapid Deployment Supplies',
      'Multi-Category Bundled Procurement Packages',
      'Specialized Public Works Field Gear'
    ],
    attributes: ['Dedicated Procurement Officer', 'Custom Spec Matching', 'Nationwide Sourcing Network'],
    popularSkus: ['SKU-GEN-0001: Custom Procurement Intake Request', 'SKU-GEN-0002: Emergency Logistics Supply Bundle'],
    procurementNotes: 'Submit technical drawings, manufacturer part numbers, or sample specifications via our RFQ intake portal.'
  }
];
