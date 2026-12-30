// Telt hoe vaak de eerste en de top 5 goed zijn, met de oordelen in judged-<set>.json. node test/quality/run.js dev > uit.json; node test/quality/score.js dev uit.json
// dev, held, second, third en fourth zijn inmiddels allemaal gebruikt om bij te stellen: voor een eerlijke meting is een nieuwe set nodig.
import fs from 'node:fs';
const [set, ...files] = process.argv.slice(2), ok = JSON.parse(fs.readFileSync(new URL(`./judged-${set}.json`, import.meta.url)));
for (const f of files) {
  const r = JSON.parse(fs.readFileSync(f)), good = (x, s) => ok[x.q]?.[s?.id] === 1, n = p => r.filter(p).length;
  console.log(`${f}: eerste goed ${n(x => good(x, x.got[0]))}/${r.length}, top 5 ${n(x => x.got.some(s => good(x, s)))}, niets getoond ${n(x => !x.got.length)}, eerste fout ${n(x => x.got.length && !good(x, x.got[0]))}, nog niet beoordeeld ${r.reduce((a, x) => a + x.got.filter(s => ok[x.q]?.[s.id] === undefined).length, 0)}`);
}
