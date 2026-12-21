"use strict";
/* ================= a key for auto-hunt on a computer (v2.3.616, user request: "a short key for auto mode on desktop") =================
   Z turns auto-hunt on or off (changeable in Settings > Keys, js/keybinds.js 'auto'; works with a Thai keyboard too,
   js/keylayout.js). On: it starts at once with the pick-up rule you chose last on the Auto card (and your Focus and
   Roam / Stay choices), so there is no card to click. Off: the same as tapping Auto. The Auto button's tooltip shows the key. */
function autoKeyToggle(){if(!P||!running||P.dead)return;const b=document.getElementById('autoBtn');if(!b)return;
  if(P.auto){b.click();return;} // the button turns it off (js/ui.js)
  const card=document.getElementById('autoPick');if(card&&!card.hidden){card.classList.remove('show');card.hidden=true;}
  P.auto=true;b.classList.add('on');sfx('click');
  const th=typeof LANG!=='undefined'&&LANG==='th';
  addLog(th?`เปิดล่าอัตโนมัติ (${keyName(keyOf('auto'))} เพื่อปิด) เก็บของ: ${P.autoLoot===false?'เฉพาะของมีค่า':'ทุกอย่าง'}`:
    `Auto-hunt on (${keyName(keyOf('auto'))} to stop). Picking up: ${P.autoLoot===false?'only valuable things':'everything'}.`,'l-good');}
window.addEventListener('keydown',ev=>{if(!running||!P||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey)return;
  const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
  if(ev.key.toLowerCase()!=='z')return; // the remapped key arrives here as z (js/keybinds.js)
  ev.preventDefault();autoKeyToggle();});
// the tooltip names the key
setInterval(()=>{const b=document.getElementById('autoBtn');if(!b||typeof keyOf!=='function')return;const k=keyName(keyOf('auto')),th=typeof LANG!=='undefined'&&LANG==='th';
  const t=th?`ล่าอัตโนมัติ (${k})`:`Auto-hunt (${k})`;if(b.title!==t){b.title=t;b.setAttribute('aria-label',th?`ล่าอัตโนมัติ เปิด/ปิด (${k})`:`Auto-hunt on or off (${k})`);}},1500);
if(typeof TH!=='undefined')Object.assign(TH,{'Auto-hunt on / off':'ล่าอัตโนมัติ เปิด / ปิด'});
