import { NextResponse } from "next/server";
import { getAuthorizedAdmin } from "@/lib/auth";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const admin = await getAuthorizedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { path } = (await request.json()) as { path?: string };
    if (!path || !path.startsWith("quotes/")) {
      return NextResponse.json({ error: "Invalid file path." }, { status: 400 });
    }

    const adminSupabase = createAdminSupabaseClient();
    const { data, error } = await adminSupabase.storage
      .from("quote-attachments")
      .createSignedUrl(path, 60);

    if (error || !data?.signedUrl) {
      return NextResponse.json(
        { error: "Failed to generate signed URL." },
        { status: 500 }
      );
    }

    return NextResponse.json({ signedUrl: data.signedUrl });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
