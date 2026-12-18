"use strict";
/* ================= Hexweaver's skills look stronger (v2.3.338, user request; the damage is unchanged) =================
   Each skill keeps its own effect (js/hexweaverfx.js) and gains heavier dark magic around it:
   - Shadow Lance: a bigger spear of void with a violet edge, runes circling it and dark sparks crackling; where it
     lands the light dims, a glowing crack splits the ground, black smoke bursts and a violet shockwave rolls out;
     the stolen life streams back as a crimson-violet ribbon and wraps the hero in a glow.
   - Hush Field: a turning circle of runes and a six-pointed seal glow on the ground under a dark mist, and silent
     ghost wisps rise and fade.
   - Soul Siphon: a spiral vortex of shadow turns under the hero inside a sigil circle, dark lightning reaches from
     each monster hit, and it ends in a burst of violet light round the hero.
   - Curse of Frailty: a cursed sigil turns under the monster, shadow chains coil round it and snap, and the shell breaks.
   - Stasis: clock gears turn round the prism, rings of still time ripple out and a bright seal flash closes it.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
const HX2_RUNES='ᚺᛖᚲᛊᛟᚾᛞᛉᛇᚹ';
function hx2Sigil(x,y,R,rot,al,col,n){ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=1.6;
  ctx.beginPath();ctx.ellipse(x,y,R,R*.42,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(x,y,R*.82,R*.82*.42,0,0,7);ctx.stroke();
  const k=n||6;ctx.beginPath();for(let i=0;i<=k;i++){const a=rot+i*2*Math.PI/k*2;const px=x+Math.cos(a)*R*.82,py=y+Math.sin(a)*R*.82*.42;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();
  ctx.fillStyle=col;ctx.font='700 9px "Alegreya Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  for(let i=0;i<10;i++){const a=-rot*.7+i/10*6.283;ctx.fillText(HX2_RUNES[i],x+Math.cos(a)*R*.91,y+Math.sin(a)*R*.91*.42);}ctx.restore();}
function hx2Dark(x,y,R,al){const g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(12,4,20,${.45*al})`);g.addColorStop(.6,`rgba(12,4,20,${.25*al})`);g.addColorStop(1,'rgba(12,4,20,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();}
function hx2Shock(x,y,q,R,col,w){ctx.strokeStyle=rgba(col,1-q);ctx.lineWidth=(w||5)*(1-q)+1;ctx.beginPath();ctx.ellipse(x,y,10+q*R,(10+q*R)*.42,0,0,7);ctx.stroke();}
function hx2Arc(x0,y0,x1,y1,seed,al){if(typeof sc2Path!=='function')return;const r=seeded(seed),p=sc2Path(x0,y0,x1,y1,r,.3);ctx.lineCap='round';
  sc2Stroke(p,6,`rgba(120,40,200,${.35*al})`);sc2Stroke(p,2.4,`rgba(190,120,255,${.85*al})`);sc2Stroke(p,1,`rgba(255,240,255,${al})`);}

// ---------------- Shadow Lance ----------------
function hx2Lance(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty),tt=performance.now()/1000;ctx.rotate(an);
  // black smoke trail
  for(let i=1;i<=10;i++){const d=12+i*7,w=Math.sin(tt*12+i*1.3)*4;ctx.fillStyle=i%2?`rgba(30,12,44,${.6-i*.05})`:`rgba(110,60,160,${.45-i*.04})`;ctx.beginPath();ctx.arc(-d,w,7-i*.5,0,7);ctx.fill();}
  // violet halo
  const g=ctx.createRadialGradient(0,0,2,0,0,26);g.addColorStop(0,'rgba(200,140,255,.5)');g.addColorStop(1,'rgba(120,40,200,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(-2,0,30,14,0,0,7);ctx.fill();
  // the spear: a void core edged in violet
  if(!window.LITE){ctx.shadowColor='#c080ff';ctx.shadowBlur=16;}ctx.fillStyle='#120818';ctx.strokeStyle='#d8b0ff';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(9,-7);ctx.lineTo(6,-3);ctx.lineTo(-22,-2.5);ctx.lineTo(-27,0);ctx.lineTo(-22,2.5);ctx.lineTo(6,3);ctx.lineTo(9,7);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.strokeStyle='rgba(240,220,255,.9)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-20,0);ctx.stroke();
  // runes circling it
  ctx.fillStyle='rgba(220,180,255,.9)';ctx.font='700 8px "Alegreya Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  for(let i=0;i<3;i++){const a=tt*9+i*2.09;ctx.fillText(HX2_RUNES[i+2],-4+Math.cos(a)*6,Math.sin(a)*11);}
  // dark sparks
  const r=seeded(Math.floor(tt*24));ctx.strokeStyle='rgba(200,150,255,.85)';ctx.lineWidth=1;for(let i=0;i<2;i++){let x=-6,y=0;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<4;k++){x-=5+r()*4;y+=(r()-.5)*9;ctx.lineTo(x,y);}ctx.stroke();}}
{const _th=FXK.hxThorns;FXK.hxThorns=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1,r=seeded((f.seed||241)+3);
  hx2Dark(f.x,f.y-20,170,al);
  // the glowing crack in the ground
  ctx.strokeStyle=`rgba(190,120,255,${.9*al})`;ctx.lineWidth=2.4;if(!window.LITE){ctx.shadowColor='#b070ff';ctx.shadowBlur=10;}
  for(let i=0;i<6;i++){const an=i/6*6.283+r()*.4;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);const L=Math.min(1,a*4)*(40+r()*30);for(let s=1;s<=4;s++){x=f.x+Math.cos(an+(r()-.5)*.6)*L*s/4;y=f.y+Math.sin(an+(r()-.5)*.6)*L*s/4*.42;ctx.lineTo(x,y);}ctx.stroke();}ctx.shadowBlur=0;
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(1.7,1.7);ctx.translate(-f.x,-f.y);_th(f,a);ctx.restore(); // the thorns, bigger
  // a tall central spike
  const up=a<.18?a/.18:a>.6?Math.max(0,1-(a-.6)/.4):1,h=95*up;ctx.fillStyle='#1a0a26';ctx.strokeStyle=`rgba(220,180,255,${up})`;ctx.lineWidth=1.4;
  ctx.beginPath();ctx.moveTo(f.x-10,f.y);ctx.lineTo(f.x-1,f.y-h);ctx.lineTo(f.x+3,f.y-h*.96);ctx.lineTo(f.x+10,f.y);ctx.closePath();ctx.fill();ctx.stroke();
  // black smoke and the violet shockwave
  if(a<.6){const q=a/.6;for(let i=0;i<fxN(10);i++){const an=r()*6.283,d=10+q*60*(.6+r()*.4);ctx.fillStyle=`rgba(25,10,35,${.5*(1-q)})`;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y-10+Math.sin(an)*d*.45-q*20,8+q*14,0,7);ctx.fill();}
    hx2Shock(f.x,f.y,q,110,'#c08cff',6);}
  if(a<.12){const q=a/.12;ctx.fillStyle=`rgba(230,200,255,${.8*(1-q)})`;ctx.beginPath();ctx.ellipse(f.x,f.y-20,20+q*60,(20+q*60)*.7,0,0,7);ctx.fill();}};}
{const _dr=FXK.hxDrain;FXK.hxDrain=(f,a)=>{const q=fxAt(f,f.tx,f.ty),sx=q.x,sy=q.y-(f.h||14)*.7,ex=f.x,ey=f.y-26;
  // a ribbon of stolen life
  const head=Math.min(1,a*1.6),tail=Math.max(0,a*1.6-.5);if(head>tail){ctx.lineCap='round';for(const [w,c] of [[9,'rgba(140,20,70,.35)'],[4,'rgba(220,60,140,.8)'],[1.5,'rgba(255,220,240,.95)']]){
      ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=16;i++){const ph=tail+(head-tail)*i/16,e=ph*ph*(3-2*ph),x=sx+(ex-sx)*e+Math.sin(ph*9+a*12)*6*(1-ph),y=sy+(ey-sy)*e-Math.sin(ph*Math.PI)*34;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}}
  _dr(f,a);
  // the hero glows as it arrives
  if(a>.5){const k=(a-.5)/.5;const g=ctx.createRadialGradient(ex,ey+6,2,ex,ey+6,40);g.addColorStop(0,`rgba(240,140,200,${.6*(1-k)})`);g.addColorStop(1,'rgba(200,80,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(ex,ey+6,40,46,0,0,7);ctx.fill();}};}
hxLance=hx2Lance; // js/hexweaverfx.js dresses each Shadow Lance with this by name
{const _hit=hxLanceHit;hxLanceHit=function(t){const r=_hit.apply(this,arguments);if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.15);
  fxSnd(t0=>{tone({f:55,f2:28,dur:.6,vol:.5,t:t0});noise({ft:'lowpass',f:500,f2:80,dur:.7,vol:.35,t:t0+.02});tone({type:'sawtooth',f:90,f2:45,dur:.5,vol:.07,lp:500,t:t0});});return r;};}

// ---------------- Hush Field ----------------
{const _hu=FXK.hxHush;FXK.hxHush=(f,a)=>{const R=f.r||90,sp=Math.min(1,a/.25),al=a<.1?a/.1:a>.7?(1-a)/.3:1,r=seeded((f.seed||247)+5);
  hx2Dark(f.x,f.y,R*1.6,al*.9);
  // dark mist rolling over the ground
  for(let i=0;i<fxN(10);i++){const an=r()*6.283+a*.6,d=R*.8*sp*r(),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42;const g=ctx.createRadialGradient(x,y,2,x,y,30);g.addColorStop(0,`rgba(40,20,60,${.35*al})`);g.addColorStop(1,'rgba(40,20,60,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,30,14,0,0,7);ctx.fill();}
  hx2Sigil(f.x,f.y,R*sp,a*1.5,al*.85,'#c9a8f0',6);
  _hu(f,a);
  // silent ghost wisps rising
  for(let i=0;i<fxN(6);i++){const ph=(a*1.3+i/6)%1,an=i*1.05,x=f.x+Math.cos(an)*R*.55+Math.sin(ph*6+i)*6,y=f.y+Math.sin(an)*R*.23-ph*70;const w=al*Math.sin(Math.PI*ph);
    ctx.fillStyle=`rgba(220,205,245,${.55*w})`;ctx.beginPath();ctx.ellipse(x,y,5,9,0,0,7);ctx.fill();ctx.fillStyle=`rgba(220,205,245,${.3*w})`;ctx.beginPath();ctx.moveTo(x-5,y+3);ctx.quadraticCurveTo(x,y+20,x+Math.sin(ph*9)*4,y+24);ctx.quadraticCurveTo(x+2,y+14,x+5,y+3);ctx.fill();
    ctx.fillStyle=`rgba(40,20,60,${.8*w})`;ctx.fillRect(x-2.5,y-2,1.6,1.6);ctx.fillRect(x+1,y-2,1.6,1.6);}
  if(a<.3)hx2Shock(f.x,f.y,a/.3,R*1.2,'#e0ccff',5);};}

// ---------------- Soul Siphon ----------------
{const _si=FXK.hxSiphon;FXK.hxSiphon=(f,a)=>{const R=f.r||115,al=a<.1?a/.1:a>.8?(1-a)/.2:1,spin=a*8;
  hx2Dark(f.x,f.y-10,R*1.7,al);
  hx2Sigil(f.x,f.y,R,-spin*.3,al*.8,'#b880f0',5);
  // the vortex: spiral arms of shadow turning inward
  ctx.lineCap='round';for(let arm=0;arm<5;arm++){ctx.strokeStyle=`rgba(${arm%2?150:90},${arm%2?80:40},${arm%2?220:140},${.6*al})`;ctx.lineWidth=4-arm*.4;ctx.beginPath();
    for(let i=0;i<=24;i++){const k=i/24,an=spin+arm*1.257+k*4,d=R*.95*(1-k);const x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  _si(f,a);
  // the burst round the hero at the end
  if(a>.72){const k=(a-.72)/.28;const g=ctx.createRadialGradient(f.x,f.y-24,2,f.x,f.y-24,70);g.addColorStop(0,`rgba(240,210,255,${.8*(1-k)})`);g.addColorStop(.5,`rgba(170,100,240,${.45*(1-k)})`);g.addColorStop(1,'rgba(120,50,200,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-24,70,80,0,0,7);ctx.fill();hx2Shock(f.x,f.y,k,R*1.3,'#d0a0ff',6);}};}
// dark lightning from each monster struck
FXK.hx2Bolt=(f,a)=>{const q=fxAt(f,f.tx,f.ty);const fl=Math.floor(a*10)%3!==2;if(fl)hx2Arc(f.x,f.y-24,q.x,q.y-(f.h||14)*.6,(f.seed||1)+Math.floor(a*10),1-a);};
{const _hs=hxSiphon;hxSiphon=function(l){const r=_hs.apply(this,arguments);if(!P)return r;let n=0;
  for(const m of mobs){if(n>=fxN(6))break;if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>115)continue;n++;fxF({k:'hx2Bolt',x:P.x,y:P.y,o:P,tx:m.x,ty:m.y,h:fxSz(m),dur:.45,t0:now+.1+n*.06,seed:900+n*11});}
  if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.2);
  fxSnd(t0=>{tone({f:50,f2:30,dur:1,vol:.45,t:t0});noise({ft:'lowpass',f:400,dur:1,vol:.3,t:t0});for(let i=0;i<n;i++)noise({ft:'highpass',f:2000,dur:.06,vol:.25,t:t0+.1+(i+1)*.06});});return r;};}

// ---------------- Curse of Frailty ----------------
{const _fr=FXK.hxFrail;FXK.hxFrail=(f,a)=>{const h=f.h||14,al=a<.1?a/.1:a>.75?(1-a)/.25:1,cy=f.y-h*.8;
  hx2Sigil(f.x,f.y,h+30,a*3,al*.9,'#c58cff',5);
  // shadow chains coiling round it, then snapping
  const coil=Math.min(1,a/.3),snap=a>.45?Math.min(1,(a-.45)/.3):0;ctx.lineCap='round';
  for(let c=0;c<3;c++){const ph=c*2.09,pts=[];for(let i=0;i<=20;i++){const k=i/20*coil,an=ph+k*9,rr=(h+12)*(1+snap*1.2),x=f.x+Math.cos(an)*rr,y=f.y-k*h*2.2+Math.sin(an)*rr*.35+snap*snap*30;pts.push([x,y]);}
    for(const [w,col] of [[5,`rgba(30,10,45,${(1-snap)*al})`],[2,`rgba(200,150,255,${(1-snap)*al})`]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash([5,3]);ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}}
  ctx.setLineDash([]);
  _fr(f,a);
  if(a>.45&&a<.75){const k=(a-.45)/.3;hx2Shock(f.x,cy+h*.8,k,80,'#e0c0ff',4);ctx.fillStyle=`rgba(240,220,255,${.6*(1-k)})`;ctx.beginPath();ctx.ellipse(f.x,cy,10+k*30,(10+k*30)*1.1,0,0,7);ctx.fill();}};}
{const _hf=hxFrailty;hxFrailty=function(t){const r=_hf.apply(this,arguments);fxSnd(t0=>{for(let i=0;i<3;i++)noise({ft:'bandpass',f:1400+i*300,dur:.12,vol:.25,q:4,t:t0+.05+i*.08});
  tone({f:65,f2:35,dur:.5,vol:.35,t:t0+.5});noise({ft:'highpass',f:2500,dur:.2,vol:.3,t:t0+.5});});return r;};}

// ---------------- Stasis ----------------
function hx2Gear(x,y,R,rot,al){ctx.save();ctx.translate(x,y);ctx.scale(1,.42);ctx.rotate(rot);ctx.strokeStyle=`rgba(230,245,255,${al})`;ctx.lineWidth=2;ctx.beginPath();
  for(let i=0;i<24;i++){const a=i/24*6.283,rr=i%2?R:R*.84;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*.4,0,7);ctx.stroke();
  for(let i=0;i<4;i++){const a=i*1.571;ctx.beginPath();ctx.moveTo(Math.cos(a)*R*.4,Math.sin(a)*R*.4);ctx.lineTo(Math.cos(a)*R*.8,Math.sin(a)*R*.8);ctx.stroke();}ctx.restore();}
{const _st=FXK.hxStasis;FXK.hxStasis=(f,a)=>{const h=f.h||14,s=h+18,al=a<.12?a/.12:a>.75?(1-a)/.25:1,stop=Math.min(a,.3);
  // the gears turn, then stop dead as time freezes
  hx2Gear(f.x,f.y,s+26,stop*12,al*.7);hx2Gear(f.x-s-20,f.y+6,14,-stop*24,al*.6);hx2Gear(f.x+s+22,f.y-4,12,-stop*28,al*.6);
  // rings of still time
  for(let i=0;i<3;i++){const ph=((a*1.2)+i/3)%1;ctx.strokeStyle=`rgba(200,235,255,${.55*al*(1-ph)})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(f.x,f.y,s+ph*70,(s+ph*70)*.42,0,0,7);ctx.stroke();}
  _st(f,a);
  if(a>.25&&a<.5){const k=(a-.25)/.25;hx2Shock(f.x,f.y,k,110,'#ffffff',6);const H=h*3+26;ctx.fillStyle=`rgba(255,255,255,${.5*(1-k)})`;ctx.beginPath();ctx.ellipse(f.x,f.y-H/2,s*1.1,H*.6,0,0,7);ctx.fill();}};}
{const _hst=hxStasis;hxStasis=function(t){const r=_hst.apply(this,arguments);fxSnd(t0=>{tone({f:60,f2:40,dur:.6,vol:.35,t:t0+.48});noise({ft:'highpass',f:4000,dur:.25,vol:.25,t:t0+.48});});return r;};}
