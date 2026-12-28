import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Direction, Locale } from "@/types";

/**
 * Merges Tailwind CSS classes safely, resolving conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Returns the text direction for a given locale.
 */
export function getDirection(locale: Locale): Direction {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Builds a WhatsApp deep link with an optional pre-filled message.
 */
export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, "");
  const baseUrl = `https://wa.me/${cleanDigits}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
