'use client';

import React, { useState } from 'react';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';
import { 
  Compass, 
  ShieldCheck, 
  Globe, 
  Truck, 
  FileCheck, 
  KeyRound, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  HelpCircle
} from 'lucide-react';

export default function SourcingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    targetBrand: 'Porsche',
    targetModel: '',
    yearMin: '2024',
    budgetDZD: '',
    colorPreference: '',
    urgency: 'Standard (2-4 weeks)',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const steps = [
    {
      num: '01',
      icon: Globe,
      title: 'Global Spec Search',
      desc: 'We access exclusive manufacturer partner networks and private collections across Germany, France, Italy, and UAE to locate your exact color, trim, and package.',
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: '200-Point Physical Inspection',
      desc: 'Our certified technical inspectors in Europe physically test the chassis, measure paint thickness across every panel, scan ECU engine over-revs, and verify single-owner history.',
    },
    {
      num: '03',
      icon: Truck,
      title: 'Enclosed Insured Transport',
      desc: 'Your vehicle is secured in dedicated climate-controlled, air or containerized sea transport with real-time GPS tracking from the European showroom to Algiers port.',
    },
    {
      num: '04',
      icon: FileCheck,
      title: 'Customs & Homologation',
      desc: 'TITAN CAR manages the entire Algerian customs clearance, tax settlements, conformity approvals, and initial administrative dossiers with full legal transparency.',
    },
    {
      num: '05',
      icon: KeyRound,
      title: 'Showroom VIP Handover',
      desc: 'We perform multi-stage ceramic detailing and deliver your car at our Val d’Hydra showroom with complete documentation and carte grise ready for immediate road use.',
    },
  ];

  const faqs = [
    {
      q: 'How long does the international sourcing process take?',
      a: 'From contract signing to showroom delivery in Algiers, standard timelines typically range from 2 to 4 weeks depending on European port departures and customs processing.',
    },
    {
      q: 'Can I order a custom brand-new 0 km vehicle (Factory Order)?',
      a: 'Yes. We handle brand-new allocation slots directly with premier European dealerships for Porsche, Mercedes-AMG, BMW M, Range Rover, and Ferrari.',
    },
    {
      q: 'How is payment and pricing handled in Algeria?',
      a: 'We provide all-inclusive pricing in Algerian Dinars (DZD) or EUR equivalent covering vehicle cost, insured freight, Algerian customs duties, homologation fees, and delivery.',
    },
    {
      q: 'What guarantees do I receive on vehicle condition?',
      a: 'Every sourced vehicle is guaranteed 100% accident-free with certified genuine odometer readings backed by an official technical inspection report provided before purchase.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0c10] text-zinc-200 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/15 border border-red-500/30 rounded-full text-red-400 text-xs font-mono font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>International Acquisition Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            Bespoke Vehicle Sourcing
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Acquire rare supercars, bespoke Paint-to-Sample configurations, and high-performance vehicles directly from European and global networks with turnkey Algerian homologation.
          </p>
        </div>

        {/* 5-Step Process Timeline */}
        <div className="mb-20 space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold uppercase tracking-wider text-white font-mono">
              The 5-Stage Sourcing Protocol
            </h2>
            <span className="text-xs text-red-500 font-mono">Zero Risk · 100% Transparent</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-[#11141a] border border-white/10 p-6 rounded-sm space-y-4 relative group hover:border-red-600/40 transition-colors shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-white group-hover:text-red-400 transition-colors">
                      {step.num}
                    </span>
                    <div className="p-2 bg-red-600/10 text-red-500 rounded">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    {step.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sourcing Form & Desk Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Form */}
          <div className="lg:col-span-8 bg-[#11141a] border border-white/10 p-8 rounded-sm shadow-xl space-y-6">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-widest text-red-500 font-semibold">
                Dossier Intake Form
              </span>
              <h2 className="text-2xl font-bold text-white mt-0.5">
                Submit Your Dream Vehicle Specifications
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Our acquisition team will review your parameters and present you with initial matched options within 24–48 hours.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Sourcing Request Registered</h3>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
                  We have logged your request for <strong className="text-white">{formData.targetBrand} {formData.targetModel}</strong>. A dedicated curator will contact you shortly with matched dossiers and pricing details.
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <a
                    href={`https://wa.me/${SHOWROOM_CONTACT.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                      `Salam TITAN CAR, I submitted a sourcing request for ${formData.targetBrand} ${formData.targetModel}. My name is ${formData.fullName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs uppercase tracking-wider font-semibold rounded flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Follow Up on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-wider font-semibold rounded"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Target Brand *
                    </label>
                    <select
                      value={formData.targetBrand}
                      onChange={(e) => setFormData({ ...formData, targetBrand: e.target.value })}
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white outline-none transition-colors"
                    >
                      <option value="Porsche">Porsche (911, GT3 RS, Turbo, Cayenne...)</option>
                      <option value="Mercedes-AMG">Mercedes-AMG (G 63, AMG GT, SL...)</option>
                      <option value="BMW">BMW M (M3, M4, M5, M8, XM...)</option>
                      <option value="Audi">Audi RS (RS6, RS7, RSQ8...)</option>
                      <option value="Land Rover">Range Rover (SV, Autobiography...)</option>
                      <option value="Ferrari">Ferrari / Lamborghini / McLaren</option>
                      <option value="Toyota">Toyota Land Cruiser 300 / GR</option>
                      <option value="Other">Other Luxury / Collector Brand</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Specific Model & Trim *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.targetModel}
                      onChange={(e) => setFormData({ ...formData, targetModel: e.target.value })}
                      placeholder="e.g. 911 GT3 RS Weissach or G63 Edition 55"
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Year Preference
                    </label>
                    <select
                      value={formData.yearMin}
                      onChange={(e) => setFormData({ ...formData, yearMin: e.target.value })}
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white outline-none transition-colors"
                    >
                      <option value="2025">2025 (Brand New 0km)</option>
                      <option value="2024">2024</option>
                      <option value="2023">2023</option>
                      <option value="2022">2022</option>
                      <option value="Collector">Collector / Classic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Target Budget (DZD or EUR)
                    </label>
                    <input
                      type="text"
                      value={formData.budgetDZD}
                      onChange={(e) => setFormData({ ...formData, budgetDZD: e.target.value })}
                      placeholder="e.g. 70,000,000 DZD or 300,000 EUR"
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                      Timeframe
                    </label>
                    <select
                      value={formData.urgency}
                      onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white outline-none transition-colors"
                    >
                      <option value="Immediate (1-3 weeks)">Immediate (1-3 weeks)</option>
                      <option value="1-2 Months">1-2 Months</option>
                      <option value="Open / Rare Spec">Open for Exact Specification</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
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
                      className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                    Exterior Paint, Interior Finish, & Must-Have Packages
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Describe specific options: Carbon bucket seats, ceramic brakes, ceramic paint protection, sports exhaust, specific wheel designs..."
                    className="w-full bg-[#0a0c10] border border-white/15 focus:border-red-500 rounded px-3 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all shadow-xl flex items-center justify-center gap-2 mt-4"
                >
                  <Send className="w-4 h-4" />
                  <span>Initiate Custom Sourcing File</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400 font-mono pt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
                  <span>Complete Customs & Carte Grise Guarantee Handled in Algiers</span>
                </div>
              </form>
            )}
          </div>

          {/* Right Desk Info Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#11141a] border border-white/10 p-6 rounded-sm space-y-5">
              <span className="text-xs uppercase font-mono tracking-widest text-white font-bold">
                Direct Desk Contact
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Prefer to discuss your custom sourcing request directly with an acquisition director? Contact our desk on WhatsApp or visit our Val d’Hydra showroom.
              </p>
              <div className="space-y-3">
                <a
                  href={`https://wa.me/${SHOWROOM_CONTACT.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    'Salam TITAN CAR, I would like to discuss bespoke vehicle sourcing for Algeria.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>WhatsApp Acquisition Desk</span>
                </a>
              </div>
            </div>

            <div className="bg-[#11141a] border border-white/10 p-6 rounded-sm space-y-4">
              <span className="text-xs uppercase font-mono tracking-widest text-red-400 font-bold">
                Direct European Networks
              </span>
              <div className="text-xs text-zinc-400 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Germany: Stuttgart, Munich, Frankfurt</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Italy: Maranello, Sant’Agata Bolognese</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>France: Paris, Cannes prestige hubs</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>UAE: Dubai International Supercar Hub</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* FAQs */}
        <div className="space-y-6 max-w-4xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-red-500 font-semibold">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Sourcing Questions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#11141a] border border-white/10 p-6 rounded-sm space-y-2">
                <h3 className="text-sm font-bold text-white font-mono">
                  {faq.q}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
