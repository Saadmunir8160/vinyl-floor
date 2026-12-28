import { NextResponse } from "next/server";
import { getAuthorizedAdmin } from "@/lib/auth";
import { getMssqlPool, sql } from "@/lib/mssql";
import { partnerStatusUpdateSchema } from "@/lib/validations";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthorizedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = partnerStatusUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const pool = await getMssqlPool();
    await pool
      .request()
      .input("id", sql.UniqueIdentifier, id)
      .input("status", sql.NVarChar(30), parsed.data.status)
      .query("UPDATE dbo.partner_inquiries SET status = @status WHERE id = @id");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update partner status." },
      { status: 500 }
    );
  }
}
