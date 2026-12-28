"""Schermafbeeldingen en icoon voor de Claude-directory, met echte antwoorden van een lokale server op poort 8301. python3 scripts/listing-shots.py <map>"""
import json, pathlib, subprocess, sys, urllib.request
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent; out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
html = subprocess.run(['node', '--input-type=module', '-e', f"import * as m from 'file://{root}/server/card.js'; process.stdout.write(m.CARD_HTML)"], capture_output=True, text=True, check=True).stdout
S = [('1-job-posting', 'genspark-ai.job-description', 'Turns your hiring need into a complete job description with duties, requirements and a screening list.', ['anthropics.job-post-builder', 'polar-bear-org.recruit-job-description']),
     ('2-contract-review', 'mohitagw15856.contract-red-flags', 'Reads the contract in plain language and points out the clauses that could hurt you.', ['anthropics.review-contract', 'onewave-ai.contract-analyzer']),
     ('3-sales-story', 'wshobson.data-storytelling', 'Turns figures into a visual story that your reader understands at a glance.', ['sammcj.storytelling-with-data', 'bytedance.data-analysis']),
     ('4-meeting-notes', 'genspark-ai.meeting-minutes', 'Turns your transcript into minutes with decisions and actions.', ['phuryn.summarize-meeting'])]
with sync_playwright() as p:
    b = p.chromium.launch()
    for n, id, reason, alt in S:
        body = json.dumps({'jsonrpc': '2.0', 'id': 1, 'method': 'tools/call', 'params': {'name': 'show_skill', 'arguments': {'id': id, 'reason': reason, 'alternatives': alt, 'language': 'en'}}}).encode()
        r = json.load(urllib.request.urlopen(urllib.request.Request('http://localhost:8301/directory/mcp', body)))['result']; assert not r.get('isError'), (id, r)
        d = json.loads(json.dumps(r['structuredContent']).replace('http://localhost:8301', 'https://www.skilltective.com'))
        g = b.new_page(viewport={'width': 760, 'height': 900}, device_scale_factor=2)
        g.set_content('<!doctype html><meta name="color-scheme" content="light dark"><body style="margin:0;background:#faf9f5"><div id="chat" style="padding:0;width:max-content"></div>'); g.add_script_tag(path=str(root / 'test/card/dist/host.js'))
        g.evaluate('c => { window.mount(c) }', {'html': html, 'caps': {'openLinks': {}, 'serverTools': {}, 'message': {'text': {}}}, 'context': {'theme': 'light', 'locale': 'en-US'}, 'on': {'message': 'ok', 'link': 'ok', 'tool': 'ok'}})
        g.wait_for_timeout(500); g.evaluate('r => { bridge.sendToolResult(r) }', {'content': [{'type': 'text', 'text': 'x'}], 'structuredContent': d}); g.wait_for_timeout(600)
        g.locator('#chat').screenshot(path=str(out / f'{n}.png')); g.close()
    g = b.new_page(viewport={'width': 512, 'height': 512}); g.set_content('<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 8 8" shape-rendering="crispEdges"><path fill="#2443c4" d="M0 0h8v8H0z"/><path fill="#fff" d="M1 4h1v3H1zM3 3h1v4H3zM6 5h1v2H6z"/><path fill="#ffcb2e" d="M4 1h2v2H4z"/></svg>'); g.screenshot(path=str(out / 'icon-512.png')); b.close()
