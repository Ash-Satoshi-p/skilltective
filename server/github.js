// Haalt skills uit een openbare GitHub-repo. Alles wat binnenkomt is van een onbekende: grenzen op grootte, aantal en tijd.
import { clean, front, limits, overrides, RISKS, TERMINAL, usable } from './parse.js';
import { attack } from '../core/safe.js';
import { inspect } from '../core/guard.js';

const MB = 1e6, MAX = { packed: 80 * MB, open: 500 * MB, files: 100_000, skill: 200_000, skills: 100 };
const fail = message => Object.assign(new Error(message), { user: true });

// Neemt github.com/maker/repo, met of zonder /tree of /blob, en maker/repo.
export function parseLink(link) {
  let s = String(link || '').trim().replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '').replace(/^git@github\.com:/i, ''); if (/^[a-z]+:\/\//i.test(s)) return null;
  s = s.split(/[?#]/)[0]; let bits; try { bits = s.split('/').filter(Boolean).map(decodeURIComponent); } catch { return null; }
  const [owner, name] = bits, repo = `${owner}/${String(name || '').replace(/\.git$/, '')}`;
  if (!/^[a-z\d](?:[a-z\d-]{0,38})\/[\w.-]{1,100}$/i.test(repo) || /\/\.{1,2}$/.test(repo)) return null;
  const kind = bits[2]; if (kind && kind !== 'tree' && kind !== 'blob') return { repo, path: '' };
  const path = bits.slice(4).join('/').replace(/(^|\/)SKILL\.md$/i, ''); return { repo, path: path.replace(/\/$/, '') };
}

// Leest een tar-stroom en geeft de versie, alle paden en de tekst van elke SKILL.md. Niets wordt uitgepakt op schijf.
export async function readTar(stream, { packed = MAX.packed, open = MAX.open } = {}) {
  let inBytes = 0, outBytes = 0; const text = new TextDecoder();
  const count = new TransformStream({ transform(c, k) { if ((inBytes += c.length) > packed) return k.error(fail('This repository is too large.')); k.enqueue(c); } });
  const r = stream.pipeThrough(count).pipeThrough(new DecompressionStream('gzip')).getReader(), paths = [], skills = []; let buf = new Uint8Array(0), sha = '', long = null, total = 0;
  const more = async () => { const { done, value } = await r.read(); if (done) return false; if ((outBytes += value.length) > open) throw fail('This repository is too large.'); const n = new Uint8Array(buf.length + value.length); n.set(buf); n.set(value, buf.length); buf = n; return true; };
  const take = async n => { while (buf.length < n) if (!await more()) throw fail('GitHub sent an incomplete file. Try again.'); const x = buf.subarray(0, n); buf = buf.subarray(n); return x; };
  const skip = async n => { while (n > buf.length) { n -= buf.length; buf = new Uint8Array(0); if (!await more()) return; } buf = buf.subarray(n); };
  const str = (h, a, n) => { const b = h.subarray(a, a + n), z = b.indexOf(0); return text.decode(z < 0 ? b : b.subarray(0, z)); };
  try {
    for (;;) {
      const h = (await take(512)).slice(); if (!h.some(x => x)) break;
      const size = parseInt(str(h, 124, 12).trim() || '0', 8), type = String.fromCharCode(h[156] || 48), room = Math.ceil(size / 512) * 512; if (!(size >= 0)) throw fail('GitHub sent an unreadable file.');
      if (type === 'g' || type === 'x' || type === 'L') {
        if (size > 100_000) throw fail('GitHub sent an unreadable file.'); const t = text.decode((await take(room)).subarray(0, size));
        if (type === 'g') sha = t.match(/comment=([0-9a-f]{40})/)?.[1] || sha; else long = type === 'L' ? t.replace(/\0.*$/s, '') : t.match(/^\d+ path=(.*)$/m)?.[1] ?? long; continue;
      }
      const prefix = str(h, 345, 155), full = long ?? (prefix ? prefix + '/' : '') + str(h, 0, 100); long = null;
      const p = full.split('/').slice(1).join('/'); if (type !== '0' || !p) { await skip(room); continue; }
      if (++total > MAX.files) throw fail('This repository has too many files.'); paths.push(p);
      if (/(^|\/)SKILL\.md$/i.test(p) && size <= MAX.skill && skills.length < 2000) skills.push({ path: p, text: text.decode((await take(room)).subarray(0, size)) }); else await skip(room);
    }
  } finally { r.cancel().catch(() => {}); }
  return { sha, paths, skills };
}

/** Eén skill nakijken. Geeft {skill} of {name, reason}. */
export function screen(source, { files = 0, scripts = 0, fallback = '', repo = '' } = {}) {
  const p = front(source); if (!p) return { name: fallback || 'SKILL.md', reason: 'It does not start with a name and description between --- lines.' };
  const name = clean(p.fm.name || fallback).slice(0, 90), description = clean(p.fm.description).slice(0, 1024), risk = RISKS.filter(([, re]) => re.test(p.body)).map(x => x[0]), no = reason => ({ name: name || fallback, reason });
  if (name.length < 2) return no('The name is missing.'); if (description.length < 25) return no('The description is too short. Say what the skill does and when to use it.');
  if (p.body.trim().length < 80) return no('The skill has almost no instructions.');
  if (overrides(name + ' ' + description) || risk.includes('override')) return no('It contains text that tells an AI to ignore its instructions or hide something from the user.');
  const found = inspect(source).block; if (found.length) return no(`It ${found.join(' and ')}.`);
  if (attack(name, description, repo)) return no('Skills for breaking into systems or accounts are not accepted.');
  if (!usable(name, description)) return no('It looks like a template, or its purpose is not allowed here.');
  return { skill: { name, description, limits: limits(description, p.body), needs: scripts || TERMINAL.test(p.body) ? 3 : files ? 2 : 1, files, scripts, risk } };
}

export async function fetchRepo({ repo, path = '' }, { fetch = globalThis.fetch, ms = 25_000 } = {}) {
  const signal = AbortSignal.timeout(ms), r = await fetch(`https://codeload.github.com/${repo}/tar.gz/HEAD`, { signal, redirect: 'follow' }).catch(() => { throw fail('GitHub did not answer. Try again in a minute.'); });
  if (r.url && new URL(r.url).hostname !== 'codeload.github.com') throw fail('GitHub sent an unexpected answer.');
  if (r.status === 404) throw fail('This repository does not exist or is private. Only public repositories can be added.'); if (!r.ok || !r.body) throw fail('GitHub did not answer. Try again in a minute.');
  let t; try { t = await readTar(r.body); } catch (e) { throw e.user ? e : fail(signal.aborted ? 'This repository takes too long to read.' : 'GitHub sent an unreadable file.'); }
  if (!/^[0-9a-f]{40}$/.test(t.sha)) throw fail('GitHub did not say which version this is. Try again.');
  const inside = t.skills.filter(s => !path || s.path.startsWith(path + '/')); if (!inside.length) throw fail(path ? 'There is no SKILL.md in that folder.' : 'There is no SKILL.md in this repository.');
  const good = [], bad = [], names = new Set();
  for (const s of inside) {
    if (/(^|\/)(node_modules|templates?|examples?|tests?|fixtures?|deprecated|archived?|i18n|locales?|translations?)\//i.test(s.path) && inside.length > 1) continue;
    const dir = s.path.slice(0, -'SKILL.md'.length), mine = dir ? t.paths.filter(x => x.startsWith(dir) && x !== s.path) : [], scripts = mine.filter(x => /\.(py|js|mjs|ts|sh|rb|ps1)$/i.test(x)).length;
    const out = screen(s.text, { files: Math.min(mine.length, 9999), scripts, fallback: dir.split('/').at(-2) || repo.split('/')[1], repo }), key = (out.skill?.name || '').toLowerCase();
    if (!out.skill) bad.push(out); else if (!names.has(key)) { names.add(key); good.push({ ...out.skill, path: s.path }); }
  }
  return { repo, sha: t.sha, skills: good.slice(0, MAX.skills), skipped: [...bad.slice(0, 50), ...(good.length > MAX.skills ? [{ name: `${good.length - MAX.skills} more`, reason: `Up to ${MAX.skills} skills per repository.` }] : [])], partial: !!path };
}

// Laatste versie van de repo, zonder beperkte API.
export async function headOf(repo, { fetch = globalThis.fetch } = {}) {
  const r = await fetch(`https://github.com/${repo}.git/info/refs?service=git-upload-pack`, { signal: AbortSignal.timeout(8000), redirect: 'follow' }); if (!r.ok) return r.status === 404 || r.status === 401 ? 'gone' : null;
  const reader = r.body.getReader(), dec = new TextDecoder(); let t = ''; while (t.length < 4000 && !/[0-9a-f]{40} HEAD/.test(t)) { const { done, value } = await reader.read(); if (done) break; t += dec.decode(value, { stream: true }); } reader.cancel().catch(() => {});
  return t.match(/([0-9a-f]{40}) HEAD/)?.[1] || null;
}
