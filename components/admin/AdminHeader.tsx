'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, RefreshCw, Car, Sparkles, Sliders, Users, ExternalLink } from 'lucide-react';
import { TitanLogo } from '@/components/brand/TitanLogo';

interface AdminHeaderProps {
  activeTab: 'inventory' | 'nano-banana' | 'services' | 'leads';
  setActiveTab: (tab: 'inventory' | 'nano-banana' | 'services' | 'leads') => void;
  inventoryCount: number;
  leadsCount: number;
  onResetData: () => void;
}

export function AdminHeader({
  activeTab,
  setActiveTab,
  inventoryCount,
  leadsCount,
  onResetData,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-zinc-800 bg-[#0c0e12] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-6">
            <Link href="/" className="group flex items-center gap-3">
              <TitanLogo variant="dark" size="md" withLink={false} />
            </Link>
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
              <span>SHOWROOM CONSOLE v2.4</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (confirm('Are you sure you want to restore default vehicle inventory and settings? Any custom changes will be reset.')) {
                  onResetData();
                }
              }}
              title="Reset inventory to default showroom fleet"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-zinc-200 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 rounded transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Fleet Data</span>
            </button>

            <Link
              href="/vehicles"
              target="_blank"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700 rounded transition-colors"
            >
              <span>View Public Showroom</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Exit Admin</span>
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 -mb-px overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'inventory'
                ? 'border-red-500 text-white bg-zinc-900/40'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            <Car className="w-4 h-4 text-red-500" />
            <span>Vehicle Inventory</span>
            <span className="ml-1.5 px-2 py-0.5 text-[10px] font-mono bg-zinc-800 text-zinc-300 rounded-full border border-zinc-700">
              {inventoryCount}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('nano-banana')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'nano-banana'
                ? 'border-red-500 text-white bg-zinc-900/40'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="font-semibold tracking-wide">Nano Banana AI Studio</span>
            <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider bg-red-950/80 text-red-400 border border-red-800/60 rounded">
              Gemini Vision
            </span>
          </button>

          <button
            onClick={() => setActiveTab('leads')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'leads'
                ? 'border-red-500 text-white bg-zinc-900/40'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            <Users className="w-4 h-4 text-red-500" />
            <span>VIP Leads & Inquiries</span>
            {leadsCount > 0 && (
              <span className="ml-1.5 px-2 py-0.5 text-[10px] font-mono bg-red-900/60 text-red-300 rounded-full border border-red-700/60">
                {leadsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === 'services'
                ? 'border-red-500 text-white bg-zinc-900/40'
                : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            <Sliders className="w-4 h-4 text-red-500" />
            <span>Showroom Services</span>
          </button>
        </div>
      </div>
    </header>
  );
}
