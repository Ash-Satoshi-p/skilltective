// Het zoeken gebeurt hier, op de computer van de gebruiker. De prompttekst verlaat de browser niet.
// Chrome stopt dit script na 30 seconden rust. Alles wat moet blijven staat daarom in chrome.storage; de bibliotheek laadt opnieuw.
import { openLibrary } from './core/library.js';
import { readSome, safeText } from './core/safe.js';

let lib, whole = false;
function library() {
  if (lib) return lib;
  const l = lib = openLibrary(path => fetch(chrome.runtime.getURL('data/lib/' + path)));
  whole = false;
  l.ready.catch(() => { if (lib === l) lib = null; });                  // mislukt: de volgende vraag probeert het opnieuw
  l.complete.then(() => { if (lib === l) whole = true; }, () => {});    // zonder het tweede deel werkt het eerste gewoon door
  return l;
}
const settings = () => chrome.storage.local.get({ on: true, server: '', key: '', mine: {} });
const fail = code => { throw Object.assign(new Error(code), { code }); };

// Gedeelde beoordelingen: gebruik wat er is en ververs op de achtergrond, zodat een trage server het typen nooit ophoudt.
const FRESH = 5 * 60e3; let refreshing;
function refresh(server) {
  return refreshing ||= (async () => {
    let data;
    try { const r = await fetch(server + '/api/ratings', { signal: AbortSignal.timeout(4000) }); if (r.ok) data = await r.json(); } catch { /* server weg: oude gegevens blijven staan */ }
    const { shared } = await chrome.storage.session.get('shared');
    await chrome.storage.session.set({ shared: { server, at: Date.now(), data: data && typeof data === 'object' ? data : shared?.server === server ? shared.data : {} } });
  })().catch(() => {}).finally(() => { refreshing = null; });
}
async function ratings({ server, mine }) {
  if (!server) return Object.fromEntries(Object.entries(mine).map(([id, s]) => [id, { n: 1, sum: s }]));
  const { shared } = await chrome.storage.session.get('shared'), ours = shared?.server === server;
  if (!ours || Date.now() - shared.at > FRESH) refresh(server);
  return ours ? shared.data : {};
}

let queue = Promise.resolve(); // stemmen uit meerdere tabbladen één voor één, anders overschrijven ze elkaar
const SURE = 0.7;
const actions = {
  async warm() { if ((await settings()).on) await library().ready; return {}; },
  async complete() { await library().complete.catch(() => {}); return {}; },
  async match({ text }) {
    const s = await settings();
    if (!s.on) return { off: true };
    const all = whole, r = await library().recommend(String(text).slice(0, 6000), { limit: 5, ratings: await ratings(s) });
    // Zonder taalmodel dat meeleest zit de motor er bij losse vragen te vaak naast. Daarom alleen tonen bij een duidelijke treffer.
    r.results = r.results.filter(x => x.relevance >= SURE - 0.1); r.confident = r.confident && r.results[0]?.relevance >= SURE;
    return { ...r, partial: !all, mine: s.mine, shared: !!s.server };
  },
  async body({ id }) {
    const s = await library().get(id); if (!s) fail('gone');
    let r; try { r = await fetch(s.raw, { signal: AbortSignal.timeout(10000) }); } catch { fail('net'); }
    if (r.status === 404 || r.status === 410) fail('gone');
    if (!r.ok || new URL(r.url).hostname !== 'raw.githubusercontent.com') fail('net');
    let text; try { const b = await readSome(r.body, 1e6); if (b.cut) throw 0; text = safeText(b.text).replace(/\r\n?/g, '\n'); } catch { fail('net'); }
    if (!text.trim()) fail('gone');
    return { name: s.name, url: s.url, text };
  },
  rate(m) {
    const job = queue.then(async () => {
      const { id, stars } = m;
      if (!Number.isInteger(stars) || stars < 1 || stars > 5 || !await library().get(id)) fail('rate');
      let { mine, server, key } = await settings();
      mine = { ...mine, [id]: stars };
      if (server) {
        if (!key) { key = [...crypto.getRandomValues(new Uint8Array(24))].map(b => (b % 36).toString(36)).join(''); await chrome.storage.local.set({ key }); }
        const r = await fetch(server + '/api/rate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, id, stars }), signal: AbortSignal.timeout(8000) });
        if (!r.ok) fail('rate');
        refresh(server);
      }
      await chrome.storage.local.set({ mine });
      return { mine };
    });
    queue = job.catch(() => {});
    return job;
  },
};

chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (sender.id !== chrome.runtime.id || !Object.hasOwn(actions, m?.do)) return;
  Promise.resolve(actions[m.do](m)).then(reply, e => reply({ error: e.code || 'net' }));
  return true;
});
