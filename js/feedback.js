"use strict";
/* ================= Wren the Listener: a feedback board in Hearthvale (v2.3.87, user request) =================
   Wren stands by the town square, right where every hero walks in and out of town. Talk to her to read what other
   players wrote and leave your own note (up to 300 letters, at most 5 per account). You can change or remove your own
   notes later; admins can remove any. Notes are kept by the game server (center-kitchen-backend
   routes/embervale/feedback.js), so writing one needs a server login. */
const FBK={notes:null,err:'',busy:false,edit:null,draft:'',admin:false,max:5,maxText:300,at:0,
  open:{},more:{},rTo:null,rEdit:null,rDraft:''}; // (v2.3.91) replies: which threads are open, long texts shown, the reply being written
const fbTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const fbT=(en,th)=>fbTh()?th:en;
const FB_NPC={name:'Wren the Listener',role:'feedback',col:'#3a8a7a',hair:'#f0d080'};
const FB_SPOT=[18.2,17.6]; // tiles: on the open square beside where heroes appear, on their way to the main avenue

// she stands in Hearthvale
{const _gzFB=getZone;getZone=function(id){const z=_gzFB.apply(this,arguments);
  try{if(id==='town'&&z&&z.npcs&&!z.npcs.some(n=>n.role==='feedback'))z.npcs.push({...FB_NPC,x:FB_SPOT[0]*TILE,y:FB_SPOT[1]*TILE});}catch(e){}
  return z;};}
if(typeof NPC_PANELS!=='undefined'&&!NPC_PANELS.includes('feedback'))NPC_PANELS.push('feedback');

async function fbLoad(){FBK.busy=true;FBK.err='';
  try{const j=await api('GET','/feedback');FBK.notes=j.notes||[];FBK.admin=!!j.admin;FBK.max=j.max||5;FBK.maxText=j.maxText||300;FBK.at=Date.now();}
  catch(e){FBK.err=fbT('Wren can\'t reach the game server right now. Try again in a moment.','ตอนนี้ติดต่อเซิร์ฟเวอร์เกมไม่ได้ ลองใหม่อีกครั้งนะ');}
  FBK.busy=false;if(typeof panelKind!=='undefined'&&panelKind==='feedback')refreshPanel();}

const fbAgo=t=>{const s=Math.max(0,(Date.now()-new Date(t).getTime())/1000);
  if(s<60)return fbT('just now','เมื่อสักครู่');if(s<3600)return fbT(`${Math.floor(s/60)} min ago`,`${Math.floor(s/60)} นาทีที่แล้ว`);
  if(s<86400)return fbT(`${Math.floor(s/3600)} h ago`,`${Math.floor(s/3600)} ชม.ที่แล้ว`);return fbT(`${Math.floor(s/86400)} days ago`,`${Math.floor(s/86400)} วันที่แล้ว`);};

