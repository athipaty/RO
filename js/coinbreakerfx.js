"use strict";
/* ================= Coinbreaker (Forgehand's second job): its own skills get their own look and sound (v2.3.236) =================
   - Coin Strike: a big coin flips spinning from the hero to the monster and the blow drives it in; it bursts into
     glinting shards and gold dust. Without the gold to pay, the coin is a dull grey one and only thuds.
   - Cart Crash: a laden cart charges through past the hero, wheels spinning and dust flying, crates and coins
     tumble off and a shock ring rolls out.
   - Jackpot: three reels spin over the monster and stop one by one; the better the roll, the better the line -
     a top roll lines up three stars and a fountain of coins bursts out, a poor one gives a mixed line and a puff.
   - Big Deal: a golden contract unrolls over the hero, a red wax seal stamps it, and it rolls up in sparkles.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

const cbCoinDraw=(x,y,r,spin,gold,al)=>{const sx=Math.max(.12,Math.abs(Math.cos(spin)));if(!window.LITE&&gold){ctx.shadowColor='#ffd84a';ctx.shadowBlur=8;}
  ctx.fillStyle=rgba(gold?'#ffd84a':'#9aa0a8',al);ctx.strokeStyle=rgba(gold?'#a07010':'#5a6068',al);ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x,y,r*sx,r,0,0,7);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  if(sx>.4){ctx.strokeStyle=rgba(gold?'#fff2b0':'#c8ccd2',al);ctx.beginPath();ctx.ellipse(x,y,r*sx*.6,r*.6,0,0,7);ctx.stroke();}};

// ---------- Coin Strike ----------
FXK.cbFlip=(f,a)=>{const s=fxAt(f,f.sx,f.sy),e={x:f.x,y:f.y-(f.h||14)*.7},fly=.45;
  if(a<fly){const k=a/fly,x=s.x+(e.x-s.x)*k,y=s.y-26+(e.y-s.y+26)*k-Math.sin(k*Math.PI)*40;cbCoinDraw(x,y,12,k*18,f.gold,1);return;}
  const k=(a-fly)/(1-fly),rnd2=seeded(f.seed||347);
  if(f.gold){for(let i=0;i<fxN(9);i++){const an=rnd2()*6.28,d=k*(24+rnd2()*36),x=e.x+Math.cos(an)*d,y=e.y+Math.sin(an)*d*.8+k*k*22;ctx.save();ctx.translate(x,y);ctx.rotate(k*8+i);
      ctx.fillStyle=rgba(i%2?'#ffd84a':'#fff2b0',1-k);ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(4.5,3);ctx.lineTo(-4.5,3);ctx.closePath();ctx.fill();ctx.restore();}
    for(let i=0;i<fxN(5);i++){const an=i*1.257+k,d=8+k*24;ctx.strokeStyle=rgba('#ffffff',1-k);ctx.lineWidth=1.4;const x=e.x+Math.cos(an)*d,y=e.y+Math.sin(an)*d,s2=3*(1-k)+1;ctx.beginPath();ctx.moveTo(x-s2,y);ctx.lineTo(x+s2,y);ctx.moveTo(x,y-s2);ctx.lineTo(x,y+s2);ctx.stroke();}
    if(k<.3){ctx.fillStyle=rgba('#fff2b0',.9*(1-k/.3));ctx.beginPath();ctx.arc(e.x,e.y,12+k*80,0,7);ctx.fill();}}
  else{cbCoinDraw(e.x+k*10,e.y+k*k*40,12,1.2+k*4,false,1-k);ctx.fillStyle=rgba('#c8c0b0',.5*(1-k));ctx.beginPath();ctx.arc(e.x,e.y,6+k*16,0,7);ctx.fill();}};
function cbCoinStrike(t,paid){if(!t||!P)return;fxF({k:'cbFlip',x:t.x,y:t.y,o:t,sx:P.x,sy:P.y,h:fxSz(t),gold:paid,dur:.55});
  fxSnd(t0=>{for(let i=0;i<5;i++)tone({type:'triangle',f:paid?3520:1400,dur:.03,vol:.05,t:t0+i*.05});const h=t0+.25;
    if(paid){tone({f:130,f2:55,dur:.18,vol:.45,t:h});[2637,3136,3951].forEach((f,i)=>tone({type:'triangle',f,dur:.35,vol:.07,t:h+.01+i*.03}));anvilClang(h,1760,.1,.6);noise({ft:'highpass',f:6000,dur:.3,vol:.1,t:h});}
    else{tone({f:110,f2:60,dur:.15,vol:.35,t:h});noise({ft:'lowpass',f:900,dur:.12,vol:.25,t:h});}});}

// ---------- Cart Crash ----------
FXK.cbCart=(f,a)=>{const dir=f.dir||1,run=Math.min(1,a/.6),x=f.x-dir*130+dir*260*run,y=f.y+6,al=a>.7?(1-a)/.3:1,rnd2=seeded(f.seed||353);
  if(!window.LITE)for(let i=0;i<6;i++){const dx=x-dir*(20+i*16),r=8+i*3;ctx.fillStyle=rgba('#b8a080',.35*al*(1-i/6));ctx.beginPath();ctx.arc(dx,y-4-i*2,r,0,7);ctx.fill();}
  ctx.save();ctx.translate(x,y-18);ctx.scale(dir,1);ctx.globalAlpha=al;ctx.fillStyle='#8a5a2a';ctx.strokeStyle='#4a2a10';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-24,-6);ctx.lineTo(24,-6);ctx.lineTo(20,8);ctx.lineTo(-20,8);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='#6a4018';ctx.beginPath();ctx.moveTo(-8,-6);ctx.lineTo(-8,8);ctx.moveTo(8,-6);ctx.lineTo(8,8);ctx.stroke();
  ctx.fillStyle='#c89a5a';ctx.fillRect(-18,-18,13,12);ctx.strokeRect(-18,-18,13,12);ctx.fillRect(-3,-15,11,9);ctx.strokeRect(-3,-15,11,9);
  ctx.fillStyle='#ffd84a';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(12+i*3,-8-(i%2)*3,2.5,0,7);ctx.fill();}
  for(const wx of [-14,14]){ctx.fillStyle='#5a3a18';ctx.beginPath();ctx.arc(wx,10,7,0,7);ctx.fill();ctx.strokeStyle='#c8a070';ctx.lineWidth=1.2;const sp=run*40;
    for(let s=0;s<3;s++){const an=sp+s*1.047;ctx.beginPath();ctx.moveTo(wx+Math.cos(an)*6,10+Math.sin(an)*6);ctx.lineTo(wx-Math.cos(an)*6,10-Math.sin(an)*6);ctx.stroke();}}
  ctx.strokeStyle='#4a2a10';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(36,4);ctx.stroke();ctx.restore();
  if(run>.4){const k=Math.min(1,(a-.24)/.76);for(let i=0;i<fxN(8);i++){const an=-1.57+(rnd2()-.5)*2.6,d=k*(30+rnd2()*40),bx=f.x+Math.cos(an)*d,by=f.y-10+Math.sin(an)*d*.7+k*k*50;
      ctx.save();ctx.translate(bx,by);ctx.rotate(k*6+i);if(i%3===0){ctx.fillStyle=rgba('#c89a5a',1-k);ctx.fillRect(-4,-4,8,8);}else cbCoinDraw(0,0,4,k*14+i,true,1-k);ctx.restore();}
    const r=20+k*90;ctx.strokeStyle=rgba('#e8c090',.8*(1-k));ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();}};
function cbCartCrash(){if(!P)return false;const t=P.target&&!P.target.dead?P.target:null,dir=t?(t.x>=P.x?1:-1):(P.face<0?-1:1);fxF({k:'cbCart',x:P.x,y:P.y,dir,dur:1});
  fxSnd(t0=>{for(let i=0;i<10;i++)noise({ft:'lowpass',f:500,dur:.06,vol:.25,t:t0+i*.05});tone({type:'sawtooth',f:55,dur:.5,vol:.08,lp:300,t:t0});
    const h=t0+.25;tone({f:80,f2:35,dur:.35,vol:.55,t:h});noise({ft:'bandpass',f:700,f2:300,dur:.3,vol:.5,q:1.2,t:h});for(let i=0;i<4;i++)noise({ft:'bandpass',f:1500+i*300,dur:.05,vol:.25,q:3,t:h+.04+i*.05});
    for(let i=0;i<7;i++)tone({type:'triangle',f:2600+Math.random()*1400,dur:.08,vol:.05,t:h+.15+i*.06+Math.random()*.03});});return true;}

// ---------- Jackpot ----------
const cbSym=(k,x,y,s,al)=>{ctx.save();ctx.translate(x,y);if(k===0){ctx.fillStyle=rgba('#ffd84a',al);ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.45:s,an=-1.57+i*.628;ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r);}ctx.closePath();ctx.fill();}
  else if(k===1)cbCoinDraw(0,0,s*.8,0,true,al);else if(k===2){ctx.fillStyle=rgba('#7fd3ff',al);ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.8,0);ctx.lineTo(0,s);ctx.lineTo(-s*.8,0);ctx.closePath();ctx.fill();}
  else{ctx.fillStyle=rgba('#ff7a5a',al);ctx.beginPath();ctx.arc(-s*.3,-s*.1,s*.45,0,7);ctx.arc(s*.3,-s*.1,s*.45,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-s*.72,0);ctx.lineTo(0,s*.8);ctx.lineTo(s*.72,0);ctx.closePath();ctx.fill();}ctx.restore();};
FXK.cbReels=(f,a)=>{const h=f.h||14,cy=f.y-h*2-34,W=18,line=f.line||[0,1,2],al=a<.08?a/.08:a>.85?(1-a)/.15:1;ctx.save();ctx.globalAlpha=al;
  ctx.fillStyle='#3a2a18';ctx.strokeStyle='#ffd84a';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(f.x-W*1.5-6,cy-14,W*3+12,28,5);ctx.fill();ctx.stroke();
  for(let i=0;i<3;i++){const x=f.x+(i-1)*W,stop=.25+i*.15,spinning=a<stop;ctx.fillStyle='#fff8e8';ctx.fillRect(x-W/2+1.5,cy-10,W-3,20);ctx.save();ctx.beginPath();ctx.rect(x-W/2+1.5,cy-10,W-3,20);ctx.clip();
    if(spinning){const off=(a*90+i*7)%4;for(let j=-1;j<3;j++)cbSym(Math.floor(off+j+i)%4,x,cy+(j-(off%1))*16,6,1);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x-W/2,cy-10,W,20);}
    else{const b=Math.min(1,(a-stop)/.06);cbSym(line[i],x,cy+(1-b)*-5,6.5,1);}ctx.restore();}
  if(f.top&&a>.6){const k=(a-.6)/.4;ctx.strokeStyle=rgba('#ffffff',1-k);ctx.lineWidth=2;ctx.strokeRect(f.x-W*1.5-6-k*6,cy-14-k*6,W*3+12+k*12,28+k*12);}ctx.restore();};
FXK.cbFountain=(f,a)=>{const h=f.h||14,rnd2=seeded(f.seed||359);for(let i=0;i<fxN(f.n||16);i++){const vx=(rnd2()-.5)*120,vy=-(90+rnd2()*90),t=a*1.1,x=f.x+vx*t,y=f.y-h+vy*t+180*t*t;if(y>f.y+6)continue;
  cbCoinDraw(x,y,4.5,a*20+i,true,a>.8?(1-a)/.2:1);}};
function cbJackpot(t,q){if(!t)return;const top=q>.85,good=q>.5,line=top?[0,0,0]:good?[1,1,2]:[2,3,1];fxF({k:'cbReels',x:t.x,y:t.y,o:t,h:fxSz(t),line,top,dur:1.3});
  if(good)fxF({k:'cbFountain',x:t.x,y:t.y,h:fxSz(t),n:top?22:10,dur:1,t0:now+.7});else fxF({k:'flare',x:t.x,y:t.y,col:'#c8c0b0',r:30,h:fxSz(t),dur:.3,t0:now+.7});
  fxSnd(t0=>{for(let i=0;i<14;i++)tone({type:'square',f:1100+(i%2)*200,dur:.015,vol:.03,lp:4000,t:t0+i*.04});for(let i=0;i<3;i++){const s=t0+(.25+i*.15)*1.3;tone({f:180,f2:110,dur:.08,vol:.3,t:s});noise({ft:'lowpass',f:1200,dur:.05,vol:.2,t:s});}
    const e=t0+.95;if(top){[1047,1319,1568,2093,2637].forEach((f,i)=>tone({type:'triangle',f,dur:.3,vol:.09,t:e+i*.07,send:true}));for(let i=0;i<10;i++)tone({type:'triangle',f:2600+Math.random()*1600,dur:.08,vol:.05,t:e+.3+i*.05});}
    else if(good){[1047,1319,1568].forEach((f,i)=>tone({type:'triangle',f,dur:.3,vol:.08,t:e+i*.07,send:true}));}else{tone({type:'triangle',f:392,dur:.2,vol:.1,t:e});tone({type:'triangle',f:330,f2:300,dur:.4,vol:.1,t:e+.18});}});}

// ---------- Big Deal ----------
FXK.cbScroll=(f,a)=>{const cy=f.y-62,open=a<.3?a/.3:a>.8?Math.max(0,1-(a-.8)/.15):1,W=40*open,al=a>.92?(1-a)/.08:1;if(open<=0)return;ctx.save();ctx.globalAlpha=al;
  if(!window.LITE){ctx.shadowColor='#ffd84a';ctx.shadowBlur=10;}ctx.fillStyle='#fff4d8';ctx.strokeStyle='#c8a050';ctx.lineWidth=1.5;ctx.fillRect(f.x-W,cy-14,W*2,28);ctx.strokeRect(f.x-W,cy-14,W*2,28);ctx.shadowBlur=0;
  ctx.fillStyle='#d8b060';for(const s of [-1,1]){ctx.beginPath();ctx.ellipse(f.x+s*W,cy,4,16,0,0,7);ctx.fill();}
  if(open>.9){ctx.strokeStyle='rgba(120,90,40,.7)';ctx.lineWidth=1.2;for(let i=0;i<3;i++){ctx.beginPath();const y=cy-7+i*6;ctx.moveTo(f.x-W+8,y);for(let x=f.x-W+8;x<f.x+W-18;x+=6)ctx.lineTo(x+3,y+(x%12?1.5:-1.5));ctx.stroke();}}
  if(a>.45){const k=Math.min(1,(a-.45)/.08),sx=f.x+W-12,sy=cy+5-(1-k)*30;ctx.fillStyle='#c0283a';ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?6.5:8,an=i*.628;ctx.lineTo(sx+Math.cos(an)*r,sy+Math.sin(an)*r);}ctx.closePath();ctx.fill();
    ctx.fillStyle='#ff8a8a';ctx.beginPath();ctx.arc(sx,sy,3.5,0,7);ctx.fill();if(k>=1&&a<.65){const q=(a-.53)/.12;ctx.strokeStyle=rgba('#ffe68a',1-q);ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx,sy,8+q*20,0,7);ctx.stroke();}}
  ctx.restore();if(a>.8){const k=(a-.8)/.2;for(let i=0;i<fxN(8);i++){const an=i*.785,d=10+k*30,x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.6;ctx.fillStyle=rgba('#fff2b0',1-k);ctx.fillRect(x-1.5,y-1.5,3,3);}}};
function cbBigDeal(){if(!P)return false;fxF({k:'cbScroll',x:P.x,y:P.y,o:P,dur:1.5});
  fxSnd(t0=>{noise({ft:'bandpass',f:1500,f2:4000,dur:.4,vol:.3,q:1.5,t:t0});const s=t0+.68;tone({f:140,f2:70,dur:.15,vol:.5,t:s});noise({ft:'lowpass',f:1200,dur:.08,vol:.3,t:s});
    tone({type:'triangle',f:2093,dur:.4,vol:.1,t:s+.12,send:true});tone({type:'triangle',f:2637,dur:.6,vol:.1,t:s+.22,send:true});noise({ft:'bandpass',f:1200,f2:3000,dur:.3,vol:.2,q:1.5,t:t0+1.2});});return true;}

fxOwnSound(['coinstrike','cartcrash','jackpot','bigdeal']);
if(SKILLS.coinstrike){const _r=SKILLS.coinstrike.run;SKILLS.coinstrike.run=function(l,t){const g0=P?P.gold:0;const r=_r.apply(this,arguments);try{cbCoinStrike(t,P&&P.gold<g0);}catch(e){}return r;};}
// the roll is the first random number the skill draws: it is read so the reels can show how lucky it was
if(SKILLS.jackpot){const _r=SKILLS.jackpot.run;SKILLS.jackpot.run=function(l,t){const mr=Math.random;let q=null;Math.random=function(){const v=mr.call(Math);if(q===null)q=v;return v;};
  let r;try{r=_r.apply(this,arguments);}finally{Math.random=mr;}try{cbJackpot(t,q===null?.5:q);}catch(e){}return r;};}
