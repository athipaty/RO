"use strict";
/* ================= Falconer (Ranger's second job): its own skills get their own look and sound (v2.3.232) =================
   (Eagle's Call has its own in js/wildstalkerfx.js.)
   - Falcon Strike: a slate-grey falcon stoops on the monster from high up along a curve with speed lines, rakes it
     with four talon marks and a puff of feathers, then pulls up and away.
   - Falcon Dive: the falcon tips over high above the spot and plunges straight down; where it lands a ring of wind
     blades spins out, dust rolls and feathers scatter.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// the falcon: narrow pointed wings, a barred tail and a yellow cere; nose along +x
function fcBird(x,y,s,ang,flap,al){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);const w=Math.sin(flap)*.5;ctx.lineJoin='round';
  ctx.fillStyle=rgba('#5a6470',al);ctx.strokeStyle=rgba('#e8eef4',al*.8);ctx.lineWidth=.9/s;
  for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(4,0);ctx.quadraticCurveTo(-2,sd*(7+w*6),-12,sd*(16+w*10));ctx.quadraticCurveTo(-6,sd*5,-4,0);ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.fillStyle=rgba('#6a7480',al);ctx.beginPath();ctx.ellipse(0,0,9,3.4,0,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle=rgba('#4a525c',al);ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(-16,-3.5);ctx.lineTo(-16,3.5);ctx.closePath();ctx.fill();
  ctx.strokeStyle=rgba('#d8dee4',al*.7);ctx.beginPath();ctx.moveTo(-12,-2.2);ctx.lineTo(-12,2.2);ctx.moveTo(-14.5,-3);ctx.lineTo(-14.5,3);ctx.stroke();
  ctx.fillStyle=rgba('#2a2e34',al);ctx.beginPath();ctx.arc(7,0,3,0,7);ctx.fill();ctx.fillStyle=rgba('#ffd040',al);ctx.beginPath();ctx.moveTo(9.5,-1);ctx.lineTo(12.5,0);ctx.lineTo(9.5,1.2);ctx.closePath();ctx.fill();ctx.restore();}

// ---------- Falcon Strike ----------
const fcPath=(f,k)=>{const h=f.h||14,ex=f.x,ey=f.y-h*.7,sx=f.x-f.dir*130,sy=f.y-170,cx=f.x-f.dir*20,cy=f.y-150;const u=1-k;return {x:u*u*sx+2*u*k*cx+k*k*ex,y:u*u*sy+2*u*k*cy+k*k*ey,
  dx:2*u*(cx-sx)+2*k*(ex-cx),dy:2*u*(cy-sy)+2*k*(ey-cy)};};
FXK.fcStoop=(f,a)=>{const dive=.2,h=f.h||14;ctx.lineCap='round';
  if(a<dive){const k=a/dive,e=k*k,p=fcPath(f,e),an=Math.atan2(p.dy,p.dx);
    for(let i=1;i<=6;i++){const q=fcPath(f,Math.max(0,e-i*.04));ctx.strokeStyle=rgba('#e8eef4',.5-i*.07);ctx.lineWidth=2.4-i*.3;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(q.x-Math.cos(an)*10,q.y-Math.sin(an)*10);ctx.stroke();}
    fcBird(p.x,p.y,1.2,an,.6+k*.4,1);return;}
  // rake, then pull up and away
  const k=(a-dive)/(1-dive),cy=f.y-h*.7,rnd2=seeded(f.seed||283);
  for(let i=0;i<4;i++){const off=(i-1.5)*6,len=Math.min(1,k/.25)*(h+14),al=k<.6?1:(1-k)/.4,x0=f.x-f.dir*len*.5+off,y0=cy-len*.5;
    for(const [w,c] of [[4.5,'#8a1a1a'],[1.8,'#ffe0c0']]){ctx.strokeStyle=rgba(c,al);ctx.lineWidth=w*(1-k*.4);ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(x0+f.dir*len*.6,y0+len*.4,x0+f.dir*len,y0+len);ctx.stroke();}}
  for(let i=0;i<fxN(8);i++){const an=rnd2()*6.28,d=k*(18+rnd2()*22),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.7+k*k*20;ctx.save();ctx.translate(x,y);ctx.rotate(k*5+i);
    ctx.fillStyle=rgba(i%2?'#8a949e':'#e8eef4',1-k);ctx.beginPath();ctx.ellipse(0,0,2.2,5.5,0,0,7);ctx.fill();ctx.restore();}
  if(k<.2){ctx.fillStyle=rgba('#fff6e0',.85*(1-k/.2));ctx.beginPath();ctx.arc(f.x,cy,8+k*70,0,7);ctx.fill();}
  const bx=f.x+f.dir*(10+k*120),by=cy-10-k*k*110;fcBird(bx,by,1.2,-f.dir*.9+(f.dir<0?Math.PI:0),k*25,1-k);};
function fcStrike(t){if(!t||!P)return false;const dir=t.x>=P.x?1:-1;fxF({k:'fcStoop',x:t.x,y:t.y,o:t,h:fxSz(t),dir,dur:.7});
  fxSnd(t0=>{tone({f:2600,f2:900,dur:.15,vol:.06,t:t0});noise({ft:'bandpass',f:3000,f2:900,dur:.16,vol:.35,q:3,t:t0});
    tone({type:'sawtooth',f:2400,f2:2000,dur:.07,vol:.05,lp:4000,t:t0+.02});tone({type:'sawtooth',f:2500,f2:2100,dur:.07,vol:.05,lp:4000,t:t0+.3});
    const h=t0+.14;noise({ft:'highpass',f:2000,f2:5000,dur:.12,vol:.5,t:h});tone({f:150,f2:60,dur:.15,vol:.4,t:h});noise({ft:'bandpass',f:600,dur:.25,vol:.25,q:1,t:h+.05});});return true;}

// ---------- Falcon Dive ----------
FXK.fcPlunge=(f,a)=>{const hang=.25,fall=.5,top=f.y-170;ctx.lineCap='round';
  if(a<hang){const k=a/hang;fcBird(f.x+Math.sin(k*3)*12,top+10*Math.sin(k*6),.9,k<.6?0:(k-.6)/.4*1.57,k*30,Math.min(1,k*3));return;}
  if(a<fall){const k=(a-hang)/(fall-hang),e=k*k,y=top+(f.y-14-top)*e;for(let i=1;i<=7;i++){const yy=y-i*14*(.5+e);ctx.strokeStyle=rgba('#e8eef4',.55-i*.07);ctx.lineWidth=3-i*.3;ctx.beginPath();ctx.moveTo(f.x+(i%2?4:-4),yy);ctx.lineTo(f.x+(i%2?4:-4),yy-12);ctx.stroke();}
    fcBird(f.x,y,1.4,1.57,0,1);return;}
  const k=(a-fall)/(1-fall),R=f.r||90,rnd2=seeded(f.seed||293),al=1-k;
  ctx.fillStyle=rgba('#6a5a40',.35*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*(.3+k*.8),R*(.3+k*.8)*.42,0,0,7);ctx.fill();
  for(let i=0;i<fxN(8);i++){const an=i/8*6.283+k*2.2,r=R*(.2+k*.85),x=f.x+Math.cos(an)*r,y=f.y+Math.sin(an)*r*.42-6;ctx.save();ctx.translate(x,y);ctx.scale(1,.5);ctx.rotate(an+1.57);
    if(!window.LITE){ctx.shadowColor='#ffffff';ctx.shadowBlur=6;}ctx.fillStyle=rgba('#f0f6ff',.95*al);ctx.strokeStyle=rgba('#a8c0d8',al);ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,20,3.4,6.0);ctx.arc(0,7,15,6.0,3.4,true);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  ctx.shadowBlur=0;ctx.strokeStyle=rgba('#ffffff',.8*al);ctx.lineWidth=3*al+.5;ctx.beginPath();ctx.ellipse(f.x,f.y,R*(.2+k*.95),R*(.2+k*.95)*.42,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,d=k*(30+rnd2()*50),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-k*30+k*k*40-10;ctx.save();ctx.translate(x,y);ctx.rotate(k*6+i);
    ctx.fillStyle=rgba(i%2?'#8a949e':'#e8eef4',al);ctx.beginPath();ctx.ellipse(0,0,2.2,5.5,0,0,7);ctx.fill();ctx.restore();}
  if(k<.2){ctx.fillStyle=rgba('#fffaf0',.9*(1-k/.2));ctx.beginPath();ctx.ellipse(f.x,f.y-6,16+k*120,(16+k*120)*.45,0,0,7);ctx.fill();}};
function fcDive(x,y){if(x==null)return false;fxF({k:'fcPlunge',x,y,r:90,dur:1.1});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.12);},550);
  fxSnd(t0=>{tone({type:'sawtooth',f:2300,f2:2000,dur:.1,vol:.06,lp:4000,t:t0+.05});tone({f:3200,f2:700,dur:.3,vol:.07,t:t0+.27});noise({ft:'bandpass',f:4000,f2:800,dur:.3,vol:.4,q:3,t:t0+.27});
    const h=t0+.55;tone({f:90,f2:35,dur:.35,vol:.55,t:h});noise({ft:'lowpass',f:1500,f2:200,dur:.4,vol:.45,t:h});noise({ft:'bandpass',f:800,f2:2500,dur:.5,vol:.25,q:1,t:h+.05});
    for(let i=0;i<3;i++)noise({ft:'highpass',f:3000,dur:.05,vol:.12,t:h+.1+i*.08});});return true;}

fxOwnSound(['falconstrike','falcondive']);
if(SKILLS.falconstrike){const _r=SKILLS.falconstrike.run;SKILLS.falconstrike.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='streak'&&fx[i].seed===1)fx.splice(i,1);return r;};}
