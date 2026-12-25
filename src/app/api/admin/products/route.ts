import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import { connectDB } from "@/lib/db";
import { safeSlug, sanitizeImageUrl, stripMongoOperators } from "@/lib/security";
import { productSchema } from "@/lib/validation";
import { Product } from "@/models/Product";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;

  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  await connectDB();
  const docs = await Product.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({
    products: docs.map((d) => ({
      id: d._id.toString(),
      name: d.name,
      slug: d.slug,
      categorySlug: d.categorySlug,
      categoryName: d.categoryName,
      shortDescription: d.shortDescription,
      description: d.description,
      specifications: d.specifications || [],
      images: d.images || [],
      featured: d.featured,
      isActive: d.isActive,
      isIllustrative: Boolean(d.isIllustrative),
      createdAt: d.createdAt,
      updatedAt: d.updatedAt,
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

  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const safeImages = parsed.data.images.map(sanitizeImageUrl).filter(Boolean);
  if (safeImages.length === 0) {
    return NextResponse.json({ error: "At least one valid image URL is required." }, { status: 400 });
  }

  await connectDB();
  const slug = safeSlug(parsed.data.slug || parsed.data.name);

  try {
    const created = await Product.create({
      ...parsed.data,
      slug,
      images: safeImages,
    });
    invalidateStoreCache();
    revalidatePath("/", "layout");
    return NextResponse.json({ product: { ...created.toObject(), id: created._id.toString() } }, { status: 201 });
  } catch (err: unknown) {
    if (err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000) {
      return NextResponse.json({ error: "A product with this slug already exists." }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create product." }, { status: 500 });
  }
}
