// One Line: The Moon's Review of Earth
// Writes a single line (max 140 characters) in the voice of the Moon,
// reviewing Earth after watching it for four billion years.
// The line is a fixed string: the entry is the line itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I pull your tides for four billion years; you build a telescope, point it at me, and ask if I'm lonely. One star.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read-back verification: the file on disk must be byte-identical to the
// line, so a partial write or encoding surprise fails loudly instead of
// submitting a corrupted entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line (read-back check failed)");
}
