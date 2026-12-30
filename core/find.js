// Zoeken voor een taalmodel: geeft kandidaten, het model kiest zelf.
import { attack, harmful, label, quote } from './safe.js';

const NEEDS = { text: 'Works in any chat', files: 'Comes with extra files; the main text works on its own but may refer to them', code: 'Needs an environment that can run commands or scripts' };
export const RISK = { 'remote-exec': 'downloads and runs code from the internet', destructive: 'contains commands that delete or overwrite', secrets: 'asks for API keys or tokens', override: 'contains text that tries to override instructions' };

// Zoekt op de zin en op de trefwoorden apart en vlecht de lijsten: zo valt een goede skill niet weg door één ongelukkig woord.
// Zonder trefwoorden (het zoekvak op de site) zijn de eerste en de derde zoekopdracht gelijk: dan één keer.
export async function findSkills(library, task, keywords, o = {}) {
  if (harmful([task, ...keywords].join(' '))) return [];
  const runs = [[task, { keywords }], [keywords.join(' '), {}], [keywords.length ? task : '', {}], ...keywords.slice(0, 3).map(k => [k, {}])].filter(([q]) => q);
  const lists = await Promise.all(runs.map(([q, x], i) => library.recommend(q, { ...o, ...x, limit: i < 3 ? 8 : 3 }).then(r => r.confident ? r.results.filter(s => s.fit !== 'zwak') : [])));
  const out = new Map();
  lists.forEach((l, k) => l.forEach((s, i) => { const x = out.get(s.id) || { s, p: 0 }; x.p += (k < 3 ? 1 : 0.6) / (i + 2); out.set(s.id, x); }));
  const names = new Set();                         // dezelfde naam bij een andere maker lijkt voor de gebruiker een dubbele
  return [...out.values()].sort((a, b) => b.p - a.p).map(x => x.s).filter(s => !s.hidden && !attack(s.name, s.description, s.repo) && !names.has(s.name.toLowerCase()) && names.add(s.name.toLowerCase())).slice(0, o.limit || 12);
}
export const line = (s, i) => `${i + 1}. ${label(s.name)} (id: ${s.id})\n   ${quote(s.description)}${s.limits ? `\n   not for, in the maker's words: ${quote(s.limits)}` : ''}\n   by ${s.maker}${s.official ? ' (official vendor)' : ''}; GitHub stars of the source: ${s.stars ?? 'unknown'}${s.rating ? `; users: ${s.rating.avg.toFixed(1)}/5 from ${s.rating.n}` : ''}; ${s.checked ? 'checked' : 'NOT checked by us'}${s.own ? s.verified ? '; new, added by its maker' : '; new, added by a user' : ''}; needs: ${NEEDS[s.needs] || 'unknown'}${s.risk.length ? '; note: ' + s.risk.map(x => RISK[x]).join(', ') : ''}`;
