"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useLocale } from "@/components/providers/LocaleProvider";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import {
  buildQuoteWhatsAppUrl,
  collectLeadTracking,
  projectSizeOptions,
  projectTypeOptions,
} from "@/data/lead-generation";
import { pricingNote, servicesData } from "@/data/services";

interface QuoteFormState {
  fullName: string;
  companyName: string;
  whatsappNumber: string;
  email: string;
  city: string;
  projectType: string;
  flooringService: string;
  projectAreaOption: string;
  customArea: string;
  projectLocation: string;
  expectedStartDate: string;
  projectDescription: string;
}

const initialQuoteState: QuoteFormState = {
  fullName: "",
  companyName: "",
  whatsappNumber: "",
  email: "",
  city: "",
  projectType: "",
  flooringService: "",
  projectAreaOption: "",
  customArea: "",
  projectLocation: "",
  expectedStartDate: "",
  projectDescription: "",
};

interface PreviewImage {
  file: File;
  name: string;
  url: string;
  isPdf: boolean;
}

export function RequestQuoteClient() {
  const { locale, toggleLocale } = useLocale();
  const [form, setForm] = useState<QuoteFormState>(initialQuoteState);
  const [images, setImages] = useState<PreviewImage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedPayload, setPreparedPayload] = useState<{
    whatsappUrl: string;
    trackingSummary: string;
  } | null>(null);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const maxBytes = 10 * 1024 * 1024;
    const allowed = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];
    const validFiles = Array.from(files).filter(
      (file) => allowed.includes(file.type) && file.size <= maxBytes
    );
    if (validFiles.length < files.length) {
      setErrorMsg(
        locale === "ar"
          ? "تم تجاهل بعض الملفات: يُسمح فقط بـ JPG, JPEG, PNG, WEBP, PDF بحجم أقصى 10 ميجابايت."
          : "Some files were skipped: only JPG, JPEG, PNG, WEBP, or PDF files up to 10 MB are allowed."
      );
    }
    const nextPreviews: PreviewImage[] = validFiles.map((file) => ({
      file,
      name: file.name,
      url: URL.createObjectURL(file),
      isPdf: file.type === "application/pdf",
    }));
    setImages((prev) => [...prev, ...nextPreviews]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const resolvedArea =
    form.projectAreaOption === "custom"
      ? `${form.customArea} m²`
      : projectSizeOptions.find((o) => o.id === form.projectAreaOption)?.label[
          locale
        ] ?? "";

  const resolvedService =
    servicesData.find((s) => s.slug === form.flooringService)?.title[locale] ??
    form.flooringService;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !form.fullName.trim() ||
      !form.whatsappNumber.trim() ||
      !form.city.trim() ||
      !form.projectType ||
      !form.flooringService ||
      !form.projectAreaOption
    ) {
      setErrorMsg(
        locale === "ar"
          ? "يرجى تعبئة جميع الحقول المطلوبة."
          : "Please complete all required fields."
      );
      return;
    }

    if (form.projectAreaOption === "custom" && !form.customArea.trim()) {
      setErrorMsg(
        locale === "ar"
          ? "يرجى إدخال المساحة المخصصة بالمتر المربع."
          : "Please enter your custom area in square meters."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      let attachmentUrls: string[] = [];

      if (images.length > 0) {
        const uploadData = new FormData();
        images.forEach((img) => uploadData.append("files", img.file));
        const uploadRes = await fetch("/api/uploads", {
          method: "POST",
          body: uploadData,
        });
        const uploadJson = await uploadRes.json();
        if (!uploadRes.ok) {
          throw new Error(uploadJson.error || "File upload failed.");
        }
        attachmentUrls = uploadJson.paths || [];
      }

      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.fullName,
          company_name: form.companyName,
          whatsapp_number: form.whatsappNumber,
          email: form.email,
          city: form.city,
          service_type: resolvedService,
          project_area_sqm: resolvedArea,
          project_location: form.projectLocation,
          expected_start_date: form.expectedStartDate,
          project_description: form.projectDescription,
          attachment_urls: attachmentUrls,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit quote request.");
      }

      const tracking = collectLeadTracking("/request-quote");
      const whatsappUrl = buildQuoteWhatsAppUrl({
        name: form.fullName,
        city: form.city,
        service: resolvedService,
        area: resolvedArea,
      });

      setPreparedPayload({
        whatsappUrl,
        trackingSummary: `${tracking.leadSource} • ${tracking.campaign}`,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : locale === "ar"
            ? "حدث خطأ أثناء إرسال الطلب."
            : "An error occurred while submitting your request."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-navy-950 py-14 text-white sm:py-20">
          <Container>
            <Breadcrumb
              items={[
                { label: locale === "ar" ? "الرئيسية" : "Home", href: "/" },
                {
                  label:
                    locale === "ar" ? "طلب عرض سعر" : "Request a Project Quote",
                },
              ]}
              className="mb-6"
            />
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
              {locale === "ar"
                ? "اطلب عرض سعر لتركيب الأرضيات"
                : "Request a Flooring Installation Quote"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {pricingNote[locale]}
            </p>
          </Container>
        </section>

        {/* Form Section */}
        <section className="bg-slate-50 py-14 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
              {errorMsg && (
                <div
                  role="alert"
                  className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {preparedPayload ? (
                <div className="space-y-5 rounded-xl border border-gold-500/40 bg-gold-100/50 p-6 text-navy-900">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-gold-600"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-lg font-bold">
                        {locale === "ar"
                          ? "تم تجهيز بيانات طلبك"
                          : "Your Quote Details Are Ready"}
                      </h2>
                      <p className="mt-1 text-sm text-slate-700">
                        {locale === "ar"
                          ? "ملاحظة: سيتم ربط الإرسال الآلي للخادم لاحقاً. يمكنك إرسال تفاصيل مشروعك مباشرة الآن عبر واتساب."
                          : "Note: Automated backend submission will be integrated in a future update. You can send your prefilled project details directly via WhatsApp now."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      href={preparedPayload.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="lg"
                    >
                      <MessageCircle
                        className="h-5 w-5 text-gold-400"
                        aria-hidden="true"
                      />
                      <span>
                        {locale === "ar"
                          ? "إرسال الطلب عبر واتساب"
                          : "Send Quote Request via WhatsApp"}
                      </span>
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={() => setPreparedPayload(null)}
                    >
                      {locale === "ar" ? "تعديل البيانات" : "Edit Details"}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "الاسم الكامل *" : "Full Name *"}
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="companyName"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "اسم الشركة (اختياري)"
                          : "Company Name (Optional)"}
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={(e) =>
                          setForm({ ...form, companyName: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="whatsappNumber"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "رقم الواتساب *"
                          : "WhatsApp Number *"}
                      </label>
                      <input
                        id="whatsappNumber"
                        type="tel"
                        required
                        dir="ltr"
                        placeholder="+966 5X XXX XXXX"
                        value={form.whatsappNumber}
                        onChange={(e) =>
                          setForm({ ...form, whatsappNumber: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "البريد الإلكتروني (اختياري)"
                          : "Email (Optional)"}
                      </label>
                      <input
                        id="email"
                        type="email"
                        dir="ltr"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "المدينة *" : "City *"}
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) =>
                          setForm({ ...form, city: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar" ? "نوع المشروع *" : "Project Type *"}
                      </label>
                      <select
                        id="projectType"
                        required
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({ ...form, projectType: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      >
                        <option value="">
                          {locale === "ar"
                            ? "اختر نوع المشروع"
                            : "Select project type"}
                        </option>
                        {projectTypeOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label[locale]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flooringService"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "خدمة الأرضيات *"
                          : "Flooring Service *"}
                      </label>
                      <select
                        id="flooringService"
                        required
                        value={form.flooringService}
                        onChange={(e) =>
                          setForm({ ...form, flooringService: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      >
                        <option value="">
                          {locale === "ar"
                            ? "اختر نوع التركيب"
                            : "Select flooring service"}
                        </option>
                        {servicesData.map((s) => (
                          <option key={s.slug} value={s.slug}>
                            {s.title[locale]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="projectAreaOption"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "المساحة التقريبية (م²) *"
                          : "Approximate Project Area (m²) *"}
                      </label>
                      <select
                        id="projectAreaOption"
                        required
                        value={form.projectAreaOption}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            projectAreaOption: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      >
                        <option value="">
                          {locale === "ar"
                            ? "اختر المساحة"
                            : "Select project area"}
                        </option>
                        {projectSizeOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label[locale]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {form.projectAreaOption === "custom" && (
                    <div>
                      <label
                        htmlFor="customArea"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "أدخل المساحة المخصصة (م²) *"
                          : "Enter Custom Area (m²) *"}
                      </label>
                      <input
                        id="customArea"
                        type="number"
                        min={1}
                        required
                        value={form.customArea}
                        onChange={(e) =>
                          setForm({ ...form, customArea: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="projectLocation"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "موقع المشروع (الحي / المنطقة)"
                          : "Project Location (District / Site)"}
                      </label>
                      <input
                        id="projectLocation"
                        type="text"
                        value={form.projectLocation}
                        onChange={(e) =>
                          setForm({ ...form, projectLocation: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="expectedStartDate"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        {locale === "ar"
                          ? "تاريخ البدء المتوقع"
                          : "Expected Start Date"}
                      </label>
                      <input
                        id="expectedStartDate"
                        type="date"
                        value={form.expectedStartDate}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            expectedStartDate: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectDescription"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      {locale === "ar"
                        ? "وصف المشروع"
                        : "Project Description"}
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={4}
                      value={form.projectDescription}
                      onChange={(e) =>
                        setForm({ ...form, projectDescription: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-navy-900 focus:border-navy-900 focus:outline-none focus:ring-1 focus:ring-navy-900"
                    />
                  </div>

                  {/* Frontend-only image upload preview */}
                  <div>
                    <label
                      htmlFor="projectImages"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      {locale === "ar"
                        ? "إرفاق صور الموقع (معاينة محلية فقط)"
                        : "Upload Project Images (Frontend Preview Only)"}
                    </label>
                    <label
                      htmlFor="projectImages"
                      className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm font-medium text-slate-600 transition-colors hover:border-navy-900/40 hover:bg-slate-100"
                    >
                      <ImagePlus className="h-5 w-5 text-gold-600" aria-hidden="true" />
                      <span>
                        {locale === "ar"
                          ? "اختر صوراً للمعاينة"
                          : "Select images to preview"}
                      </span>
                      <input
                        id="projectImages"
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                        multiple
                        onChange={handleImageChange}
                        className="sr-only"
                      />
                    </label>

                    {images.length > 0 && (
                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {images.map((img, idx) => (
                          <div
                            key={`${img.name}-${idx}`}
                            className="relative overflow-hidden rounded-lg border border-slate-200"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img.url}
                              alt={img.name}
                              className="h-24 w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              aria-label="Remove image"
                              className="absolute end-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy-950/80 text-white cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Send
                          className="h-4 w-4 text-gold-400"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {locale === "ar"
                          ? "تجهيز طلب عرض السعر"
                          : "Prepare Quote Request"}
                      </span>
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Container>
        </section>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
