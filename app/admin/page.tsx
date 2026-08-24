'use client';

import React, { useState } from 'react';
import { useInventoryStore } from '@/lib/inventory-store';
import { Vehicle } from '@/lib/types';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { InventoryTable } from '@/components/admin/InventoryTable';
import { NanoBananaStudio } from '@/components/admin/NanoBananaStudio';
import { VehicleEditorModal } from '@/components/admin/VehicleEditorModal';
import { ServicesManager } from '@/components/admin/ServicesManager';
import { LeadsManager } from '@/components/admin/LeadsManager';

export default function AdminDashboardPage() {
  const {
    isHydrated,
    vehicles,
    services,
    inquiries,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    resetToDefaultVehicles,
    attachGeneratedImage,
    removeVehicleImage,
    toggleService,
    updateService,
    resetServices,
    updateInquiryStatus,
    deleteInquiry,
  } = useInventoryStore();

  const [activeTab, setActiveTab] = useState<'inventory' | 'nano-banana' | 'services' | 'leads'>('inventory');
  const [selectedVehicleForStudio, setSelectedVehicleForStudio] = useState<string | undefined>(undefined);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  const handleAddNewVehicle = () => {
    setEditingVehicle(null);
    setIsEditorOpen(true);
  };

  const handleEditVehicle = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setIsEditorOpen(true);
  };

  const handleSaveVehicle = (vehicle: Vehicle) => {
    if (editingVehicle) {
      updateVehicle(editingVehicle.id, vehicle);
    } else {
      addVehicle(vehicle);
    }
  };

  const handleOpenStudioForVehicle = (vehicle: Vehicle) => {
    setSelectedVehicleForStudio(vehicle.id);
    setActiveTab('nano-banana');
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center text-zinc-400 font-mono text-xs">
        <div className="space-y-3 text-center">
          <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p>AUTHENTICATING TITAN CAR SHOWROOM DATABASE...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090b0e] text-zinc-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      <AdminHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        inventoryCount={vehicles.length}
        leadsCount={inquiries.filter(i => i.status === 'NEW').length}
        onResetData={() => {
          resetToDefaultVehicles();
          resetServices();
        }}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'inventory' && (
          <InventoryTable
            vehicles={vehicles}
            onAddNew={handleAddNewVehicle}
            onEdit={handleEditVehicle}
            onDelete={deleteVehicle}
            onOpenNanoBananaForVehicle={handleOpenStudioForVehicle}
            onToggleStatus={(id, newStatus) => updateVehicle(id, { status: newStatus })}
            onToggleFeatured={(id, isFeatured) => updateVehicle(id, { isFeatured })}
          />
        )}

        {activeTab === 'nano-banana' && (
          <NanoBananaStudio
            vehicles={vehicles}
            selectedVehicleId={selectedVehicleForStudio}
            onAttachImage={attachGeneratedImage}
            onRemoveImage={removeVehicleImage}
          />
        )}

        {activeTab === 'leads' && (
          <LeadsManager
            inquiries={inquiries}
            onUpdateStatus={updateInquiryStatus}
            onDeleteInquiry={deleteInquiry}
          />
        )}

        {activeTab === 'services' && (
          <ServicesManager
            services={services}
            onToggleService={toggleService}
            onUpdateService={updateService}
            onResetServices={resetServices}
          />
        )}
      </main>

      <VehicleEditorModal
        isOpen={isEditorOpen}
        vehicle={editingVehicle}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveVehicle}
      />
    </div>
  );
}
