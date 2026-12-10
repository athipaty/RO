"use strict";
/* ================= the Cleric's skills, each with its own look and sound (v2.3.222, user request) =================
   - Smite: a ring of light opens in the sky over the foe, a column of golden light crashes down on it, a cross
     flares and rays and feathers spread from the spot.
   - Mend: green-gold ribbons spiral down around the hero, petals bloom at the feet, a soft pulse spreads and a
     cross of light floats up.
   - Blessing: a crown of light settles on the hero's head as a beam falls from above, and three orbs (red, blue,
     green, for STR, INT and DEX) circle in and sink into the hero.
   - Holy Strike: a golden cross is carved into the foe (down, then across), burns for a moment and bursts into
     shards of light, with a cross-marked ring on the ground.
   Sounds are built from plain tones and noise, composed for Sigilheart; they replace the shared chime for these
   skills and follow the Sound effects switch and volume. Lite mode draws fewer bits. */
const clSnd=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;try{fn(AU.ctx.currentTime);}catch(e){}};
// a short soft "choir" chord: a few sines with a slow swell and a little vibrato-like detune
function clChoir(t,notes,dur,v){for(const n of notes){tone({f:n,dur,vol:v,a:dur*.35,t,send:true});tone({f:n*1.006,dur,vol:v*.6,a:dur*.35,t,send:true});}}

// ---------- Smite ----------
FXK.clSkyRing=(f,a)=>{const al=a<.2?a/.2:a>.6?Math.max(0,(1-a)/.4):1,y=f.y-170,r=18+Math.min(1,a/.25)*20;if(!window.LITE){ctx.shadowColor='#fff0a0';ctx.shadowBlur=14;}
  ctx.strokeStyle=rgba('#fff6c8',al);ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(f.x,y,r,r*.4,0,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(f.x,y,r*.6,r*.24,0,0,7);ctx.stroke();
  for(let i=0;i<8;i++){const an=i*.785+a*2,x=f.x+Math.cos(an)*(r+6),yy=y+Math.sin(an)*(r+6)*.4;ctx.fillStyle=rgba('#ffffff',al);ctx.beginPath();ctx.arc(x,yy,1.6,0,7);ctx.fill();}ctx.shadowBlur=0;};
FXK.clColumn=(f,a)=>{const k=Math.min(1,a/.15),al=a<.5?1:(1-a)/.5,top=f.y-170,bot=top+(f.y-top)*k,w=(f.w||22)*(a<.15?.6:1-(a-.15)*.5);
  const g=ctx.createLinearGradient(f.x-w,0,f.x+w,0);g.addColorStop(0,rgba('#fff0a0',0));g.addColorStop(.3,rgba('#ffe070',.55*al));g.addColorStop(.5,rgba('#ffffff',.95*al));g.addColorStop(.7,rgba('#ffe070',.55*al));g.addColorStop(1,rgba('#fff0a0',0));
  ctx.fillStyle=g;ctx.fillRect(f.x-w,top,w*2,bot-top);if(k>=1&&a<.4){const fl=1-a/.4;ctx.fillStyle=rgba('#ffffff',.8*fl);ctx.beginPath();ctx.ellipse(f.x,f.y,20+a*70,(20+a*70)*.46,0,0,7);ctx.fill();}};
FXK.clCross=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,s=(f.s||16)*(.7+Math.min(1,a/.15)*.5),al=a<.5?1:(1-a)/.5,th=s*.32;if(!window.LITE){ctx.shadowColor='#ffe070';ctx.shadowBlur=16;}
  ctx.fillStyle=rgba('#fffbe0',al);ctx.strokeStyle=rgba('#e0b040',al);ctx.lineWidth=1.4;ctx.beginPath();
  ctx.moveTo(f.x-th,cy-s*1.3);ctx.lineTo(f.x+th,cy-s*1.3);ctx.lineTo(f.x+th,cy-th);ctx.lineTo(f.x+s,cy-th);ctx.lineTo(f.x+s,cy+th);ctx.lineTo(f.x+th,cy+th);ctx.lineTo(f.x+th,cy+s*1.5);
  ctx.lineTo(f.x-th,cy+s*1.5);ctx.lineTo(f.x-th,cy+th);ctx.lineTo(f.x-s,cy+th);ctx.lineTo(f.x-s,cy-th);ctx.lineTo(f.x-th,cy-th);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;};
