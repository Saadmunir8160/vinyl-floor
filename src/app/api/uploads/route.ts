import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  createAdminSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import {
  ALLOWED_UPLOAD_MIME_TYPES,
  MAX_UPLOAD_SIZE_BYTES,
} from "@/lib/validations";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`uploads:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many upload requests. Please try again later." },
      { status: 429 }
    );
  }

  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "File storage is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const files = formData.getAll("files");

    if (!files.length) {
      return NextResponse.json(
        { error: "No files provided." },
        { status: 400 }
      );
    }

    if (files.length > 5) {
      return NextResponse.json(
        { error: "Maximum 5 files per upload." },
        { status: 400 }
      );
    }

    const adminSupabase = createAdminSupabaseClient();
    const uploadedPaths: string[] = [];

    for (const entry of files) {
      if (!(entry instanceof File)) {
        return NextResponse.json(
          { error: "Invalid file payload." },
          { status: 400 }
        );
      }

      if (
        !ALLOWED_UPLOAD_MIME_TYPES.includes(
          entry.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number]
        )
      ) {
        return NextResponse.json(
          {
            error: `Unsupported file type: ${entry.type}. Allowed: JPG, JPEG, PNG, WEBP, PDF.`,
          },
          { status: 400 }
        );
      }

      if (entry.size > MAX_UPLOAD_SIZE_BYTES) {
        return NextResponse.json(
          { error: `File ${entry.name} exceeds the 10 MB limit.` },
          { status: 400 }
        );
      }

      const ext = entry.name.split(".").pop()?.toLowerCase() || "bin";
      const safeName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
      const path = `quotes/${safeName}`;
      const buffer = Buffer.from(await entry.arrayBuffer());

      const { error: uploadError } = await adminSupabase.storage
        .from("quote-attachments")
        .upload(path, buffer, {
          contentType: entry.type,
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: "Failed to upload file to storage." },
          { status: 500 }
        );
      }

      uploadedPaths.push(path);
    }

    return NextResponse.json({ paths: uploadedPaths }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process file upload." },
      { status: 400 }
    );
  }
}
