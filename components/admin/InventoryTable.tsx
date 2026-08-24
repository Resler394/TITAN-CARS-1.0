'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Vehicle } from '@/lib/types';
import { Plus, Edit3, Trash2, Sparkles, ExternalLink, Check, Clock, Eye, AlertCircle } from 'lucide-react';
import { formatDZD } from '@/lib/utils';

interface InventoryTableProps {
  vehicles: Vehicle[];
  onAddNew: () => void;
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (id: string) => void;
  onOpenNanoBananaForVehicle: (vehicle: Vehicle) => void;
  onToggleStatus: (id: string, newStatus: Vehicle['status']) => void;
  onToggleFeatured: (id: string, isFeatured: boolean) => void;
}

export function InventoryTable({
  vehicles,
  onAddNew,
  onEdit,
  onDelete,
  onOpenNanoBananaForVehicle,
  onToggleStatus,
  onToggleFeatured,
}: InventoryTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredVehicles = vehicles.filter(v => {
    const matchSearch =
      v.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (v.edition && v.edition.toLowerCase().includes(searchTerm.toLowerCase())) ||
      v.vin?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatus = statusFilter === 'ALL' || v.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalValueDZD = vehicles.reduce((acc, v) => acc + (v.priceDZD || 0), 0);
  const availableCount = vehicles.filter(v => v.status === 'Available').length;
  const reservedCount = vehicles.filter(v => v.status === 'Reserved').length;

  return (
    <div className="space-y-6">
      {/* Top Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0e1117] border border-zinc-800/80 rounded-lg p-4">
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Showroom Total Value</p>
          <p className="text-xl font-bold text-white mt-1 font-mono">{formatDZD(totalValueDZD)}</p>
          <p className="text-[11px] text-zinc-400 mt-1">{vehicles.length} verified units in database</p>
        </div>

        <div className="bg-[#0e1117] border border-zinc-800/80 rounded-lg p-4">
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Available Fleet</p>
          <p className="text-xl font-bold text-emerald-400 mt-1">{availableCount} <span className="text-xs font-normal text-zinc-400">vehicles</span></p>
          <p className="text-[11px] text-zinc-400 mt-1">Ready for immediate inspection in Algiers</p>
        </div>

        <div className="bg-[#0e1117] border border-zinc-800/80 rounded-lg p-4">
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Reserved / In Transit</p>
          <p className="text-xl font-bold text-amber-400 mt-1">{reservedCount} <span className="text-xs font-normal text-zinc-400">units</span></p>
          <p className="text-[11px] text-zinc-400 mt-1">Under client escrow / homologation</p>
        </div>

        <div className="bg-[#0e1117] border border-zinc-800/80 rounded-lg p-4 flex flex-col justify-between">
          <div>
            <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider">Actions</p>
            <p className="text-xs text-zinc-300 mt-1">Add a new verified vehicle to inventory</p>
          </div>
          <button
            onClick={onAddNew}
            className="mt-3 inline-flex items-center justify-center gap-2 w-full py-2 px-3 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Vehicle</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0e1117] border border-zinc-800/80 p-4 rounded-lg">
        <div className="w-full sm:w-80">
          <input
            type="text"
            placeholder="Search brand, model, VIN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700/80 rounded text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-red-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {(['ALL', 'Available', 'Reserved', 'Sourced / Sold'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs rounded transition-colors whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-zinc-800 text-white font-medium border border-zinc-700'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-[#0e1117] border border-zinc-800/80 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-900/80 border-b border-zinc-800 text-zinc-400 font-mono uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Vehicle</th>
                <th className="py-3.5 px-4">Specs</th>
                <th className="py-3.5 px-4">Price (DZD)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">AI Vision Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredVehicles.map((vehicle) => {
                const mainImage = vehicle.images[0] || 'https://picsum.photos/seed/car/800/600';
                return (
                  <tr key={vehicle.id} className="hover:bg-zinc-900/40 transition-colors group">
                    {/* Vehicle info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-16 h-12 rounded overflow-hidden bg-zinc-900 shrink-0 border border-zinc-800">
                          <Image
                            src={mainImage}
                            alt={`${vehicle.brand} ${vehicle.model}`}
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white text-sm">
                              {vehicle.brand} {vehicle.model}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                              {vehicle.year}
                            </span>
                            {vehicle.isFeatured && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-950/80 text-red-400 border border-red-800/60">
                                FEATURED
                              </span>
                            )}
                          </div>
                          <p className="text-zinc-400 text-[11px] truncate max-w-xs mt-0.5">
                            {vehicle.edition || vehicle.bodyType} · {vehicle.exteriorColor}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Specs */}
                    <td className="py-3.5 px-4 font-mono text-zinc-300">
                      <div>{vehicle.specs.power} · {vehicle.specs.acceleration}</div>
                      <div className="text-[11px] text-zinc-400">{vehicle.mileage.toLocaleString()} km · {vehicle.fuel}</div>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4 font-mono text-white font-semibold">
                      {vehicle.priceOnRequest ? (
                        <span className="text-zinc-400 italic">On Request</span>
                      ) : (
                        <div>
                          <div>{formatDZD(vehicle.priceDZD)}</div>
                          {vehicle.priceEUR && (
                            <div className="text-[10px] text-zinc-400 font-normal">
                              €{vehicle.priceEUR.toLocaleString()}
                            </div>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Status Toggle */}
                    <td className="py-3.5 px-4">
                      <select
                        value={vehicle.status}
                        onChange={(e) => onToggleStatus(vehicle.id, e.target.value as Vehicle['status'])}
                        className={`text-xs px-2.5 py-1 rounded font-medium border focus:outline-none ${
                          vehicle.status === 'Available'
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/60'
                            : vehicle.status === 'Reserved'
                            ? 'bg-amber-950/40 text-amber-400 border-amber-800/60'
                            : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                        }`}
                      >
                        <option value="Available" className="bg-zinc-900 text-emerald-400">Available</option>
                        <option value="Reserved" className="bg-zinc-900 text-amber-400">Reserved</option>
                        <option value="Sourced / Sold" className="bg-zinc-900 text-zinc-400">Sourced / Sold</option>
                      </select>
                    </td>

                    {/* AI Image Status */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        {vehicle.aiImageStatus === 'APPROVED' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-mono bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/50">
                            <Check className="w-3 h-3" />
                            <span>Verified Studio</span>
                          </span>
                        ) : vehicle.aiImageStatus === 'GENERATED' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-amber-400 font-mono bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/50">
                            <Clock className="w-3 h-3" />
                            <span>Pending QC</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 font-mono bg-zinc-800 px-2 py-0.5 rounded">
                            <span>Standard Imagery</span>
                          </span>
                        )}
                        <span className="text-[10px] text-zinc-400 font-mono">
                          ({vehicle.images.length} photos)
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onOpenNanoBananaForVehicle(vehicle)}
                          title="Generate or edit AI studio imagery with Nano Banana"
                          className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded transition-colors"
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onToggleFeatured(vehicle.id, !vehicle.isFeatured)}
                          title={vehicle.isFeatured ? 'Remove from Homepage Featured' : 'Pin to Homepage Featured'}
                          className={`p-1.5 rounded transition-colors ${
                            vehicle.isFeatured
                              ? 'text-red-400 hover:bg-red-950/40'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
                          }`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onEdit(vehicle)}
                          title="Edit vehicle details and specs"
                          className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <Link
                          href={`/vehicles/${vehicle.id}`}
                          target="_blank"
                          title="View public detail page"
                          className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to remove ${vehicle.brand} ${vehicle.model} from inventory?`)) {
                              onDelete(vehicle.id);
                            }
                          }}
                          title="Delete vehicle"
                          className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-zinc-800 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-zinc-400">
                    <AlertCircle className="w-6 h-6 mx-auto mb-2 text-zinc-600" />
                    No vehicles found matching your search filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
