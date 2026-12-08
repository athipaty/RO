"use strict";
/* ================= what a hotbar button does (v2.3.135, user request) =================
   The bar stays as small as it was. To read a button:
     - phone: hold it for a moment; a small card pops up above it and letting go does not cast the skill
       (dragging to aim an area skill still works as before)
     - mouse: rest the pointer on it
   The card shows the name, the kind (Single target, Area, Heal, Buff...), SP, cooldown, the level it casts at and
   what it does at that level. For an item: its name, how many you carry and what it does.
   (v2.3.137, user request) Held on a phone, the card opens in the middle of the screen over a dark veil and stays
   until you tap outside it or its ✕. The mouse card stays small, next to the button. */
const HINFO={t:null,el:null,shown:false,big:false,swallow:0,x0:0,y0:0,pid:null,hov:null};
const hiSel='#hotbar .slot, #hotrows .slot, #panel .hbp[data-bar], #panel .hbs[data-arg]'; // (v2.3.136) the hotbar editor too
// what a button holds: a bar button carries it, an editor button names it (s:id / i:id) or its slot number
function hiSlot(el){if(!el)return null;if(el._slot)return el._slot;const k=el.dataset.bar;if(k){const [a,id]=k.split(':');return a==='s'?{skill:id}:{item:id};}
  if(el.classList.contains('hbs')){const i=+el.dataset.arg;let e=null;try{e=(typeof editRow!=='undefined'&&editRow&&typeof rowGet==='function')?rowGet(editRow)[i]:getBar()[i];}catch(err){}
    return e?(e.s?{skill:e.s}:{item:e.i}):null;}return null;}
const hiTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function hiCard(){let c=document.getElementById('hotInfo');if(!c){c=document.createElement('div');c.id='hotInfo';c.hidden=true;c.setAttribute('role','tooltip');document.body.appendChild(c);}return c;}
function hiHtml(s){if(!s)return '';const th=hiTh();
  if(s.skill){const sk=SKILLS[s.skill];if(!sk)return '';const have=P&&P.skills?P.skills[s.skill]||0:0,lv=have?(typeof castLv==='function'?castLv(s.skill)||have:have):1;
    let d='';try{d=sk.desc(lv);}catch(e){}
    const t=typeof skType==='function'?skType(s.skill):null,sp=typeof sk.sp==='function'?sk.sp(lv):sk.sp,cd=+sk.cd||0;
    const bits=[];if(sp)bits.push(`${sp} SP`);if(cd)bits.push(`${th?'คูลดาวน์':'Cooldown'} ${cd}s`);if(sk.range&&sk.range>=100)bits.push(`${th?'ระยะ':'Reach'} ${Math.round(sk.range)}`);
    return `<div class="hih"><img src="${typeof skillIconURL==='function'?skillIconURL(s.skill):''}" alt=""><div><b>${esc(sk.name)}</b><span>${have?`Lv ${lv}${lv<have?` / ${have}`:''}`:(th?'ยังไม่ได้เรียน':'Not learned yet')}${t?` · <i class="hbk k-${t.k}">${t.t}</i>`:''}</span></div></div>`+
      (bits.length?`<div class="hib">${bits.join(' · ')}</div>`:'')+`<div class="hid">${esc(d)}</div>`;}
  if(s.item){const it=ITEMS[s.item];if(!it)return '';const e=typeof invFind==='function'?invFind(s.item):null,n=e?e.n:0;
    return `<div class="hih"><img src="${typeof itemIconURL==='function'?itemIconURL(s.item):''}" alt=""><div><b>${esc(it.name)}</b><span>${th?'มี':'You carry'} ${n}</span></div></div>`+(it.desc?`<div class="hid">${esc(it.desc)}</div>`:'');}
  return '';}
function hiBg(){let b=document.getElementById('hotInfoBg');if(!b){b=document.createElement('div');b.id='hotInfoBg';b.hidden=true;
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
    if(HINFO.swallow&&performance.now()-HINFO.swallow<800){HINFO.swallow=0;return;} // the finger that opened it lifting is not a tap outside
    hiHide();});document.body.appendChild(b);}return b;}
