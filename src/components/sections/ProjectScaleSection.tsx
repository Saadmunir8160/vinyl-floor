import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectScaleContent } from "@/data/homepage";
import type { Locale } from "@/types";

interface ProjectScaleSectionProps {
  locale: Locale;
}

export function ProjectScaleSection({ locale }: ProjectScaleSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={projectScaleContent.eyebrow[locale]}
              title={projectScaleContent.title[locale]}
              description={projectScaleContent.description[locale]}
            />
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-8">
              <ul className="space-y-4">
                {projectScaleContent.points.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-400">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium leading-relaxed text-navy-900">
                      {point[locale]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
