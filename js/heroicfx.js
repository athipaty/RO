"use strict";
/* ================= First Aid and level up: effects with more life (v2.3.216, user request) =================
   First Aid is the first skill every new player uses, and a level up is the first big moment, so both get more:
   - First Aid: a soft green glow wraps the hero, a glowing green cross pops up over the head and floats away, two
     healing rings spread at the feet, and little sparkles and leaves spiral up around the body.
   - Level up (on top of the gold pillar and the LEVEL UP banner): a gold rune circle turns on the ground, three gold
     ribbons spiral up around the hero, a shock ring rolls out, and a burst of twinkling stars flies up and rains down.
   Lite mode draws fewer bits. */
const HFX_G='#6fe08a',HFX_G2='#d8ffe0',HFX_GOLD='#ffd76a',HFX_GOLD2='#fff4c8';
const hfxIn=(a,k)=>a<k?a/k:1;
// ---- First Aid ----
FXK.faAura=(f,a)=>{const al=Math.sin(Math.PI*a),y=f.y-18,r=34,g=ctx.createRadialGradient(f.x,y,2,f.x,y,r);g.addColorStop(0,rgba(HFX_G2,.65*al));g.addColorStop(.5,rgba(HFX_G,.42*al));g.addColorStop(1,rgba(HFX_G,0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,y,r*.8,r,0,0,7);ctx.fill();};
FXK.faCross=(f,a)=>{const pop=a<.18?.4+a/.18*.8:a<.3?1.2-(a-.18)/.12*.2:1,al=a<.65?1:(1-a)/.35,s=12*pop,t=s*.38,x=f.x,y=f.y-52-a*22;
  ctx.save();ctx.translate(x,y);if(!window.LITE){ctx.shadowColor=HFX_G;ctx.shadowBlur=14;}
  ctx.fillStyle=rgba(HFX_G,al);ctx.beginPath();ctx.rect(-t,-s,t*2,s*2);ctx.rect(-s,-t,s*2,t*2);ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle=rgba('#ffffff',.9*al);ctx.beginPath();ctx.rect(-t*.45,-s*.8,t*.9,s*1.6);ctx.rect(-s*.8,-t*.45,s*1.6,t*.9);ctx.fill();
  ctx.strokeStyle=rgba('#1e6a34',.8*al);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-t,-s);ctx.lineTo(t,-s);ctx.lineTo(t,-t);ctx.lineTo(s,-t);ctx.lineTo(s,t);ctx.lineTo(t,t);ctx.lineTo(t,s);ctx.lineTo(-t,s);ctx.lineTo(-t,t);ctx.lineTo(-s,t);ctx.lineTo(-s,-t);ctx.lineTo(-t,-t);ctx.closePath();ctx.stroke();ctx.restore();};
FXK.faRings=(f,a)=>{for(let k=0;k<2;k++){const t=a-k*.18;if(t<=0)continue;const r=10+t*38,al=(1-t)*.9;ctx.strokeStyle=rgba(k?HFX_G2:HFX_G,al);ctx.lineWidth=3*(1-t*.5);ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.48,0,0,7);ctx.stroke();}};
FXK.faSpiral=(f,a)=>{const rnd2=seeded(f.seed||21),n=fxN(14);
  for(let i=0;i<n;i++){const st=rnd2()*.35,t=(a-st)/(1-st);if(t<=0||t>=1)continue;const ang=i/n*6.28+t*5.5,r=16+rnd2()*6-t*6,x=f.x+Math.cos(ang)*r,y=f.y-4-t*(54+rnd2()*16)+Math.sin(ang)*r*.4,al=Math.sin(Math.PI*t),back=Math.sin(ang)<0;
    const sz=(2+rnd2()*2)*(back?.75:1);ctx.fillStyle=rgba(i%3?HFX_G:HFX_G2,al*(back?.6:1));ctx.save();ctx.translate(x,y);
    if(i%4===0){ctx.rotate(.785);ctx.fillRect(-sz,-sz*.3,sz*2,sz*.6);ctx.fillRect(-sz*.3,-sz,sz*.6,sz*2);}else if(i%4===1){ctx.rotate(ang);ctx.beginPath();ctx.ellipse(0,0,sz*1.5,sz*.6,0,0,7);ctx.fill();}else{ctx.beginPath();ctx.arc(0,0,sz*.8,0,7);ctx.fill();}ctx.restore();}};
function faFx(){if(!P)return;fxF({k:'faAura',x:P.x,y:P.y,o:P,dur:.8});fxF({k:'faRings',x:P.x,y:P.y,o:P,dur:.7});fxF({k:'faSpiral',x:P.x,y:P.y,o:P,dur:1.2});fxF({k:'faCross',x:P.x,y:P.y,o:P,dur:1});}

