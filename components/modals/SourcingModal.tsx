'use client';

import React, { useState } from 'react';
import { useInventoryStore } from '@/lib/inventory-store';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';
import { getWhatsAppLink } from '@/lib/utils';
import { X, Compass, Send, CheckCircle2, Shield, MessageSquare } from 'lucide-react';

interface SourcingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourcingModal: React.FC<SourcingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const store = useInventoryStore();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    targetBrand: 'Porsche',
    targetModel: '',
    yearMin: '2023',
    budgetDZD: '',
    colorPreference: '',
    timeframe: 'Immediate (1-3 weeks)',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    store.addInquiry({
      fullName: formData.fullName,
      phone: formData.phone,
      inquiryType: 'sourcing',
      message: `Custom Import Request: ${formData.targetBrand} ${formData.targetModel} (${formData.yearMin}+). Budget: ${formData.budgetDZD || 'Flexible'}. Timeline: ${formData.timeframe}. Notes: ${formData.notes || 'None'}`,
      preferredContact: 'whatsapp',
    });

    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-[#11141a] border border-white/15 rounded-md shadow-2xl overflow-hidden text-zinc-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sourcing-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#0d0f14]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600/20 text-red-500 rounded border border-red-500/30">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-red-500 font-mono font-medium">
                International Acquisition Desk
              </span>
              <h3 id="sourcing-modal-title" className="text-lg font-bold text-white">
                Bespoke Vehicle Sourcing Request
              </h3>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white">Sourcing Request Logged</h4>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                Our acquisition team in Algiers and European logistics partners have received your exact specifications for <strong className="text-white">{formData.targetBrand} {formData.targetModel}</strong>. A dedicated curator will contact you with initial matching dossiers.
              </p>
              <div className="pt-4 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${SHOWROOM_CONTACT.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Salam TITAN CAR, I just submitted a bespoke sourcing request for: ${formData.targetBrand} ${formData.targetModel} (${formData.yearMin}+) with budget around ${formData.budgetDZD}. Name: ${formData.fullName}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded uppercase tracking-wider transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Expedite via Direct WhatsApp</span>
                </a>
                <button
                  onClick={resetAndClose}
                  className="py-2.5 px-4 bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold rounded uppercase tracking-wider transition-colors border border-white/10"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-zinc-400 pb-1">
                Tell us the exact make, model, paint code, or optional equipment you require. We source directly from official networks in Germany, France, Italy, and UAE with complete Algerian homologation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Brand *
                  </label>
                  <select
                    value={formData.targetBrand}
                    onChange={(e) => setFormData({ ...formData, targetBrand: e.target.value })}
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white outline-none transition-colors"
                  >
                    <option value="Porsche">Porsche (911, GT3, Cayenne GT...)</option>
                    <option value="Mercedes-AMG">Mercedes-AMG (G63, GT, C63...)</option>
                    <option value="BMW">BMW M (M3, M4, M5, M8, XM...)</option>
                    <option value="Audi">Audi RS (RS6, RS7, RSQ8...)</option>
                    <option value="Land Rover">Range Rover (SV, Autobiography...)</option>
                    <option value="Ferrari">Ferrari / Lamborghini Supercar</option>
                    <option value="Toyota">Toyota Land Cruiser 300 / GR</option>
                    <option value="Other">Other Bespoke Luxury Brand</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Desired Model / Trim *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.targetModel}
                    onChange={(e) => setFormData({ ...formData, targetModel: e.target.value })}
                    placeholder="e.g. 911 GT3 RS or G 63 Magno"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Min Year
                  </label>
                  <select
                    value={formData.yearMin}
                    onChange={(e) => setFormData({ ...formData, yearMin: e.target.value })}
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white outline-none transition-colors"
                  >
                    <option value="2025">2025 (Brand New / 0 km)</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="Classic">Collector / Pre-2020</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Budget Target (DZD)
                  </label>
                  <input
                    type="text"
                    value={formData.budgetDZD}
                    onChange={(e) => setFormData({ ...formData, budgetDZD: e.target.value })}
                    placeholder="e.g. 60M DZD / 6 Mrd"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Delivery Timeline
                  </label>
                  <select
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white outline-none transition-colors"
                  >
                    <option value="Immediate (1-3 weeks)">Immediate (1-3 weeks)</option>
                    <option value="1-2 Months">1-2 Months</option>
                    <option value="Flexible for Rare Spec">Flexible for Rare Spec</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Phone Number (Algeria) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="05 / 06 / 07 XX XX XX"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                  Specific Options / Colors / Remarks
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Paint-to-sample, carbon bucket seats, ceramic brakes, sunroof..."
                  className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs uppercase tracking-widest rounded transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Initiate Sourcing File</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 pt-1 font-mono">
                <Shield className="w-3 h-3 text-red-500" />
                <span>Includes 100% Guaranteed Customs Homologation in Algeria</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
