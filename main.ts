// The Houseplant's Complaint, One Line — program/v1 micro entry.
//
// Writes exactly one line — the text a thirsty houseplant sends its owner
// after a week without water — to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). No trailing newline: the gate counts
// 1-140 UTF-8 characters, and the line itself is the entry.
//
// The line: the plant is not begging. Its leaves are crisping dry while
// the owner mists their own face with an expensive spray — a deadpan
// accusation, not a cute plea, and the last word is the whole joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My leaves are crisping while you mist your face with a $40 spray. Cool.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
