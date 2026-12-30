// Skills die mensen zelf toevoegen: een openbare repo, een gekoppeld GitHub-account of een losse SKILL.md.
import { fetchRepo, headOf, parseLink, screen } from './github.js';
import { quote } from '../core/safe.js';

const slug = x => x.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}.]+/gu, '-').replace(/^[-.]+|[-.]+$/g, '').slice(0, 80);
const enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const token = (n = 24) => hex(crypto.getRandomValues(new Uint8Array(n)));

export function createCommunity({ library, store, site, github = {}, fetch = globalThis.fetch, adminKey = '', guess = () => true, wrongKey = () => {}, limiter, hash, json, later }) {
  const on = !!store.community, signIn = on && !!github.id && !!github.secret, REFRESH = 60_000;
  const isAdmin = async key => adminKey.length >= 20 && await hash(key) === await hash(adminKey);

  // Zoeken: haal alleen op wat veranderd is, en laat een storing het zoeken nooit stoppen.
  let version = null, at = 0, busy = null;
  function refresh(force) {
    if (!on || (!force && Date.now() - at < REFRESH)) return Promise.resolve();
    return busy ||= (async () => {
      try { const v = await store.community.version(); if (v !== version) { const { skills, hidden } = await store.community.live(); await library.setOwn(skills.map(toDoc), hidden); version = v; } } catch (e) { console.error('community', e.message); }
      at = Date.now(); busy = null;
    })();
  }
  function toDoc(s) {
    const own = { id: s.id, name: s.name, description: s.description, limits: s.limits || '', needs: [null, 'text', 'files', 'code'][s.needs], files: s.files, scripts: s.scripts, risk: s.risk || [], updated: String(s.changed_at || '').slice(0, 10) || null, checked: true, official: false, installs: null, own: true, verified: !!s.verified };
    if (!s.repo) return { ...own, repo: '', maker: 'a Skilltective user', stars: null, text: s.body, url: `${site}/skill/${encodeURIComponent(s.id)}`, raw: null };
    const at = `${s.repo}/`, path = s.path.split('/').map(encodeURIComponent).join('/');
    return { ...own, repo: s.repo, maker: s.repo.split('/')[0], stars: s.stars ?? null, url: `https://github.com/${at}blob/${s.sha}/${path}`, raw: `https://raw.githubusercontent.com/${at}${s.sha}/${path}` };
  }

  async function idFor(repo, name, taken) {
    const [o, r] = repo.split('/');
    for (const id of [`${slug(o)}.${slug(name)}`, `${slug(o)}.${slug(r)}.${slug(name)}`]) { if (taken.has(id)) continue; const had = await library.get(id); if (!had || had.repo.toLowerCase() === repo.toLowerCase()) return id; }
    return `${slug(o)}.${slug(r)}.${slug(name)}.${(await hash(repo.toLowerCase() + name)).slice(0, 8)}`;
  }
  const api = path => fetch('https://api.github.com' + path, { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Skilltective', ...(signIn ? { Authorization: 'Basic ' + btoa(`${github.id}:${github.secret}`) } : {}) }, signal: AbortSignal.timeout(8000) });
  async function addRepo(link, login = null) {
    let found = await fetchRepo(link, { fetch }), partial = found.partial;
    // Eén map uit een repo toevoegen mag de andere skills van die repo niet laten verdwijnen: dan nemen we de hele repo.
    if (partial) { const all = await fetchRepo({ repo: link.repo }, { fetch }).catch(() => null); if (all) found = all; }
    if (!found.skills.length) return { repo: found.repo, added: [], skipped: found.skipped };
    let stars = null; if (signIn) stars = await api('/repos/' + found.repo).then(r => r.ok ? r.json() : null).then(j => { if (j?.full_name && j.full_name.toLowerCase() === found.repo.toLowerCase()) found.repo = j.full_name; return j?.stargazers_count ?? null; }).catch(() => null);
    const taken = new Set(), skills = []; for (const s of found.skills) { const id = await idFor(found.repo, s.name, taken); taken.add(id); skills.push({ ...s, id, status: s.risk.includes('remote-exec') ? 'pending' : 'live' }); }
    const out = await store.community.saveRepo({ repo: found.repo, sha: found.sha, stars, verified_by: login, skills });
    if (out === 'hidden') return { error: 'The owner of this repository asked us to leave it out.' }; if (out === 'full') return { error: 'We received a lot of new repositories today. Please try again tomorrow.' };
    await refresh(true); return { repo: found.repo, added: skills.map(s => ({ id: s.id, name: s.name, status: s.status })), skipped: found.skipped };
  }
  async function addText(source) {
    if (typeof source !== 'string' || source.length > 60_000) return { error: 'The skill can be up to 60,000 characters.' };
    const s = screen(source); if (!s.skill) return { added: [], skipped: [s] };
    const receipt = token(16), base = `community.${slug(s.skill.name)}`; let id = base;
    for (let i = 0; i < 4; i++) { const out = await library.get(id) ? 'taken' : await store.community.saveText({ ...s.skill, id, body: source, receipt_hash: await hash(receipt) }); if (out === 'ok') return { added: [{ id, name: s.skill.name, status: 'pending' }], skipped: [], receipt }; if (out === 'full') return { error: 'We have a lot of skills waiting for review. Please try again later.' }; id = `${base}-${token(3)}`; }
    return { error: 'Please choose a different name for this skill.' };
  }

  // Aanmelden bij GitHub: zonder rechten, alleen om te weten wie je bent. De sleutel van GitHub gooien we meteen weg.
  const sign = async s => hex(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', enc.encode('skilltective:' + github.secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), enc.encode(s)));
  const same = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < Math.min(a.length, b.length); i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; };
  const cookie = (name, value, age) => `__Host-${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${age}`;
  const read = (req, name) => (req.headers.get('cookie') || '').split(/;\s*/).find(x => x.startsWith(`__Host-${name}=`))?.slice(name.length + 8) || '';
  const seal = async (v, seconds) => { const s = `${v}.${Math.floor(Date.now() / 1000) + seconds}`; return `${s}.${await sign(s)}`; };
  const unseal = async t => { const i = t.lastIndexOf('.'), s = t.slice(0, i), k = s.lastIndexOf('.'); return i > 0 && k > 0 && same(await sign(s), t.slice(i + 1)) && +s.slice(k + 1) > Date.now() / 1000 ? s.slice(0, k) : null; };
  const who = async req => { const v = signIn ? await unseal(read(req, 'me')) : null; return v?.startsWith('u:') ? v.slice(2) : null; };
  const go = (to, cookies = []) => { const h = new Headers({ Location: to, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' }); for (const c of cookies) h.append('Set-Cookie', c); return new Response(null, { status: 303, headers: h }); };
  async function start() { const state = token(16); return go(`https://github.com/login/oauth/authorize?${new URLSearchParams({ client_id: github.id, redirect_uri: site + '/github/callback', state, allow_signup: 'false' })}`, [cookie('state', await seal('s:' + state, 600), 600)]); }
  async function callback(req, u) {
    const state = await unseal(read(req, 'state')), gone = cookie('state', '', 0); if (!state || state !== 's:' + u.searchParams.get('state') || !u.searchParams.get('code')) return go('/?github=failed#add', [gone]);
    try {
      const t = await (await fetch('https://github.com/login/oauth/access_token', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ client_id: github.id, client_secret: github.secret, code: u.searchParams.get('code'), redirect_uri: site + '/github/callback' }), signal: AbortSignal.timeout(8000) })).json(); if (!t.access_token) throw new Error('geen sleutel');
      const me = await (await fetch('https://api.github.com/user', { headers: { Authorization: 'Bearer ' + t.access_token, 'User-Agent': 'Skilltective' }, signal: AbortSignal.timeout(8000) })).json();
      later(fetch(`https://api.github.com/applications/${github.id}/token`, { method: 'DELETE', headers: { Authorization: 'Basic ' + btoa(`${github.id}:${github.secret}`), 'Content-Type': 'application/json', 'User-Agent': 'Skilltective' }, body: JSON.stringify({ access_token: t.access_token }) }).catch(() => {}));
      if (!/^[a-z\d][a-z\d-]{0,38}$/i.test(me.login || '')) throw new Error('geen naam'); return go('/#add', [gone, cookie('me', await seal('u:' + me.login, 7200), 7200)]);
    } catch (e) { console.error('github', e.message); return go('/?github=failed#add', [gone]); }
  }
  async function mine(login) {
    const r = await api(`/users/${login}/repos?per_page=100&type=owner&sort=pushed`); if (!r.ok) return { error: 'GitHub did not answer. Try again in a minute.' };
    const known = new Map((await store.community.mine(login)).map(x => [x.repo.toLowerCase(), x])), list = (await r.json()).filter(x => !x.private && !x.fork && x.owner?.login?.toLowerCase() === login.toLowerCase()).slice(0, 40), out = [], queue = [...list];
    await Promise.all(Array.from({ length: 6 }, async () => { for (let x; (x = queue.shift());) { const t = await api(`/repos/${x.full_name}/git/trees/HEAD?recursive=1`).then(q => q.ok ? q.json() : null).catch(() => null), n = (t?.tree || []).filter(f => /(^|\/)SKILL\.md$/i.test(f.path)).length, k = known.get(x.full_name.toLowerCase()); if (n || k) out.push({ repo: x.full_name, found: n, live: k && !k.hidden ? k.skills : 0, hidden: !!k?.hidden }); } }));
    for (const k of known.values()) if (!out.some(o => o.repo.toLowerCase() === k.repo.toLowerCase())) out.push({ repo: k.repo, found: 0, live: k.hidden ? 0 : k.skills, hidden: k.hidden });
    return { login, repos: out.sort((a, b) => b.found - a.found || (a.repo < b.repo ? -1 : 1)) };
  }

  async function sync(ms = 40_000) {
    const end = Date.now() + ms, list = await store.community.stale(200), done = { checked: 0, updated: 0, gone: 0 };
    await Promise.all(Array.from({ length: 4 }, async () => { for (let x; Date.now() < end && (x = list.shift());) try {
      const head = await headOf(x.repo, { fetch }); done.checked++;
      if (head === 'gone') { await store.community.saveRepo({ repo: x.repo, sha: x.sha, skills: [] }); done.gone++; } else if (head && head !== x.sha) { const r = await addRepo({ repo: x.repo }); if (!r.error) done.updated++; if (!r.added?.length) await store.community.seen(x.repo); } else await store.community.seen(x.repo);
    } catch (e) { console.error('sync', x.repo, e.message); await store.community.seen(x.repo).catch(() => {}); } }));
    return done;
  }

  function reviewPage(list) {
    return `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Skilltective review</title><style>*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;color:#101a4d}header{background:#2443c4;color:#fff;padding:30px max(5vw,20px)}h1{margin:0;font-size:32px}main{padding:24px max(5vw,20px);max-width:1000px}article{border-top:2px solid #ccd4f4;padding:20px 0}h2{margin:0;font-size:21px;overflow-wrap:anywhere}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#e9eeff;padding:14px;max-height:420px;overflow:auto;font-size:14px}button{font:600 16px system-ui;min-height:44px;padding:8px 18px;border:0;border-radius:4px;margin-right:8px;background:#ffcb2e;color:#101a4d}button.no{background:#dfe6ff}summary{min-height:44px;cursor:pointer;display:flex;align-items:center}</style><header><h1>${list.length ? `${list.length} waiting for review` : 'Nothing waiting for review'}</h1></header><main>${list.map(s => `<article><h2>${esc(s.name)}</h2><p>${esc(s.description)}</p><p>${s.repo ? `From <a href="https://github.com/${esc(s.repo)}/blob/${esc(s.sha)}/${esc(s.path)}" rel="noreferrer noopener">${esc(s.repo)}</a>` : 'Sent in as text'}${s.risk?.length ? `. Found: ${esc(s.risk.join(', '))}` : ''}</p>${s.body ? `<details><summary>Read the whole skill</summary><pre>${esc(s.body)}</pre></details>` : ''}<form method="post"><input type="hidden" name="id" value="${esc(s.id)}"><button name="ok" value="1">Approve</button><button class="no" name="ok" value="0">Reject</button></form></article>`).join('')}</main></html>`;
  }
  const page = html => new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'" } });

  async function route(req, path, ip, readBody) {
    const get = req.method === 'GET', post = req.method === 'POST', u = new URL(req.url);
    if (path === '/api/intake' && get) return json({ open: on, github: signIn, login: await who(req) });
    const review = path.match(/^\/review\/([^/]+)$/); if (review) {
      if (!on || !guess(ip)) return json({ error: 'Not found' }, 404); if (!await isAdmin(review[1])) { wrongKey(ip); return json({ error: 'Not found' }, 404); } if (get) return page(reviewPage(await store.community.pending()));
      if (post) { const f = new URLSearchParams(await readBody(true)); await store.community.review(String(f.get('id') || ''), f.get('ok') === '1'); await refresh(true); return go(path); }
    }
    const shown = path.match(/^\/skill\/([^/]+)$/); if (shown && get) { await refresh(); let id = ''; try { id = decodeURIComponent(shown[1]); } catch { /* geen geldige naam */ } const s = await library.get(id); if (!s || s.hidden) return json({ error: 'Not found' }, 404); return s.text ? new Response(s.text, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox" } }) : go(s.url); }
    if (path === '/sync' && get && !limiter('sync', 6)) return json({ error: 'Try again later.' }, 429);
    if (path === '/sync' && get) return on ? json(await sync()) : json({ error: 'Not open' }, 503);
    if (path === '/github/start' && get && signIn) return start(); if (path === '/github/callback' && get && signIn) return callback(req, u);
    if (!/^\/api\/(submit|mine|connect|hide|withdraw|signout)$/.test(path)) return null;
    if (!on) return json({ error: 'Adding skills opens soon.' }, 503);
    if (path === '/api/mine' && get) { const login = await who(req); return login ? json(await mine(login)) : json({ error: 'Sign in first.' }, 401); }
    if (!post) return json({ error: 'Use POST' }, 405, { Allow: 'POST' });
    // Alleen vanaf onze eigen pagina: anders kan een andere site dit namens een aangemelde bezoeker doen.
    if (req.headers.get('origin') !== site) return json({ error: 'Use the form on the Skilltective website.' }, 403);
    if (path === '/api/signout') return json({ ok: true }, 200, { 'Set-Cookie': cookie('me', '', 0) });
    if (!limiter('add:' + ip, 40)) return json({ error: 'That is a lot of skills in one hour. Please try again later.' }, 429);
    const b = await readBody();
    try {
      if (path === '/api/withdraw') { const ok = typeof b.id === 'string' && typeof b.receipt === 'string' && await store.community.withdraw(b.id, await hash(b.receipt)); if (ok) await refresh(true); return ok ? json({ ok: true }) : json({ error: 'That name and code do not belong together.' }, 404); }
      if (path === '/api/submit') {
        if (b.website) return json({ added: [], skipped: [] });                                        // verborgen veld: alleen robots vullen het in
        if (typeof b.text === 'string' && b.text.trim()) { if (b.agree !== true) return json({ error: 'Please confirm that you may share this skill.' }, 400); const r = await addText(b.text); return json(r, r.error ? 400 : 200); }
        const link = parseLink(b.link); if (!link) return json({ error: 'Paste a link to a public GitHub repository, such as github.com/name/repository.' }, 400);
        const login = await who(req), r = await addRepo(link, login && link.repo.split('/')[0].toLowerCase() === login.toLowerCase() ? login : null); return json(r, r.error ? 400 : 200);
      }
      const login = await who(req), link = parseLink(b.repo); if (!login) return json({ error: 'Sign in first.' }, 401);
      if (!link || link.repo.split('/')[0].toLowerCase() !== login.toLowerCase()) return json({ error: 'This repository is not on your GitHub account.' }, 403);
      if (path === '/api/connect') { const r = await addRepo({ repo: link.repo }, login); return json(r, r.error ? 400 : 200); }
      await store.community.hide(link.repo, login, b.hidden !== false); await refresh(true); return json({ ok: true });
    } catch (e) { if (e.user) return json({ error: e.message }, 400); throw e; }
  }
  return { on, refresh, route, sync };
}
