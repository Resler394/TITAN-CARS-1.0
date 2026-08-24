export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Plug-in Hybrid' | 'Electric';
export type TransmissionType = 'Automatic' | 'Dual-Clutch (DCT)' | 'PDK' | 'Manual';
export type BodyType = 'Coupe' | 'Supercar' | 'Performance SUV' | 'Luxury Sedan' | 'Estate / Avant' | 'Convertible';
export type VehicleStatus = 'Available' | 'Reserved' | 'Sourced / Sold';
export type AiImageStatus = 'PENDING' | 'GENERATED' | 'APPROVED' | 'REJECTED';

export interface VehicleImageRecord {
  id: string;
  url: string;
  prompt: string;
  angle: 'hero-front' | 'rear-profile' | 'interior-cockpit' | 'wheel-detail' | 'sunset-motion';
  aspectRatio: '16:9' | '4:3' | '1:1' | '9:16';
  status: AiImageStatus;
  createdAt: string;
  isHero?: boolean;
}

export interface VehicleSpec {
  engine: string;
  power: string; // e.g. "510 HP" or "650 PS"
  torque: string; // e.g. "650 Nm"
  acceleration: string; // e.g. "3.5s (0-100 km/h)"
  topSpeed: string; // e.g. "290 km/h"
  drivetrain: 'All-Wheel Drive (AWD)' | 'Rear-Wheel Drive (RWD)' | 'Front-Wheel Drive (FWD)';
  displacement?: string;
  cylinders?: string;
  weight?: string;
  fuelConsumption?: string;
}

export interface VehicleFeatureCategory {
  category: string;
  items: string[];
}

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  edition?: string;
  year: number;
  priceDZD: number; // in DZD (Algerian Dinars)
  priceEUR?: number; // optional EUR reference
  priceOnRequest?: boolean;
  mileage: number; // in km
  fuel: FuelType;
  transmission: TransmissionType;
  bodyType: BodyType;
  exteriorColor: string;
  interiorColor: string;
  status: VehicleStatus;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  vin?: string;
  location: string; // e.g. "Algiers Showroom" or "Direct Port Transit"
  tagline: string;
  description: string;
  images: string[];
  specs: VehicleSpec;
  features: VehicleFeatureCategory[];
  aiImageStatus?: AiImageStatus;
  aiPrompt?: string;
  aiGenerationHistory?: VehicleImageRecord[];
}

export interface FilterState {
  search: string;
  brand: string;
  bodyType: string;
  fuel: string;
  transmission: string;
  yearMin: number | null;
  yearMax: number | null;
  priceMax: number | null;
  status: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'year-desc' | 'mileage-asc';
}

export interface InquiryFormData {
  id?: string;
  vehicleId?: string;
  vehicleName?: string;
  fullName: string;
  phone: string;
  email?: string;
  city?: string;
  inquiryType: 'general' | 'test-drive' | 'pricing' | 'sourcing' | 'trade-in' | 'reservation';
  message: string;
  preferredContact: 'whatsapp' | 'phone' | 'email';
  createdAt?: string;
  status?: 'NEW' | 'CONTACTED' | 'IN_PROGRESS' | 'COMPLETED';
  notes?: string;
}

export interface SourcingRequestData {
  id?: string;
  fullName: string;
  phone: string;
  email: string;
  targetBrand: string;
  targetModel: string;
  yearPreference: string;
  budgetDZD: string;
  colorPreference: string;
  urgency: string;
  notes: string;
  createdAt?: string;
  status?: 'NEW' | 'CONTACTED' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface ShowroomServiceConfig {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
  isEnabled: boolean;
  contactDirect?: string;
}
