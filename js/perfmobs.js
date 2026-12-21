"use strict";
/* ================= crowds stay smooth: monsters of the same kind share one picture =================
   Each monster is dozens of shapes. When the screen is crowded (16+ monsters near you, or 8+ while the battle
   smoother has already stepped down), monsters of the same kind, facing and state animate in step: their look is
   drawn once per animation tick (12 a second) into a shared picture and copied to each of them. Movement stays
   fully smooth (each copy goes exactly where its monster is), hit flashes have their own shared picture, and
   knockback and lunges still move each monster on its own. Quiet scenes draw every monster live as before.
   window.__crowdForce = true/false pins it on or off (tests). */
const CROWD={frame:-1,on:false,near:0,pics:new Map(),draws:0,bytes:0};
// the shared pictures stay inside a memory budget (render.js PIC_BUDGET): least recently used go first, and are freed at once
function crowdDrop(k){const e=CROWD.pics.get(k);if(!e)return;CROWD.bytes-=e.c.width*e.c.height*4;freePic(e.c);CROWD.pics.delete(k);}
function crowdClear(){for(const e of CROWD.pics.values())freePic(e.c);CROWD.pics.clear();CROWD.bytes=0;}
function crowdOn(){if(CROWD.frame===now)return CROWD.on;CROWD.frame=now;
  if(typeof window.__crowdForce==='boolean')return CROWD.on=window.__crowdForce;
  let n=0;if(P&&typeof mobs!=='undefined')for(const m of mobs)if(!m.dead&&Math.abs(m.x-P.x)<520&&Math.abs(m.y-P.y)<440)n++;
  CROWD.near=n;return CROWD.on=n>=16||(typeof BS!=='undefined'&&BS.level>=2&&n>=8);}
{const _dmCrowd=drawMob;drawMob=function(m){
  // (v2.3.580, user report: Old Hornback slid left and right with its legs still among the sheep of Windwhistle Heights)
  // a boss is one of a kind and drawn in 3D: it is always drawn live, never as a shared still picture
  if(!m||!m.d||m.dying||m.d.boss||m.d.world||(typeof BOSS3D!=='undefined'&&BOSS3D[m.d.id])||(typeof MOB3D!=='undefined'&&MOB3D[m.d.id]&&!window.MOB3D_OFF)||typeof mobs==='undefined'||mobs[m.idx]!==m||!crowdOn())return _dmCrowd.apply(this,arguments);
  const d=m.d,s=d.size,f=m.face>0?1:-1,fl=now-m.hitF<.12,sl=m.slowUntil>now,ai=m.ailUntil>now?m.ail||'x':'',yell=d.id==='shriekcap'&&m.lunge&&now-m.lunge<.5;
  const key=d.id+'|'+s+'|'+d.col+'|'+f+(m.moving?'m':'')+(fl?'f':'')+(sl?'s':'')+ai+(yell?'y':''),tick=Math.floor(now*12),dp=DPR;
  const W=Math.ceil(s*6+70),H=Math.ceil(s*6+80),ox=W/2,oy=Math.round(H*.74);
  let e=CROWD.pics.get(key);
  if(e&&e.dp!==dp){crowdDrop(key);e=null;}
  if(e){CROWD.pics.delete(key);CROWD.pics.set(key,e);} // most recently used last
  else{if(!CROWD.pics.size)CROWD.bytes=0;const cw=Math.ceil(W*dp),ch=Math.ceil(H*dp),need=cw*ch*4;
    while(CROWD.pics.size&&(CROWD.bytes+need>PIC_BUDGET||CROWD.pics.size>=240))crowdDrop(CROWD.pics.keys().next().value);
    const c=document.createElement('canvas');c.width=cw;c.height=ch;e={c,dp,tick:-1};CROWD.pics.set(key,e);CROWD.bytes+=need;}
  if(e.tick!==tick){const g=e.c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,e.c.width,e.c.height);g.setTransform(dp,0,0,dp,0,0);
    const q={...m,x:ox,y:oy,ph:0,kbT:0,lunge:yell?m.lunge:0,hitF:fl?m.hitF:-9,dying:0};const main=ctx;ctx=g;
    try{_dmCrowd.call(this,q);}finally{ctx=main;}e.tick=tick;CROWD.draws++;}
  // each monster's own knockback and lunge, as drawMob would have moved it
  const lunge=!window.MS_ON&&m.lunge&&now-m.lunge<.18?Math.sin((now-m.lunge)/.18*Math.PI)*6*m.face:0,kb=m.kbT&&now-m.kbT<.25?Math.sin((now-m.kbT)/.25*Math.PI)*7:0;
  ctx.drawImage(e.c,m.x-ox+lunge+(m.kbX||0)*kb,m.y-oy+(m.kbY||0)*kb,W,H);};}
// the browser dropping its graphics wipes these too
if(typeof gkClearCaches==='function'){const _gkc=gkClearCaches;gkClearCaches=function(){try{crowdClear();}catch(e){}return _gkc.apply(this,arguments);};}
