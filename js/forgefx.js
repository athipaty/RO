"use strict";
/* ================= the Forgehand's skills, each with its own look and sound (v2.3.223, user request) =================
   (Hew has its heavy chop in js/heavyfx.js and its sound in js/wardensnd.js.)
   - Wide Chop: a broad copper axe arc sweeps a full low circle round the hero, throwing wood chips and sparks
     outward over a cut ring in the grass.
   - Anvil Drop: an iron anvil falls from the sky over a growing shadow, slams down with dust, cracks and a spray
     of sparks, bounces once and fades; little stars spin where it hit.
   - Forge Fire: a ring of coals glows at the hero's feet, flame tongues rise round them, and three hammer-strike
     spark bursts ring out with heat waves.
   Sounds are built from plain tones and noise, composed for Sigilheart; they replace the shared chime for these
   skills and follow the Sound effects switch and volume. Lite mode draws fewer bits. */
const fgSnd=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;try{fn(AU.ctx.currentTime);}catch(e){}};

// ---------- Wide Chop ----------
FXK.fgSweep=(f,a)=>{const R=f.r||80,head=-1.57+a*6.6,al=a<.75?1:(1-a)/.25,cy=f.y-6;ctx.lineCap='round';
  for(const [w,c,o,tail] of [[24,'#a8602a',.35,2.6],[12,'#e8a060',.7,2],[4,'#fff0d0',.95,1.2]]){ctx.strokeStyle=rgba(c,o*al);ctx.lineWidth=w;ctx.beginPath();
    for(let i=0;i<=26;i++){const an=head-tail*i/26;const x=f.x+Math.cos(an)*R,y=cy+Math.sin(an)*R*.42;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  // the axe head at the front of the arc
  const hx=f.x+Math.cos(head)*R,hy=cy+Math.sin(head)*R*.42;ctx.save();ctx.translate(hx,hy);ctx.rotate(head+1.57);ctx.fillStyle=rgba('#d8dce4',al);ctx.strokeStyle=rgba('#3a2a1a',al);ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(-2,-4);ctx.quadraticCurveTo(9,-12,11,0);ctx.quadraticCurveTo(9,12,-2,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();};
FXK.fgCut=(f,a)=>{const R=f.r||80,k=Math.min(1,a/.6),al=a<.6?1:(1-a)/.4;ctx.strokeStyle=rgba('#e8c090',.7*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,-1.57,-1.57+k*6.283);ctx.stroke();
  const rnd2=seeded(f.seed||127);for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,d=R*(.9+a*(.4+rnd2()*.5)),x=f.x+Math.cos(an)*d,y=f.y-4+Math.sin(an)*d*.42-Math.sin(Math.PI*a)*(10+rnd2()*14);
    ctx.save();ctx.translate(x,y);ctx.rotate(a*8+i);ctx.fillStyle=rgba(i%3?'#c8945a':'#ffd070',1-a);if(i%3)ctx.fillRect(-3,-1.3,6,2.6);else{ctx.beginPath();ctx.arc(0,0,1.6,0,7);ctx.fill();}ctx.restore();}};
function fgWideChop(){if(!P)return false;const o={x:P.x,y:P.y,o:P,r:80};fxF({...o,k:'fgSweep',dur:.45});fxF({...o,k:'fgCut',dur:.8});if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.06);
  fgSnd(t0=>{noise({ft:'bandpass',f:250,f2:1100,dur:.38,vol:1.1,q:.9,t:t0});tone({type:'triangle',f:90,f2:150,dur:.35,vol:.15,lp:500,t:t0});
    for(let i=0;i<3;i++){tone({f:150,f2:60,dur:.1,vol:.3,t:t0+.12+i*.1});noise({ft:'lowpass',f:1500,f2:400,dur:.08,vol:.25,t:t0+.12+i*.1});}});return true;}

// ---------- Anvil Drop ----------
function fgAnvil(x,y,s,al){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=rgba('#5a5e68',al);ctx.strokeStyle=rgba('#1e2026',al);ctx.lineWidth=1.4;ctx.beginPath();
  ctx.moveTo(-20,-20);ctx.lineTo(14,-20);ctx.quadraticCurveTo(24,-19,28,-13);ctx.lineTo(10,-12);ctx.lineTo(8,-6);ctx.lineTo(12,0);ctx.lineTo(-12,0);ctx.lineTo(-8,-6);ctx.lineTo(-10,-12);ctx.lineTo(-20,-13);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=rgba('#9aa0aa',al);ctx.fillRect(-19,-20,32,3);ctx.restore();}
FXK.fgDrop=(f,a)=>{const hit=.28;
  if(a<hit){const k=a/hit,y=f.y-220+k*k*220;const sr=6+k*24;ctx.fillStyle=rgba('#000000',.15+k*.25);ctx.beginPath();ctx.ellipse(f.x,f.y,sr,sr*.42,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#e0e4ec',.35);ctx.lineWidth=2;ctx.beginPath();for(const dx of [-12,0,12]){ctx.moveTo(f.x+dx,y-30);ctx.lineTo(f.x+dx,y-30-40*k);}ctx.stroke();fgAnvil(f.x,y,1.35,1);return;}
  const t=(a-hit)/(1-hit),b=t<.3?Math.sin(t/.3*Math.PI)*10:0,al=t<.6?1:(1-t)/.4;fgAnvil(f.x,f.y-b,1.35,al);
  if(t<.25){const fl=1-t/.25;ctx.fillStyle=rgba('#fff4d0',.8*fl);ctx.beginPath();ctx.ellipse(f.x,f.y-4,20+t*120,(20+t*120)*.42,0,0,7);ctx.fill();}};
FXK.fgSparks=(f,a)=>{const rnd2=seeded(f.seed||131);ctx.lineCap='round';for(let i=0;i<fxN(16);i++){const an=-3.14+rnd2()*3.14,sp=50+rnd2()*80,x=f.x+Math.cos(an)*sp*a,y=f.y-14+Math.sin(an)*sp*a*.7+90*a*a,px=f.x+Math.cos(an)*sp*Math.max(0,a-.06),py=f.y-14+Math.sin(an)*sp*Math.max(0,a-.06)*.7+90*Math.max(0,a-.06)**2;
  ctx.strokeStyle=rgba(i%2?'#ffd070':'#ffffff',1-a);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);ctx.stroke();}};
FXK.fgDust=(f,a)=>{const rnd2=seeded(f.seed||137);for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,d=20+a*(50+rnd2()*30),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-a*10;
  ctx.fillStyle=rgba('#b8a890',.45*(1-a));ctx.beginPath();ctx.arc(x,y,7+a*12,0,7);ctx.fill();}};
FXK.fgStars=(f,a)=>{const al=a<.8?1:(1-a)/.2;for(let i=0;i<4;i++){const an=i*1.571+a*9,x=f.x+Math.cos(an)*24,y=f.y-36+Math.sin(an)*7,s=3.5;ctx.fillStyle=rgba('#ffe070',al);ctx.beginPath();
  for(let k=0;k<10;k++){const b=k*.628-1.57,r=k%2?s*.45:s;ctx.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r);}ctx.closePath();ctx.fill();}};
