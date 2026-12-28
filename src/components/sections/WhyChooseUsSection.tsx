import { ClipboardCheck, Clock, MessageSquare, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseUsHeading, whyChooseUsItems } from "@/data/homepage";
import type { Locale } from "@/types";

interface WhyChooseUsSectionProps {
  locale: Locale;
}

const icons = [Wrench, ClipboardCheck, Clock, MessageSquare];

export function WhyChooseUsSection({ locale }: WhyChooseUsSectionProps) {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={whyChooseUsHeading.eyebrow[locale]}
          title={whyChooseUsHeading.title[locale]}
          description={whyChooseUsHeading.description[locale]}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {whyChooseUsItems.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.id}
                className="flex items-start gap-5 rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description[locale]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
