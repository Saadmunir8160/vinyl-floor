import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteConfig } from "@/types";

const WHATSAPP_NUMBER = "966567486397";

export const siteConfig: SiteConfig = {
  projectName: "Munir Ahmed Flooring Platform",
  brand: {
    en: "MunirAhmed",
    ar: "منير أحمد",
  },
  tagline: {
    en: "Precision Flooring Installation Across Saudi Arabia",
    ar: "تركيب احترافي للأرضيات في جميع أنحاء المملكة العربية السعودية",
  },
  description: {
    en: "Professional flooring installation services in Jeddah and across Saudi Arabia. Precision craftsmanship for residential, commercial, and hospitality spaces.",
    ar: "خدمات تركيب أرضيات احترافية في جدة وجميع أنحاء المملكة العربية السعودية. دقة في التنفيذ للمشاريع السكنية والتجارية والضيافة.",
  },
  contact: {
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: "+966 56 748 6397",
    whatsappUrl: buildWhatsAppUrl(WHATSAPP_NUMBER),
    primaryLocation: {
      en: "Jeddah, Saudi Arabia",
      ar: "جدة، المملكة العربية السعودية",
    },
    serviceCoverage: {
      en: "All Saudi Arabia",
      ar: "جميع مناطق المملكة العربية السعودية",
    },
  },
  navigation: [
    {
      id: "home",
      href: "/",
      label: { en: "Home", ar: "الرئيسية" },
    },
    {
      id: "services",
      href: "/services",
      label: { en: "Services", ar: "الخدمات" },
    },
    {
      id: "projects",
      href: "/projects",
      label: { en: "Projects", ar: "المشاريع" },
    },
    {
      id: "about",
      href: "/about",
      label: { en: "About Us", ar: "من نحن" },
    },
    {
      id: "partners",
      href: "/partners",
      label: { en: "Partners", ar: "شركاؤنا" },
    },
    {
      id: "contact",
      href: "/contact",
      label: { en: "Contact", ar: "تواصل معنا" },
    },
  ],
  footer: {
    summary: {
      en: "Dedicated to precision flooring installation for residential, commercial, and hospitality spaces across the Kingdom.",
      ar: "متخصصون في تركيب الأرضيات بدقة عالية للمساحات السكنية والتجارية والضيافة في جميع أنحاء المملكة.",
    },
    quickLinksTitle: {
      en: "Navigation",
      ar: "روابط سريعة",
    },
    contactTitle: {
      en: "Direct Contact",
      ar: "التواصل المباشر",
    },
    coverageTitle: {
      en: "Service Area",
      ar: "نطاق الخدمة",
    },
    copyright: {
      en: "MunirAhmed Flooring Installation. All rights reserved.",
      ar: "منير أحمد لتركيب الأرضيات. جميع الحقوق محفوظة.",
    },
  },
};