PANELS.feedback=()=>{
  if(!FBK.notes&&!FBK.busy&&!FBK.err)fbLoad();
  const logged=typeof ACC!=='undefined'&&!!ACC.token,mine=(FBK.notes||[]).filter(n=>n.mine).length,editing=FBK.edit&&(FBK.notes||[]).find(n=>n.id===FBK.edit);
  let h=`<h2>${fbT('Wren the Listener','เรน ผู้รับฟัง')}</h2><div class="say">"${fbT('Tell me what you love, what bugs you, and what you\'d like to see next. Everyone can read the board, and you can change your own notes any time.','เล่าให้ฟังหน่อย ชอบอะไร ติดอะไร อยากให้มีอะไรเพิ่ม ทุกคนอ่านบอร์ดนี้ได้ และแก้ไขข้อความของตัวเองได้ตลอด')}"</div>`;
  if(!logged)h+=`<p class="muted">${fbT('Log in with a server account (title screen) to write a note. You can still read the board.','ล็อกอินบัญชีเซิร์ฟเวอร์ (หน้าแรก) เพื่อเขียนข้อความ ยังอ่านบอร์ดได้')}</p>`;
  else{const full=!editing&&mine>=FBK.max;
    h+=`<div class="fbw"><label class="muted" for="fbText">${editing?fbT('Change your note','แก้ไขข้อความของคุณ'):fbT('Your note','ข้อความของคุณ')} <span id="fbCount">${FBK.draft.length}</span>/${FBK.maxText}</label>`+
      `<textarea id="fbText" maxlength="${FBK.maxText}" rows="3" ${full?'disabled':''} placeholder="${esc(full?fbT(`You have ${FBK.max} notes. Change or remove one first.`,`คุณมีครบ ${FBK.max} ข้อความแล้ว แก้หรือลบก่อนนะ`):fbT('e.g. I wish there was fishing in the Mere','เช่น อยากให้มีระบบตกปลา'))}">${esc(FBK.draft)}</textarea>`+
      `<div class="tbtns">${editing?`<button class="btn small ghost" data-act="fbcancel">${fbT('Cancel','ยกเลิก')}</button>`:''}`+
      `<button class="btn" data-act="fbsend" ${full||FBK.busy?'disabled':''}>${editing?fbT('Save changes','บันทึกการแก้ไข'):fbT('Post note','โพสต์ข้อความ')}</button></div></div>`;}
  if(FBK.err)h+=`<p class="muted">${esc(FBK.err)} <button class="btn small ghost" data-act="fbreload">${fbT('Try again','ลองใหม่')}</button></p>`;
  else if(!FBK.notes)h+=`<p class="muted">${fbT('Reading the board...','กำลังอ่านบอร์ด...')}</p>`;
  else if(!FBK.notes.length)h+=`<p class="muted">${fbT('No notes yet. Be the first!','ยังไม่มีข้อความ เป็นคนแรกเลย!')}</p>`;
  else h+=`<div class="fblist">`+FBK.notes.map(n=>fbNoteHtml(n,logged)).join('')+`</div>`;
  return h;};

// (v2.3.91, user request) replies under each note: other players add their own idea on the same topic, the poster answers
// too. Long threads fold away behind "💬 n replies"; long texts behind "more".
const FB_FOLD=2,FB_LONG=180;
function fbText(id,text){const long=text.length>FB_LONG&&!FBK.more[id],t=long?text.slice(0,FB_LONG).replace(/\s+\S*$/,'')+'…':text;
  return `<div class="fbt">${esc(t).replace(/\n/g,'<br>')}${long?` <button class="fblink" data-act="fbmore" data-arg="${esc(id)}">${fbT('more','อ่านต่อ')}</button>`:''}</div>`;}
// (v2.3.112, user request) notes come with a translation into the other language (Thai <-> English) made by the game
// server; a player sees the note in their own game language, with a tap to see what was really written
function fbTr(d){const want=fbTh()?'th':'en',tr=d.tr&&d.tr.text&&d.tr.to===want?d.tr:null;if(!tr)return fbText(d.id,d.text);
  FBK.orig=FBK.orig||{};const orig=!!FBK.orig[d.id];
  return fbText(d.id,orig?d.text:tr.text)+`<div class="fbtr">🌐 ${orig?fbT('Original','ต้นฉบับ'):fbT('Translated from Thai','แปลจากภาษาอังกฤษ')} · <button class="fblink" data-act="fborig" data-arg="${esc(d.id)}">${orig?fbT('show translation','ดูคำแปล'):fbT('see original','ดูต้นฉบับ')}</button></div>`;}
PANEL_ACTS.fborig=id=>{FBK.orig=FBK.orig||{};FBK.orig[id]=!FBK.orig[id];refreshPanel();};
const fbOpen=n=>{const v=FBK.open[n.id];return v===undefined?(n.replies||[]).length<=FB_FOLD:v;};
function fbReplyBox(n){const ed=FBK.rEdit&&(n.replies||[]).find(r=>r.id===FBK.rEdit);
  return `<div class="fbw fbrw"><textarea id="fbReply" maxlength="${FBK.maxText}" rows="2" placeholder="${esc(fbT('Your idea on this topic...','ไอเดียของคุณในหัวข้อนี้...'))}">${esc(FBK.rDraft)}</textarea>`+
    `<div class="tbtns"><span class="muted"><span id="fbRCount">${FBK.rDraft.length}</span>/${FBK.maxText}</span><button class="btn small ghost" data-act="fbrcancel">${fbT('Cancel','ยกเลิก')}</button>`+
    `<button class="btn small" data-act="fbrsend" data-arg="${esc(n.id)}" ${FBK.busy?'disabled':''}>${ed?fbT('Save changes','บันทึกการแก้ไข'):fbT('Reply','ตอบกลับ')}</button></div></div>`;}
