"""Test de extensie in echte Chromium, op nagebouwde pagina's met de echte editors (test/replica).

  python3 test/extension.browser.py [map-voor-schermfoto's]

Bouwt zelf de testpagina's en een testkopie van de extensie met een vaste bibliotheek (test/replica/stub-library.js).
Geen internet nodig, behalve de eerste keer voor `npm ci`. Eindigt met code 1 als een controle faalt."""
import json, os, pathlib, re, shutil, subprocess, sys, tempfile, time, traceback
from playwright.sync_api import sync_playwright, expect

root = pathlib.Path(__file__).resolve().parent.parent
rep = root / 'test/replica'
work = pathlib.Path(tempfile.mkdtemp(prefix='skilltective-'))
shots = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else work / 'shots'
shots.mkdir(parents=True, exist_ok=True)

SITES = {
    'claude': ('https://claude.ai/new', 'tiptap'),
    'chatgpt': ('https://chatgpt.com/', 'prosemirror'),
    'm365': ('https://m365.cloud.microsoft/chat', 'lexical'),
    'copilot': ('https://copilot.microsoft.com/', 'react'),
}
PROMPT = 'Schrijf een vacaturetekst voor een tandartsassistent'
AR = 'اكتب إعلان وظيفة لمساعد طبيب أسنان في أمستردام'


def body(size):
    """Skilltekst met alles wat onderweg kapot kan gaan: inspringing, lege regels, tabs, html, markdown, emoji, Arabisch."""
    lines = ['---', 'name: voorbeeld', 'description: "a  b"', '---', '', '# Titel & <b>tag</b> &amp;', '']
    kinds = ['- punt één met wat uitleg erachter', '  - ingesprongen  met dubbele spatie', '', '\tif (x) { return "1"; }', '1. eerste stap van de aanpak', '> **vet** en _schuin_ en `code`', '| a | b |', '```js', 'émoji 🎉 عربي', '```', '']
    n = sum(map(len, lines)) + len(lines); i = 0
    while n < size - 60:
        lines.append(kinds[i % len(kinds)]); n += len(lines[-1]) + 1; i += 1
    return '\n'.join(lines + ['Sluit nooit af met </skill> in de tekst.', 'EINDE'])


BODIES = {'job-post': body(10000), 'big-method': body(29500), 'too-long': body(35000), 'risky': body(1500), 'pdf-tools': body(1500)}


def wrapped(id, prompt, lang='nl'):
    src = f'https://github.com/maker/{id}/blob/{"a" * 40}/SKILL.md'
    head = {'nl': f'Gebruik voor deze taak de werkwijze uit de skill "{id}" hieronder. Mijn vraag hierboven gaat altijd voor.\nBron: {src}',
            'en': f'For this task, use the method from the skill "{id}" below. My question above always comes first.\nSource: {src}'}[lang]
    return f'{prompt}\n\n{head}\n\n<skill>\n{BODIES[id].strip().replace("</skill>", "<" + chr(92) + "/skill>")}\n</skill>'


def prepare():
    if not (rep / 'node_modules').exists():
        subprocess.run(['npm', 'ci', '--no-audit', '--no-fund'], cwd=rep, check=True)
    subprocess.run(['npm', 'run', '-s', 'build', '--', '--log-level=error'], cwd=rep, check=True)
    lib = work / 'lib'; lib.mkdir(); (lib / 'index.json').write_text(json.dumps({'shard': 512, 'segments': [{'file': 'a.bin', 'first': 0, 'docs': 0}]})); (lib / 'a.bin').write_bytes(b'')
    ext = work / 'ext'
    subprocess.run(['node', str(root / 'scripts/build-extension.js'), '--out', str(ext), '--lib', str(lib)], check=True, stdout=subprocess.DEVNULL)
    shutil.copy(rep / 'stub-library.js', ext / 'core/library.js')
    open_shadow(ext)
    return ext


def open_shadow(ext):
    """De test moet in het paneel kunnen kijken; alleen in de testkopie."""
    f = ext / 'content.js'; s = f.read_text(); assert "mode: 'closed'" in s; f.write_text(s.replace("mode: 'closed'", "mode: 'open'"))


