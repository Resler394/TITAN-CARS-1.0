import React from 'react';
import { notFound } from 'next/navigation';
import { VEHICLES_DATA } from '@/lib/vehicles-data';
import { VehicleDetailView } from '@/components/vehicle-detail/VehicleDetailView';
import type { Metadata } from 'next';

interface VehiclePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return VEHICLES_DATA.map((v) => ({
    id: v.id,
  }));
}

export async function generateMetadata({ params }: VehiclePageProps): Promise<Metadata> {
  const { id } = await params;
  const vehicle = VEHICLES_DATA.find((v) => v.id === id);

  if (!vehicle) {
    return {
      title: 'Vehicle Not Found — TITAN CAR',
      description: 'The requested vehicle is not available in our showroom.',
    };
  }

  return {
    title: `${vehicle.year} ${vehicle.brand} ${vehicle.model} — TITAN CAR Algeria`,
    description: `${vehicle.tagline} Powered by ${vehicle.specs.engine}, ${vehicle.specs.power}. In showroom Algiers with turnkey registration.`,
    openGraph: {
      title: `${vehicle.year} ${vehicle.brand} ${vehicle.model} | TITAN CAR`,
      description: vehicle.description,
      images: [
        {
          url: vehicle.images[0],
          width: 1200,
          height: 675,
          alt: `${vehicle.brand} ${vehicle.model}`,
        },
      ],
    },
  };
}

export default async function VehicleDetailPage({ params }: VehiclePageProps) {
  const { id } = await params;
  const vehicle = VEHICLES_DATA.find((v) => v.id === id);

  if (!vehicle) {
    notFound();
  }

  return <VehicleDetailView vehicle={vehicle} />;
}
