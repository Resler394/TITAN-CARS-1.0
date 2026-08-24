'use client';

import React, { useState, useEffect } from 'react';
import { Vehicle, BodyType, FuelType, TransmissionType, VehicleStatus } from '@/lib/types';
import { X, Plus, Trash2, ShieldCheck, Car } from 'lucide-react';

interface VehicleEditorModalProps {
  isOpen: boolean;
  vehicle: Vehicle | null;
  onClose: () => void;
  onSave: (vehicle: Vehicle) => void;
}

const BODY_TYPES: BodyType[] = [
  'Supercar',
  'Performance SUV',
  'Coupe',
  'Luxury Sedan',
  'Estate / Avant',
  'Convertible',
];

const FUEL_TYPES: FuelType[] = [
  'Petrol',
  'Diesel',
  'Hybrid',
  'Plug-in Hybrid',
  'Electric',
];

const TRANSMISSION_TYPES: TransmissionType[] = [
  'Automatic',
  'Dual-Clutch (DCT)',
  'PDK',
  'Manual',
];

export function VehicleEditorModal({
  isOpen,
  vehicle,
  onClose,
  onSave,
}: VehicleEditorModalProps) {
  if (!isOpen) return null;

  return (
    <VehicleEditorForm
      key={vehicle ? vehicle.id : 'new-vehicle'}
      vehicle={vehicle}
      onClose={onClose}
      onSave={onSave}
    />
  );
}

const DEFAULT_NEW_VEHICLE = (nowYear: number): Partial<Vehicle> => ({
  id: `vehicle-${Date.now()}`,
  brand: '',
  model: '',
  edition: '',
  year: nowYear,
  priceDZD: 45000000,
  priceEUR: 190000,
  priceOnRequest: false,
  mileage: 500,
  fuel: 'Petrol',
  transmission: 'Automatic',
  bodyType: 'Supercar',
  exteriorColor: 'Black Metallic',
  interiorColor: 'Black / Red Leather',
  status: 'Available',
  isFeatured: false,
  isNewArrival: true,
  vin: 'WAUZZZ' + Math.floor(Math.random() * 899999 + 100000),
  location: 'Algiers Main Showroom',
  tagline: 'Verified luxury automotive excellence in Algeria.',
  description: 'Authentic high-performance specification prepared and verified by TITAN CAR Algiers.',
  images: ['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1600&auto=format&fit=crop'],
  specs: {
    engine: '4.0L Twin-Turbo V8',
    power: '580 HP',
    torque: '750 Nm',
    acceleration: '3.5s (0-100 km/h)',
    topSpeed: '290 km/h',
    drivetrain: 'All-Wheel Drive (AWD)',
    displacement: '3,996 cc',
    cylinders: '8 V-Engine',
    weight: '1,850 kg',
    fuelConsumption: '11.5 L/100 km',
  },
  features: [
    {
      category: 'Performance & Dynamics',
      items: ['Adaptive Damping Suspension', 'High Performance Brake Calipers', 'Active Exhaust'],
    },
  ],
});

interface VehicleEditorFormProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSave: (saved: Vehicle) => void;
}

