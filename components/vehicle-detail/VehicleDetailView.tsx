'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Vehicle } from '@/lib/types';
import { useInventoryStore } from '@/lib/inventory-store';
import { 
  formatPriceDZD, 
  formatAlgerianCentimes, 
  formatPriceEUR, 
  formatMileage, 
  getWhatsAppLink, 
  getPhoneCallLink 
} from '@/lib/utils';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';
import { InquiryModal } from '../modals/InquiryModal';
import { 
  Gauge, 
  Zap, 
  Fuel, 
  Calendar, 
  ShieldCheck, 
  MapPin, 
  Check, 
  MessageSquare, 
  Phone, 
  Share2, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  X,
  FileText,
  SlidersHorizontal,
  ArrowLeft,
  Sparkles
} from 'lucide-react';

interface VehicleDetailViewProps {
  vehicle: Vehicle;
}

export const VehicleDetailView: React.FC<VehicleDetailViewProps> = ({ vehicle: initialVehicle }) => {
  const store = useInventoryStore();
  const vehicle = (store.isHydrated && store.vehicles.find(v => v.id === initialVehicle.id)) || initialVehicle;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<'pricing' | 'test-drive' | 'reservation' | 'sourcing'>('pricing');
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % vehicle.images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length);
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-zinc-200 pt-24 pb-20">
      
      {/* Top Breadcrumb & Quick Actions Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-white/10 text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <Link href="/vehicles" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Inventory</span>
            </Link>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-300">{vehicle.brand}</span>
            <span className="text-zinc-400">/</span>
            <span className="text-white font-semibold">{vehicle.model}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1 bg-[#11141a] hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 rounded transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-zinc-400" />
              <span>{copiedLink ? 'Link Copied!' : 'Share Dossier'}</span>
            </button>
            <div className="text-[11px] text-red-400 font-semibold px-2 py-0.5 bg-red-600/10 border border-red-500/20 rounded">
              Ref: {vehicle.id}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Hero Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left 7 Cols: Image Gallery Stage */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Primary Main Image Frame */}
            <div className="relative h-[380px] sm:h-[480px] w-full bg-[#07090d] border border-white/15 rounded-sm overflow-hidden group shadow-2xl">
              <Image
                src={vehicle.images[selectedImageIndex] || vehicle.images[0]}
                alt={`${vehicle.brand} ${vehicle.model}`}
                fill
                priority
                className="object-cover transition-all duration-300"
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

              {/* Status & Year Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                <span className="px-3 py-1 bg-black/80 backdrop-blur-md text-xs font-mono font-bold text-white border border-white/15">
                  {vehicle.year}
                </span>
                <span className={`px-3 py-1 text-xs font-mono font-bold text-white uppercase ${
                  vehicle.status === 'Available' ? 'bg-emerald-600' : 'bg-amber-600'
                }`}>
                  {vehicle.status}
                </span>
                {vehicle.isNewArrival && (
                  <span className="px-3 py-1 bg-red-600 text-xs font-mono font-bold text-white uppercase">
                    New Arrival
                  </span>
                )}
              </div>

              {/* Fullscreen Trigger */}
              <button
                onClick={() => setIsFullscreenOpen(true)}
                className="absolute top-4 right-4 p-2 bg-black/70 hover:bg-black text-white rounded-sm backdrop-blur-md transition-colors z-10"
                aria-label="View fullscreen gallery"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Carousel Arrows */}
              {vehicle.images.length > 1 && (
                <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between z-10">
                  <button
                    onClick={prevImage}
                    className="p-2.5 bg-black/75 hover:bg-red-600 text-white rounded-full transition-colors backdrop-blur-md"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="p-2.5 bg-black/75 hover:bg-red-600 text-white rounded-full transition-colors backdrop-blur-md"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Image Caption/Counter */}
              <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/80 text-[11px] font-mono text-zinc-300 rounded border border-white/10 z-10">
                Photo {selectedImageIndex + 1} / {vehicle.images.length}
              </div>
            </div>

            {/* Thumbnail Navigation Strip */}
            {vehicle.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {vehicle.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative h-20 bg-[#11141a] rounded-sm overflow-hidden border transition-all ${
                      selectedImageIndex === idx
                        ? 'border-red-500 ring-2 ring-red-500/40 opacity-100 scale-102'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${vehicle.brand} photo ${idx + 1}`}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                      sizes="160px"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Location & Provenance Micro Badge */}
            <div className="p-4 bg-[#11141a] border border-white/10 rounded-sm flex items-center justify-between text-xs font-mono text-zinc-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>Showroom Location: {vehicle.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span>100% Verified Provenance</span>
              </div>
            </div>

          </div>

          {/* Right 5 Cols: Vehicle Dossier & Acquisition Box */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Title & Tagline */}
            <div className="bg-[#11141a] border border-white/10 p-6 rounded-sm shadow-xl space-y-4">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] font-mono text-zinc-400 font-bold">
                  {vehicle.brand}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mt-0.5">
                  {vehicle.model}
                </h1>
                {vehicle.edition && (
                  <p className="text-xs text-red-400 font-mono font-medium mt-1">
                    {vehicle.edition}
                  </p>
                )}
              </div>

              {/* Price Banner */}
              <div className="p-4 bg-[#0d0f14] border border-white/10 rounded-sm space-y-1">
                <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">
                  Official Showroom Price (Algeria)
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-white">
                  {formatPriceDZD(vehicle.priceDZD)}
                </div>
                <div className="flex items-center justify-between text-xs font-mono pt-1">
                  <span className="text-red-400 font-semibold">
                    ≈ {formatAlgerianCentimes(vehicle.priceDZD)}
                  </span>
                  {vehicle.priceEUR && (
                    <span className="text-zinc-400">
                      EUR Ref: {formatPriceEUR(vehicle.priceEUR)}
                    </span>
                  )}
                </div>
              </div>

              {/* Key Vital Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 py-2 text-xs">
                <div className="p-2.5 bg-[#161a22] border border-white/5 rounded">
                  <div className="text-zinc-400 font-mono text-[10px]">Power Output</div>
                  <div className="text-sm font-bold font-mono text-white mt-0.5">{vehicle.specs.power}</div>
                </div>
                <div className="p-2.5 bg-[#161a22] border border-white/5 rounded">
                  <div className="text-zinc-400 font-mono text-[10px]">Acceleration (0-100)</div>
                  <div className="text-sm font-bold font-mono text-white mt-0.5">{vehicle.specs.acceleration}</div>
                </div>
                <div className="p-2.5 bg-[#161a22] border border-white/5 rounded">
                  <div className="text-zinc-400 font-mono text-[10px]">Mileage</div>
                  <div className="text-sm font-bold font-mono text-white mt-0.5">{formatMileage(vehicle.mileage)}</div>
                </div>
                <div className="p-2.5 bg-[#161a22] border border-white/5 rounded">
                  <div className="text-zinc-400 font-mono text-[10px]">Top Speed</div>
                  <div className="text-sm font-bold font-mono text-white mt-0.5">{vehicle.specs.topSpeed}</div>
                </div>
              </div>

              {/* Primary Call-to-Actions */}
              <div className="space-y-3 pt-2">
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
                  className="w-full py-4 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-lg flex items-center justify-center gap-2 active:scale-98"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Instant WhatsApp Inquiry (+213)</span>
                </a>

                <button
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="w-full py-3.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Request Full Document Dossier</span>
                </button>

                <a
                  href={getPhoneCallLink()}
                  className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 text-xs font-mono rounded-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Direct Hotline: {SHOWROOM_CONTACT.phone}</span>
                </a>
              </div>

              {/* VIN verification info */}
              {vehicle.vin && (
                <div className="pt-2 text-center text-[11px] font-mono text-zinc-400">
                  Chassis / VIN: <span className="text-zinc-300">{vehicle.vin}</span>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Narrative Description & Comprehensive Technical Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Column: Description & Curated Features */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Overview */}
            <div className="bg-[#11141a] border border-white/10 p-6 sm:p-8 rounded-sm shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <FileText className="w-4 h-4 text-red-500" />
                <span>Vehicle Overview & Provenance</span>
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                {vehicle.description}
              </p>
              <div className="pt-2 text-xs text-zinc-400 space-y-1.5 font-mono">
                <div>• Exterior Paint Finish: <span className="text-white font-semibold">{vehicle.exteriorColor}</span></div>
                <div>• Interior Upholstery: <span className="text-white font-semibold">{vehicle.interiorColor}</span></div>
                <div>• Powertrain: <span className="text-white font-semibold">{vehicle.fuel} · {vehicle.transmission}</span></div>
              </div>
            </div>

            {/* Equipment & Factory Options Categories */}
            <div className="bg-[#11141a] border border-white/10 p-6 sm:p-8 rounded-sm shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">
                Factory Equipment & Exclusive Packages
              </h3>
              <div className="space-y-6">
                {vehicle.features.map((cat, idx) => (
                  <div key={idx} className="space-y-2.5">
                    <div className="text-xs uppercase font-mono font-bold text-red-400 tracking-wider">
                      {cat.category}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {cat.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-start gap-2 text-zinc-300">
                          <Check className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Full Technical Specifications Sheet */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#11141a] border border-white/10 p-6 sm:p-8 rounded-sm shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-base font-bold text-white uppercase font-mono tracking-wider">
                  Technical Specifications
                </h3>
                <span className="text-[10px] text-zinc-400 font-mono">Factory Certified</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Engine Configuration</span>
                  <span className="font-semibold text-white text-right max-w-[200px]">{vehicle.specs.engine}</span>
                </div>
                {vehicle.specs.displacement && (
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-400">Displacement</span>
                    <span className="font-semibold text-white font-mono">{vehicle.specs.displacement}</span>
                  </div>
                )}
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Max Power</span>
                  <span className="font-semibold text-white font-mono">{vehicle.specs.power}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Max Torque</span>
                  <span className="font-semibold text-white font-mono">{vehicle.specs.torque}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Acceleration (0–100 km/h)</span>
                  <span className="font-semibold text-white font-mono">{vehicle.specs.acceleration}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Top Track Speed</span>
                  <span className="font-semibold text-white font-mono">{vehicle.specs.topSpeed}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Drivetrain</span>
                  <span className="font-semibold text-white">{vehicle.specs.drivetrain}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-zinc-400">Transmission</span>
                  <span className="font-semibold text-white">{vehicle.transmission}</span>
                </div>
                {vehicle.specs.weight && (
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-400">Unladen Weight</span>
                    <span className="font-semibold text-white font-mono">{vehicle.specs.weight}</span>
                  </div>
                )}
                {vehicle.specs.fuelConsumption && (
                  <div className="flex justify-between py-2 border-b border-white/5">
                    <span className="text-zinc-400">Fuel Consumption (Comb.)</span>
                    <span className="font-semibold text-white font-mono">{vehicle.specs.fuelConsumption}</span>
                  </div>
                )}
                <div className="flex justify-between py-2">
                  <span className="text-zinc-400">Body Class</span>
                  <span className="font-semibold text-white">{vehicle.bodyType}</span>
                </div>
              </div>

              {/* Verified Algerian Standards Notice */}
              <div className="p-4 bg-[#0d0f14] border border-white/10 rounded text-xs space-y-1.5">
                <div className="text-red-400 font-mono font-semibold uppercase text-[10px]">
                  Turnkey Showroom Handover
                </div>
                <p className="text-zinc-400 text-[11px]">
                  Includes full technical inspection dossier, clean title declaration, customs clearance certificate, and transfer guidance at the Algiers Showroom.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {isFullscreenOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8 animate-in fade-in">
          <div className="flex items-center justify-between text-white z-10">
            <div className="font-mono text-sm font-bold">
              {vehicle.brand} {vehicle.model} ({selectedImageIndex + 1}/{vehicle.images.length})
            </div>
            <button
              onClick={() => setIsFullscreenOpen(false)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              aria-label="Close fullscreen"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative w-full h-[75vh] flex items-center justify-center">
            <Image
              src={vehicle.images[selectedImageIndex]}
              alt={`${vehicle.brand} ${vehicle.model}`}
              fill
              className="object-contain"
              referrerPolicy="no-referrer"
            />
            {vehicle.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-red-600 text-white rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-red-600 text-white rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <div className="flex justify-center gap-2 overflow-x-auto py-2">
            {vehicle.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative w-16 h-12 rounded overflow-hidden border ${
                  selectedImageIndex === idx ? 'border-red-500' : 'border-transparent opacity-50'
                }`}
              >
                <Image src={img} alt="thumb" fill className="object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      <InquiryModal
        vehicle={vehicle}
        isOpen={isInquiryModalOpen}
        initialInquiryType={inquiryType}
        onClose={() => setIsInquiryModalOpen(false)}
        onInquirySubmitted={(data) => {
          store.addInquiry(data);
        }}
      />
    </div>
  );
};
