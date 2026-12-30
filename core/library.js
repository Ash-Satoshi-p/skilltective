// Zoekt in honderdduizenden skills zonder server. De index laadt in twee delen: eerst de skills die we zelf nakeken,
// daarna de rest. Beschrijvingen komen pas binnen als een skill getoond wordt.
import { bayes, parsePrompt, stem, tokenize, PRIOR } from './engine.js';
import { SENSE, SYN, NICHE, EVERYDAY, GENERIC, ASK } from './lexicon.js';
import { LANGS } from './lang/index.js';
import { broader, judge, splitAt, MOMENT, VAGUE } from './direct.js';
import { safePath, safeRef } from './safe.js';
import { detect, words } from './text.js';
import { memorySegment } from './segment.js';

export const K1 = 1.3, NEEDS = [null, 'text', 'files', 'code'];
const LEAD = 1.3, ROUTE = 0.45, READ = 40, WIDE = 0.95, TRUST = 0.6, SURE = 0.6;   // READ: zoveel beschrijvingen lezen we na bij een vraag uit het zoekvak

// Woorden die op een taak wijzen: alles waar de woordenlijsten naar vertalen, plus woorden uit de namen van nagekeken skills.
const everyday = new Set([...EVERYDAY].map(stem)), taskBase = new Set([...Object.entries(SYN).flatMap(([k, v]) => [k, ...v.split(' ')]), ...NICHE, ...LANGS.flatMap(l => l.words.split('\n').flatMap(x => x.slice(x.lastIndexOf(':') + 1).trim().split(/[\s-]+/)))].map(stem));
const sense = new Map(Object.entries(SENSE).map(([k, v]) => [stem(k), v.split(' ').map(stem)]));

export function hash32(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); return (h ^ h >>> 13) >>> 0; }

/* Bestandsopbouw van een indexdeel (little endian):
   u32 magic, docs, termen, bytes termtekst, bytes posting | u32 idHash[docs] | u32 naamHash[docs] | u32 start[termen+1] | u32 df[termen]
   u8 naamlengte[docs] | u8 voorrang[docs] | u8 populair[docs] | u8 soort[docs] | u8 niche[docs] | termtekst (\n) | postings */
// De termen staan op volgorde in het bestand. Opzoeken gaat door halveren in die ene tekst, met een klein geheugen ervoor:
// een Map met 260.000 losse woorden kostte bij elke koude start een tiende seconde en tientallen MB's.
function termTable(text, n) {
  const at = new Uint32Array(n + 1), memo = new Map(); let p = 0, prev = '', sorted = true;
  for (let i = 0; i < n; i++) { at[i] = p; const e = text.indexOf('\n', p); p = (e < 0 ? text.length : e) + 1; } at[n] = p;
  const word = i => text.slice(at[i], at[i + 1] - 1);
  for (let i = 0; i < n && sorted; i += 97) { const w = word(i); sorted = i === 0 || prev < w; prev = w; }                          // steekproef; build-library.js sorteert altijd
  if (!sorted) return new Map(Array.from({ length: n }, (_, i) => [word(i), i]));
  return { get(t) {
    let k = memo.get(t); if (k !== undefined || memo.has(t)) return k;
    let lo = 0, hi = n - 1; while (lo <= hi) { const m = (lo + hi) >> 1, w = word(m); if (w === t) { k = m; break; } if (w < t) lo = m + 1; else hi = m - 1; }
    if (memo.size >= 20_000) memo.clear(); memo.set(t, k); return k;
  } };
}
export const MAGIC = 0x534b5731;
function segment(buf, first) {
  const h = new Uint32Array(buf, 0, 5); if (h[0] !== MAGIC) throw new Error('Onbekend indexbestand');
  const [, n, t, textBytes, postBytes] = h; let at = 20;
  const u32 = k => { const a = new Uint32Array(buf, at, k); at += k * 4; return a; }, u8 = k => { const a = new Uint8Array(buf, at, k); at += k; return a; };
  const s = { n, first, idHash: u32(n), nameHash: u32(n), start: u32(t + 1), df: u32(t), nameLen: u8(n), prior: u8(n), pop: u8(n), kind: u8(n), niche: u8(n) };
  s.terms = termTable(new TextDecoder().decode(u8(textBytes)), t); s.post = u8(postBytes);
  s.sum = new Float32Array(n); s.cover = new Float32Array(n); s.tmp = new Float32Array(n); s.hit = new Uint8Array(n); s.strong = new Uint8Array(n); s.names = new Uint8Array(n); s.extra = new Float32Array(n); s.ctx = new Uint8Array(n);
  return s;
}

