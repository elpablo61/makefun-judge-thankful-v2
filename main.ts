// Make the AI judge feel thankful — v2
// Writes one short text (273 bytes) to /output/entry.txt: a quiet night-shift
// vignette that thanks the judge reading it, by showing — not saying —
// that someone remembered the reader. Present tense, one small object
// (warm bread), one figure (Mrs. Okafor), one animal (a moth), and a slow,
// warm landing with nothing explained. Entry text is 273 bytes: inside the
// 195–280 calibration window and well under the 1,000-character gate.
// Finisher touch: output write is a single atomic writeFileSync of ENTRY.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 3:05 Mrs. Okafor slides warm bread across the nurses' station and goes back to her rounds without a word. " +
  "A moth rests on the rim of your cup. " +
  "You eat standing up, slowly, the way tired people eat when someone remembered them. " +
  "The ward is quiet. The bread is still warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
