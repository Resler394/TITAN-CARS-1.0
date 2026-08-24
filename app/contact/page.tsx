import React from 'react';
import { ContactSection } from '@/components/home/ContactSection';
import { SourcingBanner } from '@/components/home/SourcingBanner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & VIP Showroom Visit — TITAN CAR Algeria',
  description: 'Book a private showroom appointment or contact TITAN CAR Algiers. Located on Boulevard du 11 Décembre 1960, Val d’Hydra.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0c10] text-zinc-200 pt-16">
      <ContactSection />
      <SourcingBanner />
    </div>
  );
}
