"use strict";
/* ================= the Forgehand as an Ember Apprentice (v2.3.275, user approved) =================
   A young smith fresh from the forge: a big forging hammer and smith's tongs strapped across the back with their ends
   poking out past the head, big orange heatproof gloves to the elbow over rolled-up sleeves (the hands too, via handc in
   js/hero2.js), a blue work shirt, a tan leather apron with copper rivets and a glowing flame stitched on it, a tool belt
   with a copper buckle, a pouch and a little hammer at the hip, copper caps on the boots. The brown apron look
   (js/outfits_masters2.js 'smith1') stays in OUTFITS.forgehand as forgehand_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.forgehand||typeof outfitPart!=='function')return;
if(OUTFITS.forgehand.forgehand)OUTFITS.forgehand.forgehand_v1=OUTFITS.forgehand.forgehand;
const K={fam:'forge2',body:'#4e6a8a',sleeve:'#4e6a8a',handc:'#d8542a',roll:'#e8dcc4',apron:'#a0683a',apron2:'#6e4424',glove:'#d8542a',glove2:'#9a3218',copper:'#d88a4a',flame:'#ffb040',flame2:'#ff6a2a',iron:'#5a5a64',wood:'#8a5a32',belt:'#4a3020',pant:'#3e3a44',boot:'#5a3a22',tall:1};
OUTFITS.forgehand.forgehand=K;
const fgGl=(fn,b=7)=>{ctx.save();ctx.shadowColor='#ff9a3a';ctx.shadowBlur=b*(.8+.2*Math.sin(now*3));try{fn();}finally{ctx.restore();}};
const fgFlame=(cx,cy,s)=>{ctx.fillStyle=K.flame2;ctx.strokeStyle='#2a1408';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(cx,cy-s*1.6);ctx.quadraticCurveTo(cx+s*1.2,cy-s*.4,cx+s*.8,cy+s*.6);ctx.quadraticCurveTo(cx,cy+s*1.1,cx-s*.8,cy+s*.6);ctx.quadraticCurveTo(cx-s*1.2,cy-s*.4,cx,cy-s*1.6);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=K.flame;ctx.beginPath();ctx.moveTo(cx,cy-s*.7);ctx.quadraticCurveTo(cx+s*.6,cy+s*.1,cx,cy+s*.6);ctx.quadraticCurveTo(cx-s*.6,cy+s*.1,cx,cy-s*.7);ctx.fill();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='forge2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a big pair of smith's tongs and a forging hammer strapped across the back, sticking out past the shoulders
    ctx.save();ctx.translate(x+f*3,by-8);ctx.rotate(-f*1.05);
    ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-1.1,-19,2.2,27,1);fs();
    ctx.fillStyle=K.iron;ctx.beginPath();ctx.roundRect(-4.4,-22.4,8.8,4.6,1);fs();ctx.fillStyle='#8a8a96';ctx.fillRect(-4,-21.8,7.8,1.2);ctx.restore();
    ctx.save();ctx.translate(x-f*3,by-8);ctx.rotate(f*1.05);ctx.strokeStyle=OL;ctx.lineWidth=2.6;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(s*.8,8);ctx.lineTo(s*1.2,-15);ctx.lineTo(s*2.6,-19.4);ctx.stroke();}
    ctx.strokeStyle=K.iron;ctx.lineWidth=1.3;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(s*.8,8);ctx.lineTo(s*1.2,-15);ctx.lineTo(s*2.6,-19.4);ctx.stroke();}ctx.restore();
    // a leather strap holding them
    if(bk){ctx.fillStyle=K.belt;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(x-6,by-10,12,2.2,1);fs();}}
  else if(part==='leg'){const {fx,fy}=v; // copper caps on the boots
    ctx.fillStyle=K.copper;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(fx-3,fy-2.6,6,1.6,.6);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // rolled-up sleeves, big orange heatproof gloves to the elbow
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.roll;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.26,-3.8,L*.16,7.6,1.6);fs();
    ctx.fillStyle=K.glove;ctx.beginPath();ctx.moveTo(L*.5,-4.2);ctx.lineTo(L*.9,-3.6);ctx.lineTo(L*.9,3.6);ctx.lineTo(L*.5,4.2);ctx.closePath();fs();
    ctx.fillStyle=K.glove2;ctx.fillRect(L*.5,-4,L*.08,8);ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a tan leather apron with copper rivets and a flame stitched on it
      ctx.fillStyle=K.apron;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.4,by-12);ctx.lineTo(x+3.4,by-12);ctx.lineTo(x+5.4+sway*.15,by+7.6);ctx.quadraticCurveTo(x,by+9,x-5.4+sway*.15,by+7.6);ctx.closePath();fs();
      ctx.strokeStyle=K.apron2;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-2.8,by-11);ctx.lineTo(x-4.6+sway*.15,by+6.8);ctx.moveTo(x+2.8,by-11);ctx.lineTo(x+4.6+sway*.15,by+6.8);ctx.stroke();
      ctx.fillStyle=K.copper;for(const [a,b] of [[-2.4,-10.8],[2.4,-10.8],[-4.3,6.4],[4.3,6.4]]){ctx.beginPath();ctx.arc(x+a,by+b,.8,0,7);ctx.fill();}
      fgGl(()=>fgFlame(x+sway*.15,by+3.6,2.4),6);
      // the apron's neck straps
      ctx.strokeStyle=K.apron2;ctx.lineWidth=1.4;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(x+s*4,by-12);ctx.lineTo(x+s*6,by-15);ctx.stroke();}}
    // a tool belt with pouches and a little hammer hanging off it
    ctx.fillStyle=K.belt;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.8,16,2.6,1);fs();
    ctx.fillStyle=K.copper;ctx.beginPath();ctx.roundRect(x-1.4,by-3,2.8,3,.5);fs();
    const px=x+f*7.4;ctx.fillStyle=K.apron2;ctx.beginPath();ctx.roundRect(px-2.2,by-1.4,4.4,4.4,1);fs();ctx.fillStyle=K.copper;ctx.beginPath();ctx.arc(px,by+.4,.7,0,7);ctx.fill();
    const hx2=x-f*8,hy3=by+1+Math.sin(now*2)*.3;ctx.save();ctx.translate(hx2,hy3);ctx.rotate(f*.25);ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(-.8,-2,1.6,7,.6);fs();ctx.fillStyle=K.iron;ctx.beginPath();ctx.roundRect(-2.6,-3.4,5.2,2.4,.6);fs();ctx.restore();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
