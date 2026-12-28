import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Grid2x2,
  Layers,
  LayoutGrid,
  Shield,
  Sparkles,
  SquareStack,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesHeading, servicesList } from "@/data/homepage";
import { servicesData } from "@/data/services";
import type { Locale } from "@/types";

interface ServicesSectionProps {
  locale: Locale;
}

const serviceIcons = [
  Layers,
  LayoutGrid,
  Grid2x2,
  Shield,
  SquareStack,
  Sparkles,
  CheckCircle2,
];

export function ServicesSection({ locale }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-slate-50 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={servicesHeading.eyebrow[locale]}
          title={servicesHeading.title[locale]}
          description={servicesHeading.description[locale]}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service, idx) => {
            const Icon = serviceIcons[idx % serviceIcons.length];
            const slug = servicesData[idx]?.slug ?? "";
            return (
              <Link
                key={service.id}
                href={`/services/${slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/50 hover:shadow-md"
              >
                <div>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900/5 text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900">
                    {service.title[locale]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description[locale]}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-600">
                  <span>{locale === "ar" ? "تفاصيل الخدمة" : "View Details"}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
