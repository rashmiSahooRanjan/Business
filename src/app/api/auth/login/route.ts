import { NextRequest, NextResponse } from "next/server";
import {
  attachSessionCookie,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { connectDB, isMongoConfigured } from "@/lib/db";
import {
  checkRateLimit,
  clearLoginAttempts,
  getClientIp,
  isLoginLocked,
  recordFailedLogin,
  stripMongoOperators,
  verifySameOrigin,
} from "@/lib/security";
import { loginSchema } from "@/lib/validation";
import { User } from "@/models/User";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`login:${ip}`, 15, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin database is not configured yet. Set MONGODB_URI and run `npm run seed` with SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = stripMongoOperators(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid email address and password." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const lockKey = `${ip}:${email}`;
  const lock = isLoginLocked(lockKey);
  if (lock.locked) {
    return NextResponse.json(
      {
        error: `Account login temporarily locked due to repeated failed attempts. Try again in ${lock.retryAfterMinutes} minute(s).`,
      },
      { status: 429 }
    );
  }

  try {
    await connectDB();
    const user = await User.findOne({ email }).select("+passwordHash");
    if (!user) {
      recordFailedLogin(lockKey);
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const ok = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!ok) {
      recordFailedLogin(lockKey);
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    clearLoginAttempts(lockKey);

    const token = await signSessionToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
    attachSessionCookie(response, token);
    return response;
  } catch (err) {
    console.error("[Auth Login] Error:", err instanceof Error ? err.message : "Unknown");
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}
