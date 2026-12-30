// Eén pakket voor Vercel: de website in public/, de server in api/, de bibliotheek ingepakt in lib/.
// node scripts/pack-vercel.js <uitvoermap> [adres van de server] [vorig pakket]
// Met een vorig pakket blijven de grote bestanden zoals ze zijn; alleen de aanvulling (scripts/add-skills.js) komt erbij, in docs2.bin en c.bin.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)), out = path.resolve(process.argv[2] || root + 'dist/vercel'), address = process.argv[3] || 'https://www.skilltective.com/mcp', lib = root + 'data/lib/', J = p => JSON.parse(fs.readFileSync(p, 'utf8'));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out + '/lib', { recursive: true });
const br = (b, text) => zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: text ? 10 : 9, [zlib.constants.BROTLI_PARAM_LGWIN]: 22, [zlib.constants.BROTLI_PARAM_MODE]: text ? 1 : 0 } });
// Repo, versie en maker staan honderden keren dubbel: één keer in een tabel scheelt een derde.
// Vercel neemt gratis tot 100 MB aan bestanden: buiten de kern volstaat het begin van de beschrijving.
const short = (s, i) => i * meta.shard < meta.segments[0].docs || s.length <= 260 ? s : s.slice(0, 257).replace(/\s\S*$/, '') + '…';
const meta = J(lib + 'index.json'), base = process.argv[4] && path.resolve(process.argv[4]) + '/lib/', unpack = f => JSON.parse(zlib.brotliDecompressSync(fs.readFileSync(base + f + '.br')));
const extra = meta.segments.find(s => s.file === 'c.bin'), files = Math.ceil(meta.skills / meta.shard), split = extra ? Math.floor(extra.first / meta.shard) : files;      // vanaf dit deel staat alles in docs2.bin
const old = base && unpack('index.json'), repos = base ? unpack('repos.json') : [], seen = new Map(repos.map((r, i) => [JSON.stringify(r.slice(0, 4)), i])); let total = 0;
if (old && !(old.offsets.length > split)) throw new Error('Dit vorige pakket hoort niet bij deze bibliotheek');
function write(name, from, to) {
  const f = fs.openSync(`${out}/lib/${name}`, 'w'), offsets = [0]; let size = 0;
  for (let i = from; i < to; i++) {
    const rows = J(`${lib}d/${i}.json`).map((d, n) => { const own = extra && i * meta.shard + n >= extra.first, r = [d[3], d[4], d[14] || 0, d[11] || 0], k = JSON.stringify(r); if (!seen.has(k)) { seen.set(k, repos.length); repos.push(r); } const row = [d[0], d[1], own ? d[2] : short(d[2], i), seen.get(k), 0, d[5], ...d.slice(6, 11), 0, d[12], d[13], 0, d[15] || 0]; while (row.at(-1) === 0 || row.at(-1) === '') row.pop(); return row; });
    const b = br(Buffer.from(JSON.stringify(rows)), true); size += b.length; fs.writeSync(f, b); offsets.push(size);
  }
  fs.closeSync(f); total += size; return offsets;
}
let offsets; if (base) { for (const f of fs.readdirSync(base)) if (/^(docs\.bin|[ab]\.bin\.(zst|br))$/.test(f)) fs.copyFileSync(base + f, `${out}/lib/${f}`); offsets = old.offsets.slice(0, split + 1); } else offsets = write('docs.bin', 0, split);
const offsets2 = extra ? write('docs2.bin', split, files) : undefined;
// Sterren die pas later bekend werden: per repo, zonder de grote bestanden opnieuw te maken.
const late = fs.existsSync(root + 'stars.json') ? new Map(Object.entries(J(root + 'stars.json')).map(([k, v]) => [k.toLowerCase(), v])) : new Map(); for (const r of repos) { const n = late.get(r[0].toLowerCase()); if (n) r[4] = n; }
for (const [n, b] of [['repos.json', Buffer.from(JSON.stringify(repos))], ['index.json', Buffer.from(JSON.stringify({ ...meta, offsets, offsets2, split }))], ]) { const z = br(b, true); total += z.length; fs.writeFileSync(`${out}/lib/${n}.br`, z); }
// De zoekindex met zstd: een half procent groter dan brotli, maar drie keer zo snel uitgepakt bij een koude start.
for (const s of meta.segments) if (!base || s.file === 'c.bin') { const z = zlib.zstdCompressSync(fs.readFileSync(lib + s.file), { params: { [zlib.constants.ZSTD_c_compressionLevel]: 15 } }); total += z.length; fs.writeFileSync(`${out}/lib/${s.file}.zst`, z); }
fs.cpSync(root + 'site', out + '/public', { recursive: true });
// Grote bestanden krijgen hun inhoud in de naam (/a/world.1a2b3c4d.js) en mogen dan een jaar bewaard blijven (vercel.json). Verandert er iets, dan verandert de naam.
// De gewone namen blijven ook staan, voor wie nog een oude pagina open heeft.
fs.mkdirSync(out + '/public/a'); let home = fs.readFileSync(out + '/public/index.html', 'utf8'), world = null;
for (const f of ['three.city.min.js', 'skills.json', 'world.js', 'still.webp', 'still-phone.webp']) {
  const b = f === 'world.js' ? Buffer.from(world) : fs.readFileSync(root + 'site/' + f), dot = f.lastIndexOf('.'), name = `${f.slice(0, dot)}.${createHash('sha256').update(b).digest('hex').slice(0, 10)}${f.slice(dot)}`; fs.writeFileSync(`${out}/public/a/${name}`, b);
  const swap = (t, dir) => { for (const [x, y] of [[`'./${f}'`, `'./${dir}${name}'`], [`'${f}'`, `'/a/${name}'`], [`url(${f})`, `url(/a/${name})`]]) t = t.replaceAll(x, y); return t; };
  const next = swap(home, 'a/'); if (next === home) console.warn('let op: index.html noemt', f, 'niet meer'); home = next; world = swap(world ?? fs.readFileSync(root + 'site/world.js', 'utf8'), '');
}
// De aantallen op de voorpagina komen uit de bibliotheek zelf, naar beneden afgerond op duizend.
let starred = 0; for (let i = 0; i < files; i++) for (const d of J(`${lib}d/${i}.json`)) if (d[6] || late.get(d[3].toLowerCase())) starred++;
const count = { nAll: meta.skills, nRead: meta.checked, nStar: starred }, short3 = n => (Math.floor(n / 1000) * 1000).toLocaleString('en-US');
for (const [k, n] of Object.entries(count)) { const next = home.replace(new RegExp(`(id="${k}">)[\\d,]+`), `$1${short3(n)}`); if (!next.includes(`id="${k}">${short3(n)}`)) throw new Error('Aantal niet gevonden op de voorpagina: ' + k); home = next; }
{ const f = out + '/public/llms.txt'; fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/more than [\d,]+ public skills/, `more than ${short3(meta.skills)} public skills`)); }
fs.writeFileSync(out + '/public/index.html', home);
const page = out + '/public/index.html', html = fs.readFileSync(page, 'utf8'); if (!html.includes("connector: ''")) throw new Error('SETTINGS niet gevonden'); fs.writeFileSync(page, html.replace("connector: ''", `connector: '${address}'`).replace('<!--analytics-->', '<script defer src="/_vercel/insights/script.js"></script>'));
for (const d of ['best', 'guides']) for (const f of fs.readdirSync(`${out}/public/${d}`)) { const p = `${out}/public/${d}/${f}`; fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('<!--analytics-->', '<script defer src="/_vercel/insights/script.js"></script>')); }
for (const d of ['core', 'server']) fs.cpSync(root + d, `${out}/${d}`, { recursive: true, filter: f => !f.endsWith('node.js') });
fs.mkdirSync(out + '/api'); fs.copyFileSync(root + 'vercel/server.js', out + '/api/server.js'); fs.copyFileSync(root + 'vercel/vercel.json', out + '/vercel.json'); fs.copyFileSync(root + 'vercel/database.sql', out + '/database.sql');
fs.writeFileSync(out + '/package.json', JSON.stringify({ name: 'skilltective', version: '0.4.0', private: true, type: 'module', engines: { node: '22.x' }, dependencies: { yaml: J(root + 'node_modules/yaml/package.json').version } }, null, 1) + '\n');
console.log('bibliotheek', (total / 1e6).toFixed(1), 'MB,', files, 'delen,', repos.length, 'repo\'s');
