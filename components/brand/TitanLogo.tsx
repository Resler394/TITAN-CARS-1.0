import React from 'react';
import Link from 'next/link';

interface TitanLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark' | 'monochrome';
  withLink?: boolean;
}

export const TitanLogo: React.FC<TitanLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'light',
  withLink = true,
}) => {
  const sizeClasses = {
    sm: 'h-7 text-lg',
    md: 'h-9 text-xl',
    lg: 'h-12 text-2xl sm:text-3xl',
  };

  const emblemSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-11 h-11',
  };

  const content = (
    <div className={`flex items-center gap-3 select-none group ${className}`} id="titan-brand-logo">
      {/* Precision Geometric Automotive Emblem */}
      <div className={`relative flex items-center justify-center ${emblemSizes[size]} bg-gradient-to-br from-[#1e2430] to-[#0d1017] border border-white/15 rounded-sm p-1.5 shadow-lg group-hover:border-red-600/60 transition-all duration-300`}>
        {/* Subtle Red Precision Apex */}
        <div className="absolute -top-[2px] right-2 w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_8px_#dc2626]" />
        
        {/* Stylized T Emblem */}
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Top aerodynamic wing bar */}
          <path
            d="M4 10H36L32 15H8L4 10Z"
            fill="url(#titan-metal-grad)"
          />
          {/* Precision Red Accent Line */}
          <path
            d="M14 13.5H26L25 15H15L14 13.5Z"
            fill="#E11D48"
          />
          {/* Center pillar taper */}
          <path
            d="M17 15H23L21 34H19L17 15Z"
            fill="url(#titan-metal-grad-2)"
          />
          <defs>
            <linearGradient id="titan-metal-grad" x1="4" y1="10" x2="36" y2="15" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="0.5" stopColor="#E2E8F0" />
              <stop offset="1" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="titan-metal-grad-2" x1="17" y1="15" x2="23" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F8FAFC" />
              <stop offset="1" stopColor="#64748B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-[0.22em] text-white uppercase font-mono ${sizeClasses[size]}`}>
            TITAN
          </span>
          <span className={`font-light tracking-[0.26em] text-red-500 uppercase ${sizeClasses[size]}`}>
            CAR
          </span>
        </div>
        <span className="text-[9px] uppercase tracking-[0.38em] text-zinc-400 font-medium -mt-0.5">
          Automotive · Algeria
        </span>
      </div>
    </div>
  );

  if (withLink) {
    return (
      <Link href="/" className="inline-block outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded">
        {content}
      </Link>
    );
  }

  return content;
};
