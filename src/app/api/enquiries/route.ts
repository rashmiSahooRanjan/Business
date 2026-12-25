import { NextRequest, NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/db";
import { getBusinessSettings } from "@/lib/data";
import { sendEnquiryNotification } from "@/lib/email";
import {
  checkRateLimit,
  getClientIp,
  stripMongoOperators,
  verifySameOrigin,
} from "@/lib/security";
import { enquirySchema } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Enquiry } from "@/models/Enquiry";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`enquiry:${ip}`, 8, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many enquiries sent. Please wait a few minutes before trying again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silent discard for honeypot bots
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ success: true, message: "Thank you for reaching out." });
  }

  const { customerName, phone, email, category, message } = parsed.data;
  const settings = await getBusinessSettings();

  let savedToDb = false;
  let enquiryId: string | null = null;

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const created = await Enquiry.create({
        customerName,
        phone,
        email: email || "",
        category,
        message,
        status: "new",
      });
      savedToDb = true;
      enquiryId = created._id.toString();
    } catch (err) {
      console.error("[Enquiry API] DB write error:", err instanceof Error ? err.message : "Unknown");
      return NextResponse.json(
        { error: "Could not save your enquiry right now. Please contact us on WhatsApp or phone." },
        { status: 503 }
      );
    }
  }

  const emailResult = await sendEnquiryNotification({
    customerName,
    phone,
    email: email || "",
    category,
    message,
    recipientOverride: settings.email || undefined,
  });

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `Hello Sahoo Interior Solution, I submitted an enquiry for ${category}.\nName: ${customerName}\nPhone: ${phone}\nMessage: ${message}`
  );

  return NextResponse.json(
    {
      success: true,
      id: enquiryId,
      savedToDb,
      emailSent: emailResult.sent,
      whatsappUrl,
      message: savedToDb
        ? "Your enquiry has been received. Our team will get back to you shortly."
        : "Your enquiry is prepared for follow-up. Database storage is pending setup (MONGODB_URI), so please also send via WhatsApp or call us directly for immediate assistance.",
    },
    { status: 201 }
  );
}
