"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { pricingNote, servicesData } from "@/data/services";

export function ServicesIndexClient() {
  const { locale, toggleLocale } = useLocale();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-navy-950 py-16 text-white sm:py-24">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                { label: locale === "ar" ? "الخدمات" : "Services" },
              ]}
              className="mb-6"
            />
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
              {locale === "ar"
                ? "خدمات تركيب الأرضيات الاحترافية"
                : "Professional Flooring Installation Services"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {locale === "ar"
                ? "نحن متخصصون في تركيب الأرضيات فقط. نعمل مع المواد التي توفرونها لتنفيذ مشاريع سكنية وتجارية وصناعية في جميع أنحاء المملكة."
                : "We focus exclusively on flooring installation. Working with your supplied materials, our crews deliver precise results across residential, commercial, and industrial sites."}
            </p>
          </Container>
        </section>

        {/* Services Grid */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow={locale === "ar" ? "التخصصات" : "Specialties"}
              title={
                locale === "ar"
                  ? "اختر نوع الأرضية لمعرفة تفاصيل التركيب"
                  : "Explore Our Installation Services"
              }
              description={pricingNote[locale]}
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicesData.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/50 hover:shadow-md"
                >
                  <div>
                    <h2 className="text-xl font-bold text-navy-900 group-hover:text-navy-700">
                      {service.title[locale]}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription[locale]}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-600">
                    <span>
                      {locale === "ar" ? "عرض تفاصيل الخدمة" : "View Service Details"}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Bottom CTA */}
        <section className="bg-navy-900 py-16 text-white">
          <Container className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {locale === "ar"
                ? "هل تحتاج إلى فريق تركيب لمشروعك؟"
                : "Need an Installation Team for Your Project?"}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              {pricingNote[locale]}
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>
                  {locale === "ar" ? "تواصل عبر واتساب" : "WhatsApp Us"}
                </span>
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
