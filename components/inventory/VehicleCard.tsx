'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Vehicle } from '@/lib/types';
import { formatPriceDZD, formatAlgerianCentimes, formatMileage, getWhatsAppLink } from '@/lib/utils';
import { 
  Gauge, 
  Fuel, 
  Zap, 
  MessageSquare, 
  ArrowUpRight, 
  ChevronLeft, 
  ChevronRight, 
  SlidersHorizontal,
  Check
} from 'lucide-react';

interface VehicleCardProps {
  vehicle: Vehicle;
  onInquire?: (vehicle: Vehicle) => void;
  onToggleCompare?: (vehicle: Vehicle) => void;
  isCompared?: boolean;
  viewMode?: 'grid' | 'list';
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onInquire,
  onToggleCompare,
  isCompared = false,
  viewMode = 'grid',
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % vehicle.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
  };

  const isReserved = vehicle.status === 'Reserved';

  if (viewMode === 'list') {
    return (
      <div 
        className="bg-[#11141a] border border-white/10 hover:border-red-600/40 rounded-sm overflow-hidden transition-all duration-300 flex flex-col md:flex-row group relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image side */}
        <div className="relative w-full md:w-80 h-56 md:h-auto bg-[#07080b] flex-shrink-0 overflow-hidden">
          <Link href={`/vehicles/${vehicle.id}`} className="block w-full h-full">
            <Image
              src={vehicle.images[currentImageIndex] || vehicle.images[0]}
              alt={`${vehicle.brand} ${vehicle.model}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
              sizes="(max-width: 768px) 100vw, 320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          </Link>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            <span className="px-2 py-0.5 bg-black/80 backdrop-blur-sm text-[10px] uppercase font-mono font-semibold tracking-wider text-white border border-white/15">
              {vehicle.year}
            </span>
            {vehicle.isNewArrival && (
              <span className="px-2 py-0.5 bg-red-600 text-[10px] uppercase font-mono font-semibold tracking-wider text-white">
                New Arrival
              </span>
            )}
            {isReserved && (
              <span className="px-2 py-0.5 bg-amber-600 text-[10px] uppercase font-mono font-semibold tracking-wider text-white">
                Reserved
              </span>
            )}
          </div>

          {/* Mini carousel navigation */}
          {vehicle.images.length > 1 && (
            <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <button
                onClick={prevImage}
                className="p-1 bg-black/70 hover:bg-black text-white rounded-full transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextImage}
                className="p-1 bg-black/70 hover:bg-black text-white rounded-full transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Content side */}
        <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] font-mono text-zinc-400 font-semibold">
                  {vehicle.brand}
                </span>
                <Link href={`/vehicles/${vehicle.id}`}>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {vehicle.model}
                  </h3>
                </Link>
                {vehicle.edition && (
                  <p className="text-xs text-zinc-400 font-medium line-clamp-1 mt-0.5">
                    {vehicle.edition}
                  </p>
                )}
              </div>

              <div className="text-right">
                <div className="text-lg sm:text-xl font-bold font-mono text-white">
                  {formatPriceDZD(vehicle.priceDZD)}
                </div>
                <div className="text-xs text-red-400 font-mono font-medium">
                  {formatAlgerianCentimes(vehicle.priceDZD)}
                </div>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 pt-4 border-t border-white/5 text-xs text-zinc-300">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                <span className="font-mono">{vehicle.specs.power}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
                <span className="font-mono">{vehicle.specs.acceleration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Fuel className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
                <span>{vehicle.fuel} · {vehicle.transmission}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-zinc-500 font-mono">KM:</span>
                <span className="font-mono">{formatMileage(vehicle.mileage)}</span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/5">
            {onToggleCompare && (
              <button
                onClick={() => onToggleCompare(vehicle)}
                className={`text-xs flex items-center gap-1.5 px-3 py-1.5 rounded font-mono transition-colors ${
                  isCompared
                    ? 'bg-red-600/20 text-red-400 border border-red-500/40'
                    : 'text-zinc-400 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {isCompared ? <Check className="w-3.5 h-3.5" /> : <SlidersHorizontal className="w-3.5 h-3.5" />}
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            )}

            <div className="flex items-center gap-2 ml-auto">
              <a
                href={getWhatsAppLink({
                  brand: vehicle.brand,
                  model: vehicle.model,
                  year: vehicle.year,
                  vin: vehicle.vin,
                  id: vehicle.id,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-white/5 hover:bg-emerald-600 hover:text-white text-zinc-200 border border-white/10 text-xs font-semibold rounded uppercase tracking-wider transition-colors flex items-center gap-1.5"
                title="WhatsApp Inquiry"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>

              <Link
                href={`/vehicles/${vehicle.id}`}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-semibold rounded transition-colors flex items-center gap-1 shadow-md"
              >
                <span>View Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid Mode (Default)
  return (
    <div 
      className="bg-[#11141a] border border-white/10 hover:border-red-600/50 rounded-sm overflow-hidden transition-all duration-300 flex flex-col justify-between group relative shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Stage */}
      <div className="relative w-full h-64 bg-[#07080b] overflow-hidden">
        <Link href={`/vehicles/${vehicle.id}`} className="block w-full h-full">
          <Image
            src={vehicle.images[currentImageIndex] || vehicle.images[0]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11141a] via-transparent to-black/30" />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="px-2.5 py-0.5 bg-black/80 backdrop-blur-sm text-[10px] uppercase font-mono font-semibold tracking-wider text-white border border-white/15">
            {vehicle.year}
          </span>
          {vehicle.isNewArrival && (
            <span className="px-2.5 py-0.5 bg-red-600 text-[10px] uppercase font-mono font-semibold tracking-wider text-white shadow">
              New Arrival
            </span>
          )}
          {isReserved && (
            <span className="px-2.5 py-0.5 bg-amber-600 text-[10px] uppercase font-mono font-semibold tracking-wider text-white shadow">
              Reserved
            </span>
          )}
        </div>

        {/* Compare quick button on image */}
        {onToggleCompare && (
          <button
            onClick={() => onToggleCompare(vehicle)}
            className={`absolute top-3 right-3 z-10 p-1.5 rounded-sm backdrop-blur-md transition-colors ${
              isCompared
                ? 'bg-red-600 text-white'
                : 'bg-black/60 text-zinc-300 hover:text-white hover:bg-black/90'
            }`}
            title={isCompared ? 'Remove from compare' : 'Add to compare'}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Image indicator dots */}
        {vehicle.images.length > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 z-10 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-sm">
            {vehicle.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  currentImageIndex === idx ? 'bg-red-500 w-3' : 'bg-white/40'
                }`}
                aria-label={`View photo ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Image Arrows */}
        {vehicle.images.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <button
              onClick={prevImage}
              className="p-1 bg-black/70 hover:bg-black text-white rounded-full transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="p-1 bg-black/70 hover:bg-black text-white rounded-full transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Card Info Body */}
      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.22em] font-mono text-zinc-400 font-semibold">
            {vehicle.brand}
          </div>
          <Link href={`/vehicles/${vehicle.id}`}>
            <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1">
              {vehicle.model}
            </h3>
          </Link>
          {vehicle.edition && (
            <p className="text-xs text-zinc-400 font-normal line-clamp-1 mt-0.5">
              {vehicle.edition}
            </p>
          )}

          {/* Key Specs Pills */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/5 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
              <span className="font-mono text-white font-medium">{vehicle.specs.power}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
              <span className="font-mono">{vehicle.specs.acceleration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Fuel className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
              <span className="truncate">{vehicle.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-zinc-500 font-mono text-[10px]">KM:</span>
              <span className="font-mono truncate">{formatMileage(vehicle.mileage)}</span>
            </div>
          </div>
        </div>

        {/* Pricing & CTA footer */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] uppercase tracking-wider font-mono text-zinc-400">
              Showroom Price
            </span>
            <div className="text-right">
              <div className="text-base sm:text-lg font-bold font-mono text-white tracking-tight">
                {formatPriceDZD(vehicle.priceDZD)}
              </div>
              <div className="text-[11px] text-red-400 font-mono font-medium">
                {formatAlgerianCentimes(vehicle.priceDZD)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            <a
              href={getWhatsAppLink({
                brand: vehicle.brand,
                model: vehicle.model,
                year: vehicle.year,
                vin: vehicle.vin,
                id: vehicle.id,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 py-2 bg-white/5 hover:bg-emerald-600 hover:text-white border border-white/10 text-zinc-300 text-xs font-semibold rounded uppercase tracking-wider transition-colors flex items-center justify-center gap-1"
              title="Inquire via WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <Link
              href={`/vehicles/${vehicle.id}`}
              className="col-span-3 py-2 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-semibold rounded transition-colors flex items-center justify-center gap-1 shadow-md"
            >
              <span>Explore Spec</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
