// Alle taalprompts tegen de echte bibliotheek: node test/langlib.js [code ...] [-v]
import fs from 'node:fs';
import { openLocal } from './open.js';
import { dev, held, none } from './prompts.js';
const v = process.argv.includes('-v'), pick = process.argv.slice(2).filter(x => x !== '-v'), lib = await openLocal(); await lib.complete;
const sets = { basis: [...dev, ...held, ...none.map(p => [p, null])] };
for (const f of fs.readdirSync(new URL('./lang/', import.meta.url))) sets[f.replace('.js', '')] = (await import('./lang/' + f)).default;
let A = 0, B = 0, N = 0;
for (const [c, set] of Object.entries(sets)) {
  if (pick.length && !pick.includes(c)) continue; let ok = 0, five = 0; const bad = [];
  for (const [p, re] of set) {
    const r = await lib.recommend(p, { limit: 5 }), k = re ? (r.confident ? r.results.findIndex(x => re.test(x.name)) : -1) : r.confident ? -1 : 0;
    if (k === 0) ok++; if (k >= 0) five++;
    if (k !== 0) bad.push(`  ${k} [${r.language}] ${p}\n      ${r.understood.map(u => u.word + '→' + (u.as || '?')).join(' ')}\n      ${r.confident ? '' : 'NIET ZEKER '}${r.results.map(x => (x.checked ? '✓' : '·') + x.name + ':' + x.relevance.toFixed(2)).join('  ')}`);
  }
  console.log(`${c}: top1 ${ok}/${set.length} top5 ${five}`); if (v) console.log(bad.join('\n')); A += ok; B += five; N += set.length;
}
console.log(`totaal top1 ${A}/${N}, top5 ${B}/${N}`);