function fbNoteHtml(n,logged){const reps=n.replies||[],open=fbOpen(n);
  let h=`<div class="fbn${n.mine?' mine':''}"><div class="fbh"><b>${esc(n.name)}</b> <span class="muted">${fbAgo(n.at)}${n.edited?' · '+fbT('edited','แก้ไขแล้ว'):''}</span></div>`+fbTr(n);
  h+=`<div class="fbb">`+(reps.length?`<button class="btn small ghost fbtog" data-act="fbtog" data-arg="${esc(n.id)}" aria-expanded="${open}">💬 ${reps.length} ${fbT(reps.length===1?'reply':'replies','ความเห็น')} ${open?'▾':'▸'}</button>`:'')+
    `<span class="grow"></span>`+(logged&&FBK.rTo!==n.id?`<button class="btn small ghost" data-act="fbreply" data-arg="${esc(n.id)}">${fbT('Reply','ตอบกลับ')}</button>`:'')+
    (n.mine?`<button class="btn small ghost" data-act="fbedit" data-arg="${esc(n.id)}">${fbT('Edit','แก้ไข')}</button>`:'')+
    (n.mine||FBK.admin?`<button class="btn small ghost" data-act="fbdel" data-arg="${esc(n.id)}">${fbT('Remove','ลบ')}</button>`:'')+`</div>`;
  if(open&&reps.length)h+=`<div class="fbreps">`+reps.map(r=>`<div class="fbr${r.mine?' mine':''}"><div class="fbh"><b>${esc(r.name)}</b>${r.poster?` <span class="fbpo">${fbT('poster','เจ้าของโพสต์')}</span>`:''} <span class="muted">${fbAgo(r.at)}${r.edited?' · '+fbT('edited','แก้ไขแล้ว'):''}</span></div>`+
    fbTr(r)+(r.mine||FBK.admin?`<div class="fbb"><span class="grow"></span>${r.mine?`<button class="btn small ghost" data-act="fbredit" data-arg="${esc(n.id)}:${esc(r.id)}">${fbT('Edit','แก้ไข')}</button>`:''}<button class="btn small ghost" data-act="fbrdel" data-arg="${esc(n.id)}:${esc(r.id)}">${fbT('Remove','ลบ')}</button></div>`:'')+`</div>`).join('')+`</div>`;
  if(FBK.rTo===n.id)h+=fbReplyBox(n);
  return h+`</div>`;}
const fbPut=note=>{const i=(FBK.notes||[]).findIndex(n=>n.id===note.id);if(i>=0)FBK.notes[i]=note;};
const fbFocusReply=()=>setTimeout(()=>{const t=document.getElementById('fbReply');if(t){t.focus();t.selectionStart=t.selectionEnd=t.value.length;t.scrollIntoView({block:'nearest'});}},0);
PANEL_ACTS.fbmore=id=>{FBK.more[id]=true;refreshPanel();};
PANEL_ACTS.fbtog=id=>{const n=(FBK.notes||[]).find(x=>x.id===id);if(!n)return;FBK.open[id]=!fbOpen(n);sfx('click');refreshPanel();};
PANEL_ACTS.fbreply=id=>{FBK.rTo=id;FBK.rEdit=null;FBK.rDraft='';FBK.open[id]=true;refreshPanel();fbFocusReply();};
PANEL_ACTS.fbrcancel=()=>{FBK.rTo=null;FBK.rEdit=null;FBK.rDraft='';refreshPanel();};
PANEL_ACTS.fbredit=arg=>{const [nid,rid]=String(arg).split(':'),n=(FBK.notes||[]).find(x=>x.id===nid),r=n&&(n.replies||[]).find(x=>x.id===rid&&x.mine);if(!r)return;
  FBK.rTo=nid;FBK.rEdit=rid;FBK.rDraft=r.text;FBK.open[nid]=true;refreshPanel();fbFocusReply();};
