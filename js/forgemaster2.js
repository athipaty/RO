"use strict";
/* ================= Forgemaster skills look heavier (v2.3.346, user request; the damage is unchanged) =================
   Each keeps its own effect (js/forgemasterfx.js) and gains weight around it (drawing helpers from js/forge2.js):
   - Molten Core: a white-hot glow spreads under the pool; each of its three heaves throws up geysers of molten steel
     and a fountain of sparks, splits the ground in glowing cracks and rolls a shockwave out, with a jolt each time.
   - Meteor Hammer: a blazing trail streaks down the sky; on the hit a white flash, a pillar of white light, a crater,
     molten steel splashing out, a tall spray of sparks and three shockwaves, with a hit-stop and a hard shake.
   - World Rune: a great amber rune circle turns under the area with pillars of light at its points; when the rune
     wakes, spires of rock burst up round the edge, the ground splits in glowing amber cracks and dust rolls out.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function fm2Shake(t){if(typeof fg2Shake==='function')fg2Shake(t);}

// ---------------- Molten Core ----------------
FXK.fm2Core=(f,a)=>{const R=f.r||140,T=f.dur||1.8,al=a<.75?1:(1-a)/.25;
  if(a<.06&&typeof fg2Flash==='function')fg2Flash('#e8f8ff',.3*(1-a/.06));
  fg2Glow(f.x,f.y,R*1.15,.4*al,'#ff9a40');fg2Glow(f.x,f.y,R*.6,.45*al,'#ffffff');
  for(let w=0;w<3;w++){const st=w*.32/T,k=(a-st)/(.75/T);if(k<0||k>1)continue;const r=seeded((f.seed||971)+w*7);
    // geysers of molten steel
    for(let i=0;i<5;i++){const an=r()*6.283,d=R*(.15+r()*.6),gx=f.x+Math.cos(an)*d,gy=f.y+Math.sin(an)*d*.42,h=(80+r()*50)*Math.sin(k*Math.PI);
      fg2Glow(gx,gy-h*.4,28,.55*(1-k),'#ffb060');fg2Flame(gx,gy,h,11,now*12+i+w,'#ff8a2a','#fff6e0',.92*(1-k*.4));}
    fg2Sparks(f.x,f.y-4,k,fxN(14),(f.seed||971)+w,260,R*2.2,1);
    fg2Cracks(f.x,f.y,R*1.05,k*3,(f.seed||971)+w*3,(1-k)*al,'#bff0ff');
    fg2Ring(f.x,f.y,k,R*1.4,w===2?'#ffffff':'#9ae8ff',9);}};
if(typeof fmMoltenCore==='function'){const _mc=fmMoltenCore;fmMoltenCore=function(x,y){const r=_mc.apply(this,arguments);if(x==null)return r;
  fxF({k:'fm2Core',x,y,r:140,dur:1.8});for(let w=0;w<3;w++)setTimeout(()=>fm2Shake(w===2?.35:.2),w*320);
  fxSnd(t0=>{for(let w=0;w<3;w++)tone({f:45,f2:24,dur:.4,vol:.45,t:t0+w*.32});});return r;};}

// ---------------- Meteor Hammer ----------------
FXK.fm2Meteor=(f,a)=>{const h=f.h||14,hit=.12;
  if(a<hit){const q=a/hit,sx=f.x+90,sy=f.y-260,x=sx+(f.x-sx)*q,y=sy+(f.y-h-sy)*q;// the blazing trail
    const g=ctx.createLinearGradient(sx,sy,x,y);g.addColorStop(0,'rgba(255,140,60,0)');g.addColorStop(.7,'rgba(255,200,120,.6)');g.addColorStop(1,'rgba(255,255,255,.95)');
    ctx.strokeStyle=g;ctx.lineCap='round';ctx.lineWidth=22;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(x,y);ctx.stroke();ctx.lineWidth=8;ctx.strokeStyle=rgba('#ffffff',.9);ctx.beginPath();ctx.moveTo(x-(x-sx)*.15,y-(y-sy)*.15);ctx.lineTo(x,y);ctx.stroke();ctx.lineCap='butt';
    fg2Glow(x,y,40,.8,'#fff0d0');return;}
  const k=(a-hit)/(1-hit),al=k<.6?1:(1-k)/.4,r=seeded(f.seed||981);
  if(k<.08&&typeof fg2Flash==='function')fg2Flash('#ffffff',.4*(1-k/.08));
  if(k<.4){const q=k/.4,w=34*(1-q);const g=ctx.createLinearGradient(0,f.y-260,0,f.y);g.addColorStop(0,'rgba(154,232,255,0)');g.addColorStop(1,rgba('#ffffff',.9*(1-q)));ctx.fillStyle=g;ctx.fillRect(f.x-w/2,f.y-260,w,260);}
  ctx.fillStyle=rgba('#1a1410',.5*al);ctx.beginPath();ctx.ellipse(f.x,f.y,50,21,0,0,7);ctx.fill();fg2Glow(f.x,f.y,100,.5*al,'#9ae8ff');fg2Cracks(f.x,f.y,140,k*4,(f.seed||981)+1,al,'#e8faff');
  for(let i=0;i<fxN(14);i++){const an=r()*6.283,v=70+r()*90,t=k,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(160*t-250*t*t);if(t>.7)continue;ctx.fillStyle=rgba(i%2?'#bff0ff':'#ffffff',1-t/.7);ctx.beginPath();ctx.ellipse(px,py,3.6,2.6,an,0,7);ctx.fill();}
  fg2Sparks(f.x,f.y-h*.5,k,fxN(26),(f.seed||981)+2,340,280,1);
  fg2Ring(f.x,f.y,k/.45,200,'#ffffff',11);fg2Ring(f.x,f.y,(k-.08)/.5,170,'#9ae8ff',7);fg2Ring(f.x,f.y,(k-.16)/.6,230,'#8a7a6a',7);};
if(typeof fmMeteorHammer==='function'){const _mh=fmMeteorHammer;fmMeteorHammer=function(t){const r=_mh.apply(this,arguments);if(!t)return r;
  fxF({k:'fm2Meteor',x:t.x,y:t.y,h:fxSz(t),dur:1.2});setTimeout(()=>{fm2Shake(.45);if(typeof fg2Stop==='function')fg2Stop(80);},120);
  fxSnd(t0=>{tone({f:40,f2:18,dur:1,vol:.65,t:t0+.12});noise({ft:'lowpass',f:900,f2:70,dur:.9,vol:.5,t:t0+.12});});return r;};}

// ---------------- World Rune ----------------
FXK.fm2Rune=(f,a)=>{const R=f.r||110,wake=.35,al=a<.1?a/.1:a>.75?(1-a)/.25:1;
  if(typeof fg2Sigil==='function')fg2Sigil(f.x,f.y,R*1.25,now*.7,.9*al,'#ffc060');fg2Glow(f.x,f.y,R*1.2,.3*al,'#ffb040');
  // pillars of light at the six points of the rune
  for(let i=0;i<6;i++){const an=i/6*6.283+now*.7,x=f.x+Math.cos(an)*R*.9,y=f.y+Math.sin(an)*R*.9*.42,h=130*Math.min(1,a/wake)*(a>wake?1-(a-wake)/.65:1);if(h<=1)continue;
    const g=ctx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,rgba('#fff0c0',.8*al));g.addColorStop(1,rgba('#ffb040',0));ctx.fillStyle=g;ctx.fillRect(x-6,y-h,12,h);}
  if(a<wake)return;const k=(a-wake)/(1-wake),r=seeded(f.seed||991);
  if(k<.06&&typeof fg2Flash==='function')fg2Flash('#ffd890',.25*(1-k/.06));
  fg2Cracks(f.x,f.y,R*1.3,k*4,(f.seed||991)+1,al,'#ffc060');
  // spires of rock bursting up round the edge
  for(let i=0;i<10;i++){const an=i/10*6.283+.3,x=f.x+Math.cos(an)*R*1.05,y=f.y+Math.sin(an)*R*1.05*.42,st=i*.02,q=Math.max(0,Math.min(1,(k-st)/.3)),hh=(40+(i%3)*14)*Math.sin(Math.min(1,q)*Math.PI*.5)*(k>.7?1-(k-.7)/.3:1);if(hh<1)continue;
    ctx.fillStyle=rgba('#8a7458',al);ctx.strokeStyle=rgba('#3a2a18',al);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9,y);ctx.lineTo(x-2,y-hh);ctx.lineTo(x+3,y-hh*.85);ctx.lineTo(x+9,y);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=rgba('#ffc060',.8*al);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-1,y-hh*.2);ctx.lineTo(x,y-hh*.7);ctx.stroke();}
  for(let i=0;i<fxN(10);i++){const an=r()*6.283,d=R*(.4+k*.9),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-k*12;ctx.fillStyle=rgba('#c8b088',.35*(1-k));ctx.beginPath();ctx.arc(x,y,10+k*16,0,7);ctx.fill();}
  fg2Ring(f.x,f.y,k/.5,R*1.8,'#ffc060',10);fg2Ring(f.x,f.y,(k-.12)/.6,R*2,'#8a6a50',7);};
if(typeof fmWorldRune==='function'){const _wr=fmWorldRune;fmWorldRune=function(x,y){const r=_wr.apply(this,arguments);if(x==null)return r;
  fxF({k:'fm2Rune',x,y,r:110,dur:1.6});setTimeout(()=>fm2Shake(.4),520);
  fxSnd(t0=>{[392,523,659].forEach((f,i)=>tone({type:'triangle',f,dur:.7,vol:.08,t:t0+i*.08,send:true}));tone({f:42,f2:20,dur:.9,vol:.55,t:t0+.52});});return r;};}
