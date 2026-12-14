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
// The brief also asks for a single sentence, so guard that too:
// exactly one sentence-ending mark, at the very end.
const chars = [...line].length;
const sentenceEnds = [...line].filter((c) => '.!?'.includes(c)).length;
if (
  chars < 1 ||
  chars > 160 ||
  line.includes('\n') ||
  line.trim() === '' ||
  sentenceEnds !== 1 ||
  !line.endsWith('.')
) {
  throw new Error(
    `entry must be one sentence of 1-160 chars on one line, got ${chars} chars, ${sentenceEnds} sentence ends`,
  );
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
