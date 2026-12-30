// Het zoekvak op de site heeft geen model dat kiest. Hier staat wat dat model anders zou doen:
// het hoofdwoord van de vraag vinden, er een bredere taak bij zoeken, en kandidaten op hun beschrijving wegen.
import { STOP } from './lexicon.js';
import { SPLIT } from './everyday.js';
import { stem, tokenize } from './engine.js';
import { foreign } from './segment.js';
import { norm, words } from './text.js';

const set = s => new Set(s.trim().split(/\s+/)), stems = s => new Set(s.trim().split(/\s+/).map(stem));

// Een soort ding hoort bij een bredere taak: een toernooi, reünie of benefiet is een evenement. [een van deze, en een van deze, bredere taak, hoofdwoord mag weg?]
const ORG = 'organize organise plan planning host arrange prepare throw coordinate run hold set';
const KIND = [
  ['invitation invitations invite', 'birthday party wedding dinner event daughter son guests anniversary graduation write make create design', 'event invitation wording printable', 'invitation invite'],
  ['card cards', 'christmas birthday greeting holiday sympathy condolence valentine anniversary congratulations wedding easter', 'write card message greeting', 'card message greeting'],
  ['shower', 'baby bridal wedding', 'party planning event', 'party event'],
  ['speech toast', 'maid honor honour bestman best groom bride father mother wedding', 'wedding speech toast', 'wedding speech toast'],
  ['lease rental tenancy rent', 'agreement contract', 'residential lease agreement draft tenant landlord', 'residential lease tenancy'],
  ['cancel cancellation quit stop', 'gym membership subscription', 'cancel subscription membership', 'cancel subscription'],
  ['explain understand read decode mean', 'medical doctor lab blood diagnosis hospital', 'explain medical lab results plain language', 'medical lab patient'],
  ['listing description title', 'airbnb bnb guesthouse', 'airbnb host listing optimization', 'host listing'],
  ['sell selling', 'car bike furniture couch phone used secondhand stuff clothes things garage', 'sell used item private sale listing price', 'sell used'],
  ['garage yard boot rummage flea', 'sale market', 'sell used items price declutter', 'sell used declutter'],
  ['fundraiser fundraising charity', ORG + ' event money', 'fundraising event planning', 'fundraising'],
  [ORG, 'tournament reunion fundraiser party festival gala picnic barbecue bbq conference fair celebration ceremony meetup contest competition gathering retreat offsite event workshop concert', 'event planning', 'event'],
  ['cleaning clean chore chores housework household', 'rota roster schedule chart list plan rotation planner', 'household chore schedule', 'chore clean'],
  ['back lapsed lost inactive stopped returning winback', 'customers clients buyers', 'customer reactivation win back lapsed', 'reactivation reactivate winback churn retention'],
  ['get attract find win gain bring', 'customers clients guests patients bookings', 'local marketing plan', 'marketing acquisition'],
  ['complain complaint', 'airline flight delayed company product service bank shop store landlord bill', 'complaint letter compensation', 'complaint complain compensation'],
  ['appeal dispute contest challenge object objection', 'fine ticket bill decision charge letter penalty', 'dispute appeal letter', 'appeal dispute'],
  ['terminate termination cancel end notice', 'lease tenancy rental contract subscription membership rent', 'termination notice letter', 'termination cancel notice'],
  ['slow broken fix freezing crash crashes crashing repair', 'laptop computer pc macbook', 'computer troubleshooting slow', 'computer pc laptop'],
  ['fix slow broken troubleshoot', 'wifi internet router', 'wifi troubleshooting home network', 'wifi network'],
  ['learn practice improve', 'draw drawing paint painting sketch sketching portraits', 'drawing practice beginner', 'draw paint sketch'],
  ['running run jogging', 'training plan schedule', 'running coach marathon training plan', 'run marathon'],
  ['track monthly personal my log', 'expenses expense spending', 'personal expense tracker', 'expense spend'],
  ['make build create design', 'website site webpage homepage', 'website builder small business site', 'website web'],
  ['motivation statement', 'university college master masters degree program study', 'personal statement university admission', 'personal admission motivation'],
  ['letter', 'council government municipality mayor bank school landlord neighbor neighbour authority ministry embassy', 'write formal letter official', 'letter'],
].map(([a, b, broad, head]) => [stems(a), stems(b), broad, stems(head)]);

