"use strict";
/* ================= a clearer menu on phones (v2.3.289, user request) =================
   The phone menu was one flat grid of 18 buttons on a see-through box: the round buttons and the hotbar showed through
   it, icons were a mix of plain symbols and colour pictures, and two labels stayed in English. Now, on phones:
     - a solid panel with a title and a ✕, and the round buttons and hotbar step out of the way while it is open;
     - the buttons sit in four labelled groups: Character, Adventure, Friends & chat, More;
     - every button has a colour picture icon; Exit is set apart in red.
   Computers keep the dock bar as it was: the buttons go back in their old order when the screen stops being a phone.
   Loaded last, after every file that adds a menu button (Today, Ranks, Friends, Ride, Photo, Room, Admin). */
const MS_TH=()=>typeof LANG!=='undefined'&&LANG==='th';
const MS_GROUPS=[
  {k:'char',en:'Character',th:'ตัวละคร',ids:['status','skills','equip','items','mPet']},
  {k:'adv',en:'Adventure',th:'ผจญภัย',ids:['mToday','quests','worldmap','mRanks','mBook']},
  // (v2.3.291) Ride too: the round Ride button is always on screen
  // (v2.3.290) Emotes moved beside 💬 and Full screen to a card when you join (js/phonequick.js): Photo joins this
  // group, so every group is one row of four
  {k:'soc',en:'Friends & chat',th:'เพื่อนและแชท',ids:['mFriends','guild','mRoom','mShot','emote']},
  {k:'more',en:'More',th:'อื่น ๆ',ids:['mAch','mRide','mSound','settings','adminBtn','mExit','mFull']}];
const MS_ICON={mPet:'🐾',status:'📊',skills:'✨',equip:'🛡️',items:'🎒',mToday:'☀️',quests:'📜',worldmap:'🗺️',mRanks:'🏆',mBook:'📖',mFriends:'👥',guild:'🏰',mRoom:'💬',
  emote:'😊',mAch:'🏅',mRide:'🐾',mShot:'📷',mSound:'🔊',mFull:'⛶',settings:'⚙️',adminBtn:'🛠️',mExit:'🚪'};
// (v2.3.295, user request) Achievements & titles: a menu button instead of a button in the Stats window
(()=>{const m=document.getElementById('menu');if(!m||document.getElementById('mAch')||typeof ACH==='undefined')return;const th=typeof LANG!=='undefined'&&LANG==='th';
  const b=document.createElement('button');b.className='dk';b.id='mAch';b.type='button';b.title=th?'ความสำเร็จและฉายา':'Achievements & titles';
  b.innerHTML=`<i>★</i><span>${th?'ความสำเร็จ':'Achievements'}</span>`;b.addEventListener('click',()=>{if(typeof sfx==='function')sfx('click');togglePanel('ach');});
  const set=document.querySelector('#menu .dk[data-open="settings"]');if(set)m.insertBefore(b,set);else m.appendChild(b);})();
const msKey=b=>b.dataset.open||b.id;
const MS={orig:null,groups:null,head:null,on:null};
function msBuild(){const menu=document.getElementById('menu'),dock=document.getElementById('dock');if(!menu||!dock)return false;
  if(!MS.head){const h=MS.head=document.createElement('div');h.id='menuHead';
    h.innerHTML=`<b>${MS_TH()?'เมนู':'Menu'}</b><button type="button" id="menuX" aria-label="${MS_TH()?'ปิดเมนู':'Close the menu'}">✕</button>`;
    dock.insertBefore(h,dock.firstChild);
    h.querySelector('#menuX').addEventListener('click',ev=>{ev.stopPropagation();dock.classList.remove('open');});}
  if(!MS.groups)MS.groups=MS_GROUPS.map(g=>{const d=document.createElement('div');d.className='mgrp mg-'+g.k;
    d.innerHTML=`<div class="mgh">${MS_TH()?g.th:g.en}</div><div class="mgb"></div>`;return d;});
  for(const b of menu.querySelectorAll('.dk')){const i=b.querySelector('i'),em=MS_ICON[msKey(b)];if(i&&em&&!i.dataset.em)i.dataset.em=em;}
  return true;}
// phones: into the groups; computers: back in the old order
function msArrange(){const touch=document.body.classList.contains('touchui');if(MS.on===touch)return;if(!msBuild())return;const menu=document.getElementById('menu');
  if(touch){if(!MS.orig)MS.orig=[...menu.children];const left=[...menu.querySelectorAll(':scope>.dk')];
    MS_GROUPS.forEach((g,n)=>{const box=MS.groups[n].querySelector('.mgb');for(const id of g.ids){const b=left.find(x=>msKey(x)===id);if(b){box.appendChild(b);left.splice(left.indexOf(b),1);}}});
    const more=MS.groups[3].querySelector('.mgb'),exit=more.querySelector('#mExit');for(const b of left)more.insertBefore(b,exit);
    for(const d of MS.groups)menu.appendChild(d);}
  else if(MS.orig){for(const b of MS.orig)menu.appendChild(b);for(const d of MS.groups)d.remove();}
  MS.on=touch;}
