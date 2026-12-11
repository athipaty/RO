"use strict";
/* ================= the Nightblade as a Moonlit Assassin (v2.3.281, user approved) =================
   Grown out of the Duskrunner (js/shadedusk.js), darker, in midnight blue-black with crimson and moon silver: a long
   curved blade on the back with a crimson-wrapped hilt and silver cap poking up past the shoulder, a ragged midnight
   half-cape with torn tips and a silver crescent on the back, a crimson sash with two long fluttering tails and a glowing
   silver crescent buckle, a midnight wrap-jacket with a silver edge, dark arm wraps tied with fluttering crimson cords, a
   throwing star in a hip pouch, cloth shin wraps. The black-and-teal look it wore (js/outfits_masters2.js, the user's
   v1.70.2 swap) stays in OUTFITS.shade as nightblade_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.shade||typeof outfitPart!=='function')return;
if(OUTFITS.shade.nightblade)OUTFITS.shade.nightblade_v1=OUTFITS.shade.nightblade;
const K={fam:'nite2',body:'#1a1e34',sleeve:'#1a1e34',mid2:'#10121f',red:'#c8203a',red2:'#8a1426',silver:'#d8dee8',silver2:'#8a94a8',wrap:'#4a4e66',handc:'#14141c',pant:'#181a2a',boot:'#0e0e16',tall:1};
OUTFITS.shade.nightblade=K;
const nbGl=(fn,b=6)=>{ctx.save();ctx.shadowColor='#e8f0ff';ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.2));try{fn();}finally{ctx.restore();}};
const nbMoon=(cx,cy,r)=>{ctx.fillStyle=K.silver;ctx.beginPath();ctx.arc(cx,cy,r,Math.PI*.3,Math.PI*1.7);ctx.arc(cx+r*.5,cy,r*.8,Math.PI*1.62,Math.PI*.38,true);ctx.closePath();ctx.fill();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='nite2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a long curved blade on the back, its crimson-wrapped hilt poking up past the shoulder
    ctx.save();ctx.translate(x-f*1,by-8);ctx.rotate(-f*.85);ctx.fillStyle=K.mid2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-1.6,-9);ctx.quadraticCurveTo(-2.6,4,1,13);ctx.lineTo(2.6,12);ctx.quadraticCurveTo(.4,4,1.6,-9);ctx.closePath();fs();
    ctx.fillStyle=K.silver;ctx.beginPath();ctx.ellipse(0,-9.6,3,1.1,0,0,7);fs();ctx.fillStyle=K.red;ctx.beginPath();ctx.roundRect(-1.2,-19,2.4,9,.8);fs();
    ctx.strokeStyle=K.red2;ctx.lineWidth=.6;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-1.1,-18+i*2.1);ctx.lineTo(1.1,-17+i*2.1);ctx.stroke();}
    ctx.fillStyle=K.silver;ctx.beginPath();ctx.arc(0,-19.6,1.2,0,7);fs();ctx.restore();
    // a ragged midnight half-cape with torn tips
    const w=Math.sin(now*2.4)*.8;ctx.fillStyle=K.mid2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-8,by-14);ctx.lineTo(x+8,by-14);ctx.quadraticCurveTo(x+10-f*2,by-6,x+9-f*3+sway+w,by+2);
    for(let i=0;i<5;i++){const t=i/4;ctx.lineTo(x+9-18*t-f*3+sway+w-(i%2?0:0),by+(i%2?-1:3)+0);}ctx.quadraticCurveTo(x-10-f*2,by-6,x-8,by-14);ctx.closePath();fs();
    if(bk)nbGl(()=>nbMoon(x,by-6,3.4),6);}
  else if(part==='leg'){const {fx,fy}=v,ky=(by+1+fy)/2;ctx.strokeStyle=K.wrap;ctx.lineWidth=1;for(let i=0;i<2;i++){const yy=ky+2+i*1.8;ctx.beginPath();ctx.moveTo(fx-3,yy);ctx.lineTo(fx+3,yy-1);ctx.stroke();}}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // dark arm wraps tied with crimson cords, the tails fluttering
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.handc;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.52,-3.4,L*.38,6.8,1.4);fs();
    ctx.strokeStyle=K.red;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(L*.6,-3.2);ctx.lineTo(L*.6,3.2);ctx.stroke();const fl=Math.sin(now*6)*1;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(L*.6,3.2);ctx.quadraticCurveTo(L*.5,5.6+fl,L*.36,6.4+fl);ctx.stroke();ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a midnight wrap-jacket crossing to one side, silver edge
      ctx.strokeStyle=K.silver2;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-f*4,by-12.6);ctx.quadraticCurveTo(x+f*1,by-7,x+f*3.4,by-2.6);ctx.stroke();}
    // a crimson sash with long tails, a silver crescent buckle
    ctx.fillStyle=K.red;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-3.2,16,3.2,1.2);fs();
    const fl=Math.sin(now*4)*1.2;for(const d of [0,1.6]){ctx.fillStyle=d?K.red2:K.red;ctx.beginPath();ctx.moveTo(x-f*5+d*f,by-1);ctx.quadraticCurveTo(x-f*7-fl,by+4,x-f*(8+d)-fl*1.4,by+8-d);ctx.lineTo(x-f*(6.4+d)-fl*1.4,by+8.4-d);ctx.quadraticCurveTo(x-f*5.6-fl,by+4,x-f*3.4+d*f,by-1);ctx.closePath();fs();}
    if(!bk)nbGl(()=>{nbMoon(x+f*.6,by-1.6,2.2);},6);
    // throwing stars on the hip
    const px=x+f*6.4;ctx.fillStyle=K.mid2;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(px-2,by-.4,4,3.8,.8);fs();ctx.fillStyle=K.silver;ctx.beginPath();for(let i=0;i<8;i++){const rr=i%2?.5:1.6,an=i*Math.PI/4+.3;ctx.lineTo(px+Math.cos(an)*rr,by-.6+Math.sin(an)*rr);}ctx.closePath();ctx.fill();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