PANEL_ACTS.fbrsend=async nid=>{const t=document.getElementById('fbReply');if(t)FBK.rDraft=t.value;const text=FBK.rDraft.trim();if(!text||FBK.busy)return;
  FBK.busy=true;refreshPanel();
  try{const p='/feedback/'+encodeURIComponent(nid)+'/replies',j=FBK.rEdit?await api('PUT',p+'/'+encodeURIComponent(FBK.rEdit),{text}):await api('POST',p,{text,name:P&&P.name});
    fbPut(j.note);FBK.open[nid]=true;FBK.rTo=null;FBK.rEdit=null;FBK.rDraft='';if(typeof sfx==='function')sfx('click');}
  catch(e){if(typeof addLog==='function')addLog(e.message,'l-bad');}
  FBK.busy=false;refreshPanel();};
PANEL_ACTS.fbrdel=async arg=>{const [nid,rid]=String(arg).split(':');if(FBK.busy||!confirm(fbT('Remove this reply?','ลบความเห็นนี้ไหม?')))return;
  FBK.busy=true;try{const j=await api('DELETE','/feedback/'+encodeURIComponent(nid)+'/replies/'+encodeURIComponent(rid));fbPut(j.note);if(FBK.rEdit===rid){FBK.rTo=null;FBK.rEdit=null;FBK.rDraft='';}}
  catch(e){if(typeof addLog==='function')addLog(e.message,'l-bad');}FBK.busy=false;refreshPanel();};

PANEL_ACTS.fbreload=()=>{FBK.err='';FBK.notes=null;fbLoad();refreshPanel();};
PANEL_ACTS.fbedit=id=>{const n=(FBK.notes||[]).find(x=>x.id===id&&x.mine);if(!n)return;FBK.edit=id;FBK.draft=n.text;refreshPanel();setTimeout(()=>{const t=document.getElementById('fbText');if(t){t.focus();t.selectionStart=t.selectionEnd=t.value.length;}},0);};
PANEL_ACTS.fbcancel=()=>{FBK.edit=null;FBK.draft='';refreshPanel();};
PANEL_ACTS.fbsend=async()=>{const t=document.getElementById('fbText');if(t)FBK.draft=t.value;const text=FBK.draft.trim();if(!text||FBK.busy)return;
  FBK.busy=true;refreshPanel();
  try{if(FBK.edit){const j=await api('PUT','/feedback/'+encodeURIComponent(FBK.edit),{text});const i=FBK.notes.findIndex(n=>n.id===FBK.edit);if(i>=0)FBK.notes[i]=j.note;}
    else{const j=await api('POST','/feedback',{text,name:P&&P.name,v:typeof VERSION!=='undefined'?VERSION:''});FBK.notes=[j.note,...(FBK.notes||[])];}
    FBK.edit=null;FBK.draft='';if(typeof sfx==='function')sfx('click');if(typeof addLog==='function')addLog(fbT('Wren: "Thank you! I\'ll pass it on."','เรน: "ขอบคุณนะ! จะส่งต่อให้เลย"'),'l-good');}
  catch(e){if(typeof addLog==='function')addLog(e.message,'l-bad');}
  FBK.busy=false;refreshPanel();};
PANEL_ACTS.fbdel=async id=>{const n=(FBK.notes||[]).find(x=>x.id===id);if(!n||FBK.busy)return;
  if(!confirm(fbT('Remove this note?','ลบข้อความนี้ไหม?')))return;
  FBK.busy=true;try{await api('DELETE','/feedback/'+encodeURIComponent(id));FBK.notes=FBK.notes.filter(x=>x.id!==id);if(FBK.edit===id){FBK.edit=null;FBK.draft='';}}
  catch(e){if(typeof addLog==='function')addLog(e.message,'l-bad');}FBK.busy=false;refreshPanel();};

