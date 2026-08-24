'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Vehicle } from '@/lib/types';
import { formatPriceDZD, formatMileage, getWhatsAppLink } from '@/lib/utils';
import { X, Check, MessageSquare, ArrowRight, Gauge, Zap, Fuel } from 'lucide-react';

interface VehicleComparisonModalProps {
  vehicles: Vehicle[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveVehicle: (id: string) => void;
}

export const VehicleComparisonModal: React.FC<VehicleComparisonModalProps> = ({
  vehicles,
  isOpen,
  onClose,
  onRemoveVehicle,
}) => {
  if (!isOpen || vehicles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl max-h-[90vh] bg-[#11141a] border border-white/15 rounded-md shadow-2xl overflow-hidden flex flex-col text-zinc-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#0d0f14]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-red-500 font-mono font-medium">
              Automotive Benchmark
            </span>
            <h3 className="text-xl font-bold text-white">
              Vehicle Spec Comparison ({vehicles.length} Selected)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Comparison Content */}
        <div className="p-6 overflow-x-auto overflow-y-auto flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 min-w-[700px]">
            {vehicles.map((v) => (
              <div
                key={v.id}
                className="bg-[#161a22] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between relative group"
              >
                <button
                  onClick={() => onRemoveVehicle(v.id)}
                  className="absolute top-2 right-2 z-10 p-1.5 bg-black/70 hover:bg-red-600 text-white rounded-full transition-colors"
                  title="Remove from comparison"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Car Image */}
                <div className="relative h-40 w-full bg-[#0a0c10]">
                  <Image
                    src={v.images[0]}
                    alt={`${v.brand} ${v.model}`}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161a22] via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-3 text-[11px] font-mono font-semibold px-2 py-0.5 bg-black/80 text-white border border-white/10">
                    {v.year}
                  </span>
                </div>

                {/* Title & Price */}
                <div className="p-4 border-b border-white/5">
                  <div className="text-xs uppercase tracking-widest text-zinc-400 font-mono">{v.brand}</div>
                  <h4 className="text-base font-bold text-white truncate">{v.model}</h4>
                  <div className="mt-2 text-lg font-bold font-mono text-red-400">
                    {formatPriceDZD(v.priceDZD)}
                  </div>
                </div>

                {/* Comparison Specs Table */}
                <div className="p-4 space-y-3 text-xs flex-grow">
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-zinc-400">Power</span>
                    <span className="font-semibold text-white font-mono">{v.specs.power}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-zinc-400">0–100 km/h</span>
                    <span className="font-semibold text-white font-mono">{v.specs.acceleration}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-zinc-400">Top Speed</span>
                    <span className="font-semibold text-white font-mono">{v.specs.topSpeed}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-zinc-400">Engine</span>
                    <span className="font-semibold text-white text-right max-w-[140px] truncate">{v.specs.engine}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-zinc-400">Drivetrain</span>
                    <span className="font-semibold text-white">{v.specs.drivetrain}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-zinc-400">Mileage</span>
                    <span className="font-semibold text-white font-mono">{formatMileage(v.mileage)}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-zinc-400">Exterior</span>
                    <span className="font-semibold text-white text-right max-w-[130px] truncate">{v.exteriorColor}</span>
                  </div>
                </div>

                {/* Action footer */}
                <div className="p-4 bg-[#12151c] border-t border-white/5 flex gap-2">
                  <Link
                    href={`/vehicles/${v.id}`}
                    onClick={onClose}
                    className="flex-1 py-2 text-center text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white rounded transition-colors"
                  >
                    View Specs
                  </Link>
                  <a
                    href={getWhatsAppLink({
                      brand: v.brand,
                      model: v.model,
                      year: v.year,
                      vin: v.vin,
                      id: v.id,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-xs flex items-center justify-center transition-colors"
                    title="Inquire on WhatsApp"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
