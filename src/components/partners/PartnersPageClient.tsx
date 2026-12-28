"use client";

import { useState, type FormEvent } from "react";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Handshake,
  MessageCircle,
  Send,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import {
  partnerAudiences,
  partnerBenefits,
  partnerBenefitsHeading,
  partnersCta,
  partnershipSteps,
  partnershipStepsHeading,
  partnersHero,
  whoCanPartnerHeading,
} from "@/data/partners";

interface PartnerFormState {
  businessName: string;
  contactPerson: string;
  whatsappNumber: string;
  city: string;
  businessType: string;
  projectRequirements: string;
  additionalMessage: string;
}

const initialFormState: PartnerFormState = {
  businessName: "",
  contactPerson: "",
  whatsappNumber: "",
  city: "",
  businessType: "",
  projectRequirements: "",
  additionalMessage: "",
};

export function PartnersPageClient() {
  const { locale, toggleLocale } = useLocale();
  const [formData, setFormData] = useState<PartnerFormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact_person: formData.contactPerson,
          company_name: formData.businessName,
          whatsapp_number: formData.whatsappNumber,
          city: formData.city,
          business_type: formData.businessType,
          message: [
            formData.projectRequirements,
            formData.additionalMessage,
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit partner inquiry.");
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Failed to submit partner inquiry."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        {/* 1. Hero */}
        <section className="bg-navy-950 py-16 text-white sm:py-24">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                { label: locale === "ar" ? "الشركاء" : "Partners" },
              ]}
              className="mb-6"
            />

            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold text-gold-400">
                <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{partnersHero.eyebrow[locale]}</span>
              </span>

              <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl lg:leading-[1.15]">
                {partnersHero.title[locale]}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                {partnersHero.subtitle[locale]}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href="#partner-form" variant="secondary" size="lg">
                  <span>{partnersHero.primaryCta[locale]}</span>
                </Button>

                <Button
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  className="border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/15"
                >
                  <MessageCircle
                    className="h-5 w-5 text-gold-400"
                    aria-hidden="true"
                  />
                  <span>{partnersHero.whatsappCta[locale]}</span>
                </Button>
              </div>
            </div>
          </Container>
        </section>

        {/* 2. Partner Benefits */}
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow={partnerBenefitsHeading.eyebrow[locale]}
              title={partnerBenefitsHeading.title[locale]}
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partnerBenefits.map((benefit) => (
                <div
                  key={benefit.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 transition-all hover:border-gold-500/40 hover:bg-white hover:shadow-sm"
                >
                  <CheckCircle2
                    className="mb-4 h-6 w-6 text-gold-600"
                    aria-hidden="true"
                  />
                  <h2 className="text-lg font-bold text-navy-900">
                    {benefit.title[locale]}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {benefit.description[locale]}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 3. How Partnership Works */}
        <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow={partnershipStepsHeading.eyebrow[locale]}
              title={partnershipStepsHeading.title[locale]}
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partnershipSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-sm font-bold text-gold-400">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-navy-900">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description[locale]}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 4. Who Can Partner */}
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <SectionHeading
              eyebrow={whoCanPartnerHeading.eyebrow[locale]}
              title={whoCanPartnerHeading.title[locale]}
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {partnerAudiences.map((audience) => (
                <div
                  key={audience.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:border-gold-500/40"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                    {audience.id === "shops" || audience.id === "showrooms" ? (
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-base font-bold text-navy-900">
                    {audience.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {audience.description[locale]}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. Partner Inquiry Form */}
        <section
          id="partner-form"
          className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
        >
          <Container>
            <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
              <SectionHeading
                eyebrow={locale === "ar" ? "نموذج الشراكة" : "Partner Inquiry"}
                title={
                  locale === "ar"
                    ? "تواصل معنا للتعاون في التركيب"
                    : "Request Installation Support"
                }
                description={
                  locale === "ar"
                    ? "أدخل بيانات شركتك وسنتواصل معك لمناقشة تفاصيل المشاريع المتاحة."
                    : "Share your business details and upcoming project requirements. Our team will follow up directly."
                }
              />

              {submitted ? (
                <div className="mt-8 rounded-xl border border-gold-500/40 bg-gold-100/60 p-6 text-navy-900">
                  <p className="font-bold">
                    {locale === "ar"
                      ? "تم استلام بياناتك بنجاح"
                      : "Inquiry Details Ready"}
                  </p>
                  <p className="mt-2 text-sm text-slate-700">
                    {locale === "ar"
                      ? "شكراً لتواصلك معنا. يمكنك أيضاً مراسلتنا مباشرة عبر واتساب لتسريع التنسيق."
                      : "Thank you for your interest. For immediate coordination, you can also reach us directly on WhatsApp."}
                  </p>
                  <div className="mt-4">
                    <Button
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-gold-400"
                        aria-hidden="true"
                      />
                      <span>{partnersHero.whatsappCta[locale]}</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "اسم الشركة / المتجر" : "Business Name"}
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        required
                        value={formData.businessName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            businessName: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contactPerson"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "اسم المسؤول" : "Contact Person"}
                      </label>
                      <input
                        id="contactPerson"
                        type="text"
                        required
                        value={formData.contactPerson}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            contactPerson: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="whatsappNumber"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "رقم الواتساب" : "WhatsApp Number"}
                      </label>
                      <input
                        id="whatsappNumber"
                        type="tel"
                        required
                        dir="ltr"
                        placeholder="+966 5X XXX XXXX"
                        value={formData.whatsappNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            whatsappNumber: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "المدينة" : "City"}
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      {locale === "ar" ? "نوع النشاط" : "Business Type"}
                    </label>
                    <select
                      id="businessType"
                      required
                      value={formData.businessType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          businessType: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                    >
                      <option value="">
                        {locale === "ar"
                          ? "اختر نوع النشاط"
                          : "Select business type"}
                      </option>
                      {partnerAudiences.map((aud) => (
                        <option key={aud.id} value={aud.id}>
                          {aud.title[locale]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectRequirements"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      {locale === "ar"
                        ? "متطلبات المشروع"
                        : "Project Requirements"}
                    </label>
                    <input
                      id="projectRequirements"
                      type="text"
                      required
                      placeholder={
                        locale === "ar"
                          ? "مثال: تركيب فينيل أو LVT، المساحة التقريبية"
                          : "e.g., Vinyl / LVT installation, approximate area"
                      }
                      value={formData.projectRequirements}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectRequirements: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="additionalMessage"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      {locale === "ar"
                        ? "رسالة إضافية"
                        : "Additional Message"}
                    </label>
                    <textarea
                      id="additionalMessage"
                      rows={4}
                      value={formData.additionalMessage}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          additionalMessage: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    <span>
                      {isSubmitting
                        ? locale === "ar"
                          ? "جاري الإرسال..."
                          : "Submitting..."
                        : locale === "ar"
                          ? "إرسال الطلب"
                          : "Submit Partner Inquiry"}
                    </span>
                  </Button>
                  {errorMsg && (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>
          </Container>
        </section>

        {/* 6. Final CTA + 7. WhatsApp */}
        <section className="bg-navy-900 py-16 text-white sm:py-20">
          <Container className="text-center">
            <h2 className="text-2xl font-bold sm:text-4xl">
              {partnersCta.title[locale]}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
              {partnersCta.subtitle[locale]}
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
                <span>{partnersCta.button[locale]}</span>
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
