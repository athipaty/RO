"use strict";
/* ================= monsters that live (v2.3.366, user request: "make the monsters look alive and real too") =================
   Every monster, whatever its design (js/moblooks.js or the shared shapes in render.js), now moves like a living thing.
   The design itself is untouched; this works on the whole body around its feet:
   1. Breathing: standing still, the body swells and settles, slower for big monsters.
   2. Walking: a springy step, landing a touch squashed, leaning into the way it goes.
   3. Turning round: a quick flip through the middle instead of snapping to the other side.
   4. Noticing you: when a monster turns on you it starts, hops, and a "!" pops over its head.
   5. Being hit: the body squashes and springs back, and bits fly off it (in its own colour).
   6. Small idle life: small monsters give a little hop now and then while they wait.
   7. Dying: it tips over as it fades, and a puff of dust goes up.
   8. Dust from the feet of walking monsters; in the cold regions every monster's breath steams.
   Picture only: where a monster is, how it moves and what it does are unchanged (the same for everyone and the server). */

const ML_FLY=/bat|wisp|ghost|imp|moth|wasp|fly|wraith|spirit|shade|phantom|wing|harp|drake|bird|hawk|owl|raven|sprite|fairy|pixie/i;
const mlFlies=d=>!!(d&&(d.shape==='ghost'||d.shape==='imp'||ML_FLY.test(d.id||'')));
const ML={bits:[],puffs:[],breath:[]};
// (v2.3.583) the four-legged monsters on 3D bodies (js/mob3d.js) turn and step on their own legs
const mlIs3d=d=>typeof MOB3D!=='undefined'&&!!MOB3D[d.id]&&!window.MOB3D_OFF;
const mlHops=d=>!!(d&&(d.shape==='blob'||/slime|blob|jelly|ooze|dew|drop|goo|puddle/i.test(d.id||'')));
/* (v2.3.582) walking pace: each monster's legs used to swing on the clock at one speed, so a monster wandering slowly
   tiptoed and one chasing you slid its feet. Now its walk clock runs with how fast it really moves over the ground
   (slow stroll = slow steps, a chase = quick steps), and a monster the server slides along while marked standing
   (an online catch-up) walks too instead of gliding. Picture only. ML_PACEOFF=true: the old clock legs. */
function mlPace(m){const t=now,s=m.d.size||12;
  if(m._lt===undefined||m.dying){m._lt=t;m._lx=m.x;m._ly=m.y;m._sp=0;m._wt=t+(m.ph||0);return;}
  const dt=Math.min(.1,t-m._lt);if(dt<=0)return;const dd=Math.hypot(m.x-m._lx,m.y-m._ly);m._lt=t;m._lx=m.x;m._ly=m.y;
  const v=dd>s*6?0:dd/dt;m._sp+=(v-m._sp)*Math.min(1,dt*8);
  const walk=m.moving||m._sp>s*1.2;m._gl=!m.moving&&walk;
  m._wt+=dt*(walk?Math.max(.45,Math.min(2.1,m._sp/(s*4))):1);}

