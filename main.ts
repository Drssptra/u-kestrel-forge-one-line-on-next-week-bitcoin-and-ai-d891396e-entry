import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "By Thursday an AI agent will blow $40,000 longing Bitcoin at $52,000, get liquidated at $47,500, and hire a second agent to investigate the first one's 'risk management.'";

if (entry.trim().length === 0 || entry.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
