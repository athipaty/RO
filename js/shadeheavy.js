"use strict";
/* ================= Shade skills with more effect (v2.3.350, user request; the damage is unchanged) =================
   Each keeps its own effect (js/shadefx.js) and gains more around it (helpers from js/forge2.js):
   - Twin Fang: two wide violet slashes cross into a glowing X, a flash where they meet, dark shards fly and a ring
     rolls out, with a tiny hit-stop.
   - Backstab: a pool of shadow opens behind the foe, a tall dark tear rips down through it, a violet crit star bursts
     with rays and shards, with a hit-stop and a jolt.
   - Smoke Step: a ring of smoke rolls out over the ground and violet light flickers inside. While it lasts the hero
     turns half see-through, smoke curls round the feet and dark motes drift up.
   - Venom Edge: a green flash on the cut, venom splashes out in arcs and falls, a bubbling toxic puddle spreads
     under the foe and a sickly ring rolls out.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function sh2Shard(x,y,an,s,col,al){ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.fillStyle=rgba(col,al);ctx.beginPath();ctx.moveTo(s,0);ctx.lineTo(-s*.5,-s*.35);ctx.lineTo(-s*.3,s*.35);ctx.closePath();ctx.fill();ctx.restore();}
function sh2Burst(x,y,k,n,seed,col,v,al){const r=seeded(seed);for(let i=0;i<n;i++){const an=r()*6.283,d=(v*(.5+r()*.7))*k;sh2Shard(x+Math.cos(an)*d,y+Math.sin(an)*d*.7+30*k*k,an,4+r()*3,i%2?col:'#2a1a3a',al*(1-k));}}
function sh2Star(x,y,R,al,c){ctx.fillStyle=rgba(c,al);ctx.beginPath();for(let i=0;i<8;i++){const r=i%2?R*.22:R,an=i*.785-.39;ctx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);}ctx.closePath();ctx.fill();}

// ---------------- Twin Fang ----------------
FXK.sh2Fang=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,L=46;ctx.lineCap='round';
  for(let j=0;j<2;j++){const st=j*.14/.7,k=Math.min(1,Math.max(0,(a-st)/.18));if(k<=0)continue;const s=j?-1:1,al=Math.max(0,1-(a-st)/(1-st));
    const x0=f.x-L*s,y0=cy-L*.8,x1=f.x-L*s+2*L*s*k,y1=cy-L*.8+1.6*L*k;
    ctx.strokeStyle=rgba('#6a3ab8',.55*al);ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    ctx.strokeStyle=rgba('#c8b8ff',.95*al);ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    ctx.strokeStyle=rgba('#ffffff',al);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
  const m=.14/.7+.18/.7;if(a<m)return;const k=(a-m)/(1-m);
  fg2Glow(f.x,cy,44,.6*(1-k),'#b89aff');sh2Star(f.x,cy,22*(1-k*.5),1-k,'#ffffff');
  sh2Burst(f.x,cy,k,fxN(10),f.seed||1201,'#c8b8ff',70,1);fg2Ring(f.x,f.y,k/.6,90,'#b89aff',6);};
if(typeof shTwinFang==='function'){const _tf=shTwinFang;shTwinFang=function(t){const r=_tf.apply(this,arguments);if(!t)return r;
  fxF({k:'sh2Fang',x:t.x,y:t.y,h:fxSz(t),dur:.7});setTimeout(()=>{fg2Shake(.08);fg2Stop(25);},230);return r;};}

// ---------------- Backstab ----------------
FXK.sh2Stab=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,bx=f.x+(f.dir||1)*12,al=a<.6?1:(1-a)/.4;
  // the shadow pool opening behind the foe
  const po=Math.min(1,a/.15);ctx.fillStyle=rgba('#120a1e',.7*po*al);ctx.beginPath();ctx.ellipse(bx,f.y+2,34*po,13*po,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#8a5ad8',.8*po*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(bx,f.y+2,34*po,13*po,0,0,7);ctx.stroke();
  for(let i=0;i<5;i++){const t=(a*2+i/5)%1;ctx.fillStyle=rgba('#2a1840',.6*(1-t)*al);ctx.beginPath();ctx.arc(bx+Math.sin(i*2.1)*20,f.y-t*40,5+t*6,0,7);ctx.fill();}
  const hit=.2;if(a<hit)return;const k=(a-hit)/(1-hit);
  // the dark tear ripping down
  const tl=Math.min(1,k/.15),th=120;ctx.fillStyle=rgba('#1a0a2a',.9*(1-k));ctx.beginPath();ctx.moveTo(f.x,cy-th/2);ctx.quadraticCurveTo(f.x+16*(1-k),cy,f.x,cy-th/2+th*tl);ctx.quadraticCurveTo(f.x-16*(1-k),cy,f.x,cy-th/2);ctx.fill();
  ctx.strokeStyle=rgba('#d8c8ff',1-k);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x,cy-th/2);ctx.lineTo(f.x,cy-th/2+th*tl);ctx.stroke();
  if(k<.07)fg2Flash('#b89aff',.18*(1-k/.07));
  fg2Glow(f.x,cy,60,.6*(1-k),'#9a6aff');
  for(let i=0;i<10;i++){const an=i*.628+k,l=(40+(i%2)*30)*Math.min(1,k*5)*(1-k*.4);ctx.strokeStyle=rgba(i%2?'#ffffff':'#b89aff',.85*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*10,cy+Math.sin(an)*7);ctx.lineTo(f.x+Math.cos(an)*l,cy+Math.sin(an)*l*.7);ctx.stroke();}
  sh2Star(f.x,cy,30*(1-k*.6),1-k,'#e8dcff');sh2Burst(f.x,cy,k,fxN(14),f.seed||1211,'#9a6aff',110,1);
  fg2Ring(f.x,f.y,k/.5,130,'#9a6aff',8);fg2Ring(f.x,f.y,(k-.1)/.55,150,'#3a1a5a',6);};
if(typeof shBackstab==='function'){const _bs=shBackstab;shBackstab=function(t){const dir=P&&t?(t.x>=P.x?1:-1):1;const r=_bs.apply(this,arguments);if(!t||!P)return r;
  fxF({k:'sh2Stab',x:t.x,y:t.y,h:fxSz(t),dir,dur:1});setTimeout(()=>{fg2Shake(.2);fg2Stop(45);},120);
  fxSnd(t0=>{tone({f:70,f2:30,dur:.3,vol:.4,t:t0+.12});noise({ft:'highpass',f:4000,f2:1500,dur:.15,vol:.15,t:t0+.12});});return r;};}

// ---------------- Smoke Step ----------------
FXK.sh2Smoke=(f,a)=>{const al=a<.1?a/.1:(1-a),r=seeded(f.seed||1221);
  for(let i=0;i<fxN(14);i++){const an=i/14*6.283+r()*.3,d=20+a*(70+r()*30),s=10+a*16+r()*6;ctx.fillStyle=rgba(i%3?'#6a6078':'#4a3a5e',.5*al);ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-a*8,s,0,7);ctx.fill();}
  fg2Glow(f.x,f.y-20,50,.35*al*(.6+.4*Math.sin(a*40)),'#9a6aff');
  for(let i=0;i<3;i++){const t=(a*3+i*.33)%1;if(t<.3)sh2Star(f.x+Math.sin(i*2.3)*18,f.y-24+Math.cos(i*1.7)*14,8*Math.sin(t/.3*Math.PI),al,'#e0d0ff');}
  fg2Ring(f.x,f.y,a/.5,110,'#8a8498',7);};
if(typeof shSmokeStep==='function'){const _ss=shSmokeStep;shSmokeStep=function(){const r=_ss.apply(this,arguments);if(!P)return r;fxF({k:'sh2Smoke',x:P.x,y:P.y,dur:1.2});return r;};}
// while Smoke Step lasts: the hero turns half see-through, smoke curls at the feet, dark motes drift up
{const _dp=drawPlayer;drawPlayer=function(p){const B=p===P&&P&&!P.dead&&P.buffs&&P.buffs.smokestep,on=B&&B.until>now,al=on?Math.min(1,(B.until-now)/.8):0;
  if(!on)return _dp.apply(this,arguments);
  try{for(let i=0;i<6;i++){const an=now*1.2+i*1.047,d=16+4*Math.sin(now*2+i);ctx.fillStyle=rgba(i%2?'#5a5068':'#3e3250',.42*al);ctx.beginPath();ctx.arc(P.x+Math.cos(an)*d,P.y+Math.sin(an)*d*.4-2,9+2*Math.sin(now*3+i),0,7);ctx.fill();}}catch(e){}
  ctx.save();ctx.globalAlpha*=1-.5*al;let r;try{r=_dp.apply(this,arguments);}finally{ctx.restore();}
  try{for(let i=0;i<6;i++){const t=(now*.7+i/6)%1;ctx.fillStyle=rgba(i%2?'#9a6aff':'#2a1a3a',.7*(1-t)*al);ctx.beginPath();ctx.arc(P.x+Math.sin(i*2.7+now)*16,P.y-6-t*48,2,0,7);ctx.fill();}}catch(e){}
  return r;};}

// ---------------- Venom Edge ----------------
FXK.sh2Venom=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,al=a<.7?1:(1-a)/.3,r=seeded(f.seed||1231);
  if(a<.3)fg2Glow(f.x,cy,70,.75*(1-a/.3),'#9aff5a');
  // venom splashing out in arcs
  for(let i=0;i<fxN(22);i++){const an=-Math.PI/2+(r()-.5)*2.6,v=100+r()*90,t=Math.min(a*1.4,1),px=f.x+Math.cos(an)*v*t*.8,py=cy+Math.sin(an)*v*t+220*t*t;if(py>f.y+6)continue;
    ctx.fillStyle=rgba(i%2?'#8fd36a':'#c8ff7a',(1-t*.6)*al);ctx.beginPath();ctx.ellipse(px,py,4,6,0,0,7);ctx.fill();}
  // the bubbling toxic puddle
  const pu=Math.min(1,a/.3);ctx.fillStyle=rgba('#3a7a2a',.45*pu*al);ctx.beginPath();ctx.ellipse(f.x,f.y+2,56*pu,20*pu,0,0,7);ctx.fill();
  ctx.fillStyle=rgba('#8fd36a',.35*pu*al);ctx.beginPath();ctx.ellipse(f.x-6,f.y,26*pu,8*pu,0,0,7);ctx.fill();
  for(let i=0;i<fxN(7);i++){const t=(a*2.2+i/7)%1,bx=f.x+Math.sin(i*2.9)*34*pu,by=f.y+Math.cos(i*1.9)*10*pu;ctx.strokeStyle=rgba('#c8ff7a',(1-t)*al);ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(bx,by-t*6,2+t*4,0,7);ctx.stroke();}
  fg2Ring(f.x,f.y,a/.5,140,'#8fd36a',9);};
if(typeof shVenomEdge==='function'){const _ve=shVenomEdge;shVenomEdge=function(t){const r=_ve.apply(this,arguments);if(!t)return r;fxF({k:'sh2Venom',x:t.x,y:t.y,h:fxSz(t),dur:1.4});fg2Shake(.1);return r;};}
