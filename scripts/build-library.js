// Bouwt data/lib/ uit opgehaalde repo's (scripts/fetch-repos.py) en openbare registers.
// node --max-old-space-size=8000 scripts/build-library.js <bronmap>
import { attack } from '../core/safe.js';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { tokenize } from '../core/engine.js';
import { LANGS } from '../core/lang/index.js';
import { analyse, norm, words } from '../core/text.js';
import { STOP, NICHE, EVERYDAY } from '../core/lexicon.js';
import { hash32, K1, MAGIC } from '../core/library.js';
import { limits, clean, decodePath, front, RISKS, source, TERMINAL, usable } from './parse.js';
import { foreign } from '../core/segment.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), src = path.resolve(process.argv[2] || path.join(root, '.sources'));
const at = (...p) => path.join(src, ...p), json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const SHARD = 512, t0 = Date.now(), log = (...a) => console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s`, ...a);
const sig = json(at('signals.json')), stars = sig.stars, inst = new Map(sig.inst.map(([r, n, v]) => [r + '|' + n, v]));
const official = new Set(json(path.join(root, 'official.json')).map(x => x.toLowerCase()));
const curated = new Map(json(path.join(root, 'sources.json')).map(s => [s.repo.toLowerCase(), s]));

function quality(s) {
  let q = Math.min(20, s.desc.length / 4) + (/\b(use (this |it )?(skill )?(when|for|whenever|to)|trigger|when (the )?user)/i.test(s.desc) ? 20 : 0);
  q += Math.min(20, s.words / 12.5) - (s.words > 6000 ? 5 : 0) + Math.min(10, s.heads * 3) + (/```|\bexample/i.test(s.body) ? 10 : 0) + (s.license ? 10 : 0) + (s.fresh ? 10 : 0);
  return Math.max(0, Math.min(100, Math.round(q - (s.risk.includes('override') || s.risk.includes('remote-exec') ? 15 : 0))));
}