FXK.clRays=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,n=fxN(12),al=1-a;ctx.lineCap='round';for(let i=0;i<n;i++){const an=i/n*6.283+.2,r0=10+a*20,r1=r0+18+a*30;ctx.strokeStyle=rgba(i%2?'#fff6c8':'#ffd860',al*.9);ctx.lineWidth=2.2*(1-a*.5);
  ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*r0,cy+Math.sin(an)*r0*.7);ctx.lineTo(f.x+Math.cos(an)*r1,cy+Math.sin(an)*r1*.7);ctx.stroke();}};
FXK.clFeathers=(f,a)=>{const rnd2=seeded(f.seed||107);for(let i=0;i<fxN(8);i++){const an=rnd2()*6.28,d=a*(30+rnd2()*40),x=f.x+Math.cos(an)*d+Math.sin(a*8+i)*6,y=f.y-30-rnd2()*20+Math.sin(an)*d*.4+a*40;
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(a*6+i)*.8);ctx.fillStyle=rgba('#fffdf0',1-a);ctx.strokeStyle=rgba('#e8d8a0',1-a);ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(0,0,6,2.2,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.stroke();ctx.restore();}};
function clSmite(t){if(!t)return false;const h=fxSz(t),o={x:t.x,y:t.y,h};fxF({...o,k:'clSkyRing',dur:.7});fxF({...o,k:'clColumn',w:22,dur:.55,t0:now+.12});fxF({...o,k:'clCross',dur:.6,t0:now+.2});
  fxF({...o,k:'clRays',dur:.5,t0:now+.2});fxF({...o,k:'clFeathers',dur:1.1,t0:now+.2});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);},200);
  clSnd(t0=>{clChoir(t0,[523,659,784],.35,.05);const h2=t0+.2;tone({f:100,f2:40,dur:.3,vol:.5,t:h2});noise({ft:'bandpass',f:3000,f2:6000,dur:.4,vol:.2,q:.8,t:h2});
    [1568,2093,2637].forEach((f,i)=>tone({f,dur:.8,vol:.07,t:h2+i*.015,send:true}));});return true;}

// ---------- Mend ----------
FXK.clRibbons=(f,a)=>{const al=a<.7?1:(1-a)/.3;ctx.lineCap='round';for(let k=0;k<fxN(3);k++){const ph=k*2.094,pts=[];for(let s=0;s<=16;s++){const hh=70-s/16*70*Math.min(1,a*1.6)-(1-Math.min(1,a*1.6))*0,y=f.y-hh,an=ph+s*.45-a*7,r=24-s*.5;
    pts.push([f.x+Math.cos(an)*r,y+Math.sin(an)*r*.35]);}ctx.strokeStyle=rgba(k%2?'#e8ffb0':'#7fd38a',.85*al);ctx.lineWidth=3-k*.4;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}};
FXK.clBloom=(f,a)=>{const k=Math.min(1,a/.35),al=a<.6?1:(1-a)/.4,n=8;for(let i=0;i<n;i++){const an=i/n*6.283+a*.6,len=16*k,x=f.x+Math.cos(an)*len*.6,y=f.y+Math.sin(an)*len*.28;ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.scale(1,.5);
    ctx.fillStyle=rgba(i%2?'#b8f0c0':'#fff0b0',.8*al);ctx.beginPath();ctx.ellipse(len*.5,0,len*.6,len*.28,0,0,7);ctx.fill();ctx.restore();}
  const r=20+a*50;ctx.strokeStyle=rgba('#9ff0b0',.7*(1-a));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.46,0,0,7);ctx.stroke();};
