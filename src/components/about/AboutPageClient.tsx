"use client";

import { MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { ProjectScaleSection } from "@/components/sections/ProjectScaleSection";
import { ServiceCoverageSection } from "@/components/sections/ServiceCoverageSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function AboutPageClient() {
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
                { label: locale === "ar" ? "من نحن" : "About Us" },
              ]}
              className="mb-6"
            />
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
              {locale === "ar"
                ? "عن منير أحمد لتركيب الأرضيات"
                : "About MunirAhmed Flooring Installation"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {locale === "ar"
                ? "نحن فريق متخصص في تركيب الأرضيات مقره جدة ونخدم جميع مناطق المملكة العربية السعودية. نركز حصرياً على جودة التركيب للمشاريع السكنية والتجارية والصناعية."
                : "Based in Jeddah and serving all of Saudi Arabia, MunirAhmed is dedicated exclusively to professional flooring installation for residential, commercial, and industrial projects."}
            </p>
          </Container>
        </section>

        <WhyChooseUsSection locale={locale} />
        <ProjectScaleSection locale={locale} />
        <ServiceCoverageSection locale={locale} />

        {/* CTA */}
        <section className="bg-navy-900 py-16 text-white">
          <Container className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {locale === "ar"
                ? "هل تبحث عن فريق تركيب موثوق؟"
                : "Looking for a Reliable Flooring Installation Team?"}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              {locale === "ar"
                ? "تواصل معنا عبر واتساب لمناقشة تفاصيل مشروعك."
                : "Contact us on WhatsApp to discuss your project requirements."}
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
