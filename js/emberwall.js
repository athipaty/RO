"use strict";
/* (v2.3.323, user request "make Ember Wall stronger") the wall burns hard: each post is a glowing bed of coals with three
   tongues of flame licking up (the middle one tall), a heat shimmer above, sparks and embers rising; monsters it catches
   flare up, and keep smouldering for a few seconds after */
function ewTongue(x,y,w,h,ph,c0,c1){const sw=Math.sin(now*9+ph)*w*.45,sw2=Math.sin(now*13+ph*1.7)*w*.3;const g=ctx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,c0);g.addColorStop(1,c1);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w,y);ctx.bezierCurveTo(x-w,y-h*.45,x+sw2-w*.4,y-h*.7,x+sw,y-h);ctx.bezierCurveTo(x+sw2+w*.4,y-h*.7,x+w,y-h*.45,x+w,y);ctx.closePath();ctx.fill();}
function ewFlame(x,y,fade,ph){ctx.save();ctx.globalAlpha=fade;
  const gg=ctx.createRadialGradient(x,y,1,x,y,22);gg.addColorStop(0,'rgba(255,170,60,.55)');gg.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(x,y,22,9,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(60,20,10,.55)';ctx.beginPath();ctx.ellipse(x,y+1,12,4,0,0,7);ctx.fill();
  const H=1+Math.sin(now*6+ph)*.12;
  ewTongue(x-8,y,6,22*H,ph+1,'rgba(220,50,10,.85)','rgba(255,120,30,0)');ewTongue(x+8,y,6,20*H,ph+2.3,'rgba(220,50,10,.85)','rgba(255,120,30,0)');
  ewTongue(x,y,9,38*H,ph,'rgba(255,90,20,.92)','rgba(255,160,40,0)');ewTongue(x,y,5,26*H,ph+.6,'rgba(255,230,140,.95)','rgba(255,240,180,0)');
  if(!window.LITE){for(let i=0;i<3;i++){const t=(now*1.3+i/3+ph)%1,ex=x+Math.sin(ph*5+i*2.1+t*4)*10,ey=y-14-t*46;ctx.globalAlpha=fade*(1-t);ctx.fillStyle=i%2?'#ffd060':'#ff8a3a';ctx.fillRect(ex-1,ey-1,2,2);}}
  ctx.restore();}
FXK.ewHit=(f,a)=>{const r=seeded(f.seed);ctx.save();ctx.globalAlpha=1-a;
  const g=ctx.createRadialGradient(f.x,f.y-14,0,f.x,f.y-14,20+a*14);g.addColorStop(0,'rgba(255,240,170,.9)');g.addColorStop(.5,'rgba(255,120,30,.5)');g.addColorStop(1,'rgba(255,60,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-14,20+a*14,0,7);ctx.fill();
  for(let i=0;i<6;i++){const an=-r()*3.14,sp=14+r()*20;ctx.fillStyle=i%2?'#ffd060':'#ff7a2a';ctx.fillRect(f.x+Math.cos(an)*sp*a-1,f.y-14+Math.sin(an)*sp*a-1,2.2,2.2);}ctx.restore();};
// a monster that is still burning carries small flames
if(typeof drawMob==='function'){const _dmEW=drawMob;drawMob=function(m){const r=_dmEW.apply(this,arguments);try{if(m&&m._burn&&m._burn.until>now&&!m.dead){const sz=(m.d&&m.d.size)||14;
  ctx.save();for(let i=0;i<3;i++){const ox=(i-1)*sz*.45,ph=i*2.1+m.x*.1;ewTongue(m.x+ox,m.y-sz*.4,3.2,10+Math.sin(now*8+ph)*3,ph,'rgba(255,100,20,.85)','rgba(255,200,80,0)');}ctx.restore();}}catch(e){}return r;};}
