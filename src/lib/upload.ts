import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { detectImageMimeFromBytes, mimeToExtension } from "./security";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export interface UploadResult {
  url: string;
  storage: "cloudinary" | "local";
}

function cleanEnvValue(value: string | undefined): string {
  if (!value) return "";
  return value.trim().replace(/^['"]|['"]$/g, "");
}

function getCloudinaryConfig() {
  const cloudName = cleanEnvValue(process.env.CLOUDINARY_CLOUD_NAME);
  const apiKey = cleanEnvValue(process.env.CLOUDINARY_API_KEY);
  const apiSecret = cleanEnvValue(process.env.CLOUDINARY_API_SECRET);
  const folder = cleanEnvValue(process.env.CLOUDINARY_FOLDER) || "sahoo-interior-solution";
  return { cloudName, apiKey, apiSecret, folder };
}

function isCloudinaryConfigured(): boolean {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  return Boolean(cloudName && apiKey && apiSecret);
}

async function sendSignedCloudinaryUpload(params: {
  buffer: Buffer;
  mime: string;
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  folder: string;
  timestampSeconds: number;
}): Promise<Response> {
  const { buffer, mime, cloudName, apiKey, apiSecret, folder, timestampSeconds } = params;
  const timestamp = String(timestampSeconds);

  // Cloudinary expects alphabetically sorted params without api_key/file/signature
  const signaturePayload = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(signaturePayload).digest("hex");

  const ext = mimeToExtension(mime as "image/jpeg" | "image/png" | "image/webp" | "image/gif");
  const blob = new Blob([new Uint8Array(buffer)], { type: mime });

  const form = new FormData();
  form.append("file", blob, `upload-${timestamp}.${ext}`);
  form.append("api_key", apiKey);
  form.append("timestamp", timestamp);
  form.append("folder", folder);
  form.append("signature", signature);

  return fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`, {
    method: "POST",
    body: form,
  });
}

async function uploadToCloudinary(buffer: Buffer, mime: string): Promise<string> {
  const { cloudName, apiKey, apiSecret, folder } = getCloudinaryConfig();

  if (!/^[a-zA-Z0-9_-]+$/.test(cloudName)) {
    throw new Error(
      "Invalid CLOUDINARY_CLOUD_NAME format. Check your .env.local (cloud name only, no URL or spaces)."
    );
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  let response = await sendSignedCloudinaryUpload({
    buffer,
    mime,
    cloudName,
    apiKey,
    apiSecret,
    folder,
    timestampSeconds: nowSeconds,
  });

  if (!response.ok) {
    let apiErrorMsg = "";
    try {
      const errBody = (await response.json()) as { error?: { message?: string } };
      apiErrorMsg = errBody?.error?.message || "";
    } catch {
      apiErrorMsg = "";
    }

    // Retry once using Cloudinary's HTTP Date header if local system clock is skewed
    const serverDateHeader = response.headers.get("date");
    if (
      response.status === 400 &&
      apiErrorMsg.toLowerCase().includes("stale request") &&
      serverDateHeader
    ) {
      const serverTs = Math.floor(new Date(serverDateHeader).getTime() / 1000);
      if (Number.isFinite(serverTs) && serverTs > 0) {
        response = await sendSignedCloudinaryUpload({
          buffer,
          mime,
          cloudName,
          apiKey,
          apiSecret,
          folder,
          timestampSeconds: serverTs,
        });
        if (!response.ok) {
          try {
            const retryErr = (await response.json()) as { error?: { message?: string } };
            apiErrorMsg = retryErr?.error?.message || apiErrorMsg;
          } catch {
            // keep previous message
          }
        }
      }
    }

    if (!response.ok) {
      // Never log or expose api_secret
      console.error("[Cloudinary] Upload rejected:", response.status, apiErrorMsg);
      const safeDetail = apiErrorMsg
        ? apiErrorMsg.replaceAll(apiSecret, "[redacted]")
        : `HTTP ${response.status}`;
      throw new Error(`Cloudinary upload failed: ${safeDetail}`);
    }
  }

  const data = (await response.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("Cloudinary response did not include a secure URL.");
  }
  return data.secure_url;
}

export async function validateAndSaveImage(file: File): Promise<UploadResult> {
  if (!file || file.size === 0) {
    throw new Error("No image file was provided.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Image size must be 5 MB or smaller.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Verify real file type via magic bytes (do not trust file.type or filename alone)
  const detectedMime = detectImageMimeFromBytes(buffer);
  if (!detectedMime) {
    throw new Error("Unsupported or invalid image format. Please upload JPG, PNG, WebP, or GIF.");
  }

  if (isCloudinaryConfigured()) {
    const url = await uploadToCloudinary(buffer, detectedMime);
    return { url, storage: "cloudinary" };
  }

  // Fallback to local /public/uploads directory for local development or persistent-disk hosting
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });

  const ext = mimeToExtension(detectedMime);
  const safeName = `${Date.now()}-${crypto.randomBytes(12).toString("hex")}.${ext}`;
  const fullPath = path.join(uploadsDir, safeName);
  await fs.writeFile(fullPath, buffer);

  return {
    url: `/uploads/${safeName}`,
    storage: "local",
  };
}
