// Zet een knop boven het promptveld. Zoekt zelf het actieve invoerveld op, zodat het blijft werken als een site zijn opmaak wijzigt.
(() => {
  if (window.__skilltective || !chrome.runtime?.id) return; window.__skilltective = true;
  const MIN = 12, MAX_INSERT = 30000, PAUSE = 250, TICK = 300;
  const t = (k, ...a) => chrome.i18n.getMessage(k, a.map(String)), sleep = ms => new Promise(r => setTimeout(r, ms));
  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) if (v != null) k in n && k !== 'role' ? n[k] = v : n.setAttribute(k, v);
    n.append(...kids.filter(k => k != null)); return n;
  };

  /* ---------- verbinding met de achtergrond ---------- */
  const off = new AbortController(), on = (type, f, target = window) => target.addEventListener(type, f, { capture: true, signal: off.signal });
  const alive = () => { try { return !!chrome.runtime?.id; } catch { return false; } };
  function stop() { off.abort(); clearInterval(ticker); clearTimeout(timer); ui?.host.remove(); ui = field = null; delete window.__skilltective; } // extensie bijgewerkt of verwijderd: ruim alles op
  async function ask(m, again = true) {
    if (!alive()) { stop(); throw new Error('weg'); }
    let r; try { r = await chrome.runtime.sendMessage(m); } catch { r = null; }
    if (!r) { // de achtergrond werd net gestopt: Chrome start hem opnieuw bij de volgende vraag
      if (!alive()) { stop(); throw new Error('weg'); }
      if (!again) throw Object.assign(new Error('net'), { code: 'net' });
      await sleep(150); return ask(m, false);
    }
    if (r.error) throw Object.assign(new Error(r.error), { code: r.error });
    return r;
  }

  /* ---------- het invoerveld ---------- */
  let ui, field = null, data = null, timer, ticker, busy = false, again = false, composing = false, lastInput = 0, lastLen = -1, lastText = '', waiting = false, undo = null, spot = 0;
  const raw = f => f.isContentEditable ? f.innerText : f.value;
  const len = f => (f.isContentEditable ? f.textContent : f.value).length;
  const size = s => s.length + 2 * (s.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g)?.length || 0); // Chinees, Japans en Koreaans zeggen meer per teken
  const intro = new RegExp(t('insert_intro', '\u0001').split('\u0001')[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?(</skill>|$)', 'g');
  const own = s => s.replace(intro, '').trim();                          // een ingevoegde skill telt niet mee als vraag
  const sample = s => s.length > 3000 ? s.slice(0, 1800) + '\n' + s.slice(-1000) : s; // bij een lange geplakte tekst staat de vraag bovenaan of onderaan
  const deepActive = () => { let a = document.activeElement; while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement; return a; };

  // Het zichtbare deel van het veld: soms scrolt niet het veld zelf maar een laag eromheen.
  function visible(f) {
    let { left, top, right, bottom } = f.getBoundingClientRect();
    for (let n = f.parentElement, i = 0; n && n !== document.body && i < 6; n = n.parentElement, i++) {
      if (getComputedStyle(n).overflowY === 'visible') continue;
      const q = n.getBoundingClientRect(); left = Math.max(left, q.left); top = Math.max(top, q.top); right = Math.min(right, q.right); bottom = Math.min(bottom, q.bottom);
    }
    return { left, top, right, bottom, width: right - left, height: bottom - top };
  }
  function composer(n) {
    if (!(n instanceof Element)) return null;
    const f = n.closest('[contenteditable=""],[contenteditable="true"],[contenteditable="plaintext-only"]') || n.closest('textarea');
    if (!f || f.readOnly || f.disabled) return null;
    const r = visible(f); return r.width > 200 && r.height > 0 && r.height < innerHeight * 0.75 ? f : null; // een schermvullende editor is een document, geen prompt
  }
  // Het kader om het veld en zijn knoppen.
  function frame() {
    const v = visible(field); let best = v;
    for (let n = field, i = 0; n && n !== document.body && i < 9; n = n.parentElement, i++) {
      const q = n === field ? v : n.getBoundingClientRect(); if (q.width > v.width + 280 || q.height > v.height + 240) break;
      const c = getComputedStyle(n);
      if (parseFloat(c.borderTopLeftRadius) >= 6 || parseFloat(c.borderTopWidth) > 0 || c.boxShadow !== 'none') best = q;
    }
    return { left: Math.min(best.left, v.left), right: Math.max(best.right, v.right), top: Math.min(best.top, v.top), bottom: Math.max(best.bottom, v.bottom) };
  }

  function take(f) {
    if (f === field) return;
    field = f; composing = false; lastLen = -1; lastText = ''; spot = 0; undo = null;
    if (!f) return hide();
    ask({ do: 'warm' }).catch(() => {}); // laad de bibliotheek alvast, dan is hij klaar bij de eerste woorden
  }
  const plan = (ms = PAUSE) => { clearTimeout(timer); timer = setTimeout(update, ms); };
  const visibleChip = () => !!ui && !ui.chip.hidden, open = () => !!ui && !ui.panel.hidden;

  async function update(force) {
    if (!field?.isConnected || composing) return;
    const text = own(raw(field));
    if (size(text) < MIN) { lastText = ''; return hide(); }
    if (text === lastText && !force) return;
    if (busy) { again = true; return; } // nooit meer dan één vraag tegelijk; daarna meteen de nieuwste tekst
    busy = true; lastText = text; const f = field; let r;
    try { r = await ask({ do: 'match', text: sample(text) }); } catch { if (field) { lastText = ''; hide(); } }
    busy = false;
    if (!field) return;
    if (again || f !== field) { again = false; return update(); }
    if (!r) return;
    if (r.partial && !waiting) { // het tweede deel van de bibliotheek komt nog
      waiting = true;
      ask({ do: 'complete' }).then(() => { waiting = false; if (field && !open()) update(true); }, () => { waiting = false; });
    }
    if (size(own(raw(field))) < MIN) return hide(); // intussen verstuurd
    const good = r.off || !r.confident ? [] : r.results.filter(x => x.fit !== 'zwak');
    if (!good.length) return hide();
    data = { ...r, results: good }; show();
    if (open()) draw();
    place();
  }

  /* ---------- weergave ---------- */
  const CSS = `
    *{box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
    .wrap{color-scheme:light;--bg:#fff;--ink:#10131a;--mut:#565d6b;--line:#d5d9e0;--ctl:#7d8594;--red:#c1121f;--blue:#0b4f8a;color:var(--ink);font-size:14px;line-height:1.4;text-align:start}
    .wrap.dark{color-scheme:dark;--bg:#171b22;--ink:#f0f2f6;--mut:#a7afbd;--line:#353c48;--ctl:#7f8a9c;--red:#ff6b74;--blue:#86bdf0}
    button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
    .chip{position:fixed;height:32px;padding:0 12px;border:1px solid var(--line);border-radius:16px;background:var(--bg);font-size:13px;font-weight:600;white-space:nowrap;box-shadow:0 2px 8px #0002}
    .chip b{color:var(--red)}
    .panel{position:fixed;width:min(420px,calc(100vw - 24px));overflow:auto;overscroll-behavior:contain;background:var(--bg);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 40px #0003;padding:4px 16px}
    .item{padding:14px 0;border-top:1px solid var(--line)}.item:first-child{border:0}
    .top{display:flex;gap:8px;align-items:baseline;justify-content:space-between}.name{font-weight:650;font-size:15px;overflow-wrap:anywhere}
    .fit{font-size:13px;color:var(--mut);white-space:nowrap}.fit.sterk{color:var(--red);font-weight:600}
    .meta{font-size:13px;color:var(--mut);margin:2px 0 6px;overflow-wrap:anywhere}.meta .un{color:var(--ink);font-weight:600}
    .desc{font-size:13px;line-height:1.45;margin:0 0 8px;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
    .warn,.err{font-size:13px;color:var(--red);margin:0 0 8px}.err{margin:8px 0 0}.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
    .act{min-height:32px;padding:0 12px;border-radius:8px;border:1px solid var(--ctl);background:none;font-size:13px}.act.main{background:var(--ink);color:var(--bg);border-color:var(--ink);font-weight:600}.act:disabled{opacity:.6;cursor:default}
    a{font-size:13px;color:var(--blue)}.stars{display:flex;align-items:center;gap:0;flex-basis:100%;font-size:13px;color:var(--mut)}.stars span{margin-inline-end:6px}.stars button{border:0;background:none;padding:4px 2px;min-width:24px;min-height:24px;font-size:17px;line-height:1;color:var(--ctl)}.stars .on{color:var(--red)}
    .foot{font-size:13px;color:var(--mut);padding:10px 0;border-top:1px solid var(--line)}[hidden]{display:none!important}`;

  function build() { // pas als er echt een promptveld is; op andere pagina's blijft de pagina onaangeroerd
    const host = document.createElement('div'); host.id = 'skilltective'; host.style.cssText = 'all:initial;position:fixed;z-index:2147483000;left:0;top:0;width:0;height:0';
    const root = host.attachShadow({ mode: 'closed' }), sheet = new CSSStyleSheet(); sheet.replaceSync(CSS); root.adoptedStyleSheets = [sheet]; // werkt ook als de site eigen stijlen verbiedt
    const chip = el('button', { className: 'chip', type: 'button', hidden: true, 'aria-haspopup': 'dialog', 'aria-expanded': 'false', 'aria-controls': 'p' });
    const panel = el('div', { className: 'panel', id: 'p', hidden: true, role: 'dialog', 'aria-modal': 'true', 'aria-label': t('panel_label') });
    const wrap = el('div', { className: 'wrap', dir: t('@@bidi_dir') || 'ltr', lang: t('@@ui_locale').replace('_', '-') }, chip, panel);
    root.append(wrap); document.documentElement.append(host);
    chip.onclick = () => { if (open()) return close(true); draw(); panel.hidden = false; chip.setAttribute('aria-expanded', 'true'); place(); panel.scrollTop = 0; panel.querySelector('button:enabled')?.focus({ preventScroll: true }); };
    ui = { host, root, chip, panel, wrap };
  }
  function close(back) {
    if (!open()) return;
    ui.panel.hidden = true; ui.chip.setAttribute('aria-expanded', 'false');
    if (back && field?.isConnected) field.focus({ preventScroll: true });
  }
  function hide() {
    if (!ui) return;
    const had = ui.root.activeElement; close(false); ui.chip.hidden = true; data = null;
    if (had && field?.isConnected) field.focus({ preventScroll: true });
  }
  function show() {
    if (!ui) build();
    if (!ui.host.isConnected) document.documentElement.append(ui.host);
    const n = data.results.length, words = t(n === 1 ? 'chip_one' : 'chip_many');
    ui.chip.replaceChildren(el('b', { textContent: n }), ' ' + words); ui.chip.setAttribute('aria-label', t('chip_label', n, words)); ui.chip.hidden = false;
  }

  // Lichte tekst in het veld betekent een donkere pagina, ook als de site een andere stand heeft dan de computer.
  let pen; const shade = new Map();
  function dark() {
    const c = getComputedStyle(field).color;
    if (!shade.has(c)) {
      pen ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
      pen.clearRect(0, 0, 1, 1); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); const [r, g, b] = pen.getImageData(0, 0, 1, 1).data;
      shade.set(c, 0.299 * r + 0.587 * g + 0.114 * b > 140);
    }
    return shade.get(c);
  }

  const CONTROL = 'button,input,select,textarea,summary,[role="button"],[role="combobox"],[role="menuitem"],[role="tab"],[contenteditable="true"],[contenteditable=""]';
  function free(x, y, w, h) { // ligt hier geen knop of invoerveld van de site?
    if (x < 4 || y < 4 || x + w > innerWidth - 4 || y + h > innerHeight - 4) return false;
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= 2; j++)
      if (document.elementsFromPoint(x + w * i / 6, y + h * j / 2).some(e => e !== ui.host && e.closest(CONTROL))) return false;
    return true;
  }
  let last = '';
  function place(scrolling) {
    if (!visibleChip()) return;
    if (!field?.isConnected) return hide();
    const { chip, panel, wrap } = ui, b = frame(), w = chip.offsetWidth, h = 32, gap = 8, key = [b.left, b.top, b.right, b.bottom, w, innerWidth, innerHeight].map(Math.round).join();
    if (scrolling && key === last && !open()) return;
    last = key; wrap.classList.toggle('dark', dark());
    const clampX = x => Math.max(12, Math.min(innerWidth - w - 12, x)), rtl = getComputedStyle(field.parentElement || field).direction === 'rtl';
    const right = clampX(b.right - w), left = clampX(b.left), end = rtl ? left : right, start = rtl ? right : left, mid = clampX((b.left + b.right - w) / 2), up = b.top - h - gap, down = b.bottom + gap;
    const spots = [[end, up], [start, up], [mid, up], ...[1, 2, 3, 4, 5].map(k => [end, up - k * (h + 6)]), [end, down], [start, down], [mid, down]];
    let i = [spot, ...spots.keys()].find(k => free(...spots[k], w, h));
    chip.style.visibility = i === undefined ? 'hidden' : ''; // liever even geen knop dan een knop over de verzendknop
    if (i === undefined) { if (!open()) return; i = 0; } spot = i;
    const [x, y] = spots[i]; chip.style.left = x + 'px'; chip.style.top = y + 'px';
    if (!open()) return;
    const top = Math.min(y, b.top), bottom = Math.max(y + h, b.bottom), above = top - 2 * gap, below = innerHeight - bottom - 2 * gap, pw = panel.offsetWidth, room = Math.max(above, below);
    panel.style.left = Math.max(12, Math.min(innerWidth - pw - 12, rtl ? b.left : b.right - pw)) + 'px';
    if (room < 240) Object.assign(panel.style, { top: gap + 'px', bottom: 'auto', maxHeight: innerHeight - 2 * gap + 'px' }); // laag venster: over het veld heen, anders is er niets te lezen
    else if (above >= below) Object.assign(panel.style, { top: 'auto', bottom: innerHeight - top + gap + 'px', maxHeight: above + 'px' });
    else Object.assign(panel.style, { top: bottom + gap + 'px', bottom: 'auto', maxHeight: below + 'px' });
  }

  const num = (n, d = 0) => new Intl.NumberFormat(t('@@ui_locale').replace('_', '-'), { minimumFractionDigits: 0, maximumFractionDigits: d }).format(n);
  function popularity(n) {
    if (!Number.isFinite(n) || n < 1) return null;
    if (n < 1000) return n === 1 ? t('gh_one') : t('gh_many', Math.round(n));
    if (n < 999500) return t('gh_thousand', num(n / 1000, n < 9950 ? 1 : 0));
    return t('gh_million', num(n / 1e6, 1));
  }
  const RISK = { 'remote-exec': 'warn_remote', destructive: 'warn_destructive', secrets: 'warn_secrets', override: 'warn_override' };

  function item(s) {
    const mine = data.mine?.[s.id] || 0, err = el('p', { className: 'err', role: 'alert', hidden: true });
    const say = m => { err.textContent = m; err.hidden = !m; if (m) err.scrollIntoView?.({ block: 'nearest' }); };
    const stars = el('div', { className: 'stars', role: 'group', 'aria-label': t('your_rating') }, el('span', { textContent: t('your_rating') }), ...[1, 2, 3, 4, 5].map(i => el('button', {
      type: 'button', textContent: '★', className: i <= mine ? 'on' : '', title: t('n_of_5', i), 'aria-label': t('n_of_5', i), 'aria-pressed': String(i === mine), 'data-k': `star${i} ${s.id}`,
      onclick: async () => { try { const r = await ask({ do: 'rate', id: s.id, stars: i }); if (data) { data.mine = r.mine; draw(); } } catch { say(t('rate_failed')); } },
    })));
    const there = raw(field).includes(s.url);
    const use = el('button', { type: 'button', className: 'act main', textContent: t(there ? 'used' : 'use'), disabled: there, 'data-k': 'use ' + s.id });
    const get = el('button', { type: 'button', className: 'act', textContent: t('download'), 'data-k': 'get ' + s.id });
    const act = (b, f) => async () => {
      if (b.getAttribute('aria-busy')) return; // niet uitschakelen: dan raakt de toetsenbordfocus zoek
      const old = b.textContent; b.textContent = t('loading'); b.setAttribute('aria-busy', 'true'); say('');
      try { await f(await ask({ do: 'body', id: s.id })); } catch (e) { if (alive()) say(t({ gone: 'err_gone', insert: 'err_insert', field: 'err_field' }[e.code] || 'err_net')); }
      b.textContent = old; b.removeAttribute('aria-busy');
    };
    use.onclick = act(use, async b => {
      if (b.text.length > MAX_INSERT) { save(b); return say(t('too_long')); }
      await insert(`\n\n${t('insert_intro', b.name)}\n${t('insert_source', b.url)}\n\n<skill>\n${b.text.trim().replace(/<(\s*\/\s*skill)/gi, '<\\$1')}\n</skill>`);
      close(true);
    });
    get.onclick = act(get, async b => save(b));
    const meta = [s.maker, popularity(s.stars) && el('span', { title: t('gh_help'), textContent: popularity(s.stars) }),
      data.shared ? s.rating ? t('rated', num(s.rating.avg, 1), s.rating.n) : t('not_rated') : null,
      s.needs ? t('needs_' + s.needs) : null, s.checked === false ? el('span', { className: 'un', title: t('unchecked_help'), textContent: t('unchecked') }) : null].filter(Boolean);
    const risks = (s.risk || []).map(x => RISK[x] && t(RISK[x])).filter(Boolean);
    return el('div', { className: 'item' },
      el('div', { className: 'top' }, el('span', { className: 'name', dir: 'auto', textContent: s.name }), el('span', { className: 'fit ' + (s.relevance >= 0.9 ? 'sterk' : 'redelijk'), textContent: t(s.relevance >= 0.9 ? 'fit_strong' : 'fit_fair') })),
      el('div', { className: 'meta' }, ...meta.flatMap((x, i) => i ? [' · ', x] : [x])),
      el('p', { className: 'desc', dir: 'auto', textContent: s.description }),
      risks.length ? el('p', { className: 'warn', textContent: risks.join(' ') }) : null,
      el('div', { className: 'row' }, use, get, el('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer', textContent: t('read'), 'data-k': 'read ' + s.id }), stars), err);
  }
  function draw() {
    const k = ui.root.activeElement?.dataset.k, y = ui.panel.scrollTop;
    ui.panel.replaceChildren(...data.results.map(item), el('div', { className: 'foot', textContent: t('foot') }));
    if (k) ([...ui.panel.querySelectorAll('[data-k]')].find(n => n.dataset.k === k && !n.disabled) || ui.panel.querySelector('button:enabled'))?.focus({ preventScroll: true });
    ui.panel.scrollTop = y;
  }
  function save(b) {
    const a = el('a', { href: URL.createObjectURL(new Blob([b.text], { type: 'text/markdown' })), download: 'SKILL.md' });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  /* ---------- invoegen ---------- */
  const bail = code => { throw Object.assign(new Error(code), { code }); };
  const flat = s => s.replace(/[\s\u00a0\u200b\ufeff]+/g, '');
  const setValue = (f, v) => { Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(f, v); f.dispatchEvent(new Event('input', { bubbles: true })); }; // ook React ziet dit

  // Zet tekst achter de prompt, in de editor zelf en niet alleen op het scherm. Controleert daarna of alles er staat.
  async function insert(add) {
    if (!field?.isConnected) take(composer(deepActive()));
    const f = field; if (!f) bail('field');
    await sleep(Math.max(0, 600 - (Date.now() - lastInput))); // los van het typen, zodat Ctrl+Z alleen de skill weghaalt
    if (!f.isConnected) bail('field');
    f.focus({ preventScroll: true });
    if (!f.isContentEditable) {
      const old = f.value, want = old + add; f.setSelectionRange(old.length, old.length);
      // Chrome voegt regel voor regel in en wordt bij veel regels traag; dan zetten we de waarde in één keer en regelen we Ctrl+Z zelf.
      if (add.split('\n').length <= 400 && document.execCommand('insertText', false, add) && f.value === want) return;
      setValue(f, want); await sleep(50); if (f.value !== want) bail('insert');
      f.setSelectionRange(want.length, want.length); f.scrollTop = f.scrollHeight; undo = { f, want, old }; return;
    }
    const before = flat(f.textContent), wanted = flat(add), arrived = () => { const now = flat(f.textContent); return now.endsWith(wanted) && now.length >= before.length + wanted.length; };
    const ways = {
      // Lexical (Microsoft) raakt in de war van tekst die de browser invoegt, maar leest een plakactie goed.
      paste() { const d = new DataTransfer(); d.setData('text/plain', add); f.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true, composed: true })); },
      // ProseMirror (Claude, ChatGPT): één alinea per regel. Geen plakactie, want daar maken deze sites bij lange tekst een bijlage van.
      html() { const p = document.createElement('p'); document.execCommand('insertHTML', false, add.replace(/^\n/, '').split('\n').map(x => { p.textContent = x; return x ? p.outerHTML : '<p><br></p>'; }).join('')); },
      text() { document.execCommand('insertText', false, add); },
    };
    for (const way of f.closest('[data-lexical-editor]') ? ['paste'] : ['html', 'text']) {
      const s = getSelection(); f.focus({ preventScroll: true }); s.selectAllChildren(f); s.collapseToEnd();
      await sleep(60); // de editor neemt de nieuwe plek van de cursor pas na een moment over
      try { ways[way](); } catch { /* de site verbiedt deze manier */ }
      for (let i = 0; i < 60; i++) { await sleep(25); if (arrived()) return; if (i > 12 && flat(f.textContent) === before) break; }
      if (flat(f.textContent) !== before) bail('insert'); // deels aangekomen: niet nog eens proberen, anders staat het er dubbel
    }
    bail('insert');
  }

  /* ---------- gebeurtenissen ---------- */
  const at = e => composer(e.composedPath()[0]), inside = e => !!ui && e.composedPath().includes(ui.host);
  on('focusin', e => { if (inside(e)) return; const f = at(e); if (f) { take(f); plan(); } });
  on('input', e => {
    if (inside(e)) return; const f = at(e); if (!f) return;
    take(f); lastInput = Date.now(); lastLen = len(f);
    if (e.isComposing || composing) return clearTimeout(timer); // pas zoeken als het woord klaar is (Chinees, Japans, Koreaans, accenten)
    plan();
  });
  on('compositionstart', e => { if (at(e)) { composing = true; clearTimeout(timer); } });
  on('compositionend', e => { if (at(e)) { composing = false; plan(); } });
  on('keydown', e => {
    if (e.key === 'Escape' && open() && !e.isComposing) { close(true); e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (undo && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z' && e.composedPath()[0] === undo.f) {
      const { f, want, old } = undo; undo = null; if (f.value === want) { e.preventDefault(); setValue(f, old); f.setSelectionRange(old.length, old.length); }
      return;
    }
    if (!inside(e)) return;
    const now = ui.root.activeElement;
    if (e.key === 'Tab' && ui.panel.contains(now)) { // focus blijft in het paneel tot Escape
      const all = [...ui.panel.querySelectorAll('button:enabled,a[href]')], to = e.shiftKey ? now === all[0] && all.at(-1) : now === all.at(-1) && all[0];
      if (to) { e.preventDefault(); to.focus(); }
    }
    if (e.key === 'Enter' && e.repeat) e.preventDefault();
    e.stopImmediatePropagation(); // toetsen in het paneel horen niet bij de site te komen
  });
  for (const k of ['keyup', 'keypress']) on(k, e => { if (inside(e)) e.stopImmediatePropagation(); });
  on('pointerdown', e => { if (open() && !inside(e)) close(false); });
  let raf; const move = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => place(true)); };
  on('scroll', move); on('resize', move);
  chrome.storage.onChanged.addListener((c, area) => { if (area === 'local' && c.on && field) { lastText = ''; update(true); } });

  // Verzenden, een ander gesprek openen of een concept laden geeft niet altijd een gebeurtenis. Daarom kijken we regelmatig.
  let beat = Date.now();
  ticker = setInterval(() => {
    if (!alive()) return stop();
    if (document.hidden) return;
    if (!field?.isConnected) { const f = composer(deepActive()); if (f !== field) { take(f); if (f) plan(); } if (!f) return; }
    if (composing) return;
    const n = len(field);
    if (n !== lastLen) { lastLen = n; if (n < 4) { clearTimeout(timer); lastText = ''; hide(); } else plan(); }
    place();
    if (Date.now() - beat > 20e3 && Date.now() - lastInput < 5 * 60e3) { beat = Date.now(); ask({ do: 'warm' }).catch(() => {}); } // houd de bibliotheek vast zolang iemand schrijft
  }, TICK);
  const first = composer(deepActive()); if (first) { take(first); plan(0); }
})();
