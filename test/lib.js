// Snelle proef op de echte bibliotheek: node test/lib.js "prompt" ...
import { openLocal } from './open.js';
const lib = await openLocal(); await lib.complete;
for (const p of process.argv.slice(2)) {
  const t = performance.now(), r = await lib.recommend(p, { limit: 6 });
  console.log(`[${r.language}] ${p}  (${(performance.now() - t).toFixed(0)} ms, ${r.total} passen)\n   ${r.understood.map(u => u.word + '→' + (u.as || '?') + (u.known ? '' : '!')).join(' ')}\n${r.confident ? '' : '   NIET ZEKER\n'}${r.results.map(x => `   ${x.relevance.toFixed(2)} ${x.score.toFixed(2)} ${x.checked ? '✓' : '·'} ${x.name} [${x.repo} ★${x.stars || 0}] ${x.description.slice(0, 90)}`).join('\n')}`);
}
