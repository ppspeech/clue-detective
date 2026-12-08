/* Colourful semantics sentence level. Original drawings and wording.
   Role colours follow the usual colourful semantics scheme: who orange, doing yellow,
   what green, where blue, when purple, why pink, what like teal. */
Object.assign(PIC,{
 /* people */
 child:pi('<circle cx="48" cy="24" r="12"/><path d="M28 86V56a20 20 0 0 1 40 0v30"/><path d="M48 64v22"/>'),
 children:pi('<circle cx="32" cy="26" r="11"/><path d="M16 86V58a16 16 0 0 1 32 0v28"/><circle cx="68" cy="30" r="10"/><path d="M54 86V62a14 14 0 0 1 28 0v24"/>'),
 grownup:pi('<circle cx="48" cy="18" r="11"/><path d="M22 88V48a26 26 0 0 1 52 0v40"/><path d="M48 62v26"/>'),
 teacher:pi('<circle cx="34" cy="22" r="11"/><path d="M14 88V54a20 20 0 0 1 40 0v34"/><path d="M62 24h24v34H62Z"/><path d="M68 34h12M68 44h12"/>'),
 baby:pi('<circle cx="48" cy="34" r="20"/><circle cx="41" cy="33" r="3" fill="currentColor"/><circle cx="55" cy="33" r="3" fill="currentColor"/><path d="M42 42q6 5 12 0"/><path d="M30 86V70a18 18 0 0 1 36 0v16"/>'),
 family:pi('<circle cx="24" cy="30" r="10"/><path d="M10 88V58a14 14 0 0 1 28 0v30"/><circle cx="60" cy="26" r="11"/><path d="M44 88V54a16 16 0 0 1 32 0v34"/><circle cx="84" cy="48" r="8"/><path d="M74 88V68a10 10 0 0 1 20 0v20"/>'),
 /* doing */
 rolling:pi('<rect x="18" y="40" width="60" height="14" rx="7"/><path d="M10 47h8M78 47h8"/><path d="M14 74h68"/><path d="M26 74q22-12 44 0"/>'),
 washing:pi('<path d="M20 44h56v38a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6Z"/><path d="M34 44V30a14 14 0 0 1 28 0v14"/><circle cx="30" cy="18" r="5"/><circle cx="62" cy="12" r="5"/><circle cx="76" cy="26" r="4"/>'),
 swimming:pi('<circle cx="30" cy="28" r="9"/><path d="M42 44l22-8 16 14"/><path d="M14 52q10-10 24-6"/><path d="M8 72q12-10 24 0t24 0t24 0"/><path d="M8 86q12-10 24 0t24 0t24 0"/>'),
 flying:pi('<path d="M58 8 82 32 58 56 34 32Z"/><path d="M58 8v48M34 32h48"/><path d="M58 56q-14 10-22 20"/><circle cx="26" cy="84" r="8"/>'),
 painting:pi('<path d="M30 10h14v44H30Z"/><path d="M30 54h14l-7 30Z"/><path d="M58 20h26v18H58Z"/><path d="M62 52h18M62 66h18"/>'),
 reading:pi('<path d="M48 30v52"/><path d="M48 30q-14-12-38-8v52q24-4 38 8"/><path d="M48 30q14-12 38-8v52q-24-4-38 8"/>'),
 building:pi('<path d="M14 54h34v32H14Z"/><path d="M48 30h34v56H48Z"/><path d="M22 54V36h18v18"/><path d="M58 44h14M58 60h14"/>'),
 sorting:pi('<path d="M18 36h40l-6 50H24Z"/><path d="M12 24h52"/><path d="M30 24V14h22v10"/><path d="M74 30v28M64 42l10-12 10 12"/>'),
 kicking:pi('<circle cx="30" cy="18" r="10"/><path d="M30 28v24l-12 22"/><path d="M30 52l20 10 4 18"/><circle cx="76" cy="70" r="14"/>'),
 walking:pi('<circle cx="52" cy="16" r="10"/><path d="M52 26v26"/><path d="M52 52l-16 32M52 52l16 32"/><path d="M52 34l-18 8M52 34l18 12"/>'),
 eating:pi('<path d="M18 12v34a8 8 0 0 0 16 0V12M26 12v34"/><path d="M26 46v38"/><path d="M66 12c-8 0-12 10-12 22s4 14 12 14 12-2 12-14-4-22-12-22Z"/><path d="M66 48v36"/>'),
 sleeping:pi('<circle cx="40" cy="52" r="26"/><path d="M28 48q6 6 12 0M46 48q6 6 12 0"/><path d="M32 66q8 6 16 0"/><path d="M66 12h16l-16 16h16" stroke-width="3"/>'),
 running:pi('<circle cx="60" cy="16" r="10"/><path d="M60 26l-14 16 10 14 4 24"/><path d="M46 42l-20 6"/><path d="M56 56l-20 28"/><path d="M60 50l20 10"/>'),
 /* things */
 dough:pi('<ellipse cx="48" cy="62" rx="32" ry="16"/><rect x="20" y="22" width="56" height="12" rx="6"/><path d="M12 28h8M76 28h8"/>'),
 car:pi('<path d="M12 60h72"/><path d="M18 60V44l10-16h40l10 16v16"/><path d="M18 44h60"/><circle cx="30" cy="68" r="8"/><circle cx="66" cy="68" r="8"/>'),
 legs:pi('<path d="M34 10v34l-10 40"/><path d="M62 10v34l10 40"/><path d="M34 44h28"/><path d="M14 88h24M58 88h24"/>'),
 kite:pi('<path d="M50 8 78 36 50 64 22 36Z"/><path d="M50 8v56M22 36h56"/><path d="M50 64q-4 10-14 14t-14 10"/>'),
 pot:pi('<path d="M22 34h52l-6 50H28Z"/><path d="M16 34h64"/><path d="M34 50q14 10 28 0"/>'),
 toycar:pi('<path d="M14 58h68"/><path d="M20 58V48l8-12h40l8 12v10"/><circle cx="32" cy="66" r="8"/><circle cx="64" cy="66" r="8"/><path d="M48 36V22h14"/>'),
 bottles:pi('<path d="M30 40h18v44H30Z"/><path d="M34 40V26h10v14"/><path d="M36 20h6"/><path d="M56 48h18v36H56Z"/><path d="M60 48V36h10v12"/><path d="M62 30h6"/>'),
 bus:pi('<path d="M12 22h72v46H12Z"/><path d="M12 42h72"/><path d="M22 52h12M62 52h12"/><circle cx="28" cy="76" r="8"/><circle cx="68" cy="76" r="8"/>'),
 bread:pi('<path d="M14 46a16 16 0 0 1 16-16h36a16 16 0 0 1 0 32v22H14Z"/><path d="M30 30v54"/><path d="M50 36v12M64 36v12"/>'),
 present:pi('<path d="M14 42h68v44H14Z"/><path d="M10 28h76v14H10Z"/><path d="M48 28v58"/><path d="M48 28c-10-16-28-10-20 0M48 28c10-16 28-10 20 0"/>'),
 goal:pi('<path d="M12 28h72v40H12Z"/><path d="M26 28v40M48 28v40M70 28v40M12 48h72"/><circle cx="48" cy="80" r="10"/>'),
 recycle:pi('<path d="M34 22h28l12 20"/><path d="M74 42l-10 2 4-12"/><path d="M74 54 60 78H44"/><path d="M44 78l8-8-10-4"/><path d="M38 78 22 54l12-22"/><path d="M34 32l-2 10 12-2"/>'),
 /* what like */
 sticky:pi('<path d="M18 26h60v22H18Z"/><path d="M26 48q0 18 10 18t10-18"/><path d="M50 48q0 24 10 24t10-24"/><path d="M36 84v6M70 78v8"/>'),
 wet:pi('<path d="M48 12c14 20 24 30 24 44a24 24 0 0 1-48 0c0-14 10-24 24-44Z"/>'),
 muddy:pi('<path d="M10 70q12-14 24-6t24-10 28 4"/><path d="M10 86h76"/><circle cx="34" cy="50" r="5"/><circle cx="60" cy="40" r="4"/><circle cx="74" cy="56" r="3"/>'),
 big:pi('<path d="M10 14h76v68H10Z"/>'),
 little:pi('<path d="M36 36h24v24H36Z"/><path d="M12 12h12M72 12h12M12 84h12M72 84h12"/>'),
 nw:pi('<path d="M48 10 60 36 88 40 68 60 73 88 48 74 23 88 28 60 8 40 36 36Z"/>'),
 empty:pi('<path d="M26 20h44l-6 64H32Z"/><path d="M20 20h56"/><path d="M34 60h28" stroke-dasharray="6 6"/>'),
 round:pi('<circle cx="48" cy="48" r="34"/>'),
 square:pi('<path d="M14 14h68v68H14Z"/>'),
 /* places */
 kitchen:pi('<path d="M10 52h76v34H10Z"/><path d="M10 52V24h76v28"/><circle cx="30" cy="38" r="6"/><circle cx="60" cy="38" r="6"/><path d="M30 86V62h36v24"/>'),
 pool:pi('<path d="M8 60q12-10 24 0t24 0t24 0"/><path d="M8 78q12-10 24 0t24 0t24 0"/><path d="M26 56V24h12M70 56V24H58"/><path d="M26 40h44"/>'),
 driveway:pi('<path d="M30 86 44 20h8l14 66"/><path d="M48 32v10M48 52v10M48 72v8"/><path d="M8 86h80"/>'),
 garden:pi('<path d="M8 76h80"/><path d="M30 76V48"/><path d="M30 48a14 14 0 1 0-10-24 14 14 0 0 0 10 24Z"/><path d="M66 76V40"/><path d="M66 52q-14-4-14-16 14 0 14 16Zm0 0q14-4 14-16-14 0-14 16Z"/>'),
 /* when */
 morning:pi('<circle cx="48" cy="56" r="16"/><path d="M48 28v-8M24 56H14M82 56h-8M28 36l-6-6M68 36l6-6"/><path d="M8 76h80"/>'),
 night:pi('<path d="M62 14a30 30 0 1 0 22 42A26 26 0 0 1 62 14Z"/><path d="M26 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>'),
 bedtime:pi('<path d="M10 72V50h48a16 16 0 0 1 16 16v6"/><path d="M10 72h76M10 86v-14M86 86v-14"/><circle cx="30" cy="40" r="8"/><path d="M56 14h14l-14 14h14" stroke-width="3"/>'),
 afterschool:pi('<path d="M10 78V46h44v32Z"/><path d="M24 46V32h16v14"/><path d="M28 78V62h10v16"/><circle cx="72" cy="60" r="20"/><path d="M72 48v12l8 6"/>'),
 weekend:pi('<path d="M12 22h72v64H12Z"/><path d="M12 40h72M30 12v16M66 12v16"/><path d="M58 54h18v18H58Z"/>'),
 lunchtime:pi('<circle cx="36" cy="54" r="24"/><circle cx="36" cy="54" r="10"/><path d="M72 30v50M64 30v16a8 8 0 0 0 16 0V30"/>'),
 holidays:pi('<circle cx="68" cy="26" r="12"/><path d="M8 78h80"/><path d="M40 78V40"/><path d="M40 40q-18 0-26 10 12-20 26-10Zm0 0q18 0 26 10-12-20-26-10Z"/>'),
 /* other */
 windy:pi('<path d="M8 36h48a12 12 0 1 0-12-12"/><path d="M8 58h62a12 12 0 1 1-12 12"/><path d="M8 78h34"/>'),
 /* added with the Pexels scenes */
 drinking:pi('<circle cx="34" cy="20" r="10"/><path d="M20 86V48a14 14 0 0 1 28 0v38"/><path d="M62 30h22l-4 30H66Z"/><path d="M60 30h26"/><path d="M48 52l14-8"/>'),
 plate:pi('<ellipse cx="48" cy="52" rx="34" ry="22"/><ellipse cx="48" cy="52" rx="20" ry="12"/><path d="M14 52q0 10 6 16M82 52q0 10-6 16"/>'),
 milk:pi('<path d="M32 30h32v54a4 4 0 0 1-4 4H36a4 4 0 0 1-4-4Z"/><path d="M36 30V16h24v14"/><path d="M32 52h32"/>'),
 cereal:pi('<path d="M14 46h68l-8 34a6 6 0 0 1-6 4H28a6 6 0 0 1-6-4Z"/><path d="M8 46h80"/><path d="M62 42 78 12"/><path d="M72 18l12 6-10 10Z"/>'),
 dinner:pi('<ellipse cx="44" cy="54" rx="28" ry="18"/><ellipse cx="44" cy="54" rx="15" ry="9"/><path d="M78 20v64"/><path d="M70 20v16a8 8 0 0 0 16 0V20"/>'),
 table:pi('<path d="M8 38h80"/><path d="M8 38v8h80v-8"/><path d="M20 46v40M76 46v40"/><path d="M34 26h28v12H34Z"/>'),
 soapy:pi('<circle cx="30" cy="62" r="18"/><circle cx="60" cy="52" r="13"/><circle cx="74" cy="72" r="9"/><circle cx="46" cy="30" r="8"/><path d="M24 54a8 8 0 0 1 8-6"/>'),
 hot:pi('<path d="M20 54h56l-6 30H26Z"/><path d="M14 54h68"/><path d="M34 40q-6-8 0-16t0-14"/><path d="M50 40q-6-8 0-16t0-14"/><path d="M66 40q-6-8 0-16t0-14"/>'),
 strong:pi('<path d="M12 68V52a10 10 0 0 1 20 0v6"/><path d="M32 58q16-26 34-10t10 34H42"/><path d="M42 82H18a6 6 0 0 1 0-14h24"/><path d="M58 36q10 4 12 16"/>'),
 afterdinner:pi('<ellipse cx="32" cy="50" rx="22" ry="14"/><ellipse cx="32" cy="50" rx="11" ry="7"/><circle cx="70" cy="60" r="20"/><path d="M70 48v12l8 6"/>'),
 holding:pi('<path d="M10 60q14-16 30-10l22 8"/><path d="M18 60l-6 18a8 8 0 0 0 8 10h44a8 8 0 0 0 8-10l-6-18"/><circle cx="58" cy="26" r="14"/><path d="M74 44q12 4 12 16"/>'),
 dinnertime:pi('<circle cx="34" cy="52" r="24"/><path d="M34 36v16l10 8"/><path d="M72 22v62M64 22v16a8 8 0 0 0 16 0V22"/>')
});

