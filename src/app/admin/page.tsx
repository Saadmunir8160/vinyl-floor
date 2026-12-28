import { redirect } from "next/navigation";
import {
  AdminDashboardClient,
  type ContactRow,
  type PartnerRow,
  type QuoteRow,
} from "@/components/admin/AdminDashboardClient";
import { getAuthorizedAdmin } from "@/lib/auth";
import { getMssqlPool } from "@/lib/mssql";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await getAuthorizedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const pool = await getMssqlPool();

  const [quotesRes, partnersRes, contactsRes] = await Promise.all([
    pool
      .request()
      .query("SELECT * FROM dbo.quote_requests ORDER BY created_at DESC"),
    pool
      .request()
      .query("SELECT * FROM dbo.partner_inquiries ORDER BY created_at DESC"),
    pool
      .request()
      .query("SELECT * FROM dbo.contact_messages ORDER BY created_at DESC"),
  ]);

  const quotes: QuoteRow[] = quotesRes.recordset.map((row) => ({
    ...row,
    attachment_urls: row.attachment_urls
      ? (JSON.parse(row.attachment_urls) as string[])
      : [],
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  }));

  const partners: PartnerRow[] = partnersRes.recordset.map((row) => ({
    ...row,
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  }));

  const contacts: ContactRow[] = contactsRes.recordset.map((row) => ({
    ...row,
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
  }));

  return (
    <AdminDashboardClient
      adminName={admin.full_name}
      initialQuotes={quotes}
      initialPartners={partners}
      initialContacts={contacts}
    />
  );
}
