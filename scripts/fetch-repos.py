#!/usr/bin/env python3
"""Haalt van een lijst GitHub-repo's alleen de SKILL.md-bestanden op, vastgezet op een commit. Er wordt niets uit de repo's uitgevoerd.
Gebruik: fetch-repos.py lijst.txt uitvoermap [minuten]"""
import concurrent.futures as cf, json, os, pathlib, re, shutil, subprocess, sys, time
todo, out, minutes = open(sys.argv[1]).read().split(), pathlib.Path(sys.argv[2]), float(sys.argv[3]) if len(sys.argv) > 3 else 30
SLOW = float(os.environ.get('SLOW', 1))   # langere wachttijden voor grote repo's
end = time.time() + minutes * 60
env = {**os.environ, 'GIT_TERMINAL_PROMPT': '0', 'GIT_LFS_SKIP_SMUDGE': '1'}
SKIP = re.compile(r'(^|/)(tests?|fixtures?|__tests__|evals?|node_modules|vendor|third_party)/', re.I)
def git(d, *a, t=60): return subprocess.run(['git', '-c', 'core.hooksPath=/dev/null', '-c', 'core.symlinks=false', '-C', str(d), *a], capture_output=True, text=True, errors='replace', timeout=t * SLOW, env=env, check=True).stdout
def one(repo):
    key = repo.replace('/', '__'); meta = out / (key + '.json')
    if meta.exists() or time.time() > end or not re.fullmatch(r'[\w.-]+/[\w.-]+', repo): return 0
    d = out / ('.w_' + key); shutil.rmtree(d, ignore_errors=True)
    try:
        subprocess.run(['git', '-c', 'core.hooksPath=/dev/null', 'clone', '-q', '--depth', '1', '--filter=blob:none', '--no-checkout', f'https://github.com/{repo}', str(d)], capture_output=True, timeout=60 * SLOW, env=env, check=True)
        tree = [x.split('\t', 1) for x in git(d, 'ls-tree', '-r', '-z', 'HEAD').split('\0') if x]
        oid = {f: m.split()[2] for m, f in tree if m.split()[0].startswith('100')}          # alleen gewone bestanden, geen symlinks
        files = [f for _, f in tree]
        md = sorted((f for f in oid if (f == 'SKILL.md' or f.endswith('/SKILL.md')) and not SKIP.search(f)), key=lambda f: (f.count('/'), f))[:4000]
        res = {'repo': repo, 'skills': []}
        if md:
            res.update(sha=git(d, 'rev-parse', 'HEAD').strip(), date=git(d, 'log', '-1', '--format=%cs').strip(), license=next((f for f in files if '/' not in f and re.match(r'licen[sc]e', f, re.I)), None))
            want = sorted({oid[f] for f in md}); text = {}
            for i in range(0, len(want), 500):                                              # in één keer ophalen; los per bestand duurt uren
                part = want[i:i + 500]
                subprocess.run(['git', '-C', str(d), '-c', 'fetch.negotiationAlgorithm=noop', 'fetch', '-q', 'origin', '--no-tags', '--no-write-fetch-head', '--recurse-submodules=no', '--filter=blob:none', '--stdin'], input='\n'.join(part) + '\n', text=True, capture_output=True, timeout=120 * SLOW, env=env, check=True)
                raw = subprocess.run(['git', '-C', str(d), 'cat-file', '--batch'], input='\n'.join(part).encode() + b'\n', capture_output=True, timeout=60 * SLOW, env={**env, 'GIT_NO_LAZY_FETCH': '1'}, check=True).stdout
                at = 0
                while at < len(raw):
                    nl = raw.index(b'\n', at); head = raw[at:nl].split(); at = nl + 1
                    if len(head) < 3: continue
                    size = int(head[2])
                    if size <= 400_000: text[head[0].decode()] = raw[at:at + size].decode(errors='replace')
                    at += size + 1
            dirs = {os.path.dirname(f): [0, 0] for f in md}
            for f in files:
                p = os.path.dirname(f)
                while True:
                    if p in dirs:
                        if not f.endswith('SKILL.md'): dirs[p][0] += 1; dirs[p][1] += bool(re.search(r'\.(py|js|mjs|ts|sh|ps1|rb)$', f, re.I))
                        break
                    if not p: break
                    p = os.path.dirname(p)
            for f in md:
                if oid[f] not in text: continue
                n = dirs[os.path.dirname(f)]
                res['skills'].append({'path': f, 'files': n[0] if os.path.dirname(f) else 0, 'scripts': n[1] if os.path.dirname(f) else 0, 'text': text[oid[f]]})
        meta.write_text(json.dumps(res, ensure_ascii=False)); return len(res['skills'])
    except Exception as e:
        if not isinstance(e, subprocess.TimeoutExpired): meta.write_text(json.dumps({'repo': repo, 'skills': [], 'error': str(getattr(e, 'stderr', '') or e)[-200:]}))
        return 0
    finally: shutil.rmtree(d, ignore_errors=True)
n = done = 0; t0 = time.time()
with cf.ThreadPoolExecutor(int(os.environ.get('JOBS', 20))) as ex:
    for k in ex.map(one, todo):
        done += 1; n += k
        if done % 250 == 0: print(f'{done}/{len(todo)} repos, {n} skills, {time.time() - t0:.0f}s', flush=True)
print('klaar', done, n)