/* Ten photos, each with seven roles. Every option is [icon, words]; "what" is [icon, lead, noun]
   so an adjective can slot inside the noun phrase ("to the" + "big" + "bus").
   Sentence order: who, doing, what like, what, where, when, why. */
const ROLES=[["who","Who?","#f0a35e"],["doing","Doing what?","#f4cb45"],["like","What like?","#7fcfc4"],["what","What?","#a9ba4f"],["where","Where?","#abcbf3"],["when","When?","#c9a6ea"],["why","Why?","#f3abe4"]];
const ROLE_NAME={who:"who",doing:"doing",like:"what like",what:"what",where:"where",when:"when",why:"why"};
const r3=(q,o,a)=>({q,o,a});
const CSPIX=[
{id:"s-bread",kind:"cs",img:"pics/cs-bread.jpg",title:"Making bread",band:"u6",
 roles:{
  who:r3("Who can you see?",[["baby","the baby"],["dog","the dog"],["child","the girl"]],2),
  doing:r3("What is she doing?",[["washing","is washing"],["rolling","is rolling"],["reading","is reading"]],1),
  like:r3("What is the dough like?",[["muddy","muddy"],["sticky","sticky"],["empty","empty"]],1),
  what:r3("What is she rolling?",[["dough","the","dough"],["ball","the","ball"],["book","a","book"]],0),
  where:r3("Where is she?",[["kitchen","in the kitchen"],["pool","at the pool"],["school","at school"]],0),
  when:r3("When is it?",[["morning","in the morning"],["night","at night"],["bedtime","at bedtime"]],0),
  why:r3("Why is she rolling it?",[["eating","because the dog is hungry"],["bread","because they are making bread"],["windy","because it is windy"]],1)}},
{id:"s-carwash",kind:"cs",img:"pics/cs-carwash.jpg",title:"Washing the bike",band:"6-8",
 roles:{
  who:r3("Who can you see?",[["teacher","the teacher"],["children","the boys"],["baby","the baby"]],1),
  doing:r3("What are they doing?",[["eating","are eating"],["sleeping","are sleeping"],["washing","are washing"]],2),
  like:r3("What is the bike like?",[["sticky","sticky"],["muddy","muddy"],["little","little"]],1),
  what:r3("What are they washing?",[["bike","the","bike"],["dinner","the","dinner"],["plate","the","plate"]],0),
  where:r3("Where are they?",[["pool","at the pool"],["driveway","in the driveway"],["kitchen","in the kitchen"]],1),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["weekend","on the weekend"]],2),
  why:r3("Why are they washing it?",[["muddy","because it got muddy"],["eating","because they are hungry"],["bedtime","because it is bedtime"]],0)}},
{id:"s-swim",kind:"cs",img:"pics/cs-swim.jpg",title:"Learning to float",band:"u6",
 roles:{
  who:r3("Who can you see?",[["teacher","the swimming teacher"],["baby","the baby"],["dog","the dog"]],0),
  doing:r3("What is she doing?",[["reading","is reading"],["holding","is holding"],["rolling","is rolling"]],1),
  like:r3("What is the boy like?",[["sticky","sticky"],["muddy","muddy"],["wet","wet"]],2),
  what:r3("Who is she holding?",[["child","the","boy"],["dough","the","dough"],["bike","the","bike"]],0),
  where:r3("Where are they?",[["kitchen","in the kitchen"],["pool","at the pool"],["bed","in bed"]],1),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["afterschool","after school"]],2),
  why:r3("Why is she holding him?",[["swimming","because he is learning to float"],["eating","because he is hungry"],["bedtime","because it is bedtime"]],0)}},
{id:"s-kite",kind:"cs",img:"pics/cs-kite.jpg",title:"Flying a kite",band:"u6",
 roles:{
  who:r3("Who can you see?",[["grownup","Dad"],["dog","the dog"],["child","the girl"]],2),
  doing:r3("What is she doing?",[["washing","is washing"],["flying","is flying"],["eating","is eating"]],1),
  like:r3("What is the kite like?",[["sticky","sticky"],["big","big"],["wet","wet"]],1),
  what:r3("What is she flying?",[["kite","a","kite"],["car","the","car"],["bread","the","bread"]],0),
  where:r3("Where is she?",[["kitchen","in the kitchen"],["garden","in the park"],["pool","at the pool"]],1),
  when:r3("When is it?",[["holidays","in the holidays"],["night","at night"],["bedtime","at bedtime"]],0),
  why:r3("Why is the kite up high?",[["eating","because she is hungry"],["muddy","because the car is dirty"],["windy","because it is windy"]],2)}},
{id:"s-painting",kind:"cs",img:"pics/cs-painting.jpg",title:"Painting a pot",band:"6-8",
 roles:{
  who:r3("Who can you see?",[["baby","the baby"],["dog","the dog"],["child","the girl"]],2),
  doing:r3("What is she doing?",[["painting","is painting"],["swimming","is swimming"],["kicking","is kicking"]],0),
  like:r3("What is the paint like?",[["empty","empty"],["muddy","muddy"],["wet","wet"]],2),
  what:r3("What is she painting?",[["pot","the","pot"],["ball","the","ball"],["bus","the","bus"]],0),
  where:r3("Where is she?",[["school","at school"],["pool","at the pool"],["table","at the table"]],2),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["weekend","on the weekend"]],2),
  why:r3("Why is she painting it?",[["eating","because she is hungry"],["present","because she is making a present"],["windy","because it is windy"]],1)}},
{id:"s-reading",kind:"cs",img:"pics/cs-reading.jpg",title:"A book before bed",band:"u6",
 roles:{
  who:r3("Who can you see?",[["baby","the baby"],["family","the whole family"],["teacher","the teacher"]],1),
  doing:r3("What are they doing?",[["washing","are washing"],["flying","are flying"],["reading","are reading"]],2),
  like:r3("What is the book like?",[["muddy","muddy"],["nw","new"],["sticky","sticky"]],1),
  what:r3("What are they reading?",[["car","the","car"],["book","a","book"],["kite","a","kite"]],1),
  where:r3("Where are they?",[["pool","at the pool"],["bed","in bed"],["garden","in the park"]],1),
  when:r3("When is it?",[["bedtime","at bedtime"],["morning","in the morning"],["lunchtime","at lunch time"]],0),
  why:r3("Why are they reading now?",[["sleeping","because it is time to sleep"],["windy","because it is windy"],["eating","because they are hungry"]],0)}},
{id:"s-toycar",kind:"cs",img:"pics/cs-toycar.jpg",title:"Building a car",band:"6-8",
 roles:{
  who:r3("Who can you see?",[["children","the children"],["teacher","the teacher"],["baby","the baby"]],0),
  doing:r3("What are they doing?",[["swimming","are swimming"],["washing","are washing"],["building","are building"]],2),
  like:r3("What is the car like?",[["little","little"],["wet","wet"],["sticky","sticky"]],0),
  what:r3("What are they building?",[["cake","a","cake"],["kite","a","kite"],["toycar","a","car"]],2),
  where:r3("Where are they?",[["school","at school"],["pool","at the pool"],["bed","in bed"]],0),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["lunchtime","at lunch time"]],2),
  why:r3("Why are they building it?",[["eating","because they are hungry"],["paper","because it is their school project"],["windy","because it is windy"]],1)}},
{id:"s-recycling",kind:"cs",img:"pics/cs-recycling.jpg",title:"Sorting the rubbish",band:"9-12",
 roles:{
  who:r3("Who can you see?",[["dog","the dog"],["child","the boy"],["baby","the baby"]],1),
  doing:r3("What is he doing?",[["eating","is eating"],["sorting","is sorting"],["swimming","is swimming"]],1),
  like:r3("What is the bottle like?",[["empty","empty"],["sticky","sticky"],["hot","hot"]],0),
  what:r3("What is he sorting?",[["dinner","the","dinner"],["bottles","the","bottle"],["kite","the","kite"]],1),
  where:r3("Where is he?",[["pool","at the pool"],["kitchen","in the kitchen"],["table","at the table"]],2),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["morning","in the morning"]],2),
  why:r3("Why is he sorting it?",[["eating","because he is hungry"],["recycle","because he is recycling"],["windy","because it is windy"]],1)}},
{id:"s-soccer",kind:"cs",img:"pics/cs-soccer.jpg",title:"The soccer game",band:"9-12",
 roles:{
  who:r3("Who can you see?",[["child","the girl"],["teacher","the teacher"],["baby","the baby"]],0),
  doing:r3("What is she doing?",[["reading","is reading"],["painting","is painting"],["kicking","is kicking"]],2),
  like:r3("What is the ball like?",[["square","square"],["sticky","sticky"],["round","round"]],2),
  what:r3("What is she kicking?",[["ball","the","ball"],["book","a","book"],["pot","the","pot"]],0),
  where:r3("Where is she?",[["kitchen","in the kitchen"],["pool","at the pool"],["goal","on the field"]],2),
  when:r3("When is it?",[["afterschool","after school"],["night","at night"],["bedtime","at bedtime"]],0),
  why:r3("Why is she kicking it?",[["eating","because she is hungry"],["sleeping","because it is time to sleep"],["goal","because she wants to score a goal"]],2)}},
{id:"s-schoolbus",kind:"cs",img:"pics/cs-schoolbus.jpg",title:"The excursion bus",band:"6-8",
 roles:{
  who:r3("Who can you see?",[["grownup","Mum"],["dog","the dog"],["children","the children"]],2),
  doing:r3("What are they doing?",[["walking","are climbing on"],["swimming","are swimming"],["painting","are painting"]],0),
  like:r3("What is the bus like?",[["little","little"],["big","big"],["sticky","sticky"]],1),
  what:r3("What are they climbing on?",[["bus","the","bus"],["pot","the","pot"],["plate","the","plate"]],0),
  where:r3("Where are they waiting?",[["bus","at the bus"],["pool","at the pool"],["kitchen","in the kitchen"]],0),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["morning","in the morning"]],2),
  why:r3("Why are they getting on?",[["windy","because it is windy"],["eating","because they are hungry"],["holidays","because they are going on an excursion"]],2)}},
{id:"s-dishes",kind:"cs",img:"pics/cs-dishes.jpg",band:"6-8",title:"Washing up",
 roles:{
  who:r3("Who can you see?",[["dog","the dog"],["baby","the baby"],["child","the boy"]],2),
  doing:r3("What is he doing?",[["reading","is reading"],["washing","is washing"],["kicking","is kicking"]],1),
  like:r3("What is the water like?",[["empty","empty"],["square","square"],["soapy","soapy"]],2),
  what:r3("What is he washing?",[["kite","a","kite"],["plate","the","plate"],["bread","the","bread"]],1),
  where:r3("Where is he?",[["kitchen","in the kitchen"],["pool","at the pool"],["garden","in the garden"]],0),
  when:r3("When is it?",[["bedtime","at bedtime"],["afterdinner","after dinner"],["morning","in the morning"]],1),
  why:r3("Why is he washing up?",[["eating","because he is hungry"],["windy","because it is windy"],["grownup","because he is helping Dad"]],2)}},
{id:"s-dinner",kind:"cs",img:"pics/cs-dinner.jpg",band:"9-12",title:"Dinner together",
 roles:{
  who:r3("Who can you see?",[["teacher","the teacher"],["family","the whole family"],["baby","the baby"]],1),
  doing:r3("What are they doing?",[["eating","are eating"],["swimming","are swimming"],["sorting","are sorting"]],0),
  like:r3("What is the food like?",[["muddy","muddy"],["empty","empty"],["hot","hot"]],2),
  what:r3("What are they eating?",[["dough","the","dough"],["dinner","their","dinner"],["kite","a","kite"]],1),
  where:r3("Where are they?",[["bus","on the bus"],["pool","at the pool"],["table","around the table"]],2),
  when:r3("When is it?",[["dinnertime","at dinner time"],["morning","in the morning"],["bedtime","at bedtime"]],0),
  why:r3("Why are they all together?",[["windy","because it is windy"],["family","because the grandparents are visiting"],["sleeping","because they are tired"]],1)}},
{id:"s-milk",kind:"cs",img:"pics/cs-milk.jpg",band:"u6",title:"A big glass of milk",
 roles:{
  who:r3("Who can you see?",[["child","the girl"],["grownup","Dad"],["dog","the dog"]],0),
  doing:r3("What is she doing?",[["flying","is flying"],["drinking","is drinking"],["reading","is reading"]],1),
  like:r3("What is the glass like?",[["little","little"],["sticky","sticky"],["big","big"]],2),
  what:r3("What is she drinking?",[["milk","the","milk"],["dough","the","dough"],["pot","a","pot"]],0),
  where:r3("Where is she?",[["pool","at the pool"],["kitchen","in the kitchen"],["garden","in the garden"]],1),
  when:r3("When is it?",[["night","at night"],["bedtime","at bedtime"],["lunchtime","at lunchtime"]],2),
  why:r3("Why is she drinking it?",[["strong","because milk makes her strong"],["windy","because it is windy"],["sleeping","because she is sleepy"]],0)}},
{id:"s-cereal",kind:"cs",img:"pics/cs-cereal.jpg",band:"u6",title:"Breakfast",
 roles:{
  who:r3("Who can you see?",[["teacher","the teacher"],["child","the boy"],["baby","the baby"]],1),
  doing:r3("What is he doing?",[["washing","is washing"],["running","is running"],["eating","is eating"]],2),
  like:r3("What is the bowl like?",[["round","round"],["square","square"],["sticky","sticky"]],0),
  what:r3("What is he eating?",[["car","a","car"],["bread","the","bread"],["cereal","his","cereal"]],2),
  where:r3("Where is he?",[["table","at the table"],["bus","on the bus"],["pool","at the pool"]],0),
  when:r3("When is it?",[["bedtime","at bedtime"],["morning","in the morning"],["night","at night"]],1),
  why:r3("Why is he eating it?",[["windy","because it is windy"],["eating","because he is hungry"],["swimming","because he is learning to swim"]],1)}},
{id:"s-dough",kind:"cs",img:"pics/cs-dough.jpg",title:"Rolling the dough",band:"u6",
 roles:{
  who:r3("Who can you see?",[["baby","the baby"],["child","the boy"],["teacher","the teacher"]],1),
  doing:r3("What is he doing?",[["rolling","is rolling"],["swimming","is swimming"],["kicking","is kicking"]],0),
  like:r3("What are his hands like?",[["sticky","sticky"],["round","round"],["hot","hot"]],0),
  what:r3("What is he rolling?",[["bike","the","bike"],["dough","the","dough"],["bottles","the","bottle"]],1),
  where:r3("Where is he?",[["pool","at the pool"],["garden","in the park"],["kitchen","in the kitchen"]],2),
  when:r3("When is it?",[["afterschool","after school"],["night","at night"],["bedtime","at bedtime"]],0),
  why:r3("Why is he rolling it?",[["bread","because he is making biscuits"],["windy","because it is windy"],["sleeping","because he is tired"]],0)}},
{id:"s-match",kind:"cs",img:"pics/cs-match.jpg",title:"The big match",band:"teen",
 roles:{
  who:r3("Who can you see?",[["baby","the baby"],["grownup","the player"],["teacher","the teacher"]],1),
  doing:r3("What is she doing?",[["running","is running at"],["reading","is reading"],["washing","is washing"]],0),
  like:r3("What is the ball like?",[["square","square"],["round","round"],["sticky","sticky"]],1),
  what:r3("What is she running at?",[["book","a","book"],["pot","the","pot"],["ball","the","ball"]],2),
  where:r3("Where is she?",[["goal","on the field"],["kitchen","in the kitchen"],["bed","in bed"]],0),
  when:r3("When is it?",[["weekend","on the weekend"],["night","at night"],["bedtime","at bedtime"]],0),
  why:r3("Why is she running at it?",[["eating","because she is hungry"],["goal","because she wants to score a goal"],["bedtime","because it is bedtime"]],1)}}
];

