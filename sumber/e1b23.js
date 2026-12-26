/* English KP2027 Form 1, 3.0 Reading (DK BPK). */
const { A, L, P, B, S, X, H } = require("./_kp");
const { notis, jadual, emel, teks } = require("./_k");
const I = (t, b, u) => ({ j:"isi", t, b, u });
const D = (dengar, q) => Object.assign(q, { dengar });
const U = (a, b, c, d, bidang) => ({
  "1":`{n} can ${a}. Suggestion: practise a little every day with the word cards and a friend.`,
  "2":`{n} can ${b}. Suggestion: use the same skill in short tasks at home and in class.`,
  "3":`{n} can ${c}. Suggestion: try the skill in new situations outside the classroom.`,
  "4":`{n} can ${d}. {n} can guide friends and share good examples with the class.`,
  "tiada":`{n} has not yet shown enough evidence of mastery in ${bidang}. Suggestion: replay Stop 1 with guidance from the teacher or a friend.` });
const BERITA = teks(1, "Three short news items for teenagers", "Teen News", [
 "**Health.** Pupils at SMK Seri Murni now start every Monday with a ten-minute walk around the field. The school nurse says that more pupils arrive on time and feel **energetic**, not tired, in class.",
 "**Money.** Form 1 pupils in Kuala Selangor opened a savings club in March. Each member saves RM2 a week. In six months, the club of 20 members saved RM960.",
 "**Road safety.** Police gave free bicycle lights to 50 pupils in Bukit Gambir last week. A police officer said drivers can see cyclists better at night when they use lights."], "Practice text: invented news items");
const KISAH = teks(1, "A short story", "The Wallet", [
 "It was raining when Hafiz got off the bus. On the wet pavement, he saw a brown wallet. He picked it up and looked inside. There was RM300, an identity card and a photo of two small children.",
 "Hafiz was saving money for a new pair of football boots. They cost RM280. He looked at the money for a long time. Then he looked at the photo again.",
 "He walked to the police station, although it was far and his shoes were soaked. An hour later, an old man came in. His hands were shaking. 'That money is for my grandchildren's medicine,' he said softly.",
 "The old man wanted to give Hafiz RM50. Hafiz smiled and shook his head. That night, his old boots were still beside the door, but he felt lighter than ever."], "Practice text: invented story");
module.exports = { id:"e1b23", tingkatan:1, kurikulum:"KP2027", kod:"3.0 Reading", tajuk:"Reading Trail", subtajuk:"English Form 1 KP2027 · 3.0 Reading",
spi:["Pupils can find and list information.","Pupils can understand and classify information.","Pupils can understand and interpret information.","Pupils can understand and interpret information in a variety of settings."],
ulasan:U("find and list information in simple everyday texts","understand and classify information in short texts","understand and interpret information in emails and short texts","understand and interpret information in a variety of texts and settings","reading"),
lampiran:{ klub:L("e1b1","klub"), berita:BERITA, emel:L("e1b5","emel"), kisah:KISAH },
aras:[
H(1,"Notice Board","3.1 Find information in everyday texts","klub",["📌","Scanning","Scanning means looking quickly for one piece of information."],["🎪","Poster Power","Posters use short phrases, times and places."],
 [1,2,3,4,5,6,7,8,9].map(i => A("e1b1",3,i))),
H(2,"News Stand","3.1 / 3.2 Understand and classify news","berita",["📰","Main Point","The main point is the most important idea in a news item."],["🗂️","Classify","To classify is to put information into the correct group."],[
 P("Read Text 1. Which news item is about being active?","Health",["Money","Road safety","None of them"],"The health item is about a ten-minute walk every Monday."),
 P("In Text 1, the main point of the money item is that pupils","save money together",["buy a new school bus","walk around the field","sell bicycle lights"],"The pupils opened a savings club and each member saves RM2 a week."),
 P("Read Text 1. The sentence Police gave free bicycle lights to 50 pupils belongs to the group","Road safety",["Health","Money","Weather"],"Bicycle lights help drivers to see cyclists at night."),
 P("The word energetic in Text 1 means","full of energy",["very hungry","often late","a little angry"],"The clue is: not tired."),
 P("According to Text 1, how much does each club member save in a week?","RM2",["RM20","RM50","RM960"],"Each member saves RM2 a week. RM960 is the total for 20 members in six months."),
 P("Which piece of information in Text 1 is an OPINION from a person, not a number?","More pupils feel energetic in class",["The savings club has 20 members","The walk takes ten minutes","50 pupils received bicycle lights"],"The school nurse gives her view of how pupils feel. The others can be counted."),
 P("Where can you check the meaning and pronunciation of the word pavement or energetic from Text 1?","In an online dictionary",["On a bus timetable","In a phone's calculator","On a food menu"],"Print and digital dictionaries give the meaning and the pronunciation."),
 P("Which news item in Text 1 mentions what a police officer said?","Road safety",["Health","Money","All of them"],"A police officer said drivers can see cyclists better at night when they use lights."),
 B("Based on Text 1, choose ALL the actions that happen regularly, not only once.",["The Monday walk","Saving RM2 a week"],["Giving out the lights","Opening the club in March"],"Every Monday and a week show regular actions.")]),
H(3,"Inbox","3.1 / 3.2 Understand and interpret emails","emel",["✉️","Email Parts","An email has a subject, a greeting, a message and a closing."],["🧠","Read Between the Lines","Writers do not always say everything directly."],
 [1,2,3,4,5,6,7,8,9].map(i => A("e1b5",5,i))),
H(4,"Story Corner","3.2 / 3.3 Understand and interpret stories","kisah",["📖","Narrative","A narrative has characters, a setting, a problem and an ending."],["💡","Message","The message is what the story teaches the reader."],[
 P("In Text 1, where did Hafiz find the wallet?","On the wet pavement",["Inside the crowded bus","At the police station","Beside his old boots"],"On the wet pavement, he saw a brown wallet."),
 P("Why did Hafiz look at the money for a long time? (Text 1)","He was thinking about the football boots.",["He could not count the money in the wallet.","He thought that the money was not real.","He was waiting for the next bus to come."],"He was saving for boots that cost RM280, so the money was tempting."),
 P("What helped Hafiz to make his decision in Text 1?","The photo of the children",["The price of the medicine","A phone call from his mother","An order from a policeman"],"He looked at the photo again, then walked to the police station."),
 P("The word soaked in Text 1 means","very wet",["very old","too small","brand new"],"The clue is that it was raining and the pavement was wet."),
 P("Why were the old man's hands shaking? (Text 1)","He was worried about the money.",["He was angry with Hafiz.","He was carrying heavy bags.","He was dancing to music."],"The money was for his grandchildren's medicine, so losing it worried him."),
 P("In Text 1, he felt lighter than ever tells us that Hafiz was","happy with what he did",["thinner than before","sorry about his choice","carrying a smaller bag"],"Doing the right thing made him feel good inside."),
 P("Which word best describes Hafiz in Text 1?","honest",["careless","greedy","jealous"],"He returned the wallet and did not take the reward."),
 S("Put the events in Text 1 in the correct order.",["Hafiz got off the bus.","He looked inside the wallet.","He walked to the police station.","The old man came in.","Hafiz refused the RM50."],"Follow the story from the first paragraph to the last."),
 B("Which lessons from Text 1 can we use in real life? Choose ALL the correct answers.",["Return things that are not ours","Think of others before we decide"],["Always ask for a reward","Keep money if nobody sees us"],"Hafiz returned the wallet and thought about the family in the photo.")])
]};
