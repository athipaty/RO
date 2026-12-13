"use strict";
/* ================= Sharpshooter (Ranger's second job): its own skills get their own look and sound (v2.3.230) =================
   (Rapid Fire is shared with the Wildstalker, so it looks and sounds the same there.)
   - Piercing Shot: golden aiming brackets close in on the target while the bow creaks, then a long golden arrow
     flies with a corkscrew trail; it bores through the target with a spinning ring, armour chips fly off and a
     streak of light bursts out behind.
   - Volley: a fan of arrows leaps up from the hero; over the area, rows of arrows sweep down in three waves from
     one side, stick in the ground in lines and kick up dust.
   - Rapid Fire: the bow flickers three times, slim green arrows fly with short blur trails, and each hit lights one
     of three pips over the target; the third flashes.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// a shoot() that dresses the hero's next arrows at one target, until a moment passes
const SPHK={t:null,until:0,draw:null,hit:null,spd:0};
{const _shSP=shoot;shoot=function(from,to,kind,col,onHit){
  if(from===P&&kind==='arrow'&&SPHK.t===to&&now<=SPHK.until&&typeof onHit==='function'){const hit=SPHK.hit,args=[...arguments];
    args[4]=function(){try{hit&&hit(to);}catch(e){}return onHit.apply(this,arguments);};const n0=shots.length,r=_shSP.apply(this,args);
    if(shots.length>n0){const s=shots[shots.length-1];if(SPHK.draw)s.draw=SPHK.draw;if(SPHK.spd)s.spd=SPHK.spd;}return r;}
  return _shSP.apply(this,arguments);};}
const SP_SHOOT=shoot;

// ---------- Piercing Shot ----------
FXK.spBrackets=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,R=h+30-Math.min(1,a/.6)*(14),al=a>.8?(1-a)/.2:1,rot=a*1.2;if(!window.LITE){ctx.shadowColor='#ffd060';ctx.shadowBlur=8;}
  ctx.strokeStyle=rgba('#ffe08a',.95*al);ctx.lineWidth=2.4;ctx.lineCap='round';for(let i=0;i<4;i++){const an=rot+i*1.5708;ctx.beginPath();ctx.arc(f.x,cy,R,an-.35,an+.35);ctx.stroke();
    ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*(R+6),cy+Math.sin(an)*(R+6));ctx.lineTo(f.x+Math.cos(an)*(R-6),cy+Math.sin(an)*(R-6));ctx.stroke();}
  ctx.shadowBlur=0;if(a>.55){const k=(a-.55)/.45;ctx.fillStyle=rgba('#ffffff',.9*(1-k));ctx.beginPath();ctx.arc(f.x,cy,3+k*6,0,7);ctx.fill();}};
function spArrow(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty),tt=performance.now()/1000;ctx.rotate(an);ctx.lineCap='round';
  for(let i=0;i<14;i++){const x=-6-i*3.2,y=Math.sin(tt*40-i*.9)*4.5*(1-i/16);ctx.fillStyle=rgba(i%2?'#ffe08a':'#fff6d0',.8-i*.05);ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.fill();}
  ctx.strokeStyle='#a07a3a';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(9,0);ctx.stroke();
  ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(-21,-4);ctx.lineTo(-13,0);ctx.lineTo(-21,4);ctx.closePath();ctx.fill();
  if(!window.LITE){ctx.shadowColor='#ffd060';ctx.shadowBlur=10;}ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.moveTo(15,0);ctx.lineTo(7,-4.5);ctx.lineTo(8,0);ctx.lineTo(7,4.5);ctx.closePath();ctx.fill();ctx.shadowBlur=0;}
FXK.spBore=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,dir=f.dir||1,rnd2=seeded(f.seed||263);ctx.lineCap='round';
  // the spinning ring the arrow drills through
  const rr=h*.8+a*10;ctx.save();ctx.translate(f.x,cy);ctx.scale(.45,1);ctx.strokeStyle=rgba('#ffe08a',1-a);ctx.lineWidth=3;for(let i=0;i<3;i++){const s0=a*14+i*2.09;ctx.beginPath();ctx.arc(0,0,rr,s0,s0+1.2);ctx.stroke();}ctx.restore();
  // the light that bursts out the far side
  const L=30+a*120,x0=f.x+dir*6;if(!window.LITE){ctx.shadowColor='#ffd060';ctx.shadowBlur=12;}const g=ctx.createLinearGradient(x0,cy,x0+dir*L,cy);g.addColorStop(0,rgba('#ffffff',.95*(1-a)));g.addColorStop(1,rgba('#ffe08a',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,cy-8*(1-a)-1.5);ctx.lineTo(x0+dir*L,cy);ctx.lineTo(x0,cy+8*(1-a)+1.5);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  // armour chips
  for(let i=0;i<fxN(7);i++){const an=(dir>0?0:3.14)+(rnd2()-.5)*2.2,d=a*(22+rnd2()*26),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.7+a*a*26;ctx.save();ctx.translate(x,y);ctx.rotate(a*8+i);
    ctx.fillStyle=rgba(i%2?'#d0d0d8':'#9a9aa6',1-a);ctx.fillRect(-4.5,-3,9,6);ctx.restore();}
  if(a<.2){ctx.fillStyle=rgba('#fff6d0',.9*(1-a/.2));ctx.beginPath();ctx.arc(f.x,cy,8+a*60,0,7);ctx.fill();}};
function spPierceHit(t){if(!t)return;const dir=P&&t.x<P.x?-1:1;fxF({k:'spBore',x:t.x,y:t.y,h:fxSz(t),dir,dur:.55});if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+50);
  fxSnd(t0=>{tone({f:150,f2:60,dur:.18,vol:.45,t:t0});noise({ft:'highpass',f:2500,dur:.08,vol:.4,t:t0});anvilClang(t0+.01,1300,.12,.3);noise({ft:'bandpass',f:4000,f2:1500,dur:.3,vol:.15,q:2,t:t0+.03});});}
function spPierceCast(t){if(!t)return;fxF({k:'spBrackets',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.75});
  fxSnd(t0=>{for(let i=0;i<5;i++)tone({type:'square',f:180+i*25,dur:.04,vol:.04,lp:1500,t:t0+i*.08});tone({f:1800,f2:2600,dur:.45,vol:.03,t:t0});});}
function spPierceLoose(){fxSnd(t0=>{rgTwang(t0,1.3);noise({ft:'bandpass',f:3000,f2:6000,dur:.3,vol:.2,q:4,t:t0+.02});tone({f:2400,f2:1400,dur:.35,vol:.04,t:t0+.03});});}

// ---------- Volley ----------
FXK.spFan=(f,a)=>{const dir=f.dir||1;ctx.lineCap='round';for(let i=0;i<fxN(7);i++){const an=-1.57+dir*(-.5+i*.17),d=10+a*170,x=f.x+Math.cos(an)*d,y=f.y-26+Math.sin(an)*d;
  ctx.strokeStyle=rgba('#f0f0b0',(1-a)*.9);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-Math.cos(an)*18,y-Math.sin(an)*18);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle=rgba('#ffffff',1-a);ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill();}};
// one wave: a row of arrows sweeping down at a slant, then standing in the ground
FXK.spWave=(f,a)=>{const R=f.r||150,rnd2=seeded(f.seed||269),fall=.4,n=fxN(9),row=f.row||0;ctx.lineCap='round';
  for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*2,gx=f.x+u*R*.85+(rnd2()-.5)*14,gy=f.y+(row-1)*R*.28+(rnd2()-.5)*10,lag=Math.abs(u)*.08,k=Math.min(1,Math.max(0,(a-lag)/fall));if(k<=0)continue;
    if(k<1){const sx=gx-70*(1-k),sy=gy-150*(1-k);ctx.strokeStyle=rgba('#f4f0c0',.5);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(sx-14,sy-30);ctx.lineTo(sx,sy);ctx.stroke();
      ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx-7,sy-15);ctx.lineTo(sx,sy);ctx.stroke();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(sx,sy,2,0,7);ctx.fill();continue;}
    const t2=(a-lag-fall)/(1-fall-lag),al=t2>.7?Math.max(0,(1-t2)/.3):1;ctx.strokeStyle=rgba('#7a5a2a',al);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx-6,gy-13);ctx.stroke();
    ctx.fillStyle=rgba('#f0f4e8',al);ctx.beginPath();ctx.moveTo(gx-6,gy-13);ctx.lineTo(gx-10,gy-16);ctx.lineTo(gx-5,gy-17);ctx.closePath();ctx.fill();
    if(t2<.35){const p=t2/.35;ctx.fillStyle=rgba('#c8b088',.45*(1-p));ctx.beginPath();ctx.ellipse(gx,gy,5+p*12,(5+p*12)*.45,0,0,7);ctx.fill();}}};
function spVolley(x,y){if(x==null||!P)return false;const dir=x>=P.x?1:-1;fxF({k:'spFan',x:P.x,y:P.y,o:P,dir,dur:.35});
  fxF({k:'rgMark',x,y,r:150,dur:1.3});for(let w=0;w<3;w++){fxF({k:'spWave',x,y,r:150,row:w,dur:1.1,t0:now+.25+w*.16,seed:600+w*11});
    setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.05);},(.25+w*.16+.42)*1000);}
  fxSnd(t0=>{for(let i=0;i<5;i++)rgTwang(t0+i*.035,.7);noise({ft:'bandpass',f:800,f2:3000,dur:.35,vol:.3,q:1,t:t0+.05});
    for(let w=0;w<3;w++){const s=t0+.25+w*.16;noise({ft:'highpass',f:1500,f2:4000,dur:.4,vol:.25,t:s});for(let k=0;k<5;k++){const h=s+.4+k*.025;tone({f:200+k*15,f2:90,dur:.06,vol:.18,t:h});noise({ft:'lowpass',f:1200,dur:.04,vol:.15,t:h});}}});return true;}

// ---------- Rapid Fire ----------
FXK.spFlicker=(f,a)=>{const dir=f.dir||1,al=a>.75?(1-a)/.25:1;for(let i=0;i<3;i++){const k=a*3-i;if(k<0||k>1.4)continue;const x=f.x+dir*(12+i*3),y=f.y-18;
  ctx.save();ctx.translate(x,y);ctx.scale(dir,1);if(!window.LITE){ctx.shadowColor='#c8f08a';ctx.shadowBlur=10;}ctx.strokeStyle=rgba('#dcffb0',Math.max(0,1-k)*al);ctx.lineWidth=3.4;ctx.beginPath();ctx.arc(-6,0,14,-1.1,1.1);ctx.stroke();
  ctx.strokeStyle=rgba('#ffffff',Math.max(0,1-k)*al);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-6+Math.cos(1.1)*14,-Math.sin(1.1)*14);ctx.lineTo(-6-(k<.3?k*30:0),0);ctx.lineTo(-6+Math.cos(1.1)*14,Math.sin(1.1)*14);ctx.stroke();ctx.restore();}};
function spQuick(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty);ctx.rotate(an);ctx.lineCap='round';
  const g=ctx.createLinearGradient(-30,0,0,0);g.addColorStop(0,rgba('#c8f08a',0));g.addColorStop(1,rgba('#e8ffd0',.7));ctx.strokeStyle=g;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(-4,0);ctx.stroke();
  ctx.strokeStyle='#7a6a3a';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-10,0);ctx.lineTo(7,0);ctx.stroke();ctx.fillStyle='#e8ffd0';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(5,-3);ctx.lineTo(5,3);ctx.closePath();ctx.fill();}
FXK.spPips=(f,a)=>{const h=f.h||14,y=f.y-h*2-28,al=a>.8?(1-a)/.2:1,n=f.n||1;for(let i=0;i<3;i++){const x=f.x+(i-1)*11,on=i<n;
  ctx.fillStyle=on?rgba(n===3?'#ffffff':'#c8f08a',al):rgba('#20301a',.5*al);ctx.strokeStyle=rgba('#e8ffd0',.9*al);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y-6);ctx.lineTo(x+5,y);ctx.lineTo(x,y+6);ctx.lineTo(x-5,y);ctx.closePath();ctx.fill();ctx.stroke();}
  if(n===3&&a<.35){const k=a/.35;if(!window.LITE){ctx.shadowColor='#c8f08a';ctx.shadowBlur=12;}ctx.strokeStyle=rgba('#e8ffd0',1-k);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,y,14+k*26,(14+k*26)*.5,0,0,7);ctx.stroke();ctx.shadowBlur=0;}};
const SPRF={t:null,n:0};
function spRapidHit(t){if(!t)return;if(SPRF.t!==t)SPRF.n=0;SPRF.t=t;SPRF.n=Math.min(3,SPRF.n+1);const n=SPRF.n,dir=P&&t.x<P.x?-1:1;
  for(let i=fx.length-1;i>=0;i--)if(fx[i].k==='spPips'&&fx[i].o===t)fx.splice(i,1);fxF({k:'spPips',x:t.x,y:t.y,o:t,h:fxSz(t),n,dur:n===3?.8:.5});fxF({k:'rgPierce',x:t.x,y:t.y,h:fxSz(t),dir,dur:.3});
  fxSnd(t0=>{tone({f:240+n*40,f2:110,dur:.07,vol:.3,t:t0});noise({ft:'bandpass',f:2500+n*400,dur:.05,vol:.25,q:2,t:t0});if(n===3)[1319,1976].forEach((f,i)=>tone({type:'triangle',f,dur:.25,vol:.06,t:t0+.02+i*.04,send:true}));});}
function spRapid(t){if(!t||!P)return false;const dir=t.x>=P.x?1:-1;SPRF.t=t;SPRF.n=0;fxF({k:'spFlicker',x:P.x,y:P.y,o:P,dir,dur:.42});
  fxSnd(t0=>{for(let i=0;i<3;i++){const s=t0+i*.11;tone({type:'triangle',f:260+i*40,f2:150,dur:.08,vol:.3,t:s});noise({ft:'bandpass',f:2800+i*300,f2:900,dur:.07,vol:.25,q:2,t:s});}});return true;}

fxOwnSound(['piercingshot','volley','rapidfire']);
if(SKILLS.piercingshot){const _r=SKILLS.piercingshot.run;SKILLS.piercingshot.run=function(l,t){
  // an aimed line shot has already flown (js/aimshot.js swaps shoot() out): the bore lands at once
  if(shoot!==SP_SHOOT){const r=_r.apply(this,arguments);try{spPierceLoose();spPierceHit(t);}catch(e){}return r;}
  SPHK.t=t;SPHK.until=now+.05;SPHK.draw=spArrow;SPHK.hit=spPierceHit;SPHK.spd=560;spPierceLoose();return _r.apply(this,arguments);};}
if(SKILLS.rapidfire){const _r=SKILLS.rapidfire.run;SKILLS.rapidfire.run=function(l,t){SPHK.t=t;SPHK.until=now+.5;SPHK.draw=spQuick;SPHK.hit=spRapidHit;SPHK.spd=0;return _r.apply(this,arguments);};}
if(SKILLS.volley){const _r=SKILLS.volley.run;SKILLS.volley.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='arrowfall'&&!fx[i].seed)fx.splice(i,1);return r;};}
