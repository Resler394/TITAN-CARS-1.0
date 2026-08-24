'use client';

import { useState, useSyncExternalStore } from 'react';
import { Vehicle, InquiryFormData, ShowroomServiceConfig, VehicleImageRecord } from './types';
import { VEHICLES_DATA, SHOWROOM_SERVICES } from './vehicles-data';

const emptySubscribe = () => () => {};

const VEHICLES_STORAGE_KEY = 'titancars_inventory_v1';
const SERVICES_STORAGE_KEY = 'titancars_services_v1';
const INQUIRIES_STORAGE_KEY = 'titancars_inquiries_v1';
const COMPARISON_STORAGE_KEY = 'titancars_compare_v1';

const INITIAL_SERVICES: ShowroomServiceConfig[] = SHOWROOM_SERVICES.map(s => ({
  ...s,
  isEnabled: true,
  contactDirect: '+213 560 90 90 90',
}));

const INITIAL_INQUIRIES: InquiryFormData[] = [
  {
    id: 'lead-1',
    vehicleId: 'porsche-911-gt3-rs-2024',
    vehicleName: '2024 Porsche 911 GT3 RS Weissach',
    fullName: 'Karim Benali',
    phone: '+213 550 12 34 56',
    email: 'k.benali@invest-dz.com',
    city: 'Hydra, Algiers',
    inquiryType: 'test-drive',
    message: 'Requesting private appointment for GT3 RS showroom inspection on Saturday morning.',
    preferredContact: 'whatsapp',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    status: 'NEW',
    notes: 'VIP client, interested in cash settlement and registration paperwork expedite.',
  },
  {
    id: 'lead-2',
    vehicleId: 'mercedes-amg-g63-2025',
    vehicleName: '2025 Mercedes-AMG G 63 Magno',
    fullName: 'Yacine Mansouri',
    phone: '+213 770 98 76 54',
    email: 'yacine.m@groupe-elmordjene.dz',
    city: 'Oran',
    inquiryType: 'pricing',
    message: 'Looking for EUR export invoice or DZD payment options and delivery to Oran.',
    preferredContact: 'phone',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    status: 'CONTACTED',
    notes: 'Sent formal proforma quote in DZD via WhatsApp.',
  },
  {
    id: 'lead-3',
    fullName: 'Amine Zerrouki',
    phone: '+213 661 44 22 11',
    email: 'zerrouki.a@trans-logistics.dz',
    city: 'Constantine',
    inquiryType: 'sourcing',
    message: 'Seeking bespoke sourcing for 2024 Audi RSQ8 in Nardo Grey under 10,000 km.',
    preferredContact: 'whatsapp',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    status: 'IN_PROGRESS',
    notes: 'Acquisition desk in Munich currently checking 2 matching units in Germany.',
  }
];

