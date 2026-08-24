import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { SHOWROOM_CONTACT } from "./vehicles-data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format price in Algerian Dinars (DZD) with standard thousands separators
 */
export function formatPriceDZD(amount: number): string {
  return new Intl.NumberFormat('fr-DZ', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amount) + ' DZD';
}

export const formatDZD = formatPriceDZD;

/**
 * Format price in Algerian vernacular (Milliards / Millions de centimes) alongside official DZD
 */
export function formatAlgerianCentimes(amountDZD: number): string {
  const centimes = amountDZD * 100;
  if (centimes >= 1_000_000_000) {
    const milliards = centimes / 1_000_000_000;
    return `${milliards % 1 === 0 ? milliards.toFixed(0) : milliards.toFixed(1)} Mrd Centimes`;
  }
  const millions = centimes / 1_000_000;
  return `${millions.toFixed(0)} Mln Centimes`;
}

/**
 * Format price in Euros for international reference
 */
export function formatPriceEUR(amount: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format mileage with km unit
 */
export function formatMileage(km: number): string {
  return new Intl.NumberFormat('fr-DZ').format(km) + ' km';
}

/**
 * Generate official WhatsApp direct link with pre-filled message
 */
export function getWhatsAppLink(vehicleInfo?: { brand: string; model: string; year: number; vin?: string; id: string }): string {
  const phone = SHOWROOM_CONTACT.whatsapp.replace(/[^0-9]/g, '');
  let message = `Salam / Bonjour TITAN CAR, I would like to inquire about showroom services.`;
  if (vehicleInfo) {
    message = `Salam / Bonjour TITAN CAR, I am interested in the ${vehicleInfo.brand} ${vehicleInfo.model} (${vehicleInfo.year}) listed on your showroom inventory [Ref: ${vehicleInfo.id}]. Is it currently available for viewing in Algiers?`;
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Generate Phone Call URL
 */
export function getPhoneCallLink(): string {
  return `tel:${SHOWROOM_CONTACT.phone.replace(/\s+/g, '')}`;
}
