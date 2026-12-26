"use strict";
/* ================= Voidcaller's skills look heavier (v2.3.340, user request; the damage is unchanged) =================
   - Life Drain: the orb is a small black hole now, a ring of light round a void core with a swirl of violet dust and
     tendrils whipping behind it; where it lands a sigil burns under the monster, shadow tendrils burst from the ground
     and wrap it, and its life is torn out as a thick crimson stream that pours into the hero, who flares crimson.
   - Void Rift: the light dies over the area and a sigil burns on the ground; the tear in the air is far bigger, with
     shards of broken space hanging round it and violet lightning reaching down; dust and debris are dragged in, and
     when it snaps shut it implodes with a flash, a dark shockwave and the ground cracking.
   (Curse of Frailty, the Voidcaller's third skill, is shared with the Hexweaver: js/hexweaver2.js.)
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
const vc2Rune=typeof hx2Sigil==='function'?hx2Sigil:null;
function vc2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function vc2Flash(col,al){if(typeof ts2Flash==='function')ts2Flash(col,al);}

// ---------------- Life Drain ----------------
function vc2Orb(s){const tt=performance.now()/1000,tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,back=Math.atan2((tx+ty)/2,tx-ty)+Math.PI;
  // tendrils whipping behind
  ctx.lineCap='round';for(let j=0;j<4;j++){ctx.strokeStyle=j%2?'rgba(200,120,255,.75)':'rgba(120,30,90,.8)';ctx.lineWidth=2.4-j*.3;ctx.beginPath();ctx.moveTo(0,0);
    for(let i=1;i<=8;i++){const d=i*6,o=Math.sin(tt*14+i*.8+j*1.6)*(i*1.3);ctx.lineTo(Math.cos(back)*d-Math.sin(back)*o,Math.sin(back)*d+Math.cos(back)*o);}ctx.stroke();}
  // the swirl of dust
  for(let i=0;i<10;i++){const a=tt*6+i*.628,r=13+Math.sin(tt*3+i)*2;ctx.fillStyle=i%2?'rgba(230,180,255,.9)':'rgba(170,80,230,.8)';ctx.fillRect(Math.cos(a)*r-1,Math.sin(a)*r*.55-1,2,2);}
  // a ring of light round the void core
  const g=ctx.createRadialGradient(0,0,6,0,0,20);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.45,'rgba(200,120,255,.75)');g.addColorStop(1,'rgba(120,40,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,20,0,7);ctx.fill();
  if(!window.LITE){ctx.shadowColor='#c070ff';ctx.shadowBlur=14;}ctx.fillStyle='#050008';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='rgba(255,230,255,.95)';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(0,0,11,4,tt*2,0,7);ctx.stroke();}
FXK.vc2Grip=(f,a)=>{const h=f.h||14,al=a<.12?a/.12:a>.7?(1-a)/.3:1,r=seeded(f.seed||611);
  if(vc2Rune)vc2Rune(f.x,f.y,h+34,a*3,al*.85,'#d070a0',5);
  // a dark pool and the tendrils bursting up to wrap the monster
  const g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,h+30);g.addColorStop(0,`rgba(20,0,20,${.6*al})`);g.addColorStop(1,'rgba(20,0,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,h+30,(h+30)*.42,0,0,7);ctx.fill();
  const up=Math.min(1,a/.2);ctx.lineCap='round';
  for(let i=0;i<fxN(6);i++){const an=i/6*6.283+r()*.4,bx=f.x+Math.cos(an)*(h+16),by=f.y+Math.sin(an)*(h+16)*.42,top=f.y-h*(1.1+r()*.9),ph=r()*6;
    for(const [w,c] of [[6,`rgba(25,5,30,${al})`],[2.2,`rgba(210,110,200,${.8*al})`]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(bx,by);
      for(let k=1;k<=10;k++){const q=k/10*up,x=bx+(f.x-bx)*q*.85+Math.sin(q*7+now*6+ph)*7*(1-q*.4),y=by+(top-by)*q;ctx.lineTo(x,y);}ctx.stroke();}}
  // the monster gives off dark smoke while it is drained
  for(let i=0;i<fxN(6);i++){const ph=(a*1.5+i/6)%1,x=f.x+Math.sin(i*2.1+ph*4)*h*.6,y=f.y-h*.8-ph*40;ctx.fillStyle=`rgba(60,10,50,${.45*al*(1-ph)})`;ctx.beginPath();ctx.arc(x,y,5+ph*9,0,7);ctx.fill();}};
{const _rb=FXK.vcRibbon;FXK.vcRibbon=(f,a)=>{if(!isFinite(f.tx)||!isFinite(f.ty))return _rb(f,a);const h=f.h||14,s=fxAt(f,f.tx,f.ty),sx=f.x,sy=f.y-h*.6,ex=s.x,ey=s.y-24;
  // a thick stream of life torn out of the monster and poured into the hero
  const head=Math.min(1,a*1.7),tail=Math.max(0,a*1.7-.65);
  if(head>tail){ctx.lineCap='round';for(const [w,c] of [[14,'rgba(120,0,40,.3)'],[7,'rgba(200,30,80,.8)'],[2.5,'rgba(255,200,220,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
      for(let i=0;i<=20;i++){const ph=tail+(head-tail)*i/20,e=ph*ph*(3-2*ph),x=sx+(ex-sx)*e+Math.sin(ph*10-a*16)*5,y=sy+(ey-sy)*e-Math.sin(ph*Math.PI)*42;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}}
  _rb(f,a);
  // the hero flares crimson as it arrives, motes rising
  if(a>.45){const k=(a-.45)/.55;const g=ctx.createRadialGradient(ex,ey+4,2,ex,ey+4,50);g.addColorStop(0,`rgba(255,120,170,${.7*(1-k)})`);g.addColorStop(1,'rgba(200,30,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(ex,ey+4,46,54,0,0,7);ctx.fill();
    for(let i=0;i<8;i++){const x=ex+Math.sin(i*2.4)*16,y=ey+20-k*50-i*3;ctx.fillStyle=`rgba(255,170,200,${1-k})`;ctx.fillRect(x-1.2,y-1.2,2.4,2.4);}}};}
vcOrbShot=vc2Orb;
/* the hit, redone: the stream is anchored where the monster stands (the old one followed it with o.rx, which only
   other heroes carry, so the stream could fly off the wrong way) */
