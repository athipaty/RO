"use strict";
// where a world point lands in an effect's drawing space (the canvas is shifted so f.x,f.y lands on screen)
function fxAt(f,x,y){const a=proj(x,y),b=proj(f.x,f.y);return {x:f.x+a.x-b.x,y:f.y+a.y-b.y};}
/* ================= Stormcaller (Arcanist's second job): its own skills get their own look and sound (v2.3.228) =================
   (These skills are shared with the Chronomancer, Tempest Sage and Timeweaver, so they look and sound the same there.)
   - Glacial Lance: the spell flies as a long crystal lance with a frosty trail; where it lands ice crystals burst up
     out of the ground, shards fly and a frost ring spreads.
   - Cinderfall: the sky over the spot glows red, burning rocks streak down one after another, each hitting with a
     splash of fire and a scorch mark, and embers hang in the air.
   - Haste: a golden clock dial spins up under the hero with its hand racing round, speed lines stream past and
     sparks fly off their heels.
   - Chain Lightning: a forked bolt jumps from the hero to the foe and on to each next foe in turn, with a bright
     spark burst at every hit.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Glacial Lance ----------
function scLance(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty),tt=performance.now()/1000;ctx.rotate(an);
  for(let i=1;i<=6;i++){const d=8+i*6,w=Math.sin(tt*20+i)*1.5;ctx.fillStyle=rgba('#e8f8ff',.5-i*.07);ctx.beginPath();ctx.arc(-d,w,3.5-i*.4,0,7);ctx.fill();}
  if(!window.LITE){ctx.shadowColor='#9fe0ff';ctx.shadowBlur=12;}ctx.fillStyle='#bfe8ff';ctx.strokeStyle='#ffffff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(2,-4);ctx.lineTo(-14,-2);ctx.lineTo(-18,0);ctx.lineTo(-14,2);ctx.lineTo(2,4);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-14,0);ctx.stroke();}
FXK.scIceBurst=(f,a)=>{const n=fxN(8),grow=Math.min(1,a/.2),shat=a>.65?(a-.65)/.35:0,rnd2=seeded(f.seed||223);ctx.lineJoin='round';
  for(let i=0;i<n;i++){const an=-1.57+(i-(n-1)/2)*.38+(rnd2()-.5)*.2,len=(30+rnd2()*28)*grow,w=5+rnd2()*3,bx=f.x+(i-(n-1)/2)*6,by=f.y;
    if(!shat){ctx.save();ctx.translate(bx,by);ctx.rotate(an+1.57);ctx.fillStyle=rgba('#bfe6ff',.9);ctx.strokeStyle='#ffffff';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(0,-len);ctx.lineTo(w,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
    else for(let k=0;k<2;k++){const sa=an+(k-.5)*1.2,d=shat*(16+k*10),x=bx+Math.cos(sa)*d,y=by-len*.5+Math.sin(sa)*d+shat*shat*30;ctx.fillStyle=rgba('#e8f8ff',1-shat);ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+2,y+2);ctx.lineTo(x-2,y+2);ctx.closePath();ctx.fill();}}
  const r=10+a*50;ctx.strokeStyle=rgba('#cfeeff',.8*(1-a));ctx.lineWidth=2.4*(1-a)+.6;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();};
function scLanceHit(t){if(!t)return;fxF({k:'scIceBurst',x:t.x,y:t.y,dur:.9});fxF({k:'flare',x:t.x,y:t.y,h:fxSz(t),col:'#9fe0ff',r:40,dur:.25});
  fxSnd(t0=>{noise({ft:'highpass',f:3000,dur:.12,vol:.4,t:t0});tone({f:120,f2:50,dur:.2,vol:.4,t:t0});for(let i=0;i<6;i++)tone({type:'triangle',f:2800-i*230+(i%2)*260,dur:.07,vol:.07,t:t0+.04+i*.03});noise({f:5000,dur:.25,vol:.12,t:t0+.05});});}
function scLanceCast(){fxSnd(t0=>{[1760,2349,2794].forEach((f,i)=>tone({f,dur:.35,vol:.05,t:t0+i*.03,send:true}));noise({ft:'bandpass',f:1500,f2:4000,dur:.3,vol:.35,q:1,t:t0});});}

// ---------- Cinderfall ----------
FXK.scSkyGlow=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1,g=ctx.createRadialGradient(f.x,f.y-140,10,f.x,f.y-140,140);g.addColorStop(0,rgba('#ff6a2a',.35*al));g.addColorStop(1,rgba('#ff6a2a',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-140,160,70,0,0,7);ctx.fill();ctx.fillStyle=rgba('#3a1a10',.18*al);ctx.beginPath();ctx.ellipse(f.x,f.y,130,55,0,0,7);ctx.fill();};
FXK.scRock=(f,a)=>{const fall=.45;if(a<fall){const k=a/fall,x=f.x+60*(1-k),y=f.y-200*(1-k),tt=performance.now()/1000;
    for(let i=1;i<=7;i++){const q=i*.05;ctx.fillStyle=rgba(i<3?'#ffd070':'#ff6a2a',.65-i*.08);ctx.beginPath();ctx.arc(x+60*q,y-200*q+Math.sin(tt*30+i)*1.5,7-i*.7,0,7);ctx.fill();}
    if(!window.LITE){ctx.shadowColor='#ff6a2a';ctx.shadowBlur=12;}ctx.fillStyle='#4a2a1a';ctx.strokeStyle='#ff9a3a';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<7;i++){const b=i*.9,r=7+(i%2)*2;ctx.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r);}ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
    const sr=4+k*12;ctx.fillStyle=rgba('#000000',.25*k);ctx.beginPath();ctx.ellipse(f.x,f.y,sr,sr*.42,0,0,7);ctx.fill();return;}
  const t=(a-fall)/(1-fall),rnd2=seeded(f.seed||227);ctx.fillStyle=rgba('#2a1408',.4*(1-t));ctx.beginPath();ctx.ellipse(f.x,f.y,20,8,0,0,7);ctx.fill();
  for(let i=0;i<fxN(8);i++){const an=-1.57+(rnd2()-.5)*2.6,len=(14+rnd2()*22)*Math.sin(Math.PI*Math.min(1,t*1.5)),w=4+rnd2()*3;ctx.fillStyle=rgba(i%2?'#ff7a2a':'#ffd060',.85*(1-t));
    ctx.beginPath();ctx.moveTo(f.x-w,f.y);ctx.quadraticCurveTo(f.x+Math.cos(an)*len*.5-w,f.y+Math.sin(an)*len*.5,f.x+Math.cos(an)*len,f.y+Math.sin(an)*len);ctx.quadraticCurveTo(f.x+Math.cos(an)*len*.5+w,f.y+Math.sin(an)*len*.5,f.x+w,f.y);ctx.fill();}
  if(t<.25){ctx.fillStyle=rgba('#fff0c0',.8*(1-t/.25));ctx.beginPath();ctx.ellipse(f.x,f.y-4,14+t*80,(14+t*80)*.45,0,0,7);ctx.fill();}};
function scCinderfall(x,y){if(x==null)return false;fxF({k:'scSkyGlow',x,y,dur:1.6});const spots=[[0,0],[-70,-20],[60,25],[-30,40],[40,-40],[-80,30],[85,-15],[10,-55]];
  spots.slice(0,fxN(8)).forEach(([dx,dy],i)=>{fxF({k:'scRock',x:x+dx,y:y+dy,dur:.85,t0:now+.1+i*.1,seed:400+i*13});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.06);},(.1+i*.1+.38)*1000);});
  fxF({k:'motes',x,y,col:'#ffb060',col2:'#ff5a1a',n:14,r:90,dur:1.4,t0:now+.5});
  fxSnd(t0=>{noise({ft:'lowpass',f:300,f2:900,dur:1.2,vol:.3,t:t0});for(let i=0;i<8;i++){const s=t0+.1+i*.1;tone({f:1400,f2:400,slide:.38,dur:.38,vol:.025,t:s});const h=s+.38;
    tone({f:80+i*4,f2:35,dur:.25,vol:.4,t:h});noise({ft:'lowpass',f:1800,f2:250,dur:.25,vol:.3,t:h});}});return true;}

// ---------- Haste ----------
FXK.scDial=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1,R=30;if(!window.LITE){ctx.shadowColor='#ffd27a';ctx.shadowBlur=10;}ctx.strokeStyle=rgba('#ffe08a',.9*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke();
  for(let i=0;i<12;i++){const an=i*.5236,x0=f.x+Math.cos(an)*R*.82,y0=f.y+Math.sin(an)*R*.82*.42,x1=f.x+Math.cos(an)*R,y1=f.y+Math.sin(an)*R*.42;ctx.lineWidth=i%3?1:2;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}
  const hand=a*a*40;ctx.lineWidth=2.4;ctx.strokeStyle=rgba('#ffffff',al);ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(hand)*R*.75,f.y+Math.sin(hand)*R*.75*.42);ctx.stroke();ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(hand/12)*R*.5,f.y+Math.sin(hand/12)*R*.5*.42);ctx.stroke();ctx.shadowBlur=0;};
FXK.scSpeed=(f,a)=>{const al=Math.sin(Math.PI*a),rnd2=seeded(f.seed||229);ctx.lineCap='round';for(let i=0;i<fxN(9);i++){const y=f.y-6-rnd2()*44,len=16+rnd2()*24,ph=(a*2.5+rnd2())%1,x=f.x+30-ph*80;
  ctx.strokeStyle=rgba(i%2?'#fff0a0':'#ffffff',.8*al*(1-Math.abs(ph-.5)*1.6));ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len,y);ctx.stroke();}
  for(let i=0;i<fxN(6);i++){const ph=(a*3+i/6)%1,x=f.x-(i%2?6:-6)-ph*18,y=f.y-2-ph*6;ctx.fillStyle=rgba('#ffd27a',(1-ph)*al);ctx.fillRect(x-1,y-1,2.2,2.2);}};
function scHaste(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'scDial',dur:1.3});fxF({...o,k:'scSpeed',dur:1.3,t0:now+.15});
  fxSnd(t0=>{let s=t0;for(let i=0;i<10;i++){const gap=.12*Math.pow(.8,i);tone({type:'square',f:i%2?1800:1500,dur:.02,vol:.05,lp:5000,t:s});s+=gap;}
    noise({ft:'bandpass',f:400,f2:3500,dur:.4,vol:.4,q:1,t:s});[1319,1760,2637].forEach((f,i)=>tone({f,dur:.6,vol:.07,t:s+.3+i*.06,send:true}));});return true;}

// ---------- Chain Lightning ----------
FXK.scChain=(f,a)=>{const pts=f.pts||[],hop=.09,rnd2=seeded((f.seed||233)+Math.floor(a*18));ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=1;i<pts.length;i++){const st=(i-1)*hop/f.dur,k=a-st;if(k<0)continue;const al=Math.max(0,1-k/(.5)),p0=pts[i-1],p1=pts[i],q0=fxAt(f,p0.x,p0.y),q1=fxAt(f,p1.x,p1.y),x0=q0.x,y0=q0.y-(p0.h||14)*.7,x1=q1.x,y1=q1.y-(p1.h||14)*.7;
    if(!window.LITE){ctx.shadowColor='#b8a8ff';ctx.shadowBlur=12;}for(const [w,c] of [[5,'#7a60e0'],[2,'#f0eaff']]){ctx.strokeStyle=rgba(c,al);ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);
      const r3=seeded((f.seed||233)+i*7+Math.floor(a*18));for(let s=1;s<8;s++){const q=s/8;ctx.lineTo(x0+(x1-x0)*q+(r3()-.5)*16,y0+(y1-y0)*q+(r3()-.5)*12);}ctx.lineTo(x1,y1);ctx.stroke();}ctx.shadowBlur=0;
    if(k<.3){const fl=1-k/.3;ctx.fillStyle=rgba('#ffffff',.85*fl);ctx.beginPath();ctx.arc(x1,y1,6+k*40,0,7);ctx.fill();for(let s=0;s<fxN(5);s++){const an=rnd2()*6.28,d=k*40;ctx.fillStyle=rgba('#e0d8ff',fl);ctx.fillRect(x1+Math.cos(an)*d-1,y1+Math.sin(an)*d-1,2.2,2.2);}}}};
function scChainLightning(l,t){if(!t||!P)return false;const pts=[{x:P.x,y:P.y,h:30},{x:t.x,y:t.y,h:fxSz(t)}];
  mobs.filter(m=>m!==t&&!m.dead&&Math.hypot(m.x-t.x,m.y-t.y)<=120).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y)).slice(0,1+Math.floor(l/3)).forEach(m=>pts.push({x:m.x,y:m.y,h:fxSz(m)}));
  const dur=.5+(pts.length-2)*.09;fxF({k:'scChain',x:t.x,y:t.y,pts,dur});
  fxSnd(t0=>{for(let i=1;i<pts.length;i++){const s=t0+(i-1)*.09;noise({ft:'highpass',f:2200+i*300,dur:.08,vol:.35,t:s});tone({type:'sawtooth',f:900+i*200,f2:150,dur:.09,vol:.07,lp:5000,t:s});tone({f:90,f2:40,dur:.12,vol:.25,t:s});}});return true;}

fxOwnSound(['glaciallance','cinderfall','haste','chainlightning']);
if(SKILLS.glaciallance){const _gl=SKILLS.glaciallance.run;SKILLS.glaciallance.run=function(l,t){const n0=shots.length;const r=_gl.apply(this,arguments);scLanceCast();
  for(let i=n0;i<shots.length;i++){const s=shots[i];if(s.to===t&&s.kind==='orb'){s.draw=scLance;s.spd=520;const hit=s.onHit;s.onHit=function(){try{scLanceHit(t);}catch(e){}return hit&&hit.apply(this,arguments);};break;}}return r;};}
if(SKILLS.cinderfall){const _r=SKILLS.cinderfall.run;SKILLS.cinderfall.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if((fx[i].k==='pillar'||fx[i].k==='ring')&&!fx[i].seed)fx.splice(i,1);return r;};}
if(SKILLS.chainlightning){const _r=SKILLS.chainlightning.run;SKILLS.chainlightning.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='bolt'&&!fx[i].seed)fx.splice(i,1);return r;};}
