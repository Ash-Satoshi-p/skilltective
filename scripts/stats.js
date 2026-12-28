// Cijfers over de bibliotheek voor de pagina "AI skills in numbers". node scripts/stats.js  →  editorial/numbers.json
import fs from 'node:fs';
const root = new URL('..', import.meta.url), dir = new URL('data/lib/d/', root), out = {};
const S = []; for (const f of fs.readdirSync(dir).sort((a, b) => parseInt(a) - parseInt(b))) for (const d of JSON.parse(fs.readFileSync(new URL(f, dir)))) S.push({ id: d[0], name: d[1], desc: d[2], repo: d[3], checked: !!d[9] && /^[0-9a-f]{40}$/.test(d[4]), stars: d[6] || 0, files: d[7] || 0, scripts: d[8] || 0, needs: d[9], risk: d[10] || [], date: d[11], official: !!d[13] });
const C = S.filter(s => s.checked), n = (a, f) => a.filter(f).length, med = a => { a = [...a].sort((x, y) => x - y); return a[a.length >> 1]; };
const count = (a, f) => { const m = new Map(); for (const x of a) m.set(f(x), (m.get(f(x)) || 0) + 1); return m; };
out.total = S.length; out.checked = C.length; out.repos = new Set(S.map(s => s.repo.toLowerCase())).size; out.owners = new Set(S.map(s => s.repo.split('/')[0].toLowerCase())).size; out.checkedRepos = new Set(C.map(s => s.repo.toLowerCase())).size;
out.official = n(S, s => s.official); out.needs = { text: n(C, s => s.needs === 1), files: n(C, s => s.needs === 2), code: n(C, s => s.needs === 3) }; out.scripts = n(C, s => s.scripts > 0);
out.risk = {}; for (const r of ['remote-exec', 'destructive', 'secrets', 'override']) out.risk[r] = n(C, s => s.risk.includes(r)); out.anyRisk = n(C, s => s.risk.length);
const per = [...count(S, s => s.repo.toLowerCase()).entries()].sort((a, b) => b[1] - a[1]); out.perRepo = { median: med(per.map(x => x[1])), one: per.filter(x => x[1] === 1).length, top10share: per.slice(0, 10).reduce((a, x) => a + x[1], 0) / S.length, top1pctShare: per.slice(0, Math.round(per.length / 100)).reduce((a, x) => a + x[1], 0) / S.length, top: per.slice(0, 5) };
const st = new Map(); for (const s of S) st.set(s.repo.toLowerCase(), s.stars); const sv = [...st.values()]; out.stars = { known: sv.filter(Boolean).length, ge100: sv.filter(x => x >= 100).length, ge1000: sv.filter(x => x >= 1000).length, skillsGe100: n(S, s => s.stars >= 100), skillsGe1000: n(S, s => s.stars >= 1000) };
const names = [...count(S, s => s.name.toLowerCase()).entries()].sort((a, b) => b[1] - a[1]); out.names = { unique: names.length, top: names.slice(0, 15) };
out.descLen = { median: med(S.map(s => s.desc.length)), under50: n(S, s => s.desc.length < 50) };
const script = t => /[\u4e00-\u9fff]/.test(t) ? (/[\u3040-\u30ff]/.test(t) ? 'ja' : 'zh') : /[\u3040-\u30ff]/.test(t) ? 'ja' : /[\uac00-\ud7af]/.test(t) ? 'ko' : /[\u0400-\u04ff]/.test(t) ? 'cyrillic' : /[\u0600-\u06ff]/.test(t) ? 'ar' : 'latin'; out.script = Object.fromEntries(count(S, s => script(s.desc)));
out.dates = { min: C.map(s => s.date).filter(Boolean).sort()[0], max: C.map(s => s.date).filter(Boolean).sort().at(-1), known: n(C, s => s.date) };
fs.writeFileSync(process.argv[2] || new URL('editorial/numbers.json', root), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
