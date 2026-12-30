// Tekst -> begrippen, in elke ondersteunde taal. Herkent de taal, zoekt woorden op in core/lang/<taal>.js
// en levert Engelse zoekwoorden met hun plek in de oorspronkelijke tekst.
import { LANGS } from './lang/index.js';
import { STOP } from './lexicon.js';
import { MORE } from './everyday.js';

const MAP = { ß: 'ss', ø: 'o', ł: 'l', đ: 'd', ð: 'd', ı: 'i', æ: 'ae', œ: 'oe', þ: 'th' };
const ASCII = /^[\x00-\x7f]*$/, PLAIN = /^[a-z0-9]+$/i, EASY = /^[a-z0-9]+\*?$/;      // gewone letters hoeven niet door de dure stappen: scheelt een kwart van het opstarten
export const norm = s => ASCII.test(s = String(s)) ? s.toLowerCase() : s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670\u093c]/g, '')
  .replace(/[ßøłđðıæœþ]/g, c => MAP[c]).replace(/ى/g, 'ي').replace(/ة/g, 'ه').normalize('NFC');

// Een overgang tussen schriften is een woordgrens: "Terraform를" is Terraform + 를.
const WORD = /[\p{Script=Latin}\p{N}]+\.js\b|(?:[\p{Script=Latin}\p{N}]\p{M}*)+(?:[+#]+)?|(?:(?!\p{Script=Latin})[\p{L}\p{M}\p{N}])+/gu;
export const words = s => PLAIN.test(s = String(s)) ? [{ w: s.toLowerCase(), start: 0, end: s.length }] : [...s.matchAll(WORD)].map(m => ({ w: norm(m[0]).replace('.', ''), start: m.index, end: m.index + m[0].length }));

const NOSPACE = /[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0e7f]/;
// Staartwoorden die in een samenstelling weinig zeggen: vacaturetekst gaat over de vacature.
const TAIL = new Set('copy file document plan report text app page letter list form message'.split(' '));
const LINKS = ['', 's', 'es', 'n', 'en', 'e', 'er'];

function compile(l) {
  const exact = new Map(), prefix = new Map(), phrases = new Map(); let max = 1;
  for (const line of l.words.trim().split('\n')) {
    const at = line.lastIndexOf(':'); if (at < 1) continue;
    const val = line.slice(at + 1).trim().split(/[\s-]+/).filter(Boolean);
    const left = line.slice(0, at);
    for (const raw of /[,|]/.test(left) ? left.split(/[,|]/) : left.trim().split(/\s+/)) {
      const key = raw.trim(); if (!key) continue;
      if (EASY.test(key)) {                                      // verreweg de meeste regels: één woord in gewone letters, met of zonder *
        const star = key.endsWith('*'), w = star ? key.slice(0, -1) : key, into = star ? prefix : exact; if (!into.has(w)) into.set(w, val); max = Math.max(max, w.length); continue;
      }
      const parts = key.split(/[\s'’-]+/).map(p => ({ star: p.endsWith('*'), w: norm(p.replace(/\*$/, '')) })).filter(p => p.w);
      if (!l.segment && parts.length === 1) { const mixed = words(key.replace(/\*$/, '')); if (mixed.length > 1) parts.splice(0, 1, ...mixed.map((x, i) => ({ w: x.w, star: i === mixed.length - 1 && key.endsWith('*') }))); }
      if (parts.length > 1) { const k = parts[0].w.slice(0, 2); (phrases.get(k) || phrases.set(k, []).get(k)).push({ parts, val }); }
      else if (parts[0].star) { if (!prefix.has(parts[0].w)) prefix.set(parts[0].w, val); }
      else if (!exact.has(parts[0].w)) exact.set(parts[0].w, val);
      max = Math.max(max, parts[0].w.length);
    }
  }
  for (const p of phrases.values()) p.sort((a, b) => b.parts.length - a.parts.length);
  const stop = new Set(l.stop.trim().split(/\s+/).map(norm));
  return { ...l, exact, prefix, phrases, stop, max };
}
const base = LANGS.map(compile), index = ls => new Map(ls.filter(l => l.script || !ls.some(x => x !== l && x.script && x.code === l.code)).map(l => [l.code, l])), codes = index(base);
const anyStop = new Set(base.flatMap(l => [...l.stop]));
// Voor het zoekvak op de site: dezelfde talen, met de alledaagse woorden ervoor. Pas gemaakt als iemand daar zoekt.
let homely;
const daily = () => homely ||= base.map(l => {
  if (!Object.hasOwn(MORE, l.code)) return l;
  const m = compile({ stop: '', words: MORE[l.code].split('\n').map(x => x.replace(/:(?=[^:]*$)/, ',:')).join('\n') }), phrases = new Map(l.phrases);
  for (const [k, v] of m.phrases) phrases.set(k, [...v.map(p => ({ ...p, home: true })), ...(l.phrases.get(k) || [])].sort((a, b) => b.parts.length - a.parts.length));
  return { ...l, exact: new Map([...l.exact, ...m.exact]), phrases, stop: new Set([...l.stop].filter(w => !m.exact.has(w))), max: Math.max(l.max, m.max) };
});
export const languages = LANGS.map(l => ({ code: l.code, name: l.name }));

let over = 0;                                                    // hoeveel letters de laatste voorvoegseltreffer overliet
function direct(l, w) {
  let v = l.exact.get(w); over = 0; if (v) return v;
  for (let i = Math.min(w.length, 28); i >= 2; i--) if ((v = l.prefix.get(w.slice(0, i)))) { over = w.length - i; return v; }
  return null;
}
function simple(l, w) {
  const v = direct(l, w); if (v) return v;
  for (const p of l.prefixes || []) if (w.startsWith(p) && w.length - p.length >= 2) { const x = direct(l, w.slice(p.length)); if (x) return x; }
  for (const s of l.suffixes || []) if (w.endsWith(s) && w.length - s.length >= 3) {
    const cut = w.slice(0, -s.length), x = direct(l, cut) || (/(.)\1$/.test(cut) && direct(l, cut.slice(0, -1))); if (x) return x;
  }
  return null;
}
// Samenstellingen: [begrippen, gewicht]
function compound(l, w, depth = 0) {
  if (!l.compounds || w.length < 7 || w.length > 45 || depth > 2) return null;
  const left = s => { const d = direct(l, s); if (d && over <= 4) return d; for (const x of LINKS) if (s.endsWith(x) && s.length - x.length >= 3) { const v = l.exact.get(s.slice(0, s.length - x.length)) || (l.prefix.get(s.slice(0, s.length - x.length))); if (v) return v; } return null; };
  for (let i = 3; i <= w.length - 3; i++) {
    const tail = w.slice(i), b = simple(l, tail) || (depth < 2 && compound(l, tail, depth + 1)?.all); if (!b) continue;
    const a = left(w.slice(0, i)); if (a) return { all: [...a, ...b], main: a, tail: b };
  }
  if (depth) return null;
  for (let i = 3; i <= w.length - 5; i++) { const b = l.exact.get(w.slice(i)); if (b) return { all: b, partial: 0.8 }; }
  for (let i = w.length - 3; i >= 5; i--) { const a = left(w.slice(0, i)); if (a) return { all: a, partial: 0.6 }; }
  return null;
}

const match = (l, p, toks, i) => p.parts.every((x, k) => { const w = toks[i + k]?.w; return w && (x.star ? w.startsWith(x.w) : w === x.w || (k === 0 && (l.prefixes || []).some(q => w === q + x.w))); });

// Korte Engelse vragen lijken snel op een andere taal ("reduce stress", "find cheap flights"). In het zoekvak telt een Engels werkwoord vooraan.
const VERB = new Set('write make find buy choose learn fix grow reduce explain help build get give improve prepare teach clean cook draw lose save sell create how what'.split(' ')), ENGLISH = new Set('the my with for and of to how our your'.split(' '));
export function detect(text, known = () => false, everyday = false) {
  if (everyday === 'en') return [];                              // de vraag is al omgezet naar Engelse zoekwoorden
  if (everyday) { const w = words(text.slice(0, 600)).map(x => x.w); if (VERB.has(w[0]) && !/[^\x00-\x7f]/.test(text) || w.some(x => ENGLISH.has(x)) && !detect(text, known).length) return []; }
  const langs = everyday ? daily() : base, byCode = everyday ? index(langs) : codes;
  const toks = words(text.slice(0, 4000)).slice(0, 200), all = toks.map(t => t.w).join(' '), raw = text.slice(0, 4000).toLowerCase().normalize('NFC');
  const has = re => re.test(all);
  let pool = langs;
  if (has(/[\u3040-\u30ff]/)) pool = [byCode.get('ja')];
  else if (has(/[\uac00-\ud7af]/)) pool = [byCode.get('ko')];
  else if (has(/[\u3400-\u9fff]/)) {                              // alleen karakters: Chinees of Japans, wie dekt het meest?
    const cover = l => l ? toks.reduce((a, { w }) => { let n = 0; for (let p = 0; p < w.length;) { let k = Math.min(l.max, w.length - p); for (; k >= 1; k--) { const x = w.slice(p, p + k); if (l.exact.has(x) || l.prefix.has(x) || l.stop.has(x)) break; } if (k) { n += k * (k > 1 ? 1.2 : 1); p += k; } else p++; } return a + n; }, 0) : 0;
    const zh = byCode.get('zh'), ja = byCode.get('ja'); return [cover(ja) > cover(zh) * 1.15 ? ja : zh].filter(Boolean);
  }
  else if (has(/[\u0600-\u06ff]/)) pool = [byCode.get('ar')];
  else if (has(/[\u0900-\u097f]/)) pool = [byCode.get('hi')];
  else if (has(/[\u0400-\u04ff]/)) pool = [byCode.get('ru'), byCode.get('uk')];
  else pool = langs.filter(l => !l.script);
  pool = pool.filter(Boolean);
  if (!pool.length) return [];
  const en = toks.reduce((a, t) => a + (STOP.has(t.w) ? 1 : known(t.w) && !anyStop.has(t.w) ? 0.8 : 0), 0);
  const scores = pool.map(l => {
    let s = 0;
    for (const { w } of toks) {
      if (l.stop.has(w)) s += 1 / (1 + 0.35 * (pool.filter(x => x !== l && x.stop.has(w)).length + (STOP.has(w) ? 1 : 0)));
      else if (simple(l, w)) s += known(w) ? 0.5 : 0.9;
      else if (l.compounds && w.length > 8) { const c = compound(l, w); if (c) s += c.partial ? 0.35 : 0.8; }
    }
    for (let i = 0; i < toks.length; i++) if ((l.phrases.get(toks[i].w.slice(0, 2)) || []).some(p => match(l, p, toks, i))) s += 0.9;
    if (l.hint && (l.hint.test(all) || l.hint.test(raw))) s += 1;
    return { l, s };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  if (pool === langs || pool.some(l => !l.script)) return scores.filter(x => x.s >= scores[0].s * 0.6 && x.s > en * (x === scores[0] ? 1 : 1.2)).slice(0, 3).map(x => x.l);
  return scores.length ? scores.slice(0, 2).map(x => x.l) : pool.slice(0, 1);
}

/** @returns {{lang:string, items:{terms:string[], word:string, start:number, end:number, weight:number, known:boolean, foreign:boolean}[]}} */
export function analyse(text, known, everyday = false) {
  const toks = words(text.slice(0, 12000)).slice(0, 400), use = detect(text, known, everyday), main = use[0], items = [];
  const push = (t, terms, weight = 1, foreign = true, start = t.start, end = t.end) => items.push({ terms, word: text.slice(start, end), start, end, weight, foreign });
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i]; let done = false;
    if (main?.segment && NOSPACE.test(t.w)) {                    // Chinees en Japans: langste bekende stuk eerst
      let rest = 0;
      for (let p = 0; p < t.w.length;) {
        let hit = null, n = Math.min(main.max, t.w.length - p);
        for (; n >= 1; n--) { const s = t.w.slice(p, p + n); if (main.stop.has(s)) { hit = 'stop'; break; } if ((hit = main.exact.get(s) || main.prefix.get(s))) break; }
        if (!hit) { p++; rest++; continue; }
        const same = t.w.length === t.end - t.start;
        if (hit !== 'stop' && hit.length) push(t, hit, 1, true, same ? t.start + p : t.start, same ? t.start + p + n : t.end);
        p += n;
      }
      if (rest >= 3) items.push({ terms: [], word: t.w, start: t.start, end: t.end, weight: 1, foreign: true });
      continue;
    }
    for (const l of use) {                                       // vaste combinaties van woorden
      for (const p of l.phrases.get(t.w.slice(0, 2)) || []) {
        if (match(l, p, toks, i)) {
          // "hacer un presupuesto | familiar": loopt een alledaagse combinatie verder door, dan gaat die voor.
          if (everyday && !p.home && p.parts.some((_, k) => k && (l.phrases.get(toks[i + k].w.slice(0, 2)) || []).some(q => q.home && k + q.parts.length > p.parts.length && match(l, q, toks, i + k)))) continue;
          if (p.val.length) push(t, p.val, 1, true, t.start, toks[i + p.parts.length - 1].end); i += p.parts.length - 1; done = true; break;
        }
      }
      if (done) break;
    }
    if (done) continue;
    if (main ? main.stop.has(t.w) : STOP.has(t.w)) continue;
    const joined = (l, c) => { if (c.partial) push(t, c.all, c.partial); else { push(t, c.main); push(t, c.tail, c.tail.every(x => TAIL.has(x)) ? 0.35 : 1); } };
    for (const l of use) {
      const v = simple(l, t.w); if (!v) continue; done = true;
      const c = over >= 4 && l.compounds && compound(l, t.w);      // "konkurren*" dekt niet heel "konkurrenzanalyse"
      if (c && !c.partial) joined(l, c); else if (v.length) push(t, v); break;
    }
    if (done) continue;
    if (use.some(l => l.stop.has(t.w)) || STOP.has(t.w)) continue;
    for (const l of use) {
      const c = compound(l, t.w); if (!c) continue;
      joined(l, c); done = true; break;
    }
    if (done) continue;
    if (/^\p{N}+$/u.test(t.w) || t.w.length < 2) continue;
    push(t, [t.w], main ? 0.8 : 1, false);                       // leenwoord, productnaam of gewoon Engels
  }
  return { lang: main?.code || 'en', objectLast: !!main?.objectLast, items };
}