// a button added later (a late file, the admin button) joins More on phones
function msLate(){if(!MS.on)return;const menu=document.getElementById('menu'),more=MS.groups&&MS.groups[3].querySelector('.mgb');if(!menu||!more)return;
  for(const b of menu.querySelectorAll(':scope>.dk')){const i=b.querySelector('i'),em=MS_ICON[msKey(b)];if(i&&em)i.dataset.em=em;
    if(MS.orig&&!MS.orig.includes(b))MS.orig.splice(MS.orig.length-1,0,b);more.insertBefore(b,more.querySelector('#mExit'));}}
// while it is open the round buttons and the hotbar step aside
function msOpenState(){const d=document.getElementById('dock');document.body.classList.toggle('menuOpen',!!(d&&d.classList.contains('open')&&document.body.classList.contains('touchui')));}
(()=>{try{msArrange();}catch(e){}
  new MutationObserver(()=>{try{msArrange();msOpenState();}catch(e){}}).observe(document.body,{attributes:true,attributeFilter:['class']});
  const d=document.getElementById('dock');if(d)new MutationObserver(()=>{try{msOpenState();}catch(e){}}).observe(d,{attributes:true,attributeFilter:['class']});
  const m=document.getElementById('menu');if(m)new MutationObserver(()=>{try{msLate();}catch(e){}}).observe(m,{childList:true});})();
if(typeof TH!=='undefined')Object.assign(TH,{'Friends':'เพื่อน','Exit':'ออก'});

(()=>{const st=document.createElement('style');st.textContent=`
#menuHead,.mgrp .mgh{display:none}
body.touchui #dock{flex-direction:column;align-items:stretch;gap:10px;padding:10px 12px 12px;border-radius:20px;border:1px solid rgba(240,192,96,.35);
  background:linear-gradient(180deg,rgba(29,36,51,.94),rgba(18,23,34,.94))!important;box-shadow:0 -6px 30px rgba(0,0,0,.55);max-height:calc(100vh - 120px);max-height:calc(100dvh - 120px);overflow-y:auto;z-index:30}
body.touchui #menuHead{display:flex;align-items:center;justify-content:space-between;padding:0 2px}
body.touchui #menuHead b{font-family:var(--display);font-size:18px;color:#ffd77a;letter-spacing:.04em}
body.touchui #menuX{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e8e0cc;font-size:16px;display:flex;align-items:center;justify-content:center}
body.touchui #menu{display:flex;flex-direction:column;gap:10px;width:100%}
body.touchui .mgrp .mgh{display:block;font-family:Inter,var(--ui);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#c8b27a;margin:0 0 5px 3px}
body.touchui .mgrp .mgb{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
/* (v2.3.814, owner request) the pet, used least, closes its group */
body.touchui .mgrp .dk#mPet{order:30!important}
body.touchui .mgrp .dk{height:62px;gap:3px;border-radius:14px;background:rgba(255,255,255,.06)!important;border:1px solid rgba(255,255,255,.12)!important;text-shadow:none!important}
body.touchui .mgrp .dk:active{transform:scale(.96);background:rgba(255,215,122,.14)}
body.touchui #dock .mgrp .dk i{font-size:0!important;line-height:1}
body.touchui .mgrp .dk i::before{content:attr(data-em);font-size:23px;line-height:1;font-style:normal}
body.touchui .mgrp .dk span{font-size:11.5px;color:#ece4d0;font-weight:600}
body.touchui .mgrp .dk#mExit{background:rgba(201,67,59,.16);border-color:rgba(230,110,100,.4)}body.touchui .mgrp .dk#mExit span{color:#ffb8ae}
body.touchui #menu .dk[data-open="emote"],body.touchui #menu #mFull,body.touchui #menu #mRide{display:none!important}
body.touchui.menuOpen #actions>*:not(#menuBtn),body.touchui.menuOpen #hotbar,body.touchui.menuOpen #quick{visibility:hidden}
/* sideways phones: top right under the round buttons (js/rideright.js), the four groups two by two */
@media (orientation:landscape) and (max-height:520px){
  body.touchui #dock{max-height:calc(100vh - var(--dockTop,92px) - 8px)!important;max-height:calc(100dvh - var(--dockTop,92px) - 8px)!important;gap:6px;padding:8px 10px 10px!important}
  body.touchui #menuHead b{font-size:15px}body.touchui #menuX{width:28px;height:28px;font-size:13px}
  body.touchui #dock #menu{display:grid!important;grid-template-columns:auto auto!important;gap:6px 14px!important;align-items:start;width:auto!important}
  body.touchui .mgrp .mgh{font-size:10px;margin-bottom:3px}
  body.touchui .mgrp .mgb{grid-template-columns:repeat(4,60px);gap:5px}
  body.touchui #dock .mgrp .dk{height:48px!important}body.touchui .mgrp .dk i::before{font-size:18px}body.touchui .mgrp .dk span{font-size:10px}}`;
  document.head.appendChild(st);})();
