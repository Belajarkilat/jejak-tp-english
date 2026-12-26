/* English KP2027 Form 1, 4.0 Writing (DK BPK). */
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
module.exports = { id:"e1b24", tingkatan:1, kurikulum:"KP2027", kod:"4.0 Writing", tajuk:"Writer's Desk", subtajuk:"English Form 1 KP2027 · 4.0 Writing",
spi:["Pupils can know words and phrases used to write simple texts, stories and letters.","Pupils can understand how to use words and phrases to write simple texts, stories and letters.","Pupils can write simple texts, stories and letters.","Pupils can write texts, stories and letters cohesively in a variety of settings."],
ulasan:U("recognise words, phrases and punctuation used in simple texts, stories and letters","use words, phrases and connectors correctly in simple sentences","write simple texts, stories and letters","write texts, stories and letters that are clear and well connected","writing"),
lampiran:{},
aras:[
H(1,"Word Bank","4.1 Words, phrases and punctuation",null,["✏️","Capital Letters","Names, days, months and the word I always start with a capital letter."],["❗","Punctuation","Punctuation shows the reader when to stop, pause or ask."],[
 A("e1b1",6,7), A("e1b1",6,1), A("e1b2",6,1),
 P("Which punctuation mark ends a question?","Question mark",["Full stop","Comma","Speech marks"],"Where are you going? ends with a question mark."),
 P("Which sentence uses commas correctly in a list?","I bought eggs, milk, rice and fish.",["I bought, eggs milk rice and fish.","I, bought eggs milk, rice and fish.","I bought eggs milk rice, and, fish."],"Put a comma between the items, and use and before the last one."),
 P("Which phrase can you use to begin a letter to a friend?","Dear Aina,",["The end.","Best wishes,","Yours truly,"],"A letter begins with a greeting. Best wishes comes at the end."),
 P("Which phrase is good for starting a story?","One rainy evening,",["Best regards,","In conclusion,","Dear Sir,"],"It tells the reader when the story happens."),
 I("Type the missing word for an apology letter: I am ____ that I broke your cup.",["sorry"],"I am sorry that ... is used in an apology."),
 B("Choose ALL the connectors.",["and","because","but"],["table","quickly"],"Connectors join words or sentences.")]),
H(2,"Sentence Lab","4.1 / 4.3 Use words and connectors",null,["🔗","Because","Because gives a reason. But shows a contrast."],["🗣️","Speech Marks","Speech marks go around the exact words that someone says."],[
 P("Choose the best connector: I was tired, ____ I finished my homework.","but",["because","or","if"],"But shows contrast: tired, and still finished the work."),
 P("Choose the best connector: Ravi saved his money ____ he wanted a new bag.","because",["but","or","so that but"],"Because gives the reason for saving."),
 I("Type the missing connector: Mum bought fish ____ vegetables at the market.",["and"],"And joins two things."),
 P("Which sentence uses speech marks correctly?","\"I am ready,\" said Lim.",["I am ready, \"said Lim.\"","\"I am ready, said Lim.","I am \"ready, said\" Lim."],"The marks go around the words that Lim says."),
 A("e1b2",6,5), A("e1b2",6,3), A("e1b3",6,3), A("e1b6",6,2), A("e1b2",6,4)]),
H(3,"Story Studio","4.2 Write simple texts, stories and letters",null,["📝","Beginning, Middle, End","A simple story needs all three parts."],["💌","Thank-you Letter","Say what you are thankful for and why it helped you."],[
 A("e1b1",6,8), A("e1b2",6,7), A("e1b3",6,7), A("e1b4",6,7,{ t:"Put the sentences about a place in nature in order to make a short paragraph." }), A("e1b2",6,9), A("e1b3",6,9),
 S("Put the parts of a thank-you letter in order.",["Dear Aunt Mary,","Thank you for the lovely dictionary.","It helps me a lot with my homework.","With love, Tina"],"Greeting, thanks, reason, closing."),
 P("Choose the best sentence to complete an apology letter: Dear Jia Wei, I'm sorry I lost your pen. ____","I will buy you a new one tomorrow.",["It was only a cheap blue pen.","You should not lend me things.","Please lend me your ruler as well."],"A good apology offers to put things right."),
 P("Which sentence is the best ending for a story about a lost cat?","At last, Comot came home and slept on my lap.",["One day, my cat Comot ran out of the house.","First, we looked for Comot under every car.","Cats like Comot have four legs and a long tail."],"At last shows the ending, and the problem is solved.")]),
H(4,"Publishing House","4.2 / 4.3 Write cohesively in different settings",null,["🧵","Cohesion","Cohesive writing links ideas, so it is easy to follow."],["📚","Young Author","Good writers plan, write, check and rewrite."],[
 P("Which pair of sentences is linked best?","Ali forgot his helmet. Because of that, he walked home.",["Ali forgot his helmet. For example, he walked home.","Ali forgot his helmet. In the same way, he walked home.","Ali forgot his helmet. He was, however, because walked home."],"Because of that shows the result of forgetting the helmet."),
 P("You are writing a poster about saving water. Which line suits a poster best?","Turn off the tap!",["Dear tap, how are you today?","Once upon a time, there was a tap.","I am writing to thank you for the tap."],"A poster needs short, clear and direct language."),
 P("You are writing an email to your teacher. Which opening is suitable?","Dear Puan Salmah,",["Yo teacher, what's up?","Hey you, read this now!","To whoever is in there,"],"An email to a teacher should be polite."),
 P("Which sentence should be REMOVED from a paragraph about road safety?","My favourite food is fried rice.",["Always look right, left and right again.","Wear bright clothes when you cycle at night.","Use the zebra crossing to cross the road."],"The sentence about food does not support the topic."),
 S("Put the sentences in order to make a cohesive paragraph about saving money.",["I wanted to buy a new football.","So, I put RM1 in a jar every day.","After two months, I had RM60.","Finally, I bought the ball with my own money."],"So, after two months and finally link the events."),
 P("You post a photo of your friend online with a caption. What should a responsible writer do first?","Ask the friend for permission",["Add the friend's home address","Write a joke about the friend","Tag as many strangers as possible"],"Ethical digital writing respects other people's privacy."),
 P("Replace the repeated name to make the writing smoother: Mei found a kitten. Mei took the kitten home.","Mei found a kitten. She took it home.",["Mei found a kitten. It took her home.","Mei found a kitten. He took them home.","Mei found a kitten. They took she home."],"She replaces Mei, and it replaces the kitten."),
 A("e1b6",6,9),
 X("Write ONE text of 60 to 80 words: (a) a story that begins with One rainy evening, or (b) a letter to say thank you or sorry to someone in your family or school.","Plan first. Use at least four connectors such as and, but, because, then, so or finally. Check your capital letters, full stops, commas and speech marks. Your text must have a clear beginning, middle and end.","A strong TP4 text suits its reader, links ideas smoothly, uses correct punctuation and has a clear ending.")])
]};
