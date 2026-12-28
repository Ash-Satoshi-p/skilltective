export default {
  code: 'sv', name: 'Svenska', compounds: true,
  hint: /^(?!.*\b(og|jeg|ikke|til|av en|hva|hvad)\b).*\b(och|att|inte|jag|mitt|mina|vart|vara|hur|fran|nagon|nagot|nagra|behover|hjalp|gor|skulle|vill ha|ar|eller|vad|varfor|vilken|vilka|till|forbattra|battre|oss|den har|det har|de har|mote\w* med|\w{3,}(isera|ibera|igrera|mera|rdera|kolla|granska))\b/,
  suffixes: ['arnas', 'ernas', 'andets', 'heten', 'ornas', 'andet', 'arna', 'erna', 'orna', 'ande', 'ens', 'ets', 'ans', 'ar', 'er', 'or', 'en', 'et', 'na', 'ts', 'ns', 'n', 't', 's', 'a'],
  stop: `en ett den det de dem dom denna detta dessa och eller men om att som for fran till i pa av med utan under over mellan genom vid mot hos efter innan fore sedan nar dar har hit dit var vart varifran hur vad vem vilka vilken vilket varfor ifall eftersom medan saledes alltsa samt bade varken antingen
jag du han hon hen vi ni man mig dig honom henne oss er sig min mitt mina din ditt dina hans hennes var vart vara er ert era sin sitt sina deras ratt ratta avsluta avslutar avslutat fungerar fungera funkar mar stalla staller stall berattar hogre lagre betalt syskon syster bror ta bort radera dalig daligt daliga berattade beratta skamt korrekt forstar unga ungdomar lagga till
ar vara varit blir bli blev blivit ha har hade haft kan kunna kunde ska skall skulle vill ville vilja maste bor borde far fa fick fatt behover behova behov behovs onskar gor gora gjort gjorde skapa skapar skapat skapande ta tar tog fram framtagning tagit ge ger gav ge mig hjalp hjalpa hjalper hjalpt soker soka letar leta hitta hittar finns finnas finna komma kommer kom ga gar gick sag saga sager visa visar visas anvand anvanda anvander anvands generera ordna fixar satt satta satter lagg lagga lagger ut upp ner in igen ihop ihag bort hem borta borja borjar vet veta tycker tycka tanker tanka forsoker forsoka pagar
inte ej aldrig alltid ofta ibland redan nu da sen idag imorgon igar ikvall kvall snart bara aven ocksa sa san sant sadan sadana sadant mycket mer mest mindre minst lite fa nagon nagot nagra ingen inget inga all allt alla varje hela hel helt annan annat andra samma sjalv sjalva egen eget egna bland kring runt enligt samt per via cirka ungefar kanske ganska valdigt riktigt verkligen garna tack hej hejsan snalla vanligen valkommen mvh okej ok ja nej jo
bra battre bast basta god gott goda ny nytt nya fin fint fina snygg snyggt snygga perfekt perfekta enkel enkelt enkla latt latta svart  stor stort stora storre storsta liten litet sma kort korta lang langt langa langre snabb snabbt snabba viktig viktigt viktiga viktigaste olika speciell specifik specifikt specifika tydlig tydligt tydliga konkret konkreta lamplig lampliga lampligt passande trevlig trevligt trevliga vanlig vanliga vanligt senaste nasta forra kommande tidigare aktuell aktuella gammal gammalt gamla vacker intressant rolig roligt roliga
en tva tre fyra fem sex sju atta nio tio elva tolv tjugo hundra tusen forsta tredje fjarde par flera fler manga antal
sak satt sattet gang ganger typ slags del delar  anledning grund hjalpmedel  utifran baserat baserad gallande angaende utav handlar innehaller innehalla inklusive sasom exempelvis tex bl dvs osv mm
art barn slut fart gift kind hall rum mat glass god dog not bad kock semester bil hus hund katt stad huvudstad sol regn vader vadret recept kottbullar gratis sjunga  klok ses kul kan ju val nog las laser hot rest where tid tider dagens glad
infor inom utanfor ovan nedan trots darfor lagt lagts lagar heter hette helg helgen trivsel peka pekar sant syfte syftet inriktning galler innan resultat resultatet resultaten hog hogt hoga lagt manskligt professionell professionellt professionella formell formellt vanligt gaste gast vagen vag hjalpsam steg steget vart klart klar klara fardig fardigt sin tack tacksam vars vilkas stadar  slutet mitten nara langst motion motioner later stel forbereda forbered kontor kontoret standard standardmassig overgivna startar sager svarade`,
  words: `
bokningsfunktion*, bokningssystem*: feature
acceptanskriteri*: user story
jobb, jobbet, tjanst, tjansten, tjanster, befattning*, roll, rollen, arbete, arbetet, yrke, anstallning*, karriar: job
jobbannons*, platsannons*, rekryteringsannons*, annons* for tjanst*, tjansteannons*, arbetsbeskrivning*, befattningsbeskrivning*, rollbeskrivning*, kravprofil*, lediga tjanst*, ledig tjanst*, lediga jobb: job posting
jobbansok*, ansokan, ansokningar*, ansok*, soka jobb, soker jobb, arbetsansok*: job application
anstallningsintervju*, jobbintervju*, arbetsintervju*, rekryteringsintervju*, intervjufrag*: interview candidate
kandidat, sokande, arbetssokande: candidate
rekryter*, hr, headhunt*, anstalla, anstaller, bemanning*, talangforsorj*: recruiting
cv, cvt, meritforteckning*, resume, levnadsbeskrivning*: resume
personligt brev, personliga brev*, foljebrev*, ansokningsbrev*, motivationsbrev*: cover letter resume
medarbetar*, anstalld*, personal, personalen, personalens, kollega, kollegor*, arbetstagar*, praktikant*, stab: employee
onboarding*, introduktion, inskolning*, introducera*, nyanstalld*: onboarding
granska*, granskning, bedom*, recension, recenser*, utvardera*, utvardering, omdome: review
medarbetarsamtal*, utvecklingssamtal*, lonesamtal*, prestationsbedomning*, resultatsamtal*, prestationsutvardering*: performance review
lon, lonen, loner*, ersattning, formaner*, bonus, lonesattning*, loneokning*, lonepaslag*: compensation
loneutbetal*, lonehantering*, lonekorning*, lonelista*, lonespecifikation*: payroll
semesterpolicy*, ledighet*, foraldraledig*, sjukfranvaro*, franvaro*, sjukskriv*: leave policy
uppsagning, sager upp, sager jag upp, sager man upp, sag upp*, saga upp*, avsked*, varsel*, varsla*, avsluta anstallning*: termination
text, texten, texter, texterna, texts, copy, copywriting, formulering*, brodtext*, produkttext, innehall*, beskrivning, produktbeskrivning: copy
skriv, skriva, skriver, skrivit, skrivna, skrivning, skriven, forfatta*, formulera*, nedteckna*: write
skriv om, skriva om, skriver om, omskriv*, omformulera*, redigera*, redigering*, korta ner, korta ned, forenkla*, bearbeta*, parafras*: rewrite edit
forbattra*, forbattring*, forbattrar, vassa, vassa till, forfina*, slipa*, finslipa*, utveckla, utvecklar, oka, okar, minska, minskar, hoj, hoja, sank, sanka, saknar: improve
optimera*, optimering*, snabba upp: optimize
langsam*, jattelangsam*, seg, segt, sega, trog*: slow performance
prestanda: performance
sammanfatta*, sammanfattning*, summera*, summering*, resumera*, tldr, huvudpunkt*, nyckelpunkt*: summarize
oversatt*, oversattning*, tolka*, tolkning*: translate
brev, brevet, brevmall*, skrivelse*: letter
meddelande, sms, smset, avisering*, notis*, notifikation*, dm: message
internkommunikation*, intern kommunikation, internt meddelande, intranat*: internal comms
nyhetsbrev, utskick*, mejlutskick*, mailutskick*: email newsletter
newsletter*: newsletter
mejlserie*, mailserie*, mejlsekvens*, mailsekvens*, epostsekvens*: email sequence
mejl, mail, mailet, mailen, maila, mailar, mailtext*, epost, e post*, e mail*, email*, korrespondens*: email
inkorg*, inbox*, gmail, outlook: email inbox
svar, svaret, svara, svarar, besvara*, svarsmejl, svarsmail*, aterkoppla: response
mejlutkast*, mailutkast*, utkast, kladd, kladden: email draft
motesanteckning*, motesprotokoll*, protokoll, minnesanteckning*, anteckning, anteckna*, referat, motesreferat*: meeting notes
mote, motet, moten, motena, motes, sammantrade*, avstamning, konferens, standup*, teamsmote*, zoommote*, styrelsemote*: meeting
samtal, konversation, dialog, prata, diskussion*: conversation
kalender, bokning, boka, bokar, boka in, motesbokning*, motestid*, tidsbokning*: calendar
schema, schemat, scheman, arbetsschema*, schemalagg*, skiftschema*: schedule
presentation, presentera*, foredrag, dragning*: presentation
powerpoint, pptx, ppt: powerpoint
bildspel, slides, sliden, slide, pitch deck*, pitchdeck*, deck: slides
kalkylark, kalkylblad*, kalkyl, kalkylen, spreadsheet*, google sheets: spreadsheet
excel, xlsx, xls, csv, excelfil*, excelark*: excel
formel, formler*, formeln, excelformel*, makro: excel formula
tabell: table
diagram, graf, grafen, grafer*, stapeldiagram*, cirkeldiagram*, linjediagram*: chart
flodesschema*, organisationsschema*, processkarta*: diagram
dashboard, instrumentpanel*, oversiktspanel*, styrkort*: dashboard
data, datan, datat, dataset, datamangd*, siffror, uppgifter*, information om, underlag*: data
nyckeltal, matetal, kpi, kpier*, matvarde*: metrics kpi
omsattning, intakt, forsaljningsintakt*: revenue
forsaljning, salj, salja, saljer, saljare*, saljteam, saljmote*, saljchef*, saljpitch*, avslut, affaren: sales
kund, kunden, kunder, kunderna, kunders, kundens, kundernas, konsument, kopare*: customer
kundtjanst, kundservice, kundsupport*, kundvard*, helpdesk*, supporten, support, supportteam*: customer support
klagomal, reklamation, reklamera*, supportarende*, arende, missnojd*, arg kund, arga kund*, kundklagomal*: complaint support ticket
anvandarresa*, kundresa, kundresor*: customer journey
kundprofil*, idealkund*, drommkund*: customer profile
offert, anbud, prisforslag*, affarsforslag*, kostnadsforslag*: proposal quote
upphandling, forfragningsunderlag*, anbudsforfragan*, rfp: rfp proposal
faktura, fakturor, fakturer*, kvitto, kvitton: invoice
betalningspaminnelse*, obetald*, inkasso*, forfallen*, forfallna*, forsenad* betalning*, kravbrev*: invoice payment reminder
betalning, betala, utbetalning*: payment
bokforing, bokfor*, redovisning, redovisa*, ekonomiassistent*, huvudbok, verifikation*, kontering*, kontera*: accounting
arsredovisning*, balansrakning*, resultatrakning*, bokslut*, arsbokslut*, delarsrapport*, vinst, forlust: financial statement
budget: budget
kostnad, utgift, omkostnad*: cost
pris, priset, ta betalt, priser, priserna, kosta, kostar, prissatt*, prislista*, prismodell*, prisstrategi*, taxa, avgift, timpris*: pricing
skatt, moms, momsen, momsdeklar*, deklar*, inkomstskatt*, avdrag*: tax
finans, pengar, ekonomi, ekonomin, ekonomisk*, privatekonomi*, hushallsekonomi*: financial
kassaflod, likviditet, cash flow: cash flow
investerare, affarsangel*, riskkapital*, finansiar*: investor
investering, investera*, aktier*, aktie, aktieportfolj*, fonder, fond, borsen: investment
kundregist*, crm*: crm
saljmanus*, ringmanus*: sales script
ringlist*: outreach prospecting
uppdater*: update
innehallskalend*, innehallsplan*, publiceringsplan*, content calendar: content calendar
kontrakt, avtal, overenskommelse, hyresavtal*, anstallningsavtal*, klausul, villkor: contract
sekretessavtal*, sekretessforbindelse*, nda, konfidentialitetsavtal*, tystnadsplikt*: nda
juridisk*, juridik, jurist, lag, lagen, lagar*, lagstiftning*, advokat, ratt, ratten, rattslig*, rattsfall*, tvist, domstol, stamning*: legal
gdpr, dataskydd, integritet, personuppgift, cookie, cookies, sekretess: privacy gdpr compliance
regelefterlevnad*, efterlevnad*, compliance*, regelverk, regler, iso, certifiering, standarder*, foreskrift*: compliance
revision, internrevision*, audit*: audit
sakerhet, saker, sakra, sakert, sakrare, it sakerhet*, cybersakerhet*, informationssakerhet*, krypter*: security
sarbarhet, sakerhetshal*, sakerhetslucka*, dataintrang*, dataläck*, lacka*: vulnerability
losenord, inloggning, logga in, autentisering, autentiser*, behorighet, login*, oauth, bankid: authentication
foretag, bolag, aktiebolag, organisation, koncern, arbetsplats, firma: company
verksamhet, affar, affarer, affars*, naringsidkare*, egenforetagare*, entreprenor, butik, butiken, butiker, startup, naringsliv, smaforetag*: business
affarsplan, verksamhetsplan*: business plan
affarside*, affarsmodell*: business idea
strategi: strategy
marknad, marknaden, marknader*, bransch, marknadsandel*: market
marknadsundersokning*, marknadsanalys*, omvarldsanalys*, omvarldsbevak*, marknadsresearch*: market research
konkurrent, konkurrens, konkurrera*: competitor
swot*: swot analysis
forskning, forska*, research, undersok*, efterforsk*, utred*, utredning, kartlagg*: research
forskningsfraga*, fragestallning*, hypotes, forskningsproblem*: research question
vetenskap*, akademisk*, experiment, forsok, laboratori*: scientific
artikel, artiklar, blogg, blogginlagg*, kronika*: article
litteratur, litteraturstudie*, litteraturoversikt*, litteratursok*: literature
kalla, kallor, kallan, kallhanvisning*, kallforteckning*: source citation
intervju, intervjua*: interview
enkat, undersokningsformular*, frageformular*: survey
malgrupp, persona, personas: audience persona
anvandare, anvandarna*, anvandarens, user, users: user
anvandarundersok*, anvandarintervju*, anvandartest*, anvandarstudie*: user research
anvandbarhet*, anvandarvanlig*, anvandarupplevelse, ux, lattanvand*: usability
tillganglighet, tillganglig, tillgangligt, tillgangliga, wcag, skarmlasare*, synskad*, funktionsnedsatt*, funktionsvari*: accessibility
design, designa*, designen, designer, formgiv*, utseende*, grafisk*, granssnittsdesign*, ui, layout*: design
designsystem: design system
varumarkesmanual*, grafisk profil, grafiska profil*, grafisk manual, visuell identitet*, varumarkesriktlinj*, brand guidelines: brand guidelines
varumarke, branding*: brand
farg, farger, fargen, fargpalett*, fargschema*, palett, fargkod*: color
bild, bilden, bilder*, bilderna*, foto, fotografi, illustration, illustrera*, teckning, rita, ritning*, produktbild*: image
bakgrund, bakgrunden, bakgrundsbild*, frilagg*: image background
video, film, filmen, filmer*, filmklipp, klipp, klippa, filma, reels, reel, reklamfilm*, videoklipp*, videoredigering*: video
textning, undertext, textremsa*, texta: subtitles captions
bildtext*, captions: captions
ljud, ljudet, ljudfil*, inspelning, spela in, inspelad*, rostmemo*, ljudinspelning*, audio: audio
rost, rosten, roster*, speakerrost*, talsyntes*, voiceover*: voice
affisch, poster, planscher*, plansch, flygblad*, flyer, broschyr, banner, skylt*: poster design
annons, reklam, annonsering*, annonsera*, google ads, facebook ads, ads: ad creative
kampanj: campaign
marknadsfor*, marknadsforing, marketing*, pr plan: marketing
sociala medier, sociala medie*, sociala kanaler, social, sociala, instagram, facebook, linkedin, tiktok, inlagg, insta, hashtag: social
seo, sokmotor, sokmotoroptimer*, synas pa google, synas battre pa google, hogre pa google, hogre i google, sokresultat*, syns, synas, pa google, i google, ranka*, rankning*, sokord* rank*, synlighet*, google rank*: seo
sokord, nyckelord, sokfras*, keyword*: keyword seo
trafik, trafiken, webbtrafik*, besokare, besokarna*, besok, sidvisning*: traffic
registrering, registrera*, anmalan, anmalning*, anmal, anmala*, signup*: signup
formular, webbformular*, kontaktformular*, blankett*, anmalningsformular*: form
konvertering, konvertera besokare, konverterar, konverteringsgrad*: conversion
a b test*, ab test*, abtest*: ab testing
landningssida, landningssidor*, landing page*, saljsida*, malsida*: landing page
sida, sidan, sidor, webbsida*, undersida*: page
webbplats, hemsida, hemsidor, webb, webben, sajt, startsida*, wordpress*, site*: website
webbutik, webshop*, webbshop*, natbutik*, e handel*, ehandel*, natbutiken, onlinebutik*, shopify*, varukorg*, kassan: ecommerce
app, appen, appar*, applikation, program, programmet, programvara, mjukvara, mjukvaru*: app
kod, koden, koda, pythonkod*, javascriptkod*, javakod*, kodning*, kodbas*, kallkod*, programmera*, programmering*, utvecklare, programmerare, skript, script: code
bugg, bug, bugs, felsok*, debug*, felmeddelande, krasch*, fungerar inte, funkar inte, error*: bug debugging
fel, felet, atgarda*, laga, lagar bugg*, fixa, fix, los, losa, loser, losning*, reparera*, rattar, problem, problemet: fix
test, testa, testet, tester, testerna, testning*, testfall, testar: testing
enhetstest*, unittest*, unit test*, integrationstest*: testing coverage
bygg, bygga, bygger, byggt, bygge*, konstruera*: build
databas, sql, postgres*, mysql: database
sql fraga*, databasfraga*, sqlfraga*, query, queries: query
integration, integrera*, koppla, kopplar, koppla ihop, koppling, ansluta, webhook*: integration
server, servrar*, hosting*, webbhotell*, backend*, drift*: server
moln, molnet, molntjanst*, molnbaserad*, cloud*, aws, azure: cloud
driftsatt*, deploy, produktionssatt*, lansera till produktion, publicera appen, rulla ut, utrullning*: deploy
dokumentation, dokumentera*, readme: documentation
dokument, word, worddokument*, wordfil*, docx, handling, handlingar*: document
guide, manual, handbok, instruktion, lathund*, steg for steg, bruksanvisning*, tutorial*, vagledning*: guide documentation
fil, filen, filer, filerna*, bifogad*, bilaga, bilagor: file
pdf*: pdf
mapp, mappen, mappar, katalog, mappstruktur*: folder
organisera*, sortera*, sortering*, stada, stadar upp, rensa*, ordning, ordning och reda, strukturera*, kategorisera*, arkivera*: organize clean
sla ihop, slar ihop, sla samman, sammanfog*, kombinera*, foga ihop, satt ihop, satta ihop: merge
dela upp, dela, delar upp, splitta*, uppdelning*: split
fyll i, fylla i, fyller i, fyll, ifylln*: fill
konvertera*, omvandla*, gor om till: convert
extrahera*, plocka ut, dra ut, hamta ut, skanna*, inskannad*, ocr: extract
planera*, planering*, plan, planen, planer, tidsplan, tidplan*: planning
projektplan*, projektledning*, gantt*, projektstyrning*, projektledar*: project plan
roadmap, handlingsplan, fardplan*, utvecklingsplan*, atgardsplan*: roadmap plan
mal, malen, malet, malsattning*, malformul*, okr, okrer, kvartalsmal*, delmal*: goals okr
prioriter*, prioritet, prioriteringslista*: prioritization
funktion, feature: feature
krav, kraven, kravspec*, kravspecifikation*, specifikation, prd, specar*, spec: requirements spec
anvandarberattelse*, anvandarhistori*, user stor*: user story
sprint, backlog, scrum, agil*: sprint planning
produktide*, ide, iden, ideer, ideerna, innovation: idea brainstorm
brainstorm*, brainstorma*, hitta pa, kom pa, komma pa, kreativ*, idegenerer*, inspiration*, spana: brainstorm
namn, namnet, namnge*, namnforslag, foretagsnamn*, produktnamn*, doping: name
domannamn, doman, domaner*, domanen: domain name
lansering, lansera*, slapp, slappa, produktlansering*, marknadsintro*: launch
tillvaxt, vaxa, vaxer, skala upp, expander*, expansion: growth
uppsagda kund*, avslutar kund*, kunder avslut*, kunderna avslut*, kunder lamnar, kunder som lamnar, lamnar kund*, avhopp*, avsluta prenumeration*, avslutar sin prenumeration, saga upp abonnemang*, sager upp sin*, sager upp prenumeration*, kundtapp*, tappa kund*, tappar kund*, churn, avbestall*, avbokning*, kundbortfall*: churn cancellation
lojalitet, behalla kund*, kundlojalitet*, retention*, stamkund*: retention
process, processer, rutin, rutiner, rutinen, arbetssatt*, sop: process
risk, riskbedomning*, riskanalys*, hotbild*: risk
kontroller*, kontroll, kolla, kollar, verifiera*, ga igenom, gar igenom, genomgang*, titta pa, titta: review
analys, analysera*: analysis analyze
jamfor*, jamforelse: compare
rakna*, berakna*, berakning, utrakning*, kalkylera*, rakna ut: calculate
prognos, prognosti*, forutsag*, forutse*, prediktion*: forecast
statistik, statistisk*, signifikans*, medelvarde*, median*, standardavvikelse*: statistical
regression, korrelation*, anova, t test*: regression statistical
lakemedel, medicin, substans*, preparat*, farmac*, apotek*: drug
patient, klinisk*, symptom, symtom, diagnos, journalanteckning*: patient clinical
vard, varden, sjukvard, halso och sjukvard*, sjukhus, vardcentral, klinik, lakare*, sjukskoterska*, sjukskoterskor*, tandlakar*, tandvard*, omsorg, aldreomsorg*, medicinsk*: healthcare
protein, enzym: protein
cell, celler*, cellen, encells*, cellkarn*: cell
gen, gener, generna*, genen, genom, genetik, genetisk*, dna, rna, sekvensering*: gene
halsa, halsan, halsosam*, psykisk halsa, friskvard*, valmaende*: health
samarbete, samarbeta*, partnerskap*, partner, samverkan*: collaboration
leverantor, inkop, underleverantor*, grossist*: vendor
lager, lagret, lagersaldo*, lagerhantering*, inventar*, inventering, lagerniva*, varulager*: inventory
frakt, leverans, logistik, transport, paket*: shipping
veckorapport, veckobrev*, veckosammanfattning*, veckouppdatering*: weekly report
statusrapport*, statusuppdatering*, lagesrapport*, projektstatus*, framsteg*, lagesuppdatering*, status, statusen: status update
rapport, redogorelse*: report
intressent: stakeholder
ledning, ledningsgrupp, styrelse, vd, vdn, direktor, ledarskap, ledare: leadership executive
chef, teamledare, gruppchef*: manager
daglig*, dagligen, varje dag, dagbok*: daily
uppfolj*, folj upp, folja upp, paminn*, paminnelse*: follow-up
kall, kallt: cold
kallmejl*, kallmail*, kalla mejl, kalla mail, kallt mejl, kallt mail, kallringning*, kalla samtal, nykundsbearbetning*, kundbearbetning*, prospekter*, prospektering*, hitta nya kunder, fa nya kunder, na nya kunder: outreach prospecting
prospekt, prospekten, prospects, potentiell* kund*, mojliga kunder: prospect
lead, leads, leadsen, leadet, leadsgenerer*: lead
viral*: viral
forhandl*, forhandling, omforhandl*: negotiation
invandning*: objection
utbildning, utbilda*, kurs, kursen, kurser, undervis*, studie*, student, elev, elever, larare*, skola, skolan, larande*, trana, traning, traningsprogram*: training course
workshop, workshopp*: workshop
forklara*, forklaring, beratta hur, vad betyder, hur fungerar: explain
konst, konstverk*, konstnar*, malning*: art
musik, laten, latar, latskriv*, sang*: music
animation, animera*, animerad*, gif, giffar: animation
rorelse*, rorlig*, motion: motion
kunskapsbank*, kunskapsbas*, kunskapsdatabas*, wiki, hjalpartikel*, hjalpcenter*: knowledge base
faq, vanliga fragor, fragor och svar: faq
konto, kontot, konton*, nyckelkund*: account
avstamning av konto*, bankavstamning*, kontoavstamning*, avstam*, stam av, stamma av, kontoutdrag*: reconciliation
manadsbokslut*, manadsstangning*, manadsavslut*, periodstangning*, stanga manaden, kvartalsbokslut*: month close accounting
avvikelse, budgetavvikelse*, differens*: variance
automatiser*, automatisering, automatisk*, arbetsflode, workflow, zapier, n8n, flode, floden: workflow automation
kundfeedback*, feedback, aterkoppling, synpunkt*, kundomdome*, kundrecension*, enkatsvar*, enkatresultat*: survey feedback
datastadning*, datatvatt*, stada data*, rensa data*, tvatta data*, dubblett, dublett*, stada datan: data cleaning
pressmeddelande, pressrelease*, pressinbjud*: press release
bidragsansok*, bidrag, anslag*, stipendi*, vinnova*, eu bidrag*, projektansok*, forskningsansok*, finansieringsansok*: grant proposal
uppsats, examensarbete, kandidatuppsats*, masteruppsats*, avhandling, gymnasiearbete*, exjobb*, essa, essan, rapportskriv*: thesis paper
citat, citera*, referenslista*, referens, referenser*, fotnot*, apa, harvard*: citation
podcast, podd, poddavsnitt*, pod: podcast
transkriber*, transkription*, skriv ut inspelning*, ljud till text, tal till text: transcribe transcript
logo, logotyp, logga, loggan, loggor, logon, foretagslogo*: logo design
ikon: icon
spel, spelet, datorspel, spelutveckling*, mobilspel*, unity: game development
mobilapp*, mobil app, mobil, iphoneapp*, androidapp*, android, iphone, ios: mobile app
smarta kontrakt, smart kontrakt, smart contract*, solidity: smart contract
maskininlarning, machine learning, ai, artificiell intelligens, neurala natverk*, neuralt natverk, djupinlarning*, ai modell*, ml modell*, sprakmodell*: machine learning model
prompt: prompt
chatbot, chattbot, bot, botten, assistent*, ai agent*: chatbot agent
api, apiet, apier, rest api, endpoint*: api
docker, kubernet*, k8s, container: docker kubernetes
refaktor, refactor*, stada koden, stada upp koden: refactor
kodgranskning*, kodgransk*, granska koden, granska min kod, granska kod*, code review*: code review
commit*, git, committa*: commit
pull request*, pr, merge request*: pull request
lektionsplan*, lektion, lektioner, undervisningsplan*, kursplan*, laroplan*, larandemal*: lesson plan training
prov, tenta, quiz, provfragor*, laxforhor*: quiz
grammatik, rattstav*, stavfel, stavning*, korrekturlas*, korrlas*, sprakgransk*, rattstavning*, skrivfel*, sprakfel*, kommatering*: grammar proofread
tonalitet*, tonlage*, ton, tonen, varumarkesrost*, tilltal*, skrivstil*: tone of voice
infografik: infographic
mockup, wireframe, prototyp, skiss, tradskiss*: mockup wireframe
datamodell*, databasschema*, er diagram*: data model
penetrationstest*, pentest*, sakerhetstest*, intrangstest*, sakerhetsgranskning*: pentest security
incident, driftstorning*, driftstopp*, postmortem*, post mortem*, haverirapport*, avbrott: incident postmortem
arkitektur, systemarkitektur*: architecture
frontend, granssnitt, react*, komponent, anvandargranssnitt*: frontend
webblasar, skrapa*, webbskrapning*, scraping*: browser
overvak*, larm, larmet, logg, loggar, loggfil*: monitoring
migrera*, migrering, flytta*, uppgradera*: migration
mall, mallen, mallar: template
checklista, checklistor*, att gora lista*: checklist
policy, policyer*, riktlinje: policy
evenemang, event, eventet, massa, massan, tillstallning*, foretagsfest*, konferensprogram*: event
webbinari, webinar*: webinar
influencer, influerare*: influencer
berattelse, historia, historien, storytelling*, novell*: story
tal, talet, tacktal*, festtal*, brollopstal*, anforande*: speech
slogan, tagline*, devis: tagline
positioner*, positionering: positioning
vardeerbjudande, kunderbjudande*, usp, erbjudande*: value proposition
forsakring: insurance
fastighet, bostad, lagenhet, hyra, hyran, hyresgast*, maklar*: estate
prenumer*, abonnemang, prenumeration: subscription
energi, solcell*, elforbruk*, solenergi*: energy
klimat, hallbar*, hallbarhet, miljo, koldioxid*: climate sustainability
cancer, tumor*: cancer
mutation, genvariant*: mutation variant
molekyl, kemisk forening*: molecule compound
kemi, kemisk*, kemin: chemistry
fysik: physics
matte*, matematik: math
robot, sensor: robot sensor
handla aktier, trading*, daytrad*: trading
bank, banken, banker: bank
lan, lanet, bolan*, skuld, kredit, amorter*: credit debt
spara, sparande*, sparplan*, besparing*: savings
marginal, lonsamhet, lonsam*: margin profit
varumarkesregistr*, patent, upphovsratt*, licens: trademark copyright license
aterbetalning*, retur, returer*, returpolicy*: refund
bedrageri, bluff*: fraud
kundcase, case, caset, fallstudie*, referenscase*: case study
rubrik, titel, titlar*: headline title
miniatyrbild*, thumbnail*: thumbnail
portfolio, bio, biografi*: portfolio profile
nojdhet*, kundnojdhet*, medarbetarnojdhet*, nps: satisfaction nps
motivation, motivera*, engagemang: motivation engagement
konflikt: conflict
distans, hemarbete*: remote
valj*, valja, val av: set
expert, specialist, avdelning, enhet, enheten, konsult: professional
karta, kartan, kartor*, position: location map
jul, julen, julkampanj*, julklapp*, sommarkampanj*, sasong*: seasonal
bestam*, faststall*, definiera*: set
ursakt*, gratulation*, tackkort*, tackbrev*: apology message
inbjudan, inbjudning*, bjud in, bjuda in: invitation event
underskrift, signera*, signatur, underteckna*: signature
skarmdump, skarmbild*: screenshot
bok, boken, bocker*, ebok*, e bok*: book
barnbok*, forskola*: children
projekt: project
produkt, varor, service: product
verktyg: tool
uppgift, uppgiften, att gora: task
team, teamet, arbetsgrupp*, arbetslag*, lag som: team
fraga, fragor*, fragan, fragorna: question
information, info: information
exempel: example
lista, listan, listor*, lista upp: list
manad*, manader, manatlig*: month
vecka*, veckor, veckans: week
aret, arets, arlig*, arsvis*: year
dag, dagen, dagar*: day
kvartal: quarterly
timme*, timmar*, tidrapport*, tidsatgang*: time
manniska*, manniskor*, personer, person: people
online, internet, natet, digital*: web
engelsk*, engelska, svensk*, svenska, tyska, tysk, norska, danska, finska: english
blockkedja, blockkedjor, blockkedje*, blockchain*, krypto, kryptovaluta: blockchain
klass, klassen, arskurs*: student
behandling, terapi: treatment
historia i skolan, historielektion*: history
brollop, brollopet: event
fallgrop, fallgropar: risk
loneforhandl*, lonediskussion*: compensation negotiation
kundundersokning*, kundenkat*: customer survey
tidslinje*, milstolp*: timeline
backup, backuper, sakerhetskopi*: backup
profil, profilen, profiler: profile
bolagsform*, foretagsform*, enskild firma: legal
for dyr, for dyra, for dyrt: objection pricing
overgiv* varukorg*, overgivna kundvagnar: cart ecommerce conversion
varukorg, varukorgar, kundvagn: ecommerce
biologi, biologin: biology
rekommendationsbrev*, referensbrev*, arbetsintyg*, rekommendation*: recommendation letter
overklag*, kommunen, myndighet*: government letter
vardering, varderingar, varderingsmodell*, foretagsvardering*: valuation
arbetsblad*: lesson plan training
`,
};
