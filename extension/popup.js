const $ = id => document.getElementById(id), t = chrome.i18n.getMessage, say = (...a) => { $('msg').textContent = t(...a); };
document.documentElement.lang = t('@@ui_locale').replace('_', '-');
for (const n of document.querySelectorAll('[data-t]')) n.textContent = t(n.dataset.t);
chrome.storage.local.get({ on: true, server: '' }).then(s => { $('on').checked = s.on; $('server').value = s.server; });
$('on').onchange = () => chrome.storage.local.set({ on: $('on').checked });
$('f').onsubmit = async e => {
  e.preventDefault();
  const v = $('server').value.trim().replace(/\/+$/, '');
  if (!v) { await chrome.storage.local.set({ server: '' }); return say('pop_local'); }
  let u; try { u = new URL(v); } catch { return say('pop_bad'); }
  if (u.protocol !== 'https:' && !(u.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(u.hostname))) return say('pop_https');
  if (!await chrome.permissions.request({ origins: [`${u.protocol}//${u.hostname}/*`] })) return say('pop_denied');
  try { const h = await (await fetch(v + '/health', { signal: AbortSignal.timeout(8000) })).json(); if (!h.ok) throw 0; await chrome.storage.local.set({ server: v }); say('pop_connected', String(h.skills)); }
  catch { say('pop_none'); }
};
