/* Short texts for older students. Original texts, Australian English. qar = question source (Raphael's Question Answer Relationships, as used by Kelso). */
const BT={literal:2,why:4,feel:3,next:4,where:4,think:4,word:3,say:3,you:4,main:4};
const tx=(t,qar,s,q,c,k,ex,r)=>{const o={t,qar,s,q,c,k,ex,b:BT[t]};if(r)o.r=r;return o};
const RT="Right There",TS="Think and Search",AM="Author and Me",OM="On My Own";
const TEXTS=[
{id:"t-groupchat",kind:"text",genre:"Story",title:"The group chat",paras:[3,5,1],clunks:["scrolled","assumed"],lines:[
 "Maya’s phone buzzed all through dinner.","By the time she picked it up, the group chat had forty new messages.","They were all about Saturday: who was bringing snacks, which movie, whose mum was driving.",
 "Maya scrolled up, then down, then up again.","Nobody had asked what she was doing on Saturday.","She typed, “Sounds fun,” then deleted it.","She typed, “What time?” and deleted that too.","In the end she put her phone face down and told Mum she had too much homework to go anywhere this weekend.",
 "Later, a message came through from Priya, just to her: “You’re coming Saturday, right? I assumed you knew!”"],qs:[
 tx("literal",RT,"How many messages?","How many new messages were in the group chat?",[1],"It’s right there in the text.",["Forty","A lot","Off track"]),
 tx("literal",RT,"About what?","What were the messages about?",[2],"It’s right there in the text.",["Plans for Saturday: snacks, the movie, lifts","Saturday","Off track"]),
 tx("feel",AM,"How did Maya feel?","How did Maya feel when she read the chat?",[3,4],"Seeing friends plan something without you feels like being left out.",["Left out or hurt",P1,"Excited"],"nobody had asked what she was doing"),
 tx("why",TS,"Why delete them?","Why did Maya type messages and then delete them?",[4,5,6],"People hold back when they are not sure they are welcome.",["She wasn’t sure she was invited","She changed her mind","Off track"]),
 tx("why",AM,"Too much homework?","Did Maya really have too much homework?",[7],"People sometimes give an excuse to hide hurt feelings.",["No, it was an excuse","Maybe","Yes"],"she said it straight after feeling left out"),
 tx("word",TS,"What’s “assumed”?","What does “assumed” mean in Priya’s message?",[8],"Priya thought Maya already knew, without checking.",["Thought it was true without checking","Thought","Off track"]),
 tx("next",AM,"What next?","What do you think Maya will do after Priya’s message?",[8],"Finding out you were wanted all along is a relief.",["Reply that she’s coming, feeling relieved","Go to the movie","Unrelated"]),
 tx("you",OM,"What else could she do?","What could Maya have done instead of putting her phone down?",[4],"Asking one person directly is easier than asking a whole group.",["Message one friend and ask","Say something in the chat","Nothing, or off track"])]},
{id:"t-firstshift",kind:"text",genre:"Story",title:"First shift",paras:[2,2,3,3],clunks:["creased","lunch rush","came back"],lines:[
 "Dan’s uniform shirt was still creased from the packet.","He got to the café twenty minutes early and stood outside, reading the menu in the window for the third time.",
 "Inside, the manager handed him an apron and pointed at the coffee machine.","“You’ll pick it up,” she said, already walking away.",
 "The first customer wanted a flat white.","Dan pressed a button, and milk hissed everywhere.","His ears went red.",
 "A girl in the same apron slid in beside him, wiped the bench without a word, and showed him the steam dial.","“Everyone floods it on day one,” she said.","By the lunch rush, Dan had made eleven coffees and only one of them came back."],qs:[
 tx("literal",RT,"How early?","How early did Dan get to the café?",[1],"It’s right there in the text.",["Twenty minutes","Early","Off track"]),
 tx("literal",RT,"First order?","What did the first customer want?",[4],"It’s right there in the text.",["A flat white","A coffee","Off track"]),
 tx("where",TS,"First day?","Was this Dan’s first day in the job?",[0,8],"New uniforms come folded in a packet.",["Yes, his first day","Probably","No"],"his shirt was still creased and the girl said “day one”"),
 tx("feel",AM,"Feeling outside?","How did Dan feel while he waited outside?",[1],"Arriving very early and re-reading things are signs of nerves.",["Nervous",P1,"Relaxed"],"he was twenty minutes early and read the menu three times"),
 tx("why",AM,"Why red ears?","Why did Dan’s ears go red?",[5,6],"People go red when they are embarrassed.",["He was embarrassed about the mess","He was hot","Off track"]),
 tx("think",AM,"Why say that?","Why did the girl say, “Everyone floods it on day one”?",[7,8],"People share that a mistake is normal to make someone feel better.",["To make him feel better, it’s a normal mistake","To be nice","Off track"]),
 tx("word",TS,"“Came back”?","What does “only one of them came back” mean?",[9],"Customers return a coffee when it isn’t right.",["Only one customer returned their coffee","One was wrong","Off track"]),
 tx("you",OM,"What helps you?","What helps you when you start something new?",[7],"Everyone has their own way of settling in.",["A strategy, with a reason","A strategy","Off track"])]},
{id:"t-charger",kind:"text",genre:"Story",title:"The borrowed charger",paras:[2,2,5],clunks:["per cent","timetable"],lines:[
 "“Have you seen my charger?” Leila called down the hall.","No answer came from Sam’s room, but his door, which had been open a minute ago, was now shut.",
 "Leila checked her desk, her schoolbag and the kitchen bench.","Her phone was on four per cent, and the bus timetable was on her phone.",
 "She knocked on Sam’s door.","“It’s not in here,” he said, before she had asked anything.","A thin white cable ran from under his doona to the power point.","Leila looked at the cable, then at her brother, and raised one eyebrow.","“I was going to give it back,” Sam said."],qs:[
 tx("literal",RT,"Looking for what?","What was Leila looking for?",[0],"It’s right there in the text.",["Her charger","Something of hers","Off track"]),
 tx("literal",RT,"How much battery?","How much battery did her phone have?",[3],"It’s right there in the text.",["Four per cent","Not much","Off track"]),
 tx("why",TS,"Who had it?","Who had the charger?",[5,6,8],"A cable going under a doona is being used by whoever is in the bed.",["Sam",P1,"Leila, or off track"],"a cable ran from under his doona, and he said he’d give it back"),
 tx("why",AM,"Why shut the door?","Why did Sam shut his door?",[1],"People hide things they know they shouldn’t have.",["He didn’t want Leila to see he had it","He wanted quiet","Off track"]),
 tx("think",TS,"Why was that strange?","Why was “It’s not in here” a strange thing to say?",[4,5],"Answering before you are asked shows you already know the question.",["She hadn’t asked yet, so he gave himself away","He was lying","Off track"]),
 tx("feel",AM,"How did Leila feel?","How did Leila feel when she saw the cable?",[6,7],"A raised eyebrow says “really?” without words.",["Annoyed, or not surprised",P1,"Happy"],"she raised one eyebrow at him"),
 tx("why",TS,"Why did 4% matter?","Why did it matter that her phone was on four per cent?",[3],"A phone that dies can’t show you a timetable.",["She needed it for the bus timetable and it was about to die","It was low","Off track"]),
 tx("you",OM,"What’s fair?","What would be a fair thing for Sam to do next?",[8],"When you take something without asking, you give it back and say sorry.",["Give it back, say sorry, and ask next time","Give it back","Nothing"])]},
{id:"t-magpies",kind:"text",genre:"Information",title:"Why magpies swoop",paras:[2,3,2,2],clunks:["guards","threat","drive it away"],lines:[
 "Every spring, some Australian magpies swoop at people who walk or ride past.","It can be frightening, but the bird is not being mean.",
 "Magpies nest from about August to October.","While there are eggs or chicks in the nest, a parent bird guards the area around it.","Anything that comes too close is treated as a threat, and the magpie dives at it to drive it away.",
 "Most magpies never swoop at all.","The ones that do usually stop once their chicks have left the nest.",
 "If you know where a nest is, the simplest fix is to take a different path for a few weeks.","If you can’t, walk quickly, stay calm, and get off your bike and wheel it."],qs:[
 tx("literal",RT,"When do they nest?","When do magpies nest?",[2],"It’s right there in the text.",["About August to October","In spring","Off track"]),
 tx("literal",RT,"What about your bike?","What should you do with your bike?",[8],"It’s right there in the text.",["Get off and wheel it","Walk","Off track"]),
 tx("why",TS,"Why swoop?","Why do magpies swoop?",[3,4],"Parents protect their babies.",["To protect their eggs or chicks from a threat","To scare people","They are mean"]),
 tx("why",TS,"Why does it stop?","Why does the swooping stop after a few weeks?",[6,3],"With no chicks in the nest, there is nothing left to guard.",["The chicks have left the nest","Spring ends","Off track"]),
 tx("word",AM,"“Drive it away”?","What does “drive it away” mean here?",[4],"The magpie wants the threat to leave.",["Make it leave","Chase it","Drive a car"]),
 tx("think",AM,"How does it see a jogger?","A magpie swoops a jogger. How does the magpie see the jogger?",[4],"The bird can’t tell a jogger from a danger to its nest.",["As a threat to its nest","As something bad","As food, or off track"]),
 tx("next",AM,"Nest above the bike racks?","A school finds a nest above its bike racks in September. What should it do?",[7,8],"The advice is to avoid the nest for a few weeks, or walk bikes past.",["Use another spot for a few weeks, or have students wheel bikes past","Be careful","Remove the bird, or off track"]),
 tx("main",TS,"Main idea?","What is the main idea of this text?",[1,3,7],"The main idea is what most of the sentences are about.",["Magpies swoop to protect their nests, and you can avoid it","Magpies swoop","Off track"])]},
{id:"t-rips",kind:"text",genre:"Information",title:"Rip currents",paras:[2,2,3,2],clunks:["current","panic","signal"],lines:[
 "A rip is a strong current of water flowing out to sea.","Rips form when waves push water onto the beach and it has to find a way back out.",
 "From the sand, a rip often looks like the calmest part of the water: darker, with fewer breaking waves.","That is why people choose to swim there.",
 "A rip won’t pull you under, but it can carry you a long way from shore very quickly.","People get into trouble when they panic and try to swim straight back against it.","They tire out before they get anywhere.",
 "If you are caught, stay calm, float, and raise one arm to signal for help.","Better still, swim between the red and yellow flags, where lifesavers have checked the water."],qs:[
 tx("literal",RT,"What is a rip?","What is a rip?",[0],"It’s right there in the text.",["A strong current flowing out to sea","Strong water","Off track"]),
 tx("literal",RT,"What if you’re caught?","What should you do if you are caught in a rip?",[7],"It’s right there in the text.",["Stay calm, float, and raise an arm","Stay calm","Swim hard, or off track"]),
 tx("why",TS,"Why swim in one?","Why do people swim in rips without knowing?",[2,3],"Calm-looking water seems like the safe choice.",["Rips look like the calmest water","They can’t see them","Off track"]),
 tx("why",TS,"Why not swim back?","Why is swimming straight back against a rip a bad idea?",[5,6],"You can’t out-swim water that is stronger than you.",["The current is too strong, so you tire out","It’s hard","Off track"]),
 tx("word",AM,"“Signal for help”?","What does “signal for help” mean here?",[7],"A raised arm can be seen from the beach.",["Show people on the beach that you need help","Wave","Off track"]),
 tx("next",AM,"Calm patch or flags?","You see a calm, dark patch of water away from the flags. Should you swim there?",[2,8],"The text says rips look calm and dark, and the flags mark checked water.",["No, it could be a rip. Swim between the flags","Maybe","Yes, it looks calm"]),
 tx("think",AM,"Why “better still”?","Why does the writer say “better still” before the last sentence?",[7,8],"Not getting into danger beats getting out of it.",["Avoiding a rip is better than escaping one","It’s a good idea","Off track"]),
 tx("main",TS,"Main idea?","What is the main idea of this text?",[2,4,8],"The main idea is what most of the sentences are about.",["Rips are dangerous because they look calm, and there are ways to stay safe","Rips are dangerous","Off track"])]},
{id:"t-sleep",kind:"text",genre:"Information",title:"Sleep and screens",paras:[2,4,2,1],clunks:["melatonin","hormone","delay","alert"],lines:[
 "Most teenagers need about eight to ten hours of sleep a night, and many get less.","One reason is the phone on the pillow.",
 "As it gets dark, your brain releases melatonin, a hormone that makes you feel sleepy.","Bright light from a screen held close to your face can delay that signal.","So can whatever is on the screen.","A tense game or an argument in a group chat keeps your mind alert long after you put the phone down.",
 "The effects show up the next day.","Tired students find it harder to concentrate, remember what they learned, and keep their mood steady.",
 "Sleep researchers suggest charging your phone outside the bedroom and stopping screens about an hour before bed."],qs:[
 tx("literal",RT,"How much sleep?","How much sleep do most teenagers need?",[0],"It’s right there in the text.",["About eight to ten hours","A lot","Off track"]),
 tx("literal",RT,"What is melatonin?","What is melatonin?",[2],"It’s right there in the text.",["A hormone that makes you feel sleepy","Something for sleep","Off track"]),
 tx("why",TS,"Two ways?","What are two ways a phone can keep you awake?",[3,4,5],"The text gives one reason about light and one about what you are looking at.",["The bright light delays feeling sleepy, and what’s on it keeps your mind alert","One of the two","Off track"]),
 tx("word",AM,"“Delay that signal”?","What does “delay that signal” mean?",[3],"Delay means make something happen later.",["Make the sleepy feeling come later","Stop it","Off track"]),
 tx("why",AM,"Why would a fight keep you up?","Why would an argument in a group chat keep you awake?",[5],"Strong feelings make it hard to switch off.",["You keep thinking about it and feel wound up","It’s annoying","Off track"]),
 tx("next",AM,"Scrolling till 1 am?","Jay scrolls until 1 am the night before a maths test. What might happen?",[7],"The text says tired students struggle to concentrate and remember.",["He will find it harder to concentrate and remember","He will be tired","He will do better"]),
 tx("main",TS,"Main idea?","What is the main idea of this text?",[1,6,8],"The main idea is what most of the sentences are about.",["Screens before bed cut into teenagers’ sleep, and simple habits help","Sleep matters","Off track"]),
 tx("you",OM,"Realistic for you?","Is keeping your phone outside the bedroom realistic for you? Why or why not?",[8],"Any opinion is fine if you can back it up.",["An opinion, with a reason","An opinion","Off track"])]}
];
