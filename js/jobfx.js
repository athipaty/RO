"use strict";
/* ================= the job change: a moment to remember (v2.3.217, user request) =================
   Every job change (the first job, the second, the third) now plays one effect in the new job's own colour, bigger
   with each tier, on top of the light beam (or pillar) and the job name:
   1. specks of light rush in from all around and gather into the hero
   2. a bright flash, then two wings of light open behind the hero and fade
   3. a large sigil turns on the ground (two rings turning opposite ways, with spokes and runes)
   4. a crest (a winged diamond) rises over the head
   5. a shock ring rolls out and shooting sparks fly up and away
   Lite mode draws fewer bits. */
const jcCol=c=>{const k=CLASSES[c]||{};return {col:k.acc||k.col||'#ffd76a',col2:k.col||'#ffffff'};};
// 1. specks rushing in
FXK.jcGather=(f,a)=>{const rnd2=seeded(f.seed||41),n=fxN(14+f.tier*8);
  for(let i=0;i<n;i++){const st=rnd2()*.3,t=Math.min(1,Math.max(0,(a-st)/(1-st)));if(t<=0||t>=1)continue;const an=rnd2()*6.28,d0=110+rnd2()*80+f.tier*20,d=d0*(1-t*t),
    x=f.x+Math.cos(an)*d,y=f.y-20+Math.sin(an)*d*.55,tl=10+t*16;ctx.strokeStyle=rgba(i%3?f.col:'#ffffff',Math.sin(Math.PI*t));ctx.lineWidth=2.4;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an)*tl,y+Math.sin(an)*tl*.55);ctx.stroke();}};
// 2. wings of light behind the hero
FXK.jcWings=(f,a)=>{const open=a<.35?1-Math.pow(1-a/.35,3):1,al=a<.6?1:(1-a)/.4,span=(46+f.tier*12)*open,y=f.y-30;
  if(!window.LITE){ctx.shadowColor=f.col;ctx.shadowBlur=14;}
  for(const s of [-1,1])for(let q=0;q<4;q++){const len=span*(1-q*.16),lift=-.55+q*.32,ex=f.x+s*Math.cos(lift)*len,ey=y+Math.sin(lift)*len*.75;
    ctx.fillStyle=rgba(q%2?f.col:f.col2,al*(.55-q*.08));ctx.beginPath();ctx.moveTo(f.x+s*4,y+4);
    ctx.quadraticCurveTo(f.x+s*len*.45,y+Math.sin(lift)*len*.75-14,ex,ey);ctx.quadraticCurveTo(f.x+s*len*.4,y+Math.sin(lift)*len*.4+8,f.x+s*4,y+10);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba('#ffffff',al*.7);ctx.lineWidth=1.2;ctx.stroke();}
  ctx.shadowBlur=0;};
// 3. the ground sigil
FXK.jcSigil=(f,a)=>{const al=(a<.15?a/.15:1)*(a>.75?(1-a)/.25:1),R=(50+f.tier*14)*(a<.25?.6+a/.25*.4:1),rot=now*1.2;
  if(!window.LITE){ctx.shadowColor=f.col;ctx.shadowBlur=12;}ctx.strokeStyle=rgba(f.col,.95*al);ctx.lineWidth=2.4;
  ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.5,0,0,7);ctx.moveTo(f.x+R*.8,f.y);ctx.ellipse(f.x,f.y,R*.8,R*.4,0,0,7);ctx.moveTo(f.x+R*.45,f.y);ctx.ellipse(f.x,f.y,R*.45,R*.225,0,0,7);ctx.stroke();ctx.shadowBlur=0;
  ctx.lineWidth=1.6;ctx.strokeStyle=rgba(f.col2,.8*al);ctx.beginPath();
  for(let i=0;i<8;i++){const an=rot+i*.785;ctx.moveTo(f.x+Math.cos(an)*R*.45,f.y+Math.sin(an)*R*.225);ctx.lineTo(f.x+Math.cos(an)*R*.8,f.y+Math.sin(an)*R*.4);}ctx.stroke();
  ctx.fillStyle=rgba('#ffffff',al);for(let i=0;i<16;i++){const an=-rot*1.3+i*.3927,x=f.x+Math.cos(an)*R*.9,y=f.y+Math.sin(an)*R*.45;ctx.save();ctx.translate(x,y);ctx.scale(1,.5);ctx.rotate(an);
    if(i%2){ctx.beginPath();ctx.moveTo(0,-3.5);ctx.lineTo(2.5,0);ctx.lineTo(0,3.5);ctx.lineTo(-2.5,0);ctx.closePath();ctx.fill();}else ctx.fillRect(-.8,-3,1.6,6);ctx.restore();}};
