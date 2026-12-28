"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/components/providers/LocaleProvider";

export function StickyMobileWhatsApp() {
  const { locale } = useLocale();

  return (
    <div className="fixed bottom-4 end-4 z-40 md:hidden">
      <a
        href={siteConfig.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={locale === "ar" ? "تواصل عبر واتساب" : "WhatsApp Us"}
        className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-gold-400/60 transition-transform hover:scale-105"
      >
        <MessageCircle className="h-5 w-5 text-gold-400" aria-hidden="true" />
        <span>{locale === "ar" ? "واتساب" : "WhatsApp"}</span>
      </a>
    </div>
  );
}
