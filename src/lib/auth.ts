import crypto from "crypto";
import { cookies } from "next/headers";
import { getMssqlPool, isMssqlConfigured, sql } from "@/lib/mssql";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: string;
}

const SESSION_COOKIE_NAME = "munir_admin_session";

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "dev-insecure-fallback-change-me";
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function signSessionToken(adminId: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = `${adminId}.${exp}`;
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): string | null {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [adminId, expStr, sig] = parts;
  const exp = Number(expStr);
  if (!adminId || Number.isNaN(exp) || Date.now() > exp) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(`${adminId}.${expStr}`)
    .digest("hex");

  const sigBuf = Buffer.from(sig, "hex");
  const expBuf = Buffer.from(expectedSig, "hex");
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  return adminId;
}

export async function getAuthorizedAdmin(): Promise<AdminProfile | null> {
  if (!isMssqlConfigured()) return null;

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const adminId = verifySessionToken(token);
    if (!adminId) return null;

    const pool = await getMssqlPool();
    const result = await pool
      .request()
      .input("id", sql.UniqueIdentifier, adminId)
      .query(
        "SELECT id, email, full_name, role FROM dbo.admin_users WHERE id = @id"
      );

    const row = result.recordset[0];
    if (!row) return null;

    return row as AdminProfile;
  } catch {
    return null;
  }
}

export { SESSION_COOKIE_NAME };
