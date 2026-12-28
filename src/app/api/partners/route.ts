import { NextResponse } from "next/server";
import { sendAdminNotificationEmail } from "@/lib/email";
import { getMssqlPool, isMssqlConfigured, sql } from "@/lib/mssql";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { partnerInquirySchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`partners:${ip}`, 8, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  if (!isMssqlConfigured()) {
    return NextResponse.json(
      { error: "SQL Server (SSMS) database is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = partnerInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const pool = await getMssqlPool();
    const result = await pool
      .request()
      .input("contact_person", sql.NVarChar(120), parsed.data.contact_person)
      .input("company_name", sql.NVarChar(120), parsed.data.company_name)
      .input("whatsapp_number", sql.NVarChar(25), parsed.data.whatsapp_number)
      .input("email", sql.NVarChar(160), parsed.data.email || null)
      .input("city", sql.NVarChar(80), parsed.data.city)
      .input("business_type", sql.NVarChar(100), parsed.data.business_type)
      .input("message", sql.NVarChar(2000), parsed.data.message || null)
      .query(
        `INSERT INTO dbo.partner_inquiries (
          contact_person, company_name, whatsapp_number, email,
          city, business_type, message, status
        )
        OUTPUT INSERTED.id
        VALUES (
          @contact_person, @company_name, @whatsapp_number, @email,
          @city, @business_type, @message, 'New'
        )`
      );

    const insertedId = result.recordset[0]?.id;

    const emailResult = await sendAdminNotificationEmail({
      subject: `New Partner Inquiry: ${parsed.data.company_name}`,
      html: `<p><strong>Company:</strong> ${parsed.data.company_name}</p>
             <p><strong>Contact:</strong> ${parsed.data.contact_person}</p>
             <p><strong>City:</strong> ${parsed.data.city}</p>
             <p><strong>Business Type:</strong> ${parsed.data.business_type}</p>
             <p><strong>WhatsApp:</strong> ${parsed.data.whatsapp_number}</p>`,
    });

    return NextResponse.json(
      { id: insertedId, emailSent: emailResult.sent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to save partner inquiry." },
      { status: 500 }
    );
  }
}
