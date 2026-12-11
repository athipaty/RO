"use strict";
/* ================= the Venomancer as a Viper Alchemist (v2.3.282, user approved) =================
   A poison-maker in viper green and purple: a big glass flask of glowing green venom strapped to the back, poking out
   beside the head with bubbles rising inside and a purple stopper, a dark green viper-scale vest, a purple sash with a
   fluttering tail, three glowing vials on the belt, long black gloves with purple bands and glowing venom dripping from
   the near hand, a little white fang dagger at the hip, purple boot bands. The purple apron with the skull charm
   (js/outfits_masters2.js, the user's v1.70.2 swap) stays in OUTFITS.shade as venomancer_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.shade||typeof outfitPart!=='function')return;
if(OUTFITS.shade.venomancer)OUTFITS.shade.venomancer_v1=OUTFITS.shade.venomancer;
const K={fam:'ven2',body:'#1e3a2a',sleeve:'#1e3a2a',scale:'#2e5a3a',scale2:'#16301e',venom:'#9bff4a',venom2:'#4ac83a',purple:'#6a2a8a',purple2:'#481a60',glass:'#d8eef4',brass:'#c8a050',leather:'#3a2a1a',handc:'#1a1a1e',pant:'#1a2a1e',boot:'#16140f',tall:1};
OUTFITS.shade.venomancer=K;
const vnGl=(fn,b=7)=>{ctx.save();ctx.shadowColor=K.venom;ctx.shadowBlur=b*(.7+.3*Math.sin(now*3));try{fn();}finally{ctx.restore();}};
const vnVial=(cx,cy,c)=>{ctx.fillStyle=K.glass;ctx.strokeStyle='#14140f';ctx.lineWidth=.7;ctx.beginPath();ctx.roundRect(cx-1.1,cy-3,2.2,3.6,.9);ctx.fill();ctx.stroke();vnGl(()=>{ctx.fillStyle=c;ctx.fillRect(cx-.8,cy-1.4,1.6,1.8);},4);ctx.fillStyle=K.brass;ctx.fillRect(cx-.8,cy-3.6,1.6,.8);};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='ven2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a big glass flask of glowing venom strapped to the back, rising past the shoulder, bubbles drifting up inside
    const fx=x-f*14,fy=by-9;ctx.fillStyle=K.glass;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(fx-1.8,fy-12);ctx.lineTo(fx+1.8,fy-12);ctx.lineTo(fx+1.8,fy-7);ctx.quadraticCurveTo(fx+6.4,fy-4,fx+6,fy+2);ctx.quadraticCurveTo(fx,fy+6,fx-6,fy+2);ctx.quadraticCurveTo(fx-6.4,fy-4,fx-1.8,fy-7);ctx.closePath();fs();
    vnGl(()=>{ctx.fillStyle=K.venom2;ctx.beginPath();ctx.moveTo(fx-5.8,fy-2);ctx.quadraticCurveTo(fx,fy-3+Math.sin(now*3)*.6,fx+5.8,fy-2);ctx.quadraticCurveTo(fx+6,fy+2,fx+5.4,fy+2.6);ctx.quadraticCurveTo(fx,fy+5.4,fx-5.4,fy+2.6);ctx.quadraticCurveTo(fx-6,fy+2,fx-5.8,fy-2);ctx.closePath();ctx.fill();},9);
    ctx.fillStyle=K.venom;for(let i=0;i<3;i++){const t=(now*.8+i*.33)%1;ctx.globalAlpha=1-t;ctx.beginPath();ctx.arc(fx-2+i*2,fy+3-t*8,.7,0,7);ctx.fill();}ctx.globalAlpha=1;
    ctx.fillStyle=K.brass;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(fx-2.6,fy-13.6,5.2,2.2,.6);fs();ctx.fillStyle=K.purple;ctx.beginPath();ctx.roundRect(fx-1.6,fy-15.4,3.2,2,.6);fs();
    ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(fx-4,fy-3,1,4);}
  else if(part==='leg'){const {fx,fy}=v;ctx.fillStyle=K.purple;ctx.strokeStyle=OL;ctx.lineWidth=.7;ctx.beginPath();ctx.roundRect(fx-3,fy-4.6,6,1.4,.5);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // long black gloves, a purple band; venom drips from the near hand
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.handc;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.5,-3.4,L*.4,6.8,1.4);fs();ctx.fillStyle=K.purple;ctx.fillRect(L*.5,-3.2,L*.08,6.4);ctx.restore();
    if(k===f){const t=(now*1.2)%1;vnGl(()=>{ctx.fillStyle=K.venom;ctx.beginPath();ctx.ellipse(hx,hy2+2.4+t*6,.9,1.3,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(hx+.8,hy2+2,.7,0,7);ctx.fill();},6);}}
  else if(part==='torso'){
    if(!bk){
      // a viper-scale vest, a purple sash, glowing vials on the belt
      ctx.fillStyle=K.scale;for(let r=0;r<3;r++)for(let c=-2;c<=2;c++){const sx=x+c*2.6+(r%2)*1.3,sy=by-9+r*2.2;ctx.beginPath();ctx.arc(sx,sy,1.3,0,Math.PI);ctx.fill();}
      ctx.strokeStyle=K.scale2;ctx.lineWidth=.5;for(let r=0;r<3;r++)for(let c=-2;c<=2;c++){const sx=x+c*2.6+(r%2)*1.3,sy=by-9+r*2.2;ctx.beginPath();ctx.arc(sx,sy,1.3,0,Math.PI);ctx.stroke();}}
    ctx.fillStyle=K.purple;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-3.2,16,3.2,1.2);fs();
    const fl=Math.sin(now*4)*1;ctx.fillStyle=K.purple2;ctx.beginPath();ctx.moveTo(x+f*5,by-1);ctx.quadraticCurveTo(x+f*6.6+fl,by+3,x+f*7.4+fl*1.3,by+7);ctx.lineTo(x+f*5.8+fl*1.3,by+7.2);ctx.quadraticCurveTo(x+f*5,by+3,x+f*3.4,by-1);ctx.closePath();fs();
    if(!bk)for(let i=0;i<3;i++)vnVial(x-f*(1.6+i*2.6),by+.6,[K.venom,'#c86aff',K.venom][i]);
    // a little fang dagger at the hip
    ctx.save();ctx.translate(x+f*7.6,by+1);ctx.rotate(f*.3);ctx.fillStyle='#f0ece0';ctx.strokeStyle=OL;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(-1,0);ctx.quadraticCurveTo(-1.2,4,f*1.4,7);ctx.quadraticCurveTo(1,3.6,1,0);ctx.closePath();fs();ctx.fillStyle=K.leather;ctx.beginPath();ctx.roundRect(-1,-3.6,2,3.6,.6);fs();ctx.restore();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
