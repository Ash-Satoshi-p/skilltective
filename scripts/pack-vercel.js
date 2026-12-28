// Eén pakket voor Vercel: de website in public/, de server in api/, de bibliotheek ingepakt in lib/.
// node scripts/pack-vercel.js <uitvoermap> [adres van de server]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)), out = path.resolve(process.argv[2] || root + 'dist/vercel'), address = process.argv[3] || 'https://www.skilltective.com/mcp', lib = root + 'data/lib/', J = p => JSON.parse(fs.readFileSync(p, 'utf8'));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out + '/lib', { recursive: true });
const br = (b, text) => zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: text ? 10 : 9, [zlib.constants.BROTLI_PARAM_LGWIN]: 22, [zlib.constants.BROTLI_PARAM_MODE]: text ? 1 : 0 } });
// Repo, versie en maker staan honderden keren dubbel: één keer in een tabel scheelt een derde.
// Vercel neemt gratis tot 100 MB aan bestanden: buiten de kern volstaat het begin van de beschrijving.
const short = (s, i) => i * meta.shard < meta.segments[0].docs || s.length <= 260 ? s : s.slice(0, 257).replace(/\s\S*$/, '') + '…';
const docs = fs.openSync(out + '/lib/docs.bin', 'w'), offsets = [0];   // alles in één bestand: dan is een nieuwe versie van de code klein
const meta = J(lib + 'index.json'), repos = [], seen = new Map(), files = Math.ceil(meta.skills / meta.shard); let size = 0;
for (let i = 0; i < files; i++) {
  const rows = J(`${lib}d/${i}.json`).map(d => { const r = [d[3], d[4], d[14] || 0, d[11] || 0], k = JSON.stringify(r); if (!seen.has(k)) { seen.set(k, repos.length); repos.push(r); } const row = [d[0], d[1], short(d[2], i), seen.get(k), 0, d[5], ...d.slice(6, 11), 0, d[12], d[13], 0, d[15] || 0]; while (row.at(-1) === 0 || row.at(-1) === '') row.pop(); return row; });
  const b = br(Buffer.from(JSON.stringify(rows)), true); size += b.length; fs.writeSync(docs, b); offsets.push(size);
}
for (const [n, b] of [['repos.json', Buffer.from(JSON.stringify(repos))], ['index.json', Buffer.from(JSON.stringify({ ...meta, offsets }))], ...meta.segments.map(s => [s.file, fs.readFileSync(lib + s.file)])]) { const z = br(b, n.endsWith('json')); size += z.length; fs.writeFileSync(`${out}/lib/${n}.br`, z); }
fs.cpSync(root + 'site', out + '/public', { recursive: true });
const page = out + '/public/index.html', html = fs.readFileSync(page, 'utf8'); if (!html.includes("connector: ''")) throw new Error('SETTINGS niet gevonden'); fs.writeFileSync(page, html.replace("connector: ''", `connector: '${address}'`).replace('<!--analytics-->', '<script defer src="/_vercel/insights/script.js"></script>'));
for (const d of ['best', 'guides']) for (const f of fs.readdirSync(`${out}/public/${d}`)) { const p = `${out}/public/${d}/${f}`; fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('<!--analytics-->', '<script defer src="/_vercel/insights/script.js"></script>')); }
for (const d of ['core', 'server']) fs.cpSync(root + d, `${out}/${d}`, { recursive: true, filter: f => !f.endsWith('node.js') });
fs.mkdirSync(out + '/api'); fs.copyFileSync(root + 'vercel/server.js', out + '/api/server.js'); fs.copyFileSync(root + 'vercel/vercel.json', out + '/vercel.json'); fs.copyFileSync(root + 'vercel/database.sql', out + '/database.sql');
fs.writeFileSync(out + '/package.json', JSON.stringify({ name: 'skilltective', version: '0.4.0', private: true, type: 'module', engines: { node: '22.x' }, dependencies: { yaml: J(root + 'node_modules/yaml/package.json').version } }, null, 1) + '\n');
console.log('bibliotheek', (size / 1e6).toFixed(1), 'MB,', files, 'delen,', repos.length, 'repo\'s');
