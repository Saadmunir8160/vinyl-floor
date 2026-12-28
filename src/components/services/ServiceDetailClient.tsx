"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ImageIcon,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  getRelatedServices,
  pricingNote,
  type ServiceDetail,
} from "@/data/services";

interface ServiceDetailClientProps {
  service: ServiceDetail;
}

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const { locale, toggleLocale } = useLocale();
  const related = getRelatedServices(service.slug, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        {/* 1. Premium Hero Section + 10. Breadcrumb */}
        <section className="bg-navy-950 py-16 text-white sm:py-24">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                {
                  label: locale === "ar" ? "الخدمات" : "Services",
                  href: "/services",
                },
                { label: service.title[locale] },
              ]}
              className="mb-6"
            />

            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full border border-gold-400/30 bg-gold-500/10 px-3.5 py-1 text-xs font-semibold text-gold-400">
                  {locale === "ar"
                    ? "خدمة تركيب متخصصة"
                    : "Specialized Installation Service"}
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                  {service.title[locale]}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                  {service.fullDescription[locale]}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="lg"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>
                      {locale === "ar"
                        ? "اطلب عرض سعر عبر واتساب"
                        : "Request a Project Quote"}
                    </span>
                  </Button>
                </div>
              </div>

              {/* 2. Service Photography Placeholder */}
              <div className="lg:col-span-5">
                <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-navy-800 to-navy-900 p-8 text-center">
                  <ImageIcon
                    className="mb-3 h-10 w-10 text-gold-400/80"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-semibold text-gold-400">
                    {service.placeholderLabel[locale]}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {locale === "ar"
                      ? "صورة توضيحية مؤقتة"
                      : "Realistic project photo placeholder"}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. Installation Process + 5. Suitable Projects + 6. Benefits */}
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-3">
              {/* Installation Process */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
                <h2 className="text-lg font-bold text-navy-900">
                  {locale === "ar" ? "خطوات التركيب" : "Installation Process"}
                </h2>
                <ol className="mt-5 space-y-4">
                  {service.installationProcess.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-gold-400">
                        {idx + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-slate-700">
                        {step[locale]}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Suitable Project Types */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
                <h2 className="text-lg font-bold text-navy-900">
                  {locale === "ar"
                    ? "المشاريع المناسبة"
                    : "Suitable Project Types"}
                </h2>
                <ul className="mt-5 space-y-4">
                  {service.suitableProjects.map((project, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Building2
                        className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-slate-700">
                        {project[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
                <h2 className="text-lg font-bold text-navy-900">
                  {locale === "ar"
                    ? "مزايا التركيب الاحترافي"
                    : "Benefits of Professional Installation"}
                </h2>
                <ul className="mt-5 space-y-4">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-navy-900"
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-slate-700">
                        {benefit[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pricing Note */}
            <div className="mt-10 rounded-2xl border border-gold-500/30 bg-gold-100/50 p-6 sm:p-8">
              <h3 className="text-base font-bold text-navy-900">
                {locale === "ar" ? "تسعير المشروع" : "Project-Based Pricing"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {pricingNote[locale]}
              </p>
            </div>
          </Container>
        </section>

        {/* 7. Project Inquiry CTA + 8. WhatsApp Contact Button */}
        <section className="bg-navy-900 py-16 text-white">
          <Container className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {locale === "ar"
                ? `هل تخطط لتركيب ${service.title.ar}؟`
                : `Planning a ${service.title.en} Installation?`}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              {locale === "ar"
                ? "أرسل تفاصيل المساحة والموقع عبر واتساب للحصول على عرض سعر مخصص."
                : "Share your project area and location on WhatsApp to receive a tailored installation quote."}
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

        {/* 9. Related Services */}
        <section className="border-t border-slate-200 bg-slate-50 py-16">
          <Container>
            <h2 className="text-2xl font-bold text-navy-900">
              {locale === "ar" ? "خدمات ذات صلة" : "Related Services"}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-gold-500/50 hover:shadow-sm"
                >
                  <h3 className="text-lg font-bold text-navy-900">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {item.shortDescription[locale]}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600">
                    <span>{locale === "ar" ? "التفاصيل" : "Learn More"}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
