'use client';

import React, { useState } from 'react';
import { SourcingModal } from '../modals/SourcingModal';
import { Compass, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

export const SourcingBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="py-16 bg-[#07090d] border-t border-white/10 relative overflow-hidden" id="sourcing-banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#141822] via-[#11141a] to-[#181d28] border border-white/15 p-8 sm:p-12 rounded-sm relative overflow-hidden shadow-2xl">
          
          {/* Subtle Ambient Red Glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/15 border border-red-500/30 rounded-full text-red-400 text-xs font-mono font-semibold uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>Bespoke International Acquisition Desk</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Can’t Find Your Exact Dream Specification?
              </h3>

              <p className="text-zinc-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                Whether you seek a Paint-to-Sample (PTS) Porsche 911 GT3 RS, a custom-ordered Mercedes-AMG G 63 Magno, or a rare Ferrari supercar, our international procurement desk acquires directly from official European dealers with full Algerian customs clearance and turnkey registration.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-zinc-400 font-mono">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-500" />
                  <span>200-Point Pre-Purchase German/European Inspection</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-red-500" />
                  <span>Guaranteed Carte Grise & Custom Clearance</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-4 px-6 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-xl hover:shadow-red-600/20 flex items-center justify-center gap-2 group"
              >
                <Compass className="w-4 h-4" />
                <span>Submit Sourcing Spec</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <SourcingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};