/* The roles become questions so Passages-style scoring, Progress and the summary all work unchanged.
   Asking order puts "what" before "what like" (name it, then describe it); the sentence shows the
   adjective in front of the noun. */
const CS_ASK=["who","doing","what","like","where","when","why"];
const CS_T={who:["literal","Who",1],doing:["literal","Doing",1],like:["word","What like",2],what:["literal","What",1],where:["where","Where",2],when:["where","When",3],why:["why","Why",4]};
CSPIX.forEach(p=>{
  p.lines=[];
  p.qs=ROLES.map(([k])=>{const r=p.roles[k],t=CS_T[k];
    return {t:t[0],s:t[1],b:t[2],role:k,q:r.q,opts:r.o,a:r.a,c:[],k:"",ex:["","",""]}});
});

/* Five ways to work the same content. Build is the original pick-a-role-at-a-time.
   The other four are our own takes on activity shapes that are common to this approach:
   mixing roles for a silly sentence, sorting cards by role, colour-coding a finished
   sentence, and filling a gap. All wording, photos and drawings stay ours. */
const CM=[["build","Build"],["silly","Silly Mix"],["sort","Sorting"],["find","Find Words"],["gap","Fill Gaps"]];
const PLURAL=new Set(["the children","the girls"]);
const verbStem=t=>t.replace(/^(is|are)\s+/,"");
const SILLY={};
ROLES.forEach(([k])=>{const seen=new Set();SILLY[k]=[];
  CSPIX.forEach(p=>p.roles[k].o.forEach(o=>{const key=o.join("|");if(seen.has(key))return;seen.add(key);SILLY[k].push(o)}))});