function fgAnvilDrop(x,y){if(x==null)return false;const hit=now+.25;fxF({k:'fgDrop',x,y,dur:.9});fxF({k:'quake',x,y,r:90,col:'#3a3a3a',glow:'#ffb060',dur:.7,t0:hit});fxF({k:'fgSparks',x,y,dur:.6,t0:hit});
  fxF({k:'fgDust',x,y,dur:.8,t0:hit});fxF({k:'fgStars',x,y,dur:1.3,t0:hit+.1});
  fgSnd(t0=>{tone({f:1600,f2:500,slide:.25,dur:.26,vol:.06,t:t0});noise({ft:'bandpass',f:2500,f2:600,dur:.25,vol:.15,q:3,t:t0});const h=t0+.25;
    tone({f:80,f2:30,dur:.45,vol:.6,t:h});noise({ft:'lowpass',f:1200,f2:150,dur:.4,vol:.4,t:h});anvilClang(h,300,.24,1.4);
    anvilClang(h+.2,340,.12,.6);for(let i=0;i<6;i++)noise({ft:'bandpass',f:500+i*120,dur:.04,vol:.15,q:2,t:h+.08+i*.05});});return true;}

// ---------- Forge Fire ----------
FXK.fgCoals=(f,a)=>{const al=a<.15?a/.15:a>.75?(1-a)/.25:1,rnd2=seeded(f.seed||139);for(let i=0;i<fxN(16);i++){const an=i/16*6.283,x=f.x+Math.cos(an)*26,y=f.y+Math.sin(an)*11,gl=.6+.4*Math.sin(a*20+i*2);
  ctx.fillStyle=rgba(gl>.8?'#ffd070':'#ff6a2a',al*gl);ctx.beginPath();ctx.ellipse(x,y,4+rnd2()*2,2.6,0,0,7);ctx.fill();}
  const g=ctx.createRadialGradient(f.x,f.y,4,f.x,f.y,34);g.addColorStop(0,rgba('#ffa040',.6*al));g.addColorStop(1,rgba('#ff8a3a',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,34,15,0,0,7);ctx.fill();};
FXK.fgFlames=(f,a)=>{const al=Math.sin(Math.PI*a),n=fxN(8);for(let i=0;i<n;i++){const an=i/n*6.283+a*2,x=f.x+Math.cos(an)*30,y=f.y+Math.sin(an)*10,fr=Math.abs(Math.cos(an))<.8,hh=(30+12*Math.sin(a*25+i*1.7))*al*(fr?.35:1),w=7;/* (v2.3.349) only the flames at the hero's sides rise tall; those over the body stay low and see-through so the hero shows */
  if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=10;}ctx.fillStyle=rgba(i%2?'#ff7a2a':'#ffc040',(fr?.55:.95)*al);ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w,y-hh*.6,x+Math.sin(a*30+i)*3,y-hh);ctx.quadraticCurveTo(x+w,y-hh*.6,x+w,y);ctx.closePath();ctx.fill();ctx.fillStyle=rgba('#fff0b0',.8*al);ctx.beginPath();ctx.ellipse(x,y-hh*.25,w*.35,hh*.22,0,0,7);ctx.fill();}ctx.shadowBlur=0;};
