// Try the search from your terminal, no install needed: node scripts/find.js "write a job posting for a nurse"
const task = process.argv.slice(2).join(' ').trim();
if (!task) { console.log('Usage: node scripts/find.js "what you want to do"'); process.exit(1); }
const site = process.env.SKILLTECTIVE_URL || 'https://www.skilltective.com', r = await fetch(site + '/api/find', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ task }) }), { skills, error } = await r.json();
if (error || !skills?.length) { console.log(error || 'No skill found. Try other words.'); process.exit(error ? 1 : 0); }
const need = { text: 'works in any chat', files: 'comes with extra files', code: 'needs a place to run code' }, short = s => s.length > 160 ? s.slice(0, 160).replace(/\s\S*$/, '') + '…' : s;
for (const [i, s] of skills.entries()) console.log(`\n${i + 1}. ${s.name}, by ${s.maker}${s.official ? ' (official)' : ''}\n   ${short(s.description.replace(/\s+/g, ' '))}\n   ${s.stars ? `${s.stars.toLocaleString('en-US')} GitHub stars, ` : ''}${need[s.needs] || 'not checked by us'}${s.warnings.length ? `\n   Note: ${s.warnings.join(', ')}` : ''}\n   ${site}/s/${encodeURIComponent(s.id)}`);
