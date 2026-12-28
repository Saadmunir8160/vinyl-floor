import { NextResponse } from "next/server";
import { getAuthorizedAdmin } from "@/lib/auth";
import { getMssqlPool, sql } from "@/lib/mssql";
import { quoteStatusUpdateSchema } from "@/lib/validations";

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
    const parsed = quoteStatusUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const pool = await getMssqlPool();
    await pool
      .request()
      .input("id", sql.UniqueIdentifier, id)
      .input("status", sql.NVarChar(30), parsed.data.status)
      .query("UPDATE dbo.quote_requests SET status = @status WHERE id = @id");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update quote status." },
      { status: 500 }
    );
  }
}
