// Testhost: laadt de kaart in een sandbox-iframe en praat ermee via de officiële AppBridge uit ext-apps.
// window.mount({ html, caps, context, on, openai, width }) bouwt een verse kaart; window.log houdt bij wat de kaart vroeg.
import { AppBridge, PostMessageTransport } from '@modelcontextprotocol/ext-apps/app-bridge';

// De strengste CSP uit de specificatie: geen enkele externe bron.
const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; frame-src 'none'; base-uri 'none'";
const wait = ms => new Promise(r => setTimeout(r, ms));

window.mount = async ({ html, caps, context, on = {}, openai, width = 700, autosize = true }) => {
  await window.bridge?.close().catch(() => {});
  document.querySelector('iframe')?.remove();
  const log = window.log = { messages: [], links: [], calls: [], sizes: [], states: [], errors: [] };
  const frame = document.createElement('iframe');
  frame.sandbox = 'allow-scripts';
  frame.style.cssText = `border:0;display:block;width:${width}px;height:150px`;
  const extra = openai ? `<script>window.openai=${JSON.stringify(openai)};window.openai.setWidgetState=s=>parent.postMessage({widgetState:s},'*')</script>` : '';
  frame.srcdoc = html.replace('<head>', `<head><meta http-equiv="Content-Security-Policy" content="${CSP}">${extra}`);

  const bridge = window.bridge = new AppBridge(null, { name: 'testhost', version: '1' }, caps, { hostContext: context });
  bridge.onerror = e => log.errors.push(String(e));
  // Antwoord per verzoek: 'ok', 'isError', 'throw', 'never', { late: ms } of een eigen resultaat. Weggelaten: de host kent de methode niet.
  const answer = async how => {
    if (how === 'never') return new Promise(() => {});
    if (how === 'throw') throw new Error('denied');
    if (how?.late) { await wait(how.late); return {}; }
    return how === 'isError' ? { isError: true, content: [] } : how === 'ok' ? { content: [] } : how;
  };
  if (on.message) bridge.onmessage = p => (log.messages.push(p), answer(on.message));
  if (on.link) bridge.onopenlink = p => (log.links.push(p.url), answer(on.link));
  if (on.tool) bridge.oncalltool = p => (log.calls.push(p), answer(window.toolAnswer ?? on.tool));
  if (caps.viewState) bridge.onsetviewstate = p => (log.states.push(p.state), {});
  bridge.onsizechange = p => { log.sizes.push(p); if (autosize) frame.style.height = p.height + 'px'; };
  const ready = new Promise(r => { bridge.oninitialized = () => { log.initialized = bridge.getAppCapabilities(); r(); }; });
  document.getElementById('chat').append(frame);
  await bridge.connect(new PostMessageTransport(frame.contentWindow, frame.contentWindow));
  await ready;
};
window.addEventListener('message', e => { if (e.data?.widgetState) window.log.states.push(e.data.widgetState); });
