/* ---------- events ---------- */
function advance(at,st){for(let k=1;k<=st.qs.length;k++){const j=(S.q+k)%st.qs.length;if(!isDone(at,st,j)){S.q=j;S.hl=false;return}}}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-a]");if(!el)return;
  if(el.dataset.self&&e.target!==el)return;
  const a=el.dataset.a,v=el.dataset.v,c=cur();
  switch(a){
    case "view":S.view=v;S.confirm=null;render();break;
    case "addkid":S.dlg={title:"Add a child",html:`<h2 class="h2">Add a child</h2><form id="addform" style="display:flex;flex-direction:column;gap:10px"><label for="dlgin" class="note">Name or initials</label><input id="dlgin" autocomplete="off"><div style="display:flex;gap:8px"><button class="btn" type="submit">Add</button><button class="btn quiet" type="button" data-a="closedlg">Cancel</button></div></form>`};render();break;
    case "closedlg":S.dlg=null;render();break;
    case "story":S.storyId=v;resetStory();render();break;
    case "q":{S.q=+v;S.hl=false;S.kstep=null;S.pk={};S.rk={};const st=storyById(S.storyId);if(st.qs[S.q].sec)S.sec=st.qs[S.q].sec;render();break}
    case "line":{S.found[v]=!S.found[v];const at=todayAtt(false);if(at){at.found=Object.keys(S.found).filter(k=>S.found[k]).map(Number);save()}else render();break}
    case "hl":S.hl=!S.hl;if(S.hl)S.hide=false;render();break;
    case "hide":{S.hide=!S.hide;if(S.hide){const at=todayAtt(false);if(at){at.listen=true;save();break}}render();break}
    case "read":{const at=todayAtt(true);at.reads=(at.reads||1)+1;if(S.hide)at.listen=true;save();break}
    case "score":{if(!c)break;const at=todayAtt(true);if(S.hide)at.listen=true;const n=+v;const st=storyById(S.storyId);
      if(at.scores[S.q]===n){delete at.scores[S.q];if(at.why)delete at.why[S.q]}else{at.scores[S.q]=n;if(isDone(at,st,S.q))advance(at,st)}
      at.found=Object.keys(S.found).filter(k=>S.found[k]).map(Number);save();break}
    case "why":{if(!c)break;const at=todayAtt(true);at.why=at.why||{};const n=+v;const st=storyById(S.storyId);
      if(at.why[S.q]===n)delete at.why[S.q];else{at.why[S.q]=n;if(isDone(at,st,S.q))advance(at,st)}save();break}
    case "help":{if(!c)break;const at=todayAtt(true);at.help=at.help||{};at.help[S.q]=!at.help[S.q];save();break}
    case "kid":S.kid=!S.kid;S.kstep=null;render();break;
    case "frame":if(c){c.frame=+v;save()}break;
    case "pick":{if(!c)break;const st=storyById(S.storyId);const q=st.qs[S.q];const at=todayAtt(true);if(at.scores[S.q]!==undefined)break;const n=+v;S.pk=S.pk||{};
      if(n===q.a){at.scores[S.q]=Math.max(0,2-Object.keys(S.pk).length);S.pk={};save()}else{S.pk[n]=true;render()}break}
    case "sortcard":S.sort.sel=+v;render();break;
    case "sortbox":{const S2=S.sort;if(S2.sel===null||S2.sel===undefined){toast("Tap a card first.");break}
      const st=storyById(S.storyId);const segs=csSegments(st,c);
      if(segs[S2.sel].k===v){S2.placed[S2.sel]=v;S2.sel=null;render()}else{toast("Not that box. Try another one.")}break}
    case "sortagain":S.sort=null;render();break;
    case "findpen":{S.find.pen=(S.find.pen===v)?null:v;render();break}
    case "findpick":{const st=storyById(S.storyId);const segs=csSegments(st,c);const F=S.find;
      if(!F.pen){toast("Pick up a highlighter first.");break}
      if(F.done[segs[+v].k]){toast("That part is already coloured in.");break}
      if(segs[+v].k===F.pen){F.done[F.pen]=true;F.pen=null;render()}
      else toast("That is not the "+ROLE_NAME[F.pen]+". Try another part.");break}
    case "findagain":S.find=null;render();break;
    case "gapshow":S.gap.shown=true;render();break;
    case "gapagain":S.gap=null;render();break;
    case "cmode":{S.cm=v;S.mix={};S.mixOpts={};S.pk={};render();break}
    case "sillypick":{const on=csOn(c);const ask=csAsk(c);const next=ask.find(k=>!S.mix[k]);
      if(next){S.mix[next]=(S.mixOpts[next]||[])[+v];delete S.mixOpts[next]}render();break}
    case "sillyagain":{S.mix={};S.mixOpts={};render();break}
    case "cspick":{if(!c)break;const st=storyById(S.storyId);const at=todayAtt(true);const cur=csCur(c,at);if(!cur)break;
      const i=csIdx(cur);const q=st.roles[cur];const n=+v;S.pk=S.pk||{};
      if(n===q.a){at.scores[i]=Math.max(0,2-Object.keys(S.pk).length);S.pk={};at.roles=csOn(c).slice();save()}
      else{S.pk[n]=true;if(Object.keys(S.pk).length>=q.o.length-1){at.scores[i]=0;S.pk={};at.roles=csOn(c).slice()}save()}break}
    case "csrole":{if(!c)break;const on=csOn(c).slice();const i=on.indexOf(v);
      if(i>=0){if(on.length>1)on.splice(i,1)}else on.push(v);
      c.cs=ROLES.map(x=>x[0]).filter(k=>on.includes(k));S.pk={};save();break}
    case "csnext":{const i=CSPIX.findIndex(p=>p.id===S.storyId);S.storyId=CSPIX[(i+1)%CSPIX.length].id;resetStory();render();break}
    case "csreset":{if(!c)break;const at=todayAtt(false);if(at){at.scores={};S.pk={};save()}else render();break}
    case "rpick":{if(!c)break;const st=storyById(S.storyId);const sb=sbEntry(st,S.q);if(!sb)break;const at=todayAtt(true);
      at.why=at.why||{};if(at.why[S.q]!==undefined)break;const n=+v;S.rk=S.rk||{};
      if(n===sb.a){at.why[S.q]=Math.max(0,2-Object.keys(S.rk).length);S.rk={};save()}else{S.rk[n]=true;render()}break}
    case "sbread":{if(!c)break;const at=todayAtt(true);at.read=at.read||{};at.read[S.q]=true;save();break}
    case "pnext":{const st=storyById(S.storyId);const at=todayAtt(false);S.pk={};S.rk={};let nx=-1;for(let k=1;k<=st.qs.length;k++){const j=(S.q+k)%st.qs.length;if(!pickDone(c,st,at,j)){nx=j;break}}
      if(nx>=0)S.q=nx;else{const i=PICKS.findIndex(p=>p.id===S.storyId);S.storyId=PICKS[(i+1)%PICKS.length].id;resetStory()}render();break}
    case "homeon":homeStart(false);break;
    case "homeoff":homeEnd();break;
    case "hans":S.ans=!S.ans;render();break;
    case "kstep":{S.kstep=(S.kstep===v)?null:v;
      if(S.kstep==="think"||S.kstep==="guess"){if(c){const at=todayAtt(true);at.help=at.help||{};at.help[S.q]=true;save();break}}
      render();break}
    case "first":S.first=!S.first;render();break;
    case "level":S.level=v;S.storyId=BANK[v][0].id;resetStory();render();break;
    case "step":{const st=storyById(S.storyId);S.q=(S.q+(+v)+st.qs.length)%st.qs.length;S.hl=false;S.kstep=null;S.pk={};S.rk={};render();break}
    case "copy":if(c){const t=summary(c,v);if(t)copyText(t)}break;
    case "opick":{if(!c)break;const st=storyById(S.storyId);const q=st.qs[S.q];const at=todayAtt(true);if(at.scores[S.q]!==undefined)break;const n=+v;S.pk=S.pk||{};
      if(n===q.a){at.scores[S.q]=Math.max(0,2-Object.keys(S.pk).length);S.pk={};save()}
      else{S.pk[n]=true;if(Object.keys(S.pk).length>=q.opts.length-1){at.scores[S.q]=0;S.pk={}}save()}break}
    case "onext":{const st=storyById(S.storyId);const at=todayAtt(false);S.pk={};S.hl=false;let nx=-1;
      for(let k=1;k<=st.qs.length;k++){const j=(S.q+k)%st.qs.length;if(!at||at.scores[j]===undefined){nx=j;break}}
      if(nx>=0){S.q=nx;S.sec=st.qs[nx].sec}else{const i=PASSAGES.findIndex(p=>p.id===S.storyId);S.storyId=PASSAGES[(i+1)%PASSAGES.length].id;resetStory()}render();break}
    case "sec":{const st=storyById(S.storyId);S.sec=v;const at=todayAtt(false);
      let i=st.qs.findIndex(x=>x.sec===v&&(!at||at.scores[st.qs.indexOf(x)]===undefined));
      if(i<0)i=st.qs.findIndex(x=>x.sec===v);
      if(i>=0){S.q=i;S.hl=false;S.pk={}}render();break}
    case "clearq":{if(!c)break;const at=todayAtt(false);if(at&&at.scores[S.q]!==undefined){delete at.scores[S.q];S.pk={};save()}else render();break}
    case "extra":{if(!c)break;const at=todayAtt(true);at.extra=at.extra||{};at.extra[v]=!at.extra[v];save();break}
    case "askdel":S.confirm=v;render();break;
    case "noconfirm":S.confirm=null;render();break;
    case "delatt":if(c){c.attempts=c.attempts.filter(x=>x.id!==v);S.confirm=null;resetStory();save()}break;
    case "delkid":if(c){S.confirm=null;removeClient(c.id)}break;
  }
});
document.addEventListener("submit",e=>{
  if(e.target.id==="gapform"){e.preventDefault();const st=storyById(S.storyId);const c2=cur();const segs=csSegments(st,c2);
    const pool=segs.filter(x=>x.k!=="why");const t=pool[Math.min(S.gap.at,pool.length-1)];
    const val=($("#gapin").value||"");S.gap.val=val;S.gap.state=gapOk(val,t.t)?"ok":"no";render();return}
  if(e.target.id!=="addform")return;e.preventDefault();
  const n=($("#dlgin").value||"").trim();if(!n)return;
  const k=newClient(n);S.clients[k.id]=k;S.dlg=null;pick(k.id);persist(k.id);
  if(S.mode==="demo")toast("Example mode: this child won’t be saved.");render();
});
document.addEventListener("change",e=>{
  const el=e.target;const ch=el.dataset&&el.dataset.ch;if(!ch)return;const c=cur();
  if(ch==="who"){pick(el.value);render()}
  if(ch==="name"&&c){c.name=el.value.trim()||c.name;save()}
  if(ch==="band"&&c){c.band=el.value;save()}
  if(ch==="blank"&&c){c.blank=+el.value;save()}
  if(ch==="sb"&&c){c.sb=+el.value;S.pk={};S.rk={};save()}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&S.dlg){S.dlg=null;render()}else if(e.key==="Escape"&&S.kid){S.kid=false;render()}});
boot();
