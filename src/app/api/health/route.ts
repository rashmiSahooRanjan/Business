import { NextResponse } from "next/server";
import { connectDB, isMongoConfigured } from "@/lib/db";

export async function GET() {
  const configured = isMongoConfigured();
  let dbConnected = false;

  if (configured) {
    try {
      await connectDB();
      dbConnected = true;
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    database: {
      configured,
      connected: dbConnected,
    },
  });
}
