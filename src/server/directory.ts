import type { University } from "@/lib/types";
import { db } from "./db";
import { searchIndia } from "./india-directory";

export async function searchDirectory(query: string, page = 0) {
  try {
    const q = query.trim().slice(0, 100);
    const where = { country: "India", OR: [{ name: { contains: q } }, { aliases: { contains: q } }, { city: { contains: q } }, { state: { contains: q } }] };
    const [rows, total] = await Promise.all([db.institution.findMany({ where, include: { source: true }, orderBy: { name: "asc" }, skip: page * 10, take: 10 }), db.institution.count({ where })]);
    if (!total) return { results: [] as University[], total, error: undefined as string | undefined };
    return { results: rows.map((row): University => ({
      id: row.id, name: row.name, location: [row.city, row.state].filter(Boolean).join(", "), country: row.country, countryFlag: "🇮🇳",
      course: "Program data unavailable", tuitionRange: "Not verified", type: "Unknown", matchLevel: "Explore further",
      sourceUrl: row.source.url, sourceLabel: row.source.title,
      description: "Directory seed. Institution-specific program, fee and admissions information has not been verified.",
    })), total, error: undefined as string | undefined };
  } catch {
    console.warn("Database unavailable; using the labeled local directory seed.");
    return searchIndia(query, page);
  }
}
