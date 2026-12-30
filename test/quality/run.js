// Draait een vraagset door het zoekvak, precies zoals POST /api/find. node test/quality/run.js dev|held [map met een andere core] > uitkomst.json
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { openLocal } from '../open.js';
const set = process.argv[2], other = process.argv[3], at = f => import(other ? pathToFileURL(path.resolve(other, f)).href : '../../core/' + f);
const { findSkills } = await at('find.js'), { openLibrary } = await at('library.js');
const lib = openLocal(undefined, openLibrary); await lib.complete;
const out = []; for (const x of JSON.parse(fs.readFileSync(new URL('./questions.json', import.meta.url)))[set]) {
  const r = await findSkills(lib, x.q, [], { limit: 9, direct: true });
  out.push({ ...x, got: r.slice(0, 5).map(s => ({ id: s.id, rel: +s.relevance.toFixed(3), name: s.name, d: s.description.replace(/\s+/g, ' ') })) });
}
console.log(JSON.stringify(out, null, 1));
