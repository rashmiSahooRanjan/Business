import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { validateAndSaveImage } from "@/lib/upload";

export async function POST(req: NextRequest) {
  const guard = await requireAdminApi(req);
  if (guard.error) return guard.error;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select an image file to upload." }, { status: 400 });
    }

    const result = await validateAndSaveImage(file);
    return NextResponse.json({ success: true, url: result.url, storage: result.storage }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to upload image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
