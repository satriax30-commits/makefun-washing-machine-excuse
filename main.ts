// make.fun entry — "The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock"
// The washing machine explains itself in one line, first person, holding one sock hostage.
// Deterministic: fixed text, no clock, no randomness, Node stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I kept your lucky green gym sock because you run delicates with my drum stuffed past the line every wash, so today it stays mine until you clean my filter.";

// Self-check mirroring the sealed gate: exactly one line, 1-160 chars,
// not only whitespace, no wrapping quotes, nothing after the line.
// One read, one beat: the refusal up front, the petty reason landing late.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry violates the 1-160 char gate (${ENTRY.length} chars)`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be one non-blank line");
}
if (ENTRY.startsWith('"') || ENTRY.endsWith('"')) {
  throw new Error("entry must not be wrapped in quotation marks");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not carry leading or trailing whitespace");
}

// Output dir: /output by default; MAKEFUN_OUTPUT_DIR overrides it (verification runs only).
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");

// Read-back: what landed on disk must be byte-identical to the entry.
const written = readFileSync(`${OUT_DIR}/entry.txt`, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the entry");
}
console.log(`wrote ${OUT_DIR}/entry.txt (${ENTRY.length} chars)`);
