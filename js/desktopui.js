"use strict";
/* ================= desktop: a closer camera, a steady 60, and a tidier screen (v2.3.147, user request) =================
   Friends said the game felt slow and small on a computer. Phones are not touched by anything in this file (it checks
   body.touchui, which js/layout.js sets for touch screens and narrow windows).
   1. Camera: a computer screen showed about four times as much of the world as a phone, so heroes and monsters were
      tiny and every frame drew far more of them. The camera now comes closer on a big screen (Settings > Camera:
      Close / Normal / Wide; Wide is the old view). Bigger characters, easier clicks, and fewer things to draw.
   2. Frame rate: at most 60 a second (js/battery.js); a 144 Hz monitor no longer makes the game chase 144 and lower
      its resolution. Settings > Steady 60 frames turns the cap off.
   window.VZOOM is read by resize() in js/render.js and bsApply() in js/battlesmooth.js. */
const DESK={z:1};
const deskOn=()=>!document.body.classList.contains('touchui');
// how much of the world the camera shows at most, in world pixels [wide, high]. (v2.3.402, user request: a wide
// computer screen showed far more of the map than a phone, which is an unfair head start; now the width is held too,
// so a 1920x1080 or ultrawide window comes closer instead of seeing further. Wide is no longer unlimited.)
// (user request: desktop and phone should feel the same) Normal shows about 800x450, close to a phone in landscape
// (about 800-915 x 360-412); it was 860x580, which on a 16:9 screen showed about 25% more of the map than a phone
const DESK_CAM={close:[720,480],normal:[900,506],wide:[1000,680]};
// (v2.3.612, user request: "zoom out a bit" on desktop) Normal now shows about 900x506, about 12% more each way; phones unchanged
// (same request) tablets: a touch screen bigger than a phone (an iPad in landscape showed 1180x820, three times a
// phone's view, with heroes half the size) comes closer until it shows about a phone's worth of map (TAB_AREA);
// phones are never zoomed
const TAB_AREA=360000,TAB_MIN=450000;
// (v2.3.552) worked out from the screen's own size (less ~10% for the browser's bars), not the page's height: the address bar
// sliding in and out while walking changed the page's height, so the zoom kept changing (the hero grew and shrank,
// with a black flash from the resize). __tabArea: tests only.
function tabArea(){if(window.__tabArea)return window.__tabArea;const s=window.screen||{},a=(s.width||0)*(s.height||0)*.9,w=window.innerWidth||0,h=window.innerHeight||0;
  return a>0&&w*h>a*.6&&w*h<=a/.8?a:w*h;} // split screen (the page well under the screen), or a screen size that cannot be right: the page's own
function tabZoom(){const a=tabArea();if(window.__deskNoZoom||a<TAB_MIN)return 1;return Math.max(1,Math.min(3,Math.sqrt(a/TAB_AREA)));}
// (v2.3.553) a phone never zooms, whatever the page says: a touch screen whose short side is under 600 px (every phone,
// upright or sideways). The camera zoom was the only thing that could draw the world bigger while the buttons stayed the
// same (a player's Android phone by the Chapel)
const deskPhone=()=>{try{return matchMedia('(pointer: coarse)').matches&&Math.min(innerWidth||0,innerHeight||0)<600;}catch(e){return false;}};
function deskZoom(){if(window.__deskPhone!==undefined?window.__deskPhone:deskPhone())return 1;if(!deskOn())return tabZoom();if(window.__deskNoZoom)return 1; // __deskNoZoom: only the automated tests set it
  const t=DESK_CAM[SETS.camera||'normal']||DESK_CAM.normal;
  return Math.max(1,Math.min(3,Math.max((window.innerWidth||1280)/t[0],(window.innerHeight||800)/t[1])));}
