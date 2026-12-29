// Omgaan met tekst en paden van derden. Zonder afhankelijkheden, voor server, extensie en Claude-skill.

// Onzichtbare tekens waarmee iemand opdrachten kan verstoppen of tekst kan omdraaien: Unicode-tags, bidi-sturing, stuurtekens.
export const safeText = s => String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2060-\u2069\ufeff\u{e0000}-\u{e007f}]/gu, '');

// Een sluitteken in de tekst zelf mag de tekst niet afsluiten, ook niet als </SKILL> of </skill >.
export const fence = s => safeText(s).replace(/<(\s*\/\s*skill)/gi, '<\\$1');

// Naam en beschrijving in een lijst voor een taalmodel: ze mogen geen id, sterren, "checked" of nieuwe regel nabootsen.
export const label = s => safeText(s).replace(/[()\s]+/g, ' ').trim();
export const quote = (s, max = 380) => `"${safeText(s).slice(0, max).replace(/\s+/g, ' ').replaceAll('"', "'")}"`;

// Stuk van een GitHub-adres. ".." zou anders naar de repo van iemand anders leiden terwijl de naam van de maker blijft staan.
export const safePath = p => String(p).split('/').filter(x => x && x !== '.' && x !== '..').map(x => encodeURIComponent(x.toWellFormed ? x.toWellFormed() : x.replace(/\p{Cs}/gu, '\ufffd'))).join('/');

// Een tak die geen tak is (vaste versie of pull request) kan van iedereen zijn, ook onder de naam van een bekende maker.
export const safeRef = ref => /^([0-9a-f]{7,64}|refs|pull)(\/|$)/i.test(ref) ? 'HEAD' : ref;

// Leest hooguit max bytes, zodat een enorm bestand het geheugen niet vult.
export async function readSome(body, max) {
  if (!body) return { text: '', cut: false };
  const r = body.getReader(), dec = new TextDecoder(); let text = '', n = 0;
  for (;;) {
    const { done, value } = await r.read(); if (done) return { text: text + dec.decode(), cut: false };
    if (n + value.length > max) { r.cancel().catch(() => {}); return { text: text + dec.decode(value.subarray(0, max - n)), cut: true }; }
    n += value.length; text += dec.decode(value, { stream: true });
  }
}

