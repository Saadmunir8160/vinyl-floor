import { Award, Layers, MapPinned, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { trustItems } from "@/data/homepage";
import type { Locale } from "@/types";

interface TrustSectionProps {
  locale: Locale;
}

const icons = [ShieldCheck, Layers, MapPinned, Award];

export function TrustSection({ locale }: TrustSectionProps) {
  return (
    <section className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-6 transition-all duration-200 hover:border-gold-500/40 hover:bg-white hover:shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-bold text-navy-900">
                  {item.title[locale]}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
