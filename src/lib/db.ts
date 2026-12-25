import mongoose from "mongoose";

declare global {
  var _mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
        lastFailureAt: number;
      }
    | undefined;
}

const cached = global._mongooseCache ?? {
  conn: null,
  promise: null,
  lastFailureAt: 0,
};
global._mongooseCache = cached;

const FAILURE_COOLDOWN_MS = 15_000;

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  return Boolean(uri && uri.trim().length > 0 && /^mongodb(\+srv)?:\/\//.test(uri.trim()));
}

export async function connectDB(): Promise<typeof mongoose | null> {
  if (!isMongoConfigured()) {
    return null;
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  // Fast-fail during temporary Atlas outages so pages never stall 5+ seconds per click
  if (cached.lastFailureAt && Date.now() - cached.lastFailureAt < FAILURE_COOLDOWN_MS) {
    throw new Error("MongoDB temporarily unavailable (cooldown active).");
  }

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI!.trim();
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 10,
        minPoolSize: 1,
        serverSelectionTimeoutMS: 2500,
        socketTimeoutMS: 8000,
      })
      .then((m) => {
        cached.lastFailureAt = 0;
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        cached.lastFailureAt = Date.now();
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    cached.lastFailureAt = Date.now();
    console.error("[MongoDB] Connection error:", err instanceof Error ? err.message : "Unknown error");
    throw err;
  }
}
