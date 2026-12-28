// Pagina per skill: hier leest en downloadt iemand een skill zelf. De Directory-versie van de koppeling verwijst hiernaar.
import { RISK } from '../core/find.js';
import { FEATURED } from './featured.js';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const pageUrl = (site, id) => `${site}/s/${encodeURIComponent(id)}`;
const NEEDS = { text: 'Works in any chat, no extra files', files: 'Comes with extra files', code: 'Runs scripts, so your AI needs a place to run code' };

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (const x of b) c = TABLE[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
/** ZIP met één bestand, zoals Claude een skill wil hebben: <naam>/SKILL.md. */
export function zipSkill(name, text) {
  const enc = new TextEncoder(), body = enc.encode(text), dir = (name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'skill').slice(0, 64), path = enc.encode(dir + '/SKILL.md'), sum = crc(body);
  const head = (sig, extra) => { const v = new DataView(new ArrayBuffer(extra ? 46 : 30)); let p = 0; const w2 = x => { v.setUint16(p, x, true); p += 2; }, w4 = x => { v.setUint32(p, x, true); p += 4; }; w4(sig); if (extra) w2(20); w2(20); w2(0x800); w2(0); w2(0); w2(0x5a21); w4(sum); w4(body.length); w4(body.length); w2(path.length); w2(0); return new Uint8Array(v.buffer); };
  const local = head(0x04034b50), central = head(0x02014b50, true), end = new DataView(new ArrayBuffer(22)), at = local.length + path.length + body.length;
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, 1, true); end.setUint16(10, 1, true); end.setUint32(12, central.length + path.length, true); end.setUint32(16, at, true);
  const out = new Uint8Array(at + central.length + path.length + 22); let p = 0; for (const b of [local, path, body, central, path, new Uint8Array(end.buffer)]) { out.set(b, p); p += b.length; } return { name: dir + '.zip', bytes: out };
}
/** Alleen een skill die uit één tekst bestaat, kunnen we als geheel aanbieden. */
export const single = s => s.needs === 'text' && !s.files && !s.scripts && !s.risk.length;

export const CSS = `@font-face{font-family:Funnel;src:url(/fonts/funnel-display.woff2);font-weight:300 800;font-display:swap}@font-face{font-family:Funnel Text;src:url(/fonts/funnel-sans.woff2);font-weight:300 800;font-display:swap}@font-face{font-family:Pixelify;src:url(/fonts/pixelify.woff2);font-weight:400 700;font-display:swap}
:root{color-scheme:light dark;--bg:light-dark(#fff,#0f1a52);--ink:light-dark(#101a4d,#f1f4ff);--soft:light-dark(#4a5486,#b9c4f5);--line:light-dark(#ccd4f4,#3a4a9c)}*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.55 "Funnel Text",system-ui,sans-serif}a{color:inherit}h1,h2{font-family:Funnel,system-ui,sans-serif;line-height:1.1;margin:0;letter-spacing:-.02em}
header{background:#2443c4;color:#fff;padding:18px max(5vw,20px) clamp(36px,6vw,64px)}.in{max-width:820px;margin:auto}.logo{font:600 27px/1 Pixelify,Funnel,sans-serif;text-decoration:none;display:inline-flex;min-height:44px;align-items:center}h1{font-size:clamp(32px,5.4vw,52px);overflow-wrap:anywhere;margin-top:clamp(20px,4vw,40px)}header p{margin:10px 0 0}
main{padding:clamp(32px,5vw,56px) max(5vw,20px)}main .in{display:grid;gap:36px}h2{font-size:24px;margin-bottom:10px}p{margin:0;overflow-wrap:anywhere}p+p{margin-top:10px}.go{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.btn{font-weight:600;min-height:48px;border-radius:4px;padding:12px 20px;display:inline-flex;align-items:center;text-decoration:none;background:#ffcb2e;color:#101a4d}.btn.two{background:#16298a;color:#fff}:focus-visible{outline:3px solid #ffcb2e;outline-offset:3px}
dl{margin:0;display:grid}dl div{display:grid;grid-template-columns:minmax(0,11em) minmax(0,1fr);gap:4px 20px;border-top:2px solid var(--line);padding:12px 0}dt{color:var(--soft)}dd{margin:0;overflow-wrap:anywhere}ol{margin:0;padding-left:1.3em;display:grid;gap:8px}.warn{border-left:12px solid #ffcb2e;padding-left:16px}footer{color:var(--soft);font-size:15px;border-top:2px solid var(--line);padding:24px max(5vw,20px)}@media(max-width:560px){dl div{grid-template-columns:minmax(0,1fr)}}`;

