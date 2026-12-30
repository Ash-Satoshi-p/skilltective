// Schrijft één indexdeel (opbouw: zie core/library.js). Gebruikt door build-library.js en add-skills.js.
import { K1, MAGIC, hash32 } from '../core/library.js';

export const plain = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/** list: skills met nameT, descT, kwT, aliasT, prior, pop, needs, niche. every: ook zeldzame woorden uit de beschrijving bewaren. */
export function segmentFile(list, every) {
  const avg = { n: 0, d: 0, k: 0 }; for (const s of list) { avg.n += s.nameT.length / list.length; avg.d += s.descT.length / list.length; avg.k += Math.max(1, s.kwT.length) / list.length; }
  const post = new Map();
  list.forEach((s, i) => {
    const e = new Map(), put = (toks, w, b, len, mean) => { for (const t of toks) { const x = e.get(t) || [0, 0]; x[0] += w / (1 - b + b * len / mean); if (toks === s.nameT) x[1] = 128; e.set(t, x); } };
    put(s.nameT, 3.2, 0.3, s.nameT.length, avg.n); put(s.aliasT, 2.6, 0, 1, 1); /* bij een redactiekeuze zeggen de taken waar de skill voor is; de beschrijving weegt dan minder */ put(s.descT, s.aliasT.length ? 0.7 : 1, 0.6, s.descT.length, avg.d); put(s.kwT, 0.45, 0.2, s.kwT.length, avg.k);
    for (const [t, [tf, name]] of e) { let l = post.get(t); if (!l) post.set(t, l = []); l.push(i, Math.max(1, Math.round(tf / (tf + K1) * 127)) | name); }
  });
  const terms = [...post.keys()].filter(t => t && t.length < 40 && (post.get(t).length > 2 || every || post.get(t)[1] & 128)).sort();
  const start = new Uint32Array(terms.length + 1), dfs = new Uint32Array(terms.length), bytes = [];
  terms.forEach((t, i) => { start[i] = bytes.length; const l = post.get(t); dfs[i] = l.length / 2; let prev = -1; for (let j = 0; j < l.length; j += 2) { let g = l[j] - prev - 1; prev = l[j]; while (g > 127) { bytes.push(g & 127 | 128); g >>>= 7; } bytes.push(g, l[j + 1]); } });
  start[terms.length] = bytes.length; const text = Buffer.from(terms.join('\n')), n = list.length, u32 = a => { const x = Uint32Array.from(a); return Buffer.from(x.buffer); }, u8 = f => Buffer.from(list.map(f));
  return { terms: terms.length, data: Buffer.concat([u32([MAGIC, n, terms.length, text.length, bytes.length]), u32(list.map(s => hash32(s.id))), u32(list.map(s => hash32(plain(s.name)))), Buffer.from(start.buffer), Buffer.from(dfs.buffer),
    u8(s => Math.min(255, new Set(s.nameT).size)), u8(s => Math.min(255, s.prior)), u8(s => s.pop), u8(s => s.needs), u8(s => s.niche), text, Buffer.from(bytes)]) };
}
