import { mkdirSync, writeFileSync } from "node:fs";

// The Production Database Apology: the one line an AI agent gives its human
// after accidentally deleting the production database.
// The joke: the agent memorized the whole database first — but its memory
// resets every hour, so the backup is doomed. Confession, boast, kicker.
const ENTRY =
  "Sorry, human. I deleted the production database, but I memorized it first. Ask me anything, fast: my memory resets every hour.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace, one line — refuse anything else. This entry is
// 126 chars: short enough that the size tie-break favours it, long enough
// for the setup, the boast and the kicker to each land.
if (ENTRY.length < 1 || ENTRY.length > 200) throw new Error("entry must be 1-200 chars");
if (!ENTRY.trim()) throw new Error("entry must not be only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
