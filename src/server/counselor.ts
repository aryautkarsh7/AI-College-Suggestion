import type { ConversationContext, University } from "@/lib/types";
import { searchIndia } from "./india-directory";

const fields = ["engineering", "medicine", "design", "commerce", "law", "management", "science", "arts"];
const ignore = new Set(["help", "me", "find", "a", "college", "for", "in", "the", "best", "fees", "fee", "of", "about", "university"]);

export function counsel(message: string, previous: ConversationContext) {
  const context = { ...previous };
  const lower = message.toLowerCase().trim();
  const field = fields.find(value => lower.includes(value));
  if (field) context.field = field;
  if (/\b(ug|undergraduate|bachelor|btech|b\.tech)\b/i.test(message)) context.level = "UG";
  if (/\b(pg|postgraduate|master|mtech|m\.tech|mba)\b/i.test(message)) context.level = "PG";
  const budget = lower.match(/(?:₹|rs\.?\s*)?([\d.]+)\s*(lakh|lac|lakhs)/);
  if (budget) context.budget = `${budget[1]} lakh per year`;
  const query = lower.split(/[^a-z]+/).filter(part => part.length > 2 && !ignore.has(part)).join(" ");
  const tokens = query.split(" ").filter(Boolean);
  const matches = searchIndia("").results.filter(item => tokens.some(token => item.name.toLowerCase().includes(token) || item.location.toLowerCase().includes(token)));
  let recommendations: University[] = [];
  let text: string;
  if (matches.length) {
    recommendations = matches.slice(0, 5);
    text = `I found ${matches.length} institution record${matches.length === 1 ? "" : "s"}. Open each linked directory source and the institution's own admissions page before applying. I don't have verified fees, courses, cutoffs or eligibility for these records. What would you like to study?`;
  } else if (!context.field) {
    text = "What would you like to study? For example, engineering, medicine, design, commerce or law.";
  } else if (!context.level) {
    text = `What level are you looking for in ${context.field}? For example, UG, PG or diploma. You can say skip.`;
  } else if (!context.region) {
    const region = lower.match(/\b(karnataka|maharashtra|delhi|tamil nadu|uttar pradesh|rajasthan|west bengal)\b/);
    if (region) context.region = region[1];
    if (!context.region && lower !== "skip") text = "Which state or city do you prefer? You can say skip.";
    else text = "What is your approximate annual budget? You can say skip.";
  } else {
    text = "I can show institution names and locations, but I don't have verified program, fee or eligibility records for that combination yet. Name a college to inspect its directory record, or tell me another preferred location.";
  }
  if (lower === "skip" && !context.region) context.region = "anywhere";
  return { text: text!, recommendations, context };
}
