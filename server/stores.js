// Opslag van beoordelingen en gebruik. totals() -> {id:{n,sum}}, rate(gebruiker, id, sterren), count(gebeurtenis, app, skill), usage(dagen).
import { memoryUsage } from './usage.js';
import { memoryCommunity } from './community-memory.js';

export function memoryStore(initial = {}) {
  const { count, usage } = memoryUsage(), votes = initial, wrong = [];                           // { skillId: { gebruikerHash: sterren } }
  return {
    votes, count, usage, community: memoryCommunity(),
    async saveWrong(task, skill) { wrong.unshift({ day: new Date().toISOString().slice(0, 10), task, skill }); }, async wrong() { return wrong.slice(0, 200); },
    async totals() {
      return Object.fromEntries(Object.entries(votes).map(([id, v]) => { const x = Object.values(v); return [id, { n: x.length, sum: x.reduce((a, b) => a + b, 0) }]; }));
    },
    async rate(user, id, stars) { (votes[id] ||= {})[user] = stars; },
  };
}

export async function fileStore(file) {
  const fs = await import('node:fs/promises'), path = await import('node:path');
  let data = {};
  try { data = JSON.parse(await fs.readFile(file, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const mem = memoryStore(data); let queue = Promise.resolve();
  return {
    totals: mem.totals, count: mem.count, usage: mem.usage, community: mem.community, saveWrong: mem.saveWrong, wrong: mem.wrong,
    async rate(...a) {
      await mem.rate(...a);
      queue = queue.catch(() => {}).then(async () => { await fs.mkdir(path.dirname(file), { recursive: true }); await fs.writeFile(file + '.tmp', JSON.stringify(mem.votes)); await fs.rename(file + '.tmp', file); });
      return queue;
    },
  };
}

export function supabaseStore(url, serviceKey) {
  const call = async (path, init = {}) => {
    const r = await fetch(`${url}/rest/v1/${path}`, { ...init, headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json', ...init.headers }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(`Supabase ${r.status}`);
    return r;
  };
  const rpc = async (name, args = {}) => { const t = await (await call('rpc/' + name, { method: 'POST', body: JSON.stringify(args) })).text(); return t ? JSON.parse(t) : null; };
  return {
    async totals() {
      const out = {};
      for (let from = 0; ; from += 1000) {
        const rows = await (await call('skill_rating_totals?select=skill_id,n,sum&order=skill_id', { headers: { Range: `${from}-${from + 999}` } })).json();
        for (const x of rows) out[x.skill_id] = { n: +x.n, sum: +x.sum };
        if (rows.length < 1000) return out;
      }
    },
    async rate(user_hash, skill_id, stars) {
      await call('skill_ratings?on_conflict=user_hash,skill_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ user_hash, skill_id, stars, updated_at: new Date().toISOString() }) });
    },
    async count(p_event, p_app, p_skill = '') { await call('rpc/count_usage', { method: 'POST', body: JSON.stringify({ p_event, p_app, p_skill }) }); },
    community: {
      version: () => rpc('community_version'), pending: () => rpc('community_pending'), mine: p_login => rpc('community_mine', { p_login }), stale: p_limit => rpc('community_stale', { p_limit }), seen: p_repo => rpc('community_seen', { p_repo }),
      saveRepo: p => rpc('community_save_repo', { p }), saveText: p => rpc('community_save_text', { p }), hide: (p_repo, p_login, p_hidden) => rpc('community_hide', { p_repo, p_login, p_hidden }), review: (p_id, p_ok) => rpc('community_review', { p_id, p_ok }), withdraw: (p_id, p_receipt) => rpc('community_withdraw', { p_id, p_receipt }),
      async live() { const hidden = await rpc('community_hidden'), skills = []; for (let last = ''; ;) { const part = await rpc('community_list', { p_after: last }); skills.push(...part); if (part.length < 500) return { skills, hidden }; last = part.at(-1).id; } },
    },
    async saveWrong(p_task, p_skill) { await rpc('feedback_save', { p_task, p_skill }); }, wrong: () => rpc('feedback_list'), clean: () => rpc('feedback_clean'),
    async usage(p_days = 30) { return (await call('rpc/usage_report', { method: 'POST', body: JSON.stringify({ p_days }) })).json(); },
  };
}
