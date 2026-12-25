import { NextRequest, NextResponse } from "next/server";
import { isValidObjectId, requireAdminApi, requireMongoResponse } from "@/lib/admin-guard";
import { connectDB } from "@/lib/db";
import { stripMongoOperators } from "@/lib/security";
import { statusUpdateSchema } from "@/lib/validation";
import { QuoteRequest } from "@/models/QuoteRequest";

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
    return NextResponse.json({ error: "Invalid quote ID." }, { status: 400 });
  }

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = statusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status update." }, { status: 400 });
  }

  await connectDB();
  const updated = await QuoteRequest.findByIdAndUpdate(
    id,
    { status: parsed.data.status, ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}) },
    { new: true }
  ).lean();
  if (!updated) {
    return NextResponse.json({ error: "Quotation request not found." }, { status: 404 });
  }
  return NextResponse.json({ quote: { ...updated, id: updated._id.toString() } });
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
    return NextResponse.json({ error: "Invalid quote ID." }, { status: 400 });
  }

  await connectDB();
  await QuoteRequest.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
