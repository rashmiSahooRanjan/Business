import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isValidObjectId, requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import { connectDB } from "@/lib/db";
import { safeSlug, sanitizeImageUrl, stripMongoOperators } from "@/lib/security";
import { categorySchema } from "@/lib/validation";
import { Category } from "@/models/Category";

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
    return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = categorySchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const updateData: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.slug) updateData.slug = safeSlug(parsed.data.slug);
  if (parsed.data.image) updateData.image = sanitizeImageUrl(parsed.data.image);

  await connectDB();
  const updated = await Category.findByIdAndUpdate(id, updateData, { new: true }).lean();
  if (!updated) {
    return NextResponse.json({ error: "Category not found." }, { status: 404 });
  }
  invalidateStoreCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ category: { ...updated, id: updated._id.toString() } });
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
    return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
  }

  await connectDB();
  const deleted = await Category.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Category not found." }, { status: 404 });
  }
  invalidateStoreCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ success: true });
}
