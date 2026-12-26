"use strict";
/* ================= emotes one tap away, full screen offered at the start (v2.3.290, user request) =================
   Phones:
   - a round 😊 button on the right, for the right thumb, so you can emote while the left thumb walks (v2.3.292: it was
     beside 💬 on the left): upright just above the round Ride button, sideways in the top-right row beside the menu
     button. One tap opens the emote bar next to it, a second one closes it.
   - The Full screen button leaves the menu. Instead, when you join the game on a phone that is not full screen, a
     small card offers it: "Full screen" (Android goes full screen; iPhone Safari, which cannot, shows how to add the
     game to the Home Screen) or "Not now". "Don't ask again" stops it for good; Settings still has the Full screen row,
     and turning the phone sideways still offers the quick button (js/fullscreen.js). */
const PQ_TH=()=>typeof LANG!=='undefined'&&LANG==='th';

// ---- 😊 on the right ----
const PQE={el:null,mine:false};
function pqEmoBtn(){if(PQE.el)return PQE.el;const b=PQE.el=document.createElement('button');b.type='button';b.id='emoR';b.dataset.open='emote';b.textContent='😊';b.hidden=true;
  b.setAttribute('aria-label',PQ_TH()?'อีโมต':'Emotes');b.title=PQ_TH()?'อีโมต':'Emotes';
  b.addEventListener('click',ev=>{ev.stopPropagation();ev.preventDefault();if(!P||!running)return;if(typeof sfx==='function')sfx('click');
    if(typeof emoteBar!=='function'){togglePanel('emote');return;}PQE.mine=true;const on=emoteBar();if(on)pqBarPlace();});
  document.body.appendChild(b);return b;}
// where: upright above the Ride button; sideways left of the menu button in the top row
function pqEmoPlace(){const b=pqEmoBtn(),phone=document.body.classList.contains('touchui');
  const vis=e=>e&&!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
  const busy=document.body.classList.contains('chatopen')||document.body.classList.contains('menuOpen')||!running||!P||document.body.classList.contains('ontitle');
  if(!phone||busy){b.hidden=true;return;}
  const land=innerWidth>innerHeight,ride=document.getElementById('rideR'),menu=document.getElementById('menuR'),mb=document.getElementById('menuBtn'),hp=document.getElementById('hotPage');
  let r=null,sz=40;
  if(land){const a=vis(menu)?menu:vis(mb)?mb:null;if(a){const q=a.getBoundingClientRect();sz=Math.round(Math.min(q.width,q.height))||38;r={x:q.left-8-sz,y:q.top+(q.height-sz)/2};}}
  else{const a=vis(ride)?ride:vis(hp)?hp:null;if(a){const q=a.getBoundingClientRect();sz=Math.round(Math.min(q.width,q.height))||40;r={x:q.left+(q.width-sz)/2,y:q.top-8-sz};}}
  if(!r){b.hidden=true;return;}
  b.hidden=false;const st=`left:${Math.round(r.x)}px;top:${Math.round(r.y)}px;width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.5)}px`;if(b._st!==st){b._st=st;b.style.cssText=st;}
  // fades with the round buttons around it in a fight
  const ref=land?(vis(menu)?menu:mb):ride;b.style.opacity=ref?getComputedStyle(ref).opacity:'';}
// the emote bar opens beside the button: upright to its left, sideways under it
function pqBarPlace(){const bar=document.getElementById('emoteBar'),b=PQE.el;if(!bar||bar.hidden||!b||b.hidden)return;
  const q=b.getBoundingClientRect(),land=innerWidth>innerHeight;bar.classList.add('byEmoR');
  // (v2.3.692, owner report) sideways the button is at the bottom left now: the bar opens above it, on the screen (it opened below the edge)
  if(land&&q.top>innerHeight/2){const v=document.getElementById('ldpVit'),t=v&&v.getClientRects().length?Math.min(q.top,v.getBoundingClientRect().top):q.top;bar.style.maxWidth=Math.round(Math.min(innerWidth*.62,...[...document.querySelectorAll('#hotbar .slot')].map(e=>e.getBoundingClientRect()).filter(r=>r.width).map(r=>r.left-32)))+'px';bar.style.left='10px';bar.style.bottom='auto';bar.style.top=Math.round(t-8-bar.offsetHeight)+'px';}
  else if(land){bar.style.maxWidth=Math.round(q.right-12)+'px';const w=bar.offsetWidth;bar.style.left=Math.max(8,Math.round(q.right-w))+'px';bar.style.top=Math.round(q.bottom+8)+'px';bar.style.bottom='auto';}
  else{bar.style.maxWidth=Math.round(Math.min(q.left-18,310))+'px';const w=bar.offsetWidth,h=bar.offsetHeight;bar.style.left=Math.max(8,Math.round(q.left-8-w))+'px';
    bar.style.top=Math.max(8,Math.min(innerHeight-h-8,Math.round(q.bottom-h)))+'px';bar.style.bottom='auto';}}