function hiShow(el,big){const s=hiSlot(el),h=hiHtml(s);if(!h)return false;const c=hiCard(),th=hiTh();
  c.innerHTML=h+(big?`<button type="button" class="hix" aria-label="${th?'ปิด':'Close'}">✕</button>`:'');c.classList.toggle('big',!!big);c.setAttribute('role',big?'dialog':'tooltip');
  c.hidden=false;HINFO.shown=true;HINFO.big=!!big;HINFO.el=el;hiBg().hidden=!big;
  if(big){const x=c.querySelector('.hix');x.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();hiHide();});c.style.left=c.style.top='';return true;}
  const r=el.getBoundingClientRect(),cw=c.offsetWidth,ch=c.offsetHeight,m=8;
  let x=r.left+r.width/2-cw/2;x=Math.max(m,Math.min(innerWidth-cw-m,x));
  let y=r.top-ch-10;if(y<m)y=Math.min(innerHeight-ch-m,r.bottom+10);
  c.style.left=Math.round(x)+'px';c.style.top=Math.round(y)+'px';return true;}
function hiHide(){clearTimeout(HINFO.t);HINFO.t=null;const c=document.getElementById('hotInfo');if(c)c.hidden=true;const b=document.getElementById('hotInfoBg');if(b)b.hidden=true;HINFO.shown=false;HINFO.big=false;HINFO.el=null;HINFO.swallow=0;}
// never a veil without its card
setInterval(()=>{const c=document.getElementById('hotInfo'),b=document.getElementById('hotInfoBg');if(b&&!b.hidden&&(!c||c.hidden))hiHide();},300);
addEventListener('keydown',e=>{if(e.key==='Escape'&&HINFO.big){hiHide();e.stopImmediatePropagation();}},true);
// ---- phone: hold ----
document.addEventListener('pointerdown',ev=>{HINFO.swallow=0; // a new touch: the release of the last one is over
  if(HINFO.big){const t=ev.target;if(t.closest&&(t.closest('#hotInfo')||t.closest('#hotInfoBg')))return;hiHide();return;} // the open card waits for its ✕ or a tap on the veil
  if(ev.pointerType==='mouse')return;const el=ev.target.closest&&ev.target.closest(hiSel);
  if(HINFO.shown&&!el){hiHide();return;}if(!el||el.disabled||!hiSlot(el))return;hiHide();
  HINFO.x0=ev.clientX;HINFO.y0=ev.clientY;HINFO.pid=ev.pointerId;
  HINFO.t=setTimeout(()=>{HINFO.t=null;if(hiShow(el,true)){try{navigator.vibrate&&navigator.vibrate(12);}catch(e){}}},450);},true);
document.addEventListener('pointermove',ev=>{if(ev.pointerId!==HINFO.pid)return;if(Math.hypot(ev.clientX-HINFO.x0,ev.clientY-HINFO.y0)>12){if(!HINFO.big)hiHide();else clearTimeout(HINFO.t);HINFO.pid=null;}},true); // a drag is aiming, not reading
function hiUp(ev){if(ev.pointerId!==HINFO.pid)return;HINFO.pid=null;clearTimeout(HINFO.t);HINFO.t=null;
  if(HINFO.shown){HINFO.swallow=performance.now();if(!HINFO.big){const el=HINFO.el;setTimeout(()=>{if(HINFO.el===el)hiHide();},1800);}}}
document.addEventListener('pointerup',hiUp,true);document.addEventListener('pointercancel',hiUp,true);
// letting go after reading does not press the button
document.addEventListener('click',ev=>{if(!HINFO.swallow)return;if(performance.now()-HINFO.swallow>800){HINFO.swallow=0;return;}
  if(ev.target.closest&&ev.target.closest(hiSel)){ev.stopImmediatePropagation();ev.preventDefault();HINFO.swallow=0;}},true);
// ---- mouse: rest on it ----
document.addEventListener('mouseover',ev=>{if(typeof LAST_TOUCH!=='undefined'&&performance.now()-LAST_TOUCH<1500)return;const el=ev.target.closest&&ev.target.closest(hiSel);
  if(HINFO.big)return;if(el===HINFO.hov)return;HINFO.hov=el;hiHide();if(!el||el.disabled||!hiSlot(el))return;
  if(el.title){el.dataset.t=el.title;el.removeAttribute('title');} // our card replaces the plain browser tip
  HINFO.t=setTimeout(()=>{HINFO.t=null;if(HINFO.hov===el)hiShow(el);},350);},true);
