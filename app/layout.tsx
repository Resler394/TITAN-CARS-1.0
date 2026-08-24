import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'TITAN CAR — Luxury Automotive Showroom & Bespoke Sourcing Algeria',
  description: 'Premier luxury automotive showroom in Algiers, Algeria. Curating high-performance supercars, bespoke European imports, and certified luxury SUVs with turnkey registration.',
  keywords: [
    'TITAN CAR',
    'TITAN CARS',
    'Luxury Cars Algeria',
    'Voiture de luxe Algerie',
    'Showroom Alger',
    'Porsche Algerie',
    'Mercedes-AMG Algerie',
    'BMW M Algerie',
    'Range Rover Algerie',
    'Importation vehicule de luxe Algerie',
    'Val d Hydra showroom',
  ],
  openGraph: {
    title: 'TITAN CAR — Premier Automotive Showroom Algeria',
    description: 'Curating elite supercars, luxury SUVs, and bespoke automotive sourcing in Algiers with certified provenance.',
    type: 'website',
    locale: 'en_US',
    siteName: 'TITAN CAR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TITAN CAR — Luxury Automotive Showroom Algeria',
    description: 'Premier automotive showroom and bespoke vehicle sourcing in Algiers.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0c10] text-[#f8fafc] antialiased min-h-screen flex flex-col justify-between selection:bg-red-600 selection:text-white" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
