// Leesbare namen en beschrijvingen, en gelijke spelregels bij het kopiëren op de voorpagina en de skillpagina.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { findSkills } from '../core/find.js';
import { openLocal } from './open.js';
import { foreign, GUARD_TEXT, matched, niceName, summary } from '../server/plain.js';

test('namen van makers worden leesbaar', () => {
  assert.equal(niceName('job-post-builder'), 'Job post builder'); assert.equal(niceName('pdf'), 'PDF'); assert.equal(niceName('linkedin_post'), 'LinkedIn post');
  for (const own of ['Telegram Bot Builder', '简历', '', '---']) assert.equal(niceName(own), own);
});

test('een beschrijving zegt wat de skill doet, niet wanneer een AI hem laadt', () => {
  assert.equal(summary('Builds a job post. Triggers on: "help me hire", "JD".'), 'Builds a job post. Triggers on: "help me hire", "JD".', 'te weinig over: dan de hele tekst');
  assert.equal(summary('Builds hiring packets from a hiring brief. Triggers on: "help me hire", "JD".'), 'Builds hiring packets from a hiring brief.');
  assert.equal(summary('Use this skill whenever the user wants to do anything with PDF files. Use when they mention PDF.'), 'Helps you do anything with PDF files.');
  assert.equal(summary('This skill should be used when the user asks to "create a Telegram bot", "build a chatbot", or mentions bots.'), 'Helps you create a Telegram bot.');
  assert.ok(summary('woord '.repeat(400), 200).length <= 200); assert.equal(summary(''), ''); assert.equal(summary(undefined), '');
});

test('de reden noemt alleen woorden die de bezoeker zelf typte', () => {
  assert.deepEqual(matched('Write a job posting for a nurse', ['job', 'posting', 'hiring', 'Write']), ['job', 'posting']); assert.deepEqual(matched('x', undefined), []);
  assert.equal(foreign('简历生成与美化 resume'), true); assert.equal(foreign('Schrijf een vacature, één pagina'), false);
});

test('de voorpagina en de skillpagina geven dezelfde regels mee aan een gekopieerde skill', () => {
  assert.ok(fs.readFileSync(new URL('../site/index.html', import.meta.url), 'utf8').includes(GUARD_TEXT));
});

test('de voorbeelden op de voorpagina vinden echt wat ze beloven', async () => {
  const page = fs.readFileSync(new URL('../site/index.html', import.meta.url), 'utf8'), lib = openLocal(); await lib.complete;
  const asks = [...page.matchAll(/id: '([^']+)', ask: '([^']+)'/g)], tries = [...page.match(/const TRIES = (\[\[.*\]\]);/)[1].matchAll(/\['[^']+', '([^']+)'\]/g)]; assert.equal(asks.length, 8); assert.equal(tries.length, 5);
  for (const [, id, ask] of asks) assert.ok((await findSkills(lib, ask, [], { limit: 5, direct: true })).some(s => s.id === id), ask);
  for (const [, q] of tries) { const r = await findSkills(lib, q, [], { limit: 5, direct: true }); assert.ok(r.length >= 3, q); assert.equal(r[0].needs, 'text', q); }
});

test('verwijzingen naar andere skills en dubbele puntjes staan niet in een samenvatting', () => {
  const s = summary('Helps you plan a one-off event, covering guest list, venue and budget, as distinct from [[travel-itinerary]], which applies similar logistics….'); assert.doesNotMatch(s, /\[\[|distinct|…\.|\.…/); assert.match(s, /budget/);
  assert.match(summary('Plan trips for families. See [[packing-list]] for bags and clothes.'), /See packing list for bags/);
});
