'use client';

import React, { useState } from 'react';
import { FilterState } from '@/lib/types';
import { 
  Search, 
  SlidersHorizontal, 
  RotateCcw, 
  X, 
  ChevronDown, 
  Check 
} from 'lucide-react';

interface VehicleFilterBarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onResetFilters: () => void;
  totalCount: number;
  filteredCount: number;
  brands: string[];
  bodyTypes: string[];
}

export const VehicleFilterBar: React.FC<VehicleFilterBarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalCount,
  filteredCount,
  brands,
  bodyTypes,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const handleBrandSelect = (brand: string) => {
    onFilterChange({ ...filters, brand: filters.brand === brand ? '' : brand });
  };

  const hasActiveFilters = 
    Boolean(filters.search) || 
    Boolean(filters.brand) || 
    Boolean(filters.bodyType) || 
    Boolean(filters.fuel) || 
    Boolean(filters.transmission) || 
    Boolean(filters.priceMax) || 
    Boolean(filters.status);

  return (
    <div className="w-full space-y-4" id="inventory-filters">
      {/* Primary Search & Quick Brand Pills Bar */}
      <div className="bg-[#11141a] border border-white/10 p-3 sm:p-4 rounded-sm shadow-xl space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          
          {/* Live Search Input */}
          <div className="relative flex-grow max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={filters.search}
              onChange={handleSearchChange}
              placeholder="Search by brand, model, engine (e.g. GT3 RS, V8, G63, M4...)"
              className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded-sm pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
            />
            {filters.search && (
              <button
                onClick={() => onFilterChange({ ...filters, search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort & Filter Trigger Buttons */}
          <div className="flex items-center gap-2 justify-between md:justify-end">
            {/* Sort Select */}
            <div className="relative flex-grow sm:flex-grow-0">
              <select
                value={filters.sortBy}
                onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as FilterState['sortBy'] })}
                className="w-full sm:w-auto appearance-none bg-[#0a0c10] border border-white/15 hover:border-white/25 text-white text-xs font-mono py-2.5 pl-3 pr-8 rounded-sm outline-none cursor-pointer"
              >
                <option value="featured">Sort: Curated / Featured</option>
                <option value="price-desc">Price: Highest First</option>
                <option value="price-asc">Price: Lowest First</option>
                <option value="year-desc">Year: Newest (2025-2024)</option>
                <option value="mileage-asc">Mileage: Lowest First</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
            </div>

            {/* Mobile Filter Sheet Toggle */}
            <button
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              className={`flex items-center gap-2 px-3.5 py-2.5 text-xs uppercase tracking-wider font-semibold rounded-sm border transition-colors ${
                hasActiveFilters
                  ? 'bg-red-600/15 border-red-500 text-red-400'
                  : 'bg-[#0a0c10] border-white/15 hover:border-white/30 text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              )}
            </button>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={onResetFilters}
                className="p-2.5 text-zinc-400 hover:text-white bg-[#0a0c10] border border-white/15 rounded-sm transition-colors"
                title="Reset all filters"
                aria-label="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Brand Filter Pills */}
        <div className="pt-2 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => onFilterChange({ ...filters, brand: '' })}
            className={`px-3 py-1 text-xs uppercase tracking-wider font-mono rounded-sm transition-colors whitespace-nowrap ${
              !filters.brand
                ? 'bg-red-600 text-white font-semibold'
                : 'bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white'
            }`}
          >
            All Brands ({totalCount})
          </button>
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => handleBrandSelect(brand)}
              className={`px-3 py-1 text-xs uppercase tracking-wider font-mono rounded-sm transition-colors whitespace-nowrap ${
                filters.brand === brand
                  ? 'bg-red-600 text-white font-semibold'
                  : 'bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Extended Filters Drawer / Expandable Desktop Row */}
      <div className={`${mobileDrawerOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="bg-[#11141a] border border-white/10 p-4 rounded-sm shadow-xl grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          {/* Body Type */}
          <div>
            <label className="block uppercase font-mono text-[10px] tracking-wider text-zinc-400 mb-1.5 font-semibold">
              Body Style
            </label>
            <select
              value={filters.bodyType}
              onChange={(e) => onFilterChange({ ...filters, bodyType: e.target.value })}
              className="w-full bg-[#0a0c10] border border-white/15 text-white py-2 px-2.5 rounded-sm outline-none"
            >
              <option value="">All Body Styles</option>
              {bodyTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Transmission */}
          <div>
            <label className="block uppercase font-mono text-[10px] tracking-wider text-zinc-400 mb-1.5 font-semibold">
              Transmission
            </label>
            <select
              value={filters.transmission}
              onChange={(e) => onFilterChange({ ...filters, transmission: e.target.value })}
              className="w-full bg-[#0a0c10] border border-white/15 text-white py-2 px-2.5 rounded-sm outline-none"
            >
              <option value="">All Transmissions</option>
              <option value="Automatic">Automatic</option>
              <option value="PDK">Porsche PDK</option>
              <option value="Dual-Clutch (DCT)">Dual-Clutch (DCT)</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block uppercase font-mono text-[10px] tracking-wider text-zinc-400 mb-1.5 font-semibold">
              Powertrain / Fuel
            </label>
            <select
              value={filters.fuel}
              onChange={(e) => onFilterChange({ ...filters, fuel: e.target.value })}
              className="w-full bg-[#0a0c10] border border-white/15 text-white py-2 px-2.5 rounded-sm outline-none"
            >
              <option value="">All Fuel Types</option>
              <option value="Petrol">Petrol / Essence</option>
              <option value="Diesel">Twin-Turbo Diesel</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block uppercase font-mono text-[10px] tracking-wider text-zinc-400 mb-1.5 font-semibold">
              Showroom Availability
            </label>
            <select
              value={filters.status}
              onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
              className="w-full bg-[#0a0c10] border border-white/15 text-white py-2 px-2.5 rounded-sm outline-none"
            >
              <option value="">All (Available & Reserved)</option>
              <option value="Available">In Showroom Now (Available)</option>
              <option value="Reserved">Reserved by Client</option>
            </select>
          </div>
        </div>
      </div>

      {/* Result Status Metric Bar */}
      <div className="flex items-center justify-between text-xs text-zinc-400 px-1 font-mono">
        <div>
          Showing <span className="text-white font-semibold">{filteredCount}</span> of{' '}
          <span className="text-white font-semibold">{totalCount}</span> luxury vehicles
        </div>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-red-400 hover:text-red-300 underline font-sans"
          >
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
};