vcDrainHit=function(t){if(!t||!P)return;const seed=(Math.random()*1e6)|0;fxF({k:'vc2Grip',x:t.x,y:t.y,h:fxSz(t),dur:1.1,seed});
  fxF({k:'vcRibbon',x:t.x,y:t.y,h:fxSz(t),tx:P.x,ty:P.y,hero:1,dur:1,seed:seed+1});vc2Shake(.12);
  fxSnd(t0=>{tone({f:120,f2:60,dur:.2,vol:.7,t:t0});noise({ft:'lowpass',f:200,f2:2200,dur:.6,vol:.8,t:t0+.05});tone({type:'sine',f:300,f2:600,dur:.55,vol:.2,t:t0+.05});
    tone({f:70,dur:.12,vol:.55,t:t0+.6});tone({f:66,dur:.14,vol:.45,t:t0+.78});tone({type:'triangle',f:1319,dur:.4,vol:.12,t:t0+.62,send:true});
    tone({f:50,f2:30,dur:.8,vol:.45,t:t0});noise({ft:'bandpass',f:250,f2:900,dur:.8,vol:.3,q:1,t:t0});for(let i=0;i<4;i++)noise({ft:'bandpass',f:600+i*200,dur:.1,vol:.18,q:3,t:t0+.05+i*.06});});};

