# Taalmodule schrijven

Skilltective reads a user's prompt (any language) and recommends agent skills, whose names/descriptions are English.
A language module maps words of one language to the English words used in skill descriptions. Reference: `core/lang/nl.js`. Engine: `core/text.js` (do not edit; report problems to the lead).

```js
export default {
  code: 'de', name: 'Deutsch',
  compounds: true,        // only if the language glues nouns together (de, sv, da, nb, nl)
  objectLast: true,       // only if the thing to be made usually comes after its modifiers/near the end (ja, ko, tr, hi)
  segment: true,          // only for text without spaces (zh, ja)
  script: 'arab',         // set for non-Latin scripts only
  prefixes: ['ال'],       // optional: glued-on prefixes that may be stripped before lookup
  suffixes: ['en','e'],   // optional: endings that may be stripped before lookup (longest first)
  hint: /ß|.../,          // optional: regex on the normalised prompt that is near-proof of this language (after normalisation accents are gone!)
  stop: 'space separated function words',
  words: `
stellenanzeige, stellenausschreibung*: job posting
konkurren*, wettbewerb*: competitor
vertraulichkeitserklarung: nda
`,
};
```

Rules
- One line = `key, key, key: english words`. Always separate keys by commas. `*` at the end = prefix match (use it for inflection; make the prefix long enough not to hit unrelated words). A key may contain spaces (`lettre de motivation`, `appel* d'offre*`); each word may have its own `*`. Exact beats prefix, longer prefix beats shorter, multi-word beats single.
- Normalisation is automatic on both sides: lowercase, accents removed, ß→ss, ø→o, ł→l, æ→ae, ı→i, Arabic hamza/ta marbuta/alif maqsura unified, й→и, ё→е. Write keys naturally.
- Right side: 1 to 3 English words, exactly those in `docs/concepts.txt` wherever a concept fits (add others if useful). Never use the right side for explanation.
- Cover EVERY concept in `docs/concepts.txt`, with all everyday synonyms, inflected forms (cases, plural, imperative/infinitive/1st person verbs, informal and formal), common loanwords and abbreviations a professional or consumer types. Aim for 350+ lines or 800+ keys.
- `stop`: articles, pronouns, prepositions, conjunctions, auxiliaries, politeness, question words, "make/create/help/give/need/want/can you/please" in all their forms, plus generic adjectives (good, new, nice, best), numbers written as words, and FALSE FRIENDS: words that look like an English skill word but mean something else (French "pour", "main", "chat"; German "die", "fast", "Rat"; Spanish "once"). Do not put meaningful task words in stop.
- Small talk, geography, cooking, travel, weather: do not map these to skill words. A question like "what is the capital of France" or "recipe for lasagne" must yield nothing. If such an everyday word would collide with a prefix, add it to stop.
- Beware of verbs like "write", "check", "improve": map them to the concept (`write`, `review`, `improve`), they count lightly.

Check
- Write `test/lang/<code>.js`: `export default [["prompt", /regex on acceptable skill names/], ...]` with 12 realistic, varied prompts you invent (and `[prompt, null]` for 3 small-talk prompts that must give no confident result).
- Run `node test/langlib.js -v <code>`: shows detected language, concepts and top 5. Fix your word list until each prompt is understood properly: right language, every meaningful word mapped, no nonsense mapping. Judge the "concepts" line first; ranking itself is the lead's job.
- Then invent 25 more prompts quickly (different domains: HR, sales, legal, finance, science, code, design, marketing, education, office documents), run them with `node test/lib.js "prompt" "prompt"`, and add what is missing. This second round matters most: real users type words you did not think of.