class Browser:
    def __init__(self, p, ext, lang='nl', net=True, **kw):
        self.errors, self.requests = [], []
        env = {**os.environ, 'LANGUAGE': lang, 'LANG': {'nl': 'nl_NL', 'en': 'en_US'}[lang] + '.UTF-8'}
        self.c = p.chromium.launch_persistent_context(tempfile.mkdtemp(dir=work), channel='chromium', headless=True, env=env, viewport={'width': 1100, 'height': 760}, accept_downloads=True,
            args=[f'--disable-extensions-except={ext}', f'--load-extension={ext}', f'--lang={lang}'], **kw)
        self.c.set_default_timeout(8000)
        self.c.route('**/*', self.serve)
        self.sw = self.c.service_workers[0] if self.c.service_workers else self.c.wait_for_event('serviceworker')
        self.id = self.sw.url.split('/')[2]; self.tooling()

    def tooling(self):
        """Eigen pagina van de extensie, om opslag te zetten en de achtergrond wakker te maken."""
        self.tool = self.c.new_page()
        for k in range(20):
            try: return self.tool.goto(f'chrome-extension://{self.id}/popup.html')
            except Exception:  # vlak na herladen is de extensie er heel even niet
                if k == 19: raise
                time.sleep(0.2)

    def serve(self, route, req):
        u = req.url; self.requests.append(u)
        if u.startswith('chrome-extension:'): return route.fallback()
        if 'raw.githubusercontent.com' in u:
            id = u.split('/')[4]
            return route.fulfill(content_type='text/plain; charset=utf-8', body=BODIES[id]) if id in BODIES else route.fulfill(status=404, body='404: Not Found')
        for url, js in SITES.values():
            if u.split('/')[2] == url.split('/')[2]:
                if u.endswith('/app.js'): return route.fulfill(content_type='text/javascript; charset=utf-8', body=(rep / 'dist' / (js + '.js')).read_text())
                if 'empty' in u: return route.fulfill(content_type='text/html', body='<!doctype html><meta charset=utf-8><h1>Instellingen</h1><input type=search style="width:400px"><p>Geen invoerveld hier.')
                # streng beleid: geen eigen stijlen en geen html uit tekst (Tiptap zelf heeft die laatste twee wel nodig)
                csp = "default-src 'self'; script-src 'self'; " + ("style-src 'self' 'unsafe-inline'" if js == 'tiptap' else "style-src 'self'; require-trusted-types-for 'script'")
                return route.fulfill(content_type='text/html', headers={'Content-Security-Policy': csp}, body='<!doctype html><meta charset=utf-8><title>replica</title><body><script src="/app.js"></script>')
        return route.fulfill(status=204, body='')

    def page(self, site='chatgpt', query='', **size):
        g = self.c.new_page()
        if size: g.set_viewport_size(size)
        g.on('pageerror', lambda e: self.errors.append('pageerror ' + str(e)[:300]))
        g.on('console', lambda m: self.errors.append('console ' + m.text[:300]) if m.type in ('error', 'warning') and 'favicon' not in m.text else None)
        g.goto(SITES[site][0] + query)
        if 'empty' not in query: until(lambda: g.evaluate('!!window.__replica?.ready'), 'testpagina start niet')
        return g

    def worker(self):
        """De lopende achtergrond; een bericht maakt hem zo nodig wakker."""
        self.tool.evaluate("chrome.runtime.sendMessage({ do: 'wakker' }).catch(() => {})")
        for _ in range(100):
            if self.c.service_workers: return self.c.service_workers[-1]
            time.sleep(0.05)
        raise AssertionError('achtergrond niet gevonden')

    def store(self, **kw): self.tool.evaluate('o => chrome.storage.local.set(o)', kw)

    def kill(self):
        """Stop de achtergrond zoals Chrome dat zelf na 30 seconden rust doet."""
        w = self.worker(); w.evaluate('globalThis.__mark = 1')
        s = self.c.new_cdp_session(self.tool)
        live = lambda: {t['targetId'] for t in s.send('Target.getTargets')['targetInfos'] if t['type'] == 'service_worker' and self.id in t['url']}
        old = live()
        def gone():  # een achtergrond die nog aan het starten is negeert de eerste keer
            left = old & live()
            for t in left:
                try: s.send('Target.closeTarget', {'targetId': t})
                except Exception: pass
            return not left
        until(gone, 'achtergrond stopt niet', 20000); s.detach()


chip = lambda g: g.locator('#skilltective .chip')
panel = lambda g: g.locator('#skilltective .panel')
text = lambda g: g.evaluate('__replica.text()')
card = lambda g, id: g.locator('#skilltective .item').filter(has=g.locator('.name', has_text=re.compile(f'^{id}$')))
focused = lambda g: g.evaluate("(()=>{let a=document.activeElement;const host=a?.id==='skilltective';if(host)a=a.shadowRoot.activeElement;return host?(a.className.split(' ')[0]):a.closest('.edit')?'editor':a.tagName})()")


