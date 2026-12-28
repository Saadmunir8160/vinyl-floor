import { NextResponse } from "next/server";
import { sendAdminNotificationEmail } from "@/lib/email";
import { getMssqlPool, isMssqlConfigured, sql } from "@/lib/mssql";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactMessageSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`contact:${ip}`, 8, 60_000);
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
    const parsed = contactMessageSchema.safeParse(body);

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
      .input("full_name", sql.NVarChar(120), parsed.data.full_name)
      .input("email", sql.NVarChar(160), parsed.data.email || null)
      .input("whatsapp_number", sql.NVarChar(25), parsed.data.whatsapp_number)
      .input("subject", sql.NVarChar(160), parsed.data.subject || null)
      .input("message", sql.NVarChar(2000), parsed.data.message)
      .query(
        `INSERT INTO dbo.contact_messages (
          full_name, email, whatsapp_number, subject, message, status
        )
        OUTPUT INSERTED.id
        VALUES (
          @full_name, @email, @whatsapp_number, @subject, @message, 'New'
        )`
      );

    const insertedId = result.recordset[0]?.id;

    const emailResult = await sendAdminNotificationEmail({
      subject: `New Contact Message: ${parsed.data.full_name}`,
      html: `<p><strong>Name:</strong> ${parsed.data.full_name}</p>
             <p><strong>WhatsApp:</strong> ${parsed.data.whatsapp_number}</p>
             <p><strong>Message:</strong> ${parsed.data.message}</p>`,
    });

    return NextResponse.json(
      { id: insertedId, emailSent: emailResult.sent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to save contact message." },
      { status: 500 }
    );
  }
}
