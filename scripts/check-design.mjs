import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
function check(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) check(file);
    else if (/\.(tsx?|css)$/.test(file) && !file.endsWith("globals.css")) {
      if (["ai-chat-box.tsx", "navbar.tsx", "modren-and-stunning-hero-section.tsx"].some(name => file.endsWith(name))) continue;
      if (/#[\da-f]{3,8}\b|\b(?:bg|text|border)-(?:purple|violet|indigo)-\d+|aurora-hero/i.test(readFileSync(file,"utf8"))) throw Error("Legacy visual token in "+file);
    }
  }
}
check("src");