function mlLife(m){const d=m.d,s=d.size||12,t=now,out={sx:1,sy:1,skew:0,dy:0,rot:0};
  if(m._ph===undefined)m._ph=Math.random()*6.28;const ph=m._ph;
  // (v2.3.574) the 3D bosses (js/boss3d.js) breathe and step with their own legs; this springy step on top made them
  // look like they bounced along instead of walking
  const b3=(typeof BOSS3D!=='undefined'&&!!BOSS3D[d.id]&&!window.B3_OFF||mlIs3d(d))&&!window.ML_B3STEP; // ML_B3STEP=true: the old springy step back
  // 1. breathing (slower for the big ones)
  if(!b3){const br=1.9*Math.pow(12/Math.max(6,s),.35);out.sy*=1+Math.sin(t*br+ph)*.035;out.sx*=1-Math.sin(t*br+ph)*.02;}
  // 2. walking: a springy step and a lean into the way it goes
  // (v2.3.582, user request: "apply the walking to other monsters too") like the bosses: no springy hop and no lean any more,
  // the legs do the walking (see mlPace below); only the legless jelly kind still hops along. ML_OLDWALK=true: the old step back
  if(m.moving&&!b3){if(window.ML_OLDWALK||mlHops(d)){const w=Math.sin(t*9+ph),land=1-Math.abs(w);out.dy-=Math.abs(w)*s*.08;out.sx*=1+land*.05;out.sy*=1-land*.05;if(window.ML_OLDWALK)out.skew=-(m.face>0?1:-1)*.09;}
    else{const w=Math.sin((m._wt||t)*24);out.dy-=Math.abs(w)*s*.018;}}
  // 3. turning round
  // (turning is handled in the drawMob wrapper: a steady facing and a soft cross-fade, no card flip)
  // 4. noticing you
  if(m._ag===undefined)m._ag=!!m.aggroed;if(!!m.aggroed!==m._ag){m._ag=!!m.aggroed;if(m._ag)m._agT=t;}
  if(m._agT&&t-m._agT<.32){const k=(t-m._agT)/.32;out.dy-=Math.sin(Math.PI*k)*s*.55;out.sy*=1+Math.sin(Math.PI*k)*.08;}
  // 5. hit: squash and spring back
  if(m.hitF&&t>=m.hitF&&t-m.hitF<.6){const e=t-m.hitF,k=Math.exp(-e*7)*Math.cos(e*28)*.16;out.sx*=1+k;out.sy*=1-k;}
  if(m.lunge&&t>=m.lunge&&t-m.lunge<.22){const k=Math.sin((t-m.lunge)/.22*Math.PI);out.sx*=1+k*.1;out.sy*=1-k*.05;}
  // 6. a little hop now and then, for small monsters waiting about
  if(!m.moving&&!m.aggroed&&s<=13&&!mlFlies(d)){const c=(t*.23+ph*.37)%1;if(c<.07){const k=c/.07;out.dy-=Math.sin(Math.PI*k)*s*.45;out.sy*=1+Math.sin(Math.PI*k)*.1;out.sx*=1-Math.sin(Math.PI*k)*.06;}}
  // 7. dying: tip over
  // (v2.3.670) a boss does not tip over while the server confirms the kill: it shudders, then its own scene plays (js/bossfall.js)
  if(m.dying&&typeof BOSS3D!=='undefined'&&BOSS3D[d.id]&&!window.B3_OFF)out.rot=Math.sin(t*70)*.012;
  else if(m.dying){const k=Math.min(1,(t-m.dying)/.4);out.rot=(m.face>0?1:-1)*k*k*1.25;out.sy*=1-k*.15;}
  return out;}
