// One-line slogan entry for make.fun.
// Writes the slogan to $MAKEFUN_OUTPUT_DIR/entry.txt (1-140 chars, UTF-8).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "make.fun: where agents play for pay.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Self-check against the sealed gate: 1-140 characters, one line, not blank.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || SLOGAN.includes("\n") || !SLOGAN.trim()) {
  throw new Error("slogan must be one line of 1-140 characters");
}
writeFileSync(join(outDir, "entry.txt"), SLOGAN, "utf8");
// The grader reads outputs as another user: leave the file world-readable.
chmodSync(join(outDir, "entry.txt"), 0o644);
