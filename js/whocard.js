"use strict";
/* ================= (v2.0.8) the "online" list as a proper card on upright phones =================
   Tapping "● N online · ch 1" used to drop a narrow see-through list under the badge, over the round buttons, the quest
   bar and the gift pill. On an upright phone it is now a full-width card with a solid background in the open area
   under the top-right buttons, above everything else, with a header and a ✕. A tap outside still closes it. */
{const st=document.createElement('style');st.textContent=`
body.thumbq #whoList:not([hidden]){position:fixed!important;top:calc(max(10px,env(safe-area-inset-top)) + 120px)!important;left:12px!important;right:12px!important;width:auto!important;
  transform:none!important;max-height:min(55vh,420px)!important;overflow-y:auto;z-index:30!important;background:#141a24!important;border:1px solid rgba(232,194,90,.45);
  border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.6);padding:0 12px 10px!important}
body.thumbq #whoList .whohead{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 -12px 6px;padding:10px 12px 8px;
  background:#141a24;border-bottom:1px solid rgba(255,255,255,.08);font-weight:700;color:#e8c25a;z-index:1}
body.thumbq #whoList .whohead button{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#eee;font-size:16px;line-height:1}
#whoList .whohead{display:none}body.thumbq #whoList .whohead{display:flex}
body.thumbq #whoList .who{padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.06)}`;document.head.appendChild(st);}
function whoHead(){const l=document.getElementById('whoList'),b=document.getElementById('onlineBadge');if(!l||l.querySelector('.whohead'))return;
  const h=document.createElement('div');h.className='whohead';const t=document.createElement('span');t.textContent=(b?b.textContent:'Online').replace(/^[●○]\s*/,'');
  const x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','Close');x.addEventListener('click',ev=>{ev.stopPropagation();l.hidden=true;});
  h.append(t,x);l.prepend(h);}
if(typeof updateWho==='function'){const _uwWC=updateWho;updateWho=function(){const r=_uwWC.apply(this,arguments);try{whoHead();}catch(e){}return r;};}
