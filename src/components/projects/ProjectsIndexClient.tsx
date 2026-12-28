"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Expand,
  ImageIcon,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  demoProjects,
  projectCategories,
  type ProjectCategoryId,
  type ProjectItem,
} from "@/data/projects";

export function ProjectsIndexClient() {
  const { locale, toggleLocale } = useLocale();
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryId>("all");
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "all"
      ? demoProjects
      : demoProjects.filter((p) => p.categories.includes(activeCategory));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxProject(null);
      }
    };
    if (lightboxProject) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxProject]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        {/* 1. Portfolio Hero */}
        <section className="bg-navy-950 py-16 text-white sm:py-24">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                { label: locale === "ar" ? "المشاريع" : "Projects" },
              ]}
              className="mb-6"
            />
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
              {locale === "ar"
                ? "معرض أعمال تركيب الأرضيات"
                : "Flooring Installation Portfolio"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {locale === "ar"
                ? "نماذج عرض توضيحية لمختلف فئات تركيب الأرضيات السكنية والتجارية والصناعية (سيتم استبدالها بصور المشاريع الفعلية)."
                : "Sample portfolio entries demonstrating our installation categories across residential, commercial, and industrial spaces (clearly marked as demo content until real project photos are added)."}
            </p>
          </Container>
        </section>

        {/* 2. Category Filters + 3. Project Gallery */}
        <section className="bg-slate-50 py-16 sm:py-20">
          <Container>
            {/* Filter Buttons */}
            <div
              role="tablist"
              aria-label={
                locale === "ar" ? "تصفية المشاريع" : "Filter projects by category"
              }
              className="flex flex-wrap gap-2.5"
            >
              {projectCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                      isActive
                        ? "bg-navy-900 text-gold-400 shadow-xs"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-navy-900/30 hover:text-navy-900"
                    }`}
                  >
                    {cat.label[locale]}
                  </button>
                );
              })}
            </div>

            {/* Gallery Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Image Placeholder with Lightbox Trigger */}
                  <div className="relative flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 text-center text-white">
                    <ImageIcon
                      className="mb-2 h-8 w-8 text-gold-400/80"
                      aria-hidden="true"
                    />
                    <span className="rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-400">
                      {locale === "ar" ? "نموذج عرض تجريبي" : "Demo Sample"}
                    </span>

                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={
                        locale === "ar"
                          ? `تكبير صورة ${project.title.ar}`
                          : `Open lightbox for ${project.title.en}`
                      }
                      className="absolute end-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white opacity-90 backdrop-blur-sm transition-all hover:bg-white/20 cursor-pointer"
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.categories.map((catId) => {
                          const cat = projectCategories.find(
                            (c) => c.id === catId
                          );
                          if (!cat) return null;
                          return (
                            <span
                              key={catId}
                              className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-navy-900"
                            >
                              {cat.label[locale]}
                            </span>
                          );
                        })}
                      </div>

                      <h2 className="mt-3 text-lg font-bold text-navy-900">
                        {project.title[locale]}
                      </h2>

                      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <MapPin
                          className="h-3.5 w-3.5 text-gold-600"
                          aria-hidden="true"
                        />
                        <span>{project.city[locale]}</span>
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 hover:text-gold-500"
                      >
                        <span>
                          {locale === "ar"
                            ? "عرض تفاصيل المشروع"
                            : "View Project Details"}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. Project Inquiry CTA + 6. WhatsApp */}
        <section className="bg-navy-900 py-16 text-white">
          <Container className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {locale === "ar"
                ? "هل لديك مشروع تركيب أرضيات قادم؟"
                : "Have an Upcoming Flooring Installation Project?"}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
              {locale === "ar"
                ? "تواصل معنا عبر واتساب لمناقشة متطلبات موقعك والحصول على عرض سعر مخصص."
                : "Contact us on WhatsApp to discuss your site requirements and request a project quote."}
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

      {/* Accessible Lightbox */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title[locale]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-navy-900 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxProject(null)}
              aria-label={locale === "ar" ? "إغلاق" : "Close lightbox"}
              className="absolute end-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950 p-8 text-center">
              <ImageIcon
                className="mb-3 h-12 w-12 text-gold-400"
                aria-hidden="true"
              />
              <span className="rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-400">
                {locale === "ar" ? "نموذج عرض تجريبي" : "Demo Sample"}
              </span>
              <p className="mt-3 text-sm text-slate-300">
                {lightboxProject.afterLabel[locale]}
              </p>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold">
                {lightboxProject.title[locale]}
              </h3>
              <p className="mt-1 text-sm text-gold-400">
                {lightboxProject.city[locale]} •{" "}
                {lightboxProject.installationType[locale]}
              </p>
              <p className="mt-3 text-sm text-slate-300">
                {lightboxProject.description[locale]}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer locale={locale} />
    </div>
  );
}