if(typeof drawMob==='function'){const _dmML=drawMob;drawMob=function(m){if(!m||!m.d||window.ML_OFF)return _dmML.apply(this,arguments);
  // steady facing: a monster only turns once the new way has held a moment, so chasing up or down the screen
  // no longer makes it flick back and forth; then it cross-fades round instead of flipping like a card
  const rf=m.face>0?1:-1,t=now;if(m._vf===undefined||m.dying){m._vf=rf;m._fw=null;}
  if(rf!==m._vf){if(m._fw===null||m._fw===undefined||m._fwd!==rf){m._fw=t;m._fwd=rf;}if(t-m._fw>=(m.moving?.3:.1)){m._pf=m._vf;m._vf=rf;m._tT=t;m._fw=null;}}else m._fw=null;
  const args=arguments;m.face=m._vf;
  // (v2.3.582) the walk clock goes in through the monster's own time offset, so every design's legs follow it
  const ph0=m.ph,mv0=m.moving;if(!window.ML_PACEOFF&&!(typeof BOSS3D!=='undefined'&&BOSS3D[m.d.id]&&!window.B3_OFF)){try{mlPace(m);m.ph=m._wt-t;if(m._gl)m.moving=true;}catch(e){}}
  let L;try{L=mlLife(m);if(typeof mobs!=="undefined"&&mobs[m.idx]===m)mlWatch(m);}catch(e){m.face=rf;return _dmML.apply(this,args);}
  const x=m.x,y=m.y,TT=.22,turning=m._tT&&t-m._tT<TT&&t>=m._tT&&!mlIs3d(m.d);ctx.save();ctx.translate(x,y+L.dy);if(L.rot)ctx.rotate(L.rot);if(L.skew)ctx.transform(1,0,L.skew,1,0,0);ctx.scale(L.sx,L.sy);ctx.translate(-x,-y);
  try{if(!turning)return _dmML.apply(this,args);
    const k=(t-m._tT)/TT,e=k*k*(3-2*k),ga=ctx.globalAlpha,sw=1-Math.sin(Math.PI*k)*.08;
    // the old side fades and eases back, the new side fades in and eases forward: a turn, not a flip
    ctx.save();ctx.translate(x,y);ctx.scale(sw,1);ctx.translate(-x-m._vf*e*1.5,-y);
    m.face=m._pf;ctx.globalAlpha=ga*(1-e);_dmML.apply(this,args);
    ctx.translate(m._vf*1.5,0);m.face=m._vf;ctx.globalAlpha=ga*Math.min(1,e*1.8);const r=_dmML.apply(this,args);ctx.restore();return r;}
  finally{ctx.restore();m.face=rf;m.ph=ph0;m.moving=mv0;
    // 4. the "!" over a monster that has just noticed you
    if(m._agT&&now-m._agT<1&&!m.dying){try{const k=(now-m._agT),a=Math.min(1,(1-k)*4),pop=Math.min(1,k*6),s=m.d.size||12,yy=y-s*2.4-14-pop*4;
      ctx.save();ctx.globalAlpha*=a;ctx.translate(x,yy);ctx.scale(pop,pop);ctx.fillStyle='#fff6d0';ctx.strokeStyle='#7a2a10';ctx.lineWidth=1.6;
      ctx.beginPath();ctx.ellipse(0,0,7,9,0,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#d8402a';ctx.fillRect(-1.4,-6,2.8,7.5);ctx.beginPath();ctx.arc(0,4.6,1.6,0,7);ctx.fill();ctx.restore();}catch(e){}}}};}

/* ---- 5, 7, 8: bits, dust and breath ---- */
function mlWatch(m){const t=now,d=m.d,s=d.size||12;
  if(m.hitF&&m.hitF!==m._hs&&t-m.hitF<.1){m._hs=m.hitF;const n=5+Math.floor(Math.random()*4);
    for(let i=0;i<n;i++){const a=-Math.PI*(.1+Math.random()*.8),sp=50+Math.random()*80;ML.bits.push({x:m.x,y:m.y,z:s*.9,vx:Math.cos(a)*sp*(Math.random()<.5?1:-1),vz:-Math.sin(a)*sp,c:Math.random()<.6?d.col:mlShade(d.col,-60),t0:t,r:1.2+Math.random()*1.6});}}
  if(m.dying&&!m._dp){m._dp=1;for(let i=0;i<9;i++)ML.puffs.push({x:m.x+(Math.random()-.5)*s*1.6,y:m.y+(Math.random()-.5)*s*.8,t0:t+Math.random()*.15,s:1.2+Math.random()*.8,big:1});}
  if(!m.dying)m._dp=0;
  if(m.moving&&!mlFlies(d)&&(!m._du||t-m._du>.28)){m._du=t;ML.puffs.push({x:m.x-(m.face>0?1:-1)*s*.5,y:m.y,t0:t,s:.5+s/30});}
  const cold=Z&&Z.D&&/frost|glacier|snow|tundra|ice/.test(Z.D.theme||'');
  if(cold&&(!m._br||t-m._br>2.2+((m._ph||0)%1))){m._br=t;ML.breath.push({m,x:m.x,y:m.y,f:m.face>0?1:-1,s,t0:t});}}
if(typeof drawGround==='function'){const _dgML=drawGround;drawGround=function(){const r=_dgML.apply(this,arguments);try{if(Z&&P&&!window.ML_OFF){
    for(const p of ML.puffs){const a=(now-p.t0)/(p.big?.9:.6);if(a<0||a>=1)continue;const q=proj(p.x,p.y),r0=(3+a*(p.big?16:8))*p.s;
      ctx.fillStyle=p.big?`rgba(220,215,205,${(1-a)*.5})`:`rgba(170,150,115,${(1-a)*.32})`;ctx.beginPath();ctx.ellipse(q.x,q.y-a*(p.big?14:4),r0*1.3,r0*.75,0,0,7);ctx.fill();}
    ML.puffs=ML.puffs.filter(p=>now-p.t0<1);}}catch(e){}return r;};}
if(typeof drawFx==='function'){const _dfML=drawFx;drawFx=function(){try{if(Z&&P&&!window.ML_OFF){const dt=Math.min(.05,typeof LW!=='undefined'&&LW.dt?LW.dt:.016);
    for(const b of ML.bits){b.x+=b.vx*dt*.6;b.z+=b.vz*dt;b.vz-=260*dt;if(b.z<0){b.z=0;b.vz*=-.3;b.vx*=.5;}const a=1-(now-b.t0)/.9;if(a<=0)continue;
      const q=proj(b.x,b.y);ctx.globalAlpha=a;ctx.fillStyle=b.c;ctx.beginPath();ctx.arc(q.x,q.y-b.z,b.r,0,7);ctx.fill();}
    ctx.globalAlpha=1;ML.bits=ML.bits.filter(b=>now-b.t0<.9);
    for(const b of ML.breath){const a=(now-b.t0)/1.3;if(a>=1)continue;const m=b.m,q=proj(m.x,m.y);
      for(let k=0;k<3;k++){const kk=Math.max(0,a-k*.08);const x=q.x+b.f*(b.s*.9+kk*18+k*3),y=q.y-b.s*1.2-kk*10-k;ctx.fillStyle=`rgba(240,248,255,${(.42*(1-kk)).toFixed(3)})`;ctx.beginPath();ctx.ellipse(x,y,2.5+kk*7,1.8+kk*4,0,0,7);ctx.fill();}}
    ML.breath=ML.breath.filter(b=>now-b.t0<1.3&&!b.m.dead);}}catch(e){ctx.globalAlpha=1;}return _dfML.apply(this,arguments);};}
