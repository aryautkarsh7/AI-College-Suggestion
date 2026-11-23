import { NextRequest, NextResponse } from "next/server";
import { searchScorecard } from "@/server/scorecard";

export async function POST(request: NextRequest) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!body || typeof body !== "object" || !("message" in body) || typeof body.message !== "string" || body.message.length > 1000) {
    return NextResponse.json({ error: "Message must be at most 1000 characters" }, { status: 400 });
  }
  const message = body.message.trim();
  if (!message) return NextResponse.json({ error: "Message is required" }, { status: 400 });
  const context = "context" in body && body.context && typeof body.context === "object" ? body.context : { stage: "initial" };
  // The source supports institution name lookup, not degree or admissions matching.
  const name = message.match(/(?:university of |college of |institute of )[a-z\s-]+/i)?.[0] ?? "";
  const data = name ? await searchScorecard(name) : { results: [], total: 0 };
  let answer = data.error ?? (data.results.length
    ? `I found ${data.total} U.S. institution record(s) matching “${name}”. These records do not establish program availability, admissions eligibility, fees or scholarships. Check each official record and the institution admissions page before deciding.`
    : "I can search U.S. institution records by name when College Scorecard is configured. I cannot verify your requested course, admissions eligibility, tuition or scholarship from the current catalog. Please name a U.S. institution to search. India and other countries are not yet covered by verified records.");
  if (data.results.length && process.env.OPENAI_API_KEY) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST", headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini", temperature: 0,
          messages: [{ role: "system", content: "You are a college research assistant. Only state facts in the supplied records. Never infer programs, admission criteria, fees, scholarships or admission odds. Explain missing coverage. Cite the supplied source URL for any institution mentioned." },
            { role: "user", content: JSON.stringify({ question: message, records: data.results }) }] }),
        signal: AbortSignal.timeout(12000),
      });
      if (response.ok) {
        const output = await response.json();
        const text = output?.choices?.[0]?.message?.content;
        if (typeof text === "string" && text.length < 5000) answer = text;
      }
    } catch { /* The grounded directory response remains available during provider outages. */ }
  }
  return NextResponse.json({ response: { text: answer, recommendations: data.results, resultsNote: "Institution directory only. Admission facts and costs have not been verified." }, updatedContext: context });
}
