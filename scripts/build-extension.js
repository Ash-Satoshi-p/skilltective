// Zet de extensie klaar in dist/extension en de losse Claude-skill in dist/skilltective.
// Opties voor de tests: --out <map> (bouw daar, laat de rest met rust) en --lib <map> (andere bibliotheek).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)), at = p => path.resolve(root, p);
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const out = path.resolve(arg('--out') || at('dist/extension')), lib = path.resolve(arg('--lib') || at('data/lib'));
if (!fs.existsSync(path.join(lib, 'index.json'))) { console.error(`Geen bibliotheek in ${lib}: index.json ontbreekt. Bouw die eerst.`); process.exit(1); }

// Extensie en losse skill krijgen de kern: redactiekeuzes, bekende makers en veelgebruikte skills. De server heeft alles.
function kern(to) {
  const idx = JSON.parse(fs.readFileSync(path.join(lib, 'index.json'))), a = idx.segments[0];
  fs.mkdirSync(path.join(to, 'd'), { recursive: true }); fs.copyFileSync(path.join(lib, a.file), path.join(to, a.file));
  for (let i = 0; i * idx.shard < a.docs; i++) fs.copyFileSync(path.join(lib, `d/${i}.json`), path.join(to, `d/${i}.json`));
  fs.writeFileSync(path.join(to, 'index.json'), JSON.stringify({ ...idx, segments: [a] }));
}

// Eerst alles klaarzetten en dan pas wisselen, zodat er nooit een halve extensie staat.
const tmp = `${out}.nieuw-${process.pid}`;
fs.rmSync(tmp, { recursive: true, force: true });
fs.cpSync(at('extension'), tmp, { recursive: true });
fs.cpSync(at('core'), path.join(tmp, 'core'), { recursive: true });
kern(path.join(tmp, 'data/lib'));

// Elke tekst die de code gebruikt moet in beide talen bestaan, met dezelfde invulplekken.
const langs = Object.fromEntries(fs.readdirSync(path.join(tmp, '_locales')).map(l => [l, JSON.parse(fs.readFileSync(path.join(tmp, '_locales', l, 'messages.json')))]));
const shape = o => JSON.stringify(Object.keys(o).sort().map(k => [k, Object.keys(o[k].placeholders || {}).sort()]));
for (const [l, m] of Object.entries(langs)) if (shape(m) !== shape(langs.en)) { console.error(`_locales/${l} en _locales/en hebben niet dezelfde teksten`); fs.rmSync(tmp, { recursive: true }); process.exit(1); }

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.rmSync(out, { recursive: true, force: true });
fs.renameSync(tmp, out);

if (!arg('--out')) {
  // De Claude-skill: zelfde motor, alleen de nagekeken skills, werkt zonder server.
  const sk = at('dist/skilltective');
  fs.rmSync(sk, { recursive: true, force: true }); fs.cpSync(at('skill/skilltective'), sk, { recursive: true }); fs.cpSync(at('core'), path.join(sk, 'core'), { recursive: true });
  fs.writeFileSync(path.join(sk, 'package.json'), '{"type":"module","private":true}\n'); kern(path.join(sk, 'data'));
}
console.log('klaar:', path.relative(root, out) || out);