FXK.fgStrike=(f,a)=>{const cx=f.x+(f.dir||1)*12,cy=f.y-24,rnd2=seeded(f.seed||149);if(a<.2){ctx.fillStyle=rgba('#fff4d0',1-a/.2);ctx.beginPath();ctx.arc(cx,cy,6+a*40,0,7);ctx.fill();}
  ctx.lineCap='round';for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,d=a*(18+rnd2()*22),x=cx+Math.cos(an)*d,y=cy+Math.sin(an)*d+a*a*20;ctx.strokeStyle=rgba(i%2?'#ffd070':'#ffffff',1-a);ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(x-Math.cos(an)*4,y-Math.sin(an)*4);ctx.lineTo(x,y);ctx.stroke();}
  const r=8+a*34;ctx.strokeStyle=rgba('#ffb060',.6*(1-a));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,cy,r,r*.7,0,0,7);ctx.stroke();};
function fgForgeFire(){if(!P)return false;const o={x:P.x,y:P.y,o:P},dir=P.face<0?-1:1;fxF({...o,k:'fgCoals',dur:1.5});fxF({...o,k:'fgFlames',dur:1.3,t0:now+.1});
  for(let i=0;i<3;i++)fxF({...o,k:'fgStrike',dir,dur:.4,t0:now+.15+i*.25,seed:300+i*11});
  fgSnd(t0=>{noise({ft:'lowpass',f:300,f2:1200,dur:.5,vol:.5,a:.2,t:t0});noise({ft:'lowpass',f:1000,f2:300,dur:.4,vol:.3,t:t0+.5});
    for(let i=0;i<14;i++)noise({ft:'bandpass',f:2000+Math.random()*2500,dur:.02,vol:.12,q:3,t:t0+.1+Math.random()*1.1});
    for(let i=0;i<3;i++)anvilClang(t0+.15+i*.25,520+i*40,.2+i*.05,.9);noise({f:4500,dur:.7,vol:.08,t:t0+1.05});});return true;}

// ---------- hooking them in ----------
if(typeof WD_SND!=='undefined')Object.assign(WD_SND,{widechop:()=>{},anvildrop:()=>{},forgefire:()=>{}}); // their own sounds play with the effect
if(SKILLS.widechop){const _r=SKILLS.widechop.run;SKILLS.widechop.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='ring'&&!fx[i].seed)fx.splice(i,1);return r;};}