// 4. the crest over the head: a winged diamond
FXK.jcCrest=(f,a)=>{const pop=a<.2?a/.2*1.15:a<.3?1.15-(a-.2)/.1*.15:1,al=a<.7?1:(1-a)/.3,s=(9+f.tier*2)*pop,x=f.x,y=f.y-50-a*6;
  ctx.save();ctx.translate(x,y);if(!window.LITE){ctx.shadowColor=f.col;ctx.shadowBlur=16;}
  ctx.fillStyle=rgba(f.col,.85*al);for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(sd*s*.6,0);ctx.quadraticCurveTo(sd*s*1.9,-s*.9,sd*s*2.4,-s*.2);ctx.quadraticCurveTo(sd*s*1.7,-s*.1,sd*s*1.9,s*.4);ctx.quadraticCurveTo(sd*s*1.2,s*.1,sd*s*.6,s*.3);ctx.closePath();ctx.fill();}
  ctx.fillStyle=rgba('#ffffff',al);ctx.beginPath();ctx.moveTo(0,-s*1.2);ctx.lineTo(s*.75,0);ctx.lineTo(0,s*1.2);ctx.lineTo(-s*.75,0);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=rgba(f.col,al);ctx.beginPath();ctx.moveTo(0,-s*.7);ctx.lineTo(s*.42,0);ctx.lineTo(0,s*.7);ctx.lineTo(-s*.42,0);ctx.closePath();ctx.fill();ctx.restore();};
// 5. shock ring and shooting sparks
FXK.jcShock=(f,a)=>{const r=20+a*(110+f.tier*20);ctx.strokeStyle=rgba('#ffffff',(1-a)*.9);ctx.lineWidth=5*(1-a*.7);ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.48,0,0,7);ctx.stroke();
  ctx.strokeStyle=rgba(f.col,(1-a)*.7);ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(f.x,f.y,r*.82,r*.39,0,0,7);ctx.stroke();};
FXK.jcSparks=(f,a)=>{const rnd2=seeded(f.seed||43);ctx.lineCap='round';
  for(let i=0;i<fxN(12+f.tier*6);i++){const an=-1.57+(rnd2()-.5)*2.4,sp=120+rnd2()*140,t=a*1.3,x=f.x+Math.cos(an)*sp*t,y=f.y-26+Math.sin(an)*sp*t+60*t*t,tl=12,al=(1-a)*(.6+.4*Math.sin(now*20+i));
    ctx.strokeStyle=rgba(i%3?f.col:'#ffffff',al);ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(an)*tl,y-Math.sin(an)*tl+4);ctx.stroke();}};
function jcFx(cls,tier){if(!P)return;const {col,col2}=jcCol(cls),o={x:P.x,y:P.y,o:P,col,col2,tier};const hit=now+.55;
  fxF({...o,k:'jcGather',dur:.6});fxF({...o,k:'flare',col,r:70+tier*10,h:22,dur:.4,t0:hit});fxF({...o,k:'jcWings',dur:2,t0:hit});
  fxF({...o,k:'jcSigil',dur:2.6,t0:hit-.15});fxF({...o,k:'jcCrest',dur:2,t0:hit+.1});fxF({...o,k:'jcShock',dur:.8,t0:hit});fxF({...o,k:'jcSparks',dur:1.4,t0:hit,o:null});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.2);},550);}
// every way a job changes: the first job, the second (promote), the third (ascend)
for(const [name,tier] of [['becomeJob',1],['promoteNow',2],['ascendNow',3]]){const f=window[name];if(typeof f!=='function')continue;
  window[name]=function(){const was=P&&P.cls,r=f.apply(this,arguments);try{if(P&&P.cls!==was&&P.cls!=='novice')jcFx(P.cls,tier);}catch(e){}return r;};}
