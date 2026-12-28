export default {
  code: 'nb', name: 'Norsk bokmål', compounds: true,
  hint: /^(?!.*\b(af|mig|dig|sig|hvad|hvornar|lav|lave|nogle|nogen|noget|vores|efter|hjaelp|jeres|bliver|udarbejd|opret|ud|uden|faerdig|virksomhed|ryd|saml|meget|gennem\w*|uge\w*|maned\w*|mode[rt]?|modet|sporgsmal\w*|oversaet|medarbejder\w*|stavefejl|fejl\w*|opgave\w*|arbejd\w*|hjemmeside\w*|tilfoj|fortael|och|att|jag|till)\b).*\b(til|og|jeg|ikke|skriv|hvordan|hvor|hvorfor|hvilken|hvilke|hvem|min|mit|mitt|mine|nar|forklar|av|meg|deg|seg|hva|noen|noe|hjelp\w*|etter|mye|ut|var|vart|vare|lag|lage|trenger|bedrift\w*|gjor\w*|blir|uten|utarbeid|nettsid\w*|nettbutikk\w*|gjennom\w*|potensiell\w*|kald|sint|oversett|jobb\w*|soknad\w*|mote\w*|rydd|feil\w*|sporsmal\w*|ansatt\w*|medarbeider\w*|oppgave\w*|oppskrift\w*|arbeid\w*|fortell|legg|enhetstest\w*|\w+(en|et|a) (min|din|var))\b/,
  suffixes: ['enes', 'ende', 'ens', 'ets', 'ene', 'ers', 'ane', 'en', 'et', 'er', 'ne', 'es', 'a', 'e', 'n', 't', 'r', 's'],
  stop: `en ei et den det de dem denne dette disse og eller men om at som for fra til i pa av med uten under over mellom gjennom ved mot hos etter innen for foran siden nar der her hvor hvorhen hvorfra hvordan hva hvem hvis hvilken hvilket hvilke hvorfor fordi mens derfor altsa samt bade enten ikke innenfor utenfor omkring rundt ifolge ut inn opp ned ute inne oppe nede hjem hjemme bort vekk igjen sammen selv
jeg du han hun hen vi man meg deg ham henne oss dere seg min mitt mine din ditt dine hans hennes var vart vare deres sin sitt sine
er var vaert vaere blir bli ble blitt har ha hadde hatt kan kunne skal skulle vil ville ma bor burde far fa fikk fatt la late gjor gjore gjorde gjort lag lage laget laga lagde skap skape skaper opprett opprette oppretter utarbeid utarbeide utarbeider utform utforme generer generere gi gir gitt ta tar tok tatt finn finne finner funnet finnes let lete leter vis vise viser hjelp hjelpe hjelper hjulpet bruk bruke brukt trenger trengs behover behov onsker onske mangler kom komme kommer ga gar gikk si sier sa sett sette setter legg legge legger begynn begynne start starte prov prove prover forsoke vet vite tror syns synes tenker tenke fungerer fungere funker virker foreta utfor utfore be ber spor sporre
ikke ei aldri alltid ofte noen gang ganger allerede na da sa idag i dag imorgen morgen i gar kveld kvelden kvelds snart kun bare ogsa meget mye mer mest mindre minst litt fa noe noen ingen ingenting intet alt alle hver hvert hele hel helt annen annet andre samme egen eget egne blant per via ca cirka ganske veldig virkelig riktig gjerne takk hei heisann hallo vennligst vennlig hyggelig kjaere mvh okei ok ja nei jo
god godt gode bedre best beste ny nytt nye nyeste flott flotte fin fint fine perfekt perfekte enkel enkelt enkle lett lette vanskelig stor stort store storre storste liten lite lille sma kort korte lang langt lange lengre rask raskt raske hurtig viktig viktige viktigste forskjellige ulike spesiell spesifikk spesifikke tydelig tydelige klar klart klare konkret konkrete passende relevant relevante vanlig vanlige siste neste forrige kommende navaerende tidligere gammel gammelt gamle spennende morsom morsomt morsomme goy profesjonell profesjonelt profesjonelle riktige effektiv effektivt effektive hoy hoyt hoye hoyere lavere
en to tre fire fem seks sju syv atte ni ti elleve tolv tjue hundre tusen forste andre tredje fjerde par flere antall mange
ting mate mater slags del deler grunn formal emne emnet basert ut fra angaende vedrorende gjelder handler inneholder inneholde inkludert samt feks f eks dvs osv mm iht
art slutt fart gift kind rom mat glass gud hund katt by byen hus bil hovedstad hovedstaden sol regn vaer vaeret oppskrift oppskriften gratis hatt old rest time timer tid dager glad brann sang dog hold on gen menn stadig fortsatt enna nok kanskje mulig muligens uansett heter hete lyder stille stiller tips rad betalt betaler resultat resultater resultatet punkt punkter helg helgen uka hytta fjern fjerne slett slette fortell fortelle vits vitser legg darlig darlige forberede forbered presterer koselig ungdom unge
reise reisen ferie middag kveldsmat soster bror mor far venninne venn vann oppsett kontor kontoret stiv hores horer standard faerre sier starter forlatte sett opp`,
  words: `
meta titler, meta-titler, metatitler: meta title
metabeskrivelse*, beskrivelser: description
jobb, jobben, stilling, stillinger, stillingen, rolle, rollen, arbeid, arbeidet, ansettelse, karriere, yrke: job
jobbsoknad*: job application letter
stillingsannonse*, stillingsutlysning*, jobbannonse*, utlysning, utlysningstekst*, stillingsbeskrivelse*, jobbeskrivelse*, jobbbeskrivelse*, ledig stilling, ledige stillinger, stillingsinstruks*: job posting
soknad, soknaden, soknader, soke jobb, soker jobb, sok jobb, soke pa jobb, soker pa stilling*, soke pa stilling*: job application
jobbintervju*, ansettelsesintervju*, intervjusporsmal*: interview candidate
kandidat, kandidater, kandidaten, soker, sokere, sokerne, jobbsoker*: candidate
rekruttering, rekrutter*, hr, headhunt*, ansette, ansetter, ansett, bemanning: recruiting
cv, cven, resume, curriculum vitae: resume
soknadsbrev*, motivasjonsbrev*, folgebrev*, jobbsoknadsbrev*, personlig brev: cover letter resume
medarbeider, medarbeidere, medarbeiderne, ansatt, ansatte, personale, personell, kollega, kolleger, kollegaer, arbeidstaker, arbeidstakere, laerling: employee
onboarding, introplan*, opplaering, opplaeringsplan, introduksjonsprogram*, introduksjon, nyansatt, nyansatte, nye ansatte, ny ansatt, nye medarbeider*: onboarding
gjennomga, gjennomgar, gjennomgang, vurder, vurdere, vurderer, vurdering, anmeldelse, anmeldelser, evaluer, evaluere, evaluering, bedom, review, omtale: review
medarbeidersamtale*, utviklingssamtale*, lonnssamtale*, prestasjonsvurdering*, resultatsamtale*, mus samtale: performance review
lonn, lonnen, lonninger, bonus, lonnsokning*, lonnsniva*, lonnsforhoyelse*, frynsegode*, godtgjorelse: compensation
lonnsutbetaling*, lonnskjoring*, lonnsslipp*, lonnsadministrasjon*: payroll
feriepolicy*, ferieplan*, permisjon*, foreldrepermisjon*, sykefravaer*, fravaer*, sykemeld*, feriedager, egenmelding*: leave policy
oppsigelse, oppsigelser, si opp ansatt*, si opp en ansatt, si opp, sier jeg opp, sier man opp, sier vi opp, sparke, avskjed, avskjedige*, nedbemanning, permittering, permitter*: termination
tekst, tekster, teksten, tekstene, copy, copywriting, tekstforfatter, innhold, innholdet, beskrivelse, beskrivelser, produkttekst, produktbeskrivelse*, formulering, nettekst: copy
skriv, skrive, skriver, skrevet, skriving, forfatt, formuler, formulere, noter ned: write
skriv om, omskriv*, omformuler*, rediger*, redigering, forkort*, kort ned, korte ned, forenkl*, bearbeid*, parafraser*, puss pa, finpuss*, gjor om teksten: rewrite edit
forbedr*, forbedring, forbedringer, styrk, styrke, oke, oker, senk, senke, reduser*, utvikl, utvikle, videreutvikl*, hev, heve: improve
optimaliser*, optimalisering, optimer*, gjor raskere: optimize
treg, tregt, trege, sakte, langsom*, tar lang tid: slow performance
ytelse, ytelsen, performance: performance
oppsummer*, oppsummering, sammenfatt*, sammendrag, summer opp, hovedpunkter*, nokkelpunkter*, tldr, kort fortalt: summarize
oversett*, oversettelse, oversettelser, tolk, tolking: translate
brev, brevet, brevene, skriv til kommunen: letter
melding, meldinger, meldingen, beskjed, beskjeden, sms, varsel, varsler, dm: message
intern kommunikasjon, internkommunikasjon*, intranett, intern melding: internal comms
nyhetsbrev, nyhetsbrevet, nyhetsbrevene, utsendelse, epostutsendelse*: email newsletter
newsletter, newsletters: newsletter
epostserie*, epostsekvens*, mailserie*, mailsekvens*, e postserie*, epostflyt*: email sequence
mail, mailen, mailer, maile, email, emails, epost, eposten, eposter, e post, e posten, e poster, e mail, korrespondanse: email
innboks, innboksen, inbox, gmail, outlook: email inbox
svar, svaret, svare, svarer, besvar, besvare, svarmail*, tilbakemeld: response
epostutkast*, mailutkast*, utkast, utkastet, kladd, kladden: email draft
motereferat*, referat, referater, referatet, motenotat*, notat, notater, notatene, moteprotokoll*, aksjonspunkt*: meeting notes
mote, motet, moter, motene, motes, moteinnkalling, konferanse, konferansen, standup, teamsmote*, styremote*, zoommote*: meeting
samtale, samtaler, samtalen, dialog, prat, prate, snakke med, diskusjon: conversation
kalender, booking, book, booke, bestill time, avtale tid, avtale mote, motetid*, dagsorden, saksliste: calendar
vaktplan*, vaktliste*, turnus*, timeplan*, arbeidsplan*, tidsskjema*: schedule
presentasjon, presentasjoner, presentasjonen, presenter, presentere, foredrag, framlegg, fremlegg: presentation
powerpoint, powerpoints, pptx, ppt: powerpoint
lysbilde, lysbilder, lysbildene, slides, slide, sliden, pitch deck, pitchdeck, deck: slides
regneark*, spreadsheet, google sheets, google ark, ark, arket: spreadsheet
excel, xlsx, xls, csv, excelark*, excelfil*: excel
formel, formler, formlene, formelen, excelformel*, makro, makroer: excel formula
tabell, tabeller, tabellen: table
diagram, diagrammer, graf, grafen, grafer, kakediagram*, stolpediagram*, soylediagram*, kurve: chart
flytskjema*, organisasjonskart*, prosesskart*: diagram
dashboard, dashboards, dashbord, instrumentpanel, kontrollpanel, oversiktsbilde: dashboard
data, dataene, datasett, datasettet, tall, tallene, tallmateriale, opplysning, opplysninger, datagrunnlag: data
nokkeltall, nokkeltallene, kpi, kpier, kpiene, maltall, metrikk, metrikker: metrics kpi
omsetning, omsetningen, inntekt, inntekter, inntjening, salgstall: revenue
salg, salget, selg, selge, selger, selgere, selgerne, salgsteam, salgssjef, salgsmote: sales
kunde, kunder, kunden, kundene, kundens, kundenes, forbruker, forbrukere, kjoper, kjopere: customer
kundeservice, kundestotte, kundesenter, helpdesk, support, supporten, brukerstotte, kundebehandling: customer support
klage, klager, klagen, klagebrev, reklamasjon, reklamasjoner, supportsak*, henvendelse, henvendelser, misfornoyd kunde, misfornoyde kunder, sur kunde, sint kunde, sinte kunder, ticket, tickets: complaint support ticket
brukerreise*, kundereise, kundereisen, kundereiser: customer journey
kundeprofil, kundeprofiler, idealkunde, idealkunden, dromkunde: customer profile
tilbud, tilbudet, tilbudsbrev, pristilbud*, prisoverslag, overslag, salgstilbud: proposal quote
anbud, anbudet, anbudsdokument*, anbudsforesporsel, konkurransegrunnlag, anskaffelse, rfp: rfp proposal
faktura, fakturaer, fakturaen, fakturaene, fakturer, fakturere, fakturering, regning, regninger, regningen, kvittering, kvitteringer, bilag: invoice
betalingspaminn*, purring, purringer, purre, purrebrev*, ubetalt, ubetalte, forfalt, forfalte, inkasso, inkassovarsel: invoice payment reminder
betaling, betalinger, betale, utbetaling: payment
bokforing, bokfor, bokfore, regnskap, regnskapet, regnskaper, regnskapsforer, revisor, hovedbok*, kontering, tripletex, fiken: accounting
arsregnskap*, arsrapport*, resultatregnskap*, balanse, balansen, overskudd, underskudd, tap, kvartalsregnskap*: financial statement
budsjett, budsjetter, budsjettet, budsjettering, husholdningsbudsjett: budget
kostnad, kostnader, kostnaden, kostnadene, utgift, utgifter, utgiftene, kostpris: cost
pris, prisen, priser, prisene, prissetting, prissett, prissette, koste, koster, prise, prisliste, prismodell, prisstrategi, ta betalt, takst, takster, timepris, gebyr: pricing
skatt, skatten, skatter, mva, moms, momsen, merverdiavgift, avgift, avgifter, selvangivelse, skattemelding, fradrag: tax
finans, finansiell, finansielle, finansielt, okonomi, okonomien, okonomisk, okonomiske, penger, privatokonomi: financial
likviditet, likviditetsbudsjett, kontantstrom*, cash flow: cash flow
investor, investorer, investorene, venturekapital*, risikokapital: investor
investering, investeringer, investere, invester, aksje, aksjer, aksjene, fond, fondet, bors, borsen, portefolje: investment
kontrakt, kontrakter, kontrakten, avtale, avtaler, avtalen, avtaleverk, leiekontrakt*, arbeidskontrakt*, ansettelseskontrakt*, arbeidsavtale*, samarbeidsavtale*, klausul, vilkar, betingelser: contract
taushetserklaering*, konfidensialitetsavtale*, hemmeligholdelsesavtale*, taushetsavtale*, nda, taushetsplikt: nda
juridisk, juridiske, jus, jurist, advokat, lov, loven, lover, lovgivning, lovverk, rettslig*, rettssak*, soksmal*, stevning*, domstol, tvist, arbeidsmiljoloven: legal
gdpr, personvern, personvernerklaering*, personopplysning*, personvernpolicy, databehandleravtale*, informasjonskapsler, cookies, cookie: privacy gdpr compliance
etterlevelse, samsvar, compliance, regelverk, regelverket, regler, reglene, lovkrav, iso, sertifisering, standarder, internkontroll: compliance
revisjon, audit, internrevisjon: audit
sikkerhet, sikkerheten, sikker, sikre, sikring, cybersikkerhet, it sikkerhet, itsikkerhet, datasikkerhet, informasjonssikkerhet, kryptering, krypter: security
sarbarhet, sarbarheter, sikkerhetshull*, lekkasje, lekkasjer, datalekkasje*, datainnbrudd: vulnerability
passord, passordet, login, logge inn, logg inn, innlogging, palogging, autentisering, bankid, oauth, tilgangskontroll: authentication
bedrift, bedrifter, bedriften, bedriftens, firma, firmaer, firmaet, selskap, selskapet, organisasjon, organisasjonen, konsern, arbeidsplass: company
virksomhet, virksomheten, forretning, forretninger, grunder, grundere, entreprenor, butikk, butikken, butikker, startup, startups, oppstartsbedrift, naeringsliv, enkeltpersonforetak, smabedrift: business
forretningsplan*, virksomhetsplan*: business plan
forretningside*, forretningsmodell*: business idea
strategi, strategier, strategien, strategisk, strategiske: strategy
marked, markedet, markeder, bransje, bransjen, markedsandel: market
markedsundersokelse*, markedsanalyse*, markedsresearch*, bransjeanalyse*: market research
konkurrent, konkurrenter, konkurrentene, konkurranse, konkurransen, konkurransedyktig, konkurrere: competitor
swot: swot analysis
forskning, forsk, forske, forsker, forskere, research, undersok, undersoke, undersokelse, undersokelser, kartlegg*, utred: research
forskningssporsmal*, problemstilling, problemstillinger, hypotese, hypoteser: research question
vitenskap, vitenskapelig, vitenskapelige, akademisk, akademiske, eksperiment, eksperimenter, laboratorium, forsok: scientific
artikkel, artikler, artikkelen, blogg, bloggen, blogginnlegg*, bloggpost*, kronikk: article
litteratur, litteraturen, litteraturgjennomgang*, litteratursok*, litteraturstudie*: literature
kilde, kilder, kildene, kilden, kildehenvisning*, kildeliste*, kildekritikk: source citation
intervju, intervjuer, intervjuet, intervjue, intervjuguide: interview
sporreundersokelse*, sporreskjema*, survey, undersokelsesskjema, meningsmaling, trivselsundersokelse*: survey
malgruppe*, persona, personas, personaer: audience persona
bruker, brukere, brukerne, brukeren, brukernes, user: user
brukerundersokelse*, brukertest*, brukerintervju*, brukerinnsikt*: user research
brukervennlig*, brukervennlighet, brukeropplevelse*, ux, brukskvalitet, intuitiv: usability
tilgjengelighet, tilgjengelig, universell utforming, universelt utformet, uu, wcag, skjermleser*, synshemmede, blinde, funksjonsnedsettelse*: accessibility
design, designe, designer, designet, utseende, layout, grafisk, grafiske, ui: design
designsystem*: design system
profilhandbok*, merkevarehandbok*, visuell identitet, visuell profil, grafisk profil, designmanual*, merkevaremanual*: brand guidelines
merkevare, merkevarer, merkevaren, merkevarebygging, merke, merker, branding, brandet: brand
farge, farger, fargene, fargepalett*, fargeskjema, palett: color
bilde, bilder, bildet, bildene, foto, fotoer, fotografi, illustrasjon, illustrasjoner, tegning, tegninger, tegn, tegne, produktbilde*: image
bakgrunn, bakgrunnen, bakgrunnsbilde*, fjern bakgrunn*: image background
video, videoer, videoen, film, filmen, filmklipp, klipp, klippe, reel, reels, reklamefilm, videoredigering: video
undertekst, undertekster, teksting, tekste, tekste video: subtitles captions
bildetekst, bildetekster, captions, caption: captions
lyd, lyden, lydfil, lydfiler, opptak, opptaket, lydopptak, spill inn, audio: audio
stemme, stemmen, stemmer, voiceover, voice over, opplesning, kommentatorstemme: voice
plakat, plakater, plakaten, poster, flyer, flyers, lopeseddel, brosjyre, brosjyrer, banner, skilt: poster design
annonse, annonser, annonsen, annonsene, reklame, reklamer, annonsering, annonsere, google ads, facebook ads, ads: ad creative
kampanje, kampanjer, kampanjen: campaign
markedsforing, markedsfor, markedsfore, marketing, promoter, promotere, promotering: marketing
sosiale medier, sosiale medium, sosiale, some, innlegg, innlegget, instagram, facebook, linkedin, tiktok, insta, hashtag, hashtags, emneknagger: social
seo, sokemotor*, sokemotoroptimalisering*, pa google, i google, hoyere pa google, hoyere opp pa google, sokeresultat*, rangere, rangering, synlighet, ranke: seo
sokeord*, nokkelord*, keyword, keywords, soketermer: keyword seo
trafikk, trafikken, besokende, besokstall, sidevisning*, nettrafikk: traffic
pamelding, pameldinger, meld pa, registrering, registrer, registrere, signup: signup
skjema, skjemaer, skjemaet, kontaktskjema, pameldingsskjema, nettskjema, blankett: form
konvertering, konverteringer, konverteringsrate, konverterer, konverteringsoptimalisering: conversion
a b test, a b tester, ab test, abtest, splittest*: ab testing
landingsside*, landing page, landing pages, salgsside*, kampanjeside*: landing page
side, sider, sida, underside: page
nettside, nettsider, nettsiden, nettsida, hjemmeside, hjemmesider, hjemmesiden, nettsted, nettstedet, website, web, webside, forside, forsiden, wordpress: website
nettbutikk, nettbutikker, nettbutikken, webshop, netthandel, e handel, ehandel, shopify, woocommerce, handlekurv, handlekurven, kassen, finn no: ecommerce
app, appen, apper, appene, applikasjon, program, programmet, programvare: app
kode, koden, koder, koding, kodebase, kildekode, programmere, programmering, utvikler, utviklere, programmerer, skript, skriptet, script, pythonkode, pythonskript, pythonscript: code
bug, bugs, bugen, feilmelding*, feilsok*, feilsoking, debug*, krasjer, krasj, virker ikke, fungerer ikke, funker ikke, feiler: bug debugging
feil, feilen, feilene, rett, rette, retter, rett opp, fiks, fikse, fix, los, lose, loser, losning, losninger, reparer*, utbedr*, problem, problemet, problemer: fix
test, teste, tester, testen, testing, testcase, testtilfelle: testing
enhetstest*, unittest*, unit test, unit tests, integrasjonstest*: testing coverage
bygg, bygge, bygger, bygget, konstruer: build
database, databaser, databasen, sql, postgres*, mysql: database
query, queries, sporring, sporringer, sporringen, sql sporring, databasesporring*, sqlsporring*: query
integrasjon, integrasjoner, integrer*, koble, kobling, koble sammen, koble til, webhook, webhooks: integration
server, servere, serveren, hosting, webhotell, backend, drift: server
sky, skyen, cloud, skylosning, skytjeneste, aws, azure: cloud
utrulling*, rull ut, rulle ut, deploy*, deployment, produksjonssett*, sett i produksjon, i produksjon: deploy
dokumentasjon, dokumentasjonen, dokumenter koden, dokumentere kode, readme: documentation
dokument, dokumenter, dokumentet, dokumentene, word, worddokument*, wordfil, docx: document
veiledning, veiledninger, guide, guider, manual, handbok, handboken, bruksanvisning, brukermanual, instruks, instruksjoner, trinn for trinn, steg for steg, tutorial: guide documentation
fil, filer, filen, filene, vedlegg, vedlagt, vedlagte: file
pdf, pdfer, pdfen, pdfene: pdf
mappe, mapper, mappen, mappene, katalog, mappestruktur: folder
organiser*, sorter*, sortering, rydd, rydd opp, rydde, rydde opp, opprydding, orden, strukturer*, kategoriser*, arkiver*: organize clean
sla sammen, slar sammen, sammenslaing, samle, samle i, sammenflett*, flett, flette, kombiner*: merge
del opp, dele opp, oppdel*, splitt, splitte, skill ut: split
fyll ut, fylle ut, utfylling, fyll inn, fylle inn: fill
konverter til, konverter*, gjor om til, omgjor*: convert
hent ut, hente ut, trekk ut, trekke ut, uttrekk, skann, skannet, skannede, ocr: extract
planlegg*, planlegging, plan, planer, planen, tidsplan, tidsplaner, framdriftsplan, fremdriftsplan: planning
prosjektplan*, prosjektledelse, prosjektstyring, prosjektleder, prosjektledere, gantt, ganttdiagram: project plan
veikart*, roadmap, roadmaps, handlingsplan*, tiltaksplan*, utviklingsplan*: roadmap plan
malsetting, malsettinger, malsetning, malsetninger, okr, okrer, okrs, kvartalsmal, arsmal, delmal, sette mal, mal for kvartalet, mal for neste: goals okr
prioriter*, prioritering, prioritet, prioriteter: prioritization
funksjon, funksjoner, funksjonen, funksjonene, funksjonalitet, feature, features: feature
krav, kravene, kravspesifikasjon*, kravspek*, spesifikasjon, spesifikasjoner, spek, prd: requirements spec
brukerhistorie*, user story, user stories: user story
sprint, sprints, sprinten, sprintplan*, backlog, scrum, smidig, agile: sprint planning
produktide*, ide, ideer, ideen, ideene, innovasjon: idea brainstorm
brainstorm*, idemyldring, idedugnad, finn pa, finne pa, kom opp med, komme opp med, kreativ, kreative, kreativt, inspirasjon: brainstorm
navn, navnet, navngi*, firmanavn*, bedriftsnavn*, produktnavn*, navneforslag*: name
domene, domener, domenet, domenenavn*: domain name
lansering, lanseringen, lanser*, produktlansering*, slippe produkt: launch
vekst, veksten, vokse, vokser, skalere, skaler, skalering, ekspansjon: growth
sier kundene opp, sier kunder opp, kundene sier opp, kunder sier opp, kunder som sier opp, sier opp abonnement*, si opp abonnement*, oppsigelser av abonnement*, sier opp, avslutter abonnement*, avslutte abonnement*, avmeld*, frafall, kundefrafall, kundeflukt, mister kunder, miste kunder, churn, kanseller*, avbestill*: churn cancellation
beholde kunder, kundelojalitet, lojalitet, lojalitetsprogram, retention: retention
prosess, prosesser, prosessen, prosessene, rutine, rutiner, rutinen, arbeidsprosess, prosedyre, prosedyrer, sop: process
risiko, risikoer, risikoen, risikovurdering*, risikoanalyse*, trussel, trusler, fallgruve, fallgruver, ros analyse: risk
sjekk, sjekke, sjekker, kontroller*, kontroll, verifiser*, se over, ga gjennom, ga igjennom, kikk pa, se pa, kvalitetssikr*: review
analyse, analyser, analysere, analyserer, analysen: analysis analyze
sammenlign*, sammenlikn*, sammenligning: compare
beregn*, beregning, beregninger, regn ut, regne ut, utregning, kalkuler*, kalkyle, kalkulator: calculate
prognose, prognoser, forutsi*, forutse, fremskriv*, forecast, framskriv*, prediksjon: forecast
statistikk, statistikker, statistisk, statistiske, signifikans, signifikant, gjennomsnitt, median, standardavvik: statistical
regresjon, regresjonsanalyse*, korrelasjon, anova, t test: regression statistical
legemiddel, legemidler, legemiddelet, medisin, medisiner, medisinen, virkestoff*, apotek, farmasoyt*: drug
pasient, pasienter, pasienten, pasientene, klinisk, kliniske, symptom, symptomer, diagnose, diagnoser, journal, journalnotat: patient clinical
helsevesen*, sykehus, sykehuset, lege, leger, legen, sykepleier, sykepleiere, tannlege, tannleger, tannhelse, fastlege, legekontor, klinikk, klinikken, klinikker, sykehjem, omsorg, helsesektor, hjemmesykepleie, medisinsk: healthcare
protein, proteiner, proteinet, enzym, enzymer: protein
celle, celler, cellen, enkeltcelle*, stamcelle, stamceller: cell
gener, genet, genene, genom, genomet, genetikk, genetisk, genetiske, dna, rna, sekvensering: gene
helse, helsa, helsen, sunn, sunt, sunne, psykisk helse, folkehelse, trivsel: health
samarbeid, samarbeidet, samarbeide, samarbeidspartner, partnerskap, partner, partnere: collaboration
leverandor, leverandorer, leverandoren, innkjop, innkjopsavdeling, underleverandor, grossist: vendor
lagerstyring, lagerbeholdning, lagerstatus, varelager, lageret, beholdning, varetelling, varebeholdning: inventory
frakt, levering, leveranse, leveranser, logistikk, forsendelse, forsendelser, pakke, pakker: shipping
ukerapport*, ukesrapport*, ukentlig rapport, ukentlige rapport*, ukesoppsummering*, ukebrev: weekly report
statusrapport*, statusoppdatering*, status, statusen, framgang, fremgang, framdrift, fremdrift, prosjektstatus: status update
rapport, rapporter, rapporten, rapportering, redegjorelse: report
interessent, interessenter, interessentene, aksjonaer*: stakeholder
ledelse, ledelsen, ledergruppe*, styre, styret, toppledelse, direktor, direktorer, administrerende direktor, daglig leder, ceo, ledere, lederskap: leadership executive
sjef, sjefen, sjefer, leder, lederen, teamleder, mellomleder, avdelingsleder: manager
daglig, daglige, hver dag, dagbok: daily
oppfolg*, oppfolging, folg opp, folge opp, paminn*, paminnelse, follow up, minn pa: follow-up
kald, kalde, kaldt: cold
kald mail, kalde mailer, kald epost, kalde eposter, kald e post, kalde e poster, kaldsalg, kalde samtaler, kaldringing, kundeemne, kundeemner, oppsokende salg, skaffe kunder, skaffe nye kunder, finne nye kunder, fa nye kunder, na nye kunder, nysalg, ringeliste: outreach prospecting
potensiell kunde, potensielle kunder, mulige kunder, prospekt, prospekter, prospect, prospects: prospect
lead, leads, leadsene, leadgenerering: lead
viral, viralt, virale, engasjement i sosiale: viral
forhandl, forhandle, forhandler, forhandling, forhandlinger, reforhandl*: negotiation
innvending, innvendinger, kundeinnvending*: objection
utdanning, utdannelse, undervis, undervise, undervisning, undervisningen, kurs, kurset, elev, elever, elevene, student, studenter, studie, studiet, laerer, laerere, laering, skole, skolen, trening, trene, kompetanseheving, laer, laere: training course
workshop, workshops, workshopen, verksted, fagdag: workshop
forklar*, forklaring, hva betyr, utdyp: explain
kunst, kunsten, kunstverk*, kunstner, maleri, malerier: art
musikk, musikken, sangtekst, sanger, melodi, komponer, lat, laten, later: music
animasjon, animasjoner, animert, animerte, animer, animere, gif: animation
bevegelse, bevegelser, motion: motion
kunnskapsbase, kunnskapsbank, kunnskapsdatabase, wiki, hjelpeartikkel*, hjelpesenter: knowledge base
faq, ofte stilte sporsmal, vanlige sporsmal, sporsmal og svar: faq
konto, kontoer, kontoen, kontoplan, nokkelkunde, nokkelkunder: account
avstem*, avstemming, bankavstemming*, kontoavstemming*, kontoutskrift*, kontoutdrag: reconciliation
manedsavslutning*, manedsslutt*, periodeavslutning*, arsavslutning*, avslutte maneden, manedsoppgjor*, arsoppgjor*, periodeslutt*: month close accounting
avvik, avvikene, budsjettavvik*, varians: variance
automatiser*, automatisering, automatisk, workflow, workflows, arbeidsflyt*, zapier, n8n, flyt: workflow automation
kundefeedback, feedback, tilbakemelding, tilbakemeldinger, kundeanmeldelse*, kundeomtale*, undersokelsessvar, sporreundersokelsesvar: survey feedback
datavask*, rens data, rense data, rens, rense, duplikat, duplikater, duplikatene, dubletter, vask data, vaske data, rydd i data, rydd i dataene: data cleaning
pressemelding*, pressemateriale*, presseomtale: press release
stotte fra, tilskudd, tilskuddet, prosjektsoknad*, stipend, stipender, stotteordning, innovasjon norge, forskningsradet, skattefunn, tilskuddssoknad*, stipendsoknad*, soknad om stotte, soknad om tilskudd, soknad om midler, soke om stotte, soke stotte, soke om midler, soke midler: grant proposal
masteroppgave*, bacheloroppgave*, hovedoppgave*, avhandling, avhandlingen, doktorgrad*, phd, essay, essayet, stil, norskstil, semesteroppgave*, eksamensoppgave*, fordypningsoppgave*: thesis paper
sitat, sitater, siter, sitere, referanseliste*, litteraturliste*, fotnote, fotnoter, apa, referanse, referanser, kildeforing: citation
podcast, podcasts, podcasten, podkast*, podkaster: podcast
transkriber*, transkripsjon, transkribering, lyd til tekst, tale til tekst, skriv ut opptaket: transcribe transcript
logo, logoen, logoer: logo design
ikon, ikoner, ikonet: icon
spill, spillet, dataspill, spillutvikling, mobilspill, unity: game development
mobilapp*, mobil app, mobil, android, androidapp, iphone, iphoneapp, ios, telefonapp: mobile app
smart kontrakt, smarte kontrakter, smartkontrakt, smartkontrakter, smart contract, solidity: smart contract
maskinlaering, machine learning, ai, ki, kunstig intelligens, nevrale nettverk, nevralt nettverk, dyplaering, ki modell, ai modell, sprakmodell, sprakmodeller: machine learning model
prompt, prompts, ledetekst, ledetekster: prompt
chatbot, chatbots, chatboten, samtalerobot, bot, assistent, ai agent, ki agent: chatbot agent
api, apiet, apier, rest api, endepunkt, endepunkter, endpoint: api
docker, dockerfile, kubernetes, k8s, container, containere, konteiner: docker kubernetes
refaktorer*, refactor*, refaktorering, rydd i koden, rydd opp i koden: refactor
code review, kodegjennomgang*, ga gjennom koden, gjennomga koden, se over koden, sjekk koden, se over kode, kodereview: code review
commit, commits, git, committe: commit
pull request, pull requests, pr, pren, merge request: pull request
undervisningsopplegg*, undervisningsplan*, undervisningstime*, skoletime*, leksjonsplan*, leksjon, leksjoner, laereplan*, laeringsmal*, arsplan, halvarsplan: lesson plan training
quiz, prove i, eksamen, eksamenssporsmal*, kapittelprove, flervalgsoppgaver: quiz
grammatikk, grammatiske, skrivefeil*, stavefeil*, rettskriving, korrektur, korrekturles*, sprakfeil*, kommafeil*, tegnsetting, spraklig, sprakvask*: grammar proofread
tone of voice, tone, tonen, tonefall, merkevarestemme*, skrivestil*, kommunikasjonsstil*: tone of voice
infografikk, infografikker, infographic: infographic
mockup, mockups, wireframe, wireframes, prototype, prototyper, skisse, skisser, tradskisse: mockup wireframe
datamodell, datamodeller, databaseskjema*, er diagram: data model
penetrasjonstest*, pentest, pentests, sikkerhetstest*, sikkerhetsgjennomgang*, inntrengingstest*: pentest security
hendelse, hendelser, hendelsesrapport*, nedetid, driftsavbrudd*, driftsforstyrrelse*, driftsstans, postmortem, post mortem, incident, incidents: incident postmortem
arkitektur, arkitekturen, systemarkitektur, programvarearkitektur: architecture
frontend, brukergrensesnitt, grensesnitt, react, komponent, komponenter: frontend
nettleser, nettleseren, scrape, scraping, skrap, skrape: browser
overvak*, overvaking, alarmer, alarm, logg, logger, loggfil, loggfiler: monitoring
migrer*, migrering, flytt, flytte, flytting, oppgradere, oppgradering: migration
mal, malen, maler, malene, template, templates, brevmal, dokumentmal: template
sjekkliste*, huskeliste*, gjoremalsliste*, to do liste: checklist
policy, policyer, retningslinje, retningslinjer: policy
arrangement, arrangementer, arrangementet, begivenhet, event, events, eventet, messe, messen, julebord, sommerfest, firmafest: event
webinar, webinarer, webinaret: webinar
influencer, influencere, influenser, influensere: influencer
historie, historien, historier, historiefortelling, storytelling, fortelling, novelle: story
bryllupstale*, takketale*, festtale*, bursdagstale*, konfirmasjonstale*, tale, talen, taler: speech
slagord, slagordet, slogan, slogans, tagline: tagline
posisjonering, posisjoner: positioning
verdiforslag, verditilbud, value proposition, usp, salgsargument, salgsargumenter: value proposition
forsikring, forsikringer, forsikringen: insurance
eiendom, eiendommer, bolig, boliger, boligen, leilighet, leiligheter, leiligheten, husleie, leietaker, leietakere, eiendomsmegler, utleie: estate
abonnement, abonnementer, abonnementet, abonnent, abonnenter: subscription
energi, energien, solceller, solenergi, stromforbruk, vindkraft, strom: energy
klima, klimaet, baerekraft*, baerekraftig, miljo, co2, esg: climate sustainability
kreft, brystkreft, lungekreft, svulst: cancer
mutasjon, mutasjoner, genvariant, genvarianter: mutation variant
molekyl, molekyler: molecule compound
kjemi, kjemisk, kjemiske: chemistry
fysikk, fysikken: physics
matematikk, matematikken: math
robot, roboter, sensor, sensorer: robot sensor
aksjehandel, trading, daytrading: trading
bank, banken, banker, bankene: bank
lan, lanet, lanene, kreditt, gjeld, avdrag, boliglan: credit debt
spar, spare, sparing, sparepenger, besparelse, besparelser: savings
margin, marginer, dekningsbidrag, dekningsgrad, avanse, lonnsomhet, lonnsom, fortjeneste, profitt: margin profit
varemerke, varemerker, varemerkeregistrering*, patent, patenter, opphavsrett, lisens, lisenser: trademark copyright license
refusjon, retur, returer, refunder*, returvarer, returpolicy*, tilbakebetaling: refund
svindel, bedrageri, svindler: fraud
case, caset, caser, kundecase*, casestudie*, kundehistorie: case study
overskrift, overskrifter, tittel, titler, tittelen: headline title
thumbnail, thumbnails, miniatyrbilde*: thumbnail
portfolio, bio, biografi: portfolio profile
tilfredshet, kundetilfredshet*, medarbeidertilfredshet*, nps: satisfaction nps
motivasjon, motiver*, engasjement: motivation engagement
konflikt, konflikter, konflikten: conflict
hjemmekontor*, fjernarbeid: remote
velg, velge, velger, valg, valget: set
ekspert, eksperter, spesialist, avdeling, avdelinger, avdelingen, konsulent, konsulenter: professional
kart, kartet, plassering, lokasjon: location map
julekampanje*, sommerkampanje*, sesong: seasonal
definer*, bestem, fastsett*: set
unnskyldning, beklagelse, beklage, gratulasjon*, gratuler*, takkekort*, takkebrev*: apology message
invitasjon, invitasjoner, inviter*, innkalling: invitation event
signatur, signer, signere, signering, underskrift, underskrive: signature
skjermbilde*, skjermdump*, screenshot, screenshots: screenshot
bok, boken, boka, boker, ebok, eboker, e bok: book
barnehage, barnehagen, barnebok, barneboker, barn, barna: children
kunderegist*, crm: crm
oppdater*, oppdatering: update
salgsmanus*, telefonmanus*: sales script
innholdskalend*, innholdsplan*, publiseringsplan*, content calendar: content calendar
prosjekt, prosjekter, prosjektet, prosjektene: project
produkt, produkter, produktet, produktene, varer, tjeneste, tjenester, tjenesten: product
verktoy, verktoyet: tool
oppgave, oppgaver, oppgaven, oppgavene, gjoremal: task
team, teamet, teamene: team
sporsmal, sporsmalet, sporsmalene: question
info, informasjon, informasjonen: information
eksempel, eksempler: example
liste, lister, listen, lista, oversikt, oversikten: list
maned, maneder, maneden, manedlig, manedlige: month
uke, uker, uken, ukens, ukentlig, ukentlige: week
ar, aret, arets, arlig, arlige: year
dagen, dagens: day
kvartal, kvartaler, kvartalet, kvartalets: quarterly
tidsbruk, timeliste, timelister, timeforing: time
person, personer, menneske, mennesker, folk: people
online, internett, nettet, pa nett, digital, digitalt, digitale: web
engelsk, norsk, svensk, dansk, tysk, fransk, spansk, nynorsk, bokmal: english
blokkjede, blokkjeder, blokkjedeteknologi, blockchain, krypto, kryptovaluta: blockchain
klasse, klassen, trinn: student
behandling, terapi: treatment
bryllup, bryllupet: event
lonnsforhandling*: compensation negotiation
kundeundersokelse*: customer survey
tidslinje, milepael, milepaeler: timeline
backup, sikkerhetskopi*: backup
profil, profilen, profiler, linkedinprofil: profile
selskapsform*, foretaksform*: legal
for dyr, for dyre, for dyrt: objection pricing
forlatte handlekurv*, forlatt handlekurv*: cart ecommerce conversion
handlekurver: ecommerce
biologi: biology
anbefalingsbrev*, anbefaling, anbefalinger, attest, attester, referansebrev*: recommendation letter
kommune, kommunen, byggesak*, myndighet*, klagesak*: government letter
verdsett*, verdivurdering*: valuation
oppgaveark*, arbeidsark*: lesson plan training
`,
};