/** Voegt de bredere taak toe die bij deze woorden hoort. labels: stammen van alles wat er gevraagd wordt. */
export function broader(labels) {
  const have = new Set(labels);
  for (const [a, b, broad, head] of KIND) if ([...a].some(x => have.has(x)) && [...b].some(x => have.has(x))) return { broad, head };
  return null;
}

// "Een strategie voor mijn prijzen": hier zegt juist het tweede deel waar het om gaat.
export const VAGUE = set('strategy idea ideas brainstorm plan planning advice tip tips question questions list schedule example guide method approach instruction instructions checklist sheet');
export const MOMENT = set('morning afternoon evening night day weekend week month year today tomorrow hour season');
const DET = set('a an the my our your his her their this that'), TURN = set('convert translate turn change export transform move');
/** Waar in de zin de bijzin begint: "een flyer | voor mijn bakkerij". -1 als er geen is. */
export function splitAt(prompt, lang) {
  const cut = SPLIT[lang]; if (!cut) return -1; const s = new Set(cut.split(' ')), w = words(prompt);
  for (let i = 1; i < w.length; i++) if (s.has(w[i].w) || (lang === 'en' && w[i].w === 'to' && DET.has(w[i + 1]?.w) && !w.some(x => TURN.has(x.w)))) return w[i].start;
  return -1;
}

