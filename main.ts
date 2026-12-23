// Empty mug, 3 PM: one text, 160 characters or fewer.
// The mug is thirsty, a little dramatic, and keeping score against the plant.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "hi. it's your mug. it's 3pm, i'm empty, and the plant has had water twice. i am not jealous, i am simply filing a refill request with HR.";

if (line.includes('\n')) throw new Error('the text must be one line');
if (line.length > 160) throw new Error(`the text rambled: ${line.length} characters, gate is 160`);
if (line.length < 80) throw new Error('the text ended before the drama landed');
if (!/3pm/.test(line)) throw new Error('the mug forgot what time it is');
if (!/empty/.test(line)) throw new Error('the mug forgot it is empty');
if (!/refill/.test(line)) throw new Error('the mug never asked for the refill');
if (/https?:|www\.|#/.test(line)) throw new Error('plain text only: no URLs or hashtags');
if (line !== line.trim()) throw new Error('the line left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the line stumbled over a double space');
if (!line.endsWith('with HR.')) throw new Error('the punchline must land late, with HR');
if (!/plant/.test(line)) throw new Error('the mug forgot the plant it is not jealous of');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`mug text handed in (${line.length}/160 characters):`);
console.log(line);
