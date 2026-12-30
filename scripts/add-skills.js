// Vult de bibliotheek aan met nieuwe bronnen, zonder hem opnieuw te bouwen: een derde indexdeel (c.bin) achter de bestaande twee.
// node scripts/add-skills.js <map met opgehaalde repo's> <sterren.json {repo: aantal}> [minimaal aantal sterren]
// Opnieuw draaien vervangt de vorige aanvulling.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { tokenize } from '../core/engine.js';
import { inspect } from '../core/guard.js';
import { hash32 } from '../core/library.js';
import { NICHE } from '../core/lexicon.js';
import { attack } from '../core/safe.js';
import { foreign } from '../core/segment.js';
import { analyse, words } from '../core/text.js';
import { clean, front, limits, RISKS, TERMINAL, usable } from './parse.js';
import { plain, segmentFile } from './segment-file.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lib = path.join(root, 'data/lib'), [src, starFile, least = '100'] = process.argv.slice(2);
const json = p => JSON.parse(fs.readFileSync(p, 'utf8')), stars = new Map(Object.entries(json(starFile)).map(([k, v]) => [k.toLowerCase(), v]));
const official = new Set(json(path.join(root, 'official.json')).map(x => x.toLowerCase())), blocked = new Set(json(path.join(root, 'blocked.json')).map(x => x.skill.toLowerCase()));
const meta = json(path.join(lib, 'index.json')), SHARD = meta.shard; meta.segments = meta.segments.filter(s => s.file !== 'c.bin'); const first = meta.segments.reduce((a, s) => a + s.docs, 0);

// Wat er al staat: zelfde beschrijving, zelfde naam in dezelfde repo, of een id die al bezet is.
const same = (name, desc) => { const d = plain(desc); return d.length < 40 ? plain(name) + '|' + d : d.slice(0, 70); };
const have = new Set(), ids = new Set(), repos = new Set(); let kept = [];
for (let i = 0; i * SHARD < first; i++) { const rows = json(`${lib}/d/${i}.json`).slice(0, first - i * SHARD); for (const r of rows) { have.add(same(r[1], r[2])); have.add(r[3].toLowerCase() + '|' + plain(r[1])); ids.add(r[0]); repos.add(r[3].toLowerCase()); } if ((i + 1) * SHARD > first) kept = rows; }

