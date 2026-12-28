// Een klein indexdeel in het geheugen, voor skills die mensen zelf toevoegen. Zelfde weging als scripts/build-library.js.
import { tokenize } from './engine.js';
import { LANGS } from './lang/index.js';
import { STOP } from './lexicon.js';
import { analyse, norm, words } from './text.js';

// Beschrijving niet in het Engels? Dan ook vertaalde kernwoorden opnemen, zodat iedereen de skill kan vinden.
const otherStop = new Set(LANGS.flatMap(l => l.stop.trim().split(/\s+/).map(norm)).filter(x => !STOP.has(x) && x.length > 1)), SCRIPT = /[^\u0000-\u024f\u1e00-\u1eff\u2000-\u2bff\ufe00-\ufe0f\u{1f000}-\u{1faff}]/u;
export const foreign = s => { if (!SCRIPT.test(s)) { const w = words(s).slice(0, 40); return w.length > 0 && w.filter(x => otherStop.has(x.w)).length >= Math.max(2, w.length * 0.15) && w.filter(x => STOP.has(x.w)).length / w.length < 0.12; } const w = words(s).slice(0, 40); return w.length && w.filter(x => STOP.has(x.w)).length / w.length < 0.12; };

const MEAN = { name: 2.7, desc: 30 }, plain = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
/** docs: {id, name, description, needs: 1|2|3, stars, verified} */
export function memorySegment(docs, first, { K1, hash32, niche = [] }) {
  const n = docs.length, f32 = () => new Float32Array(n), u8 = f => Uint8Array.from(docs, f), names = [], post = new Map();
  docs.forEach((s, i) => {
    const nameT = tokenize(s.name.replace(/([a-z])([A-Z])/g, '$1 $2')); let descT = tokenize(s.description); names.push(nameT);
    if (foreign(s.description)) { const a = analyse(s.description), t = a.lang === 'en' ? [] : a.items.filter(x => x.foreign).flatMap(x => x.terms).flatMap(tokenize); if (t.length) descT = [...new Set([...t, ...descT.filter(x => /^[a-z0-9]+$/.test(x))])]; }
    const e = new Map(), put = (toks, w, b, mean, isName) => { for (const t of toks) { const x = e.get(t) || [0, 0]; x[0] += w / (1 - b + b * toks.length / mean); if (isName) x[1] = 128; e.set(t, x); } };
    put(nameT, 3.2, 0.3, MEAN.name, true); put(descT, 1, 0.6, MEAN.desc, false);
    for (const [t, [tf, name]] of e) { let l = post.get(t); if (!l) post.set(t, l = []); l.push(i, Math.max(1, Math.round(tf / (tf + K1) * 127)) | name); }
  });
  const list = [...post.keys()].filter(t => t && t.length < 40), start = new Uint32Array(list.length + 1), df = new Uint32Array(list.length), bytes = [];
  list.forEach((t, i) => { start[i] = bytes.length; const l = post.get(t); df[i] = l.length / 2; let prev = -1; for (let j = 0; j < l.length; j += 2) { let g = l[j] - prev - 1; prev = l[j]; while (g > 127) { bytes.push(g & 127 | 128); g >>>= 7; } bytes.push(g, l[j + 1]); } }); start[list.length] = bytes.length;
  return {
    n, first, start, df, post: Uint8Array.from(bytes), terms: new Map(list.map((t, i) => [t, i])), idHash: Uint32Array.from(docs, s => hash32(s.id)), nameHash: Uint32Array.from(docs, s => hash32(plain(s.name))),
    nameLen: u8((s, i) => Math.min(255, new Set(names[i]).size)), kind: u8(s => s.needs), niche: u8(s => words(s.name.replace(/[-_]/g, ' ')).map(x => niche.indexOf(x.w) + 1).find(x => x) || 0),
    pop: u8(s => Math.min(255, Math.round(Math.log10(1 + (s.stars || 0)) * 42))), prior: u8(s => Math.round(200 * (s.verified ? 0.84 : 0.8) * (1 + 0.05 * Math.min(1, Math.log10(1 + (s.stars || 0)) / 5)))),
    sum: f32(), cover: f32(), tmp: f32(), extra: f32(), hit: new Uint8Array(n), strong: new Uint8Array(n), names: new Uint8Array(n), ctx: new Uint8Array(n),
  };
}
