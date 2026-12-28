import { buildWhatsAppUrl } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import type { LocalizedText } from "@/types";

export interface SelectOption {
  id: string;
  label: LocalizedText;
}

export interface LeadTrackingMetadata {
  leadSource: string;
  landingPage: string;
  campaign: string;
  submissionDate: string;
}

export const projectSizeOptions: SelectOption[] = [
  { id: "under-500", label: { en: "Under 500 m²", ar: "أقل من 500 م²" } },
  { id: "500-1000", label: { en: "500–1,000 m²", ar: "500 – 1,000 م²" } },
  { id: "1000-5000", label: { en: "1,000–5,000 m²", ar: "1,000 – 5,000 م²" } },
  { id: "5000-10000", label: { en: "5,000–10,000 m²", ar: "5,000 – 10,000 م²" } },
  {
    id: "10000-50000",
    label: { en: "10,000–50,000 m²", ar: "10,000 – 50,000 م²" },
  },
  {
    id: "50000-100000",
    label: { en: "50,000–100,000 m²", ar: "50,000 – 100,000 م²" },
  },
  {
    id: "above-100000",
    label: { en: "Above 100,000 m²", ar: "أكثر من 100,000 م²" },
  },
  { id: "custom", label: { en: "Custom area", ar: "مساحة مخصصة" } },
];

export const projectTypeOptions: SelectOption[] = [
  { id: "residential", label: { en: "Residential", ar: "سكني" } },
  { id: "commercial", label: { en: "Commercial", ar: "تجاري" } },
  { id: "industrial", label: { en: "Industrial", ar: "صناعي" } },
  {
    id: "hospitality-retail",
    label: { en: "Hospitality / Retail", ar: "ضيافة / معارض" },
  },
];

export function buildQuoteWhatsAppUrl(params: {
  name: string;
  city: string;
  service: string;
  area: string;
}): string {
  const lines = [
    "Hello MunirAhmed Flooring Installation,",
    `Name: ${params.name || "-"}`,
    `City: ${params.city || "-"}`,
    `Service: ${params.service || "-"}`,
    `Project Area: ${params.area || "-"}`,
  ];
  return buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    lines.join("\n")
  );
}

export function collectLeadTracking(landingPage: string): LeadTrackingMetadata {
  const searchParams =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : null;

  return {
    leadSource: searchParams?.get("utm_source") || "website",
    landingPage,
    campaign: searchParams?.get("utm_campaign") || "direct",
    submissionDate: new Date().toISOString(),
  };
}
