"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import type { Locale } from "@/types";
import { Container } from "./Container";
import { Button } from "../ui/Button";

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export function Navbar({ locale, onToggleLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const ctaLabel =
    locale === "ar" ? "احجز معاينة عبر واتساب" : "Book via WhatsApp";
  const switchLabel = locale === "ar" ? "English" : "العربية";

  const previewLinks: Record<
    string,
    { label: string; href: string }[]
  > = {
    home: [
      { label: locale === "ar" ? "الخدمات" : "Our Services", href: "/#services" },
      { label: locale === "ar" ? "لماذا تختارنا" : "Why Choose Us", href: "/#about" },
      { label: locale === "ar" ? "نطاق التغطية" : "Service Coverage", href: "/#coverage" },
      { label: locale === "ar" ? "طلب عرض سعر" : "Request a Quote", href: "/request-quote" },
    ],
    services: servicesData.map((s) => ({
      label: s.title[locale],
      href: `/services/${s.slug}`,
    })),
    projects: [
      { label: locale === "ar" ? "جميع المشاريع" : "All Projects", href: "/projects" },
      { label: locale === "ar" ? "مشاريع تجارية" : "Commercial Projects", href: "/projects" },
      { label: locale === "ar" ? "مشاريع سكنية" : "Residential Projects", href: "/projects" },
    ],
    about: [
      { label: locale === "ar" ? "عن منير أحمد" : "About MunirAhmed", href: "/about" },
      { label: locale === "ar" ? "نطاق المشاريع" : "Project Scale", href: "/about" },
    ],
    partners: [
      { label: locale === "ar" ? "برنامج الشركاء" : "Partner Program", href: "/partners" },
      { label: locale === "ar" ? "نموذج الشراكة" : "Partner Inquiry Form", href: "/partners#partner-form" },
    ],
    contact: [
      { label: locale === "ar" ? "تواصل معنا" : "Contact Us", href: "/contact" },
      { label: locale === "ar" ? "طلب عرض سعر" : "Request a Quote", href: "/request-quote" },
    ],
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 rounded-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold tracking-wider text-gold-400">
              MA
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight leading-none">
                {siteConfig.brand[locale]}
              </span>
              <span className="mt-1 text-[11px] font-medium uppercase tracking-widest text-gold-600">
                {locale === "ar" ? "تركيب الأرضيات" : "Flooring Installation"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with fast Link prefetch & hover preview */}
          <nav
            aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
            className="hidden items-center gap-6 md:flex"
          >
            {siteConfig.navigation.map((item) => {
              const items = previewLinks[item.id] ?? [];
              const isHovered = hoveredId === item.id;
              return (
                <div
                  key={item.id}
                  className="relative py-2"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <Link
                    href={item.href}
                    prefetch={true}
                    className="text-sm font-medium text-slate-700 transition-colors hover:text-navy-900"
                  >
                    {item.label[locale]}
                  </Link>

                  {isHovered && items.length > 0 && (
                    <div className="absolute start-0 top-full z-50 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                      {items.map((sub) => (
                        <Link
                          key={`${item.id}-${sub.label}`}
                          href={sub.href}
                          prefetch={true}
                          onClick={() => setHoveredId(null)}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={
                locale === "ar"
                  ? "التبديل إلى اللغة الإنجليزية"
                  : "Switch to Arabic"
              }
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 transition-colors hover:border-navy-900/30 hover:bg-slate-50 hover:text-navy-900 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-gold-600" aria-hidden="true" />
              <span>{switchLabel}</span>
            </button>

            <Button
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              className="h-10 px-4"
            >
              <MessageCircle className="h-4 w-4 text-gold-400" aria-hidden="true" />
              <span>{ctaLabel}</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={
                locale === "ar"
                  ? "التبديل إلى اللغة الإنجليزية"
                  : "Switch to Arabic"
              }
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-700 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              <span>{switchLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={locale === "ar" ? "فتح القائمة" : "Toggle menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 py-4 md:hidden">
            <nav
              aria-label={locale === "ar" ? "قائمة الجوال" : "Mobile navigation"}
              className="flex flex-col gap-2"
            >
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  prefetch={true}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900"
                >
                  {item.label[locale]}
                </Link>
              ))}
              <div className="pt-2">
                <Button
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>{ctaLabel}</span>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
