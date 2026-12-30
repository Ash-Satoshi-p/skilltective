// Het zoekvak op de site: geen model dat kiest, dus de eerste moet kloppen. Regels, geen vaste antwoorden per vraag.
import test from 'node:test';
import assert from 'node:assert/strict';
import { openLocal } from './open.js';
import { findSkills } from '../core/find.js';
import { broader, judge, splitAt } from '../core/direct.js';
import { analyse } from '../core/text.js';
import { stem } from '../core/engine.js';

const lib = openLocal(); await lib.complete;
const ask = async q => (await findSkills(lib, q, [], { limit: 9, direct: true })).slice(0, 5);
const said = s => (s.name + ' ' + s.description).toLowerCase();
const skill = (name, description) => ({ name, description });
const weigh = (prompt, extra = {}) => { const w = judge(prompt, { lang: 'en', concepts: [], head: [], ...extra }); return (s, picked) => { const { fit, order } = w(s, picked); return fit * order; }; };

test('iets organiseren geeft een skill die organiseert, geen sportuitslagen of bestandsopruimer', async () => {
  for (const q of ['organize a football tournament', 'organize a tennis tournament for beginners', 'host a neighborhood barbecue', 'organiseer een buurtfeest', 'organiser un tournoi de pétanque', 'ein Schachturnier organisieren', 'organizar un torneo de ajedrez']) {
    const [first] = await ask(q); assert.ok(first, q);
    assert.match(said(first), /event|party|tournament/, `${q}: ${first.name}`); assert.doesNotMatch(first.name, /data|file|codebase/i, `${q}: ${first.name}`);
  }
});

test('het gevraagde ding telt, niet voor wie het is', async () => {
  for (const [q, re] of [['make a flyer for my bakery', /flyer|poster|design/], ['make a flyer for a dance school', /flyer|poster|design/], ['write a letter to the city council', /letter/], ['give feedback to an underperforming employee', /feedback/], ['make a chore chart for kids', /chore/], ['plan a kids craft afternoon', /craft/], ['plan the onboarding of a new colleague', /onboard/]]) {
    const [first] = await ask(q); assert.match(first.name, re, `${q}: ${first?.name}`);
  }
});

test('alledaagse vragen werken ook in andere talen', async () => {
  for (const [q, re] of [['maak een schoonmaakrooster', /clean|chore/], ['trouwspeech schrijven', /speech/], ['hacer un presupuesto familiar', /budget|finance/], ['liste de courses pour la semaine', /grocer/], ['organizzare un matrimonio', /wedding/], ['düğün planla', /wedding/], ['zaplanuj wesele', /wedding/], ['शादी की योजना बनाओ', /wedding/]]) {
    const [first] = await ask(q); assert.match(first?.name || '-', re, `${q}: ${first?.name}`);
  }
});

test('een Engelse vraag krijgt vooraan een beschrijving die je kunt lezen', async () => {
  for (const q of ['write a novel', 'choose a baby name', 'make a packing list for a beach vacation', 'fill in a health insurance claim']) {
    const [first] = await ask(q); assert.ok(first, q); assert.ok((first.description.match(/[^\u0000-\u024f\u2000-\u2bff\s]/gu) || []).length < first.description.length / 10, `${q}: ${first.name}`);
  }
});

test('zonder goed antwoord liever niets', async () => {
  for (const q of ['teach my grandmother to use a smartphone', 'What is the capital of France?']) assert.equal((await ask(q)).length, 0, q);
});

test('Engelse vaste vragen gelden niet voor andere talen: een Italiaans "piano" is een plan', async () => {
  for (const s of await ask('creare un piano di allenamento')) assert.doesNotMatch(s.name, /piano/i);
});

test('korte Engelse vragen worden niet voor een andere taal aangezien', async () => {
  for (const q of ['reduce stress', 'grow tomatoes', 'find cheap flights', 'explain photosynthesis', 'plan a trip to Rome']) assert.equal((await lib.recommend(q, { limit: 1, direct: true })).language, 'en', q);
  assert.match((await ask('reduce stress'))[0].name, /mindful|stress-reduction/); assert.equal((await lib.recommend('plan een feestje', { limit: 1, direct: true })).language, 'nl');
});

test('een vraag over code vindt nog steeds gereedschap voor makers', async () => {
  for (const [q, re] of [['fix a merge conflict in git', /conflict/], ['write tests for my javascript code', /test/], ['write a SQL query', /sql|query/]]) assert.match((await ask(q))[0].name, re, q);
});

test('waar het voorzetsel de vraag splitst', () => {
  assert.equal(splitAt('make a flyer for my bakery', 'en'), 13); assert.equal(splitAt('write a letter to the mayor', 'en'), 15);
  assert.equal(splitAt('teach my dad to cook', 'en'), -1);        // "to cook" hoort bij de vraag zelf
  assert.equal(splitAt('translate a letter to the French style', 'en'), -1); assert.equal(splitAt('düğün planla', 'tr'), -1);
});

test('bredere taak: een reünie is een evenement, een rapport niet', () => {
  assert.equal(broader(['organize', 'reunion'].map(stem)).broad, 'event planning'); assert.equal(broader(['write', 'report'].map(stem)), null);
});

test('wegen: ander land, ander schrift, gereedschap voor makers en eigen projecten zakken', () => {
  const w = weigh('plan a birthday party'), good = w(skill('party-planner', 'Plans a birthday party with a budget and a guest list.'));
  for (const bad of [skill('party-planner', 'Plans a birthday party in India with UPI payments.'), skill('party-planner', '帮助策划生日派对，包含预算和宾客名单，适合家庭使用。'), skill('party-planner', 'Plans a birthday party through the MCP server; opens a pull request in the repo.'), skill('party-data', 'Plans a birthday party and returns party data.'), skill('party-planner', 'Plans a birthday party on Partify. Needs a Partify account.')]) assert.ok(w(bad) < good * 0.9, bad.description);
  assert.ok(weigh('plan a birthday party in India')(skill('party-planner', 'Plans a birthday party in India with UPI payments.')) >= good * 0.95);
  assert.ok(w(skill('party-planner', 'Plans a birthday party. Not for repo work, API calls or webinars.')) >= good * 0.95);      // wat een skill niet doet, telt niet mee
});

test('de redactie gaat voor op wat het zoekvak raadt', () => {
  const s = skill('canvas', 'Makes art.'), w = weigh('plan a birthday party'); assert.ok(w(s, 0) < w(s, 1) && w(s, 1) > 0.85);
});

test('alledaagse woorden blijven uit de chat, waar het model zelf vertaalt', () => {
  assert.notDeepEqual(analyse('organiseer een buurtfeest', undefined, true).items, analyse('organiseer een buurtfeest').items);
  assert.ok(analyse('hacer un presupuesto familiar', undefined, true).items.some(x => x.terms.includes('household')));
});
