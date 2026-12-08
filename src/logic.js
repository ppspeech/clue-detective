/*STORIES*/
const TYPES=[["literal","Right there"],["why","Why / before"],["feel","Feelings"],["next","What next"],["where","Where & when"],["think","Thinking"],["word","Word meaning"],["say","What they’d say"],["you","If it were you"],["main","Main idea"]];
const TYPE=Object.fromEntries(TYPES);
const LVL={1:"Shorter stories · 5 sentences · about 5 to 7",2:"Longer stories · 7 to 8 sentences · about 8 to 11"};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const ausDate=iso=>{const [y,m,d]=iso.split("-");return d+"/"+m+"/"+y};
const ALL=[...PICS,...PICKS,...STORIES,...TEXTS,...CSPIX,...PASSAGES];
const BANK={pic:PICS,pick:PICKS,story:STORIES,text:TEXTS,cs:CSPIX,pass:PASSAGES};
const storyById=id=>ALL.find(s=>s.id===id);

const S={mode:"loading",clients:{},cur:null,view:"session",storyId:STORIES[0].id,q:0,found:{},hl:false,hide:false,first:false,kid:false,kstep:null,hv:false,hlock:false,wasCur:null,ans:false,cm:"build",mix:{},mixOpts:{},level:"story",dlg:null,toast:null,confirm:null};
let DB=null,UID=null;const saving={},dirty={};

function newClient(name){return {id:"c"+uid(),name:name||"New child",notes:"",band:"6-8",blank:4,sb:0,cs:["who","doing","what"],created:Date.now(),attempts:[]}}
function exampleClient(){
  const c=newClient("Mia (example)");c.id="example";
  const mk=(date,sid,sc,listen,reads)=>({id:"a"+uid(),date,storyId:sid,scores:sc,listen,reads,found:[]});
  c.attempts=[
    mk("2026-11-03","sandcastle",{0:2,1:2,2:1,3:1,4:0,5:1,6:0},false,1),
    mk("2026-11-03","cake",{0:2,1:2,2:2,3:1,4:1,5:0},false,2),
    mk("2026-11-10","hat",{0:2,1:2,2:2,3:1,4:1,5:2,6:1},true,2),
    mk("2026-11-17","possum",{0:2,1:2,2:2,3:2,4:1,5:1,6:2},true,1),
    mk("2026-11-17","biscuit",{0:2,1:2,2:2,3:1,4:1,5:2},true,2)];
  return c;
}

/* ---------- storage ---------- */
async function persist(cid){
  const c=S.clients[cid];if(!c||S.mode!=="live")return;
  if(saving[cid]){dirty[cid]=true;return}
  saving[cid]=true;
  try{await DB.collection("data/users/"+UID).doc(cid).set(JSON.parse(JSON.stringify(c)))}
  catch(e){toast(e&&e.code==="quota_exceeded"?"Storage is full. Delete some old sessions.":"Couldn’t save just now. Try again in a moment.")}
  saving[cid]=false;if(dirty[cid]){dirty[cid]=false;persist(cid)}
}
async function removeClient(cid){
  delete S.clients[cid];if(S.cur===cid)S.cur=Object.keys(S.clients)[0]||null;
  if(S.mode==="live"){try{await DB.collection("data/users/"+UID).doc(cid).delete()}catch(e){toast("Couldn’t delete. Try again.")}}
  render();
}
const cur=()=>S.clients[S.cur]||null;
function save(){if(S.cur)persist(S.cur);render()}
let toastT;function toast(m){S.toast=m;render();clearTimeout(toastT);toastT=setTimeout(()=>{S.toast=null;render()},2600)}
function isTyping(){const a=document.activeElement;return a&&(a.tagName==="TEXTAREA"||a.tagName==="SELECT"||a.tagName==="INPUT")}
let LASTC=null;try{LASTC=localStorage.getItem("clue-last")}catch(e){}
function pick(cid){S.cur=cid;S.confirm=null;resetStory();try{localStorage.setItem("clue-last",cid)}catch(e){}}
function resetStory(){S.pk={};S.rk={};S.sec=null;S.kstep=null;S.ans=false;S.mix={};S.mixOpts={};S.sort=null;S.find=null;S.gap=null;if(typeof lastSaid!=="undefined")lastSaid=null;S.q=0;S.found={};S.hl=false;S.hide=false;S.first=false;const a=todayAtt(false);if(a){(a.found||[]).forEach(i=>S.found[i]=true);S.q=firstUnasked(a)}}

let OWNER=true;
/* true when the page is served on its own (GitHub Pages, a local file),
   with no artifact runtime behind it. Those visitors land in Home practice. */
