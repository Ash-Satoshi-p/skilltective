// Dezelfde regels als supabase/migrations/0004_community.sql, maar dan in het geheugen: voor lokaal gebruik en tests.
export function memoryCommunity() {
  const repos = new Map(), skills = new Map(); let tick = 0; const now = () => new Date().toISOString();
  const row = s => { const r = repos.get(s.repo_key); return { ...s, repo: r?.repo, sha: r?.sha, stars: r?.stars, verified: !!r?.verified_by }; };
  return {
    repos, skills,
    async version() { return String(tick); },
    async live() { return { skills: [...skills.values()].filter(s => s.status === 'live' && !repos.get(s.repo_key)?.hidden).map(row), hidden: [...repos].filter(([, r]) => r.hidden).map(([k]) => k) }; },
    async saveRepo({ repo, sha, stars = null, verified_by = null, skills: list }) {
      const k = repo.toLowerCase(), old = repos.get(k); if (old?.hidden && !verified_by) return 'hidden'; if (!old && !verified_by && repos.size >= 500) return 'full'; tick++;
      repos.set(k, { repo, sha, stars: stars ?? old?.stars ?? null, verified_by: verified_by || old?.verified_by || null, hidden: false, synced_at: Date.now() });
      for (const s of list) { const had = skills.get(s.id); if (had && had.repo_key !== k) continue; skills.set(s.id, { ...s, repo_key: k, changed_at: now(), status: had?.status === 'blocked' ? 'blocked' : had?.status === 'live' && String(had.risk) === String(s.risk) ? 'live' : s.status }); }
      const ids = new Set(list.map(s => s.id)); for (const s of skills.values()) if (s.repo_key === k && !ids.has(s.id) && s.status !== 'blocked') s.status = 'removed'; return 'ok';
    },
    async saveText(s) { if (skills.has(s.id)) return 'taken'; tick++; skills.set(s.id, { ...s, repo_key: null, status: 'pending', changed_at: now(), created_at: now() }); return 'ok'; },
    async hide(repo, login, hidden) { tick++; const k = repo.toLowerCase(), r = repos.get(k) || { repo, sha: '', stars: null }; repos.set(k, { ...r, verified_by: login, hidden, synced_at: Date.now() }); },
    async review(id, ok) { const s = skills.get(id); if (s && ['pending', 'live'].includes(s.status)) { tick++; s.status = ok ? 'live' : 'blocked'; } },
    async pending() { return [...skills.values()].filter(s => s.status === 'pending').slice(0, 50).map(row); },
    async withdraw(id, receipt) { const s = skills.get(id); if (!s?.receipt_hash || s.receipt_hash !== receipt) return false; tick++; return skills.delete(id); },
    async mine(login) { return [...repos].filter(([k]) => k.split('/')[0] === login.toLowerCase()).map(([k, r]) => ({ repo: r.repo, hidden: r.hidden, skills: [...skills.values()].filter(s => s.repo_key === k && s.status === 'live').length })); },
    async stale(limit) { return [...repos.values()].filter(r => !r.hidden && r.synced_at < Date.now() - 72e6).slice(0, limit).map(({ repo, sha }) => ({ repo, sha })); },
    async seen(repo) { const r = repos.get(repo.toLowerCase()); if (r) r.synced_at = Date.now(); },
  };
}
