"use strict";
/* ================= Nightblade (Shade's first job): its own skills get their own look and sound (v2.3.237) =================
   - Mortal Cut: a hair-thin crimson line is drawn across the monster, holds for a heartbeat, then splits open in a
     bright flash and a spray of dark red ink.
   - Killing Intent: the hero's shadow pools and rises, two narrow red slits open above them, and thin red lines
     rush inward to a single heartbeat ring.
   - Fan of Blades: the hero spins and a ring of small curved blades flies out all around, each one turning and
     leaving a pale trail, then glinting as it fades.
   - Shadow Double: a dark copy of the hero peels off to the side with a ripple and stays at their shoulder; while it
     lasts, each copied blow shows as an indigo after-slash.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Mortal Cut ----------
FXK.nbCut=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,L=h+26,an=-.55,c=Math.cos(an),s=Math.sin(an),rnd2=seeded(f.seed||401);
  const draw=Math.min(1,a/.18),open=a<.42?0:Math.min(1,(a-.42)/.2),fade=a>.7?(1-a)/.3:1;
  ctx.save();ctx.translate(f.x,cy);ctx.rotate(an);
  if(open<=0){ctx.strokeStyle=rgba('#ff3a5a',.95);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(-L+2*L*draw,0);ctx.stroke();
    if(draw>=1){ctx.fillStyle=rgba('#ffd0d8',.9);ctx.beginPath();ctx.arc(L,0,2.2,0,7);ctx.fill();}}
  else{const w=2+open*7;if(!window.LITE){ctx.shadowColor='#ff2a4a';ctx.shadowBlur=12;}
    ctx.fillStyle=rgba('#ffffff',fade);ctx.beginPath();ctx.moveTo(-L-open*10,0);ctx.quadraticCurveTo(0,-w,L+open*10,0);ctx.quadraticCurveTo(0,w,-L-open*10,0);ctx.fill();
    ctx.strokeStyle=rgba('#ff3a5a',fade);ctx.lineWidth=2;ctx.stroke();ctx.shadowBlur=0;}
  ctx.restore();
  if(open>0){const k=(a-.42)/.58;if(k<.25){ctx.fillStyle=rgba('#ffe0e6',.8*(1-k/.25));ctx.beginPath();ctx.arc(f.x,cy,10+k*90,0,7);ctx.fill();}
    for(let i=0;i<fxN(12);i++){const side=i%2?1:-1,along=(rnd2()-.5)*1.6*L,sp=20+rnd2()*40,d=k*sp,
        x=f.x+c*along-s*side*d,y=cy+s*along+c*side*d+k*k*30,r=(1.5+rnd2()*3)*(1-k*.5);
      ctx.fillStyle=rgba(i%3?'#8a1028':'#ff3a5a',(1-k));ctx.beginPath();ctx.ellipse(x,y,r*1.6,r,an+side*.4,0,7);ctx.fill();}}};
function nbMortalCut(t){if(!t||!P)return false;fxF({k:'nbCut',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.75});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.1);if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+50);},310);
  fxSnd(t0=>{noise({ft:'highpass',f:5000,f2:9000,dur:.12,vol:.12,t:t0});tone({type:'sine',f:4200,f2:3800,dur:.12,vol:.03,t:t0});
    const s=t0+.31;tone({type:'triangle',f:2960,f2:2700,dur:.5,vol:.08,t:s});tone({type:'triangle',f:4440,dur:.3,vol:.04,t:s});
    noise({ft:'bandpass',f:3000,f2:1200,dur:.18,vol:.35,q:1.5,t:s});tone({f:120,f2:45,dur:.22,vol:.5,t:s});noise({ft:'lowpass',f:600,dur:.25,vol:.18,t:s+.04});});return true;}

// ---------- Killing Intent ----------
FXK.nbIntent=(f,a)=>{const al=a<.1?a/.1:a>.75?(1-a)/.25:1,rnd2=seeded(f.seed||409);
  const pool=Math.min(1,a/.3);ctx.fillStyle=rgba('#1a0810',.55*al);ctx.beginPath();ctx.ellipse(f.x,f.y+2,18+pool*22,(18+pool*22)*.38,0,0,7);ctx.fill();
  for(let i=0;i<fxN(7);i++){const x=f.x+(rnd2()-.5)*44,ph=(a*1.6+rnd2())%1,y=f.y-ph*60,w=4+rnd2()*5;
    ctx.fillStyle=rgba('#2a0a14',.6*al*(1-ph));ctx.beginPath();ctx.ellipse(x,y,w*(1-ph*.5),w*1.8,0,0,7);ctx.fill();}
  if(a>.2){const k=Math.min(1,(a-.2)/.15),ey=f.y-66;for(const sd of [-1,1]){ctx.save();ctx.translate(f.x+sd*9,ey);ctx.rotate(sd*.32);
      if(!window.LITE){ctx.shadowColor='#ff2a4a';ctx.shadowBlur=10;}ctx.fillStyle=rgba('#ff4a6a',al);ctx.beginPath();ctx.ellipse(0,0,7,1.8*k+.2,0,0,7);ctx.fill();ctx.restore();}ctx.shadowBlur=0;}
  if(a>.3&&a<.62){const k=(a-.3)/.32;ctx.strokeStyle=rgba('#ff5a7a',.85*(1-k*.4));ctx.lineWidth=1.3;
    for(let i=0;i<fxN(14);i++){const an=i*.449+.2,r0=95-k*70,r1=r0+18;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*r0,f.y-30+Math.sin(an)*r0*.7);ctx.lineTo(f.x+Math.cos(an)*r1,f.y-30+Math.sin(an)*r1*.7);ctx.stroke();}}
  if(a>.58){const k=(a-.58)/.42;for(let j=0;j<2;j++){const q=k-j*.18;if(q<=0)continue;ctx.strokeStyle=rgba('#ff3a5a',.9*(1-q));ctx.lineWidth=3-j;ctx.beginPath();ctx.ellipse(f.x,f.y,14+q*56,(14+q*56)*.42,0,0,7);ctx.stroke();}}};
function nbKillingIntent(){if(!P)return false;fxF({k:'nbIntent',x:P.x,y:P.y,o:P,dur:1.3});
  fxSnd(t0=>{tone({type:'sawtooth',f:55,f2:58,dur:.7,vol:.08,lp:240,t:t0});tone({type:'sine',f:220,f2:440,dur:.65,vol:.05,t:t0+.1});tone({type:'sine',f:233,f2:466,dur:.65,vol:.04,t:t0+.1});
    noise({ft:'bandpass',f:400,f2:2400,dur:.5,vol:.12,q:2,t:t0+.3});const b=t0+.76;
    tone({f:70,f2:40,dur:.16,vol:.6,t:b});tone({f:62,f2:38,dur:.2,vol:.5,t:b+.22});tone({type:'triangle',f:1760,dur:.4,vol:.04,t:b});});return true;}

// ---------- Fan of Blades ----------
const nbBlade=(x,y,rot,s,al)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=rgba('#f4e8ee',al);ctx.strokeStyle=rgba('#8a3a50',al);ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(0,-s);ctx.quadraticCurveTo(s*.9,-s*.2,s*.25,s*.6);ctx.lineTo(0,s*.3);ctx.lineTo(-s*.25,s*.6);ctx.quadraticCurveTo(-s*.4,-s*.2,0,-s);ctx.fill();ctx.stroke();
  ctx.fillStyle=rgba('#5a2030',al);ctx.fillRect(-1.2,s*.3,2.4,s*.6);ctx.restore();};
FXK.nbFan=(f,a)=>{const n=fxN(12),out=Math.min(1,a/.45),ease=1-(1-out)*(1-out),R=100,al=a>.7?(1-a)/.3:1;
  if(a<.4){const k=a/.4;ctx.strokeStyle=rgba('#ffd0dc',.8*(1-k));ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y-14,22,10,0,k*9,k*9+4.2);ctx.stroke();}
  for(let i=0;i<n;i++){const an=i*6.283/n+.13,d=8+ease*(R-8),x=f.x+Math.cos(an)*d,y=f.y-12+Math.sin(an)*d*.6;
    if(!window.LITE&&out<1){const d0=Math.max(8,d-34),x0=f.x+Math.cos(an)*d0,y0=f.y-12+Math.sin(an)*d0*.6,g=ctx.createLinearGradient(x0,y0,x,y);
      g.addColorStop(0,'rgba(255,160,176,0)');g.addColorStop(1,rgba("#ffb8c8",.9));ctx.strokeStyle=g;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x,y);ctx.stroke();}
    nbBlade(x,y,a*30+i,9.5,al);
    if(out>=1&&a<.75){const k=(a-.45)/.3,s2=4*(1-k)+.5;ctx.strokeStyle=rgba('#ffffff',1-k);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-s2,y);ctx.lineTo(x+s2,y);ctx.moveTo(x,y-s2);ctx.lineTo(x,y+s2);ctx.stroke();}}};
function nbFanOfBlades(){if(!P)return false;fxF({k:'nbFan',x:P.x,y:P.y,dur:.85});
  fxSnd(t0=>{for(let i=0;i<8;i++)noise({ft:'bandpass',f:2400+i*250,dur:.06,vol:.45,q:3,t:t0+i*.03});tone({type:'triangle',f:900,f2:2400,dur:.3,vol:.14,t:t0});
    for(let i=0;i<6;i++)tone({type:'triangle',f:3000+((i*7)%5)*300,dur:.08,vol:.12,t:t0+.4+i*.04});noise({ft:'highpass',f:6000,dur:.25,vol:.22,t:t0+.38});});return true;}

// ---------- Shadow Double ----------
const nbShade=(x,y,dir,al)=>{ctx.save();ctx.translate(x,y);ctx.scale(dir,1);ctx.fillStyle=rgba('#1e1a32',al);ctx.strokeStyle=rgba('#9aa4e8',al*.9);ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(-9,0);ctx.lineTo(-7,-22);ctx.quadraticCurveTo(0,-30,7,-22);ctx.lineTo(9,0);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,-34,6.5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle=rgba('#c8d0ff',al);ctx.fillRect(1,-36,3,1.6);
  ctx.strokeStyle=rgba('#9aa4e8',al*.7);ctx.beginPath();ctx.moveTo(6,-18);ctx.lineTo(16,-26);ctx.stroke();ctx.restore();};
FXK.nbDouble=(f,a)=>{const peel=Math.min(1,a/.35),e=1-(1-peel)*(1-peel),dir=f.dir||1,al=a>.75?(1-a)/.25:1;
  for(let j=0;j<3;j++){const q=(a*1.4-j*.2);if(q<0||q>1)continue;ctx.strokeStyle=rgba('#8890c8',.7*(1-q));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,10+q*40,(10+q*40)*.4,0,0,7);ctx.stroke();}
  if(!window.LITE)for(let i=1;i<4;i++){const ee=Math.max(0,e-i*.15);nbShade(f.x-dir*ee*28,f.y,dir,.15*al*(1-i/4));}
  nbShade(f.x-dir*e*28,f.y,dir,.85*al);
  if(a>.35&&a<.7){const k=(a-.35)/.35;ctx.fillStyle=rgba('#c8d0ff',1-k);for(let i=0;i<fxN(6);i++){const an=i*1.05+k*2,d=6+k*20;ctx.fillRect(f.x-dir*28+Math.cos(an)*d-1,f.y-20+Math.sin(an)*d-1,2,2);}}};
FXK.nbEcho=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,al=1-a,dir=f.dir||1;nbShade(f.x-dir*(24-a*10),f.y,dir,.5*al);
  ctx.strokeStyle=rgba('#a8b0f0',al);ctx.lineWidth=5*(1-a)+1.5;ctx.beginPath();ctx.arc(f.x,cy,24+a*8,-2.4+a*.6,-.4+a*.6);ctx.stroke();
  ctx.strokeStyle=rgba('#e0e4ff',al);ctx.lineWidth=1;ctx.beginPath();ctx.arc(f.x,cy,20+a*8,-2.2+a*.6,-.6+a*.6);ctx.stroke();};
function nbShadowDouble(){if(!P)return false;fxF({k:'nbDouble',x:P.x,y:P.y,o:P,dir:P.face<0?-1:1,dur:1.1});
  fxSnd(t0=>{noise({ft:'bandpass',f:300,f2:2200,dur:.4,vol:.6,q:1.2,t:t0});tone({type:'sine',f:330,f2:660,dur:.4,vol:.16,t:t0});
    [659,784,988].forEach((f,i)=>{tone({type:'triangle',f,dur:.5,vol:.15,t:t0+.32+i*.06,send:true});tone({type:'triangle',f:f*1.012,dur:.5,vol:.12,t:t0+.34+i*.06,send:true});});});return true;}
// each blow the double copies: an indigo after-slash (in place of the plain ring) and a soft doubled swish
function nbDoubleHit(t){if(!t)return false;fxF({k:'nbEcho',x:t.x,y:t.y,o:t,h:fxSz(t),dir:P&&t.x<P.x?-1:1,dur:.45});
  fxSnd(t0=>{noise({ft:'bandpass',f:1800,f2:900,dur:.08,vol:.3,q:1.5,t:t0});tone({type:'triangle',f:988,dur:.08,vol:.08,t:t0});});return true;}

fxOwnSound(['mortalcut','killingintent','fanofblades','shadowdouble']);
