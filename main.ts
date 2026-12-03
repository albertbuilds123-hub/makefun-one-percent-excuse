// Entry for make.fun's "The One Percent Excuse" bounty
// (u-pad1221-the-one-percent-excuse-81abf91a), Node 22, stdlib only.
//
// The task: the funniest one-line excuse a laptop gives for dying at one
// percent battery. A judge model reads entries in pairs, picks the funnier
// of the two, and keeps going; voice, timing and a fresh angle all count,
// and a plain statement about a dead battery does not.
//
// The line below is built for that brief, in the laptop's own voice. It
// gives the battery a motive — pure spite — and a sense of timing: it held
// on for an hour, then chose the exact second the important document
// opened to die. The joke is that the laptop was never struggling; it was
// waiting. That fresh angle (malice, not failure) is what makes it a
// punchline instead of a status report. The line runs about 115
// characters, inside the 200-character gate with room to spare.
//
// The program writes the line to /output/entry.txt and, before it does,
// checks it against the gate so a bad line fails loudly here instead of
// silently at the gate: UTF-8 text, 1 to 200 characters, not only
// whitespace, a single line. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself. Kept as one plain string so the file the judge reads
// is exactly these words, byte for byte — the trailing newline the program
// adds is the file's line ending, not part of the joke.
const LINE =
  "I survived on 1% for an hour out of pure spite, then died the exact second you opened the document that mattered.";

const MAX_CHARS = 200;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const problems = checkLine(LINE, MAX_CHARS);
if (problems.length > 0) {
  for (const p of problems) console.error(p);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);

/** Every gate limit the line breaks, one message each. */
function checkLine(line: string, maxChars: number): string[] {
  const found: string[] = [];
  if (line.trim().length === 0) {
    found.push('empty: the line is only whitespace');
  }
  if (line.length > maxChars) {
    found.push(`too long: the line is ${line.length} chars (max ${maxChars})`);
  }
  if (line.includes('\n')) {
    found.push('not one line: the line contains a newline');
  }
  return found;
}
