'use client';

import React, { useState, useMemo } from 'react';
import { useInventoryStore } from '@/lib/inventory-store';
import { VEHICLES_DATA } from '@/lib/vehicles-data';
import { Vehicle, FilterState } from '@/lib/types';
import { VehicleCard } from './VehicleCard';
import { VehicleFilterBar } from './VehicleFilterBar';
import { InquiryModal } from '../modals/InquiryModal';
import { VehicleComparisonModal } from '../modals/VehicleComparisonModal';
import { LayoutGrid, List, SlidersHorizontal, Car } from 'lucide-react';
import Link from 'next/link';

interface InventoryGridProps {
  initialBrand?: string;
  initialBodyType?: string;
  isCompact?: boolean;
  overrideVehicles?: Vehicle[];
}

export const InventoryGrid: React.FC<InventoryGridProps> = ({
  initialBrand = '',
  initialBodyType = '',
  isCompact = false,
  overrideVehicles,
}) => {
  const store = useInventoryStore();
  const rawVehicles = overrideVehicles || (store.isHydrated ? store.vehicles : VEHICLES_DATA);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedInquiryVehicle, setSelectedInquiryVehicle] = useState<Vehicle | null>(null);
  const [comparedVehicles, setComparedVehicles] = useState<Vehicle[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    brand: initialBrand,
    bodyType: initialBodyType,
    fuel: '',
    transmission: '',
    yearMin: null,
    yearMax: null,
    priceMax: null,
    status: '',
    sortBy: 'featured',
  });

  const brands = useMemo(() => {
    return Array.from(new Set(rawVehicles.map((v) => v.brand))).sort();
  }, [rawVehicles]);

  const bodyTypes = useMemo(() => {
    return Array.from(new Set(rawVehicles.map((v) => v.bodyType))).sort();
  }, [rawVehicles]);

  const filteredVehicles = useMemo(() => {
    return rawVehicles.filter((v) => {
      // Search
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchBrand = v.brand.toLowerCase().includes(query);
        const matchModel = v.model.toLowerCase().includes(query);
        const matchEngine = v.specs.engine.toLowerCase().includes(query);
        const matchEdition = v.edition?.toLowerCase().includes(query) || false;
        if (!matchBrand && !matchModel && !matchEngine && !matchEdition) {
          return false;
        }
      }

      // Brand
      if (filters.brand && v.brand !== filters.brand) {
        return false;
      }

      // Body Type
      if (filters.bodyType && v.bodyType !== filters.bodyType) {
        return false;
      }

      // Fuel
      if (filters.fuel && v.fuel !== filters.fuel) {
        return false;
      }

      // Transmission
      if (filters.transmission && v.transmission !== filters.transmission) {
        return false;
      }

      // Status
      if (filters.status && v.status !== filters.status) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-desc') {
        return b.priceDZD - a.priceDZD;
      }
      if (filters.sortBy === 'price-asc') {
        return a.priceDZD - b.priceDZD;
      }
      if (filters.sortBy === 'year-desc') {
        return b.year - a.year;
      }
      if (filters.sortBy === 'mileage-asc') {
        return a.mileage - b.mileage;
      }
      // Featured default
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return 0;
    });
  }, [rawVehicles, filters]);

  const handleResetFilters = () => {
    setFilters({
      search: '',
      brand: '',
      bodyType: '',
      fuel: '',
      transmission: '',
      yearMin: null,
      yearMax: null,
      priceMax: null,
      status: '',
      sortBy: 'featured',
    });
  };

  const handleToggleCompare = (vehicle: Vehicle) => {
    setComparedVehicles((prev) => {
      const exists = prev.some((v) => v.id === vehicle.id);
      if (exists) {
        return prev.filter((v) => v.id !== vehicle.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), vehicle];
      }
      return [...prev, vehicle];
    });
  };

  const handleRemoveComparedVehicle = (id: string) => {
    setComparedVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <div className="space-y-6" id="inventory-section">
      {/* Filter Bar */}
      <VehicleFilterBar
        filters={filters}
        onFilterChange={setFilters}
        onResetFilters={handleResetFilters}
        totalCount={rawVehicles.length}
        filteredCount={filteredVehicles.length}
        brands={brands}
        bodyTypes={bodyTypes}
      />

      {/* View Toggle and Compare Floating Badge */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          {comparedVehicles.length > 0 && (
            <button
              onClick={() => setIsCompareModalOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs uppercase font-mono font-semibold rounded-sm transition-all shadow-md animate-pulse"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Compare ({comparedVehicles.length}/3)</span>
            </button>
          )}
        </div>

        {/* Grid vs List toggle */}
        <div className="flex items-center border border-white/10 bg-[#11141a] rounded-sm p-0.5">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-sm transition-colors ${
              viewMode === 'grid' ? 'bg-white/15 text-white' : 'text-zinc-500 hover:text-white'
            }`}
            aria-label="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-sm transition-colors ${
              viewMode === 'list' ? 'bg-white/15 text-white' : 'text-zinc-500 hover:text-white'
            }`}
            aria-label="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Vehicle Cards Grid */}
      {filteredVehicles.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onInquire={setSelectedInquiryVehicle}
              onToggleCompare={handleToggleCompare}
              isCompared={comparedVehicles.some((v) => v.id === vehicle.id)}
              viewMode={viewMode}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#11141a] border border-white/10 p-12 text-center rounded-sm space-y-4">
          <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto text-zinc-400">
            <Car className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">No Matching Vehicles Found</h3>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md mx-auto">
            We do not currently have in-stock vehicles matching this exact filter combination. Contact our Bespoke Sourcing desk to import your exact specification into Algeria.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-wider font-semibold rounded transition-colors"
            >
              Reset Filters
            </button>
            <Link
              href="/sourcing"
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-semibold rounded transition-colors"
            >
              Request Custom Sourcing
            </Link>
          </div>
        </div>
      )}

      {/* Modals */}
      <InquiryModal
        vehicle={selectedInquiryVehicle}
        isOpen={Boolean(selectedInquiryVehicle)}
        onClose={() => setSelectedInquiryVehicle(null)}
        onInquirySubmitted={(data) => {
          store.addInquiry(data);
        }}
      />

      <VehicleComparisonModal
        vehicles={comparedVehicles}
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        onRemoveVehicle={handleRemoveComparedVehicle}
      />
    </div>
  );
};
