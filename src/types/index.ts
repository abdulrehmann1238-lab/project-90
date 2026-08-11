export interface ProductCategory {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  examples: string[];
  attributes: string[];
  popularSkus?: string[];
  procurementNotes: string;
}

export interface ValuePillar {
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface AudienceSector {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  icon: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface RfqFormData {
  // Step 1: Contact Information
  fullName: string;
  title: string;
  organization: string;
  email: string;
  phone: string;

  // Step 2: Product Requirements
  category: string;
  productDescription: string;
  manufacturer: string;
  partNumberSku: string;
  quantity: string;
  unitOfMeasure: string;

  // Step 3: Delivery & Timeline
  requiredDeliveryDate: string;
  deliveryCityStateZip: string;
  setAsidePreference: string;
  specialInstructions: string;

  // Step 4: Files
  files: UploadedFile[];
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  fileObj?: File;
}
