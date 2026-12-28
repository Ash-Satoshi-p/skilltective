export default {
  code: 'ro', name: 'Română',
  hint: /\b(\w{3,}(eaza|easca|ilor|elor|ului)|pentru|vreau|imi|scrie mi|intr|dintr|printr|nostru|noastra|noastre|nostri|meu|mea|mele|mei|ajuta ma|cum sa|si|sunt|este|catre|fara|fa mi|ma|unui|unei|sau|daca|trebuie|despre)\b/,
  suffixes: ['urilor', 'elor', 'ilor', 'iilor', 'ului', 'urile', 'ului', 'uri', 'ele', 'ile', 'lor', 'iei', 'ul', 'ii', 'le', 'ei', 'ua', 'lui', 'u', 'i', 'e', 'a'],
  stop: `un o unui unei unor niste al a ai ale cel cea cei cele celui celei celor si sau ori dar iar insa ci ca cu de din dintr la in intr pe pentru prin printr dintre intre spre catre despre sub peste fara pana dupa inainte langa conform contra asupra decat cum cand unde cat cati cate cata ce cine care caruia careia carora pe cui daca desi deoarece fiindca incat astfel deci adica precum
eu tu el ea noi voi ei ele mie mi imi ma mine tie ti iti te tine lui ii il l i isi se s ne noua va vi le lor o as ar am ati au ai a sunt esti este e suntem sunteti era erau fi fie fost fiind meu mea mei mele tau ta tai tale sau sa sale nostru noastra nostri noastre vostru voastra vostri voastre
acest acesta aceasta acestea acestia aceste acestui acestei acestor asta astea acel acela aceea acele acelui acelei aia ala asa atat atata tot toata toti toate totul fiecare oricare orice altul alta alte alti altui altei alt unii unele cineva ceva nimic nimeni nici nu da ba
vreau vrei vrea vrem vreti vor as dori dorim doresc doreste trebuie nevoie pot poti poate putem puteti putea stiu stii stie as putea ati putea ai putea vroiam voiam
fa faci face facem faceti fac facut facuta facute facand creeaza crea creez creeze creat creata realizeaza realiza realizez realizeze pregateste pregati pregatesc pregateasca pregatirea pregatire intocmeste intocmi intocmesc elaboreaza elabora elaboreze genereaza genera generezi genereze ajuta ajutor ajutati ajutorul ajuti ajute da dati dam dau dai dea ofera oferi arata aratati spune spuneti spun povesteste zi zici zic gaseste gasi gasesc gasim caut cautam cauta recomanda recomanzi sugereaza sugera propune propuneti adauga adaugati sterge elimina scoate pune puneti punem ia iau luati lua foloseste folosi folosind folosim utilizeaza utilizand incepe inceput incep merge mergem functioneaza
te rog va rog rog multumesc mersi salut buna ziua seara dimineata noapte noroc salutare ok bine rau scuze hei
bun buna buni bune mai cel mai foarte mult multa multi multe mai mult putin putina putine cam chiar doar numai inca deja acum azi astazi maine ieri aseara diseara mereu niciodata uneori des iarasi iar apoi atunci aici acolo sus jos
nou noua noi noile noului noii frumos frumoasa frumoase simplu simpla simple usor usoara usoare scurt scurta scurte lung lunga lungi mare mari mic mica mici important importanta importante diferit diferite diverse anumit anumite potrivit potrivita potrivite clar clara clare concis concisa interesant interesanta interesante atractiv atractiva atragator atragatoare excelent excelenta perfect perfecta vechi veche principal principala principale urmator urmatoare urmatorul urmatoarea trecut trecuta ultim ultima ultimele ultimul viitor viitoare viitorul actual actuala rapid rapida profesional profesionala profesionist profesioniste politicos politicoasa detaliat detaliata complet completa corect corecta propriu proprie intreg intreaga
unu una doi doua trei patru cinci sase sapte opt noua zece suta o mie prim prima primul primele al doilea a doua treilea treia cateva cativa
lucru lucruri fel feluri mod moduri tip tipuri caz cazul cazuri parte partea parti legat legate legatura baza bazat bazata tema temei subiect subiectul etc ex adica gen cum ar fi plus inclusiv cadrul cadru scop scopul motiv motivul altfel macar oare parca cred crede pare
are avem aveti avea avut aiba am as fie vine veni mare cap curte case casa masa port cute must lung pace roman romani care unde actor copil fata baiat an anul anului ora ore vremea vreme capitala tara oras orasul reteta retete sarmale ciorba mancare vacanta calatorie iubit iubita mama tata prieten prietena rezultat rezultate rezultatele rezultatelor explicit nu e ul unul singur ului urile uri apar apara apare hai haideti aflat tuturor intelesul prestari sune suna natural logica forma formei comenzi aflat standard zice zic prea impactul influenta numarul numar bai scump scumpa`,
  words: `
loc de munca, locuri de munca, post, postul, job, joburi, jobul, pozitie, pozitia, functia de, functie de, meserie, cariera, angajament: job
anunt* de angajare, anunt* de recrutare, anunt* de job, anunt* pentru postul*, anunt* de munca, fisa postului, fise de post, descriere* postului, descriere* jobului, post vacant, posturi vacante, oferta de munca, oferta de angajare: job posting
aplicatie pentru job, candidatura, candidaturi, cerere de angajare, aplic la, aplica la un job, aplicarea la job, aplic pentru, aplica pentru: job application
interviu de angajare, interviul de angajare, interviu de job, interviuri de angajare, interviu pentru job, interviu pentru postul*, intrebari de interviu, intrebari pentru interviu: interview candidate
candidat*, aplicant*: candidate
recrut*, angajare, angajari, angajez, angajam, angajeze, resurse umane, hr, headhunt*, selectie de personal: recruiting
cv, cvul, cvului, curriculum vitae, resume: resume
scrisoare* de intentie, scrisori de intentie, scrisoare* de motivatie, scrisoare* de prezentare: cover letter resume
angajat, angajati*, angajata, angajatul*, salariat*, personal, personalul*, colaborator*, coleg, colegi, colega, colegii, colegilor, colegul*, stagiar*, intern, echipa de angajati: employee
onboarding*, integrare* angajat*, integrare* noilor, integrarea unui nou, noi angajati, noii angajati, noilor angajati, noului angajat, nou angajat, acomodare*: onboarding
evalueaz*, evaluare*, evaluari, evalua, evaluez, recenzi*, revizui*, revizie, review, analizeaza critic: review
evaluare* performant*, evaluare* anual* a*, evaluare* angajat*, evaluare* profesional*, discutie* de evaluare: performance review
salariu, salariul*, salarii*, salarial*, remunerati*, compensati*, bonusuri*, bonus, prime, marire* de salariu, marire* salarial*, beneficii*: compensation
stat* de plata, salarizare*, calcul* salar*, fluturas*: payroll
concedi*, zile libere, medical de la*, maternitate: leave policy
concediere*, concediez*, concediat*, concedia, demisi*, preaviz*, desfacere* contract*, incetare* contract*, disponibiliz*, dau afara, dea afara: termination
text, textul*, texte, textele*, texte publicitare, copy, copywriting, continut*, descriere, descrierea, descrieri*, descriere de produs, descrieri de produs*: copy
scrie, scrieti, scriu, scris, scrisa, scriem, scriere, scrierea, scrii, redacteaz*, redactare*, redacta, redactez, compune, compuneti, formuleaz*, noteaza: write
rescri*, reformul*, edit*, parafraz*, scurteaz*, scurta textul, prescurt*, simplific*, modific*, adapteaz*, cizel*, stilizeaz*: rewrite edit
imbunatat*, optimizeaza textul, creste, cresc, crestem, cresterea ratei, perfection*, reduc, reduce, reducem, reducere*, scad, scade, scaderea, mareste: improve
optimizeaz*, optimiz*, accelereaz*: optimize
lent, lenta, lente, incet, se misca greu, merge greu, dureaza mult: slow performance
performanta, performante*, viteza: performance
rezum*, sintetizeaz*, sintetiz*, sinteza, puncte* cheie, ideile principale, pe scurt, tldr: summarize
tradu, traduc*, traduceti, traducator*, tradus*: translate
scrisoare*, scrisori*, adresa oficiala, cerere, cererea, cereri, adeverint*: letter
mesaj*, sms*, notificar*, instiintar*: message
comunicare* intern*, anunt* intern*, anunt catre angajati, anunt pentru angajati: internal comms
buletin informativ, buletine informative, campanie de email, campanii de email, email marketing: email newsletter
newsletter*: newsletter
secvent* de email*, serie de email*, serii de email*, secvent* de mail*: email sequence
email, emailuri*, emailul*, mail, mailul*, mailuri*, e mail*, posta electronica, corespondent*: email
inbox*, gmail, outlook, casuta de email, casuta postala: email inbox
raspuns*, raspund*: response
draft*, ciorna, ciorne, schita de email, schita de mail: email draft
minuta, minute de sedinta, minutei, minuta sedintei, notite*, notitel*, proces verbal, procese verbale, procesul verbal, note de sedinta, note de la sedinta, note din sedinta, rezumat* sedint*: meeting notes
sedinta, sedinte*, sedintei, intalnir*, reuniun*, conferint*, sedintelor, call, standup*: meeting
conversati*, discuti*, dialog*, convorbir*, vorbesc, vorbi: conversation
calendar*, programare, programari*, programeaza o intalnire, agenda, agenda sedintei, ordinea de zi: calendar
orar, orarul, program de lucru, grafic de lucru, ture, tura, planificare ture, program de ture: schedule
prezentare*, prezentar*, prezint, prezinta: presentation
powerpoint, power point, pptx, ppt: powerpoint
slide*, slideuri*, pitch deck*, diapozitiv*, deck: slides
foaie de calcul, foi de calcul, foaia de calcul, google sheets, spreadsheet*, tabel excel, tabel in excel, tabelul excel: spreadsheet
excel, excelul, xlsx, xls, csv: excel
formula, formule*, macro, macrouri, tabel pivot, tabele pivot: excel formula
tabel*: table
grafic, grafice*, graficul*, diagrama circulara, histogram*: chart
diagrama, diagrame*, schema, scheme, organigram*: diagram
dashboard*, tablou de bord, tablouri de bord, panou de control: dashboard
date, datele, datelor, set de date, seturi de date, cifre*, numere, informatii din: data
indicator*, metrici*, metrica, kpi, kpiuri*: metrics kpi
venit, venituri*, veniturile, incasar*, cifra de afaceri: revenue
vanzar*, vand, vinde, vindem, vanda, vanzator*, agent de vanzari: sales
client*, cumparator*, consumator*: customer
serviciu* clienti, serviciul* clienti, relatii cu clientii, relatia cu clientii, suport clienti, suportul clientilor, asistenta clienti, suport tehnic, helpdesk, suport, call center: customer support
reclamati*, plangere*, plangeri*, sesizar*, tichet*, ticket*, client nemultumit, clienti nemultumiti, unui client nemultumit, client nervos, client suparat, unui client suparat: complaint support ticket
parcurs* clientului, calatoria clientului, traseul clientului, customer journey, experienta clientului: customer journey
profil* clientului, profil de client, client ideal, clientul ideal, clientului ideal: customer profile
oferta, oferte, ofertei, oferta de pret, oferte de pret, oferta comerciala, deviz, devize, propunere* comercial*, cotati*: proposal quote
licitati*, caiet de sarcini, achizitii publice, seap, rfp: rfp proposal
factur*, bon, bonuri, chitant*, bon fiscal: invoice
factur* neplatit*, factur* restant*, factur* scadent*, factur* intarziat*, somati*, restant*, notificare de plata, notificari de plata, recuperare* creant*, reamintire de plata, aminti* de plata: invoice payment reminder
plata, plati, platile, platesc, plateste, platii: payment
contabil*, evidenta contabila, registru jurnal, balanta de verificare, saga, evidenta primara: accounting
situati* financiar*, bilant*, cont de profit si pierdere, contul de profit si pierdere, profit, profitul, pierder*: financial statement
buget*: budget
cost, costuri*, costul*, cheltuiel*, cheltui*: cost
pret, preturi*, pretul*, tarif*, lista de preturi, strategie de pret, politica de pret, cat sa cer, cat sa taxez: pricing
taxe, taxa, taxele, impozit*, tva, anaf, declaratia unica, declarati* fiscal*, fiscal*, pfa taxe: tax
financiar*, finante*, bani, banii, banilor, finante personale: financial
flux de numerar, fluxul de numerar, fluxuri de numerar, cash flow*, cashflow*, lichiditat*: cash flow
investitor*, business angel*, fond de investitii, fonduri de investitii: investor
investiti*, investesc, investeasca, investeste, actiuni la bursa, bursa, portofoliu de investitii, titluri de stat: investment
contract*, acord, acordul*, acorduri, conventi*, act aditional, clauza, clauze*, clauzele, termeni si conditii: contract
acord de confidentialitate, acordul de confidentialitate, acordului de confidentialitate, contract de confidentialitate, contractul de confidentialitate, clauza de confidentialitate, nda: nda
juridic*, legal, legala, legale, lege, legea, legii, legi, legislati*, avocat*, jurist*, notar*, instanta, tribunal*, proces in instanta, drept, dreptul*, litigi*, codul muncii: legal
gdpr, confidentialitate*, date personale, datelor personale, date cu caracter personal, datelor cu caracter personal, protectia datelor, politica de confidentialitate, cookie*: privacy gdpr compliance
conformitat*, conformare*, compliance, reglementar*, norma, norme*, iso, standarde*, certificar*: compliance
audit*, control intern: audit
securitat*, siguranta, sigur, sigura, securizeaz*, protejeaz*, cripta*: security
vulnerabilitat*, brese, bresa, scurgere* de date, scurgeri de date: vulnerability
autentific*, parola, parole, parolei, login*, logare, conectare la cont, oauth: authentication
firma, firme, firmei, firmele, companie, compania, companii*, companiei, societat*, srl, organizati*, intreprinder*, corporati*: company
afacer*, business, businessul*, antreprenor*, startup*, start up*, pfa, magazin, magazinul*, comert, magazinul de cartier: business
plan de afaceri, planul de afaceri, planului de afaceri, planuri de afaceri, plan de business: business plan
idee de afaceri, idei de afaceri, model de afaceri, modelul de afaceri: business idea
strateg*: strategy
piata, pietei, piete, pietele, industri*, sector, sectorul*: market
studiu de piata, studii de piata, cercetare* de piata, analiza de piata, analiza pietei: market research
concurent*, competitor*, competiti*, concuren*, rival*: competitor
analiza swot, swot: swot analysis
cercet*, research*, investigheaz*, documenteaza te, studiaz*, studiu, studii, studiul*: research
intrebare* de cercetare, ipotez*, intrebari de cercetare: research question
stiint*, academic*, experiment*, laborator*: scientific
articol*, blog*, postare pe blog, postari pe blog, postare de blog: article
literatura*, literaturii, publicatii*, revizuire* literaturii, articole stiintifice: literature
sursa, surse, sursele, surselor, referinta: source citation
interviu, interviul*, interviuri*, intervieveaz*, intervievez: interview
chestionar*, sondaj*, ancheta: survey
public tinta, publicul tinta, publicului tinta, audienta*, audiente, persona, personas, grup tinta, grupul tinta: audience persona
utilizator*, user, useri*, userul*: user
cercetare* utilizator*, teste cu utilizatori, testare cu utilizatori, interviuri cu utilizatori: user research
uzabilitat*, usor de folosit, usor de utilizat, experienta utilizatorului, experienta de utilizare, ux, intuitiv*: usability
accesibilitat*, accesibil*, nevazator*, dizabilitat*, wcag, cititor de ecran: accessibility
design*, proiecteaza interfata, aspect*, grafica, grafician, macheteaz*, ui, layout*: design
design system, sistem de design, sistemul de design: design system
identitate vizuala, identitatea vizuala, identitatii vizuale, manual de brand, manual de identitate, ghid de brand, brandbook, brand guidelines: brand guidelines
brand, brandul*, branduri*, branding*, marca, marcii, marci: brand
culoare*, culori*, paleta*: color
imagine*, imagini*, poza, poze, pozele, pozei, fotografi*, foto, ilustrati*, deseneaz*, desen, desene, desenul: image
fundal*, elimina fundalul, scoate fundalul, sterge fundalul: image background
video, videoclip*, videouri*, clip, clipuri*, clipul, film, filmul, filme, filmulet*, reel, reels, reeluri, montaj*, monteaz*, filmare*: video
subtitr*, subtitrare*: subtitles captions
captions, descrieri pentru poze: captions
audio, sunet*, inregistrar*, inregistrat*: audio
voce, vocea, vocii, voci, voiceover, naratiune*: voice
afis, afise, afisul*, poster*, pliant*, fluturasi publicitari, flyer*, brosur*, banner*: poster design
reclam*, anunt, anunturi*, anuntul*, publicitat*, publicitar*, google ads, facebook ads, ads: ad creative
campani*: campaign
marketing*, promov*, promot*: marketing
retele sociale, retelele sociale, retelelor sociale, social media, social, sociale, instagram*, facebook*, linkedin*, tiktok*, postare, postari*, postarea, postarile, postez, insta, hashtag*: social
seo, motor de cautare, motoare de cautare, motoarele de cautare, pe google, in google, rezultatele google, pozitionare pe google, optimizare pentru motoare*, optimizare seo, indexare*, vizibilitate online: seo
cuvinte cheie, cuvintele cheie, cuvant cheie, cuvintelor cheie, keyword*: keyword seo
trafic, traficul*, vizitator*, vizite, vizitele: traffic
inscrier*, inregistrare cont, inregistrare utilizatori, abonare, inscrie*, inregistrare pe site: signup
formular*: form
conversi*, rata de conversie, converteste vizitatori: conversion
test a b, teste a b, testare a b, ab test, ab testing: ab testing
landing page*, landing, pagina de destinatie, pagina de vanzare, pagini de vanzare, pagina de prezentare: landing page
pagina, pagini, paginii, paginile: page
site, siteul*, siteuri*, site web, website*, pagina web, pagini web, web, pagina principala, wordpress, homepage: website
magazin online, magazinul online, magazinul meu online, magazinul nostru online, magazinului online, magazine online, e commerce, ecommerce, shopify, woocommerce, emag, cos de cumparaturi, cosul de cumparaturi: ecommerce
aplicati*, app, appul, software*, program software, programul software: app
cod, codul*, coduri, codului, programez, programeaz*, programator*, programare in, script, scriptul*, scripturi*, functie in python, functie python, functia python, functie javascript, sursa cod: code
eroare*, erori*, bug*, debug*, depan*, mesaj de eroare, nu functioneaza, nu merge, crapa, se blocheaza, crash*: bug debugging
repar*, corecteaza codul, rezolv*, fix, remedi*, problem*, solutii la, solutie, solutii, solutia: fix
test, teste, testez, testeaz*, testare*, testele, testelor: testing
test* unitar*, unit test*, teste de integrare, teste automate: testing coverage
construi*, construiesc, dezvolt*, dezvoltare*, build: build
baza de date, baze de date, bazei de date, bazele de date, sql, postgres*, mysql: database
interogar*, query*, interogare sql, interogarea sql: query
integrare, integrarea, integrari*, integreaz*, conecteaz*, conectare*, conectez, webhook*: integration
server*, hosting, gazduire*, backend*: server
cloud*, nor, aws, azure: cloud
lansare in productie, deploy*, punere in productie, pune in productie, publica aplicatia: deploy
documentati*, documentez codul, readme: documentation
document, documente*, documentul*, word, docx, act, acte, actele: document
ghid*, manual, manuale, manualul*, instructiun*, tutorial*, pas cu pas, instruct*: guide documentation
fisier*, atasament*: file
pdf, pdfuri*, pdful*: pdf
folder*, dosar, dosare*, dosarul*, director de fisiere: folder
organizeaz*, organizez, organizare, sorteaz*, sortare, ordoneaz*, ordonez, ordine, curata, curatenie, curat, grupeaz*, structureaz*, claseaz*, arhiveaz*: organize clean
combin*, uneste, unesc, uni, unire, imbin*, contopest*, concaten*, alatura: merge
imparte, impart, impartire, desparte, separ*, divide*, sparge: split
completeaz*, completar*, completez, completa formularul: fill
converteste, convertesc, converti*, transforma, transformare in, transform in, transforma in: convert
extrag*, extrage*, scanat*, scaneaz*, ocr, preia datele: extract
planific*, plan, planul*, planuri*, planificare*: planning
plan de proiect, planul de proiect, planul proiectului, management de proiect, managementul proiectului, managementul proiectelor, gantt, diagrama gantt: project plan
roadmap*, foaie de parcurs, foaia de parcurs, plan de actiune, planul de actiune, plan de dezvoltare: roadmap plan
obiectiv*, okr*, tinte: goals okr
prioritiz*, prioritat*: prioritization
functionalitat*, feature*: feature
cerint*, specificati*, specificat*, prd: requirements spec
poveste de utilizator, povesti de utilizator, user story, user stories: user story
sprint*, backlog*, scrum, agile: sprint planning
idee de produs, idei de produs*, idee, idei, ideea, ideile, inovati*, inovatie: idea brainstorm
brainstorm*, gandeste te la, inventeaz*, vino cu idei, da mi idei, idei creative, creativ*, inspirati*: brainstorm
nume, numele, numelui, denumire*, denumiri, boteaz*: name
domeniu web, nume de domeniu, numele de domeniu, domeniu, domenii: domain name
lansar*, lanseaz*, lansez, lansam: launch
crestere, cresterea, cresterii, extinder*, extind*, scalare*, scalam: growth
anular*, anuleaz*, dezabon*, renunta, renunta la abonament, renuntare, renunt, pierd clienti, pierdem clienti, pierderea clientilor, pierdere clienti, rata de pierdere, churn*: churn cancellation
fideliz*, loialitat*, retenti*, pastrarea clientilor, programul de loialitate: retention
proces, procese, procesul*, procesele, procedur*, flux de proces: process
risc*, amenintar*, capcan*: risk
verific*, verificare*, controleaz*, uita te, revizuieste: review
analiz*, analizeaz*: analysis analyze
compar*, comparati*: compare
calcul*, calculeaz*, socotest*: calculate
prognoz*, previziun*, estimeaz*, estimar*, predicti*, prezic*: forecast
statisti*, semnificati* statistic*, media aritmetica, deviatie standard, deviatia standard, mediana, media, abatere standard: statistical
regresi*, corelati*, anova, test t, testul t: regression statistical
medicament*, farmac*, substant* activ*: drug
pacient*, clinic, clinice, simptom*, diagnostic*, fisa medicala, studiu clinic, studii clinice, studiul clinic: patient clinical
sistem* medical*, sanat* public*, spital*, clinica, clinici, clinicii, medic, medici*, medicul*, doctor*, asistent* medical*, dentist*, stomatolog*, cabinet*, ingrijire*, medical*, sanitar*: healthcare
proteina, proteine*, proteinei, enzim*: protein
celula, celule*, celulei, celular*, o singura celula: cell
gena, gene, genele, genelor, genei, genom*, genetic*, adn, arn, secventiere*: gene
sanatate*, sanatati*, sanatos, sanatoasa: health
colabor*, parteneriat*, partener*, cooperar*: collaboration
furnizor*, achiziti*, subcontractor*, aproviziona*: vendor
stoc, stocuri*, stocul*, depozit*, inventar*, gestiune: inventory
livrar*, curier*, transport*, colet*, expedier*, logistic*: shipping
raport* saptamanal*, raportul* saptamanal, rezumat saptamanal, sumar saptamanal: weekly report
raport de status, status, statusul*, stadiu, stadiul*, stadiul proiectului, raport de progres, progres, progresul*, actualizare de status: status update
raport*, dare de seama: report
stakeholder*, parti interesate, partile interesate, partilor interesate, actionar*: stakeholder
conducer*, director*, administrator*, consiliul* de administratie, consiliu de administratie, ceo, leadership: leadership executive
manager*, sef, seful*, sefi, sefului, sefa, lider*, coordonator*: manager
zilnic*, in fiecare zi, jurnal zilnic: daily
follow up*, revenire, revin cu, reamint*, aminteste, amintire, memento*: follow-up
rece, reci: cold
email* rece, mail* rece, email* la rece, mail* la rece, emailuri reci, mailuri reci, apel* rece, apeluri reci, apeluri la rece, vanzari la rece, prospectare*, prospectez, clienti noi, clientilor noi, atrage clienti*, gasesc clienti*, atragere* clienti*: outreach prospecting
client* potential*, potentiali clienti, potentialilor clienti, potential client, prospect, prospecti*, unui potential client: prospect
lead, leaduri*, leadurile: lead
viral*, engagement: viral
negoci*, renegoci*: negotiation
obiecti*: objection
curs, cursul*, cursuri*, instruire*, training*, formare profesionala, formare, invat*, educati*, elev, elevi*, elevilor, student*, profesor*, scoala*, scolar*, predau, predare*, meditati*, bacalaureat*: training course
atelier*, workshop*: workshop
explic*, lamurest*, ce inseamna, cum functioneaza: explain
arta, artist*, pictur*, tablou, tablouri: art
muzica*, muzicii, cantec*, melodi*, piesa muzicala: music
animati*, animeaz*, animat, gif, gifuri: animation
miscare*, motion: motion
baza de cunostinte, bazei de cunostinte, wiki, articol de ajutor, centru de ajutor: knowledge base
faq, intrebari frecvente, intrebarile frecvente, intrebari si raspunsuri: faq
cont, contul*, conturi*, client cheie, clienti cheie: account
reconcil*, punctaj*, punctare, extras de cont, extrasul de cont, extrasului de cont, extras bancar, extrasul bancar, extrase de cont: reconciliation
inchidere* de luna, inchiderea lunii, inchidere luna, inchidere lunara, inchiderea lunara, inchid luna, inchidere* anual*, inchidere* contabil*: month close accounting
abater*, variati*, buget vs realizat, realizat vs buget, diferente fata de buget: variance
automatiz*, automat, automata, flux de lucru, fluxuri de lucru, fluxul de lucru, fluxului de lucru, workflow*, zapier, n8n, repetitiv*: workflow automation
feedback*, parerea clientilor, pareri clienti, pareri*, rezultatele sondajului, recenzii clienti, recenziile clientilor, recenzii de la clienti: survey feedback
curatare* date*, curata datele, curata date, curatarea datelor, duplicat*, dubluri*: data cleaning
comunicat*, comunicat de presa, comunicate de presa, comunicatul de presa: press release
grant*, finantare, finantari*, finantarea, fonduri europene, fonduri nerambursabile, cerere de finantare, cereri de finantare, cererea de finantare, proiect european, subventi*, bursa de studii, burse: grant proposal
licenta, lucrare* de licenta, lucrare* de disertatie, disertati*, lucrarea, lucrare, lucrarii, teza, teze, doctorat*, eseu, eseuri*, eseul, referat*, compunere, compuneri, lucrare stiintifica: thesis paper
cita, citat*, citez, citar*, bibliografi*, nota de subsol, note de subsol, referinte*, apa: citation
podcast*: podcast
transcri*, transforma in text, audio in text, din audio in text, transcrie inregistrarea: transcribe transcript
logo, logoul*, logouri, sigla*, sigle, emblema: logo design
icon, iconuri, iconita, iconite*, pictograma*: icon
joc, jocuri*, jocul*, joc video, jocuri video, unity: game development
aplicatie mobila, aplicatii mobile, aplicatia mobila, aplicatiei mobile, aplicatie de mobil, aplicatie de telefon, aplicatie pentru telefon, android, ios, iphone, mobil, mobila: mobile app
contract inteligent, contracte inteligente, smart contract*, solidity: smart contract
invatare automata, invatarea automata, machine learning, inteligent* artificial*, ai, ia, retea neuronala, retele neuronale, retelele neuronale, model de limbaj, deep learning: machine learning model
prompt*: prompt
chatbot*, bot, botul, asistent virtual, asistent ai, agent ai, agenti ai: chatbot agent
api, apiul, rest api, endpoint*: api
docker*, kubernetes, k8s, container*: docker kubernetes
refactor*, refactoriz*, curata codul: refactor
revizuire* de cod, revizuire* codului, code review, verifica codul, verificati codul, revizuieste codul, analizeaza codul, verifica mi codul: code review
commit*, git: commit
pull request*, pr, merge request*: pull request
plan de lectie, planul de lectie, planul lectiei, plan de lectii, lectie, lectii*, lectia, proiect didactic, proiect de lectie, planificare calendaristica, programa scolara, fisa de lucru, fise de lucru: lesson plan training
test grila, teste grila, quiz*, examen*, chestionar de cunostinte: quiz
gramatic*, greseli gramaticale, greseli de scriere, greseli de ortografie, greseli de exprimare, ortografi*, punctuati*, corecteaz*, corectura*, corectez, corecta textul, greseal*, greseli*, virgul*, diacritic*: grammar proofread
ton, tonul*, tonalitat*, tonul vocii, tonul brandului, vocea brandului, vocea marcii, stilul de comunicare, stil, stilul*, formal, informal, prietenos: tone of voice
infografic*: infographic
macheta, machete, mockup*, wireframe*, prototip*, schita*: mockup wireframe
model de date, modelul de date, modelul datelor, schema bazei de date, diagrama er: data model
test* de penetrare, pentest*, teste de securitate, test de securitate, audit de securitate: pentest security
incident*, postmortem*, post mortem, pana de sistem, cadere server, cadere de sistem: incident postmortem
arhitectur*: architecture
frontend*, front end, interfata*, interfete*, react, component*: frontend
browser*, scraping*, scrape: browser
monitoriz*, alerte, alerta, loguri*, log: monitoring
migr*, migrare*, muta, mutare: migration
sablon*, template*, model de contract, model de cerere: template
checklist*, lista de verificare, liste de verificare: checklist
politica, politici*, regulament*: policy
eveniment*, targ, targuri, petrecere corporate, gala: event
webinar*, webinarii: webinar
influencer*, influenceri: influencer
poveste*, povesti*, storytelling: story
discurs*, toast, toastul, cuvantare*: speech
slogan*, tagline: tagline
pozitionare*: positioning
propunere de valoare, propunerea de valoare, usp: value proposition
asigurar*, asigurat*, polita*, polite: insurance
imobiliar*, apartament*, chirie*, chirii, inchirier*, locuint*: estate
contract de inchiriere, contractul de inchiriere, contractului de inchiriere: contract
abonament*, abonat*: subscription
energi*, energetic*, panouri solare, fotovoltaic*: energy
climatic*, clima, sustenabil*, durabil*, mediu inconjurator, esg: climate sustainability
cancer*, oncolog*, tumor*: cancer
mutati*, variant* genetic*: mutation variant
molecul*, compus chimic, compusi chimici: molecule compound
chimi*: chemistry
fizica, fizicii, fizician: physics
matematic*, algebra, geometrie: math
robot*, senzor*: robot sensor
tranzactionare*, trading: trading
banca, banci*, bancar*, bancii: bank
credit*, imprumut*, datorie, datorii*, rata, rate, ratele: credit debt
economii, economisi*, economisesc, economiseste: savings
marja*, marje, rentabil*, profitabil*: margin profit
marca inregistrata, marci inregistrate, patent*, brevet*, drepturi de autor, licente*, licentiere: trademark copyright license
rambursar*, retur, returur*, returnar*: refund
frauda, fraude*, inselatori*: fraud
studiu de caz, studii de caz, studiul de caz, poveste de succes, povesti de succes: case study
titlu*, titluri*: headline title
miniatur*, thumbnail*: thumbnail
portofoliu*, bio, biografi*: portfolio profile
satisfacti*, multumirea clientilor, nps: satisfaction nps
motivati*, motiveaz*, implicare*: motivation engagement
conflict*: conflict
la distanta, telemunca, de acasa, remote: remote
aleg*, alege*, alegere*: set
specialist*, expert*, departament*, consultant*: professional
harta, hartii, locatie, locatii*: location map
de craciun, craciun, de paste, sezonier*, sarbatori*, black friday: seasonal
stabilest*, stabili*, stabilesc, definest*, defineasca: set
scuzele, imi cer scuze, de scuze, felicitar*, de multumire: apology message
invitati*, invita*: invitation event
semnatura*, semneaz*, semnare*, semnez: signature
captura de ecran, capturi de ecran, screenshot*: screenshot
carte, cartea, carti, cartii, ebook*: book
copii, copiilor, copiii, gradinita*: children
crm, baza de clienti: crm
actualizeaz*, actualizare*, actualizez: update
script de vanzari, scenariu de vanzari, script pentru apeluri: sales script
calendar editorial, plan de continut, calendar de continut, plan de postari, calendar de postari, planul de continut: content calendar
blockchain*, cripto*, crypto: blockchain
istorie, istoria, istoriei: history
clasa, clasei, clase: student
tratament*, terapi*: treatment
nunta, nuntii, nunti: event
dezvoltator*: developer
economi*: financial
model, modelul, modele, modelelor: model
proiect*: project
produs*, serviciu, servicii*, serviciul*: product
instrument*, unealt*, unelte: tool
sarcin*, task, taskuri*: task
echip*: team
intrebar*: question
informati*, info: information
exemplu*, exemple*: example
lista, liste, listeaz*, listei, enumer*: list
luna, luni, lunii, lunar*: month
saptaman*: week
anual*, ani, anilor: year
zile, zilei, zilele: day
trimestr*: quarterly
timp, timpul*, termen, termene*, termenul: time
persoan*, oameni*, om: people
online, internet*, digital*: web
engleza, englez*, romana, germana, franceza, limba, limbii: english
functie, functia, functii*: feature
negociere* salariului, negociez salariul, marirea de salariu: compensation negotiation
backup*, copie de rezerva, copii de rezerva: backup
cronologi*, termene limita: timeline
profil, profilul*, profiluri: profile
program, programul: schedule
forma juridica, forma de organizare: legal
prea scump*, prea mare pretul, pret prea mare: objection pricing
cosuri abandonate, cosurile abandonate, cosurilor abandonate, cos abandonat, abandonare* cosului: cart ecommerce conversion
biologi*: biology
recomandare, recomandari, scrisoare* de recomandare: recommendation letter
primarie, primaria, primariei, autoritat*, contestati*: government letter
evaluare* firmei, evaluare* companiei: valuation
cabinet* de avocat*, casa de avocatura: legal
`,
};
