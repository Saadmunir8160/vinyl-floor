"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectScaleSection } from "@/components/sections/ProjectScaleSection";
import { ServiceCoverageSection } from "@/components/sections/ServiceCoverageSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export default function HomePage() {
  const { locale, toggleLocale } = useLocale();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        <HeroSection locale={locale} />
        <TrustSection locale={locale} />
        <ServicesSection locale={locale} />
        <WhyChooseUsSection locale={locale} />
        <FeaturedProjectsSection locale={locale} />
        <ProjectScaleSection locale={locale} />
        <ServiceCoverageSection locale={locale} />
        <FinalCtaSection locale={locale} />
      </main>

      <Footer locale={locale} />
    </div>
  );
}
