// The Funniest One-Line Late Excuse — make.fun entry program.
// Node 22, standard library only. Writes the one excuse line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt in the grader).
// The excuse: stuck behind a man parallel-parking since 2019, and by
// his third attempt the whole street was too invested to leave.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Sorry I'm late - I got stuck behind a man parallel-parking since " +
  '2019, and by his third attempt the whole street was too invested ' +
  'to leave.';

// Gate guard, checked before writing: 1-160 characters, one line,
// not only white space — exactly what the sealed scorer accepts.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.includes('\n') || line.trim() === '') {
  throw new Error(`entry line must be 1-160 chars on one line, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, line + '\n', 'utf8');

// Verify after write: the gate reads exactly these bytes.
const written = readFileSync(outFile, 'utf8');
if (written !== line + '\n') {
  throw new Error('entry.txt verification failed after write');
}
