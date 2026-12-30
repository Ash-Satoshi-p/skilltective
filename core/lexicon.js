// Woordenlijsten. Skills zijn vrijwel altijd in het Engels beschreven; prompts vaak niet.
// Uitbreiden = een regel toevoegen. Sleutels zonder accenten en in kleine letters.

const table = s => Object.fromEntries(s.trim().split('\n').map(l => l.split(':').map(x => x.trim())));

// Engelse varianten (gewicht 0,6). Hier zitten ook bestandsformaten in.
export const SYN = table(`
excel: xlsx spreadsheet
spreadsheet: xlsx excel csv
powerpoint: pptx presentation slides
presentation: pptx slides deck
slides: pptx presentation deck
deck: pptx presentation slides
word: docx document
pdf: pdfs
document: docx
job: hiring recruiting role
recruiting: hiring candidate recruiter
candidate: hiring recruiting interview
hiring: recruiting candidate
resume: cv
posting: description
copy: copywriting
website: web frontend landing
email: emails newsletter
newsletter: email
ad: ads advertising paid
social: linkedin instagram
linkedin: social
instagram: social
tiktok: social video
seo: search ranking
bug: debug error
debugging: debug bug
testing: test
test: testing
competitor: competitive
competitive: competitor
proposal: quote
invoice: receipt
contract: agreement
nda: agreement
legal: contract compliance
security: vulnerability audit
vulnerability: security
persona: segment
survey: feedback
chart: visualization graph plot
data: dataset
visualization: chart plot dashboard
dashboard: visualization
summarize: summary
analysis: analyze
analyze: analysis
brainstorm: ideation ideas
idea: brainstorm ideation
roadmap: planning
spec: prd requirements
requirements: prd spec
prd: requirements spec
churn: retention cancellation
retention: churn
signup: registration conversion
landing: page conversion
pricing: price monetization
revenue: sales
sales: deal
lead: prospect
outreach: cold prospecting
prospecting: outreach prospect
video: remotion
captions: subtitles transcribe
subtitles: captions
image: images
poster: art canvas
animation: motion
usability: ux
accessibility: wcag a11y
ux: usability
literature: papers paper
article: post content
blog: content article
scientific: research paper
financial: finance
finance: financial
budget: financial
forecast: forecasting
statistical: statistics
drug: compound molecule
protein: structure
deploy: deployment
database: sql postgres
sql: query database
postgres: sql database
react: frontend
frontend: ui
meeting: notes transcript
calendar: scheduling schedule
notes: summary
organize: organizer
rewrite: edit
okr: goals
goals: okr
launch: gtm
brand: branding
`);

export const STOP = new Set((
  // Engels
  'a an the and or but if then of to in on at by for from with without into over about as is are was were be been being am do does did doing have has had i me my mine we us our you your it its this that these those he she they them their there here what which who whom how why when where can could should would will shall may might must not no nor so than too very just also only some any all each other more most such own same please help want need like let get got give make made making use using used skill skills whenever via per etc eg ie one two three new good best way thing things up out').split(/\s+/));
STOP.delete('');

// Tellen mee, maar nauwelijks: ze zeggen weinig over welke skill past.
export const WEAK = new Set('build create improve write fix check work project business company tool plan page app file message guide process team week day month year simple professional complete full short long clear nice text information example list overview question answer set step part small big large quick fast amsterdam nederland nederlandse dutch english engels product service people run start add change update feature user users time today hour number unit bit lot thank hello hi hey hoi hallo dag bedankt dank'.split(' '));

// Vaste combinaties die woord voor woord verkeerd begrepen worden. [patroon, extra zoekwoorden]
export const PHRASES = [
  [/\b(om|omzetten) (naar|in) tekst\b|\buitschrijven\b|\b(audio|podcast|speech|recording) to text\b/, 'transcribe transcript'],
  [/\bjob description\b/, 'posting hiring'],
  [/\bunit ?tests?\b/, 'testing coverage'],
  [/\b(hoger|gevonden|vindbaar|rank\w*|higher) (worden )?(in|on|op) google\b/, 'seo ranking'],
  [/\bactie ?punten\b|\baction items\b/, 'meeting notes'],
  [/\bgo[- ]to[- ]market\b/, 'gtm launch'],
  [/\borganic (traffic|search|visitors)\b|\bsearch (rankings?|traffic|visibility)\b/, 'seo audit'],
];