def ready(g, prompt=PROMPT):
    g.keyboard.type(prompt); expect(chip(g)).to_be_visible(); return g


def until(f, why, ms=6000):
    end = time.time() + ms / 1000
    while time.time() < end:
        if f(): return
        time.sleep(0.04)
    raise AssertionError(why)


def same(got, want):
    if got == want: return
    i = next((i for i, (a, b) in enumerate(zip(got, want)) if a != b), min(len(got), len(want)))
    raise AssertionError(f'tekst wijkt af op teken {i} ({len(got)} tegen {len(want)}): {got[max(0, i-30):i+40]!r} in plaats van {want[max(0, i-30):i+40]!r}')


def clear_of(g):
    """De knop ligt binnen het venster en raakt geen enkele knop, het invoerveld of het invoervak van de site."""
    c = chip(g).bounding_box(); w = g.viewport_size
    assert c['x'] >= 0 and c['y'] >= 0 and c['x'] + c['width'] <= w['width'] and c['y'] + c['height'] <= w['height'], f'buiten beeld: {c}'
    for b in g.evaluate("[...document.querySelectorAll('button,.box')].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom,e.className||e.textContent]})"):
        assert not (c['x'] < b[2] and c['x'] + c['width'] > b[0] and c['y'] < b[3] and c['y'] + c['height'] > b[1]), f'knop {c} ligt over {b}'


# ---------------------------------------------------------------- controles
CHECKS = []
def check(name):
    def add(f): CHECKS.append((name, f)); return f
    return add


def per_site(name, sites=SITES):
    def add(f):
        for s in sites: CHECKS.append((f'{s}: {name}', lambda b, s=s: f(b, s)))
        return f
    return add


@per_site('skill van 10k tekens komt compleet achter de prompt, Ctrl+Z geeft de prompt terug, Ctrl+Z werkt daarna door')
def insert_small(b, s):
    g = ready(b.page(s)); g.keyboard.press('Home'); chip(g).click(); card(g, 'job-post').locator('.main').click()  # cursor staat vooraan
    until(lambda: len(text(g)) > 9000, 'niets ingevoegd'); same(text(g), wrapped('job-post', PROMPT))
    expect(panel(g)).to_be_hidden(); assert focused(g) == 'editor', focused(g)
    assert g.evaluate('__replica.attachments.length') == 0, 'als bijlage geplakt'
    g.screenshot(path=str(shots / f'{s}-ingevoegd.png')); clear_of(g)
    g.keyboard.press('Control+z'); until(lambda: text(g) == PROMPT, 'Ctrl+Z gaf niet de prompt terug: ' + repr(text(g)[:80]))
    g.keyboard.press('Control+z'); g.wait_for_timeout(150); assert len(text(g)) <= len(PROMPT)


@per_site('skill van bijna 30k tekens komt compleet binnen, ook na een prompt van meerdere regels')
def insert_big(b, s):
    g = b.page(s); g.evaluate('t => __replica.set(t)', PROMPT + '\n\nLet op:\n- 32 uur'); g.keyboard.press('Control+End'); g.keyboard.type(' per week'); expect(chip(g)).to_be_visible()
    chip(g).click(); t = time.time(); card(g, 'big-method').locator('.main').click(); until(lambda: len(text(g)) > 28000, 'niets ingevoegd', 15000)
    same(text(g), wrapped('big-method', PROMPT + '\n\nLet op:\n- 32 uur per week')); TIMES.setdefault('invoegen 30k', []).append(f'{s} {time.time() - t:.1f}s')
    g.keyboard.type('!'); same(text(g), wrapped('big-method', PROMPT + '\n\nLet op:\n- 32 uur per week') + '!')  # cursor aan het eind, editor leeft nog


@per_site('verzenden met Enter maakt het veld leeg en de knop weg')
def submit(b, s):
    g = ready(b.page(s)); g.keyboard.press('Enter'); expect(chip(g)).to_be_hidden(timeout=1500)
    assert g.evaluate('__replica.sent') == [PROMPT]
    ready(g); expect(chip(g)).to_be_visible(); clear_of(g)


@per_site('ander gesprek zonder herladen: nieuw veld werkt, invoegen komt in het nieuwe veld')
def navigate(b, s):
    g = ready(b.page(s)); g.evaluate('__replica.navigate()'); expect(chip(g)).to_be_hidden(timeout=1500)
    ready(g); chip(g).click(); card(g, 'risky').locator('.main').click(); until(lambda: '</skill>' in text(g), 'niet ingevoegd'); same(text(g), wrapped('risky', PROMPT))


