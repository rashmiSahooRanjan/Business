import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { connectDB } from "@/lib/db";
import { getBusinessSettings, invalidateStoreCache } from "@/lib/data";
import { sanitizeExternalUrl, sanitizeImageUrl, stripMongoOperators } from "@/lib/security";
import { businessSettingsSchema } from "@/lib/validation";
import { BusinessSettings } from "@/models/BusinessSettings";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;
  const settings = await getBusinessSettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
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

  const parsed = businessSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the settings fields.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const cleanData = {
    ...parsed.data,
    googleMapsEmbedUrl: sanitizeExternalUrl(parsed.data.googleMapsEmbedUrl || ""),
    googleMapsDirectionsUrl: sanitizeExternalUrl(parsed.data.googleMapsDirectionsUrl || ""),
    socialLinks: {
      facebook: sanitizeExternalUrl(parsed.data.socialLinks.facebook || ""),
      instagram: sanitizeExternalUrl(parsed.data.socialLinks.instagram || ""),
      youtube: sanitizeExternalUrl(parsed.data.socialLinks.youtube || ""),
    },
    ownerProfiles: parsed.data.ownerProfiles.map((o) => ({
      ...o,
      photoUrl: sanitizeImageUrl(o.photoUrl || ""),
    })),
    seo: {
      ...parsed.data.seo,
      ogImage: sanitizeImageUrl(parsed.data.seo.ogImage) || "/images/hero-interior.jpg",
    },
  };

  await connectDB();
  const updated = await BusinessSettings.findOneAndUpdate(
    { singletonKey: "primary" },
    { $set: { singletonKey: "primary", ...cleanData } },
    { new: true, upsert: true }
  ).lean();

  invalidateStoreCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ settings: updated, success: true });
}