FXK.clRiseCross=(f,a)=>{const k=Math.max(0,(a-.3)/.7);if(!k)return;const y=f.y-48-k*30,al=k<.7?1:(1-k)/.3,s=7;if(!window.LITE){ctx.shadowColor='#9ff0b0';ctx.shadowBlur=10;}ctx.fillStyle=rgba('#e8fff0',al);
  ctx.fillRect(f.x-s*.32,y-s,s*.64,s*2);ctx.fillRect(f.x-s,y-s*.32,s*2,s*.64);ctx.shadowBlur=0;};
function clMend(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'clRibbons',dur:1});fxF({...o,k:'clBloom',dur:1.1,t0:now+.25});fxF({...o,k:'clRiseCross',dur:1.3});
  fxF({...o,k:'motes',col:'#9ff0b0',col2:'#fff0b0',shape:'petal',n:10,r:30,dur:1.2,t0:now+.3});
  clSnd(t0=>{[392,494,587,784,988].forEach((f,i)=>tone({type:'triangle',f,dur:.55,vol:.21,t:t0+i*.07,send:true}));noise({f:5000,dur:.5,vol:.05,t:t0+.3});tone({f:1175,dur:.7,vol:.06,a:.08,t:t0+.4,send:true});});return true;}

// ---------- Blessing ----------
FXK.clCrown=(f,a)=>{const k=Math.min(1,a/.4),y=f.y-92+k*44,al=a<.75?1:(1-a)/.25;if(!window.LITE){ctx.shadowColor='#fff0a0';ctx.shadowBlur=14;}ctx.strokeStyle=rgba('#fff6c8',al);ctx.lineWidth=2.4;
  ctx.beginPath();ctx.ellipse(f.x,y,15,5,0,0,7);ctx.stroke();for(let i=0;i<5;i++){const an=3.14+i/4*3.14,x=f.x+Math.cos(an)*15,yy=y+Math.sin(an)*5;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x,yy-6-(i===2?4:0));ctx.stroke();
    ctx.fillStyle=rgba('#ffffff',al);ctx.beginPath();ctx.arc(x,yy-7-(i===2?4:0),1.8,0,7);ctx.fill();}ctx.shadowBlur=0;};
FXK.clOrbs=(f,a)=>{const C=['#ff8a7a','#8ab8ff','#8fe08a'];for(let i=0;i<3;i++){const k=Math.min(1,a/.85),r=44*(1-k),an=i*2.094+a*9,x=f.x+Math.cos(an)*r,y=f.y-26+Math.sin(an)*r*.4-(1-k)*10;
  if(k>=1)continue;if(!window.LITE){ctx.shadowColor=C[i];ctx.shadowBlur=10;}ctx.fillStyle=rgba(C[i],.95);ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(x-1,y-1,1.6,0,7);ctx.fill();ctx.shadowBlur=0;
  for(let q=1;q<5;q++){const b=an-q*.25,rr=44*(1-Math.max(0,k-q*.02));ctx.fillStyle=rgba(C[i],.3-q*.06);ctx.beginPath();ctx.arc(f.x+Math.cos(b)*rr,f.y-26+Math.sin(b)*rr*.4,3-q*.4,0,7);ctx.fill();}}
  if(a>.85){const fl=(a-.85)/.15;ctx.fillStyle=rgba('#ffffff',.7*(1-fl));ctx.beginPath();ctx.arc(f.x,f.y-26,10+fl*24,0,7);ctx.fill();}};
