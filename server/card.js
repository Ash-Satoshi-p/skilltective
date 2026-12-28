// Het kaartje in de chat: een MCP App (extensie io.modelcontextprotocol/ui, versie 2026-01-26).
// Eén zelfstandig HTML-document zonder externe bronnen; het praat met de chat via JSON-RPC over postMessage.
//
// Koppelen: - resources/read op CARD_URI geeft { uri: CARD_URI, mimeType: CARD_MIME, text: CARD_HTML, _meta: CARD_META }
//           - de zoektool krijgt _meta: { ui: { resourceUri: CARD_URI } }
//           - rate_skill moet voor de app bereikbaar blijven: geen ui.visibility, of een lijst waar "app" in staat
//
// Alles in structuredContent is tekst van derden. Regels daarvoor:
//   - tekst komt alleen als tekstknoop op de pagina, nooit als HTML; stuur- en bidi-tekens gaan eruit
//   - een link mag alleen naar https://github.com/
//   - het bericht namens de gebruiker bevat alleen een id zonder spaties en een naam zonder zinnen,
//     zodat een skillnaam geen opdracht in de mond van de gebruiker kan leggen
//
// Teksten: één regel per taal, velden gescheiden door |, in de volgorde van KEYS. Op {} komt de naam en het id van de skill.
// Commentaarregels en inspringing gaan er bij het laden uit (slim), zodat de kaart onder 25 KB blijft.
// Schrijf commentaar in de HTML dus altijd op een eigen regel.

export const CARD_URI = 'ui://skills/suggestion.html';
export const CARD_MIME = 'text/html;profile=mcp-app';

export const CARD_META = {
  // Eigen rand en achtergrond: hosts tekenen hun rand elk anders, en sommige negeren deze voorkeur.
  ui: { prefersBorder: false, csp: { connectDomains: [], resourceDomains: [] } },
  // ChatGPT: github.com als bekende bestemming voor "Lees de skill", en een omschrijving zodat het model de kaart niet herhaalt.
  'openai/widgetCSP': { connect_domains: [], resource_domains: [], redirect_domains: ['https://github.com'] },
  'openai/widgetDescription': 'Card that shows the best fitting skill and up to two alternatives. The user chooses with a button. Do not repeat the list in text.',
};

const slim = html => html.replace(/^\s*\/\/.*$/gm, '').replace(/^\s+/gm, '')
  .replace(/<style>[^]*<\/style>/, css => css.replace(/\s*([{}:;,])\s*/g, '$1'));

