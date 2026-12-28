import { Globe, MapPin, MessageCircle, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesList } from "@/data/homepage";
import type { Locale } from "@/types";
import { Container } from "./Container";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-200">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-800 text-sm font-bold tracking-wider text-gold-400">
                MA
              </span>
              <div>
                <p className="text-lg font-bold text-white">
                  {siteConfig.brand[locale]}
                </p>
                <p className="text-xs uppercase tracking-widest text-gold-400">
                  {locale === "ar" ? "تركيب الأرضيات" : "Flooring Installation"}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {siteConfig.footer.summary[locale]}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-gold-400 transition-colors hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#home"
                aria-label="Website"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Contact"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              {siteConfig.footer.quickLinksTitle[locale]}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              {locale === "ar" ? "الخدمات" : "Services"}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {servicesList.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Coverage */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              {siteConfig.footer.contactTitle[locale]}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span dir="ltr">{siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <div>
                  <p>{siteConfig.contact.primaryLocation[locale]}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {siteConfig.contact.serviceCoverage[locale]}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex sm:items-center sm:justify-between sm:text-start">
          <p>
            © {year} {siteConfig.footer.copyright[locale]}
          </p>
          <p className="mt-2 sm:mt-0">
            {siteConfig.contact.serviceCoverage[locale]}
          </p>
        </div>
      </Container>
    </footer>
  );
}
