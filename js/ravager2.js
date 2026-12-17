"use strict";
/* ================= Ravager and Warbringer skills look heavier (v2.3.343, user request; the damage is unchanged) =================
   Each keeps its own effect (js/ravagerfx.js, js/wardenmasterfx.js, js/masterskills3.js) and gains weight around it.
   Ravager
   - Rending Blow: three huge claw tears rip past the foe, a red flash, gouges torn in the ground, shards and a shock ring,
     with a short hit-stop and shake.
   - Frenzy: red rage flames burst up round the hero with a roar shockwave, cracks and a red pulse at the screen edges.
     While it lasts (45 s): a ragged red aura flickers behind the hero, embers rise and steam puffs off them.
   - Rampage: a crimson blade cyclone spins round the hero twice with afterimages, scorches a ring of slashes into the
     ground, throws debris and a shockwave, and tears a burning X into every foe it catches.
   Warbringer
   - Cataclysm: the ground under the fissure glows with lava, magma geysers burst up, boulders fly, a dark red tint
     falls and the shake is harder.
   - Execution: darkness closes in round the foe over a red mark, then the chop splits the air in a white-red flash, the
     ground cracks and a shockwave rolls out; on a foe under 30% HP it is bigger and redder, with a burst of embers.
   - Ruinbreaker: a giant spectral war-hammer drops out of the sky onto the foe: a flash, a crater split by magma
     cracks, rocks, flames and three shockwaves.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function rv2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function rv2Stop(ms){if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+ms);}
function rv2Flash(col,al){if(typeof ts2Flash==='function')ts2Flash(col,al);}
function rv2Glow(x,y,R,al,c){const g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,rgba(c,al));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();}
function rv2Ring(x,y,q,R,col,w){if(q<0||q>1)return;ctx.strokeStyle=rgba(col,1-q);ctx.lineWidth=(w||5)*(1-q)+1;ctx.beginPath();ctx.ellipse(x,y,10+q*R,(10+q*R)*.42,0,0,7);ctx.stroke();}
// a red pulse at the edges of the screen
function rv2Edge(al,col){ctx.save();const d=typeof DPR!=='undefined'?DPR:1;ctx.setTransform(d,0,0,d,0,0);const W=typeof VW!=='undefined'?VW:innerWidth,H=typeof VH!=='undefined'?VH:innerHeight;
  const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,rgba(col,0));g.addColorStop(1,rgba(col,al));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();}
// cracks running out over the ground, with an optional glowing core
function rv2Cracks(x,y,R,k,seed,al,glow){const r=seeded(seed);ctx.lineCap='round';ctx.lineJoin='round';const L0=R*Math.min(1,k);
  for(let i=0;i<9;i++){const an=i/9*6.283+r()*.5,L=L0*(.55+r()*.45),pts=[[x,y]];for(let s=1;s<=4;s++){const b=an+(r()-.5)*.5;pts.push([x+Math.cos(b)*L*s/4,y+Math.sin(b)*L*s/4*.42]);}
    for(const [w,c] of glow?[[4.5,rgba('#2a0a06',.85*al)],[1.8,rgba(glow,al*(.6+.4*Math.sin(now*14+i)))]]:[[3,rgba('#2a1410',.8*al)]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}}
  ctx.lineCap='butt';ctx.lineJoin='miter';}
// a ragged rage flame
function rv2Flame(x,y,h,w,ph,c1,c2,al){ctx.fillStyle=rgba(c1,al);ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w*.8,y-h*.55,x+Math.sin(ph)*w*.7,y-h);ctx.quadraticCurveTo(x+w*.8,y-h*.55,x+w,y);ctx.fill();
  ctx.fillStyle=rgba(c2,al);ctx.beginPath();ctx.moveTo(x-w*.45,y);ctx.quadraticCurveTo(x-w*.35,y-h*.4,x+Math.sin(ph+1)*w*.35,y-h*.62);ctx.quadraticCurveTo(x+w*.35,y-h*.4,x+w*.45,y);ctx.fill();}
// a thick blade tear (a crescent from p0 to p1 bulging to one side)
function rv2Tear(x0,y0,x1,y1,bulge,cols,al){const mx=(x0+x1)/2,my=(y0+y1)/2,nx=-(y1-y0),ny=x1-x0,nl=Math.hypot(nx,ny)||1,ux=nx/nl,uy=ny/nl;
  for(const [w,c] of cols){ctx.fillStyle=rgba(c,al);ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx+ux*(bulge+w),my+uy*(bulge+w),x1,y1);ctx.quadraticCurveTo(mx+ux*(bulge-w),my+uy*(bulge-w),x0,y0);ctx.closePath();ctx.fill();}}
const RV2_TEAR=[[8,'#4a0806'],[4.5,'#ff3a1a'],[1.6,'#fff0d8']];

// ---------------- Rending Blow ----------------
FXK.rv2Rend=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,r=seeded(f.seed||811),al=a<.55?1:(1-a)/.45;
  if(a<.12)rv2Glow(f.x,cy,70,.6*(1-a/.12),'#ff5a3a');
  rv2Cracks(f.x,f.y,60,a*4,(f.seed||811)+1,al);
  for(let i=0;i<3;i++){const st=i*.06,k=Math.min(1,Math.max(0,(a-st)/.12));if(!k)continue;const off=(i-1)*18,x0=f.x-46+off,y0=cy-46,x1=f.x+40+off,y1=cy+40,ex=x0+(x1-x0)*k,ey=y0+(y1-y0)*k;
    rv2Tear(x0,y0,ex,ey,10,RV2_TEAR,al*(1-Math.max(0,a-st-.3)/.7));}
  if(a>.18){const t=(a-.18)/.82;for(let i=0;i<fxN(14);i++){const an=r()*6.283,v=50+r()*70,px=f.x+Math.cos(an)*v*t,py=cy+Math.sin(an)*v*t*.7+60*t*t;ctx.fillStyle=rgba(i%3?'#ff6a3a':'#ffe0c0',1-t);
    ctx.save();ctx.translate(px,py);ctx.rotate(an+t*6);ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-3,-2.5);ctx.lineTo(-3,2.5);ctx.closePath();ctx.fill();ctx.restore();}}
  rv2Ring(f.x,f.y,(a-.15)/.5,110,'#ff4a2a',7);};
if(typeof rvRendingBlow==='function'){const _rb=rvRendingBlow;rvRendingBlow=function(t){const r=_rb.apply(this,arguments);if(!t)return r;
  fxF({k:'rv2Rend',x:t.x,y:t.y,h:fxSz(t),dur:.8});setTimeout(()=>{rv2Shake(.22);rv2Stop(60);},150);
  fxSnd(t0=>{tone({f:55,f2:28,dur:.4,vol:.55,t:t0+.16});noise({ft:'lowpass',f:900,f2:120,dur:.4,vol:.4,t:t0+.16});});return r;};}

// ---------------- Frenzy ----------------
FXK.rv2Rage=(f,a)=>{const al=a<.1?a/.1:a>.6?(1-a)/.4:1;
  if(a<.4)rv2Edge(.4*(1-a/.4),'#c81e0a');
  rv2Glow(f.x,f.y-26,70,.35*al,'#ff3a1a');rv2Cracks(f.x,f.y,100,a*3,(f.seed||821)+2,al,'#ff6a2a');
  for(let i=0;i<14;i++){const an=i/14*6.283,x=f.x+Math.cos(an)*24,y=f.y+Math.sin(an)*10,h=(50+((i*13)%30))*Math.sin(Math.min(1,a*3)*Math.PI*.5)*(1-a*.5);
    rv2Flame(x,y,h,7,now*9+i,'#c81e0a','#ffb04a',.8*al);}
  rv2Ring(f.x,f.y,a/.5,170,'#ff4a2a',9);rv2Ring(f.x,f.y,(a-.1)/.5,140,'#ffd0a0',5);};
if(typeof rvFrenzy==='function'){const _fr=rvFrenzy;rvFrenzy=function(){const r=_fr.apply(this,arguments);if(!P)return r;
  fxF({k:'rv2Rage',x:P.x,y:P.y,o:P,dur:1.3});setTimeout(()=>rv2Shake(.3),80);
  fxSnd(t0=>{tone({type:'sawtooth',f:70,f2:45,dur:.7,vol:.12,lp:500,t:t0});noise({ft:'lowpass',f:700,f2:100,dur:.8,vol:.5,t:t0+.05});tone({f:48,f2:26,dur:.6,vol:.55,t:t0+.05});});return r;};}
// while Frenzy lasts: a ragged red aura behind the hero, embers rising, steam puffing off now and then
{const _dp=drawPlayer;drawPlayer=function(p){const on=p===P&&P&&!P.dead&&P.buffs&&P.buffs.frenzy&&P.buffs.frenzy.until>now,al=on?Math.min(1,(P.buffs.frenzy.until-now)/1.5):0;
  if(on)try{rv2Glow(P.x,P.y-26,36,.35*al,'#ff3a1a');for(let i=0;i<7;i++){const an=Math.PI+i/6*Math.PI;rv2Flame(P.x+Math.cos(an)*17,P.y+Math.sin(an)*6,24+8*Math.sin(now*8+i*1.7),5,now*10+i,'#d0200c','#ff9a3a',.7*al);}}catch(e){}
  const r=_dp.apply(this,arguments);
  if(on)try{for(let i=0;i<9;i++){const ph=(now*.9+i/9)%1;ctx.fillStyle=rgba(i%2?'#ff5a2a':'#ffc06a',(1-ph)*al);ctx.beginPath();ctx.arc(P.x+Math.sin(i*2.1+now*1.7)*15,P.y-6-ph*56,1.8+(i%3)*.6,0,7);ctx.fill();}
    const sp=(now%2.4)/2.4;if(sp<.5){const q=sp/.5;for(const s of [-1,1]){ctx.fillStyle=rgba('#e8e0e0',.4*(1-q)*al);ctx.beginPath();ctx.arc(P.x+s*6+s*q*6,P.y-46-q*16,3+q*6,0,7);ctx.fill();}}
    ctx.strokeStyle=rgba('#ff3a1a',(.5+.3*Math.sin(now*6))*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(P.x,P.y,22,9,0,0,7);ctx.stroke();}catch(e){}
  return r;};}

// ---------------- Rampage ----------------
FXK.rv2Whirl=(f,a)=>{const R=100,cy=f.y-14,al=a<.7?1:(1-a)/.3;
  // the scorched ring of slashes on the ground
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.42);ctx.strokeStyle=rgba('#3a0a06',.5*al);ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,0,R*.8,0,7);ctx.stroke();
  ctx.strokeStyle=rgba('#2a0a06',.6*al);ctx.lineWidth=3;for(let i=0;i<10;i++){const an=i/10*6.283;ctx.beginPath();ctx.moveTo(Math.cos(an)*R*.55,Math.sin(an)*R*.55);ctx.lineTo(Math.cos(an+.3)*R*1.02,Math.sin(an+.3)*R*1.02);ctx.stroke();}ctx.restore();
  // the blade cyclone: a sweeping crescent going round twice, with fading afterimages
  if(a<.6){const sw=a/.6*12.566;for(let g=0;g<5;g++){const an=sw-g*.35,ga=(1-g/5)*(1-a/.6*.5);ctx.strokeStyle=rgba(g?'#c81e0a':'#ff7a4a',ga);ctx.lineWidth=g?12-g*2:14;ctx.lineCap='round';
      ctx.beginPath();ctx.ellipse(f.x,cy,R*.85,R*.36,0,an,an+.9);ctx.stroke();if(!g){ctx.strokeStyle=rgba('#fff0d8',ga);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,cy,R*.85,R*.36,0,an+.2,an+.9);ctx.stroke();}}ctx.lineCap='butt';}
  rv2Glow(f.x,cy,R,.25*al,'#ff3a1a');
  const r=seeded(f.seed||831);for(let i=0;i<fxN(14);i++){const an=r()*6.283,v=100+r()*80,t=a,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(120*t-200*t*t);ctx.fillStyle=rgba(i%3?'#6a4a3a':'#ff7a4a',1-a);ctx.fillRect(px-2.5,py-2.5,5,4);}
  rv2Ring(f.x,f.y,(a-.2)/.5,200,'#ff4a2a',9);};
FXK.rv2Gash=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,L=24,al=a<.6?1:(1-a)/.4,k=Math.min(1,a/.15);
  rv2Tear(f.x-L,cy-L,f.x-L+2*L*k,cy-L+2*L*k,5,RV2_TEAR,al);if(a>.08){const k2=Math.min(1,(a-.08)/.15);rv2Tear(f.x+L,cy-L,f.x+L-2*L*k2,cy-L+2*L*k2,-5,RV2_TEAR,al);}
  rv2Glow(f.x,cy,30,.5*al,'#ff6a2a');};
if(typeof rvRampage==='function'){const _rp=rvRampage;rvRampage=function(){const r=_rp.apply(this,arguments);if(!P)return r;
  fxF({k:'rv2Whirl',x:P.x,y:P.y,o:P,dur:1});rv2Shake(.3);
  if(typeof mobs!=='undefined')for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<=95)fxF({k:'rv2Gash',x:m.x,y:m.y,h:fxSz(m),dur:.7,t0:now+.15+Math.random()*.15});
  fxSnd(t0=>{for(let i=0;i<8;i++)noise({ft:'bandpass',f:500+i*150,f2:1500,dur:.08,vol:.3,q:1.2,t:t0+i*.07});tone({f:60,f2:30,dur:.5,vol:.5,t:t0+.35});});return r;};}

// ---------------- Cataclysm ----------------
FXK.wb2Quake=(f,a)=>{const R=f.r||140,r=seeded(f.seed||841),al=a<.7?1:(1-a)/.3;
  if(a>.2&&a<.45)rv2Edge(.35*(1-(a-.2)/.25),'#8a1a06');
  rv2Glow(f.x,f.y,R*1.1,.45*al*Math.min(1,a*4),'#ff6a1a');
  if(a>.22){const k=(a-.22)/.78;
    // magma geysers bursting up along the fissure
    for(let i=0;i<5;i++){const gx=f.x-R*.8+i*R*.4+(r()-.5)*20,gy=f.y+(r()-.5)*R*.3,st=i*.05,q=Math.max(0,Math.min(1,(k-st)/.5));if(q<=0)continue;
      const h=(34+r()*16)*Math.sin(q*Math.PI),w=10;{const sh=(26+r()*14)*Math.min(1,q*2.2)*(q>.75?(1-q)/.25:1),sx=gx+(i%2?-9:9),sw=7+r()*3;if(sh>1){ctx.fillStyle=rgba('#6a5240',al);ctx.strokeStyle=rgba('#2a1a10',al);ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(sx-sw,gy+2);ctx.lineTo(sx-sw*.3,gy-sh*.6);ctx.lineTo(sx+1,gy-sh);ctx.lineTo(sx+sw*.5,gy-sh*.45);ctx.lineTo(sx+sw,gy+2);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=rgba('#8e745a',al);ctx.beginPath();ctx.moveTo(sx-sw*.3,gy-sh*.6);ctx.lineTo(sx+1,gy-sh);ctx.lineTo(sx-sw*.1,gy);ctx.lineTo(sx-sw*.7,gy);ctx.closePath();ctx.fill();}}rv2Glow(gx,gy-h*.4,18,.4*al,'#ff7a1a');rv2Flame(gx,gy,h,w,now*12+i,'#e0400a','#ffd06a',.85*(1-q*.3)*al);rv2Glow(gx,gy,20,.6*al,'#ff8a2a');
      for(let j=0;j<3;j++){const vx=(r()-.5)*70,vy=-(80+r()*50),t=q*.9,px=gx+vx*t,py=gy+vy*t+240*t*t;if(py>gy)continue;ctx.fillStyle=rgba(j%2?'#ff9a3a':'#ffe08a',1-q);ctx.beginPath();ctx.arc(px,py,2.6,0,7);ctx.fill();}}
    // boulders thrown out
    for(let i=0;i<fxN(8);i++){const an=r()*6.283,v=110+r()*90,t=k*1.1,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(200*t-300*t*t);if(t>.75)continue;const s=6+r()*6;
      ctx.save();ctx.translate(px,py);ctx.rotate(k*7+i);ctx.fillStyle=rgba('#5a4030',al);ctx.strokeStyle=rgba('#2a1a10',al);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-s,0);ctx.lineTo(-s*.4,-s*.8);ctx.lineTo(s*.7,-s*.6);ctx.lineTo(s,s*.3);ctx.lineTo(0,s*.7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
    rv2Ring(f.x,f.y,k/.5,R*1.6,'#ff7a2a',10);rv2Ring(f.x,f.y,(k-.12)/.6,R*1.9,'#8a6a50',8);}};
if(typeof wbCataclysm==='function'){const _wc=wbCataclysm;wbCataclysm=function(x,y){const r=_wc.apply(this,arguments);if(x==null)return r;
  fxF({k:'wb2Quake',x,y,r:140,dur:1.5});setTimeout(()=>rv2Shake(.6),280);
  fxSnd(t0=>{const b=t0+.3;tone({f:38,f2:20,dur:1,vol:.6,t:b});for(let i=0;i<5;i++)noise({ft:'bandpass',f:250,f2:700,dur:.25,vol:.3,q:1,t:b+.1+i*.1});});return r;};}

// ---------------- Execution ----------------
FXK.wb2Doom=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,low=f.low,chop=.55,col=low?'#ff2a1a':'#ff7a3a';
  if(a<chop){const q=a/chop;// darkness closing in over a red mark
    const g=ctx.createRadialGradient(f.x,cy,30,f.x,cy,160);g.addColorStop(0,'rgba(10,0,0,0)');g.addColorStop(.5,`rgba(10,0,0,${.35*q})`);g.addColorStop(1,'rgba(10,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,160,0,7);ctx.fill();
    ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.42);ctx.rotate(now*2);ctx.strokeStyle=rgba(col,.8*q);ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,34-q*8,0,7);ctx.stroke();
    for(let i=0;i<4;i++){ctx.rotate(1.571);ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(44-q*8,0);ctx.stroke();}ctx.restore();return;}
  const k=(a-chop)/(1-chop),al=1-k,s=low?1.4:1;
  if(k<.08&&low)rv2Flash('#ff3a1a',.3*(1-k/.08));
  // the split: a white-red blade of light straight down through the foe
  if(k<.35){const q=k/.35,w=(16*s)*(1-q);const g=ctx.createLinearGradient(0,cy-150,0,f.y+10);g.addColorStop(0,rgba(col,0));g.addColorStop(.7,rgba('#fff0e0',.95*(1-q)));g.addColorStop(1,rgba(col,.8*(1-q)));ctx.fillStyle=g;ctx.fillRect(f.x-w/2,cy-150,w,160+h);}
  rv2Glow(f.x,cy,60*s,.6*al,col);rv2Cracks(f.x,f.y,70*s,k*4,(f.seed||851)+3,al,low?'#ff4a2a':null);
  rv2Ring(f.x,f.y,k/.6,120*s,col,8);
  if(low){const r=seeded(f.seed||853);for(let i=0;i<fxN(16);i++){const an=r()*6.283,v=60+r()*90,px=f.x+Math.cos(an)*v*k,py=cy+Math.sin(an)*v*k*.6-40*k;ctx.fillStyle=rgba(i%2?'#ff4a1a':'#ffc06a',al);ctx.beginPath();ctx.arc(px,py,2.2,0,7);ctx.fill();}}};
if(typeof wbExecution==='function'){const _we=wbExecution;wbExecution=function(t,low){const r=_we.apply(this,arguments);if(!t)return r;
  fxF({k:'wb2Doom',x:t.x,y:t.y,h:fxSz(t),low,dur:1.1});setTimeout(()=>rv2Shake(low?.45:.25),550);
  fxSnd(t0=>{tone({f:low?40:55,f2:22,dur:.6,vol:.5,t:t0+.56});if(low)noise({ft:'lowpass',f:600,f2:80,dur:.8,vol:.45,t:t0+.56});});return r;};}

// ---------------- Ruinbreaker ----------------
function rv2Hammer(x,y,s,al){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;
  ctx.fillStyle='rgba(255,140,60,.25)';ctx.beginPath();ctx.ellipse(0,-30,40,48,0,0,7);ctx.fill();
  ctx.strokeStyle='#4a2a14';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,-78);ctx.stroke();
  ctx.fillStyle='#6a6a74';ctx.strokeStyle='#2a1a10';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-26,-14,52,26,4);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ff8a3a';ctx.fillRect(-26,-3,52,4);ctx.fillStyle='#9a9aa4';ctx.fillRect(-24,-12,48,5);ctx.restore();}
FXK.wb2Ruin=(f,a)=>{const h=f.h||14,fall=.2;
  if(a<fall){const q=a/fall;rv2Hammer(f.x,f.y-(1-q*q)*200,1.4,.5+q*.5);ctx.fillStyle=rgba('#000000',.3*q);ctx.beginPath();ctx.ellipse(f.x,f.y,34*q,14*q,0,0,7);ctx.fill();return;}
  const k=(a-fall)/(1-fall),al=k<.6?1:(1-k)/.4;
  if(k<.08)rv2Flash('#ffd0a0',.35*(1-k/.08));
  if(k<.3)rv2Hammer(f.x,f.y+4,1.4,1-k/.3);
  ctx.fillStyle=rgba('#2a1408',.5*al);ctx.beginPath();ctx.ellipse(f.x,f.y,48,20,0,0,7);ctx.fill();
  rv2Glow(f.x,f.y,90,.5*al,'#ff6a1a');rv2Cracks(f.x,f.y,120,k*4,(f.seed||861)+4,al,'#ff8a2a');
  for(let i=0;i<8;i++){const an=i/8*6.283,x=f.x+Math.cos(an)*36,y=f.y+Math.sin(an)*15;rv2Flame(x,y,(30+(i%3)*10)*(1-k),6,now*10+i,'#e0400a','#ffd06a',.85*al);}
  const r=seeded(f.seed||863);for(let i=0;i<fxN(14);i++){const an=r()*6.283,v=80+r()*100,t=k,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(180*t-260*t*t);ctx.fillStyle=rgba(i%3?'#6a5040':'#ff8a3a',1-k);ctx.fillRect(px-3,py-3,6,5);}
  rv2Ring(f.x,f.y,k/.45,170,'#ffb06a',10);rv2Ring(f.x,f.y,(k-.08)/.5,150,'#ff5a2a',6);rv2Ring(f.x,f.y,(k-.16)/.6,200,'#8a6a50',7);};
if(typeof SKILLS!=='undefined'&&SKILLS.ruinbreaker&&SKILLS.ruinbreaker.run){const _rb=SKILLS.ruinbreaker.run;SKILLS.ruinbreaker.run=function(l,t){
  try{if(t&&!t.dead){fxF({k:'wb2Ruin',x:t.x,y:t.y,h:fxSz(t),dur:1.2});setTimeout(()=>{rv2Shake(.5);rv2Stop(80);},230);
    fxSnd(t0=>{noise({ft:'bandpass',f:300,f2:1200,dur:.22,vol:.25,q:1,t:t0});const b=t0+.24;tone({f:45,f2:20,dur:.9,vol:.7,t:b});noise({ft:'lowpass',f:1400,f2:120,dur:.8,vol:.55,t:b});anvilClang(b,260,.14,.5);});}}catch(e){}
  return _rb.apply(this,arguments);};}
