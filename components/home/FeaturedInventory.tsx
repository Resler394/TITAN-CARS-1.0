'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInventoryStore } from '@/lib/inventory-store';
import { VEHICLES_DATA } from '@/lib/vehicles-data';
import { VehicleCard } from '../inventory/VehicleCard';
import { Vehicle } from '@/lib/types';
import { InquiryModal } from '../modals/InquiryModal';
import { ArrowRight, Sparkles } from 'lucide-react';

export const FeaturedInventory: React.FC = () => {
  const store = useInventoryStore();
  const vehicles = store.isHydrated ? store.vehicles : VEHICLES_DATA;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedInquiryVehicle, setSelectedInquiryVehicle] = useState<Vehicle | null>(null);

  const categories = [
    { id: 'all', label: 'All Featured' },
    { id: 'Supercar', label: 'Supercars & GT' },
    { id: 'Performance SUV', label: 'Performance SUVs' },
    { id: 'Coupe', label: 'Coupes & Sedans' },
  ];

  const featuredList = vehicles.filter((v) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'Coupe') return v.bodyType === 'Coupe' || v.bodyType === 'Estate / Avant';
    return v.bodyType === selectedCategory;
  }).slice(0, 6);

  return (
    <section className="py-20 bg-[#0a0c10] border-t border-white/10" id="featured-inventory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-red-500 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handcrafted & Motorsport Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
              Featured Showroom Stock
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl">
              Inspect our current available luxury vehicles in Algiers. Each chassis has passed complete electronic diagnostics and paint depth certification.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-sm transition-all whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-red-600 text-white font-semibold shadow-md'
                    : 'bg-[#11141a] text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredList.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onInquire={setSelectedInquiryVehicle}
            />
          ))}
        </div>

        {/* View All Footer */}
        <div className="mt-12 text-center pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-zinc-400 font-mono">
            Showing {featuredList.length} of {vehicles.length} available vehicles in our Algiers inventory
          </div>
          <Link
            href="/vehicles"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#11141a] hover:bg-red-600 hover:text-white text-zinc-200 border border-white/15 hover:border-red-600 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all"
          >
            <span>View Full Showroom Inventory ({vehicles.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

      <InquiryModal
        vehicle={selectedInquiryVehicle}
        isOpen={Boolean(selectedInquiryVehicle)}
        onClose={() => setSelectedInquiryVehicle(null)}
        onInquirySubmitted={(data) => {
          store.addInquiry(data);
        }}
      />
    </section>
  );
};
