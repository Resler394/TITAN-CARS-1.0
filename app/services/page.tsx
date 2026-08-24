'use client';

import React from 'react';
import Link from 'next/link';
import { SHOWROOM_SERVICES } from '@/lib/vehicles-data';
import { SourcingBanner } from '@/components/home/SourcingBanner';
import { 
  Compass, 
  ArrowLeftRight, 
  ShieldCheck, 
  Crown, 
  CheckCircle2, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function ServicesPage() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-7 h-7 text-red-500" />;
      case 'ArrowLeftRight':
        return <ArrowLeftRight className="w-7 h-7 text-red-500" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-red-500" />;
      case 'Crown':
        return <Crown className="w-7 h-7 text-red-500" />;
      default:
        return <Compass className="w-7 h-7 text-red-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-zinc-200 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/15 border border-red-500/30 rounded-full text-red-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Prestige Automotive Ecosystem</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            Showroom Services & Standards
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Every aspect of acquiring, certifying, and maintaining an elite vehicle in Algeria is handled with surgical rigor, absolute confidentiality, and verified legal compliance.
          </p>
        </div>

        {/* Deep Detailed 4 Pillars Sections */}
        <div className="space-y-12 mb-20">
          {SHOWROOM_SERVICES.map((service, index) => (
            <div
              key={service.id}
              id={service.id.replace('bespoke-', '')}
              className="bg-[#11141a] border border-white/10 p-8 sm:p-10 rounded-sm shadow-xl relative overflow-hidden group hover:border-red-600/40 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-red-600/15 border border-red-500/30 rounded">
                      {getIcon(service.icon)}
                    </div>
                    <span className="text-xs font-mono font-bold text-red-500 uppercase tracking-widest">
                      Pillar 0{index + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                    {service.title}
                  </h2>
                  <div className="text-xs font-mono text-red-400 font-semibold">
                    {service.tagline}
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-2">
                    {service.description}
                  </p>

                  <div className="pt-4">
                    {service.id === 'bespoke-sourcing' ? (
                      <Link
                        href="/sourcing"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-widest font-semibold rounded transition-colors"
                      >
                        <span>Access Sourcing Desk</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-widest font-semibold rounded transition-colors"
                      >
                        <span>Inquire with Showroom</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#0d0f14] border border-white/5 p-6 rounded-sm space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold">
                    Key Performance & Certification Standards
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      <SourcingBanner />
    </div>
  );
}
