"use strict";
/* ================= Wildstalker (Ranger's second job): its own skills get their own look and sound (v2.3.231) =================
   (Rapid Fire has its own in js/sharpshooterfx.js. Toxic Fang is shared with the Venomancer and Eagle's Call with
   the Falconer, so they look and sound the same there.)
   - Toxic Fang: a pair of green fangs snaps shut on the monster, venom drips from their tips and splashes; every
     poison tick after it, a drop of venom falls onto the monster and hisses.
   - Eagle's Call: an eagle sweeps in a wide arc over the hero with a cry, golden feathers drift down, a crest of
     spread wings rises over the hero's head and wind streams upward.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Toxic Fang ----------
FXK.wsFangs=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,close=a<.25?a/.25:1,al=a>.6?(1-a)/.4:1,gap=(1-close)*22+3,w=h+10;
  if(!window.LITE){ctx.shadowColor='#9be35a';ctx.shadowBlur=10;}ctx.fillStyle=rgba('#effff0',al);ctx.strokeStyle=rgba('#4a8a2a',al);ctx.lineWidth=1.6;
  for(const s of [-1,1]){for(const dx of [-.45,.45]){const x=f.x+dx*w,y0=cy+s*gap;ctx.beginPath();ctx.moveTo(x-6,y0);ctx.quadraticCurveTo(x-2,y0-s*10,x+(dx>0?-2:2),y0-s*18);ctx.quadraticCurveTo(x+2,y0-s*8,x+6,y0);ctx.closePath();ctx.fill();ctx.stroke();}}
  ctx.shadowBlur=0;
  if(a>=.25){const k=(a-.25)/.75,rnd2=seeded(f.seed||271);for(let i=0;i<fxN(8);i++){const an=-1.57+(rnd2()-.5)*2.8,sp=20+rnd2()*30,x=f.x+Math.cos(an)*sp*k,y=cy+Math.sin(an)*sp*k+k*k*40;
    ctx.fillStyle=rgba(i%2?'#9be35a':'#d8ff90',1-k);ctx.beginPath();ctx.ellipse(x,y,2.6,3.6,0,0,7);ctx.fill();}
    for(const dx of [-.45,.45]){const x=f.x+dx*w,y=cy+3+k*20;ctx.fillStyle=rgba('#9be35a',.9*(1-k));ctx.beginPath();ctx.moveTo(x,y-5);ctx.quadraticCurveTo(x+3,y,x,y+3);ctx.quadraticCurveTo(x-3,y,x,y-5);ctx.fill();}
    if(k<.3){ctx.fillStyle=rgba('#e8ffc0',.8*(1-k/.3));ctx.beginPath();ctx.ellipse(f.x,cy,10+k*60,(10+k*60)*.5,0,0,7);ctx.fill();}}};
FXK.wsDrop=(f,a)=>{const h=f.h||14,top=f.y-h*2-40,hit=f.y-h*.9,fall=.45;
  if(a<fall){const k=a/fall,y=top+(hit-top)*k*k;ctx.fillStyle='#8ad84a';ctx.strokeStyle='#d8ff90';ctx.lineWidth=1;if(!window.LITE){ctx.shadowColor='#9be35a';ctx.shadowBlur=8;}ctx.beginPath();ctx.moveTo(f.x,y-14);ctx.quadraticCurveTo(f.x+8,y,f.x,y+6);ctx.quadraticCurveTo(f.x-8,y,f.x,y-14);ctx.fill();ctx.stroke();ctx.shadowBlur=0;return;}
  const k=(a-fall)/(1-fall),rnd2=seeded(f.seed||277);ctx.strokeStyle=rgba('#b8ff70',1-k);ctx.lineWidth=2.6;ctx.beginPath();ctx.ellipse(f.x,hit,8+k*28,(8+k*28)*.45,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(6);i++){const an=-3.14+rnd2()*3.14,d=k*(12+rnd2()*10),x=f.x+Math.cos(an)*d,y=hit+Math.sin(an)*d+k*k*14;ctx.fillStyle=rgba('#9be35a',1-k);ctx.beginPath();ctx.arc(x,y,2.8,0,7);ctx.fill();}
  if(!window.LITE)for(let i=0;i<3;i++){const y=hit-8-k*24-i*6;ctx.fillStyle=rgba('#6aa040',.3*(1-k));ctx.beginPath();ctx.arc(f.x+(i-1)*7,y,5+k*5,0,7);ctx.fill();}};
function wsToxicFang(t){if(!t)return false;fxF({k:'wsFangs',x:t.x,y:t.y,h:fxSz(t),dur:.75});if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+40);
  fxSnd(t0=>{for(const d of [0,.06])noise({ft:'highpass',f:2500,dur:.03,vol:.45,t:t0+d});tone({f:140,f2:60,dur:.12,vol:.4,t:t0+.06});noise({ft:'bandpass',f:900,f2:400,dur:.1,vol:.3,q:2,t:t0+.06});
    noise({ft:'highpass',f:4000,f2:2500,dur:.4,vol:.12,t:t0+.12});for(let i=0;i<3;i++)tone({f:700+i*90,f2:300,dur:.06,vol:.08,t:t0+.18+i*.09});});return true;}
function wsTick(t){if(!t||t.dead)return;for(let i=fx.length-1;i>=0;i--){const f=fx[i];if(f.k==='ring'&&!f.seed&&f.col==='#9be35a'&&Math.abs(f.x-t.x)<2&&Math.abs(f.y-t.y)<2)fx.splice(i,1);}
  fxF({k:'wsDrop',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.7});fxSnd(t0=>{tone({f:1400,f2:500,dur:.08,vol:.08,t:t0+.3});noise({ft:'highpass',f:3500,f2:1800,dur:.3,vol:.12,t:t0+.32});});}
if(typeof sh2Poison==='function'){const _p=sh2Poison;sh2Poison=function(t,mult,n){const r=_p.apply(this,arguments);if(WS_FANG.until>=now&&WS_FANG.t===t)for(let k=1;k<=n;k++)setTimeout(()=>{if(t&&!t.dead&&P&&!P.dead)wsTick(t);},k*1000+5);return r;};}
const WS_FANG={t:null,until:0};

// ---------- Eagle's Call ----------
function wsBird(x,y,s,flap,dir,al){ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);ctx.fillStyle=rgba('#3a2a1a',al);ctx.strokeStyle=rgba('#ffe08a',al*.9);ctx.lineWidth=1/s;
  const wy=Math.sin(flap)*10;ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(4,-2);ctx.quadraticCurveTo(-2,-8-wy,-10,-14-wy*1.4);ctx.quadraticCurveTo(-6,-4,-8,0);ctx.quadraticCurveTo(-14,1,-18,4);ctx.lineTo(-10,3);
  ctx.quadraticCurveTo(-4,6+wy*.3,-8,12+wy*.8);ctx.quadraticCurveTo(0,6,4,2);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=rgba('#f4f0e0',al);ctx.beginPath();ctx.arc(8,-1,2.6,0,7);ctx.fill();
  ctx.fillStyle=rgba('#ffc040',al);ctx.beginPath();ctx.moveTo(10,-1);ctx.lineTo(14,1);ctx.lineTo(10,1.5);ctx.closePath();ctx.fill();ctx.restore();}
FXK.wsEagle=(f,a)=>{const k=a,an=Math.PI*(1-k),x=f.x+Math.cos(an)*110,y=f.y-60-Math.sin(an)*50+Math.sin(k*Math.PI)*10,al=k<.1?k/.1:k>.85?(1-k)/.15:1;
  if(!window.LITE){ctx.strokeStyle=rgba('#ffe8b0',.35*al);ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=12;i++){const q=Math.max(0,k-.18+i*.015),b=Math.PI*(1-q),px=f.x+Math.cos(b)*110,py=f.y-60-Math.sin(b)*50;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();}
  wsBird(x,y,1.4,k*30,1,al);};
FXK.wsFeathers=(f,a)=>{const rnd2=seeded(f.seed||281);for(let i=0;i<fxN(10);i++){const st=rnd2()*.3,k=Math.max(0,(a-st)/(1-st));if(!k)continue;const x0=f.x+(rnd2()-.5)*120,x=x0+Math.sin(k*6+i)*10,y=f.y-90+k*90*(.6+rnd2()*.4),al=k>.7?(1-k)/.3:1;
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(k*6+i)*.8);ctx.fillStyle=rgba(i%3?'#ffe08a':'#fff6d8',.9*al);ctx.beginPath();ctx.ellipse(0,0,2.4,6,0,0,7);ctx.fill();ctx.strokeStyle=rgba('#a07a3a',.8*al);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(0,7);ctx.stroke();ctx.restore();}};
FXK.wsCrest=(f,a)=>{const rise=Math.min(1,a/.3),al=a>.7?(1-a)/.3:1,y=f.y-50-rise*16,sp=rise;if(!window.LITE){ctx.shadowColor='#ffd060';ctx.shadowBlur=12;}
  ctx.fillStyle=rgba('#ffe08a',.95*al);ctx.strokeStyle=rgba('#ffffff',.9*al);ctx.lineWidth=1.2;for(const s of [-1,1])for(let j=0;j<4;j++){const L=(18-j*3)*sp,ang=-.35-j*.28;ctx.save();ctx.translate(f.x+s*3,y);ctx.scale(s,1);ctx.rotate(ang);
    ctx.beginPath();ctx.moveTo(0,-2);ctx.quadraticCurveTo(L*.6,-5,L,0);ctx.quadraticCurveTo(L*.6,2,0,2);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  ctx.beginPath();ctx.moveTo(f.x,y-6);ctx.lineTo(f.x+4,y+2);ctx.lineTo(f.x,y+8);ctx.lineTo(f.x-4,y+2);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.lineCap='round';for(let i=0;i<fxN(6);i++){const ph=(a*2+i/6)%1,x=f.x+(i-2.5)*9,yy=f.y-4-ph*50;ctx.strokeStyle=rgba('#fff0c0',.6*al*(1-ph));ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy-12);ctx.stroke();}};
function wsEagleCall(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'wsEagle',dur:1.1});fxF({...o,k:'wsFeathers',dur:1.6,t0:now+.3});fxF({...o,k:'wsCrest',dur:1.5,t0:now+.45});
  fxSnd(t0=>{const cry=(s,f0,v)=>{tone({type:'sawtooth',f:f0,f2:f0*.55,dur:.45,vol:v,lp:3800,t:s});tone({f:f0*1.01,f2:f0*.5,dur:.45,vol:v*1.6,t:s});noise({ft:'bandpass',f:f0,f2:f0*.6,dur:.4,vol:v*3,q:4,t:s});};
    cry(t0+.05,2600,.13);cry(t0+.5,2300,.09);for(const d of [.25,.42,.6])noise({ft:'bandpass',f:500,f2:250,dur:.15,vol:.6,q:1,t:t0+d});
    [784,1175,1568].forEach((f,i)=>tone({type:'triangle',f,dur:.6,vol:.14,t:t0+.6+i*.07,send:true}));});return true;}

fxOwnSound(['toxicfang','eaglecall']);
if(SKILLS.toxicfang){const _r=SKILLS.toxicfang.run;SKILLS.toxicfang.run=function(l,t){WS_FANG.t=t;WS_FANG.until=now+.05;return _r.apply(this,arguments);};}
// Eagle's Call took over Swift Step's party buff (js/skilltrim.js), which brought along Swift Step's old burst
if(SKILLS.eaglecall){const _r=SKILLS.eaglecall.run;SKILLS.eaglecall.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--)if(['halo','motes','ring'].includes(fx[i].k))fx.splice(i,1);return r;};}
