import type { Metadata } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { StickyMobileWhatsApp } from "@/components/ui/StickyMobileWhatsApp";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.brand.en} | Flooring Installation Across Saudi Arabia`,
    template: `%s | ${siteConfig.brand.en}`,
  },
  description: siteConfig.description.en,
  keywords: [
    "Flooring Installation Saudi Arabia",
    "Flooring Installation Jeddah",
    "Vinyl Flooring Installation",
    "SPC Flooring Installation",
    "Parquet Installation Saudi Arabia",
    "تركيب أرضيات جدة",
    "تركيب أرضيات السعودية",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-navy-900 antialiased">
        <LocaleProvider>
          {children}
          <StickyMobileWhatsApp />
        </LocaleProvider>
      </body>
    </html>
  );
}
