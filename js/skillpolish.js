"use strict";
/* ================= skill polish (v2.3.524, user request: "recheck all skills, change the ones that are not nice or
   hard to see, not too big") =================
   Every active skill of every job was cast and measured (how much of the screen around the hero it changes, and its
   sound). Most read well. These five were faint or messy, so each gets one clear, modest effect:
   - Cleave (Warden): a bright crescent slash that sweeps across the target and a spark star on the hit
     (the grey earth chunks and the seam are gone)
   - Twin Shot (Ranger): two glowing arrows you can follow from the bow to the target, each with a small star on the hit
   - Piercing Shot (Sharpshooter): one golden arrow that goes through the target and out the other side, a ring on the hit
   - Headshot (Deadeye): a red sight that snaps shut on the head, then a sharp white flash
   - Ember Bolt (Arcanist): a flower of flame opening where the bolt lands
   Savage Volley (Beastlord) and Ambush (Phantom) only played the shared skill chime: each has its own sound now.
   Looks and sounds only: no damage or number changes. Original drawings and sounds, made for Sigilheart. */
(function(){
if(typeof FXK==='undefined'||typeof fxF!=='function')return;
const at2=(f,x,y)=>typeof fxAt==='function'?fxAt(f,x,y):{x,y};
const L=()=>!!window.LITE;

// ---------- Cleave: a crescent slash ----------
FXK.spCleave=(f,a)=>{const h=f.h||14,R=30+h*.5,cx=f.x,cy=f.y-h*.6,dir=f.dir||1,sw=Math.min(1,a/.28),fade=a<.3?1:Math.max(0,1-(a-.3)/.7);
  const a0=-2.3,a1=.7,cur=a0+(a1-a0)*sw,tail=Math.max(a0,cur-1.9),m=ang=>dir>0?ang:Math.PI-ang;
  ctx.save();ctx.lineCap='round';
  const arc=(r,w,col,from,to)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();const n=14;for(let i=0;i<=n;i++){const t=from+(to-from)*i/n,an=m(t),rr=r*(1-.06*Math.sin(i/n*Math.PI));
    const x=cx+Math.cos(an)*rr,y=cy+Math.sin(an)*rr*.55;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();};
  ctx.globalCompositeOperation='lighter';arc(R,13,`rgba(255,80,60,${.35*fade})`,tail,cur);ctx.globalCompositeOperation='source-over';
  arc(R,6,`rgba(255,106,82,${.95*fade})`,tail,cur);arc(R,2.4,`rgba(255,246,236,${fade})`,tail+(cur-tail)*.45,cur);
  // the bright tip of the blade
  const tx=cx+Math.cos(m(cur))*R,ty=cy+Math.sin(m(cur))*R*.55;if(sw<1){ctx.fillStyle=`rgba(255,250,240,${fade})`;ctx.beginPath();ctx.arc(tx,ty,3.2,0,7);ctx.fill();}
  // the hit: a little star of sparks
  if(a>.18&&a<.62){const k=(a-.18)/.44,r=seeded(f.seed||5);ctx.strokeStyle=`rgba(255,220,180,${1-k})`;ctx.lineWidth=2;
    for(let i=0;i<7;i++){const an=i/7*6.28+r()*.4,d0=4+k*8,d1=d0+7*(1-k)+3;ctx.beginPath();ctx.moveTo(cx+Math.cos(an)*d0,cy+Math.sin(an)*d0*.7);ctx.lineTo(cx+Math.cos(an)*d1,cy+Math.sin(an)*d1*.7);ctx.stroke();}
    ctx.fillStyle=`rgba(255,240,225,${.8*(1-k)})`;ctx.beginPath();ctx.arc(cx,cy,6*(1-k)+2,0,7);ctx.fill();}
  ctx.restore();};
if(typeof hvImpact==='function'){const _hv=hvImpact;hvImpact=function(kind,t){if(kind!=='cleave'||!t||!P)return _hv.apply(this,arguments);
  const h=fxSz(t),p=proj(P.x,P.y),q=proj(t.x,t.y),dir=q.x>=p.x?1:-1,seed=(Math.random()*1e4)|0;
  fxF({k:'spCleave',x:t.x,y:t.y,h,dir,seed,dur:.5});
  if(FXK.hvDust)fxF({k:'hvDust',x:t.x,y:t.y,r:36+h,dur:.45,t0:now+.1});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);},100);};}

