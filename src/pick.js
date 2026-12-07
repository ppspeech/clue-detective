/* Pick from 3: a photo, one short question, three picture cards. Original drawings and questions. */
const fc=(inner)=>`<svg class="pico" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="48" cy="48" r="38" fill="var(--color-card)"/>${inner}</svg>`;
const pi=(inner)=>`<svg class="pico" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const EY='<circle cx="35" cy="42" r="3.5" fill="currentColor"/><circle cx="61" cy="42" r="3.5" fill="currentColor"/>';
const PIC={
 happy:fc(EY+'<path d="M32 58q16 14 32 0"/>'),
 sad:fc(EY+'<path d="M34 66q14 -12 28 0"/><path d="M28 34l10 -4M68 34l-10 -4"/>'),
 cross:fc(EY+'<path d="M35 64h26"/><path d="M27 30l13 6M69 30l-13 6"/>'),
 scared:fc('<circle cx="35" cy="42" r="5"/><circle cx="61" cy="42" r="5"/><ellipse cx="48" cy="64" rx="6" ry="8"/><path d="M28 30q7 -5 13 -2M68 30q-7 -5 -13 -2"/>'),
 sleepy:fc('<path d="M29 43q6 5 12 0M55 43q6 5 12 0"/><path d="M42 62q6 4 12 0"/><path d="M70 14h10l-10 10h10" stroke-width="3"/>'),
 sick:fc('<path d="M29 41h12M55 41h12"/><path d="M34 64q4 -5 8 0t8 0t8 0"/><path d="M60 62l14 14" stroke-width="5"/>'),
 excited:fc(EY+'<path d="M30 54h36q-4 20 -18 20t-18 -20Z" fill="currentColor"/><path d="M28 30q7 -6 13 -3M68 30q-7 -6 -13 -3"/>'),
 worried:fc(EY+'<path d="M34 64q4 -4 8 0t8 0t8 0"/><path d="M28 36l12 -6M68 36l-12 -6"/>'),
 hurt:fc('<path d="M29 38l10 5l-10 5M67 38l-10 5l10 5"/><path d="M34 68q14 -12 28 0"/>'),
 home:pi('<path d="M12 46 48 16l36 30"/><path d="M22 40v40h52V40"/><path d="M40 80V58h16v22"/>'),
 school:pi('<path d="M10 82V44h76v38Z"/><path d="M36 44V26h24v18"/><path d="M48 26V10h12l-4 5 4 5H48"/><path d="M42 82V64h12v18M20 56h8M68 56h8"/>'),
 beach:pi('<circle cx="70" cy="24" r="10"/><path d="M8 62q10 -8 20 0t20 0t20 0t20 0"/><path d="M8 78q10 -8 20 0t20 0t20 0t20 0"/><path d="M30 50V26M14 34q16 -18 32 0Z"/>'),
 park:pi('<circle cx="48" cy="34" r="24"/><path d="M48 58v26M48 70l10 -10M34 84h28"/>'),
 shops:pi('<path d="M20 34h56l6 50H14Z"/><path d="M34 44V26a14 14 0 0 1 28 0v18"/>'),
 bed:pi('<path d="M10 78V34M10 62h76v16M86 62V50H38v12"/><rect x="16" y="46" width="18" height="12" rx="5"/>'),
 field:pi('<path d="M14 70V34h68v36"/><path d="M14 46h68M30 34v36M48 34v36M66 34v36" stroke-width="2.5"/><circle cx="48" cy="80" r="7"/>'),
 bush:pi('<path d="M30 14 12 46h12L10 70h40L36 46h12Z"/><path d="M30 70v14"/><path d="M66 30 52 54h10L50 74h32L70 54h10Z"/><path d="M66 74v10"/>'),
 donut:pi('<circle cx="48" cy="48" r="32"/><circle cx="48" cy="48" r="11"/><path d="M30 34l5 3M60 30l3 5M66 52l5 -1M36 64l3 -5" stroke-width="3"/>'),
 ball:pi('<circle cx="48" cy="48" r="32"/><path d="M18 40q30 12 60 0M24 70q24 -14 48 0"/>'),
 tick:pi('<path d="M20 50l18 18 38 -42" stroke-width="9"/>')
};
const O=(k,l)=>[k,l||k];
const PK=(id,title,qs)=>({id:"k-"+id,kind:"pick",img:"pics/"+id+".jpg",title,lines:[],qs:qs.map(([t,q,opts,a])=>({t,q,s:q,opts,a,c:[],k:"",ex:["","",""],b:t==="feel"?3:2}))});
const FEEL="How do they feel?",WHERE="Where are they?";
const PICKS=[
 PK("piggybank","The piggy bank",[["feel","How does he feel?",[O("sad"),O("happy"),O("scared")],1],["where","Where is he?",[O("home","at home"),O("beach","the beach"),O("school")],0]]),
 PK("sand","Buried in the sand",[["feel","How does he feel?",[O("happy"),O("cross"),O("sad")],0],["where",WHERE,[O("school"),O("shops","the shops"),O("beach","the beach")],2]]),
 PK("bedtime","Bedtime",[["feel","How does she feel?",[O("cross"),O("sleepy"),O("scared")],1],["where","Where is she?",[O("bed","in bed"),O("park","the park"),O("school")],0]]),
 PK("candles","Birthday candles",[["feel","How does he feel?",[O("scared"),O("cross"),O("happy")],2]]),
 PK("biggame","The big game",[["feel",FEEL,[O("excited"),O("sad"),O("sleepy")],0],["where",WHERE,[O("beach","the beach"),O("home","at home"),O("school")],1]]),
 PK("sickday","A day in bed",[["feel",FEEL,[O("happy"),O("excited"),O("sick")],2],["where",WHERE,[O("park","the park"),O("bed","in bed"),O("shops","the shops")],1]]),
 PK("trumpet","The trumpet",[["feel","How do the grown-ups feel?",[O("happy"),O("cross"),O("sleepy")],1],["where",WHERE,[O("home","at home"),O("school"),O("beach","the beach")],0]]),
 PK("test","The test",[["feel","How does she feel?",[O("worried"),O("happy"),O("excited")],0],["where",WHERE,[O("home","at home"),O("beach","the beach"),O("school")],2]]),
 PK("biketrack","The bike track",[["feel","How does the person on the ground feel?",[O("happy"),O("sleepy"),O("hurt")],2],["where",WHERE,[O("shops","the shops"),O("bush","the bush"),O("beach","the beach")],1]]),
 PK("trophy","The trophy",[["feel",FEEL,[O("sad"),O("excited"),O("scared")],1],["where",WHERE,[O("field","a sports field"),O("home","at home"),O("shops","the shops")],0]]),
 PK("moving","Moving day",[["feel","How does the boy feel?",[O("excited"),O("cross"),O("sad")],0]]),
 PK("learning","Learning to ride",[["feel","How does she feel?",[O("scared"),O("sad"),O("happy")],2],["where",WHERE,[O("school"),O("park","the park"),O("shops","the shops")],1]]),
 PK("boardgame","The board game",[["feel","How does the woman feel?",[O("happy"),O("cross"),O("sad")],0]]),
 PK("dogwalk","Walking the dog",[["feel","How does she feel?",[O("scared"),O("happy"),O("sad")],1]]),
 PK("pinata","The piñata",[["feel","How do the children feel?",[O("sleepy"),O("sad"),O("excited")],2],["where",WHERE,[O("park","the park"),O("shops","the shops"),O("school")],0]]),
 PK("handsup","Hands up",[["feel",FEEL,[O("sad"),O("excited"),O("sleepy")],1],["where",WHERE,[O("beach","the beach"),O("home","at home"),O("school")],2]]),
 PK("bubbles","Bubbles",[["feel",FEEL,[O("happy"),O("cross"),O("scared")],0]]),
 PK("donut","The donut",[["think","What does the dog want?",[O("ball","the ball"),O("donut","the donut"),O("bed","a sleep")],1]]),
 PK("shopping","At the shops",[["feel","How does the girl feel?",[O("sleepy"),O("sad"),O("excited")],2],["where",WHERE,[O("shops","the shops"),O("beach","the beach"),O("school")],0]]),
 PK("storytime","Story time",[["where",WHERE,[O("park","the park"),O("bed","in bed"),O("shops","the shops")],1]]),
 PK("map","The map",[["feel",FEEL,[O("happy"),O("sleepy"),O("worried")],2]]),
 PK("homefromschool","Home time",[["feel","How does he feel?",[O("happy"),O("sad"),O("cross")],0],["where","Where is he now?",[O("beach","the beach"),O("shops","the shops"),O("home","at home")],2]]),
 PK("asleep","Asleep in class",[["feel","How does she feel?",[O("excited"),O("sleepy"),O("happy")],1],["where","Where is she?",[O("school"),O("beach","the beach"),O("shops","the shops")],0]])
];
