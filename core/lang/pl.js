export default {
  code: 'pl', name: 'Polski',
  hint: /\b(napisz|zrob|przygotuj|stworz|potrzebuje|chce|jest|jak|dla|czy|sie|zeby|moj|moja|moje|mojego|mojej|nasz|nasza|nasze|naszego|naszej|ktory|ktora|ktore|prosze|pomoz)\b/,
  stop: `a i o u w z ze we na do od po za przy przez pod nad dla bez ku co czy jak gdzie kiedy kto kogo komu czym czemu dlaczego skad dokad ile ilu jaki jaka jakie jakiego jakiej jakich jakim jakimi ktory ktora ktore ktorego ktorej ktorych ktorym ktorymi ktorzy
to ten ta te ci tego tej tych tym tymi temu tamten tamta tamte taki taka takie takiego takiej takich tak nie ani lub albo oraz ale lecz wiec bo poniewaz gdyz aby zeby zebym zebysmy by bym bys byl byla bylo byli byly jest jestem jestes jestesmy sa bylem bylam byc bede bedzie beda bedziemy zostal zostala zostalo mam masz ma stary stara stare starych typu typ dlugi mamy macie maja miec mial miala mialo
ja ty on ona ono my wy oni one mnie mi mna ciebie cie ci toba jego jej jemu mu go nim nia nas nam nami was wam wami ich im nimi sie siebie sobie soba moj moja moje mojego mojej moich moim moimi moja mój twoj twoja twoje twojego twojej twoich twoim nasz nasza nasze naszego naszej naszych naszym naszymi wasz wasza wasze waszego swoj swoja swoje swojego swojej swoich swoim
moge mozesz moze mozemy mozecie moga mozna mogl mogla moglbys moglabys mogliby moglibysmy powinien powinna powinno powinny powinnismy musze musisz musi musimy musza trzeba nalezy warto chce chcesz chcemy chca chcialbym chcialabym chcielibysmy chcial potrzebuje potrzebujesz potrzebujemy potrzebna potrzebne potrzebny potrzeba potrzeb szukam szukamy szukac znajdz znalezc
zrob zrobic zrobisz robic robie robimy zrobmy stworz stworzyc stworzenie tworzyc tworze tworzenie tworzenia przygotuj przygotowac przygotowanie przygotuje przygotowuje przygotowania opracuj opracowac opracowanie wygeneruj wygenerowac generowac utworz utworzyc sporzadz sporzadzic pomoz pomoc pomozcie pomocy pomaga pomagac daj dac dajcie podaj podac pokaz pokazac dodaj dodac dodanie wez weź uzyj uzyc uzywac uzywamy uzywam zostan zaproponuj zaproponowac poprosze prosze prosilbym dzieki dziekuje dziekuja z gory hej czesc witam dzien dobry powiedz powiedziec wiem wiedziec zna znam mowi mow
bardzo bardziej najbardziej mniej wiecej najwiecej duzo malo troche tylko juz jeszcze teraz potem pozniej wtedy zawsze nigdy czesto czasem tez takze rowniez nawet prawie okolo ponad miedzy wokol wedlug podczas obok przed po za tutaj tu tam wszystko wszystkie wszystkich wszyscy kazdy kazda kazde kazdego kazdej zaden zadna cos ktos czegos kogos jakis jakas jakies inny inna inne innych innego same sam sama samo ten caly cala cale calego calej
dobry dobra dobre dobrego dobrej dobrze lepszy lepsza lepsze lepiej najlepszy najlepsza najlepsze najlepszych najlepiej nowy nowa nowe nowego nowej nowych nowym ladny ladna ladne fajny fajna fajne fajnego swietny swietna swietne idealny idealna wazne wazny wazna wlasny wlasna wlasne konkretny konkretne odpowiedni odpowiednie odpowiednia rozny rozne roznych glowny glowne ostatni ostatnie ostatnich ostatniego caly
jeden jedna jedno jednego dwa dwie dwoch dwaj trzy trzech cztery piec szesc siedem osiem dziewiec dziesiec sto tysiac pierwszy pierwsza drugi druga kilka kilku wiele wielu pare par
no pan pani panie panstwo panstwa ok np itd itp m in tzn tj ze by rzecz rzeczy sposob sposoby sposobu raz razem jest brat most lot pies dom kot sens powod temat tematu temacie stad ktorys taka sprawie sprawa sprawy celu chodzi dziala dzialac dziś dzis dzisiaj jutro wczoraj strasznie naprawde wlasnie wyglada wygladac wygladalo zalezy boi niech sobota siada siadl stal stale ostrzej prostu prosty prosta proste prostego prostej prostym latwy latwo szybki szybko krotki krotka krotkie krotkiego krotko dlugie dluga ze strony wypisz przygotowanie wskaz wskazac zaznacz zaznaczyc usun usunac wstaw wstawic wyslij wyslac przyslij zamien wymien powstaje wynikach wyniki wynik wyników opowiedz opowiedziec dowcip
przepis masz zgodnie zgodne razie wsrod przyszly przyszlego przyszlej ubiegly ubieglego nadchodzacy nastepny nastepnego kolejny kolejne pierwszego domowy domowe domowymi malej malego duzej duzego duze maly mala polskiej calosc czesci dodatkowo dokladnie dokladny szczegolowy szczegolowo szczegolowe ulozyc uloz ulozenie napewno pewnie mojemu naszemu swojemu kat katem wzgledem temat tematy pozycje pozycja jeden scenariusz scenariusza systemu system punktach punkty punktow wplyw wplywu wplywie ilosc ilosci liczba liczbe liczby mowi mowia podpowiedz startuje uruchomic plansze uloz brzmi brzmialo zeszly kazdym`,
  words: `
praca, prace, pracy, prac, stanowisk*, posad*, etat*, robota, robote, zawod*: job
ofert* prac*, ogloszeni* o prac*, ogloszeni* rekrutacyjn*, ogloszeni* o rekrutacji, opis* stanowisk*, wakat*, tresc ogloszenia, oferta zatrudnienia: job posting
podani* o prac*, aplikacj* o prac*, aplikowa*, aplikuj*, kandydowa*, ubiega*, starac sie o prace: job application
rozmow* kwalifikacyjn*, rozmow* o prac*, rozmow* rekrutacyjn*, rozmow* z kandydat*, pytan* rekrutacyjn*: interview candidate
kandydat*, aplikant*: candidate
rekrut*, nabor*, headhunt*, hr, zatrudni*, sourcing*, pozyskiwan* talent*: recruiting
cv, zyciorys*, curriculum vitae, resume: resume
list* motywacyjn*, motywacyjn*: cover letter resume
pracowni*, personel*, zalog*, kadr*, podwladn*, wspolpracowni*, stazyst*, praktykant*: employee
onboarding*, wdrozeni* pracownik*, wdrozeni* nowych, wdrozeni* nowego, wprowadzeni* nowego, wdrozyc nowego: onboarding
ocen*, oceni*, zrecenzuj*, recenzj*, recenzow*, przeglad, przegladu, przejrzyj*, przejrzec: review
ocen* pracowni*, ocen* roczn*, ocen* okresow*, rozmow* roczn*, rozmow* oceniajac*, ocen* wynikow: performance review
wynagrodzen*, pensj*, plac, place, placy, zarobk*, zarobek, podwyzk*, podwyzc*, premi*, benefit*, stawk* godzinow*: compensation
lista plac, listy plac, liste plac, kadry i place: payroll
urlop*, l4, zwolnieni* lekarski*: leave policy
zwolnieni*, wypowiedzeni*, rozwiazani* umowy, zwolnic, zwalnia*: termination
tekst, teksty, tekstu, tekstow, tekstem, copy, copywriting*, tresc, tresci, tresciami, content*, opis*: copy
napis*, pisz*, pisac, pisani*, pisze, zredaguj*, zredagow*, redagow*, spisz*, spisac: write
przepisz*, przepisac, przeredaguj*, przeredagow*, przerob*, przerobic, sparafrazuj*, parafraz*, sformuluj*, sformulow*, przeformuluj*, skroc, skrocic, skrocon*: rewrite edit
popraw*, ulepsz*, polepsz*, uspraw*, udoskonal*, podnies*, zwieksz*, dopracuj*, dopracow*, lepsz*: improve
optymaliz*, zoptymalizuj*, przyspiesz*: optimize
wolno, woln*, powoln*: slow performance
wydajnosc*, wydajn*: performance
streszcz*, stresc*, podsumuj*, podsumow*, skrot, skrotu, tldr, w pigulce, najwazniejsze punkty, kluczowe wnioski: summarize
przetlumacz*, tlumacz*, tlumaczen*, przeklad, przekladu, przelozyc, przeloz na: translate
list, listy, listu, listem, listow, pismo, pisma, pismem: letter
wiadomosc*, komunikat*, sms, smsa, smsy, smsow, dm, powiadomieni*: message
komunikacj* wewnetrzn*, komunikat* wewnetrzn*: internal comms
newsletter, newslettera, newsletterem, newslettery, newsletterow: newsletter
newsletter*, biuletyn*, mailing*: email newsletter
sekwencj* mail*, seri* mail*, cykl mail*, sekwencj* e mail*: email sequence
e mail*, mail, maila, mailem, mailu, maile, maili, mailach, mailow*, mejl*, email*, poczt*, korespondencj*: email
gmail*, outlook*, skrzynk*, inbox*: email inbox
odpowiedz*, odpisz*, odpisac, odpowiad*: response
szkic* mail*, szkic* wiadomosc*, wersj* robocz* mail*, szkic* e mail*, szkic*, wersj* robocz*, brudnopis*: email draft
notatk* ze spotkan*, notatk* z spotkan*, protokol* z, protokol*, protokół, notatk*, notowa*, notatc*, ustaleni* ze spotkan*, zadania ze spotkania: meeting notes
spotkani*, zebrani*, narad*, posiedzeni*, konferencj*, call, calla, standup*, wideokonferencj*: meeting
rozmow*, dialog*, konwersacj*, porozmawia*, rozmawia*: conversation
kalendarz*, termin, terminy, terminow, terminu, umowic, umow sie, umow spotkanie, umowic spotkanie, grafik spotkan: calendar
grafik, grafiku, grafiki pracy, grafik pracy, grafik* zmian*, harmonogram zmian: schedule
prezentacj*, wystapieni*, zaprezentow*: presentation
powerpoint*, pptx, power point: powerpoint
slajd*, pitch deck*, deck*: slides
arkusz* kalkulacyjn*, arkusz*, spreadsheet*, google sheets: spreadsheet
excel*, excela, excelu, xlsx, xls, csv: excel
formul* excel*, formul*, funkcj* excel*, makr*: excel formula
tabel*, tabela, zestawieni*: table
wykres*, diagram kolowy, slupkow*: chart
diagram*, schemat*: diagram
dashboard*, pulpit*, kokpit*, tablic* wskaznik*, panel* menedzersk*: dashboard
dane, danych, danym, danymi, zbior danych, liczb*, cyfr*, baza wiedzy o danych: data
wskaznik*, metryk*, kpi, miernik*: metrics kpi
przychod*, obrot, obroty, obrotu, obrotow, wplywy, wplywow: revenue
sprzedaz*, sprzedaj*, sprzeda*, handlow*, zamkniec transakcj*: sales
klient*, nabywc*, odbiorc*, kupujac*, konsument*: customer
obslug* klient*, wsparci* klient*, biur* obslugi, helpdesk*, wsparci* techniczn*, support, supportu: customer support
reklamacj*, reklamacyjn*, skarg*, zazaleni*, zgloszeni*, ticket*, tiket*, niezadowolon* klient*, wsciekl* klient*: complaint support ticket
sciezk* klient*, podroz* klient*, mapa podrozy, customer journey: customer journey
profil* klient*, idealn* klient*, icp: customer profile
ofert* handlow*, ofert* cenow*, ofert* dla, oferta, oferte, ofert*, oferci*, wycen*, kosztorys*, propozycj* handlow*: proposal quote
zapytani* ofertow*, przetarg*, siwz, rfp: rfp proposal
faktur*, rachunek, rachunku, paragon*: invoice
zalegl* platnosc*, zalegl* faktur*, nieoplacon* faktur*, windykacj*, wezwani* do zaplaty, przypomnieni* o platnosci, przypomnieni* o zaplacie: invoice payment reminder
platnosc*, zaplat*, przelew*, oplat*: payment
ksiegow*, rachunkow*, ksieg* glown*, ksieg, ksiegi, dekretacj*: accounting
sprawozdani* finansow*, bilans*, rachunek zyskow, rachunku zyskow, zysk*, zyski i straty, wynik finansowy: financial statement
budzet*, budzeci*: budget
koszt*, wydatk*, wydatek: cost
cennik*, stawc*, ile brac za*, ile policzyc za*, cena, ceny, cene, cen, cenie, cenami, cenow*, stawk*, taryf*, wyceni* produkt*: pricing
podat*, vat, pit, cit, pity, zus, skarbow*, skarbówk*, jpk, rozliczeni* roczn*, zeznani* podatkow*: tax
finans*, pieniadz*, pieniedzy, kasa, kase, budzet domow*, budzet osobist*: financial
cash flow, przeplyw* pienieżn*, przeplyw* gotowk*, plynnosc* finansow*, gotowk*: cash flow
inwestor*, aniol* biznesu, fundusz* vc: investor
inwestycj*, inwestow*, zainwestow*, akcje, gield*, portfel* inwestycyjn*: investment
crm*, baz* klient*: crm
aktualiz*, zaktualiz*: update
kalendarz* tresci, plan* tresci, plan* publikacji, harmonogram* publikacji: content calendar
umowa, umowy, umowe, umow, umowie, umowami, kontrakt*, aneks*, porozumieni*, zleceni*, klauzul*: contract
nda, umow* o poufnosci, umow* o zachowaniu, klauzul* poufnosci, poufnosc*: nda
prawn*, prawo, prawa, prawem, praw, ustaw*, kodeks*, regulamin*, sad, sadu, sadow*, pozew*, pozw*, adwokat*, radc*, przepisy prawa, przepisy prawne, przepisow, przepisami: legal
rodo, prywatnosc*, danych osobowych, dane osobowe, gdpr, polityk* prywatnosci, ciasteczk*, cookies: privacy gdpr compliance
zgodnosc*, zgodny z, zgodna z, zgodne z, compliance, normy, norma, norme, iso, regulacj*, audyt zgodnosci: compliance
audyt*, audit*, kontrol* wewnetrzn*: audit
bezpieczenstw*, bezpieczn*, zabezpiecz*, cyberbezpieczenstw*, szyfrow*: security
podatnosc*, luk*, luka, dziur* w zabezpieczen*, wyciek*: vulnerability
logowani*, zaloguj*, zalogow*, hasl*, haslo, uwierzytelni*, autoryzacj*, autentykacj*, login*, oauth: authentication
firma, firmy, firme, firm*, spolk*, przedsiebiorstw*, korporacj*, organizacj*: company
biznes*, dzialalnosc* gospodarcz*, dzialalnosc*, przedsiebiorc*, jdg, sklep, sklepu, sklepie, sklepy, startup*, start up*, mala firma, malej firmy, malych firm: business
biznesplan*, biznes plan*, plan* biznesow*: business plan
strateg*: strategy
rynek, rynku, rynki, rynkow, rynkiem, branz*: market
badan* rynku, analiz* rynku, rozeznani* rynku, analiz* rynkow*: market research
konkurenc*, konkurent*, rywal*: competitor
swot: swot analysis
badan*, badani*, zbadaj*, zbadac, research*, wyszuka*, sprawdz w internecie: research
pytani* badawcz*, hipotez*, problem badawczy: research question
nauk*, naukow*, akademick*, eksperyment*, doswiadczeni* laboratoryjn*: scientific
artykul*, felieton*, wpis* na blog*, wpis* blogow*, wpis, wpisy, wpisu, blog*, post na blog*: article
literatur*, przeglad* literatury, publikacj*, artykul* naukow*, prac* naukow*: literature
zrodl*, zrodel: source citation
wywiad*, wywiady poglebione: interview
ankiet*, ankieci*, kwestionariusz*, sondaz*: survey
grup* docelow*, person, persona, persony, persone, target*, odbiorcy docelowi: audience persona
uzytkowni*, user, usera, userow: user
badan* uzytkownik*, badan* ux, testy z uzytkownikami, test* z uzytkownik*, wywiad* z uzytkownik*: user research
uzytecznosc*, ux, intuicyjn*, latwy w obsludze, latwa w obsludze, przyjazn*: usability
dostepnosc* cyfrow*, dostepnosc*, wcag, niewidom*, niepelnosprawn*, czytnik* ekranu: accessibility
projekt graficzny, projekt* graficzn*, zaprojekt*, projektow*, design*, wyglad, wygladu, graficzn*, wystroj*, ui, szata graficzna: design
system* projektow*, design system*: design system
ksieg* znaku, ksieg* marki, identyfikacj* wizualn*, wytyczne marki, brandbook*, wizerunk* marki: brand guidelines
mark*, marki, brand, brandu, brandzie, branding*: brand
kolor*, palet* kolor*, palet* barw, barw*: color
obraz, obrazu, obrazy, obrazow, obrazk*, obrazek, zdjec*, zdjeci*, fotografi*, fotk*, fotek, ilustracj*, grafike, grafiki, grafik*, rysunek, rysunk*: image
tlo, tla, usunac tlo, usun tlo: image background
wideo, video, filmik*, filmy, filmu, film promocyjn*, film reklamow*, film* instruktazow*, filmow*, klip*, rolk*, rolek, reels*, nagranie wideo, montaz*, zmontow*: video
napisy, napisami, napisow: captions
podpisy pod filmem, napisy do filmu: subtitles captions
audio, dzwiek*, nagrani*, nagran, nagrac: audio
glos, glosu, glosem, glosow*, lektor*, lektora: voice
plakat*, ulotk*, baner*, poster*, billboard*, afisz*: poster design
reklam*, ogloszeni*, kreacj* reklamow*, google ads, facebook ads, ads, adsy: ad creative
kampani*, akcj* promocyjn*, akcj* marketingow*: campaign
marketing*, promocj*, promow*, wypromow*: marketing
social*, media spolecznosciow*, mediach spolecznosciow*, mediow spolecznosciow*, spolecznosciow*, post, posta, posty, postow, postu, instagram*, facebook*, linkedin*, tiktok*, insta, fb: social
seo, pozycjonow*, wypozycjonow*, wyszukiwark*, wysoko w google, wyzej w google, w google, w wyszukiwarce, widoczn* w google, wynik* wyszukiwania, pozycj* w google: seo
slow* kluczow*, slowa kluczowe, fraz* kluczow*, fraz, frazy, keyword*: keyword seo
ruch na stronie, ruchu na stronie, ruch organiczny, ruchu, odwiedzajac*, odwiedzin*, odslon*, wejsc na strone: traffic
rejestracj*, zapis, zapisy, zapisow, zapisac sie, zapisz sie, zarejestr*: signup
formularz*: form
konwersj*, konwert*, wspolczynnik* konwersji: conversion
test* a b, testy ab, ab test*: ab testing
landing*, landing page, stron* docelow*, stron* ladowania, stron* sprzedazow*: landing page
podstron*, strona, strone, stronie, stron: page
stron* internetow*, stron* www, stron* firmow*, witryn*, stron* glown*, www, portal*, stronka, stronke, wizytowk* internetow*, wordpress*: website
sklep* internetow*, sklep* online, e commerce, ecommerce, e sklep*, allegro, shopify, woocommerce, koszyk*: ecommerce
aplikacj*, apka, apki, apke, apek, apce, appka, oprogramowani*, soft: app
kod, kodu, kodem, kodzie, kody zrodlowe, programow*, programist*, zaprogramuj*, koduj*, kodowa*, skrypt*, funkcj* w python*: code
blad, bledu, bledem, bledy, bledow, bledami, blad w kodzie, bug, buga, bugi, bugow, debug*, zdebug*, wywala*, crash*, nie dziala, wysypuj*: bug debugging
napraw*, fix, zfix*, rozwiaz problem*, rozwiaz, rozwiazac: fix
test, testy, testow, testu, testowa*, przetestuj*, przetestow*, testami: testing
test* jednostkow*, testy e2e, test* integracyjn*: testing coverage
zbuduj*, zbudow*, budow*, buduj*, konstruow*: build
baz* danych, sql, postgres*, mysql, bazie, bazy, baze: database
zapytani* sql, zapytani* do bazy, kwerend*, zapytani*, query: query
integracj*, zintegruj*, zintegrow*, polacz z, polaczyc z, podlacz*, podlaczyc, webhook*: integration
serwer*, hosting*, backend*: server
chmur*, chmura, cloud*, aws, azure: cloud
wdroz* na produkcj*, wdrozeni* na produkcj*, deploy*, zdeploy*, wdrozeni*, wdroz, wdrozyc, wdrazan*, na serwer: deploy
dokumentacj*, readme, udokumentuj*, dokumentow* kod*: documentation
dokument, dokumentu, dokumenty, dokumentow, dokumencie, dokumentem, word, worda, wordzie, docx: document
instrukcj*, podrecznik*, poradnik*, przewodnik*, tutorial*, krok po kroku: guide documentation
plik, pliku, pliki, plikow, plikiem, plikach, plikami, zalacznik*: file
pdf*: pdf
folder*, katalog, katalogu, katalogi, katalogow: folder
uporzadkuj*, uporzadkow*, posprzataj*, posprzatac, porzadk*, posortuj*, posortow*, sortow*, zorganizuj*, ogarn*, balagan*, segreg*, posegreg*: organize clean
polacz, polaczyc, laczeni*, scal*, zlacz*, zlaczyc: merge
podziel*, dzieleni*, rozdziel*, rozbij*, wyodrebni*: split
wypelni*, uzupelni*, wypelnic: fill
konwersj* plik*, przekonwertuj*, zamien na, zamienic na, przerob na: convert
wyciagn*, wydobad*, wydobyc, wyekstrahuj*, ocr, zeskanow*, skan, skany, skanow*: extract
planow*, zaplanuj*, zaplanow*, plan, planu, plany, planem, harmonogram*: planning
plan* projektu, harmonogram* projektu, zarzadzani* projekt*, diagram* gantta: project plan
roadmap*, mapa drogowa, mapy drogowej, map* drogow*, plan* dzialani*, plan* krok*: roadmap plan
okr, okry, cele, celow, cel, cele kwartalne, cel* roczn*, cele smart: goals okr
priorytet*, spriorytetyz*, co najpierw, najwazniejsze zadania: prioritization
funkcjonalnosc*, funkcj*, ficzer*, feature*: feature
wymagani*, wymagan, specyfikacj*, prd, specyfik*, zalozeni* projekt*: requirements spec
historyjk* uzytkownik*, user story, user stories, historyj*: user story
backlog*, sprint*, scrum*, agile: sprint planning
pomysl, pomyslu, pomysly na produkt, pomysl* na biznes, pomysl* na produkt: idea brainstorm
pomysl*, burz* mozgow, wymysl*, wymyslic, brainstorm*, inspiracj*, kreatywn*: brainstorm
nazwa, nazwy, nazwe, nazw, nazwie, nazwij, nazwac, nazewnictw*, imie, imiona: name
domen*, nazw* domen*: domain name
premier*, lansow*, wypuszcz*, wypusc*, wejsci* na rynek, wprowadz* na rynek, wprowadzeni* na rynek, uruchomieni* produkt*, uruchomic produkt: launch
wzrost*, rozwoj firmy, rozwoju firmy, rozwoj, rozwoju, skalow*, rosnac: growth
rezygnacj*, rezygnuj*, zrezygnow*, odejsci* klient*, odchodz*, churn*, anulow*, utrat* klient*, wypowiadaj*: churn cancellation
lojalnosc*, utrzymani* klient*, zatrzyma* klient*, retencj*: retention
proces, procesu, procesy, procesow, procedur*, sop, proces* biznesow*: process
ryzyk*, zagrozeni*: risk
sprawdz*, sprawdzic, sprawdzeni*, zweryfikuj*, zweryfikow*, weryfik*, skontroluj*, kontrol*: review
analiz*, przeanaliz*, zanalizuj*: analysis analyze
porown*: compare
oblicz*, policz*, liczeni*, liczyc, wylicz*, kalkulator*, kalkulacj*, przelicz*: calculate
prognoz*, przewid*, predykcj*: forecast
statyst*, istotnosc* statystyczn*, srednia, srednie, mediana, mediane, odchylenie standardowe: statistical
regresj*, test* t, anova, korelacj*: regression statistical
lek, leki, lekow, leku, lekami, lekarstw*, farmaceut*, substancj* czynn*: drug
pacjent*, kliniczn*, badani* kliniczn*, objaw*: patient clinical
opiek* zdrowotn*, ochron* zdrowia, szpital*, przychodni*, klinik*, medyczn*, sluzb* zdrowia, lekarz*, pielegniar*, dentyst*, stomatolog*: healthcare
bialk*, bialek, enzym*: protein
komork*, komorek, komorc*, scrna*: cell
gen, geny, genow, genu, genem, genom*, genetyczn*, dna, rna, sekwencjonow*: gene
zdrowie, zdrowia, zdrowot*, zdrowiu: health
wspolprac*, partnerstw*, kooperacj*: collaboration
dostawc*, dostawca, zaopatrzeni*, kontrahent*, podwykonawc*, zakup*: vendor
magazyn*, zapas*, inwentar*, inwentaryzacj*, stan* magazynow*, zatowarowan*: inventory
logisty*, wysylk*, dostaw, dostawa, dostawy, przesylk*: shipping
raport* tygodniow*, tygodniow* raport*, podsumowani* tygodnia, tygodniowk*: weekly report
status* projektu, raport* o statusie, raport* statusow*, postep*, status, statusu, aktualizacj* statusu, stan prac: status update
raport*, raporci*, sprawozdani*: report
interesariusz*, udzialow*: stakeholder
zarzad*, prezes*, dyrekt*, kierownictw*, kadr* zarzadzajac*, ceo, szef*: leadership executive
menedzer*, manager*, kierownik*, lider*: manager
codzienn*, dzienn*, kazdego dnia: daily
follow up*, followup*, przypomn*, przypominaj*, ponagl*: follow-up
zimn*, cold: cold
cold mail*, cold call*, zimn* mail*, pozyskiwani* klient*, pozyskac klient*, zdoby* klient*, prospecting*, dotarci* do klient*: outreach prospecting
potencjaln* klient*, prospekt*: prospect
lead, leady, leadow, leada, leadami: lead
viral*, wiraln*, zasieg*, zasieg: viral
negocj*, wynegocj*, renegocj*: negotiation
obiekcj*, zastrzezeni* klient*: objection
szkoleni*, kurs, kursu, kursy, kursow, szkol*, uczyc, naucz*, uczen, ucznia, uczniow, student*, nauczyc*, edukac*, e learning*: training course
warsztat*: workshop
wyjasni*, wytlumacz*, objasni*, wytlumaczyc, co to znaczy, na czym polega: explain
sztuk*, artysty*, malarstw*: art
muzyk*, muzyczn*, piosenk*, utwor*, melodi*: music
animacj*, animow*, gif, gifa, gify: animation
ruchom*, efekt* ruchu, motion*: motion
baz* wiedzy, wiki, bazy wiedzy, artykul* pomocy: knowledge base
faq, czesto zadawan*, najczestsze pytania, najczesciej zadawan*, pytania i odpowiedzi: faq
konto, konta, kont, kontem, kluczow* klient*: account
uzgodni* sald*, uzgodnieni*, uzgadnia*, rekoncyliacj*, wyciag* bankow*, wyciag* z konta, uzgodnij: reconciliation
zamknieci* miesiac*, zamkniec* miesiac*, zamknieci* roku, zamkniec* ksiag, zamknac miesiac, zamkniecie okresu: month close accounting
odchyleni*, odchylen, roznic* budzetow*, plan* vs wykonani*, wykonani* budzetu: variance
automatyz*, zautomatyz*, automatyczn*, przeplyw* pracy, workflow*, zapier, make com, n8n: workflow automation
powtarzaln*, powtarzajac*: automation
wynik* ankiet*, opini* klient*, opini*, feedback*, informacj* zwrotn*, uwag* klient*: survey feedback
czyszczeni* danych, oczysc* dan*, wyczysc* dan*, oczyszczani* danych, duplikat*, zduplikow*, wyczysc*: data cleaning
informacj* prasow*, komunikat* prasow*, notk* prasow*, notatk* prasow*: press release
grant*, dotacj*, wniosk* o dotacj*, wniosk* o grant*, wniosek o dofinansowanie, wniosk* o dofinansowanie, wniosek o dotacje, dofinansowan*, dofinansowani*, wniosek grantow*: grant proposal
prac* magistersk*, prac* licencjack*, prac* dyplomow*, magisterk*, licencjat*, doktorat*, rozpraw* doktorsk*, dysertacj*, esej*, rozprawk*, wypracowan*: thesis paper
cytow*, cytat*, przypis*, bibliograf*, apa: citation
podcast*, podkast*: podcast
transkry*, przepisz nagranie, spisz nagranie, nagranie na tekst, zamien nagranie: transcribe transcript
logo, logotyp*, loga, logiem: logo design
ikon*: icon
gra, gre, gry, gier, grami, gierk*, gre komputerow*, gamedev, unity: game development
aplikacj* mobiln*, apk* mobiln*, aplikacj* na telefon*, aplikacj* na android*, aplikacj* na iphone*, android*, ios, iphone*, mobiln*: mobile app
inteligentn* kontrakt*, smart kontrakt*, smart contract*, solidity: smart contract
uczeni* maszynow*, machine learning, model* ml, siec neuronow*, sieci neuronow*, sztuczn* inteligencj*, ai, uczenie glebokie: machine learning model
prompt*: prompt
chatbot*, czatbot*, bot, bota, boty, asystent*, agent ai, agenta ai: chatbot agent
api, rest api, endpoint*: api
docker*, kubernet*, k8s, kontener*: docker kubernetes
refaktor*, zrefaktor*, refactor*: refactor
code review, przeglad* kodu, sprawdz* kod*, ocen* kod*, przejrzyj* kod*: code review
commit*, komit*, git, gita: commit
pull request*, pr, pra, merge request*: pull request
scenariusz* lekcji, konspekt* lekcji, plan* lekcji, lekcj*, plan* zajec, zajecia, zajec, sylabus*, sprawdzian*, kartkowk*: lesson plan training
quiz*, egzamin*: quiz
gramat*, ortograf*, interpunkc*, literowk*, korekt*, skorygow*, skoryguj*, bledy jezykowe, bledow jezykowych, bledy ortograficzne, bledow ortograficznych, bled* jezykow*, korekt* jezykow*, poprawnosc jezykow*: grammar proofread
ton, tonu, ton komunikacji, ton wypowiedzi, tonem, styl komunikacji, glos marki, jezyk marki, styl pisania: tone of voice
infografik*: infographic
makiet*, mockup*, wireframe*, prototyp*, szkielet strony: mockup wireframe
model* danych, model* dan*, schemat* bazy, diagram erd: data model
pentest*, test* penetracyjn*, pen test*, testy bezpieczenstwa, audyt bezpieczenstwa, audyt* bezpieczenstwa: pentest security
postmortem*, post mortem, analiz* incydent*, po awarii, incydent*, awari*: incident postmortem
architektur*, system* rozproszon*: architecture
frontend*, front end*, interfejs*, react, komponent*: frontend
przegladar*, scrapow*, scraping*, scrapuj*: browser
monitor*, alert*, logi, logow: monitoring
migrac*, zmigruj*, migrow*, przenies*: migration
szablon*, wzor, wzoru, wzory, wzorem: template
checklist*, list* kontroln*, lista rzeczy: checklist
polityk*, polityc*: policy
wydarzeni*, event*, impreza firmowa, targi, targach: event
webinar*: webinar
influencer*, ambasador*: influencer
storytelling*, opowiadani*, opowiesc*, histori* marki: story
przemow*, przemowieni*: speech
haslo reklamow*, hasla reklamow*, slogan*, claim: tagline
pozycjonowani* marki, pozycjonowani* produkt*: positioning
propozycj* wartosci, usp: value proposition
ubezpieczeni*, polis*: insurance
nieruchomosc*, mieszkani*, najm*: estate
projekt, projektu, projekty, projektow, projektem, projekcie: project
produkt*, uslug*: product
narzedzi*: tool
zadani*, zadan: task
zespol*: team
pytani*, pytan: question
informacj*: information
przyklad*: example
miesiac*, miesieczn*, miesiecy: month
tydzien, tygodni*, tygodnia: week
rok, roku, roczn*, lat, lata: year
dni, dnia: day
kwartal*, q1, q2, q3, q4: quarterly
czas, czasu: time
osob*, ludzi, ludzie, ludziom: people
online, internet*: web
dobr*, najleps*, ladn*, fajn*, swietn*, ciekaw*, wazn*, prost*, latw*, szybk*, krotk*, konkretn*, odpowiedni*, glown*, rozn*, skuteczn*, przejrzyst*, chwytliw*, nowoczesn*, uprzejm*, grzeczn*, potrzebn*, dokladn*, szczegolow*, przydatn*: good
profesjonaln*, zawodow*: professional
list* zadan, lista zadan, to do: task list
lista, liste, liscie, spis, wypisz*, wypisa*: list
abonament*, subskryp*, prenumerat*: subscription
zmniejsz*, obniz*, zredukow*, ogranicz*: improve
energi*, energet*, fotowolta*: energy
klimat*, sladu weglowego, slad weglowy, ekolog*, zrownowazon*, esg: climate sustainability
rak, raka, raku, nowotw*, onkolog*: cancer
mutacj*, wariant* gen*: mutation variant
czasteczk*, molekul*, zwiazk* chemiczn*: molecule compound
chemi*: chemistry
fizyk*: physics
matematy*: math
robot*, czujnik*: robot sensor
gieldow*, trading*, krypto portfel*: trading
bank, banku, bankow*, bankiem: bank
kredyt*, pozyczk*, dlug, dlugow, zadluzeni*: credit debt
oszczedn*, oszczedz*: savings
marz*, rentownosc*: margin profit
znak* towarow*, patent*, praw* autorsk*, licencj*: trademark copyright license
zwrot*, rma: refund
oszust*, fraud*, wyludz*: fraud
studium przypadku, case study, studia przypadku, referencj*: case study
naglowek, naglowk*, tytul*: headline title
miniatur*, miniaturk*: thumbnail
portfolio, bio: portfolio profile
nps, satysfakcj*, zadowoleni*: satisfaction nps
motywacj*, zmotywow*, zaangazowan*: motivation engagement
konflikt*: conflict
zdaln*: remote
wybierz*, wybrac, wybor*: set
specjalist*, ekspert*, dzial, dzialu, dzialy, biur*, gabinet*: professional
lokalizacj*, mapa, mape, mapie: location map
swieta, swiateczn*, sezon*: seasonal
ustal*, okresl*, zdefiniuj*: set
wdziecz*, przeprosin*, przepros*: apology message
zaproszeni*, zapros*: invitation event
podpis*, podpisa*: signature
migaw*, zrzut* ekranu, screenshot*: screenshot
czytaj*, przeczytaj*, ksiazk*, ksiazc*, ebook*: book
dziec*, przedszkol*: children
po angielsku, angielsk*, na angielski, z angielskiego, polsk*, po polsku, niemieck*, po niemiecku, jezyk, jezyku: english
blockchain*, kryptowalut*, krypto*: blockchain
umow* najmu, umow* wynajmu: contract
wystaw* faktur*, wystawiani* faktur*: invoice
haczyk*, pulapk*: risk
klasa, klasy, klasie, klas: student
terapi*, leczeni*: treatment
histori*: history
gospodark*, ekonomi*: financial
wesel*, slub*: event
deweloper*, developer*: developer
scenariusz* filmu, scenariusz* wideo, scenariusz* podcast*: video script
nauk* jezyk*, uczyc sie jezyk*: language learning
rezerwacj*: calendar
backup*, kopi* zapasow*: backup
os czasu, osi czasu, kamien* milow*: timeline
profil, profilu, profile, profilem: profile
forma prawna, forme prawna, formy prawnej: legal
opisz*: copy
za drogo, zbyt drogo, za drogi*, za wysok* cen*: objection pricing
porzucon* koszyk*, porzucani* koszyk*, porzucone zamowienia: cart ecommerce conversion
biolog*: biology
list* polecajac*, list* referencyjn*, rekomendacj*: recommendation letter
urzad, urzedu, urzedem, urzedow*, odwolani*: government letter
wycen* firmy, wycen* spolki, wycen* startup*: valuation
`,
};
