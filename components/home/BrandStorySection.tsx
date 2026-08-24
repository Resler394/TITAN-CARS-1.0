'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BRAND_VALUES } from '@/lib/vehicles-data';
import { ShieldCheck, Compass, CheckCircle2, Award } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0c10] border-t border-white/10 relative overflow-hidden" id="about">
      {/* Background Accent glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial 2-Column Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Text Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-red-500 font-semibold">
              <Award className="w-4 h-4" />
              <span>The TITAN CAR Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight leading-[1.1]">
              Redefining Luxury Automotive in Algeria.
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              Founded on the belief that acquiring a world-class motor vehicle should be as exhilarating and transparent as driving one, <strong className="text-white">TITAN CAR</strong> operates as an elite automotive boutique showroom in Algiers.
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed">
              We bridge the gap between global luxury automotive centers (Stuttgart, Maranello, Affalterbach, Munich) and Algerian collectors. Every vehicle admitted into our showroom is subjected to uncompromising electronic diagnostics, verified ownership history, and complete regulatory customs homologation.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/vehicles"
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-widest font-semibold rounded-sm transition-all"
              >
                Inspect Inventory
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 bg-[#11141a] hover:bg-white/10 text-zinc-200 border border-white/15 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all"
              >
                Schedule VIP Visit
              </Link>
            </div>
          </div>

          {/* Right Editorial Photography Stage */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[420px] sm:h-[480px] w-full bg-[#11141a] border border-white/15 rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
                alt="TITAN CAR Showroom Standards"
                fill
                className="object-cover filter contrast-[1.08]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent opacity-80" />
              
              {/* Floating Verified Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#0d1017]/90 border border-white/15 backdrop-blur-md rounded-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-600/20 text-red-500 rounded-sm">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white font-mono uppercase">
                      Algiers VIP Showroom
                    </div>
                    <div className="text-[11px] text-zinc-400">
                      Boulevard du 11 Décembre 1960, Val d’Hydra
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Verified Pillars Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-white/10">
          {BRAND_VALUES.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#11141a] border border-white/10 p-6 rounded-sm space-y-3 relative overflow-hidden group hover:border-red-600/40 transition-colors"
            >
              <div className="text-2xl font-black font-mono text-white group-hover:text-red-400 transition-colors">
                {item.metric}
              </div>
              <div className="text-xs uppercase font-mono font-bold tracking-wider text-red-500">
                {item.title}
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