// Redactiekeuze: voor veelgevraagde taken is met de hand bepaald welke skill het best is.
const picks = new Map(); for (const f of fs.existsSync(path.join(root, 'editorial')) ? fs.readdirSync(path.join(root, 'editorial')) : []) if (f.endsWith('.json') && !['topics.json', 'guides.json', 'numbers.json'].includes(f)) for (const p of json(path.join(root, 'editorial', f))) { const k = p.skill.toLowerCase(); picks.set(k, [...(picks.get(k) || []), ...p.tasks]); }
const blocked = new Set(json(path.join(root, 'blocked.json')).map(x => x.skill.toLowerCase()));
const rank = s => (picks.has((s.repo + '|' + s.name).toLowerCase()) && s.checked ? 16e9 : 0) + (s.core ? 8e9 : 0) + (s.checked ? 4e9 : 0) + (curated.has(s.repo.toLowerCase()) ? 2e9 : 0) + (s.official ? 1e9 : 0)
  + Math.min(9e8, s.stars * 1000) - s.path.length - (/(^|\/)(docs|[a-z]{2}([-_][A-Za-z]{2,4})?)\//.test(s.path) || !/[a-z]{4}/i.test(s.desc.slice(0, 60)) ? 500 : 0);   // bij vertalingen in dezelfde repo wint het Engelse origineel
const plain = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), own = s => Buffer.from(s).toString();   // own: losse kopie, zodat het hele bestand uit het geheugen kan
// Meteen ontdubbelen op beschrijving: er zijn meer dan een miljoen bestanden, grotendeels kopieën van elkaar.
const best = new Map(); let count = 0;
function add(s) {
  count++; s.rank = rank(s); const d = plain(s.desc), k = d.length < 40 ? plain(s.name) + '|' + d : d.slice(0, 70), had = best.get(k);
  if (had && (had.rank > s.rank || (had.rank === s.rank && had.repo + had.path <= s.repo + s.path))) return;
  s.name = own(s.name); s.desc = own(s.desc); s.path = own(s.path); if (s.src) { s.limits = own(limits(s.desc, s.src)); s.src = null; } best.set(own(k), s);
}
const read = new Set();
for (const f of fs.readdirSync(at('repos'))) {
  if (!f.endsWith('.json')) continue;
  const r = json(at('repos', f)), key = r.repo.toLowerCase(); if (r.error) continue;
  read.add(key); const cur = curated.get(key), fresh = r.date && Date.now() - Date.parse(r.date) < 183 * 864e5;
  for (const s of r.skills) {
    if ((cur?.exclude || []).some(x => s.path.startsWith(x)) || /(^|\/)(templates?|examples?|deprecated|archived?|i18n|locales?|translations?|l10n)\//i.test(s.path)) continue;
    const p = front(s.text); if (!p) continue;
    const name = clean(p.fm.name || path.posix.basename(path.posix.dirname(s.path))), desc = clean(p.fm.description); if (!usable(name, desc)) continue;
    if (blocked.has((r.repo + '|' + name).toLowerCase()) || attack(name, desc, r.repo)) continue;
    const risk = RISKS.filter(([, re]) => re.test(p.body)).map(x => x[0]); if (risk.includes('override')) continue;
    const o = { name, desc, body: p.body, words: p.body.split(/\s+/).length, heads: (p.body.match(/^#{1,3} /gm) || []).length, risk, license: p.fm.license || r.license, fresh };
    // Kern: redactiekeuze, bekende maker, of door anderen gebruikt. Die laadt eerst en zit ook in de losse Claude-skill.
    const ins = inst.get(key + '|' + name.toLowerCase()) || 0, core = picks.has((r.repo + '|' + name).toLowerCase()) || curated.has(key) || official.has(key.split('/')[0]) || (stars[key] || 0) >= 100 || ins >= 50;
    add({ core, checked: 1, repo: r.repo, ref: r.sha, path: s.path, name, desc, files: s.files, scripts: s.scripts, needs: s.scripts || TERMINAL.test(p.body) ? 3 : s.files ? 2 : 1, risk, date: r.date, q: quality(o), src: p.body, body: core ? p.body.slice(0, 30000) : '', stars: stars[key] || 0, installs: inst.get(key + '|' + name.toLowerCase()) || 0, official: cur ? cur.official : official.has(key.split('/')[0]), maker: cur?.maker });
  }
}
log('nagekeken', count, 'uit', read.size, 'repo\'s');

const tail = (repo, p, name, desc, branch) => {
  const from = source(repo, p, branch); if (!from) return; const key = repo.toLowerCase(); if (read.has(key)) return; p = from.path;
  name = clean(name); desc = clean(desc); if (!usable(name, desc) || attack(name, desc, repo)) return;
  if (/(^|\/)(tests?|fixtures?|templates?|node_modules|i18n|locales?|translations?|l10n)\//i.test(p)) return;
  add({ checked: 0, repo, ref: from.ref, path: p, name, desc, files: 0, scripts: 0, needs: 0, risk: [], date: '', q: 40, body: '', stars: stars[key] || 0, installs: inst.get(key + '|' + name.toLowerCase()) || 0, official: official.has(key.split('/')[0]) });
};
const reg = at('majiayu000_claude-skill-registry-core');
const block = new Set(); try { for (const m of fs.readFileSync(path.join(reg, 'sources/security_blocklist.json'), 'utf8').matchAll(/"([\w.-]+\/[\w.-]+)"/g)) block.add(m[1].toLowerCase()); } catch { /* geen lijst */ }
for (const f of fs.readdirSync(path.join(reg, 'registry-shards'))) if (f.endsWith('.json')) for (const r of json(path.join(reg, 'registry-shards', f)).skills) if (!block.has(String(r.repo).toLowerCase())) tail(r.repo, r.path, r.name, r.description, r.branch);
log('met register', count);
{ // CSV met aanhalingstekens en regeleinden
  let head, row = [], cell = '', q = false;
  const done = () => { row.push(cell); cell = ''; if (!head) head = row; else { const g = k => row[head.indexOf(k)], m = (g('source_url') || '').match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/(?:blob|tree)\/([^/]+)\/(.+)$/); if (m && !block.has(m[1].toLowerCase())) tail(m[1], decodePath(m[3]), g('name'), g('description'), m[2]); } row = []; };
  for await (const line of readline.createInterface({ input: fs.createReadStream(at('claudskills_catalog-public/skills.csv')) })) {
    for (let i = 0; i < line.length; i++) { const c = line[i]; if (q) { if (c === '"') { if (line[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; } else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; } else cell += c; }
    if (q) cell += '\n'; else done();
  }
}
log('met tweede register', count);

const pick = s => s.checked && picks.get((s.repo + '|' + s.name).toLowerCase());
const all = [...best.values()].sort((a, b) => b.rank - a.rank || (a.repo + a.path < b.repo + b.path ? -1 : 1)); best.clear();
const seen = new Set(), docs = all.filter(s => { const k = s.repo.toLowerCase() + '|' + plain(s.name); return !seen.has(k) && seen.add(k); });
log('gelezen', count, 'uniek', docs.length, 'waarvan nagekeken', docs.filter(d => d.checked).length, 'kern', docs.filter(d => d.core).length);

const df = new Map(), tfs = docs.map(s => {
  if (!s.body) return null; const tf = new Map();
  for (const t of tokenize(s.body.replace(/```[\s\S]*?```|https?:\S+/g, ' '))) if (t.length > 2 && t.length < 20 && /^[a-z]+$/.test(t)) tf.set(t, (tf.get(t) || 0) + 1);
  for (const t of tf.keys()) df.set(t, (df.get(t) || 0) + 1); return tf;
}), nBody = tfs.filter(Boolean).length;
const nicheList = [...NICHE], ids = new Set();
let translated = 0;
docs.forEach((s, i) => {
  s.nameT = tokenize(s.name.replace(/([a-z])([A-Z])/g, '$1 $2')); s.descT = tokenize(s.desc); s.kwT = []; s.aliasT = [...new Set((pick(s) || []).flatMap(tokenize))];
  if (foreign(s.desc)) { const a = analyse(s.desc); if (a.lang !== 'en') { const t = a.items.filter(x => x.foreign).flatMap(x => x.terms).flatMap(tokenize); if (t.length) { s.descT = [...new Set([...t, ...s.descT.filter(x => /^[a-z0-9]+$/.test(x))])]; translated++; } } }
  if (tfs[i]) { const own = new Set([...s.nameT, ...s.descT]); s.kwT = [...tfs[i]].filter(([t, n]) => n > 1 && df.get(t) > 1 && !own.has(t)).map(([t, n]) => [t, (1 + Math.log(n)) * Math.log(nBody / df.get(t))]).sort((a, b) => b[1] - a[1]).slice(0, 12).map(x => x[0]); }
  s.niche = words(s.name.replace(/[-_]/g, ' ')).map(x => nicheList.indexOf(x.w) + 1).find(x => x) || 0;
  const slug = x => x.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}.]+/gu, '-').replace(/^[-.]+|[-.]+$/g, '').slice(0, 80), [o, r] = s.repo.split('/');
  for (const id of [`${slug(o)}.${slug(s.name)}`, `${slug(o)}.${slug(r)}.${slug(s.name)}`, `${slug(o)}.${slug(r)}.${slug(s.name)}.${hash32(s.path).toString(36)}`]) if (!ids.has(id)) { ids.add(id); s.id = id; break; }
  s.pop = Math.min(255, Math.round(Math.log10(1 + s.stars) * 42));
  const use = Math.min(1, Math.log10(1 + s.installs) / 6);
  s.prior = Math.round(200 * (s.core ? 0.9 + 0.1 * s.q / 100 : s.checked ? 0.8 + 0.08 * s.q / 100 : 0.78) * (1 + 0.05 * Math.min(1, Math.log10(1 + s.stars) / 5) + 0.05 * use) * (s.aliasT.length ? 1.12 : curated.has(s.repo.toLowerCase()) ? 1.04 : s.official ? 1.03 : 1));
});
log('vertaald', translated);

const out = path.join(root, 'data/lib.nieuw'), final = path.join(root, 'data/lib'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'd'), { recursive: true });
// Verwante skills bij elkaar, zodat één zoekopdracht weinig bestanden hoeft op te halen.
const dfAll = new Map(); for (const s of docs) for (const t of new Set(s.nameT)) dfAll.set(t, (dfAll.get(t) || 0) + 1);
const theme = s => s.nameT.slice().sort((a, b) => (dfAll.get(b) || 0) - (dfAll.get(a) || 0)).slice(0, 3).join(' ');
const parts = [docs.filter(d => d.core), docs.filter(d => !d.core)].filter(x => x.length); let first = 0; const segments = [], order = [];
for (const [k, list] of parts.entries()) {
  list.forEach(s => { s.theme = theme(s); }); list.sort((a, b) => a.theme < b.theme ? -1 : a.theme > b.theme ? 1 : a.id < b.id ? -1 : 1); for (const s of list) order.push(s);
  const avg = { n: 0, d: 0, k: 0 }; for (const s of list) { avg.n += s.nameT.length / list.length; avg.d += s.descT.length / list.length; avg.k += Math.max(1, s.kwT.length) / list.length; }
  const post = new Map();
  list.forEach((s, i) => {
    const e = new Map(), put = (toks, w, b, len, mean) => { for (const t of toks) { const x = e.get(t) || [0, 0]; x[0] += w / (1 - b + b * len / mean); if (toks === s.nameT) x[1] = 128; e.set(t, x); } };
    put(s.nameT, 3.2, 0.3, s.nameT.length, avg.n); put(s.aliasT, 2.6, 0, 1, 1); /* bij een redactiekeuze zeggen de taken waar de skill voor is; de beschrijving weegt dan minder */ put(s.descT, s.aliasT.length ? 0.7 : 1, 0.6, s.descT.length, avg.d); put(s.kwT, 0.45, 0.2, s.kwT.length, avg.k);
    for (const [t, [tf, name]] of e) { let l = post.get(t); if (!l) post.set(t, l = []); l.push(i, Math.max(1, Math.round(tf / (tf + K1) * 127)) | name); }
  });
  const terms = [...post.keys()].filter(t => t && t.length < 40 && (post.get(t).length > 2 || k === 0 || post.get(t)[1] & 128)).sort();
  const start = new Uint32Array(terms.length + 1), dfs = new Uint32Array(terms.length), bytes = [];
  terms.forEach((t, i) => { start[i] = bytes.length; const l = post.get(t); dfs[i] = l.length / 2; let prev = -1; for (let j = 0; j < l.length; j += 2) { let g = l[j] - prev - 1; prev = l[j]; while (g > 127) { bytes.push(g & 127 | 128); g >>>= 7; } bytes.push(g, l[j + 1]); } });
  start[terms.length] = bytes.length; const text = Buffer.from(terms.join('\n')), n = list.length, u32 = a => { const x = Uint32Array.from(a); return Buffer.from(x.buffer); }, u8 = f => Buffer.from(list.map(f));
  const file = 'ab'[k] + '.bin';
  fs.writeFileSync(path.join(out, file), Buffer.concat([u32([MAGIC, n, terms.length, text.length, bytes.length]), u32(list.map(s => hash32(s.id))), u32(list.map(s => hash32(plain(s.name)))), Buffer.from(start.buffer), Buffer.from(dfs.buffer),
    u8(s => Math.min(255, new Set(s.nameT).size)), u8(s => Math.min(255, s.prior)), u8(s => s.pop), u8(s => s.needs), u8(s => s.niche), text, Buffer.from(bytes)]));
  segments.push({ file, first, docs: n }); first += n; log(file, n, 'skills', terms.length, 'termen', (fs.statSync(path.join(out, file)).size / 1e6).toFixed(1), 'MB');
}
const cut = s => s.length > 420 ? s.slice(0, 417).replace(/\s\S*$/, '') + '…' : s;
for (let i = 0; i < order.length; i += SHARD) fs.writeFileSync(path.join(out, 'd', i / SHARD + '.json'), '[\n' + order.slice(i, i + SHARD).map(s => JSON.stringify([s.id, s.name, cut(s.desc), s.repo, s.ref, s.path, s.stars, s.files, s.scripts, s.needs, s.risk, s.date, s.installs, s.official ? 1 : 0, s.maker || 0, s.limits || 0]).replace(/</g, '\\u003c')).join(',\n') + '\n]\n');
const everyday = new Set([...EVERYDAY].flatMap(tokenize)), nameDf = new Map(); for (const s of parts[0]) for (const t of new Set(s.nameT)) nameDf.set(t, (nameDf.get(t) || 0) + 1);
for (const s of parts[0]) for (const t of s.aliasT) nameDf.set(t, 99);
const tasks = [...nameDf].filter(([t, n]) => n >= 5 && !everyday.has(t) && /^[a-z]/.test(t)).map(x => x[0]).sort();
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify({ built: new Date().toISOString().slice(0, 10), skills: order.length, checked: order.filter(s => s.checked).length, starred: order.filter(s => s.stars).length, repos: new Set(order.map(s => s.repo.toLowerCase())).size, shard: SHARD, segments, niche: nicheList, picks: order.flatMap((s, i) => s.aliasT.length ? [[i, [...new Set(pick(s).map(t => [...new Set(tokenize(t))].sort().join(' ')))].filter(Boolean)]] : []), tasks }));
fs.rmSync(final + '.oud', { recursive: true, force: true }); if (fs.existsSync(final)) fs.renameSync(final, final + '.oud'); fs.renameSync(out, final); fs.rmSync(final + '.oud', { recursive: true, force: true });
if (picks.size) { const have = new Set(order.map(s => (s.repo + '|' + s.name).toLowerCase())), miss = [...picks.keys()].filter(k => !have.has(k)); log('redactiekeuzes', picks.size, 'niet gevonden:', miss.join(', ') || 'geen'); }
log('klaar', order.length);
