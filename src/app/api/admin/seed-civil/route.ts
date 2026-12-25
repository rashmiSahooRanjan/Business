import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import {
  DEFAULT_CATEGORIES,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_PRODUCTS,
} from "@/lib/constants";
import { connectDB } from "@/lib/db";
import { Category } from "@/models/Category";
import { GalleryItem } from "@/models/Gallery";
import { Product } from "@/models/Product";

/**
 * Protected, idempotent admin endpoint that inserts the "Civil Work"
 * main category, its 12 exterior residential subcategories (as products),
 * and the sample gallery entry without overwriting existing admin edits.
 */
export async function POST(req: NextRequest) {
  const guard = await requireAdminApi(req);
  if (guard.error) return guard.error;

  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  await connectDB();

  const civilCategory = DEFAULT_CATEGORIES.find((c) => c.slug === "civil-work");
  const civilProducts = DEFAULT_PRODUCTS.filter((p) => p.categorySlug === "civil-work");
  const civilGalleryItems = DEFAULT_GALLERY_ITEMS.filter((g) => g.categorySlug === "civil-work");

  let categoryInserted = false;
  if (civilCategory) {
    const catRes = await Category.updateOne(
      { slug: civilCategory.slug },
      { $setOnInsert: civilCategory },
      { upsert: true }
    );
    categoryInserted = catRes.upsertedCount > 0;
  }

  let productsInserted = 0;
  for (const prod of civilProducts) {
    const res = await Product.updateOne(
      { slug: prod.slug },
      { $setOnInsert: prod },
      { upsert: true }
    );
    if (res.upsertedCount > 0) productsInserted += 1;
  }

  let galleryInserted = 0;
  for (const item of civilGalleryItems) {
    const existing = await GalleryItem.findOne({
      categorySlug: "civil-work",
      image: item.image,
    }).lean();
    if (!existing) {
      await GalleryItem.create(item);
      galleryInserted += 1;
    }
  }

  invalidateStoreCache();
  revalidatePath("/", "layout");

  return NextResponse.json({
    success: true,
    categoryInserted,
    productsInserted,
    galleryInserted,
    totalCivilItems: civilProducts.length,
    message:
      productsInserted > 0 || categoryInserted || galleryInserted > 0
        ? `Added Civil Work category (${categoryInserted ? "new" : "existing"}), ${productsInserted} new item(s), and ${galleryInserted} new gallery image(s).`
        : "All 12 Civil Work items, gallery photos, and the Civil Work category are already in the database.",
  });
}
