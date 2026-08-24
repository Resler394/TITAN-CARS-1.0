import React from 'react';
import Link from 'next/link';
import { TitanLogo } from '../brand/TitanLogo';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';
import { getWhatsAppLink, getPhoneCallLink } from '@/lib/utils';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Shield, 
  ArrowUpRight,
  Instagram,
  Facebook,
  Car
} from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#07080b] border-t border-white/10 text-zinc-400 text-sm" id="site-footer">
      {/* Upper Brand Showcase Banner */}
      <div className="border-b border-white/5 py-12 bg-gradient-to-b from-[#0a0c10] to-[#07080b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.25em] text-red-500 font-mono font-medium">
                Official Dealership & Sourcing
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Curating Supercars & Luxury SUVs in Algeria.
              </h3>
              <p className="text-zinc-400 text-sm max-w-xl">
                Experience bespoke automotive acquisition, verified provenance, and direct homologation with complete peace of mind.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/vehicles"
                className="px-6 py-3 bg-white text-black hover:bg-zinc-200 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all"
              >
                Browse Showroom
              </Link>
              <Link
                href="/sourcing"
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs uppercase tracking-widest font-semibold rounded-sm transition-all"
              >
                Request Sourcing
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-2 space-y-5">
            <TitanLogo size="md" />
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              TITAN CAR is Algeria’s premier automotive showroom dedicated to luxury, high-performance, and bespoke automotive imports. Every vehicle is inspected with uncompromising standards.
            </p>
            <div className="flex items-center gap-3 text-xs text-zinc-400 font-mono">
              <Shield className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>100% Certified Provenance & Algerian Homologation</span>
            </div>
          </div>

          {/* Column 2: Inventory & Brands */}
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-white font-mono">
              Inventory
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/vehicles?brand=Porsche" className="hover:text-white transition-colors">
                  Porsche Collection
                </Link>
              </li>
              <li>
                <Link href="/vehicles?brand=Mercedes-AMG" className="hover:text-white transition-colors">
                  Mercedes-AMG & G-Class
                </Link>
              </li>
              <li>
                <Link href="/vehicles?brand=BMW" className="hover:text-white transition-colors">
                  BMW M Power
                </Link>
              </li>
              <li>
                <Link href="/vehicles?brand=Audi" className="hover:text-white transition-colors">
                  Audi RS Performance
                </Link>
              </li>
              <li>
                <Link href="/vehicles?brand=Land Rover" className="hover:text-white transition-colors">
                  Range Rover SV
                </Link>
              </li>
              <li>
                <Link href="/vehicles?bodyType=Supercar" className="hover:text-white transition-colors flex items-center gap-1.5 text-red-400">
                  <Car className="w-3 h-3" />
                  <span>Supercars Vault</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Showroom Services */}
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-white font-mono">
              Services
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/sourcing" className="hover:text-white transition-colors">
                  Bespoke Vehicle Sourcing
                </Link>
              </li>
              <li>
                <Link href="/services#consignment" className="hover:text-white transition-colors">
                  Consignment & Trade-In
                </Link>
              </li>
              <li>
                <Link href="/services#certification" className="hover:text-white transition-colors">
                  150-Point Inspection
                </Link>
              </li>
              <li>
                <Link href="/services#concierge" className="hover:text-white transition-colors">
                  VIP Concierge & Armoring
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Private VIP Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Hours */}
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] font-semibold text-white font-mono">
              Algiers Showroom
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>{SHOWROOM_CONTACT.address}, {SHOWROOM_CONTACT.city}, Algeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <a href={getPhoneCallLink()} className="hover:text-white font-mono">
                  {SHOWROOM_CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <a href={`mailto:${SHOWROOM_CONTACT.email}`} className="hover:text-white font-mono">
                  {SHOWROOM_CONTACT.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div>Sat – Thu: 09:00 – 19:30</div>
                  <div className="text-red-400">Fri: By VIP Appointment</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            © {currentYear} {SHOWROOM_CONTACT.legalName}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="font-mono text-[11px] text-zinc-400">
              ALGIERS · ORAN · INTERNATIONAL SOURCING
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
