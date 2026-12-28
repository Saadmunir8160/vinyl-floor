"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ImageIcon,
  Layers,
  MapPin,
  MessageCircle,
  Ruler,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { projectCategories, type ProjectItem } from "@/data/projects";

interface ProjectDetailClientProps {
  project: ProjectItem;
}

export function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const { locale, toggleLocale } = useLocale();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-navy-950 py-16 text-white sm:py-24">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                {
                  label: locale === "ar" ? "المشاريع" : "Projects",
                  href: "/projects",
                },
                { label: project.title[locale] },
              ]}
              className="mb-6"
            />

            <div className="max-w-3xl">
              <span className="inline-block rounded-full border border-gold-400/40 bg-gold-500/15 px-3.5 py-1 text-xs font-semibold text-gold-400">
                {locale === "ar" ? "نموذج عرض تجريبي" : "Demo Sample Project"}
              </span>

              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                {project.title[locale]}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-4 w-4 text-gold-400"
                    aria-hidden="true"
                  />
                  <span>{project.city[locale]}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers
                    className="h-4 w-4 text-gold-400"
                    aria-hidden="true"
                  />
                  <span>{project.installationType[locale]}</span>
                </span>
                {project.area && (
                  <span className="inline-flex items-center gap-1.5">
                    <Ruler
                      className="h-4 w-4 text-gold-400"
                      aria-hidden="true"
                    />
                    <span>{project.area[locale]}</span>
                  </span>
                )}
              </div>
            </div>
          </Container>
        </section>

        {/* Details & Before/After */}
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold text-navy-900">
                  {locale === "ar" ? "وصف المشروع" : "Project Description"}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {project.description[locale]}
                </p>

                <div className="mt-8">
                  <h3 className="text-lg font-bold text-navy-900">
                    {locale === "ar" ? "تفاصيل الإنجاز" : "Completion Details"}
                  </h3>
                  <div className="mt-3 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-slate-700">
                      {project.completionDetails[locale]}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {project.categories.map((catId) => {
                    const cat = projectCategories.find((c) => c.id === catId);
                    if (!cat) return null;
                    return (
                      <span
                        key={catId}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-navy-900"
                      >
                        {cat.label[locale]}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Before & After Placeholders */}
              <div className="space-y-6 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <div className="flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900 p-6 text-center text-white">
                    <ImageIcon
                      className="mb-2 h-8 w-8 text-slate-300"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-slate-200">
                      {project.beforeLabel[locale]}
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <div className="flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 p-6 text-center text-white">
                    <ImageIcon
                      className="mb-2 h-8 w-8 text-gold-400"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-semibold text-gold-400">
                      {project.afterLabel[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-slate-200 pt-8">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600"
              >
                <ArrowLeft
                  className="h-4 w-4 rtl:rotate-180"
                  aria-hidden="true"
                />
                <span>
                  {locale === "ar"
                    ? "العودة إلى جميع المشاريع"
                    : "Back to All Projects"}
                </span>
              </Link>
            </div>
          </Container>
        </section>

        {/* CTA */}
        <section className="bg-navy-900 py-16 text-white">
          <Container className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {locale === "ar"
                ? "هل تحتاج إلى تركيب مماثل لمشروعك؟"
                : "Need a Similar Installation for Your Project?"}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              {locale === "ar"
                ? "تواصل معنا عبر واتساب لمشاركة تفاصيل المساحة والموقع."
                : "Contact us on WhatsApp to share your project area and location."}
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
                <span>
                  {locale === "ar" ? "تواصل عبر واتساب" : "WhatsApp Us"}
                </span>
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
