import { MessageCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { finalCtaContent } from "@/data/homepage";
import type { Locale } from "@/types";

interface FinalCtaSectionProps {
  locale: Locale;
}

export function FinalCtaSection({ locale }: FinalCtaSectionProps) {
  return (
    <section id="contact" className="bg-navy-900 py-20 text-white sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {finalCtaContent.title[locale]}
          </h2>
          <p className="mt-4 text-lg text-gold-400 sm:text-xl">
            {finalCtaContent.subtitle[locale]}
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
              <span>{finalCtaContent.button[locale]}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
