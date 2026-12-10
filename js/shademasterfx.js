"use strict";
/* ================= Soulreaper and Plaguelord (the Shade's masters): their own look and sound (v2.3.240) =================
   Soulreaper
   - Death Mark: a crimson sigil brands itself onto the monster and flares, two cuts cross through it, and it cracks
     apart into drifting ash.
   - Reaper's Harvest: a huge ghostly scythe sweeps a full circle around the hero, leaving a dark red wake, and red
     wisps rise from every cut and stream back into the hero.
   - Eclipse Veil: a dark disc slides across a bright ring above the hero, the corona flares, and a violet veil
     drapes down around them and ripples.
   Plaguelord
   - Death Bloom: a dark bud pushes out of the wound, opens into a sickly lime flower, puffs out spores, and wilts.
   - Pestilence: the ground in the area is stained and veined, and a swarm of tiny flies loops and buzzes over it
     for the whole six seconds.
   - Blight Nova: the ground under the hero blackens, green veins race outward, and a ring of thorny bursts erupts
     along the edge with a shockwave.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ================= Soulreaper =================
const srSigil=(x,y,s,col,al)=>{ctx.strokeStyle=rgba(col,al);ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x,y-s*.8);ctx.lineTo(x,y+s*.8);ctx.moveTo(x-s*.55,y-s*.1);ctx.lineTo(x,y+s*.35);ctx.lineTo(x+s*.55,y-s*.1);ctx.stroke();
  ctx.fillStyle=rgba(col,al);ctx.beginPath();ctx.moveTo(x,y-s*.75);ctx.lineTo(x+s*.18,y-s*.5);ctx.lineTo(x,y-s*.25);ctx.lineTo(x-s*.18,y-s*.5);ctx.closePath();ctx.fill();};
FXK.srMark=(f,a)=>{const h=f.h||14,cy=f.y-h*.75,rnd2=seeded(f.seed||439),brand=Math.min(1,a/.15);
  if(a<.6){const fl=a>.15&&a<.3?1-(a-.15)/.15:0,s=12+(1-brand)*14;if(!window.LITE){ctx.shadowColor='#ff2a4a';ctx.shadowBlur=8+fl*14;}srSigil(f.x,cy,s,'#ff3a5a',brand);ctx.shadowBlur=0;
    if(fl>0){ctx.fillStyle=rgba('#ffd0d8',.6*fl);ctx.beginPath();ctx.arc(f.x,cy,s+6,0,7);ctx.fill();}}
  for(const [st,an] of [[.3,-1.2],[.4,.35]]){if(a<st||a>st+.25)continue;const k=(a-st)/.25,L=h+22,c=Math.cos(an),s=Math.sin(an),e=Math.min(1,k*3);
    ctx.strokeStyle=rgba('#ffffff',1-k);ctx.lineWidth=3*(1-k)+1;ctx.beginPath();ctx.moveTo(f.x-c*L,cy-s*L);ctx.lineTo(f.x-c*L+c*2*L*e,cy-s*L+s*2*L*e);ctx.stroke();
    ctx.strokeStyle=rgba('#ff2a4a',.8*(1-k));ctx.lineWidth=1.2;ctx.stroke();}
  if(a>=.6){const k=(a-.6)/.4;for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,d=4+k*(14+rnd2()*20),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d-k*20*rnd2(),s=1.5+rnd2()*2.5;
      ctx.fillStyle=rgba(i%3?'#3a1018':'#ff3a5a',1-k);ctx.save();ctx.translate(x,y);ctx.rotate(k*5+i);ctx.fillRect(-s,-s*.5,s*2,s);ctx.restore();}}};
function srDeathMark(t){if(!t)return false;fxF({k:'srMark',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.9});
  fxSnd(t0=>{noise({ft:'bandpass',f:3000,f2:800,dur:.2,vol:.3,q:1.5,t:t0});tone({type:'triangle',f:220,dur:.8,vol:.12,t:t0+.05,send:true});tone({type:'triangle',f:233,dur:.8,vol:.08,t:t0+.05});
    for(const d of [.27,.36]){noise({ft:'highpass',f:4000,f2:8000,dur:.08,vol:.35,t:t0+d});tone({type:'triangle',f:2600,f2:2200,dur:.15,vol:.07,t:t0+d});}
    tone({f:100,f2:45,dur:.25,vol:.45,t:t0+.36});noise({ft:'lowpass',f:2000,f2:300,dur:.4,vol:.12,t:t0+.55});});return true;}

FXK.srHarvest=(f,a)=>{const R=120,sw=Math.min(1,a/.45),e=1-(1-sw)*(1-sw)*(1-sw),ang=-1.9+e*6.6,al=a>.75?(1-a)/.25:1,cy=f.y-10;
  if(sw<1||a<.6){const tail=Math.min(e*6.6,2.6);ctx.lineCap='round';for(let j=0;j<6;j++){const a0=ang-tail*(j+1)/6,a1=ang-tail*j/6;
      ctx.strokeStyle=rgba(j<2?'#ff5a7a':'#8a1a30',(.75-j*.1)*(sw<1?1:Math.max(0,1-(a-.45)/.15)));ctx.lineWidth=10-j;ctx.beginPath();ctx.ellipse(f.x,cy,R*.92,R*.42,0,a0,a1);ctx.stroke();}ctx.lineCap='butt';}
  if(sw<1){const hx=f.x+Math.cos(ang)*R*.9,hy=cy+Math.sin(ang)*R*.42;ctx.strokeStyle=rgba('#5a4050',.85);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x,cy-10);ctx.lineTo(hx,hy-10);ctx.stroke();
    ctx.save();ctx.translate(hx,hy-10);ctx.rotate(ang+1.57);if(!window.LITE){ctx.shadowColor='#ff3a5a';ctx.shadowBlur=10;}ctx.fillStyle=rgba('#e8d8e0',.92);
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(26,-18,52,-4);ctx.quadraticCurveTo(28,-6,0,8);ctx.closePath();ctx.fill();ctx.strokeStyle='#ff3a5a';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();ctx.shadowBlur=0;}
  if(a>.4){const k=(a-.4)/.6,rnd2=seeded(f.seed||443);for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,r0=(.6+rnd2()*.4)*R,q=Math.min(1,k*1.3+rnd2()*.2),
      x=f.x+Math.cos(an)*r0*(1-q),y=cy+Math.sin(an)*r0*.42*(1-q)-Math.sin(q*Math.PI)*30-q*10;
      ctx.fillStyle=rgba('#ff5a7a',al*(q<1?1:0));ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();ctx.fillStyle=rgba('#ff5a7a',.3*al*(q<1?1:0));ctx.beginPath();ctx.arc(x,y+5,2,0,7);ctx.fill();}}};
function srReapersHarvest(){if(!P)return false;fxF({k:'srHarvest',x:P.x,y:P.y,o:P,dur:1.2});
  fxSnd(t0=>{noise({ft:'bandpass',f:300,f2:1800,dur:.55,vol:1.4,q:.8,t:t0});tone({type:'sawtooth',f:70,f2:110,dur:.5,vol:.25,lp:500,t:t0});tone({type:'triangle',f:1200,f2:3200,dur:.45,vol:.12,t:t0});
    for(let i=0;i<5;i++)tone({type:'sine',f:880+i*110,f2:1320+i*110,dur:.2,vol:.16,t:t0+.6+i*.08,send:true});});return true;}

FXK.srEclipse=(f,a)=>{const cy=f.y-78,R=14,al=a<.1?a/.1:a>.8?(1-a)/.2:1,slide=Math.min(1,a/.35);ctx.save();ctx.globalAlpha=al;
  if(!window.LITE){ctx.shadowColor='#fff0c0';ctx.shadowBlur=slide>=1?18:8;}ctx.fillStyle='#fff4d0';ctx.beginPath();ctx.arc(f.x,cy,R,0,7);ctx.fill();ctx.shadowBlur=0;
  if(slide>=1&&a<.6){const k=(a-.35)/.25;ctx.strokeStyle=rgba('#ffe8b0',1-k);ctx.lineWidth=2;for(let i=0;i<12;i++){const an=i*.524;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*(R+2),cy+Math.sin(an)*(R+2));ctx.lineTo(f.x+Math.cos(an)*(R+6+k*14),cy+Math.sin(an)*(R+6+k*14));ctx.stroke();}}
  if(slide>=1){ctx.strokeStyle='rgba(255,240,200,.9)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(f.x,cy,R+1,0,7);ctx.stroke();}ctx.fillStyle='#1a1428';ctx.beginPath();ctx.arc(f.x+(1-slide)*30,cy,R-2.5,0,7);ctx.fill();ctx.restore();
  if(a>.35){const k=Math.min(1,(a-.35)/.3);for(let i=0;i<fxN(14);i++){const an=i/14*6.28,x=f.x+Math.cos(an)*22,z=Math.sin(an),wv=Math.sin(a*14+i*.9)*2.5;
      ctx.strokeStyle=rgba(z>0?'#b8a8f0':'#6a5aa8',(.55+z*.2)*al);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*12,cy+12);ctx.quadraticCurveTo(x+wv,(cy+f.y)/2,x+wv*.5,cy+12+(f.y-cy-12)*k);ctx.stroke();}}};
function srEclipseVeil(){if(!P)return false;fxF({k:'srEclipse',x:P.x,y:P.y,o:P,dur:1.5});
  fxSnd(t0=>{tone({type:'sine',f:110,dur:1,vol:.25,t:t0});tone({type:'sine',f:165,dur:1,vol:.12,t:t0});tone({type:'triangle',f:55,f2:52,dur:.9,vol:.15,t:t0});
    const c=t0+.5;for(let i=0;i<6;i++)tone({type:'triangle',f:2093+i*233,dur:.25,vol:.06,t:c+i*.03,send:true});noise({ft:'bandpass',f:800,f2:2500,dur:.6,vol:.25,q:.8,t:c+.05});});return true;}

// ================= Plaguelord =================
FXK.plBloom=(f,a)=>{const h=f.h||14,cy=f.y-h*.75,rnd2=seeded(f.seed||449),grow=Math.min(1,a/.15),open=a<.15?0:Math.min(1,(a-.15)/.2),wilt=a>.65?(a-.65)/.35:0;
  ctx.strokeStyle='#3a5a1a';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(f.x,cy+8);ctx.quadraticCurveTo(f.x-4,cy,f.x,cy-10*grow);ctx.stroke();
  const bx=f.x,by=cy-10*grow+wilt*10;
  for(let i=0;i<6;i++){const an=-1.57+i*1.047+(1-open)*0+wilt*.4,L=(6+open*12)*(1-wilt*.3),w=4+open*3,fall=wilt*(10+i*4);
    ctx.save();ctx.translate(bx+Math.cos(an)*fall*.5,by+fall);ctx.rotate(an+1.57+wilt*(i%2?.8:-.8));ctx.fillStyle=rgba(i%2?'#b8ff5a':'#98e040',1-wilt);ctx.beginPath();ctx.ellipse(0,-L/2-1,w,L/2+1,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#2a4a10',1-wilt);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-L*.8);ctx.stroke();ctx.restore();}
  ctx.fillStyle=rgba('#4a1a3a',1-wilt);ctx.beginPath();ctx.arc(bx,by,4+open*1.5,0,7);ctx.fill();
  if(open>=1){const k=Math.min(1,(a-.35)/.45);for(let i=0;i<fxN(12);i++){const an=rnd2()*6.28,d=6+k*(20+rnd2()*24),x=bx+Math.cos(an)*d,y=by+Math.sin(an)*d*.7-k*10;
    ctx.fillStyle=rgba(i%2?'#e0ff90':'#9ad040',.8*(1-k));ctx.beginPath();ctx.arc(x,y,1.8+rnd2()*1.6,0,7);ctx.fill();}}};
function plDeathBloom(t){if(!t)return false;fxF({k:'plBloom',x:t.x,y:t.y,o:t,h:fxSz(t),dur:1});
  fxSnd(t0=>{noise({ft:'lowpass',f:900,f2:300,dur:.15,vol:.5,t:t0});tone({f:140,f2:60,dur:.15,vol:.35,t:t0});
    tone({type:'sawtooth',f:180,f2:420,dur:.3,vol:.06,lp:1200,t:t0+.15});noise({ft:'bandpass',f:1500,f2:3500,dur:.35,vol:.3,q:1.2,t:t0+.35});
    for(let i=0;i<4;i++)tone({type:'sine',f:700-i*80,f2:300,dur:.12,vol:.08,t:t0+.7+i*.06});});return true;}

FXK.plSwarm=(f,a)=>{const R=f.r||140,T=a*(f.dur||6),grow=Math.min(1,a/.06),al=(a>.9?(1-a)/.1:1)*grow,rnd2=seeded(f.seed||457);
  ctx.fillStyle=rgba('#3a4a1a',.28*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*grow,R*.45*grow,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#8ad84a',.5*al);ctx.lineWidth=1.3;for(let i=0;i<fxN(9);i++){const an=rnd2()*6.28;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);
    for(let s=1;s<=4;s++){const d=R*.24*s*grow,j=(rnd2()-.5)*.5;x=f.x+Math.cos(an+j)*d;y=f.y+Math.sin(an+j)*d*.45;ctx.lineTo(x,y);}ctx.stroke();}
  for(let c=0;c<3;c++){const cx=f.x+Math.cos(c*2.1+T*.4)*R*.45,cyy=f.y-18+Math.sin(c*2.1+T*.4)*R*.2;
    for(let i=0;i<fxN(14);i++){const sp=2+rnd2()*3,ph=rnd2()*6.28,rx=10+rnd2()*22,ry=6+rnd2()*12,x=cx+Math.cos(T*sp+ph)*rx,y=cyy+Math.sin(T*sp*1.3+ph)*ry;
      ctx.fillStyle=rgba('#1a1a10',.95*al);ctx.beginPath();ctx.arc(x,y,2.4,0,7);ctx.fill();ctx.fillStyle=rgba('#e0ffc0',.7*al);const wf=Math.sin(T*60+i)>0?3.4:1.5;ctx.fillRect(x-wf,y-2.6,wf*2,1.5);}}};
function plPestilence(x,y){if(x==null)return false;fxF({k:'plSwarm',x,y,r:140,dur:6});
  fxSnd(t0=>{for(const [f,v] of [[180,.05],[186,.04],[242,.03]]){tone({type:'sawtooth',f,f2:f*1.03,dur:1.8,vol:v,lp:1400,t:t0});}
    noise({ft:'bandpass',f:500,dur:.5,vol:.25,q:1,t:t0});tone({f:90,f2:50,dur:.3,vol:.3,t:t0});});return true;}

FXK.plNova=(f,a)=>{const R=130,rnd2=seeded(f.seed||461),dark=Math.min(1,a/.15),vein=Math.min(1,Math.max(0,(a-.1)/.3)),al=a>.75?(1-a)/.25:1;
  ctx.fillStyle=rgba('#141a0a',.5*dark*al);ctx.beginPath();ctx.ellipse(f.x,f.y,30+vein*30,(30+vein*30)*.45,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#c8ff70',.85*al);ctx.lineWidth=1.8;if(!window.LITE){ctx.shadowColor='#9be35a';ctx.shadowBlur=6;}
  for(let i=0;i<fxN(12);i++){const an=i*.524+rnd2()*.3;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);const st=Math.ceil(vein*6);
    for(let s=1;s<=st;s++){const d=R*s/6,j=(rnd2()-.5)*.35;x=f.x+Math.cos(an+j)*d;y=f.y+Math.sin(an+j)*d*.45;ctx.lineTo(x,y);}ctx.stroke();}ctx.shadowBlur=0;
  if(a>.4){const k=(a-.4)/.6;for(let i=0;i<fxN(14);i++){const an=i*.449,x=f.x+Math.cos(an)*R,y=f.y+Math.sin(an)*R*.45,up=Math.sin(Math.min(1,k*2.5)*Math.PI)*(14+(i%3)*6);
      if(up>0.5){ctx.fillStyle=rgba(i%2?'#98e040':'#c8ff70',al);ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x,y-up);ctx.lineTo(x+4,y);ctx.closePath();ctx.fill();
        ctx.beginPath();ctx.moveTo(x+2,y);ctx.lineTo(x+6,y-up*.6);ctx.lineTo(x+7,y);ctx.closePath();ctx.fill();}}
    const r=R*(.3+k*.8);ctx.strokeStyle=rgba('#e0ff90',.9*(1-k));ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.45,0,0,7);ctx.stroke();
    if(!window.LITE)for(let i=0;i<fxN(8);i++){const an=i*.785+.3,x=f.x+Math.cos(an)*R*(.8+k*.3),y=f.y+Math.sin(an)*R*.45-k*16;ctx.fillStyle=rgba('#9ab070',.35*(1-k));ctx.beginPath();ctx.arc(x,y,8+k*10,0,7);ctx.fill();}}};
function plBlightNova(){if(!P)return false;fxF({k:'plNova',x:P.x,y:P.y,o:P,dur:1.1});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.2);},440);
  fxSnd(t0=>{tone({type:'sawtooth',f:45,f2:70,dur:.45,vol:.12,lp:300,t:t0});for(let i=0;i<10;i++)noise({ft:'bandpass',f:2000+((i*3)%5)*500,dur:.03,vol:.18,q:3,t:t0+.1+i*.03});
    const b=t0+.44;tone({f:90,f2:35,dur:.4,vol:.6,t:b});noise({ft:'lowpass',f:1800,f2:300,dur:.5,vol:.6,t:b});noise({ft:'bandpass',f:900,dur:.15,vol:.35,q:2,t:b});});return true;}

fxOwnSound(['deathmark','reapersharvest','eclipseveil','deathbloom','pestilence','blightnova']);
