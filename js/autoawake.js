"use strict";
/* ================= auto-hunt asks "Still there?" (v2.3.178) =================
   Auto-hunt is there to skip a boring stretch, not to farm all night with nobody at the screen. After 30 minutes of
   auto-hunt with no tap, click or key, a small card asks "Still there?". Tap it (or anything) and auto-hunt goes on;
   if nobody answers within 2 minutes, auto-hunt stops and says why. Real time is used, so a sleeping tab counts too. */
const AHQ={last:Date.now(),ask:0,el:null,IDLE:30*60e3,GRACE:120e3};
const awkTouch=()=>{AHQ.last=Date.now();if(AHQ.ask)awkHide();};
for(const ev of ['pointerdown','keydown','wheel','touchstart'])addEventListener(ev,awkTouch,{capture:true,passive:true});
function awkHide(){AHQ.ask=0;if(AHQ.el)AHQ.el.hidden=true;}
function awkShow(){AHQ.ask=Date.now();
  if(!AHQ.el){const d=document.createElement('div');d.id='awkCard';d.className='frame';d.setAttribute('role','alertdialog');
    d.innerHTML=`<b class="awkT"></b><span class="awkS"></span><button type="button" class="btn primary awkB"></button>`;
    document.body.appendChild(d);AHQ.el=d;d.querySelector('.awkB').addEventListener('click',awkTouch);
    const st=document.createElement('style');st.textContent=`#awkCard{position:fixed;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 92px);transform:translateX(-50%);z-index:30;
      display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;padding:10px 14px;max-width:calc(100vw - 32px);width:max-content}
      #awkCard[hidden]{display:none}#awkCard .awkS{font-variant-numeric:tabular-nums;opacity:.85}`;document.head.appendChild(st);}
  const th=typeof LANG!=='undefined'&&LANG==='th';
  AHQ.el.querySelector('.awkT').textContent=th?'ยังอยู่ไหม?':'Still there?';
  AHQ.el.querySelector('.awkB').textContent=th?'ยังอยู่':"I'm here";
  AHQ.el.hidden=false;sfx('ping');awkTick();}
function awkTick(){if(!AHQ.ask||!AHQ.el)return;const left=Math.max(0,Math.ceil((AHQ.GRACE-(Date.now()-AHQ.ask))/1000)),th=typeof LANG!=='undefined'&&LANG==='th';
  const t=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
  AHQ.el.querySelector('.awkS').textContent=th?`ล่าอัตโนมัติจะหยุดใน ${t}`:`Auto-hunt stops in ${t}`;}
function awkStop(){awkHide();if(!P)return;P.auto=false;const b=document.getElementById('autoBtn');if(b)b.classList.remove('on');
  addLog('Auto-hunt stopped: nobody answered "Still there?". Tap Auto to start again.','l-bad');}
{const _upAW=update;update=function(dt){const r=_upAW.apply(this,arguments);try{
  if(!P||!P.auto){if(AHQ.ask)awkHide();AHQ.last=Date.now();return r;} // the 30 minutes count from when auto-hunt starts
  if(!running)return r;
  const t=Date.now();
  if(!AHQ.ask){if(t-AHQ.last>=AHQ.IDLE)awkShow();}
  else if(t-AHQ.ask>=AHQ.GRACE)awkStop();else awkTick();}catch(e){}return r;};}
if(typeof TH!=='undefined'){TH['Auto-hunt stopped: nobody answered "Still there?". Tap Auto to start again.']='ล่าอัตโนมัติหยุดแล้ว: ไม่มีใครตอบว่า "ยังอยู่ไหม?" แตะ Auto เพื่อเริ่มใหม่';}
