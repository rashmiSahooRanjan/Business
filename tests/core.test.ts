import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import {
  checkRateLimit,
  detectImageMimeFromBytes,
  escapeHtml,
  isLoginLocked,
  recordFailedLogin,
  clearLoginAttempts,
  safeSlug,
  sanitizeExternalUrl,
  sanitizeImageUrl,
  stripMongoOperators,
} from "../src/lib/security";
import {
  buildCategoryWhatsAppMessage,
  buildProductWhatsAppMessage,
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
  normalizeWhatsAppDigits,
} from "../src/lib/whatsapp";
import { toGoogleMapsEmbedUrl } from "../src/lib/maps";
import {
  enquirySchema,
  loginSchema,
  productSchema,
  quoteRequestSchema,
} from "../src/lib/validation";

describe("Security utilities", () => {
  it("escapes HTML special characters to prevent XSS in email bodies", () => {
    expect(escapeHtml(`<script>alert("x&y")</script>'`)).toBe(
      "&lt;script&gt;alert(&quot;x&amp;y&quot;)&lt;/script&gt;&#39;"
    );
  });

  it("strips MongoDB operator keys recursively", () => {
    const dirty = {
      name: "Test",
      $ne: "bypass",
      nested: { "a.b": 1, $gt: 0, safe: "ok" },
    };
    expect(stripMongoOperators(dirty)).toEqual({
      name: "Test",
      nested: { safe: "ok" },
    });
  });

  it("sanitizes URLs and blocks javascript/data HTML schemes", () => {
    expect(sanitizeImageUrl("/images/hero-interior.jpg")).toBe("/images/hero-interior.jpg");
    expect(sanitizeImageUrl("https://res.cloudinary.com/demo/image/upload/a.jpg")).toBe(
      "https://res.cloudinary.com/demo/image/upload/a.jpg"
    );
    expect(sanitizeImageUrl("javascript:alert(1)")).toBe("");
    expect(sanitizeExternalUrl("javascript:alert(1)")).toBe("");
    expect(sanitizeExternalUrl("//evil.example")).toBe("");
  });

  it("creates clean URL slugs", () => {
    expect(safeSlug("WPC Doors & Windows!!")).toBe("wpc-doors-windows");
  });

  it("detects valid image magic bytes and rejects disguised files", () => {
    const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const jpgHeader = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
    const fakeScript = Buffer.from("<?php echo 'bad'; ?>");

    expect(detectImageMimeFromBytes(pngHeader)).toBe("image/png");
    expect(detectImageMimeFromBytes(jpgHeader)).toBe("image/jpeg");
    expect(detectImageMimeFromBytes(fakeScript)).toBeNull();
  });

  it("enforces rate limits and login attempt lockout", () => {
    const key = `test-rl-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60000).allowed).toBe(false);

    const lockKey = `test-lock-${Date.now()}`;
    for (let i = 0; i < 5; i++) recordFailedLogin(lockKey);
    expect(isLoginLocked(lockKey).locked).toBe(true);
    clearLoginAttempts(lockKey);
    expect(isLoginLocked(lockKey).locked).toBe(false);
  });
});

describe("WhatsApp integration helpers", () => {
  it("normalizes 10-digit Indian phone numbers with country code 91", () => {
    expect(normalizeWhatsAppDigits("8249424285")).toBe("918249424285");
    expect(normalizeWhatsAppDigits("+91 82494-24285")).toBe("918249424285");
  });

  it("builds official wa.me click-to-chat URLs with encoded messages", () => {
    const url = buildWhatsAppUrl(
      "918249424285",
      buildCategoryWhatsAppMessage("Plywood")
    );
    expect(url.startsWith("https://wa.me/918249424285?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Plywood");
  });

  it("formats product and quote follow-up messages", () => {
    expect(buildProductWhatsAppMessage("BWP Ply", "Plywood")).toContain("BWP Ply");
    expect(
      buildQuoteWhatsAppMessage({
        customerName: "Asha",
        category: "Laminates",
        quantity: "12 sheets",
        location: "Cuttack",
        description: "Matte walnut",
      })
    ).toContain("12 sheets");
  });
});

describe("Zod validation schemas", () => {
  it("accepts valid enquiry and rejects honeypot spam or short messages", () => {
    expect(
      enquirySchema.safeParse({
        customerName: "Rohan",
        phone: "9876543210",
        email: "rohan@example.com",
        category: "Plywood",
        message: "Need 18mm BWP plywood quote.",
        website: "",
      }).success
    ).toBe(true);

    expect(
      enquirySchema.safeParse({
        customerName: "Bot",
        phone: "9876543210",
        category: "Plywood",
        message: "Spam link",
        website: "http://spam.example",
      }).success
    ).toBe(false);
  });

  it("validates quotation requests strictly", () => {
    expect(
      quoteRequestSchema.safeParse({
        customerName: "Meera",
        phone: "8249424285",
        email: "",
        category: "WPC Doors and Windows",
        description: "4 waterproof bathroom doors",
        quantity: "4 doors",
        location: "Mahanga, Cuttack",
      }).success
    ).toBe(true);
  });

  it("validates admin login and product payloads", () => {
    expect(loginSchema.safeParse({ email: "bad", password: "123" }).success).toBe(false);
    expect(
      productSchema.safeParse({
        name: "Marine Ply",
        slug: "marine-ply",
        categorySlug: "plywood",
        categoryName: "Plywood",
        shortDescription: "Durable plywood sheets",
        description: "Moisture-resistant plywood sheets for kitchens and furniture.",
        images: ["/images/cat-plywood.svg"],
      }).success
    ).toBe(true);
  });
});

describe("Public SVG image integrity", () => {
  it("contains no unescaped ampersands that break browser XML SVG rendering", () => {
    const imgDir = path.resolve(process.cwd(), "public/images");
    const svgFiles = fs.readdirSync(imgDir).filter((f) => f.endsWith(".svg"));
    expect(svgFiles.length).toBeGreaterThanOrEqual(12);

    const rawAmpersand = /&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/;
    for (const file of svgFiles) {
      const content = fs.readFileSync(path.join(imgDir, file), "utf8");
      expect(content, `${file} contains an unescaped &`).not.toMatch(rawAmpersand);
      expect(content, `${file} missing closing </svg>`).toContain("</svg>");
    }
  });
});

describe("Google Maps embed URL conversion", () => {
  it("converts regular Google Maps place URLs into valid iframe embed URLs", () => {
    const placeUrl =
      "https://www.google.com/maps/place/20%C2%B035'12.8%22N+86%C2%B010'14.4%22E/@20.586886,86.1680851,815m/data=!3m1!1e3!4m4!3m3!8m2!3d20.5868889!4d86.1706667?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";
    expect(toGoogleMapsEmbedUrl(placeUrl, "Cuttack")).toBe(
      "https://maps.google.com/maps?q=20.5868889,86.1706667&z=16&output=embed"
    );
  });
});
