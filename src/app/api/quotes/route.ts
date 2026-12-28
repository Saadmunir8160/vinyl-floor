import { NextResponse } from "next/server";
import { sendAdminNotificationEmail } from "@/lib/email";
import { getMssqlPool, isMssqlConfigured, sql } from "@/lib/mssql";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { quoteRequestSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`quotes:${ip}`, 8, 60_000);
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
    const parsed = quoteRequestSchema.safeParse(body);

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
      .input("company_name", sql.NVarChar(120), parsed.data.company_name || null)
      .input("whatsapp_number", sql.NVarChar(25), parsed.data.whatsapp_number)
      .input("email", sql.NVarChar(160), parsed.data.email || null)
      .input("city", sql.NVarChar(80), parsed.data.city)
      .input("service_type", sql.NVarChar(100), parsed.data.service_type)
      .input("project_area_sqm", sql.NVarChar(80), parsed.data.project_area_sqm)
      .input(
        "project_location",
        sql.NVarChar(200),
        parsed.data.project_location || null
      )
      .input(
        "expected_start_date",
        sql.NVarChar(40),
        parsed.data.expected_start_date || null
      )
      .input(
        "project_description",
        sql.NVarChar(2000),
        parsed.data.project_description || null
      )
      .input(
        "attachment_urls",
        sql.NVarChar(sql.MAX),
        JSON.stringify(parsed.data.attachment_urls)
      )
      .query(
        `INSERT INTO dbo.quote_requests (
          full_name, company_name, whatsapp_number, email, city,
          service_type, project_area_sqm, project_location,
          expected_start_date, project_description, attachment_urls, status
        )
        OUTPUT INSERTED.id
        VALUES (
          @full_name, @company_name, @whatsapp_number, @email, @city,
          @service_type, @project_area_sqm, @project_location,
          @expected_start_date, @project_description, @attachment_urls, 'New'
        )`
      );

    const insertedId = result.recordset[0]?.id;

    const emailResult = await sendAdminNotificationEmail({
      subject: `New Quote Request: ${parsed.data.full_name} (${parsed.data.city})`,
      html: `<p><strong>Name:</strong> ${parsed.data.full_name}</p>
             <p><strong>City:</strong> ${parsed.data.city}</p>
             <p><strong>Service:</strong> ${parsed.data.service_type}</p>
             <p><strong>Area:</strong> ${parsed.data.project_area_sqm}</p>
             <p><strong>WhatsApp:</strong> ${parsed.data.whatsapp_number}</p>`,
    });

    return NextResponse.json(
      { id: insertedId, emailSent: emailResult.sent },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to save quote request." },
      { status: 500 }
    );
  }
}
