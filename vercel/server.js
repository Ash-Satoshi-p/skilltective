// Vercel Function: dezelfde server als elders, met de bibliotheek ingepakt naast de code.
import { open, readFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { brotliDecompress } from 'node:zlib';
import { openLibrary } from '../core/library.js';
import { createHandler } from '../server/handler.js';
import { memoryStore, supabaseStore } from '../server/stores.js';

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, STATS_KEY = '', GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, SITE_URL = 'https://www.skilltective.com' } = process.env, dir = new URL('../lib/', import.meta.url), unpack = promisify(brotliDecompress);
const read = async p => unpack(await readFile(new URL(p + '.br', dir)));
const repos = read('repos.json').then(b => JSON.parse(b)); repos.catch(() => {});
const index = read('index.json').then(b => JSON.parse(b)), docs = open(new URL('docs.bin', dir)); index.catch(() => {}); docs.catch(() => {});
async function part(i) { const { offsets: o } = await index, b = Buffer.alloc(o[i + 1] - o[i]); await (await docs).read(b, 0, b.length, o[i]); return unpack(b); }
const library = openLibrary(async p => {
  const shard = p.startsWith('d/'), b = p === 'index.json' ? null : shard ? await part(parseInt(p.slice(2), 10)) : await read(p);
  return { ok: true, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), json: async () => {
    if (!b) return index; const j = JSON.parse(b); if (!shard) return j; const all = await repos;
    for (const d of j) { while (d.length < 16) d.push(0); const r = all[d[3]]; d[3] = r[0]; d[4] = r[1]; d[14] = r[2]; d[11] = r[3]; } return j;
  } };
}, { shardCache: 600 });
const store = SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY ? supabaseStore(/^[a-z0-9]+$/.test(SUPABASE_URL.trim()) ? `https://${SUPABASE_URL.trim()}.supabase.co` : SUPABASE_URL.trim().replace(/\/(rest\/v1\/?)?$/, ''), SUPABASE_SERVICE_ROLE_KEY.trim()) : { ...memoryStore(), community: undefined };   // zonder database is toevoegen dicht: het zou na een uur weer weg zijn
const later = p => globalThis[Symbol.for('@vercel/request-context')]?.get?.()?.waitUntil?.(p);          // tellen gaat door nadat het antwoord weg is
const handle = createHandler({ library, store, statsKey: STATS_KEY, later, clientIp: r => r.headers.get('x-real-ip') || '', site: SITE_URL, github: { id: GITHUB_CLIENT_ID, secret: GITHUB_CLIENT_SECRET }, proofs: { 'openai-apps-challenge': process.env.OPENAI_CHALLENGE, 'mcp-registry-auth': process.env.MCP_REGISTRY_AUTH } });

async function serve(req) {
  const u = new URL(req.url, 'https://skilltective.com'), p = u.searchParams.get('p'); if (p) { u.pathname = p; u.searchParams.delete('p'); }
  await library.complete.catch(() => {});
  return handle(new Request(u, { method: req.method, headers: req.headers, body: req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer() }));
}
export const GET = serve, POST = serve, OPTIONS = serve, DELETE = serve;
