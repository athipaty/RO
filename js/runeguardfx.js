"use strict";
/* ================= Runeguard (Warden's second job): its own skills get their own look and sound (v2.3.227) =================
   (Rune Cleave and Hammer Quake are shared with the Runesmith line, so they look and sound the same there.)
   - Rune Cleave: a fiery arc cuts the foe and stamps a burning rune on it; a moment later the rune bursts into a
     ring of fire with rune shards flying out.
   - Hammer Quake: the ground heaves: a ring of rune-marked stone slabs bursts up round the hero with a shock ring
     and dust, then sinks back.
   - Rune Ward: five rune stones circle the hero, settle into a glowing ward circle on the ground, and each sends up
     a short pillar of light.
   - Stormbrand: a violet cut crackling with lightning brands a storm rune on the foe, with small bolts jumping off it.
   The runes are made-up angular marks, drawn from a seed. Sounds are built from plain tones and noise, composed for
   Sigilheart, and follow the Sound effects switch and volume. */
// an angular rune mark of size s, made from a seed
function rgGlyph(x,y,s,seed){const r=seeded(seed||1);ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x,y+s);
  const n=2+(r()>.6?1:0);for(let i=0;i<n;i++){const y0=-s*.8+i*s*.75,side=(i%2?-1:1)*(r()>.3?1:-1),up=r()>.5?-1:1;ctx.moveTo(x,y+y0);ctx.lineTo(x+side*s*.65,y+y0+up*s*.45);
    if(r()>.55){ctx.lineTo(x+side*s*.65,y+y0+up*s*.45+s*.5);}}ctx.stroke();}

// ---------- Rune Cleave ----------
FXK.rnCleave=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.15),al=a<.45?1:Math.max(0,(.7-a)/.25);ctx.lineCap='round';
  // the fiery cut
  if(a<.5){const al2=1-a/.5;for(const [w,c] of [[9,'#c83a0a'],[4,'#ff9a3a'],[1.5,'#fff0c0']]){ctx.strokeStyle=rgba(c,al2);ctx.lineWidth=w;ctx.beginPath();ctx.arc(f.x-10,cy+10,34,-2.6,-2.6+2.2*k);ctx.stroke();}}
  // the rune stamped on the foe, pulsing
  if(a>.1&&al>0){const p=1+.15*Math.sin(a*40);if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=12;}ctx.strokeStyle=rgba('#ffd070',al);ctx.lineWidth=3;rgGlyph(f.x,cy-h*.5-6,13*p,f.g||5);ctx.shadowBlur=0;}};
FXK.rnBurst=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,R=f.r||70,r=10+a*R,al=1-a;
  if(a<.25){ctx.fillStyle=rgba('#fff0c0',.8*(1-a/.25));ctx.beginPath();ctx.arc(f.x,cy,10+a*60,0,7);ctx.fill();}
  ctx.strokeStyle=rgba('#ff7a2a',.9*al);ctx.lineWidth=5*al+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();
  ctx.strokeStyle=rgba('#ffd070',al);ctx.lineWidth=1.6;for(let i=0;i<fxN(6);i++){const an=i/6*6.283+.3,d=a*R*.9,x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.5-a*10;rgGlyph(x,y,4.5,i+11);}};
function rnRuneCleave(t){if(!t)return false;const h=fxSz(t),o={x:t.x,y:t.y,h};fxF({...o,k:'rnCleave',g:(t.x|0)%9+3,dur:.7});fxF({...o,k:'rnBurst',r:70,dur:.55,t0:now+.2});fxF({...o,k:'flare',col:'#ff7a2a',r:50,dur:.3,t0:now+.2});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);},200);
  fxSnd(t0=>{noise({ft:'bandpass',f:500,f2:2200,dur:.14,vol:.5,q:1.2,t:t0});tone({f:150,f2:60,dur:.1,vol:.3,t:t0+.05});noise({f:3000,f2:6000,dur:.15,vol:.08,t:t0+.06});
    const b=t0+.2;tone({f:90,f2:40,dur:.3,vol:.55,t:b});noise({ft:'lowpass',f:2200,f2:300,dur:.35,vol:.45,t:b});for(let i=0;i<6;i++)noise({ft:'bandpass',f:2800+i*300,dur:.025,vol:.15,q:2,t:b+.04+i*.04});});return true;}

// ---------- Hammer Quake ----------
FXK.rnSlabs=(f,a)=>{const R=f.r||110,n=fxN(12),rise=a<.2?a/.2:a<.6?1:Math.max(0,1-(a-.6)/.4);ctx.lineJoin='round';
  for(let i=0;i<n;i++){const an=i/n*6.283+.2,d=R*(.55+.35*((i*37)%10)/10),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42,hgt=(12+((i*53)%9))*rise,w=7;if(hgt<1)continue;
    ctx.fillStyle='#6a5a48';ctx.strokeStyle='#2a2018';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x-w*.7,y-hgt);ctx.lineTo(x+w*.6,y-hgt-2);ctx.lineTo(x+w,y);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=rgba('#ffc070',.9*rise);ctx.lineWidth=1.3;rgGlyph(x,y-hgt*.5,Math.min(4,hgt*.3),i+21);}
  const r=12+Math.min(1,a/.4)*R,al=a<.4?1:Math.max(0,(1-a)/.6);ctx.strokeStyle=rgba('#c8a070',.8*al);ctx.lineWidth=4*al+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();};