// Staat zo'n woord in de naam van een skill maar niet in de prompt, dan is de skill te specifiek (java-debugging bij "mijn code hapert").
export const NICHE = new Set('java python py ts typescript javascript php kotlin go rust ruby dotnet csharp aspnet aspnetcore swift ios android macos windows linux unity unreal flutter azure aws gcp foundry zoom qdrant arize phoenix quarkus spring springboot react react18 react19 vue nuget oracle postgresql power bi zero canva notion linear figma slack teams copilot github gh hf huggingface sagemaker aks kusto cosmos cosmosdb remotion vercel netlify cloudflare supabase blazor dataverse stitch wiki azureml minecraft arduino solana cairo cosmos algorand ton substrate playwright deal gsap'.split(' ').filter(x => x !== 'zero'));

// Woorden met meer betekenissen. Zonder een van de contextwoorden in de beschrijving gaat een skill waarschijnlijk over iets anders:
// "resume" als cv heeft cv, career of candidate nodig, anders is het "hervatten".
export const SENSE = table(`
resume: cv career candidate applicant ats cover recruiter jobseeker employer
job: hiring career resume posting recruiter employer candidate description vacancy role
candidate: hiring interview recruiter recruiting resume applicant talent
interview: candidate hiring user research customer question job talent
lead: prospect sales crm outreach qualify qualification inbound marketing generation
copy: copywriting headline landing marketing persuasive ad tone writing brand
cold: email outreach prospect sales
close: accounting month financial ledger period
statement: financial income cash balance
chart: data visualization plot graph dashboard bar visualize
paper: research scientific academic literature journal manuscript citation
post: social blog linkedin content instagram article
letter: cover formal business recommendation resume
ticket: support customer jira helpdesk triage
support: customer ticket helpdesk service
caption: subtitle video image srt instagram social
form: signup pdf web field conversion survey input
translate: translation language localization multilingual english
translation: translate language localization multilingual
contract: agreement legal clause nda terms negotiation
compensation: salary pay benefit equity band
review: feedback performance code audit
article: blog content writing post news journal
proposal: client sales grant business rfp quote
quote: proposal client price pricing estimate sales
meeting: minutes notes agenda transcript action attendee calendar
tax: accounting return vat deduction filing income
employee: hr onboarding hire performance people
story: user agile narrative fiction writing backlog plot
campaign: marketing ad email launch
keyword: seo search
brand: branding identity logo guideline voice marketing
lesson: teaching student curriculum education classroom teacher learning
training: course employee learning curriculum workshop model
drug: pharmaceutical compound clinical medicine
speech: audio transcription voice text public presentation
calendar: schedule scheduling event meeting content appointment
invoice: billing payment accounting receipt vendor
budget: financial finance spending expense cost
`);

// Alledaagse onderwerpen: geen reden om een skill voor te stellen.
export const EVERYDAY = new Set(('recipe cook cooking bake dinner lunch breakfast pasta soup cake pizza food eat drink coffee tea beer wine weather rain snow sunny temperature capital country city river mountain ocean planet moon sun star president king queen movie film actor song singer band joke riddle funny dog cat pet bird horse fish animal sleep tired hungry birthday holiday vacation weekend trip travel hotel flight beach football soccer tennis basketball match score tooth headache wife husband girlfriend boyfriend mother father baby kid friend love happy sad bored lonely old tall far deep population age born die died history war dinosaur world century year month tomorrow yesterday tonight morning evening night france germany spain italy europe africa asia america london paris berlin tokyo rome amsterdam garden plant flower tree car bike train horoscope lottery gift party wedding shopping clothes shoe').split(' '));

