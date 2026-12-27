"use strict";
/* ================= a loading page between maps (v2.3.744, owner request) =================
   Building a map stops a slow phone for a few seconds, and it looked like the game had hung. zoneGo paints a page with the
   place's name first, then does the work. The bar is a CSS transform, so it keeps moving while the game is busy.
   A quick device never sees it: the time a map change takes is measured here, maps seen a moment ago apart from new ones.
   The world waits while the page is up (update), so nothing can hit you behind it. */
const ZL={el:null,on:false,busy:false,run:0,LIMIT:500,ms:(()=>{try{const v=JSON.parse(localStorage.getItem('sh_zl'))||{};return {cold:+v.cold||0,warm:+v.warm||0};}catch(e){return {cold:0,warm:0};}})()};
const zlKind=id=>{const z=typeof zoneCache!=='undefined'&&zoneCache[id];return z&&z._iso&&z._iso.width?'warm':'cold';};
const zlSlow=id=>{const v=ZL.ms[zlKind(id)];return v?v>ZL.LIMIT:zlKind(id)==='cold';}; // not measured yet: show it for a new map
function zlShow(id){const D=ZONES[id],th=typeof LANG!=='undefined'&&LANG==='th';
  if(!ZL.el){const d=document.createElement('div');d.id='zoneLoad';d.setAttribute('role','status');d.innerHTML='<div class="zlb"><img alt=""><small></small><b></b><span></span><i><u></u></i></div>';document.body.appendChild(d);ZL.el=d;}
  const e=ZL.el,im=e.querySelector('img');try{im.src=tcBanner(id);im.hidden=false;}catch(_){im.hidden=true;}
  e.querySelector('small').textContent=th?'กำลังเดินทางไป':'Travelling to';e.querySelector('b').textContent=D.name;e.querySelector('span').textContent=th&&typeof TH!=='undefined'&&TH[D.lvl]||D.lvl||'';
  e.classList.remove('out');e.hidden=false;ZL.on=true;}
function zlHide(){if(!ZL.on)return;ZL.on=false;ZL.busy=false;const e=ZL.el;e.classList.add('out');setTimeout(()=>{if(!ZL.on)e.hidden=true;},260);}
/* go to a map: fn does the going. Only a gate or a real tap waits for the page to be painted; scripts go straight through */
function zoneGo(id,fn,gate){if(ZL.busy)return;const ev=window.event;
  if(!running||!ZONES[id]||id===zoneId||!(gate||ev&&ev.isTrusted)||!zlSlow(id)){fn();return;}
  const from=zoneId;ZL.busy=true;zlShow(id);
  ewPainted().then(()=>{ZL.busy=false;if(!P||!running||zoneId!==from){zlHide();return;} // something else moved you meanwhile
    try{fn();}catch(e){zlHide();throw e;}
    if(zoneId===from)zlHide();});}
// how long the change took, and the page away once pictures come at a playable pace
{const _ezZL=enterZone;enterZone=function(id){const live=running,kind=zlKind(id),t0=performance.now(),no=++ZL.run,r=_ezZL.apply(this,arguments);
  if(!live){if(ZL.on)zlHide();return r;}
  const t1=performance.now();let last=t1,slow=t1,n=0;
  const done=ok=>{if(no!==ZL.run)return;zlHide();if(!ok)return;const v=slow-t0;ZL.ms[kind]=ZL.ms[kind]?(ZL.ms[kind]+v)/2:Math.max(1,v);try{localStorage.setItem('sh_zl',JSON.stringify(ZL.ms));}catch(e){}};
  const f=()=>{if(no!==ZL.run)return;const q=performance.now(),gap=q-last;last=q;if(gap>150){slow=q;n=0;}else n++;
    if(document.hidden)done(false);else if(n>=3||q-t1>2500)done(true);else requestAnimationFrame(f);};
  requestAnimationFrame(f);setTimeout(()=>{if(no===ZL.run&&ZL.on)zlHide();},6000);return r;};}
{const _upZL=update;update=function(){if(ZL.on)return;return _upZL.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
#zoneLoad{position:fixed;inset:0;z-index:8900;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 45%,#22304e,#0b101c 72%);color:#ffe7b0;text-align:center;transition:opacity .24s ease}
#zoneLoad[hidden]{display:none}#zoneLoad.out{opacity:0;pointer-events:none}
#zoneLoad .zlb{display:grid;justify-items:center;width:min(320px,82vw)}
#zoneLoad img{width:100%;height:auto;border-radius:12px;border:2px solid #b98a3a;box-shadow:0 8px 24px rgba(0,0,0,.45);margin-bottom:16px}#zoneLoad img[hidden]{display:none}
#zoneLoad small{font:500 14px/1.5 Inter,var(--ui);color:#c9d4ea}
#zoneLoad b{font:700 24px/1.3 Inter,var(--ui)}
#zoneLoad span{font:500 14px/1.5 Inter,var(--ui);color:#c9d4ea}
#zoneLoad i{display:block;width:100%;height:8px;margin-top:16px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden}
#zoneLoad u{display:block;width:40%;height:100%;border-radius:9px;background:linear-gradient(90deg,#f0b54a,#ffe7a0);animation:ewRun 1.3s ease-in-out infinite alternate;will-change:transform}`;document.head.appendChild(st);}
