'use client';

import React, { useState } from 'react';
import { InquiryFormData } from '@/lib/types';
import { MessageSquare, Trash2, Calendar, Phone, Mail, MapPin, CheckCircle, Clock } from 'lucide-react';

interface LeadsManagerProps {
  inquiries: InquiryFormData[];
  onUpdateStatus: (id: string, status: InquiryFormData['status'], notes?: string) => void;
  onDeleteInquiry: (id: string) => void;
}

export function LeadsManager({
  inquiries,
  onUpdateStatus,
  onDeleteInquiry,
}: LeadsManagerProps) {
  const [filterType, setFilterType] = useState<string>('ALL');

  const filteredInquiries = inquiries.filter((inq) => {
    if (filterType === 'ALL') return true;
    return inq.inquiryType === filterType;
  });

  const getWhatsAppLink = (inquiry: InquiryFormData) => {
    const cleanPhone = inquiry.phone.replace(/[^0-9]/g, '');
    const vehicleText = inquiry.vehicleName ? ` regarding the ${inquiry.vehicleName}` : '';
    const message = encodeURIComponent(
      `Bonjour M. ${inquiry.fullName}, ici la Direction Commerciale de TITAN CAR Showroom Alger. Nous avons bien reçu votre demande${vehicleText}. Êtes-vous disponible pour un échange privé ?`
    );
    return `https://wa.me/${cleanPhone}?text=${message}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono mb-2">
            <MessageSquare className="w-3.5 h-3.5 text-red-500" />
            <span>VIP CLIENT CRM & INQUIRY PIPELINE</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Consultation, Sourcing & Test Drive Leads
          </h2>
          <p className="text-xs text-zinc-400 max-w-2xl mt-1">
            Real-time notifications for incoming VIP test-drive reservations, custom import sourcing inquiries, and private price quote requests across Algeria.
          </p>
        </div>

        {/* Filter by lead type */}
        <div className="flex items-center gap-1.5 bg-zinc-900 p-1 rounded-lg border border-zinc-800 text-xs">
          {(['ALL', 'test-drive', 'pricing', 'sourcing', 'trade-in', 'reservation'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded capitalize transition-colors ${
                filterType === type
                  ? 'bg-zinc-800 text-white font-medium border border-zinc-700'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {type === 'ALL' ? 'All Leads' : type.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Leads List */}
      <div className="space-y-4">
        {filteredInquiries.map((inquiry) => (
          <div
            key={inquiry.id}
            className="bg-[#0e1117] border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center font-bold text-white text-sm">
                  {inquiry.fullName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{inquiry.fullName}</h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-red-950/60 text-red-400 border border-red-800/50">
                      {inquiry.inquiryType.replace('-', ' ')}
                    </span>
                    {inquiry.vehicleName && (
                      <span className="text-xs text-zinc-300 font-medium">
                        · {inquiry.vehicleName}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-red-500" />
                      <span className="font-mono">{inquiry.phone}</span>
                    </span>
                    {inquiry.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3 text-zinc-500" />
                        <span>{inquiry.email}</span>
                      </span>
                    )}
                    {inquiry.city && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        <span>{inquiry.city}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="flex items-center gap-2">
                <select
                  value={inquiry.status || 'NEW'}
                  onChange={(e) => onUpdateStatus(inquiry.id!, e.target.value as InquiryFormData['status'])}
                  className={`text-xs px-2.5 py-1.5 rounded font-medium border focus:outline-none ${
                    inquiry.status === 'NEW'
                      ? 'bg-red-950/60 text-red-400 border-red-800/80'
                      : inquiry.status === 'CONTACTED'
                      ? 'bg-amber-950/60 text-amber-400 border-amber-800/80'
                      : inquiry.status === 'IN_PROGRESS'
                      ? 'bg-blue-950/60 text-blue-400 border-blue-800/80'
                      : 'bg-emerald-950/60 text-emerald-400 border-emerald-800/80'
                  }`}
                >
                  <option value="NEW">New Lead</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="IN_PROGRESS">In Showroom / Transit</option>
                  <option value="COMPLETED">Completed / Concluded</option>
                </select>

                <a
                  href={getWhatsAppLink(inquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Reply</span>
                </a>

                <button
                  onClick={() => {
                    if (confirm(`Remove inquiry for ${inquiry.fullName}?`)) {
                      onDeleteInquiry(inquiry.id!);
                    }
                  }}
                  className="p-1.5 text-zinc-500 hover:text-red-400 rounded hover:bg-zinc-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Inquiry Content */}
            <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-lg p-3.5 text-xs text-zinc-300 space-y-2">
              <p className="font-medium text-white">&quot;{inquiry.message}&quot;</p>

              {inquiry.notes && (
                <div className="border-t border-zinc-800/80 pt-2 text-[11px] text-zinc-400 flex items-start gap-1.5">
                  <span className="font-mono text-zinc-500 uppercase">Internal Notes:</span>
                  <span>{inquiry.notes}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>
                  Received: {inquiry.createdAt ? new Date(inquiry.createdAt).toLocaleString('fr-FR') : 'Recent'}
                </span>
              </span>
              <button
                onClick={() => {
                  const note = prompt('Add or update private internal concierge notes:', inquiry.notes || '');
                  if (note !== null) {
                    onUpdateStatus(inquiry.id!, inquiry.status || 'NEW', note);
                  }
                }}
                className="text-zinc-400 hover:text-zinc-200 underline"
              >
                Edit Internal Notes
              </button>
            </div>
          </div>
        ))}

        {filteredInquiries.length === 0 && (
          <div className="bg-[#0e1117] border border-zinc-800 rounded-lg p-12 text-center text-zinc-400 space-y-2">
            <Clock className="w-8 h-8 text-zinc-600 mx-auto" />
            <p className="font-semibold text-zinc-300">No VIP leads in this queue</p>
            <p className="text-xs">Client requests submitted via the website and vehicle detail booking modal will arrive here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