// opened any other way (E, the full list): its usual place
if(typeof emoteBar==='function'){const _ebPQ=emoteBar;emoteBar=function(show){const r=_ebPQ.apply(this,arguments);const bar=document.getElementById('emoteBar');
  if(bar&&!PQE.mine&&bar.classList.contains('byEmoR')){bar.classList.remove('byEmoR');bar.style.left=bar.style.top=bar.style.bottom=bar.style.maxWidth='';}PQE.mine=false;return r;};}
setInterval(()=>{try{pqEmoPlace();}catch(e){}},300);addEventListener('resize',()=>setTimeout(()=>{try{pqEmoPlace();pqBarPlace();}catch(e){}},200));

// ---- full screen: offered when you join, not in the menu ----
const PQ_NOASK='sigil.fullNoAsk';
function pqFullAsk(){try{if(localStorage.getItem(PQ_NOASK))return;}catch(e){}
  const touch=document.body.classList.contains('touchui')||'ontouchstart' in window;
  if(!touch||!running||typeof isFull!=='function'||isFull()||inStandalone())return;
  let el=document.getElementById('fullAsk');
  if(!el){el=document.createElement('div');el.id='fullAsk';el.setAttribute('role','dialog');document.body.appendChild(el);
    el.addEventListener('click',ev=>{const b=ev.target.closest('[data-fa]');if(!b)return;ev.stopPropagation();const k=b.dataset.fa;el.classList.remove('show');
      if(k==='go')toggleFull();else if(k==='never')try{localStorage.setItem(PQ_NOASK,'1');}catch(e){}});}
  const ios=isIOS(),th=PQ_TH();
  el.setAttribute('aria-label',th?'เล่นแบบเต็มจอ':'Play full screen');
  el.innerHTML=`<div class="fai">⛶</div><div class="fat"><b>${th?'เล่นแบบเต็มจอไหม?':'Play full screen?'}</b><span>${ios?(th?'เพิ่มเกมลงหน้าจอโฮม แล้วเปิดจากไอคอน จะได้พื้นที่เล่นเต็มจอ':'Add the game to your Home Screen and open it from the icon for the whole screen.'):(th?'ซ่อนแถบเบราว์เซอร์ ได้พื้นที่เล่นมากขึ้น':'Hide the browser bar for more room to play.')}</span>`+
    `<a href="#" data-fa="never">${th?'ไม่ต้องถามอีก':"Don't ask again"}</a></div>`+
    `<div class="fab"><button type="button" class="btn primary" data-fa="go">${ios?(th?'วิธีทำ':'Show me'):(th?'เต็มจอ':'Full screen')}</button><button type="button" class="btn" data-fa="no">${th?'ไว้ก่อน':'Not now'}</button></div>`;
  el.classList.add('show');clearTimeout(pqFullAsk.t);pqFullAsk.t=setTimeout(()=>el.classList.remove('show'),15000);}
// (v2.3.307, user request) not in a new player's first minutes: it waits until the first steps are done (or Lv 5)
const pqNewbie=()=>P&&P.lv<5&&P.tut!=='done';
{const _swPQ=startWith;startWith=function(){const r=_swPQ.apply(this,arguments);
  clearInterval(pqFullAsk.w);if(pqNewbie())pqFullAsk.w=setInterval(()=>{try{if(!running||!P||pqNewbie())return;clearInterval(pqFullAsk.w);setTimeout(()=>{try{pqFullAsk();}catch(e){}},4000);}catch(e){}},2000);
  else setTimeout(()=>{try{pqFullAsk();}catch(e){}},2500);return r;};}
