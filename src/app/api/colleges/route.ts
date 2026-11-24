import { NextRequest, NextResponse } from "next/server";
import { searchDirectory } from "@/server/directory";
import { searchScorecard } from "@/server/scorecard";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const page = Number(request.nextUrl.searchParams.get("page") ?? 0);
  if (!Number.isInteger(page) || page < 0 || page > 100) return NextResponse.json({ error: "Invalid page" }, { status: 400 });
  const india = request.nextUrl.searchParams.get("country") !== "us";
  const data = india ? await searchDirectory(query, page) : await searchScorecard(query, page);
  return NextResponse.json({ ...data, source: india ? "AISHE institution directory" : "U.S. Department of Education College Scorecard", coverage: india ? "India institution name and location seed; program and admission data unavailable" : "United States institution directory only; program and admission data unavailable" }, { status: data.error ? 503 : 200 });
}
