import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('homepage: de kleine three.js bevat alles wat de stad gebruikt, en de pagina laadt 3D pas later', async () => {
  const used = new Set([...read('site/world.js').matchAll(/\bT\.([A-Za-z]\w*)/g)].map(m => m[1])), three = await import('../site/three.city.min.js');
  assert.deepEqual([...used].filter(n => three[n] === undefined), [], 'draai scripts/build-three.js opnieuw');
  const html = read('site/index.html'); assert.doesNotMatch(html, /<script[^>]+src="?[^">]*(world|three)/); assert.match(html, /\.view::after\{[^}]*still\.webp/);
});
test('grote bestanden: een jaar bewaren mag alleen onder een naam met de inhoud erin', () => {
  const rules = JSON.parse(read('vercel/vercel.json')).headers.filter(h => h.headers.some(x => /immutable/.test(x.value))).map(h => h.source); assert.deepEqual(rules.sort(), ['/a/(.*)', '/fonts/(.*)']);
});
