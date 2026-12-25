import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { connectDB } from "@/lib/db";
import { Enquiry } from "@/models/Enquiry";

export async function GET(req: NextRequest) {
  const guard = await requireAdminApi(req, false);
  if (guard.error) return guard.error;
  const mongoErr = requireMongoResponse();
  if (mongoErr) return mongoErr;

  await connectDB();
  const docs = await Enquiry.find().sort({ createdAt: -1 }).limit(200).lean();
  return NextResponse.json({
    enquiries: docs.map((d) => ({
      id: d._id.toString(),
      customerName: d.customerName,
      phone: d.phone,
      email: d.email || "",
      category: d.category,
      message: d.message,
      status: d.status,
      notes: d.notes || "",
      createdAt: d.createdAt,
    })),
  });
}
