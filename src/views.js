/* ---------- views ---------- */
const SH={
  star:`<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 2 61 28 86 14 76 40 98 50 76 60 86 86 61 72 50 98 39 72 14 86 24 60 2 50 24 40 14 14 39 28Z" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/></svg>`,
  plus:`<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="34" stroke-linecap="round" d="M50 20V80M20 50H80" transform="rotate(18 50 50)"/></svg>`,
  tri:`<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="14" stroke-linejoin="round" d="M12 16H88L50 84Z"/></svg>`,
  heart:`<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 90C18 66 6 48 6 32 6 18 17 8 29 8c9 0 17 5 21 13 4-8 12-13 21-13 12 0 23 10 23 24 0 16-12 34-44 58Z"/></svg>`
};
const ic=d=>`<svg class="kic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={eye:ic('<path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24Z"/><circle cx="24" cy="24" r="6"/>'),bulb:ic('<path d="M17 31c-4-3-6-7-6-11a13 13 0 0 1 26 0c0 4-2 8-6 11v5H17Z"/><path d="M19 42h10"/>'),talk:ic('<path d="M7 10h34v22H22l-9 8v-8H7Z"/>')};
Object.assign(IC,{
 mark:ic('<circle cx="21" cy="21" r="13"/><path d="M31 31l11 11"/>'),
 play:ic('<path d="M8 10h32v28H8Z"/><path d="M20 19l10 5-10 5Z"/>'),
 chart:ic('<path d="M8 40h32"/><path d="M14 40V26M24 40V12M34 40V20"/>')
});
const QSHORT={literal:"Right there",why:"Why",feel:"Feelings",next:"What next",where:"Where",think:"Thinking",word:"Word",say:"Say",you:"If you",main:"Main idea"};
function render(){
  const app=$("#app");const sy=window.scrollY;
  if(S.mode==="loading"){app.innerHTML=`<p class="note">Loading your children…</p>`;return}
  const c=cur();
  const kids=Object.values(S.clients).sort((a,b)=>(a.name||"").localeCompare(b.name||""));
  if(S.hv){const hc=cur();if(hc){app.innerHTML=homeView(hc);window.scrollTo(0,0);return}}
  if(c&&S.kid){const k=storyById(S.storyId).kind;app.innerHTML=k==="pick"?`<div class="kid">${pickStage(c,true)}</div>`:k==="cs"?`<div class="kid">${csLevel(c,true)}</div>`:k==="pass"?`<div class="kid">${passStage(c,true)}</div>`:kidView(c);window.scrollTo(0,0);return}
  const item=s=>{const d=lastDone(c,s.id);return `<button class="chip" data-a="story" data-v="${s.id}" aria-pressed="${s.id===S.storyId}"><span class="t">${esc(s.title)}</span>${d?`<span class="when" title="Last done ${ausDate(d)}">${ausDate(d).slice(0,5)}</span>`:""}</button>`};
  const group=(lab,list)=>`<span class="shelflab">${esc(lab)}</span>${list.map(item).join("")}`;
  let h=`<aside class="rail"><span class="mark" aria-hidden="true">${IC.mark}</span>
  <ul aria-label="View">${[["session","Session",IC.play],["progress","Progress",IC.chart]].map(([v,l,icn])=>`<li><button class="ico" data-a="view" data-v="${v}" aria-pressed="${S.view===v}" title="${l}"><span class="visually-hidden">${l}</span>${icn}</button></li>`).join("")}</ul></aside>
  <main class="main"><header class="topbar"><svg class="mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M29.5 29.5 41.5 41" stroke="#121212" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="19.4" cy="20.6" r="15" fill="#f4cb45"/><circle cx="20" cy="20" r="12" fill="#abcbf3"/><ellipse cx="20" cy="20" rx="7.2" ry="7.8" fill="#fffefb"/><circle cx="22.3" cy="21.7" r="3.4" fill="#121212"/></svg><h1>Clue Detective</h1>
  ${c&&S.view==="session"?`<div class="lvl" role="group" aria-label="Level">${[["pic","Pictures"],["pick","Pick from 3"],["story","Stories"],["text","Texts"],["cs","Sentences"],["pass","Passages"]].map(([v,l])=>`<button data-a="level" data-v="${v}" aria-pressed="${S.level===v}">${l}</button>`).join("")}</div>`:""}
  <span class="sp"></span>
  <label for="who" class="visually-hidden">Child</label>
  <select id="who" data-ch="who">${kids.map(k=>`<option value="${k.id}" ${k.id===S.cur?"selected":""}>${esc(k.name)}</option>`).join("")}${kids.length?"":`<option value="">No children yet</option>`}</select>
  <button class="btn small" data-a="addkid">Add child</button>
  <button class="btn quiet small" data-a="homeon" title="What a parent sees">Home practice</button>
  ${S.mode==="demo"?`<span class="demo">Example only, nothing is saved</span>`:""}</header>`;
  if(c&&S.view==="session"){
    h+=`<div class="shelf" role="group" aria-label="Choose one">`;
    if(S.level==="pic")h+=PICS.map(item).join("");
    else if(S.level==="pick")h+=PICKS.map(item).join("");
    else if(S.level==="cs")h+=CSBANDS.map(([b,lab])=>{const l=CSPIX.filter(p=>p.band===b);return l.length?group(lab,l):""}).join("");
    else if(S.level==="pass")h+=[[2,"Grade 2"],[3,"Grade 3"],[4,"Grade 4"]].map(([l,lab])=>group(lab,PASSAGES.filter(s=>s.lvl===l))).join("");
    else if(S.level==="text")h+=[["Story","Stories"],["Information","Information"]].map(([g,lab])=>group(lab,TEXTS.filter(s=>s.genre===g))).join("");
    else h+=[[1,"Shorter"],[2,"Longer"]].map(([l,lab])=>group(lab,STORIES.filter(s=>s.lvl===l))).join("");
    h+=`</div>`;
  }
  if(!c)h+=`<div class="empty"><p>No children yet. Add one and their stories, scores and progress are kept here.</p><button class="btn" data-a="addkid">Add child</button></div>`;
  else if(S.view!=="session")h+=progressView(c);
  else{const k=storyById(S.storyId).kind;h+=k==="pick"?pickStage(c,false):k==="cs"?csLevel(c,false):k==="pass"?passView(c):sessionView(c)}
  h+=`</main>`;
  if(S.dlg)h+=`<div class="veil" data-a="closedlg" data-self="1"><div class="dlg" role="dialog" aria-modal="true" aria-label="${esc(S.dlg.title)}">${S.dlg.html}</div></div>`;
  if(S.toast)h+=`<div class="toast" role="status">${esc(S.toast)}</div>`;
  app.innerHTML=h;
  const f=$("#dlgin");if(f)f.focus();
  window.scrollTo(0,sy);
}

function lastDone(c,sid){const a=c.attempts.filter(x=>x.storyId===sid&&Object.keys(x.scores).length).sort((x,y)=>y.date.localeCompare(x.date))[0];return a?a.date:null}
const KIND=(t,pic)=>t==="literal"?(pic?"Right there in the picture.":"Right there in the story."):TYPE[t]+". An inference.";
const QARTIP={"Right There":"the answer is in one sentence","Think and Search":"join clues from different sentences","Author and Me":"clues plus what you know","On My Own":"from your own knowledge"};
const linesHtml=(st,hlSet,first)=>{let n=0,out="";const brk=new Set();(st.paras||[]).forEach(p=>{n+=p;brk.add(n)});st.lines.forEach((t,i)=>{if(first&&i>0)return;out+=`<li${brk.has(i)?' class="pb"':""}><button class="ln${hlSet.includes(i)?" hl":""}" data-a="line" data-v="${i}" aria-pressed="${!!S.found[i]}"><span class="n">${i+1}</span><span>${esc(t)}</span></button></li>`});return out};

function sessionView(c){
  const st=storyById(S.storyId);const a=todayAtt(false);const scores=a?a.scores:{};const why=(a&&a.why)||{};const help=(a&&a.help)||{};
  const q=st.qs[S.q];const hlSet=S.hl?q.c:[];const target=c.blank||4;
  const pic=st.kind==="pic";const txt=st.kind==="text";
  let h=`<header class="mhead"><div><h2>${esc(st.title)}</h2><p class="cue">${pic?"Look at the picture together. First say: “Look like a detective. What clues can you see?”":txt?"They read it, or you read it aloud. First say: “Read like a detective. Hunt for clues, and stop at any clunks.”":"Read it aloud. First say: “Listen like a detective. Make a movie in your head and listen for clues.”"}</p></div><span class="sp"></span>
  <div class="how">${pic?"":`${txt?`<button class="btn quiet" data-a="first" aria-pressed="${S.first}">First sentence only</button>`:""}<button class="btn quiet" data-a="hide" aria-pressed="${S.hide}">${S.hide?"Text hidden":"Hide text"}</button><button class="btn quiet" data-a="read">Read again, ${a?a.reads:1} so far</button>`}<button class="btn" data-a="kid">Show to child</button></div></header>
  <div class="desk"><section class="story${pic?" pstory":""}" aria-label="${pic?"Picture":"Story"}">`;
  if(pic)h+=`<img class="photo" src="${st.img}" alt="${esc(st.lines.join(". "))}"><ul class="clues">${st.lines.map((t,i)=>`<li><button class="ln${hlSet.includes(i)?" hl":""}" data-a="line" data-v="${i}" aria-pressed="${!!S.found[i]}"><span class="n">${i+1}</span><span>${esc(t)}</span></button></li>`).join("")}</ul><p class="note">Tap a clue when they spot it.</p>`;
  else if(S.hide)h+=`<p class="hush">The text is hidden so they listen. Show it again when you want them to find the clue sentences.</p>`;
  else h+=`<ol class="lines${txt?" tlines":""}">${linesHtml(st,hlSet,txt&&S.first)}</ol>${txt&&S.first?`<p class="predict">Predict: what might this be about? Then show the rest.</p>`:`<p class="note">Tap a sentence when they find a clue in it.${txt?` Possible clunks: ${st.clunks.join(", ")}. Fix-up: dig into memory, read around it, swap in a similar word, study the word.`:""}</p>`}`;
  h+=`</section>`;
  const t=a?tallyAtt(a):{lit:[0,0],inf:[0,0],why:[0,0]};
  const litMax=st.qs.filter(x=>x.t==="literal").length*2,infMax=st.qs.filter(x=>x.t!=="literal").length*2;
  const has=a&&Object.keys(a.scores).length;
  h+=`<section class="work" aria-label="Question"><ol class="qnav">${st.qs.map((x,i)=>{const v=scores[i];
    return `<li><button class="qn${v!==undefined?" s"+v:""}${x.b>target?" over":""}" data-a="q" data-v="${i}" aria-current="${i===S.q}" title="${esc(x.s)}, Blank level ${x.b}${v!==undefined?", scored "+v+" of 2":""}"><span class="c">${i+1}</span><span>${QSHORT[x.t]}</span></button></li>`}).join("")}</ol>
  <div class="blk blue ask">${SH.star}<p class="q">${esc(q.q)}</p><span class="kind">${q.qar?`${q.qar}: ${QARTIP[q.qar]}.`:`${KIND(q.t,pic)} Blank level ${q.b}.`}</span></div>
  <div class="evid"><div class="blk pink">${SH.plus}<h3>${pic?"In the picture":txt?"In the text":"In the story"}</h3><p>${pic?"Clue":"Sentence"}${q.c.length>1?"s":""} ${q.c.map(n=>n+1).join(" and ")}.</p><button class="btn small" data-a="hl">${S.hl?"Hide them":"Show them"}</button></div>
  <div class="blk yellow">${SH.tri}<h3>In my head</h3><p>${esc(q.k)}</p></div></div>
  <div class="helprow"><span class="hl1">If they’re stuck</span><span class="hl2">Wait 10 seconds, then model it: “${esc(starter(q,pic,c.frame))}”</span><span class="fr" role="group" aria-label="Sentence level">${[1,2,3,4].map(n=>`<button data-a="frame" data-v="${n}" aria-pressed="${(c.frame||3)===n}" title="${FRAME_NAME[n]}">${n}</button>`).join("")}</span><button class="btn quiet small" data-a="help" aria-pressed="${!!help[S.q]}">${help[S.q]?"Help given":"Gave help"}</button></div>
  <div class="sgrid" role="group" aria-label="Score the answer">${[2,1,0].map((v,k)=>`<button class="sbtn s${v}" data-a="score" data-v="${v}" aria-pressed="${scores[S.q]===v}"><span class="v">${v}</span><span class="e">${q.ex[k]==="–"?"Not used for this one":esc(q.ex[k])}</span></button>`).join("")}</div>`;
  if(needsWhy(q))h+=`<div class="whyrow" role="group" aria-label="Score the reason"><span class="wq">Then ask “How do you know?”${q.r?`<small>e.g. ${esc(q.r)}</small>`:""}</span>
    ${[[2,"Uses a clue"],[1,"Vague"],[0,"None"]].map(([v,l])=>`<button class="wbtn s${v}" data-a="why" data-v="${v}" aria-pressed="${why[S.q]===v}"><b>${v}</b>${l}</button>`).join("")}</div>`;
  h+=`<p class="tallyline"><span>Right there <b>${t.lit[0]} of ${litMax}</b></span><span>Inferences <b>${t.inf[0]} of ${infMax}</b></span><span>Reasons <b>${t.why[0]} of ${infMax}</b></span><span class="sp"></span>${has?`<button class="link" data-a="copy" data-v="${today()}">Copy today’s summary</button>`:""}</p>
  </section></div>`;
  return h;
}

/* The reveal is timed from when the sentence first appeared, not from when the element was built,
   so a re-render (every save triggers one, and the db snapshot triggers another) picks the
   animation up where it was instead of restarting it or skipping to the end. */
let lastSaid=null,saidAt=0;
const HV=()=>!!S.hv;
const kidBtn=full=>HV()
  ? (S.hlock?"":`<button class="btn quiet small" data-a="homeoff">${STANDALONE?"Clinician view":"My view"}</button>`)
  : `<button class="btn ${full?"":"quiet "}small" data-a="kid">${full?"My view":"Show to child"}</button>`;
const dreamy=t=>{if(!t)return "";
  if(t!==lastSaid){lastSaid=t;saidAt=Date.now()}
  const el=Date.now()-saidAt;
  return `<p class="said" style="--el:${el}ms" aria-live="polite">${esc(t).split(" ").map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(" ")}</p>`};
const sbSentence=(sb)=>sb.lk==="because"
  ? `${sb.w} ${sb.vb} ${sb.ans} because ${sb.r[sb.a][1]}.`
  : `${sb.w} ${sb.vb} ${sb.ans}. ${sb.lk} ${sb.r[sb.a][1]}.`;
function sbStrip(st,sb,L,fdone,rdone,q){
  const ansFilled=(L===1||L===3||fdone),resFilled=(L===1||L===2||rdone);
  const ak=q.opts[q.a][0],r=sb.r[sb.a];
  return `<p class="strip">${[`<span class="tl w">${esc(sb.w)}</span>`,`<span class="tl v">${esc(sb.vb)}</span>`,
   ansFilled?`<span class="tl f">${PIC[ak]}<span>${esc(sb.ans)}</span></span>`:`<span class="tl slot" aria-label="a word to come"></span>`,
   `<span class="tl v">${esc(sb.lk)}</span>`,
   resFilled?`<span class="tl f">${PIC[r[0]]}<span>${esc(r[1])}</span></span>`:`<span class="tl slot" aria-label="a reason to come"></span>`].join("")}<span class="tl stop">.</span></p>`;
}

function pickStage(c,full){
  const st=storyById(S.storyId);const a=todayAtt(false);const scores=a?a.scores:{};const why=(a&&a.why)||{};const read=(a&&a.read)||{};
  const q=st.qs[S.q];const sb=sbEntry(st,S.q);const L=sb?(c.sb||0):0;
  const fdone=scores[S.q]!==undefined,rdone=why[S.q]!==undefined;
  const wrong=S.pk||{},rwrong=S.rk||{};
  const qdone=pickDone(c,st,a,S.q);
  const nd=st.qs.filter((x,i)=>pickDone(c,st,a,i)).length;const all=nd===st.qs.length;
  const stage=L===1?"none":L===3?"reason":(L===4&&fdone)?"reason":"feel";
  const prompt=stage==="reason"?(sb.lk==="because"?"Why?":"What can you see?"):q.q;
  let cards="";
  if(stage==="feel")cards=`<div class="pgrid">${q.opts.map(([k,l],i)=>`<button class="pcard${fdone&&i===q.a?" right":""}" data-a="pick" data-v="${i}" ${wrong[i]||(fdone&&i!==q.a)?"disabled":""}>${PIC[k]}<span>${esc(l)}</span>${fdone&&i===q.a?`<i class="ptick">${PIC.tick}</i>`:""}</button>`).join("")}</div>`;
  else if(stage==="reason")cards=`<div class="pgrid rgrid">${sb.r.map(([k,t],i)=>`<button class="pcard rc${rdone&&i===sb.a?" right":""}" data-a="rpick" data-v="${i}" ${rwrong[i]||(rdone&&i!==sb.a)?"disabled":""}>${PIC[k]}<span>${esc(t)}</span>${rdone&&i===sb.a?`<i class="ptick">${PIC.tick}</i>`:""}</button>`).join("")}</div>`;
  return `<header class="khead"><h1>${esc(st.title)}</h1><span class="sp"></span><div class="trail" role="img" aria-label="${nd} of ${st.qs.length} done">${st.qs.map((x,i)=>`<span class="tk${pickDone(c,st,a,i)?" on":""}${i===S.q?" now":""}">${SH.star}</span>`).join("")}</div>
  ${full?"":`<label class="sbsel"><span>Sentence</span><select data-ch="sb">${[0,1,2,3,4].map(n=>`<option value="${n}" ${(c.sb||0)===n?"selected":""}>${SB_LVL[n]}</option>`).join("")}</select></label>`}
  ${kidBtn(full)}</header>
  <div class="pstage"><img class="photo" src="${st.img}" alt=""><div class="pside">${stage==="none"?"":`<p class="pq">${esc(prompt)}</p>`}
  ${sb&&L?sbStrip(st,sb,L,fdone,rdone,q):""}
  ${cards}
  ${L===1&&!read[S.q]?`<button class="btn pnext" data-a="sbread">We read it together</button>`:qdone?`<button class="btn pnext" data-a="pnext">${all?"Next picture":"Next"}</button>`:""}
  </div></div>
  ${sb&&L&&(L===1||L===3||fdone)&&(L===1||L===2||rdone)?dreamy(sbSentence(sb)):""}`;
}

function kidSteps(st,q,c,pic){
  const open=S.kstep;
  const a=todayAtt(false);
  let panel="";
  if(open==="think")panel=`<div class="blk yellow kpanel">${IC.bulb}<p>${esc(q.k)}</p></div>`;
  else if(open==="guess")panel=`<div class="blk green kpanel">${IC.talk}<p>${esc(starter(q,pic,c.frame))}</p></div>`;
  else if(open==="look"&&pic){const nf=st.lines.filter((t,i)=>S.found[i]).length;
    panel=`<div class="blk pink kpanel"><ul class="found">${st.lines.map((t,i)=>`<li><button class="fc" data-a="line" data-v="${i}" aria-pressed="${!!S.found[i]}">${esc(t)}</button></li>`).join("")}</ul><span class="note">${nf} of ${st.lines.length} clues found</span></div>`}
  else if(open==="look")panel=`<div class="blk pink kpanel">${IC.eye}<p>${S.hide?"Listen again. The clues are in the story.":"The clue lines are lit up."}</p></div>`;
  return `<ol class="ksteps">${[["look","Look",IC.eye,"pink"],["think","Think",IC.bulb,"yellow"],["guess","Guess",IC.talk,"green"]].map(([k,l,ic,col])=>
    `<li><button class="blk ${col} kstep" data-a="kstep" data-v="${k}" aria-pressed="${open===k}">${ic}<h3>${l}</h3></button></li>`).join("")}</ol>${panel}`;
}

function kidView(c){
  const st=storyById(S.storyId);const a=todayAtt(false);const scores=a?a.scores:{};const why=(a&&a.why)||{};
  const q=st.qs[S.q];const done=st.qs.filter((x,i)=>a&&isDone(a,st,i)).length;const pic=st.kind==="pic";
  let h=`<div class="kid"><header class="khead"><h1>${esc(st.title)}</h1><span class="sp"></span><div class="trail" role="img" aria-label="${done} of ${st.qs.length} questions done">${st.qs.map((x,i)=>`<span class="tk${a&&isDone(a,st,i)?" on":""}${i===S.q?" now":""}">${SH.star}</span>`).join("")}</div><span class="tcount">${done} of ${st.qs.length}</span></header>
  <div class="kdesk"><section class="story${pic?" pstory":""}" aria-label="${pic?"Picture":"Story"}">`;
  if(pic)h+=`<img class="photo" src="${st.img}" alt="">`;
  else if(S.hide)h+=`<p class="klisten">Listen to the story. Make a movie in your head.</p>`;
  else h+=`<ol class="lines${st.kind==="text"?" tlines":""}">${linesHtml(st,S.kstep==="look"?q.c:[],st.kind==="text"&&S.first)}</ol>${st.kind==="text"&&S.first?`<p class="predict">What might this be about?</p>`:""}`;
  h+=`</section><section class="kwork"><div class="blk blue ask">${SH.star}<span class="kind">Question ${S.q+1}</span><p class="q">${esc(q.q)}</p></div>
  ${kidSteps(st,q,c,pic)}</section></div>
  <footer class="kbar"><button class="btn quiet small" data-a="step" data-v="-1">Back</button><button class="btn quiet small" data-a="step" data-v="1">Next question</button><span class="sp"></span>
  <span class="kb" role="group" aria-label="Score the answer">${[2,1,0].map(v=>`<button class="kq" data-a="score" data-v="${v}" aria-pressed="${scores[S.q]===v}">${v}</button>`).join("")}</span>
  ${needsWhy(q)?`<span class="kb" role="group" aria-label="Score the reason"><span class="note">why</span>${[2,1,0].map(v=>`<button class="kq" data-a="why" data-v="${v}" aria-pressed="${why[S.q]===v}">${v}</button>`).join("")}</span>`:""}
  <button class="btn small" data-a="kid">My view</button></footer></div>`;
  if(S.toast)h+=`<div class="toast" role="status">${esc(S.toast)}</div>`;
  return h;
}

function progressView(c){
  const atts=c.attempts.filter(a=>Object.keys(a.scores).length&&storyById(a.storyId)).sort((x,y)=>y.date.localeCompare(x.date));
  let h=`<div class="prog"><section aria-label="Stories done"><h2>${esc(c.name)}’s stories</h2>`;
  if(!atts.length)h+=`<div class="empty"><p>Nothing scored yet. Score a story in Session and it is listed here with its right there and inference scores.</p><button class="btn" data-a="view" data-v="session">Go to Session</button></div>`;
  else{
    h+=`<div class="tablebox"><table class="log"><thead><tr><th>Story</th><th>How</th><th class="num">Right there</th><th class="num">Inferences</th><th class="num">Reasons</th><th><span class="visually-hidden">Actions</span></th></tr></thead><tbody>`;
    [...new Set(atts.map(a=>a.date))].forEach(d=>{
      h+=`<tr class="day"><td colspan="5">${ausDate(d)}</td><td class="num"><button class="link" data-a="copy" data-v="${d}">Copy summary</button></td></tr>`;
      atts.filter(a=>a.date===d).forEach(a=>{const st=storyById(a.storyId);const t=tallyAtt(a);const conf=S.confirm==="att:"+a.id;
        h+=`<tr><td class="st">${esc(st.title)}</td><td>${st.kind==="pick"?"Pick from 3":st.kind==="pic"?"Picture":st.kind==="cs"?"Sentence, "+((a.roles||["who","doing","what"]).length)+" roles":st.kind==="pass"?"Passage, level "+st.grade+", read "+(a.reads||1)+(a.reads===1?" time":" times"):(st.kind==="text"?"Text, ":"")+(a.listen?"Text hidden":"Text showing")+(a.reads>1?", read "+a.reads+" times":"")}</td><td class="num">${fr(t.lit)}</td><td class="num">${fr(t.inf)}</td><td class="num">${fr(t.why)}</td>
        <td class="num">${conf?`<button class="btn blush small" data-a="delatt" data-v="${a.id}">Delete it</button> <button class="link" data-a="noconfirm">Keep</button>`:`<button class="link" data-a="askdel" data-v="att:${a.id}" aria-label="Delete ${esc(st.title)} on ${ausDate(d)}">Delete</button>`}</td></tr>`})});
    h+=`</tbody></table></div>`}
  h+=`</section>`;
  const recent=atts.slice(0,8);const by={};const bl={};const wy=[0,0];const lit=[0,0],inf=[0,0];
  recent.forEach(a=>{const t=tallyAtt(a);lit[0]+=t.lit[0];lit[1]+=t.lit[1];inf[0]+=t.inf[0];inf[1]+=t.inf[1];Object.entries(t.by).forEach(([k,v])=>{by[k]=by[k]||[0,0];by[k][0]+=v[0];by[k][1]+=v[1]});wy[0]+=t.why[0];wy[1]+=t.why[1];Object.entries(t.bl).forEach(([k,v])=>{bl[k]=bl[k]||[0,0];bl[k][0]+=v[0];bl[k][1]+=v[1]})});
  h+=`<div class="side"><section class="blk yellow" aria-label="By question type"><h3>By question type</h3><p class="note">The last ${recent.length} stories. Right there ${pct(lit)??0}%, inferences ${pct(inf)??0}%.</p>`;
  TYPES.forEach(([k,l])=>{const v=by[k];const p=v?pct(v):null;
    h+=`<div class="bar"><span>${l}</span><span class="tr"><span class="fi" style="transform:scaleX(${(p||0)/100})"></span></span><span class="p">${p===null?"not asked":p+"%, "+fr(v)}</span></div>`});
  h+=`</section><section class="blk green" aria-label="By Blank level"><h3>By Blank level</h3>`;
  [1,2,3,4].forEach(k=>{const v=bl[k];const p=v?pct(v):null;h+=`<div class="bar"><span>${BLANK_NAME[k].split(",")[0]}</span><span class="tr"><span class="fi" style="transform:scaleX(${(p||0)/100})"></span></span><span class="p">${p===null?"not asked":p+"%, "+fr(v)}</span></div>`});
  h+=`<div class="bar"><span>Reasons</span><span class="tr"><span class="fi" style="transform:scaleX(${(pct(wy)||0)/100})"></span></span><span class="p">${wy[1]?pct(wy)+"%, "+fr(wy):"not asked"}</span></div></section>`;
  const tr=atts.filter(a=>tallyAtt(a).inf[1]).slice(0,10).reverse();
  h+=`<section class="blk pink" aria-label="Inference trend"><h3>Inferences, story by story</h3>`;
  if(tr.length)h+=`<div class="trend">${tr.map(a=>{const p=pct(tallyAtt(a).inf)||0;return `<div class="c" title="${esc(storyById(a.storyId).title)}, ${ausDate(a.date)}: ${p}%"><b>${p}</b><i style="block-size:${Math.max(6,p*0.8)}px"></i></div>`}).join("")}</div><p class="note">Percent of inference points. Oldest on the left.</p>`;
  else h+=`<p class="note">Shows up once a story is scored.</p>`;
  h+=`</section>`;
  const conf=S.confirm==="kid";
  h+=`<section class="blk blue" aria-label="Child"><h3>Child</h3><div class="kidrow"><label for="kname" class="visually-hidden">Name</label><input id="kname" class="field" data-ch="name" value="${esc(c.name)}"></div>
  <div class="kidrow"><label for="kband" class="visually-hidden">Age band</label><select id="kband" class="field" data-ch="band">${BANDS.map(([k,l])=>`<option value="${k}" ${(c.band||"6-8")===k?"selected":""}>${l}</option>`).join("")}</select>
  <label for="kblank" class="visually-hidden">Blank level to work up to</label><select id="kblank" class="field" data-ch="blank">${[2,3,4].map(k=>`<option value="${k}" ${(c.blank||4)===k?"selected":""}>Up to Blank ${k}</option>`).join("")}</select></div>
  <div class="kidrow"><label for="ksb" class="visually-hidden">Sentence builder in Pick from 3</label><select id="ksb" class="field" data-ch="sb">${[0,1,2,3,4].map(k=>`<option value="${k}" ${(c.sb||0)===k?"selected":""}>Sentence builder: ${SB_LVL[k].toLowerCase()}</option>`).join("")}</select></div>
  <p class="note">${BAND_TIP[c.band||"6-8"]}</p><div class="kidrow">
  ${conf?`<button class="btn blush small" data-a="delkid">Delete ${esc(c.name)} and all their data</button><button class="link" data-a="noconfirm">Keep</button>`:`<button class="link" data-a="askdel" data-v="kid">Delete child</button>`}</div></section></div></div>`;
  return h;
}

/* ---------- passages: short graded texts, questions grouped by section ---------- */
const qtext=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const andList=a=>a.length<2?String(a[0]):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
const passPts=(st,scores)=>{const r={};st.sec.forEach(k=>r[k]=[0,0]);st.qs.forEach((q,i)=>{r[q.sec][1]+=2;if(scores[i]!==undefined)r[q.sec][0]+=scores[i]});return r};
const passCount=(st,scores)=>{const r={};st.sec.forEach(k=>r[k]=[0,0]);st.qs.forEach((q,i)=>{r[q.sec][1]++;if(scores[i]!==undefined)r[q.sec][0]++});return r};
const curSec=st=>(S.sec&&st.sec.includes(S.sec))?S.sec:st.qs[S.q].sec;
const plainLines=(st,hl)=>{let n=0;const brk=new Set();(st.paras||[]).forEach(p=>{n+=p;brk.add(n)});const H=hl||[];return st.lines.map((t,i)=>`<li class="${brk.has(i)?"pb ":""}${H.includes(i)?"hl":""}"><span class="n">${i+1}</span><span>${esc(t)}</span></li>`).join("")};
const optCards=(q,scores,qi,wrong)=>{const done=scores[qi]!==undefined;
  return `<div class="ogrid${q.tf?" two":""}">${q.opts.map((o,i)=>`<button class="ocard${done&&i===q.a?" right":""}" data-a="opick" data-v="${i}"${wrong[i]||(done&&i!==q.a)?" disabled":""}><span class="ol">${q.tf?(i?"F":"T"):"abc"[i]}</span><span class="ot">${qtext(o)}</span></button>`).join("")}</div>`};

function passView(c){
  const st=storyById(S.storyId);const a=todayAtt(false);const scores=a?a.scores:{};
  const q=st.qs[S.q];const done=scores[S.q]!==undefined;const hlSet=(S.hl||done)?q.c:[];const wrong=S.pk||{};
  const reads=a?(a.reads||1):1;const cnt=passCount(st,scores);const pts=passPts(st,scores);
  const sec=curSec(st);const extra=(a&&a.extra)||{};const has=a&&Object.keys(a.scores).length;
  const nd=st.qs.filter((x,i)=>scores[i]!==undefined).length;
  let h=`<header class="mhead"><div><h2>${esc(st.title)}</h2><p class="cue">Three readings: once straight through, once for the detail, once more before the questions. They read it, or you read it with them.</p></div><span class="sp"></span>
  <div class="how"><span class="gtag" title="Flesch-Kincaid grade level">Reading level ${esc(st.grade)}</span><button class="btn quiet" data-a="read">Reading ${reads} of 3</button><button class="btn" data-a="kid">Show to child</button></div></header>
  <div class="desk"><section class="story" aria-label="Passage">
  <ol class="lines tlines">${linesHtml(st,hlSet,false)}</ol>
  <p class="note">Tap a sentence when they point to it as the part that told them.</p></section>
  <section class="work" aria-label="Question">
  <div class="sectabs" role="group" aria-label="Question section">${st.sec.map(k=>`<button data-a="sec" data-v="${k}" aria-pressed="${sec===k}"><span>${esc(st.secname[k])}</span><b>${cnt[k][0]}/${cnt[k][1]}</b></button>`).join("")}</div>
  <ol class="qnav qsec">${st.qs.map((x,i)=>x.sec!==sec?"":`<li><button class="qn${scores[i]!==undefined?" s"+scores[i]:""}" data-a="q" data-v="${i}" aria-current="${i===S.q}" title="${esc(x.q)}${scores[i]!==undefined?", scored "+scores[i]+" of 2":""}"><span class="c">${i+1}</span><span>${x.tf?"True or false":esc(x.s||QSHORT[x.t])}</span></button></li>`).join("")}</ol>
  <div class="blk blue ask">${SH.star}<p class="q">${qtext(q.q)}</p><span class="kind">${esc(st.secname[q.sec])} \u00b7 Blank level ${q.b} \u00b7 first try 2, second try 1, then 0</span></div>
  ${optCards(q,scores,S.q,wrong)}
  <div class="helprow"><span class="hl1">${q.sec==="focus"?"Clues plus what they know":"In the passage"}</span><span class="hl2">Sentence${q.c.length>1?"s":""} ${andList(q.c.map(n=>n+1))}</span>${done?`<button class="link" data-a="clearq">Clear this answer</button>`:`<button class="btn quiet small" data-a="hl" aria-pressed="${S.hl}">${S.hl?"Hide them":"Show them"}</button>`}</div>
  <div class="xrow"><div class="blk pink">${SH.plus}<h3>Ask me a question</h3><p>${esc(st.ask)}</p><button class="btn small" data-a="extra" data-v="ask" aria-pressed="${!!extra.ask}">${extra.ask?"They asked one":"Mark done"}</button></div>
  <div class="blk yellow">${SH.tri}<h3>Then write</h3><p>${esc(st.write)}</p><button class="btn small" data-a="extra" data-v="write" aria-pressed="${!!extra.write}">${extra.write?"Written":"Mark done"}</button></div></div>
  <p class="tallyline">${st.sec.map(k=>`<span>${esc(st.secname[k].split(" and ")[0])} <b>${pts[k][0]} of ${pts[k][1]}</b></span>`).join("")}<span>Answered <b>${nd} of ${st.qs.length}</b></span><span class="sp"></span>${has?`<button class="link" data-a="copy" data-v="${today()}">Copy today’s summary</button>`:""}</p>
  </section></div>`;
  return h;
}

function passStage(c,full){
  const st=storyById(S.storyId);const a=todayAtt(false);const scores=a?a.scores:{};const q=st.qs[S.q];
  const done=scores[S.q]!==undefined;const wrong=S.pk||{};
  const nd=st.qs.filter((x,i)=>scores[i]!==undefined).length;const all=nd===st.qs.length;
  return `<header class="khead"><h1>${esc(st.title)}</h1><span class="sp"></span><div class="trail" role="img" aria-label="${nd} of ${st.qs.length} done">${st.qs.map((x,i)=>`<span class="tk${scores[i]!==undefined?" on":""}${i===S.q?" now":""}">${SH.star}</span>`).join("")}</div><span class="tcount">${nd} of ${st.qs.length}</span>
  ${kidBtn(full)}</header>
  <div class="kdesk"><section class="story" aria-label="Passage"><ol class="lines tlines plain">${plainLines(st,done?q.c:[])}</ol></section>
  <section class="kwork"><div class="blk blue ask">${SH.star}<span class="kind">Question ${S.q+1} of ${st.qs.length}</span><p class="q">${qtext(q.q)}</p></div>
  ${optCards(q,scores,S.q,wrong)}
  ${done?`<button class="btn pnext" data-a="onext">${all?"Next passage":"Next question"}</button>`:""}</section></div>`;
}

/* ---------- colourful semantics ---------- */
function csStrip(st,c,sc){
  const on=csOn(c);const W=k=>st.roles[k].o[st.roles[k].a];
  return `<p class="strip cs">${ROLES.filter(([k])=>on.includes(k)).map(([k])=>{
    const done=sc[csIdx(k)]!==undefined;let txt="",ic="";
    if(done){const o=W(k);ic=PIC[o[0]];
      if(k==="like"){const hw=on.includes("what")&&sc[csIdx("what")]!==undefined;txt=(hw?W("what")[1]+" ":"")+o[1]}
      else if(k==="what")txt=on.includes("like")?o[2]:o[1]+" "+o[2];
      else txt=o[1]}
    return `<span class="tl r-${k}${done?"":" slot"}"><span class="rl">${esc(ROLE_NAME[k])}</span>${done?`<span class="tf">${ic}<span>${esc(txt)}</span></span>`:""}</span>`}).join("")}</p>`;
}

function csLevel(c,full){
  const m=S.cm||"build";
  const modes=(full&&!HV())?"":`<div class="moderow" role="group" aria-label="Activity">${CM.map(([k,l])=>`<button class="mchip" data-a="cmode" data-v="${k}" aria-pressed="${m===k}">${esc(l)}</button>`).join("")}</div>`;
  if(m==="silly")return sillyStage(c,full,modes);
  if(m==="sort")return sortStage(c,full,modes);
  if(m==="find")return findStage(c,full,modes);
  if(m==="gap")return gapStage(c,full,modes);
  return csStage(c,full,modes);
}

function sillyStage(c,full,modes){
  const on=csOn(c);const ask=csAsk(c);const mix=S.mix||{};
  const next=ask.find(k=>!mix[k]);
  if(next&&!S.mixOpts[next])S.mixOpts[next]=sillyDeal(next);
  const opts=next?S.mixOpts[next]:[];
  const pl=mix.who&&PLURAL.has(mix.who[1]);
  const strip=`<p class="strip cs">${ROLES.filter(([k])=>on.includes(k)).map(([k])=>{
    const o=mix[k];let txt="",ic="";
    if(o){ic=PIC[o[0]];
      if(k==="doing")txt=(pl?"are":"is")+" "+verbStem(o[1]);
      else if(k==="like"){const hw=on.includes("what")&&mix.what;txt=(hw?aAn(mix.what[1],o[1])+" ":"")+o[1]}
      else if(k==="what")txt=on.includes("like")?o[2]:aAn(o[1],o[2])+" "+o[2];
      else txt=o[1]}
    return `<span class="tl r-${k}${o?"":" slot"}"><span class="rl">${esc(ROLE_NAME[k])}</span>${o?`<span class="tf">${ic}<span>${esc(txt)}</span></span>`:""}</span>`}).join("")}</p>`;
  return `<header class="khead"><h1>Silly Mix</h1><span class="sp"></span>
  <button class="btn quiet small" data-a="sillyagain">Start again</button>
  ${kidBtn(full)}</header>
  ${modes}
  <div class="sillywrap"><p class="note">Cards come from every picture, so the sentence gets sillier. Read it out loud each time.</p>
  ${strip}
  ${next?`<p class="pq">Pick a ${esc(ROLE_NAME[next])}.</p>
  <div class="pgrid rgrid">${opts.map((o,i)=>`<button class="pcard rc cs-${next}" data-a="sillypick" data-v="${i}">${PIC[o[0]]}<span>${esc(next==="what"?o[1]+" "+o[2]:o[1])}</span></button>`).join("")}</div>`
  :`<button class="btn pnext" data-a="sillyagain">Another silly one</button>`}</div>
  ${next?"":dreamy(sillyWords(mix,on))}`;
}

function csStage(c,full,modes){
  const st=storyById(S.storyId);const a=todayAtt(false);const sc=a?a.scores:{};
  const on=csOn(c);const ask=csAsk(c);const cur=csCur(c,a);const wrong=S.pk||{};
  const nd=ask.filter(k=>sc[csIdx(k)]!==undefined).length;
  const q=cur?st.roles[cur]:null;const ci=cur?csIdx(cur):-1;
  const hasStart=ask.some(k=>sc[csIdx(k)]!==undefined);
  return `<header class="khead"><h1>${esc(st.title)}</h1><span class="sp"></span><div class="trail" role="img" aria-label="${nd} of ${ask.length} done">${ask.map(k=>`<span class="tk${sc[csIdx(k)]!==undefined?" on":""}${k===cur?" now":""}">${SH.star}</span>`).join("")}</div>
  ${full?"":`<button class="btn quiet small" data-a="csreset">Start again</button>`}
  ${kidBtn(full)}</header>
  ${modes}
  ${full?"":`<div class="rolechips" role="group" aria-label="Roles to build"><span class="note">Roles</span>${ROLES.map(([k])=>`<button class="rchip r-${k}" data-a="csrole" data-v="${k}" aria-pressed="${on.includes(k)}">${esc(ROLE_NAME[k])}</button>`).join("")}</div>`}
  <div class="pstage"><img class="photo" src="${st.img}" alt=""><div class="pside">
  ${csStrip(st,c,sc)}
  ${cur?`<p class="pq">${esc(q.q)}</p>
  <div class="pgrid rgrid">${q.o.map((o,i)=>`<button class="pcard rc cs-${cur}" data-a="cspick" data-v="${i}" ${wrong[i]?"disabled":""}>${PIC[o[0]]}<span>${esc(cur==="what"?o[1]+" "+o[2]:o[1])}</span></button>`).join("")}</div>`
  :`<button class="btn pnext" data-a="csnext">Next picture</button>`}
  </div></div>
  ${cur?"":dreamy(csWords(st,c,sc))}`;
}

/* ---------- sorting: one card per role, jumbled, tapped into its box ---------- */
function sortStage(c,full,modes){
  const st=storyById(S.storyId);const on=csOn(c);const segs=csSegments(st,c);
  if(!S.sort||S.sort.id!==st.id+"|"+on.join(",")){
    const order=segs.map((x,i)=>i);
    for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    S.sort={id:st.id+"|"+on.join(","),order,placed:{},sel:null};
  }
  const S2=S.sort;const left=S2.order.filter(i=>S2.placed[i]===undefined);
  const all=left.length===0;
  const box=(seg,i)=>{const got=Object.keys(S2.placed).map(Number).find(n=>segs[n].k===seg.k);
    return `<button class="sbox r-${seg.k}${got!==undefined?" full":""}" data-a="sortbox" data-v="${seg.k}"${got!==undefined?" disabled":""}>
      <span class="rl">${esc(ROLE_NAME[seg.k])}</span>${got!==undefined?`<span class="tf">${PIC[segs[got].ic]}<span>${esc(segs[got].t)}</span></span>`:""}</button>`};
  return `<header class="khead"><h1>Sorting</h1><span class="sp"></span>
  <button class="btn quiet small" data-a="sortagain">Shuffle</button>
  ${kidBtn(full)}</header>
  ${modes}
  <div class="sillywrap"><p class="note">Tap a card, then tap the box it belongs in. ${esc(st.title)}.</p>
  <div class="sboxes">${segs.map(box).join("")}</div>
  ${all?`<button class="btn pnext" data-a="sortagain">Shuffle again</button>`
   :`<p class="pq">Which box does it go in?</p>
    <div class="pgrid rgrid sortcards">${left.map(i=>`<button class="pcard rc${S2.sel===i?" sel":""}" data-a="sortcard" data-v="${i}">${PIC[segs[i].ic]}<span>${esc(segs[i].t)}</span></button>`).join("")}</div>`}
  </div>
  ${all?dreamy(csWords(st,c,Object.fromEntries(ROLES.map(([k],n)=>[n,2])))):""}`;
}

/* ---------- find words: pick a highlighter, then tap the part it matches ---------- */
function findStage(c,full,modes){
  const st=storyById(S.storyId);const on=csOn(c);const segs=csSegments(st,c);
  if(!S.find||S.find.id!==st.id+"|"+on.join(","))S.find={id:st.id+"|"+on.join(","),done:{},pen:null};
  const F=S.find;const left=segs.filter(x=>!F.done[x.k]);
  return `<header class="khead"><h1>Find Words</h1><span class="sp"></span>
  <button class="btn quiet small" data-a="findagain">Start again</button>
  ${kidBtn(full)}</header>
  ${modes}
  <div class="sillywrap"><p class="note">Pick up a highlighter, then tap the part of the sentence it matches. ${esc(st.title)}.</p>
  <p class="findsent">${segs.map((x,i)=>`<button class="seg${F.done[x.k]?" r-"+x.k:""}" data-a="findpick" data-v="${i}">${esc(i===0?x.t.charAt(0).toUpperCase()+x.t.slice(1):x.t)}</button>`).join(" ")}<span class="stop">.</span></p>
  ${left.length?`<div class="penrack" role="group" aria-label="Highlighters">${ROLES.filter(([k])=>on.includes(k)).map(([k])=>
    `<button class="pen${F.pen===k?" up":""}" data-a="findpen" data-v="${k}" aria-pressed="${F.pen===k}">${PEN(k)}<span>${esc(ROLE_NAME[k])}</span></button>`).join("")}</div>`
   :`<p class="pq">Every part found.</p><button class="btn pnext" data-a="findagain">Go again</button>`}
  </div>`;
}

/* ---------- fill gaps: one role blanked, typed in ---------- */
function gapStage(c,full,modes){
  const st=storyById(S.storyId);const on=csOn(c);const segs=csSegments(st,c);
  const pool=segs.filter(x=>x.k!=="why");
  if(!S.gap||S.gap.id!==st.id+"|"+on.join(",")){
    S.gap={id:st.id+"|"+on.join(","),at:Math.floor(Math.random()*pool.length),state:"",shown:false};
  }
  const G=S.gap;const target=pool[Math.min(G.at,pool.length-1)];
  const idx=segs.indexOf(target);
  return `<header class="khead"><h1>Fill Gaps</h1><span class="sp"></span>
  <button class="btn quiet small" data-a="gapagain">Another one</button>
  ${kidBtn(full)}</header>
  ${modes}
  <div class="pstage"><img class="photo" src="${st.img}" alt=""><div class="pside">
  <p class="findsent gapsent">${segs.map((x,i)=>i===idx
    ?(G.state==="ok"||G.shown?`<span class="seg r-${x.k}">${esc(x.t)}</span>`:`<span class="seg gap" aria-label="the missing words">______</span>`)
    :`<span class="seg">${esc(i===0?x.t.charAt(0).toUpperCase()+x.t.slice(1):x.t)}</span>`).join(" ")}<span class="stop">.</span></p>
  ${(G.state==="ok"||G.shown)?`<p class="gapmsg ${G.state==="ok"?"yes":""}">${G.state==="ok"?"That is it.":"It was: "+esc(target.t)}</p>
    <button class="btn pnext" data-a="gapagain">Another one</button>`
   :`<form id="gapform" class="gaprow"><label for="gapin" class="pq">What are the missing words? (${esc(ROLE_NAME[target.k])})</label>
    <input id="gapin" class="field gapin" autocomplete="off" value="${esc(G.val||"")}">
    <button class="btn" type="submit">Check</button><button class="btn quiet" type="button" data-a="gapshow">Show me</button></form>
    ${G.state==="no"?`<p class="gapmsg">Not yet. Look at the picture and try again.</p>`:""}`}
  </div></div>`;
}

/* ---------- home practice: what a parent sees ---------- */
const homeItem=s=>`<button class="chip" data-a="story" data-v="${s.id}" aria-pressed="${s.id===S.storyId}"><span class="t">${esc(s.title)}</span></button>`;
function homeShelf(){
  if(S.level==="pic")return PICS.map(homeItem).join("");
  if(S.level==="pick")return PICKS.map(homeItem).join("");
  if(S.level==="cs")return CSBANDS.map(([b,lab])=>{const l=CSPIX.filter(p=>p.band===b);return l.length?`<span class="shelflab">${esc(lab)}</span>`+l.map(homeItem).join(""):""}).join("");
  if(S.level==="pass")return PASSAGES.map(homeItem).join("");
  if(S.level==="text")return TEXTS.map(homeItem).join("");
  return STORIES.map(homeItem).join("");
}
const homePanel=q=>{const a=(q.ex&&q.ex[0])||"";if(!a)return "";
  return `<div class="blk green hpanel">${IC.talk}<div><h3>If they get stuck</h3>
  ${S.ans?`<p class="hans">${esc(a)}</p>`:`<p class="note">A good answer sounds something like this.</p>`}
  <button class="btn small" data-a="hans" aria-pressed="${!!S.ans}">${S.ans?"Hide it":"Show me"}</button></div></div>`};

function homeStory(c,st){
  const q=st.qs[S.q];const pic=st.kind==="pic";
  return `<div class="kdesk"><section class="story${pic?" pstory":""}" aria-label="${pic?"Picture":"Story"}">
  ${pic?`<img class="photo" src="${st.img}" alt="">`:`<ol class="lines${st.kind==="text"?" tlines":""}">${linesHtml(st,S.kstep==="look"?q.c:[],false)}</ol>`}
  </section><section class="kwork">
  <div class="blk blue ask">${SH.star}<span class="kind">Question ${S.q+1} of ${st.qs.length}</span><p class="q">${esc(q.q)}</p></div>
  ${kidSteps(st,q,c,pic)}
  ${homePanel(q)}
  </section></div>
  <footer class="kbar"><button class="btn quiet small" data-a="step" data-v="-1">Back</button>
  <button class="btn small" data-a="step" data-v="1">Next question</button></footer>`;
}

function homeView(c){
  const st=storyById(S.storyId);const k=st.kind;
  const body=k==="pick"?pickStage(c,true):k==="cs"?csLevel(c,true):k==="pass"?passStage(c,true):homeStory(c,st);
  return `<div class="home">
  <header class="hometop"><svg class="mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M29.5 29.5 41.5 41" stroke="#121212" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="19.4" cy="20.6" r="15" fill="#f4cb45"/><circle cx="20" cy="20" r="12" fill="#abcbf3"/><ellipse cx="20" cy="20" rx="7.2" ry="7.8" fill="#fffefb"/><circle cx="22.3" cy="21.7" r="3.4" fill="#121212"/></svg><h1>Clue Detective</h1><span class="tag">Home practice</span><span class="sp"></span>
  ${(S.hlock||STANDALONE)?"":`<button class="btn quiet small" data-a="homeoff">Back to my view</button>`}</header>
  <div class="lvl homelvl" role="group" aria-label="Activity">${[["pic","Pictures"],["pick","Pick from 3"],["cs","Sentences"],["story","Stories"],["text","Texts"],["pass","Passages"]].map(([v,l])=>`<button data-a="level" data-v="${v}" aria-pressed="${S.level===v}">${l}</button>`).join("")}</div>
  <div class="shelf" role="group" aria-label="Choose one">${homeShelf()}</div>
  ${body}
  ${S.toast?`<div class="toast" role="status">${esc(S.toast)}</div>`:""}
  ${(STANDALONE&&!S.hlock)?`<div class="cornerlink"><button data-a="homeoff">Clinician view</button></div>`:""}</div>`;
}
