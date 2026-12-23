"use strict";
/* ================= tell players when a new version is out =================
   Phones keep a page open for a long time (and the Home Screen app does not reload by itself), so players can
   miss updates. Every 5 minutes, and when coming back to the game, ask the site for js/data.js and read its
   VERSION. If it differs from the running one, show a small gold pill at the top: "New version x: tap to update".
   (v2.3.666, owner: "write a little about what changed") the button also lists up to three short lines of what is new, read
   from WHATSNEW in the same file; it folds to the small pill after 15 seconds or with its arrow, so it never sits over the
   game for long. After updating, the same lines are written once in the chat.
   Tapping saves the character, then reloads. Not shown during a boss fight; never on a page opened from a file. */
const UPD={shown:false,last:0,busy:false};
const updNum=v=>String(v).split('.').reduce((a,n)=>a*10000+(+n||0),0);
// the newest lines of every version after `from`, at most `max`
function updLines(list,from,max){const out=[],f=updNum(from),pc=document.body.classList.contains('touchui'); // (v2.3.689) computer-only news stays off phones
  if(!Array.isArray(list))return out;
  for(const e of list){if(!Array.isArray(e)||updNum(e[0])<=f)continue;const l=LANG==='th'?e[1]:e[2];if(Array.isArray(l))for(const s of l)if(typeof s==='string'&&out.length<max&&!(pc&&/^(Computers|จอคอม):|^New keys:|^คีย์ลัดใหม่บนคอม/.test(s)))out.push(s.slice(0,90));}
  return out;}
function updNotes(txt,from){try{const m=/const WHATSNEW=(\[[\s\S]*?\n\]);/.exec(txt);return m?updLines(JSON.parse(m[1]),from,3):[];}catch(e){return [];}}
async function updCheck(force){
  if(UPD.busy||UPD.shown||!/^https?:/.test(location.protocol))return;
  const t=Date.now();if(!force&&t-UPD.last<5*60*1000)return;UPD.last=t;UPD.busy=true;
  try{const r=await fetch('js/data.js?v='+t,{cache:'no-store'});if(!r.ok)return;const txt=await r.text();
    const m=/const VERSION='([^']+)'/.exec(txt);if(m&&m[1]!==VERSION)updShow(m[1],updNotes(txt,VERSION));}
  catch(e){}finally{UPD.busy=false;}}
function updShow(v,notes=[]){if(UPD.shown)return;UPD.shown=true;
  const b=document.createElement('button');b.type='button';b.id='updPill';
  b.innerHTML=`<span class="ud">⟳</span><span>${LANG==='th'?'มีเวอร์ชันใหม่':'New version'} ${esc(v)} · <b>${LANG==='th'?'แตะเพื่ออัปเดต':'tap to update'}</b></span>`;
  if(notes.length){b.classList.add('notes');b.innerHTML=`<span class="uh">${b.innerHTML}<i class="uf" role="button" aria-label="${LANG==='th'?'ย่อ':'Fold'}">▴</i></span><span class="ul"><em>${LANG==='th'?'มีอะไรใหม่':"What's new"}</em>${notes.map(s=>`<span>${esc(s)}</span>`).join('')}</span>`;
    const fold=()=>b.classList.remove('notes');b.querySelector('.uf').addEventListener('click',ev=>{ev.stopPropagation();fold();});setTimeout(fold,15000);}
  b.setAttribute('aria-label',(LANG==='th'?'มีเวอร์ชันใหม่ แตะเพื่ออัปเดต':'A new version is out: tap to update')+' ('+v+')');
  b.addEventListener('click',ev=>{ev.stopPropagation();b.disabled=true;try{if(typeof save==='function'&&P)save(true);}catch(e){}
    setTimeout(()=>location.reload(),150);});
  ['pointerdown','pointerup'].forEach(e=>b.addEventListener(e,ev=>ev.stopPropagation()));
  document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('show'));
  if(typeof addLog==='function')addLog(LANG==='th'?`มี Sigilheart เวอร์ชันใหม่ (${v}) แตะปุ่มด้านบนเพื่ออัปเดต`:`A new version of Sigilheart (${v}) is out. Tap the gold button at the top to update.`,'l-rare');}
// keep it out of boss fights: only check when no boss is on you
setInterval(()=>{if(document.hidden||(typeof BS!=='undefined'&&BS.bossOn))return;updCheck(false);},60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>updCheck(true),1500);});
setTimeout(()=>updCheck(true),20000);
// after an update: what changed, once, in the chat (a brand-new player has no older version and sees nothing)
{let old=null;try{old=localStorage.getItem('sh.lastver');}catch(e){}
  const seen=()=>{try{localStorage.setItem('sh.lastver',VERSION);}catch(e){}};
  if(old!==null&&updNum(old)>=updNum(VERSION))seen();
  else{const iv=setInterval(()=>{if(typeof running==='undefined'||!running||!P)return;clearInterval(iv);seen();
    if(old===null){if(P.lv<2)return;old='2.3.664';} // someone who played before versions were remembered
    const l=updLines(WHATSNEW,old,3);if(!l.length)return;addLog(LANG==='th'?`อัปเดตเป็นเวอร์ชัน ${VERSION} แล้ว มีอะไรใหม่:`:`Updated to version ${VERSION}. What's new:`,'l-rare');for(const s of l)addLog('• '+s,'l-good');},3000);}}
