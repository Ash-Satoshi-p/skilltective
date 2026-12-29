// Hoe vaak wordt Skilltective gebruikt? Alleen aantallen per dag en per app; nooit wie of wat iemand vroeg.
export const EVENTS = ['connect', 'search', 'suggest', 'open', 'rate', 'right', 'wrong'], APPS = ['claude', 'chatgpt', 'copilot', 'other'];
export const appOf = s => /claude|anthropic/i.test(s) ? 'claude' : /openai|chatgpt/i.test(s) ? 'chatgpt' : /copilot|microsoft/i.test(s) ? 'copilot' : 'other';

// Telt in het geheugen; voor lokaal gebruik en tests.
export function memoryUsage(rows = {}) {
  return {
    rows,
    async count(event, app, skill = '') { const k = JSON.stringify([new Date().toISOString().slice(0, 10), event, app, skill]); rows[k] = (rows[k] || 0) + 1; },
    async usage(days = 30) {
      const from = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10), sum = new Map(), skills = new Map();
      for (const [k, n] of Object.entries(rows)) {
        const [day, event, app, skill] = JSON.parse(k); if (day < from) continue; const d = [day, event, app].join(' '); sum.set(d, { day, event, app, n: (sum.get(d)?.n || 0) + n });
        if (skill) { const s = skills.get(skill) || { skill, suggested: 0, opened: 0 }; if (event === 'suggest') s.suggested += n; if (event === 'open') s.opened += n; skills.set(skill, s); }
      }
      return { days: [...sum.values()].sort((a, b) => a.day < b.day ? -1 : 1), skills: [...skills.values()].sort((a, b) => b.suggested - a.suggested).slice(0, 20) };
    },
  };
}

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), num = n => Number(n || 0).toLocaleString('en-US');
const LABEL = { connect: 'Connections made', search: 'Searches', suggest: 'Skills suggested', open: 'Skill texts opened', rate: 'Ratings given', right: 'Right skill, said people on the site', wrong: 'Wrong skill, said people on the site' }, NAME = { claude: 'Claude', chatgpt: 'ChatGPT', copilot: 'Copilot', other: 'Other apps and tests' };
export function statsPage({ days, skills, wrong = [] }, now = new Date()) {
  const list = Array.from({ length: 30 }, (_, i) => new Date(now - (29 - i) * 864e5).toISOString().slice(0, 10)), total = (f, n) => days.filter(d => f(d) && list.slice(-n).includes(d.day)).reduce((a, d) => a + Number(d.n), 0);
  const per = list.map(day => total(d => d.event === 'connect' && d.day === day, 30)), top = Math.max(1, ...per), apps = APPS.map(a => [a, total(d => d.event === 'connect' && d.app === a, 30)]), most = Math.max(1, ...apps.map(a => a[1]));
  return `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Skilltective usage</title><style>
*{box-sizing:border-box;min-width:0}body{margin:0;font:16px/1.5 system-ui,sans-serif;color:#101a4d;background:#fff}header{background:#2443c4;color:#fff;padding:36px max(5vw,20px)}main{padding:36px max(5vw,20px);display:grid;gap:44px;max-width:1100px}h1{margin:0;font-size:38px;line-height:1.1;letter-spacing:-.02em}h2{margin:0 0 14px;font-size:21px}p{margin:8px 0 0;max-width:64ch}
.bars{display:flex;align-items:flex-end;gap:3px;height:170px;border-bottom:2px solid #2443c4}.bars i{flex:1;background:#2443c4;min-height:1px}.ends{display:flex;justify-content:space-between;font-size:14px;color:#4a5486;margin-top:6px}table{border-collapse:collapse;width:100%}th,td{text-align:right;padding:10px 0 10px 12px;border-top:1px solid #ccd4f4}th:first-child,td:first-child{text-align:left;padding-left:0;overflow-wrap:anywhere}thead th{border:0;font-weight:500;color:#4a5486}
.app{display:grid;grid-template-columns:minmax(0,10em) minmax(0,1fr) auto;gap:14px;align-items:center;padding:7px 0}.app i{display:block;height:18px;background:#ffcb2e;min-width:1px}
</style><header><h1>${num(total(d => d.event === 'connect', 30))} connections in 30 days</h1><p>${num(total(d => d.event === 'connect', 1))} today, ${num(total(d => d.event === 'connect', 7))} in the last 7 days. Days run on UTC.</p></header><main>
<section><h2>Connections per day</h2><div class="bars" role="img" aria-label="Connections per day, highest ${num(top)}">${per.map((n, i) => `<i style="height:${(n / top * 100).toFixed(1)}%" title="${list[i]}: ${num(n)}"></i>`).join('')}</div><div class="ends"><span>${list[0]}</span><span>${list[29]}</span></div><p>A connection is one app opening contact with Skilltective. One person can open several, so this is not a number of people.</p></section>
<section><h2>By app</h2>${apps.map(([a, n]) => `<div class="app"><span>${NAME[a]}</span><i style="width:${n / most * 100}%"></i><b>${num(n)}</b></div>`).join('')}</section>
<section><h2>What happens after connecting</h2><table><thead><tr><th></th><th>Today</th><th>7 days</th><th>30 days</th></tr></thead><tbody>${EVENTS.map(e => `<tr><td>${LABEL[e]}</td>${[1, 7, 30].map(n => `<td>${num(total(d => d.event === e, n))}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
<section><h2>Most suggested skills</h2>${skills.length ? `<table><thead><tr><th></th><th>Suggested</th><th>Opened</th></tr></thead><tbody>${skills.map(s => `<tr><td>${esc(s.skill)}</td><td>${num(s.suggested)}</td><td>${num(s.opened)}</td></tr>`).join('')}</tbody></table><p>Opened also counts the times a chat read a skill to compare it.</p>` : '<p>No skill has been suggested yet.</p>'}</section>
<section><h2>Wrong suggestions people sent in</h2>${wrong.length ? `<table><thead><tr><th>Question</th><th>Skill they got</th><th>Day</th></tr></thead><tbody>${wrong.map(w => `<tr><td>${esc(w.task)}</td><td>${esc(w.skill)}</td><td>${esc(w.day)}</td></tr>`).join('')}</tbody></table>` : '<p>Nothing sent in yet.</p>'}<p>Only questions that people agreed to send. They disappear after 180 days.</p></section></main></html>`;
}