document.addEventListener('fullscreenchange',()=>{const el=document.getElementById('fullAsk');if(el&&isFull())el.classList.remove('show');});

(()=>{const st=document.createElement('style');st.textContent=`
/* the Full screen button is no longer in the phone menu */
body.touchui #mFull{display:none!important}
/* 😊 on the right: a round button like Ride */
#emoR{position:fixed;z-index:31;padding:0;border-radius:50%;display:grid;place-items:center;line-height:1;cursor:pointer;
  background:radial-gradient(circle at 35% 28%,#2c3546,#0e121a 70%);border:2px solid #9c7a3e;box-shadow:0 0 0 1px #000,0 4px 10px rgba(0,0,0,.5);transition:opacity .45s ease}
#emoR[hidden]{display:none}#emoR:active{transform:scale(.94);filter:brightness(1.25)}
/* the full screen card */
/* upright: in the open sky under the top bar, clear of the skill buttons and the joystick */
#fullAsk{position:fixed;left:50%;top:30%;z-index:60;width:min(380px,calc(100vw - 32px));box-sizing:border-box;
  display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center;padding:12px 14px;border-radius:16px;border:1px solid rgba(240,192,96,.5);
  background:linear-gradient(180deg,rgba(40,32,14,.97),rgba(20,16,8,.97));box-shadow:0 10px 30px rgba(0,0,0,.55),0 0 18px rgba(255,190,70,.2);color:#f4ead6;
  transform:translate(-50%,-12px);opacity:0;visibility:hidden;transition:transform .3s cubic-bezier(.2,1.2,.4,1),opacity .2s,visibility .3s}
#fullAsk.show{transform:translate(-50%,0);opacity:1;visibility:visible}
#fullAsk .fai{grid-row:1/3;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:24px;color:#ffd77a;background:rgba(255,215,122,.12);border:1px solid rgba(255,215,122,.35)}
#fullAsk .fat{display:flex;flex-direction:column;gap:2px;font-size:12.5px;line-height:1.35}#fullAsk .fat b{font-size:15px;color:#ffd77a}
#fullAsk .fat a{color:#a89c80;font-size:11.5px;text-decoration:underline;align-self:flex-start;margin-top:2px}
#fullAsk .fab{grid-column:1/-1;display:flex;gap:8px;justify-content:flex-end}#fullAsk .fab .btn{min-height:36px;padding:4px 16px!important}
@media (orientation:landscape) and (max-height:520px){#fullAsk{top:auto;bottom:max(8px,env(safe-area-inset-bottom));width:min(340px,calc(100vw - 32px));padding:9px 12px;gap:4px 10px}#fullAsk .fab .btn{min-height:32px}}`;
  document.head.appendChild(st);})();
// (v2.3.301, user request) upright phones: the status box, map box and online badge are as see-through as sideways
// (css/style.css sideways rules: .42 and .6); a soft shadow under the letters keeps them easy to read over the world
{const st=document.createElement('style');st.textContent=`@media (orientation:portrait){
  body.touchui #hud,body.touchui #minibox{background:rgba(14,18,26,.42)!important;border-color:rgba(255,255,255,.06)!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  body.touchui #onlineBadge{background:rgba(14,18,26,.6)!important}
  body.touchui #hud,body.touchui #minibox,body.touchui #onlineBadge{text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 1px rgba(0,0,0,.95)}}`;document.head.appendChild(st);}
// (v2.3.306, user request) the goal/quest chip under the status box and the auto-hunt summary card are as see-through too
// (v2.3.308, user request) and the guild war chip and the guild invitation
{const st=document.createElement('style');const C='background:rgba(14,18,26,.42)!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 1px rgba(0,0,0,.95)';
  st.textContent=`@media (orientation:portrait){body.touchui #goalChip{${C}}}body.touchui #huntCard{${C}}
    body.touchui #gwBar,body.touchui #ginvite,body.touchui #gwBar.gwMini{${C}}`;document.head.appendChild(st);}
