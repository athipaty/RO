"use strict";
/* ================= Tempest Sage and Voidcaller (the Mystic's masters): their own look and sound (v2.3.246) =================
   Tempest Sage
   - Thunder Lance: a crackling javelin of white-violet light flies at the monster, and a jagged bolt from the sky
     strikes it where it lands, with sparks crawling over the ground.
   - Meteor: a burning rock with a long fiery tail falls out of the sky while its shadow grows on the ground; it hits
     with a white flash, molten cracks, flying rocks, embers and smoke.
   - Tempest: a ring of wind streaks whirls around the hero, clouds turn overhead, and bolts strike the ground all round.
   - Time Stop: a great clock face lights up on the ground, its hands race round and stop dead with a tick, and a
     pale gold ripple freezes everything near.
   Voidcaller
   - Life Drain: a dark orb trailing tendrils flies at the monster, and a ribbon of crimson drops streams back from
     it into the hero.
   - Void Rift: an eye-shaped tear in the air opens over the area, pulling motes into it in a spiral over a dark
     circle, then snaps shut with a flash.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

const msBolt=(x0,y0,x1,y1,seed,w,col,al)=>{const r=seeded(seed),n=8;ctx.strokeStyle=rgba(col,al);ctx.lineWidth=w;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x0,y0);
  for(let i=1;i<n;i++){const k=i/n;ctx.lineTo(x0+(x1-x0)*k+(r()-.5)*18,y0+(y1-y0)*k);}ctx.lineTo(x1,y1);ctx.stroke();ctx.lineJoin='miter';};

// ================= Tempest Sage =================
function tsLanceShot(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty),tt=performance.now()/1000;ctx.rotate(an);
  if(!window.LITE){ctx.shadowColor='#b8a8ff';ctx.shadowBlur=14;}ctx.fillStyle='#f4f0ff';ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(4,-3.5);ctx.lineTo(-20,-1.5);ctx.lineTo(-20,1.5);ctx.lineTo(4,3.5);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#c8b8ff';ctx.lineWidth=1.3;for(let j=0;j<2;j++){ctx.beginPath();ctx.moveTo(-22,0);for(let i=1;i<=6;i++)ctx.lineTo(-22+i*6,Math.sin(tt*50+i*2+j*3)*5);ctx.stroke();}}
FXK.tsStrike=(f,a)=>{const h=f.h||14,top=f.y-260,al=a<.5?1:(1-a)/.5,fl=Math.floor(a*20);
  if(a<.45){if(!window.LITE){ctx.shadowColor='#c8b8ff';ctx.shadowBlur=16;}msBolt(f.x+10,top,f.x,f.y-h*.5,(f.seed||7)+fl,5,'#e8e0ff',al);msBolt(f.x+10,top,f.x,f.y-h*.5,(f.seed||7)+fl,2,'#ffffff',al);ctx.shadowBlur=0;}
  if(a<.2){ctx.fillStyle=rgba('#ffffff',.8*(1-a/.2));ctx.beginPath();ctx.arc(f.x,f.y-h*.5,14+a*120,0,7);ctx.fill();}
  const rnd2=seeded(f.seed||491);ctx.strokeStyle=rgba('#d8c8ff',al);ctx.lineWidth=1.4;for(let i=0;i<fxN(6);i++){const an=rnd2()*6.28,L=20+a*40;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);
    for(let s=1;s<=4;s++){x=f.x+Math.cos(an+(rnd2()-.5)*.6)*L*s/4;y=f.y+Math.sin(an+(rnd2()-.5)*.6)*L*s/4*.45;ctx.lineTo(x,y);}ctx.stroke();}};
function tsLanceCast(){fxSnd(t0=>{tone({type:'sawtooth',f:300,f2:1800,dur:.2,vol:.06,lp:3000,t:t0});noise({ft:'highpass',f:4000,dur:.15,vol:.12,t:t0});});}
function tsLanceHit(t){if(!t)return;fxF({k:'tsStrike',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.55});
  fxSnd(t0=>{noise({ft:'highpass',f:2500,dur:.12,vol:.6,t:t0});tone({type:'square',f:1600,f2:200,dur:.12,vol:.08,lp:4000,t:t0});tone({f:80,f2:40,dur:.5,vol:.4,t:t0+.02});noise({ft:'lowpass',f:500,f2:150,dur:.8,vol:.35,t:t0+.05});});}

FXK.tsMeteor=(f,a)=>{const R=150,fall=.5,rnd2=seeded(f.seed||499);
  if(a<fall){const k=a/fall,e=k*k,sx=f.x-200,sy=f.y-420,x=sx+(f.x-sx)*e,y=sy+(f.y-20-sy)*e;
    ctx.fillStyle=rgba('#000000',.15+.3*k);ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*50,(20+k*50)*.42,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#ff5a1a',.5+.4*k);ctx.lineWidth=2;ctx.setLineDash([8,6]);ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke();ctx.setLineDash([]);
    const dx=f.x-sx,dy=f.y-20-sy,dl=Math.hypot(dx,dy),ux=dx/dl,uy=dy/dl;for(let i=0;i<fxN(10);i++){const d=i*9,r=16-i*1.2;ctx.fillStyle=rgba(i<3?'#fff0a0':i<6?'#ff8a2a':'#a02a0a',(1-i/10)*.85);ctx.beginPath();ctx.arc(x-ux*d,y-uy*d,Math.max(2,r),0,7);ctx.fill();}
    if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=18;}ctx.fillStyle='#5a3020';ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#ff9a4a';ctx.beginPath();ctx.arc(x+4,y+3,5,0,7);ctx.fill();return;}
  const k=(a-fall)/(1-fall),al=k>.6?(1-k)/.4:1;
  if(k<.2){ctx.fillStyle=rgba('#fff8e0',.95*(1-k/.2));ctx.beginPath();ctx.ellipse(f.x,f.y-10,40+k*400,(40+k*400)*.5,0,0,7);ctx.fill();}
  ctx.fillStyle=rgba('#2a1008',.55*al);ctx.beginPath();ctx.ellipse(f.x,f.y,50,21,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#ff7a2a',al);ctx.lineWidth=2;for(let i=0;i<fxN(10);i++){const an=i*.628+rnd2()*.3;let x=f.x+Math.cos(an)*40,y=f.y+Math.sin(an)*17;ctx.beginPath();ctx.moveTo(x,y);
    for(let s=1;s<=3;s++){x=f.x+Math.cos(an+(rnd2()-.5)*.4)*(40+s*30*Math.min(1,k*3));y=f.y+Math.sin(an+(rnd2()-.5)*.4)*(17+s*13*Math.min(1,k*3));ctx.lineTo(x,y);}ctx.stroke();}
  const rr=R*Math.min(1,.3+k*1.4);ctx.strokeStyle=rgba('#ffb05a',.9*(1-k));ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,rr,rr*.42,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,sp=60+rnd2()*90,t=k*.9,x=f.x+Math.cos(an)*sp*t,y=f.y-10+Math.sin(an)*sp*t*.5-(130+rnd2()*80)*t+220*t*t;if(y>f.y+8)continue;
    ctx.fillStyle=rgba(i%3?'#6a4030':'#ff8a3a',al);ctx.fillRect(x-2.5,y-2.5,5,5);}
  if(!window.LITE)for(let i=0;i<fxN(8);i++){const x=f.x+(rnd2()-.5)*100,y=f.y-10-k*60*rnd2()-k*20;ctx.fillStyle=rgba('#6a6060',.35*(1-k));ctx.beginPath();ctx.arc(x,y,10+k*18,0,7);ctx.fill();}};
function tsMeteor(x,y){if(x==null)return false;fxF({k:'tsMeteor',x,y,dur:1.6});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.55);},800);
  fxSnd(t0=>{noise({ft:'bandpass',f:3000,f2:400,dur:.8,vol:.45,q:2,t:t0});tone({type:'sawtooth',f:200,f2:60,dur:.8,vol:.07,lp:900,t:t0});
    const b=t0+.8;tone({f:55,f2:22,dur:.9,vol:.55,t:b});noise({ft:'lowpass',f:2000,f2:150,dur:1,vol:.5,t:b});noise({ft:'bandpass',f:900,dur:.2,vol:.35,q:1,t:b});
    for(let i=0;i<10;i++)noise({ft:'bandpass',f:500+((i*7)%5)*250,dur:.06,vol:.18,q:2,t:b+.25+i*.08});});return true;}

FXK.tsStorm=(f,a)=>{const R=150,al=a<.1?a/.1:a>.75?(1-a)/.25:1,spin=a*9,rnd2=seeded(f.seed||503);
  ctx.lineCap='round';for(let i=0;i<fxN(16);i++){const r=R*(.35+.65*((i*.37)%1)),a0=spin*(1.4-r/R*.6)+i*1.7,len=.7+(i%3)*.25;
    ctx.strokeStyle=rgba(i%2?'#bfefff':'#ffffff',(.35+.35*(i%2))*al);ctx.lineWidth=2+(i%3);ctx.beginPath();ctx.ellipse(f.x,f.y-14,r,r*.42,0,a0,a0+len);ctx.stroke();}ctx.lineCap='butt';
  if(!window.LITE)for(let i=0;i<6;i++){const an=-spin*.6+i*1.05,x=f.x+Math.cos(an)*40,y=f.y-120+Math.sin(an)*12;ctx.fillStyle=rgba('#4a5a6a',.45*al);ctx.beginPath();ctx.ellipse(x,y,30,13,0,0,7);ctx.fill();}
  for(let j=0;j<5;j++){const st=.12+j*.13;if(a<st||a>st+.14)continue;const q=(a-st)/.14,an=rnd2()*6.28+j*1.3,d=R*(.4+rnd2()*.5),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42;
    if(!window.LITE){ctx.shadowColor='#9fe0ff';ctx.shadowBlur=12;}msBolt(x+8,f.y-125,x,y,(f.seed||9)+j*13+Math.floor(q*6),3.5,'#e8f8ff',1-q);ctx.shadowBlur=0;
    ctx.fillStyle=rgba('#e8f8ff',.7*(1-q));ctx.beginPath();ctx.ellipse(x,y,10+q*20,(10+q*20)*.45,0,0,7);ctx.fill();}};
function tsTempest(){if(!P)return false;fxF({k:'tsStorm',x:P.x,y:P.y,o:P,dur:1.4});
  fxSnd(t0=>{noise({ft:'bandpass',f:400,f2:1400,dur:1.1,vol:.8,q:1.5,t:t0});noise({ft:'bandpass',f:900,f2:500,dur:1.1,vol:.5,q:3,t:t0+.1});
    for(let j=0;j<5;j++){const s=t0+(.12+j*.13)*1.4;noise({ft:'highpass',f:2500,dur:.08,vol:.55,t:s});tone({f:70,f2:40,dur:.3,vol:.35,t:s+.02});}});return true;}

FXK.tsClock=(f,a)=>{const R=f.r||150,al=a<.12?a/.12:a>.78?(1-a)/.22:1,stop=.55,cy=f.y;ctx.save();ctx.globalAlpha=al;
  ctx.fillStyle='rgba(255,246,192,.12)';ctx.beginPath();ctx.ellipse(f.x,cy,R,R*.42,0,0,7);ctx.fill();
  ctx.strokeStyle='#fff0b0';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,cy,R,R*.42,0,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(f.x,cy,R*.88,R*.88*.42,0,0,7);ctx.stroke();
  for(let i=0;i<12;i++){const an=i*.5236,c=Math.cos(an),s=Math.sin(an),r0=R*(i%3?.8:.72);ctx.lineWidth=i%3?1.5:3;ctx.beginPath();ctx.moveTo(f.x+c*r0,cy+s*r0*.42);ctx.lineTo(f.x+c*R*.88,cy+s*R*.88*.42);ctx.stroke();}
  const sp=Math.min(a,stop)*30,hm=sp,hh=sp/12;const hand=(an,L,w)=>{ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(f.x,cy);ctx.lineTo(f.x+Math.cos(an-1.571)*L,cy+Math.sin(an-1.571)*L*.42);ctx.stroke();};
  ctx.strokeStyle='#fff6d8';hand(hm,R*.78,3);hand(hh,R*.5,5);ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.ellipse(f.x,cy,6,3,0,0,7);ctx.fill();ctx.restore();
  if(a>stop){const k=(a-stop)/(1-stop);if(k<.25){ctx.fillStyle=rgba('#fffbe8',.5*(1-k/.25));ctx.beginPath();ctx.ellipse(f.x,cy,R*1.1,R*.46,0,0,7);ctx.fill();}
    for(let j=0;j<2;j++){const q=k-j*.2;if(q<=0)continue;ctx.strokeStyle=rgba('#e8dca0',.8*(1-q));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,cy,R*(.3+q*.9),R*(.3+q*.9)*.42,0,0,7);ctx.stroke();}}};
function tsTimeStop(){if(!P)return false;fxF({k:'tsClock',x:P.x,y:P.y,o:P,r:150,dur:1.8});
  fxSnd(t0=>{for(let i=0;i<14;i++){const tt=t0+.98*(1-Math.pow(1-i/14,1.6));tone({type:'square',f:i%2?1800:2200,dur:.02,vol:.07,lp:5000,t:tt});}
    const s=t0+1;tone({type:'square',f:1400,dur:.03,vol:.12,lp:5000,t:s});noise({ft:'bandpass',f:3000,f2:300,dur:.5,vol:.25,q:2,t:s});
    [196,294,392].forEach((f,i)=>tone({type:'triangle',f,dur:1.4,vol:.14-i*.03,t:s+.05,send:true}));tone({type:'sine',f:98,dur:1.2,vol:.25,t:s+.05});});return true;}

// ================= Voidcaller =================
function vcOrbShot(s){const tt=performance.now()/1000;if(!window.LITE){ctx.shadowColor='#c070ff';ctx.shadowBlur=14;}ctx.fillStyle='#1a0a28';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#c070ff';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.stroke();const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty)+Math.PI;
  ctx.strokeStyle='rgba(192,112,255,.7)';for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(0,0);for(let i=1;i<=6;i++){const d=i*5,o=Math.sin(tt*16+i*.9+j*2)*(i*.9);ctx.lineTo(Math.cos(an)*d-Math.sin(an)*o,Math.sin(an)*d+Math.cos(an)*o);}ctx.stroke();}}
FXK.vcRibbon=(f,a)=>{const h=f.h||14,s=fxAt(f,f.tx,f.ty),sx=f.x,sy=f.y-h*.6,ex=s.x,ey=s.y-24,rnd2=seeded(f.seed||509);
  for(let i=0;i<fxN(18);i++){const st=i/18*.45,q=(a-st)/.5;if(q<=0||q>=1)continue;const e=q*q*(3-2*q),wob=Math.sin(q*Math.PI)*(14+rnd2()*16)*(i%2?1:-1),
      x=sx+(ex-sx)*e+wob*.3,y=sy+(ey-sy)*e-Math.sin(q*Math.PI)*30+wob*.2;ctx.fillStyle=rgba(i%3?'#b0203a':'#e05aa0',.9);ctx.beginPath();ctx.arc(x,y,2.5+rnd2()*2,0,7);ctx.fill();}
  if(a>.5){const k=(a-.5)/.5;ctx.strokeStyle=rgba('#e070b0',.8*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(ex,s.y,12+k*20,(12+k*20)*.42,0,0,7);ctx.stroke();
    ctx.fillStyle=rgba('#ff90c0',.3*(1-k));ctx.beginPath();ctx.arc(ex,ey,14+k*6,0,7);ctx.fill();}};
function vcDrainCast(){fxSnd(t0=>{noise({ft:'lowpass',f:300,f2:1200,dur:.3,vol:.35,t:t0});tone({type:'sine',f:180,f2:120,dur:.3,vol:.12,t:t0});});}
function vcDrainHit(t){if(!t||!P)return;fxF({k:'vcRibbon',x:t.x,y:t.y,o:t,h:fxSz(t),tx:P.x,ty:P.y,hero:1,dur:1});
  fxSnd(t0=>{tone({f:120,f2:60,dur:.2,vol:.7,t:t0});noise({ft:'lowpass',f:200,f2:2200,dur:.6,vol:.8,t:t0+.05});tone({type:'sine',f:300,f2:600,dur:.55,vol:.2,t:t0+.05});
    tone({f:70,dur:.12,vol:.55,t:t0+.6});tone({f:66,dur:.14,vol:.45,t:t0+.78});tone({type:'triangle',f:1319,dur:.4,vol:.12,t:t0+.62,send:true});});}

FXK.vcTear=(f,a,noGround)=>{const R=f.r||130,al=a<.1?a/.1:a>.85?(1-a)/.15:1,open=a<.25?a/.25:a<.72?1:Math.max(0,1-(a-.72)/.08),cy=f.y-70,rnd2=seeded(f.seed||521);
  if(!noGround){ctx.fillStyle=rgba('#1a0a28',.45*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.fill();ctx.strokeStyle=rgba('#7a3aaa',.8*al);ctx.lineWidth=2;ctx.stroke();}
  for(let i=0;i<fxN(20);i++){const ph=(a*1.4+rnd2())%1,an=rnd2()*6.28+ph*4,d=R*(1-ph),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-ph*ph*(f.y-cy);
    ctx.fillStyle=rgba(i%2?'#e0a8ff':'#9a5ad8',al*(1-ph*.5));ctx.beginPath();ctx.arc(x,y,2+(1-ph)*1.5,0,7);ctx.fill();}
  if(open>0){const W=44*open+2,H=16*open+1;if(!window.LITE){ctx.shadowColor='#c070ff';ctx.shadowBlur=18;}ctx.fillStyle='#08020e';ctx.beginPath();ctx.moveTo(f.x-W,cy);ctx.quadraticCurveTo(f.x,cy-H*2,f.x+W,cy);ctx.quadraticCurveTo(f.x,cy+H*2,f.x-W,cy);ctx.fill();
    ctx.strokeStyle='#e0a8ff';ctx.lineWidth=2;ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle=rgba('#c070ff',.5);ctx.beginPath();ctx.ellipse(f.x,cy,4*open,H*.8,0,0,7);ctx.fill();}
  if(a>.72&&a<.86){const q=(a-.72)/.14;ctx.fillStyle=rgba('#f0d8ff',.9*(1-q));ctx.beginPath();ctx.ellipse(f.x,cy,10+q*70,4+q*14,0,0,7);ctx.fill();}};
function vcVoidRift(x,y){if(x==null)return false;fxF({k:'vcTear',x,y,r:130,dur:1.4});
  fxSnd(t0=>{tone({type:'sawtooth',f:55,dur:1,vol:.1,lp:400,t:t0});tone({type:'sawtooth',f:58,dur:1,vol:.1,lp:400,t:t0});noise({ft:'bandpass',f:2400,f2:300,dur:1,vol:.3,q:2,t:t0});
    const s=t0+1;tone({f:140,f2:50,dur:.25,vol:.5,t:s});noise({ft:'highpass',f:3000,dur:.15,vol:.4,t:s});tone({type:'triangle',f:1760,f2:880,dur:.4,vol:.06,t:s});});return true;}

// the base game's pillar, beam, burst, ring, nova and bolts give way to the above; the projectiles are dressed
function mmTrim(n0,ks){for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&!e.seed&&ks.includes(e.k))fx.splice(i,1);}}
fxOwnSound(['thunderlance','meteor','tempest','timestop','lifedrain','voidrift']);
const mmShot=(id,draw,spd,cast,hit,trim)=>{if(!SKILLS[id])return;const _r=SKILLS[id].run;SKILLS[id].run=function(l,t){const n0=shots.length;const r=_r.apply(this,arguments);try{cast();}catch(e){}
  for(let i=n0;i<shots.length;i++){const s=shots[i];if(s.to===t){s.draw=draw;s.spd=spd;const h0=s.onHit;s.onHit=function(){const f0=fx.length;const r2=h0&&h0.apply(this,arguments);try{mmTrim(f0,trim);hit(t);}catch(e){}return r2;};break;}}return r;};};
mmShot('thunderlance',s=>tsLanceShot(s),620,tsLanceCast,t=>tsLanceHit(t),['pillar']); // by name, so js/tempest2.js can redraw them
mmShot('lifedrain',s=>vcOrbShot(s),420,vcDrainCast,t=>vcDrainHit(t),[]); // by name, so js/voidcaller2.js can redraw them
for(const [id,ks] of [['meteor',['beam','killburst','ring']],['tempest',['nova','bolt']],['voidrift',['nova','ring']]])
  if(SKILLS[id]){const _r=SKILLS[id].run;SKILLS[id].run=function(){const n0=fx.length;const r=_r.apply(this,arguments);mmTrim(n0,ks);return r;};}