function deskApplyZoom(){const z=+deskZoom().toFixed(3);if(Math.abs((window.VZOOM||1)-z)<.005)return;window.VZOOM=z;DESK.z=z;
  try{(DESK.log=DESK.log||[]).push(z+'@'+(innerWidth|0)+'x'+(innerHeight|0)+(document.body.classList.contains('touchui')?'t':'d'));if(DESK.log.length>4)DESK.log.shift();}catch(e){}
  // (v2.3.552) the canvas is resized at the start of the next drawing (render.js beforeDraw): no wiped frame on screen
  if(typeof beforeDraw==='function')beforeDraw(deskZoomNow);else deskZoomNow();}
function deskZoomNow(){
  try{resize();if(typeof bsApply==='function')bsApply();if(typeof LABELS!=='undefined')LABELS.clear();if(typeof CV_RECT!=='undefined')CV_RECT.r=null;}catch(e){}}
addEventListener('resize',()=>setTimeout(deskApplyZoom,0));
deskApplyZoom();setTimeout(deskApplyZoom,300);

/* ---- Settings: Camera and Frame rate (desktop only) ---- */
{const _setsD=PANELS.settings;PANELS.settings=function(){let h=_setsD.apply(this,arguments);if(!deskOn())return h;
  const rows=`<div class="setrow"><div class="grow"><div class="nm">Camera</div><div class="ds">How close the camera is on a computer screen. Closer: bigger heroes and monsters, and smoother</div></div>${seg('setcam',SETS.camera||'normal',[['close','Close'],['normal','Normal'],['wide','Wide']])}</div>`+
    `<div class="setrow"><div class="grow"><div class="nm">Steady 60 frames</div><div class="ds">At most 60 frames a second, which keeps fast monitors smooth and the computer cool. Off: your screen's full speed</div></div>${toggle('setfps60',SETS.fps60!==false,'Steady 60 frames on or off')}</div>`;
  const at=h.indexOf('<div class="setrow"><div class="grow"><div class="nm">Weather and seasons');
  return at<0?h:h.slice(0,at)+rows+h.slice(at);};}
PANEL_ACTS.setcam=v=>{SETS.camera=DESK_CAM[v]?v:'normal';saveSets();deskApplyZoom();refreshPanel();};
PANEL_ACTS.setfps60=()=>{SETS.fps60=SETS.fps60===false;saveSets();if(typeof PWR!=='undefined'){PWR.due=0;}refreshPanel();};
if(typeof TH!=='undefined')Object.assign(TH,{'Camera':'มุมกล้อง','How close the camera is on a computer screen. Closer: bigger heroes and monsters, and smoother':'ระยะกล้องบนจอคอมพิวเตอร์ ใกล้ขึ้น: ตัวละครและมอนสเตอร์ใหญ่ขึ้น และลื่นขึ้น',
  'Close':'ใกล้','Normal':'ปกติ','Wide':'กว้าง','Steady 60 frames':'60 เฟรมคงที่',
  "At most 60 frames a second, which keeps fast monitors smooth and the computer cool. Off: your screen's full speed":'ไม่เกิน 60 เฟรมต่อวินาที จอรีเฟรชสูงลื่นขึ้นและเครื่องไม่ร้อน ปิด: ใช้ความเร็วเต็มของจอ',
  'Steady 60 frames on or off':'เปิดหรือปิด 60 เฟรมคงที่'});

/* ---- 3. a clearer screen on a computer (all scoped to body:not(.touchui); phones never see it) ----
   - the Menu dock: each button shows its name and its key (from Settings > Keys), not just a symbol; on screens too
     narrow for the names next to the hotbar the symbols stay, with the name and key as a tooltip
   - the status box: a little wider, taller bars and readable numbers (10.5 px -> 12 px) */
const DESK_KEYS={status:'status',skills:'skills',items:'items',quests:'quests',guild:'guild',worldmap:'map',settings:'settings',emote:'emotes'};
function deskKeys(){if(typeof keyOf!=='function')return;
  for(const b of document.querySelectorAll('#menu .dk')){const sp=b.querySelector('span'),name=sp?sp.textContent.trim():'';if(!name)continue;
    const a=DESK_KEYS[b.dataset.open],k=a?keyName(keyOf(a)):b.dataset.open==='equip'?'Alt+Q':'';
    if(k)b.dataset.key=k;else delete b.dataset.key;
    // the quick tooltip (js/screen.js) follows a changed key
    if(k)b.dataset.tip=name+' ('+k+')';}}
