'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TitanLogo } from '../brand/TitanLogo';
import { SHOWROOM_CONTACT } from '@/lib/vehicles-data';
import { getWhatsAppLink, getPhoneCallLink } from '@/lib/utils';
import { 
  Phone, 
  MessageSquare, 
  Menu, 
  X, 
  Compass, 
  Car, 
  ShieldCheck, 
  MapPin, 
  ArrowUpRight,
  Sliders
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mobile drawer links close menu on click
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Inventory', href: '/vehicles', icon: Car },
    { name: 'Bespoke Sourcing', href: '/sourcing', icon: Compass },
    { name: 'Showroom Services', href: '/services', icon: ShieldCheck },
    { name: 'About TITAN', href: '/#about', icon: null },
    { name: 'Contact & VIP Visit', href: '/contact', icon: MapPin },
  ];

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0c10]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3.5'
          : 'bg-gradient-to-b from-[#0a0c10]/90 via-[#0a0c10]/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <TitanLogo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname ? (pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href) && !link.href.includes('#'))) : false;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm uppercase tracking-[0.14em] font-medium transition-colors duration-200 relative py-1 ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-600 shadow-[0_0_8px_rgba(225,29,72,0.6)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Direct Showroom Actions (Desktop) */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/admin"
              className={`flex items-center gap-1.5 text-xs font-mono h-9 px-3 rounded-[8px] border transition-colors duration-150 ease-out ${
                pathname?.startsWith('/admin')
                  ? 'bg-red-950/60 text-red-400 border-red-800'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-white hover:border-red-600/40'
              }`}
              title="Showroom Management & Nano Banana Studio"
            >
              <Sliders className="w-3.5 h-3.5 text-red-500" />
              <span className="hidden md:inline">Admin</span>
            </Link>

            <a
              href={getPhoneCallLink()}
              className="flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white h-9 px-3.5 bg-zinc-900/60 border border-zinc-800 hover:border-red-600/40 rounded-[8px] transition-colors duration-150 ease-out"
              title="Call TITAN CAR Showroom Algiers"
            >
              <Phone className="w-3.5 h-3.5 text-zinc-400" />
              <span>{SHOWROOM_CONTACT.phone}</span>
            </a>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-9 px-4 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-semibold rounded-[8px] transition-colors duration-150 ease-out border border-red-600 hover:border-red-700"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>VIP Inquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/90" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3 bg-red-600 hover:bg-red-700 text-white rounded-[8px] text-xs font-medium sm:hidden flex items-center justify-center transition-colors duration-150 ease-out"
              aria-label="WhatsApp VIP"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800 hover:border-red-600/40 rounded-[8px] transition-colors duration-150 ease-out focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-[#0a0c10]/98 border-b border-white/10 backdrop-blur-xl p-6 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4">
            <div className="text-[11px] uppercase tracking-widest text-zinc-500 font-mono pb-2 border-b border-white/5">
              Showroom Navigation
            </div>
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between p-3 rounded-[8px] text-sm uppercase tracking-wider font-medium transition-colors duration-150 ease-out ${
                    isActive
                      ? 'bg-red-600/15 text-white border-l-2 border-red-600'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {Icon && <Icon className="w-4 h-4 text-red-500" />}
                    <span>{link.name}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </Link>
              );
            })}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/admin"
                onClick={handleNavClick}
                className="w-full flex items-center justify-center gap-2 h-10 bg-zinc-900 border border-zinc-800 hover:border-red-600/40 text-zinc-300 text-xs font-mono rounded-[8px] hover:bg-zinc-800 transition-colors duration-150 ease-out"
              >
                <Sliders className="w-4 h-4 text-red-500" />
                <span>Showroom Admin & Nano Banana Studio</span>
              </Link>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 h-11 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-semibold rounded-[8px] transition-colors duration-150 ease-out border border-red-600 hover:border-red-700"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp VIP Concierge</span>
              </a>

              <a
                href={getPhoneCallLink()}
                className="w-full flex items-center justify-center gap-2 h-10 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-red-600/40 text-zinc-200 text-xs font-mono rounded-[8px] transition-colors duration-150 ease-out"
              >
                <Phone className="w-4 h-4 text-zinc-400" />
                <span>Direct Line: {SHOWROOM_CONTACT.phone}</span>
              </a>

              <div className="text-center text-[10px] text-zinc-400 font-mono pt-2">
                {SHOWROOM_CONTACT.address} · {SHOWROOM_CONTACT.city}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
