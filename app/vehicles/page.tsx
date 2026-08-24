import React, { Suspense } from 'react';
import { InventoryGrid } from '@/components/inventory/InventoryGrid';
import { SourcingBanner } from '@/components/home/SourcingBanner';
import { Sparkles, Car } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Showroom Inventory — TITAN CAR Algeria',
  description: 'Explore available luxury vehicles, supercars, and high-performance SUVs in Algiers. Certified provenance and immediate handover.',
};

interface VehiclesPageProps {
  searchParams: Promise<{
    brand?: string;
    bodyType?: string;
  }>;
}

export default async function VehiclesPage({ searchParams }: VehiclesPageProps) {
  const resolvedParams = await searchParams;
  const initialBrand = resolvedParams.brand || '';
  const initialBodyType = resolvedParams.bodyType || '';

  return (
    <div className="min-h-screen bg-[#0a0c10] text-zinc-200 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/15 border border-red-500/30 rounded-full text-red-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Car className="w-3.5 h-3.5" />
            <span>Algiers Showroom Inventory</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            Curated Showroom Vehicles
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl">
            Browse our verified inventory in Algiers. Every vehicle is backed by a 150-point technical certification, accident-free guarantee, and turnkey Algerian documentation.
          </p>
        </div>

        {/* Inventory Interactive Grid */}
        <Suspense fallback={<div className="text-zinc-500 font-mono text-sm py-12 text-center">Loading luxury inventory...</div>}>
          <InventoryGrid
            initialBrand={initialBrand}
            initialBodyType={initialBodyType}
          />
        </Suspense>

      </div>

      <div className="mt-20">
        <SourcingBanner />
      </div>
    </div>
  );
}