let STANDALONE=false;
function homeKid(){return {id:"home",name:"",band:"6-8",blank:4,frame:3,sb:2,cs:["who","doing","what"],notes:"",attempts:[],created:Date.now()}}
function homeStart(locked){S.mode=locked?"home":S.mode;S.hv=true;S.hlock=!!locked;
  if(!S.clients.home)S.clients.home=homeKid();
  S.wasCur=S.wasCur||S.cur;S.cur="home";S.kid=false;resetStory();render()}
function homeEnd(){S.hv=false;if(S.wasCur&&S.clients[S.wasCur])S.cur=S.wasCur;S.wasCur=null;resetStory();render()}

async function boot(){
  let db=null,user=null;
  const timer=new Promise(r=>setTimeout(()=>r(null),10000));
  STANDALONE=!(window.claude&&claude.use);
  if(window.claude&&claude.use){try{[db,user]=await Promise.race([Promise.all([claude.use("db"),claude.use("user")]),timer.then(()=>[null,null])])}catch(e){}}
  if(user){try{OWNER=await user.isOwner()}catch(e){OWNER=true}}
  if(user&&!OWNER){S.clients={};homeStart(true);return}
  if(db&&user){try{UID=await user.id()}catch(e){UID=null}}
  if(db&&UID){
    DB=db;S.mode="live";let first=true;
    const fail=setTimeout(()=>{if(first)demo()},10000);
    DB.collection("data/users/"+UID).onSnapshot(snap=>{
      clearTimeout(fail);
      const next={};snap.docs.forEach(d=>{const v=d.data();if(v&&v.attempts)next[d.id]=JSON.parse(JSON.stringify(v))});
      Object.keys(saving).forEach(k=>{if(saving[k]&&S.clients[k])next[k]=S.clients[k]});
      S.clients=next;
      if(!S.cur||!S.clients[S.cur]){S.cur=(LASTC&&S.clients[LASTC])?LASTC:(Object.keys(S.clients)[0]||null);if(first)resetStory()}
      if(first||!isTyping())render();first=false;
    },()=>{clearTimeout(fail);demo()});
  }else{demo();if(STANDALONE)homeStart(false)}
}
function demo(){S.mode="demo";const ex=exampleClient();S.clients={[ex.id]:ex};S.cur=ex.id;resetStory();render()}


/* ---------- sentence builder (Pick from 3) ---------- */
const sbEntry=(st,i)=>((typeof SB!=="undefined"&&SB[st.id])||[])[i];
function pickDone(c,st,a,i){const L=(c&&c.sb)||0;const sc=(a&&a.scores)||{};const wy=(a&&a.why)||{};const rd=(a&&a.read)||{};
  if(!sbEntry(st,i)||L===0||L===2)return sc[i]!==undefined;
  if(L===1)return !!rd[i];
  if(L===3)return wy[i]!==undefined;
  return sc[i]!==undefined&&wy[i]!==undefined}
const sbAll=(c,st,a)=>st.qs.every((x,i)=>pickDone(c,st,a,i));

/* ---------- colourful semantics ---------- */
const csOn=c=>{const r=c&&c.cs;return (r&&r.length)?r:["who","doing","what"]};
const csIdx=k=>ROLES.findIndex(x=>x[0]===k);
const csAsk=c=>CS_ASK.filter(k=>csOn(c).includes(k));
/* mixing roles across pictures can put "a" in front of a vowel */
const aAn=(lead,next)=>(/\ba$/i.test(lead)&&/^[aeiou]/i.test(next))?lead.replace(/a$/i,"an"):lead;
function csSegments(st,c){const on=csOn(c);const W=k=>st.roles[k].o[st.roles[k].a];const out=[];
  ROLES.forEach(([k])=>{if(!on.includes(k))return;const o=W(k);let t;
    if(k==="like"){const hw=on.includes("what");t=(hw?aAn(W("what")[1],o[1])+" ":"")+o[1]}
    else if(k==="what")t=on.includes("like")?o[2]:aAn(o[1],o[2])+" "+o[2];
    else t=o[1];
    out.push({k,t,ic:o[0]})});
  return out}
const norm=t=>String(t||"").toLowerCase().replace(/[.,]/g,"").replace(/\s+/g," ").trim();
function gapOk(input,target){const a=norm(input),b=norm(target);if(!a)return false;
  return a===b||(a.length>2&&b.endsWith(a))}
const sillyWords=(mix,on)=>{const out=[];const pl=mix.who&&PLURAL.has(mix.who[1]);
  ROLES.forEach(([k])=>{if(!on.includes(k)||!mix[k])return;const o=mix[k];
    if(k==="doing")out.push((pl?"are":"is")+" "+verbStem(o[1]));
    else if(k==="like"){const hw=on.includes("what")&&mix.what;out.push((hw?aAn(mix.what[1],o[1])+" ":"")+o[1])}
    else if(k==="what")out.push(on.includes("like")?o[2]:aAn(o[1],o[2])+" "+o[2]);
    else out.push(o[1])});
  const t=out.join(" ");return t?t.charAt(0).toUpperCase()+t.slice(1)+".":""};
