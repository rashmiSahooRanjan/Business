import { NextRequest, NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { getBusinessSettings } from "@/lib/data";
import { sendQuoteNotification } from "@/lib/email";
import {
  checkRateLimit,
  getClientIp,
  stripMongoOperators,
  verifySameOrigin,
} from "@/lib/security";
import { quoteRequestSchema } from "@/lib/validation";
import { buildQuoteWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { QuoteRequest } from "@/models/QuoteRequest";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`quote:${ip}`, 6, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many quotation requests submitted. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = quoteRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the required fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ success: true, message: "Thank you for your request." });
  }

  const {
    customerName,
    phone,
    email,
    category,
    description,
    quantity,
    location,
    additionalMessage,
  } = parsed.data;

  const settings = await getBusinessSettings();

  let savedToDb = false;
  let quoteId: string | null = null;

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const created = await QuoteRequest.create({
        customerName,
        phone,
        email: email || "",
        category,
        description,
        quantity,
        location,
        additionalMessage: additionalMessage || "",
        status: "new",
      });
      savedToDb = true;
      quoteId = created._id.toString();
    } catch (err) {
      console.error("[Quote API] DB write error:", err instanceof Error ? err.message : "Unknown");
      return NextResponse.json(
        { error: "Unable to record your quotation request right now. Please reach us on WhatsApp." },
        { status: 503 }
      );
    }
  }

  const emailResult = await sendQuoteNotification({
    customerName,
    phone,
    email: email || "",
    category,
    description,
    quantity,
    location,
    additionalMessage: additionalMessage || "",
    recipientOverride: settings.email || undefined,
  });

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildQuoteWhatsAppMessage({
      customerName,
      category,
      quantity,
      location,
      description,
    })
  );

  return NextResponse.json(
    {
      success: true,
      id: quoteId,
      savedToDb,
      emailSent: emailResult.sent,
      whatsappUrl,
      message: savedToDb
        ? "Quotation request submitted successfully. Our team will review your requirements and contact you soon."
        : "Your quotation request is ready. Database storage is pending setup (MONGODB_URI) — please tap below to send it directly on WhatsApp or call us.",
    },
    { status: 201 }
  );
}