setTimeout(deskKeys,0);setTimeout(deskKeys,1500);
if(typeof saveKeys==='function'){const _skD=saveKeys;saveKeys=function(){const r=_skD.apply(this,arguments);try{deskKeys();}catch(e){}return r;};}
{const st=document.createElement('style');st.id='deskCss';st.textContent=`
body:not(.touchui) #hud{width:252px}
body:not(.touchui) #hud .bar.hpb,body:not(.touchui) #hud .bar.spb{height:15px}
body:not(.touchui) #hud .bar.hpb span,body:not(.touchui) #hud .bar.spb span{font-size:11.5px;line-height:15px}
body:not(.touchui) #hud .lvrow .lbl,body:not(.touchui) #hud #gold,body:not(.touchui) #hud #weight,body:not(.touchui) #hud #lvT,body:not(.touchui) #hud #jlT{font-size:12px}
body:not(.touchui) #hud .bar.thin{height:5px}
body:not(.touchui) .dk[data-key]::after{content:attr(data-key);position:absolute;top:1px;right:3px;font:700 8.5px/1 var(--ui,system-ui,sans-serif);color:rgba(240,181,74,.85);pointer-events:none}
@media (min-width:1460px) and (min-height:640px){
  body:not(.touchui) #menu{grid-template-columns:repeat(7,54px);gap:4px}
  body:not(.touchui) #menu .dk{width:54px;height:46px;gap:3px}
  body:not(.touchui) #menu .dk i{font-size:15px}
  body:not(.touchui) #menu .dk span{display:block;font:600 10.5px/1 var(--ui,system-ui,sans-serif);color:var(--muted);white-space:nowrap;max-width:50px;overflow:hidden;text-overflow:ellipsis}
  body:not(.touchui) #menu .dk:hover span{color:var(--ink)}
  body:not(.touchui) #dockExtra .act{height:46px}
  body:not(.touchui) #dockExtra{grid-template-rows:repeat(2,46px)}}`;document.head.appendChild(st);}

/* ---- 4. see-through cards (v2.3.299, user request) ----
   The cards over the world (status box, minimap, goal chip, chat log, hotbar, menu dock, monster card, party, who is
   online) are lighter, so more of the world shows through. The words stay easy to read: a soft
   dark shadow sits under every letter, and a card under the mouse goes back to nearly solid. No backdrop blur:
   blurring what is behind a card every frame is slow on laptop graphics (see js/pixcheck.js and battery.js).
   Windows (#panel: Status, Items, shops and so on) stay solid, since they are for reading. Phones are not touched. */
{const st=document.createElement('style');st.id='deskGlassCss';const C='body:not(.touchui)',ids=['#hud','#minibox','#target','#partyBox','#whoList','#hotbar','#dock','#goalChip','#onlineBadge'];
  st.textContent=`
${ids.map(i=>C+' '+i).join(',')}{background:rgba(12,16,24,.52)!important;border-color:rgba(255,255,255,.12)!important;box-shadow:0 6px 18px rgba(0,0,0,.28)!important}
${C} #log{background:rgba(10,13,20,.4)!important}
${C} #log #logTabs{background:rgba(10,13,20,.35)!important}
${[...ids,'#log'].map(i=>C+' '+i).join(',')}{text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 1px rgba(0,0,0,.95)}
${['#minibox','#hotbar','#dock','#goalChip','#target','#partyBox','#whoList'].map(i=>C+' '+i+':hover').join(',')}{background:rgba(12,16,24,.84)!important}
${C} #log:hover{background:rgba(10,13,20,.8)!important}
${C} #hud,${C} #minibox,${C} #hotbar,${C} #dock,${C} #log,${C} #goalChip,${C} #target,${C} #partyBox{transition:background-color .2s}`;document.head.appendChild(st);}
