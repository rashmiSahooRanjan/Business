import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isValidObjectId, requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import { connectDB } from "@/lib/db";
import { safeSlug, sanitizeImageUrl, stripMongoOperators } from "@/lib/security";
import { productSchema } from "@/lib/validation";
import { Product } from "@/models/Product";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApi(req);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  const { id } = await context.params;
  if (!isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = productSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const updateData: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.slug) updateData.slug = safeSlug(parsed.data.slug);
  if (parsed.data.images) {
    updateData.images = parsed.data.images.map(sanitizeImageUrl).filter(Boolean);
  }

  await connectDB();
  try {
    const updated = await Product.findByIdAndUpdate(id, updateData, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    invalidateStoreCache();
    revalidatePath("/", "layout");
    return NextResponse.json({ product: { ...updated, id: updated._id.toString() } });
  } catch (err: unknown) {
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      return NextResponse.json({ error: "Another product already uses this slug." }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to update product." }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdminApi(req);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  const { id } = await context.params;
  if (!isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
  }

  await connectDB();
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  invalidateStoreCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
