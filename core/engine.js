// Skilltective-motor: prompt erin, gerangschikte skills eruit.
// Geen afhankelijkheden en geen netwerk, zodat dezelfde code in de browser, de extensie en de server draait.
import { SYN, STOP, WEAK, PHRASES, PAIRS, NEVER } from './lexicon.js';
import { analyse, norm, words } from './text.js';
export { languages } from './text.js';


export const PRIOR = { mean: 3.5, weight: 5 }; // een nieuwe skill begint op 3,5 met het gewicht van vijf stemmen

const plain = norm;
const rawWords = s => words(s).map(x => x.w);

const ENDS = [[/ization$/, 'ize'], [/(?<=[a-z]{4})ations?$/, 'ate'], [/(?<=[a-z]{3})ing$/, ''], [/(?<=[a-z]{3})ed$/, ''], [/(?<=[a-z]{4})ment$/, '']], stems = new Map();
export function stem(w) {
  let v = stems.get(w); if (v !== undefined) return v;
  if (stems.size > 20000) stems.clear(); v = cut(w); if (w.length < 40) stems.set(w, v); return v;
}
function cut(w) {
  if (w.length < 4 || /\d/.test(w)) return w;
  if (/ies$/.test(w) && w.length > 4) return w.slice(0, -3) + 'y';
  if (/(ss|us|is)$/.test(w)) return w;
  if (/(sses|shes|ches|xes|zes)$/.test(w)) w = w.slice(0, -2);
  else if (/s$/.test(w)) w = w.slice(0, -1);
  for (const [re, add] of ENDS) {
    if (re.test(w)) {
      w = w.replace(re, add);
      if (!add && /([bdfgmnprt])\1$/.test(w)) w = w.slice(0, -1);
      break;
    }
  }
  return w.length > 4 && w.endsWith('e') ? w.slice(0, -1) : w;
}

export const tokenize = s => rawWords(s).filter(w => w.length > 1 && !STOP.has(w)).map(stem);

// Eén begrip per woord in de prompt; elk begrip kent varianten met een gewicht.
export function parsePrompt(prompt, known = () => false, everyday = false) {
  prompt = prompt.slice(0, 12000);
  const { lang, objectLast, items } = analyse(prompt, known, everyday), concepts = [], seen = new Map(), low = plain(prompt);
  for (const [re, add] of PHRASES) {
    const m = low.match(re); if (!m) continue;
    const at = low.length === prompt.length ? m.index : 0;
    items.unshift({ terms: add.split(' '), word: m[0], start: at, end: low.length === prompt.length ? at + m[0].length : 0, weight: 1 });
  }
  const pair = lang === 'en' ? PAIRS.flatMap(re => { const m = low.match(re); return m ? [[m.index, m.index + m[0].length]] : []; }) : [];
  for (const it of items) {
    if (!it.terms.length) { concepts.push({ word: it.word, label: '', terms: new Map(), n: 1, weight: 1, spans: [[it.start, it.end]], weak: false }); continue; }
    // Zijn alle vertaalde woorden zwak (business + plan), dan is de combinatie toch betekenisvol.
    const strong = (it.foreign && it.terms.length > 1 && it.terms.every(b => WEAK.has(b) || STOP.has(b))) || pair.some(([a, z]) => it.start >= a && it.end <= z);
    for (const b of it.terms) {
      if (STOP.has(b)) continue;
      const main = stem(b), had = seen.get(main);
      if (had) { had.n++; had.scale = Math.max(had.scale, it.weight); had.spans.push([it.start, it.end]); continue; }
      const terms = new Map([[main, 1]]);
      for (const x of (Object.hasOwn(SYN, b) ? SYN[b] : Object.hasOwn(SYN, main) ? SYN[main] : '').split(' ')) if (x && !terms.has(stem(x))) terms.set(stem(x), 0.6);
      const c = { word: it.word, label: b, terms, n: 1, scale: it.weight, spans: [[it.start, it.end]], weak: WEAK.has(b) && !strong, mapped: it.foreign !== false && !!it.foreign };
      seen.set(main, c); concepts.push(c);
    }
  }
  if (!concepts.some(c => !c.weak && c.label)) for (const c of concepts) if (c.weak && !NEVER.has(c.label)) c.weak = false;   // "proces" als enige woord telt gewoon
  return { lang, objectLast, concepts };
}

export function bayes(rating) {
  const n = rating?.n || 0, sum = rating?.sum || 0;
  return (PRIOR.mean * PRIOR.weight + sum) / (PRIOR.weight + n);
}

