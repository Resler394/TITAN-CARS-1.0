'use client';

import React, { useState } from 'react';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';
import { getWhatsAppLink, getPhoneCallLink } from '@/lib/utils';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Mail, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Calendar,
  ArrowUpRight
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    intent: 'showroom-visit',
    preferredDate: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-[#0a0c10] border-t border-white/10 relative" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="text-xs font-mono uppercase tracking-[0.25em] text-red-500 font-semibold">
            Private VIP Access
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
            Contact TITAN CAR Showroom
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Experience our curated showroom in Algiers. Schedule a private viewing or connect immediately with a luxury automotive client advisor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Showroom Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Showroom Card */}
            <div className="bg-[#11141a] border border-white/10 p-6 rounded-sm space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                  Algiers Main Showroom
                </span>
                <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-400 text-[10px] font-mono rounded">
                  Open Today
                </span>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-600/15 text-red-500 rounded-sm mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-zinc-400 font-mono text-[11px]">Showroom Location</div>
                    <div className="text-white font-medium text-sm mt-0.5">{SHOWROOM_CONTACT.address}</div>
                    <div className="text-zinc-400">{SHOWROOM_CONTACT.city}, Algeria</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/5 text-zinc-300 rounded-sm mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-zinc-400 font-mono text-[11px]">Direct Showroom Hotline</div>
                    <a href={getPhoneCallLink()} className="text-white font-mono text-sm font-bold hover:text-red-400 block mt-0.5">
                      {SHOWROOM_CONTACT.phone}
                    </a>
                    <a href={`tel:${SHOWROOM_CONTACT.phoneSecondary.replace(/\s+/g, '')}`} className="text-zinc-400 font-mono text-xs hover:text-white block mt-0.5">
                      {SHOWROOM_CONTACT.phoneSecondary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white/5 text-zinc-300 rounded-sm mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-zinc-400 font-mono text-[11px]">Email Communications</div>
                    <a href={`mailto:${SHOWROOM_CONTACT.email}`} className="text-white font-mono text-xs hover:text-red-400 block mt-0.5">
                      {SHOWROOM_CONTACT.email}
                    </a>
                    <a href={`mailto:${SHOWROOM_CONTACT.vipEmail}`} className="text-zinc-400 font-mono text-[11px] hover:text-white block">
                      {SHOWROOM_CONTACT.vipEmail} (VIP Desk)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-white/5">
                  <div className="p-2 bg-white/5 text-zinc-300 rounded-sm mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-zinc-400 font-mono text-[11px]">Showroom Hours</div>
                    <div className="text-white font-medium mt-0.5">Saturday – Thursday: 09:00 – 19:30</div>
                    <div className="text-red-400 text-[11px] mt-0.5 font-medium">Friday: Exclusive VIP Appointment Only</div>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Primary Action */}
              <div className="pt-2">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs uppercase tracking-widest font-bold rounded-sm transition-all shadow-lg active:scale-98"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Connect Instantly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Simulated Interactive Location Map Card */}
            <div className="bg-[#11141a] border border-white/10 p-5 rounded-sm relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase text-zinc-400 font-bold">
                  Val d’Hydra · Algiers Prestige District
                </span>
                <span className="text-[10px] text-red-500 font-mono">GPS: 36.7538° N, 3.0588° E</span>
              </div>
              <div className="h-36 bg-[#07090e] border border-white/10 rounded-sm relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#262e3b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                <div className="relative z-10 text-center space-y-2 p-4">
                  <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto shadow-[0_0_15px_#dc2626] animate-bounce">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-white font-mono">
                    TITAN CAR AUTOMOTIVE ALGERIA
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    Val d’Hydra Showroom Boulevard
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Appointment Booking & Consultation Form */}
          <div className="lg:col-span-7 bg-[#11141a] border border-white/10 p-8 rounded-sm shadow-xl relative">
            <div className="mb-6 space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-red-500 font-semibold">
                VIP Reservation Desk
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Book a Private Showroom Viewing
              </h3>
              <p className="text-xs text-zinc-400">
                Reserve dedicated time with our senior automotive curators with complimentary private parking and white-glove vehicle presentation.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-white">Appointment Request Received</h4>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Our showroom manager will confirm your private viewing schedule within 2 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-wider font-semibold rounded transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Salim Benamer"
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="05 / 06 / 07 XX XX XX"
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@domain.com"
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Primary Consultation Purpose
                    </label>
                    <select
                      value={formData.intent}
                      onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white outline-none transition-colors"
                    >
                      <option value="showroom-visit">Private Showroom Inspection (In-Stock Car)</option>
                      <option value="sourcing">Custom Import Sourcing Dossier</option>
                      <option value="consignment">Vehicle Consignment / Trade-In Valuation</option>
                      <option value="armored">Executive Armored Solutions Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Preferred Date & Time
                  </label>
                  <input
                    type="text"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    placeholder="e.g. This Saturday at 15:00 or Next Tuesday Afternoon"
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Vehicle Model of Interest / Special Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mention specific vehicles (e.g. 911 GT3 RS, G 63, RS6) or custom specifications..."
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-xl flex items-center justify-center gap-2 mt-4"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Confirm VIP Appointment Request</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400 font-mono pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
                  <span>Discreet & Confidential Handling by TITAN CAR Showroom Desk</span>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
