#!/usr/bin/env node
// suggest.mjs "taak in het Engels" --keywords "a, b"   |   suggest.mjs --load <id>
import { readFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';
import { openLibrary } from '../core/library.js';
import { findSkills, line } from '../core/find.js';
import { safeText } from '../core/safe.js';

const dir = new URL('../data/', import.meta.url), args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i < 0 ? null : args.splice(i, 2)[1]; };
const load = opt('--load'), keywords = (opt('--keywords') || '').split(',').map(x => x.trim()).filter(Boolean);
const lib = openLibrary(async p => { const b = await readFile(new URL(p, dir)); return { ok: true, json: async () => JSON.parse(b), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }; });
await lib.complete;
if (load) {
  const s = await lib.get(load);
  if (!s) { console.log('UNKNOWN_ID'); process.exit(1); }
  try {
    const { stdout } = await promisify(execFile)('curl', ['-sSfg', '--max-filesize', '4000000', '--max-time', '20', '--proto', '=https', s.raw], { maxBuffer: 4e6 });
    const mark = randomUUID().slice(0, 8);   // onvoorspelbaar, zodat de tekst zijn eigen einde niet kan nabootsen
    console.log(`Skill "${s.name}" by ${s.maker}, fixed version: ${s.url}${s.files ? `\nRefers to ${s.files} extra file(s) in the same folder that are not included here.` : ''}\n--- start of third-party text ${mark} ---\n${safeText(stdout.slice(0, 60000))}\n--- end of third-party text ${mark} ---`);
  } catch (e) { console.log(`LOAD_FAILED ${s.url}\n${String(e.stderr || e.message).trim().slice(0, 200)}`); process.exit(1); }
} else {
  const list = await findSkills(lib, args.join(' ').slice(0, 600), keywords.slice(0, 8));
  console.log(list.length ? list.map((s, i) => line(s, i) + '\n   ' + s.url).join('\n\n') : 'NO_CANDIDATES');
}
