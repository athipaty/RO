"use strict";
/* ================= how a hero falls (v2.3.702, owner request: "improve how the player die too") =================
   Before, the hero tipped over like a board, kept smiling with open eyes and the window covered it at once. Now, in 1.8 s:
     1. the blow: a short jerk back     2. the knees give way and the eyes shut
     3. the body falls with weight, gives a small bounce, dust; the weapon slips out of the hand and lands beside it
     4. the colours sink and a small light in the calling's colour rises from the body and stays above it
   Knocked down in a player fight (no death): the same fall, but stars circle the head instead of the light (p.ko).
   Replaces drawDown of js/anim.js, so your own hero and everyone else's use it. The "You have fallen" window waits
   1.3 s (css). Looks and sound only: when you die, what it costs and where you wake up are untouched. */
const HF={LAND:.82,KNEE:.2};
(function(){
const c1=t=>t<0?0:t>1?1:t,sm=t=>{t=c1(t);return t*t*(3-2*t);};
// how far the body has tipped, 0 standing .. 1 lying, with one small bounce
const tip=t=>t<.4?0:t<HF.LAND?((t-.4)/(HF.LAND-.4))**2.1:1-Math.sin(c1((t-HF.LAND)/.24)*Math.PI)*.075;
const noShadow=()=>{};
// the hero drawn into the small picture of js/anim.js, eyes shut and still, the colours sunk by `dim`
function body(p,dim,knee){
  if(!HURT.cv){HURT.cv=document.createElement('canvas');HURT.g=HURT.cv.getContext('2d');}
  const tr=ctx.getTransform(),sc=Math.min(3,Math.max(typeof LD!=='undefined'&&LD.on?.5:1,Math.round((Math.hypot(tr.a,tr.b)||1)*4)/4)),w=Math.ceil(HURT.W*sc),h=Math.ceil(HURT.H*sc),g=HURT.g;
  if(HURT.cv.width!==w||HURT.cv.height!==h){HURT.cv.width=w;HURT.cv.height=h;}
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);
  g.setTransform(sc,0,0,sc,(HURT.OX-p.x)*sc,(HURT.OY-p.y)*sc);
  const main=ctx,n0=now,sh=shadow,at=HW_ATK,kd=HERO_DOWN;ctx=g;shadow=noShadow;now=420.7;HERO_DOWN=true;HW_ATK={crouch:knee*6.5,stance:knee*3};
  try{_drawPlayerAnim({...p,dead:true,moving:false,sitting:false,back:false,swingT:0,lungeT:0,hurtT:0,casting:null,act:null,_rel:null},null);}
  finally{ctx=main;now=n0;shadow=sh;HERO_DOWN=kd;HW_ATK=at;}
  if(dim>0){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(52,58,92,${dim.toFixed(3)})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';}}
// once the body lies still its picture is kept (a few at most, small ones) and only pasted
const kept=new Map();
function still(p,dim){const tr=ctx.getTransform(),s=Math.round((Math.hypot(tr.a,tr.b)||1)*4)/4,key=[p.name,p.cls,p.deadT,s,dim>.2?1:0,p.face<0?0:1].join('|');let c=kept.get(key);
  if(!c){body(p,dim,.25);if(kept.size>=6){const k=kept.keys().next().value,o=kept.get(k);o.width=o.height=0;kept.delete(k);}
    c=document.createElement('canvas');const k=HURT.cv.width/HURT.W;c.width=Math.ceil(120*k);c.height=Math.ceil(110*k);c._k=k;c.getContext('2d').drawImage(HURT.cv,-(HURT.OX-60)*k,-(HURT.OY-80)*k);kept.set(key,c);}
  ctx.drawImage(c,-60,-80,c.width/c._k,c.height/c._k);}
if(typeof gkClearCaches==='function'){const _g=gkClearCaches;gkClearCaches=function(){kept.clear();return _g.apply(this,arguments);};}
function weapon(p,w,t,f){
  const k=c1((t-.3)/.5),x=p.x+f*(11+k*15),y=p.y-9*(1-k)-Math.sin(k*Math.PI)*13+k*5,b=t>.8?Math.sin(c1((t-.8)/.2)*Math.PI)*2:0;
  if(k>=1){ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x+f*(w.wt==='bow'?1:7),y+(w.wt==='bow'?12:3),12,3,0,0,7);ctx.fill();}
  ctx.save();ctx.translate(x,y-b);ctx.scale(f,1);ctx.rotate(.6+k*(w.wt==='bow'?.75:1.12));ctx.scale(1,1-k*.12);drawWeaponShape(w,0);ctx.restore();}
function dust(x,y,q){if(q<=0||q>=1)return;for(let i=0;i<7;i++){const a=i/7*6.283+.4,d=17+q*17,r=(2.4+(i%3))*(1+q*.9);
    ctx.fillStyle=`rgba(214,200,172,${(.7*(1-q)).toFixed(3)})`;ctx.beginPath();ctx.arc(x+Math.cos(a)*d*1.25,y+Math.sin(a)*d*.42-q*5,r,0,7);ctx.fill();}}
function pool(x,y,t,col){const u=t-1.05;if(u<=0)return;ctx.save();ctx.globalAlpha=Math.min(1,u/.6)*(.3+.07*Math.sin(now*2));ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y+1,31,12,0,0,7);ctx.fill();ctx.restore();}
function soul(p,x,y,t,col){
  const u=t-1.05;if(u<=0)return;const k=sm(u/1.1),wy=y-8-k*32-Math.sin(now*1.8)*2.5*k,wx=x+Math.sin(u*2.6)*(4-k*1.5),a=Math.min(1,u/.35);
  ctx.save();
  // a few motes going up
  ctx.fillStyle=col;
  for(let i=0;i<4;i++){const q=(u*.42+i*.25)%1;ctx.globalAlpha=a*Math.sin(q*Math.PI)*.75;ctx.beginPath();ctx.arc(x+Math.sin(i*2.4+q*2)*15,y-4-q*30,1.3,0,7);ctx.fill();}
  // the light itself: a small flame with a tail that trails behind it
  const g=ctx.createRadialGradient(wx,wy,0,wx,wy,13);g.addColorStop(0,'#ffffff');g.addColorStop(.3,col);g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.globalAlpha=a*.55;ctx.fillStyle=g;ctx.beginPath();ctx.arc(wx,wy,13,0,7);ctx.fill();
  const s=Math.sin(now*3.2)*2.2;ctx.globalAlpha=a*.95;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(wx-3.6,wy);ctx.arc(wx,wy,3.6,Math.PI,0);ctx.quadraticCurveTo(wx+2.6,wy+5,wx+s,wy+11);ctx.quadraticCurveTo(wx-2.2,wy+5,wx-3.6,wy);ctx.fill();
  ctx.restore();}
function stars(x,y,t){const a=c1((t-HF.LAND)/.25);if(a<=0)return;ctx.save();ctx.fillStyle='#ffe27a';ctx.strokeStyle='#7a5a1a';ctx.lineWidth=.7;
  for(let i=0;i<3;i++){const q=now*3+i*2.094,sx=x+Math.cos(q)*12,sy=y+Math.sin(q)*4;ctx.globalAlpha=a*(Math.sin(q)<0?.55:1);ctx.beginPath();for(let j=0;j<10;j++){const r=j%2?1.4:3.2,b=j*.628-1.571;ctx.lineTo(sx+Math.cos(b)*r,sy+Math.sin(b)*r);}ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.restore();}
drawDown=function(p,wid){
  const t=Math.max(0,now-(p.deadT||now-9)),f=p.face<0?-1:1,k=tip(t),w=wid&&typeof ITEMS!=='undefined'?ITEMS[wid]:null;
  const jerk=t<.24?Math.sin(t/.24*Math.PI):0,knee=sm((t-.12)/.3)*(1-k*.75),cx=p.x-f*k*8;
  ctx.save();
  if(!p.ko)pool(cx,p.y,t,castCol(p.cls));
  shadow(cx,p.y,12+k*8);
  const dim=.34*sm((t-.7)/1.1)*(p.ko?.35:1),rest=t>1.85;if(!rest)body(p,dim,knee);
  // the body tips over its feet; lying, it is drawn a little to the side so that it rests on its shadow
  ctx.save();ctx.translate(p.x+f*k*9-f*jerk*2.5,p.y-k*5-jerk*1.5);ctx.rotate(-f*(k*1.46+jerk*.13+Math.sin(c1((t-.12)/.3)*Math.PI)*.05));
  if(rest)still(p,dim);else ctx.drawImage(HURT.cv,-HURT.OX,-HURT.OY,HURT.W,HURT.H);ctx.restore();
  dust(cx,p.y+2,(t-HF.LAND)/.55);
  if(w)weapon(p,w,t,f);
  if(p.ko)stars(p.x-f*20,p.y-17,t);else soul(p,cx,p.y,t,castCol(p.cls));
  ctx.restore();};
})();
