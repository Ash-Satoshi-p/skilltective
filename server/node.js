import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { openLibrary } from '../core/library.js';
import { randomBytes } from 'node:crypto';
import { createHandler } from './handler.js';
import { fileStore, supabaseStore } from './stores.js';

const { PORT = 8787, HOST = '127.0.0.1', SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RATINGS_FILE = 'data/ratings.json', TRUST_PROXY, STATS_KEY = randomBytes(18).toString('base64url') } = process.env;
const dir = new URL('../data/lib/', import.meta.url);
const library = openLibrary(async p => { const b = await readFile(new URL(p, dir)); return { ok: true, json: async () => JSON.parse(b), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }; }, { shardCache: 400 });
await library.complete;
const store = SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY ? supabaseStore(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) : await fileStore(RATINGS_FILE);
const ips = new WeakMap();
const handle = createHandler({ library, store, clientIp: r => ips.get(r), statsKey: STATS_KEY });

async function serve(req, res) {
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 256_000) { res.writeHead(413).end(); return req.destroy(); } chunks.push(c); }
  const r = new Request(`http://localhost${req.url}`, { method: req.method, headers: Object.entries(req.headers).filter(([, v]) => typeof v === 'string'), body: chunks.length && !['GET', 'HEAD'].includes(req.method) ? Buffer.concat(chunks) : undefined });
  ips.set(r, TRUST_PROXY ? String(req.headers['x-forwarded-for'] || '').split(',').at(-1).trim() : req.socket.remoteAddress);
  const out = await handle(r);
  res.writeHead(out.status, Object.fromEntries(out.headers)).end(Buffer.from(await out.arrayBuffer()));
}
// Een afgebroken of ongeldig verzoek mag de server niet stoppen.
http.createServer((req, res) => serve(req, res).catch(() => { if (res.headersSent) res.destroy(); else res.writeHead(400).end(); })).listen(PORT, HOST, () => {
  console.log(`Skilltective draait: ${library.size()} skills`);
  console.log(`Gebruik bekijken: http://${HOST}:${PORT}/stats/${STATS_KEY}`);
  console.log(`MCP-adres met persoonlijke sleutel: http://${HOST}:${PORT}/mcp/${randomBytes(18).toString('base64url')}`);
});
