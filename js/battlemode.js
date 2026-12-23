"use strict";
/* ================= battle mode: all three skill rows on the letter keys (v2.3.687, user request) =================
   Like the battle mode of classic MMOs. /bm (or /battlemode, or Settings > Battle mode) turns it on and off:
     top row     Q W E R T Y U I
     middle row  A S D F G H J K
     main row    Z X C V B N M ,        (the rows sit on the screen as they sit on the keyboard)
   Turning it on shows all three rows. The old keys (1-8, Alt+1-8, F1-F8) keep working. While it is on those letters
   do nothing else: walk with the mouse or the arrow keys, 9 is the ultimate (Q) and 0 is auto-hunt (Z). Chat and other
   text boxes are untouched. Computers only, remembered in this browser.
   Loaded after js/keylayout.js (a Thai keyboard works too) and before js/keybinds.js (remapped letters give way). */
const BM_SAVE='embervale.battlemode',BM_KEYS=['zxcvbnm,','asdfghjk','qwertyui']; // by row: 0 is the main bar
const BTL={on:false,hint:-1e9};try{BTL.on=localStorage.getItem(BM_SAVE)==='1';}catch(e){}
const bmT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const bmOn=()=>BTL.on&&!document.body.classList.contains('touchui');
function bmSet(on){BTL.on=!!on;try{localStorage.setItem(BM_SAVE,on?'1':'0');}catch(e){}
  for(const k in keys)keys[k]=false; // a walking key held right now must not stay down
  if(P){if(on)P.hbRows=2;const hb=document.getElementById('hotbar');if(hb)hb._sig='';rebuildHotbar();buildRows(true);save();
    addLog(on?bmT('Battle mode on: Q–I, A–K and Z–, press the three skill rows. Walk with the mouse or arrow keys, 9 is the ultimate, 0 is auto-hunt. /bm or = turns it off, - hides the extra rows.',
        'เปิดโหมดต่อสู้: Q–I, A–K และ Z–, กดสกิลทั้งสามแถว เดินด้วยเมาส์หรือปุ่มลูกศร 9 ท่าไม้ตาย 0 ล่าอัตโนมัติ กด = หรือพิมพ์ /bm เพื่อปิด กด - ซ่อนแถวเสริม')
      :bmT('Battle mode off: the letter keys walk and open windows again.','ปิดโหมดต่อสู้: ปุ่มตัวอักษรกลับมาใช้เดินและเปิดหน้าต่างตามเดิม'),'l-good');}
  bmLabels();}
// the letters on the slots, and no letter on menu buttons whose key now presses a skill
function bmLabels(){const on=bmOn();document.body.classList.toggle('bmode',on);if(!on)return;
  const put=(row,r)=>row.forEach((k,i)=>{const c=BM_KEYS[r][i];if(c&&k.textContent!==c.toUpperCase())k.textContent=c.toUpperCase();});
  put(document.querySelectorAll('#hotbar .slot:not(.edit) .k'),0);
  for(const row of document.querySelectorAll('#hotrows .hrow')){const s=row.querySelector('.slot'),r=s?+s.dataset.r:0;if(!r)continue;put(row.querySelectorAll('.slot .k'),r);
    const tag=row.querySelector('.dprk'),t=r===1?'A – K':'Q – I';if(tag&&tag.textContent!==t)tag.textContent=t;}}
window.addEventListener('keydown',ev=>{if(!bmOn()||!running||!P||ev.ctrlKey||ev.metaKey||ev.altKey||klTyping(ev.target))return;
  if(typeof keyWait!=='undefined'&&keyWait)return; // Settings > Keys is waiting for a new key
  const k=ev.key==='<'?',':(ev.key||'').toLowerCase();if(k.length!==1)return;
  const eat=()=>{ev.preventDefault();ev.stopImmediatePropagation();};
  if(k==='9'){eat();if(!ev.repeat)ultFire();return;}
  if(k==='0'){eat();if(!ev.repeat)autoKeyToggle();return;}
  const r=BM_KEYS.findIndex(s=>s.includes(k));if(r<0)return;eat();const i=BM_KEYS[r].indexOf(k);
  if(!r)pressSlot(i);else if(hbRows()>=r)pressRow(r,i);
  else if(performance.now()-BTL.hint>5000){BTL.hint=performance.now();addLog(bmT('That skill row is hidden: press - to show it.','แถวสกิลนี้ซ่อนอยู่: กด - เพื่อแสดง'));}},true);
CMD_HELP.push(['/bm','battle mode: letter keys press the three skill rows']);
{const _ccBM=chatCommand;chatCommand=function(k,arg){if(k==='bm'||k==='battlemode'){
  if(document.body.classList.contains('touchui'))addLog(bmT('Battle mode is for computers with a keyboard.','โหมดต่อสู้ใช้ได้เฉพาะบนคอมที่มีคีย์บอร์ด'));else bmSet(!BTL.on);return true;}return _ccBM.apply(this,arguments);};}
// these come from files loaded later, so they are wrapped once every script has run
addEventListener('load',()=>{const wrap=f=>function(){const r=f.apply(this,arguments);try{bmLabels();}catch(e){}return r;};
  rebuildHotbar=wrap(rebuildHotbar);buildRows=wrap(buildRows);
  const _psBM=PANELS.settings;PANELS.settings=function(){const h=_psBM.apply(this,arguments);if(document.body.classList.contains('touchui'))return h;
    const row=`<div class="setlist" data-noi18n><div class="setrow"><div class="grow"><div class="nm">${bmT('Battle mode (/bm or the = key)','โหมดต่อสู้ (/bm หรือปุ่ม =)')}</div><div class="ds">${bmT('Q–I, A–K and Z–, press the three skill rows; walk with the mouse or arrow keys','Q–I, A–K และ Z–, กดสกิลสามแถว เดินด้วยเมาส์หรือปุ่มลูกศร')}</div></div>${toggle('setbm',BTL.on,bmT('Battle mode on or off','เปิดหรือปิดโหมดต่อสู้'))}</div></div>`;
    return h.includes('<h3>Keys</h3>')?h.replace('<h3>Keys</h3>',()=>row+'<h3>Keys</h3>'):h+row;};
  PANEL_ACTS.setbm=()=>{bmSet(!BTL.on);refreshPanel();};bmLabels();});
{const st=document.createElement('style');st.id='battleModeCss';
  st.textContent=[...BM_KEYS.join('')].filter(c=>c!==',').map(c=>`body.bmode #menu .dk[data-key="${c.toUpperCase()}"]::after`).join()+'{display:none!important}body.bmode #dpAuto::after{content:"0"!important}body.bmode:not(.touchui) :is(#hotbar,#hotrows) .slot:not(.edit) .k{color:#ffd77a!important;opacity:1!important;font-weight:800!important;font-size:12px!important;text-shadow:0 1px 2px #000,0 0 3px #000!important}';document.head.appendChild(st);}