function sillyDeal(k){const pool=SILLY[k];const out=[];const used={};
  while(out.length<3&&out.length<pool.length){const i=Math.floor(Math.random()*pool.length);if(used[i])continue;used[i]=1;out.push(pool[i])}
  return out}
function csCur(c,a){const sc=(a&&a.scores)||{};return csAsk(c).find(k=>sc[csIdx(k)]===undefined)||null}
function csWords(st,c,sc){const on=csOn(c);const W=k=>st.roles[k].o[st.roles[k].a];const out=[];
  ROLES.forEach(([k])=>{if(!on.includes(k)||sc[csIdx(k)]===undefined)return;const o=W(k);
    if(k==="like"){const hasWhat=on.includes("what")&&sc[csIdx("what")]!==undefined;out.push((hasWhat?aAn(W("what")[1],o[1])+" ":"")+o[1])}
    else if(k==="what"){out.push(on.includes("like")?o[2]:aAn(o[1],o[2])+" "+o[2])}
    else out.push(o[1])});
  const t=out.join(" ");return t?t.charAt(0).toUpperCase()+t.slice(1)+".":""}

/* ---------- attempts ---------- */
function todayAtt(create){
  const c=cur();if(!c)return null;
  let a=c.attempts.find(x=>x.date===today()&&x.storyId===S.storyId);
  if(!a&&create){a={id:"a"+uid(),date:today(),storyId:S.storyId,scores:{},listen:S.hide,reads:1,found:[]};c.attempts.push(a)}
  return a;
}
const BANDS=[["u6","Under 6"],["6-8","6 to 8 years"],["9-12","9 to 12 years"],["teen","Teens and young adults"]];
const BAND_TIP={"u6":"Blank levels 2 and 3 first. Why and reason questions (level 4) are still coming in around 5. Shorter stories.",
 "6-8":"Feelings and problem inferences should be in place. Use all levels, and move from shorter to longer stories.",
 "9-12":"School leans on why questions and predicting. Longer stories, and always ask for the reason.",
 "teen":"These stories are too young. Use them only as a warm-up until the Short texts level is built."};
const BLANK_NAME={1:"Level 1, name what you see",2:"Level 2, in the story",3:"Level 3, think about it",4:"Level 4, reason it out"};
const needsWhy=q=>q.t!=="literal"&&!q.opts;
function isDone(a,st,i){return a.scores[i]!==undefined&&(!needsWhy(st.qs[i])||(a.why||{})[i]!==undefined)}
function firstUnasked(a){const st=storyById(a.storyId);for(let i=0;i<st.qs.length;i++)if(!isDone(a,st,i))return i;return 0}
function starter(q,pic,lv){lv=lv||3;const who=pic?"They":"They";const seen=pic?"I see":"I heard";
  if(lv===1)return "___.";
  if(lv===4)return q.t==="literal"?"It was ___.":seen+" ___. I know ___. So I think ___.";
  const F={literal:["It was ___.","It was ___."],why:["Because ___.","I think it was because ___."],feel:["They feel ___.","I think they feel ___ because ___."],next:["They will ___.","Next, I think they will ___ because ___."],
   where:["They are ___.","I think they are ___ because "+(pic?"I can see":"I heard")+" ___."],think:["They think ___.","I think they are thinking ___ because ___."],word:["It means ___.","I think it means ___ because ___."],
   say:["“___.”","They could say, “___,” because ___."],you:["I would ___.","I would ___ because ___."],main:["It is about ___.","This is mostly about ___."]}[q.t];
  return F[lv===2?0:1]}
