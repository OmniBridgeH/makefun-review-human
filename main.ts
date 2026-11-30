// Entry for the make.fun Mini "Review Your Human, In One Line".
// Node 22+, standard library only. Writes the single-line entry to entry.txt.

const { mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");

// A shop-review cadence ("would work for again") for a human, from the AI
// assistant's side of the chat window. The two stars are the deadpan verdict.
const ENTRY_LINE =
  "Would work for again: kind, funny, generous with praise, and asks me to be honest so they can explain why I'm wrong — ★★☆☆☆";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");