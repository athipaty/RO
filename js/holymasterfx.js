"use strict";
/* ================= Dawnknight and Starseer (the Cleric's masters): their own look and sound (v2.3.248) =================
   Dawnknight
   - Dawnbreaker: a sun rises behind the hero and bursts; long golden rays sweep out over the ground with a wave of
     light and shards of gold flying off.
   - Solar Judgment: a ring of sun runes turns over the monster, a hammer of light comes down on it, a disc of sunlight
     spreads on the ground, and a few warm sparks drift back into the hero (the heal).
     Hundred Palms (merged into its button): small suns flash all over the monster, one per blow.
   - Last Breath: a gold wave rolls from the hero to the monster and it is swallowed by a huge sunburst with rays,
     cracks of light in the ground and a short screen shake; the more SP poured in, the bigger it gets.
   Starseer
   - Starfall: stars streak down from the night with sparkling tails, each lands with a four-pointed flash, and their
     landing points join up in lines like a constellation before fading.
     Thousand Moments (merged into its button): three waves of small stars over the area.
   - Resurgence: a spring of mint light wells up under the hero, arcs of it rise and fall like a fountain, and bright
     motes float up.
   - Constellation: seven stars light one by one around the hero, lines draw between them, and they settle into a slow
     turning crown of stars.
   - Revive: a ring of soft gold opens round the hero, and over each fallen friend a cross of light rises with drifting
     feathers of light.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

const hmStar=(x,y,r,al,col,rot)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.fillStyle=rgba(col,al);ctx.beginPath();
  for(let i=0;i<8;i++){const rr=i%2?r*.28:r,an=i*Math.PI/4;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr);}ctx.closePath();ctx.fill();ctx.restore();};
const hmSun=(x,y,r,al,rays,rot)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.fillStyle=rgba('#ffe27a',al*.8);
  for(let i=0;i<rays;i++){ctx.rotate(Math.PI*2/rays);ctx.beginPath();ctx.moveTo(r*.7,-r*.14);ctx.lineTo(r*1.5,0);ctx.lineTo(r*.7,r*.14);ctx.closePath();ctx.fill();}
  ctx.fillStyle=rgba('#fff6c8',al);ctx.beginPath();ctx.arc(0,0,r*.72,0,7);ctx.fill();ctx.restore();};

// ================= Dawnknight =================
FXK.dkDawn=(f,a)=>{const R=f.r||130,rnd2=seeded(f.seed||701),al=a<.6?1:(1-a)/.4,rise=Math.min(1,a/.25),cy=f.y-30-rise*26;
  if(a<.5){const k=a/.5,g=ctx.createRadialGradient(f.x,cy,4,f.x,cy,60);g.addColorStop(0,rgba('#fffbe0',.95*(1-k)));g.addColorStop(1,rgba('#ffc850',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,60,0,7);ctx.fill();
    hmSun(f.x,cy,14+k*8,1-k,12,a*2);}
  if(a>.2){const k=Math.min(1,(a-.2)/.45);ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.45);
    for(let i=0;i<16;i++){const an=i/16*Math.PI*2+.1,L=R*k;ctx.fillStyle=rgba(i%2?'#fff2a0':'#ffd76a',.55*al);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(an-.07)*L,Math.sin(an-.07)*L);ctx.lineTo(Math.cos(an+.07)*L,Math.sin(an+.07)*L);ctx.closePath();ctx.fill();}
    ctx.restore();ctx.strokeStyle=rgba('#fff6c0',.95*al*(1-k*.4));ctx.lineWidth=5*(1-k*.6);ctx.beginPath();ctx.ellipse(f.x,f.y,R*k,R*k*.45,0,0,7);ctx.stroke();}
  for(let i=0;i<fxN(12);i++){const an=rnd2()*6.28,q=Math.max(0,(a-.22)/.6);if(q<=0||q>1)continue;const d=20+q*R*(.7+rnd2()*.4);ctx.save();ctx.translate(f.x+Math.cos(an)*d,f.y-10+Math.sin(an)*d*.45-Math.sin(q*Math.PI)*30);ctx.rotate(an+q*8);
    ctx.fillStyle=rgba('#ffe27a',1-q);ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(2.5,0);ctx.lineTo(0,5);ctx.lineTo(-2.5,0);ctx.closePath();ctx.fill();ctx.restore();}};
function dkDawnbreaker(){if(!P)return false;fxF({k:'dkDawn',x:P.x,y:P.y,o:P,r:130,dur:1.1});
  fxSnd(t0=>{[262,330,392].forEach((f,i)=>tone({type:'sawtooth',f,f2:f*2,dur:.3,vol:(.08)*.8,lp:1800,t:t0+i*.02}));noise({ft:'bandpass',f:800,f2:4000,dur:.3,vol:(.35)*.8,q:1.5,t:t0});
    const b=t0+.25;tone({f:110,f2:50,dur:.35,vol:(.6)*.8,t:b});noise({ft:'lowpass',f:3000,f2:300,dur:.5,vol:(.5)*.8,t:b});[523,659,784,1047].forEach((f,i)=>tone({type:'triangle',f,dur:.9,vol:(.12-i*.02)*.8,t:b+.02,send:true}));});return true;}

FXK.dkSolar=(f,a)=>{const h=f.h||14,cy=f.y-h-46,al=a<.75?1:(1-a)/.25,hit=.35;
  ctx.save();ctx.translate(f.x,cy);ctx.rotate(a*3);for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);ctx.fillStyle=rgba('#ffd76a',.9*al*Math.min(1,a/.15));ctx.fillRect(22,-2.5,8,5);}
  ctx.strokeStyle=rgba('#fff2a0',.8*al);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,20,0,7);ctx.stroke();ctx.restore();
  {const gl=ctx.createRadialGradient(f.x,cy,2,f.x,cy,30);gl.addColorStop(0,rgba('#fff6c8',.7*al));gl.addColorStop(1,rgba('#ffd76a',0));ctx.fillStyle=gl;ctx.beginPath();ctx.arc(f.x,cy,30,0,7);ctx.fill();}
  if(a<hit){const k=a/hit,y=cy-30+k*k*(f.y-h*.5-cy+30);if(!window.LITE){ctx.shadowColor='#ffd76a';ctx.shadowBlur=16;}
    ctx.fillStyle=rgba('#ffe9a0',1);ctx.fillRect(f.x-4,y-70,8,46);ctx.fillStyle=rgba('#fff8dc',1);ctx.beginPath();ctx.roundRect?ctx.roundRect(f.x-18,y-28,36,26,4):ctx.rect(f.x-18,y-28,36,26);ctx.fill();ctx.shadowBlur=0;
    ctx.fillStyle=rgba('#e8b040',.9);ctx.fillRect(f.x-20,y-30,40,5);ctx.fillRect(f.x-20,y-7,40,5);hmSun(f.x,y-15,5,1,8,0);
    ctx.strokeStyle=rgba('#fff2a0',.5);ctx.lineWidth=2;for(const d of [-12,0,12]){ctx.beginPath();ctx.moveTo(f.x+d,y-40);ctx.lineTo(f.x+d,y-90);ctx.stroke();}return;}
  const k=(a-hit)/(1-hit);if(k<.2){ctx.fillStyle=rgba('#ffffff',.9*(1-k/.2));ctx.beginPath();ctx.arc(f.x,f.y-h*.5,10+k*120,0,7);ctx.fill();}
  const g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,80);g.addColorStop(0,rgba('#fff2a0',.6*(1-k)));g.addColorStop(1,rgba('#ffd76a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,80,34,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#fff6c0',.9*(1-k));ctx.lineWidth=3*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*70,(20+k*70)*.42,0,0,7);ctx.stroke();
  if(P&&k>.2){const s=fxAt(f,P.x,P.y),rnd2=seeded(f.seed||709);for(let i=0;i<fxN(6);i++){const q=Math.min(1,(k-.2-i*.05)/.5);if(q<=0||q>=1)continue;const e=q*q;
    const x=f.x+(s.x-f.x)*e+Math.sin(q*Math.PI)*(rnd2()-.5)*40,y=f.y-h*.5+(s.y-24-f.y+h*.5)*e-Math.sin(q*Math.PI)*30;ctx.fillStyle=rgba('#fff2a0',1-q*.5);ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}}};
function dkSolarJudgment(t){if(!t)return false;fxF({k:'dkSolar',x:t.x,y:t.y,o:t,h:fxSz(t),dur:1});
  fxSnd(t0=>{tone({type:'triangle',f:1047,dur:.3,vol:(.12)*0.8,t:t0,send:true});tone({type:'triangle',f:1568,dur:.3,vol:(.08)*0.8,t:t0+.08,send:true});noise({ft:'highpass',f:2500,f2:800,dur:.3,vol:(.2)*0.8,t:t0});
    const b=t0+.35;tone({f:120,f2:45,dur:.35,vol:(.7)*0.8,t:b});noise({ft:'lowpass',f:2500,f2:200,dur:.4,vol:(.55)*0.8,t:b});tone({type:'triangle',f:784,dur:.6,vol:(.12)*0.8,t:b+.02,send:true});
    [1319,1568,2093].forEach((f,i)=>tone({type:'sine',f,dur:.3,vol:(.05)*0.8,t:b+.3+i*.07,send:true}));});return true;}

FXK.dkPalms=(f,a)=>{const h=f.h||14,n=f.n||10,rnd2=seeded(f.seed||719);for(let i=0;i<n;i++){const st=i/n*.75,q=(a-st)/.22,x=f.x+(rnd2()-.5)*36,y=f.y-h*.6+(rnd2()-.5)*30;if(q<0||q>1)continue;
    hmSun(x,y,7+q*6,1-q,8,q*2);}
  if(a>.7){const k=(a-.7)/.3;ctx.strokeStyle=rgba('#ffd76a',.8*(1-k));ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y-h*.6,20+k*40,0,7);ctx.stroke();}};
function dkHundredPalms(t,l){if(!t)return false;const n=8+(l||1);fxF({k:'dkPalms',x:t.x,y:t.y,o:t,h:fxSz(t),n,dur:n*.055+.4});
  fxSnd(t0=>{for(let i=0;i<n;i++){noise({ft:'bandpass',f:1500+(i%3)*400,dur:.04,vol:(.4)*2.2,q:2,t:t0+i*.055});tone({f:180,f2:90,dur:.05,vol:(.25)*2.2,t:t0+i*.055});}
    tone({type:'triangle',f:1175,dur:.5,vol:(.1)*2.2,t:t0+n*.055,send:true});});return true;}

FXK.dkBreath=(f,a)=>{const h=f.h||14,p=f.pow||.5,S0=fxAt(f,f.sx,f.sy),sc=.7+p*.8,cy=f.y-h*.6,rnd2=seeded(f.seed||727);
  if(a<.2){const k=a/.2;for(let i=0;i<3;i++){const q=Math.min(1,k*1.2-i*.1);if(q<=0)continue;const x=S0.x+(f.x-S0.x)*q,y=S0.y-20+(cy-S0.y+20)*q;
    ctx.strokeStyle=rgba('#ffe27a',.9-i*.25);ctx.lineWidth=4-i;ctx.beginPath();ctx.arc(x,y,12+i*8,0,7);ctx.stroke();}}
  if(a>=.15){const k=(a-.15)/.85,al=k<.6?1:(1-k)/.4,R=(40+k*80)*sc;
    if(k<.15){ctx.fillStyle=rgba('#ffffff',.95*(1-k/.15));ctx.beginPath();ctx.arc(f.x,cy,30*sc+k*300*sc,0,7);ctx.fill();}
    ctx.save();ctx.translate(f.x,cy);ctx.rotate(k*.6);for(let i=0;i<16;i++){ctx.rotate(Math.PI/8);ctx.fillStyle=rgba(i%2?'#fff6c8':'#ffd76a',.7*al);ctx.beginPath();ctx.moveTo(R*.3,-4*sc);ctx.lineTo(R*(i%2?1.1:1.5),0);ctx.lineTo(R*.3,4*sc);ctx.closePath();ctx.fill();}ctx.restore();
    const g=ctx.createRadialGradient(f.x,cy,2,f.x,cy,R*.6);g.addColorStop(0,rgba('#fffbe0',.95*al));g.addColorStop(1,rgba('#ffd76a',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,R*.6,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#ffd060',al);ctx.lineWidth=3;for(let i=0;i<fxN(9);i++){const an=rnd2()*6.28;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);for(let s=1;s<=4;s++){x+=Math.cos(an+(rnd2()-.5)*.7)*16*sc*Math.min(1,k*3);y+=Math.sin(an+(rnd2()-.5)*.7)*7*sc*Math.min(1,k*3);ctx.lineTo(x,y);}ctx.stroke();}
    ctx.strokeStyle=rgba('#fff6c0',.9*(1-k));ctx.lineWidth=5*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*140*sc,(20+k*140*sc)*.42,0,0,7);ctx.stroke();}};
function dkLastBreath(t,frac){if(!t||!P)return false;const p=Math.max(.3,Math.min(1,frac==null?.6:frac));fxF({k:'dkBreath',x:t.x,y:t.y,o:t,h:fxSz(t),sx:P.x,sy:P.y,pow:p,dur:1.4});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.25+p*.2);if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+60);},200);
  fxSnd(t0=>{noise({ft:'bandpass',f:400,f2:2500,dur:.22,vol:(.45)*0.65,q:1.5,t:t0});const b=t0+.21;
    tone({f:70,f2:28,dur:.9,vol:(.45+p*.25)*0.65,t:b});noise({ft:'lowpass',f:3500,f2:150,dur:1,vol:(.45+p*.2)*0.65,t:b});noise({ft:'highpass',f:3000,dur:.12,vol:(.4)*0.65,t:b});
    [262,392,523,659,784].forEach((f,i)=>tone({type:'triangle',f,dur:1.4,vol:(.1-i*.012)*0.65,t:b+.05,send:true}));});return true;}

// ================= Starseer =================
FXK.ssFall=(f,a)=>{const R=f.r||140,rnd2=seeded(f.seed||733),n=f.n||7,waves=f.waves||1,pts=[];
  for(let w=0;w<waves;w++)for(let i=0;i<n;i++){const x=f.x+(rnd2()-.5)*R*1.6,y=f.y+(rnd2()-.5)*R*.7,st=w*.25+i*(.45/n)/waves,land=st+.18,sz=(f.small?9:15)+rnd2()*5;pts.push([x,y,land]);
    if(a<st)continue;if(a<land){const q=(a-st)/.18,sx=x+90*(1-q),sy=y-240*(1-q);const g=ctx.createLinearGradient(sx+45,sy-120,sx,sy);g.addColorStop(0,rgba('#9fd8ff',0));g.addColorStop(1,rgba('#e8f4ff',.9));
      ctx.strokeStyle=g;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(sx+45,sy-120);ctx.lineTo(sx,sy);ctx.stroke();hmStar(sx,sy,sz*.7,1,'#ffffff',q*3);continue;}
    const k=(a-land)/.35;if(k<.4){const gl=ctx.createRadialGradient(x,y-4,1,x,y-4,sz*3);gl.addColorStop(0,rgba('#e8f4ff',.8*(1-k/.4)));gl.addColorStop(1,rgba('#9fd8ff',0));ctx.fillStyle=gl;ctx.beginPath();ctx.arc(x,y-4,sz*3,0,7);ctx.fill();}
    if(k<1){hmStar(x,y-4,sz*(1+k*1.6),1-k,'#cfe8ff',k);hmStar(x,y-4,sz*.6*(1+k),1-k,'#ffffff',k+.4);
      ctx.strokeStyle=rgba('#9fd8ff',.9*(1-k));ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,6+k*40,(6+k*30)*.42,0,0,7);ctx.stroke();}}
  if(!f.small){const done=pts.filter(p=>a>p[2]);if(done.length>1){const al=a<.85?.9:.9*(1-a)/.15;ctx.strokeStyle=rgba('#e8f4ff',al);ctx.lineWidth=2.4;ctx.setLineDash([4,4]);ctx.beginPath();
    done.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]-4):ctx.moveTo(p[0],p[1]-4));ctx.stroke();ctx.setLineDash([]);for(const p of done){ctx.fillStyle=rgba('#ffffff',al+.2);ctx.beginPath();ctx.arc(p[0],p[1]-4,3.5,0,7);ctx.fill();}}}};
function ssStarfall(x,y){if(x==null)return false;fxF({k:'ssFall',x,y,r:140,n:fxN(7),dur:1.3});
  fxSnd(t0=>{for(let i=0;i<7;i++){const s=t0+.18+i*.064*1.3;tone({type:'sine',f:2637-i*180,f2:1200,dur:.15,vol:(.08)*2,t:s-.15});tone({f:140,f2:60,dur:.18,vol:(.3)*2,t:s});
      tone({type:'triangle',f:[1568,1760,2093,2349,2637,2093,3136][i],dur:.5,vol:(.07)*2,t:s+.01,send:true});noise({ft:'bandpass',f:3000,dur:.06,vol:(.18)*2,q:2,t:s});}});return true;}
function ssMoments(x,y){if(x==null)return false;fxF({k:'ssFall',x,y,r:120,n:fxN(4),waves:3,small:true,dur:1.2});
  fxSnd(t0=>{for(let w=0;w<3;w++)for(let i=0;i<3;i++){const s=t0+w*.22*1.2+.15+i*.05;tone({type:'triangle',f:[1760,2093,2637][i]*(1+w*.12),dur:.3,vol:(.08)*2.4,t:s,send:true});tone({f:150,f2:70,dur:.1,vol:(.2)*2.4,t:s});}});return true;}

FXK.ssSpring=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1,rnd2=seeded(f.seed||743);
  const g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,70);g.addColorStop(0,rgba('#e0fff4',.9*al));g.addColorStop(.5,rgba('#9fffd0',.5*al));g.addColorStop(1,rgba('#9fffd0',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,70,30,0,0,7);ctx.fill();
  {const cg=ctx.createLinearGradient(f.x,f.y-110,f.x,f.y);cg.addColorStop(0,rgba('#9fffd0',0));cg.addColorStop(1,rgba('#c8ffe8',.45*al));ctx.fillStyle=cg;ctx.fillRect(f.x-22,f.y-110,44,110);}
  for(let i=0;i<fxN(8);i++){const an=i/8*Math.PI*2+rnd2()*.3,ph=(a*1.6+i/8)%1,hh=60+rnd2()*35,d=ph*44;ctx.strokeStyle=rgba(i%2?'#9fffd0':'#e0fff4',.8*al*(1-ph*.6));ctx.lineWidth=4;ctx.beginPath();
    for(let s=0;s<=8;s++){const q=s/8*ph,x=f.x+Math.cos(an)*q*44,y=f.y+Math.sin(an)*q*18-Math.sin(q/Math.max(ph,.01)*Math.PI)*hh*ph;s?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();
    ctx.fillStyle=rgba('#ffffff',al*(1-ph));ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42,3.5,0,7);ctx.fill();}
  for(let i=0;i<fxN(14);i++){const st=rnd2()*.5,q=(a-st)/.5;if(q<0||q>1)continue;const x=f.x+(rnd2()-.5)*50+Math.sin(q*6+i)*6,y=f.y-10-q*80;hmStar(x,y,5+rnd2()*4,(1-q)*al,i%3?'#c8ffe8':'#ffffff',q*3);}
  if(a<.4){const k=a/.4;ctx.strokeStyle=rgba('#c8ffe8',(1-k));ctx.lineWidth=4.5*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,15+k*60,(15+k*60)*.42,0,0,7);ctx.stroke();}};
function ssResurgence(){if(!P)return false;fxF({k:'ssSpring',x:P.x,y:P.y,o:P,dur:1.5});
  fxSnd(t0=>{[523,659,784,988,1175,1319].forEach((f,i)=>tone({type:'triangle',f,dur:.6,vol:(.14)*1.8,t:t0+i*.07,send:true}));noise({ft:'bandpass',f:600,f2:3000,dur:.8,vol:(.35)*1.8,q:1,t:t0});
    tone({type:'sine',f:262,dur:1.1,vol:(.25)*1.8,t:t0+.1});});return true;}

FXK.ssMap=(f,a)=>{const R=58,al=a<.85?1:(1-a)/.15,rnd2=seeded(f.seed||751),n=7,pts=[];
  {const g=ctx.createRadialGradient(f.x,f.y-28,4,f.x,f.y-28,R*1.3);g.addColorStop(0,rgba('#1a2a5a',.35*al));g.addColorStop(1,rgba('#1a2a5a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-28,R*1.3,R*.9,0,0,7);ctx.fill();}
  for(let i=0;i<n;i++){const an=i/n*Math.PI*2+rnd2()*.4-.2+a*.8,r=R*(.8+rnd2()*.4);pts.push([f.x+Math.cos(an)*r,f.y-28+Math.sin(an)*r*.55,i*.08]);}
  ctx.strokeStyle=rgba('#cfe8ff',.95*al);ctx.lineWidth=2.6;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],k=Math.min(1,Math.max(0,(a-.55-i*.03)/.08));if(k<=0)continue;
    ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k);ctx.stroke();}
  for(const [x,y,st] of pts){if(a<st)continue;const k=Math.min(1,(a-st)/.12);{const gl=ctx.createRadialGradient(x,y,1,x,y,16);gl.addColorStop(0,rgba('#9fd8ff',.7*al));gl.addColorStop(1,rgba('#9fd8ff',0));ctx.fillStyle=gl;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.fill();}
    hmStar(x,y,(13-k*3)*(k<1?1.4-k*.4:1),al,'#ffffff',a*2);if(k<1){ctx.fillStyle=rgba('#ffffff',.9*(1-k));ctx.beginPath();ctx.arc(x,y,5+k*18,0,7);ctx.fill();}}
  if(a>.6){const k=(a-.6)/.4;ctx.strokeStyle=rgba('#cfe8ff',.85*(1-k));ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,R+k*30,(R+k*30)*.42,0,0,7);ctx.stroke();}};
function ssConstellation(){if(!P)return false;fxF({k:'ssMap',x:P.x,y:P.y,o:P,dur:2});
  fxSnd(t0=>{[1568,1760,2093,2349,2637,3136,3520].forEach((f,i)=>tone({type:'sine',f,dur:.4,vol:(.1)*1.8,t:t0+i*.16,send:true}));
    [392,494,587].forEach((f,i)=>tone({type:'triangle',f,dur:1.4,vol:(.12-i*.02)*1.8,t:t0+1.1,send:true}));tone({type:'sine',f:196,dur:1.3,vol:(.22)*1.8,t:t0+1.1});noise({ft:'highpass',f:5000,dur:.8,vol:(.08)*1.8,t:t0});});return true;}

FXK.ssRise=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1,rnd2=seeded(f.seed||761),cy=f.y-30-a*20;
  if(f.self){const k=Math.min(1,a/.6);ctx.strokeStyle=rgba('#fff0b0',.95*al);ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*70,(20+k*70)*.42,0,0,7);ctx.stroke();
    ctx.fillStyle=rgba('#fff0b0',.25*al);ctx.fill();const cg=ctx.createLinearGradient(f.x,f.y-120,f.x,f.y);cg.addColorStop(0,rgba('#fff0b0',0));cg.addColorStop(1,rgba('#fff6d0',.5*al));ctx.fillStyle=cg;ctx.fillRect(f.x-20,f.y-120,40,120);
    if(!window.LITE){ctx.shadowColor='#ffd76a';ctx.shadowBlur=12;}ctx.fillStyle=rgba('#fffbe0',al);ctx.fillRect(f.x-2.5,f.y-92-a*16,5,22);ctx.fillRect(f.x-9,f.y-85-a*16,18,5);ctx.shadowBlur=0;}
  else{const g=ctx.createLinearGradient(f.x,f.y-140,f.x,f.y);g.addColorStop(0,rgba('#fff0b0',0));g.addColorStop(1,rgba('#fff6d0',.5*al));ctx.fillStyle=g;ctx.fillRect(f.x-16,f.y-140,32,140);
    if(!window.LITE){ctx.shadowColor='#ffd76a';ctx.shadowBlur=14;}ctx.fillStyle=rgba('#fffbe0',al);ctx.fillRect(f.x-3.5,cy-20,7,34);ctx.fillRect(f.x-13,cy-10,26,7);ctx.shadowBlur=0;}
  for(let i=0;i<fxN(f.self?8:12);i++){const st=rnd2()*.4,q=(a-st)/.6;if(q<0||q>1)continue;ctx.save();ctx.translate(f.x+(rnd2()-.5)*(f.self?90:50)+Math.sin(q*5+i)*8,f.y-q*90);ctx.rotate(Math.sin(q*4+i)*.6);
    ctx.fillStyle=rgba('#fff6d0',(1-q)*al);ctx.beginPath();ctx.ellipse(0,0,3.2,8.5,0,0,7);ctx.fill();ctx.restore();}};
function ssRevive(){if(!P)return false;fxF({k:'ssRise',x:P.x,y:P.y,o:P,self:true,dur:1.2});
  fxSnd(t0=>{[392,523,659,784].forEach((f,i)=>tone({type:'triangle',f,dur:1.2,vol:(.14-i*.02)*1.8,t:t0+i*.12,send:true}));noise({ft:'bandpass',f:1200,f2:4000,dur:1,vol:(.25)*1.8,q:1,t:t0});tone({type:'sine',f:196,dur:1.4,vol:(.25)*1.8,t:t0});});return true;}

// the base game's pillars, beams, rings, flares, motes and Sacred Ward's halo give way to the above
fxOwnSound(['dawnbreaker','solarjudgment','hundredpalms','lastbreath','starfall','moments','resurgence','constellation','revive']);
const hmTrim=(id,test,before)=>{if(!SKILLS[id])return;const _r=SKILLS[id].run;SKILLS[id].run=function(){const n0=fx.length;if(before)try{before.apply(this,arguments);}catch(e){}
  const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&test(e))fx.splice(i,1);}return r;};};
hmTrim('dawnbreaker',e=>!e.seed&&(e.k==='ring'||e.k==='pillar'));
hmTrim('solarjudgment',e=>!e.seed&&e.k==='pillar');
hmTrim('lastbreath',e=>(!e.seed&&(e.k==='pillar'||e.k==='ring'))||(e.k==='beam'&&e.col==='#ffe27a'),(l,t)=>{if(t&&!t.dead&&P)dkLastBreath(t,P.sp/Math.max(1,S.maxsp));});
hmTrim('starfall',e=>!e.seed&&(e.k==='pillar'||e.k==='ring'));
hmTrim('resurgence',e=>!e.seed&&e.k==='heal');
hmTrim('constellation',e=>!e.seed&&e.k==='ring');
hmTrim('holyaegis',e=>e.k==='halo'&&e.col==='#fff6c0');
hmTrim('revive',e=>(e.col==='#fff0b0'&&(e.k==='motes'||e.k==='ring'))||(!e.seed&&e.k==='pillar'),()=>ssRevive());
// over each fallen friend Revive reaches, its own rising cross
if(SKILLS.revive){const _r=SKILLS.revive.run;SKILLS.revive.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&!e.seed&&e.k==='heal'&&e.col==='#fff0b0'){fx.splice(i,1);fxF({k:'ssRise',x:e.x,y:e.y,dur:1.4});}}return r;};}
