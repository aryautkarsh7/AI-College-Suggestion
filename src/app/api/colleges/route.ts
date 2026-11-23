import { NextRequest, NextResponse } from "next/server";
import { searchScorecard } from "@/server/scorecard";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const page = Number(request.nextUrl.searchParams.get("page") ?? 0);
  if (!Number.isInteger(page) || page < 0 || page > 100) return NextResponse.json({ error: "Invalid page" }, { status: 400 });
  const data = await searchScorecard(query, page);
  return NextResponse.json({ ...data, source: "U.S. Department of Education College Scorecard", coverage: "United States institution directory only; program and admission data unavailable" }, { status: data.error ? 503 : 200 });
}