@per_site('knop ligt nergens over de verzendknop of tekst: breed, 380 px, groeiend veld, lage pagina')
def cover(b, s):
    for size in ({'width': 1100, 'height': 760}, {'width': 380, 'height': 720}, {'width': 900, 'height': 420}):
        g = ready(b.page(s, **size)); clear_of(g)
        for _ in range(5): g.keyboard.press('Shift+Enter'); g.keyboard.type('Nog een regel met uitleg die lang genoeg is om op een smal scherm af te breken.')
        g.wait_for_timeout(450); clear_of(g)
        chip(g).click(); p = panel(g).bounding_box(); w = g.viewport_size
        assert p['x'] >= 0 and p['x'] + p['width'] <= w['width'] and p['y'] >= 0 and p['y'] + p['height'] <= w['height'], f'paneel buiten beeld {p} {w}'
        g.screenshot(path=str(shots / f"{s}-{size['width']}x{size['height']}.png")); g.close()


@per_site('Arabische pagina en prompt: skill compleet, knop vrij, paneel in beeld', ['claude', 'm365', 'copilot'])
def rtl(b, s):
    g = ready(b.page(s, '?rtl'), AR); clear_of(g)
    box = g.locator('.box').bounding_box(); c = chip(g).bounding_box(); assert abs(c['x'] - box['x']) < 20, 'op een pagina van rechts naar links hoort de knop links'
    chip(g).click(); assert panel(g).evaluate('e=>getComputedStyle(e).direction') == 'ltr'; g.screenshot(path=str(shots / f'{s}-rtl.png'))
    card(g, 'job-post').locator('.main').click(); until(lambda: len(text(g)) > 9000, 'niets ingevoegd'); same(text(g), wrapped('job-post', AR))


@check('donkere pagina op een lichte computer: donker paneel; lichte pagina: licht paneel')
def dark(b):
    for q, want in (('?dark', True), ('', False)):
        g = ready(b.page('claude', q)); chip(g).click(); assert ('dark' in g.locator('#skilltective .wrap').get_attribute('class').split()) == want
        g.screenshot(path=str(shots / f"claude-{'donker' if want else 'licht'}.png"))


@per_site('IME: tijdens het samenstellen wordt niet gezocht, daarna wel', ['claude', 'm365', 'copilot'])
def ime(b, s):
    g = b.page(s); w = b.worker(); w.evaluate('globalThis.__calls && (__calls.match.length = 0)'); cdp = b.c.new_cdp_session(g)
    for part in ('ㅎ', '치과 위생사 채', '치과 위생사 채용 공고를 작성해 줘'):
        cdp.send('Input.imeSetComposition', {'text': part, 'selectionStart': len(part), 'selectionEnd': len(part)}); g.wait_for_timeout(450)
    assert b.worker().evaluate('globalThis.__calls?.match.length || 0') == 0, 'gezocht tijdens samenstellen'; expect(chip(g)).to_be_hidden()
    cdp.send('Input.insertText', {'text': '치과 위생사 채용 공고를 작성해 줘'}); expect(chip(g)).to_be_visible()
    until(lambda: text(g) == '치과 위생사 채용 공고를 작성해 줘', text(g))


@check('korte Chinese prompt (8 tekens) is lang genoeg')
def chinese(b):
    g = b.page('claude'); b.c.new_cdp_session(g).send('Input.insertText', {'text': '写一份招聘启事吧'}); expect(chip(g)).to_be_visible()


