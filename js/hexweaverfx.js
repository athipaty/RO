"use strict";
/* ================= Hexweaver (Arcanist's second job): its own skills get their own look and sound (v2.3.229) =================
   (Stasis is shared with the Chronomancer and Timeweaver, so it looks and sounds the same there.)
   - Shadow Lance: the spell flies as a black spear edged in violet, trailing smoke; where it lands shadow thorns
     burst from the ground and stolen life drifts back to the hero as violet motes.
   - Hush Field: a dark hush spreads over the ground, ripples run inward instead of outward as the noise is swallowed,
     and ash-grey flakes settle slowly.
   - Soul Siphon: pale soul wisps spiral in from the edge of the area to the hero, a dark rim closes in, and each
     monster struck gives up a wisp of its own.
   - Curse of Frailty: a violet shell forms over the monster, cracks run across it and its pieces fall away.
   - Stasis: a six-sided prism of still time grows up around the monster, the specks inside stop where they are,
     and a bright line seals the top.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Shadow Lance ----------
function hxLance(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty),tt=performance.now()/1000;ctx.rotate(an);
  for(let i=1;i<=7;i++){const d=10+i*6,w=Math.sin(tt*14+i*1.3)*3;ctx.fillStyle=rgba(i%2?'#3a2050':'#7a4aa0',.55-i*.07);ctx.beginPath();ctx.arc(-d,w,5-i*.5,0,7);ctx.fill();}
  if(!window.LITE){ctx.shadowColor='#b07ad0';ctx.shadowBlur=12;}ctx.fillStyle='#1e1028';ctx.strokeStyle='#c8a0f0';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(6,-5);ctx.lineTo(4,-2);ctx.lineTo(-16,-2);ctx.lineTo(-20,0);ctx.lineTo(-16,2);ctx.lineTo(4,2);ctx.lineTo(6,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;}
FXK.hxThorns=(f,a)=>{const n=fxN(9),rnd2=seeded(f.seed||241),up=a<.25?a/.25:a>.6?Math.max(0,1-(a-.6)/.4):1;
  ctx.fillStyle=rgba('#1a0c24',.45*up);ctx.beginPath();ctx.ellipse(f.x,f.y,34,14,0,0,7);ctx.fill();
  for(let i=0;i<n;i++){const an=i/n*6.283+rnd2()*.4,d=8+rnd2()*22,bx=f.x+Math.cos(an)*d,by=f.y+Math.sin(an)*d*.42,len=(22+rnd2()*26)*up,lean=Math.cos(an)*.35,w=3+rnd2()*3;
    ctx.fillStyle=i%3?'#2a1638':'#3e2258';ctx.strokeStyle=rgba('#c8a0f0',.9*up);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(bx-w,by);ctx.quadraticCurveTo(bx+lean*len*.3,by-len*.6,bx+lean*len,by-len);ctx.lineTo(bx+w,by);ctx.closePath();ctx.fill();ctx.stroke();}
  if(a<.2){const k=a/.2;ctx.fillStyle=rgba('#d8b8ff',.7*(1-k));ctx.beginPath();ctx.ellipse(f.x,f.y-8,10+k*40,(10+k*40)*.5,0,0,7);ctx.fill();}};
// motes flowing from a world point (f.tx,f.ty) to the hero (the effect follows the hero)
FXK.hxDrain=(f,a)=>{const q=fxAt(f,f.tx,f.ty),sx=q.x,sy=q.y-(f.h||14)*.7,ex=f.x,ey=f.y-26,rnd2=seeded(f.seed||243),n=fxN(10),col=f.col||'#c58cff';
  for(let i=0;i<n;i++){const ph=a*1.6-i/n*.6;if(ph<0||ph>1)continue;const e=ph*ph*(3-2*ph),bend=(rnd2()-.5)*60,x=sx+(ex-sx)*e+Math.sin(ph*Math.PI)*bend*.4,y=sy+(ey-sy)*e-Math.sin(ph*Math.PI)*(20+bend*.3);
    ctx.fillStyle=rgba(col,.9*(1-Math.abs(ph-.5)));ctx.beginPath();ctx.arc(x,y,2.6,0,7);ctx.fill();ctx.fillStyle=rgba('#ffffff',.6*(1-ph));ctx.fillRect(x-.8,y-.8,1.6,1.6);}
  if(a>.55){const k=(a-.55)/.45;ctx.strokeStyle=rgba(col,.7*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y-14,12+k*18,(12+k*18)*.6,0,0,7);ctx.stroke();}};
function hxLanceHit(t){if(!t)return;fxF({k:'hxThorns',x:t.x,y:t.y,dur:.8});if(P)fxF({k:'hxDrain',x:P.x,y:P.y,o:P,tx:t.x,ty:t.y,h:fxSz(t),dur:.9,t0:now+.12});
  fxSnd(t0=>{tone({f:110,f2:40,dur:.3,vol:.45,t:t0});noise({ft:'lowpass',f:900,f2:200,dur:.3,vol:.35,t:t0});for(let i=0;i<4;i++)noise({ft:'bandpass',f:1200+i*500,dur:.06,vol:.18,q:3,t:t0+.02+i*.035});
    [523,659,784].forEach((f,i)=>tone({f,f2:f*1.5,dur:.45,vol:.035,t:t0+.18+i*.05,send:true}));});}
function hxLanceCast(){fxSnd(t0=>{noise({ft:'bandpass',f:500,f2:1800,dur:.32,vol:.4,q:1.5,t:t0});tone({type:'sawtooth',f:180,f2:90,dur:.3,vol:.06,lp:900,t:t0});tone({f:311,f2:293,dur:.4,vol:.05,t:t0,send:true});});}

// ---------- Hush Field ----------
FXK.hxHush=(f,a)=>{const R=f.r||90,sp=Math.min(1,a/.25),al=a>.7?(1-a)/.3:1,rnd2=seeded(f.seed||247);
  const g=ctx.createRadialGradient(f.x,f.y,4,f.x,f.y,R*sp);g.addColorStop(0,rgba('#2a1640',.42*al));g.addColorStop(.8,rgba('#3a2058',.3*al));g.addColorStop(1,rgba('#3a2058',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,R*sp+1,(R*sp+1)*.42,0,0,7);ctx.fill();
  for(let i=0;i<3;i++){const ph=(a*1.8+i/3)%1,r=R*(1-ph)*sp;if(r<6)continue;ctx.strokeStyle=rgba('#c9a8f0',.55*al*ph);ctx.lineWidth=1.6;ctx.setLineDash([6,5]);ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();}ctx.setLineDash([]);
  if(a<.3){const k=a/.3;ctx.strokeStyle=rgba('#e0ccff',.8*(1-k));ctx.lineWidth=3*(1-k)+.5;ctx.beginPath();ctx.ellipse(f.x,f.y,R*k,R*k*.42,0,0,7);ctx.stroke();}
  for(let i=0;i<fxN(16);i++){const an=rnd2()*6.283,d=rnd2()*R*.9,x=f.x+Math.cos(an)*d+Math.sin(a*4+i)*4,h0=30+rnd2()*40,y=f.y+Math.sin(an)*d*.42-h0*(1-Math.min(1,a*1.3+rnd2()*.2));
    ctx.fillStyle=rgba(i%2?'#b8aac8':'#8a78a0',.75*al);ctx.save();ctx.translate(x,y);ctx.rotate(a*3+i);ctx.fillRect(-2.2,-1,4.4,2);ctx.restore();}};
function hxHush(x,y){if(x==null)return false;fxF({k:'hxHush',x,y,r:(typeof WB_R!=='undefined'&&WB_R.hushfield)||90,dur:1.6});
  fxSnd(t0=>{noise({ft:'highpass',f:2500,f2:600,dur:.9,vol:.35,t:t0});tone({f:147,dur:1.1,vol:.12,t:t0+.05,send:true});tone({f:156,dur:1.1,vol:.06,t:t0+.05});
    tone({f:880,f2:440,slide:.6,dur:.6,vol:.04,t:t0+.1,send:true});noise({ft:'lowpass',f:400,dur:.5,vol:.15,t:t0+.4});});return true;}

// ---------- Soul Siphon ----------
FXK.hxSiphon=(f,a)=>{const R=f.r||115,al=a<.1?a/.1:a>.8?(1-a)/.2:1,rnd2=seeded(f.seed||251),rim=R*(1-a*.75);
  ctx.strokeStyle=rgba('#5a2a8a',.6*al);ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(f.x,f.y,rim,rim*.42,0,0,7);ctx.stroke();ctx.strokeStyle=rgba('#e0b0ff',.7*al);ctx.lineWidth=1.4;ctx.stroke();
  ctx.lineCap='round';for(let i=0;i<fxN(16);i++){const st=rnd2()*.4,ph=Math.min(1,Math.max(0,(a-st)/.55));if(ph<=0||ph>=1)continue;const an0=rnd2()*6.283,an=an0+ph*2.6,d=R*(1-ph),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-ph*22;
    const tx=f.x+Math.cos(an-.35)*(d+14),ty=f.y+Math.sin(an-.35)*(d+14)*.42-Math.max(0,ph-.08)*22;ctx.strokeStyle=rgba('#b070f0',.75*(1-ph*.4));ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke();ctx.strokeStyle=rgba('#f0e0ff',.8);ctx.lineWidth=2;ctx.stroke();
    if(!window.LITE){ctx.shadowColor='#d8b0ff';ctx.shadowBlur=10;}ctx.fillStyle=rgba('#ffffff',.95);ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.shadowBlur=0;}
  if(a>.6){const k=(a-.6)/.4;if(!window.LITE){ctx.shadowColor='#c58cff';ctx.shadowBlur=14;}ctx.fillStyle=rgba('#d8b0ff',.55*(1-k));ctx.beginPath();ctx.ellipse(f.x,f.y-22,10+k*16,14+k*20,0,0,7);ctx.fill();ctx.shadowBlur=0;}};
function hxSiphon(l){if(!P)return false;fxF({k:'hxSiphon',x:P.x,y:P.y,o:P,r:115,dur:1.1});let n=0;
  for(const m of mobs){if(n>=fxN(6))break;if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>115)continue;n++;fxF({k:'hxDrain',x:P.x,y:P.y,o:P,tx:m.x,ty:m.y,h:fxSz(m),col:'#e0c8ff',dur:.8,t0:now+.15+n*.05,seed:500+n*7});}
  fxSnd(t0=>{noise({ft:'bandpass',f:300,f2:2200,dur:.8,vol:.8,q:1.2,t:t0});tone({type:'sawtooth',f:73,dur:.9,vol:.16,lp:600,t:t0});tone({f:110,f2:55,dur:.8,vol:.3,t:t0});
    for(let i=0;i<4;i++)tone({f:700+i*150,f2:350+i*90,dur:.5,vol:.1,t:t0+.1+i*.12,send:true});tone({f:587,f2:880,dur:.4,vol:.14,t:t0+.7,send:true});});return true;}

// ---------- Curse of Frailty ----------
FXK.hxFrail=(f,a)=>{const s=(f.h||14)+14,cy=f.y-(f.h||14)*.8,rnd2=seeded(f.seed||253),form=Math.min(1,a/.15),crack=Math.min(1,Math.max(0,(a-.12)/.3)),fall=a>.6?(a-.6)/.4:0;
  if(!fall){if(!window.LITE){ctx.shadowColor='#c58cff';ctx.shadowBlur=12;}ctx.fillStyle=rgba('#8a4ac0',.38*form);ctx.strokeStyle=rgba('#ecd8ff',form);ctx.lineWidth=2.6;ctx.beginPath();ctx.ellipse(f.x,cy,s*form,s*1.15*form,0,0,7);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
    ctx.fillStyle=rgba('#ffffff',.35*form);ctx.beginPath();ctx.ellipse(f.x-s*.35,cy-s*.5,s*.25*form,s*.14*form,-.6,0,7);ctx.fill();
    if(crack){ctx.lineCap='round';ctx.lineJoin='round';const lines=[];for(let i=0;i<6;i++){let an=i*1.047+rnd2()*.4;const pts=[[f.x,cy]];for(let j=1;j<=4;j++){an+=(rnd2()-.5)*.8;const d=s*j/4*crack;pts.push([f.x+Math.cos(an)*d,cy+Math.sin(an)*d*1.15]);}lines.push(pts);}
      for(const [w,c] of [[3.4,'#2a1038'],[1.4,'#f4e4ff']]){ctx.strokeStyle=c;ctx.lineWidth=w;for(const pts of lines){ctx.beginPath();pts.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}}}
    return;}
  for(let i=0;i<fxN(12);i++){const an=i/12*6.283+rnd2()*.3,px=f.x+Math.cos(an)*s*.8,py=cy+Math.sin(an)*s*.9,vx=Math.cos(an)*28*fall,vy=fall*fall*70;
    ctx.save();ctx.translate(px+vx,py+vy);ctx.rotate(an+fall*4);ctx.fillStyle=rgba('#b080e0',.95*(1-fall));ctx.strokeStyle=rgba('#ffffff',.8*(1-fall));ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(-7,-4);ctx.lineTo(7,-3);ctx.lineTo(2,6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}};
function hxFrailty(t){if(!t)return false;fxF({k:'hxFrail',x:t.x,y:t.y,h:fxSz(t),dur:1.1});
  fxSnd(t0=>{[[466,494],[349,370]].forEach(([a,b],i)=>{tone({f:a,dur:.5,vol:.06,t:t0+i*.12,send:true});tone({f:b,dur:.5,vol:.05,t:t0+i*.12});});
    for(let i=0;i<5;i++)noise({ft:'highpass',f:3500-i*300,dur:.05,vol:.25,t:t0+.25+i*.05});tone({type:'triangle',f:2400,f2:1200,dur:.15,vol:.06,t:t0+.6});noise({ft:'bandpass',f:2500,dur:.3,vol:.12,q:2,t:t0+.62});});return true;}

// ---------- Stasis ----------
FXK.hxStasis=(f,a)=>{const s=(f.h||14)+18,H=(f.h||14)*3+26,grow=Math.min(1,a/.3),al=a>.75?(1-a)/.25:1,rnd2=seeded(f.seed||257),top=f.y-H*grow;
  const px=[0,1,2,3,4,5].map(i=>{const an=i*1.047+.52;return [f.x+Math.cos(an)*s,Math.sin(an)*s*.42];});
  ctx.fillStyle=rgba('#bfe6ff',.18*al);ctx.beginPath();ctx.moveTo(px[0][0],f.y+px[0][1]);for(const [x,y] of px)ctx.lineTo(x,f.y+y);for(let i=5;i>=0;i--)ctx.lineTo(px[i][0],top+px[i][1]);ctx.fill();
  ctx.strokeStyle=rgba('#eaf8ff',.85*al);ctx.lineWidth=1.3;ctx.beginPath();for(const i of [0,1,2,3]){ctx.moveTo(px[i][0],f.y+px[i][1]);ctx.lineTo(px[i][0],top+px[i][1]);}ctx.stroke();
  for(const yy of [f.y,top]){ctx.beginPath();px.forEach(([x,y],i)=>i?ctx.lineTo(x,yy+y):ctx.moveTo(x,yy+y));ctx.closePath();ctx.stroke();}
  for(let i=0;i<fxN(12);i++){const x=f.x+(rnd2()-.5)*s*1.5,y0=f.y-rnd2()*H,drift=a<.3?(.3-a)*30:0,y=y0-drift;if(y<top)continue;ctx.fillStyle=rgba(i%3?'#ffffff':'#ffe9a0',.9*al);ctx.fillRect(x-1.6,y-1.6,3.2,3.2);}
  if(a>.25&&a<.55){const k=(a-.25)/.3;if(!window.LITE){ctx.shadowColor='#ffffff';ctx.shadowBlur=10;}ctx.strokeStyle=rgba('#ffffff',1-k);ctx.lineWidth=3;ctx.beginPath();px.forEach(([x,y],i)=>i?ctx.lineTo(x,top+y):ctx.moveTo(x,top+y));ctx.closePath();ctx.stroke();ctx.shadowBlur=0;}};
function hxStasis(t){if(!t)return false;fxF({k:'hxStasis',x:t.x,y:t.y,h:fxSz(t),dur:1.6});
  fxSnd(t0=>{let s=t0;for(let i=0;i<6;i++){tone({type:'square',f:2200,dur:.015,vol:.1,lp:6000,t:s});s+=.07*Math.pow(1.45,i);}
    [988,1319,1568,1976].forEach((f,i)=>tone({type:'triangle',f,dur:1,vol:.07,t:t0+.05+i*.02,send:true}));noise({ft:'highpass',f:6000,dur:.6,vol:.1,t:t0});tone({f:196,dur:.25,vol:.25,t:s});});return true;}

fxOwnSound(['shadowlance','hushfield','soulsiphon','frailty','stasis']);
if(typeof ZONE_FX!=='undefined')ZONE_FX.hushfield=(l,x,y)=>hxHush(x,y);
if(SKILLS.shadowlance){const _sl=SKILLS.shadowlance.run;SKILLS.shadowlance.run=function(l,t){const n0=shots.length;const r=_sl.apply(this,arguments);hxLanceCast();
  for(let i=n0;i<shots.length;i++){const s=shots[i];if(s.to===t&&s.kind==='orb'){s.draw=hxLance;s.spd=480;const hit=s.onHit;s.onHit=function(){try{hxLanceHit(t);}catch(e){}return hit&&hit.apply(this,arguments);};break;}}return r;};}
const hxNoBase=(id,ks)=>{if(!SKILLS[id])return;const _r=SKILLS[id].run;SKILLS[id].run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(ks.includes(fx[i].k)&&!fx[i].seed)fx.splice(i,1);return r;};};
hxNoBase('soulsiphon',['nova']);hxNoBase('frailty',['ring']);
