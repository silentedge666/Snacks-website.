export interface ProductFlavor {
  id: string;
  name: string;
  hindiName: string;
  tagline: string;
  description: string;
  badgeColor: string;
  accentColor: string;
  textColor: string;
  bgGradient: string;
  spiceLevel: number; // 1 to 5
  packPrice: number;
  packWeight: string;
  familyPackPrice?: number;
  familyPackWeight?: string;
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
    calcium: string;
  };
  keyIngredients: string[];
  bestPairing: string;
  isBestseller?: boolean;
}

export interface StoreLocation {
  id: string;
  name: string;
  ownerName?: string;
  type: 'Kirana' | 'Supermarket' | 'Medical Store' | 'College Canteen' | 'Metro / Transit';
  address: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  timing: string;
  stockStatus: 'Available' | 'Fast Moving' | 'Limited Stock';
  availableFlavors: string[];
  googleMapsQuery: string;
}

export interface PartnerInquiry {
  fullName: string;
  businessName: string;
  businessType: 'Retailer' | 'Distributor' | 'Wholesaler' | 'Modern Trade' | 'Super Stockist';
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  monthlyVolumeBoxes: string;
  message?: string;
}

export interface EventInquiry {
  contactName: string;
  organizationName: string;
  eventType: 'College Fest / Sports' | 'Corporate Pantry' | 'Exhibition / Conference' | 'Wedding / Gift Hamper' | 'Other';
  city: string;
  phone: string;
  approxPackCount: string;
  tentativeDate: string;
  customRequirements?: string;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Product & Health' | 'Retailers & Business' | 'Events & Bulk';
  question: string;
  answer: string;
}
