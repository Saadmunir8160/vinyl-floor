export type Locale = "en" | "ar";

export type Direction = "ltr" | "rtl";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

export interface SiteConfig {
  projectName: string;
  brand: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    primaryLocation: LocalizedText;
    serviceCoverage: LocalizedText;
  };
  navigation: NavItem[];
  footer: {
    summary: LocalizedText;
    quickLinksTitle: LocalizedText;
    contactTitle: LocalizedText;
    coverageTitle: LocalizedText;
    copyright: LocalizedText;
  };
}