function rnHammerQuake(){if(!P)return false;const o={x:P.x,y:P.y};fxF({...o,k:'rnSlabs',r:110,dur:1.2});fxF({...o,k:'quake',r:110,col:'#3a2a1a',glow:'#ffb060',dur:.7});fxF({...o,k:'fgDust',dur:.8});
  fxSnd(t0=>{tone({f:70,f2:28,dur:.6,vol:.8,t:t0});noise({ft:'lowpass',f:500,f2:80,dur:.9,vol:.5,t:t0});anvilClang(t0,180,.2,1.2);
    for(let i=0;i<8;i++){const s=t0+.08+i*.04+Math.random()*.03;tone({f:120+Math.random()*80,f2:60,dur:.07,vol:.2,t:s});noise({ft:'bandpass',f:900+Math.random()*500,dur:.05,vol:.18,q:2,t:s});}});return true;}

// ---------- Rune Ward ----------
FXK.rnWard=(f,a)=>{const R=34,k=Math.min(1,a/.4),al=a<.75?1:(1-a)/.25,spin=a*3+(1-k)*4;if(!window.LITE){ctx.shadowColor='#7fd3ff';ctx.shadowBlur=10;}
  // the ward circle drawn round as the stones settle
  ctx.strokeStyle=rgba('#7fd3ff',.85*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,6.283*k);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.7,R*.7*.42,0,0,6.283*k);ctx.stroke();
  for(let i=0;i<5;i++){const an=i*1.257+spin,y0=f.y-30*(1-k),x=f.x+Math.cos(an)*R*.85,y=y0+Math.sin(an)*R*.85*.42;ctx.fillStyle=rgba('#4a5a7a',al);ctx.strokeStyle=rgba('#bfe8ff',al);ctx.lineWidth=1.2;
    ctx.beginPath();ctx.ellipse(x,y-5,5.5,7.5,0,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle=rgba('#bfe8ff',al);ctx.lineWidth=1.3;rgGlyph(x,y-5,4,i+31);
    if(k>=1&&a<.8){const p=Math.min(1,(a-.4)/.15)*(1-Math.max(0,(a-.6)/.2));ctx.fillStyle=rgba('#bfe8ff',.45*p);ctx.fillRect(x-2,y-8-40*p,4,40*p);}}ctx.shadowBlur=0;};
function rnRuneWard(){if(!P)return false;fxF({k:'rnWard',x:P.x,y:P.y,o:P,dur:1.6});
  fxSnd(t0=>{for(let i=0;i<5;i++){tone({type:'triangle',f:300+i*40,dur:.06,vol:.2,t:t0+i*.1});noise({ft:'bandpass',f:1200,dur:.04,vol:.15,q:3,t:t0+i*.1});}
    tone({f:147,dur:1,vol:.12,a:.2,t:t0+.5});tone({f:220,dur:1,vol:.08,a:.2,t:t0+.5});[880,1175,1480].forEach((f,i)=>tone({f,dur:.8,vol:.07,t:t0+.65+i*.05,send:true}));});return true;}

// ---------- Stormbrand ----------
FXK.rnBrand=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.15),al=a<.5?1:(1-a)/.5,rnd2=seeded((f.seed||211)+Math.floor(a*16));ctx.lineCap='round';
  if(a<.4){const al2=1-a/.4;for(const [w,c] of [[8,'#6a50c0'],[3,'#d8c8ff'],[1.2,'#ffffff']]){ctx.strokeStyle=rgba(c,al2);ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(f.x-26,cy+16);ctx.lineTo(f.x-26+52*k,cy+16-32*k);ctx.stroke();}}
  if(a>.1){if(!window.LITE){ctx.shadowColor='#c8b0ff';ctx.shadowBlur=12;}ctx.strokeStyle=rgba('#e8e0ff',al);ctx.lineWidth=3;rgGlyph(f.x,cy-h*.5-6,13,41);ctx.shadowBlur=0;
    ctx.strokeStyle=rgba('#d8c8ff',.9*al);ctx.lineWidth=1.3;for(let i=0;i<fxN(3);i++){const an=rnd2()*6.28,len=14+rnd2()*14;let x=f.x,y=cy;ctx.beginPath();ctx.moveTo(x,y);
      for(let s=1;s<=4;s++){x=f.x+Math.cos(an)*len*s/4+(rnd2()-.5)*6;y=cy+Math.sin(an)*len*s/4*.8+(rnd2()-.5)*6;ctx.lineTo(x,y);}ctx.stroke();}}};
function rnStormbrand(t){if(!t)return false;fxF({k:'rnBrand',x:t.x,y:t.y,h:fxSz(t),dur:.8});fxF({k:'flare',x:t.x,y:t.y,h:fxSz(t),col:'#c8b0ff',r:40,dur:.25,t0:now+.08});
  fxSnd(t0=>{noise({ft:'bandpass',f:600,f2:2600,dur:.12,vol:.45,q:1.2,t:t0});tone({type:'sawtooth',f:1500,f2:200,dur:.1,vol:.08,lp:5000,t:t0+.06});noise({ft:'highpass',f:2800,dur:.08,vol:.25,t:t0+.06});
    for(let i=0;i<6;i++)noise({ft:'bandpass',f:3500+i*300,dur:.02,vol:.14,q:3,t:t0+.15+i*.06+Math.random()*.03});});return true;}

fxOwnSound(['runecleave','hammerquake','runeward','stormbrand']);
