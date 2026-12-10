/**
 * Your Mom's Most Repeated Line — make.fun entry
 * (u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
 *
 * Writes one line — the sentence Mom has repeated ten thousand times,
 * word for word the way she says it — to entry.txt.
 *
 * The line is validated before it is written:
 *  - exactly one line (no newline characters inside it)
 *  - 1 to 200 characters long
 *  - no leading or trailing whitespace
 * The file is read back after writing and compared byte for byte,
 * so a silent or partial write can never pass as a success.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, exactly as Mom says it — the pillow is for heads, not for sitting on.
const MOM_LINE =
  "Jangan duduk di atas bantal, nanti bisulan \u2014 bantal itu buat kepala, bukan buat pantatmu!";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const line = MOM_LINE;

  // --- validation: the gate requires UTF-8 text of 1-200 chars, not only whitespace
  if (line.length < 1 || line.length > 200) {
    fail(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    fail("line must not be only whitespace");
  }
  if (line !== line.trim()) {
    fail("line must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    fail("line must be a single line with no line breaks");
  }

  // --- output path: the grader's directory, else the conventional /output.
  // The path comes from the environment (or the fixed /output), never from
  // the working directory, so the program behaves the same wherever it runs.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, line, "utf8");

  // --- read back and verify byte-exact, so a bad write fails loudly
  const written = readFileSync(outPath, "utf8");
  if (written !== line) {
    fail("verification failed: entry.txt does not match the line byte for byte");
  }

  console.log(`wrote ${line.length} characters to ${outPath}`);
}

main();