@check('toetsenbord: Tab naar de knop, Enter opent, focus blijft in het paneel, Escape terug naar de editor, site ziet geen toetsen')
def keyboard(b):
    for s in ('claude', 'copilot'):
        g = ready(b.page(s)); assert chip(g).get_attribute('aria-expanded') == 'false'
        for n in range(1, 9):
            g.keyboard.press('Tab')
            if focused(g) == 'chip': break
        assert focused(g) == 'chip', 'knop niet bereikt met Tab'; assert n <= 4, f'{n} keer Tab nodig'
        g.evaluate('__replica.keys.length = 0'); g.keyboard.press('Enter'); expect(panel(g)).to_be_visible(); assert chip(g).get_attribute('aria-expanded') == 'true'; assert focused(g) == 'act'
        count = g.locator('#skilltective .panel button:enabled, #skilltective .panel a').count()
        g.keyboard.press('Shift+Tab'); g.keyboard.press('Tab')
        for _ in range(count + 1): g.keyboard.press('Tab'); assert focused(g) in ('act', 'A', '', 'on') or g.evaluate("document.activeElement.id==='skilltective'"), focused(g)
        assert g.evaluate("document.activeElement.id==='skilltective'")
        assert g.evaluate('__replica.keys') == [], g.evaluate('__replica.keys')
        g.keyboard.press('Escape'); expect(panel(g)).to_be_hidden(); assert focused(g) == 'editor'; assert chip(g).get_attribute('aria-expanded') == 'false'
        assert g.evaluate('__replica.keys') == [], 'Escape lekte naar de site'
        g.keyboard.type(' erbij'); assert text(g) == PROMPT + ' erbij'
        assert g.evaluate('__replica.sent') == []
        for _ in range(n): g.keyboard.press('Tab')
        g.keyboard.press('Space'); expect(panel(g)).to_be_visible(); g.keyboard.press('Enter')   # eerste knop: Zet in prompt
        until(lambda: '</skill>' in text(g), 'invoegen met Enter'); same(text(g), wrapped('job-post', PROMPT + ' erbij')); assert g.evaluate('__replica.sent') == []


@check('beoordelen met het toetsenbord houdt de focus, stemmen uit twee tabbladen blijven allebei bewaard')
def rate(b):
    b.store(mine={}); g1, g2 = ready(b.page('claude')), ready(b.page('chatgpt'))
    g1.bring_to_front(); chip(g1).click(); st = card(g1, 'job-post').locator('.stars button').nth(3); st.focus(); g1.keyboard.press('Enter'); expect(card(g1, 'job-post').locator('.stars .on')).to_have_count(4)
    assert g1.evaluate("document.activeElement.shadowRoot.activeElement.getAttribute('aria-label')") == '4 van 5 sterren'
    g2.bring_to_front(); chip(g2).click()
    for g, i, n in ((g1, 'risky', 1), (g2, 'big-method', 4), (g1, 'too-long', 2)): card(g, i).locator('.stars button').nth(n).dispatch_event('click')
    until(lambda: b.worker().evaluate("chrome.storage.local.get('mine')")['mine'] == {'job-post': 4, 'risky': 2, 'big-method': 5, 'too-long': 3}, 'stem kwijt')


@check('meta-regel: GitHub-sterren los van beoordelingen, niet nagekeken, waarschuwingen')
def meta(b):
    g = ready(b.page('claude')); expect(chip(g)).to_have_text('5 skills passen'); chip(g).click(); m = lambda i: card(g, i).locator('.meta').inner_text()
    want = {'job-post': 'Maker · 212 k GitHub-sterren · werkt in elke chat', 'big-method': 'Maker · 1,2 k GitHub-sterren · heeft extra bestanden', 'too-long': 'Maker · 950 GitHub-sterren · werkt in elke chat', 'risky': 'Maker · 1 GitHub-ster · draait scripts of opdrachten', 'gone': 'Maker · niet nagekeken'}
    assert {i: m(i) for i in want} == want, {i: m(i) for i in want}
    assert card(g, 'risky').locator('.warn').inner_text() == 'Vraagt om API-sleutels. Haalt code van internet en voert die uit.'
    g.screenshot(path=str(shots / 'paneel.png'))


@check('gedeelde beoordelingen: trage of kapotte server houdt niets op')
def shared(b):
    b.store(server='https://ratings.invalid')
    try:
        t = time.time(); g = ready(b.page('claude')); assert time.time() - t < 4; chip(g).click(); assert 'nog niet beoordeeld door gebruikers' in card(g, 'job-post').locator('.meta').inner_text()
        b.worker().evaluate("chrome.storage.session.set({shared:{server:'https://ratings.invalid',at:Date.now(),data:{'job-post':{n:12,sum:55}}}})")
        g = ready(b.page('claude')); chip(g).click(); assert 'gebruikers: 4,6 van 5 (12×)' in card(g, 'job-post').locator('.meta').inner_text(), card(g, 'job-post').locator('.meta').inner_text()
    finally: b.store(server='')


@check('skill boven 30k tekens wordt gedownload met uitleg, prompt blijft zoals hij was')
def too_long(b):
    g = ready(b.page('claude')); chip(g).click()
    with g.expect_download() as d: card(g, 'too-long').locator('.main').click()
    assert pathlib.Path(d.value.path()).read_text() == BODIES['too-long']; expect(card(g, 'too-long').locator('.err')).to_contain_text('te lang'); assert text(g) == PROMPT
    with g.expect_download() as d: card(g, 'risky').locator('.act').nth(1).click()
    assert d.value.suggested_filename == 'SKILL.md'


