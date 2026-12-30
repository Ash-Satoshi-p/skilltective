// Haalt uit three.js alleen wat de stad op de homepage gebruikt: 692 kB wordt 528 kB, zelfde code, zelfde beeld.
// Alleen nodig als vendor/three.module.min.js of de lijst T.… in site/world.js verandert: node scripts/build-three.js [pad naar esbuild]
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url)), out = root + 'site/three.city.min.js';
const names = [...new Set([...fs.readFileSync(root + 'site/world.js', 'utf8').matchAll(/\bT\.([A-Za-z]\w*)/g)].map(m => m[1]))].sort();
execFileSync(process.argv[2] || 'esbuild', ['--bundle', '--format=esm', '--minify', '--legal-comments=none', '--banner:js=/* three.js r170, MIT, see three.LICENSE.txt. Built with scripts/build-three.js */', '--outfile=' + out],
  { input: `export { ${names.join(', ')} } from './vendor/three.module.min.js';`, cwd: root, stdio: ['pipe', 'inherit', 'inherit'] });
console.log(names.length, 'onderdelen,', Math.round(fs.statSync(out).size / 1000), 'kB');
