"use strict";
/* ================= getting into the game never looks stuck (v2.3.715, user report: "I pick my character and the game freezes") =================
   1. A window with something moving comes up the moment you tap Continue or New character. Building the region takes a slow phone about
      5 s with nothing changing on the screen; its bar is a CSS transform, so it keeps moving while the game is busy.
   2. A server that does not answer (a restart, a bad signal) left the start screen on "Loading your character..." for good, with the button
      off. Reads now give up after 20 s (api in js/ui.js), it says so, and the button works again. The character list tries again by itself.
   3. If something breaks on the way in, it is reported to the error log and you are put in Hearthvale instead of on an empty screen.
   Only a real tap waits for the window to be painted; a click made by a script goes straight through. */
const EW={el:null,t:0,slow:0,again:0,busy:false};
const ewTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function ewShow(){
  if(!EW.el){const d=document.createElement('div');d.id='enterWait';d.setAttribute('role','status');d.innerHTML='<div class="ewb"><b></b><i><u></u></i><span></span></div>';document.body.appendChild(d);EW.el=d;}
  clearTimeout(EW.slow);EW.t=performance.now();EW.el.querySelector('b').textContent=ewTh()?'กำลังเข้าเกม…':'Entering the game…';
  EW.el.querySelector('span').textContent=ewTh()?'มือถือบางเครื่องอาจใช้เวลาสักครู่':'This can take a moment on some phones';EW.el.hidden=false;
  EW.slow=setTimeout(()=>{if(EW.el&&!EW.el.hidden&&!running)EW.el.querySelector('span').textContent=ewTh()?'เซิร์ฟเวอร์ตอบช้ากว่าปกติ กำลังรอให้อยู่':'The server is slower than usual, still waiting';},5000);}
function ewHide(){clearTimeout(EW.slow);if(EW.el)EW.el.hidden=true;}
// away once the game has drawn a few pictures at a playable pace, at most 6 s after the hero is in
function ewSettle(){const t0=performance.now();let last=t0,n=0;const f=()=>{const q=performance.now(),gap=q-last;last=q;if((++n>=4&&gap<450)||q-t0>6000)ewHide();else requestAnimationFrame(f);};requestAnimationFrame(f);setTimeout(ewHide,9000);}
const ewPainted=()=>new Promise(r=>{let done=false;const go=()=>{if(!done){done=true;r();}};requestAnimationFrame(()=>requestAnimationFrame(go));setTimeout(go,250);});
for(const id of ['contBtn','newBtn'])document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('#'+id);
  if(!b||!ev.isTrusted||b.disabled||running)return;ev.stopPropagation();ev.preventDefault();if(EW.busy)return;EW.busy=true;
  try{audioInit();}catch(e){} // sound may only start inside a real tap
  ewShow();ewPainted().then(()=>{EW.busy=false;b.click();if(!running&&id==='newBtn')ewHide();});},true); // (all slots full: no hero was started)
{const _psEW=playSlot;playSlot=async function(){if(!running)ewShow();try{return await _psEW.apply(this,arguments);}finally{if(!running)ewHide();}};}
{const _swEW=startWith;startWith=function(){try{return _swEW.apply(this,arguments);}
  catch(e){try{window.__errlog&&window.__errlog.report('Entering the game: '+(e&&e.message),'',0,0,e&&e.stack);}catch(_){}
    if(!running)throw e;console.error(e);if(!Z)enterZone('town');}
  finally{if(running&&EW.el&&!EW.el.hidden)ewSettle();}};}
// no list of characters yet: ask again by itself while the start screen is open
{const _lcEW=loadCloud;loadCloud=async function(){const r=await _lcEW.apply(this,arguments);clearTimeout(EW.again);
  if(ACC.token&&!ACC.loaded&&!running)EW.again=setTimeout(()=>{if(ACC.token&&!ACC.loaded&&!running&&!(EW.el&&!EW.el.hidden))loadCloud();},8000);return r;};}
{const st=document.createElement('style');st.textContent=`
#enterWait{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 45%,#22304e,#0b101c 72%);color:#ffe7b0;text-align:center}
#enterWait[hidden]{display:none}
#enterWait .ewb{display:grid;gap:14px;justify-items:center}
#enterWait b{font:700 21px Inter,var(--ui)}
#enterWait span{font:500 14px Inter,var(--ui);color:#c9d4ea}
#enterWait i{display:block;width:min(240px,64vw);height:8px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden}
#enterWait u{display:block;width:40%;height:100%;border-radius:9px;background:linear-gradient(90deg,#f0b54a,#ffe7a0);animation:ewRun 1.3s ease-in-out infinite alternate;will-change:transform}
@keyframes ewRun{from{transform:translateX(0)}to{transform:translateX(150%)}}`;document.head.appendChild(st);}