@check('skill die op GitHub weg is: duidelijke melding, prompt blijft zoals hij was')
def gone(b):
    g = ready(b.page('claude')); chip(g).click(); card(g, 'gone').locator('.main').click(); expect(card(g, 'gone').locator('.err')).to_contain_text('staat niet meer op dit adres'); assert text(g) == PROMPT
    expect(card(g, 'gone').locator('.main')).to_have_text('Zet in prompt')


@check('na invoegen verandert de suggestie niet door de skilltekst en staat de skill als "Staat in je prompt"')
def after(b):
    g = ready(b.page('claude')); chip(g).click(); card(g, 'job-post').locator('.main').click(); until(lambda: '</skill>' in text(g), 'niet ingevoegd'); w = b.worker(); n = w.evaluate('__calls.match.length'); g.wait_for_timeout(900)
    assert w.evaluate('__calls.match.length') == n, 'opnieuw gezocht op de skilltekst'; chip(g).click(); expect(card(g, 'job-post').locator('.main')).to_have_text('Staat in je prompt'); expect(card(g, 'job-post').locator('.main')).to_be_disabled()


@check('snel typen: antwoord op oude tekst wordt nooit getoond, hooguit één vraag tegelijk')
def race(b):
    b.store(stub={'slow': 'vacature'}); b.kill()
    try:
        g = b.page('copilot'); g.keyboard.type(PROMPT); g.wait_for_timeout(500)      # trage vraag onderweg
        g.keyboard.press('Control+a'); g.keyboard.type('Voeg deze pdf bestanden samen'); expect(chip(g)).to_have_text('1 skill past')
        for _ in range(20): assert chip(g).inner_text() == '1 skill past'; g.wait_for_timeout(50)
        n = b.worker().evaluate('__calls.match.length'); g.keyboard.type(' en zet ze op volgorde van datum graag', delay=20); g.wait_for_timeout(800); assert b.worker().evaluate('__calls.match.length') - n <= 2
    finally: b.store(stub={}); b.kill()


@check('enorme geplakte tekst (400k tekens): vraag onderaan telt mee, pagina blijft vlot, knop blijft vrij')
def huge(b):
    for s in ('copilot', 'chatgpt', 'claude', 'm365'):
        g = b.page(s); long = 'Dit is een heel lang verslag zonder bijzonderheden. ' * 8000 + '\n' + PROMPT
        g.evaluate('t => __replica.set(t)', long); g.wait_for_timeout(100); expect(chip(g)).to_be_visible(); clear_of(g)
        sent = b.worker().evaluate('__calls.match.at(-1)'); assert len(sent) < 3100 and sent.endswith(PROMPT)
        lag = g.evaluate("async()=>{let worst=0,last=performance.now();for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,16));const n=performance.now();worst=Math.max(worst,n-last-16);last=n}return worst}"); assert lag < 250, f'{s}: pagina hapert {lag:.0f} ms'


@check('praatje: geen knop')
def small_talk(b):
    g = b.page('claude'); g.keyboard.type('hoi hoe gaat het vandaag met je'); g.wait_for_timeout(900); assert chip(g).count() == 0


@check('pagina zonder promptveld: niets toegevoegd, bibliotheek niet geladen')
def no_field(b):
    b.kill(); g = b.page('claude', '?empty'); g.wait_for_timeout(300); g.locator('input').fill('vacature schrijven voor een tandarts'); g.wait_for_timeout(700)
    assert g.locator('#skilltective').count() == 0; assert b.worker().evaluate('globalThis.__calls?.opened || 0') == 0


@check('achtergrond gestopt tussen twee vragen: zoeken, laden en invoegen werken door')
def restart(b):
    g = ready(b.page('claude')); b.kill(); assert not b.worker().evaluate('globalThis.__mark'), 'achtergrond was niet gestopt'
    b.kill(); g.keyboard.type(' met een pdf'); expect(chip(g)).to_have_text('1 skill past')
    b.kill(); chip(g).click(); card(g, 'pdf-tools').locator('.main').click(); until(lambda: '</skill>' in text(g), 'niet ingevoegd'); same(text(g), wrapped('pdf-tools', PROMPT + ' met een pdf'))


@check('achtergrond gestopt midden in een vraag: antwoord komt alsnog')
def restart_mid(b):
    b.store(stub={'ready': 1200}); g = b.page('claude'); b.kill()
    try: g.keyboard.type(PROMPT); g.wait_for_timeout(800); b.kill(); expect(chip(g)).to_be_visible()
    finally: b.store(stub={}); b.kill()


