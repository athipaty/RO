"use strict";
/* ================= the Shade as a Duskrunner (v2.3.280, user approved) =================
   A young thief who moves at dusk, in deep dusk-teal with silver and the family's red: two daggers on the back with
   silver-capped hilts poking up past the shoulders, a dusk-teal jerkin with a slanted closure and silver studs, three
   throwing knives tucked in the belt hilts up, a belt with two pouches and a little red lockpick roll, grey cloth arm
   wraps and leather bracers with a hidden blade peeking out on the near arm, cloth wraps round the shins. The long red
   scarf (HERO2_SCARF) stays. The big scarf covers the chest, so the details sit on the back, belt, arms and legs. The
   grey rogue look (js/outfits_masters2.js 'rogue2') stays in OUTFITS.shade as shade_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.shade||typeof outfitPart!=='function')return;
if(OUTFITS.shade.shade)OUTFITS.shade.shade_v1=OUTFITS.shade.shade;
const K={fam:'shd2',body:'#2e5866',sleeve:'#2e5866',dusk:'#1c3640',leather:'#5a3e2a',leather2:'#3e2a1c',metal:'#d8dee8',metal2:'#8a94a4',wrap:'#7a7a84',red:'#b8283a',handc:'#2e2a2e',pant:'#26262e',boot:'#2e2420',tall:1};
OUTFITS.shade.shade=K;
const sdKnife=(px,py,ang,len)=>{ctx.save();ctx.translate(px,py);ctx.rotate(ang);ctx.fillStyle=K.metal;ctx.strokeStyle='#1a1418';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(0,-len);ctx.lineTo(1,-len*.25);ctx.lineTo(-1,-len*.25);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=K.leather2;ctx.fillRect(-.8,-len*.25,1.6,len*.4);ctx.fillStyle=K.metal2;ctx.fillRect(-1.6,-len*.27,3.2,.7);ctx.restore();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='shd2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // two daggers on the back, hilts poking up past the shoulders
    for(const s of [-1,1]){ctx.save();ctx.translate(x+s*9.4,by-12);ctx.rotate(s*.75);ctx.scale(1.2,1.2);ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-1.6,-2,3.2,10,1.2);fs();
      ctx.fillStyle=K.metal2;ctx.beginPath();ctx.roundRect(-2.6,-3,5.2,1.4,.5);fs();ctx.fillStyle=K.leather;ctx.beginPath();ctx.roundRect(-1,-7.4,2,4.4,.8);fs();ctx.fillStyle=K.metal;ctx.beginPath();ctx.arc(0,-8,1,0,7);fs();ctx.restore();}}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2; // cloth wraps round the shins
    ctx.strokeStyle=K.wrap;ctx.lineWidth=1;for(let i=0;i<2;i++){const yy=ky+2+i*1.8;ctx.beginPath();ctx.moveTo(fx-3,yy);ctx.lineTo(fx+3,yy-1);ctx.stroke();}}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // grey cloth arm wraps, a leather bracer with a hidden blade glinting on the near arm
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.strokeStyle=K.wrap;ctx.lineWidth=1;for(let i=0;i<3;i++){const d=L*(.34+i*.07);ctx.beginPath();ctx.moveTo(d,-3.4);ctx.lineTo(d+1.2,3.4);ctx.stroke();}
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.58,-3.4,L*.3,6.8,1.4);fs();
    if(k===f){ctx.fillStyle=K.metal;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(L*.62,3.4);ctx.lineTo(L*1.08,4);ctx.lineTo(L*.62,4.8);ctx.closePath();fs();}
    ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a short dusk-teal jerkin with a slanted closure, silver studs
      ctx.strokeStyle=K.dusk;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x+f*3,by-12.4);ctx.lineTo(x-f*2,by-2);ctx.stroke();
      ctx.fillStyle=K.metal;for(const t of [.2,.5,.8]){ctx.beginPath();ctx.arc(x+f*3-f*5*t+f*1.2,by-12.4+10.4*t,.6,0,7);ctx.fill();}
}
    // a belt with pouches and a lockpick roll
    ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.8,16,2.6,1);fs();
    ctx.fillStyle=K.metal2;ctx.beginPath();ctx.roundRect(x-1.2,by-3,2.4,3,.4);fs();
    // three throwing knives tucked in the belt, hilts up
    for(let i=0;i<3;i++){const kx=x+f*(2.4+i*1.7),ky=by-3;ctx.fillStyle=K.leather2;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.roundRect(kx-.7,ky-3.4,1.4,3.4,.4);fs();ctx.fillStyle=K.metal;ctx.beginPath();ctx.roundRect(kx-1.3,ky-.6,2.6,.8,.3);fs();ctx.beginPath();ctx.arc(kx,ky-3.8,.7,0,7);fs();}
    for(const s of [-1,1]){const px=x+s*6.4;ctx.fillStyle=K.leather;ctx.beginPath();ctx.roundRect(px-1.8,by-1.6,3.6,3.6,.8);fs();}
    ctx.fillStyle=K.red;ctx.beginPath();ctx.roundRect(x-f*3.4-1.4,by-.6,2.8,3,.6);fs();ctx.strokeStyle=K.metal;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(x-f*3.4-.6,by-1.4);ctx.lineTo(x-f*3.4-.6,by);ctx.moveTo(x-f*3.4+.4,by-1.6);ctx.lineTo(x-f*3.4+.4,by);ctx.stroke();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
