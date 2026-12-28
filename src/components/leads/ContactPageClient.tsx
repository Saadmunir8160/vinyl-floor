"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function ContactPageClient() {
  const { locale, toggleLocale } = useLocale();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(
        locale === "ar"
          ? "يرجى تعبئة الاسم ورقم التواصل والرسالة."
          : "Please enter your name, phone number, and message."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: name,
          whatsapp_number: phone,
          subject: city ? `Inquiry from ${city}` : "Website Contact Inquiry",
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      const text = [
        "Hello MunirAhmed Flooring Installation,",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `City: ${city || "-"}`,
        `Message: ${message}`,
      ].join("\n");

      setReadyUrl(buildWhatsAppUrl(siteConfig.contact.whatsappNumber, text));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to send contact message."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        <section className="bg-navy-950 py-14 text-white sm:py-20">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                { label: locale === "ar" ? "تواصل معنا" : "Contact" },
              ]}
              className="mb-6"
            />
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
              {locale === "ar"
                ? "تواصل مع منير أحمد لتركيب الأرضيات"
                : "Contact MunirAhmed Flooring Installation"}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-300">
              {locale === "ar"
                ? "نخدم جدة وجميع مناطق المملكة العربية السعودية."
                : "Based in Jeddah, serving residential, commercial, and industrial sites across Saudi Arabia."}
            </p>
          </Container>
        </section>

        <section className="bg-slate-50 py-14 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Contact Details */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-7">
                  <h2 className="text-lg font-bold text-navy-900">
                    {locale === "ar" ? "معلومات التواصل" : "Direct Contact"}
                  </h2>
                  <ul className="mt-5 space-y-4 text-sm text-slate-700">
                    <li className="flex items-center gap-3">
                      <Phone
                        className="h-5 w-5 text-gold-600"
                        aria-hidden="true"
                      />
                      <span dir="ltr">{siteConfig.contact.whatsappDisplay}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-5 w-5 shrink-0 text-gold-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-navy-900">
                          {siteConfig.contact.primaryLocation[locale]}
                        </p>
                        <p className="text-slate-600">
                          {siteConfig.contact.serviceCoverage[locale]}
                        </p>
                      </div>
                    </li>
                  </ul>

                  <div className="mt-6">
                    <Button
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                      className="w-full"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-gold-400"
                        aria-hidden="true"
                      />
                      <span>
                        {locale === "ar" ? "تواصل عبر واتساب" : "WhatsApp Us"}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Contact Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9">
                  <h2 className="text-xl font-bold text-navy-900">
                    {locale === "ar" ? "أرسل استفسارك" : "Send an Inquiry"}
                  </h2>

                  {error && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </div>
                  )}

                  {readyUrl ? (
                    <div className="mt-6 space-y-4 rounded-xl border border-gold-500/40 bg-gold-100/50 p-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 text-gold-600"
                          aria-hidden="true"
                        />
                        <p className="text-sm text-navy-900">
                          {locale === "ar"
                            ? "سيتم ربط الإرسال الآلي لاحقاً. يمكنك إرسال رسالتك مباشرة عبر واتساب الآن."
                            : "Backend submission will be integrated later. You can send your message directly via WhatsApp now."}
                        </p>
                      </div>
                      <Button
                        href={readyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="md"
                      >
                        <MessageCircle
                          className="h-4 w-4 text-gold-400"
                          aria-hidden="true"
                        />
                        <span>
                          {locale === "ar"
                            ? "إرسال عبر واتساب"
                            : "Send via WhatsApp"}
                        </span>
                      </Button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      className="mt-6 space-y-4"
                      noValidate
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contactName"
                            className="block text-sm font-semibold text-navy-900"
                          >
                            {locale === "ar" ? "الاسم *" : "Name *"}
                          </label>
                          <input
                            id="contactName"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contactPhone"
                            className="block text-sm font-semibold text-navy-900"
                          >
                            {locale === "ar"
                              ? "رقم الجوال / الواتساب *"
                              : "Phone / WhatsApp *"}
                          </label>
                          <input
                            id="contactPhone"
                            type="tel"
                            required
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contactCity"
                          className="block text-sm font-semibold text-navy-900"
                        >
                          {locale === "ar" ? "المدينة" : "City"}
                        </label>
                        <input
                          id="contactCity"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contactMessage"
                          className="block text-sm font-semibold text-navy-900"
                        >
                          {locale === "ar" ? "الرسالة *" : "Message *"}
                        </label>
                        <textarea
                          id="contactMessage"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={isSubmitting}
                      >
                        <Send
                          className="h-4 w-4 text-gold-400"
                          aria-hidden="true"
                        />
                        <span>
                          {isSubmitting
                            ? locale === "ar"
                              ? "جاري الإرسال..."
                              : "Sending..."
                            : locale === "ar"
                              ? "إرسال الرسالة"
                              : "Send Message"}
                        </span>
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
