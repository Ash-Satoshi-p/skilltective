// Hinglish: Hindi in Latijns schrift, zoals mensen het in chats typen. Engelse zelfstandige naamwoorden gaan vanzelf door;
// deze module kent de Hindi-woorden en de spelvarianten (chahiye/chaiye, mujhe/muje). Lege rechterkant = negeren.
export default {
  code: 'hi', name: 'Hinglish', objectLast: true,
  hint: /\b(mujhe|muje|mujhko|mujhse|chahiye|chahie|chaiye|chahta|chahti|karna|karni|karne|karo|kardo|karein|krna|krdo|kijiye|banao|banana hai|banani|banane|banado|bana (do|de|dijiye)|likh (do|de|dijiye|ke)|likho|kaise|kese|kaisa|kaisi|kyu|kyun|kyon|nahi|nahin|nhi|liye|lie|mera|meri|mere|hamara|hamare|hamari|apna|apni|apne|batao|bataiye|bata (do|de)|samjhao|yaar|wala|wali|raha|rahi|rahe|gaya|gayi)\b|\w (hai|hain|hoon|hu)\b|\b(bana|likh|mila|jod|badal|nikal|kar|bata|samjha|bhar|dhundh) (do|de|dijiye|ke|kar)\b|\b(ki|ka|ko|ek|aur)\b.*\b(ki|ke|ka|ko|se|me|mein|ek|aur)\b/,
  stop: 'main mai mein mujhe muje mujhko mujko mujhse mujse mera meri mere maine hum ham hame hamen humein hume hamein humko hamko hamara hamari hamare humara humari humare humne hamne aap ap apka aapka apki aapki apke aapke aapko apko aapse tum tumhara tumhari tumhare tumhe tumko tu tera teri tere tujhe apna apni apne khud yeh ye yah is iss isse ise isme ismein iska iski iske isko in inka inki inke inhe inme woh wo voh vo wah us uss usse use usme usmein uska uski uske usko un unka unki unke unhe unko koi kuch kuchh kisi kisiko kai kayi kaafi kafi sab sabhi sabko saare sare sara saara saari sari har jo jis jise jisme jismein jisse jiska jiski jiske jin jinke kaun kon kya kia kyu kyun kyon kyunki kyuki kaise kese kaisa kaisi kesa kesi kab kahan kaha kidhar kitna kitne kitni konsa konsi kaunsa kaunsi ka ki ke ko se ne pe par per tak aur or ya evam lekin magar agar yadi to toh jab tab ab abhi phir fir bhi hi na naa nahi nahin nhi nai mat bas sirf bhee hai hain he h hu hun hoon ho hona hone hota hoti hote hua hui hue hoga hogi honge tha thi the thay raha rahi rahe rha rhi rhe gaya gayi gaye gya gyi gye ja jaa jana jaana jane jaane jata jati jate jao jaye jaaye kar kr karo kro karna krna karne krne karni krni karke krke karta karti karte karu karun karoon karega karenge karein karen kare kiya kiye kardo krdo karde krde karlo karwao bana banao bnao banaao banana bnana banane bnane banani bnani banaya banayi banaye banata banati banate bane bani banu banna banado bnado banade dena dene deni diya di diye dijiye dijie dedo dede deta dete deti du dun doon denge lo lena lene leni liya li liye lie lia leke lekar lelo batao btao batado bata btado bta batana bataye bolo bolna bol kaho kehna kehne keh samajh samajhna samjha samjhe dekho dekhna dekh dekhne dekhke suno sun sunna aana aane aata aati aate aa aaya aayi aaye ayega aayega ana chal chalo chalna chalta chalti chalte chale mil mila milna milta milti milte mile milega milegi lag lagta lagti lagte laga lagi rakhna rakho rakh rakhne pata pta jaan janna jaanna jankari jaankari soch sochta raho rehna rehta rehti ek teen char chaar paanch panch chhe cheh saat aath nau das dus bees pachas sau lakh crore pehla pehli pehle pahla pahle dusra doosra dusri doosri dusre doosre teesra agla agli agle pichla pichli pichle aakhri akhri aaj aj kal parso subah shaam sham raat dopahar din dino dinon hafta hafte haftey mahina mahine mahino maheene saal salon ghanta ghante samay waqt bahut bohot bahot bhot boht bht zyada jyada zada jada adhik kam kum thoda thodi thode bilkul ekdam accha acha achha achchha acchi achi achhi acche ache achhe badhiya badiya mast zabardast shandar shaandar sundar sunder khoobsurat pyara pyari sahi theek thik tik sahii pura poora puri poori pure chota chhota choti chhoti chote chhote bada badi bade lamba lambi lambe naya nayi naye nya purana purani purane aasan asaan asan aasaan saral mushkil jaldi turant tez alag dono saath sath bina baare bare wala wali wale vala vali vale waala waali waale jaisa jaisi jaise jese aisa aisi aise ese waisa waise tarah tarha tareeka tarika tareeke tarike prakar cheez chiz cheezein cheeze chize baat baatein baate bat kuchbhi yahan yaha wahan waha andar bahar upar uper neeche niche aage aagey peeche piche beech bich paas pass dur door taraf wajah karan matlab yaani yani mtlb zaroori zaruri jaroori jaruri plz pls plss kripya kripaya kripa yaar yar bhai bhaiya bro didi ji haan han ha namaste namaskar namste shayad hamesha kabhi aksar lagbhag kareeb karib sawal sawaal prashn samasya dikkat dikat shabd shabdon vaakya hissa bhag vishay vistar hindi angrezi urdu bhasha bhaasha delhi dilli mumbai goa logon aadmi insaan insan ghar gaon zindagi jindagi acchhe wahi yahi vahi usi isi sakta sakti sakte saku ladka ladki khatam khtam shuru shuruat baad bad bd kuchek thodasa sa si hee mehnat pareshan paresan umeed ummid zindgi zara jara lagana lagao dal gussa manana manau manaun manaye bhejna bhejni bhejo bhej roke roko rokna rokne rahega rahegi rahenge masala lagega lagegi daale karwa karwado sunao jeeta bhare pakka ekbaar baaki zyaada bolke krdijiye',
  words: `
ghumne ka plan*, ghoomne ka plan*, ghumne jana*, ghumne*, ghoomne*, ghumna, ghoomna, trip ka plan, trip plan*, trip, yatra*, safar*, honeymoon*, ghumane*, sair: trip
hawai jahaj*, hawai jahaz*, hawai ticket*: flight
diwali, deepawali, eid, tyohar*, tyohaar*, garmi ki chutti*, garmiyon ki chutti*, chhuttiyon me, chuttiyon me, chuttiyo me: holiday
mausam*, mosam*: weather
barish*, baarish*, barsaat*: rain
baraf*, barf*: snow
tapman*, taapmaan*: temperature
recipe, recipes, banane ki vidhi, banane ka tarika, nuskha*, nuskhe*: recipe
khana bana*, khana banane*, pakana, pakane, pakaye, paneer*, biryani*, biriyani*, sabzi*, sabji*, roti, daal, halwa, pakwan*, chawal: cook
mithai*, cake, kek: cake
khana, khaana, khane, khaane, khau, khaun, khaye, khaaye, swadisht*, bhojan*, wajan*, wazan*, vajan*, vazan*, diet, diet plan*, weight loss*, workout*, workout plan*, vyayam*, patla, patle, motapa*, gym*: food
chai,: tea
raat ka khana, dinner: dinner
dopahar ka khana, lunch: lunch
nashta*, naashta*, breakfast: breakfast
rajdhani*, raajdhani*: capital
desh, deshon, mulk: country
shahar*, sheher*, shehar*: city
nadi, nadiyan, nadiya: river
pahad*, pahaad*, parvat*: mountain
samudra*, samundar*, samandar*: ocean
grah, grahon: planet
chand, chaand, chanda mama: moon
suraj, sooraj, surya: sun
sitare*, taare: star
rashtrapati*, pradhan mantri*, pradhanmantri*: president
raja, maharaja: king
film, filme, filmen, filmein, movie, movies, picture dekh*, web series*, cinema: movie
abhineta*, abhinetri*, heroine: actor
gayak*,: singer
gana, gaana, gane, gaane, geet, lyrics: song
chutkula*, chutkule*, joke, jokes, mazak*, majak*, hasao, hansao: joke
paheli*, paheliyan: riddle
mazedar kahani*, majedar*: funny
kutta, kutte, kutton, kutiya: dog
billi, billiyan, billiya: cat
paltu*, paaltu*: pet
janwar*, jaanwar*: animal
neend*, nind, neendh, sona, sone ka, so nahi*, soti nahi, sota nahi: sleep
thak*, thaka*, thakan*: tired
bhookh*, bhukh*, bhuk: hungry
sir dard*, sar dard*, sir me dard, sar me dard, pet dard*, pet me dard, pet mein dard, bukhar*, bukhaar*, khansi*, khaansi*, zukam*, zukaam*, jukam*, sardi zukam*, dard*, bimar*, beemar*, bimari*, tabiyat*, tabiyet*: headache
daant*, dant dard*, dant me dard: tooth
janamdin*, janmdin*, janam din*, birthday, bday: birthday
tohfa*, tofa, tohfe*, gift, gifts, uphaar*, uphar*: gift
shaadi, shadi, shaadi ka*, vivah*, byah: wedding
cricket*, football*, ipl, world cup*: football
match, maich, score: match
patni*, biwi*, biwi se, bivi*, wife: wife
pati, mere pati, husband: husband
girlfriend*, gf, premika*: girlfriend
boyfriend*, bf: boyfriend
maa, mummy, mammi, mata ji, ammi: mother
papa, pita, pitaji, abbu: father
shishu*, navjat*: baby
bachcha, bachche, bachchon, bachcho, bacche, baccha, bacchon, baccho, bache, bachon, beta, beti: kid
dost, doston, dosto, dosti*: friend
pyar, pyaar, mohabbat*, ishq*, breakup*, prem, pyar me*: love
dukhi*, udaas*, udas*: sad
bore, bor ho*, bore ho*, boriyat*: bored
akela*, akele*, akeli*: lonely
umar, umr, umra: age
jansankhya*, aabadi*, abadi*: population
itihas*, itihaas*: history
yudh*, yuddh*, jung: war
kavita, kavitayen, shayari*, shayri*, nazm*: poem
rashifal*, meri rashi, kundali*, kundli*, jyotish*, horoscope*: horoscope
lottery, lotri: lottery
shopping*, kharidari karne*: shopping
naukri*, naukari*, nokri*, noukri*, rozgar*, rojgar*, kaam dhund*, jobs, vacancy*: job
naukri ka vigyapan*, naukri ka ad, bharti ka vigyapan*, naukri ke vigyapan*, job ka ad, job ka vigyapan*, vacancy ka post*, job description*, jd, hiring post*: job posting
naukri ke liye*, naukri ki talash*, naukri dhund*, naukri dhoond*, job dhund*, job dhoond*, job ke liye apply*, naukri ka aavedan*, naukri ka avedan*: job application
interview ki taiyari*, interview ki tayari*, interview ki taiyaari*, interview ke sawal*, interview ke sawaal*, job interview*, interview ke liye*, sakshatkar*, saakshatkar*: interview candidate
ummidwar*, umeedwar*, ummeedwar*: candidate
bharti*, bhartee*, niyukti*, hire kar*, hiring*, log rakhne*: recruiting
cv, rezume, biodata*, bio data*, bio-data*, resume ko*: resume
cover letter*, sifarish patra*, sifarish letter*: cover letter resume
karmchari*, karamchari*, karmachari*, staff, mulazim*, sahkarmi*: employee
naye karmchari*, naye karamchari*, naye employee*, nayi joining*, naye staff*, naye logo ki joining: onboarding
istifa*, isteefa*, istefa*, resignation*, tyagpatra*, naukri chhod*, naukri chod*, job chhod*, job chod*, resign kar*: termination employee
janch*, jaanch*, jaach*, check kar*, check karo, sameeksha*, samiksha*, review kar*, mulyankan*, parakh*, dekh ke batao, dekh kar batao, dekhke batao: review
appraisal*, performance appraisal*, pradarshan*: performance review
salary*, vetan*, tankhwah*, tankha*, tankhwa*, tankhah*, pagar, pagaar, bonus, increment*, salary badh*: compensation
salary slip*, vetan parchi*: payroll
chutti*, chhutti*, chuttiyan, chutiyan, avkash*, leave application*, attendance*: leave policy
vigyapan likh*, product ka description*, product ke description*, product description*, prachar ka text, ad ka text, marketing copy: copy
heading, headline*, sheershak*, shirshak*, tagline*, naara, slogan*: headline copy
likh*, likhna*, likho, likhdo, likhde, likhna, likhwana*, likhwa*, lekhan*: write
dobara likh*, dubara likh*, phir se likh*, fir se likh*, wapas likh*, chota kar*, chhota kar*, edit kar*, rewrite kar*, badal ke likh*, sansodhan*, sanshodhan*, apne shabdon me*, polish kar*: rewrite edit
sudhar*, sudhaar*, behtar*, behatar*, badhana, badhane, badhao, badhaye, badhaun, badhau, badhani, badhane ke, improve kar*, accha kar*, acha kar*, achha kar*, achha bana*, accha bana*, behtareen bana*, optimize kar*, optimise kar*, tez karna, nikhar*: improve
saransh*, saaransh*, sankshep*, sankshipt*, summary*, summarise*, saar, nichod*, short me*, short mein*, mukhya baatein, mukhya baate, main points*, kam shabdon me*: summarize
anuvad*, anuvaad*, translation*, english me badal*, english mein badal*, hindi me badal*, hindi mein badal*, english me convert*, english me kar*, hindi me kar*, hindi me karo, angrezi me*, angreji me*, tarjuma*: translate
patra, patr, chitthi*, chithi*, chitti, prarthana patra*, prarthna patra*, aavedan patra*, avedan patra*, nimantran*, nyota, amantran*, dhanyavad patra*, maafinama*, mafinama*, application likh*: letter
sandesh*, msg, msgs, jawab*, jawaab*, javab*, reply*, whatsapp message*, whatsapp msg*, suchna*, soochna*, notice: message
newsletter*, email marketing*: email newsletter
mail, mails, e-mail*, mail likh*, gmail: email
prativedan*,: report
meeting ke notes*, meeting ki recording*, meeting ka summary*, meeting ki summary*, meeting ka saransh*, meeting ke minutes*, meeting minutes*, mom bana*, baithak ke notes*: meeting notes
baithak*, mulaqat*, mulakat*, agenda*: meeting
baatcheet*, batcheet*, baat cheet*, batchit*, charcha*, chat, call pe: conversation
time table*, timetable*, appointment*, samay sarni*, shift ka*, schedule*: calendar
yaad dila*,: reminder
prastuti*, bhashan*, bhaashan*, speech*, pitch deck*, pitch: presentation
slide*,: slides
ppt*, power point*: powerpoint
google sheet*, sheet, formula*, pivot table*: spreadsheet
xl sheet*, exel*, csv: excel
talika*, soochi*, suchi*, list, saarni*: table
graph*, aarekh*: chart
do, me:
react,: react
page*,: page
text,: text
python,: python
class ke bachch*, class ke bacch*, bachchon ke liye lesson*, bachcho ke liye lesson*: lesson plan training
class,:
aankde*, aankdon*, ankde*, jaankari ka data: data
aamdani*, amdani*, kamai*, kamaai*, rajasva*: revenue
bikri*, becho, bechna*, bechne*, bechu, bechun, bech*, vikray*, sale badh*: sales
grahak*, grahako*, grahakon*, client*, kharidar*, khareedar*: customer
grahak seva*, customer care*, customer service*, helpdesk*, support team*: customer support
shikayat*, shikaayat*, shikayat ka*, complaint*, refund*, naraz customer*, naraaz customer*, naraz grahak*, naraaz grahak*, gussa customer*, gusse wale customer*, maafi*, mafi: complaint support ticket
prastav*, prastaav*, proposal*, quotation*, quote, tender*, estimate*: proposal quote
bill, bills, bhugtan*, bhugtaan*, bakaya*, baaki paisa*, udhar*, udhaar*, payment nahi*, payment nhi*, payment reminder*, paisa nahi de*, paise nahi de*: invoice
hisab*, hisaab*, lekha*, bahi khata*, bahikhata*, accounts, munim*, tally: accounting
labh hani*, laabh haani*, munafa*, munaafa*, nafa nuksan*, nafa nuksaan*, balance sheet*, profit loss*, ghata*, ghaata*, profit: financial statement
nakad*, naqad*: cash flow
bajat*, ghar ka kharcha*, ghar ke kharche*, ghar ka budget*: budget
kharch*, kharcha*, kharche*, kharchon*, laagat*, lagat*: cost
raseed*, rasid*, receipt*: expense receipt
keemat*, kimat*, qeemat*, daam, dam kitna, bhav, bhaav, mulya, price*, rate, rates, discount*, kitne me bech*: pricing
gst*, itr, tds, aaykar*, aykar*, income tax*, kar bharna, return file*, return bharna*: tax
vitt*, paisa, paise, paison, rupaye*, rupay*, dhan, finance*: financial
niveshak*,: investor
nivesh*, invest*, funding*, loan*, karz*, karja*, share market*, share bazar*, stock market*, mutual fund*: investment
anubandh*, samjhauta*, samjhota*, agreement*, kirayanama*, kiraya agreement*, rent agreement*, kiraye ka agreement*, sharten, shartein, sharte, niyam aur sharte*, karar: contract
gopniyata samjhauta*,: nda
kanoon*, kanun*, qanoon*, kanooni*, kanuni*, vakil*, wakil*, vakeel*, mukadma*, muqadma*, legal notice*, court, adalat*, vasiyat*, rti: legal
gopniyata*, niji jankari*, privacy*, privacy policy*, gdpr: privacy gdpr compliance
niyamo ke hisab*, niyamon ke anusar*, anupalan*: compliance
suraksha*, surakshit*, hack*, cyber*: security
kamzori*, kamjori*, kamzoriyan, khamiyan, khaamiyan, data leak*: vulnerability
login*, log in*, password*, otp: authentication
kampani*, sanstha*, startup*, start up*: company
vyapar*, vyapaar*, vyavsay*, karobar*, kaarobaar*, karobaar*, dhandha*, dhanda*, dukan*, dukaan*, dukan ka*, shop, udyog*: business
business ka plan*, business ki yojana*, vyapar yojana*, business ki planning*, dhandhe ka plan*: business plan
ranneeti*, ranniti*: strategy
bazar*, bazaar*, baazar*, market me: market
bazar ka adhyayan*, bazaar ki research*: market research
pratiyogi*, pratispardhi*, pratidwandi*, competition*, compititor*, dusri company*: competitor
shodh*, anusandhan*, khojbeen*, adhyayan*: research
vaigyanik*, vigyan*, prayog report*, science ka*: scientific
lekh,: article
blog*,: blog article
content ka*,: content
sahitya*, literature review*: literature
sarvekshan*, prashnavali*, prashnawali*, google form*: survey
feedback*, pratikriya*, grahakon ki ray*, customer ki ray*: survey feedback
darshak*, target audience*, audience*: audience persona
followers*, follower badh*, followers badh*, subscribers badh*, subscriber badh*, followers kaise badh*: growth social
dizain*, sajana, sajao, sundar bana*, sunder bana*, layout*: design
rang, rangon, rango, colour*: color
tasveer*, tasvir*, tasweer*, chitra, photo*, foto*, pic, pics, background hata*, dp, thumbnail*: image
vidio*, reel, reels, shorts, youtube video*, video edit*, vlog*: video
video ki script*, video ka script*, reel ki script*, reel ka script*, video script*, youtube script*, video ke liye script*: video storyboard
subtitle*,: subtitles captions
instagram caption*, insta caption*, post ka caption*, photo ka caption*, post ke liye caption*, photo ke liye caption*, insta ke liye caption*, instagram ke liye caption*, caption*: instagram copy
awaz*, awaaz*, aawaz*, aawaaz*, voice over*, voiceover*: voice
recording*,: audio
poster*, parcha*, pamphlet*, flyer*, banner*, visiting card*, shaadi ka card*, shadi ka card*, wedding card*, invitation card*: poster design
vigyapan*, vigyaapan*, ishtehar*, ishtihar*, ad, ads, facebook ad*, google ad*: ad creative
abhiyan*, abhiyaan*, prachar*, prachaar*, promotion*, promote*: campaign
digital marketing*,: marketing
insta, instagram*, insta post*: instagram social
fb, facebook*, social media*, tweet*, post kar*, hashtag*: social
google pe rank*, google par rank*, google me rank*, google me upar*, google pe upar*, google par upar*, google me top*, google pe top*, rank nahi*, rank karwana*, rank karana*: seo
keyword*,: keyword seo
visitor*, traffic badh*: traffic
farm bharna, fom: form
web site*, site, webpage*, web page*: website
online dukan*, online dukaan*, online store*, online shop*, online bech*, flipkart*, amazon*, meesho*: ecommerce
apps, software*: app
android app*, android*, iphone*: mobile app
coding*, program*, script, programming*, developer*: code
galti*, galati*, galtiyan, galtiya, ghalti*, kharab*, kharaab*, nahi chal*, nhi chal*, nahin chal*, kaam nahi kar*, kaam nhi kar*, kam nahi kar*, kam nhi kar*, chal nahi*, chal nhi*, error*, bug*, crash*, atak*, hang ho*, band ho ja*, dikkat aa*, debug*: bug debugging
theek kar*, thik kar*, tik kar*, sahi kar*, fix kar*, suljha*, hal kar*, samadhan*, samadhaan*, durust*, solve*: fix
test kar*, test case*, unit test*, parikshan*: testing
nirman*, nirmaan*: build
query, queries, sql*: sql query
jodna system, integrate*, connect kar*: integration
backend*,: server
live kar*, live karna*: deploy
api docs*,: documentation
dastavez*, dastawez*, dastaavez*, kagaz*, kagaj*, kaagaz*, kagzat*, kaagzat*: document
word file*, word document*, ms word*: word
margdarshika*, guide*, manual*, tutorial*, nirdeshika*: guide documentation
filen, filein, fayl*: file
download folder*, desktop*: folder
vyavasthit*, vyawasthit*, organise*, organize*, saaf kar*, saf kar*, safai*, sort kar*, bikhri*, bikhre*, bikhra*, naam badal*, chhaant*, chant kar*, jama ke rakh*, jamana, set kar ke rakh*: organize clean
jodna, jod do, jod de, jodo, jod ke, jodkar, jodne, mila do, mila de, milana, milao, milake, milakar, mila kar, mila ke, ek me mila*, ek mein mila*, ek saath jod*, ek file me*, ek file bana*: merge
alag alag kar*, alag kar*, baant*, bant do, tukde*, tukdon*: split
bharna, bharo, bhar do, bhar de, bharne, bharwana, bharni, bhariye, fill kar*: fill
badlo, badal do, badal de, badalna*, badalne*, badliye, badal*, tabdeel*, export*: convert
nikalo, nikal do, nikal de, nikalna*, nikalne*, nikaal*, nikal*, nikaliye: extract
scan*, scan ki hui*, scan kiya*: ocr scan
yojana*, yojna*, plan, plan bana*, plan banao: planning
project ka plan*, project ki planning*, project management*: project plan
kaamon ki list*, kamo ki list*, kaam ki list*, kam ki list*, to do list*, todo*, tasks: task
roadmap*, road map*: roadmap plan
lakshya*, laksh, goal, goals, okr*, uddeshya*, target set*: goals okr
prathmikta*, praathmikta*, priority*, prioritize*, pehle kya kar*, sabse zaroori kaam*: prioritization
suvidha*,: feature
avashyakta*, aavashyakta*, requirement*, prd, spec, specs: requirements spec
sujhav*, sujhaav*, sujhao, idea*, ideas, aidiya*, vichar*, vichaar*, suggest*, topic batao, topics batao: idea brainstorm
socho, soch ke*, sochkar*, soch kar*, manthan*: brainstorm
naam, nam, naamo, naamon, naam batao, naam sujha*, naam soch*: name
domain*,: domain name
shuru karna business*, naya product*, naye product*, udghatan*: launch
vikas, vikaas, vriddhi*: growth
customer chhod*, customer chod*, grahak chhod*, grahak chod*, chhod kar ja*, chhod ke ja*, chod ke ja*, subscription cancel*, cancel kar*, cancel*, radd*, unsubscribe*, churn*: churn cancellation
prakriya*, sop, tareeka e kaar: process
apne aap*, apneaap*, khud ba khud*, automatic*, automate*, automation*, baar baar wala kaam*, roz roz ka kaam*, ek saath sab*, workflow*: workflow automation
khatra*, khatre*, jokhim*, jokhim wali*: risk
vishleshan*, analysis*, analyse*, analyze*, analise*, insight*: analysis analyze
anuman*, anumaan*, bhavishyavani*, predict*, purvanuman*, poorvanuman*, agle mahine kitn*: forecast
sankhyiki*, statistic*, stats, ausat*, average*: statistical
regression*,: regression statistical
dawa, dawai*, dawaai*, dawaiyan, dava, davai*, medicine*: drug
mareez*, mariz*, marij*, rogi*, patient*, doctor*: patient clinical
aspatal*, haspatal*, hospital*, chikitsa*, nurse*, clinic*: healthcare
koshika*, single cell*: cell
sehat*, swasthya*, swasth: health
sahyog*, sajhedari*, saajhedari*, partnership*: collaboration
vibhag*,: team
supplier*, thekedar*, kharid*, khareed*, maal kharid*, purchase order*: vendor
stock, stock ka*, stock khatam*, godown*, godaam*, godam*, bhandar*, maal, maal ka hisab*, saamaan ka hisab*, dukan ka stock*, dukaan ka stock*: inventory
hafte ki report*, hafte ka report*, haftewar report*, saptahik report*: weekly report
pragati*, progress*, status report*, kitna kaam hua*: status update
boss*, boss ko, malik*, maalik*, manager*, adhikari*, ceo, director*, netritva*: leadership executive
rozana*, rojana*, har roz, har din, roz ka*: daily
follow up*, followup*: follow-up
cold email*, cold mail*, cold call*, cold message*: cold outreach
naye grahak*, naye customer*, nayi client*, naye client*, customer dhund*, customer dhoond*, client dhund*, client dhoond*, client kaise mil*, clients kaise mil*, customer kaise mil*, client laana*, customer laana*, outreach*, client lana*, customer lana*: outreach prospecting
sambhavit grahak*, sambhavit customer*, potential customer*, potential client*: prospect
leads, lead generation*: lead
trending*, trend me*: viral
prashikshan*, training*, sikhane ka course*, course*, pathyakram*, paathyakram*, syllabus*: training course
paath, path yojana*, paath yojana*, lesson plan*, lesson*, bachchon ko padha*, bachcho ko padha*, bacho ko padha*, baccho ko padha*, padhane*, padhana, padhani, chhatra*, chatra, chhatron*, vidyarthi*, student*, shikshak*, teacher*, exam*, pariksha*, prashn patra*, prashnapatra*, question paper*, quiz*, homework*, worksheet*, class ke liye*, kaksha*, mcq*: lesson plan training
karyashala*, seminar*, webinar*: workshop
samjhao, samjhaao, samjha do, samjha de, samjhaiye, samjhana*, samjhaye, samjhakar*, samjhake, samjha ke, aasan bhasha*, asan bhasha*, saral bhasha*, aasan shabdon*, asan shabdo*, vyakhya*: explain
kala, chitrakala*, chitrakari*, painting*, drawing*, sketch*: art
sangeet*, dhun: music
cartoon*,: animation
aksar puche*, aksar pooche*, sawal jawab*, sawaal jawaab*, sawal-jawab*: faq
khata, khaata, khate, bank khata*: account
milan karna*, milaan*, bank statement*, bank reconciliation*, hisab milan*, hisaab milan*, reconcile*, hisab mila*, hisaab mila*: reconciliation
mahine ke ant*, month end*, mahine ka closing*, closing*: month close accounting
antar, farak, fark, farq: variance
data saaf*, data saf*, data clean*, duplicate*, dublicate*, data ki safai*: data cleaning
press vigyapti*, press note*: press release
anudan*, grant*, scholarship*, chhatravritti*, sarkari grant*, sarkari madad*: grant proposal
shodh patra*, shodhpatra*, thesis*, research paper*, nibandh*, essay*, paper, dissertation*: thesis paper
transcribe*, transcript*, audio ko text*, awaz ko text*, awaaz ko text*, recording ko text*, text me badal*, text mein badal*, likhit roop*, audio se text*, recording se text*, video se text*: transcribe transcript
logo*, logo ka*: logo design
game bana*, game banana*, game banane*, game develop*, mobile game*: game development
games, khel: game
crypto*, bitcoin*: blockchain
machine learning*, ml, model train*: machine learning model
ai, prompt*, chatgpt*: llm prompt
chatbot*, bot: chatbot agent
code saaf*, code saf*, code clean*, code ko saaf*, code ko clean*: refactor
code check*, code dekh*, code ki janch*, code ko check*, code ko review*: code review
draft*, masauda*, email ka draft*: email draft
vyakaran*, vyakran*, grammar*, vartani*, spelling*, galtiyan nikal*, english theek*, english thik*, english sahi*, english sudhar*, proofread*: grammar proofread
lehja*, lahja*, vinamra*, tameez se*, formal*, pyar se likh*, professional tone*, tone: tone of voice
wireframe*, mockup*: mockup wireframe
dheere, dheema*, dheemi*, dhima, dhimi, slow*, slow chal*, bahut slow*, speed badh*, tez kar*: performance
mol bhav*, molbhav*, mol bhaav*, bhav taav*, negotiate*, saudebazi*, salary negotiate*: negotiation
mehnga hai, mehenga hai, mahanga hai, mehnga bol*, bahut mehnga*, bahut mahanga*, mehnga*, mahanga*, mehenga*: objection
hastakshar*, dastakhat*, sign kar*: signature
namuna*, format, sample: template
check list*,: checklist
niti, neeti*, niyam*, policies: policy
utpad*, utpaad*: product
nirnay*, faisla*, fesla*, faisle*: decision
tulna*, compare*, mukabla*: comparison
dhundo, dhundho, dhoondo, dhoondho, dhund ke*, dhundna*, dhoondna*, khojo, khoj ke*, talash*: search
delivery*, courier*: shipping
karyakram*, aayojan*, samaroh*, function hai*: event
gunvatta*,: quality
bana ke de*, bana kar de*, banakar*, banake*, banwana*, banwa*, banaun*, banau*, banaiye*, banadijiye*, banadena*, taiyar*, tayar*, taiyaar*, madad*, sahayata*, zaroorat*, zarurat*, jarurat*, jaroorat*, samajh nahi*, samajh nhi*, samajh me nahi*, batayein*, bataye*, bataiye*, batana*, bhejna*, bhejne*, bhejni*, bhejo*, bhejun*, bhej do, bhej de, dikhao*, dikhana*, dikhaye*, kijiye*, kijie*, dijiye*, dijie*, chahiye*, chahie*, chaiye*, chahta*, chahti*, chahte*, chahun*, karwana*, karwani*, karwane*, karvana*, sakta*, sakti*, sakte*, sakun*, sakein*, lagana*, lagao*, lagane*, dhanyavad*, dhanyawad*, shukriya*, hazaar*, hazar*, hajar*, rangoli*, bharat, bharatiya*, kaam, kala rang, padhna*, padhne*, padhai*, seekhna*, seekhne*, sikhna*, sikhne*, sikhao*, sikha do, seekho, naraz*, naraaz*, aasman*, asman*, neela*:
bana do, bana de, bana dena, bana dijiye, bana lo, bana lu, kar do, kar de, kar dena, kar dijiye, kar lo, kar lu, de do, de de, de dijiye, bata do, bata de, bata dijiye, dikha do, dikha de, laga do, laga de, hata do, hata de, hatao, hatana, hatane, daal do, dal do, daalo, dalo, rakh do, le lo:
makan malik*, makaan malik*:
professional, simple, best, detail, details, problem, office, life, start, tension, time, minute, log, experience, fresher, butter, india, sir, english, thanks, thank, hello, hey, please:
`,
};
