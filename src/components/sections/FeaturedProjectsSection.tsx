import { ImageIcon, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectPlaceholders, projectsHeading } from "@/data/homepage";
import type { Locale } from "@/types";

interface FeaturedProjectsSectionProps {
  locale: Locale;
}

export function FeaturedProjectsSection({
  locale,
}: FeaturedProjectsSectionProps) {
  return (
    <section id="projects" className="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={projectsHeading.eyebrow[locale]}
          title={projectsHeading.title[locale]}
          description={projectsHeading.description[locale]}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projectPlaceholders.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:shadow-md"
            >
              {/* Clearly marked demo placeholder */}
              <div className="relative flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 text-center text-white">
                <ImageIcon
                  className="mb-3 h-8 w-8 text-gold-400/80"
                  aria-hidden="true"
                />
                <span className="rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-gold-400">
                  {project.category[locale]}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-base font-bold text-navy-900">
                  {project.title[locale]}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                  <span>{project.location[locale]}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
