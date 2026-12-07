/* Passages: short texts with sectioned multiple-choice questions, an "ask me a question" task and a writing prompt.
   The shape follows the Spotlight on Reading Comprehension series (Bowers, Huisingh, Johnson, LoGiudice & Orman,
   LinguiSystems): graded passages read three times, questions grouped by skill, a question the student formulates,
   then a writing task. Every passage, question and answer below is original and written in Australian English.
   Nothing is copied from those books.
   lvl 2 = Flesch-Kincaid grade 2.0-2.9, lvl 3 = 3.0-3.9, lvl 4 = 4.0-4.9; each passage's measured grade is shown.
   sec: "main" = main idea and details, "vocab" = vocabulary and semantics, "focus" = that passage's focus skill.
   a = index of the correct option. c = clue line indexes, shown to the clinician only, never to the child. */
const SECNAME={main:"Main idea and details",vocab:"Vocabulary and semantics"};
const mq=(sec,q,opts,a,c)=>({sec,q,opts,a,c});
const tf=(q,a,c)=>({sec:"focus",tf:true,q,opts:["True","False"],a,c});
const PASSAGES=[
{id:"x-jumper",kind:"pass",title:"The lost jumper",lvl:2,grade:"2.5",focus:"Characters and actions",paras:[2, 2, 2, 4],
 lines:[
  "Ruby wore her school jumper on Monday morning.",
  "Her mum had written her name in marker on the inside tag.",
  "At lunch time Ruby got hot.",
  "She took the jumper off and left it on the grass beside the oval.",
  "After school she looked in her bag.",
  "The jumper was not there.",
  "Mr Ward walked her down to the lost property box.",
  "The box was full of jumpers that all looked the same.",
  "Ruby checked every tag until she found one that said RUBY B.",
  "She held it up and smiled."],
 ask:"Ask me a question about lost property.",
 write:"Pretend you are Ruby. Write a thank you note to Mr Ward for helping you find your jumper.",
 qs:[
  mq("main","What is the main idea of this story?",["Ruby lost her jumper and found it again.", "Ruby's mum writes on clothing tags.", "Ruby went to school on Monday."],0,[3, 5, 8]),
  mq("main","Where did Ruby leave her jumper?",["in her bag", "on the grass beside the oval", "in the lost property box"],1,[3]),
  mq("main","Who walked Ruby down to the lost property box?",["her teacher from last year", "her mum", "Mr Ward"],2,[6]),
  mq("vocab","The story says the box was **full of jumpers**. What does that mean?",["There was one jumper in it.", "There were no jumpers in it.", "There were lots of jumpers in it."],2,[7]),
  mq("vocab","The story says Ruby **checked** every tag. What does checked mean here?",["counted them", "looked at them carefully", "threw them away"],1,[8]),
  mq("focus","Why did Ruby take her jumper off?",["It was too small.", "She got hot.", "It was wet."],1,[2, 3]),
  mq("focus","Why had Ruby's mum written her name on the tag?",["so Ruby could practise reading", "so the jumper would look nice", "so people would know whose jumper it was"],2,[1, 8]),
  mq("focus","How did Ruby know which jumper was hers?",["She read the name on the tag.", "It was the only one in the box.", "Mr Ward picked it out for her."],0,[7, 8])]},

{id:"x-chooks",kind:"pass",title:"Nan's chooks",lvl:2,grade:"2.6",focus:"Making inferences",paras:[2, 2, 2, 4],
 lines:[
  "Milo stays at his nan's house every Saturday.",
  "Nan keeps six chooks in a pen in the back yard.",
  "Each morning Milo fills the feeder.",
  "Then he looks in the nest box for eggs.",
  "Last Saturday the nest box was completely empty.",
  "Milo looked again, but he could not find a single egg.",
  "Nan showed him a hole under the fence.",
  "The dirt around it had been dug away.",
  "“A goanna has been here,” she said.",
  "Nan found a board and covered the hole over."],
 ask:"Ask me a question about keeping chooks.",
 write:"Pretend you are Milo. Write a list of the jobs you do at Nan's house on a Saturday.",
 qs:[
  mq("main","What is the main idea of this story?",["Nan has a big back yard.", "Milo likes eating eggs.", "Milo helps his nan look after her chooks."],2,[0, 2, 3]),
  mq("main","How many chooks does Nan keep?",["two", "six", "ten"],1,[1]),
  mq("main","What does Milo do each morning?",["fills the feeder", "fixes the fence", "digs a hole"],0,[2]),
  mq("vocab","The story says the nest box was **completely empty**. What does that mean?",["There was nothing in it at all.", "It was broken.", "It was nearly full."],0,[4]),
  mq("vocab","The story says the dirt had been **dug away**. What does that mean?",["It had been swept up.", "It had been moved out of the way.", "It had been watered."],1,[7]),
  mq("focus","Why were there no eggs in the nest box?",["A goanna had taken them.", "Milo forgot to look.", "The chooks were asleep."],0,[6, 7, 8]),
  mq("focus","How did the goanna get into the pen?",["through the gate", "over the roof", "through the hole under the fence"],2,[6, 7]),
  mq("focus","Why did Nan cover the hole with a board?",["to give the chooks something to stand on", "to keep the goanna out", "to make the yard look tidy"],1,[8, 9])]},

{id:"x-tooth",kind:"pass",title:"The wobbly tooth",lvl:2,grade:"2.8",focus:"Characters and actions",paras:[2, 2, 2, 2],
 lines:[
  "Ari had a wobbly tooth right at the front.",
  "He could push it about with his tongue.",
  "At tea time he had soup, because he did not want to bite into an apple.",
  "His sister Zoe kept offering to pull the tooth out for him.",
  "Every time she asked, Ari covered his mouth with his hand.",
  "In bed that night he felt the tooth finally come out.",
  "In the morning it was lying on his pillow.",
  "Ari ran into the kitchen to show his mum the gap in his smile."],
 ask:"Ask me a question about losing a tooth.",
 write:"Pretend you are Ari. Write a note to the tooth fairy. Tell her how your tooth came out.",
 qs:[
  mq("main","What is the main idea of this story?",["Ari does not like apples.", "Zoe is Ari's big sister.", "Ari's wobbly tooth finally came out."],2,[0, 5, 7]),
  mq("main","What did Ari have at tea time?",["soup", "toast", "an apple"],0,[2]),
  mq("main","Where was the tooth in the morning?",["on his pillow", "in his soup", "under his bed"],0,[6]),
  mq("vocab","The story says Ari had a **wobbly** tooth. What does wobbly mean?",["It was black.", "It moved about.", "It was sore."],1,[0, 1]),
  mq("vocab","The story says Zoe **kept offering** to pull the tooth out. What does that mean?",["She never asked.", "She asked more than once.", "She asked one time only."],1,[3, 4]),
  mq("focus","Why did Ari have soup for tea?",["He does not like apples.", "His mum made him have it.", "He did not want to bite with his wobbly tooth."],2,[2]),
  mq("focus","Why did Ari cover his mouth with his hand?",["He was feeling cold.", "He was about to sneeze.", "He did not want Zoe to pull his tooth out."],2,[3, 4]),
  mq("focus","How do you think Ari felt in the morning?",["cross", "frightened", "excited"],2,[7])]},

{id:"x-tuckshop",kind:"pass",title:"Tuckshop Friday",lvl:3,grade:"3.6",focus:"Characters and actions",paras:[3, 3, 2, 4],
 lines:[
  "Every Friday the tuckshop sells sausage rolls.",
  "Jaz had been waiting for Friday all week.",
  "On Friday morning she put two dollars in a lunch order bag and wrote her name on the front.",
  "At second break the monitor carried the orders out to the covered area.",
  "He called out name after name.",
  "Jaz stood up each time, then sat back down.",
  "When the basket was empty, Jaz was still waiting.",
  "The monitor turned the basket over and shook it.",
  "Mrs Patel walked Jaz back to the tuckshop.",
  "The order bag was still sitting on the bench.",
  "Jaz had written her name, but she had not written her class.",
  "Mrs Patel found her a sausage roll anyway."],
 ask:"Ask me a question about tuckshop lunch orders.",
 write:"Pretend you are Jaz. Write out your lunch order bag for next Friday. Put everything on it that the tuckshop needs to know.",
 qs:[
  mq("main","What is the main idea of this story?",["Mrs Patel works at the school.", "Jaz's lunch order did not come out with the others.", "The tuckshop sells sausage rolls on Fridays."],1,[6, 9, 10]),
  mq("main","What does the tuckshop sell every Friday?",["pies", "sausage rolls", "sandwiches"],1,[0]),
  mq("main","How much money did Jaz put in the bag?",["five dollars", "ten dollars", "two dollars"],2,[2]),
  mq("vocab","The monitor **called out name after name**. What does that mean?",["He called no names at all.", "He called one name.", "He called many names, one after the other."],2,[4]),
  mq("vocab","The story says the basket was **empty**. What does that mean?",["It was full of orders.", "It was broken.", "There was nothing left in it."],2,[6, 7]),
  mq("focus","Why did Jaz stand up each time a name was called?",["She wanted to help the monitor.", "She was hoping it was her name.", "She was cold."],1,[4, 5]),
  mq("focus","Why was Jaz's order still sitting on the bench?",["She was away from school that day.", "She did not pay for it.", "She had not written her class on the bag."],2,[9, 10]),
  mq("focus","Why did the monitor turn the basket over and shake it?",["to pack it away", "to show that there was nothing left in it", "to clean it out"],1,[7]),
  tf("True or false? Jaz went back to class with no lunch at all.",1,[11])]},

{id:"x-binnight",kind:"pass",title:"Bin night",lvl:3,grade:"3.2",focus:"Making inferences",paras:[2, 4, 4, 3],
 lines:[
  "The rubbish truck comes down Harper Street early on Thursday mornings.",
  "Dad puts the bins out on Wednesday night.",
  "Last Wednesday Dad had to work late.",
  "He asked Ollie to put the bins out before dark.",
  "Ollie was in the middle of a game.",
  "He said he would do it at the next save point.",
  "On Thursday morning Ollie heard the truck and looked out the window.",
  "The green bin was still beside the house.",
  "He ran down the driveway in his pyjamas, dragging the bin behind him.",
  "The truck was already two houses away.",
  "That afternoon the bin was so full that the lid would not shut.",
  "Dad did not say anything about it.",
  "He just looked at Ollie, and then at the bin."],
 ask:"Ask me a question about bin night at your house.",
 write:"Pretend you are Ollie. Write a note to Dad about the bin. Say what you will do differently next Wednesday.",
 qs:[
  mq("main","What is the main idea of this story?",["Ollie forgot to put the bin out in time.", "Dad sometimes has to work late.", "The rubbish truck comes on Thursdays."],0,[7, 9]),
  mq("main","Which night does Dad usually put the bins out?",["Wednesday", "Thursday", "Tuesday"],0,[1]),
  mq("main","What was Ollie doing when Dad asked him?",["eating his tea", "doing his homework", "playing a game"],2,[4]),
  mq("vocab","Ollie was **in the middle of** a game. What does that mean?",["The game had not started.", "The game was not finished yet.", "The game had finished."],1,[4, 5]),
  mq("vocab","The story says Ollie was **dragging** the bin. What does that mean?",["He was pulling it along behind him.", "He was carrying it.", "He was pushing it over."],0,[8]),
  mq("focus","Why was the green bin still beside the house on Thursday morning?",["Ollie forgot to put it out.", "Dad brought it back in.", "The truck did not come."],0,[4, 5, 7]),
  mq("focus","Why would the lid not shut that afternoon?",["The lid was broken.", "The bin had not been emptied.", "Ollie had sat on it."],1,[9, 10]),
  mq("focus","Dad did not say anything. How do you think Dad felt?",["worried", "pleased", "not happy"],2,[11, 12]),
  tf("True or false? The truck emptied Ollie's bin that morning.",1,[9])]},

{id:"x-band",kind:"pass",title:"The garage band",lvl:3,grade:"3.8",focus:"Figurative language",paras:[2, 2, 2, 3],
 lines:[
  "Theo and Marcus practise together in a garage every Sunday afternoon.",
  "Theo plays the drums and Marcus sings.",
  "Last Sunday they tried out a new song, and Theo was all over the place.",
  "He came in early, then late, then early again.",
  "“Let's take it from the top,” Marcus said, and they played it again, and again, and again.",
  "By the fourth try Theo had it down pat, and the whole song sounded tight.",
  "Marcus's mum put her head around the door and told them they were getting somewhere.",
  "Theo grinned.",
  "His arms were killing him, but he picked up his sticks again."],
 ask:"Ask me a question about starting a band.",
 write:"Pretend you are Theo. Write about Sunday practice. Use one saying from the story.",
 qs:[
  mq("main","What is the main idea of this story?",["Marcus's family has a garage.", "Theo plays the drums.", "Theo worked at a new song until he could play it."],2,[2, 5]),
  mq("main","Where do Theo and Marcus practise?",["in a garage", "in a park", "at school"],0,[0]),
  mq("main","How many tries did it take Theo to get the song?",["two", "four", "ten"],1,[5]),
  mq("vocab","The story says the song sounded **tight**. What does tight mean here?",["too short", "too loud", "well played"],2,[5]),
  mq("vocab","Marcus's mum **put her head around the door**. What does that mean?",["She looked in through the doorway.", "She knocked on the door.", "She shut the door."],0,[6]),
  mq("focus","Theo was **all over the place**. What does that mean?",["He kept making mistakes.", "He played it perfectly.", "He walked around the garage."],0,[2, 3]),
  mq("focus","Marcus says, “Let's **take it from the top**.” What does he mean?",["Let's play only the ending.", "Let's play it again from the start.", "Let's climb up high."],1,[4]),
  mq("focus","Theo **had it down pat**. What does that mean?",["He dropped his sticks.", "He gave up on it.", "He could play it well."],2,[5]),
  tf("True or false? If your arms are **killing you**, they feel fine.",1,[8])]},

{id:"x-canetoads",kind:"pass",title:"Cane toads",lvl:3,grade:"3.5",focus:"Making inferences",paras:[2, 3, 2, 3],
 lines:[
  "Cane toads do not belong in Australia.",
  "They were brought here in 1935 to eat the beetles that were damaging the sugar cane crops.",
  "The plan was a failure.",
  "The beetles fed high up on the cane stalks, and cane toads are unable to climb.",
  "The toads ate other creatures instead, and they spread out across Queensland.",
  "A cane toad has a poison gland on each shoulder.",
  "A dog that bites one can become very sick.",
  "Cane toads also breed quickly, and a single female can lay thousands of eggs in one long string.",
  "If you find a cane toad in your yard, never pick it up with bare hands.",
  "Tell an adult instead."],
 ask:"Ask me a question about cane toads.",
 write:"Write a sign for your front fence. Warn people about cane toads and say what to do if they see one.",
 qs:[
  mq("main","What is the main idea of this text?",["Dogs should not bite cane toads.", "Cane toads were brought here to do one job and became a pest.", "Cane toads live in Queensland."],1,[1, 2, 4]),
  mq("main","Why were cane toads brought to Australia?",["to eat beetles in the cane crops", "to be kept as pets", "to eat snakes"],0,[1]),
  mq("main","Where is the poison on a cane toad?",["in its eyes", "on its feet", "on its shoulders"],2,[5]),
  mq("vocab","The text says cane toads **breed quickly**. What does that mean?",["They run fast.", "They eat a lot.", "They have many young in a short time."],2,[7]),
  mq("vocab","The text says the toads **spread out** across Queensland. What does that mean?",["They went back where they came from.", "They stayed in one place.", "They moved into more and more places."],2,[4]),
  mq("focus","Why did the plan to stop the beetles fail?",["The toads did not like Queensland.", "The toads could not reach the beetles.", "There were no beetles left to eat."],1,[2, 3]),
  mq("focus","Why should you tell an adult if you find a cane toad?",["Cane toads are very rare.", "Cane toads can be poisonous.", "Cane toads make good pets."],1,[5, 8, 9]),
  mq("focus","Why do you think there are so many cane toads now?",["People keep bringing in more.", "One female can lay thousands of eggs.", "They only live for one year."],1,[7]),
  tf("True or false? Cane toads can climb up cane stalks.",1,[3])]},

{id:"x-relay",kind:"pass",title:"The last leg",lvl:4,grade:"4.0",focus:"Figurative language",paras:[2, 2, 3, 2, 2],
 lines:[
  "Nina was running the final leg of the relay at the district carnival.",
  "She stood on her mark with butterflies in her stomach.",
  "Her team had been written off before the race even started.",
  "The year before, they had finished dead last.",
  "When the baton came around the bend, her team was sitting in third place.",
  "Nina reached back and felt it slap into her palm.",
  "Then she went flat out.",
  "The girl in second place was only a stride ahead, but Nina reeled her in along the straight.",
  "At the line she threw herself forward, and the crowd went completely wild.",
  "Afterwards her coach shook her hand and told her she had run her heart out.",
  "“Nobody saw that coming,” he said."],
 ask:"Ask me a question about sports day.",
 write:"Pretend you are Nina. Write a message to your team about the race. Use one saying from the story.",
 qs:[
  mq("main","What is the main idea of this story?",["Nina's team did far better than people expected.", "Nina gets nervous before a race.", "Nina's coach came to the carnival."],0,[2, 8, 10]),
  mq("main","Which leg of the relay was Nina running?",["the final", "the first", "the second"],0,[0]),
  mq("main","Where was Nina's team when the baton reached her?",["third", "last", "first"],0,[4]),
  mq("vocab","The story says Nina **reeled her in**. What does that mean?",["Nina caught up to her.", "Nina fell behind her.", "Nina stopped running."],0,[7]),
  mq("vocab","The story says the girl was **a stride ahead**. What does that mean?",["a long way in front", "just behind", "about one step in front"],2,[7]),
  mq("focus","Nina had **butterflies in her stomach**. What does that mean?",["She felt hungry.", "She had eaten something bad.", "She felt nervous."],2,[1]),
  mq("focus","Nina's team had been **written off**. What does that mean?",["Their names had been crossed off the list.", "People thought they had no chance.", "People thought they would win easily."],1,[2, 3]),
  mq("focus","The coach said Nina **ran her heart out**. What does that mean?",["She hurt herself while running.", "She ran far too slowly.", "She gave the race everything she had."],2,[9]),
  tf("True or false? When a crowd **goes wild**, the crowd is quiet.",1,[8])]},

{id:"x-bogged",kind:"pass",title:"Bogged",lvl:4,grade:"4.4",focus:"Characters and actions",paras:[3, 3, 2, 3],
 lines:[
  "The track into the camp ground had turned to soup after a week of heavy rain.",
  "Dad changed down a gear and tried to keep the wheels turning.",
  "Halfway in the ute slowed and then stopped altogether, and the back wheels spun uselessly and threw mud across the windscreen.",
  "Dad got out and walked around the ute twice without saying a single word.",
  "Then he opened the tray and pulled out two long wooden boards.",
  "“Hop out,” he said to Mia, “and grab the shovel.”",
  "Mia dug the mud away from the back wheels while Dad slid a board underneath each one.",
  "The whole job took them about twenty minutes.",
  "Dad got back in, the engine growled, and the ute crawled out onto firmer ground.",
  "They arrived at the camp site an hour behind everybody else.",
  "Mia's arms ached and her shoes were ruined, but she could not stop talking about it."],
 ask:"Ask me a question about getting bogged.",
 write:"Pretend you are Mia. Write about the trip for your class news. Tell them what you did to help.",
 qs:[
  mq("main","What is the main idea of this story?",["Mia ruined a pair of shoes.", "Dad and Mia got the bogged ute out of the mud.", "It rained for a whole week."],1,[2, 6, 8]),
  mq("main","What did Dad pull out of the tray?",["two long boards", "a tow rope", "a shovel"],0,[4]),
  mq("main","How long did the whole job take?",["five minutes", "about twenty minutes", "a whole hour"],1,[7]),
  mq("vocab","The story says the track had **turned to soup**. What does that mean?",["It was very wet and soft.", "It was hot.", "It was easy to drive on."],0,[0]),
  mq("vocab","The story says the ute **crawled out**. What does that mean?",["It rolled backwards.", "It moved out very slowly.", "It moved out very fast."],1,[8]),
  mq("focus","Why did Dad walk around the ute twice without saying anything?",["He was working out what to do.", "He was looking for Mia.", "He wanted a rest."],0,[3, 4]),
  mq("focus","Why did Dad slide boards under the back wheels?",["to make the ute sit higher", "to keep the boards clean", "to give the wheels something to grip"],2,[6, 8]),
  mq("focus","How did Mia feel about the whole thing afterwards?",["excited", "bored", "frightened"],0,[10]),
  tf("True or false? Dad and Mia arrived at the camp site on time.",1,[9])]},

{id:"x-sunsafe",kind:"pass",title:"More than sunscreen",lvl:4,grade:"4.6",focus:"Making inferences",paras:[1, 3, 3, 2, 3],
 lines:[
  "Australian children hear about sun safety from the day they start school, and there is a good reason for it.",
  "Sunburn is not caused by heat.",
  "It is caused by ultraviolet light, which you cannot see or feel.",
  "That is why you can be burnt on a cool, cloudy day.",
  "The UV level is highest in the middle of the day.",
  "Shade cuts the amount of UV that reaches your skin, but light also bounces off sand, water and concrete.",
  "Shade on its own is not enough.",
  "Sunscreen needs to go on twenty minutes before you head outside.",
  "It has to go on again every two hours, and after you swim or towel off.",
  "A hat that shades your face, ears and neck does far more than a cap.",
  "Sunglasses matter too, because ultraviolet light can damage your eyes.",
  "None of these things work on their own, but together they do."],
 ask:"Ask me a question about sun safety.",
 write:"Write three sun safety rules for your school. Next to each rule, say why it matters.",
 qs:[
  mq("main","What is the main idea of this text?",["Sunscreen is the only thing that matters.", "Australia is a hot country.", "Staying safe in the sun takes several things working together."],2,[6, 11]),
  mq("main","How long before you go outside should sunscreen go on?",["as you walk out the door", "twenty minutes", "two hours"],1,[7]),
  mq("main","When is the UV level at its highest?",["early in the morning", "in the middle of the day", "late in the afternoon"],1,[4]),
  mq("vocab","The text says light **bounces off** sand and water. What does that mean?",["The light soaks into it.", "The light stops there.", "The light comes back off it."],2,[5]),
  mq("vocab","The text says a hat **does far more than** a cap. What does that mean?",["A hat protects much more of you.", "A hat is harder to wear.", "A cap costs more."],0,[9]),
  mq("focus","Why can you be burnt on a cool, cloudy day?",["Burning comes from UV, not from heat.", "Cool days have no shade.", "Sunscreen does not work when it is cool."],0,[1, 2, 3]),
  mq("focus","Why do you need to put sunscreen on again after a swim?",["It comes off in the water.", "It changes colour.", "It gets too old."],0,[8]),
  mq("focus","Why is sitting in the shade not enough on its own?",["UV bounces off other things and still reaches you.", "Shade moves during the day.", "Shade is too cold."],0,[5, 6]),
  tf("True or false? You can feel ultraviolet light on your skin.",1,[2])]},

{id:"x-busker",kind:"pass",title:"The busker",lvl:4,grade:"4.5",focus:"Figurative language",paras:[2, 2, 2, 3],
 lines:[
  "Sam had been teaching himself guitar in his bedroom for nearly two years.",
  "His sister kept telling him that he should busk at the Saturday markets.",
  "Sam dragged his feet for a month, because the thought of playing in front of strangers made his palms sweat.",
  "In the end his sister called his bluff and booked him a spot.",
  "Sam set up beside the fruit stall and played his first song to nobody at all.",
  "By the third song a few people had stopped to listen, and by the fifth there was a small crowd.",
  "A woman dropped twenty dollars into his case and told him to keep at it.",
  "Sam played for two hours straight, made eighty dollars, and completely lost his voice.",
  "On the way home his sister said, “Told you so,” and Sam let it slide."],
 ask:"Ask me a question about busking.",
 write:"Pretend you are Sam. Write a message to your sister about the day. Use one saying from the story.",
 qs:[
  mq("main","What is the main idea of this story?",["The markets are held on Saturdays.", "Sam finally tried busking and it went well.", "Sam has an older sister."],1,[3, 5, 7]),
  mq("main","How long had Sam been teaching himself guitar?",["two months", "nearly two years", "two hours"],1,[0]),
  mq("main","How much money did Sam make?",["eighty dollars", "nothing at all", "twenty dollars"],0,[7]),
  mq("vocab","The story says Sam played for two hours **straight**. What does that mean?",["He played very fast.", "He played without stopping.", "He played in a straight line."],1,[7]),
  mq("vocab","The story says Sam **set up** beside the fruit stall. What does that mean?",["He stood up.", "He packed away.", "He got himself ready to play."],2,[4]),
  mq("focus","Sam **dragged his feet** for a month. What does that mean?",["He hurt his feet.", "He walked slowly to the markets.", "He kept putting it off."],2,[2]),
  mq("focus","His sister **called his bluff**. What does that mean?",["She made him prove he would really do it.", "She rang him on the phone.", "She told him he was wrong."],0,[3]),
  mq("focus","Sam **let it slide**. What does that mean?",["He let go of his guitar.", "He did not make a fuss about it.", "He slipped over."],1,[8]),
  tf("True or false? If something makes your **palms sweat**, you feel calm and relaxed.",1,[2])]}
];

/* Each question is tagged with the app's own question type and Blank level so Passages scores
   feed the same Progress charts and session summary as the other levels.
   One focus skill runs through a passage's focus section, so the whole section takes one type. */
const FOCUS_T={"Characters and actions":"why","Making inferences":"think","Figurative language":"word"};
const PASS_B={literal:2,main:3,word:3,why:4,think:4};
const PSHORT={literal:"Detail",main:"Main idea",word:"Word",why:"Why",think:"Thinking"};
PASSAGES.forEach(p=>{
  p.sec=["main","vocab","focus"];
  p.secname={main:SECNAME.main,vocab:SECNAME.vocab,focus:p.focus};
  let firstMain=true;
  p.qs.forEach(q=>{
    if(q.sec==="vocab")q.t="word";
    else if(q.sec==="focus")q.t=FOCUS_T[p.focus]||"think";
    else{q.t=firstMain?"main":"literal";firstMain=false}
    q.b=PASS_B[q.t];
    q.s=PSHORT[q.t];
  });
});
