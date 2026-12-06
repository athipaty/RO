"use strict";
/* ================= Wren the Listener: a feedback board in Hearthvale (v2.3.87, user request) =================
   Wren stands by the town square, right where every hero walks in and out of town. Talk to her to read what other
   players wrote and leave your own note (up to 300 letters, at most 5 per account). You can change or remove your own
   notes later; admins can remove any. Notes are kept by the game server (center-kitchen-backend
   routes/embervale/feedback.js), so writing one needs a server login. */
const FBK={notes:null,err:'',busy:false,edit:null,draft:'',admin:false,max:5,maxText:300,at:0};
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
  else h+=`<div class="fblist">`+FBK.notes.map(n=>`<div class="fbn${n.mine?' mine':''}"><div class="fbh"><b>${esc(n.name)}</b> <span class="muted">${fbAgo(n.at)}${n.edited?' · '+fbT('edited','แก้ไขแล้ว'):''}</span></div>`+
    `<div class="fbt">${esc(n.text).replace(/\n/g,'<br>')}</div>`+
    (n.mine||FBK.admin?`<div class="fbb">${n.mine?`<button class="btn small ghost" data-act="fbedit" data-arg="${esc(n.id)}">${fbT('Edit','แก้ไข')}</button>`:''}<button class="btn small ghost" data-act="fbdel" data-arg="${esc(n.id)}">${fbT('Remove','ลบ')}</button></div>`:'')+`</div>`).join('')+`</div>`;
  return h;};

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
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='fbText'){FBK.draft=ev.target.value;const c=document.getElementById('fbCount');if(c)c.textContent=FBK.draft.length;}});
document.addEventListener('keydown',ev=>{if(ev.target&&ev.target.id==='fbText'){if(ev.key==='Escape')ev.target.blur();ev.stopPropagation();}});
// a panel redraw while you type keeps the cursor where it was
{const _rpFB=refreshPanel;refreshPanel=function(){const a=document.activeElement,was=a&&a.id==='fbText'?[a.selectionStart,a.selectionEnd]:null;
  const r=_rpFB.apply(this,arguments);if(was){const t=document.getElementById('fbText');if(t&&!t.disabled){t.focus();try{t.setSelectionRange(was[0],was[1]);}catch(e){}}}return r;};}
// opening the board again reads it fresh
{const _opFB=openPanel;openPanel=function(kind){if(kind==='feedback'&&Date.now()-FBK.at>15000){FBK.notes=null;FBK.err='';}return _opFB.apply(this,arguments);};}

{const st=document.createElement('style');st.textContent=`.fbw{margin:8px 0}.fbw textarea{width:100%;box-sizing:border-box;resize:vertical;min-height:64px;font:inherit;padding:8px;border-radius:8px;border:1px solid #5a4a30;background:#1a140c;color:#f4ead2}
.fblist{display:flex;flex-direction:column;gap:6px;max-height:46vh;overflow:auto;margin-top:6px}.fbn{background:rgba(0,0,0,.25);border-radius:8px;padding:6px 8px}.fbn.mine{outline:1px solid #e8c25a66}
.fbh{font-size:13px}.fbt{margin-top:2px;white-space:normal;overflow-wrap:anywhere}.fbb{display:flex;gap:6px;justify-content:flex-end;margin-top:4px}`;document.head.appendChild(st);}

// (v2.3.88, user request) a chat-room style sign over her head, so everyone walking by knows what she is for
const FB_SIGN=['💬 Feedback & ideas · talk to me!','ติชม & เสนอไอเดีย · คุยกับฉันได้!']; // (v2.3.89, user request) both languages, always
{const _dnFB=drawNpc;drawNpc=function(n){const r=_dnFB.apply(this,arguments);
  if(n&&n.role==='feedback')try{const by=npcBody(n),x=n.x,H=36,y=by-98+Math.sin(now*2)*1.5;ctx.save();ctx.font='800 11px "Alegreya Sans",sans-serif';
    const w=Math.max(...FB_SIGN.map(t=>ctx.measureText(t).width))+18,bx=x-w/2;
    ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.roundRect(bx+2,y+3,w,H,8);ctx.fill();
    ctx.fillStyle='#fffbea';ctx.strokeStyle='#3a8a7a';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx,y,w,H,8);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(x-5,y+H);ctx.lineTo(x,y+H+8);ctx.lineTo(x+5,y+H);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillRect(x-4,y+H-2,8,3);
    ctx.textAlign='center';ctx.fillStyle='#1a3a34';ctx.fillText(FB_SIGN[0],x,y+15);ctx.fillStyle='#2a6a5a';ctx.fillText(FB_SIGN[1],x,y+29);ctx.restore();}catch(e){}
  return r;};}
