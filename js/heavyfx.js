"use strict";
/* ================= ฟันหนัก: a heavy strike with weight (v2.3.215, user request) =================
   The Warden's Cleave and the Forgehand's Hew (both ฟันหนัก in Thai) share one effect in their own colours:
   a glint on the blade as it rises, a thick blade swath that falls from above onto the foe, then the hit: the ground
   splits along the swing with a glowing seam, chunks of earth fly up and drop, a dust ring rolls out, and the screen
   gives a short jolt. Cleave is steel and red, Hew is iron and forge orange. Lite mode draws fewer bits. */
const HVFX={cleave:{col:'#ff6a52',glow:'#ffb08a',core:'#fff4ec',seam:'#ff8a4a',chunk:'#7a6a58'},
  hew:{col:'#ff9a3a',glow:'#ffd08a',core:'#fff6e0',seam:'#ffb040',chunk:'#6a5a4a'}};
// a glint (a four-point twinkle) on the raised blade
FXK.hvGlint=(f,a)=>{const s=(a<.5?a/.5:(1-a)/.5)*12,x=f.x+(f.ox||0),y=f.y-(f.h||34);ctx.fillStyle=rgba('#ffffff',a<.5?1:(1-a)*2);
  if(!window.LITE){ctx.shadowColor=f.col;ctx.shadowBlur=10;}ctx.beginPath();
  for(let k=0;k<8;k++){const r=k%2?s*.22:s,an=k*.785+a*.8;ctx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);}ctx.closePath();ctx.fill();ctx.shadowBlur=0;};
// the falling blade: a thick crescent swath, widest in the middle, swept from high behind to the ground in front
FXK.hvSwath=(f,a)=>{const C=HVFX[f.kind]||HVFX.cleave,sw=Math.min(1,a*3.2),fade=a<.35?1:1-(a-.35)/.65,R=f.r||46,dir=f.ux>=0?1:-1,cx=f.x-dir*R*.55,cy=f.y-(f.h||16)*.6;
  const a0=dir>0?-2.2:-.94,span=2.75*dir,a1=a0+span*sw,N=18;
  for(const [wid,col,al] of [[22,C.col,.6],[12,C.glow,.85],[5,C.core,1]]){ctx.fillStyle=rgba(col,al*fade);ctx.beginPath();
    for(let i=0;i<=N;i++){const k=i/N,an=a0+(a1-a0)*k,w=wid*Math.sin(Math.PI*Math.min(1,k*1.05))*(.4+.6*sw);ctx.lineTo(cx+Math.cos(an)*(R+w/2),cy+Math.sin(an)*(R+w/2)*.9);}
    for(let i=N;i>=0;i--){const k=i/N,an=a0+(a1-a0)*k,w=wid*Math.sin(Math.PI*Math.min(1,k*1.05))*(.4+.6*sw);ctx.lineTo(cx+Math.cos(an)*(R-w/2),cy+Math.sin(an)*(R-w/2)*.9);}
    ctx.closePath();ctx.fill();}};
// the ground splits along the swing: a jagged seam that glows and then cools
FXK.hvSplit=(f,a)=>{const C=HVFX[f.kind]||HVFX.cleave,rnd2=seeded(f.seed||9),L=(f.len||56)*Math.min(1,a*5),ux=f.ux,uy=f.uy*.6,n=Math.hypot(ux,uy)||1,dx=ux/n,dy=uy/n,px=-dy,py=dx;
  const pts=[];for(let s=0;s<=7;s++){const d=-L*.35+L*1.35*s/7,j=(rnd2()-.5)*7*(s&&s<7?1:0);pts.push([f.x+dx*d+px*j,f.y+dy*d+py*j*.6]);}
  const hot=1-Math.min(1,a*1.6),al=a<.7?1:(1-a)/.3;ctx.lineCap='round';ctx.lineJoin='round';
  for(const [w,c,o] of [[7,C.seam,.45*hot],[3.2,'#2a1a10',.85*al],[1.6,C.glow,hot]]){if(o<=0)continue;ctx.strokeStyle=rgba(c,o);ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}};
// chunks of earth thrown up from the hit, tumbling and falling back
FXK.hvChunks=(f,a)=>{const C=HVFX[f.kind]||HVFX.cleave,rnd2=seeded(f.seed||13);
  for(let i=0;i<fxN(9);i++){const an=(rnd2()-.5)*2.6-1.57+(f.ux||0)*.5,sp=45+rnd2()*60,up=80+rnd2()*70,x=f.x+Math.cos(an)*sp*a,y=f.y-(up*a-110*a*a)+Math.sin(an)*sp*a*.3,s=3.5+rnd2()*3.5;
    ctx.save();ctx.translate(x,y);ctx.rotate(a*8*(rnd2()-.5)*2);ctx.fillStyle=rgba(i%3?C.chunk:'#c8b090',1-a*a);ctx.strokeStyle=rgba('#2a1a10',.7*(1-a*a));ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-s,-s*.6);ctx.lineTo(s*.8,-s);ctx.lineTo(s,s*.5);ctx.lineTo(-s*.4,s);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}};
// a ring of dust rolling out along the ground
FXK.hvDust=(f,a)=>{const r=14+a*(f.r||50);ctx.strokeStyle=rgba('#d8c8a8',.55*(1-a));ctx.lineWidth=7*(1-a*.6);ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.45,0,0,7);ctx.stroke();};

function hvImpact(kind,t){if(!t||!P)return;const C=HVFX[kind]||HVFX.cleave,p=proj(P.x,P.y),q=proj(t.x,t.y);let ux=q.x-p.x,uy=q.y-p.y;const n=Math.hypot(ux,uy);
  if(n<2){ux=P.face===-1||P.lgX<0?-1:1;uy=0;}else{ux/=n;uy/=n;}const h=fxSz(t),hit=now+.1;
  fxF({k:'hvGlint',x:P.x,y:P.y,ox:ux*8,h:40,col:C.col,dur:.16});
  fxF({k:'hvSwath',x:t.x,y:t.y,kind,ux,uy,h,r:40+h,dur:.42});
  fxF({k:'hvSplit',x:t.x,y:t.y,kind,ux,uy,len:56+h*1.4,dur:.9,t0:hit});
  fxF({k:'hvChunks',x:t.x,y:t.y,kind,ux,dur:.6,t0:hit});
  fxF({k:'hvDust',x:t.x,y:t.y,r:46+h,dur:.5,t0:hit});
  fxF({k:'flare',x:t.x,y:t.y,col:C.glow,r:40+h,dur:.25,h:h*.6,t0:hit});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.12);},100);}
