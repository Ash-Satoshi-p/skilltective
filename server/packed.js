// Leest de ingepakte bibliotheek (scripts/pack-vercel.js) naast de code. Staat als eerste import in vercel/server.js:
// het uitpakken loopt dan al buiten de hoofdlijn terwijl de rest van de code nog laadt.
import { open, readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { brotliDecompress, zstdDecompress } from 'node:zlib';

const dir = new URL('../lib/', import.meta.url), unbr = promisify(brotliDecompress), unzst = promisify(zstdDecompress);
const quiet = p => { p.catch(() => {}); return p; }, json = p => quiet(readFile(new URL(p + '.br', dir)).then(b => unbr(b)).then(b => JSON.parse(b)));
const index = json('index.json'), repos = json('repos.json'), docs = quiet(open(new URL('docs.bin', dir))), docs2 = quiet(open(new URL('docs2.bin', dir)));      // docs2 en c.bin: skills die later zijn toegevoegd
// Grote brokken: met de gewone 16 kB per keer is de hoofdlijn langer bezig met aannemen dan de rest met uitpakken.
const raw = p => quiet(readFile(new URL(p + '.zst', dir)).then(b => unzst(b, { chunkSize: 4 << 20 }), () => readFile(new URL(p + '.br', dir)).then(b => unbr(b, { chunkSize: 4 << 20 })))), early = new Map(['a.bin', 'b.bin', 'c.bin'].map(p => [p, raw(p)]));
const whole = b => b.byteOffset === 0 && b.byteLength === b.buffer.byteLength ? b.buffer : b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);

export async function openPacked(p) {
  if (p === 'index.json') return { ok: true, json: () => index };
  if (!p.startsWith('d/')) { const b = await (early.get(p) || raw(p)); early.delete(p); return { ok: true, arrayBuffer: async () => whole(b) }; }
  const { offsets, offsets2, split = Infinity } = await index, k = parseInt(p.slice(2), 10), late = k >= split, o = late ? offsets2 : offsets, i = late ? k - split : k, b = Buffer.alloc(o[i + 1] - o[i]); await (await (late ? docs2 : docs)).read(b, 0, b.length, o[i]);
  return { ok: true, json: async () => {
    const [j, all] = [JSON.parse(await unbr(b)), await repos];
    for (const d of j) { while (d.length < 16) d.push(0); const r = all[d[3]]; d[3] = r[0]; d[4] = r[1]; d[14] = r[2]; d[11] = r[3]; d[6] ||= r[4] || 0; } return j;
  } };
}
