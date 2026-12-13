"use strict";
/* ================= Deadeye and Skywarden (the Ranger's masters): their own look and sound (v2.3.247) =================
   Deadeye
   - Headshot (and Killing Shot, merged into its button): a crimson sight with four ticks spins in and locks on the
     monster's head, a thin white needle of an arrow flies dead straight leaving a fading line, and it pins the head
     with a star of light and a sharp ring. Killing Shot is the same in gold and bigger.
   - Arrow Storm: a shadow spreads over the area as the sky darkens, slanting arrows pour down in sheets, stick in the
     ground in rows with their fletching up, and little puffs of dust kick up.
   - Horizon Shot: a low sun rises behind the hero, a gold arrow flies with a comet tail, and a long horizontal flare
     of light cuts across the target; the farther the shot, the brighter the flare.
   Skywarden
   - Talon Storm: three falcons wheel round the area, and two waves of golden talon rakes tear across it while feathers
     drift down.
   - Sky Dominion: a great golden falcon spreads its wings over the hero with sun rays behind it, a gust ring rolls
     out, and the bird fades into a soft glow.
   - Skyfall: the falcon plunges straight down out of the sky as a golden streak; it hits with a ring of wind, cracks of
     light in the ground and a burst of feathers.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ================= Deadeye =================
function deNeedle(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0;ctx.rotate(Math.atan2((tx+ty)/2,tx-ty));const g=s.deGold;
  if(!window.LITE){ctx.shadowColor=g?'#ffd060':'#ff6a5a';ctx.shadowBlur=10;}ctx.strokeStyle=g?'rgba(255,230,150,.55)':'rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-46,0);ctx.lineTo(-10,0);ctx.stroke();
  ctx.strokeStyle=g?'#fff0b0':'#ffffff';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(12,0);ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle=g?'#ffe070':'#ffffff';ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(10,-2.5);ctx.lineTo(10,2.5);ctx.closePath();ctx.fill();
  ctx.fillStyle=g?'#e0a030':'#d03a3a';for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-18,sd*3.5);ctx.lineTo(-11,0);ctx.closePath();ctx.fill();}}
FXK.deSight=(f,a)=>{const h=f.h||14,cy=f.y-h*1.1,col=f.gold?'#ffd060':'#ff4a3a',lock=Math.min(1,a/.55),R=(f.gold?32:26)+(1-lock)*36,al=a<.8?1:(1-a)/.2;
  ctx.save();ctx.translate(f.x,cy);ctx.rotate((1-lock)*2.4);ctx.strokeStyle=rgba(col,al);ctx.lineWidth=3;
  for(let i=0;i<4;i++){const b=i*Math.PI/2;ctx.beginPath();ctx.arc(0,0,R,b+.25,b+Math.PI/2-.25);ctx.stroke();ctx.beginPath();ctx.moveTo(Math.cos(b)*(R+8),Math.sin(b)*(R+8));ctx.lineTo(Math.cos(b)*(R-6),Math.sin(b)*(R-6));ctx.stroke();}
  if(lock>=1){ctx.fillStyle=rgba(col,al);ctx.beginPath();ctx.arc(0,0,2.5,0,7);ctx.fill();ctx.strokeStyle=rgba('#ffffff',.6*al*(1-(a-.55)/.45));ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,R*.55,0,7);ctx.stroke();}ctx.restore();};
FXK.dePin=(f,a)=>{const h=f.h||14,cy=f.y-h*1.1,col=f.gold?'#ffd060':'#ff5a4a',s=f.gold?1.6:1.25,al=Math.min(1,(1-a)*1.4);
  if(a<.25){const k=a/.25;ctx.fillStyle=rgba('#ffffff',.9*(1-k));ctx.beginPath();ctx.arc(f.x,cy,6+k*20*s,0,7);ctx.fill();}
  ctx.save();ctx.translate(f.x,cy);ctx.rotate(a*.8);ctx.fillStyle=rgba(col,al);const L=(24+a*34)*s;
  for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,-3.5);ctx.lineTo(L,0);ctx.lineTo(0,3.5);ctx.closePath();ctx.fill();}
  ctx.rotate(Math.PI/4);ctx.fillStyle=rgba('#ffffff',al);for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,-1.5);ctx.lineTo(L*.55,0);ctx.lineTo(0,1.5);ctx.closePath();ctx.fill();}ctx.restore();
  ctx.strokeStyle=rgba(col,.9*al);ctx.lineWidth=3.5*(1-a);ctx.beginPath();ctx.ellipse(f.x,cy,(10+a*55)*s,(10+a*55)*s*.6,0,0,7);ctx.stroke();
  const rnd2=seeded(f.seed||601);ctx.fillStyle=rgba('#fff0d0',al);for(let i=0;i<fxN(8);i++){const an=rnd2()*6.28,d=(12+rnd2()*40)*a*s;ctx.fillRect(f.x+Math.cos(an)*d-1,cy+Math.sin(an)*d*.7-1,2,2);}};
function deAim(t,gold){if(!t)return;fxF({k:'deSight',x:t.x,y:t.y,o:t,h:fxSz(t),gold,dur:.5});
  fxSnd(t0=>{tone({type:'square',f:gold?1400:1800,dur:.015,vol:.08,lp:5000,t:t0});tone({type:'square',f:gold?1100:1500,dur:.015,vol:.08,lp:5000,t:t0+.09});
    noise({ft:'bandpass',f:500,f2:1200,dur:.25,vol:.25,q:4,t:t0+.05});noise({ft:'highpass',f:3500,f2:6000,dur:.09,vol:.35,t:t0+.28});tone({type:'sawtooth',f:180,f2:90,dur:.06,vol:.12,lp:1500,t:t0+.28});});}
function dePinHit(t,gold){if(!t)return;fxF({k:'dePin',x:t.x,y:t.y,o:t,h:fxSz(t),gold,dur:.5});if(gold&&typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.15);
  fxSnd(t0=>{noise({ft:'highpass',f:2500,dur:.05,vol:.7,t:t0});tone({f:gold?150:200,f2:60,dur:.18,vol:gold?.42:.45,t:t0});
    tone({type:'triangle',f:gold?1760:2637,dur:.5,vol:.13,t:t0+.01,send:true});tone({type:'triangle',f:gold?2637:3520,dur:.35,vol:.06,t:t0+.02,send:true});});}

FXK.deRain=(f,a)=>{const R=f.r||170,dark=a<.15?a/.15:a>.8?(1-a)/.2:1,rnd2=seeded(f.seed||613);
  ctx.fillStyle=rgba('#14141c',.26*dark);ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.5,0,0,7);ctx.fill();
  const n=fxN(46);for(let i=0;i<n;i++){const ox=(rnd2()-.5)*2*R*.95,oy=(rnd2()-.5)*2*R*.45,st=.05+(i%4)*.1+rnd2()*.08,q=(a-st)/.18;if(Math.abs(ox/R)**2+Math.abs(oy/(R*.5))**2>1)continue;
    const gx=f.x+ox,gy=f.y+oy;if(q<0)continue;
    if(q<1){const y=gy-(1-q)*170,x=gx-(1-q)*60;ctx.strokeStyle=rgba('#3a2a1a',.7);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-9,y-26);ctx.stroke();ctx.strokeStyle=rgba('#fff4d0',1);ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-9,y-26);ctx.stroke();
      ctx.lineWidth=1.6;ctx.strokeStyle=rgba('#ffffff',.45);ctx.beginPath();ctx.moveTo(x-9,y-26);ctx.lineTo(x-20,y-58);ctx.stroke();}
    else{const st2=Math.max(0,1-(a-st-.18)/.5)*dark;ctx.strokeStyle=rgba('#4a3018',st2);ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(gx-4,gy-12);ctx.stroke();
      ctx.fillStyle=rgba('#e8e0c0',st2);ctx.beginPath();ctx.moveTo(gx-4,gy-12);ctx.lineTo(gx-10,gy-17);ctx.lineTo(gx-3,gy-18);ctx.closePath();ctx.fill();
      const dq=(a-st-.18)/.2;if(dq<1){ctx.fillStyle=rgba('#c8b490',.5*(1-dq));ctx.beginPath();ctx.ellipse(gx,gy,3+dq*8,(3+dq*8)*.45,0,0,7);ctx.fill();}}}};
function deArrowStorm(x,y){if(x==null)return false;fxF({k:'deRain',x,y,r:170,dur:1.3});
  fxSnd(t0=>{tone({type:'sawtooth',f:220,f2:110,dur:.12,vol:.252,lp:1200,t:t0});noise({ft:'highpass',f:2000,dur:.1,vol:.54,t:t0});
    noise({ft:'bandpass',f:4000,f2:900,dur:.6,vol:.55,q:1.5,t:t0+.08});noise({ft:'bandpass',f:3000,f2:700,dur:.6,vol:.4,q:1.5,t:t0+.25});
    for(let i=0;i<16;i++)noise({ft:'bandpass',f:900+((i*5)%4)*300,dur:.03,vol:.3,q:3,t:t0+.28+i*.045+((i*7)%3)*.01});});return true;}

FXK.deSun=(f,a)=>{const al=a<.15?a/.15:a>.6?Math.max(0,(1-a)/.4):1,rise=Math.min(1,a/.35),cx=f.x-f.dir*26,cy=f.y-4,R=26;
  ctx.save();ctx.beginPath();ctx.rect(cx-60,cy-80,120,80);ctx.clip();const g=ctx.createRadialGradient(cx,cy+R*(1-rise),2,cx,cy+R*(1-rise),R*1.9);g.addColorStop(0,rgba('#fff4c8',.9*al));g.addColorStop(.45,rgba('#ffc860',.55*al));g.addColorStop(1,rgba('#ff9a40',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy+R*(1-rise),R*1.9,0,7);ctx.fill();ctx.fillStyle=rgba('#fff0b0',al);ctx.beginPath();ctx.arc(cx,cy+R*(1-rise)+4,R*.6,0,7);ctx.fill();ctx.restore();
  ctx.strokeStyle=rgba('#ffd27a',.8*al);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx-55,cy);ctx.lineTo(cx+55,cy);ctx.stroke();};
function deComet(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0;ctx.rotate(Math.atan2((tx+ty)/2,tx-ty));const g=ctx.createLinearGradient(-60,0,0,0);g.addColorStop(0,'rgba(255,180,80,0)');g.addColorStop(1,'rgba(255,220,140,.85)');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(0,-4);ctx.lineTo(0,4);ctx.closePath();ctx.fill();if(!window.LITE){ctx.shadowColor='#ffc860';ctx.shadowBlur=12;}
  ctx.strokeStyle='#fff4d0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(12,0);ctx.stroke();ctx.fillStyle='#ffe6a8';ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(10,-3);ctx.lineTo(10,3);ctx.closePath();ctx.fill();ctx.shadowBlur=0;}
FXK.deFlare=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,p=f.pow||.5,al=1-a,W=(60+p*160)*(.4+Math.min(1,a/.15)*.6);
  const g=ctx.createLinearGradient(f.x-W,0,f.x+W,0);g.addColorStop(0,rgba('#ffc860',0));g.addColorStop(.5,rgba('#fff8e0',.95*al));g.addColorStop(1,rgba('#ffc860',0));
  ctx.fillStyle=g;ctx.fillRect(f.x-W,cy-(3+p*4)*al,W*2,(6+p*8)*al);ctx.fillRect(f.x-W*.5,cy-(6+p*6)*al,W,(12+p*12)*al*.4);ctx.fillStyle=rgba('#ffffff',.9*al);ctx.beginPath();ctx.arc(f.x,cy,(5+p*8)*(1-a*.5),0,7);ctx.fill();
  ctx.strokeStyle=rgba('#ffd27a',.7*al);ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(f.x,cy,10+a*(30+p*30),0,7);ctx.stroke();
  for(const d of [-1,1]){ctx.fillStyle=rgba('#ffe6a8',.5*al);ctx.beginPath();ctx.arc(f.x+d*W*.55,cy,2+p*3,0,7);ctx.fill();}};
function deHorizonCast(t){if(!P)return;fxF({k:'deSun',x:P.x,y:P.y,o:P,dir:t&&t.x<P.x?-1:1,dur:.9});
  fxSnd(t0=>{tone({type:'sine',f:440,f2:880,dur:.45,vol:.288,t:t0,send:true});tone({type:'triangle',f:660,f2:1320,dur:.45,vol:.144,t:t0+.04,send:true});noise({ft:'bandpass',f:1500,f2:5000,dur:.4,vol:.72,q:2,t:t0+.1});});}
function deHorizonHit(t){if(!t)return;const d=(typeof HZ_LAST!=='undefined'&&HZ_LAST.d)||150,p=Math.max(.5,Math.min(1,d/300));fxF({k:'deFlare',x:t.x,y:t.y,o:t,h:fxSz(t),pow:p,dur:.6});
  fxSnd(t0=>{noise({ft:'highpass',f:2500,dur:.06,vol:.6,t:t0});tone({f:160,f2:55,dur:.3,vol:.35+p*.3,t:t0});tone({type:'triangle',f:1568,dur:.6,vol:.06+p*.08,t:t0+.02,send:true});tone({type:'triangle',f:2349,dur:.5,vol:.05*p+.03,t:t0+.04,send:true});});}

// ================= Skywarden =================
const swBird=(x,y,s,ang,flap,al,gold)=>{if(typeof fcBird==='function'&&!gold)return fcBird(x,y,s,ang,flap,al);
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);const w=Math.sin(flap)*.5;ctx.fillStyle=rgba('#e8b040',al);ctx.strokeStyle=rgba('#fff4c0',al);ctx.lineWidth=1/s;
  for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(4,0);ctx.quadraticCurveTo(-2,sd*(7+w*6),-12,sd*(16+w*10));ctx.quadraticCurveTo(-6,sd*5,-4,0);ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.beginPath();ctx.ellipse(0,0,9,3.4,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(-16,-3.5);ctx.lineTo(-16,3.5);ctx.closePath();ctx.fill();ctx.restore();};
const swFeather=(x,y,r,al,col)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle=rgba(col||'#f0e0b0',al);ctx.beginPath();ctx.ellipse(0,0,5,1.8,0,0,7);ctx.fill();ctx.strokeStyle=rgba('#8a6a3a',al);ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(5,0);ctx.stroke();ctx.restore();};
FXK.swTalons=(f,a)=>{const R=f.r||140,al=a<.1?a/.1:a>.8?(1-a)/.2:1,rnd2=seeded(f.seed||631);
  ctx.strokeStyle=rgba('#e8c070',.35*al);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.45,0,0,7);ctx.stroke();
  for(let w=0;w<2;w++){const st=.15+w*.26;for(let i=0;i<fxN(4);i++){const q=(a-st-i*.03)/.35;if(q<0||q>1)continue;const ox=(rnd2()-.5)*R*1.3,oy=(rnd2()-.5)*R*.5,an=-.6+rnd2()*.4+(w?Math.PI*.15:0),L=64;
      const k=Math.min(1,q/.3),fade=q<.3?1:1-(q-.3)/.7;ctx.strokeStyle=rgba(w?'#fff0a0':'#ffc850',.95*fade);ctx.lineCap='round';
      for(let c=-1;c<=1;c++){const bx=f.x+ox+c*10*Math.sin(an),by=f.y+oy-c*10*Math.cos(an)*.6,x0=bx-Math.cos(an)*L/2,y0=by-Math.sin(an)*L/2,x1=x0+Math.cos(an)*L*k,y1=y0+Math.sin(an)*L*k,mx=(x0+x1)/2+Math.sin(an)*8,my=(y0+y1)/2-Math.cos(an)*8;
        ctx.lineWidth=5.5-Math.abs(c)*1.5;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx,my,x1,y1);ctx.stroke();}ctx.lineCap='butt';}}
  for(let b=0;b<3;b++){const an=a*7+b*2.09,x=f.x+Math.cos(an)*R*.85,y=f.y-50+Math.sin(an)*R*.3;swBird(x,y,1.1,an+Math.PI/2,a*40+b,al);}
  for(let i=0;i<fxN(10);i++){const st=rnd2()*.5,q=(a-st)/.5;if(q<0||q>1)continue;swFeather(f.x+(rnd2()-.5)*R*1.6+Math.sin(q*9+i)*8,f.y-70+q*80+(rnd2()-.5)*30,Math.sin(q*6+i),1-q);}};
function swTalonStorm(x,y){if(x==null)return false;fxF({k:'swTalons',x,y,r:140,dur:1.1});
  fxSnd(t0=>{tone({type:'sine',f:2600,f2:1700,dur:.35,vol:.2,t:t0});tone({type:'sine',f:2650,f2:1750,dur:.35,vol:.12,t:t0+.01});
    for(let i=0;i<5;i++)noise({ft:'lowpass',f:500,dur:.07,vol:.8,t:t0+.05+i*.12});
    for(const s of [t0+.17,t0+.45])for(let c=0;c<3;c++){noise({ft:'bandpass',f:3500-c*600,f2:1200,dur:.1,vol:.9,q:2,t:s+c*.035});tone({f:110,f2:60,dur:.12,vol:.5,t:s+c*.035});}});return true;}

FXK.swCrest=(f,a)=>{const s=fxAt(f,f.x,f.y),cx=f.x,cy=f.y-62,al=a<.15?a/.15:a>.6?Math.max(0,(1-a)/.4):1,spread=Math.min(1,a/.3),rnd2=seeded(f.seed||641);
  ctx.save();ctx.translate(cx,cy);for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.fillStyle=rgba('#fff0a0',.22*al);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(70*spread,-5);ctx.lineTo(70*spread,5);ctx.closePath();ctx.fill();}ctx.restore();
  ctx.fillStyle=rgba('#ffe08a',.85*al);ctx.strokeStyle=rgba('#fffbe0',al);ctx.lineWidth=1.2;
  for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(cx,cy+4);for(let k=0;k<=5;k++){const an=(-.15-k*.16)*spread,L=(30+k*6)*spread;ctx.lineTo(cx+sd*Math.cos(an)*L,cy+Math.sin(an)*L*1.1-6+k*3);}
    ctx.quadraticCurveTo(cx+sd*30*spread,cy+12,cx,cy+10);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=rgba('#c89030',.6*al);for(let k=1;k<5;k++){ctx.beginPath();ctx.moveTo(cx+sd*8,cy+5);ctx.lineTo(cx+sd*(16+k*6)*spread,cy-6-k*4*spread+k*3);ctx.stroke();}ctx.strokeStyle=rgba('#fffbe0',al);}
  ctx.fillStyle=rgba('#f0c050',al);ctx.beginPath();ctx.ellipse(cx,cy+8,6,12,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(cx,cy-6,5,0,7);ctx.fill();ctx.fillStyle=rgba('#2a2e34',al);ctx.beginPath();ctx.arc(cx+2,cy-7,1.3,0,7);ctx.fill();
  ctx.fillStyle=rgba('#ffd040',al);ctx.beginPath();ctx.moveTo(cx+4,cy-6);ctx.lineTo(cx+8,cy-4);ctx.lineTo(cx+4,cy-3);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba('#e8b040',al);ctx.beginPath();ctx.moveTo(cx-5,cy+18);ctx.lineTo(cx,cy+28);ctx.lineTo(cx+5,cy+18);ctx.closePath();ctx.fill();
  if(a>.1){const k=(a-.1)/.6;if(k<1){ctx.strokeStyle=rgba('#fff0a0',.8*(1-k));ctx.lineWidth=3*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*110,(20+k*110)*.42,0,0,7);ctx.stroke();}}
  if(a>.55){const k=(a-.55)/.45;ctx.fillStyle=rgba('#fff4c0',.35*(1-k));ctx.beginPath();ctx.arc(cx,f.y-24,24+k*10,0,7);ctx.fill();}
  for(let i=0;i<fxN(8);i++){const st=.2+rnd2()*.3,q=(a-st)/.5;if(q<0||q>1)continue;swFeather(cx+(rnd2()-.5)*90,cy+q*70,q*4+i,1-q,'#ffe8a0');}};
function swSkyDominion(){if(!P)return false;fxF({k:'swCrest',x:P.x,y:P.y,o:P,dur:1.7});
  fxSnd(t0=>{noise({ft:'bandpass',f:300,f2:1200,dur:.8,vol:1.08,q:1,t:t0});tone({type:'sine',f:2400,f2:1500,dur:.55,vol:.288,t:t0+.15});tone({type:'sine',f:2420,f2:1520,dur:.55,vol:.168,t:t0+.16});
    for(let i=0;i<3;i++)noise({ft:'lowpass',f:450,dur:.12,vol:.9,t:t0+.1+i*.2});
    [392,494,587,784].forEach((f,i)=>tone({type:'triangle',f,dur:1.3,vol:.22-i*.03,t:t0+.35+i*.06,send:true}));tone({type:'sine',f:196,dur:1.1,vol:.4,t:t0+.35});});return true;}

FXK.swPlunge=(f,a)=>{const h=f.h||14,hit=.12,top=f.y-320;
  if(a<hit){const k=a/hit,y=top+(f.y-h*.6-top)*k*k;ctx.strokeStyle=rgba('#ffe08a',.8);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(f.x,top);ctx.lineTo(f.x,y);ctx.stroke();swBird(f.x,y,1.4,Math.PI/2,0,1,true);return;}
  const k=(a-hit)/(1-hit),al=1-k,rnd2=seeded(f.seed||653);
  if(k<.35){ctx.fillStyle=rgba('#ffe08a',.55*(1-k/.35));ctx.fillRect(f.x-3*(1-k/.35)-1,f.y-320,6*(1-k/.35)+2,320-h*.6);}
  if(k<.15){ctx.fillStyle=rgba('#ffffff',.85*(1-k/.15));ctx.beginPath();ctx.ellipse(f.x,f.y-4,18+k*160,(18+k*160)*.45,0,0,7);ctx.fill();}
  if(k<.5){const q=k/.5,g=ctx.createRadialGradient(f.x,f.y-h*.5,2,f.x,f.y-h*.5,50);g.addColorStop(0,rgba('#fff8d0',.8*(1-q)));g.addColorStop(1,rgba('#ffd060',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-h*.5,50,0,7);ctx.fill();}
  for(let r=0;r<2;r++){const q=Math.min(1,Math.max(0,k*1.4-r*.15));ctx.strokeStyle=rgba(r?'#ffd060':'#fff0b0',.95*(1-q));ctx.lineWidth=5*(1-q);ctx.beginPath();ctx.ellipse(f.x,f.y,14+q*105,(14+q*105)*.42,0,0,7);ctx.stroke();}
  ctx.strokeStyle=rgba('#ffd060',al);ctx.lineWidth=3;for(let i=0;i<fxN(8);i++){const an=rnd2()*6.28;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);for(let s=1;s<=3;s++){x+=Math.cos(an+(rnd2()-.5)*.8)*18;y+=Math.sin(an+(rnd2()-.5)*.8)*8;ctx.lineTo(x,y);}ctx.stroke();}
  for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,sp=40+rnd2()*80,x=f.x+Math.cos(an)*sp*Math.min(1,k*2),y=f.y-h*.6+Math.sin(an)*sp*.5*Math.min(1,k*2)+k*k*40;ctx.save();ctx.translate(x,y);ctx.scale(1.5,1.5);swFeather(0,0,an+k*6,al,i%3?'#f0e0b0':'#5a6470');ctx.restore();}};
function swSkyfall(t){if(!t)return false;fxF({k:'swPlunge',x:t.x,y:t.y,o:t,h:fxSz(t),dur:1});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.15);},120);
  fxSnd(t0=>{tone({type:'sine',f:3000,f2:1400,dur:.12,vol:.12,t:t0});noise({ft:'bandpass',f:5000,f2:1500,dur:.12,vol:.5,q:2,t:t0});
    const h=t0+.12;tone({f:100,f2:35,dur:.45,vol:.6,t:h});noise({ft:'lowpass',f:2500,f2:200,dur:.6,vol:.5,t:h});noise({ft:'bandpass',f:700,f2:2500,dur:.6,vol:.3,q:1,t:h+.05});
    tone({type:'triangle',f:1175,dur:.5,vol:.08,t:h+.03,send:true});for(let i=0;i<3;i++)noise({ft:'highpass',f:3000,dur:.05,vol:.15,t:h+.12+i*.08});});return true;}

// the base game's crit bursts, falling arrows, swoop and flare (and Pack Howl's green, merged into Sky Dominion) give way to the above; the arrows are dressed
fxOwnSound(['headshot','killingshot','horizonshot','arrowstorm','talonstorm','skydominion','skyfall']);
const rmTrim=(n0,test)=>{for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&test(e))fx.splice(i,1);}};
const rmShot=(id,draw,cast,hit,gold)=>{if(!SKILLS[id])return;const _r=SKILLS[id].run;SKILLS[id].run=function(l,t){const n0=shots.length;try{cast(t,gold);}catch(e){}const r=_r.apply(this,arguments);
  for(let i=n0;i<shots.length;i++){const s=shots[i];if(s.to===t){s.draw=draw;s.deGold=gold;const h0=s.onHit;s.onHit=function(){const f0=fx.length;const r2=h0&&h0.apply(this,arguments);try{rmTrim(f0,e=>!e.seed&&e.k==='critburst');hit(t,gold);}catch(e){}return r2;};break;}}return r;};};
rmShot('headshot',deNeedle,deAim,dePinHit,false);
rmShot('killingshot',deNeedle,deAim,dePinHit,true);
rmShot('horizonshot',deComet,deHorizonCast,deHorizonHit,false);
if(SKILLS.arrowstorm){const _r=SKILLS.arrowstorm.run;SKILLS.arrowstorm.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);rmTrim(n0,e=>!e.seed&&e.k==='arrowfall');return r;};}
if(SKILLS.skydominion){const _r=SKILLS.skydominion.run;SKILLS.skydominion.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);rmTrim(n0,e=>(!e.seed&&e.k==='ring')||e.col==='#c8f08a');return r;};}
if(SKILLS.skyfall){const _r=SKILLS.skyfall.run;SKILLS.skyfall.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);rmTrim(n0,e=>(e.k==='streak'&&e.seed===1)||(!e.seed&&e.k==='flare'));return r;};}
