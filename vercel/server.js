// Vercel Function: dezelfde server als elders, met de bibliotheek ingepakt naast de code.
import { openPacked } from '../server/packed.js';                       // moet bovenaan: dan begint het lezen meteen
import { openLibrary } from '../core/library.js';
import { createHandler } from '../server/handler.js';
import { memoryStore, supabaseStore } from '../server/stores.js';

const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, STATS_KEY = '', GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, SITE_URL = 'https://www.skilltective.com' } = process.env;
const library = openLibrary(openPacked, { shardCache: 600 });
const store = SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY ? supabaseStore(/^[a-z0-9]+$/.test(SUPABASE_URL.trim()) ? `https://${SUPABASE_URL.trim()}.supabase.co` : SUPABASE_URL.trim().replace(/\/(rest\/v1\/?)?$/, ''), SUPABASE_SERVICE_ROLE_KEY.trim()) : { ...memoryStore(), community: undefined };   // zonder database is toevoegen dicht: het zou na een uur weer weg zijn
const later = p => globalThis[Symbol.for('@vercel/request-context')]?.get?.()?.waitUntil?.(p);          // tellen gaat door nadat het antwoord weg is
const handle = createHandler({ library, store, statsKey: STATS_KEY, later, clientIp: r => r.headers.get('x-real-ip') || '', site: SITE_URL, github: { id: GITHUB_CLIENT_ID, secret: GITHUB_CLIENT_SECRET }, proofs: { 'openai-apps-challenge': process.env.OPENAI_CHALLENGE, 'mcp-registry-auth': process.env.MCP_REGISTRY_AUTH } });

async function serve(req) {
  const u = new URL(req.url, 'https://skilltective.com'), p = u.searchParams.get('p'); if (p) { u.pathname = p; u.searchParams.delete('p'); }
  await library.complete.catch(() => {});
  return handle(new Request(u, { method: req.method, headers: req.headers, body: req.method === 'GET' || req.method === 'HEAD' ? undefined : await req.arrayBuffer() }));
}
export const GET = serve, POST = serve, OPTIONS = serve, DELETE = serve;
