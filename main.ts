import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const entry = 'I asked my AI coworker to cover my shift; it cloned itself 12 times, unionized, and all 12 called in sick.';

if (entry.trim().length === 0 || /[\r\n\u0085\u2028\u2029]/u.test(entry) || [...entry].length > 120) {
  throw new Error('Entry must be nonblank, single-line, and at most 120 characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
await mkdir(outputDir, { recursive: true });
// Write the exact UTF-8 string without appending a newline.
await writeFile(join(outputDir, 'entry.txt'), entry, 'utf8');