// Paren van zwakke woorden die samen wél een taak zijn.
export const PAIRS = [/\b(business|project|action|content|marketing|work|test|lesson|launch|study|weekly|daily|team) ?plan(ning)?s?\b/, /\buser (stor(y|ies)|research|guide|manual|interview|test|journey|flow)s?\b/, /\b(customer|user) (service|support|feedback)\b/, /\b(landing|web|sales|home|product|pricing) ?pages?\b/, /\b(error|commit) messages?\b/, /\b(process|step by step) (guide|documentation|description)\b/, /\bwork instructions?\b/, /\bto ?do list\b/, /\bproduct (launch|strategy|description|roadmap|requirements?|spec)s?\b/, /\bfeature (request|spec|list)s?\b/, /\bstatus (update|report)s?\b/, /\btext (message|summary)\b/];

// Zwakke woorden die nooit alleen een taak vormen, ook niet als er verder niets staat.
export const NEVER = new Set('build create improve write fix check work make plan day week month year time today hour number start add change update example list set part small big large quick fast people simple nice clear complete full short long new information question answer thank hello hi hey bit lot unit company app page user users'.split(' '));

// Werkwoorden die in het zoekvak niets over het onderwerp zeggen ("choose a laptop", "learn guitar").
export const GENERIC = new Set('choose pick find get need want help learn play grow train move buy sell save lose stop begin cancel compare organize organise manage apply reply prepare pack fix invest explain teach show tell give better cheap cheaper good best used new own fill complain'.split(' '));

