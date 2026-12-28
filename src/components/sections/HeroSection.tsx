import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { heroContent } from "@/data/homepage";
import type { Locale } from "@/types";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-950 text-white"
    >
      {/* Architectural flooring-inspired background pattern & gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,155,67,0.18),transparent_48%),linear-gradient(135deg,#071224_0%,#0b1d3a_55%,#132c54_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #d8b566 1px, transparent 1px), linear-gradient(to bottom, #d8b566 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <Container className="relative py-24 sm:py-32 lg:py-36">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-400 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{heroContent.eyebrow[locale]}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.12]">
            {heroContent.headline[locale]}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {heroContent.subtitle[locale]}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/request-quote" variant="secondary" size="lg">
              <span>{heroContent.primaryCta[locale]}</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Button>

            <Button
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
              className="border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/15"
            >
              <MessageCircle
                className="h-5 w-5 text-gold-400"
                aria-hidden="true"
              />
              <span>{heroContent.secondaryCta[locale]}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