export const CARD_HTML = slim(String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>Skill</title>
<style>
:root { --bg: #fff; --text: #1b1c1e; --soft: #55585e; --line: #d9dbdf; --accent: #0b4f8a; --on: #fff; --warn: #7a4a00; }
[data-theme=dark] { --bg: #262729; --text: #f1f1f0; --soft: #b7b9be; --line: #45474b; --accent: #9cc9f2; --on: #0c1c2b; --warn: #eec07a; }
[data-host] { --bg: var(--color-background-primary); --text: var(--color-text-primary); --soft: var(--color-text-secondary, var(--text)); --line: var(--color-border-tertiary, var(--soft)); }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: transparent; }
body { color: var(--text); font: 15px/1.45 system-ui, sans-serif; -webkit-text-size-adjust: 100%; }
[hidden] { display: none !important; }
[dir=rtl] [dir=auto] { text-align: right; }
.card { background: var(--bg); border: 1px solid var(--line); border-radius: var(--border-radius-xl, 12px); padding: 16px; overflow: hidden; overflow-wrap: anywhere; }
.card.line { padding: 8px 16px; }
h2 { font-size: 18px; line-height: 1.3; font-weight: 600; }
.soft, .meta { color: var(--soft); }
.meta { font-size: 13px; margin-top: 8px; }
.warn { color: var(--warn); margin-top: 4px; }
.about { margin-top: 10px; }
.cut { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; margin-top: 12px; }
button, a { font: inherit; min-height: 44px; min-width: 44px; cursor: pointer; border-radius: var(--border-radius-md, 8px); color: var(--accent); }
button { border: 1px solid transparent; background: none; padding: 8px 16px; }
.main { background: var(--accent); color: var(--on); font-weight: 600; }
.pick { border-color: var(--accent); font-weight: 600; }
.quiet, a { padding: 8px 0; border: 0; text-decoration: none; display: inline-flex; align-items: center; text-align: start; }
.more { font-size: 13px; margin: -6px 0 -12px; }
[aria-disabled=true] { opacity: .55; cursor: default; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
p:focus { outline: none; }
.quiet:hover, a:hover { text-decoration: underline; }
ul { list-style: none; margin-top: 14px; }
li { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); }
li div { flex: 1; min-width: 0; }
li b { font-weight: 600; display: block; }
li p, li .meta { font-size: 13px; margin-top: 1px; }
.foot { border-top: 1px solid var(--line); margin-bottom: -10px; }
.notice { margin-top: 12px; border-inline-start: 3px solid var(--accent); padding-inline-start: 12px; }
.copy { display: block; font-weight: 600; user-select: all; -webkit-user-select: all; }
.url { font-size: 13px; direction: ltr; user-select: all; -webkit-user-select: all; }
.done, .done p, .stars { display: flex; flex-wrap: wrap; align-items: center; gap: 0 8px; }
.done { justify-content: space-between; }
.done p { min-height: 44px; flex-wrap: nowrap; }
.stars { gap: 0; margin-inline: -10px; }
.stars button { padding: 0; font-size: 24px; line-height: 1; }
.tick { color: var(--accent); font-weight: 600; }
.wait i { display: block; height: 12px; margin: 6px 0; width: 40%; border-radius: 6px; background: var(--line); }
.wait i + i { width: 75%; }
.sr { position: absolute; top: 0; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@media (max-width: 420px) { .main { width: 100%; } .pick { padding: 8px 12px; } }
</style>
</head>
<body>
<main id="main"><div id="app"></div><p id="live" class="sr" role="status"></p></main>
<script>
(() => {
'use strict';
const KEYS = 'use|pick|fits|skip|read|more|official|unrated|unchecked|text|files|code|note|remote-exec|destructive|secrets|msg|chosen|manual|rate|saved|failed|none'.split('|');
const TEXT = {
nl: 'Gebruik deze skill|Gebruik|Past op|Zonder skill verder|Lees de skill|Meer|officieel|nog niet beoordeeld|niet nagekeken|werkt in elke chat|met extra bestanden|voert code uit|Let op:|downloadt en draait code van internet|kan bestanden wissen|vraagt om geheime sleutels|Gebruik de skill {} voor deze taak.|Gekozen|Niet verstuurd? Zet dit zelf in de chat:|Beoordeel achteraf:|Opgeslagen, bedankt.|Niet opgeslagen. Probeer het opnieuw.|Geen duidelijk passende skill gevonden.',
en: 'Use this skill|Use|Matches|Continue without a skill|Read the skill|More|official|not rated yet|not reviewed|works in any chat|with extra files|runs code|Note:|downloads and runs code from the internet|can delete files|asks for secret keys|Use the skill {} for this task.|Chosen|Not sent? Put this in the chat yourself:|Rate it afterwards:|Saved, thanks.|Not saved. Please try again.|No clearly fitting skill found.',
de: 'Diesen Skill verwenden|Verwenden|Passt zu|Ohne Skill weiter|Skill lesen|Mehr|offiziell|noch nicht bewertet|nicht geprüft|funktioniert in jedem Chat|mit zusätzlichen Dateien|führt Code aus|Achtung:|lädt Code aus dem Internet und führt ihn aus|kann Dateien löschen|fragt nach geheimen Schlüsseln|Verwende den Skill {} für diese Aufgabe.|Gewählt|Nicht gesendet? Schreib das in den Chat:|Danach bewerten:|Gespeichert, danke.|Nicht gespeichert. Bitte erneut versuchen.|Kein eindeutig passender Skill gefunden.',
fr: 'Utiliser ce skill|Utiliser|Correspond à |Continuer sans skill|Lire le skill|Plus|officiel|pas encore noté|non vérifié|fonctionne dans tout chat|avec fichiers en plus|exécute du code|Attention :|télécharge et exécute du code d’Internet|peut supprimer des fichiers|demande des clés secrètes|Utilise le skill {} pour cette tâche.|Choisi |Pas envoyé ? Écrivez ceci dans le chat :|À noter ensuite :|Enregistré, merci.|Non enregistré. Réessayez.|Aucun skill clairement adapté trouvé.',
es: 'Usar esta skill|Usar|Coincide con|Continuar sin skill|Leer la skill|Más|oficial|aún sin valorar|sin revisar|funciona en cualquier chat|con archivos adicionales|ejecuta código|Atención:|descarga y ejecuta código de internet|puede borrar archivos|pide claves secretas|Usa la skill {} para esta tarea.|Elegida|¿No se envió? Escribe esto en el chat:|Valórala después:|Guardado, gracias.|No se guardó. Inténtalo de nuevo.|No se encontró una skill claramente adecuada.',
it: 'Usa questa skill|Usa|Adatta per|Continua senza skill|Leggi la skill|Altro|ufficiale|non ancora valutata|non controllata|funziona in ogni chat|con file aggiuntivi|esegue codice|Attenzione:|scarica ed esegue codice da internet|può eliminare file|chiede chiavi segrete|Usa la skill {} per questa attività.|Scelta|Non inviato? Scrivi questo nella chat:|Valutala dopo:|Salvato, grazie.|Non salvato. Riprova.|Nessuna skill chiaramente adatta trovata.',
pt: 'Usar esta skill|Usar|Corresponde a|Continuar sem skill|Ler a skill|Mais|oficial|ainda sem avaliação|não verificada|funciona em qualquer chat|com arquivos extras|executa código|Atenção:|baixa e executa código da internet|pode apagar arquivos|pede chaves secretas|Use a skill {} para esta tarefa.|Escolhida|Não foi enviado? Escreva isto no chat:|Avalie depois:|Salvo, obrigado.|Não foi salvo. Tente novamente.|Nenhuma skill claramente adequada encontrada.',
pl: 'Użyj tego skilla|Użyj|Pasuje do|Kontynuuj bez skilla|Przeczytaj skill|Więcej|oficjalny|jeszcze bez ocen|niesprawdzony|działa w każdym czacie|z dodatkowymi plikami|uruchamia kod|Uwaga:|pobiera i uruchamia kod z internetu|może usuwać pliki|prosi o tajne klucze|Użyj skilla {} do tego zadania.|Wybrano|Nie wysłano? Wpisz to na czacie:|Oceń później:|Zapisano, dziękujemy.|Nie zapisano. Spróbuj ponownie.|Nie znaleziono wyraźnie pasującego skilla.',
tr: 'Bu skill’i kullan|Kullan|Eşleşen|Skill olmadan devam et|Skill’i oku|Daha fazla|resmî|henüz puanlanmadı|incelenmedi|her sohbette çalışır|ek dosyalar içerir|kod çalıştırır|Dikkat:|internetten kod indirip çalıştırır|dosyaları silebilir|gizli anahtar ister|Bu görev için {} skill’ini kullan.|Seçilen|Gönderilmedi mi? Bunu sohbete yaz:|Sonra puanla:|Kaydedildi, teşekkürler.|Kaydedilmedi. Tekrar dene.|Açıkça uygun bir skill bulunamadı.',
sv: 'Använd denna skill|Använd|Passar för|Fortsätt utan skill|Läs skillen|Mer|officiell|inte betygsatt än|inte granskad|fungerar i alla chattar|med extra filer|kör kod|Obs:|hämtar och kör kod från internet|kan radera filer|ber om hemliga nycklar|Använd skillen {} för den här uppgiften.|Vald|Inte skickat? Skriv detta i chatten:|Betygsätt efteråt:|Sparat, tack.|Inte sparat. Försök igen.|Ingen tydligt passande skill hittades.',
da: 'Brug denne skill|Brug|Passer til|Fortsæt uden skill|Læs skillen|Mere|officiel|endnu ikke bedømt|ikke gennemgået|virker i alle chats|med ekstra filer|kører kode|Bemærk:|henter og kører kode fra internettet|kan slette filer|beder om hemmelige nøgler|Brug skillen {} til denne opgave.|Valgt|Ikke sendt? Skriv dette i chatten:|Bedøm bagefter:|Gemt, tak.|Ikke gemt. Prøv igen.|Ingen tydeligt passende skill fundet.',
nb: 'Bruk denne skillen|Bruk|Passer til|Fortsett uten skill|Les skillen|Mer|offisiell|ikke vurdert ennå|ikke gjennomgått|virker i alle chatter|med ekstra filer|kjører kode|Merk:|henter og kjører kode fra internett|kan slette filer|ber om hemmelige nøkler|Bruk skillen {} til denne oppgaven.|Valgt|Ikke sendt? Skriv dette i chatten:|Vurder etterpå:|Lagret, takk.|Ikke lagret. Prøv igjen.|Fant ingen tydelig passende skill.',
ro: 'Folosește acest skill|Folosește|Potrivit pentru|Continuă fără skill|Citește skillul|Mai mult|oficial|încă neevaluat|neverificat|funcționează în orice chat|cu fișiere suplimentare|rulează cod|Atenție:|descarcă și rulează cod de pe internet|poate șterge fișiere|cere chei secrete|Folosește skillul {} pentru această sarcină.|Ales|Netrimis? Scrie asta în chat:|Evaluează după aceea:|Salvat, mulțumim.|Nu s-a salvat. Încearcă din nou.|Nu s-a găsit un skill clar potrivit.',
id: 'Gunakan skill ini|Gunakan|Cocok untuk|Lanjut tanpa skill|Baca skill|Selengkapnya|resmi|belum dinilai|belum diperiksa|berfungsi di semua chat|dengan file tambahan|menjalankan kode|Perhatian:|mengunduh dan menjalankan kode dari internet|dapat menghapus file|meminta kunci rahasia|Gunakan skill {} untuk tugas ini.|Dipilih|Tidak terkirim? Tulis ini di chat:|Beri nilai nanti:|Tersimpan, terima kasih.|Tidak tersimpan. Coba lagi.|Tidak ditemukan skill yang jelas cocok.',
ru: 'Использовать этот навык|Выбрать|Подходит для|Продолжить без навыка|Прочитать навык|Ещё|официальный|пока без оценок|не проверен|работает в любом чате|с доп. файлами|запускает код|Внимание:|скачивает и запускает код из интернета|может удалять файлы|запрашивает секретные ключи|Используй навык {} для этой задачи.|Выбрано|Не отправилось? Напишите это в чат:|Оцените потом:|Сохранено, спасибо.|Не сохранено. Попробуйте ещё раз.|Явно подходящий навык не найден.',
uk: 'Використати цю навичку|Вибрати|Підходить для|Продовжити без навички|Прочитати навичку|Більше|офіційна|ще без оцінок|не перевірена|працює в будь-якому чаті|з дод. файлами|запускає код|Увага:|завантажує й запускає код з інтернету|може видаляти файли|просить секретні ключі|Використай навичку {} для цього завдання.|Вибрано|Не надіслано? Напишіть це в чат:|Оцініть потім:|Збережено, дякуємо.|Не збережено. Спробуйте ще раз.|Навички, що явно підходить, не знайдено.',
ar: 'استخدم هذه المهارة|استخدم|تناسب|المتابعة بدون مهارة|اقرأ المهارة|المزيد|رسمية|لم تُقيَّم بعد|لم تُراجَع|تعمل في أي محادثة|مع ملفات إضافية|تشغّل شيفرة|تنبيه:|تنزّل شيفرة من الإنترنت وتشغّلها|قد تحذف ملفات|تطلب مفاتيح سرية|استخدم المهارة {} لهذه المهمة.|تم اختيار|لم تُرسل؟ اكتب هذا في المحادثة:|قيّمها لاحقًا:|تم الحفظ، شكرًا.|لم يتم الحفظ. حاول مرة أخرى.|لم يُعثر على مهارة مناسبة بوضوح.',
zh: '使用此技能|使用|匹配|不使用技能，继续|阅读技能|更多|官方|暂无评分|未经审核|适用于任何聊天|附带额外文件|会运行代码|注意：|会从网上下载并运行代码|可能删除文件|会索要密钥|请使用技能 {} 完成此任务。|已选择|没有发送？请在聊天中输入：|用后评分：|已保存，谢谢。|未保存，请重试。|没有找到明显合适的技能。',
ja: 'このスキルを使う|使う|一致|スキルなしで続ける|スキルを読む|もっと見る|公式|まだ評価なし|未確認|どのチャットでも使用可|追加ファイルあり|コードを実行|注意：|ネットのコードを取得して実行します|ファイルを削除することがあります|秘密キーを求めます|このタスクにはスキル {} を使ってください。|選択済み|未送信の場合はチャットに入力：|使用後に評価：|保存しました。|保存できませんでした。もう一度お試しください。|明らかに合うスキルは見つかりませんでした。',
ko: '이 스킬 사용|사용|일치|스킬 없이 계속|스킬 읽기|더 보기|공식|아직 평가 없음|검토되지 않음|모든 채팅에서 작동|추가 파일 포함|코드 실행|주의:|인터넷의 코드를 내려받아 실행합니다|파일을 삭제할 수 있습니다|비밀 키를 요구합니다|이 작업에 스킬 {} 을(를) 사용해 주세요.|선택함|전송되지 않았나요? 채팅에 입력하세요:|사용 후 평가:|저장되었습니다. 감사합니다.|저장하지 못했습니다. 다시 시도하세요.|뚜렷하게 맞는 스킬을 찾지 못했습니다.',
hi: 'यह स्किल इस्तेमाल करें|चुनें|मेल|बिना स्किल जारी रखें|स्किल पढ़ें|और दिखाएँ|आधिकारिक|अभी रेटिंग नहीं|जाँची नहीं गई|हर चैट में चलती है|अतिरिक्त फ़ाइलों के साथ|कोड चलाती है|ध्यान दें:|इंटरनेट से कोड लाकर चलाती है|फ़ाइलें मिटा सकती है|गुप्त कुंजी माँगती है|इस काम के लिए स्किल {} इस्तेमाल करो।|चुना गया|नहीं भेजा गया? इसे चैट में लिखें:|बाद में रेटिंग दें:|सहेजा गया, धन्यवाद।|नहीं सहेजा गया। फिर कोशिश करें।|साफ़ तौर पर मेल खाती स्किल नहीं मिली।'
};
const root = document.documentElement, $ = id => document.getElementById(id);

// Wat de chat over zichzelf vertelt.
let host = {}, caps = {}, ready = false;
// phase: wait, options, none, chosen of skipped. manual: de tekst die de gebruiker zelf kan plakken als versturen niet lukte.
let phase = 'wait', asked, skills = [], chosen = null;
let canRate = true, open = false, busy = false, manual = '', showUrl = false, stars = 0, rating = false, rated = '';

// ---- JSON-RPC met de chat ----
let nextId = 1;
const pending = {};
const post = m => window.parent.postMessage({ jsonrpc: '2.0', ...m }, '*');
const request = (method, params) => new Promise((ok, no) => { pending[nextId] = { ok, no }; post({ id: nextId++, method, params }); });

window.addEventListener('message', e => {
  const m = e.data, name = m?.method?.replace('ui/notifications/', '');
  if (e.source !== window.parent || !m || m.jsonrpc !== '2.0') return;
  if (!m.method) {
    const p = pending[m.id];
    delete pending[m.id];
    if (p) m.error ? p.no() : p.ok(m.result || {});
  } else if (m.id !== undefined) {
    post(/^(ping|ui.resource-teardown)$/.test(name) ? { id: m.id, result: {} } : { id: m.id, error: { code: -32601, message: 'Method not found' } });
  }
  // tool-input en tool-input-partial doen niets: de kaart wacht op het hele resultaat.
  else if (name === 'tool-result') onResult(m.params || {});
  else if (name === 'tool-cancelled') giveUp();
  else if (name === 'host-context-changed') {
    const before = lang();
    onContext(m.params);
    if (lang() !== before) render();
  }
});

function onContext(changed) {
  Object.assign(host, changed);
  const theme = host.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = root.style.colorScheme = theme;
  const vars = host.styles?.variables || {};
  for (const k in vars) if (k.startsWith('--') && vars[k]) root.style.setProperty(k, vars[k]);
  // Kleuren van de chat alleen als achtergrond en tekst er allebei zijn; anders kan tekst onleesbaar worden.
  root.toggleAttribute('data-host', !!(vars['--color-background-primary'] && vars['--color-text-primary']));
  const safe = host.safeAreaInsets || {}, max = host.containerDimensions?.maxWidth;
  $('main').style.padding = ['top', 'right', 'bottom', 'left'].map(s => (+safe[s] || 0) + 'px').join(' ');
  $('main').style.maxWidth = max ? max + 'px' : '';
  size();
}

function onResult(r) {
  // Sommige chats sturen het resultaat nog eens; een gemaakte keuze blijft staan.
  if (chosen || phase === 'skipped') return;
  const d = r.structuredContent; canRate = d?.can_rate !== false;
  asked = d?.language;
  skills = !r.isError && d?.confident === true && Array.isArray(d.skills) ? d.skills.map(parse).filter(Boolean).slice(0, 3) : [];
  phase = skills.length ? 'options' : 'none';
  restore();
  render();
}
const giveUp = () => { if (phase === 'wait') { phase = 'none'; render(); } };

// ---- tekst van derden schoonmaken ----
function clean(v, max) {
  if (typeof v !== 'string') return '';
  const s = [...v.replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff\s]+/g, ' ').trim()];
  return s.length > max ? s.slice(0, max).join('') + '…' : s.join('');
}
const github = v => /^https:\/\/github\.com\/[^\s\\<>"]+$/.test(v) && v;
function parse(s) {
  if (typeof s?.id !== 'string' || !/^[\p{L}\p{M}\p{N}_.@\/:+~-]{1,200}$/u.test(s.id)) return;
  const list = x => (Array.isArray(x) ? x : []).map(w => clean(w, 40)).filter(Boolean).slice(0, 4), r = s.rating;
  return {
    ...s, name: clean(s.name, 80) || s.id, maker: clean(s.maker, 60), about: clean(s.description, 1500), url: github(s.url), page: /^https:\/\/www\.skilltective\.com\/s\/[^\s\\<>"\/]+$/.test(s.page) && s.page,
    why: list(s.matched_on), reason: clean(s.reason, 220), warnings: list(s.warnings), rating: r?.average > 0 && r.average <= 5 && r.votes > 0 && r
  };
}
// De naam in een bericht van de gebruiker: letters, cijfers en . _ - ; geen spaties, dus geen zinnen.
const slug = name => name.replace(/[^\p{L}\p{M}\p{N}._-]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 64);

// ---- taal ----
function lang() {
  for (const v of [asked, host.locale]) {
    const l = String(v).toLowerCase().split(/[-_]/)[0].replace(/^(no|nn)$/, 'nb');
    if (Object.hasOwn(TEXT, l)) return l;
  }
  return 'en';
}
const t = key => TEXT[lang()].split('|')[KEYS.indexOf(key)] || key;
const number = (n, o = { maximumFractionDigits: 1 }) => new Intl.NumberFormat(lang(), o).format(n);

// ---- opbouw ----
// append met een string maakt een tekstknoop, nooit HTML.
function el(tag, props, ...children) {
  const e = document.createElement(tag);
  for (const k in props) k === 'click' ? e.addEventListener(k, props[k]) : props[k] !== undefined && e.setAttribute(k, props[k]);
  e.append(...children.flat().filter(Boolean));
  return e;
}
const button = (key, cls, label, click, more) => el('button', { type: 'button', class: cls, 'data-k': key, 'aria-disabled': busy || undefined, click, ...more }, label);
// bdi: tekst van derden houdt zijn eigen schrijfrichting en verschuift de rest van de regel niet.
const label = (key, value) => [t(key) + ': ', el('bdi', {}, value)];
const fits = s => s.reason ? el('p', { class: 'soft' }, s.reason) : s.why[0] && el('p', { class: 'soft' }, label('fits', s.why.join(lang() === 'ar' ? '، ' : ', ')));
function facts(s, full) {
  const parts = [
    full && s.maker && [el('bdi', {}, s.maker), s.official_vendor === true && ' (' + t('official') + ')'],
    s.rating ? '★\u00a0' + number(s.rating.average) + '\u00a0(' + number(s.rating.votes) + ')' : t('unrated'),
    s.github_stars > 0 && 'GitHub\u00a0★\u00a0' + number(s.github_stars, { notation: 'compact' }),
    s.checked !== true && t('unchecked'),
    (full ? ['text', 'files', 'code'] : ['files', 'code']).includes(s.needs) && t(s.needs)
  ].filter(Boolean);
  return [el('p', { class: 'meta' }, parts.flatMap((p, i) => [i && ' · ', p].flat())),
    s.warnings[0] && el('p', { class: 'meta warn' }, t('note') + ' ' + s.warnings.map(t).join(' · '))];
}
function options() {
  const [best, ...rest] = skills;
  return el('div', { class: 'card' },
    el('h2', { dir: 'auto' }, best.name), fits(best),
    best.about && el('p', { id: 'about', dir: 'auto', class: open ? 'about' : 'about cut', tabindex: -1, 'data-k': open ? 'more' : '' }, best.about),
    !open && best.about && button('more', 'quiet more', t('more'), () => { open = true; render(); }, { id: 'more', 'aria-expanded': false, 'aria-disabled': undefined }),
    facts(best, true),
    el('div', { class: 'actions' }, best.page ? caps.openLinks && !showUrl ? button('use', 'main', t('read'), () => openLink(best.page)) : el('span', { class: 'url soft', tabindex: -1, 'data-k': 'use' }, best.page) : button('use', 'main', t('use'), () => choose(best)),
      !best.page && best.url && (caps.openLinks && !showUrl
        ? el('a', { href: best.url, target: '_blank', rel: 'noopener', 'data-k': 'read', click: e => { e.preventDefault(); openLink(best.url); } }, t('read'))
        : el('span', { class: 'url soft', tabindex: -1, 'data-k': 'read' }, best.url))),
    manual && el('div', { class: 'notice' }, t('manual'), el('span', { class: 'copy', dir: 'auto' }, manual)),
    rest[0] && el('ul', {}, rest.map(s => el('li', {},
      el('div', {}, el('b', { dir: 'auto' }, s.name), fits(s), facts(s)),
      s.page ? caps.openLinks && !showUrl && button('pick' + s.id, 'pick', t('read'), () => openLink(s.page), { 'aria-label': t('read') + ': ' + s.name })
        : button('pick' + s.id, 'pick', t('pick'), () => choose(s), { 'aria-label': t('pick') + ': ' + s.name })))),
    !best.page && el('div', { class: rest[0] && 'foot' }, button('skip', 'quiet soft', t('skip'), () => send(t('skip'), () => { phase = 'skipped'; }))));
}
function done() {
  return el('div', { class: 'card line' },
    el('div', { class: 'done' },
      el('p', { tabindex: -1, 'data-k': 'done' }, el('span', { class: 'tick', 'aria-hidden': true }, '✓'), el('span', {}, chosen ? label('chosen', chosen.name) : t('skip'))),
      chosen && caps.serverTools && canRate && el('div', { class: 'done soft' }, t('rate'),
        el('div', { class: 'stars', role: 'group', 'aria-label': t('rate') }, [1, 2, 3, 4, 5].map(n =>
          button('star' + n, '', n <= stars ? '★' : '☆', () => rate(n),
            { 'aria-label': n + '/5', 'aria-pressed': n === stars, 'aria-disabled': rating || undefined }))))),
    rated && el('p', { class: rated === 'failed' ? 'meta warn' : 'meta' }, t(rated)));
}
function render() {
  const had = document.activeElement.dataset.k;
  root.lang = lang();
  root.dir = lang() === 'ar' ? 'rtl' : 'ltr';
  $('app').setAttribute('aria-busy', phase === 'wait');
  $('app').replaceChildren(
    phase === 'options' ? options() : phase === 'wait' ? el('div', { class: 'card wait' }, el('i'), el('i'))
    : phase === 'none' ? el('p', { class: 'card line soft' }, t('none')) : done());
  // De toetsenbordfocus blijft waar hij was, of gaat naar de bevestiging.
  if (had) ([...document.querySelectorAll('[data-k]')].find(x => x.dataset.k === had) || $('app').querySelector('[data-k=done]'))?.focus({ preventScroll: true });
  size();
}
const say = s => { $('live').textContent = s; };

// Meldt de hoogte aan de chat; toont "Meer tonen" alleen als er tekst is weggevallen.
let sent = '';
function size() {
  if ($('more')) $('more').hidden = $('about').scrollHeight <= $('about').clientHeight + 1;
  if (!ready) return;
  const box = host.containerDimensions || {}, height = Math.ceil($('main').getBoundingClientRect().height);
  const width = box.maxWidth && !box.width ? Math.min(box.maxWidth, 768) : innerWidth;
  if (sent !== (sent = width + 'x' + height)) post({ method: 'ui/notifications/size-changed', params: { width, height } });
}

// ---- acties ----
const choose = s => send(t('msg').replace('{}', (slug(s.name) || slug(s.id)) + ' (id: ' + s.id + ')'), () => { chosen = s; phase = 'chosen'; });
// Stuurt een bericht namens de gebruiker. Lukt dat niet, of vraagt de chat eerst om toestemming, dan staat de tekst
// er om zelf te plakken en blijven de knoppen werken. Een laat akkoord telt alsnog.
function send(text, then) {
  if (busy) return;
  const end = message => { clearTimeout(timer); busy = false; manual = message; render(); say(message && t('manual') + ' ' + message); };
  const fail = () => end(text), timer = setTimeout(fail, caps.message ? 10000 : 4000);
  busy = true; manual = ''; render();
  request('ui/message', { role: 'user', content: [{ type: 'text', text }] }).then(r => { if (r.isError) return fail(); then(); end(''); save(); }, fail);
}
function openLink(url) {
  const fail = () => { showUrl = true; render(); };
  request('ui/open-link', { url }).then(r => r.isError && fail(), fail);
}
function rate(n) {
  if (rating) return;
  const old = stars, end = (key, value) => { clearTimeout(timer); rating = false; stars = value; rated = key; render(); say(t(key)); };
  const fail = () => end('failed', old), timer = setTimeout(fail, 60000);
  rating = true; stars = n; rated = ''; render();
  request('tools/call', { name: 'rate_skill', arguments: { id: chosen.id, stars: n } }).then(r => { if (r.isError) return fail(); end('saved', n); save(); }, fail);
}

// ---- keuze onthouden als de chat de kaart opnieuw opbouwt, alleen waar de chat dat kan ----
function save() {
  const state = { chosen: chosen ? chosen.id : '', stars };
  if (caps.viewState) request('ui/set-view-state', { state }).catch(() => {});
  else window.openai?.setWidgetState?.(state);
}
function restore() {
  const state = host.viewState || window.openai?.widgetState;
  if (typeof state?.chosen !== 'string') return;
  chosen = skills.find(s => s.id === state.chosen);
  if (chosen) { phase = 'chosen'; stars = +state.stars || 0; } else if (!state.chosen) phase = 'skipped';
}

// ---- start ----
// ChatGPT stuurt het resultaat na verversen niet altijd opnieuw, maar heeft het wel klaarstaan.
function start(r) {
  caps = r?.hostCapabilities || {};
  ready = true;
  onContext(r?.hostContext);
  post({ method: 'ui/notifications/initialized' });
  const out = window.openai?.toolOutput;
  if (out && phase === 'wait') onResult({ structuredContent: out }); else render();
}
onContext();
render();
new ResizeObserver(size).observe($('main'));
matchMedia('(prefers-color-scheme: dark)').onchange = () => onContext();
// Niet elke chat meldt een afgebroken zoekactie.
setTimeout(giveUp, 60000);
request('ui/initialize', {
  protocolVersion: '2026-01-26', appInfo: { name: 'skilltective', version: '1.0.0' }, appCapabilities: { availableDisplayModes: ['inline'] }
}).then(start, () => start());
})();
</script>
</body>
</html>
`);
