import { NextRequest, NextResponse } from "next/server";
import type { ConversationContext } from "@/lib/types";
import { counsel } from "@/server/counselor";
import { generateAnswer } from "@/server/providers";

export async function POST(request: NextRequest) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!body || typeof body !== "object" || !("message" in body) || typeof body.message !== "string" || !body.message.trim() || body.message.length > 1000) {
    return NextResponse.json({ error: "Message must be 1–1000 characters" }, { status: 400 });
  }
  const input = body as { message: string; context?: ConversationContext };
  const result = counsel(input.message, input.context?.stage ? input.context : { stage: "initial" });
  const generated = await generateAnswer(input.message, result.recommendations, result.text);
  return NextResponse.json({ response: { text: generated.text, recommendations: result.recommendations, resultsNote: "Directory record only. Fees, admissions and programs are unverified." }, updatedContext: result.context, mode: generated.mode });
}