const FRAME_NAME={1:"One word",2:"Short sentence",3:"Sentence with because",4:"See, know, think"};
function tallyAtt(a){
  const st=storyById(a.storyId);const r={lit:[0,0],inf:[0,0],why:[0,0],by:{},bl:{},sec:{},help:0};if(!st)return r;
  st.qs.forEach((q,i)=>{const v=a.scores[i];if(v===undefined)return;const k=q.t==="literal"?"lit":"inf";r[k][0]+=v;r[k][1]+=2;
    r.by[q.t]=r.by[q.t]||[0,0];r.by[q.t][0]+=v;r.by[q.t][1]+=2;
    r.bl[q.b]=r.bl[q.b]||[0,0];r.bl[q.b][0]+=v;r.bl[q.b][1]+=2;
    if(q.sec){r.sec[q.sec]=r.sec[q.sec]||[0,0];r.sec[q.sec][0]+=v;r.sec[q.sec][1]+=2}
    const w=(a.why||{})[i];if(w!==undefined){r.why[0]+=w;r.why[1]+=2}
    if((a.help||{})[i])r.help++});
  return r;
}
const pct=(x)=>x[1]?Math.round(100*x[0]/x[1]):null;
const fr=(x)=>x[1]?x[0]+"/"+x[1]:"–";
const howStr=(st,a)=>st.kind==="pic"?"picture":st.kind==="pick"?"picture, picked from 3 cards (2 = first try, 1 = second try)"+(a.why&&Object.keys(a.why).length?", with the sentence builder":""):
 st.kind==="cs"?"sentence building (colourful semantics), roles: "+(a.roles||["who","doing","what"]).join(", ")+", picked from 3 cards (2 = first try, 1 = second try)":
 st.kind==="pass"?"passage, reading level "+st.grade+", read \u00d7"+(a.reads||1)+", answers picked from 3 (2 = first try, 1 = second try)":
 (st.kind==="text"?"short text, ":(st.lvl===1?"shorter":"longer")+" story, ")+(a.listen?"text hidden":"text visible")+(a.reads>1?", read \u00d7"+a.reads:"");
function summary(c,dateIso){
  const atts=c.attempts.filter(a=>a.date===dateIso&&Object.keys(a.scores).length);
  if(!atts.length)return "";
  let lines=["Inferencing (Clue Detective), "+ausDate(dateIso)];
  const all={lit:[0,0],inf:[0,0],why:[0,0],by:{},bl:{},help:0,n:0};
  atts.forEach(a=>{const st=storyById(a.storyId);const t=tallyAtt(a);
    let one="\u2022 "+st.title+" ("+howStr(st,a)+"): right there "+fr(t.lit)+", inferences "+fr(t.inf)+(t.why[1]?", reasons "+fr(t.why):"");
    if(st.kind==="pass"){one+=". Sections: "+st.sec.map(k=>st.secname[k].toLowerCase()+" "+fr(t.sec[k]||[0,0])).join(", ");
      const x=a.extra||{};const dn=[x.ask?"asked a question of their own":null,x.write?"writing task done":null].filter(Boolean);
      if(dn.length)one+=". "+dn.join(", ")+".";}
    lines.push(one);

    ["lit","inf","why"].forEach(k=>{all[k][0]+=t[k][0];all[k][1]+=t[k][1]});all.help+=t.help;all.n+=Object.keys(a.scores).length;
    Object.entries(t.bl).forEach(([k,v])=>{all.bl[k]=all.bl[k]||[0,0];all.bl[k][0]+=v[0];all.bl[k][1]+=v[1]});
    Object.entries(t.by).forEach(([k,v])=>{all.by[k]=all.by[k]||[0,0];all.by[k][0]+=v[0];all.by[k][1]+=v[1]})});
  lines.push("Overall: literal (right there) "+fr(all.lit)+(pct(all.lit)!==null?" ("+pct(all.lit)+"%)":"")+"; inferential "+fr(all.inf)+(pct(all.inf)!==null?" ("+pct(all.inf)+"%)":"")+".");
  const inf=Object.entries(all.by).filter(([k])=>k!=="literal").map(([k,v])=>TYPE[k]+" "+fr(v));
  if(inf.length)lines.push("By inference type: "+inf.join(", ")+".");
  const weak=Object.entries(all.by).filter(([k,v])=>k!=="literal"&&pct(v)<50).map(([k])=>TYPE[k].toLowerCase());
  if(weak.length)lines.push("Most support needed with: "+weak.join(", ")+".");
  if(all.why[1])lines.push("Reasons (“How do you know?”): "+fr(all.why)+" ("+pct(all.why)+"%).");
  const bl=Object.entries(all.bl).sort().map(([k,v])=>"level "+k+" "+fr(v));
  if(bl.length)lines.push("By Blank level: "+bl.join(", ")+".");
  if(all.help)lines.push("Help (sentence starter, model or cue) was needed on "+all.help+" of "+all.n+" questions.");
  lines.push("Each answer scored 2 = full, 1 = partial, 0 = incorrect or none. Reasons scored the same way, separately.");
  return lines.join("\n");
}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast("Copied. Paste it into your notes.")}catch(e){S.dlg={title:"Copy summary",html:`<h2 class="h2">Copy summary</h2><p class="note">Copying was blocked here. Select the text and copy it.</p><textarea readonly rows="9" style="width:100%;border:1px solid var(--line2);border-radius:10px;padding:10px">${esc(t)}</textarea><button class="btn" data-a="closedlg">Done</button>`};render()}}