function VehicleEditorForm({
  vehicle,
  onClose,
  onSave,
}: VehicleEditorFormProps) {
  const [formData, setFormData] = useState<Partial<Vehicle>>(() => {
    if (vehicle) {
      return JSON.parse(JSON.stringify(vehicle));
    }
    return DEFAULT_NEW_VEHICLE(new Date().getFullYear());
  });

  const [newImageUrl, setNewImageUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.brand || !formData.model) {
      alert('Please provide Brand and Model');
      return;
    }

    const finalVehicle: Vehicle = {
      id: formData.id || `${formData.brand.toLowerCase()}-${formData.model.toLowerCase()}-${formData.year}`.replace(/\s+/g, '-'),
      brand: formData.brand,
      model: formData.model,
      edition: formData.edition || '',
      year: Number(formData.year) || 2025,
      priceDZD: Number(formData.priceDZD) || 0,
      priceEUR: formData.priceEUR ? Number(formData.priceEUR) : undefined,
      priceOnRequest: Boolean(formData.priceOnRequest),
      mileage: Number(formData.mileage) || 0,
      fuel: (formData.fuel as FuelType) || 'Petrol',
      transmission: (formData.transmission as TransmissionType) || 'Automatic',
      bodyType: (formData.bodyType as BodyType) || 'Supercar',
      exteriorColor: formData.exteriorColor || 'Obsidian Black',
      interiorColor: formData.interiorColor || 'Black Leather',
      status: (formData.status as VehicleStatus) || 'Available',
      isFeatured: Boolean(formData.isFeatured),
      isNewArrival: Boolean(formData.isNewArrival),
      vin: formData.vin || 'TITAN-DZ-001',
      location: formData.location || 'Algiers Main Showroom',
      tagline: formData.tagline || 'Exemplary craftsmanship and performance.',
      description: formData.description || 'Verified luxury automotive inventory at TITAN CAR.',
      images: formData.images && formData.images.length > 0 ? formData.images : ['https://picsum.photos/seed/luxurycar/1600/900'],
      specs: formData.specs || {
        engine: 'V8 Turbo',
        power: '500 HP',
        torque: '650 Nm',
        acceleration: '3.8s (0-100 km/h)',
        topSpeed: '280 km/h',
        drivetrain: 'All-Wheel Drive (AWD)',
      },
      features: formData.features || [],
      aiImageStatus: formData.aiImageStatus,
      aiPrompt: formData.aiPrompt,
      aiGenerationHistory: formData.aiGenerationHistory,
    };

    onSave(finalVehicle);
    onClose();
  };

  const addImage = () => {
    if (!newImageUrl.trim()) return;
    setFormData({
      ...formData,
      images: [...(formData.images || []), newImageUrl.trim()],
    });
    setNewImageUrl('');
  };

  const removeImage = (index: number) => {
    const list = [...(formData.images || [])];
    list.splice(index, 1);
    setFormData({ ...formData, images: list });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#0e1117] border border-zinc-800 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-zinc-900/60 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-red-950/60 border border-red-800/50 text-red-400">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {vehicle ? `Edit Vehicle: ${vehicle.brand} ${vehicle.model}` : 'Register New Vehicle in Fleet'}
              </h3>
              <p className="text-xs text-zinc-400">
                Ensure strict accuracy for engine specifications, price in DZD, and official registration data.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
          {/* Core Info */}
          <div>
            <h4 className="text-xs font-mono uppercase text-red-400 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Identity & Valuation</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1">Brand *</label>
                <input
                  type="text"
                  required
                  value={formData.brand || ''}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  placeholder="e.g. Porsche, Ferrari, BMW"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Model *</label>
                <input
                  type="text"
                  required
                  value={formData.model || ''}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  placeholder="e.g. 911 GT3 RS, G 63 AMG"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Edition / Package</label>
                <input
                  type="text"
                  value={formData.edition || ''}
                  onChange={(e) => setFormData({ ...formData, edition: e.target.value })}
                  placeholder="e.g. Weissach Package"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Year *</label>
                <input
                  type="number"
                  required
                  value={formData.year || 2025}
                  onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Price (DZD) *</label>
                <input
                  type="number"
                  required
                  value={formData.priceDZD || 0}
                  onChange={(e) => setFormData({ ...formData, priceDZD: parseInt(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Price (EUR Reference)</label>
                <input
                  type="number"
                  value={formData.priceEUR || ''}
                  onChange={(e) => setFormData({ ...formData, priceEUR: parseInt(e.target.value) })}
                  placeholder="Optional EUR conversion"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Configuration & Colors */}
          <div className="border-t border-zinc-800 pt-5">
            <h4 className="text-xs font-mono uppercase text-red-400 mb-3">Specifications & Chassis</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1">Body Type</label>
                <select
                  value={formData.bodyType || 'Supercar'}
                  onChange={(e) => setFormData({ ...formData, bodyType: e.target.value as BodyType })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                >
                  {BODY_TYPES.map((bt) => (
                    <option key={bt} value={bt}>{bt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Fuel Type</label>
                <select
                  value={formData.fuel || 'Petrol'}
                  onChange={(e) => setFormData({ ...formData, fuel: e.target.value as FuelType })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                >
                  {FUEL_TYPES.map((ft) => (
                    <option key={ft} value={ft}>{ft}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Transmission</label>
                <select
                  value={formData.transmission || 'Automatic'}
                  onChange={(e) => setFormData({ ...formData, transmission: e.target.value as TransmissionType })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                >
                  {TRANSMISSION_TYPES.map((tt) => (
                    <option key={tt} value={tt}>{tt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Mileage (km)</label>
                <input
                  type="number"
                  value={formData.mileage || 0}
                  onChange={(e) => setFormData({ ...formData, mileage: parseInt(e.target.value) })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Exterior Paint Finish *</label>
                <input
                  type="text"
                  required
                  value={formData.exteriorColor || ''}
                  onChange={(e) => setFormData({ ...formData, exteriorColor: e.target.value })}
                  placeholder="e.g. Guards Red, Obsidian Black Magno"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Interior Color & Leather</label>
                <input
                  type="text"
                  value={formData.interiorColor || ''}
                  onChange={(e) => setFormData({ ...formData, interiorColor: e.target.value })}
                  placeholder="e.g. Black Race-Tex / Red stitching"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white focus:border-red-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Engine Power Matrix */}
          <div className="border-t border-zinc-800 pt-5">
            <h4 className="text-xs font-mono uppercase text-red-400 mb-3">Power & Dynamics Matrix</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-zinc-400 mb-1">Engine</label>
                <input
                  type="text"
                  value={formData.specs?.engine || ''}
                  onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs!, engine: e.target.value } })}
                  placeholder="e.g. 4.0L Flat-6"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Horsepower</label>
                <input
                  type="text"
                  value={formData.specs?.power || ''}
                  onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs!, power: e.target.value } })}
                  placeholder="e.g. 525 HP"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">0-100 km/h</label>
                <input
                  type="text"
                  value={formData.specs?.acceleration || ''}
                  onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs!, acceleration: e.target.value } })}
                  placeholder="e.g. 3.2s"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Top Speed</label>
                <input
                  type="text"
                  value={formData.specs?.topSpeed || ''}
                  onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs!, topSpeed: e.target.value } })}
                  placeholder="e.g. 296 km/h"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Description & Editorial */}
          <div className="border-t border-zinc-800 pt-5 space-y-4">
            <h4 className="text-xs font-mono uppercase text-red-400 mb-2">Editorial & Showroom Placement</h4>
            <div>
              <label className="block text-zinc-400 mb-1">Showroom Tagline</label>
              <input
                type="text"
                value={formData.tagline || ''}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                placeholder="Editorial headline describing the vehicle character..."
                className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-1">Detailed Description</label>
              <textarea
                rows={3}
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Comprehensive vehicle provenance, options, and Algerian homologation details..."
                className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                <input
                  type="checkbox"
                  checked={formData.isFeatured || false}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="rounded bg-zinc-900 border-zinc-700 text-red-600 focus:ring-red-500"
                />
                <span>Featured on Homepage Hero Section</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                <input
                  type="checkbox"
                  checked={formData.isNewArrival || false}
                  onChange={(e) => setFormData({ ...formData, isNewArrival: e.target.checked })}
                  className="rounded bg-zinc-900 border-zinc-700 text-red-600 focus:ring-red-500"
                />
                <span>New Arrival Badge</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-zinc-300">
                <input
                  type="checkbox"
                  checked={formData.priceOnRequest || false}
                  onChange={(e) => setFormData({ ...formData, priceOnRequest: e.target.checked })}
                  className="rounded bg-zinc-900 border-zinc-700 text-red-600 focus:ring-red-500"
                />
                <span>Price on Request Only</span>
              </label>
            </div>
          </div>

          {/* Photo Gallery URLs */}
          <div className="border-t border-zinc-800 pt-5 space-y-3">
            <h4 className="text-xs font-mono uppercase text-red-400">Media Assets & Gallery</h4>
            <div className="flex gap-2">
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                placeholder="Add Image URL (https://... or base64 data URI)"
                className="flex-1 bg-zinc-900 border border-zinc-700 rounded p-2 text-white"
              />
              <button
                type="button"
                onClick={addImage}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Image</span>
              </button>
            </div>

            <div className="space-y-1.5">
              {formData.images?.map((url, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-zinc-900/60 border border-zinc-800 rounded">
                  <span className="font-mono text-[11px] text-zinc-400 truncate max-w-md">
                    {idx === 0 ? '[MAIN HERO] ' : ''}{url}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="p-1 text-zinc-400 hover:text-red-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="border-t border-zinc-800 pt-5 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded text-xs font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white rounded text-xs font-semibold transition-colors shadow-lg shadow-red-950/30"
            >
              Save Vehicle to Showroom
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
