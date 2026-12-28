export default {
  code: 'da', name: 'Dansk', compounds: true,
  hint: /^(?!.*\b(av|meg|deg|seg|hva|noen|noe|hjelp\w*|etter|mye|ut|var|vart|vare|lag|lage|trenger|bedrift\w*|gjor\w*|blir|uten|utarbeid|nettsid\w*|nettbutikk\w*|gjennom\w*|potensiell\w*|kald|sint|oversett|jobb\w*|soknad\w*|mote\w*|rydd|feil\w*|sporsmal\w*|ansatt\w*|medarbeider\w*|oppgave\w*|oppskrift\w*|arbeid\w*|fortell|legg|enhetstest\w*|\w+(en|et|a) (min|din|var)|och|att|jag|till)\b).*\b(til|og|jeg|ikke|skriv|hvordan|hvor|hvorfor|hvilken|hvilke|hvem|min|mit|mitt|mine|nar|forklar|af|mig|dig|sig|hvad|hvornar|lav|lave|nogle|nogen|noget|vores|efter|hjaelp|jeres|bliver|udarbejd|opret|ud|uden|faerdig|virksomhed|ryd|saml|meget|gennem\w*|uge\w*|maned\w*|mode[rt]?|modet|sporgsmal\w*|oversaet|medarbejder\w*|stavefejl|fejl\w*|opgave\w*|arbejd\w*|hjemmeside\w*|tilfoj|fortael|opsaet|salgs\w+)\b/,
  suffixes: ['ernes', 'enes', 'erne', 'ende', 'ens', 'ets', 'ene', 'ers', 'rne', 'en', 'et', 'er', 'ne', 'es', 'e', 'n', 't', 'r', 's'],
  stop: `en et den det de dem denne dette disse og eller men om at som for fra til i pa af med uden under over mellem gennem ved mod hos efter inden for foer foran siden nar der her hvor hvorhen hvorfra hvordan hvad hvem hvis hvilken hvilket hvilke hvorfor fordi mens derfor altsaa altsa samt bade enten hverken saadan sadan ligesom indenfor udenfor omkring ifolge ud ind op ned ude inde oppe nede hen hjem hjemme vaek bort igen sammen selv
jeg du han hun vi i man mig dig ham hende os jer sig min mit mine din dit dine hans hendes vores jeres deres sin sit sine vor ens
er var vaeret vaere bliver blive blev blevet har have havde haft kan kunne skal skulle vil ville ma bor burde far fa fik faet lad lade lader gor gore gjorde gjort lav lave laver lavet lavede skab skabe skaber opret oprette opretter udarbejd udarbejde udarbejder udform udforme generer generere generér giv give giver gav tag tage tager tog find finde finder fundet findes sog soger lede vis vise viser hjaelp hjaelpe hjaelper hjulpet brug bruge brugt behov behover onsker onske mangler kom komme kommer ga gar gik sig sige siger saet saette saetter laeg laegge laegger put begynd begynde start starte forsoger prov ved vide tror synes taenker taenke fungerer fungere virker foretag foretage udfor udfore bed bede sporg sporge
ikke ej aldrig altid ofte tit nogle gange allerede nu da sa saa idag i dag imorgen i morgen igar i gar aften snart kun bare ogsa ogsaa meget mere mest mindre mindst lidt fa faa nogen noget nogle ingen intet alt alle hver hvert hele hel helt anden andet andre samme egen eget egne blandt per via ca cirka ret ganske virkelig rigtig rigtigt gerne tak hej hejsa hallo venligst venlig venligt kaere mvh okay ok ja nej jo
god godt gode bedre bedst bedste ny nyt nye nyeste flot flotte fin fint fine perfekt perfekte nem nemt nemme let lette svaer svaert svaere stor stort store storre storste lille sma smaa kort korte lang langt lange laengere hurtig hurtigt hurtige vigtig vigtigt vigtige vigtigste forskellige saerlig saerlige specifik specifikke tydelig tydeligt tydelige klar klart klare konkret konkrete passende relevant relevante god almindelig almindelige seneste naeste forrige kommende sidste nuvaerende tidligere gammel gammelt gamle spaendende sjov sjovt sjove professionel professionelt professionelle rigtige effektiv effektivt effektive 
en to tre fire fem seks syv otte ni ti elleve tolv tyve hundrede tusind forste anden tredje fjerde par flere antal mange
ting made maade maader mader gang ganger slags del dele grund formal formalet emne emnet emner brug for baseret ud fra angaende vedrorende handler indeholder indeholde inklusive herunder sasom eksempelvis fx f eks dvs osv mv mm bl ift ifm iht
art barn born slut fart gift kind rum mad glas gud hund kat by byen hus bil hovedstad hovedstaden sol regn vejr vejret opskrift opskriften gratis hat men old rest time timer tid dage glad brand branden sang not bad dog hold on gen hvilke bogstav men laver staar star sta ligger ligge sidder bo bor nyt lyst mit fremover stadig endnu nok maske muligt mulig muligvis lige uanset hvornar hvornaar lyder har du haps
handle rejse rejsen rejser ferie middag aftensmad sommerhus soster bror mor far venner ven vand hedder heder hojere lavere betalt betaler weekend weekenden derhjemme ude resultat resultater resultatet mening rad gerne venligste fjern fjerne slet slette tilfoj tilfoje fortael fortaelle vittighed vittigheder joke darlig darlige darligt forbered forberede korrekt opmaerksom unge forstar punkt punkter stille stiller gaelder motion kontor kontoret stiv lyder standard faerre siger opsaet opsaette starter forladte`,
  words: `
job, jobbet, stilling, stillinger, stillingen, rolle, rollen, arbejde, arbejdet, ansaettelse, karriere, erhverv: job
jobopslag*, stillingsopslag*, jobannonce*, stillingsannonce*, jobbeskrivelse*, stillingsbeskrivelse*, ledig stilling, ledige stillinger, funktionsbeskrivelse*, rekrutteringsopslag*: job posting
jobansogning*: job application letter
ansogning, ansogningen, ansogninger, ansog, ansoge, ansoger om, soge job, soger job, sog job: job application
jobsamtale*, ansaettelsessamtale*, jobinterview*, samtalesporgsmal*, rekrutteringssamtale*: interview candidate
kandidat, kandidater, ansoger, ansogere, ansogerne: candidate
rekruttering, rekrutter*, hr, headhunt*, ansaette, ansaetter, ansaet, talentudvikling, bemanding: recruiting
cv, cvet, cver, resume, curriculum vitae: resume
motiveret ansogning, motiverede ansogning*, folgebrev*, motivationsbrev*, ansogningsbrev*: cover letter resume
medarbejder, medarbejdere, medarbejderne, ansat, ansatte, personale, kollega, kolleger, kollegaer, praktikant, elev i firma: employee
onboarding, introplan*, oplaering, introforlob*, introprogram*, introduktionsprogram*, introduktion, introducer*, nyansat, nyansatte, nye medarbejder*, ny medarbejder: onboarding
gennemga, gennemgar, gennemgang, vurder, vurdere, vurderer, vurdering, anmeld, anmeldelse, anmeldelser, evaluer, evaluere, evaluering, bedom, bedomme, bedommelse, review: review
medarbejdersamtale*, medarbejderudviklingssamtale*, mus, mus samtale*, lonsamtale*, praestationsvurdering*, praestationssamtale*: performance review
lon, lonnen, lonninger, gage, aflonning, bonus, lonforhojelse*, lonstigning*, lonniveau*, personalegode*, frynsegode*, goder: compensation
lonudbetaling*, lonkorsel*, lonadministration*, lonseddel*, lonsedler*: payroll
feriepolitik*, ferieplan*, barsel*, orlov*, sygefravaer*, fravaer*, sygemeld*, feriedage*: leave policy
opsigelse, opsigelser, opsig, opsige, opsiger, fyring, fyre, fyr, fyret, afsked, afskedige*, bortvis*: termination
tekst, tekster, teksten, teksterne, copy, copywriting, indhold, indholdet, content, beskrivelse, beskrivelser, produkttekst, produktbeskrivelse*, formulering, webtekst*: copy
skriv, skrive, skriver, skrevet, skrivning, forfat, forfatte, formuler, formulere, nedskriv: write
omskriv*, skriv om, omformuler*, rediger*, redigering, forkort*, kort ned, forenkl*, bearbejd*, parafraser*, ret til, tilret, tilrette, finpuds*: rewrite edit
forbedr*, forbedring, forbedringer, optimer teksten, styrk, styrke, oge, oger, saenk, saenke, reducer*, mindsk*, udvikl, udvikle, videreudvikl*, haev, haeve: improve
optimer*, optimering, gor hurtigere: optimize
langsom*, trag, traeg, traege: slow performance
ydeevne, performance: performance
opsummer*, opsummering, resumer*, sammenfat*, sammendrag, referer kort, hovedpunkter*, hovedpointer*, noglepunkter*, tldr, kort fortalt: summarize
oversaet*, oversaettelse, oversaettelser, tolk, tolkning: translate
brev, breve, brevet, skrivelse: letter
besked, beskeder, beskeden, sms, notifikation, notifikationer, notits, dm: message
intern kommunikation, internkommunikation*, intranet, intern meddelelse: internal comms
nyhedsbrev, nyhedsbreve, nyhedsbrevet, mailudsendelse*, nyhedsmail*: email newsletter
newsletter, newsletters: newsletter
mailserie*, mailflow*, mailsekvens*, emailsekvens*, emailflow*: email sequence
mail, mails, mailen, maile, email, emails, e mail, e mails, e mailen, epost, e post, korrespondance: email
indbakke, indbakken, inbox, gmail, outlook: email inbox
svar, svaret, svare, svarer, besvar, besvare, besvarer, svarmail*, svar pa, tilbagemeld: response
mailudkast*, udkast, udkastet, kladde, kladden: email draft
modereferat*, referat, referater, referatet, modenoter*, note, noter, noterne, modeprotokol*: meeting notes
mode, modet, moder, moderne, modes, modeindkaldelse, konference, konferencen, standup, teamsmode*, bestyrelsesmode*, zoommode*: meeting
samtale, samtaler, samtalen, dialog, snak, snakke, tale med, diskussion: conversation
kalender, booking, book, booke, book et mode, modebooking*, aftale tid, modetid*, dagsorden, dagsordenen: calendar
vagtplan*, skema, skemaet, arbejdsplan*, tidsskema*, vagtskema*: schedule
praesentation, praesentationer, praesenter, praesentere, oplaeg, oplaegget, foredrag: presentation
powerpoint, powerpoints, pptx, ppt: powerpoint
slides, slide, slidet, slideshow, pitch deck, pitchdeck, deck, dias: slides
regneark*, spreadsheet, google sheets, google ark, ark, arket: spreadsheet
excel, xlsx, xls, csv, excelark*, excelfil*: excel
formel, formler, formlerne, formlen, excelformel*, makro, makroer: excel formula
tabel, tabeller, tabellen: table
diagram, diagrammer, graf, grafen, grafer, lagkagediagram*, sojlediagram*, kurve: chart
flowdiagram*, rutediagram*, organisationsdiagram*, procesdiagram*: diagram
dashboard, dashboards, instrumentbraet, overbliksside, kontrolpanel: dashboard
data, dataene, dataset, datasaet, datasaettet, tal, tallene, tallet, taldata, oplysning, oplysninger: data
nogletal, noegletal, kpi, kpier, kpierne, maltal, metrik, metrikker: metrics kpi
omsaetning, omsaetningen, indtaegt, indtaegter, indtjening, salgstal: revenue
salg, salget, saelg, saelge, saelger, saelgere, saelgerne, salgsteam, salgschef, salgsmode, salgstale: sales
kunde, kunder, kunden, kunderne, kundens, kundernes, forbruger, forbrugere, kober, kobere: customer
kundeservice, kundesupport, kundepleje, helpdesk, support, supporten, teknisk support: customer support
klage, klager, klagen, klagebrev, klagemail, reklamation, reklamationer, supportsag*, henvendelse, henvendelser, utilfreds kunde, utilfredse kunder, sur kunde, vred kunde, sure kunder, vrede kunder, ticket, tickets: complaint support ticket
brugerrejse*, kunderejse, kunderejsen, kunderejser: customer journey
kundeprofil, kundeprofiler, idealkunde, idealkunden, dromkunde, ideelle kunde*: customer profile
tilbud, tilbuddet, tilbudsskrivelse, prisoverslag, overslag, salgsoplaeg: proposal quote
udbud, udbuddet, udbudsmateriale, licitation, rfp: rfp proposal
faktura, fakturaer, fakturaen, fakturer, fakturere, fakturering, regning, regninger, regningen, kvittering, kvitteringer, bilag: invoice
betalingspamind*, rykker, rykkere, rykkerbrev*, rykkerskrivelse*, ubetalt, ubetalte, forfalden, forfaldne, inkasso: invoice payment reminder
betaling, betalinger, betale, udbetaling: payment
bogforing, bogholderi, bogfor, bogfore, regnskab, regnskabet, regnskaber, bogholder, revisor, hovedbog*, kontering, dinero: accounting
arsregnskab*, arsrapport*, resultatopgorelse*, balance, balancen, overskud, underskud, tab, kvartalsregnskab*, saldobalance: financial statement
budget, budgetter, budgettet, budgettering, husholdningsbudget: budget
omkostning, omkostninger, udgift, udgifter, udgifterne, kostpris: cost
pris, prisen, koste, koster, priser, priserne, prissaetning, prissaet, prissaette, prisliste, prismodel, prisstrategi, tage for, takst, takster, timepris, gebyr: pricing
skat, skatten, skatter, moms, momsen, momsangivelse, selvangivelse, arsopgorelse, fradrag: tax
finans, finansiel, finansielle, finansielt, okonomi, okonomien, okonomisk, okonomiske, penge, privatokonomi: financial
likviditet, likviditetsbudget, pengestrom*, cash flow: cash flow
investor, investorer, investorerne, investorernes, business angel*, venturekapital*: investor
investering, investeringer, investere, invester, aktie, aktier, aktierne, fond, fonde, bors, borsen, portefolje: investment
kontrakt, kontrakter, kontrakten, aftale, aftaler, aftalen, overenskomst, lejekontrakt*, ansaettelseskontrakt*, samarbejdsaftale*, klausul, vilkar, betingelser, handelsbetingelser: contract
fortrolighedsaftale*, hemmeligholdelsesaftale*, nda, fortrolighedserklaering*, tavshedspligt, tavshedserklaering*: nda
juridisk, juridiske, jura, jurist, advokat, lov, loven, love, lovgivning, lovgivningen, retslig*, retssag*, stevning*, domstol, tvist: legal
gdpr, persondata*, privatliv, privatlivspolitik*, databeskyttelse*, personoplysning*, cookie, cookies, databehandleraftale*: privacy gdpr compliance
overholdelse, efterlevelse, compliance, regulativ, reglerne, regler, lovkrav, iso, certificering, standarder: compliance
revision, audit, internrevision: audit
sikkerhed, sikkerheden, sikker, sikre, sikring, cybersikkerhed, itsikkerhed, it sikkerhed, informationssikkerhed, kryptering, krypter: security
sarbarhed, sarbarheder, sikkerhedshul*, sikkerhedsbrist*, laek, laekage, datalaek*: vulnerability
adgangskode, adgangskoder, kodeord, password, login, logge ind, log ind, autentificering, godkendelse af brugere, mitid, nemid, oauth: authentication
virksomhed, virksomheder, virksomheden, virksomhedens, firma, firmaer, firmaet, selskab, selskabet, organisation, koncern, aps, arbejdsplads: company
forretning, forretningen, forretninger, ivaerksaetter, ivaerksaettere, butik, butikken, butikker, startup, startups, erhvervsliv, selvstaendig, handel, smavirksomhed: business
forretningsplan*, virksomhedsplan*: business plan
forretningside*, forretningsmodel*: business idea
strategi, strategier, strategien, strategisk, strategiske: strategy
marked, markedet, markeder, branche, branchen, markedsandel: market
markedsundersogelse*, markedsanalyse*, brancheanalyse*, markedsresearch*: market research
konkurrent, konkurrenter, konkurrenterne, konkurrence, konkurrencen, konkurrencedygtig, konkurrere: competitor
swot: swot analysis
forskning, forsk, forske, forsker, forskere, research, undersog, undersoge, undersoger, undersogelse, undersogelser, kortlaeg*, udred: research
forskningssporgsmal*, problemformulering*, hypotese, hypoteser, problemstilling, undersogelsessporgsmal*: research question
videnskab, videnskabelig, videnskabelige, videnskabeligt, akademisk, akademiske, eksperiment, eksperimenter, forsog, laboratorie: scientific
artikel, artikler, artiklen, blog, blogindlaeg*, blogpost*, kronik: article
litteratur, litteraturen, litteraturgennemgang*, litteratursogning*, litteraturstudie*, litteraturreview*: literature
kilde, kilder, kilderne, kilden, kildehenvisning*, kildeliste*, kildekritik: source citation
interview, interviews, interviewet, interviewe, interviewguide: interview
sporgeskema*, survey, trivselsmaling*, rundsporge: survey
malgruppe*, persona, personas, personaer: audience persona
bruger, brugere, brugerne, brugeren, brugernes, user: user
brugerundersogelse*, brugertest*, brugerinterview*, brugerresearch*: user research
brugervenlig*, brugervenlighed, brugeroplevelse*, ux, usability, intuitiv: usability
tilgaengelig*, tilgaengelighed, webtilgaengelighed, wcag, skaermlaeser*, synshandicap*, handicap, ordblind*: accessibility
design, designe, designer, designet, udseende, layout, grafisk, grafiske, ui, indretning: design
designsystem*: design system
designguide*, brandguide*, visuel identitet, visuelle identitet, brandmanual*, designmanual*, grafisk identitet: brand guidelines
varemaerke, maerke, maerker, brandet, brands, branding, vores brand, mit brand, personligt brand: brand
farve, farver, farverne, farvepalet*, farveskema*, palet: color
billede, billeder, billedet, billederne, foto, fotos, fotografi, illustration, illustrationer, tegning, tegninger, tegn, tegne, produktbillede*: image
baggrund, baggrunden, baggrundsbillede*, fritlaeg*: image background
video, videoer, videoen, film, filmen, filmklip, klip, klippe, reel, reels, reklamefilm, optage video, videoredigering: video
undertekst, undertekster, underteksterne, tekstning, tekste: subtitles captions
billedtekst, billedtekster, captions, caption: captions
lyd, lyden, lydfil, lydfiler, optagelse, optagelser, optagelsen, lydoptagelse, optag, audio, diktafon: audio
stemme, stemmen, stemmer, speak, voiceover, voice over, tale, oplaesning: voice
plakat, plakater, plakaten, poster, flyer, flyers, lobeseddel, lobesedler, brochure, brochurer, banner, skilt: poster design
annonce, annoncer, annoncen, annoncerne, reklame, reklamer, annoncering, annoncere, google ads, facebook ads, ads: ad creative
kampagne, kampagner, kampagnen: campaign
marketing, markedsforing, markedsfor, markedsfore, promover, promovere, promovering: marketing
sociale medier, sociale medie, sociale, some, some opslag, opslag, opslaget, instagram, facebook, linkedin, tiktok, insta, hashtag, hashtags: social
seo, sogemaskine*, sogemaskineoptimer*, pa google, i google, hojere pa google, sogeresultat*, placering pa google, rangere, rangering, synlighed, ranke: seo
sogeord*, nogleord*, keyword, keywords, sogefrase*: keyword seo
trafik, trafikken, besogende, besogstal, sidevisning*, webtrafik: traffic
tilmelding, tilmeldinger, tilmeld, tilmelde, signup, registrering, registrer, registrere: signup
formular, formularer, formularen, blanket, kontaktformular, tilmeldingsformular, webformular, tilmeldingsblanket: form
konvertering, konverteringer, konverteringsrate, konverterer, konverteringsoptimering: conversion
a b test, a b tests, ab test, abtest, splittest*: ab testing
landingsside*, landing page, landing pages, landingpage*, salgsside*, kampagneside*: landing page
side, sider, siden af, underside, webside, websider: page
hjemmeside, hjemmesider, hjemmesiden, website, websites, websitet, web, site, sitet, forside, forsiden, wordpress: website
webshop, webshops, webshoppen, netbutik, netbutikker, netbutikken, e handel, ehandel, onlinebutik, shopify, woocommerce, indkobskurv, kurv, kurven, checkout: ecommerce
app, appen, apps, applikation, program, programmet, software: app
kode, koden, koder, kodning, kodebase, kildekode, programmere, programmering, udvikler, udviklere, programmor, script, scriptet, scripts, pythonkode, pythonscript: code
bug, bugs, fejlmeddelelse*, fejlbesked*, fejlsog*, fejlsogning, debug*, crasher, gar ned, bryder ned, virker ikke, fejler: bug debugging
fejl, fejlen, fejlene, ret, rette, retter, fiks, fikse, fix, los, lose, loser, losning, losninger, reparer*, udbedr*, problem, problemet, problemer: fix
test, teste, tester, tests, testen, testning, testcase, testcases, afprov: testing
unittest*, unit test, unit tests, enhedstest*, integrationstest*: testing coverage
byg, bygge, bygger, bygget, opbyg, opbygge, konstruer: build
database, databaser, databasen, sql, postgres*, mysql: database
query, queries, databaseforesporgsel*, sql foresporgsel*, sql query, sql queries, foresporgsel: query
integration, integrationer, integrer*, forbind, forbinde, tilslut, kobl, koble, kobling, webhook, webhooks: integration
server, servere, serveren, hosting, webhotel, backend, drift: server
sky, skyen, cloud, skylosning, aws, azure: cloud
udrul*, udrulning, deploy*, deployment, saet i produktion, i produktion, idriftsaet*: deploy
dokumentation, dokumentationen, dokumenter koden, dokumenter kode, readme: documentation
dokument, dokumenter, dokumentet, dokumenterne, word, worddokument*, wordfil, docx: document
vejledning, vejledninger, guide, guides, manual, manualer, handbog, handbogen, brugsanvisning, instruktion, instrukser, trin for trin, tutorial: guide documentation
fil, filer, filen, filerne, vedhaeftet, vedhaeftede, bilagsfil: file
pdf, pdfer, pdfen: pdf
mappe, mapper, mappen, mapperne, bibliotek, mappestruktur: folder
organiser*, sorter*, sortering, ryd op, rydde op, ryd, oprydning, orden, strukturer*, kategoriser*, arkiver*: organize clean
sammenflet*, flet, flette, fletning, saml, samle, sammenlaeg*, sla sammen, laeg sammen, kombiner*: merge
opdel*, del op, dele op, split, splitte, adskil: split
udfyld*, udfyldning, fyld ud: fill
konverter til, konverter*, omdan*, lav om til: convert
udtraek*, traek ud, traek data, traekke, hent data, scan, scannet, scannede, ocr, uddrag: extract
planlaeg*, planlaegning, plan, planer, planen, tidsplan, tidsplaner: planning
projektplan*, projektledelse, projektstyring, projektleder, projektledere, gantt, ganttdiagram: project plan
koreplan*, roadmap, roadmaps, handlingsplan*, handleplan*, plan of action, udviklingsplan*: roadmap plan
mal, malene, malet, malsaetning, malsaetninger, delmal, okr, okrer, okrs, kvartalsmal, arsmal: goals okr
prioriter*, prioritering, prioritet, prioriteter: prioritization
funktion, funktioner, funktionen, funktionalitet, funktionaliteter, feature, features: feature
krav, kravene, kravspecifikation*, kravspec, specifikation, specifikationer, prd, spec: requirements spec
brugerhistorie*, user story, user stories: user story
sprint, sprints, sprintplan*, backlog, scrum, agil, agile: sprint planning
produktide*, ide, ideer, ideen, ideerne, innovation: idea brainstorm
brainstorm*, idegenerering, find pa, finde pa, kom pa, opfind, kreativ, kreative, kreativt, inspiration: brainstorm
navn, navne, navnet, navngiv*, firmanavn*, virksomhedsnavn*, produktnavn*, navneforslag*, kaldenavn: name
domaene, domaener, domaenet, domaenenavn*, domaine, domain: domain name
lancering, lanceringen, lancer*, produktlancering*, release, slip los: launch
vaekst, vaeksten, vokse, vokser, skalere, skaler, skalering, ekspansion: growth
opsiger kunderne, opsiger vores kunder, kunderne opsiger, kunder opsiger, kunder der opsiger, opsigelser af abonnement*, opsiger deres, opsige abonnement*, opsiger abonnement*, opsigelser fra kunder, afmeld*, afmelding, frafald, kundetab, kundeafgang, mister kunder, miste kunder, churn, annuller*, afbestil*: churn cancellation
fastholdelse, fastholde, fasthold, kundeloyalitet, loyalitet, loyalitetsprogram, retention: retention
proces, processer, processen, processerne, arbejdsgang, arbejdsgange, procedure, procedurer, forretningsgang, sop: process
risiko, risici, risikoen, risikovurdering*, risikoanalyse*, trussel, trusler, faldgrube, faldgruber: risk
tjek, tjekke, tjekker, check, kontroller*, kontrol, verificer*, kig pa, kigge pa, kig igennem, se pa: review
analyse, analyser, analysere, analyserer, analysen: analysis analyze
sammenlign*, sammenligning: compare
beregn*, beregning, beregninger, udregn*, udregning, regn ud, kalkuler*, lommeregner: calculate
prognose, prognoser, forudsig*, forudsigelse, fremskriv*, forecast, fremskrivning: forecast
statistik, statistikker, statistisk, statistiske, signifikans, signifikant, gennemsnit, standardafvigelse: statistical
regression, regressionsanalyse*, korrelation, anova, t test: regression statistical
laegemiddel, laegemidler, laegemidlet, medicin, medicinen, praeparat, aktivt stof, apotek, farmaceut*: drug
patient, patienter, patienten, patienterne, klinisk, kliniske, symptom, symptomer, diagnose, diagnoser, journal, journalnotat: patient clinical
sundhedsvaesen*, sygehus, sygehuse, hospital, hospitaler, laege, laeger, laegen, sygeplejerske, sygeplejersker, tandlaege, tandlaeger, tandlaegen, klinik, klinikken, klinikker, plejehjem, pleje, sundhedssektor, medicinsk: healthcare
protein, proteiner, proteinet, enzym, enzymer: protein
celle, celler, cellen, enkeltcelle*, stamcelle, stamceller: cell
gener, genet, generne, genom, genomet, genetik, genetisk, genetiske, dna, rna, sekventering: gene
sundhed, sundheden, helbred, helbredet, sund, sundt, sunde, mental sundhed, trivsel: health
samarbejde, samarbejder, samarbejdet, samarbejdspartner, partnerskab, partner, partnere: collaboration
leverandor, leverandorer, leverandoren, indkob, indkobe, underleverandor, grossist: vendor
lager, lageret, lagerstyring, lagerbeholdning, lagerstatus, varelager, beholdning, optaelling: inventory
fragt, levering, leverancer, leverance, logistik, forsendelse, forsendelser, pakke, pakker: shipping
ugerapport*, ugentlig rapport, ugentlige rapport*, ugeoversigt*, ugentlig status, ugebrev: weekly report
statusrapport*, statusopdatering*, status, statussen, fremskridt, fremdrift, projektstatus, statusmail: status update
rapport, rapporter, rapporten, rapportering, redegorelse: report
interessent, interessenter, interessenterne, aktionaer*: stakeholder
ledelse, ledelsen, ledelsesgruppe*, bestyrelse, bestyrelsen, direktor, direktorer, direktion, direktionen, ledere, lederskab, adm direktor, ceo: leadership executive
chef, chefen, chefer, leder, lederen, teamleder, mellemleder, afdelingsleder: manager
daglig, dagligt, daglige, hver dag, dagbog: daily
opfolg*, opfolgning, folg op, folge op, pamind*, pamindelse, follow up: follow-up
kold, kolde, koldt: cold
kold mail, kolde mails, kold e mail, kolde e mails, koldt salg, kold kanvas, kanvas, kanvassalg, kolde opkald, kolde kunder, opsogende salg, kundeemne, kundeemner, finde nye kunder, fa nye kunder, skaffe kunder, kontakte nye kunder, nysalg, modebooking af kunder, opkaldsliste: outreach prospecting
potentiel kunde, potentielle kunder, mulige kunder, prospect, prospects, prospekt: prospect
lead, leads, leadsene, leadgenerering: lead
viral, viralt, virale, engagement: viral
forhandl, forhandle, forhandler, forhandling, forhandlinger, genforhandl*: negotiation
indvending, indvendinger, indsigelse, indsigelser: objection
uddannelse, uddannelsen, undervis, undervise, undervisning, undervisningen, kursus, kurser, kurset, elever, eleverne, elev, studerende, studie, studiet, laerer, laerere, laering, skole, skolen, traening, kompetenceudvikling, efteruddannelse, traen, laer, laere: training course
workshop, workshops, workshoppen, temadag: workshop
forklar*, forklaring, hvad betyder, hvad vil det sige, uddyb: explain
kunst, kunsten, kunstvaerk*, kunstner, maleri, malerier: art
musik, musikken, sangtekst, sange, melodi, komponer: music
animation, animationer, animeret, animerede, animer, animere, gif: animation
bevaegelse, bevaegelser, motion graphics: motion
vidensbase, vidensbank, vidensdatabase, videndatabase, wiki, hjaelpeartikel*, hjaelpecenter: knowledge base
faq, ofte stillede sporgsmal, hyppige sporgsmal, sporgsmal og svar: faq
konto, konti, kontoen, kontoplan, noglekunde, noglekunder: account
afstem*, afstemning, bankafstemning*, kontoafstemning*, kontoudtog*: reconciliation
manedsafslutning*, manedslukning*, manedsluk, periodeafslutning*, arsafslutning*, luk maneden, lukke maneden, manedsregnskab*, periodelukning*: month close accounting
afvigelse, afvigelser, budgetafvigelse*, varians: variance
automatiser*, automatisering, automatisk, workflow, workflows, arbejdsflow*, zapier, n8n, flow: workflow automation
kundefeedback, feedback, tilbagemelding, tilbagemeldinger, kundeanmeldelse*, sporgeskemasvar*, surveysvar, kundeudtalelse*: survey feedback
datarens*, rens data, rense data, rens, rense, dublet, dubletter, dubletterne, ryd op i data, datavask, vask data: data cleaning
pressemeddelelse*, pressemateriale*, presseomtale: press release
fondsansogning*, fondsansogninger, projektansogning*, tilskud, stotteansogning*, bevilling, bevillinger, legat, legater, legatansogning*, puljeansogning*, innovationsfond*, fondsmidler, stotte fra fond: grant proposal
speciale, specialet, bachelorprojekt*, bacheloropgave*, kandidatspeciale*, afhandling, afhandlingen, phd, essay, opgave til studiet, eksamensopgave*, stil, dansk stil, srp, sso: thesis paper
citat, citater, citer, citere, referenceliste*, litteraturliste*, fodnote, fodnoter, apa, henvisning, henvisninger: citation
podcast, podcasts, podcasten, podcastafsnit: podcast
transskriber*, transkriber*, transskription, transkription, transskribering, lyd til tekst, tale til tekst, udskriv lyd: transcribe transcript
logo, logoet, logoer: logo design
ikon, ikoner, ikonet: icon
spil, spillet, computerspil, spiludvikling, mobilspil, unity: game development
mobilapp*, mobil app, mobil, app til iphone, android, androidapp, iphone, iphoneapp, ios, telefonapp: mobile app
smart contract, smart contracts, smarte kontrakter, smart kontrakt, solidity: smart contract
maskinlaering, machine learning, ai, kunstig intelligens, neurale netvaerk, neuralt netvaerk, deep learning, ai model, sprogmodel, sprogmodeller: machine learning model
prompt, prompts, prompten: prompt
chatbot, chatbots, chatbotten, bot, botten, assistent, ai agent, ai agenter: chatbot agent
api, apiet, apier, rest api, endpoint, endpoints: api
docker, dockerfile, kubernetes, k8s, container, containere, containers: docker kubernetes
refaktorer*, refactor*, refaktorering, ryd op i koden, ryd op i kode: refactor
code review, kodegennemgang*, kodereview*, gennemga koden, gennemga min kode, gennemga kode, gennemga kod*: code review
commit, commits, git, committe: commit
pull request, pull requests, merge request: pull request
lektionsplan*, undervisningsplan*, undervisningsforlob*, lektion, lektioner, laereplan*, arsplan, laeringsmal*, time i klassen: lesson plan training
quiz, prove, eksamen, eksamenssporgsmal*, proven, multiple choice: quiz
grammatik, grammatiske, stavefejl*, stavning, korrektur, korrekturlaes*, sprogfejl*, slafejl*, kommafejl*, kommaer, kommatering, sproglig: grammar proofread
tone of voice, tone, tonen, toneleje, brandstemme*, sproglig tone, skrivestil*: tone of voice
infografik, infografikker, infographic: infographic
mockup, mockups, wireframe, wireframes, prototype, prototyper, skitse, skitser: mockup wireframe
datamodel, datamodeller, databaseskema*, er diagram: data model
penetrationstest*, pentest, pentests, sikkerhedstest*, sikkerhedsgennemgang*: pentest security
haendelse, haendelser, haendelsesrapport*, nedbrud, nedbruddet, driftsforstyrrelse*, postmortem, post mortem, incident, incidents: incident postmortem
arkitektur, arkitekturen, systemarkitektur, softwarearkitektur: architecture
frontend, brugerflade, brugerfladen, graenseflade, react, komponent, komponenter: frontend
browser, browseren, scrape, scraping, webscraping, skrab: browser
overvag*, overvagning, alarmer, alarm, log, logs, logfil, logfiler: monitoring
migrer*, migrering, migration, flyt, flytte, flytning, opgradere, opgradering: migration
skabelon, skabeloner, skabelonen, template, templates: template
tjekliste*, checkliste*, to do liste, huskeliste*: checklist
politik, politikker, retningslinje, retningslinjer: policy
begivenhed, begivenheder, event, events, eventet, messe, messen, arrangement, arrangementer, arrangementet, firmafest, julefrokost, reception: event
webinar, webinarer, webinaret: webinar
influencer, influencere, influencermarketing: influencer
historie, historien, historier, storytelling, fortaelling, novelle: story
bryllupstale*, konfirmationstale*, takketale*, festtale*, fodselsdagstale*, en tale, tale til, talen: speech
slogan, slogans, tagline, payoff: tagline
positionering, positioner: positioning
vaerditilbud, value proposition, usp, salgsargument, salgsargumenter: value proposition
forsikring, forsikringer, forsikringen: insurance
ejendom, ejendomme, bolig, boliger, boligen, lejlighed, lejligheder, husleje, lejer, lejere, ejendomsmaegler: estate
abonnement, abonnementer, abonnementet, abonnent, abonnenter: subscription
energi, energien, solceller, solenergi, elforbrug, vindmoller: energy
klima, klimaet, baeredygtig*, baeredygtighed, miljo, co2, esg: climate sustainability
kraeft, brystkraeft, lungekraeft, tumor: cancer
mutation, mutationer, genvariant, genvarianter: mutation variant
molekyle, molekyler: molecule compound
kemi, kemisk, kemiske: chemistry
fysik, fysikken: physics
matematik, matematikken, matte: math
robot, robotter, sensor, sensorer: robot sensor
aktiehandel, trading, daytrading: trading
bank, banken, banker, bankerne: bank
lan, lanet, lanene, kredit, gaeld, afdrag, boliglan: credit debt
spar, spare, opsparing, besparelse, besparelser: savings
margin, daekningsbidrag, daekningsgrad, avance, rentabilitet, lonsomhed, profit: margin profit
varemaerkeregistrering*, patent, patenter, ophavsret, licens, licenser: trademark copyright license
refusion, returnering, returvarer, retur, refundering, tilbagebetaling, returpolitik: refund
svindel, bedrageri, svindler: fraud
case, casen, cases, kundecase*, casestudie*: case study
overskrift, overskrifter, titel, titler, titlen, rubrik: headline title
thumbnail, thumbnails, miniaturebillede*: thumbnail
portfolio, bio, biografi: portfolio profile
tilfredshed, kundetilfredshed*, medarbejdertilfredshed*, nps: satisfaction nps
motivation, motiver*, motivationen: motivation engagement
konflikt, konflikter, konflikten: conflict
hjemmearbejde*, fjernarbejde, hybridarbejde: remote
vaelg*, valg, valget: set
ekspert, eksperter, specialist, afdeling, afdelinger, afdelingen, konsulent, konsulenter: professional
kort over, landkort, placering, lokation: location map
julekampagne*, julekalender, sommerkampagne*, saeson: seasonal
definer*, bestem, fastlaeg*, fastsaet*: set
undskyldning, undskyld, lykonsk*, tillykke, takkebrev*, takkekort*: apology message
invitation, invitationer, inviter*, indbydelse, indkaldelse: invitation event
underskrift, underskrive, underskriv, signatur: signature
skaermbillede*, screenshot, screenshots: screenshot
bog, bogen, boger, ebog, eboger, e bog: book
bornehave, bornebog*, borneboger: children
kunderegist*, crm: crm
opdater*, opdatering: update
salgsmanus*, telefonmanus*: sales script
indholdskalend*, indholdsplan*, content plan, contentplan, contentkalender, content calendar: content calendar
projekt, projekter, projektet, projekterne: project
produkt, produkter, produktet, produkterne, vare, varer, varen, service, ydelse, ydelser: product
vaerktoj, vaerktojer: tool
opgave, opgaver, opgaven, opgaverne: task
team, teams, teamet, hold sammen: team
sporgsmal, sporgsmalet, sporgsmalene: question
info, information, informationer: information
eksempel, eksempler: example
liste, lister, listen, oversigt, overblik: list
maned, maneder, maneden, manedlig, manedlige, manedligt: month
uge, uger, ugen, ugens, ugentlig, ugentlige: week
ar, aret, arets, arlig, arlige: year
dagen, dagens: day
kvartal, kvartaler, kvartalet, kvartalets: quarterly
tidsforbrug, tidsregistrering, timeseddel: time
person, personer, menneske, mennesker, folk: people
online, internet, internettet, nettet, digital, digitalt, digitale: web
engelsk, dansk, tysk, svensk, norsk, fransk, spansk: english
blockchain, krypto, kryptovaluta: blockchain
klasse, klassen, klasser, klassetrin: student
behandling, terapi: treatment
bryllup, brylluppet: event
udstede faktura, udsted faktura: invoice
lonforhandling*: compensation negotiation
kundeundersogelse*: customer survey
tidslinje, milepael, milepaele: timeline
backup, backups, sikkerhedskopi*: backup
profil, profilen, profiler, linkedinprofil: profile
selskabsform*, virksomhedsform*, enkeltmandsvirksomhed: legal
for dyr, for dyre, for dyrt: objection pricing
forladte indkobskurv*, forladte kurve*, forladt kurv*, forladte kurv*: cart ecommerce conversion
indkobskurve, indkobskurven: ecommerce
biologi: biology
anbefalingsbrev*, anbefaling, anbefalinger, udtalelse om medarbejder: recommendation letter
kommune, kommunen, myndighed*, klagesag*: government letter
vaerdiansaet*, vaerdisaet*: valuation
opgaveark*, arbejdsark*: lesson plan training
`,
};
