'use client';

import React from 'react';
import { ShowroomServiceConfig } from '@/lib/types';
import { Sliders, CheckCircle2, XCircle, Phone, Info } from 'lucide-react';

interface ServicesManagerProps {
  services: ShowroomServiceConfig[];
  onToggleService: (id: string, isEnabled: boolean) => void;
  onUpdateService: (id: string, updates: Partial<ShowroomServiceConfig>) => void;
  onResetServices: () => void;
}

export function ServicesManager({
  services,
  onToggleService,
  onUpdateService,
  onResetServices,
}: ServicesManagerProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono mb-2">
            <Sliders className="w-3.5 h-3.5 text-red-500" />
            <span>SHOWROOM SERVICES & CONCIERGE CONFIG</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Configurable Showroom Operations
          </h2>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Toggle which services appear publicly on the TITAN CAR homepage and dedicated Services portal. Only active and verified services are displayed to clients.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm('Restore default services configuration?')) {
              onResetServices();
            }
          }}
          className="px-3 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs rounded transition-colors"
        >
          Reset to Defaults
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className={`border rounded-xl p-6 transition-all ${
              service.isEnabled
                ? 'bg-[#0e1117] border-zinc-800 hover:border-zinc-700'
                : 'bg-[#0a0c10]/60 border-zinc-900 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-red-400 tracking-wider">
                  Service ID: {service.id}
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">{service.title}</h3>
                <p className="text-xs text-zinc-400 mt-1">{service.tagline}</p>
              </div>

              {/* Status Switch */}
              <button
                onClick={() => onToggleService(service.id, !service.isEnabled)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  service.isEnabled
                    ? 'bg-emerald-950/60 text-emerald-400 border-emerald-800/80 hover:bg-emerald-900/60'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                }`}
              >
                {service.isEnabled ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Enabled</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Disabled</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              {service.description}
            </p>

            <div className="space-y-2 mb-5">
              <span className="text-[11px] font-mono uppercase text-zinc-400 block">Deliverables & Features:</span>
              <ul className="space-y-1.5 text-xs text-zinc-400">
                {service.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-zinc-800/80 pt-4 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-zinc-400">
                <Phone className="w-3.5 h-3.5 text-red-500" />
                <span className="font-mono">{service.contactDirect || '+213 560 90 90 90'}</span>
              </div>
              <button
                onClick={() => {
                  const newTagline = prompt('Edit Service Subtitle / Tagline:', service.tagline);
                  if (newTagline !== null) {
                    onUpdateService(service.id, { tagline: newTagline });
                  }
                }}
                className="text-zinc-400 hover:text-white transition-colors underline text-[11px]"
              >
                Edit Tagline
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-lg flex items-center gap-3 text-xs text-zinc-400">
        <Info className="w-4 h-4 text-red-500 shrink-0" />
        <span>
          Services that are toggled <strong>Disabled</strong> will automatically be hidden from the client-facing website without altering the database schema.
        </span>
      </div>
    </div>
  );
}
