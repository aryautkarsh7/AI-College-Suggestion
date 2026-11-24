import { PrismaClient } from "@prisma/client";
import { readFileSync } from "node:fs";
const prisma = new PrismaClient();
const rows = JSON.parse(readFileSync("data/india-seed.json", "utf8"));
const source = await prisma.source.upsert({ where: { url: "https://dashboard.aishe.gov.in/" }, update: {}, create: { url: "https://dashboard.aishe.gov.in/", title: "AISHE institution directory (seed references; individual entries pending verification)", type: "directory", fetchedAt: new Date(), confidence: 0.3 } });
for (const row of rows) {
  const slug = row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  await prisma.institution.upsert({ where: { slug }, update: {}, create: { slug, name: row.name, country: "India", city: row.city, state: row.state, sourceId: source.id } });
}
console.log(`Seeded ${rows.length} directory references`);
await prisma.$disconnect();