// typing: keep the draft, count letters, and don't let the keys move or attack
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='fbText'){FBK.draft=ev.target.value;const c=document.getElementById('fbCount');if(c)c.textContent=FBK.draft.length;}
  if(ev.target&&ev.target.id==='fbReply'){FBK.rDraft=ev.target.value;const c=document.getElementById('fbRCount');if(c)c.textContent=FBK.rDraft.length;}});
document.addEventListener('keydown',ev=>{if(ev.target&&(ev.target.id==='fbText'||ev.target.id==='fbReply')){if(ev.key==='Escape')ev.target.blur();ev.stopPropagation();}});
// a panel redraw while you type keeps the cursor where it was
{const _rpFB=refreshPanel;refreshPanel=function(){const a=document.activeElement,fid=a&&(a.id==='fbText'||a.id==='fbReply')?a.id:null,was=fid?[a.selectionStart,a.selectionEnd]:null;
  const r=_rpFB.apply(this,arguments);if(was){const t=document.getElementById(fid);if(t&&!t.disabled){t.focus();try{t.setSelectionRange(was[0],was[1]);}catch(e){}}}return r;};}
// opening the board again reads it fresh
{const _opFB=openPanel;openPanel=function(kind){if(kind==='feedback'&&Date.now()-FBK.at>15000){FBK.notes=null;FBK.err='';}return _opFB.apply(this,arguments);};}

{const st=document.createElement('style');st.textContent=`.fbtr{font-size:11px;color:#9fb8d8;margin:2px 0 0}.fbw{margin:8px 0}.fbw textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:64px;font:inherit;padding:8px;border-radius:8px;border:1px solid #5a4a30;background:#1a140c;color:#f4ead2}
.fblist{display:flex;flex-direction:column;gap:6px;max-height:46vh;overflow:auto;margin-top:6px}.fbn{background:rgba(0,0,0,.25);border-radius:8px;padding:6px 8px}.fbn.mine{outline:1px solid #e8c25a66}
.fbh{font-size:13px}.fbt{margin-top:2px;white-space:normal;overflow-wrap:anywhere}.fbb{display:flex;gap:6px;justify-content:flex-end;align-items:center;margin-top:4px;flex-wrap:wrap}.fbb .grow{flex:1}
.fbreps{margin:6px 0 2px 12px;border-left:2px solid #3a8a7a88;padding-left:8px;display:flex;flex-direction:column;gap:5px}.fbr{background:rgba(255,255,255,.04);border-radius:6px;padding:5px 7px}.fbr.mine{outline:1px solid #e8c25a55}
.fbpo{font-size:11px;font-weight:800;color:#1a3a34;background:#9fe0c8;border-radius:6px;padding:0 5px}.fblink{background:none;border:0;padding:0;color:#ffd76a;font:inherit;font-weight:700;cursor:pointer;text-decoration:underline}.fbrw{margin:6px 0 0 12px}.fbrw .tbtns{align-items:center}`;document.head.appendChild(st);}

// (v2.3.88, user request) a chat-room style sign over her head, so everyone walking by knows what she is for
// (v2.3.91, user request) in the player's own language: English game English, Thai game Thai
const FB_SIGN=()=>fbT('💬 Feedback','💬 ติชม');
{const _dnFB=drawNpc;drawNpc=function(n){const r=_dnFB.apply(this,arguments);
  if(n&&n.role==='feedback')try{const by=npcBody(n),x=n.x,H=22,y=by-84+Math.sin(now*2)*1.5;ctx.save();ctx.font='800 11px "Alegreya Sans",sans-serif';
    const t=FB_SIGN(),w=ctx.measureText(t).width+18,bx=x-w/2;
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.roundRect(bx+2,y+3,w,H,8);ctx.fill();
    ctx.fillStyle='#fffbea';ctx.strokeStyle='#3a8a7a';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx,y,w,H,8);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-5,y+H);ctx.lineTo(x,y+H+8);ctx.lineTo(x+5,y+H);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillRect(x-4,y+H-2,8,3);
    ctx.textAlign='center';ctx.fillStyle='#1a3a34';ctx.fillText(t,x,y+15);ctx.restore();}catch(e){}
  return r;};}