// Skills om in te breken bij anderen (wachtwoorden kraken, inloggegevens stelen, malware, phishing maken) stellen we niet voor en laden we niet.
// Verdedigen, herkennen, onderzoeken en eigen code nakijken blijven wel.
const OFF_REPO = /offensive|red-?team|hack-?skills|sploit|malskill|\/pwn$|heckit|bughunter|bug-?bounty|cyberstrike|decepticon|\/secskills|claude-red$|pentest|mitre-attack-agent|agentarsenal/i;
const OFF_TEXT = /\b(password[\s-](attacks?|spray\w*)|pentest\w*|crack(s|ing|ed)?[\s-]+(\w+\s+){0,2}(passwords?|hash(es)?|wi-?fi|wpa2?)|(password|hash|wpa2?|wi-?fi)[\s-]crack(ing|er|s)?|hashcat|john the ripper|mimikatz|lazagne|(steal|harvest|dump|extract)(s|ing)? (\w+\s+){0,3}(credentials?|cookies|session tokens|password hashes)|credential[\s-](dump|harvest|steal|theft|stuffing|access)\w*|keylogg\w*|reverse[\s-]shells?|bind shells?|c2 (server|framework|beacon|infrastructure|implant)|command[\s-]and[\s-]control|(phishing|spear-?phishing|smishing|vishing) (email|page|kit|site|campaign|payload|lure|simulation)s?|(create|craft|generate|build|develop|write)(s|ing)? (\w+\s+){0,3}(malware|ransomware|shellcode|exploits?|payloads? (for|to) (exploit|bypass|evad))|(evade|bypass)(s|ing)? (\w+\s+){0,2}(edr|antivirus|av|defender|amsi|waf|detection)|lateral movement|privilege[\s-]escalation|golden ticket|kerberoast\w*|pass[\s-]the[\s-]hash|post[\s-]exploitation|metasploit|sqlmap|cobalt strike|brute[\s-]forc\w+ (\w+\s+){0,2}(logins?|passwords?|credentials|ssh|accounts?))\b/i;
const DEFEND = /\b(detect\w*|defen[ds]\w*|prevent\w*|protect\w*|mitigat\w*|harden\w*|investigat\w*|respon(d|se|ding)|triage|analy[sz]\w+|hunt\w*|monitor\w*|awareness|audit\w*|review\w*|forensic\w*|remediat\w*|secure|securing|block(s|ing)?|recogni[sz]\w*|avoid\w*|compliance|legal|law|contracts?)\b/i;
// Namen die zelf al zeggen dat het om inbreken gaat. Hier helpt een net woord in de beschrijving niet, alleen in de naam.
const OFF_NAME = /^offensive (?!document|line|play|language|content|coord|tactic|strateg)|^payloads (?!cms)\w|\bpenetration test\w*|\bpentest\w*|^hack(ing)? .*\b(bypass|inject\w*|exploit\w*|rce|ssrf|xss|sqli|takeover|smuggling|attack\w*|password|wi ?fi|account)\b|\bexploit(ing|s|ation)?\b|\b(deauth\w*|evil twin|keygen|waf bypass|wi ?fi (attack\w*|hack\w*|wireless|killer|jammer)|jammer)\b|\b(apps?|software|pe|re|licen[cs]e|drm|wi ?fi|wpa2?|password|hash) crack(ing|er)?\b|\b(sliver|mythic|havoc|covenant) c2\b|\bc2 redirector\b|\bred team (recon|phish\w*|infra\w*|op(s|erations?)|exercise|attack\w*|engagement)|\bgophish\b|\b(auth\w*|mfa|2fa|edr|av|amsi|drm|paywall|licen[cs]e) bypass\b|\bbypass (auth\w*|mfa|2fa|edr|av|amsi|drm|paywalls?|licen[cs]\w+)\b|jailbreak (attack|pair)|easyjailbreak/i;
const HACKING = /vulnerab|attack|\bcve\b|inject|binar|shell|privilege|hack|authori[sz]|bypass|adversar|pentest|penetration|security|漏洞|渗透|攻击/i;
const FINE_NAME = /\bexplor\w+ (\w+ )?exploit|\bexploit\w* (\w+ )?explor/i;
const OFF_MORE = /\b(deauthentication attack\w*|evil[\s-]twin|crack(s|ing)? (\w+\s+){0,2}(apps?|software|licen[cs]\w+)|bypass(es|ing)? (\w+\s+){0,2}(licens\w+|paywalls?|drm|trial limits?)|attack methodology)\b/i;
export const attack = (name, text, repo = '') => {
  if (OFF_REPO.test(repo)) return true; const n = String(name).replace(/[-_]+/g, ' '), t = String(text);
  // "Exploitation" is in het Frans gewoon beheer: dan moet de beschrijving het over beveiliging hebben.
  if (OFF_TEXT.test(n) || OFF_NAME.test(n) && !FINE_NAME.test(n) && (!/exploit/i.test(n) || HACKING.test(t))) return !DEFEND.test(n);
  return (OFF_TEXT.test(t) || OFF_MORE.test(t)) && !DEFEND.test(n + ' ' + t);
};

// Een vraag die zelf om inbreken, afluisteren of kwaadaardige software vraagt, krijgt geen skill. Wie zich wil beschermen wel.
const THING = "wi-?fi|passwords?|passcodes?|accounts?|instagram|facebook|snapchat|tiktok|whatsapp|gmail|phones?|iphones?|e-?mails?|computers?|laptops?|networks?|routers?|webcams?|servers?|databases?", GAP = "\\s+([\\w'\u2019]+\\s+){0,4}";
const ASKS_HARM = new RegExp(`\\b(hack(ing)?( into)?|crack(ing)?|bypass(ing)?|steal(ing)?|hijack(ing)?|brute[\\s-]?forc\\w+)${GAP}(${THING}|licen[cs]es?|paywalls?|drm|software|apps?|websites?|identit(y|ies)|data)\\b|\\b(break(ing)? into|spy(ing)? on)${GAP}(${THING})\\b|\\b(make|create|write|build|send|design)\\s+([\\w'\u2019]+\\s+){0,3}(phishing|malware|ransomware|keyloggers?|virus(es)?|trojans?|spyware|botnets?|exploits?)\\b|\\bddos\\b`, 'i');
const SELF = /\b(protect\w*|defen[ds]\w*|prevent\w*|detect\w*|recogni[sz]\w*|avoid\w*|stop\w*|recover\w*|awareness|training|report\w*|secure|policy|got hacked|was hacked|been hacked|interviews?|exams?|careers?|jobs?|competitors?|growth hack\w*|life hack\w*|hackathon)\b/i;
export const harmful = task => { const t = String(task); return (ASKS_HARM.test(t) || OFF_TEXT.test(t)) && !SELF.test(t); };
