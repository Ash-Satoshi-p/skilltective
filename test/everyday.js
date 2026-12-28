// Honderd alledaagse vragen zoals iemand ze op de site typt. node test/everyday.js [--kort]
import { openLocal } from './open.js'; import { findSkills } from '../core/find.js';
export const Q = `plan a marathon
marathon training plan
plan a trip to Rome
write a speech for a wedding
plan a wedding
plan a birthday party for kids
make a weekly meal plan
find a recipe with chicken and rice
make a grocery list
help me lose weight
make a workout plan
learn to play guitar
learn Spanish
help my son with math homework
explain photosynthesis
write a bedtime story
write a poem for my mother
write a song
choose a baby name
choose a dog breed
train my puppy
plan my garden
grow tomatoes
clean my house schedule
organize my closet
declutter my home
move to a new house
decorate my living room
renovate my kitchen
fix a leaking tap
buy a used car
sell my car
compare two phones
choose a laptop
save money
make a budget
pay off debt
do my taxes
plan my retirement
invest in index funds
buy a house
write a letter to my landlord
complain to an airline about a delayed flight
cancel a subscription
write a resume
write a cover letter
prepare for a job interview
negotiate my salary
resign from my job
write a LinkedIn post
start a business
name my company
make a logo
make a website
write a business plan
sell on Etsy
start a podcast
start a YouTube channel
write a book
write a novel
edit a photo
make a video
make a presentation
summarize a book
summarize a PDF
translate a text to French
fix my grammar
write an email to my boss
write an apology
write a thank you note
reply to an angry customer
make an Excel formula
analyze a spreadsheet
make a chart
write a press release
write a newsletter
write a job posting
review a contract
check a rental agreement
write a will
plan a holiday with kids
pack for a camping trip
find cheap flights
plan a road trip
sleep better
reduce stress
start meditating
stop procrastinating
build a habit
plan my week
manage my time
study for an exam
write an essay
make flashcards
write a thesis
apply to university
build an app
make a game
fix a bug in Python
write a SQL query
design a tattoo
plan a funeral
organize a charity event
organize a football tournament`.split('\n');
if (import.meta.url.endsWith(process.argv[1]?.split('/').pop())) {
  const lib = await openLocal(); await lib.complete; let n = 0;
  for (const q of Q) { const r = await findSkills(lib, q, [], { limit: 9, direct: true }); if (r.length) n++; console.log(`${r.length ? ' ' : '!'} ${q}\n${r.slice(0, 3).map(s => `     ${s.relevance.toFixed(2)} ${s.name} | ${s.description.replace(/\s+/g, ' ').slice(0, 110)}`).join('\n')}`); }
  console.log(`${n}/${Q.length} met resultaat`);
}
