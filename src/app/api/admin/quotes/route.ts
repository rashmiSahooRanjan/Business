import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { connectDB } from "@/lib/db";
import { QuoteRequest } from "@/models/QuoteRequest";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  await connectDB();
  const docs = await QuoteRequest.find().sort({ createdAt: -1 }).limit(200).lean();
  return NextResponse.json({
    quotes: docs.map((d) => ({
      id: d._id.toString(),
      customerName: d.customerName,
      phone: d.phone,
      email: d.email || "",
      category: d.category,
      description: d.description,
      quantity: d.quantity,
      location: d.location,
      additionalMessage: d.additionalMessage || "",
      status: d.status,
      notes: d.notes || "",
      createdAt: d.createdAt,
    })),
  });
}