// Alledaagse vragen in het zoekvak, in de woorden waarmee makers zo'n skill beschrijven. Alleen voor het zoekvak op de site.
export const ASK = [
  [/\b(bijles|huiswerk\w*|hulp (bij|met)) (wiskunde|rekenen)\b|\b(math|maths) (tutor\w*|help)\b/, 'math tutoring homework'],
  [/\b(flyer|leaflet|poster)s? (for|about) (a|an|my|our|the)\b|\b(flyer|poster) (voor|over)\b/, 'design flyer poster event'],
  [/\b(decide|choose|choice|kiezen|keuze) .*\bbetween\b|\btussen twee \w+ (kiezen|keuze)\b/, 'decide between options compare what matters'],
  [/\b(difficult|hard|tough|awkward) (conversation|talk)\b|\bmoeilijk gesprek\b/, 'prepare difficult conversation opening line'],
  [/\b(letter|brief) (to|aan) (my|mijn) (grand\w+|mother|mom|mum|father|dad|friend|son|daughter|oma|opa|moeder|vader|vriend\w*|zoon|dochter)\b/, 'personal letter heartfelt note family'],
  [/\b(website|site|webshop) for (my|our|a) (\w+ )?(shop|store|business|bakery|restaurant|company|salon|studio|practice|club)\b/, 'business website plain language brief build'],
  [/\b(zeg|zeggen|zegt) (mijn|m'n|onze) .*\bop\b|\b(sportschool|abonnement|lidmaatschap|verzekering|telefooncontract|contract) (op te zeggen|opzeggen)\b|\bopzegbrief\b/, 'cancel contract or subscription'],
  [/\bcancel\w* letter\b|\bletter (to )?cancel(ling)?\b|\bcancel (my|the|our|a) (\w+ )?(\w+ )?(membership|subscription|contract|plan|insurance)\b/, 'cancel contract or subscription'],
  [/\bbrief (aan|naar|voor) (de|het|een) (gemeente|bank|school|instantie|belastingdienst|verzekeraar|woningbouw\w*)\b|\bletter to (the|my|our) (council|municipality|city|bank|school|insurance|tax office)\b/, 'formal letter official body'],
  [/\b(landlord|verhuurder|huisbaas)\b.*\b(fix|repairs?|broken|heating|leak\w*|mou?ld|repareren|kapot\w*|verwarming|lekkage|schimmel)\b|\b(fix|repairs?|broken|heating|leak\w*|mou?ld|repareren|kapot\w*|verwarming|lekkage|schimmel)\b.*\b(landlord|verhuurder|huisbaas)\b/, 'complaint letter firm factual'],
  [/\b(rental|rent|property|house|apartment|flat|room) (listing|ad|advert)\b|\blisting for (my|a|the|our) (\w+ )?(house|apartment|flat|home|condo|studio)\b/, 'property listing real estate description'],
  [/\b(weekend|trip|holiday|vacation|week|weekendje|reis|vakantie)( \w+)? (with|met) (my |mijn |een groep |a group of )?(friends|vrienden|vriendinnen|family|familie|colleagues|collega'?s)\b/, 'group trip coordinate plan friends'],
  [/\b(pack|packing|inpakken)\b.*\b(trip|holiday|vacation|weekend|week|weeks|days|suitcase|vakantie|reis|koffer)\b|\bwhat (should|do|to) (i )?(pack|bring)\b/, 'packing list checklist destination'],
  [/\bdriv(ing|er'?s) (theory|licen[cs]e|test)\b|\btheorie-?examen\b|\brijexamen\b/, 'exam preparation study plan practice questions'],
  [/\b(save|saving|spend less) (\w+ )?(money )?on (my |our )?(groceries|food|shopping)\b|\b(lower|reduce|cut) (my|our|the) (grocery|food) (bill|costs?|budget)\b|\bgoedkoper? (boodschappen|koken|eten)\b/, 'cheap meals grocery budget household'],
  [/\b(btw|vat)[- ]?(aangifte|return|declaration)\b/, 'VAT return sales tax summary period'],
  [/\b(start|launch|begin)(ing)? (a|my|our|an|een|mijn) (new |eigen )?podcast\b|\bpodcast (beginnen|starten)\b/, 'launch podcast plan format episodes'],
  [/\b(school|class|spreekbeurt)\b.*\b(presentation|slides|powerpoint|presentatie)\b|\b(presentation|slides|powerpoint|presentatie) (about|on|over) \w+/, 'presentation slides powerpoint create'],
  [/\bbook report\b|\bboekverslag\b/, 'book summary analysis key ideas'],
  [/\b(marathon|half marathon|5k|10k)\b/, 'running coach marathon training plan'],
  [/\b(lose|losing) (some )?(weight|fat|kilos|pounds)\b|\bweight loss\b/, 'nutrition coach weight loss'],
  [/\b(write|make|draft|create|need) (a|my|our) (last )?will\b/, 'last will testament'],
  [/\bplan (my|the|our|a|next) week\b/, 'weekly planner priorities schedule'],
  [/\b(build|make|create|develop) (an?|my|our) (mobile |phone |iphone |android )?app\b/, 'mobile app development'],
  [/\b(leaking|leaky|dripping|broken) (tap|faucet|pipe|toilet|sink)\b|\bclogged (drain|sink|toilet)\b/, 'home plumbing repair'],
  [/\b(grow|plant|growing|planting) (my |some )?(tomato(es)?|vegetables?|potato(es)?|carrots?|herbs?|peppers?|lettuce)\b/, 'vegetable garden planning'],
  [/\bplan (my|a|the|our) garden\b/, 'vegetable garden planning layout'],
  [/\b(resign|quit|quitting|leave) (from )?(my|the) job\b/, 'resignation letter'],
  [/\b(start|learn|begin|practi[cs]e)( to)? (meditat\w+)\b/, 'mindfulness stress reduction'],
  [/\b(reduce|less|relieve|handle|manage) (my )?stress\b/, 'mindfulness stress reduction'],
  [/\b(decorate|redecorate|furnish|style) (my|the|a|our) (\w+ )?(room|bedroom|home|house|apartment|flat|office)\b/, 'interior design room'],
  [/\brenovat\w+ (my|the|a|our) \w+/, 'home renovation budget scope'],
  [/\bbuy(ing)? (a|my|our) (first )?(house|home|apartment|flat)\b/, 'home buying checklist mortgage'],
  [/\bmov(e|ing) (to a |into a )?(new )?(house|home|apartment|flat|city)\b/, 'moving house checklist'],
  [/\b(choose|pick|buy|find|compare|which) (an?|the|my|two|some|between)? ?(best |new |good )*(laptops?|phones?|tvs?|cameras?|headphones|tablets?|washing machine|vacuum|bike|mattress)\b/, 'best product to buy shopping research'],
  [/\bsave (more )?money\b/, 'personal finance savings goals budget'],
  [/\bsell(ing)? (\w+ )?on etsy\b/, 'etsy shop setup'],
  [/\b(explain|understand|teach me|learn about) (photosynthesis|gravity|evolution|quantum\w*|relativity|electricity|atoms?|cells?|dna|physics|chemistry|biology|black holes?)\b/, 'science tutor concept explainer'],
  [/\b(chicken|beef|fish|vegetarian|vegan|pasta|rice) .*\brecipes?\b|\brecipes? (with|for|using)\b|\bwhat (can|should) i (cook|eat)\b/, 'what to cook dinner recipe ingredients'],
  [/\b(math|maths) homework\b/, 'math tutoring homework'],
  [/\b(guitar|piano|violin|drums)\b/, 'music practice coach'],
  [/\b(train|training|raise) (my|a|the|our) (puppy|dog)\b/, 'puppy dog training plan'],
  [/\b(trip|holiday|vacation|weekend|travel) (to|in) \w+/, 'plan trip travel itinerary'],
  [/\b(fix|repair|maintain) (my|a|the) (bike|bicycle)\b/, 'bicycle repair maintenance'],
  [/\b(write|give|make) (a|my) toast\b/, 'toast speech'],
  [/\bbuild (a|my) (bookshelf|table|shelf|bench|desk|bed|cabinet)\b/, 'woodworking furniture project'],
  [/\bteach (my|a) (kid|child|son|daughter|toddler) (how )?to read\b/, 'teach child reading phonics'],
  [/\bbedtime story\b/, 'bedtime story children'],
  [/\b(speech|toast) for (my|our|a|the) .*\b(birthday|anniversary|retirement|graduation|jubilee)\b|\b(birthday|anniversary|retirement|graduation) (speech|toast)\b/, 'personal speech toast occasion'],
  [/\b(plan|organi[sz]e|host|have) (a|our|the) (\w+ )?picnic\b/, 'plan event small gathering food'],
  [/\b(find|choose|buy|pick|need) (a |an |some )?(\w+ )?(gift|present)s?\b|\bgift ideas?\b|\bwhat (gift|present)\b/, 'find gift ideas person occasion'],
  [/\b(make|create|write|send|generate) (an?|my|the) invoice\b/, 'invoice generator create client'],
  [/\bsell(ing)? (my|our|a|the|an) (old |used )?(bike|bicycle|couch|sofa|phone|iphone|laptop|furniture|clothes|camera|stuff)\b/, 'sell item marketplace price listing'],
  [/\b(questions?|checklist|what) .*\b(renting|rent|viewing) (an?|the|my|this) (\w+ )?(apartment|flat|house|room|place)\b/, 'apartment rental viewing checklist tenant'],
  [/\bflea market\b/, 'sell items declutter price used'],
  [/\b(birthday|party|wedding|shower|anniversary|graduation) invit(e|es|ation|ations)\b|\binvit(e|ation)s? (for|to) (a|my|our|the) (\w+ )?(birthday|party|wedding|anniversary)\b/, 'design invitation suite wording event'],
  [/\b(christmas|birthday|holiday|greeting|sympathy|condolence|valentine'?s?|anniversary|get well|thank you) cards?\b/, 'write card message birthday wedding'],
  [/\b(cancel|end|stop|terminate|quit) (my|the|our|a) (\w+ )?(membership|subscription|contract|gym)\b/, 'cancel contract or subscription'],
  [/\bsell(ing)? (my|our|a|the) (old |used )?car\b/, 'sell car privately'],
  [/\b(garage|yard|boot|rummage) sale\b/, 'sell items declutter price used'],
  [/\b(write|create|improve|make) (an?|my|our) airbnb\b/, 'airbnb host listing optimization'],
  [/\b(maid|matron) of hono(u)?r\b|\bbest man'?s? (speech|toast)\b/, 'wedding speech toast'],
  [/\b(residential |house |apartment |room )?(rental|lease|tenancy) (agreement|contract)\b(?!.*\b(car|office|equipment)\b)(?<!\b(car|office|booth|equipment) (rental|lease) (agreement|contract))/, 'draft residential lease tenancy agreement'],
  [/\broad ?trip\b/, 'plan road trip route stops'],
  [/\bexplain (a|my|the|this) (medical|hospital|doctor'?s?) (letter|report|results?)\b/, 'explain lab results plain language medical report'],
  [/\b(help with|do|file|prepare|filing) (my )?(income )?tax(es)?( return)?\b/, 'organize tax documents season return'],
];
