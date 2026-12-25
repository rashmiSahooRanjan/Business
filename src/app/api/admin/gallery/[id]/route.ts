import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isValidObjectId, requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { invalidateStoreCache } from "@/lib/data";
import { connectDB } from "@/lib/db";
import { GalleryItem } from "@/models/Gallery";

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
    return NextResponse.json({ error: "Invalid gallery item ID." }, { status: 400 });
  }

  await connectDB();
  const deleted = await GalleryItem.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
  }
  invalidateStoreCache();
  revalidatePath("/gallery");
  return NextResponse.json({ success: true });
}
