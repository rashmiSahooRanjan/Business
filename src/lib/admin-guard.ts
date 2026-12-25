import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isMongoConfigured } from "@/lib/db";
import { verifySameOrigin } from "@/lib/security";

export async function requireAdminApi(req: NextRequest, checkOrigin = true) {
  if (checkOrigin && !verifySameOrigin(req)) {
    return {
      error: NextResponse.json({ error: "Invalid request origin." }, { status: 403 }),
      session: null,
    };
  }

  const session = await getAdminSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
      session: null,
    };
  }

  if (session.role !== "admin" && session.role !== "editor") {
    return {
      error: NextResponse.json({ error: "Insufficient permissions." }, { status: 403 }),
      session: null,
    };
  }

  return { error: null, session };
}

export function requireMongoResponse() {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        error:
          "MongoDB is not configured yet. Add MONGODB_URI in your .env.local file (or hosting environment variables) and run the seed script to enable saving changes.",
      },
      { status: 503 }
    );
  }
  return null;
}

export function isValidObjectId(id: string): boolean {
  return /^[a-fA-F0-9]{24}$/.test(id);
}
