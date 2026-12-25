import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import { connectDB } from "@/lib/db";
import { safeSlug, sanitizeImageUrl, stripMongoOperators } from "@/lib/security";
import { categorySchema } from "@/lib/validation";
import { Category } from "@/models/Category";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  await connectDB();
  const docs = await Category.find().sort({ sortOrder: 1, name: 1 }).lean();
  return NextResponse.json({
    categories: docs.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      slug: d.slug,
      shortDescription: d.shortDescription,
      description: d.description,
      image: d.image,
      highlights: d.highlights || [],
      whatsappMessage: d.whatsappMessage,
      sortOrder: d.sortOrder,
      isActive: d.isActive,
    })),
  });
}

export async function POST(req: NextRequest) {
  const guard = await requireAdminApi(req);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const image = sanitizeImageUrl(parsed.data.image);
  if (!image) {
    return NextResponse.json({ error: "Valid category image URL is required." }, { status: 400 });
  }

  await connectDB();
  try {
    const created = await Category.create({
      ...parsed.data,
      slug: safeSlug(parsed.data.slug || parsed.data.name),
      image,
    });
    invalidateStoreCache();
    revalidatePath("/", "layout");
    return NextResponse.json(
      { category: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (err: unknown) {
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      return NextResponse.json({ error: "A category with this slug already exists." }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create category." }, { status: 500 });
  }
}
