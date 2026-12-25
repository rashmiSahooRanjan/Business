import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import { connectDB } from "@/lib/db";
import { sanitizeImageUrl, stripMongoOperators } from "@/lib/security";
import { gallerySchema } from "@/lib/validation";
import { GalleryItem } from "@/models/Gallery";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  await connectDB();
  const docs = await GalleryItem.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({
    items: docs.map((d) => ({
      id: d._id.toString(),
      title: d.title,
      categorySlug: d.categorySlug,
      categoryName: d.categoryName,
      image: d.image,
      description: d.description || "",
      isSample: Boolean(d.isSample),
      createdAt: d.createdAt,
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

  const parsed = gallerySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const image = sanitizeImageUrl(parsed.data.image);
  if (!image) {
    return NextResponse.json({ error: "A valid image URL is required." }, { status: 400 });
  }

  await connectDB();
  const created = await GalleryItem.create({ ...parsed.data, image });
  invalidateStoreCache();
  revalidatePath("/gallery");
  return NextResponse.json(
    { item: { ...created.toObject(), id: created._id.toString() } },
    { status: 201 }
  );
}
