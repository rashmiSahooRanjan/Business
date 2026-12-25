import { NextRequest, NextResponse } from "next/server";
import { getGalleryItems } from "@/lib/data";

export async function GET(req: NextRequest) {
  const categorySlug = req.nextUrl.searchParams.get("category") || undefined;
  const items = await getGalleryItems(categorySlug);
  return NextResponse.json({ items });
}