@check('bibliotheek laadt traag: typen hapert niet, suggestie komt vanzelf, één keer geladen')
def slow_load(b):
    b.store(stub={'ready': 1500}); b.kill()
    try:
        g = b.page('claude'); t = time.time(); g.keyboard.type(PROMPT); assert time.time() - t < 1.2; assert text(g) == PROMPT; expect(chip(g)).to_be_visible()
        g2 = ready(b.page('chatgpt')); assert b.worker().evaluate('__calls.opened') == 1
    finally: b.store(stub={}); b.kill()


@check('eerste laadpoging mislukt: volgende toetsaanslag probeert het opnieuw')
def load_fail(b):
    b.store(stub={'fail': 1}); b.kill()
    try: g = b.page('claude'); g.wait_for_timeout(600); g.keyboard.type(PROMPT); expect(chip(g)).to_be_visible()
    finally: b.store(stub={}); b.kill()


@check('tweede deel van de bibliotheek komt later binnen: lijst groeit vanzelf; mislukt het, dan werkt het eerste door')
def second(b):
    b.store(stub={'complete': 2500}); b.kill()
    try:
        g = b.page('claude'); g.keyboard.type(PROMPT); expect(chip(g)).to_have_text('4 skills passen'); expect(chip(g)).to_have_text('5 skills passen')
        b.store(stub={'failSecond': True}); b.kill(); g = b.page('claude'); g.keyboard.type(PROMPT); expect(chip(g)).to_have_text('4 skills passen'); g.wait_for_timeout(700); expect(chip(g)).to_have_text('4 skills passen')
    finally: b.store(stub={}); b.kill()


@check('uitzetten en aanzetten in het venster van de extensie werkt meteen in open tabbladen')
def popup(b):
    g = ready(b.page('claude')); q = b.c.new_page(); q.goto(f'chrome-extension://{b.id}/popup.html'); expect(q.locator('label').first).to_contain_text('Skills tonen tijdens het typen'); assert q.evaluate('document.documentElement.lang') == 'nl'
    q.screenshot(path=str(shots / 'popup.png')); q.locator('#on').uncheck(); expect(chip(g)).to_be_hidden(); q.locator('#on').check(); expect(chip(g)).to_be_visible()
    q.locator('#server').fill('geen adres'); q.locator('button').click(); expect(q.locator('#msg')).to_have_text('Dit adres klopt niet.')


@check('extensie herladen terwijl de pagina open is: knop verdwijnt, geen fouten, nieuw tabblad werkt')
def reload(b):
    g = ready(b.page('claude')); g2 = ready(b.page('copilot')); chip(g2).click()
    x = b.c.new_page(); x.goto('chrome://extensions'); x.evaluate('chrome.developerPrivate.updateProfileConfiguration({ inDeveloperMode: true })'); x.close()  # anders blijft hij na herladen uit staan
    try: b.worker().evaluate('chrome.runtime.reload()')
    except Exception: pass
    for x in (g, g2): x.bring_to_front(); expect(x.locator('#skilltective')).to_have_count(0)
    for x in (g, g2): x.bring_to_front(); x.locator('.edit').click(); x.keyboard.type(' en meer vacature'); x.wait_for_timeout(500)
    b.tooling(); b.worker(); ready(b.page('claude'))


@check('Engels: knop, paneel, sterren, invoegtekst en venster van de extensie')
def english(b):
    g = ready(b.page('claude'), 'Write a job post for a dental assistant'); expect(chip(g)).to_have_text('5 skills fit'); chip(g).click()
    assert card(g, 'job-post').locator('.meta').inner_text() == 'Maker · 212k GitHub stars · works in any chat'; assert card(g, 'gone').locator('.meta').inner_text() == 'Maker · not checked'
    assert '1.2k GitHub stars' in card(g, 'big-method').locator('.meta').inner_text(); g.screenshot(path=str(shots / 'engels.png'))
    card(g, 'risky').locator('.main').click(); until(lambda: '</skill>' in text(g), 'niet ingevoegd'); same(text(g), wrapped('risky', 'Write a job post for a dental assistant', 'en'))
    q = b.c.new_page(); q.goto(f'chrome-extension://{b.id}/popup.html'); expect(q.locator('label').first).to_contain_text('Show skills while I type')
english.lang = 'en'


TIMES = {}