export function skillPage(s, site) {
  const page = pageUrl(site, s.id), whole = single(s), folder = s.repo ? s.url.replace(/\/SKILL\.md$/i, '').replace('/blob/', '/tree/') : s.url;
  const facts = [['Made by', s.maker + (s.official ? ' (official)' : '')], ['GitHub stars', s.stars ? `${s.stars.toLocaleString('en-US')}, for the project it comes from` : 'Unknown'], ['Needs', NEEDS[s.needs] || 'Unknown'], ['Checked by us', s.checked ? 'Yes, this exact version' : 'No'], ...(s.updated ? [['Last change', s.updated]] : []), ...(s.limits ? [['Not for', s.limits]] : [])];
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(s.name)}: AI skill by ${esc(s.maker)} | Skilltective</title><meta name="description" content="${esc(s.description.slice(0, 155))}">${FEATURED.has(s.id) ? `<link rel="canonical" href="${esc(page)}">` : '<meta name="robots" content="noindex">'}<meta name="theme-color" content="#2443c4"><meta property="og:title" content="${esc(s.name)}"><meta property="og:description" content="${esc(s.description.slice(0, 200))}"><meta property="og:image" content="${site}/share.jpg"><meta property="og:url" content="${esc(page)}"><meta name="twitter:card" content="summary_large_image"><style>${CSS}</style></head><body>
<header><div class="in"><a class="logo" href="/">Skilltective</a><h1>${esc(s.name)}</h1><p>A skill by ${esc(s.maker)}</p><div class="go">${whole ? `<a class="btn" href="${esc('/s/' + encodeURIComponent(s.id) + '/download')}" download>Download for Claude</a>` : ''}<a class="btn${whole ? ' two' : ''}" href="${esc(s.url)}" rel="noopener">Read the full text${s.repo ? ' on GitHub' : ''}</a></div></div></header>
<main><div class="in"><section><h2>What it does</h2><p>${esc(s.description)}</p></section>
${s.risk.length ? `<section class="warn"><h2>Before you use it</h2><p>We found text that ${esc(s.risk.map(x => RISK[x]).join(', '))}. Read the skill first and only go on if you trust the maker.</p></section>` : ''}
<section><dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
<section><h2>Add it to Claude</h2>${whole ? '<ol><li>Choose Download for Claude and keep the ZIP file as it is.</li><li>In Claude, open Customize, then Skills.</li><li>Choose +, then Create skill, then Upload a skill.</li><li>Pick the ZIP file. Claude uses the skill when your request fits.</li></ol>' : `<p>This skill has more than one file${s.scripts ? ' and runs scripts' : ''}. Get the whole folder from <a href="${esc(folder)}" rel="noopener">the maker's page</a>, put it in a ZIP file and upload that in Claude under Customize, then Skills.</p>`}</section>
<section><h2>Get suggestions like this in your chat</h2><p>Skilltective finds the skill that fits your request, in Claude, ChatGPT and Copilot.</p><div class="go"><a class="btn" href="/#install">Add Skilltective to your chat</a></div></section></div></main>
<footer><div class="in"><p>Skills belong to their makers and keep their own licence. Made this one? <a href="/#add">Update it or take it out</a>.</p></div></footer></body></html>`;
}
