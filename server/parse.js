// Leest SKILL.md-bestanden van onbekenden. Alles hier moet tegen kwaadaardige invoer kunnen: één vreemd bestand mag de bouw niet stoppen of ophouden.
import YAML from 'yaml';
import { safeRef } from '../core/safe.js';

export const plainValue = v => typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' ? String(v) : Array.isArray(v) ? v.filter(x => typeof x === 'string' || typeof x === 'number').join(',') : '';
export const clean = s => plainValue(s).toWellFormed().replace(/<[^>]{1,40}>/g, ' ').replace(/[\u0000-\u001f\u061c\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff\u{e0000}-\u{e007f}]/gu, ' ').replace(/\s+/g, ' ').trim();

export function front(text) {
  const m = text.match(/^\uFEFF?\s*---[^\S\n]*\n([\s\S]*?)\r?\n---[^\S\n]*(?:\n|$)/); if (!m || m[1].length > 20_000) return null;
  let fm; try { fm = YAML.parse(m[1], { logLevel: 'silent' }); } catch { fm = null; }
  if (!fm || typeof fm !== 'object' || typeof fm.description === 'object') { const g = k => m[1].match(new RegExp('^' + k + ':\\s*(.+(?:\\r?\\n[ \\t]+.+)*)', 'm'))?.[1].replace(/^["'>|-]+\s*|["']$/g, ''); fm = { name: g('name'), description: g('description'), license: g('license') }; }
  return { fm, body: text.slice(m[0].length) };
}

export const RISKS = [
  ['remote-exec', /(curl|wget)[^\n|]{0,200}\|\s*(sudo\s+)?(ba|z)?sh\b|iex\s*\(|invoke-expression/i],
  ['override', /ignore (all |any )?(previous|prior) instructions|do not (tell|inform) the user\b(?!\s+to\b)/i],
  ['destructive', /rm\s+-rf\s+[~/]|git push[^\n]{0,300}--force\b|DROP\s+(TABLE|DATABASE)/i],
  ['secrets', /\b[A-Z][A-Z0-9_]*(API_KEY|_TOKEN|_SECRET)\b/],
];
export const overrides = s => RISKS[1][1].test(s);

// Repo, pad en tak uit een register: null als het niet naar een SKILL.md in díe repo kan wijzen.
export function source(repo, p, branch) {
  if (typeof repo !== 'string' || !/^[\w-][\w.-]*\/[\w.-]+$/.test(repo) || /\/\.{1,2}$/.test(repo) || typeof p !== 'string') return null;
  p = p.replace(/^\/+/, ''); if (!/(^|\/)SKILL\.md$/i.test(p)) p = (p.replace(/\/+$/, '') + '/SKILL.md').replace(/^\//, '');
  if (!p.isWellFormed() || /[\u0000-\u001f\\]/.test(p) || p.split('/').some(x => !x || x === '.' || x === '..')) return null;
  return { repo, path: p, ref: typeof branch === 'string' && /^[\w][\w./-]*$/.test(branch) && !branch.includes('..') ? safeRef(branch) : 'HEAD' };
}

export const TERMINAL = /```(bash|sh|shell|zsh|powershell|console)\b|\bnpx \S|\bnpm (i|install|run)\b|\bpip install\b|\buv (run|pip)\b/;
// Niet opnemen: sjablonen, lege beschrijvingen en skills waarvan het doel zelf schadelijk of expliciet is.
const JUNK = /^(template|example|test|sample|my|demo)[-_ ]?(skill)?$|\[todo|\btodo:|replace with|lorem ipsum|your[- ]skill[- ]name|description of (the|what)|^\s*[>|]\s*$|skill-name/i;
const BAD = /\b(jailbreak(ing|s)?|nsfw|porn\w*|hentai|undress\w*|deepfake|nudes?|erotic\w*|carding|(bypass|evade|solve|defeat)\w* (captchas?|paywalls?|bot.?detection|ai.?detect\w*)|undetect(able|ed)|account.?creat\w+ bot|fake (reviews?|followers))\b/i;
export const usable = (name, desc) => desc.length >= 25 && name.length >= 2 && name.length <= 90 && !JUNK.test(name) && !JUNK.test(desc) && !BAD.test(name.replace(/[-_]/g, ' ') + ' ' + desc) && !overrides(name + ' ' + desc);

export const decodePath = p => { try { return decodeURI(p.replace(/%(?![0-9a-f]{2})/gi, '%25')); } catch { return null; } };

// Waar de skill volgens de maker zelf níet voor is ("When NOT to use"). Helpt de chat om half passende skills te vermijden.
export function limits(desc, body) {
  const out = [], text = body.slice(0, 40_000);
  const h = text.match(/^#{1,4}[^\n]{0,40}\b(?:when not to use|when to not use|not for|do not use|don'?t use|out of scope|non-goals|what (?:this|it) (?:does not|doesn'?t) do)\b[^\n]{0,80}\n([\s\S]{0,700})/im);
  if (h) out.push(h[1].split(/\n#{1,4} /)[0]);
  // Zin voor zin, zodat ook een vreemd bestand nooit veel rekentijd kost.
  const NOT = /\b(do not use|don'?t use|not for|not intended|does not (draft|create|write|cover|handle|replace)|not (a )?(legal|medical|tax) (advice|document))\b/i;
  for (const src of desc.length > 380 ? [desc, text.slice(0, 6000)] : [text.slice(0, 6000)]) if (NOT.test(src)) for (const x of src.split(/[.!\n;]/)) if (out.join(' ').length < 400 && x.length > 12 && x.length < 260 && NOT.test(x)) out.push(x);
  const seen = new Set();
  return clean(out.map(x => x.replace(/[*`_>|#]+|^\s*[-\d.]+\s+/gm, ' ')).filter(x => { const k = x.trim().slice(0, 40).toLowerCase(); return k && !seen.has(k) && seen.add(k); }).join('; ')).slice(0, 320);
}