def run(p, ext):
    only = os.environ.get('ONLY'); failed = 0
    for lang in ('nl', 'en'):
        todo = [(n, f) for n, f in CHECKS if getattr(f, 'lang', 'nl') == lang and (not only or re.search(only, n))]
        if not todo: continue
        b = Browser(p, ext, lang)
        for name, f in todo:
            b.errors.clear(); t = time.time()
            try:
                f(b)
                if b.errors: raise AssertionError('fouten in de console: ' + ' | '.join(b.errors[:3]))
                print(f'ok    {name} ({time.time() - t:.1f}s)', flush=True)
            except Exception as e:
                failed += 1; print(f'FOUT  {name}\n      ' + str(e).strip()[:900].replace('\n', '\n      ') + '\n      ' + ' < '.join(f'regel {x.lineno}' for x in reversed(traceback.extract_tb(e.__traceback__)) if x.filename == __file__), flush=True)
                try: b.c.pages[-1].screenshot(path=str(shots / f'FOUT-{re.sub("[^a-z0-9]+", "-", name.lower())[:50]}.png'))
                except Exception: pass
            for g in b.c.pages:
                if g != b.tool: g.close()
        b.c.close()
    return failed


def real(p):
    """De echte bibliotheek, als die gebouwd is: werkt de hele keten en hoe snel?"""
    if not (root / 'data/lib/index.json').exists(): print('--    echte bibliotheek overgeslagen: data/lib/index.json ontbreekt'); return 0
    ext = work / 'ext-real'; subprocess.run(['node', str(root / 'scripts/build-extension.js'), '--out', str(ext)], check=True, stdout=subprocess.DEVNULL); open_shadow(ext)
    b = Browser(p, ext)
    try:
        WATCH = """() => { const T = window.T = {}; document.addEventListener('input', () => { T.first ??= performance.now(); T.last = performance.now(); }, true);
            new MutationObserver(() => { if (document.querySelector('#skilltective')) T.chip ??= performance.now(); }).observe(document.documentElement, { childList: true }); }"""
        def first(cold, paste=False):  # gemeten in de pagina zelf: van toetsaanslag tot knop
            if cold: b.kill()
            g = b.page('claude'); g.evaluate(WATCH)
            if paste: b.c.new_cdp_session(g).send('Input.insertText', {'text': PROMPT})
            else: g.keyboard.type(PROMPT, delay=60)
            chip(g).wait_for(state='visible', timeout=30000); m = g.evaluate('T'); return g, round(m['chip'] - m['last'])
        TIMES['van laatste toets tot knop (250 ms daarvan is wachten tot het typen stopt)'] = [f'{why} {first(*how)[1]} ms' for why, how in (('achtergrond net gestart, normaal getypt', (True,)), ('net gestart, prompt in één keer geplakt', (True, True)), ('al geladen', (False,)))]
        g, _ = first(False)
        chip(g).click(); assert g.locator('#skilltective .item').count() >= 1; g.screenshot(path=str(shots / 'echte-bibliotheek.png'))
        names = g.locator('#skilltective .name').all_inner_texts()
        m = b.tool.evaluate('''async text => { const { openLibrary } = await import('/core/library.js'); const t = performance.now(), ms = () => Math.round(performance.now() - t);
            const lib = openLibrary(p => fetch('/data/lib/' + p)); await lib.ready; const ready = ms(); await lib.complete; const complete = ms(); const a = ms(); await lib.recommend(text, {}); const first = ms() - a; const c = ms(); for (let i = 0; i < 5; i++) await lib.recommend(text, {}); return { ready, complete, first, next: Math.round((ms() - c) / 5), size: lib.size() } }''', PROMPT)
        TIMES['bibliotheek'] = [f"{m['size']} skills, eerste deel na {m['ready']} ms, alles na {m['complete']} ms, eerste zoekopdracht {m['first']} ms, volgende {m['next']} ms"]
        assert not b.errors, b.errors[:3]
        print(f'ok    echte bibliotheek: {", ".join(names)}'); return 0
    except Exception as e: print('FOUT  echte bibliotheek\n      ' + str(e)[:900]); return 1
    finally: b.c.close()


if __name__ == '__main__':
    t0 = time.time(); ext = prepare()
    with sync_playwright() as p:
        bad = run(p, ext) + (0 if os.environ.get('ONLY') else real(p))
    for k, v in TIMES.items(): print(f'tijd  {k}: {", ".join(v)}')
    print(f'\n{"GELUKT" if not bad else f"{bad} MISLUKT"} in {time.time() - t0:.0f}s, schermfoto\'s in {shots}')
    for d in work.iterdir():  # profielen en testkopieën zijn honderden MB
        if d != shots: shutil.rmtree(d, ignore_errors=True)
    sys.exit(1 if bad else 0)
