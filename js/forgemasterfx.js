"use strict";
/* ================= Forgemaster and Goldlord (the Forgehand's masters): their own look and sound (v2.3.249) =================
   Forgemaster
   - Molten Core: a pool of white-hot steel spreads on the ground and heaves three times; each wave throws up molten
     drops and a glowing ring, heat shimmer rises, and it cools to a dark crust with glowing cracks.
   - Meteor Hammer: a huge white-hot hammer falls out of the sky with a fiery tail and slams the monster; a white flash,
     a ring of molten splash and a spray of sparks, with an anvil's ring.
   - World Rune: a ring of stone is carved into the ground, amber rune lines burn along it, and pillars of rock jut up
     round the edge and crumble.
     Rune Burst (merged into its button): three rune stones of fire, water and wind circle the hero and burst outward.
   Goldlord
   - Gold Rain: the hero flings a fistful of coins high; they rain down over the area, bounce and glint, with a ring of
     gold dust. Without the gold to pay, the coins are dull grey.
   - Royal Haul: a treasure chest bursts open at the hero's feet, beams of gold light shoot up, a crown shines over the
     hero's head and coins spill round.
   - Fortune's Blade: a wide golden crescent slashes across the monster trailing coins, and a lucky star bursts from it.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ================= Forgemaster =================
FXK.fmCore=(f,a)=>{const R=f.r||140,rnd2=seeded(f.seed||801),T=f.dur||1.6,cool=Math.max(0,(a-.55)/.45),al=a>.85?(1-a)/.15:1,grow=Math.min(1,a/.12);
  const g=ctx.createRadialGradient(f.x,f.y,4,f.x,f.y,R*grow);g.addColorStop(0,rgba(cool<.5?'#ffffff':'#ffd0a0',.85*al*(1-cool*.6)));g.addColorStop(.5,rgba(cool<.5?'#9ae8ff':'#ff8a3a',.55*al*(1-cool*.5)));g.addColorStop(1,rgba('#2a3a4a',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,R*grow,R*grow*.45,0,0,7);ctx.fill();
  if(cool>0){ctx.fillStyle=rgba('#1a2028',.55*cool*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*.85,R*.38,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#ff9a4a',.9*al);ctx.lineWidth=2;for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);for(let s=1;s<=4;s++){x+=Math.cos(an+(rnd2()-.5)*.8)*R*.2;y+=Math.sin(an+(rnd2()-.5)*.8)*R*.09;ctx.lineTo(x,y);}ctx.stroke();}}
  for(let w=0;w<3;w++){const st=w*.32/T,k=(a-st)/(.5/T);if(k<0||k>1)continue;
    ctx.strokeStyle=rgba('#e8faff',.95*(1-k));ctx.lineWidth=5*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,R*(.2+k*.85),R*(.2+k*.85)*.45,0,0,7);ctx.stroke();
    for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,d=R*(.1+rnd2()*.6),vx=Math.cos(an)*(20+rnd2()*40),hh=40+rnd2()*50,x=f.x+Math.cos(an)*d+vx*k,y=f.y+Math.sin(an)*d*.45-Math.sin(k*Math.PI)*hh;
      ctx.fillStyle=rgba(i%3?'#e8faff':'#9ae8ff',1-k*.6);ctx.beginPath();ctx.arc(x,y,3.5-k*1.5,0,7);ctx.fill();}}
  if(cool<.8){ctx.strokeStyle=rgba('#e8faff',.25*al*(1-cool));ctx.lineWidth=1.5;for(let i=0;i<fxN(6);i++){const x0=f.x+(i-2.5)*R*.28,ph=(a*3+i*.3)%1;ctx.beginPath();
    for(let s=0;s<=6;s++){const y=f.y-10-s*10-ph*20;ctx.lineTo(x0+Math.sin(s*1.3+a*20+i)*4,y);}ctx.stroke();}}};
function fmMoltenCore(x,y){if(x==null)return false;fxF({k:'fmCore',x,y,r:140,dur:1.6});
  fxSnd(t0=>{noise({ft:'highpass',f:3000,dur:1.4,vol:(.3)*0.9,t:t0});for(let w=0;w<3;w++){const s=t0+w*.32;tone({f:90,f2:40,dur:.3,vol:(.55)*0.9,t:s});noise({ft:'lowpass',f:1400,f2:200,dur:.35,vol:(.45)*0.9,t:s});
      noise({ft:'bandpass',f:2200,f2:900,dur:.25,vol:(.3)*0.9,q:2,t:s+.03});}anvilClang(t0+.64,330,(.12)*0.9,.8);});return true;}

FXK.fmHammer=(f,a)=>{const h=f.h||14,hit=.12,top={x:f.x+90,y:f.y-260};
  const drawHam=(x,y,ang,al)=>{ctx.save();ctx.translate(x,y);ctx.rotate(ang);if(!window.LITE){ctx.shadowColor='#9ae8ff';ctx.shadowBlur=18;}
    ctx.fillStyle=rgba('#c8a070',al);ctx.fillRect(-3,-46,6,46);ctx.fillStyle=rgba('#ffffff',al);ctx.fillRect(-20,-10,40,20);ctx.fillStyle=rgba('#9ae8ff',al);ctx.fillRect(-20,-10,6,20);ctx.fillRect(14,-10,6,20);ctx.shadowBlur=0;ctx.restore();};
  if(a<hit){const k=a/hit,e=k*k,x=top.x+(f.x-top.x)*e,y=top.y+(f.y-h*.6-top.y)*e;const g=ctx.createLinearGradient(top.x,top.y,x,y);g.addColorStop(0,rgba('#ff8a3a',0));g.addColorStop(1,rgba('#e8faff',.9));
    ctx.strokeStyle=g;ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(top.x,top.y);ctx.lineTo(x,y);ctx.stroke();ctx.lineCap='butt';drawHam(x,y,-.6+k*.3,1);return;}
  const k=(a-hit)/(1-hit),al=1-k,rnd2=seeded(f.seed||811);
  if(k<.4)drawHam(f.x,f.y-h*.6,-.3,1-k/.4);
  if(k<.18){ctx.fillStyle=rgba('#ffffff',.95*(1-k/.18));ctx.beginPath();ctx.arc(f.x,f.y-h*.5,16+k*200,0,7);ctx.fill();}
  ctx.strokeStyle=rgba('#ff9a4a',.95*al);ctx.lineWidth=5*al;ctx.beginPath();ctx.ellipse(f.x,f.y,16+k*80,(16+k*80)*.42,0,0,7);ctx.stroke();
  ctx.strokeStyle=rgba('#e8faff',.9*al);ctx.lineWidth=3*al;ctx.beginPath();ctx.ellipse(f.x,f.y,10+k*55,(10+k*55)*.42,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(18);i++){const an=-Math.PI*rnd2(),sp=60+rnd2()*120,x=f.x+Math.cos(an)*sp*k,y=f.y-h*.5+Math.sin(an)*sp*k*.8+k*k*90;ctx.strokeStyle=rgba(i%2?'#ffd27a':'#e8faff',al);ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(an)*8,y-Math.sin(an)*8+4*k);ctx.stroke();}
  const g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,60);g.addColorStop(0,rgba('#ffd0a0',.6*al));g.addColorStop(1,rgba('#ff8a3a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,60,26,0,0,7);ctx.fill();};
function fmMeteorHammer(t){if(!t)return false;fxF({k:'fmHammer',x:t.x,y:t.y,o:t,h:fxSz(t),dur:1});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.2);},110);
  fxSnd(t0=>{noise({ft:'bandpass',f:4000,f2:800,dur:.12,vol:(.5)*0.75,q:2,t:t0});const b=t0+.12;tone({f:80,f2:30,dur:.5,vol:(.7)*0.75,t:b});noise({ft:'lowpass',f:3000,f2:200,dur:.5,vol:(.55)*0.75,t:b});
    anvilClang(b,440,(.3)*0.75,1.2);for(let i=0;i<5;i++)noise({ft:'highpass',f:4000,dur:.04,vol:(.18)*0.75,t:b+.08+i*.07});});return true;}

FXK.fmRune=(f,a)=>{const R=f.r||110,rnd2=seeded(f.seed||821),al=a>.8?(1-a)/.2:1,carve=Math.min(1,a/.4);
  ctx.fillStyle=rgba('#3a2a1a',.35*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.45,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#5a3a1a',.9*al);ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.9,R*.9*.45,0,0,7);ctx.stroke();
  if(!window.LITE){ctx.shadowColor='#ffb050';ctx.shadowBlur=8;}ctx.strokeStyle=rgba('#ffc060',al);ctx.lineWidth=3.5;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.9,R*.9*.45,0,-Math.PI/2,-Math.PI/2+Math.PI*2*carve);ctx.stroke();
  ctx.beginPath();ctx.ellipse(f.x,f.y,R*.55,R*.55*.45,0,Math.PI/2,Math.PI/2+Math.PI*2*carve);ctx.stroke();
  for(let i=0;i<6;i++){const an=i/6*Math.PI*2,k=Math.min(1,Math.max(0,(carve-i/8)*3));if(k<=0)continue;const x0=f.x+Math.cos(an)*R*.55,y0=f.y+Math.sin(an)*R*.55*.45,x1=f.x+Math.cos(an)*R*.9,y1=f.y+Math.sin(an)*R*.9*.45;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x0+(x1-x0)*k,y0+(y1-y0)*k);ctx.stroke();const mx=(x0+x1)/2,my=(y0+y1)/2;if(k>=1){ctx.beginPath();ctx.moveTo(mx-5,my-3);ctx.lineTo(mx,my+3);ctx.lineTo(mx+5,my-3);ctx.stroke();}}
  ctx.shadowBlur=0;
  if(a>.35){const k=(a-.35)/.65;for(let i=0;i<fxN(8);i++){const an=i/8*Math.PI*2+.2,x=f.x+Math.cos(an)*R*.95,y=f.y+Math.sin(an)*R*.95*.45,up=k<.3?k/.3:k<.7?1:Math.max(0,1-(k-.7)/.3),hh=(34+rnd2()*18)*up;
      ctx.fillStyle=rgba('#7a5a3a',al);ctx.beginPath();ctx.moveTo(x-12,y);ctx.lineTo(x-6,y-hh);ctx.lineTo(x+7,y-hh*.85);ctx.lineTo(x+12,y);ctx.closePath();ctx.fill();ctx.fillStyle=rgba('#a88a5a',al);ctx.fillRect(x-6,y-hh,6,hh*.9);ctx.fillStyle=rgba('#ffc060',.8*al);ctx.fillRect(x-1,y-hh*.7,2,hh*.4);
      if(k>.7){const q=(k-.7)/.3;ctx.fillStyle=rgba('#8a6a4a',1-q);for(let j=0;j<3;j++)ctx.fillRect(x+(j-1)*8*q,y-20+q*q*20,3,3);}}}
  if(a>.33&&a<.5){const k=(a-.33)/.17;ctx.strokeStyle=rgba('#ffe0a0',1-k);ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(f.x,f.y,R*(.3+k*.8),R*(.3+k*.8)*.45,0,0,7);ctx.stroke();}};
function fmWorldRune(x,y){if(x==null)return false;fxF({k:'fmRune',x,y,r:110,dur:1.5});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.2);},500);
  fxSnd(t0=>{noise({ft:'lowpass',f:500,f2:900,dur:.55,vol:.5,t:t0});noise({ft:'bandpass',f:1800,f2:3000,dur:.5,vol:.18,q:3,t:t0});const b=t0+.52;
    tone({f:65,f2:30,dur:.7,vol:.6,t:b});noise({ft:'lowpass',f:1500,f2:150,dur:.8,vol:.55,t:b});for(let i=0;i<6;i++)noise({ft:'bandpass',f:400+i*80,dur:.08,vol:.3,q:2,t:b+.15+i*.06});});return true;}

FXK.fmTrio=(f,a)=>{const cols=['#ff8a4a','#6ac8ff','#a8f0c0'],R=60*Math.min(1,a/.3)+Math.max(0,a-.55)*200,al=a<.55?1:Math.max(0,1-(a-.55)/.45);
  for(let i=0;i<3;i++){const an=i*2.094+a*8,x=f.x+Math.cos(an)*R,y=f.y-24+Math.sin(an)*R*.45;const g=ctx.createRadialGradient(x,y,1,x,y,18);g.addColorStop(0,rgba(cols[i],.8*al));g.addColorStop(1,rgba(cols[i],0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.fill();
    ctx.fillStyle=rgba('#5a5048',al);ctx.beginPath();ctx.moveTo(x,y-10);ctx.lineTo(x+8,y-2);ctx.lineTo(x+5,y+9);ctx.lineTo(x-6,y+8);ctx.lineTo(x-8,y-3);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba(cols[i],al);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y-6);ctx.lineTo(x,y+5);ctx.moveTo(x,y-1);ctx.lineTo(x+4,y-5);ctx.stroke();}
  if(a>.5){const k=(a-.5)/.5;for(let i=0;i<3;i++){ctx.strokeStyle=rgba(cols[i],.9*(1-k));ctx.lineWidth=4*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*(100+i*14),(20+k*(100+i*14))*.45,0,0,7);ctx.stroke();}}};
function fmRuneBurst(){if(!P)return false;fxF({k:'fmTrio',x:P.x,y:P.y,o:P,dur:1});
  fxSnd(t0=>{[784,988,1175].forEach((f,i)=>tone({type:'triangle',f,dur:.4,vol:.14,t:t0+i*.1,send:true}));const b=t0+.5;tone({f:110,f2:50,dur:.3,vol:.55,t:b});noise({ft:'lowpass',f:2500,f2:300,dur:.4,vol:.5,t:b});
    noise({ft:'bandpass',f:3000,f2:1000,dur:.3,vol:.3,q:2,t:b});});return true;}

// ================= Goldlord =================
const glCoin=(x,y,r,spin,gold,al)=>{if(typeof cbCoinDraw==='function')return cbCoinDraw(x,y,r,spin,gold,al);ctx.fillStyle=rgba(gold?'#ffd84a':'#9aa0a8',al);ctx.beginPath();ctx.ellipse(x,y,r*Math.max(.15,Math.abs(Math.cos(spin))),r,0,0,7);ctx.fill();};
FXK.glRain=(f,a)=>{const R=f.r||150,rnd2=seeded(f.seed||831),T=f.dur||1.4,land=.3/T,gold=f.gold!==false,al=a>.85?(1-a)/.15:1,S0=f.sx!=null?fxAt(f,f.sx,f.sy):null;
  if(S0&&a<land){const k=a/land;for(let i=0;i<8;i++){const an=-Math.PI/2+(rnd2()-.5)*1.2;glCoin(S0.x+Math.cos(an)*k*40,S0.y-20-k*120-rnd2()*30*k,5,k*20+i,gold,1);}}
  const n=fxN(30);for(let i=0;i<n;i++){const ox=(rnd2()-.5)*R*1.7,oy=(rnd2()-.5)*R*.75,st=land*.6+rnd2()*.3,q=(a-st)/(.25/T*1.6);if(q<0)continue;const gx=f.x+ox,gy=f.y+oy;
    if(q<1){glCoin(gx,gy-(1-q)*(220+rnd2()*60),6,q*14+i,gold,1);continue;}const b=q-1,bounce=Math.max(0,Math.sin(Math.min(b,1)*Math.PI))*10*Math.max(0,1-b);
    glCoin(gx,gy-bounce,5.5,i+b*4,gold,al);if(gold&&b<.4){ctx.fillStyle=rgba('#ffffff',1-b/.4);hmStar2(gx+3,gy-bounce-4,4*(1-b/.4));}}
  if(a>land){const k=Math.min(1,(a-land)/.4);ctx.strokeStyle=rgba(gold?'#ffe68a':'#c8ccd2',.9*(1-k));ctx.lineWidth=4*(1-k);ctx.beginPath();ctx.ellipse(f.x,f.y,30+k*R,(30+k*R)*.45,0,0,7);ctx.stroke();
    const g=ctx.createRadialGradient(f.x,f.y,4,f.x,f.y,R);g.addColorStop(0,rgba(gold?'#fff2b0':'#d8dce0',.35*(1-k)));g.addColorStop(1,rgba('#ffd84a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.45,0,0,7);ctx.fill();}};
function hmStar2(x,y,r){ctx.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.3:r,an=i*Math.PI/4;ctx.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr);}ctx.closePath();ctx.fill();}
function glGoldRain(x,y,paid){if(x==null||!P)return false;fxF({k:'glRain',x,y,r:150,sx:P.x,sy:P.y,gold:paid!==false,dur:1.4});
  fxSnd(t0=>{for(let i=0;i<5;i++)tone({type:'triangle',f:2600+i*310,dur:.08,vol:(.08)*1.6,t:t0+i*.03});noise({ft:'bandpass',f:2000,f2:5000,dur:.25,vol:(.3)*1.6,q:2,t:t0});const b=t0+.3;
    tone({f:120,f2:60,dur:.2,vol:(.4)*1.6,t:b});for(let i=0;i<22;i++){const s=b+((i*37)%22)/22*.5;tone({type:'triangle',f:paid===false?900+(i%5)*90:2400+((i*7)%9)*260,dur:.07,vol:(.09)*1.6,t:s});}
    if(paid!==false)tone({type:'triangle',f:1568,dur:.6,vol:(.08)*1.6,t:b+.3,send:true});});return true;}

FXK.glChest=(f,a)=>{const cx=f.x+30,cy=f.y+8,al=a<.85?1:(1-a)/.15,open=Math.min(1,Math.max(0,(a-.08)/.15)),rnd2=seeded(f.seed||841);
  if(open>.3){ctx.save();ctx.globalAlpha=al;for(let i=0;i<5;i++){const an=-Math.PI/2+(i-2)*.22,L=110*Math.min(1,(open-.3)*2);const g=ctx.createLinearGradient(cx,cy-8,cx+Math.cos(an)*L,cy-8+Math.sin(an)*L);
      g.addColorStop(0,rgba('#fff2b0',.7));g.addColorStop(1,rgba('#ffd84a',0));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx-4,cy-8);ctx.lineTo(cx+Math.cos(an-.05)*L,cy-8+Math.sin(an-.05)*L);ctx.lineTo(cx+Math.cos(an+.05)*L,cy-8+Math.sin(an+.05)*L);ctx.lineTo(cx+4,cy-8);ctx.closePath();ctx.fill();}ctx.restore();}
  ctx.fillStyle=rgba('#6a3a1a',al);ctx.fillRect(cx-16,cy-10,32,16);ctx.fillStyle=rgba('#ffd84a',al);ctx.fillRect(cx-16,cy-10,32,3);ctx.fillRect(cx-2,cy-8,4,6);
  ctx.save();ctx.translate(cx-16,cy-10);ctx.rotate(-open*1.9);ctx.fillStyle=rgba('#7a4a22',al);ctx.fillRect(0,-8,32,8);ctx.fillStyle=rgba('#ffd84a',al);ctx.fillRect(0,-8,32,2);ctx.restore();
  for(let i=0;i<fxN(12);i++){const st=.12+rnd2()*.3,q=(a-st)/.45;if(q<0||q>1)continue;const vx=(rnd2()-.5)*120,x=cx+vx*q,y=cy-10-Math.sin(q*Math.PI)*(40+rnd2()*30)+q*14;glCoin(x,y,4.5,q*16+i,true,al);}
  const ch=Math.min(1,Math.max(0,(a-.25)/.2)),hy=f.y-68-(1-ch)*20;if(ch>0&&typeof GL2_CROWN!=='undefined'&&GL2_CROWN){if(!window.LITE){ctx.shadowColor='#ffd84a';ctx.shadowBlur=14;}ctx.fillStyle=rgba('#ffd84a',ch*al);
    ctx.beginPath();ctx.moveTo(f.x-13,hy+8);ctx.lineTo(f.x-13,hy-4);ctx.lineTo(f.x-7,hy+2);ctx.lineTo(f.x,hy-8);ctx.lineTo(f.x+7,hy+2);ctx.lineTo(f.x+13,hy-4);ctx.lineTo(f.x+13,hy+8);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
    ctx.fillStyle=rgba('#c040ff',ch*al);ctx.beginPath();ctx.arc(f.x,hy+3,2.5,0,7);ctx.fill();ctx.fillStyle=rgba('#ffffff',ch*al*(.5+.5*Math.sin(a*30)));hmStar2(f.x+10,hy-6,5);}};
function glRoyalHaul(){if(!P)return false;fxF({k:'glChest',x:P.x,y:P.y,o:P,dur:1.6});
  fxSnd(t0=>{noise({ft:'bandpass',f:500,f2:300,dur:.15,vol:(.35)*2.8,q:4,t:t0+.02});tone({type:'square',f:200,dur:.03,vol:(.12)*2.8,lp:2000,t:t0+.12});
    [523,659,784,1047,1319].forEach((f,i)=>tone({type:'triangle',f,dur:.5,vol:(.14)*2.8,t:t0+.16+i*.07,send:true}));tone({type:'sawtooth',f:262,dur:.6,vol:(.06)*2.8,lp:1500,t:t0+.16});
    for(let i=0;i<14;i++)tone({type:'triangle',f:2200+((i*11)%9)*240,dur:.06,vol:(.09)*2.8,t:t0+.25+i*.045});});return true;}

FXK.glBlade=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,R=74,sw=Math.min(1,a/.22),al=a<.4?1:(1-a)/.6,a0=-2.4,a1=a0+2.6*sw,rnd2=seeded(f.seed||851);
  ctx.save();ctx.translate(f.x,cy);ctx.scale(1,.6);if(!window.LITE){ctx.shadowColor='#ffd84a';ctx.shadowBlur=14;}
  ctx.fillStyle=rgba('#fff2b0',.95*al);ctx.beginPath();ctx.arc(0,0,R,a0,a1);ctx.arc(-10,-8,R*.62,a1,a0,true);ctx.closePath();ctx.fill();ctx.strokeStyle=rgba('#ffd84a',al);ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,R,a0,a1);ctx.stroke();ctx.shadowBlur=0;ctx.restore();
  for(let i=0;i<fxN(8);i++){const an=a0+2.6*rnd2(),q=Math.max(0,(a-.15)/.7);if(q<=0||q>1)continue;const x=f.x+Math.cos(an)*R*(1+q*.6),y=cy+Math.sin(an)*R*.6*(1+q*.6)+q*q*50;glCoin(x,y,4.5,q*20+i,true,1-q);}
  if(a>.2){const k=(a-.2)/.8;ctx.fillStyle=rgba('#ffe68a',1-k);hmStar2(f.x,cy,16+k*30);ctx.fillStyle=rgba('#ffffff',1-k);hmStar2(f.x,cy,8+k*14);
    ctx.strokeStyle=rgba('#c070ff',.7*(1-k));ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,cy,16+k*44,0,7);ctx.stroke();}};
function glFortuneBlade(t){if(!t)return false;fxF({k:'glBlade',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.8});
  fxSnd(t0=>{noise({ft:'highpass',f:2500,f2:7000,dur:.18,vol:.5,t:t0});tone({type:'sawtooth',f:1200,f2:2400,dur:.15,vol:.05,lp:5000,t:t0});const b=t0+.12;
    tone({f:160,f2:70,dur:.16,vol:.5,t:b});noise({ft:'lowpass',f:2000,dur:.12,vol:.35,t:b});[1568,2093,2637].forEach((f,i)=>tone({type:'triangle',f,dur:.35,vol:.1,t:b+.05+i*.05,send:true}));});return true;}

// the base game's rings give way to the above (Molten Core's and Gold Rain's come later, from a timer)
fxOwnSound(['moltencore','meteorhammer','worldrune','runeburst','goldrain','royalhaul','fortuneblade']);
const fmLater=(id,ms,col)=>{if(!SKILLS[id])return;const _r=SKILLS[id].run;SKILLS[id].run=function(l,x,y){const r=_r.apply(this,arguments);
  for(const d of ms)setTimeout(()=>{for(let i=fx.length-1;i>=0;i--){const e=fx[i];if(e&&!e.seed&&e.k==='ring'&&e.col===col&&e.x===x&&e.y===y)fx.splice(i,1);}},d+4);return r;};};
fmLater('moltencore',[0,320,640],'#9ae8ff');
// Gold Rain: whether the gold was paid decides the coins' colour, so look before the base takes it
if(SKILLS.goldrain){const _r=SKILLS.goldrain.run;SKILLS.goldrain.run=function(l,x,y){const paid=P&&P.gold>=50+l*10;glGoldRain(x,y,paid);const r=_r.apply(this,arguments);
  setTimeout(()=>{for(let i=fx.length-1;i>=0;i--){const e=fx[i];if(e&&!e.seed&&e.k==='ring'&&e.col==='#ffd84a'&&e.x===x&&e.y===y)fx.splice(i,1);}},304);return r;};}
if(SKILLS.royalhaul){const _r=SKILLS.royalhaul.run;SKILLS.royalhaul.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&!e.seed&&e.k==='ring')fx.splice(i,1);}return r;};}
