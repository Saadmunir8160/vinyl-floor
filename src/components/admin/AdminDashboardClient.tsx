"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  FileText,
  LogOut,
  MessageCircle,
  Paperclip,
  Search,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/utils";
import {
  CONTACT_STATUSES,
  PARTNER_STATUSES,
  QUOTE_STATUSES,
} from "@/lib/validations";

export interface QuoteRow {
  id: string;
  full_name: string;
  company_name: string | null;
  whatsapp_number: string;
  email: string | null;
  city: string;
  service_type: string;
  project_area_sqm: string;
  project_location: string | null;
  expected_start_date: string | null;
  project_description: string | null;
  attachment_urls: string[];
  status: string;
  created_at: string;
}

export interface PartnerRow {
  id: string;
  contact_person: string;
  company_name: string;
  whatsapp_number: string;
  email: string | null;
  city: string;
  business_type: string;
  message: string | null;
  status: string;
  created_at: string;
}

export interface ContactRow {
  id: string;
  full_name: string;
  email: string | null;
  whatsapp_number: string;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface AdminDashboardClientProps {
  adminName: string;
  initialQuotes: QuoteRow[];
  initialPartners: PartnerRow[];
  initialContacts: ContactRow[];
}

type AdminTab = "overview" | "quotes" | "partners" | "contacts";

export function AdminDashboardClient({
  adminName,
  initialQuotes,
  initialPartners,
  initialContacts,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [quotes, setQuotes] = useState<QuoteRow[]>(initialQuotes);
  const [partners, setPartners] = useState<PartnerRow[]>(initialPartners);
  const [contacts, setContacts] = useState<ContactRow[]>(initialContacts);

  // Filters
  const [quoteSearch, setQuoteSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [partnerSearch, setPartnerSearch] = useState("");
  const [contactSearch, setContactSearch] = useState("");
  const [selectedQuote, setSelectedQuote] = useState<QuoteRow | null>(null);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const updateQuoteStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/quotes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
      if (selectedQuote?.id === id) {
        setSelectedQuote({ ...selectedQuote, status });
      }
    }
  };

  const updatePartnerStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/partners/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setPartners((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status } : p))
      );
    }
  };

  const updateContactStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/contact/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status } : c))
      );
    }
  };

  const openAttachment = async (path: string) => {
    const res = await fetch("/api/admin/attachments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path }),
    });
    const data = await res.json();
    if (res.ok && data.signedUrl) {
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const term = quoteSearch.toLowerCase();
    const matchesSearch =
      !term ||
      q.full_name.toLowerCase().includes(term) ||
      (q.company_name?.toLowerCase().includes(term) ?? false) ||
      q.whatsapp_number.toLowerCase().includes(term);
    const matchesCity = !cityFilter || q.city === cityFilter;
    const matchesService = !serviceFilter || q.service_type === serviceFilter;
    const matchesSize = !sizeFilter || q.project_area_sqm === sizeFilter;
    return matchesSearch && matchesCity && matchesService && matchesSize;
  });

  const filteredPartners = partners.filter((p) => {
    const term = partnerSearch.toLowerCase();
    return (
      !term ||
      p.company_name.toLowerCase().includes(term) ||
      p.contact_person.toLowerCase().includes(term)
    );
  });

  const filteredContacts = contacts.filter((c) => {
    const term = contactSearch.toLowerCase();
    return (
      !term ||
      c.full_name.toLowerCase().includes(term) ||
      c.message.toLowerCase().includes(term)
    );
  });

  const newQuotesCount = quotes.filter((q) => q.status === "New").length;

  const exportQuotesCsv = () => {
    const headers = [
      "Full Name",
      "Company",
      "WhatsApp",
      "Email",
      "City",
      "Service",
      "Area",
      "Status",
      "Created At",
    ];
    const rows = filteredQuotes.map((q) => [
      q.full_name,
      q.company_name || "",
      q.whatsapp_number,
      q.email || "",
      q.city,
      q.service_type,
      q.project_area_sqm,
      q.status,
      q.created_at,
    ]);
    const csv = [headers, ...rows]
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quote-requests-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-navy-950 text-white">
        <Container className="flex h-16 items-center justify-between">
          <div>
            <p className="text-sm font-bold text-gold-400">
              MunirAhmed Admin Dashboard
            </p>
            <p className="text-xs text-slate-300">Signed in as {adminName}</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Logout</span>
          </Button>
        </Container>
      </header>

      <Container className="py-8">
        {/* Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {(
            [
              ["overview", "Overview"],
              ["quotes", `Quote Requests (${quotes.length})`],
              ["partners", `Partner Inquiries (${partners.length})`],
              ["contacts", `Contact Messages (${contacts.length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold cursor-pointer ${
                tab === key
                  ? "bg-navy-900 text-gold-400"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Total Quote Requests
                </p>
                <p className="mt-2 text-3xl font-bold text-navy-900">
                  {quotes.length}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  New Quote Requests
                </p>
                <p className="mt-2 text-3xl font-bold text-gold-600">
                  {newQuotesCount}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Partner Inquiries
                </p>
                <p className="mt-2 text-3xl font-bold text-navy-900">
                  {partners.length}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Contact Messages
                </p>
                <p className="mt-2 text-3xl font-bold text-navy-900">
                  {contacts.length}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-navy-900">
                Recently Received Quote Leads
              </h2>
              <div className="mt-4 space-y-3">
                {quotes.slice(0, 5).map((q) => (
                  <div
                    key={q.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4 text-sm"
                  >
                    <div>
                      <p className="font-bold text-navy-900">{q.full_name}</p>
                      <p className="text-xs text-slate-600">
                        {q.city} • {q.service_type} • {q.project_area_sqm}
                      </p>
                    </div>
                    <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-400">
                      {q.status}
                    </span>
                  </div>
                ))}
                {quotes.length === 0 && (
                  <p className="text-sm text-slate-500">No leads yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Quote Management */}
        {tab === "quotes" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-600">
                Showing {filteredQuotes.length} quote requests
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={exportQuotesCsv}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Export CSV</span>
              </Button>
            </div>

            <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
              <div className="relative">
                <Search className="absolute start-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search name, company, WhatsApp..."
                  value={quoteSearch}
                  onChange={(e) => setQuoteSearch(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 py-2 ps-9 pe-3 text-sm"
                />
              </div>
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">All Cities</option>
                {[...new Set(quotes.map((q) => q.city))].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">All Services</option>
                {[...new Set(quotes.map((q) => q.service_type))].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">All Sizes</option>
                {[...new Set(quotes.map((q) => q.project_area_sqm))].map(
                  (sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="space-y-4">
              {filteredQuotes.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-bold text-navy-900">
                        {q.full_name}{" "}
                        {q.company_name ? `(${q.company_name})` : ""}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {q.city} • {q.service_type} • {q.project_area_sqm}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        WhatsApp: {q.whatsapp_number}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={q.status}
                        onChange={(e) =>
                          updateQuoteStatus(q.id, e.target.value)
                        }
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                      >
                        {QUOTE_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <a
                        href={buildWhatsAppUrl(q.whatsapp_number)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-gold-400"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          setSelectedQuote(
                            selectedQuote?.id === q.id ? null : q
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>

                  {selectedQuote?.id === q.id && (
                    <div className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-700 space-y-2">
                      <p>
                        <strong>Location:</strong> {q.project_location || "-"}
                      </p>
                      <p>
                        <strong>Expected Start:</strong>{" "}
                        {q.expected_start_date || "-"}
                      </p>
                      <p>
                        <strong>Description:</strong>{" "}
                        {q.project_description || "-"}
                      </p>
                      {q.attachment_urls?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {q.attachment_urls.map((path, idx) => (
                            <button
                              key={path}
                              type="button"
                              onClick={() => openAttachment(path)}
                              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-navy-900 hover:bg-slate-100 cursor-pointer"
                            >
                              <Paperclip className="h-3.5 w-3.5 text-gold-600" />
                              <span>Attachment {idx + 1}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Partner Management */}
        {tab === "partners" && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <input
                type="text"
                placeholder="Search partner companies or contacts..."
                value={partnerSearch}
                onChange={(e) => setPartnerSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm"
              />
            </div>

            <div className="space-y-4">
              {filteredPartners.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <h3 className="text-base font-bold text-navy-900">
                      {p.company_name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      {p.contact_person} • {p.business_type} • {p.city}
                    </p>
                    {p.message && (
                      <p className="mt-2 text-sm text-slate-700">{p.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        updatePartnerStatus(p.id, e.target.value)
                      }
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                    >
                      {PARTNER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <a
                      href={buildWhatsAppUrl(p.whatsapp_number)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-gold-400"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact Messages */}
        {tab === "contacts" && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <input
                type="text"
                placeholder="Search contact messages..."
                value={contactSearch}
                onChange={(e) => setContactSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm"
              />
            </div>

            <div className="space-y-4">
              {filteredContacts.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <h3 className="text-base font-bold text-navy-900">
                      {c.full_name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      WhatsApp: {c.whatsapp_number}
                    </p>
                    <p className="mt-2 text-sm text-slate-700">{c.message}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={c.status}
                      onChange={(e) =>
                        updateContactStatus(c.id, e.target.value)
                      }
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                    >
                      {CONTACT_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <a
                      href={buildWhatsAppUrl(c.whatsapp_number)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-gold-400"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
