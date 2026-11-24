import type { University } from "@/lib/types";

// Institution names and locations are a small directory seed. Program, fee and
// admission information is intentionally omitted until primary sources are linked.
const institutions = [
  ["Indian Institute of Technology Bombay", "Mumbai, Maharashtra"],
  ["Indian Institute of Technology Delhi", "New Delhi, Delhi"],
  ["Indian Institute of Technology Madras", "Chennai, Tamil Nadu"],
  ["Indian Institute of Technology Kanpur", "Kanpur, Uttar Pradesh"],
  ["Indian Institute of Technology Kharagpur", "Kharagpur, West Bengal"],
  ["Birla Institute of Technology and Science Pilani", "Pilani, Rajasthan"],
  ["Manipal Academy of Higher Education", "Manipal, Karnataka"],
  ["Symbiosis International (Deemed University)", "Pune, Maharashtra"],
  ["SVKM's NMIMS", "Mumbai, Maharashtra"],
  ["University of Delhi", "New Delhi, Delhi"],
  ["Jawaharlal Nehru University", "New Delhi, Delhi"],
  ["Banaras Hindu University", "Varanasi, Uttar Pradesh"],
  ["University of Mumbai", "Mumbai, Maharashtra"],
  ["XLRI Xavier School of Management", "Jamshedpur, Jharkhand"],
] as const;

export function searchIndia(query: string, page = 0) {
  const q = query.trim().toLocaleLowerCase();
  const matches = institutions.filter(([name, location]) =>
    !q || name.toLocaleLowerCase().includes(q) || location.toLocaleLowerCase().includes(q));
  const results: University[] = matches.slice(page * 10, page * 10 + 10).map(([name, location]) => ({
    id: `india-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    name, location, country: "India", countryFlag: "🇮🇳", course: "Program data unavailable",
    type: "Unknown", tuitionRange: "Not verified", matchLevel: "Explore further",
    sourceUrl: "https://dashboard.aishe.gov.in/", sourceLabel: "AISHE institution directory",
    description: "Institution name and location directory entry. Check the official institution website for current programs, fees and admissions.",
  }));
  return { results, total: matches.length, error: undefined as string | undefined };
}
