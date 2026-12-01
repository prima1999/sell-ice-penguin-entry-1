import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch: the sale rests on a guarantee no glacier can match.
const ENTRY =
  "Your current ice melts. This ice has a five-star review from a polar bear, a certificate of authenticity, and a money-back promise — if it melts, I eat my scarf.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true }); // create the output dir, never remove it
writeFileSync(OUT_FILE, ENTRY + "\n", "utf-8"); // exactly one line, nothing else
