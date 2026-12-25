import nodemailer from "nodemailer";
import { escapeHtml } from "./security";
import { buildWhatsAppUrl } from "./whatsapp";

export interface EmailSendResult {
  sent: boolean;
  configured: boolean;
  message: string;
}

export interface EmailStatus {
  configured: boolean;
  host: string;
  port: number;
  from: string;
  recipients: string[];
  missingVars: string[];
}

function cleanEnv(value: string | undefined): string {
  if (!value) return "";
  return value.trim().replace(/^['"]|['"]$/g, "");
}

function getSmtpConfig() {
  const host = cleanEnv(process.env.SMTP_HOST);
  const port = Number(cleanEnv(process.env.SMTP_PORT) || "587");
  const secure = cleanEnv(process.env.SMTP_SECURE) === "true" || port === 465;
  const user = cleanEnv(process.env.SMTP_USER);
  let pass = cleanEnv(process.env.SMTP_PASS);
  if (host.toLowerCase().includes("gmail.com")) {
    pass = pass.replace(/\s+/g, "");
  }
  const from = cleanEnv(process.env.EMAIL_FROM) || user;
  const envRecipients = cleanEnv(process.env.EMAIL_TO)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return { host, port, secure, user, pass, from, envRecipients };
}

function resolveRecipients(recipientOverride?: string): string[] {
  const { envRecipients, user } = getSmtpConfig();
  const list = [
    ...envRecipients,
    ...(recipientOverride ? recipientOverride.split(",").map((s) => s.trim()).filter(Boolean) : []),
  ];
  const unique = Array.from(new Set(list.map((e) => e.toLowerCase())));
  if (unique.length === 0 && user) {
    return [user];
  }
  return unique;
}

function isSmtpConfigured(recipientOverride?: string): boolean {
  const { host, user, pass } = getSmtpConfig();
  return Boolean(host && user && pass && resolveRecipients(recipientOverride).length > 0);
}

export function getEmailNotificationStatus(recipientOverride?: string): EmailStatus {
  const { host, port, user, pass, from } = getSmtpConfig();
  const recipients = resolveRecipients(recipientOverride);
  const missingVars: string[] = [];
  if (!host) missingVars.push("SMTP_HOST");
  if (!user) missingVars.push("SMTP_USER");
  if (!pass) missingVars.push("SMTP_PASS");
  if (recipients.length === 0) missingVars.push("EMAIL_TO");

  return {
    configured: missingVars.length === 0,
    host,
    port,
    from,
    recipients,
    missingVars,
  };
}

function getTransporter() {
  const { host, port, secure, user, pass } = getSmtpConfig();
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
}

function renderEmailShell(
  title: string,
  rows: Array<{ label: string; value: string }>,
  footerNote: string,
  actions?: Array<{ label: string; href: string; bg: string }>
): string {
  const rowsHtml = rows
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e7dfd2;font-weight:600;color:#58534b;width:160px;vertical-align:top;">${escapeHtml(r.label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e7dfd2;color:#1e1d1b;white-space:pre-line;">${escapeHtml(r.value)}</td>
      </tr>`
    )
    .join("");

  const actionsHtml =
    actions && actions.length > 0
      ? `<div style="margin:22px 0 6px;">${actions
          .map(
            (a) =>
              `<a href="${escapeHtml(a.href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 16px;border-radius:6px;background:${a.bg};color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;">${escapeHtml(a.label)}</a>`
          )
          .join("")}</div>`
      : "";

  return `
  <div style="font-family:'Segoe UI',Arial,sans-serif;background:#faf8f4;padding:24px;color:#1e1d1b;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e7dfd2;border-radius:8px;overflow:hidden;">
      <div style="background:#1e1d1b;color:#faf8f4;padding:20px 24px;border-bottom:3px solid #b38e4f;">
        <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#cba96d;">Sahoo Interior Solution</div>
        <h2 style="margin:6px 0 0;font-size:20px;font-weight:600;">${escapeHtml(title)}</h2>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          ${rowsHtml}
        </table>
        ${actionsHtml}
        <p style="margin:18px 0 0;font-size:12px;color:#58534b;">${escapeHtml(footerNote)}</p>
      </div>
    </div>
  </div>`;
}

function sanitizeSmtpError(err: unknown): string {
  const { pass } = getSmtpConfig();
  const raw = err instanceof Error ? err.message : "Unknown SMTP error";
  return pass ? raw.replaceAll(pass, "[redacted]") : raw;
}

export async function sendEnquiryNotification(data: {
  customerName: string;
  phone: string;
  email?: string;
  category: string;
  message: string;
  recipientOverride?: string;
}): Promise<EmailSendResult> {
  if (!isSmtpConfigured(data.recipientOverride)) {
    return {
      sent: false,
      configured: false,
      message: "Email delivery is not yet configured in environment variables (SMTP_*).",
    };
  }

  try {
    const recipients = resolveRecipients(data.recipientOverride);
    const { from } = getSmtpConfig();
    const transporter = getTransporter();
    const siteUrl = cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000";
    const waUrl = buildWhatsAppUrl(
      data.phone,
      `Hello ${data.customerName}, thank you for contacting Sahoo Interior Solution regarding ${data.category}.`
    );

    await transporter.sendMail({
      from: `"Sahoo Interior Solution Website" <${from}>`,
      to: recipients.join(", "),
      replyTo: data.email || undefined,
      subject: `New Enquiry: ${data.category} — ${data.customerName}`,
      html: renderEmailShell(
        "New Customer Enquiry",
        [
          { label: "Customer Name", value: data.customerName },
          { label: "Phone / Mobile", value: data.phone },
          { label: "Email", value: data.email || "Not provided" },
          { label: "Category", value: data.category },
          { label: "Message", value: data.message },
        ],
        "Submitted via the Sahoo Interior Solution website enquiry form. Also saved in your Admin Dashboard.",
        [
          { label: "Reply on WhatsApp", href: waUrl, bg: "#1F7A4D" },
          { label: "Call Customer", href: `tel:${data.phone}`, bg: "#7A5033" },
          { label: "Open Admin Panel", href: `${siteUrl}/admin`, bg: "#1E1D1B" },
        ]
      ),
      text: `New Customer Enquiry\nName: ${data.customerName}\nPhone: ${data.phone}\nEmail: ${data.email || "Not provided"}\nCategory: ${data.category}\nMessage: ${data.message}\n\nWhatsApp: ${waUrl}\nAdmin: ${siteUrl}/admin`,
    });

    return { sent: true, configured: true, message: "Notification email sent." };
  } catch (err) {
    console.error("[Email] Enquiry send failed:", sanitizeSmtpError(err));
    return { sent: false, configured: true, message: "Could not deliver notification email." };
  }
}

export async function sendQuoteNotification(data: {
  customerName: string;
  phone: string;
  email?: string;
  category: string;
  description: string;
  quantity: string;
  location: string;
  additionalMessage?: string;
  recipientOverride?: string;
}): Promise<EmailSendResult> {
  if (!isSmtpConfigured(data.recipientOverride)) {
    return {
      sent: false,
      configured: false,
      message: "Email delivery is not yet configured in environment variables (SMTP_*).",
    };
  }

  try {
    const recipients = resolveRecipients(data.recipientOverride);
    const { from } = getSmtpConfig();
    const transporter = getTransporter();
    const siteUrl = cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000";
    const waUrl = buildWhatsAppUrl(
      data.phone,
      `Hello ${data.customerName}, thank you for your quotation request regarding ${data.category} at Sahoo Interior Solution.`
    );

    await transporter.sendMail({
      from: `"Sahoo Interior Solution Website" <${from}>`,
      to: recipients.join(", "),
      replyTo: data.email || undefined,
      subject: `Quotation Request: ${data.category} — ${data.customerName}`,
      html: renderEmailShell(
        "New Quotation Request",
        [
          { label: "Customer Name", value: data.customerName },
          { label: "Mobile Number", value: data.phone },
          { label: "Email", value: data.email || "Not provided" },
          { label: "Category", value: data.category },
          { label: "Quantity / Scope", value: data.quantity },
          { label: "Location", value: data.location },
          { label: "Requirement", value: data.description },
          { label: "Additional Notes", value: data.additionalMessage || "None" },
        ],
        "Submitted via the Sahoo Interior Solution quotation request page. Also saved in your Admin Dashboard.",
        [
          { label: "Reply on WhatsApp", href: waUrl, bg: "#1F7A4D" },
          { label: "Call Customer", href: `tel:${data.phone}`, bg: "#7A5033" },
          { label: "Open Admin Panel", href: `${siteUrl}/admin`, bg: "#1E1D1B" },
        ]
      ),
      text: `Quotation Request\nName: ${data.customerName}\nPhone: ${data.phone}\nEmail: ${data.email || "Not provided"}\nCategory: ${data.category}\nQuantity: ${data.quantity}\nLocation: ${data.location}\nDescription: ${data.description}\nNotes: ${data.additionalMessage || "None"}\n\nWhatsApp: ${waUrl}\nAdmin: ${siteUrl}/admin`,
    });

    return { sent: true, configured: true, message: "Quotation email sent." };
  } catch (err) {
    console.error("[Email] Quote send failed:", sanitizeSmtpError(err));
    return { sent: false, configured: true, message: "Could not deliver quotation email." };
  }
}

export async function sendTestNotificationEmail(
  recipientOverride?: string
): Promise<EmailSendResult> {
  const status = getEmailNotificationStatus(recipientOverride);
  if (!status.configured) {
    return {
      sent: false,
      configured: false,
      message: `Missing environment variable(s): ${status.missingVars.join(", ")}.`,
    };
  }

  try {
    const transporter = getTransporter();
    await transporter.verify();
    await transporter.sendMail({
      from: `"Sahoo Interior Solution Website" <${status.from}>`,
      to: status.recipients.join(", "),
      subject: "Test Alert: Customer Enquiry Emails Are Working",
      html: renderEmailShell(
        "Email Notifications Active",
        [
          { label: "Status", value: "Connected and delivering properly" },
          { label: "Recipient(s)", value: status.recipients.join(", ") },
          { label: "SMTP Host", value: `${status.host}:${status.port}` },
        ],
        "Every new customer enquiry and quotation request will now appear in both your Admin Panel and this email inbox."
      ),
      text: `Email notifications are working for Sahoo Interior Solution.\nRecipients: ${status.recipients.join(", ")}`,
    });

    return {
      sent: true,
      configured: true,
      message: `Test email sent to ${status.recipients.join(", ")}. Check your inbox (and spam folder if not seen immediately).`,
    };
  } catch (err) {
    const detail = sanitizeSmtpError(err);
    console.error("[Email] Test email failed:", detail);
    return {
      sent: false,
      configured: true,
      message: `Email test failed: ${detail}`,
    };
  }
}
