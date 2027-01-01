"use strict";
/* ================= slow phones: monsters rest every other picture (v2.3.698, owner request: "start on the slow Android phones") =================
   A 3D monster is dozens of shapes, drawn new on every frame. When the game is really struggling (battle smoother at step 2
   or 3) each ordinary monster keeps its last picture and draws a new one only on every 2nd frame when it is near the hero,
   every 3rd when it is far, taking turns so the work is spread out. It still MOVES on every frame: only its legs step a
   little less often. Hit flashes, bites, deaths, bosses, the one you aim at and everything on a phone that keeps up are drawn in
   full, as before. Looks only. window.__smForce = true/false pins it (tests, comparing). */
const SLM={frame:0,n:0,drawn:0,reused:0};
function slmOn(){return typeof window.__smForce==='boolean'?window.__smForce:typeof BS!=='undefined'&&BS.level>=2;}
{const _r=render;render=function(){SLM.frame++;return _r.apply(this,arguments);};}
if(typeof drawMob3d==='function'){const _dmS=drawMob3d;drawMob3d=function(m,o){
  if(!slmOn()||ctx!==CTX_MAIN||!MOB3D[m.d.id]||window.MOB3D_OFF||m.orn||o.flash||m.dying||m.d.boss||m.d.world||m===P.target||m.ailUntil>now||(m.lunge&&now-m.lunge<.6)||(m._b3atk!=null&&now-m._b3atk<1))return _dmS.apply(this,arguments);
  const s=m.d.size||14,dp=DPR,every=Math.hypot(m.x-P.x,m.y-P.y)>170?3:2,key=dp+'|'+s+'|'+m.d.id;let e=m._sm;
  const ox=Math.ceil(s*4.2+14),oy=Math.ceil(s*6.8+20),W=ox*2,H=oy+Math.ceil(s*2+12);
  if(!e||e.key!==key){const c=e?e.c:document.createElement('canvas');c.width=Math.ceil(W*dp);c.height=Math.ceil(H*dp);e=m._sm={c,key,f:-9,turn:SLM.n++};}
  // its turn: every 2nd or 3rd frame, and at once after it was out of sight
  if(e.f<SLM.frame-every||(SLM.frame+e.turn)%every===0||!e.c.width){const g=e.c.getContext('2d'),main=ctx;
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,e.c.width,e.c.height);
    g.setTransform(dp,0,0,dp,(ox-o.x)*dp,(oy-o.y)*dp); // the monster stays at its own place in the world, so its walk works as always
    ctx=g;let ok;try{ok=_dmS.apply(this,arguments);}finally{ctx=main;}
    if(!ok){m._sm=null;return ok;}e.f=SLM.frame;SLM.drawn++;}
  else SLM.reused++;
  m._m3at=now;ctx.drawImage(e.c,o.x-ox,o.y-oy,W,H);return true;};}
// pictures of monsters that are gone or out of sight are given back at once (phones have little room for pictures)
setInterval(()=>{if(typeof mobs==='undefined')return;const on=slmOn();for(const m of mobs)if(m._sm&&(!on||m.dead||SLM.frame-m._sm.f>90)){try{freePic(m._sm.c);}catch(e){}m._sm=null;}},3000);
