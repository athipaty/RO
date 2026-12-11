"use strict";
/* ================= the Goldlord polished, built on its own look (v2.3.279, user approved) =================
   The user asked to keep the current Goldlord (js/outfits_masters2.js 'goldlord': the big G coin pauldron, the short
   purple coat, the red cloth on the arm, the ripped blue jeans, the gold chain, the floating coins) and polish it. This
   draws that look as it is, then adds: a short purple half-cape off the far shoulder lined in gold with little gold coins
   along its edge, a glowing gold G medallion hanging from the chest chain, a red pocket square, a gold wallet chain from
   the belt to the jeans pocket, gold bangles at the wrists. The plain look stays in OUTFITS.forgehand as goldlord_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.forgehand||!OUTFITS.forgehand.goldlord||typeof outfitPart!=='function')return;
OUTFITS.forgehand.goldlord_v1=OUTFITS.forgehand.goldlord;
const OLD=OUTFITS.forgehand.goldlord,K={...OLD,fam:'gold3',purple2:'#32103e',gold2:'#c8962a',cream:'#f4ecd8'};
OUTFITS.forgehand.goldlord=K;
const g3Gl=(fn,b=7)=>{ctx.save();ctx.shadowColor='#ffe27a';ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.6));try{fn();}finally{ctx.restore();}};
const g3Coin=(cx,cy,r)=>{ctx.fillStyle=K.gold;ctx.strokeStyle='#3a2410';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.stroke();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='gold3')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;
 if(part==='back'){ctx.save();ctx.lineJoin='round';
   // a short purple half-cape off the far shoulder, lined in gold, gold coins along its edge
   const k=-f,w=Math.sin(now*2.2)*.8;ctx.fillStyle=K.gold2;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+k*2,by-15);ctx.lineTo(x+k*10,by-14.4);ctx.quadraticCurveTo(x+k*13.4+w,by-4,x+k*12+sway+w,by+5);ctx.lineTo(x+k*3+sway,by+3);ctx.closePath();fs();
   ctx.fillStyle=K.coat;ctx.beginPath();ctx.moveTo(x+k*2,by-15);ctx.lineTo(x+k*9.4,by-14.4);ctx.quadraticCurveTo(x+k*12.4+w,by-4,x+k*11+sway+w,by+3.8);ctx.lineTo(x+k*3+sway,by+2);ctx.closePath();ctx.fill();
   for(let i=0;i<4;i++){const t=i/3;g3Coin(x+k*(12-t*8.6)+sway+w*(1-t),by+4.6-t*1.6,1.2);}
   ctx.restore();}
 _op.call(this,OLD,part,v);
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='arm'){const {hx,hy2}=v; // gold bangles at the wrist
    ctx.strokeStyle=OL;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(hx,hy2-2.6,2.5,.8,0,0,7);ctx.stroke();ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.stroke();}
  else if(part==='torso'&&!bk){
    // a red pocket square, a gold chain from the belt to the jeans pocket
    ctx.fillStyle=K.tie;ctx.strokeStyle=OL;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x-f*5,by-10.4);ctx.lineTo(x-f*7.6,by-10.6);ctx.lineTo(x-f*6.6,by-8.4);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle=K.gold;ctx.lineWidth=.8;ctx.setLineDash([1,.7]);ctx.beginPath();ctx.moveTo(x+f*2.4,by-1.4);ctx.quadraticCurveTo(x+f*5,by+4+Math.sin(now*3)*.3,x+f*7,by+1.6);ctx.stroke();ctx.setLineDash([]);
    // a glowing gold G medallion hanging from the chest chain
    g3Gl(()=>{g3Coin(x,by-5.4,2.4);ctx.fillStyle=K.gold2;ctx.font='bold 3.2px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('G',x,by-5.2);},8);}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