// ---------------- Void Rift ----------------
{const _tr=FXK.vcTear;FXK.vcTear=(f,a)=>{const R=f.r||130,al=a<.1?a/.1:a>.85?(1-a)/.15:1,open=a<.25?a/.25:a<.72?1:Math.max(0,1-(a-.72)/.08),cy=f.y-70,r=seeded((f.seed||521)+9);
  // the light dies over the area
  const dg=ctx.createRadialGradient(f.x,f.y-40,0,f.x,f.y-40,R*2.3);dg.addColorStop(0,`rgba(8,0,16,${.5*al})`);dg.addColorStop(.6,`rgba(8,0,16,${.3*al})`);dg.addColorStop(1,'rgba(8,0,16,0)');ctx.fillStyle=dg;ctx.beginPath();ctx.arc(f.x,f.y-40,R*2.3,0,7);ctx.fill();
  if(vc2Rune)vc2Rune(f.x,f.y,R,a*1.2,al*.8,'#b070f0',6);
  // debris dragged in along the ground
  ctx.lineCap='round';for(let i=0;i<fxN(14);i++){const ph=(a*1.6+r())%1,an=r()*6.283,d=R*1.3*(1-ph),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-ph*ph*60;
    ctx.strokeStyle=`rgba(190,140,230,${.6*al*(1-ph)})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an)*12,y+Math.sin(an)*5+8*ph);ctx.stroke();
    ctx.fillStyle=i%3?`rgba(80,60,70,${al})`:`rgba(200,150,240,${al})`;ctx.fillRect(x-1.8,y-1.8,3.6,3.6);}
  // the tear itself, much bigger
  // (v2.3.669) 1.45 times (was 1.9), and its dark patch stays on the ground at the skill's true size (it was drawn
  // twice too wide and off to one side)
  ctx.save();ctx.translate(f.x,cy);ctx.scale(1.45,1.45);ctx.translate(-f.x,-cy);_tr(f,a,true);ctx.restore();
  ctx.fillStyle=rgba('#1a0a28',.26*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.fill();ctx.strokeStyle=rgba('#7a3aaa',.8*al);ctx.lineWidth=2;ctx.stroke();
  if(open>0){const W=84*open;
    // shards of broken space hanging round it
    for(let i=0;i<fxN(10);i++){const an=i/10*6.283+a*.8,d=W*(1+.25*Math.sin(i*1.7)),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.45,s=5+((i*7)%5);
      ctx.save();ctx.translate(x,y);ctx.rotate(an+a*3);ctx.fillStyle=`rgba(15,5,25,${.9*al})`;ctx.strokeStyle=`rgba(230,190,255,${.9*al})`;ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.8,s*.5);ctx.lineTo(-s*.6,s*.7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
    // violet lightning reaching down to the ground
    if(typeof hx2Arc==='function')for(let j=0;j<3;j++){if((Math.floor(a*14)+j)%3)continue;const rj=seeded((f.seed||521)+j*31+Math.floor(a*14)),an=rj()*6.283,d=R*(.3+rj()*.6);
      hx2Arc(f.x+(rj()-.5)*W,cy+10,f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42,(f.seed||521)+j*13+Math.floor(a*14),al);}}
  // the snap: an implosion, a flash, a dark shockwave and the ground cracking
  if(a>.72){const q=Math.min(1,(a-.72)/.28);if(q<.25)vc2Flash('#f0d8ff',.28*(1-q/.25));
    ctx.strokeStyle=`rgba(60,10,90,${.9*(1-q)})`;ctx.lineWidth=10*(1-q)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,20+q*R*1.6,(20+q*R*1.6)*.42,0,0,7);ctx.stroke();
    ctx.strokeStyle=`rgba(230,190,255,${1-q})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,20+q*R*1.5,(20+q*R*1.5)*.42,0,0,7);ctx.stroke();
    crkStar(f.x,f.y,R*.9,q*3,(f.seed||521)+77,1-q,'#c88cff',{n:8}); /* (v2.3.490) tapered cracks, js/crackfx.js */
    for(let i=0;i<fxN(10);i++){const an=i/10*6.283,d=30+q*R;ctx.fillStyle=`rgba(40,20,50,${.4*(1-q)})`;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-q*12,8+q*14,0,7);ctx.fill();}}};}
{const _vr=vcVoidRift;vcVoidRift=function(x,y){const r=_vr.apply(this,arguments);if(x==null)return r;setTimeout(()=>vc2Shake(.4),1.4*.72*1000);
  fxSnd(t0=>{tone({f:40,f2:30,dur:1,vol:.4,t:t0});noise({ft:'lowpass',f:250,dur:1,vol:.3,t:t0});const s=t0+1.4*.72;tone({f:45,f2:20,dur:1,vol:.7,t:s});noise({ft:'lowpass',f:1500,f2:100,dur:1.1,vol:.5,t:s});noise({ft:'highpass',f:3000,dur:.15,vol:.35,t:s});});return r;};}