const getInitialVehicles = (): Vehicle[] => {
  if (typeof window === 'undefined') return VEHICLES_DATA;
  try {
    const saved = localStorage.getItem(VEHICLES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return VEHICLES_DATA;
};

const getInitialServices = (): ShowroomServiceConfig[] => {
  if (typeof window === 'undefined') return INITIAL_SERVICES;
  try {
    const saved = localStorage.getItem(SERVICES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return INITIAL_SERVICES;
};

const getInitialInquiries = (): InquiryFormData[] => {
  if (typeof window === 'undefined') return INITIAL_INQUIRIES;
  try {
    const saved = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return INITIAL_INQUIRIES;
};

const getInitialCompare = (): string[] => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(COMPARISON_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
};

export function useInventoryStore() {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [vehicles, setVehicles] = useState<Vehicle[]>(getInitialVehicles);
  const [services, setServices] = useState<ShowroomServiceConfig[]>(getInitialServices);
  const [inquiries, setInquiries] = useState<InquiryFormData[]>(getInitialInquiries);
  const [comparedVehicleIds, setComparedVehicleIds] = useState<string[]>(getInitialCompare);

  const saveVehicles = (updated: Vehicle[]) => {
    setVehicles(updated);
    try {
      localStorage.setItem(VEHICLES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // storage full or disabled
    }
  };

  const saveServices = (updated: ShowroomServiceConfig[]) => {
    setServices(updated);
    try {
      localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // storage full
    }
  };

  const saveInquiries = (updated: InquiryFormData[]) => {
    setInquiries(updated);
    try {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // storage full
    }
  };

  const saveCompare = (updated: string[]) => {
    setComparedVehicleIds(updated);
    try {
      localStorage.setItem(COMPARISON_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // storage full
    }
  };

  // Vehicle Actions
  const addVehicle = (vehicle: Vehicle) => {
    const updated = [vehicle, ...vehicles];
    saveVehicles(updated);
  };

  const updateVehicle = (id: string, updates: Partial<Vehicle>) => {
    const updated = vehicles.map(v => v.id === id ? { ...v, ...updates } : v);
    saveVehicles(updated);
  };

  const deleteVehicle = (id: string) => {
    const updated = vehicles.filter(v => v.id !== id);
    saveVehicles(updated);
    if (comparedVehicleIds.includes(id)) {
      saveCompare(comparedVehicleIds.filter(x => x !== id));
    }
  };

  const resetToDefaultVehicles = () => {
    saveVehicles(VEHICLES_DATA);
  };

  const attachGeneratedImage = (
    vehicleId: string,
    imageRecord: VehicleImageRecord,
    setAsHero: boolean = false
  ) => {
    const updated = vehicles.map(v => {
      if (v.id !== vehicleId) return v;

      const history = v.aiGenerationHistory || [];
      const newHistory = [imageRecord, ...history];

      let newImages = [...v.images];
      if (setAsHero) {
        newImages = [imageRecord.url, ...newImages.filter(img => img !== imageRecord.url)];
      } else {
        if (!newImages.includes(imageRecord.url)) {
          newImages.push(imageRecord.url);
        }
      }

      return {
        ...v,
        images: newImages,
        aiImageStatus: 'APPROVED' as const,
        aiGenerationHistory: newHistory,
      };
    });

    saveVehicles(updated);
  };

  const removeVehicleImage = (vehicleId: string, imageUrl: string) => {
    const updated = vehicles.map(v => {
      if (v.id !== vehicleId) return v;
      const filtered = v.images.filter(img => img !== imageUrl);
      return {
        ...v,
        images: filtered.length > 0 ? filtered : v.images,
      };
    });
    saveVehicles(updated);
  };

  // Services Actions
  const toggleService = (id: string, isEnabled: boolean) => {
    const updated = services.map(s => s.id === id ? { ...s, isEnabled } : s);
    saveServices(updated);
  };

  const updateService = (id: string, updates: Partial<ShowroomServiceConfig>) => {
    const updated = services.map(s => s.id === id ? { ...s, ...updates } : s);
    saveServices(updated);
  };

  const resetServices = () => {
    saveServices(INITIAL_SERVICES);
  };

  // Inquiry Actions
  const addInquiry = (inquiry: Omit<InquiryFormData, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: InquiryFormData = {
      ...inquiry,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'NEW',
    };
    const updated = [newInquiry, ...inquiries];
    saveInquiries(updated);
    return newInquiry;
  };

  const updateInquiryStatus = (id: string, status: InquiryFormData['status'], notes?: string) => {
    const updated = inquiries.map(inq => {
      if (inq.id === id) {
        return {
          ...inq,
          status,
          notes: notes !== undefined ? notes : inq.notes,
        };
      }
      return inq;
    });
    saveInquiries(updated);
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter(inq => inq.id !== id);
    saveInquiries(updated);
  };

  // Comparison Actions
  const toggleCompare = (vehicleId: string) => {
    if (comparedVehicleIds.includes(vehicleId)) {
      saveCompare(comparedVehicleIds.filter(id => id !== vehicleId));
    } else {
      if (comparedVehicleIds.length >= 3) {
        // limit to 3 vehicles maximum
        saveCompare([...comparedVehicleIds.slice(1), vehicleId]);
      } else {
        saveCompare([...comparedVehicleIds, vehicleId]);
      }
    }
  };

  const clearCompare = () => {
    saveCompare([]);
  };

  return {
    isHydrated,
    vehicles,
    services,
    inquiries,
    comparedVehicleIds,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    resetToDefaultVehicles,
    attachGeneratedImage,
    removeVehicleImage,
    toggleService,
    updateService,
    resetServices,
    addInquiry,
    updateInquiryStatus,
    deleteInquiry,
    toggleCompare,
    clearCompare,
  };
}
