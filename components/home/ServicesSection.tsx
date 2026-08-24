'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useInventoryStore } from '@/lib/inventory-store';
import { SHOWROOM_SERVICES } from '@/lib/vehicles-data';
import { SourcingModal } from '../modals/SourcingModal';
import { 
  Compass, 
  ArrowLeftRight, 
  ShieldCheck, 
  Crown, 
  ArrowUpRight, 
  Check 
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const store = useInventoryStore();
  const rawServices = store.isHydrated ? store.services : SHOWROOM_SERVICES;
  const activeServices = rawServices.filter(s => s.isEnabled !== false);

  const [isSourcingModalOpen, setIsSourcingModalOpen] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-6 h-6 text-red-500" />;
      case 'ArrowLeftRight':
        return <ArrowLeftRight className="w-6 h-6 text-red-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-red-500" />;
      case 'Crown':
        return <Crown className="w-6 h-6 text-red-500" />;
      default:
        return <Compass className="w-6 h-6 text-red-500" />;
    }
  };

  return (
    <section className="py-24 bg-[#0d0f14] border-t border-white/10" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-mono uppercase tracking-[0.25em] text-red-500 font-semibold">
            Automotive Expertise & Acquisition
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
            Comprehensive Showroom Services
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            From international vehicle sourcing to 150-point technical certification and discreet trade-ins, TITAN CAR delivers an uncompromising ownership journey for Algerian automotive enthusiasts.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activeServices.map((service, index) => (
            <div
              key={service.id}
              className="bg-[#11141a] border border-white/10 hover:border-red-600/50 p-8 rounded-sm transition-all duration-300 flex flex-col justify-between group shadow-xl relative"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-red-600/10 border border-red-500/20 rounded-sm">
                    {getIcon(service.icon)}
                  </div>
                  <span className="text-xs font-mono text-zinc-400 font-semibold">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {service.title}
                  </h3>
                  <div className="text-xs text-red-400 font-mono font-medium mt-1">
                    {service.tagline}
                  </div>
                </div>

                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <Check className="w-3.5 h-3.5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action trigger */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                {service.id === 'bespoke-sourcing' ? (
                  <button
                    onClick={() => setIsSourcingModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red-400 hover:text-white transition-colors"
                  >
                    <span>Start Sourcing File</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                  >
                    <span>Inquire with Showroom</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      <SourcingModal
        isOpen={isSourcingModalOpen}
        onClose={() => setIsSourcingModalOpen(false)}
      />
    </section>
  );
};
