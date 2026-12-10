"use strict";
/* ================= the Warden's skills, each with its own look (v2.3.218, user request) =================
   (Cleave, Shield Charge and First Aid have theirs in js/heavyfx.js, js/shieldfx.js and js/heroicfx.js.)
   - Whirlwind: a blade trail spins two full turns around the hero, a wind ring rolls out, dust and leaves fly outward.
   - Second Wind: pale green gusts curl up around the hero, a heartbeat ring pulses out twice, leaves ride the wind.
   - Endure: the feet plant and the ground cracks, an amber shell of hex plates locks round the body, then a warm glow.
   - Sundering Blow: an armour plate appears over the foe, a heavy blow drops on it and it shatters into shards, the
     ground breaks under it.
   Lite mode draws fewer bits. */
// ---- Whirlwind ----
FXK.wdSpin=(f,a)=>{const R=f.r||80,turns=2,head=a*turns*6.283-1.2,al=a<.8?1:(1-a)/.2,cy=f.y-12;ctx.lineCap='round';
  for(const [w,c,o,tail] of [[20,'#e0904a',.35,2.4],[10,'#ffd0a0',.7,1.8],[4,'#ffffff',.95,1.1]]){ctx.strokeStyle=rgba(c,o*al);ctx.lineWidth=w;ctx.beginPath();
    for(let i=0;i<=24;i++){const an=head-tail*i/24,r=R*(.86+.14*Math.sin(an*2));const x=f.x+Math.cos(an)*r,y=cy+Math.sin(an)*r*.48;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  // the blade at the head of the trail
  const hx=f.x+Math.cos(head)*R,hy=cy+Math.sin(head)*R*.48;ctx.save();ctx.translate(hx,hy);ctx.rotate(head+1.57);ctx.fillStyle=rgba('#f4f6fa',al);ctx.strokeStyle=rgba('#5a3a20',al);ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(3,4);ctx.lineTo(0,7);ctx.lineTo(-3,4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();};
FXK.wdGust=(f,a)=>{const r=20+a*(f.r||100);ctx.strokeStyle=rgba('#fff0dc',(1-a)*.8);ctx.lineWidth=4*(1-a*.6);ctx.setLineDash([16,10]);ctx.lineDashOffset=-a*60;
  ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.46,0,0,7);ctx.stroke();ctx.setLineDash([]);};
FXK.wdFling=(f,a)=>{const rnd2=seeded(f.seed||51);
  for(let i=0;i<fxN(16);i++){const an0=rnd2()*6.28,an=an0+a*2.4,d=20+a*(70+rnd2()*60),x=f.x+Math.cos(an)*d,y=f.y-6-rnd2()*14+Math.sin(an)*d*.46-a*10,al=1-a,s=2+rnd2()*2.5;
    ctx.fillStyle=rgba(i%3?'#d8c8a0':'#8fc06a',al);ctx.save();ctx.translate(x,y);ctx.rotate(an*2);if(i%3){ctx.beginPath();ctx.arc(0,0,s,0,7);ctx.fill();}else{ctx.beginPath();ctx.ellipse(0,0,s*1.6,s*.6,0,0,7);ctx.fill();}ctx.restore();}};
// ---- Second Wind ----
FXK.wdBreeze=(f,a)=>{const n=fxN(5),al=Math.sin(Math.PI*a);ctx.lineCap='round';
  for(let k=0;k<n;k++){const ph=k*1.256,rise=a*70,pts=[];for(let s=0;s<=14;s++){const h=s/14*44+rise-20,ang=ph+s*.38+a*4,r=22+Math.sin(s*.5+k)*5;if(h<-6)continue;pts.push([f.x+Math.cos(ang)*r,f.y-h+Math.sin(ang)*r*.4]);}
    if(pts.length<2)continue;ctx.strokeStyle=rgba(k%2?'#d8ffe0':'#8fe0a8',.7*al);ctx.lineWidth=2.2-k*.2;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
    // a curl at the end of each gust
    const e=pts[pts.length-1];ctx.beginPath();ctx.arc(e[0]+3,e[1],4,3.1,3.1+4.4);ctx.stroke();}};
FXK.wdPulse=(f,a)=>{for(const st of [0,.32]){const t=(a-st)/.6;if(t<=0||t>=1)continue;const r=14+t*60;ctx.strokeStyle=rgba('#8fe0a8',(1-t)*.9);ctx.lineWidth=3.5*(1-t*.6);
  ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.46,0,0,7);ctx.stroke();}
  // a small heart beating over the head
  const b=1+.25*Math.max(0,Math.sin(a*18)),al=a<.8?1:(1-a)/.2,s=5*b,x=f.x,y=f.y-56;ctx.fillStyle=rgba('#7fe09a',al);ctx.beginPath();ctx.moveTo(x,y+s*1.1);
  ctx.bezierCurveTo(x-s*2,y-s*.2,x-s*.9,y-s*1.6,x,y-s*.5);ctx.bezierCurveTo(x+s*.9,y-s*1.6,x+s*2,y-s*.2,x,y+s*1.1);ctx.fill();ctx.strokeStyle=rgba('#ffffff',al*.8);ctx.lineWidth=1;ctx.stroke();};
// ---- Endure ----
FXK.wdShell=(f,a)=>{const lock=Math.min(1,a/.3),al=a<.55?1:(1-a)/.45,cx=f.x,cy=f.y-20,R=26;if(!window.LITE){ctx.shadowColor='#ffb050';ctx.shadowBlur=12;}
  // hex plates flying in from outside and locking onto an oval round the body
  for(let i=0;i<12;i++){const an=i*.5236+.26,d=R+(1-lock)*40,x=cx+Math.cos(an)*d*.8,y=cy+Math.sin(an)*d,s=6.5;ctx.save();ctx.translate(x,y);ctx.rotate(an+(1-lock)*2);
    ctx.fillStyle=rgba('#ffc27a',.45*al);ctx.strokeStyle=rgba('#fff0c8',.95*al);ctx.lineWidth=1.4;ctx.beginPath();for(let k=0;k<6;k++){const b=k*1.047;ctx.lineTo(Math.cos(b)*s,Math.sin(b)*s);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  ctx.shadowBlur=0;if(lock>=1){const fl=Math.max(0,1-(a-.3)/.15);if(fl>0){ctx.strokeStyle=rgba('#ffffff',fl);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,cy,R*.8+4,R+4,0,0,7);ctx.stroke();}}};
FXK.wdGlow=(f,a)=>{const al=Math.sin(Math.PI*a)*.7,g=ctx.createRadialGradient(f.x,f.y-20,4,f.x,f.y-20,38);g.addColorStop(0,rgba('#ffd890',.55*al));g.addColorStop(1,rgba('#e8a050',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-20,30,38,0,0,7);ctx.fill();};
// ---- Sundering Blow ----
FXK.wdPlate=(f,a)=>{const y0=f.y-(f.h||16)-26,hit=.32;ctx.lineJoin='round';
  if(a<hit){const al=Math.min(1,a/.1),s=16;ctx.save();ctx.translate(f.x,y0);ctx.fillStyle=rgba('#9aa4b4',.9*al);ctx.strokeStyle=rgba('#2a2a34',al);ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(-s,-s*.7);ctx.lineTo(s,-s*.7);ctx.lineTo(s*.9,s*.4);ctx.lineTo(0,s*1.1);ctx.lineTo(-s*.9,s*.4);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=rgba('#e8eef8',.8*al);ctx.beginPath();ctx.moveTo(-s*.6,-s*.4);ctx.lineTo(s*.6,-s*.4);ctx.stroke();
    // the falling blow: a bright bar dropping onto the plate
    const fall=Math.max(0,(a-.1)/(hit-.1)),tip=-58+fall*(58-s*.7);if(a>.1){if(!window.LITE){ctx.shadowColor='#ff9a4a';ctx.shadowBlur=14;}
      ctx.fillStyle=rgba('#ff9a4a',.35);ctx.beginPath();ctx.moveTo(-11,tip-62);ctx.lineTo(11,tip-62);ctx.lineTo(3,tip);ctx.lineTo(-3,tip);ctx.closePath();ctx.fill();
      ctx.fillStyle=rgba('#ffe6c8',.95);ctx.beginPath();ctx.moveTo(-6,tip-52);ctx.lineTo(6,tip-52);ctx.lineTo(1.5,tip);ctx.lineTo(-1.5,tip);ctx.closePath();ctx.fill();ctx.shadowBlur=0;}ctx.restore();return;}
  // shattered: shards fly apart and fall
  const t=(a-hit)/(1-hit),rnd2=seeded(f.seed||57);
  for(let i=0;i<fxN(9);i++){const an=-1.57+(rnd2()-.5)*3.6,sp=40+rnd2()*60,x=f.x+Math.cos(an)*sp*t,y=y0+Math.sin(an)*sp*t*.7+70*t*t,s=3+rnd2()*4;ctx.save();ctx.translate(x,y);ctx.rotate(t*6*(rnd2()-.5)*2);
    ctx.fillStyle=rgba(i%2?'#9aa4b4':'#c8d0dc',1-t);ctx.strokeStyle=rgba('#2a2a34',1-t);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-s,-s*.5);ctx.lineTo(s*.7,-s*.8);ctx.lineTo(s*.4,s*.7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  if(t<.3){const fl=1-t/.3;ctx.fillStyle=rgba('#ffe0b0',.8*fl);ctx.beginPath();ctx.arc(f.x,y0,18+t*40,0,7);ctx.fill();}};

function wdFx(id,l,t){if(!P)return false;
  if(id==='whirl'){const o={x:P.x,y:P.y,o:P};fxF({...o,k:'wdSpin',r:84,dur:.55});fxF({...o,k:'wdGust',r:110,dur:.5,t0:now+.08});fxF({...o,k:'wdFling',dur:.7});if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);return true;}
  if(id==='secondwind'){const o={x:P.x,y:P.y,o:P};fxF({...o,k:'wdBreeze',dur:1.4});fxF({...o,k:'wdPulse',dur:1.2});fxF({...o,k:'motes',col:'#8fe0a8',col2:'#d8ffe0',shape:'leaf',n:12,r:34,dur:1.4});return true;}
  if(id==='endure'){const o={x:P.x,y:P.y,o:P};fxF({...o,k:'quake',r:46,col:'#5a3a1a',glow:'#ffc27a',dur:.7});fxF({...o,k:'wdShell',dur:1.1});fxF({...o,k:'wdGlow',dur:1.4,t0:now+.25});
    if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.1);return true;}
  if(id==='sunder'&&t){const h=fxSz(t);fxF({k:'wdPlate',x:t.x,y:t.y,h,dur:.9});fxF({k:'quake',x:t.x,y:t.y,r:70,col:'#5a3a1a',glow:'#ff9a4a',dur:.7,t0:now+.29});
    fxF({k:'flare',x:t.x,y:t.y,col:'#ffb070',r:50,h,dur:.3,t0:now+.29});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.15);},290);return true;}
  return false;}
