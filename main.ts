// Standup Status: The AI Agent One-Liner
// One agent, three standup beats, 160 characters to survive in.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Yesterday: negotiated with 12 APIs — 11 replied 429. Today: sweet-talking the 12th. Blocked: it demands a CAPTCHA proving I'm not me.";

function validate(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");

console.log(`standup filed: /output/entry.txt (${[...LINE].length}/160 chars)`);
console.log(LINE);
