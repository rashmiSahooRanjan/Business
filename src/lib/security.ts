import { NextRequest } from "next/server";

/**
 * Escapes HTML special characters to prevent XSS in email templates and logs.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Recursively strips MongoDB operators (`$`-prefixed keys and keys containing `.`)
 * from untrusted JSON objects to prevent NoSQL operator injection.
 */
export function stripMongoOperators<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripMongoOperators(item)) as unknown as T;
  }
  if (value && typeof value === "object" && value.constructor === Object) {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (k.startsWith("$") || k.includes(".")) continue;
      clean[k] = stripMongoOperators(v);
    }
    return clean as T;
  }
  return value;
}

/**
 * Creates a clean URL-safe slug.
 */
export function safeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 96);
}

/**
 * Ensures image URLs use only safe local paths or http/https schemes.
 */
export function sanitizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
}

/**
 * Ensures external links (social, maps) use only safe http/https URLs.
 */
export function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
}

/**
 * Extracts client IP safely from request headers for rate limiting.
 */
export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 64);
  }
  return req.headers.get("x-real-ip")?.trim().slice(0, 64) || "unknown";
}

/**
 * Lightweight Origin check for CSRF protection on state-changing API routes.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) {
    // Allow non-browser API clients only when sec-fetch-site is absent
    return req.headers.get("sec-fetch-site") !== "cross-site";
  }
  try {
    const originHost = new URL(origin).host;
    const host = req.headers.get("host") || "";
    const configured = process.env.NEXT_PUBLIC_SITE_URL
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host
      : "";
    return originHost === host || (configured !== "" && originHost === configured);
  } catch {
    return false;
  }
}

/* ---------------- Sliding-window Rate Limiter ---------------- */
interface RateEntry {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateEntry>();

function pruneExpiredBuckets() {
  if (rateBuckets.size < 2000) return;
  const now = Date.now();
  for (const [key, entry] of rateBuckets.entries()) {
    if (entry.resetAt <= now) rateBuckets.delete(key);
  }
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  pruneExpiredBuckets();
  const now = Date.now();
  const existing = rateBuckets.get(key);

  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, remaining: limit - existing.count, retryAfterSeconds: 0 };
}

/* ---------------- Login Attempt Lockout ---------------- */
interface LockEntry {
  attempts: number;
  lockedUntil: number;
}

const loginAttempts = new Map<string, LockEntry>();
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

export function isLoginLocked(key: string): { locked: boolean; retryAfterMinutes: number } {
  const entry = loginAttempts.get(key);
  if (!entry) return { locked: false, retryAfterMinutes: 0 };
  const now = Date.now();
  if (entry.lockedUntil > now) {
    return {
      locked: true,
      retryAfterMinutes: Math.max(1, Math.ceil((entry.lockedUntil - now) / 60000)),
    };
  }
  if (entry.lockedUntil !== 0 && entry.lockedUntil <= now) {
    loginAttempts.delete(key);
  }
  return { locked: false, retryAfterMinutes: 0 };
}

export function recordFailedLogin(key: string): void {
  const entry = loginAttempts.get(key) ?? { attempts: 0, lockedUntil: 0 };
  entry.attempts += 1;
  if (entry.attempts >= MAX_LOGIN_ATTEMPTS) {
    entry.lockedUntil = Date.now() + LOCKOUT_MS;
  }
  loginAttempts.set(key, entry);
}

export function clearLoginAttempts(key: string): void {
  loginAttempts.delete(key);
}

/* ---------------- File Upload Magic-Byte Validation ---------------- */
export type AllowedImageMime = "image/jpeg" | "image/png" | "image/webp" | "image/gif";

export function detectImageMimeFromBytes(buffer: Buffer): AllowedImageMime | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "image/png";
  }
  // GIF: GIF87a or GIF89a
  if (
    buffer[0] === 0x47 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x38 &&
    (buffer[4] === 0x37 || buffer[4] === 0x39) &&
    buffer[5] === 0x61
  ) {
    return "image/gif";
  }
  // WebP: RIFF....WEBP
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

export function mimeToExtension(mime: AllowedImageMime): string {
  switch (mime) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/gif":
      return "gif";
  }
}
