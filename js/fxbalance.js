"use strict";
/* ================= balanced skill effects (v2.3.669, owner request) =================
   Every active skill of every job (121) was cast on the same spot and measured with the same ruler: how much of a phone
   screen it changes, how bright, for how long. Most sit between 0.7% and 8%. The rest are brought into line here, in one
   place:
   1. No skill whitens (or blackens) the whole screen any more: a hit still gives a soft blink.
   2. Wide washes of light or shadow (a glow more than 70 px across) are fainter, so the hero, the monsters and the ground
      stay clear. The bright middle, the bolts, blades and rings keep their full strength.
   3. The small first skills that were hard to see are drawn larger on the target.
   4. Ambush and Savage Volley only had a few thin scratches: each has a small effect of its own.
   Looks only: damage, radius, cooldown and timing are untouched, and rings that mark a real area keep their size. */
const FXB={flash:.09,on:true,
  // extra softening for the skills that covered the most (1 = only the common rule)
  wash:{tsMeteor:.8,tsStrike:.55,vcTear:.6,tsStorm:.6,sf2Burst:.75,wb2Ruin:.8,rv2Rage:.8,sp2Crusade:.8,sp2Dawn:.75,gl2Rain:.7},
  // drawn larger: only effects that stay in one place (never a line from the hero to a target, never an area ring)
  grow:{spCleave:1.3,ebBurst:1.3,spFlower:1.3,claws:1.35,scDial:1.35,scSpeed:1.25,rnWard:1.3,rnBrand:1.4,wsFangs:1.35,sf2Fang:1.3,cbReels:1.2,cb2Pot:1.2,
    wdBreeze:1.2,wdPulse:1.2,rg2Hit:1.25,dePin:1.2,wdPlate:1.15,wdShell:1.12,faCross:1.15,swRise:1.15,wbAxe:1.2,wb2Doom:1.2}};
(function(){
if(typeof FXK==='undefined')return;
// Ambush: a puff of dusk, then two violet blades cross on the target
FXK.fbAmbush=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,r=seeded(f.seed||3);
  for(let i=0;i<fxN(8);i++){const an=r()*6.283,d=10+a*(18+r()*16),s=5+r()*5+a*5;ctx.fillStyle=rgba('#4a3a78',.42*(1-a));ctx.beginPath();ctx.ellipse(f.x+Math.cos(an)*d,f.y-4+Math.sin(an)*d*.45-a*10,s,s*.7,0,0,7);ctx.fill();}
  ctx.lineCap='round';for(let j=0;j<2;j++){const st=j*.14,q=Math.min(1,Math.max(0,(a-st)/.2));if(q<=0)continue;const al=Math.max(0,1-Math.max(0,a-st-.25)/.45),an=j?2.35:.79,L=36+h*.6;
    const c=Math.cos(an),s=Math.sin(an),x0=f.x-c*L,y0=cy-s*L*.8,x1=x0+c*L*2*q,y1=y0+s*L*1.6*q,mx=(x0+x1)/2-s*7,my=(y0+y1)/2+c*7;
    for(const [w,col,o] of [[9,'#7a5ad8',.35],[4.5,'#b8a0ff',.85]]){ctx.strokeStyle=rgba(col,o*al);ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx,my,x1,y1);ctx.stroke();}
    ctx.strokeStyle=rgba('#ffffff',al);ctx.lineWidth=1.7;ctx.stroke();}
  if(a>.3&&a<.65){const k=(a-.3)/.35;ctx.fillStyle=rgba('#f4eeff',1-k);ctx.beginPath();for(let i=0;i<8;i++){const R=i%2?4:20*(1-k*.4),an=i*.785;ctx.lineTo(f.x+Math.cos(an)*R,cy+Math.sin(an)*R);}ctx.closePath();ctx.fill();}};
