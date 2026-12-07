/* Sentence builder for Pick from 3. After the child picks the right card, the sentence is built
   tile by tile: who, verb, the answer, a link word, then a reason picked from three picture cards.
   Feelings use "because" (the cause). Places use "I know because I can see" (the evidence in the photo).
   All drawings and wording are original. */
Object.assign(PIC,{
 coins:pi('<ellipse cx="48" cy="70" rx="26" ry="10"/><path d="M22 70v-10M74 70v-10"/><ellipse cx="48" cy="60" rx="26" ry="10"/><path d="M22 60v-10M74 60v-10"/><ellipse cx="48" cy="50" rx="26" ry="10"/><circle cx="48" cy="26" r="14"/><path d="M48 18v16M42 22h12"/>'),
 couch:pi('<path d="M14 50V36a8 8 0 0 1 16 0v14M66 50V36a8 8 0 0 1 16 0v14"/><path d="M14 50h68v22H14Z"/><path d="M26 72v8M70 72v8"/><path d="M30 50v-6h36v6"/>'),
 desk:pi('<path d="M10 42h76"/><path d="M18 42v34M78 42v34"/><path d="M34 42v18h28V42"/><path d="M30 30h26v12H30Z"/>'),
 cake:pi('<path d="M18 52h60v28H18Z"/><path d="M18 64h60"/><path d="M34 52V38M48 52V34M62 52V38"/><path d="M34 32q4-6 0-10M48 28q4-6 0-10M62 32q4-6 0-10"/>'),
 tv:pi('<path d="M12 22h72v46H12Z"/><path d="M34 80h28M48 68v12"/><path d="M26 36l14 9-14 9Z"/>'),
 tissue:pi('<path d="M20 44h30v38H20Z"/><path d="M28 44V30h14v14"/><path d="M35 30V20"/><path d="M60 38h20v44H60Z"/><path d="M70 50v16M62 58h16"/>'),
 trumpet:pi('<path d="M14 40v16"/><path d="M14 48h34l24-16v32L48 48"/><path d="M52 36v10M62 32v12"/><path d="M78 28q8 8 0 16M86 22q12 14 0 28"/>'),
 paper:pi('<path d="M24 12h48v72H24Z"/><path d="M36 32h24M36 46h24M36 60h14"/>'),
 bike:pi('<circle cx="24" cy="62" r="16"/><circle cx="72" cy="62" r="16"/><path d="M24 62l14-26h18l14 26M38 36h16M52 36l8 12"/>'),
 trophy:pi('<path d="M30 16h36v22a18 18 0 0 1-36 0Z"/><path d="M30 22H18v8a12 12 0 0 0 12 12M66 22h12v8a12 12 0 0 1-12 12"/><path d="M48 56v14M32 82h32l-4-12H36Z"/>'),
 box:pi('<path d="M14 34h68v48H14Z"/><path d="M14 34l10-16h48l10 16"/><path d="M48 18v16"/><path d="M38 50h20"/>'),
 game:pi('<path d="M12 28h72v44H12Z"/><path d="M12 50h72M48 28v44"/><circle cx="30" cy="39" r="6"/><circle cx="66" cy="61" r="6"/>'),
 dog:pi('<path d="M22 34l-4-18 18 8"/><path d="M74 34l4-18-18 8"/><path d="M24 40a24 22 0 0 1 48 0v12a24 24 0 0 1-48 0Z"/><circle cx="38" cy="48" r="3.5" fill="currentColor"/><circle cx="58" cy="48" r="3.5" fill="currentColor"/><path d="M48 60v6M40 70q8 8 16 0"/>'),
 pinata:pi('<path d="M48 8v14"/><path d="M26 34h44l-6 34H32Z"/><path d="M26 34l-14-8M70 34l14-8"/><path d="M32 68l-6 16M64 68l6 16M48 68v18"/>'),
 handup:pi('<path d="M40 86V54l-10-8"/><path d="M40 54V22a6 6 0 0 1 12 0v22"/><path d="M52 44v-6a6 6 0 0 1 12 0v22a24 24 0 0 1-24 24"/>'),
 bubble:pi('<circle cx="34" cy="56" r="20"/><circle cx="66" cy="32" r="12"/><circle cx="72" cy="66" r="8"/><path d="M28 46a8 8 0 0 1 8-6"/>'),
 bag:pi('<path d="M18 32h60l-6 50H24Z"/><path d="M36 32V22a12 12 0 0 1 24 0v10"/>'),
 book:pi('<path d="M48 28v50"/><path d="M48 28q-14-10-36-8v50q22-2 36 8"/><path d="M48 28q14-10 36-8v50q-22-2-36 8"/>'),
 backpack:pi('<path d="M22 36a26 26 0 0 1 52 0v46H22Z"/><path d="M38 36V26a10 10 0 0 1 20 0v10"/><path d="M34 60h28v22H34Z"/><path d="M48 66v8"/>'),
 map:pi('<path d="M10 24l26-10v58L10 82Z"/><path d="M36 14l24 10v58L36 72Z"/><path d="M60 24l26-10v58L60 82Z"/>')
});

