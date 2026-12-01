import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// Pets Complain: One Line, One Laugh — one line, at most 140 characters.
const ENTRY =
  "You leave to 'make money for my food,' come home smelling like other dogs, and I'M the one getting a lecture.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