// ---- level up ----
FXK.luRune=(f,a)=>{const al=hfxIn(a,.15)*(a>.75?(1-a)/.25:1),r=24+hfxIn(a,.25)*34,rot=now*1.6;ctx.lineWidth=2;ctx.strokeStyle=rgba(HFX_GOLD,.95*al);
  if(!window.LITE){ctx.shadowColor=HFX_GOLD;ctx.shadowBlur=10;}ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.5,0,0,7);ctx.moveTo(f.x+r*.78,f.y);ctx.ellipse(f.x,f.y,r*.78,r*.39,0,0,7);ctx.stroke();ctx.shadowBlur=0;
  // runes between the rings: little ticks and diamonds, turning
  ctx.fillStyle=rgba(HFX_GOLD2,al);for(let i=0;i<12;i++){const an=rot+i*.5236,cx=f.x+Math.cos(an)*r*.89,cy=f.y+Math.sin(an)*r*.445;ctx.save();ctx.translate(cx,cy);ctx.scale(1,.5);ctx.rotate(an);
    if(i%3===0){ctx.beginPath();ctx.moveTo(0,-3.5);ctx.lineTo(2.5,0);ctx.lineTo(0,3.5);ctx.lineTo(-2.5,0);ctx.closePath();ctx.fill();}else ctx.fillRect(-.8,-2.5,1.6,5);ctx.restore();}
  // a six-point star inside, turning the other way
  ctx.strokeStyle=rgba(HFX_GOLD,.7*al);ctx.lineWidth=1.4;ctx.beginPath();for(let i=0;i<=6;i++){const an=-rot*.7+i*2.094,x=f.x+Math.cos(an)*r*.7,y=f.y+Math.sin(an)*r*.35;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
  for(let i=0;i<=6;i++){const an=-rot*.7+1.047+i*2.094,x=f.x+Math.cos(an)*r*.7,y=f.y+Math.sin(an)*r*.35;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();};
FXK.luRibbons=(f,a)=>{const H=120,rise=hfxIn(a,.55),al=a<.7?1:(1-a)/.3;ctx.lineCap='round';
  for(let k=0;k<3;k++){const ph=k*2.094,pts=[];const top=rise*H;for(let s=0;s<=20;s++){const h=s/20*top,ang=ph+h*.06+now*3,r=40-h*.12;pts.push([f.x+Math.cos(ang)*r,f.y-h+Math.sin(ang)*r*.35,Math.sin(ang)]);}
    for(let s=1;s<pts.length;s++){const p=pts[s-1],q=pts[s],front=q[2]>0,fadeTop=1-s/pts.length*.7;if(front){ctx.strokeStyle=rgba('#6a3a04',al*fadeTop*.75);ctx.lineWidth=7.5;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}
      ctx.strokeStyle=rgba(front?'#ffb52e':'#e8902a',al*fadeTop*(front?1:.5));ctx.lineWidth=front?4.6:2.6;
      ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();}
    const tip=pts[pts.length-1];ctx.fillStyle=rgba('#ffffff',al);ctx.beginPath();ctx.arc(tip[0],tip[1],2.6,0,7);ctx.fill();}};
FXK.luShock=(f,a)=>{const r=16+a*96;ctx.strokeStyle=rgba(HFX_GOLD2,(1-a)*.9);ctx.lineWidth=5*(1-a*.7);ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.48,0,0,7);ctx.stroke();
  ctx.strokeStyle=rgba(HFX_GOLD,(1-a)*.6);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,r*.8,r*.38,0,0,7);ctx.stroke();};
FXK.luStars=(f,a)=>{const rnd2=seeded(f.seed||33);
  for(let i=0;i<fxN(26);i++){const an=-1.57+(rnd2()-.5)*2.9,sp=90+rnd2()*130,vx=Math.cos(an)*sp*1.25,vy=Math.sin(an)*sp,t=a*1.6,x=f.x+vx*t,y=f.y-30+vy*t+90*t*t,
      tw=.6+.4*Math.sin(now*18+i),al=(a<.75?1:(1-a)/.25)*tw,sz=(3+rnd2()*3)*(1-a*.4);if(al<=0)continue;
    ctx.fillStyle=rgba(i%4?'#ffc23a':'#ffffff',al);ctx.strokeStyle=rgba('#7a4a08',al*.6);ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<8;k++){const rr=k%2?sz*.35:sz*1.4,a2=k*.785+i;ctx.lineTo(x+Math.cos(a2)*rr,y+Math.sin(a2)*rr);}ctx.closePath();ctx.stroke();ctx.fill();}};
function luFx(){if(!P)return;fxF({k:'luRune',x:P.x,y:P.y,o:P,dur:2.4});fxF({k:'luShock',x:P.x,y:P.y,o:P,dur:.7});fxF({k:'luRibbons',x:P.x,y:P.y,o:P,dur:2});fxF({k:'luStars',x:P.x,y:P.y,dur:1.6,t0:now+.12});}
// a base level up, however it happens (the hunt, a quest, a bounty): watch the level after each EXP gain
if(typeof gainExp==='function'){const _geLU=gainExp;gainExp=function(){const lv=P?P.lv:0,r=_geLU.apply(this,arguments);try{if(P&&P.lv>lv)luFx();}catch(e){}return r;};}