document.addEventListener('mouseleave',()=>{HINFO.hov=null;if(!HINFO.big)hiHide();});
document.addEventListener('mouseout',ev=>{if(!HINFO.hov)return;const to=ev.relatedTarget;if(to&&HINFO.hov.contains(to))return;if(ev.target.closest&&ev.target.closest(hiSel)===HINFO.hov){HINFO.hov=null;if(!HINFO.big)hiHide();}},true);
// a press, a rebuilt bar or a redrawn window puts it away
{const _rpHI=refreshPanel;refreshPanel=function(){const r=_rpHI.apply(this,arguments);if(HINFO.el&&!HINFO.big&&!document.body.contains(HINFO.el))hiHide();return r;};}
{const _rhHI=rebuildHotbar;rebuildHotbar=function(){const r=_rhHI.apply(this,arguments);if(HINFO.el&&!HINFO.big&&!document.body.contains(HINFO.el))hiHide();return r;};}
if(typeof TH!=='undefined')Object.assign(TH,{'Not learned yet':'ยังไม่ได้เรียน','Cooldown':'คูลดาวน์','Reach':'ระยะ','You carry':'มี',
  'Pick a slot, then tap a skill or an item to put it there. Something already on the bar swaps places. Hold any skill or item here or on the bar (or rest the mouse on it) to see what it does.':'เลือกช่อง แล้วแตะสกิลหรือไอเทมเพื่อใส่ ของที่อยู่บนแถบแล้วจะสลับที่กัน กดค้างที่สกิลหรือไอเทมตรงนี้หรือบนแถบ (หรือวางเมาส์ไว้) เพื่อดูว่าทำอะไร',
  'Hold a button on the bar (or rest the mouse on it) to see what it does.':'กดค้างที่ปุ่มบนแถบ (หรือวางเมาส์ไว้) เพื่อดูว่าทำอะไร'});
(()=>{const st=document.createElement('style');st.textContent=`
#hotInfo{position:fixed;z-index:80;max-width:min(280px,calc(100vw - 16px));padding:9px 11px;border-radius:12px;pointer-events:none;
  background:rgba(16,20,34,.96);border:1px solid rgba(232,194,90,.45);box-shadow:0 6px 20px rgba(0,0,0,.5);color:#f1ead8;font-size:13px;line-height:1.35}
#hotInfo[hidden]{display:none}
#hotInfo .hih{display:flex;gap:8px;align-items:center;margin-bottom:5px}#hotInfo .hih img{width:30px;height:30px;flex:0 0 30px}
#hotInfo .hih b{display:block;font-size:14px;color:#ffe08a}#hotInfo .hih span{font-size:12px;opacity:.85}
#hotInfoBg{position:fixed;inset:0;z-index:90;background:rgba(4,6,14,.62);backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px)}#hotInfoBg[hidden]{display:none}
#hotInfo.big{z-index:91;left:50%;top:50%;transform:translate(-50%,-50%);width:min(330px,calc(100vw - 32px));max-width:none;padding:16px 18px 18px;border-radius:16px;
  pointer-events:auto;font-size:14.5px;border-color:rgba(232,194,90,.7);box-shadow:0 12px 40px rgba(0,0,0,.6)}
#hotInfo.big .hih{gap:12px;margin:0 34px 10px 0}#hotInfo.big .hih img{width:46px;height:46px;flex-basis:46px}#hotInfo.big .hih b{font-size:17px}#hotInfo.big .hih span{font-size:13px}
#hotInfo.big .hib{font-size:13.5px;margin-bottom:8px}#hotInfo.big .hid{font-size:14.5px;line-height:1.45}
#hotInfo .hix{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:1px solid rgba(232,194,90,.55);background:rgba(255,255,255,.06);
  color:#f1ead8;font-size:16px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
#hotInfo .hih i{font-style:normal}#hotInfo .hib{font-size:12px;color:#9fd0ff;margin-bottom:4px}#hotInfo .hid{font-size:12.5px;opacity:.95}`;document.head.appendChild(st);})();
