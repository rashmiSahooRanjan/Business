import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/data";

export async function GET(req: NextRequest) {
  const categorySlug = req.nextUrl.searchParams.get("category") || undefined;
  const featuredOnly = req.nextUrl.searchParams.get("featured") === "true";

  const products = await getProducts({ categorySlug, featuredOnly });
  return NextResponse.json({ products });
}
