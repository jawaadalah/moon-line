// The 3 a.m. Promise — the Moon finally answers back to the late-night promises
// whispered up at it. One line, 97 characters: the Moon has heard this exact
// promise before — last Tuesday, and the Tuesday before that. Repetition is the
// punchline: the promise is always new to the wisher, never to the Moon.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when the grader sets it).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I heard your 3 a.m. promise to change. I also heard it last Tuesday. And the Tuesday before that.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file's byte count is the tie-break, so every byte counts.
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
