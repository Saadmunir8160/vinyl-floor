import { NextResponse } from "next/server";
import {
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { getMssqlPool, isMssqlConfigured, sql } from "@/lib/mssql";

export async function POST(request: Request) {
  if (!isMssqlConfigured()) {
    return NextResponse.json(
      { error: "SQL Server (SSMS) is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const { email, password } = (await request.json()) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const pool = await getMssqlPool();
    const result = await pool
      .request()
      .input("email", sql.NVarChar(160), email.trim().toLowerCase())
      .query(
        "SELECT id, email, password_hash, full_name, role FROM dbo.admin_users WHERE LOWER(email) = @email"
      );

    const admin = result.recordset[0];
    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken(admin.id);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
