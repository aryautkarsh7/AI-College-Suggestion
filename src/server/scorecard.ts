import type { University } from "@/lib/types";

const ENDPOINT = "https://api.data.gov/ed/collegescorecard/v1/schools";

export async function searchScorecard(query: string, page = 0): Promise<{ results: University[]; total: number; error?: string }> {
  const key = process.env.COLLEGE_SCORECARD_API_KEY;
  if (!key) return { results: [], total: 0, error: "College Scorecard is not configured. Add COLLEGE_SCORECARD_API_KEY on the server." };
  const url = new URL(ENDPOINT);
  url.searchParams.set("api_key", key);
  url.searchParams.set("per_page", "10");
  url.searchParams.set("page", String(Math.max(0, Math.min(100, page))));
  url.searchParams.set("fields", "id,school.name,school.city,school.state");
  if (query.trim()) url.searchParams.set("school.name", query.trim().slice(0, 100));
  try {
    const response = await fetch(url, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Source returned ${response.status}`);
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("results" in data) || !Array.isArray(data.results)) throw new Error("Unexpected source response");
    const payload = data as { results: Record<string, unknown>[]; metadata?: { total?: number } };
    const results = payload.results.filter((item) => typeof item.id === "number" && typeof item["school.name"] === "string").map((item): University => ({
      id: `scorecard-${item.id}`, name: String(item["school.name"]),
      location: [item["school.city"], item["school.state"]].filter((value) => typeof value === "string").join(", "),
      country: "United States", countryFlag: "🇺🇸", course: "Program data unavailable",
      type: "Unknown", tuitionRange: "Not verified", matchLevel: "Explore further",
      description: "Institution record from the U.S. Department of Education. Program, admission and fee details require separate verification.",
      sourceUrl: `https://collegescorecard.ed.gov/school/?${item.id}`,
      sourceLabel: "U.S. College Scorecard", verifiedAt: new Date().toISOString().slice(0, 10),
    }));
    return { results, total: payload.metadata?.total ?? results.length };
  } catch {
    return { results: [], total: 0, error: "The official college directory is temporarily unavailable. Please retry." };
  }
}
