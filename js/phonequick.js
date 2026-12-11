"use strict";
/* ================= emotes one tap away, full screen offered at the start (v2.3.290, user request) =================
   Phones:
   - 😊 sits right beside 💬 on the chat strip (upright and sideways): one tap opens the emote bar, a second one closes
     it. The Emotes button in the menu stays.
   - The Full screen button leaves the menu. Instead, when you join the game on a phone that is not full screen, a
     small card offers it: "Full screen" (Android goes full screen; iPhone Safari, which cannot, shows how to add the
     game to the Home Screen) or "Not now". "Don't ask again" stops it for good; Settings still has the Full screen row,
     and turning the phone sideways still offers the quick button (js/fullscreen.js). */
const PQ_TH=()=>typeof LANG!=='undefined'&&LANG==='th';

// ---- 😊 beside 💬 ----
function pqEmoBtn(){const say=document.getElementById('logSay');if(!say||document.getElementById('logEmo'))return;
  const b=document.createElement('button');b.type='button';b.id='logEmo';b.className='btn small';b.dataset.open='emote';b.textContent='😊';
  b.setAttribute('aria-label',PQ_TH()?'อีโมต':'Emotes');b.title=PQ_TH()?'อีโมต':'Emotes';
  b.addEventListener('click',ev=>{ev.stopPropagation();ev.preventDefault();if(!P||!running)return;if(typeof sfx==='function')sfx('click');
    if(typeof emoteBar==='function')emoteBar();else togglePanel('emote');});
  // the chat strip opens the chat on a tap: this button must not
  b.addEventListener('pointerdown',ev=>ev.stopPropagation());
  say.insertAdjacentElement('afterend',b);}
setInterval(()=>{try{pqEmoBtn();}catch(e){}},1000);pqEmoBtn();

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
{const _swPQ=startWith;startWith=function(){const r=_swPQ.apply(this,arguments);setTimeout(()=>{try{pqFullAsk();}catch(e){}},2500);return r;};}
document.addEventListener('fullscreenchange',()=>{const el=document.getElementById('fullAsk');if(el&&isFull())el.classList.remove('show');});

(()=>{const st=document.createElement('style');st.textContent=`
/* the Full screen button is no longer in the phone menu */
body.touchui #mFull{display:none!important}
/* 😊 beside 💬: hidden on computers; on the folded upright strip it is round like 💬, and the strip makes room for it */
#logEmo{display:none}
body.touchui #logEmo{display:inline-flex;align-items:center;justify-content:center;flex:none;padding:0 7px!important;font-size:14px}
body.thumbq:not(.chatopen) #log #logTabs>#logEmo{display:inline-flex!important;width:36px;height:36px;padding:0!important;font-size:18px;border-radius:50%;margin-left:4px}
body.thumbq:not(.chatopen) #log{padding-left:90px!important;width:min(104px,calc(100vw - 286px))!important}
body.chatopen #logEmo{display:none!important}
/* the full screen card */
#fullAsk{position:fixed;left:50%;bottom:calc(max(12px,env(safe-area-inset-bottom)) + 12px);z-index:60;width:min(380px,calc(100vw - 32px));box-sizing:border-box;
  display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center;padding:12px 14px;border-radius:16px;border:1px solid rgba(240,192,96,.5);
  background:linear-gradient(180deg,rgba(40,32,14,.97),rgba(20,16,8,.97));box-shadow:0 10px 30px rgba(0,0,0,.55),0 0 18px rgba(255,190,70,.2);color:#f4ead6;
  transform:translate(-50%,140%);opacity:0;visibility:hidden;transition:transform .3s cubic-bezier(.2,1.2,.4,1),opacity .2s,visibility .3s}
#fullAsk.show{transform:translate(-50%,0);opacity:1;visibility:visible}
#fullAsk .fai{grid-row:1/3;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:24px;color:#ffd77a;background:rgba(255,215,122,.12);border:1px solid rgba(255,215,122,.35)}
#fullAsk .fat{display:flex;flex-direction:column;gap:2px;font-size:12.5px;line-height:1.35}#fullAsk .fat b{font-size:15px;color:#ffd77a}
#fullAsk .fat a{color:#a89c80;font-size:11.5px;text-decoration:underline;align-self:flex-start;margin-top:2px}
#fullAsk .fab{grid-column:1/-1;display:flex;gap:8px;justify-content:flex-end}#fullAsk .fab .btn{min-height:36px;padding:4px 16px!important}
@media (orientation:landscape) and (max-height:520px){#fullAsk{bottom:max(8px,env(safe-area-inset-bottom));padding:9px 12px;gap:4px 10px}#fullAsk .fab .btn{min-height:32px}}`;
  document.head.appendChild(st);})();