// ---------- an arrow you can follow (Twin Shot, Piercing Shot, Headshot) ----------
// f.x,f.y = where it lands; f.sx,f.sy = the shooter (world); f.over = how far it flies on through; f.c = [glow, core]
FXK.spArrow=(f,a)=>{const h=f.h||14,s=at2(f,f.sx,f.sy),sx=s.x,sy=s.y-24,ex=f.x,ey=f.y-h*.6,dx=ex-sx,dy=ey-sy,Ln=Math.hypot(dx,dy)||1,ux=dx/Ln,uy=dy/Ln,
    over=f.over||0,fly=.55,k=Math.min(1,a/fly),C=f.c||['159,224,138','240,255,230'],w=f.w||1;
  const dist=(Ln+over)*k,hx=sx+ux*dist,hy=sy+uy*dist,tl=Math.min(dist,44*w),fade=a<fly?1:Math.max(0,1-(a-fly)/(1-fly)*1.6);
  if(fade>0&&(k<1||over)){ctx.save();ctx.lineCap='round';
    const g=ctx.createLinearGradient(hx-ux*tl,hy-uy*tl,hx,hy);g.addColorStop(0,`rgba(${C[0]},0)`);g.addColorStop(1,`rgba(${C[0]},${.9*fade})`);
    ctx.strokeStyle=g;ctx.lineWidth=5*w;ctx.beginPath();ctx.moveTo(hx-ux*tl,hy-uy*tl);ctx.lineTo(hx,hy);ctx.stroke();
    ctx.strokeStyle=`rgba(${C[1]},${fade})`;ctx.lineWidth=1.6*w;ctx.beginPath();ctx.moveTo(hx-ux*tl*.6,hy-uy*tl*.6);ctx.lineTo(hx,hy);ctx.stroke();
    // the arrowhead
    const px=-uy,py=ux,hs=4.5*w;ctx.fillStyle=`rgba(${C[1]},${fade})`;ctx.beginPath();ctx.moveTo(hx+ux*hs*1.4,hy+uy*hs*1.4);ctx.lineTo(hx+px*hs*.7,hy+py*hs*.7);ctx.lineTo(hx-px*hs*.7,hy-py*hs*.7);ctx.closePath();ctx.fill();
    ctx.restore();}
  // the hit
  const hitAt=fly*Ln/(Ln+over);if(a>hitAt&&a<hitAt+.45){const q=(a-hitAt)/.45;ctx.save();
    ctx.strokeStyle=`rgba(${C[1]},${1-q})`;ctx.lineWidth=2;for(let i=0;i<6;i++){const an=i/6*6.28+.3,d0=3+q*7,d1=d0+6*(1-q)+2;ctx.beginPath();ctx.moveTo(ex+Math.cos(an)*d0,ey+Math.sin(an)*d0*.75);ctx.lineTo(ex+Math.cos(an)*d1,ey+Math.sin(an)*d1*.75);ctx.stroke();}
    if(f.ring){ctx.strokeStyle=`rgba(${C[0]},${.85*(1-q)})`;ctx.lineWidth=2.5*(1-q)+.5;ctx.beginPath();ctx.ellipse(ex,ey,6+q*20,(6+q*20)*.75,0,0,7);ctx.stroke();}
    ctx.restore();}};
function arrow(t,o){if(!t||!P)return;fxF({k:'spArrow',x:t.x,y:t.y,sx:P.x,sy:P.y,h:fxSz(t),dur:o.dur||.5,...o});}
if(typeof rgTwinShot==='function'){const _ts=rgTwinShot;rgTwinShot=function(t){const r=_ts.apply(this,arguments);try{
  arrow(t,{c:['150,230,120','240,255,225'],dur:.42});arrow(t,{c:['150,230,120','240,255,225'],dur:.42,t0:now+.11});}catch(e){}return r;};}
if(typeof spPierceCast==='function'){const _pc=spPierceCast;spPierceCast=function(t){const r=_pc.apply(this,arguments);try{
  arrow(t,{c:['255,200,90','255,248,220'],w:1.35,over:70,ring:true,dur:.55});}catch(e){}return r;};}

