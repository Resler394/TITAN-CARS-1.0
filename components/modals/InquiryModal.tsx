'use client';

import React, { useState } from 'react';
import { Vehicle, InquiryFormData } from '@/lib/types';
import { getWhatsAppLink, formatPriceDZD, formatAlgerianCentimes } from '@/lib/utils';
import { X, MessageSquare, CheckCircle2, Shield, Send, CalendarCheck } from 'lucide-react';

interface InquiryModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
  onInquirySubmitted?: (data: Omit<InquiryFormData, 'id' | 'createdAt' | 'status'>) => void;
  initialInquiryType?: 'general' | 'test-drive' | 'pricing' | 'sourcing' | 'trade-in' | 'reservation';
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  vehicle,
  isOpen,
  onClose,
  onInquirySubmitted,
  initialInquiryType = 'pricing',
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Algiers');
  const [message, setMessage] = useState('');
  const [inquiryType, setInquiryType] = useState(initialInquiryType);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Omit<InquiryFormData, 'id' | 'createdAt' | 'status'> = {
      vehicleId: vehicle?.id,
      vehicleName: vehicle ? `${vehicle.year} ${vehicle.brand} ${vehicle.model}` : undefined,
      fullName,
      phone,
      email: email || undefined,
      city,
      inquiryType: inquiryType as InquiryFormData['inquiryType'],
      message: message || (inquiryType === 'reservation' ? 'Formal request to reserve vehicle for showroom viewing and contract preparation.' : 'VIP Showroom consultation request.'),
      preferredContact: 'whatsapp',
    };

    if (onInquirySubmitted) {
      onInquirySubmitted(payload);
    }

    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-[#11141a] border border-white/15 rounded-md shadow-2xl overflow-hidden text-zinc-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-[#0d0f14]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-red-500 font-mono font-medium">
              VIP Dealership Desk · Algiers
            </span>
            <h3 id="inquiry-modal-title" className="text-lg font-bold text-white">
              {vehicle ? `${inquiryType === 'reservation' ? 'Vehicle Reservation Request' : 'Inquire'}: ${vehicle.brand} ${vehicle.model}` : 'Showroom Consultation'}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white">Inquiry Registered</h4>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
                Our luxury automotive specialist has received your dossier and will contact you directly via phone or WhatsApp to arrange your private appointment.
              </p>

              {inquiryType === 'reservation' && (
                <div className="p-3 bg-zinc-900 border border-zinc-800 rounded text-left text-xs text-zinc-300">
                  <p className="font-semibold text-white flex items-center gap-1.5 mb-1">
                    <CalendarCheck className="w-3.5 h-3.5 text-red-500" />
                    <span>Showroom Protocol Note</span>
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    All vehicle reservations are subject to in-person physical inspection and verified identity validation at our Val d’Hydra showroom in Algiers.
                  </p>
                </div>
              )}

              <div className="pt-4 flex flex-col gap-2">
                {vehicle && (
                  <a
                    href={getWhatsAppLink({
                      brand: vehicle.brand,
                      model: vehicle.model,
                      year: vehicle.year,
                      vin: vehicle.vin,
                      id: vehicle.id,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded uppercase tracking-wider transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Open Direct WhatsApp Confirmation</span>
                  </a>
                )}
                <button
                  onClick={resetAndClose}
                  className="py-2.5 px-4 bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold rounded uppercase tracking-wider transition-colors border border-white/10"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <div>
              {vehicle && (
                <div className="mb-5 p-3.5 bg-[#171b23] border border-white/10 rounded flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-xs text-zinc-400 font-mono">{vehicle.year} · {vehicle.transmission}</div>
                    <div className="text-sm font-bold text-white">{vehicle.brand} {vehicle.model}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold font-mono text-red-400">
                      {formatPriceDZD(vehicle.priceDZD)}
                    </div>
                    <div className="text-[10px] text-zinc-400 font-mono">
                      {formatAlgerianCentimes(vehicle.priceDZD)}
                    </div>
                  </div>
                </div>
              )}

              {/* Direct Fast WhatsApp Action */}
              {vehicle && (
                <div className="mb-5">
                  <a
                    href={getWhatsAppLink({
                      brand: vehicle.brand,
                      model: vehicle.model,
                      year: vehicle.year,
                      vin: vehicle.vin,
                      id: vehicle.id,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs uppercase tracking-wider font-semibold rounded transition-all shadow-md active:scale-98"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Chat Directly on WhatsApp (+213)</span>
                  </a>
                  <div className="relative flex py-3 items-center">
                    <div className="flex-grow border-t border-white/10"></div>
                    <span className="flex-shrink mx-3 text-[10px] uppercase font-mono text-zinc-400">Or Submit Showroom Dossier</span>
                    <div className="flex-grow border-t border-white/10"></div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Karim Benali"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05 / 06 / 07 XX XX XX"
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Wilaya / City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Alger, Oran, Constantine..."
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@domain.dz"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Inquiry Intent
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as typeof inquiryType)}
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white outline-none transition-colors"
                  >
                    <option value="pricing">Request Final Pricing & Homologation Dossier</option>
                    <option value="test-drive">Schedule Private VIP Showroom Appointment</option>
                    <option value="reservation">Vehicle Reservation / Escrow Intent</option>
                    <option value="trade-in">Propose Luxury Trade-in Vehicle</option>
                    <option value="sourcing">Similar Custom Import Request</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Specific Notes / Requests
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Specify appointment date, preferred time, custom options, or trade-in details..."
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs uppercase tracking-widest rounded transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit VIP Inquiry</span>
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 pt-1">
                  <Shield className="w-3 h-3 text-red-500" />
                  <span>Strict Confidentiality Guaranteed by TITAN CAR Showroom</span>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

