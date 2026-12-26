"use strict";
/* ================= Bulwark (Warden's second job): its own skills get their own look and sound (v2.3.225) =================
   (Shield Charge has its own in js/shieldfx.js and js/wardensnd.js.)
   - Iron Body: steel bands close over the hero from the feet up, rivets set, a bright sheen sweeps across the metal,
     then a heavy stomp ring and sparks.
   - War Cry: a roar bursts out in jagged red-gold rings, dust is blown outward, and an angry "!" pops over every
     monster it turns.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */
const fxSnd=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;try{fn(AU.ctx.currentTime);}catch(e){}};
// skills whose sound plays with their effect, so the shared chime stays quiet for them
function fxOwnSound(ids){if(typeof WD_SND!=='undefined')for(const id of ids)WD_SND[id]=()=>{};}

// ---------- Iron Body ----------
FXK.buPlates=(f,a)=>{const cx=f.x,base=f.y,H=46,W=15,k=Math.min(1,a/.45),al=a<.7?1:(1-a)/.3,bands=6;
  for(let i=0;i<bands;i++){const p=Math.max(0,Math.min(1,(k*bands-i)));if(!p)continue;const y=base-4-i*(H/bands),w=W*(i===bands-1?.75:1)*(.4+.6*p),hh=H/bands-1.5;
    ctx.fillStyle=rgba(i%2?'#8a929e':'#a8b0bc',.7*al*p);ctx.strokeStyle=rgba('#3a3e46',.9*al*p);ctx.lineWidth=1.1;ctx.beginPath();ctx.rect(cx-w,y-hh,w*2,hh);ctx.fill();ctx.stroke();
    ctx.fillStyle=rgba('#e8ecf2',al*p);for(const s of [-1,1]){ctx.beginPath();ctx.arc(cx+s*(w-2.5),y-hh/2,1.2,0,7);ctx.fill();}}
  // the sheen sweeping across once it's all closed
  if(a>.45&&a<.75){const s=(a-.45)/.3,x=cx-W+s*W*2;const g=ctx.createLinearGradient(x-8,0,x+8,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,rgba('#ffffff',.85));g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=g;ctx.fillRect(x-8,base-4-H,16,H);}};
FXK.buStomp=(f,a)=>{const r=14+a*56;ctx.strokeStyle=rgba('#c8ccd4',(1-a)*.9);ctx.lineWidth=4*(1-a)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();
  const rnd2=seeded(f.seed||191);ctx.lineCap='round';for(let i=0;i<fxN(10);i++){const an=-3.14+rnd2()*3.14,d=a*(24+rnd2()*30),x=f.x+Math.cos(an)*d,y=f.y-4+Math.sin(an)*d*.6+a*a*16;
    ctx.strokeStyle=rgba(i%2?'#ffffff':'#ffd070',1-a);ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x-Math.cos(an)*4,y-Math.sin(an)*3);ctx.lineTo(x,y);ctx.stroke();}};
function buIronBody(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'buPlates',dur:1.4});fxF({...o,k:'buStomp',dur:.5,t0:now+.62});fxF({...o,k:'quake',r:40,col:'#5a5e68',glow:'#c8ccd4',dur:.5,t0:now+.62});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);},620);
  fxSnd(t0=>{for(let i=0;i<6;i++){tone({type:'square',f:700+i*90,dur:.04,vol:.05,lp:3000,t:t0+i*.1});noise({ft:'bandpass',f:3500,dur:.03,vol:.12,q:3,t:t0+i*.1});}
    const h=t0+.62;tone({f:90,f2:38,dur:.3,vol:.6,t:h});anvilClang(h,240,.22,1.2);noise({f:5000,dur:.2,vol:.1,t:h+.05});});return true;}

// ---------- War Cry ----------
FXK.buRoar=(f,a)=>{const cy=f.y-26;for(let i=0;i<3;i++){const k=(a-i*.12)/.6;if(k<=0||k>=1)continue;const r=16+k*150,n=28;ctx.strokeStyle=rgba(i%2?'#ffd070':'#ff5a3a',(1-k)*.85);ctx.lineWidth=3.5*(1-k)+1;
    ctx.beginPath();for(let s=0;s<=n;s++){const an=s/n*6.283,j=(s%2?1:-1)*6*(1-k),x=f.x+Math.cos(an)*(r+j),y=cy+Math.sin(an)*(r+j)*.5;s?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  if(a<.25){const fl=1-a/.25;ctx.fillStyle=rgba('#ffe0b0',.35*fl);ctx.beginPath();ctx.arc(f.x,cy,10+a*80,0,7);ctx.fill();}};
FXK.buDust=(f,a)=>{const rnd2=seeded(f.seed||193);for(let i=0;i<fxN(12);i++){const an=i/12*6.283+rnd2()*.3,d=20+a*(90+rnd2()*40),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-a*6;
  ctx.fillStyle=rgba('#c8b890',.4*(1-a));ctx.beginPath();ctx.ellipse(x,y,6+a*10,(6+a*10)*.55,0,0,7);ctx.fill();}};
FXK.buTaunt=(f,a)=>{const pop=a<.15?a/.15*1.3:a<.25?1.3-(a-.15)/.1*.3:1,al=a<.75?1:(1-a)/.25,y=f.y-(f.h||14)*2-14-Math.sin(a*12)*2;ctx.save();ctx.translate(f.x,y);ctx.scale(pop,pop);
  ctx.fillStyle=rgba('#ff4a2a',al);ctx.strokeStyle=rgba('#3a0a0a',al);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-3.5,-12);ctx.lineTo(3.5,-12);ctx.lineTo(1.8,2);ctx.lineTo(-1.8,2);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,6.5,2.8,0,7);ctx.fill();ctx.stroke();ctx.restore();};
function buWarCry(){if(!P)return false;const o={x:P.x,y:P.y};fxF({...o,o:P,k:'buRoar',dur:.9});fxF({...o,k:'buDust',dur:.8});if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.15);
  if(typeof mobs!=='undefined')for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<=160)fxF({k:'buTaunt',x:m.x,y:m.y,o:null,h:fxSz(m),dur:1.2,t0:now+.12});
  fxSnd(t0=>{// a roar: detuned low saws growling under a filtered rush, then a war-drum hit
    for(const d of [0,3,7])tone({type:'sawtooth',f:95+d,f2:70+d,dur:.7,vol:.09,a:.06,lp:900,t:t0});noise({ft:'bandpass',f:500,f2:1400,dur:.6,vol:.4,q:1.2,t:t0});
    tone({type:'square',f:190,f2:140,dur:.55,vol:.04,lp:1400,t:t0+.05});tone({f:70,f2:40,dur:.3,vol:.6,t:t0+.15});noise({ft:'lowpass',f:900,f2:200,dur:.25,vol:.35,t:t0+.15});});return true;}

fxOwnSound(['ironbody','warcry']);
