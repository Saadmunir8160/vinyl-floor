import { MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { coverageCities, coverageHeading } from "@/data/homepage";
import type { Locale } from "@/types";

interface ServiceCoverageSectionProps {
  locale: Locale;
}

export function ServiceCoverageSection({
  locale,
}: ServiceCoverageSectionProps) {
  return (
    <section id="coverage" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={coverageHeading.eyebrow[locale]}
          title={coverageHeading.title[locale]}
          description={coverageHeading.description[locale]}
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coverageCities.map((city) => (
            <div
              key={city.id}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-gold-500/50"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900">
                  {city.name[locale]}
                </h3>
                <p className="text-xs font-medium text-slate-600">
                  {city.role[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