/* One entry per picture, one object per question, in the same order as PICKS.
   w = who, vb = the verb, ans = the answer once they have picked it, lk = the link word,
   r = three reason cards, a = the right one. */
const sq=(w,vb,ans,lk,r,a)=>({w,vb,ans,lk,r,a});
const SB={
 "k-piggybank":[
  sq("The boy","feels","happy","because",[["ball","he lost his ball"],["bed","he has to go to bed"],["coins","he has lots of coins"]],2),
  sq("The boy","is","at home","I know because I can see",[["beach","sand and water"],["couch","a lounge room"],["desk","school desks"]],1)],
 "k-sand":[
  sq("The boy","feels","happy","because",[["hurt","he fell over"],["beach","he is playing in the sand"],["bed","he is tired"]],1),
  sq("They","are","at the beach","I know because I can see",[["desk","school desks"],["beach","sand and water"],["couch","a lounge room"]],1)],
 "k-bedtime":[
  sq("The girl","feels","sleepy","because",[["game","she is playing a game"],["cake","it is her birthday"],["bed","she is tucked into bed"]],2),
  sq("The girl","is","in bed","I know because I can see",[["bag","shopping bags"],["beach","sand and water"],["bed","a blanket and a pillow"]],2)],
 "k-candles":[
  sq("The boy","feels","happy","because",[["cake","it is his birthday cake"],["hurt","he hurt his hand"],["tissue","he is sick"]],0)],
 "k-biggame":[
  sq("They","feel","excited","because",[["bed","they are going to sleep"],["tissue","they are sick"],["tv","their team is playing"]],2),
  sq("They","are","at home","I know because I can see",[["couch","a couch and a TV"],["beach","sand and water"],["desk","school desks"]],0)],
 "k-sickday":[
  sq("They","feel","sick","because",[["cake","they are having a party"],["tissue","they have tissues and medicine"],["ball","they are playing outside"]],1),
  sq("They","are","in bed","I know because I can see",[["bag","shopping bags"],["bed","a bed and a pillow"],["park","a playground"]],1)],
 "k-trumpet":[
  sq("The grown-ups","feel","cross","because",[["cake","it is a party"],["trumpet","the trumpet is very loud"],["bed","they had a sleep"]],1),
  sq("They","are","at home","I know because I can see",[["couch","a lounge room table"],["desk","school desks"],["beach","sand and water"]],0)],
 "k-test":[
  sq("The girl","feels","worried","because",[["ball","she is playing"],["cake","it is her birthday"],["paper","she has a hard test"]],2),
  sq("They","are","at school","I know because I can see",[["desk","desks in rows"],["couch","a couch"],["beach","sand and water"]],0)],
 "k-biketrack":[
  sq("The rider","feels","hurt","because",[["cake","it is a party"],["bed","they are in bed"],["bike","the bike fell over"]],2),
  sq("They","are","in the bush","I know because I can see",[["bush","trees all around"],["desk","school desks"],["bag","shopping bags"]],0)],
 "k-trophy":[
  sq("They","feel","excited","because",[["tissue","they are sick"],["trophy","they won the trophy"],["bed","they are sleepy"]],1),
  sq("They","are","on a sports field","I know because I can see",[["field","a big grass field"],["couch","a lounge room"],["bed","a bed"]],0)],
 "k-moving":[
  sq("The boy","feels","excited","because",[["hurt","he hurt his leg"],["box","they are moving to a new house"],["tissue","he is sick"]],1)],
 "k-learning":[
  sq("The girl","feels","happy","because",[["bike","she can ride her bike"],["hurt","she fell off"],["tissue","she is sick"]],0),
  sq("They","are","at the park","I know because I can see",[["desk","school desks"],["bush","a path and trees"],["bag","shopping bags"]],1)],
 "k-boardgame":[
  sq("The woman","feels","happy","because",[["game","she is playing a game"],["bed","she wants to sleep"],["hurt","she hurt her hand"]],0)],
 "k-dogwalk":[
  sq("The girl","feels","happy","because",[["ball","she lost her ball"],["dog","she is walking her dog"],["tissue","she is sick"]],1)],
 "k-pinata":[
  sq("The children","feel","excited","because",[["bed","they are going to bed"],["pinata","they are going to hit the pi\u00f1ata"],["tissue","they are sick"]],1),
  sq("They","are","at the park","I know because I can see",[["bush","grass and trees"],["couch","a couch"],["desk","school desks"]],0)],
 "k-handsup":[
  sq("They","feel","excited","because",[["tissue","they are sick"],["bed","they are tired"],["handup","they know the answer"]],2),
  sq("They","are","at school","I know because I can see",[["desk","desks and pencil cases"],["beach","sand and water"],["couch","a couch"]],0)],
 "k-bubbles":[
  sq("They","feel","happy","because",[["bubble","they are blowing bubbles"],["hurt","they fell over"],["bed","they are in bed"]],0)],
 "k-donut":[
  sq("The dog","wants","the donut","because",[["donut","the donut is right on his nose"],["ball","he has a ball to play with"],["bed","he is fast asleep"]],0)],
 "k-shopping":[
  sq("The girl","feels","excited","because",[["hurt","she hurt her knee"],["bed","she is sleepy"],["shops","she can see something she wants"]],2),
  sq("They","are","at the shops","I know because I can see",[["beach","sand and water"],["bag","lots of shopping bags"],["bed","a bed"]],1)],
 "k-storytime":[
  sq("They","are","in bed","I know because I can see",[["book","a bed and a book"],["desk","school desks"],["beach","sand and water"]],0)],
 "k-map":[
  sq("They","feel","worried","because",[["cake","it is a party"],["trophy","they won a prize"],["map","they do not know the way"]],2)],
 "k-homefromschool":[
  sq("The boy","feels","happy","because",[["hurt","he hurt his arm"],["backpack","he is home from school"],["tissue","he is sick"]],1),
  sq("The boy","is","at home","I know because I can see",[["beach","sand and water"],["desk","school desks"],["home","the front door of his house"]],2)],
 "k-asleep":[
  sq("The girl","feels","sleepy","because",[["cake","it is her birthday"],["ball","she is playing"],["book","her head is on her books"]],2),
  sq("The girl","is","at school","I know because I can see",[["bed","a bed at home"],["beach","sand and water"],["desk","desks and books"]],2)]
};
const SB_LVL={0:"Off",1:"Read it together",2:"Pick the feeling",3:"Pick the reason",4:"Feeling and reason"};