// Savage Volley: barbed green arrows drop over the whole area and stand in the ground, with a leaf-green rim at the true size
FXK.fbVolley=(f,a)=>{const R=f.r||140,al=a>.7?(1-a)/.3:Math.min(1,a/.08),r=seeded(f.seed||9),n=fxN(34);
  ctx.strokeStyle=rgba('#c8f08a',.7*al);ctx.lineWidth=2;ctx.setLineDash([12,8]);ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.5,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineCap='round';
  for(let i=0;i<n;i++){const d=Math.sqrt(r())*R*.92,an=i*2.4,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.5,q=(a-.03-i/n*.4)/.17;if(q<=0)continue;const e=Math.min(1,q),ax=x-(1-e)*46,ay=y-(1-e)*150;
    if(q<1){ctx.strokeStyle=rgba('#a8e060',.45);ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(ax-16,ay-52);ctx.lineTo(ax,ay);ctx.stroke();}
    ctx.strokeStyle=rgba('#5a4028',al);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ax-6,ay-20);ctx.lineTo(ax,ay);ctx.stroke();
    ctx.strokeStyle=rgba('#e8ffb8',al);ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(ax-10,ay-21);ctx.lineTo(ax-5,ay-16);ctx.lineTo(ax-2,ay-23);ctx.stroke();
    if(q>=1&&q<3){const k=(q-1)/2;ctx.strokeStyle=rgba('#c8f08a',.9*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,4+k*14,(4+k*14)*.45,0,0,7);ctx.stroke();}}};
for(const [id,mk] of [['ambush',(l,t)=>t&&{k:'fbAmbush',x:t.x,y:t.y,h:fxSz(t),dur:.6}],['savagevolley',(l,x,y)=>Number.isFinite(x)&&{k:'fbVolley',x,y,r:SKILLS.savagevolley.radius,dur:1.3}]]){const sk=SKILLS[id];if(!sk)continue;const _r=sk.run;
  sk.run=function(){const n0=fx.length,o=mk.apply(null,arguments),r=_r.apply(this,arguments);if(o){for(let i=fx.length-1;i>=n0;i--)if(fx[i]&&(fx[i].k==='claws'||fx[i].k==='arrowfall'))fx.splice(i,1);fxF(o);}return r;};}
// 1. the whole-screen flash: every job's flash goes through ts2Flash (js/tempest2.js); the Stormcaller's own one is in js/arcanefx.js
if(typeof ts2Flash==='function'){const _f=ts2Flash;ts2Flash=function(col,al){return _f(col,FXB.on?Math.min(FXB.flash,al*.3):al);};}
if(typeof rv2Edge==='function'){const _e=rv2Edge;rv2Edge=function(al,col){return _e(FXB.on?al*.4:al,col);};}
// 2. wide washes: a colour stop of a wide gradient is made fainter while a skill effect is being drawn
const soft=(c,m)=>{const t=/^rgba\(([^,]+),([^,]+),([^,]+),([^)]+)\)$/.exec(c);if(t)return `rgba(${t[1]},${t[2]},${t[3]},${+t[4]*m})`;return c;};
const wide=r=>r<=70?1:r>=170?.42:1-(r-70)/100*.58;
let mul=0; // 0: not drawing a skill effect
{const C=CanvasRenderingContext2D.prototype,_r=C.createRadialGradient;
 C.createRadialGradient=function(x0,y0,r0,x1,y1,r1){const g=_r.apply(this,arguments);if(!mul||r1<=70)return g;
  const m=wide(r1)*mul,add=g.addColorStop;g.addColorStop=function(o,c){return add.call(g,o,soft(c,m));};return g;};}
// 3. size, and the extra softening for flat shapes
const SKIP=new Set(['spark','ring','motes','killburst','critburst']);
for(const k of Object.keys(FXK)){if(SKIP.has(k)||/^fd2|^fb/.test(k))continue;const d=FXK[k],w=FXB.wash[k]||1,s=FXB.grow[k]||1;
  FXK[k]=function(f,a){if(!FXB.on)return d.apply(this,arguments);const was=mul;mul=w;
    try{if(s!==1&&Number.isFinite(f.x)){const y=f.y-(f.h||14)*.5;ctx.translate(f.x,y);ctx.scale(s,s);ctx.translate(-f.x,-y);}return d.apply(this,arguments);}finally{mul=was;}};}
})();