// ---------- Headshot: the sight snaps shut, then a flash ----------
FXK.spSnap=(f,a)=>{const h=f.h||14,x=f.x,y=f.y-h-4,shut=Math.min(1,a/.38),r=30-21*shut*shut,al=a<.38?.4+.6*shut:Math.max(0,1-(a-.38)/.25);
  ctx.save();ctx.strokeStyle=`rgba(255,80,70,${al})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
  for(let i=0;i<4;i++){const an=i*Math.PI/2+shut*.8;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*(r+3),y+Math.sin(an)*(r+3));ctx.lineTo(x+Math.cos(an)*(r+9),y+Math.sin(an)*(r+9));ctx.stroke();}
  if(a>.36&&a<.75){const k=(a-.36)/.39;ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(x,y,0,x,y,22);g.addColorStop(0,`rgba(255,255,255,${1-k})`);g.addColorStop(.4,`rgba(255,140,110,${.6*(1-k)})`);g.addColorStop(1,'rgba(255,80,60,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();ctx.globalCompositeOperation='source-over';
    ctx.strokeStyle=`rgba(255,250,240,${1-k})`;ctx.lineWidth=2;for(let i=0;i<4;i++){const an=i*Math.PI/2+Math.PI/4,d=6+k*14;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*4,y+Math.sin(an)*4);ctx.lineTo(x+Math.cos(an)*d,y+Math.sin(an)*d);ctx.stroke();}}
  ctx.restore();};
// the shot's hit (js/rangermasterfx.js dePin, also Killing Shot) draws the snapping sight too
if(FXK.dePin){const _dp=FXK.dePin;FXK.dePin=(f,a)=>{_dp(f,a);try{FXK.spSnap(f,a);}catch(e){}};}

// ---------- Ember Bolt: a flower of flame where it lands ----------
FXK.spFlower=(f,a)=>{const h=f.h||14,x=f.x,y=f.y-h*.55,n=L()?6:8,open=Math.min(1,a/.3),fade=a<.35?1:Math.max(0,1-(a-.35)/.65);
  ctx.save();ctx.globalCompositeOperation='lighter';
  const g=ctx.createRadialGradient(x,y,0,x,y,20);g.addColorStop(0,`rgba(255,240,180,${.9*fade})`);g.addColorStop(.5,`rgba(255,140,40,${.5*fade})`);g.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,20,0,7);ctx.fill();
  for(let i=0;i<n;i++){const an=i/n*6.28+a*1.5,d=6+open*16,px=x+Math.cos(an)*d,py=y+Math.sin(an)*d*.75,len=7+open*5,wd=3.2*(1-a*.5);
    ctx.save();ctx.translate(px,py);ctx.rotate(an);ctx.fillStyle=i%2?`rgba(255,170,60,${.85*fade})`:`rgba(255,110,30,${.85*fade})`;ctx.beginPath();ctx.moveTo(len,0);ctx.quadraticCurveTo(0,wd,-len*.4,0);ctx.quadraticCurveTo(0,-wd,len,0);ctx.fill();ctx.restore();}
  ctx.restore();};
if(typeof ebImpact==='function'){const _eb=ebImpact;ebImpact=function(t){const r=_eb.apply(this,arguments);try{if(t)fxF({k:'spFlower',x:t.x,y:t.y,o:t,h:fxSz(t),dur:.6});}catch(e){}return r;};}

// ---------- own sounds for the two that only had the shared chime ----------
if(typeof WD_SND!=='undefined'&&typeof tone==='function'){
  // Savage Volley: a growl, the bows thrum, and arrows hiss away in a ragged volley
  WD_SND.savagevolley=t=>{tone({type:'sawtooth',f:110,f2:70,dur:.35,vol:.12,lp:600,t});noise({ft:'lowpass',f:500,f2:200,dur:.3,vol:.18,t});
    for(let i=0;i<5;i++){const tt=t+.12+i*.055;tone({type:'triangle',f:210+i*18,f2:120,dur:.07,vol:.12,t:tt});noise({ft:'bandpass',f:2400+i*200,f2:900,dur:.12,vol:.12,q:3,t:tt+.01});}
    tone({f:880,f2:1320,dur:.15,vol:.05,t:t+.42,send:true});};
  // Ambush: a breath of shadow, a quick hiss of steel, then the strike
  WD_SND.ambush=t=>{noise({ft:'bandpass',f:600,f2:2400,dur:.22,vol:.14,q:1.5,t});tone({type:'sine',f:180,f2:90,dur:.25,vol:.1,t});
    noise({f:4200,dur:.08,vol:.16,t:t+.2});tone({type:'square',f:1400,f2:500,dur:.07,vol:.06,lp:3500,t:t+.2});
    tone({f:140,f2:50,dur:.18,vol:.4,t:t+.24});noise({ft:'lowpass',f:900,f2:200,dur:.14,vol:.25,t:t+.24});};}
})();
