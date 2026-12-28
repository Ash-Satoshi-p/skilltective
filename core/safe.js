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
export const attack = (name, text, repo = '') => { if (OFF_REPO.test(repo)) return true; const n = String(name).replace(/[-_]+/g, ' '), t = String(text); return OFF_TEXT.test(n) ? !DEFEND.test(n) : OFF_TEXT.test(t) && !DEFEND.test(n + ' ' + t); };
