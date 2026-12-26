"use strict";
/* ================= lighter far monsters (user request: "make the game run smoother") =================
   A 3D monster is drawn from dozens of shapes, and on a crowded hunting map that is most of each frame. When the game
   is struggling (battle smoother at step 1 or more), monsters that are far from the hero and calm share one picture per
   kind, heading (8 ways) and standing/walking, redrawn 10 times a second. Anything near, chasing, aimed at, hit, biting,
   dying or ailing is drawn in full as before, and so is everything on a device that keeps up. Looks only.
   window.__farForce = true/false pins it on or off (comparing). */
const FARM={pics:new Map(),bytes:0,draws:0,shared:0,NEAR:170,FPS:10};
function farmDrop(k){const e=FARM.pics.get(k);if(!e)return;FARM.bytes-=e.c.width*e.c.height*4;freePic(e.c);FARM.pics.delete(k);}
function farmClear(){for(const k of [...FARM.pics.keys()])farmDrop(k);FARM.bytes=0;}
function farmOn(){if(typeof window.__farForce==='boolean')return window.__farForce;return typeof BS!=='undefined'&&BS.level>=1;}
function farmFar(m,o){if(o.flash||m.dying||m.aggroed||m.state==='chase'||m.d.boss||m.d.world||m.ailUntil>now||(m.lunge&&now-m.lunge<.6))return false;
  if(!P||P.target===m||typeof mobs==='undefined'||mobs[m.idx]!==m)return false;return Math.hypot(m.x-P.x,m.y-P.y)>FARM.NEAR;}
if(typeof drawMob3d==='function'){const _dm3Far=drawMob3d;drawMob3d=function(m,o){
  if(!MOB3D[m.d.id]||window.MOB3D_OFF||!farmOn()||!farmFar(m,o))return _dm3Far.apply(this,arguments);
  // which way it heads and whether it walks, from how it really moves
  const t=performance.now()/1000,dt=t-(m._fmT||t);
  if(m._fmX==null||dt>.5){m._fmX=o.x;m._fmY=o.y;m._fmT=t;m._fmGo=!!m.moving;}
  else if(dt>.15){const dx=o.x-m._fmX,dy=o.y-m._fmY,sp=Math.hypot(dx,dy)/dt;m._fmGo=sp>9;if(sp>12)m._m3h=Math.atan2(dy,dx);m._fmX=o.x;m._fmY=o.y;m._fmT=t;}
  if(m._m3h==null)m._m3h=Math.atan2(m.face<0?1:-1,m.face<0?-1:1);
  const oct=Math.round(m._m3h/(Math.PI/4))&7,go=!!m._fmGo,s=m.d.size||14,dp=DPR;
  const key='far:'+m.d.id+'|'+s+'|'+m.d.col+'|'+oct+(go?'m':'');
  const W=Math.ceil(s*7+90),H=Math.ceil(s*7+100),ox=W/2,oy=Math.round(H*.72);
  let e=FARM.pics.get(key);
  if(e&&e.dp!==dp){farmDrop(key);e=null;}
  if(e){FARM.pics.delete(key);FARM.pics.set(key,e);}
  else{const cw=Math.ceil(W*dp),ch=Math.ceil(H*dp);while(FARM.pics.size&&(FARM.bytes+cw*ch*4>PIC_BUDGET/2||FARM.pics.size>=96))farmDrop(FARM.pics.keys().next().value);
    const c=document.createElement('canvas');c.width=cw;c.height=ch;e={c,dp,tick:-1,q:null};FARM.pics.set(key,e);FARM.bytes+=cw*ch*4;}
  const tick=Math.floor(now*FARM.FPS);
  if(e.tick!==tick){const h=oct*Math.PI/4,v=go?36:0,g=e.c.getContext('2d');
    if(!e.q)e.q={d:m.d,idx:-1,face:Math.cos(h)-Math.sin(h)<0?-1:1,ph:0,aggroed:false,state:'idle',hitF:-9,lunge:0,dying:0};
    const q=e.q;q.d=m.d;q.x=ox;q.y=oy;q.moving=go;q._m3h=h;q._m3idle=now+99;q._m3dist=-1e9; // no pawprints from a picture
    q._m3t=t-.1;q._m3px=ox-Math.cos(h)*v*.1;q._m3py=oy-Math.sin(h)*v*.1;q._m3vx=Math.cos(h)*v;q._m3vy=Math.sin(h)*v;q._m3go=go;
    // the legs step by the ground covered, so tell the walk where it "was" a tick ago
    if(go&&q._m3&&typeof MART!=='undefined')MART.lastPos.set(q._m3,{x:ox-Math.cos(h)*v/FARM.FPS,y:oy-Math.sin(h)*v/FARM.FPS});
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,e.c.width,e.c.height);g.setTransform(dp,0,0,dp,0,0);
    const main=ctx;ctx=g;let ok;try{ok=_dm3Far.call(this,q,Object.assign({},o,{x:ox,y:oy,flash:false}));}finally{ctx=main;}
    if(!ok){farmDrop(key);return _dm3Far.apply(this,arguments);}e.tick=tick;FARM.draws++;}
  m._m3px=null;m._m3at=now;FARM.shared++; // drawn in 3D just now (js/flatmarks.js leaves it be)
  ctx.drawImage(e.c,o.x-ox,o.y-oy,W,H);return true;};}
// the browser dropping its graphics wipes these too
if(typeof gkClearCaches==='function'){const _gkcF=gkClearCaches;gkClearCaches=function(){try{farmClear();}catch(e){}return _gkcF.apply(this,arguments);};}
