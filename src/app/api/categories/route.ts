import { NextResponse } from "next/server";
import { getCategories } from "@/lib/data";

export async function GET() {
  const categories = await getCategories(false);
  return NextResponse.json({ categories });
}
