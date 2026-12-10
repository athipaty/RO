"use strict";
/* ================= the Sharpshooter as a Longsight Marksman (v2.3.266, user approved) =================
   A professional marksman in teal and gold: a long teal duster with split tails to the boots edged in gold, an open front
   with gold-trimmed lapels over a dark waistcoat with gold buttons, a bandolier of gold-fletched arrows across the chest,
   a brass spyglass at the hip, a leather shoulder guard on the draw arm, gold cuffs and fingerless shooting gloves, a slim
   dark quiver high on the back with gold-fletched arrows, tall riding boots with a gold buckle. The v2.0.12 look stays in
   WARDEN_LOOKS as sharpshooter_v2. */
if(typeof WARDEN_LOOKS!=='undefined'&&WARDEN_LOOKS.sharpshooter){WARDEN_LOOKS.sharpshooter_v2=WARDEN_LOOKS.sharpshooter;delete WARDEN_LOOKS.sharpshooter;}
const SHARP_LONGSIGHT={fam:'shp2',body:'#24504a',sleeve:'#24504a',coat:'#24504a',coat2:'#173634',gold:'#e0c070',gold2:'#a8862e',leather:'#5a3a22',leather2:'#3e2818',shirt:'#e8e0cc',brass:'#c8a050',lens:'#8ad8ff',fletch:'#e0c070',belt:'#2a1c14',pant:'#2a2a2e',boot:'#3e2818',tall:1};
if(typeof OUTFITS!=='undefined'){OUTFITS.ranger=OUTFITS.ranger||{};OUTFITS.ranger.sharpshooter=SHARP_LONGSIGHT;}
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='shp2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long duster coat: split tails to the boots, gold edges
    for(const s of [-1,1]){const w=Math.sin(now*2.4+s)*.8;ctx.fillStyle=s===f?K.coat:K.coat2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*.6,by-15);ctx.lineTo(x+s*8.6,by-15);ctx.quadraticCurveTo(x+s*11.6-f*1.5+sway*.6,by-3,x+s*11-f*2.6+sway+w,by+8);ctx.lineTo(x+s*1.2-f*1.6+sway*.6,by+6);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*10.4-f*2.6+sway+w,by+7.2);ctx.lineTo(x+s*1.8-f*1.6+sway*.6,by+5.4);ctx.stroke();}
    // a slim black quiver high on the back, gold-fletched arrows
    ctx.save();ctx.translate(x-f*7.5,by-9);ctx.rotate(-f*.45+sway*.02);ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(-2.8,-12,5.6,17,2);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-2.6,-9);ctx.lineTo(2.6,-9);ctx.moveTo(-2.6,2);ctx.lineTo(2.6,2);ctx.stroke();
    for(const dx of [-1.4,.4,2]){ctx.strokeStyle='#8a6a44';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(dx,-12);ctx.lineTo(dx,-17.4);ctx.stroke();ctx.fillStyle=K.fletch;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(dx,-20);ctx.lineTo(dx+1.3,-16.8);ctx.lineTo(dx,-17.6);ctx.lineTo(dx-1.3,-16.8);ctx.closePath();fs();}
    ctx.restore();}
  else if(part==='leg'){const {fx,fy}=v;
    // tall riding boots with a gold buckle
    ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(fx-3.4,fy-8,6.8,5.4,1.2);fs();ctx.fillStyle=K.gold;ctx.fillRect(fx-1,fy-6.6,2,1.4);}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy),draw=k===f;
    // coat sleeves with gold cuffs; fingerless shooting gloves; a shoulder guard on the draw arm
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(L*.62,-3.4);ctx.lineTo(L*.62,3.4);ctx.stroke();
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.66,-3.1,L*.24,6.2,1.4);fs();ctx.restore();
    if(draw&&!bk){const o=sx-x>0?1:-1,px=sx+o*2.4,py=sy+2;ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(px,py,5.6,4.2,0,Math.PI*.95,Math.PI*2.05);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(px,py+.2,4.6,3.2,0,Math.PI*1.05,Math.PI*1.95);ctx.stroke();}}
  else if(part==='torso'){
    if(!bk){
      // the coat front open over a cream shirt and a dark waistcoat
      ctx.fillStyle=K.coat2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-4,by-12.6);ctx.lineTo(x+4,by-12.6);ctx.lineTo(x+4.6,by-1.4);ctx.lineTo(x-4.6,by-1.4);ctx.closePath();fs();
      ctx.fillStyle=K.gold;for(const yy of [-9,-6.2,-3.4]){ctx.beginPath();ctx.arc(x+f*1.6,by+yy,.7,0,7);ctx.fill();}
      for(const s of [-1,1]){ctx.fillStyle=K.coat;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*4,by-13.6);ctx.lineTo(x+s*8,by-13.6);ctx.lineTo(x+s*8.6,by+5.6);ctx.lineTo(x+s*4.6,by+5.6);ctx.lineTo(x+s*4.6,by-1.4);ctx.lineTo(x+s*2.6,by-7);ctx.closePath();fs();
        ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+s*2.8,by-7);ctx.lineTo(x+s*4.6,by-1.4);ctx.lineTo(x+s*4.6,by+5.4);ctx.stroke();}
      // a bandolier of arrows across the chest: gold-fletched shafts held in loops
      ctx.strokeStyle=OL;ctx.lineWidth=3.6;ctx.beginPath();ctx.moveTo(x-f*7.4,by-13.4);ctx.lineTo(x+f*7,by-1.6);ctx.stroke();ctx.strokeStyle=K.leather;ctx.lineWidth=2.2;ctx.stroke();
      for(let i=0;i<3;i++){const t=.5+i*.16,ax=x-f*7.4+f*14.4*t,ay=by-13.4+11.8*t;ctx.save();ctx.translate(ax,ay);ctx.rotate(f*-.75);ctx.strokeStyle='#8a6a44';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,-3.4);ctx.lineTo(0,3.4);ctx.stroke();
        ctx.fillStyle=K.fletch;ctx.strokeStyle=OL;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,-5.6);ctx.lineTo(1.5,-2.6);ctx.lineTo(-1.5,-2.6);ctx.closePath();fs();ctx.restore();}}
    // belt, and a brass spyglass at the hip
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-8,by-1.6);ctx.lineTo(x+8,by-1.6);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x-1.5,by-2.9,3,2.6,.5);fs();
    const gx=x-f*7.6,gy=by+1.4;ctx.save();ctx.translate(gx,gy);ctx.rotate(f*.35);ctx.fillStyle=K.brass;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-1.4,-1,2.8,6.4,.6);fs();ctx.beginPath();ctx.roundRect(-1.8,-2.6,3.6,2,.6);fs();
    ctx.fillStyle=K.lens;ctx.beginPath();ctx.arc(0,5.6,1,0,7);ctx.fill();ctx.restore();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