/* Silly Mix cards. Original characters and objects, drawn for this app: colour fills, faces,
   motion lines. Deliberately only used in Silly Mix, so the teaching modes stay calm. */
const sl=(inner)=>`<svg class="pico" viewBox="0 0 96 96" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const K='stroke="var(--color-ink)"',F4='stroke-width="4"',F35='stroke-width="3.5"';
Object.assign(PIC,{
 /* who */
 svibis:sl(`<path d="M20 48q-12 2-16 10 9 4 18-1Z" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><path d="M8 54q6 1 11-1M10 59q5 0 9-2" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><ellipse cx="46" cy="54" rx="27" ry="19" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="4"/><path d="M28 46q16-7 32 1" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M30 58q14 5 28 1" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M36 73v11M56 73v11" stroke="var(--cs-who)" stroke-width="4"/><path d="M31 86h10M51 86h10M36 84v4M56 84v4" stroke="var(--cs-who)" stroke-width="3"/><path d="M56 44q4-8 6-12" stroke="var(--sv-black)" stroke-width="9"/><circle cx="62" cy="27" r="11" fill="var(--sv-black)"/><path d="M48 44q5 3 9 1" fill="none" stroke="var(--color-card)" stroke-width="2.2"/><path d="M72 29q15 7 9 27" fill="none" stroke="var(--sv-black)" stroke-width="5"/><path d="M74 36q6 5 5 14" fill="none" stroke="var(--sv-grey)" stroke-width="2.2"/><circle cx="66" cy="24" r="4.5" fill="var(--color-card)"/><circle cx="67" cy="24" r="2" fill="var(--color-ink)"/><circle cx="68.5" cy="22.5" r="1" fill="var(--color-card)"/>`),
 svwombat:sl(`<ellipse cx="54" cy="54" rx="31" ry="22" fill="var(--sv-brown)" stroke="var(--color-ink)" stroke-width="4"/><path d="M40 44q16-5 32 1M44 64q14 4 28-1" fill="none" stroke="var(--sv-tan)" stroke-width="2.2"/><path d="M80 52q6 2 6 8" fill="none" stroke="var(--color-ink)" stroke-width="3"/><ellipse cx="27" cy="48" rx="19" ry="18" fill="var(--sv-tan)" stroke="var(--color-ink)" stroke-width="4"/><ellipse cx="20" cy="30" rx="8" ry="7" fill="var(--sv-tan)" stroke="var(--color-ink)" stroke-width="3"/><ellipse cx="38" cy="28" rx="8" ry="7" fill="var(--sv-tan)" stroke="var(--color-ink)" stroke-width="3"/><ellipse cx="20" cy="31" rx="4" ry="3.4" fill="var(--color-pink-light)"/><ellipse cx="38" cy="29" rx="4" ry="3.4" fill="var(--color-pink-light)"/><circle cx="21" cy="46" r="3.6" fill="var(--color-ink)"/><circle cx="22" cy="45" r="1.1" fill="var(--color-card)"/><ellipse cx="10" cy="52" rx="6.5" ry="5" fill="var(--color-ink)"/><ellipse cx="9" cy="50.5" rx="2" ry="1.4" fill="var(--sv-grey)"/><path d="M16 59q8 6 15 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/><path d="M36 76v9M58 76v9M74 74v9" stroke="var(--color-ink)" stroke-width="5"/><path d="M32 85h8M54 85h8M70 83h8" stroke="var(--color-ink)" stroke-width="3"/>`),
 svgalah:sl(`<path d="M30 56q6-23 27-23t23 21-19 25H44Z" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="4"/><path d="M49 45q15-4 23 6t-6 19q-13-5-17-25Z" fill="var(--color-pink-deep)" stroke="var(--color-ink)" stroke-width="3"/><path d="M55 52q7 2 11 8M53 60q8 2 12 8M53 68q7 1 11 6" fill="none" stroke="var(--color-pink)" stroke-width="2.2"/><path d="M72 72q10 4 14 10-8 4-16 1" fill="var(--color-pink-deep)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="36" cy="36" r="15" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><path d="M33 22q-1-13 10-11t5 11" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="3"/><path d="M38 14q2 4 2 8M43 15q1 4 0 7" fill="none" stroke="var(--color-card)" stroke-width="2.2"/><circle cx="31" cy="34" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="31" cy="34" r="2.4" fill="var(--color-ink)"/><circle cx="32.2" cy="32.8" r="0.9" fill="var(--color-card)"/><path d="M24 40q-11 2-7 9t11 0" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><path d="M19 44q4 1 7 3" fill="none" stroke="var(--color-yellow-deep)" stroke-width="2.2"/><path d="M44 78v10M58 78v10" stroke="var(--color-ink)" stroke-width="4"/><path d="M39 88h10M53 88h10" stroke="var(--color-ink)" stroke-width="3"/>`),
 svlizard:sl(`<path d="M78 52q13 2 11 15" fill="none" stroke="var(--color-green)" stroke-width="8"/><ellipse cx="46" cy="52" rx="33" ry="17" fill="var(--color-green)" stroke="var(--color-ink)" stroke-width="4"/><path d="M24 44q10-4 20 0t22 1" fill="none" stroke="var(--color-green-deep)" stroke-width="3"/><path d="M30 52q8-3 14 0t14 0 14 0" fill="none" stroke="var(--color-green-deep)" stroke-width="2.2"/><path d="M28 60q10 4 20 1t18-1" fill="none" stroke="var(--color-green-deep)" stroke-width="2.2"/><circle cx="25" cy="45" r="4.4" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="25" cy="45" r="1.9" fill="var(--color-ink)"/><path d="M19 55q-11 3-15 12" stroke="var(--color-blue)" stroke-width="7"/><path d="M8 65q4-3 8-4" fill="none" stroke="var(--color-blue-deep)" stroke-width="2.2"/><path d="M32 67v9M56 67v9" stroke="var(--color-ink)" stroke-width="4"/><path d="M27 76h10M51 76h10M32 74v4M56 74v4" stroke="var(--color-ink)" stroke-width="3"/>`),
 svsnail:sl(`<path d="M8 78h56q11 0 11-9t-13-9H30q-13 0-16 9Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="4"/><path d="M16 72q12 3 26 1t22-1" fill="none" stroke="var(--color-yellow-deep)" stroke-width="2.2"/><circle cx="58" cy="42" r="23" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M58 42a9 9 0 1 0 9 9 16 16 0 1 1-16-16" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M58 42a4 4 0 1 1-4 4" fill="none" stroke="var(--sv-grey)" stroke-width="2.2"/><path d="M48 24q10-1 18 5" fill="none" stroke="var(--sv-grey)" stroke-width="2.2"/><path d="M26 56l-7-17M15 55l-8-15" stroke="var(--color-ink)" stroke-width="4"/><circle cx="18" cy="35" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="6" cy="36" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="18" cy="35" r="2" fill="var(--color-ink)"/><circle cx="6" cy="36" r="2" fill="var(--color-ink)"/><path d="M68 80q8 2 16 0" fill="none" stroke="var(--color-blue)" stroke-width="2.2"/>`),
 svpossum:sl(`<path d="M74 56q17 1 15 17t-17 11" fill="none" stroke="var(--sv-grey)" stroke-width="8"/><path d="M78 62q7 3 7 11" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><ellipse cx="50" cy="56" rx="27" ry="23" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 46q16-6 32 1" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M30 38l-7-17 17 7Z" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="3"/><path d="M62 36l9-15 4 17Z" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="3"/><path d="M31 32l-3-6 6 3Z" fill="var(--color-pink-light)"/><path d="M65 31l4-6 1 7Z" fill="var(--color-pink-light)"/><circle cx="40" cy="50" r="4.2" fill="var(--color-ink)"/><circle cx="41.2" cy="48.8" r="1.2" fill="var(--color-card)"/><circle cx="59" cy="50" r="4.2" fill="var(--color-ink)"/><circle cx="60.2" cy="48.8" r="1.2" fill="var(--color-card)"/><path d="M45 59h9" stroke="var(--color-ink)" stroke-width="4"/><path d="M40 70q10-7 20 0" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M26 56l-12-3M26 62l-12 3M72 44l12-4" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/>`),
 svchook:sl(`<ellipse cx="48" cy="58" rx="27" ry="22" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 54q12-6 24 0t12 8" fill="none" stroke="var(--color-rule)" stroke-width="3"/><path d="M28 62q12 5 24 1" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M74 54q9 3 12 10-8 4-14 0" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="46" cy="29" r="14" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="4"/><path d="M38 17q4-10 8-2t8-2" fill="var(--sv-red)" stroke="var(--color-ink)" stroke-width="3"/><path d="M43 41q0 5 2 7" fill="var(--sv-red)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="41" cy="27" r="4.2" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="41" cy="27" r="2" fill="var(--color-ink)"/><circle cx="54" cy="27" r="4.2" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="54" cy="27" r="2" fill="var(--color-ink)"/><path d="M50 33l11 4-11 4Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><path d="M36 80v8M58 80v8" stroke="var(--color-yellow)" stroke-width="4"/><path d="M31 88h10M53 88h10" stroke="var(--color-yellow)" stroke-width="3"/><path d="M12 32q7-9 14-3M80 26q9 5 5 13" fill="none" stroke="var(--cs-when)" stroke-width="3"/>`),
 svcrab:sl(`<ellipse cx="48" cy="54" rx="31" ry="21" fill="var(--sv-red)" stroke="var(--color-ink)" stroke-width="4"/><path d="M24 50q10-6 24-6t24 6" fill="none" stroke="var(--color-error)" stroke-width="2.2"/><path d="M30 62q18 5 36 0" fill="none" stroke="var(--color-error)" stroke-width="2.2"/><path d="M38 36v6M58 36v6" stroke="var(--color-ink)" stroke-width="3"/><circle cx="38" cy="33" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="58" cy="33" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="38" cy="33" r="2.2" fill="var(--color-ink)"/><circle cx="58" cy="33" r="2.2" fill="var(--color-ink)"/><path d="M38 60q10 7 20 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/><path d="M18 42q-15-5-16 7t12 11" fill="var(--sv-red)" stroke="var(--color-ink)" stroke-width="3"/><path d="M6 46q5 1 8 4" fill="none" stroke="var(--color-error)" stroke-width="2.2"/><path d="M78 42q15-5 16 7t-12 11" fill="var(--sv-red)" stroke="var(--color-ink)" stroke-width="3"/><path d="M90 46q-5 1-8 4" fill="none" stroke="var(--color-error)" stroke-width="2.2"/><path d="M28 71q-4 8-2 14M46 74q0 8 0 13M64 71q4 8 2 14" fill="none" stroke="var(--color-ink)" stroke-width="4"/>`),
 svmagpie:sl(`<path d="M68 62q14 4 18 12-9 6-19 4" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="3"/><path d="M72 68q6 3 9 7" fill="none" stroke="var(--sv-grey)" stroke-width="2.2"/><ellipse cx="46" cy="56" rx="25" ry="22" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="4"/><path d="M26 46q20-9 42-1" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><path d="M34 45q12-4 24 0" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M30 60q12 6 26 2" fill="none" stroke="var(--sv-grey)" stroke-width="2.2"/><circle cx="42" cy="33" r="14" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="38" cy="31" r="4.4" fill="var(--color-card)"/><circle cx="39" cy="31" r="2" fill="var(--color-ink)"/><circle cx="40.2" cy="29.8" r="0.9" fill="var(--color-card)"/><path d="M29 36q-10 2-14 5 6 5 14 5Z" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="3"/><path d="M18 41h9" fill="none" stroke="var(--color-ink)" stroke-width="2.2"/><path d="M40 78v9M54 78v9" stroke="var(--cs-who)" stroke-width="4"/><path d="M35 87h10M49 87h10" stroke="var(--cs-who)" stroke-width="3"/>`),
 svkoala:sl(`<circle cx="48" cy="54" r="27" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="19" cy="37" r="13" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="77" cy="37" r="13" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="19" cy="37" r="7" fill="var(--color-card)"/><circle cx="77" cy="37" r="7" fill="var(--color-card)"/><path d="M12 33q4 2 6 5M14 42q4-2 8-2M70 33q4 2 7 2M72 43q5-2 9-1" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M33 51q7 6 14 0M49 51q7 6 14 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/><ellipse cx="48" cy="65" rx="10" ry="8" fill="var(--color-ink)"/><ellipse cx="45" cy="62" rx="3" ry="2" fill="var(--sv-grey)"/><path d="M32 68q4 6 10 7M64 68q-4 6-10 7" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M66 12h16l-16 15h16" fill="none" stroke="var(--color-ink)" stroke-width="3"/>`),
 /* doing */
 svdance:sl(`<circle cx="50" cy="20" r="11" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="4"/><path d="M50 31q0 12 0 24" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M50 55q-4 14-14 28M50 55q6 12 16 26" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M50 38q-10 0-20-6M50 38q10-2 18-12" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M78 30q7 7 0 14M14 34q-7 7 0 14" fill="none" stroke="var(--cs-who)" stroke-width="4"/>`),
 svgobble:sl(`<circle cx="44" cy="46" r="24" fill="var(--color-blue)" ${K} ${F4}/><circle cx="36" cy="40" r="4" fill="var(--color-ink)"/><circle cx="54" cy="40" r="4" fill="var(--color-ink)"/><ellipse cx="46" cy="58" rx="12" ry="10" fill="var(--color-ink)"/><path d="M74 24v30M68 24v12a6 6 0 0 0 12 0V24" fill="none" ${K} ${F4}/><circle cx="16" cy="28" r="4" fill="var(--color-yellow)"/><circle cx="24" cy="70" r="5" fill="var(--color-green)"/>`),
 svzoom:sl(`<circle cx="62" cy="24" r="12" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="66" cy="22" r="3.5" fill="var(--color-ink)"/><path d="M62 36q-10 8-10 18t10 16" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M62 70q4 8 6 14M52 54q-8 12-14 22" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M58 44q9 2 16 8M58 44q-8-1-14 2" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M8 34q10 0 22 0M4 50q9 0 18 0M10 66q7 0 14 0" fill="none" stroke="var(--color-blue)" stroke-width="5"/>`),
 svjuggle:sl(`<circle cx="48" cy="62" r="16" fill="var(--cs-like)" ${K} ${F4}/><circle cx="42" cy="58" r="3" fill="var(--color-ink)"/><circle cx="54" cy="58" r="3" fill="var(--color-ink)"/><path d="M42 68q7 5 13 0" fill="none" ${K} ${F35}/><circle cx="18" cy="34" r="9" fill="var(--color-pink)" ${K} ${F35}/><circle cx="48" cy="16" r="9" fill="var(--color-yellow)" ${K} ${F35}/><circle cx="78" cy="34" r="9" fill="var(--color-green)" ${K} ${F35}/>`),
 svsneeze:sl(`<circle cx="40" cy="44" r="22" fill="var(--cs-when)" ${K} ${F4}/><path d="M30 38q6-5 12 0" fill="none" ${K} ${F35}/><path d="M28 50q6 10 14 2" fill="none" ${K} ${F35}/><ellipse cx="58" cy="50" rx="7" ry="6" fill="var(--sv-red)" ${K} ${F35}/><path d="M70 44q10-6 18-2M72 56q12 0 16 8M74 34q8-10 16-10" fill="none" stroke="var(--color-blue)" ${F4}/>`),
 svsnore:sl(`<ellipse cx="44" cy="58" rx="28" ry="18" fill="var(--color-blue)" ${K} ${F4}/><path d="M30 54q6 5 12 0M48 54q6 5 12 0" fill="none" ${K} ${F35}/><ellipse cx="44" cy="66" rx="8" ry="6" fill="var(--color-ink)"/><path d="M68 32h16l-16 16h16" fill="none" ${K} ${F4}/><path d="M60 12h10l-10 10h10" fill="none" ${K} stroke-width="3"/>`),
 svtickle:sl(`<path d="M34 88q0-20 0-36-6-5-12-10" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M34 52V18q0-8 7-8t7 8v24" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M48 42v-8q0-7 7-7t7 7v26q0 26-26 26" fill="none" stroke="var(--color-ink)" stroke-width="5"/><path d="M74 20q8 5 6 14M80 42q8 7 4 14" fill="none" stroke="var(--color-pink)" stroke-width="4"/>`),
 svbounce:sl(`<circle cx="48" cy="34" r="20" fill="var(--color-green)" ${K} ${F4}/><circle cx="42" cy="30" r="3.5" fill="var(--color-ink)"/><circle cx="55" cy="30" r="3.5" fill="var(--color-ink)"/><path d="M42 40q7 6 14 0" fill="none" ${K} ${F35}/><path d="M22 76q26-16 52 0" fill="none" ${K} ${F4}/><path d="M26 62q-8 6-6 14M70 62q8 6 6 14" fill="none" stroke="var(--cs-who)" ${F4}/>`),
 svwobble:sl(`<path d="M34 84q-6-18 4-28t-2-24 10-18" fill="none" ${K} stroke-width="6"/><circle cx="52" cy="18" r="12" fill="var(--color-yellow)" ${K} ${F4}/><circle cx="56" cy="16" r="3.5" fill="var(--color-ink)"/><path d="M14 78q8-6 14 0M68 70q8-6 14 0" fill="none" stroke="var(--cs-like)" ${F4}/><path d="M24 86h32" ${K} ${F4}/>`),
 /* what */
 svcake:sl(`<path d="M16 54q0-6 8-6h48q8 0 8 6v22q0 6-8 6H24q-8 0-8-6Z" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="4"/><path d="M16 64q16 6 32 0t32 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/><circle cx="36" cy="72" r="3.5" fill="var(--color-ink)"/><circle cx="60" cy="72" r="3.5" fill="var(--color-ink)"/><path d="M40 78q8 6 16 0" fill="none" stroke="var(--color-ink)" stroke-width="3.5"/><path d="M32 48q0-10 0-12M48 48q0-12 0-16M64 48q0-10 0-12" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M32 34q6-6 0-12M48 30q6-6 0-12M64 34q6-6 0-12" fill="none" stroke="var(--cs-who)" stroke-width="4"/>`),
 svbus:sl(`<rect x="12" y="20" width="72" height="48" rx="14" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="34" cy="40" r="8" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3.5"/><circle cx="62" cy="40" r="8" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3.5"/><circle cx="36" cy="41" r="3" fill="var(--color-ink)"/><circle cx="60" cy="41" r="3" fill="var(--color-ink)"/><path d="M34 54q14 10 28 0" fill="none" stroke="var(--color-ink)" stroke-width="4"/><circle cx="30" cy="74" r="9" fill="var(--sv-black)"/><circle cx="66" cy="74" r="9" fill="var(--sv-black)"/>`),
 svsock:sl(`<path d="M34 28q0-4 4-4h20q4 0 4 4v30q0 10 10 14t10 14-10 10H44q-10 0-10-14V28Z" fill="var(--sv-sky)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 28q0-4 4-4h20q4 0 4 4v10H34Z" fill="var(--color-blue)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="44" cy="58" r="3.5" fill="var(--color-ink)"/><circle cx="56" cy="58" r="3.5" fill="var(--color-ink)"/><path d="M44 68q7 6 13 0" fill="none" stroke="var(--color-ink)" stroke-width="3.5"/><path d="M20 44q-7-7-2-14M14 64q-9-5-5-16" fill="none" stroke="var(--color-green)" stroke-width="4"/><path d="M74 26q7-7 2-16" fill="none" stroke="var(--color-green)" stroke-width="4"/>`),
 svjelly:sl(`<path d="M22 46q6 38 26 38t26-38q-26 8-52 0Z" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="4"/><path d="M18 38q30 10 60 0-4 10-30 10t-30-10Z" fill="var(--color-pink-deep)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="40" cy="58" r="3.5" fill="var(--color-ink)"/><circle cx="56" cy="58" r="3.5" fill="var(--color-ink)"/><path d="M40 68q8 7 16 0" fill="none" stroke="var(--color-ink)" stroke-width="3.5"/><path d="M10 52q-5 5-3 11M86 52q5 5 3 11" fill="none" stroke="var(--cs-like)" stroke-width="4"/>`),
 svsausage:sl(`<path d="M22 30q0-16 16-16t16 16v22q0 10 10 10t10-10V38" fill="none" stroke="var(--sv-red)" stroke-width="20" stroke-linecap="round"/><path d="M22 30q0-16 16-16t16 16v22q0 10 10 10t10-10V38" fill="none" stroke="var(--color-ink)" stroke-width="26" stroke-linecap="round" opacity="0"/><circle cx="31" cy="28" r="3" fill="var(--color-ink)"/><circle cx="43" cy="28" r="3" fill="var(--color-ink)"/><path d="M31 38q6 5 12 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/>`),
 svtrumpet:sl(`<path d="M12 42q-4 6 0 12" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M14 48h32q10-18 24-18 6 16 0 32-14 2-24-14H14Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="4"/><path d="M52 38q2 8 0 16M62 34q2 12 0 24" fill="none" stroke="var(--color-ink)" stroke-width="3.5"/><path d="M80 30q7 9 0 18M88 24q11 15 0 30" fill="none" stroke="var(--cs-when)" stroke-width="4"/><circle cx="28" cy="44" r="3" fill="var(--color-ink)"/><circle cx="40" cy="44" r="3" fill="var(--color-ink)"/>`),
 svfeather:sl(`<path d="M70 16q-44 10-50 52l10 10q42-6 52-50Z" fill="var(--cs-like)" ${K} ${F4}/><path d="M72 18L26 70" fill="none" ${K} ${F35}/><path d="M24 74l-14 14" ${K} ${F4}/><circle cx="52" cy="38" r="3" fill="var(--color-ink)"/><circle cx="62" cy="30" r="3" fill="var(--color-ink)"/>`),
 svbanana:sl(`<path d="M20 26q4 48 50 50 12-4 12-14-34-4-44-40Z" fill="var(--color-yellow)" ${K} ${F4}/><circle cx="56" cy="60" r="3.5" fill="var(--color-ink)"/><circle cx="68" cy="60" r="3.5" fill="var(--color-ink)"/><path d="M56 70q8 6 14 0" fill="none" ${K} ${F35}/><path d="M18 22l6 8" ${K} ${F4}/>`),
 svball:sl(`<circle cx="48" cy="52" r="28" fill="var(--color-blue)" ${K} ${F4}/><path d="M20 52h56M48 24v56" ${K} ${F35}/><circle cx="38" cy="44" r="3.5" fill="var(--color-ink)"/><circle cx="58" cy="44" r="3.5" fill="var(--color-ink)"/><path d="M38 62q10 8 20 0" fill="none" ${K} ${F35}/>`),
 svsanga:sl(`<path d="M18 42q0-8 10-8h40q10 0 10 8-2 28-8 32H26q-6-4-8-32Z" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M20 54q28 8 56 0" fill="none" stroke="var(--color-green)" stroke-width="4"/><path d="M22 62q26 8 52 0" fill="none" stroke="var(--sv-red)" stroke-width="4"/><circle cx="38" cy="46" r="3" fill="var(--color-ink)"/><circle cx="58" cy="46" r="3" fill="var(--color-ink)"/><path d="M16 26q7-7 14 0M66 24q7-7 14 0" fill="none" stroke="var(--color-blue)" stroke-width="4"/>`)
});
Object.assign(PIC,{
 svprincess:sl(`<path d="M48 44q18 0 22 42H26q4-42 22-42Z" fill="var(--cs-when)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 70q14 5 28 0" fill="none" stroke="var(--color-pink)" stroke-width="2.2"/><path d="M40 56q8 3 16 0" fill="none" stroke="var(--color-pink)" stroke-width="2.2"/><path d="M26 54q-8 4-8 12M70 54q8 4 8 12" fill="none" stroke="var(--color-ink)" stroke-width="3"/><circle cx="48" cy="32" r="14" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 30q-4-16 14-16t14 16" fill="var(--sv-brown)" stroke="var(--color-ink)" stroke-width="3"/><path d="M34 30q2 10-2 20M62 30q-2 10 2 20" fill="var(--sv-brown)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="43" cy="33" r="2.4" fill="var(--color-ink)"/><circle cx="54" cy="33" r="2.4" fill="var(--color-ink)"/><path d="M44 39q4 4 8 0" fill="none" stroke="var(--color-ink)" stroke-width="2.2"/><path d="M36 16l4-9 8 7 8-7 4 9Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="48" cy="12" r="2" fill="var(--color-pink)"/>`),
 svdragon:sl(`<path d="M22 72q-16 2-17-9t13-9" fill="none" stroke="var(--color-green)" stroke-width="9"/><path d="M14 46l-8-4 1 9 8 2Z" fill="var(--color-green)" stroke="var(--color-ink)" stroke-width="3"/><path d="M28 44l4-10 5 9M40 38l5-11 5 10" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><ellipse cx="42" cy="62" rx="25" ry="20" fill="var(--color-green)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 54q12-5 22 3t2 16q-14 0-24-19Z" fill="var(--cs-like)" stroke="var(--color-ink)" stroke-width="3"/><path d="M40 58q8 2 13 8M38 66q9 2 14 7" fill="none" stroke="var(--color-green)" stroke-width="2.2"/><circle cx="66" cy="38" r="16" fill="var(--color-green)" stroke="var(--color-ink)" stroke-width="4"/><path d="M78 34q12-2 14 6-4 7-14 5" fill="var(--color-green)" stroke="var(--color-ink)" stroke-width="3"/><path d="M60 24l-3-12 11 7M74 22l8-9v11" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="64" cy="34" r="4.6" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="64" cy="34" r="2" fill="var(--color-ink)"/><circle cx="86" cy="38" r="1.7" fill="var(--color-ink)"/><path d="M92 42q6 1 8 5" fill="none" stroke="var(--cs-who)" stroke-width="3"/><path d="M30 80v6M52 80v6M26 86h9M48 86h9" stroke="var(--color-ink)" stroke-width="3"/>`),
 svteacher:sl(`<path d="M46 46q20 0 22 40H24q2-40 22-40Z" fill="var(--color-blue)" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 64q12 4 24 0" fill="none" stroke="var(--color-blue-deep)" stroke-width="2.2"/><circle cx="46" cy="26" r="16" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M30 24q2-16 16-16t16 16q-16-6-32 0Z" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="39" cy="28" r="6" fill="none" stroke="var(--color-ink)" stroke-width="3"/><circle cx="54" cy="28" r="6" fill="none" stroke="var(--color-ink)" stroke-width="3"/><path d="M45 28h3" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="39" cy="28" r="2" fill="var(--color-ink)"/><circle cx="54" cy="28" r="2" fill="var(--color-ink)"/><path d="M40 36q6 5 12 0" fill="none" stroke="var(--color-ink)" stroke-width="2.2"/><path d="M66 48q12-3 22 2v24q-10-5-22-2Z" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><path d="M66 48v24" stroke="var(--color-ink)" stroke-width="3"/><path d="M72 56h12M72 63h12" fill="none" stroke="var(--color-rule)" stroke-width="2.2"/><path d="M62 54q6 6 4 14" fill="none" stroke="var(--color-ink)" stroke-width="3"/>`),
 svrobot:sl(`<rect x="24" y="44" width="48" height="38" rx="8" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><rect x="34" y="54" width="28" height="16" rx="4" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="42" cy="62" r="2.4" fill="var(--color-green)"/><circle cx="54" cy="62" r="2.4" fill="var(--sv-red)"/><rect x="28" y="20" width="40" height="26" rx="8" fill="var(--sv-grey)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="39" cy="32" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="57" cy="32" r="5" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="39" cy="32" r="2.2" fill="var(--color-ink)"/><circle cx="57" cy="32" r="2.2" fill="var(--color-ink)"/><path d="M42 40h12" stroke="var(--color-ink)" stroke-width="3"/><path d="M48 20v-8" stroke="var(--color-ink)" stroke-width="3"/><circle cx="48" cy="9" r="4" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><path d="M24 54h-8v16M72 54h8v16" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 82v6M62 82v6" stroke="var(--color-ink)" stroke-width="4"/>`),
 svpirate:sl(`<path d="M48 44q20 0 22 42H26q2-42 22-42Z" fill="var(--sv-red)" stroke="var(--color-ink)" stroke-width="4"/><path d="M28 60h40M27 72h42" fill="none" stroke="var(--color-card)" stroke-width="3"/><path d="M26 56q-8 4-9 14M70 56q8 4 9 14" fill="none" stroke="var(--color-ink)" stroke-width="3"/><circle cx="48" cy="28" r="16" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M31 22q4-14 17-14t17 14q-17-6-34 0Z" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="3"/><path d="M31 22h34" stroke="var(--color-ink)" stroke-width="3"/><path d="M28 22q-8 2-10 8 8 2 13-3Z" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="3"/><path d="M36 26h12v10H36Z" fill="var(--sv-black)" stroke="var(--color-ink)" stroke-width="2.2"/><path d="M48 29h-18" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="58" cy="30" r="2.8" fill="var(--color-ink)"/><path d="M46 38q7 5 13-1" fill="none" stroke="var(--color-ink)" stroke-width="2.2"/><path d="M38 40q10 12 20 0 2 12-10 13t-10-13Z" fill="var(--sv-brown)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="68" cy="22" r="4.5" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="2.2"/>`),
 svsuper:sl(`<path d="M28 44q-14 6-16 24t10 22q6-20 8-36Z" fill="var(--cs-when)" stroke="var(--color-ink)" stroke-width="3"/><path d="M48 44q20 0 22 42H26q2-42 22-42Z" fill="var(--cs-like)" stroke="var(--color-ink)" stroke-width="4"/><path d="M48 56l6 12H42Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="2.2"/><path d="M26 56q-8 5-9 15M70 56q8 5 9 15" fill="none" stroke="var(--color-ink)" stroke-width="3"/><circle cx="48" cy="28" r="16" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M32 24q4-14 16-14t16 14q-16-5-32 0Z" fill="var(--sv-brown)" stroke="var(--color-ink)" stroke-width="3"/><path d="M31 28h34q-2 9-10 9t-7-5q0 5-7 5t-10-9Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="40" cy="31" r="1.9" fill="var(--color-ink)"/><circle cx="57" cy="31" r="1.9" fill="var(--color-ink)"/><path d="M42 39q6 5 12 0" fill="none" stroke="var(--color-ink)" stroke-width="2.2"/>`),
 svunicorn:sl(`<path d="M26 34l-6-16 16 8Z" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><path d="M70 34l6-16-16 8Z" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><path d="M27 30l-2-6 6 3Z" fill="var(--color-pink-light)"/><path d="M69 30l2-6-6 3Z" fill="var(--color-pink-light)"/><ellipse cx="48" cy="54" rx="23" ry="26" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="4"/><ellipse cx="48" cy="68" rx="14" ry="11" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="43" cy="66" r="1.9" fill="var(--color-ink)"/><circle cx="53" cy="66" r="1.9" fill="var(--color-ink)"/><path d="M42 74q6 4 12 0" fill="none" stroke="var(--color-ink)" stroke-width="2.2"/><circle cx="38" cy="50" r="4.4" fill="var(--color-ink)"/><circle cx="39.3" cy="48.8" r="1.3" fill="var(--color-card)"/><circle cx="58" cy="50" r="4.4" fill="var(--color-ink)"/><circle cx="59.3" cy="48.8" r="1.3" fill="var(--color-card)"/><path d="M40 16 48 0l8 16q-8 5-16 0Z" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/><path d="M43 12h10M45 7h6" fill="none" stroke="var(--color-yellow-deep)" stroke-width="2.2"/><path d="M34 34q6-12 14-12t14 12q-8-5-14 2t-14-2Z" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="3"/><path d="M40 28q4-4 8-4M52 26q4 1 6 4" fill="none" stroke="var(--cs-when)" stroke-width="2.2"/><path d="M24 44q-6 10-4 22M72 44q6 10 4 22" fill="none" stroke="var(--color-pink)" stroke-width="4"/>`),
 svwizard:sl(`<path d="M48 46q16 0 18 38H30q2-38 18-38Z" fill="var(--cs-when)" stroke="var(--color-ink)" stroke-width="4"/><path d="M38 60l3 3-3 3M58 58l3 3-3 3M46 72l3 3-3 3" fill="none" stroke="var(--color-yellow)" stroke-width="2.2"/><circle cx="48" cy="30" r="13" fill="var(--sv-cream)" stroke="var(--color-ink)" stroke-width="4"/><path d="M38 38q10 14 20 0 4 14-10 16t-10-16Z" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/><circle cx="43" cy="30" r="2.2" fill="var(--color-ink)"/><circle cx="54" cy="30" r="2.2" fill="var(--color-ink)"/><path d="M26 22h44L48 2Z" fill="var(--cs-when)" stroke="var(--color-ink)" stroke-width="4"/><path d="M44 12l3 4-3 4M56 14l2 3-2 3" fill="none" stroke="var(--color-yellow)" stroke-width="2.2"/><path d="M70 50v34" stroke="var(--color-ink)" stroke-width="4"/><circle cx="70" cy="44" r="6" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="3"/>`)
});
Object.assign(PIC,{
 svstinky:sl(`<path d="M30 60q-6-10 0-18t14-4" fill="none" stroke="var(--color-green)" stroke-width="5"/><path d="M48 54q-6-12 0-22t16-6" fill="none" stroke="var(--color-green)" stroke-width="5"/><path d="M66 58q-6-10-1-18t13-6" fill="none" stroke="var(--color-green)" stroke-width="5"/><path d="M24 70h48q6 0 6 8t-8 8H26q-8 0-8-8t6-8Z" fill="var(--color-green-deep)" stroke="var(--color-ink)" stroke-width="4"/><circle cx="38" cy="78" r="2.4" fill="var(--color-ink)"/><circle cx="58" cy="78" r="2.4" fill="var(--color-ink)"/>`),
 svwobbly:sl(`<path d="M20 30q14-12 28 0t28 0" fill="none" stroke="var(--cs-like)" stroke-width="7"/><path d="M20 52q14-12 28 0t28 0" fill="none" stroke="var(--cs-like)" stroke-width="7"/><path d="M20 74q14-12 28 0t28 0" fill="none" stroke="var(--cs-like)" stroke-width="7"/>`),
 svsoggy:sl(`<path d="M48 10q22 28 22 42a22 22 0 0 1-44 0c0-14 22-42 22-42Z" fill="var(--color-blue)" stroke="var(--color-ink)" stroke-width="4"/><path d="M38 50q-2 10 6 14" fill="none" stroke="var(--color-card)" stroke-width="3"/><path d="M26 82q10-6 22 0t24 0" fill="none" stroke="var(--color-blue-deep)" stroke-width="4"/>`),
 svsquishy:sl(`<ellipse cx="48" cy="56" rx="30" ry="18" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="4"/><path d="M28 48q20-8 40 0" fill="none" stroke="var(--color-pink-deep)" stroke-width="2.2"/><path d="M18 30q8 10 0 18M78 30q-8 10 0 18" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M34 76q14 6 28 0" fill="none" stroke="var(--color-pink-deep)" stroke-width="2.2"/>`),
 svbouncy:sl(`<path d="M8 80q12-44 34-44t20 22 14 22" fill="none" stroke="var(--color-ink)" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/><circle cx="74" cy="66" r="16" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="4"/><path d="M62 60q12-6 24 0" fill="none" stroke="var(--color-yellow-deep)" stroke-width="2.2"/><path d="M8 86h80" fill="none" stroke="var(--color-ink)" stroke-width="3"/>`),
 svtickly:sl(`<path d="M74 14q-46 12-52 54l11 11q44-8 54-52Z" fill="var(--cs-like)" stroke="var(--color-ink)" stroke-width="4"/><path d="M76 16 30 70" fill="none" stroke="var(--color-ink)" stroke-width="3"/><path d="M56 26q4 6 2 12M66 34q2 6-2 10" fill="none" stroke="var(--color-card)" stroke-width="2.2"/><path d="M28 74l-16 14" stroke="var(--color-ink)" stroke-width="4"/>`),
 svgiggly:sl(`<circle cx="48" cy="50" r="30" fill="var(--color-yellow)" stroke="var(--color-ink)" stroke-width="4"/><path d="M30 42q8-8 16 0M50 42q8-8 16 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/><path d="M30 58q18 20 36 0Z" fill="var(--color-ink)"/><path d="M40 72q8 4 16 0" fill="none" stroke="var(--sv-red)" stroke-width="3"/><path d="M86 28q6 4 6 10M10 26q-6 5-5 12" fill="none" stroke="var(--cs-who)" stroke-width="3"/>`),
 svcheeky:sl(`<circle cx="48" cy="50" r="30" fill="var(--cs-who)" stroke="var(--color-ink)" stroke-width="4"/><path d="M30 44q8 6 16 0" fill="none" stroke="var(--color-ink)" stroke-width="3"/><circle cx="60" cy="42" r="4" fill="var(--color-ink)"/><path d="M34 62q14 10 28 0" fill="none" stroke="var(--color-ink)" stroke-width="4"/><path d="M50 68q8 2 10 8" fill="var(--color-pink)" stroke="var(--color-ink)" stroke-width="3"/>`)
});
const SILLY_SET={
 who:[["svibis","Bin Chicken"],["svwombat","Wally Wombat"],["svgalah","Gary Galah"],["svlizard","Baz the Blue-tongue"],["svsnail","Sid the Snail"],["svpossum","the possum"],["svchook","the chook"],["svcrab","the crab"],["svmagpie","the magpie"],["svkoala","the koala"],["svprincess","the princess"],["svdragon","the dragon"],["svteacher","the teacher"],["svrobot","the robot"],["svpirate","the pirate"],["svsuper","the superhero"],["svunicorn","the unicorn"],["svwizard","the wizard"]],
 doing:[["svdance","is dancing"],["svgobble","is gobbling"],["svzoom","is zooming"],["svjuggle","is juggling"],["svsneeze","is sneezing"],["svsnore","is snoring"],["svtickle","is tickling"],["svbounce","is bouncing"],["svwobble","is wobbling"]],
 like:[["svstinky","stinky"],["svwobbly","wobbly"],["svsoggy","soggy"],["svsquishy","squishy"],["svbouncy","bouncy"],["svtickly","tickly"],["svgiggly","giggly"],["svcheeky","cheeky"],["big","big"],["little","little"],["muddy","muddy"],["wet","wet"]],
 what:[["svcake","a","cake"],["svbus","a","bus"],["svsock","a","sock"],["svjelly","a","jelly"],["svsausage","a","sausage"],["svtrumpet","a","trumpet"],["svfeather","a","feather"],["svbanana","a","banana"],["svball","a","ball"],["svsanga","a","sandwich"]]
};
Object.keys(SILLY_SET).forEach(k=>{SILLY[k]=SILLY_SET[k]});

/* Highlighter pens for Find Words: pick a pen, then tap the part of the sentence it matches.
   The child decides which role each part is, rather than being told which one to hunt for. */
const PEN=r=>`<svg class="peni" viewBox="0 0 40 100" stroke-linejoin="round" aria-hidden="true">
<path d="M14 92h12l3-12H11Z" fill="var(--cs-${r})" stroke="var(--color-ink)" stroke-width="3"/>
<rect x="7" y="22" width="26" height="58" rx="7" fill="var(--cs-${r})" stroke="var(--color-ink)" stroke-width="3"/>
<rect x="7" y="34" width="26" height="10" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/>
<rect x="11" y="8" width="18" height="14" rx="4" fill="var(--color-card)" stroke="var(--color-ink)" stroke-width="3"/></svg>`;

/* age bands for the Sentences shelf; a scene with no band falls into 6-8 */
const CSBANDS=[["u6","Little ones"],["6-8","Primary"],["9-12","Older"],["teen","Teens"]];
CSPIX.forEach(p=>{if(!p.band)p.band="6-8"});
