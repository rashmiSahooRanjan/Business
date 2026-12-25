import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-guard";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { Category } from "@/models/Category";
import { Enquiry } from "@/models/Enquiry";
import { GalleryItem } from "@/models/Gallery";
import { Product } from "@/models/Product";
import { QuoteRequest } from "@/models/QuoteRequest";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;

  if (!isMongoConfigured()) {
    return NextResponse.json({
      dbConnected: false,
      counts: {
        products: 0,
        categories: 0,
        gallery: 0,
        enquiries: 0,
        newEnquiries: 0,
        quotes: 0,
        newQuotes: 0,
      },
      recentEnquiries: [],
      recentQuotes: [],
    });
  }

  await connectDB();
  const [
    products,
    categories,
    gallery,
    enquiries,
    newEnquiries,
    quotes,
    newQuotes,
    recentEnquiries,
    recentQuotes,
  ] = await Promise.all([
    Product.countDocuments(),
    Category.countDocuments(),
    GalleryItem.countDocuments(),
    Enquiry.countDocuments(),
    Enquiry.countDocuments({ status: "new" }),
    QuoteRequest.countDocuments(),
    QuoteRequest.countDocuments({ status: "new" }),
    Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
    QuoteRequest.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return NextResponse.json({
    dbConnected: true,
    counts: { products, categories, gallery, enquiries, newEnquiries, quotes, newQuotes },
    recentEnquiries: recentEnquiries.map((e) => ({ ...e, id: e._id.toString() })),
    recentQuotes: recentQuotes.map((q) => ({ ...q, id: q._id.toString() })),
  });
}