function clBlessing(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'clColumn',w:20,dur:.8});fxF({...o,k:'clCrown',dur:1.7});fxF({...o,k:'clOrbs',dur:1.2,t0:now+.2});
  fxF({...o,k:'motes',col:'#fff0a0',shape:'star',n:10,r:30,dur:1.3,t0:now+1.2});
  clSnd(t0=>{clChoir(t0,[262,330,392,523],.9,.05);tone({f:1047,dur:1.2,vol:.08,t:t0+.4,send:true});tone({f:1568,dur:1,vol:.05,t:t0+.42,send:true});
    [0,1,2].forEach(i=>tone({type:'triangle',f:660+i*220,dur:.15,vol:.08,t:t0+.5+i*.2}));noise({f:6000,dur:.5,vol:.07,t:t0+1.35});tone({f:1319,dur:.8,vol:.09,t:t0+1.35,send:true});});return true;}

// ---------- Holy Strike ----------
FXK.clCarve=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,s=24,v=Math.min(1,a/.15),hz=Math.min(1,Math.max(0,(a-.15)/.15)),burn=a<.45?1:Math.max(0,(.75-a)/.3);ctx.lineCap='round';
  if(!window.LITE){ctx.shadowColor='#ffd860';ctx.shadowBlur=14;}for(const [w,c] of [[8,'#ffd860'],[3,'#ffffff']]){ctx.strokeStyle=rgba(c,burn);ctx.lineWidth=w;ctx.beginPath();
    ctx.moveTo(f.x,cy-s);ctx.lineTo(f.x,cy-s+s*2.2*v);if(hz>0){ctx.moveTo(f.x-s*.8,cy-s*.15);ctx.lineTo(f.x-s*.8+s*1.6*hz,cy-s*.15);}ctx.stroke();}ctx.shadowBlur=0;
  if(a>.45){const k=(a-.45)/.55,rnd2=seeded(f.seed||113);for(let i=0;i<fxN(12);i++){const an=rnd2()*6.28,d=k*(20+rnd2()*30),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.7+k*k*20;
    ctx.fillStyle=rgba(i%2?'#ffffff':'#ffe070',1-k);ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+1.6,y);ctx.lineTo(x,y+3);ctx.lineTo(x-1.6,y);ctx.closePath();ctx.fill();}}};
FXK.clSeal=(f,a)=>{const r=22+a*30,al=a<.5?1:(1-a)/.5;ctx.strokeStyle=rgba('#ffe070',.8*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.46,0,0,7);ctx.stroke();
  ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(f.x-r*.6,f.y);ctx.lineTo(f.x+r*.6,f.y);ctx.moveTo(f.x,f.y-r*.28);ctx.lineTo(f.x,f.y+r*.28);ctx.stroke();};
function clHolyStrike(t){if(!t)return false;const h=fxSz(t),o={x:t.x,y:t.y,h};fxF({...o,k:'clCarve',dur:.8});fxF({...o,k:'clSeal',dur:.8});fxF({...o,k:'clRays',dur:.4,t0:now+.35});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.06);},350);
  clSnd(t0=>{tone({f:130,f2:50,dur:.18,vol:.55,t:t0});noise({ft:'lowpass',f:1200,f2:250,dur:.15,vol:.35,t:t0});anvilClang(t0+.02,700,.12,1);noise({ft:'bandpass',f:2500,f2:5000,dur:.12,vol:.12,q:1,t:t0+.15});
    const b=t0+.35;[1047,1319,1568].forEach((f,i)=>tone({f,dur:.6,vol:.08,t:b+i*.01,send:true}));noise({f:6000,dur:.3,vol:.12,t:b});});return true;}

// ---------- hooking them in ----------
if(typeof WD_SND!=='undefined')Object.assign(WD_SND,{smite:()=>{},mend:()=>{},blessing:()=>{},holystrike:()=>{}}); // their own sounds play with the effect
for(const id of ['smite','holystrike'])if(SKILLS[id]){const _r=SKILLS[id].run;SKILLS[id].run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='pillar'&&!fx[i].seed)fx.splice(i,1);return r;};}