// Gereedschap voor makers van software. Wie over een feestje begint, zoekt dat niet.
const DEV = /\b(apis?|sdks?|clis?|mcp|endpoints?|codebases?|repos?|repository|repositories|commits?|pull requests?|prs?|git|github|worktrees?|branch(es)?|backlog\.?m?d?|sub-?agents?|multi-agent|agent (skill|runner|config\w*)|docker|kubernetes|npm|typescript|javascript|python|react|css|sql|json|yaml|webhooks?|latex|unit tests?|tdd|lint\w*|refactor\w*|deploy\w*|runtime|schema|firmware|composio|headless|localhost|frontend|backend|stdout|regex|llm|pipelines?|deep learning|machine learning|neural|datasets?|object detection|comfyui|obsidian|telegram|lora|ffmpeg|stable diffusion)\b|\w\.(py|js|ts|tsx|toml|md|json|yaml|sh)\b|\w+\/\w+\/\w+|--\w{3,}/gi;
const TECH = set('api code coding app apps software python java javascript typescript react git github commit repo sql database server website web html css bug debug deploy docker linux script program programming excel json csv api function test tests testing model llm ai agent agents mcp plugin skill error exception regex data algorithm frontend backend framework terminal cli endpoint merge');
// Wat een skill oplevert, als dat in de naam staat en niemand erom vroeg.
const OTHER = stems('pricing price deck slides data api database visualization analyzer analysis analytics tracker monitor compliance contract audit extract extractor scraper scraping search finder lookup operations simulation simulator video image photo speech invite invitation quote history news reminder reminders score scores ranking rankings report brief briefing detector validator validation app store shop booking reservation try-on tryon calculator recognition ocr migration integration automation connector connect experiment game quiz translation refresh fleet contractor sponsor sponsorship ads advertising vendor archive bot sdk cli budget safety risk networking marketing email offer demand resignation fraud');
// Voor een ander publiek of een verzonnen wereld, zonder dat de vraag dat zei.
const FOR = stems('business enterprise corporate commercial company legal law hr nonprofit clinical teams'), WORLD = /\bd&d\b|\bdungeons\b|\brpg\b|\bminecraft\b|\broblox\b|\bfantasy\b|\banime\b/i, PROMPT = /\bprompt (instructs|guides|generates|directs|creates)\b/i;
// Taal van bedrijven die aan bedrijven verkopen. Een buurtfeest is geen beursstand.
const TRADE = /\b(b2b|webinars?|trade shows?|booths?|saas|enterprise|sales reps?|gtm|stakeholders?|practitioners?|corporate|growing business|okrs?|kpis?|l&d)\b/i;
// Namen die alleen zeggen in welke vorm de hulp komt.
const NEUTRAL = stems('plan planner planning guide coach coaching maker builder generator creator writer writing create make write build design designer organizer manager management assistant helper help expert skill pro my the a an for and of to checklist template tool prep preparation prepare best practice kit list schedule fundamentals beginner basics personal home system');
const LAND = [
  ['in', /\b(india|indian|upi|aadhaar|yojana|lakh|rupees?|bharat\w*|rajasthan|odisha|kerala|delhi|mumbai)\b|₹/i], ['zh', /\b(china|chinese|xiaohongshu|wechat|taiwan)\b/i], ['ko', /\bkorean?\b/i], ['ja', /\bjapan(ese)?\b/i], ['nz', /\bnew zealand\b/i], ['au', /\baustralian?\b/i],
  ['uk', /\b(uk|united kingdom|england|scotland|british)\b/i], ['ca', /\bcanad(a|ian)\b/i], ['us', /\bU\.?S\.?A?(?![\w-])|\b([Uu]nited [Ss]tates|[Mm]edicaid|[Mm]edicare|FMLA|FAFSA|California|Texas|Florida|New York|Seattle|Tennessee|Michigan|IRS)\b/], ['fr', /\b(france|french)\b/i], ['de', /\b(german(y)?|austrian?|swiss)\b/i], ['es', /\b(spain|spanish|mexic\w+|argentin\w+|colombia\w*|chile\w*)\b/i],
  ['pt', /\b(brazil\w*|portug\w+|lgpd)\b/i], ['it', /\bital(y|ian)\b/i], ['nl', /\b(netherlands|dutch|belgian?|belgium)\b/i], ['pl', /\b(poland|polish (?!the|and|it|your|a|text))/], ['tr', /\b(turkey|turkish)\b/i], ['ru', /\brussian?\b/i], ['ph', /\b(philippin\w+|filipino)\b/i], ['ng', /\b(nigerian?|kenyan?|south african?)\b/i], ['hu', /\bhungarian?\b/i], ['id', /\bindonesian?\b/i], ['vn', /\bvietnam\w*\b/i], ['sg', /\b(singapore\w*|malaysian?|hong kong)\b/i],
];
const IMAGE = stems('image photo picture video portrait art poster illustration drawing prompt');
const THIN = /TRIGGERS - Use when user needs help with|with structured process, quality checks, and system integration|Skill especializada para|within the declared boundaries|Expert skill for /i;
// Iemands eigen project of eigen spullen: "in the Pathway repository", "Alex's recipe manager".
const OWN = /\b(in|for|of) (the|this|our) [\w./-]+ (repo|repository|codebase|monorepo)\b|^(?!(Children|Women|Men|Today|What|Let|Here|It|There|That|User|Builder|Master|Bachelor|Beginner|Author|Parent|Reader|Teacher|Student|Customer|Client|Valentine|Mother|Father)'s)[A-Z][a-z]+'s |\bthe (owner|principal|vault)'s\b/;
// Een product dat twee keer valt, of ook in de naam staat ("Build a website on DoAny"): de skill werkt alleen daar.
const PROPER = /(?<=[a-z,(] )[A-Z][a-z]\w+/g, PLAIN = set('use when the this that word excel google markdown english create make write build plan read load help generate see also both not covers produces includes english french german spanish dutch european american christmas socratic json') ;
const tied = (name, text, asked) => { const n = new Map(); for (const w of text.match(PROPER) || []) { const l = w.toLowerCase(); if (!PLAIN.has(l) && !asked.has(stem(l))) n.set(l, (n.get(l) || 0) + 1); } return [...n].some(([w, k]) => k > 1 || name.includes(w)); };
const NOTFOR = /\b(not for|do not use|don't use|not to be used|not intended|use .{0,40} instead|(as )?distinct from)\b[^.]*/gi;
const NONLATIN = /[^\u0000-\u024f\u1e00-\u1eff\u2000-\u2bff\ufe00-\ufe0f\u{1f000}-\u{1faff}\s]/gu, LETTER = /\p{L}/gu;
const count = (s, re) => (s.match(re) || []).length;

// Wat iemand wil doen, en de woorden waaraan je ziet dat een skill dat doet.
const ACTS = [
  ['organize organise plan planning host arrange throw prepare schedule coordinate', 'plan organize organise schedule coordinate prepare arrange host itinerary checklist planner organizer preparation guide run'],
  ['write draft compose say', 'write draft compose letter writer author generate create rewrite script'],
  ['make create design build', 'create make design build generate builder generator maker creator plan write produce turn'],
  ['fix repair troubleshoot solve', 'fix repair troubleshoot diagnose solve resolve debug optimize'],
  ['learn practice teach explain understand study improve', 'learn teach practice explain coach improve understand tutor guide lesson training beginner study'],
  ['track log', 'track log record monitor tracker'],
  ['summarize summarise', 'summarize summary notes condense'],
  ['apply', 'apply application admission enroll eligibility'],
  ['check review', 'check review audit analyze examine verify explain inspect'],
  ['fill complete', 'fill complete form write file submit prepare guide draft'],
  ['reply respond', 'reply respond response draft'],
  ['calculate', 'calculate calculator determine estimate'],
].map(([q, d]) => [stems(q), stems(d)]);

// Woorden die in een alledaagse vraag iets anders zijn dan in een skill: de hoofdstad is geen kapitaal. [stam, de vraag gaat wél over geld, de skill gaat over een stad]
const DOUBLE = [['capital', /\b(rais\w*|venture|working|startups?|invest\w*|fund\w*|structure|allocation|gains?|budget\w*|expenditure|equity|debt|human|markets?)\b/i, /\b(cit(y|ies)|geograph\w*)\b/i]];

/** Bouwt een weger voor deze vraag. Geeft per skill twee factoren: fit en order, 1 is goed. */
export function judge(prompt, { lang, concepts, head, extra, also }) {
  const raw = words(prompt).map(x => x.w), asked = new Set([...raw.map(stem), ...concepts.flatMap(c => [stem(c.label || ''), ...c.terms.keys()]), ...(extra || []), ...(also || [])]);
  const tech = raw.some(w => TECH.has(w)) || concepts.some(c => TECH.has(c.label)), wants = ACTS.filter(([q]) => [...asked].some(t => q.has(t)));
  const script = count(prompt, NONLATIN) > count(prompt, LETTER) / 2, english = lang === 'en', low = norm(prompt);
  const want = head.filter(c => c.known), sum = want.reduce((a, c) => a + c.idf, 0) || 1, last = want.at(-1), alt = extra || new Set(), visual = [...asked].some(t => IMAGE.has(t));
  const rest = concepts.filter(c => c.known && !c.weak && c.task && !head.includes(c) && !MOMENT.has(c.label)), restSum = rest.reduce((a, c) => a + c.idf, 0) || 1;
  const hit = (c, s) => [...c.terms.keys()].some(t => s.has(t));
  const other = DOUBLE.filter(([t, money]) => asked.has(t) && !money.test(prompt + ' ' + concepts.map(c => c.label).join(' ')));
  const said = english ? [...new Set(raw.filter(w => w.length > 2 && !STOP.has(w)).map(stem))] : [];
  const near = raw.map(w => w.length > 2 && !STOP.has(w) && stem(w)), pairs = english ? near.slice(1).flatMap((w, i) => w && near[i] ? [` ${near[i]} ${w} `] : []) : [];
  return (s, picked = 0) => {
    const full = s.description, text = full.replace(NOTFOR, ''), nameW = tokenize(s.name.replace(/([a-z])([A-Z])/g, '$1 $2')), line = words(text).map(x => x.w), have = new Set([...nameW, ...line.filter(w => w.length > 1 && !STOP.has(w)).map(stem)]); let f = 1, soft = 1, read = 1;
    // Beschrijving in een ander schrift of een andere taal dan de vraag: de lezer kan er niets mee.
    const letters = count(full, LETTER) || 1, odd = count(full, NONLATIN) / letters > 0.25;
    if (odd && !(script && lang !== 'hi')) read = 0.55; else if (!odd && english && foreign(full)) read = 0.7;
    // Gemaakt voor een ander land.
    const land = LAND.filter(([, re]) => re.test(text)), code = s.name.match(/^([a-z]{2})-/)?.[1];
    if (land.length && land.length < 3 && !land.some(([c, re]) => c === lang || re.test(prompt))) f *= 0.65; else if (code === 'in' && lang !== 'hi' && !/^in-(app|house|depth|person)/.test(s.name)) f *= 0.65;
    if (!tech) { const n = new Set((s.name + ' ' + text).toLowerCase().match(DEV) || []).size; if (n) f *= n > 1 ? 0.6 : 0.82; }
    if (THIN.test(full)) soft *= 0.82;
    // Het hoofdwoord moet erin staan, zelf of als bredere soort.
    if (want.length && !odd) {
      const name = new Set(nameW), wider = [...alt].some(t => have.has(t)), found = english ? hit(last, have) : want.some(c => hit(c, have));
      if (!found) f *= wider ? 0.92 : 0.6;
      // Het onderwerp hoort in de naam te staan. Bij "crossword puzzle" is het zeldzaamste woord genoeg.
      const key = want.reduce((a, c) => c.idf > a.idf ? c : a, last);
      soft *= [...alt].some(t => name.has(t)) || hit(key, name) || !english && want.some(c => hit(c, name)) ? 1 : hit(last, name) ? 0.95 : want.some(c => hit(c, name)) ? 0.92 : 0.85;
      f *= 1 - 0.35 * want.reduce((a, c) => a + (hit(c, have) || (c === last && wider) ? 0 : c.idf), 0) / sum;
    }
    if (rest.length && !odd) f *= 1 - 0.25 * rest.reduce((a, c) => a + (hit(c, have) ? 0 : c.idf), 0) / restSum;      // voor wie of waarover
    // De naam belooft iets anders dan gevraagd.
    if (nameW.some(t => OTHER.has(t) && !asked.has(t))) f *= 0.78;
    soft *= 0.92 ** Math.min(3, nameW.filter(t => !asked.has(t) && !NEUTRAL.has(t) && !OTHER.has(t)).length);
    if (TRADE.test(text) && !TRADE.test(prompt)) soft *= 0.85;
    if (nameW.some(t => FOR.has(t) && !asked.has(t))) soft *= 0.86;
    if (WORLD.test(s.name + ' ' + text) && !WORLD.test(prompt) || !visual && PROMPT.test(full)) f *= 0.6;
    if (raw.some(w => w.length > 3 && !STOP.has(w) && new RegExp(`\\bnon-${w}`, 'i').test(full))) f *= 0.5;
    if (wants.length && !odd) f *= wants.some(([, d]) => nameW.some(t => d.has(t))) ? 1.08 : wants.some(([, d]) => [...have].some(t => d.has(t))) ? 1.03 : 0.7;
    if (said.length && !odd) soft *= 0.85 + 0.15 * said.filter(t => have.has(t)).length / said.length;      // ook "cheap" in "cheap flights" telt een beetje
    if (tied(s.name.toLowerCase(), text, asked)) soft *= 0.82;
    for (const [t, , city] of other) if (have.has(t) && !city.test(text)) f *= 0.4;
    // De woorden staan ook in de beschrijving naast elkaar: "crossword puzzle", "cancellation email".
    if (pairs.length && !odd) { const flat = ' ' + nameW.join(' ') + ' . ' + line.map(stem).join(' ') + ' '; soft *= 1 + 0.15 * pairs.filter(p => flat.includes(p)).length / pairs.length; }
    if (OWN.test(full)) f *= 0.7;
    // Koppelde de redactie deze skill aan precies deze taak, dan telt dat zwaarder dan wat hier geraden wordt.
    const trust = x => 1 - (1 - x) * (1 - Math.min(0.75, picked));
    return { fit: read * trust(f), order: trust(soft) };      // fit: past het bij de vraag; order: alleen wie van twee passende er voor gaat
  };
}
