import fs from 'node:fs/promises';
import { openLibrary } from '../core/library.js';
export const openLocal = (dir = new URL('../data/lib/', import.meta.url), open = openLibrary) => open(async p => { const b = await fs.readFile(new URL(p, dir)); return { ok: true, json: async () => JSON.parse(b), arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }; });
