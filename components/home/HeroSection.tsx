'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShieldCheck, 
  ArrowRight, 
  Compass, 
  ChevronDown, 
  Car, 
  MapPin,
  Sparkles,
  Zap
} from 'lucide-react';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#07090d]" id="hero">
      {/* Cinematic Automotive Backdrop */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=85&w=2200&auto=format&fit=crop"
          alt="TITAN CAR Luxury Automotive Showroom"
          fill
          priority
          className="object-cover object-center scale-105 filter brightness-[0.42] contrast-[1.12]"
          referrerPolicy="no-referrer"
        />
        {/* Layered luxury dark vignettes & carbon gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/60 to-[#0a0c10]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,#0a0c10_85%)] opacity-80" />
        {/* Subtle red ambient light streak at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-red-600/10 blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between">
        
        {/* Top Editorial Eyebrow */}
        <div className="text-center max-w-4xl mx-auto space-y-6 pt-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/5 border border-white/15 rounded-full backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] uppercase font-mono tracking-[0.24em] text-zinc-300 font-semibold">
              PREMIER AUTOMOTIVE SHOWROOM · ALGERIA
            </span>
          </div>

          {/* Master Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase font-sans leading-[1.05]">
            UNCOMPROMISING <br />
            <span className="text-gradient-silver">AUTOMOTIVE POWER</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-zinc-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Curating rare supercars, high-performance SUVs, and bespoke automotive imports in Algiers with certified provenance and turnkey registration.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/vehicles"
              className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm uppercase tracking-[0.2em] font-bold rounded-sm transition-all shadow-xl hover:shadow-red-600/25 flex items-center justify-center gap-2 group active:scale-98"
            >
              <span>Explore In-Stock Inventory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/sourcing"
              className="w-full sm:w-auto px-8 py-4 bg-[#11141a]/90 hover:bg-[#181d26] text-white border border-white/20 hover:border-white/40 text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold rounded-sm transition-all backdrop-blur-sm flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-red-500" />
              <span>Bespoke Sourcing Desk</span>
            </Link>
          </div>

          {/* Quick Brand Jumps */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-zinc-400">
            <span className="text-zinc-400 uppercase tracking-widest text-[10px] mr-1">In Showroom:</span>
            {[
              { label: 'Porsche', href: '/vehicles?brand=Porsche' },
              { label: 'Mercedes-AMG', href: '/vehicles?brand=Mercedes-AMG' },
              { label: 'BMW M', href: '/vehicles?brand=BMW' },
              { label: 'Audi RS', href: '/vehicles?brand=Audi' },
              { label: 'Range Rover SV', href: '/vehicles?brand=Land Rover' },
              { label: 'Ferrari F8', href: '/vehicles?brand=Ferrari' },
            ].map((tag) => (
              <Link
                key={tag.label}
                href={tag.href}
                className="px-3 py-1 bg-black/50 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 hover:border-red-500/50 rounded-sm transition-colors"
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Trust & Provenance Metrics Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-zinc-300">
          
          <div className="flex items-center gap-3.5 bg-[#11141a]/80 border border-white/10 p-4 rounded-sm backdrop-blur-sm">
            <div className="p-2.5 bg-red-600/15 border border-red-500/30 text-red-500 rounded-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs uppercase font-mono font-bold text-white tracking-wider">
                100% Certified Provenance
              </div>
              <div className="text-[11px] text-zinc-400">
                Accident-free verification & authentic mileage
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-[#11141a]/80 border border-white/10 p-4 rounded-sm backdrop-blur-sm">
            <div className="p-2.5 bg-white/10 border border-white/20 text-white rounded-sm">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs uppercase font-mono font-bold text-white tracking-wider">
                Turnkey Homologation
              </div>
              <div className="text-[11px] text-zinc-400">
                Official Algerian customs clearance & carte grise ready
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-[#11141a]/80 border border-white/10 p-4 rounded-sm backdrop-blur-sm">
            <div className="p-2.5 bg-white/10 border border-white/20 text-white rounded-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs uppercase font-mono font-bold text-white tracking-wider">
                Val d’Hydra Showroom
              </div>
              <div className="text-[11px] text-zinc-400">
                Private VIP viewings & discreet consultation in Algiers
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
