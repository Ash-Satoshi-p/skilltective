#!/usr/bin/env python3
"""Zet de pagina klaar: kern van de bibliotheek in minder, grotere bestanden (een pagina mag niet uit honderden delen bestaan)."""
import json, pathlib, shutil, sys
root = pathlib.Path(__file__).resolve().parent.parent; out = pathlib.Path(sys.argv[1]); shutil.rmtree(out, ignore_errors=True)
shutil.copytree(root / 'core', out / 'core'); shutil.copy(root / 'web/index.html', out); (out / 'lib/d').mkdir(parents=True)
src = root / 'data/lib'; m = json.loads((src / 'index.json').read_text()); a = m['segments'][0]; size = 1536
docs = [d for i in range(-(-a['docs'] // m['shard'])) for d in json.loads((src / f'd/{i}.json').read_text())][:a['docs']]
for i in range(0, len(docs), size): (out / f'lib/d/{i // size}.json').write_text('[\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') for d in docs[i:i + size]) + '\n]\n')
shutil.copy(src / a['file'], out / 'lib/a.bin'); (out / 'lib/index.json').write_text(json.dumps({**m, 'shard': size, 'segments': [a]}, ensure_ascii=False))
print(len(list(out.rglob('*.*'))), 'bestanden')