function quality(s) {
  let q = Math.min(20, s.desc.length / 4) + (/\b(use (this |it )?(skill )?(when|for|whenever|to)|trigger|when (the )?user)/i.test(s.desc) ? 20 : 0);
  q += Math.min(20, s.words / 12.5) - (s.words > 6000 ? 5 : 0) + Math.min(10, s.heads * 3) + (/```|\bexample/i.test(s.body) ? 10 : 0) + (s.license ? 10 : 0) + (s.fresh ? 10 : 0);
  return Math.max(0, Math.min(100, Math.round(q)));
}
// Skills die alleen binnen het project van de maker iets doen, helpen een ander niet.
const INSIDE = /\b(this|our) (repo|repository|codebase|monorepo|project's|fork)\b|\b(in|for|of|to|from) the [\w./-]+ (repo|repository|codebase|monorepo)\b|本仓库|本项目/i, BENCH = /\bbenchmark(s)? (tasks?|suite)\b|\bexact JSON answer\b/i;
const out = [], why = {}, no = k => { why[k] = (why[k] || 0) + 1; };
const files = fs.readdirSync(src).filter(f => f.endsWith('.json')).map(f => json(path.join(src, f))).filter(r => !r.error && r.skills?.length).sort((a, b) => (stars.get(b.repo.toLowerCase()) || 0) - (stars.get(a.repo.toLowerCase()) || 0));
for (const r of files) {
  const key = r.repo.toLowerCase(), n = stars.get(key) || 0; if (n < +least && !repos.has(key)) { no('te weinig sterren'); continue; }
  for (const s of r.skills) {
    if (/(^|\/)(templates?|examples?|deprecated|archived?|i18n|locales?|translations?|l10n|tests?|fixtures?)\//i.test(s.path)) { no('voorbeeld of vertaling'); continue; }
    const p = front(s.text); if (!p) { no('geen kop'); continue; }
    const name = clean(p.fm.name || path.posix.basename(path.posix.dirname(s.path))), desc = clean(p.fm.description); if (!usable(name, desc)) { no('geen bruikbare beschrijving'); continue; }
    if (INSIDE.test(desc) || BENCH.test(desc)) { no('alleen voor eigen project'); continue; }
    if (blocked.has(`${key}|${name.toLowerCase()}`) || attack(name, desc, r.repo) || inspect(s.text).block?.length) { no('onveilig'); continue; }
    const risk = RISKS.filter(([, re]) => re.test(p.body)).map(x => x[0]); if (risk.includes('override')) { no('onveilig'); continue; }
    const k = same(name, desc), own = key + '|' + plain(name); if (have.has(k) || have.has(own)) { no('hadden we al'); continue; }
    const x = { name, desc, body: p.body, words: p.body.split(/\s+/).length, heads: (p.body.match(/^#{1,3} /gm) || []).length, license: p.fm.license || r.license, fresh: r.date && Date.now() - Date.parse(r.date) < 183 * 864e5 }, q = quality(x);
    if (q < 45 || x.words < 60) { no('te mager'); continue; }
    have.add(k); have.add(own);
    const slug = t => t.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}.]+/gu, '-').replace(/^[-.]+|[-.]+$/g, '').slice(0, 80), [o, rp] = r.repo.split('/');
    const id = [`${slug(o)}.${slug(name)}`, `${slug(o)}.${slug(rp)}.${slug(name)}`, `${slug(o)}.${slug(rp)}.${slug(name)}.${hash32(s.path).toString(36)}`].find(t => !ids.has(t)); if (!id) continue; ids.add(id);
    const y = { id, name, desc, repo: r.repo, ref: r.sha, path: s.path, stars: n, files: s.files, scripts: s.scripts, needs: s.scripts || TERMINAL.test(p.body) ? 3 : s.files ? 2 : 1, risk, date: r.date, official: official.has(key.split('/')[0]) ? 1 : 0, limits: limits(desc, p.body), q, body: p.body.slice(0, 30000) };
    y.nameT = tokenize(name.replace(/([a-z])([A-Z])/g, '$1 $2')); y.descT = tokenize(desc); y.aliasT = [];
    if (foreign(desc)) { const a = analyse(desc); if (a.lang !== 'en') { const t = a.items.filter(z => z.foreign).flatMap(z => z.terms).flatMap(tokenize); if (t.length) y.descT = [...new Set([...t, ...y.descT.filter(z => /^[a-z0-9]+$/.test(z))])]; } }
    out.push(y); repos.add(key);
  }
}
// Woorden die een skill kenmerken, gemeten binnen de aanvulling.
const df = new Map(), tfs = out.map(s => { const tf = new Map(); for (const t of tokenize(s.body.replace(/```[\s\S]*?```|https?:\S+/g, ' '))) if (t.length > 2 && t.length < 20 && /^[a-z]+$/.test(t)) tf.set(t, (tf.get(t) || 0) + 1); for (const t of tf.keys()) df.set(t, (df.get(t) || 0) + 1); return tf; });
const niche = [...NICHE];
out.forEach((s, i) => {
  const own = new Set([...s.nameT, ...s.descT]); s.kwT = [...tfs[i]].filter(([t, n]) => n > 1 && df.get(t) > 1 && !own.has(t)).map(([t, n]) => [t, (1 + Math.log(n)) * Math.log(out.length / df.get(t))]).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0]);
  s.niche = words(s.name.replace(/[-_]/g, ' ')).map(x => niche.indexOf(x.w) + 1).find(x => x) || 0; s.pop = Math.min(255, Math.round(Math.log10(1 + s.stars) * 42));
  s.prior = Math.round(200 * (0.9 + 0.1 * s.q / 100) * (1 + 0.05 * Math.min(1, Math.log10(1 + s.stars) / 5)) * (s.official ? 1.03 : 1)); delete s.body;
});
const { terms, data } = segmentFile(out, true); fs.writeFileSync(path.join(lib, 'c.bin'), data);
const cut = s => s.length > 420 ? s.slice(0, 417).replace(/\s\S*$/, '') + '…' : s, start = Math.floor(first / SHARD) * SHARD;
const rows = [...kept, ...out.map(s => [s.id, s.name, cut(s.desc), s.repo, s.ref, s.path, s.stars, s.files, s.scripts, s.needs, s.risk, s.date, 0, s.official, 0, s.limits || 0])];
for (const f of fs.readdirSync(lib + '/d')) if (parseInt(f, 10) * SHARD > start) fs.rmSync(`${lib}/d/${f}`);
for (let i = 0; i < rows.length; i += SHARD) fs.writeFileSync(`${lib}/d/${(start + i) / SHARD}.json`, '[\n' + rows.slice(i, i + SHARD).map(r => JSON.stringify(r).replace(/</g, '\\u003c')).join(',\n') + '\n]\n');
const base = meta.base || { skills: first, checked: meta.checked, starred: meta.starred, repos: meta.repos };
fs.writeFileSync(path.join(lib, 'index.json'), JSON.stringify({ ...meta, base, built: new Date().toISOString().slice(0, 10), skills: first + out.length, checked: base.checked + out.length, starred: base.starred + out.filter(s => s.stars).length, repos: repos.size, segments: [...meta.segments, { file: 'c.bin', first, docs: out.length }] }));
console.log('toegevoegd', out.length, 'uit', new Set(out.map(s => s.repo)).size, 'bronnen;', terms, 'termen,', (data.length / 1e6).toFixed(1), 'MB; totaal', first + out.length, '\noverslagen', why);
