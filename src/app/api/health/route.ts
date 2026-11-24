import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { configuredProviders } from "@/server/providers";
export async function GET() {
  const providers = configuredProviders();
  try {
    const institutions = await db.institution.count();
    return NextResponse.json({ database: "ok", institutions, providers, counselor: providers.length ? "LLM with built-in fallback" : "built-in" });
  } catch {
    return NextResponse.json({ database: "unavailable", providers, counselor: "built-in seed fallback" }, { status: 503 });
  }
}