/** @param {(path:string)=>Promise<Response>|Response} open  opent een bestand uit data/lib/ */
export function openLibrary(open, { shardCache = 64 } = {}) {
  const segs = [], cache = new Map(); let meta, own = null, ownDocs = [], byId = new Map(), hidden = new Set();
  const read = async (p, kind) => {
    for (let k = 0; ; k++) try { const r = await open(p); if (!r.ok) throw new Error(`${p}: ${r.status}`); return await r[kind](); } catch (e) { if (k >= 2) throw e; await new Promise(r => setTimeout(r, 300 * (k + 1))); }
  };
  const add = async i => { const s = segment(await read(meta.segments[i].file, 'arrayBuffer'), meta.segments[i].first); segs[i] = s; seen.clear(); };
  let tasks = taskBase;
  const ready = (async () => { meta = await read('index.json', 'json'); tasks = new Set([...taskBase, ...(meta.tasks || [])].filter(t => !everyday.has(t))); await add(0); })();
  const complete = ready.then(async () => { for (let i = 1; i < meta.segments.length; i++) await add(i); });
  ready.catch(() => {}); complete.catch(() => {});
  const loaded = () => segs.filter(Boolean), live = () => own ? [...loaded(), own] : loaded();
  const df = t => live().reduce((a, s) => { const i = s.terms.get(t); return i === undefined ? a : a + s.df[i]; }, 0);
  const size = () => live().reduce((a, s) => a + s.n, 0);
  const seen = new Map(), idf = t => { let v = seen.get(t); if (v === undefined) { const n = df(t); v = n ? Math.log(1 + (size() - n + 0.5) / (n + 0.5)) : 0; if (seen.size > 20000) seen.clear(); seen.set(t, v); } return v; };   // leeg zodra er skills bijkomen

  function shard(k) {
    if (!cache.has(k)) {
      if (cache.size >= shardCache) cache.delete(cache.keys().next().value);
      const p = read(`d/${k}.json`, 'json'); p.catch(() => cache.delete(k)); cache.set(k, p);
    }
    return cache.get(k);
  }
  // Wat mensen zelf toevoegen komt ernaast te staan. Dezelfde id als in de bibliotheek: de versie van de maker gaat voor.
  async function setOwn(docs, hide = []) {
    await ready; hidden = new Set(hide.map(x => x.toLowerCase())); byId = new Map(docs.map(d => [d.id, d])); ownDocs = docs;
    own = docs.length ? memorySegment(docs, meta.skills, { K1, hash32, niche: meta.niche }) : null; seen.clear();
  }
  async function doc(i) {
    if (i >= meta.skills) return ownDocs[i - meta.skills]; const d = await stored(i); return byId.get(d.id) || (hidden.has(d.repo.toLowerCase()) ? { ...d, hidden: true } : d);
  }
  async function stored(i) {
    const d = (await shard(Math.floor(i / meta.shard)))[i % meta.shard];
    const [id, name, description, repo, given, path, stars, files, scripts, needs, risk, date, installs, official, maker, limits] = d;
    // Alleen wat we zelf lazen heeft een waarde bij needs. Een register dat een vaste versie opgeeft, maakt een skill nog niet nagekeken.
    const checked = !!needs && /^[0-9a-f]{40}$/.test(given), ref = needs ? given : safeRef(given), at = safePath(repo), rest = safePath(ref) + '/' + safePath(path);
    return {
      id, name, description, repo, maker: maker || repo.split('/')[0], official: !!official, stars: stars || null, installs: installs || null, updated: date || null, checked,
      url: `https://github.com/${at}/blob/${rest}`, raw: `https://raw.githubusercontent.com/${at}/${rest}`,
      needs: NEEDS[needs], files: files || 0, scripts: scripts || 0, risk: risk || [], limits: limits || '',
    };
  }
  async function get(id) {
    await ready; if (byId.has(id)) return byId.get(id); const h = hash32(id);
    for (const s of loaded()) for (let i = s.idHash.indexOf(h); i >= 0; i = s.idHash.indexOf(h, i + 1)) { const d = await doc(s.first + i); if (d.id === id) return d; }
    if (loaded().length < meta.segments.length) { await complete.catch(() => {}); if (loaded().length === meta.segments.length) return get(id); }
    return null;
  }

  // direct: iemand typt zelf in het zoekvak. Dan zijn ook alledaagse onderwerpen (een reis, een toespraak) echt bedoeld.
  function weigh(prompt, keywords, direct) {
    let asked = false;
    const known = w => tasks.has(stem(w));
    // Bekende alledaagse vragen in de woorden van de makers. Het eigen woord ("guitar") blijft staan als het al een onderwerp is; een Italiaans "piano" is een plan.
    if (direct && prompt.length <= 120) {
      const p = prompt.toLowerCase(), tool = p.match(/\b(guitar|piano|violin|drums)\b/)?.[0], hit = ASK.find(([re]) => re.test(p));
      if (hit && !(tool && detect(p, known, true).length)) { asked = true; prompt = tool ? tool + ' ' + hit[1] : hit[1]; }
    }
    const { lang, objectLast, concepts } = parsePrompt(prompt, known, asked ? 'en' : direct);
    if (keywords?.length) {
      const have = new Set(concepts.map(c => stem(c.label)));
      for (const c of parsePrompt(keywords.join(' '), known).concepts) if (!have.has(stem(c.label))) concepts.push({ ...c, spans: [] });
    }
    for (const c of concepts) {
      c.idf = Math.max(0, ...[...c.terms].map(([t, w]) => idf(t) * w)); c.known = c.idf > 0;
      c.weight = c.idf * (c.scale ?? 1) * (c.weak ? 0.25 : 1) * (1 + 0.15 * Math.min(3, c.n - 1));
      { const t = c.terms.keys().next().value; c.task = !!t && (direct && everyday.has(t)) || !!t && !everyday.has(t) && (c.mapped || (tasks.has(t) && (lang === 'en' || t === c.label || c.label.startsWith(t + 's') || c.label.startsWith(t + 'i'))));
      if (!c.task && !c.weak) c.weight *= 0.35; }   // gewone woorden ("niemand", "bang") mogen de taak niet overstemmen
    }
    // Een korte vraag in het zoekvak ("choose a laptop"): het onderwerp telt, het algemene werkwoord nauwelijks.
    let head = [];
    if (direct) {
      const topic = concepts.filter(c => c.known && !c.weak && !GENERIC.has(c.label));
      if (topic.length && topic.length <= 5) for (const c of concepts) if (c.known && !c.weak) {
        const g = GENERIC.has(c.label); if (!g && lang !== 'en' && !c.mapped) continue;      // een onvertaald woord ("Canada") is geen taak
        if (g) c.weight *= 0.3; else if (!c.task) c.weight /= 0.35;
        c.task = !g;
      }
      // "Een flyer voor mijn bakkerij": gevraagd wordt een flyer. Wat na het voorzetsel komt, is voor wie of waarover.
      const at = splitAt(prompt, lang), before = at < 0 ? [] : topic.filter(c => c.spans[0]?.[0] < at);
      if (before.some(c => !VAGUE.has(c.label)) && before.length < topic.length) { head = before; for (const c of topic) c.weight *= before.includes(c) ? 1.15 : 0.6; } else head = topic;
      // In het Engels is het laatste woord het ding zelf ("football tournament"), behalve als het een moment is ("craft afternoon").
      if (head.some(c => !MOMENT.has(c.label))) { head = head.filter(c => !MOMENT.has(c.label)); for (const c of topic) if (MOMENT.has(c.label)) c.weight *= 0.4; }
    }
    // Alledaagse woorden naast een echte taak ("uitnodiging voor een verjaardag") zijn onderwerp, geen soort skill.
    if (!direct && concepts.some(c => c.known && c.task && !c.weak)) for (const c of concepts) if (c.label && everyday.has(stem(c.label))) c.weight *= 0.3;
    const main = concepts.filter(c => c.known && !c.weak && !(direct && !c.task)); if (objectLast) main.reverse();
    if (main.length > 1) main.forEach((c, i) => { c.weight *= i === 0 ? LEAD : i > 3 ? 0.85 : 1; });
    const core = concepts.filter(c => c.known).sort((a, b) => b.weight - a.weight).slice(0, 14), five = core.slice(0, 5);
    const unknown = Math.min(3, concepts.filter(c => !c.known && !c.weak && (c.label.length > 3 || !c.label)).length);
    const top = five.reduce((a, c) => a + c.weight, 0) * (1 + 0.22 * unknown * (five.length < 3 ? 1.4 : 1) / Math.max(1, five.length - 1)) || 1;
    return { lang, concepts, core, top, head: asked ? [] : head, prompt };
  }

  let picks;
  // Taken die de redactie aan een skill koppelde ("review nda"). Dekt de vraag zo'n taak helemaal, dan is dat het sterkste bewijs.
  function routes(concepts) {
    const have = new Map(); let all = 0;
    for (const c of concepts) {
      if (!c.known) continue; const w = c.idf * (c.scale ?? 1) * (c.weak ? 0.35 : c.label && everyday.has(stem(c.label)) ? 0.3 : 1); if (!c.weak) all += w;
      for (const [t, v] of c.terms) { const x = have.get(t); if (!x || x[0] < v) have.set(t, [v, c, w]); }
    }
    const out = new Map(); if (!all) return out;
    for (const [i, list] of picks ||= (meta.picks || []).map(([i, l]) => [i, l.map(p => p.split(' '))])) for (const ws of list) {
      if (!ws.some(t => have.has(t))) continue; let got = 0, need = 0, cov = 0; const used = new Set();
      for (const t of ws) { const g = Math.max(1, idf(t)), x = have.get(t); need += g; if (x) { got += g * (x[0] === 1 ? 1 : 0.85); if (!used.has(x[1])) { used.add(x[1]); cov += x[2]; } } }
      if (![...used].some(c => !c.weak && c.task)) continue;
      const full = got / need, b = full ** 4 * Math.min(1, 0.25 + 0.75 * cov / all); if (b > (out.get(i) || 0)) out.set(i, b);
    }
    return out;
  }

  function scan(s, core, top, o, rated, asked, route, high) {
    const touched = [];
    const each = (t, f) => {
      const k = s.terms.get(t); if (k === undefined) return;
      for (let p = s.start[k], end = s.start[k + 1], d = -1; p < end;) {
        let b = s.post[p++], g = b & 127, sh = 7; while (b & 128) { b = s.post[p++]; g |= (b & 127) << sh; sh += 7; }
        d += g + 1; f(d, s.post[p++]);
      }
    };
    for (const c of core) {
      const seen = [], ctx = sense.get(c.terms.keys().next().value) || (c.label && sense.get(stem(c.label)));
      for (const [t, w] of c.terms) each(t, (d, x) => {
        const v = (x & 127) / 127 * (K1 + 1) * w;
        if (!s.tmp[d]) { seen.push(d); s.hit[d] = 0; s.extra[d] = 0; s.ctx[d] = 0; }
        s.extra[d] += v; if (v > s.tmp[d]) s.tmp[d] = v; if (x & 128) s.hit[d] = 1;
      });
      if (ctx) for (const t of ctx) each(t, d => { if (s.tmp[d]) s.ctx[d] = 1; });
      for (const d of seen) {
        let v = Math.min(K1 + 1, s.tmp[d] + 0.25 * (s.extra[d] - s.tmp[d])); s.tmp[d] = 0;
        if (ctx && !s.ctx[d]) v *= 0.45;
        if (!s.cover[d]) touched.push(d);
        s.sum[d] += v * c.weight; s.cover[d] += c.weight * Math.min(1, v / 1.15); if (!(ctx && !s.ctx[d])) s.names[d] += s.hit[d]; if (!c.weak && v > 0.5 && (c.task || (s === own && s.hit[d] && !(c.label && everyday.has(stem(c.label)))))) s.strong[d]++;   // een nieuw onderwerp in de naam telt bij toegevoegde skills ook
      }
    }
    const out = [], cut = o.direct ? 0.3 : 0.45;
    for (const d of touched) {
      const need = s.kind[d] & 3;
      if (s.strong[d] && !(o.only === 'text' && need !== 1) && !(o.only === 'files' && (need === 0 || need === 3))) {
        const nameFit = s.nameLen[d] ? Math.min(1, s.names[d] / s.nameLen[d]) : 0, niche = s.niche[d] && !asked.has(meta.niche[s.niche[d] - 1]);
        const relevance = (s.sum[d] / (top * (K1 + 1)) * 0.55 + Math.min(1, s.cover[d] / top) * 0.3 + nameFit * 0.15) * (niche ? 0.72 : 1) + ROUTE * (route.get(s.first + d) || 0);
        const by = bayes(rated.get(s.idHash[d])), score = relevance * (s.prior[d] / 200) * (1 + 0.3 * (by - PRIOR.mean) / 1.5);
        if (score > high.v) high.v = score;
        if (score >= high.v * cut) out.push({ i: s.first + d, name: s.nameHash[d], pop: s.pop[d], relevance, bayes: by, score, picked: route.get(s.first + d) || 0 });      // wat ver onder de beste blijft, valt later toch af
      }
      s.sum[d] = s.cover[d] = 0; s.strong[d] = s.names[d] = 0;
    }
    return out;
  }
  // Zonder model dat kiest: de beste kandidaten nalezen op hun beschrijving, ook die van de bredere taak ("evenement plannen" bij een toernooi).
  async function choose(all, prompt, used, q, look) {
    const top = (list, n) => list.sort((a, b) => b.score - a.score || a.i - b.i).slice(0, n);
    const wide = broader(q.concepts.map(c => stem(c.label)).concat(words(prompt).map(x => stem(x.w))));
    let list = top(all, READ);
    if (wide) { const w = weigh(wide.broad, null, false), named = new Set(w.concepts.map(c => c.label)), have = new Set(list.map(x => x.i)); for (const c of q.concepts) if (c.known && !c.weak && !GENERIC.has(c.label) && !named.has(c.label)) w.core.push({ ...c, weight: c.weight * 0.4 });   // de rest van de vraag telt mee als extra
      list = list.concat(top(look(w.core, w.top, w.concepts), READ / 2).filter(x => !have.has(x.i)).map(x => ({ ...x, picked: 0, score: x.score * WIDE, relevance: x.relevance * WIDE }))); }
    for (const x of list) x.raw = x.relevance;
    const weight = judge(prompt, { ...q, extra: wide?.head, also: tokenize((wide?.broad || '') + ' ' + used) });
    await Promise.all(list.map(async x => { const d = await doc(x.i), f = weight(d, x.picked > SURE ? x.picked : 0); x.relevance *= f.fit; x.score = x.relevance * f.order * (x.score / x.raw) ** (x.picked > SURE ? 1 : TRUST); }));
    return list.sort((a, b) => b.score - a.score || a.i - b.i);
  }
  const fit = r => r >= 0.5 ? 'sterk' : r >= 0.34 ? 'redelijk' : 'zwak';

  /** opties: limit, ratings {id:{n,sum}}, only 'text'|'files', sort 'best'|'rating'|'stars', keywords[] */
  async function recommend(prompt, o = {}) {
    await ready;
    const { limit = 5, ratings = {}, sort = 'best' } = o, { lang, concepts, core, top, head, prompt: used } = weigh(String(prompt), o.keywords, o.direct);
    const rated = new Map(Object.entries(ratings).map(([id, r]) => [hash32(id), r])), look = (core, top, concepts) => { const asked = new Set(core.flatMap(c => [...c.terms.keys()])), route = routes(concepts); const high = { v: 0 }; return core.length ? live().flatMap(s => scan(s, core, top, o, rated, asked, route, high)) : []; };
    let all = look(core, top, concepts);
    const best = all.reduce((a, x) => Math.max(a, x.score), 0);
    if (o.direct) all = await choose(all, String(prompt), used, { lang, concepts, head }, look);
    else all = all.filter(x => x.score >= best * 0.45).sort((a, b) => b.score - a.score || a.i - b.i);
    const names = new Set(); all = all.filter(x => !names.has(x.name) && names.add(x.name));      // zelfde naam bij meerdere makers: de beste blijft
    const confident = !!all[0] && fit(all[0].relevance) !== 'zwak';
    if (sort !== 'best') { const key = sort === 'stars' ? x => x.pop : x => x.bayes; all = all.filter(x => fit(x.relevance) !== 'zwak').sort((a, b) => key(b) - key(a) || b.score - a.score); }
    const results = await Promise.all(all.slice(0, limit).map(async x => {
      const d = await doc(x.i), own = new Set(tokenize(d.name + ' ' + d.description)), r = ratings[d.id];
      const why = core.filter(c => !c.weak && [...c.terms.keys()].some(t => own.has(t))).slice(0, 4).map(c => c.word);
      return { ...d, score: x.score, relevance: x.relevance, fit: fit(x.relevance), why: [...new Set(why)], rating: r?.n ? { avg: r.sum / r.n, n: r.n } : null };
    }));
    return {
      language: lang, understood: concepts.filter(c => !c.weak).map(c => ({ word: c.word, as: c.label, known: c.known, spans: c.spans })),
      confident, total: all.filter(x => fit(x.relevance) !== 'zwak').length, results,
    };
  }
  return { ready, complete, recommend, get, size, setOwn, get meta() { return meta; } };
}
