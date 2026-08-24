import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedInventory } from '@/components/home/FeaturedInventory';
import { ServicesSection } from '@/components/home/ServicesSection';
import { BrandStorySection } from '@/components/home/BrandStorySection';
import { SourcingBanner } from '@/components/home/SourcingBanner';
import { ContactSection } from '@/components/home/ContactSection';

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#0a0c10]">
      <HeroSection />
      <FeaturedInventory />
      <SourcingBanner />
      <ServicesSection />
      <BrandStorySection />
      <ContactSection />
    </div>
  );
}
