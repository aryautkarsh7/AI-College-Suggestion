import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
const file = ".env.local";
const existing = existsSync(file) ? readFileSync(file, "utf8") : "";
const values = Object.fromEntries(existing.split(/\r?\n/).filter(line => /^[A-Z_]+=.*/.test(line)).map(line => { const i = line.indexOf("="); return [line.slice(0,i),line.slice(i+1)]; }));
for (const key of ["GEMINI_API_KEY", "OPENAI_API_KEY", "ANTHROPIC_API_KEY", "SCORECARD_API_KEY", "DATABASE_URL", "ADMIN_TOKEN", "AUTH_SECRET"]) {
  if (!values[key]) values[key] = process.env[key] ?? (["ADMIN_TOKEN", "AUTH_SECRET"].includes(key) ? randomBytes(32).toString("hex") : key === "DATABASE_URL" ? "file:./dev.db" : "");
}
if (!existing) writeFileSync(file, Object.entries(values).map(([key,value]) => `${key}=${value}`).join("\n") + "\n", { mode: 0o600 });
else if (["DATABASE_URL", "ADMIN_TOKEN", "AUTH_SECRET"].some(key => !existing.includes(`${key}=`))) writeFileSync(file, existing.trimEnd() + "\n" + Object.entries(values).filter(([key]) => !existing.includes(`${key}=`)).map(([key,value]) => `${key}=${value}`).join("\n") + "\n", { mode: 0o600 });
const env = { ...process.env, ...values };
for (const [cmd,args] of [["npx",["prisma","migrate","deploy"]],["npx",["prisma","generate"]],["node",["scripts/seed.mjs"]]]) {
  const result = spawnSync(cmd,args,{stdio:"inherit",env});
  if (result.status !== 0) process.exit(result.status || 1);
}
console.log("Providers:", ["GEMINI_API_KEY","OPENAI_API_KEY","ANTHROPIC_API_KEY"].filter(key=>values[key]).map(key=>key.replace("_API_KEY", "")).join(", ") || "built-in counselor");
console.log("Directory health: seeded database ready");
