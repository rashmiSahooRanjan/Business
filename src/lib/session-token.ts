import { SignJWT, jwtVerify } from "jose";

export const ADMIN_COOKIE_NAME = process.env.ADMIN_COOKIE_NAME || "sis_admin_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 8; // 8 hours

export interface AdminSessionPayload {
  userId: string;
  email: string;
  name: string;
  role: "admin" | "editor";
}

function getJwtSecretBytes(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 24) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "JWT_SECRET must be set to a cryptographically strong value (at least 32 characters) in production."
      );
    }
    return new TextEncoder().encode("dev-only-insecure-secret-change-in-env-local-2026");
  }
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(payload: AdminSessionPayload): Promise<string> {
  return new SignJWT({
    userId: payload.userId,
    email: payload.email,
    name: payload.name,
    role: payload.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecretBytes());
}

export async function verifySessionToken(
  token: string | undefined
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getJwtSecretBytes(), {
      algorithms: ["HS256"],
    });
    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      (payload.role !== "admin" && payload.role !== "editor")
    ) {
      return null;
    }
    return {
      userId: payload.userId,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    };
  } catch {
    return null;
  }
}
