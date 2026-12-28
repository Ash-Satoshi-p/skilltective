export default {
  code: 'tr', name: 'Türkçe', objectLast: true,
  hint: /\b(bir|icin|nasil|bana|istiyorum|lazim|misin|musun|yardimci|olarak|yaz|hazirla|olustur|yap|gerekiyor|ile|benim|bizim|sirketimizin|sirketim)\b/,
  suffixes: ['larimizi', 'lerimizi', 'larimiz', 'lerimiz', 'larini', 'lerini', 'larinin', 'lerinin', 'larin', 'lerin', 'lari', 'leri', 'lar', 'ler', 'imizi', 'imiz', 'umuz', 'inin', 'unun', 'imin', 'umun', 'inda', 'inde', 'unda', 'unde', 'ini', 'unu', 'ina', 'ine', 'una', 'une', 'dan', 'den', 'tan', 'ten', 'nin', 'nun', 'da', 'de', 'ta', 'te', 'im', 'um', 'in', 'un', 'yi', 'yu', 'ya', 'ye', 'si', 'su', 'i', 'u', 'a', 'e', 'm'],
  stop: `bir ve veya ya da de ta te ki mi mu misin musun misiniz musunuz miyim miyiz mı ile icin gibi kadar gore karsi dogru sonra once beri dolayi ama fakat ancak lakin cunku eger ise yoksa hem ne neden nicin nasil nerede nereden nereye nedir neler hangi hangisi hangileri kim kime kimin kimler kac ne zaman niye
ben sen o biz siz onlar bana sana ona bize size onlara beni seni onu bizi sizi onlari benim senin onun bizim sizin onlarin bende sende onda bizde sizde bununla benden senden ondan bizden sizden kendi kendim kendimi kendisi kendimiz kendimize bu su sunu bunu bunun bunlar bunlari buna bunda bundan sunlar sunlari su sekilde boyle soyle oyle iste burada surada orada buraya buradan
var yok degil evet hayir cok daha en az biraz fazla her hep hic hicbir bazi butun tum tumu hepsi tumunu birkac birden diger baska ayni boyunca arasinda arasindaki uzerine uzerinde uzerinden hakkinda ilgili dair icinde icindeki icine icinden altinda ustunde yaninda onunde arkasinda disinda sadece yalnizca bile zaten artik henuz hala simdi bugun yarin dun bugunku yarinki hemen lutfen tesekkurler tesekkur ederim sagol sagolun merhaba selam selamlar gunaydin iyi gunler aksamlar rica
yap yapin yapar yapabilir yapmak yapmam yapmami yapmamiz yapalim yapiyorum yapiyoruz yapilir yapilacak yapilmasi yapan yapti yaptim yapsana olustur olusturun olusturur olusturmak olusturmam olusturmama olusturma olusturmami olusturmamiz olusturabilir olusturalim olusturmama olusturulmasi hazirla hazirlayin hazirlar hazirlamak hazirlamam hazirlamama hazirlamami hazirlamamiz hazirlayabilir hazirlayalim hazirlama hazirlanmasi hazirlik uret uretmek uretir cikar cikart cikarmak cikarir ver verin verir vermek veren verdigim verdigimiz verebilir al alin almak alir aliyorum alan alabilir et edin eder etmek etmem etmemiz ediyor ediyorum ediyoruz edebilir edelim edilir eden ettim edilen ol olsun olan olarak olur olmak olmali olacak oldu olmasi olmasini olabilir oluyor oldugu oldugunu oldugum olmayan
istiyorum istiyoruz istiyor isterim isteriz istedigim istedigimiz istemek lazim gerek gerekli gerekiyor gerekir gereken ihtiyacim ihtiyacimiz ihtiyac ihtiyaci var yardim yardimci yardima yardimin yardimini yardimiyla bul bulmak bulun bulur bulma bulmam bulmama bulabilir ariyorum ariyoruz arıyorum goster gostermek gosteren gosterir goster soyle soylemek soyler biliyor bilmek bilmiyorum bilir bilgim lazim kullan kullanarak kullanmak kullanan kullaniyorum kullaniyoruz kullanilan kullanilacak kullanabilecegim kullanabilecegimiz oner onermek onerir oneri oneriler onerisi onerileri onerin
iyi guzel yeni en iyisi harika mukemmel uygun kolay zor basit hizli kisa uzun buyuk kucuk detayli ayrintili net acik etkili etkileyici onemli farkli ozel genel dogru yanlis tam son ilk gelecek gecen onumuzdeki mevcut eski ilgi cekici carpici ideal pratik
iki uc dort bes alti yedi sekiz dokuz on yirmi otuz elli yuz bin birinci ikinci adet tane kez kere defa
sey seyi seyler yer yeri yol yolu turlu tur turu cesit sekil sekilde konu konusu konusunda konuda konulu konular taraf tarafindan an ani hal halde halinde hali hale getir getirmek getirir gel gelen gelir misin gidebilir gitmek giden kal kalan kalir dene denemek at atmak atar atilacak gonderilecek gonder gondermek gonderir gonderdigim koy koymak ekle eklemek ekler dahil vs vb yani acaba tabii sanirim belki galiba mumkun mumkunse adina amaci amaciyla sayesinde yonelik itibaren ragmen
kan can pay dur it in sari ham pasta fare hat bay net on an tane tarifi tarif hava makarna baskent baskenti kebap film yemek yemegi sor sordum karar kararsiz kaldim nin nun deki daki dan den ye yi yu si su lik luk acisindan acidan acik neresi neresidir cikmak cikan cikma yapabilirim yapabiliriz yapabilirsin yapmaliyim yapmaliyiz ederim ederiz edebilirim edebiliriz edebilirsin nazik kibar bulup bularak yapip alip verip olusturup hazirlayip cikarip sonuc sonuclari sonuclarini sonuclar sonucu kisaca basitce arasi kriter kriterleri olcmek adet turde buyuklugu nelerdir nelere nasildir olusan iceren iceriyor yapilan bulunan olacagi olacagini misali deneyimli kapsamli guncel tutan alakali yeterli yetmiyor istediğim saglayan saglamak sagla sunan sunmak sun yasayan basla baslamak baslayan bitir hazirlanir temalar temalari edip formatina formatinda formati sistem sistemi soyluyor demeliyim sayisi oran orani oranini etkisi etkisini basliyor baslamiyor calisma kagidi uyemiz`,
  words: `
is ilan*, is ilani, ilan metni, ilan metn*, acik pozisyon*, gorev tanim*, is tanim*, personel ilan*, eleman ilan*: job posting
is basvuru*, basvuru*, basvur*, ise girmek: job application
is gorusme*, mulakat*, is mulakat*, ise alim gorusme*: interview candidate
aday*, adayi, adaylar: candidate
ise alim*, ise al, ise almak, ise aliyoruz, iseal*, recruit*, istihdam*, ik, insan kaynak*, kadro alim*, eleman ariyoruz, eleman al*: recruiting
is, isi, isim ariyorum, pozisyon*, meslek*, kariyer*, is bul*, is ara*, isler: job
cv, cvmi, cvm, cvimi, cvyi, ozgecmis*, oz gecmis*, resume: resume
on yazi*, motivasyon mektub*, niyet mektub*, basvuru mektub*: cover letter resume
calisan*, personel*, eleman*, isci*, stajyer*, is arkadas*, memur*: employee
oryantasyon*, ise alistirma*, ise baslayan*, yeni baslayan*, yeni calisan* uyum*, onboarding*, ise baslama*: onboarding
degerlendir*, incele*, gozden gecir*, yorumla*, review: review
performans degerlendirme*, performans gorusme*, yillik degerlendirme*, performans degerleme*: performance review
maas*, ucret*, ucretlendirme politika*, prim*, yan hak*, zam, zammi, zamm*, tazminat*, ikramiye*: compensation
bordro*, maas hesap*: payroll
izin politika*, yillik izin*, izin talep*, izin, izinler*: leave policy
isten cikar*, fesih, feshi, feshet*, istifa*, isten ayril*, ihbar*: termination
metin, metni, metinler*, metnini, metne, metnin, metin yazar*, metin yazim*, icerik*, icerig*, copy, aciklama*, yazi, yazisi, yaziyi, yazilar*, urun aciklama*: copy
yaz, yazin, yazar misin, yazmak, yazmam*, yazma, yazarak, yazabilir*, yaziver, yazalim, yazilmasi, yazdir*, yaziyorum, yazilacak, kaleme al*: write
yeniden yaz*, tekrar yaz*, bastan yaz*, duzenle*, revize*, ifade et, daha akici, sadelestir*, kisalt*: rewrite edit
gelistir*, iyilestir*, arttir*, artir*, guclendir*, daha iyi, yukselt*, azalt*, dusur*: improve
optimize*, optimiz*, hizlandir*: optimize
yavas calis*, yavas*: slow performance
performans*: performance
ozetle*, ozet, ozeti, ozetini, ozetin, ozetler*, ozet cikar*, ana noktalar*, onemli noktalar*, tldr: summarize
cevir, cevirin, cevirmek, cevirir*, cevirme*, cevirebilir*, ceviri*, tercume*, ingilizceye cevir*, turkceye cevir*: translate
mektup*, mektub*, dilekce*: letter
mesaj*, bildirim*, sms, whatsapp*, duyuru metn*: message
ic iletisim*, sirket ici duyuru*, duyuru*: internal comms
haber bulten*, e bulten*, ebulten*, bulten*, newsletter*, mailing*: email newsletter
newsletter, newsletteri: newsletter
mail serisi*, e posta serisi*, mail dizisi*: email sequence
e posta*, eposta*, e mail*, email*, mail, maili, maile, mailler*, mailin, mailini, mailim*, posta*, yazisma*: email
gelen kutu*, gmail*, outlook*, inbox: email inbox
cevap*, cevab*, yanit*, donus yap*: response
e posta taslag*, mail taslag*, e posta taslak*, mail taslak*, taslak*, taslag*: email draft
toplanti not*, toplanti tutanag*, toplanti ozet*, tutanak*, tutanag*, toplantiyi ozetle*, notlar*, notu, not al*, aksiyon madde*: meeting notes
toplanti*, bulusma*, konferans*, standup*, zoom gorusme*: meeting
konusma gecmis*, gorusme*, sohbet*, diyalog*, konusmayi: conversation
takvim*, randevu*, ajanda*: calendar
vardiya*, nobet*, program cizelge*, cizelge*: schedule
sunum*, sunus*, prezantasyon*: presentation
powerpoint*, pptx, ppt: powerpoint
slayt*, slide*, pitch deck*, yatirimci sunum*: slides
elektronik tablo*, hesap tablo*, e tablo*, google sheets, tablolama*, spreadsheet*: spreadsheet
excel*, xlsx, xls, csv: excel
excel formul*, formul*, makro*: excel formula
tablo, tabloyu, tablosu, tablolar*, tabloda*, tabloya*, tablosunu: table
grafik, grafig*, grafikler*, cizelgeyi gorsel*, pasta grafig*: chart
diyagram*, sema, semasi, akis sema*, akis semasi: diagram
dashboard*, gosterge panel*, kontrol panel*, pano*: dashboard
veri, veriler*, verisi*, veriyi, verilerin*, verimi, rakam*, sayilar*, data, datayi, datalar*, veri set*: data
metrik*, kpi, kpilar*, gosterge*, olcut*: metrics kpi
ciro*, hasilat*, gelir*, kazanc*: revenue
satis*, satan, satmak, satici*, sat, satma*: sales
musteri*, tuketici*, alici*: customer
musteri hizmet*, musteri destek*, musteri deste*, musteri iliski*, destek ekib*, cagri merkez*, yardim masa*, helpdesk*, teknik destek*, destek: customer support
sikayet*, destek taleb*, destek talep*, ticket*, memnuniyetsiz*, kizgin musteri*, iade taleb*: complaint support ticket
musteri yolculu*, musteri deneyim*: customer journey
musteri profil*, ideal musteri*: customer profile
teklif*, fiyat teklif*, proforma*, kesif ozet*, teklif mektub*: proposal quote
ihale*, sartname*, rfp: rfp proposal
fatura*, fis, fisler*, makbuz*, irsaliye*: invoice
odenmemis fatura*, geciken odeme*, gecikmis odeme*, odeme hatirlat*, vadesi gecen*, vadesi gecmis*, tahsilat*: invoice payment reminder
odeme*, havale*, eft: payment
muhasebe*, defter kayit*, defter tut*, defteri, yevmiye*, mali musavir*: accounting
mali tablo*, finansal tablo*, bilanco*, gelir tablo*, kar zarar*, kar ve zarar*: financial statement
butce*: budget
maliyet*, masraf*, gider*, harcama*: cost
fiyat, fiyati, fiyatlandir*, fiyatla*, fiyatlar*, fiyatim*, fiyatin*, tarife*, abonelik ucret*, fiyat strateji*: pricing
vergi*, kdv, kdvyi, otv, stopaj*, gelir vergi*, beyanname*, sgk: tax
finans*, para, parami, parayi, parasal*, mali, maliye*, ekonomi*, kisisel butce*: financial
nakit akis*, nakit, likidite*, cash flow: cash flow
yatirimci*, melek yatirimci*, girisim sermaye*: investor
yatirim, yatirimi, yatirimlar*, yatirim yap*, hisse*, borsa*, portfoy*, fon, fonlar*: investment
crm*: crm
guncelle*: update
icerik takvim*, icerik plan*, paylasim takvim*: content calendar
sozlesme*, kontrat*, anlasma*, protokol*, taahhut*, kira sozlesme*, madde madde: contract
gizlilik sozlesme*, gizlilik anlasma*, nda: nda
hukuk*, yasal*, kanun*, yasa, yasalar*, yasaya, dava, davasi*, avukat*, mevzuat*, mahkeme*, yonetmelik*: legal
kvkk*, gdpr*, gizlilik*, kisisel veri*, mahremiyet*, cerez*, aydinlatma metn*: privacy gdpr compliance
uyum*, uyumluluk*, uygunluk*, iso, standartlar*: compliance
denetim*, denetle*, audit*, teftis*: audit
guvenlik*, guvenlig*, guvenli, siber guvenlik*, siber*, sifrele*: security
guvenlik acig*, guvenlik acik*, zafiyet*, zaafiyet*, acigi, aciklari, aciklar, sizinti*: vulnerability
giris yap*, kullanici giris*, oturum ac*, sifre*, parola*, kimlik dogrula*, login*, yetkilendir*, oauth: authentication
sirket*, firma*, isletme*, kurum*, kurulus*, holding*: company
is dunya*, girisim*, girisimci*, esnaf*, magaza*, dukkan*, startup*, is kur*, kobi*, ticaret, ticari*, ticaret hayat*: business
is plan*, is plani: business plan
is fikri, is fikir*, is fikr*, is model*: business idea
strateji*: strategy
pazar, pazari*, pazara, pazarda*, piyasa*, sektor*: market
pazar arastirma*, piyasa arastirma*, pazar analiz*: market research
rakip*, rakib*, rekabet*, rakiplerim*: competitor
swot, gzft: swot analysis
arastir*, arastirma*, research*, inceleme arastir*: research
arastirma soru*, hipotez*, arastirma problem*: research question
bilimsel*, bilim, bilimi, akademik*, deney, deneyi*, deneyler*, deneysel*: scientific
makale*, blog*, blog yazi*, kose yazi*, haber yazi*: article
literatur* tara*, literatur*, alanyazin*, kaynak tarama*, yayin, yayinlar*: literature
kaynak, kaynaklar*, kaynagi*, kaynakli: source citation
roportaj*, soylesi*, mulakat soru*: interview
anket*, soru form*: survey
hedef kitle*, persona*, kitlem*, kitle, kitlesi*, hedef musteri*: audience persona
kullanici, kullanicilar*, kullanicinin, kullaniciyi, kullaniciya, user: user
kullanici arastirma*, kullanici gorusme*, kullanici test*, ux arastirma*: user research
kullanilabilir*, kullanim kolay*, kullanici deneyim*, ux, kullanici dostu*: usability
erisilebilir*, engelli*, gorme engelli*, wcag, ekran okuyucu*: accessibility
tasarim*, tasarla*, design*, gorunum*, arayuz tasarim*, ui, dizayn*: design
tasarim sistem*, design system: design system
kurumsal kimlik*, marka kimlig*, marka rehber*, marka kilavuz*: brand guidelines
marka*, brand*: brand
renk*, reng*, palet*: color
gorsel*, resim*, resm*, fotograf*, foto, fotolar*, fotosu*, imaj*, illustrasyon*, cizim*: image
arka plan*, arkaplan*, fonu kaldir*: image background
video*, videoyu, kisa film*, reels*, klip*, tanitim film*, kurgu*, kurgula*: video
altyazi*, alt yazi*: subtitles captions
altyazi, altyazisi: captions
ses kayd*, ses kayit*, ses dosya*, ses, sesi, sesli*, sesler*, audio, kayd*: audio
seslendir*, dis ses*, seslendirme*: voice
afis*, poster*, brosur*, el ilan*, flyer*, pankart*, banner*: poster design
reklam*, google ads, facebook reklam*, ads, ilan, ilani: ad creative
kampanya*, promosyon*: campaign
pazarlama*, marketing*, tanitim*, tanit*: marketing
sosyal medya*, sosyal*, instagram*, facebook*, linkedin*, tiktok*, twitter*, gonderi*, paylasim*, post, postu, postlar*, insta, hashtag*: social
seo, seoyu, arama motor*, googleda ust*, google da ust sira*, googleda ust sira*, google da ust*, googleda cik*, google siralama*, ust sira*, siralama*, googleda ilk*, google da ilk*: seo
anahtar kelime*, anahtar sozcuk*, keyword*: keyword seo
trafik*, trafig*, ziyaretci*, ziyaret sayi*: traffic
kayit ol*, uye ol*, uyelik*, abone ol*, kaydol*, uye sayisi*, kayit sayisi*: signup
form, formu, formlar*, formunu, formun: form
donusum*, conversion*: conversion
a b test*, ab test*: ab testing
acilis sayfa*, landing page*, landing*, karsilama sayfa*, hedef sayfa*, satis sayfa*: landing page
sayfa*: page
web site*, website*, internet site*, site, sitesi*, siteyi, sitem*, sitenin, ana sayfa*, web sayfa*, wordpress*: website
e ticaret*, eticaret*, online magaza*, internet magaza*, sanal magaza*, sepet*, trendyol*, shopify*, hepsiburada*, online satis*: ecommerce
uygulama*, app, appi, yazilim*, program, programi, programlar: app
kod, kodu, kodum*, kodlar*, kodla*, kodun*, kodda*, kaynak kod*, programlama*, script*, python kod*, fonksiyon yaz*: code
hata, hatasi*, hatayi*, hatalar*, hata ayikla*, hata veriyor*, bug*, debug*, calismiyor*, cokuyor*, coku*: bug debugging
duzelt*, coz, cozmek, cozme*, cozum*, gider, gidermek, tamir*, onar*, fix*, sorunu, sorun, sorunlar*, problem*: fix
test, testi, testler*, testini, test et*, sina*, test senaryo*: testing
birim test*, unit test*, entegrasyon test*: testing coverage
insa et*, gelistirmek, kur, kurmak, kurul*, kurar*, kurma*: build
veritaban*, veri taban*, sql, postgres*, mysql, database*: database
sorgu*, sql sorgu*, query*: query
entegrasyon*, entegre*, bagla*, baglanti*, webhook*: integration
sunucu*, server*, hosting*, backend*, arka uc*: server
bulut*, cloud*, aws, azure: cloud
canliya al*, yayina al*, dagitim*, deploy*, devreye al*, canliya cik*: deploy
dokumantasyon*, belgelendir*, readme, teknik dokuman*: documentation
belge*, dokuman*, evrak*, word, worddeki, wordde, word dosya*, docx, doc: document
kilavuz*, rehber*, el kitab*, talimat*, kullanim kilavuz*, adim adim*: guide documentation
dosya*, ek dosya*: file
pdf*: pdf
klasor*, dizin*: folder
duzene sok*, toparla*, sirala*, organize*, derle*, temizle*, siniflandir*, kategorize*, duzenleme*, dosyalari duzenle*, klasoru duzenle*, dosyalarimi duzenle*, tasnif*, arsivle*, klasor* duzenle*, dosya* duzenle*, klasor* topla*: organize clean
birlestir*: merge
bol, bolmek, bolme*, parcala*, ayir, ayirmak, ayristir*, ayirma*: split
doldur*: fill
donustur*, convert*, pdfe cevir*, worde cevir*, excele cevir*, excele aktar*: convert
ayikla*, ocr, tara, taranmis*, tarama*, veri cek*: extract
planla*, plan, plani, planini, planlar*, program yap*, takvimle*: planning
proje plan*, proje takvim*, proje yonetim*, gantt*: project plan
yol harita*, roadmap*, eylem plan*, aksiyon plan*: roadmap plan
hedef, hedefi, hedefler*, hedeflerim*, okr*, amaclar*, amaclarim*: goals okr
oncelik*, onceligi*, oncelikle*: prioritization
ozellik, ozelligi*, ozellikler*, islev*, fonksiyon*, feature*: feature
gereksinim*, sartlar*, spesifikasyon*, prd, teknik sart*, isterler*: requirements spec
kullanici hikaye*, user story*, user stories: user story
sprint*, backlog*, scrum*, agile*: sprint planning
urun fikir*, urun fikr*, fikir*, fikr*: idea brainstorm
beyin firtina*, fikir uret*, fikir bul*, fikir ver*, yaratici*, ilham*, brainstorm*: brainstorm
isim*, ismi*, isim bul*, isim oner*, ad, adi, adlar*, adlandir*, adini, slogan ve isim: name
alan ad*, alan adi, domain*: domain name
lansman*, piyasaya sur*, piyasaya cik*, pazara giris*, pazara sun*, lanse*: launch
buyume*, buyut*, olcekle*: growth
iptal*, abonelik iptal*, musteri kayb*, musteri kayip*, churn*, terk, terk et*, kaybedi*: churn cancellation
sadakat*, elde tut*, musteri tut*, bagliligi, baglilik*, retention*: retention
surec*, prosedur*, sop, is akis semas*: process
risk*, tehdit*: risk
kontrol et*, kontrol*, denetleyip, teyit*, dogrula*, bak, bakar*, bakabilir*, goz at*, gozat*: review
analiz*, cozumle*, irdele*: analysis analyze
karsilastir*, kiyasla*: compare
hesapla*, hesap makine*: calculate
tahmin*, ongor*, projeksiyon*: forecast
istatistik*, istatistig*, anlamlilik*, ortalama*, medyan*, standart sapma*: statistical
regresyon*, korelasyon*, anova, t testi*: regression statistical
ilac*, molekul ilac*, etken madde*, farma*, eczac*: drug
hasta, hastalar*, hastanin, hastalarin*, hastasi, klinik*, belirti*, semptom*, teshis*, tani: patient clinical
hastane*, saglik hizmet*, saglik sektor*, doktor*, hekim*, hemsire*, tip, tibbi*, dis hekim*, muayenehane*, discinin, disci*: healthcare
protein*, enzim*: protein
hucre*, tek hucre*: cell
gen, geni, genler*, genom*, genetik*, dna, rna, dizileme*: gene
saglik, sagligi*, saglikli*: health
is birlig*, isbirlig*, is birlik*, isbirlik*, ortaklik*, ortaklig*: collaboration
tedarikci*, tedarik*, satin alma*, toptanci*: vendor
stok takip*, stok*, envanter*, depo, deposu*, depolar*: inventory
kargo*, lojistik*, teslimat*, nakliye*: shipping
haftalik rapor*, haftalik ozet*, haftalik degerlendirme*: weekly report
durum raporu*, durum rapor*, durum guncelleme*, ilerleme*, gidisat*, proje durum*: status update
rapor*: report
paydas*: stakeholder
yonetim kurul*, ust yonetim*, yonetim*, yonetici*, ceo, genel mudur*, patron*, liderlik*, direktor*: leadership executive
mudur*, takim lider*, manager*: manager
gunluk*, her gun: daily
takip mail*, takip e posta*, takip et*, takip*, hatirlat*, follow up*: follow-up
soguk*: cold
soguk mail*, soguk e posta*, soguk arama*, musteri bul*, musteri kazan*, musteri edin*, yeni musteri*: outreach prospecting
potansiyel musteri*, aday musteri*, potansiyel alici*: prospect
lead, leadler*, leadi: lead
viral*, erisim, erisimi, etkilesim*: viral
muzakere*, pazarlik*, pazarlig*: negotiation
itiraz*: objection
egitim*, kurs, kursu, kurslar*, ders*, ogrenci*, ogretmen*, ogretim*, mufredat*: training course
atolye*, calistay*, workshop*: workshop
acikla, aciklar misin, aciklayin, aciklayabilir*, aciklamak, acikliyor*, anlat*, ne demek, ogret*, ogrenmek, ogren: explain
sanat*: art
muzik*, muzig*, sarki*, beste*: music
animasyon*, gif, gifi: animation
hareketli*, hareket*, motion*: motion
bilgi bankas*, bilgi taban*, wiki*, yardim merkez*, yardim makale*: knowledge base
sss, sikca sorulan*, sik sorulan*, faq: faq
hesap, hesabi*, hesaplar*, hesabim*, kilit musteri*: account
mutabakat*, hesap ekstre*, banka ekstre*, ekstre*: reconciliation
ay sonu kapan*, ay sonu*, donem sonu*, yil sonu kapan*, ay kapan*, donem kapan*: month close accounting
sapma*, butce fark*, fark analiz*, varyans*: variance
otomasyon*, otomatik*, otomatiklestir*, is akis*, workflow*, zapier, n8n: workflow automation
musteri geri bildirim*, geri bildirim*, geribildirim*, anket sonuc*, musteri yorum*, yorumlar*, feedback*: survey feedback
veri temizl*, veriyi temizle*, verileri temizle*, veri setini temizle*, tekrarlanan*, mukerrer*, yinelenen*: data cleaning
basin bulten*, basin aciklama*, basin duyuru*: press release
hibe basvuru*, hibe program*, hibe*, fon basvuru*, tubitak*, kosgeb*, proje basvuru*, proje oneri*: grant proposal
tez, tezi*, tezim*, tezin*, doktora*, yuksek lisans*, bitirme projesi*, odev*, kompozisyon*, deneme yazisi*: thesis paper
atif*, alinti*, kaynakca*, dipnot*, apa: citation
podcast*: podcast
yaziya dok*, metne dok*, metne cevir*, desifre*, transkript*, transkripsiyon*, yaziya cevir*, yaziya gecir*: transcribe transcript
logo*: logo design
ikon*, simge*: icon
oyun*, unity: game development
mobil uygulama*, telefon uygulama*, android*, iphone*, ios, mobil*: mobile app
akilli sozlesme*, akilli kontrat*, smart contract*, solidity: smart contract
makine ogren*, yapay zeka*, derin ogren*, sinir ag*, ml model*: machine learning model
prompt*, komut istem*, istem, istemi: prompt
chatbot*, sohbet robot*, bot, botu, asistan*: chatbot agent
api, apisi*, rest api: api
docker*, kubernet*, konteyner*, k8s: docker kubernetes
refaktor*, refactor*, kodu sadelestir*, kodu temizle*: refactor
kod inceleme*, kodu incele*, kodumu incele*, kod gozden*, code review*, kodu gozden*, kodumu gozden*: code review
commit*, git, gite: commit
pull request*, pr, prin, merge request*: pull request
ders plan*, ders program*, ders anlatim*, sinav soru*, konu anlatim*: lesson plan training
sinav*, quiz*, test sorulari: quiz
dilbilgi*, dil bilgi*, gramer*, imla*, yazim hata*, yazim yanlis*, yazim kural*, noktalama*, redaksiyon*, tashih*: grammar proofread
marka dil*, marka ses*, iletisim ton*, ses ton*, ton, tonu*, tonda*, uslup*, uslub*, samimi, resmi dil*, resmi bir dil*, resmi: tone of voice
infografik*, infografig*: infographic
mockup*, wireframe*, maket*, prototip*, taslak ekran*: mockup wireframe
veri model*, veritabani sema*, er diyagram*: data model
sizma test*, pentest*, penetrasyon test*, guvenlik test*, guvenlik denetim*: pentest security
olay sonras*, olay rapor*, kesinti*, postmortem*, post mortem*, ariza*, olay inceleme*: incident postmortem
mimari*: architecture
frontend*, on yuz*, arayuz*, react*, bilesen*: frontend
tarayici*, scraping*, kazima*, veri kazi*: browser
izleme*, uyari sistem*, alarm*, log, loglar*: monitoring
tasi, tasima*, tasimak, gecis yap*, migrasyon*, goc: migration
sablon*, ornek sablon*, template*: template
kontrol liste*, checklist*, yapilacaklar*: checklist
politika*: policy
etkinlik*, etkinlig*, organizasyon*, fuar*, davetiye*, davet*: event
webinar*: webinar
influencer*, fenomen*: influencer
hikaye*, oyku*: story
konusma metn*, konusma hazir*, konusma, konusmasi*, nutuk*: speech
slogan*: tagline
konumlandir*: positioning
deger oner*, usp: value proposition
sigorta*, police*: insurance
emlak*, gayrimenkul*, kira*, konut*: estate
abone*, abonelik*, uyelik ucret*: subscription
enerji*, gunes panel*: energy
iklim*, surdurulebilir*, cevre*, karbon*: climate sustainability
kanser*, tumor*, onkoloji*: cancer
mutasyon*, varyant*: mutation variant
molekul*, bilesig*: molecule compound
kimya*, kimyasal*: chemistry
fizik*, fizig*: physics
matematik*, matematig*: math
robot*, sensor*: robot sensor
al sat*, trading*: trading
banka*: bank
kredi*, borc, borcu*, borclar*, alacak*: credit debt
tasarruf*, birikim*: savings
kar marj*, marj*, karlilik*, karlilig*, kar, kari*: margin profit
marka tescil*, patent*, telif*, lisans*: trademark copyright license
iade*, para iade*: refund
dolandir*, sahtekar*: fraud
vaka calisma*, vaka analiz*, basari hikaye*, referans*: case study
baslik*, baslig*: headline title
kucuk resim*, thumbnail*, kapak gorsel*: thumbnail
portfolyo*, biyografi*, bio: portfolio profile
memnuniyet*, nps: satisfaction nps
motivasyon*, motive et*, calisan bagli*: motivation engagement
catisma*: conflict
uzaktan*: remote
sec, secmek, secenek*, secim*, secmeme: set
uzman*, profesyonel*, departman*, bolum*, birim*: professional
konum, konumu*, harita*: location map
yilbasi*, bayram*, sevgililer gun*: seasonal
belirle*, tanimla*: set
ozur*, tebrik*: apology message
imza*: signature
ekran goruntu*, screenshot*: screenshot
kitap*, kitab*: book
cocuk*: children
proje, projesi*, projeyi, projem*, projeler*, projenin: project
urun, urunu*, urunler*, urunum*, urunun, hizmet, hizmeti*, hizmetler*: product
arac, araci, araclar*, araclari: tool
gorev*, yapilacak is*: task
ekip*, ekib*, takim*: team
sorular*, sorusu*: question
bilgi, bilgiler*, bilgisi*, bilgileri: information
ornek, ornekler*, ornegi*: example
fikra, fikra anlat*, saka yap*: thing
liste, listesi*, listele*, listeyi: list
ay, ayin, aylik*, aylar*: month
hafta*, haftaya: week
yil, yili*, yillik*, yillar*: year
gun, gunu*, gunler*, gunde: day
ceyrek*, uc aylik: quarterly
saat*, zaman*, sure, suresi*: time
kisi*, insan*, insanlar*: people
online, cevrimici*, internet*, web: web
ingilizce*, turkce*, almanca*, fransizca*: english
blockchain*, blokzincir*, kripto*: blockchain
sinif*: student
tedavi*, terapi*: treatment
tarih dersi*, tarih odev*: history
dugun*: event
model, modeli, modeller*: model
gelistirici*: developer
ne kadar ucret*, ne kadar istemeli*, ne kadar fiyat*: pricing
kira sozlesme*, kira kontrat*: contract
fatura kes*, fatura duzenle*: invoice
maas zammi iste*, maas pazarlig*: compensation negotiation
yedek*: backup
zaman cizelge*, zaman plan*: timeline
profil*: profile
sirket tur*, sirket tip*: legal
cok pahali*, pahali*: objection pricing
sepet terk*, terk edilen sepet*, terk edilmis sepet*: cart ecommerce conversion
biyoloji*, fen bilgisi*, fen bilimleri*: biology
referans mektub*, tavsiye mektub*: recommendation letter
belediye*, resmi kurum*: government letter
sirket degerleme*, degerleme*: valuation
calisma kagid*, calisma yaprag*: lesson plan training
`,
};
