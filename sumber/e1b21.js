/* English KP2027 Form 1, 1.0 Listening (DK BPK). Skrip "dengar" dibaca oleh telefon murid. */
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
const BAS = "Good morning, passengers. The nine o'clock bus to Ipoh will leave thirty minutes late because of heavy traffic. Please wait near Gate 4. We are sorry for the delay.";
const HUJAN = "Here is the weather forecast. It will be sunny in the north today. In the south, there will be heavy rain in the afternoon, so take an umbrella and drive slowly.";
const TOPI = "Mei: I think every cyclist must wear a helmet. Arif: I agree with you. A helmet protects your head. Mei: And we should use lights at night. Arif: That's true.";
const SIMPAN = "Sara: Let's spend all our money on snacks. Danial: I'm sorry, but I don't agree. We should save half of it. Sara: Hmm, maybe you are right.";
module.exports = { id:"e1b21", tingkatan:1, kurikulum:"KP2027", kod:"1.0 Listening", tajuk:"Radio Form One", subtajuk:"English Form 1 KP2027 · 1.0 Listening",
spi:["Pupils can recognise and recall information in broadcasts, announcements and conversations.","Pupils can understand information in broadcasts, announcements and conversations.","Pupils can respond to information in broadcasts, announcements and conversations.","Pupils can respond to information in broadcasts, announcements and conversations in a variety of settings."],
ulasan:U("recognise and recall information in short broadcasts, announcements and conversations","understand information in short broadcasts, announcements and conversations","respond to information in broadcasts, announcements and conversations","respond well to spoken information in a variety of settings","listening"),
lampiran:{},
aras:[
H(1,"Radio Room","1.1 Recognise and recall what you hear",null,["📻","Broadcast","A broadcast is a programme or message on radio, television or the internet."],["👂","Good Listener","Good listeners listen for names, numbers, places and times."],[
 A("e1b1",4,1), A("e1b1",4,4), A("e1b1",4,8), A("e1b2",4,3), A("e1b5",4,7), A("e1b6",4,3),
 D(BAS, P("Listen to the announcement. Where is the bus going?","To Ipoh",["To Gate 4","To Melaka","To Kuantan"],"The speaker says: the nine o'clock bus to Ipoh. Gate 4 is the place to wait.")),
 D(HUJAN, P("Listen to the weather forecast. What will the weather be like in the north today?","Sunny",["Rainy","Foggy","Stormy"],"The speaker says: It will be sunny in the north today.")),
 D("The sports results are here. SMK Damai scored three goals and SMK Harapan scored one goal. The best player was Kavin.", B("Listen to the sports results. Choose ALL the facts you hear.",["SMK Damai scored three goals.","Kavin was the best player."],["SMK Harapan won the match.","The match had no goals."],"SMK Damai won three to one, and Kavin was the best player."))]),
H(2,"Bus Station","1.1 / 1.2 Understand messages and new words",null,["🚌","Delay","Delay means something happens later than planned."],["🔑","Clue Words","The words near a new word can help you guess its meaning."],[
 A("e1b1",4,7), A("e1b1",4,6), A("e1b2",4,2), A("e1b3",4,4), A("e1b6",4,7),
 D(BAS, P("Listen to the announcement. Why will the bus leave late?","There is heavy traffic.",["The driver is ill today.","The bus has no petrol.","Gate 4 is still closed."],"The bus will leave thirty minutes late because of heavy traffic.")),
 D(TOPI, P("Listen to Mei and Arif. Do they agree about helmets?","Yes, they both want cyclists to wear them.",["No, Arif thinks that helmets are too expensive.","No, Mei thinks that only children need them.","Yes, they both think helmets are not useful."],"Arif says: I agree with you. A helmet protects your head.")),
 D("The road was slippery after the rain. It was so wet that two boys fell off their bicycles.", P("Listen. What does the word slippery mean?","Wet and easy to fall on",["Dry and full of dust","New and very wide","Dark and very quiet"],"The clues are: after the rain, so wet, and two boys fell.")),
 A("e1b2",4,6)]),
H(3,"School Hall","1.1 Respond to what you hear",null,["💬","Respond","A good response matches what the speaker says or asks."],["🤝","Polite Disagreement","I'm sorry, but I don't agree is a polite way to disagree."],[
 D("Attention, pupils. The canteen will close at ten thirty today. Please buy your food before that time.", P("Listen to the announcement. It is 10.15 a.m. and you are hungry. What should you do?","Go to the canteen now",["Wait until eleven o'clock","Go to the canteen at noon","Tell the canteen to close"],"The canteen closes at 10.30, so you have only fifteen minutes.")),
 D("Hi, it's Lina. I left my English book in the science lab. Could you bring it to the library, please?", P("Listen to the voice message. What is the best reply?","Sure, I'll bring it to you now.",["Thank you, I like the lab.","No, the library is a book.","Yes, I left it there myself."],"Lina asks for help, so the best reply accepts and says what you will do.")),
 D(SIMPAN, P("Listen to Sara and Danial. What does Danial want to do?","Save half of the money",["Spend all of the money","Give Sara all his snacks","Borrow money from Sara"],"Danial says: I don't agree. We should save half of it.")),
 D(SIMPAN, P("Listen to the same conversation. Which words show that Danial disagrees politely?","I'm sorry, but I don't agree.",["Let's spend all our money.","Maybe you are right.","Give me the money now."],"He starts with I'm sorry, then gives his opinion.")),
 D(HUJAN, P("Listen to the weather forecast. You live in the south and have football practice this afternoon. What should you do?","Move the practice indoors",["Water the football field","Wear sunglasses to practice","Start at the hottest time"],"There will be heavy rain in the south in the afternoon.")),
 A("e1b1",4,9), A("e1b6",4,9), A("e1b5",4,5), A("e1b6",4,6)]),
H(4,"Around Town","1.1 / 1.2 Respond in different settings",null,["🚨","Safety First","In a warning, listen for the danger, the place and the action."],["🌍","Real World","You hear announcements at stations, clinics, shops and schools."],[
 A("e1b3",4,9), A("e1b5",4,9), A("e1b5",4,3),
 D("Welcome to Klinik Sihat. Please take a number at the counter. If you have a fever, wear a mask and sit in Room 2.", P("Listen to the clinic announcement. You have a fever. What must you do?","Wear a mask and sit in Room 2",["Go home without seeing a doctor","Sit at the counter with no number","Take off your mask in Room 2"],"The speaker gives special instructions for people with a fever.")),
 D("Drivers, please be careful. There is an accident on Jalan Mawar. Use Jalan Melati instead.", P("Listen to the traffic report. Your father is driving to Jalan Mawar. What should you tell him?","Use Jalan Melati.",["Drive faster now.","Stop at Jalan Mawar.","Turn off the lights."],"Jalan Mawar has an accident, so drivers should use Jalan Melati instead.")),
 D("Hello, this is your bank. You have won ten thousand ringgit! Tell me your password now to get the money.", P("Listen to the phone call. What is the safest response?","End the call and tell an adult",["Give the password quickly","Ask the caller for more money","Send the caller your address"],"A real bank never asks for your password. This call is a scam.")),
 D("Shoppers, a little boy is waiting at the information counter. He is wearing a red shirt, and his name is Haziq.", P("Listen to the announcement in the shopping centre. Who should go to the information counter?","Haziq's family",["All the shoppers","Boys in red shirts","The shop workers"],"Haziq is lost, so his family should go and get him.")),
 D("Guide: This plant is poisonous. It can make you very ill, so never touch it or put it in your mouth.", P("Listen to the forest guide. What does poisonous mean?","Able to make you ill",["Able to grow very tall","Good to eat with rice","Pleasant to smell"],"The clue is: It can make you very ill.")),
 D("Good evening. A storm is coming to the east coast tonight. Fishermen must not go out to sea. Families should charge their phones and keep a torch ready.", B("Listen to the storm warning. Choose ALL the correct responses.",["Fishermen stay on land.","Families charge their phones."],["Children swim in the sea.","Families throw away torches."],"The warning says fishermen must not go out to sea, and families should charge their phones."))])
]};
