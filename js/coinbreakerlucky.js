"use strict";
/* ================= the Coinbreaker as a Lucky Coin Trader (v2.3.277, user approved) =================
   A sharp-dressed travelling merchant in burgundy, gold and green: a lucky gold coin flipping up and down beside the head,
   a gold merchant's balance scale poking up from a trader's backpack over the shoulder with pans that tip gently, a
   burgundy waistcoat with two rows of gold buttons over a cream shirt, a gold coin chain across the front, a green sash
   belt, a heavy coin purse at one hip and a small green ledger at the other, burgundy sleeve garters, gold cufflinks,
   gold boot buckles. The green vest look (js/outfits_masters2.js 'merchant') stays in OUTFITS.forgehand as
   coinbreaker_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.forgehand||typeof outfitPart!=='function')return;
if(OUTFITS.forgehand.coinbreaker)OUTFITS.forgehand.coinbreaker_v1=OUTFITS.forgehand.coinbreaker;
const K={fam:'coin2',body:'#f0ece0',sleeve:'#f0ece0',vest:'#7a1e2e',vest2:'#5a1420',gold:'#f0c850',gold2:'#b08a2a',green:'#2e7a4a',leather:'#7a4e2a',leather2:'#5a3a1e',canvas:'#c8b48a',belt:'#4a3020',pant:'#3a3a44',boot:'#5a3a22',tall:1};
OUTFITS.forgehand.coinbreaker=K;
const cbGl=(fn,b=6)=>{ctx.save();ctx.shadowColor='#ffe08a';ctx.shadowBlur=b*(.8+.2*Math.sin(now*3));try{fn();}finally{ctx.restore();}};
// a gold coin seen at an angle (squash = how much it faces us)
const cbCoin=(cx,cy,r,squash)=>{const w=Math.max(.3,Math.abs(squash))*r;ctx.fillStyle=K.gold;ctx.strokeStyle='#3a2a10';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(cx,cy,w,r,0,0,7);ctx.fill();ctx.stroke();
  if(w>r*.5){ctx.strokeStyle=K.gold2;ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(cx,cy,w*.62,r*.62,0,0,7);ctx.stroke();}};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='coin2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a trader's backpack with brass corners, a little balance scale sticking up over the shoulder
    ctx.fillStyle=K.canvas;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-7-f*1.5,by-15,14,13,2.4);fs();
    ctx.fillStyle=K.leather;ctx.beginPath();ctx.roundRect(x-7-f*1.5,by-15,14,4.4,2);fs();ctx.fillStyle=K.gold;for(const s of [-1,1]){ctx.beginPath();ctx.arc(x+s*5.6-f*1.5,by-3.6,1,0,7);ctx.fill();}
    ctx.save();ctx.translate(x-f*14,by-12);ctx.scale(1.25,1.25);ctx.strokeStyle=OL;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(f*5,4);ctx.lineTo(0,-10);ctx.moveTo(-5,-8);ctx.lineTo(5,-8);ctx.stroke();ctx.strokeStyle=K.gold;ctx.lineWidth=1.1;ctx.stroke();
    const tilt=Math.sin(now*1.5)*1;for(const s of [-1,1]){const px=s*5,py=-8+s*tilt;ctx.strokeStyle=K.gold2;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-1.8,py+4);ctx.moveTo(px,py);ctx.lineTo(px+1.8,py+4);ctx.stroke();
      ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(px-2.4,py+4);ctx.quadraticCurveTo(px,py+6.4,px+2.4,py+4);ctx.closePath();fs();}
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(0,-10.6,1.2,0,7);ctx.fill();ctx.restore();
    // a lucky coin flipping up and down above the front hand
    const t=(now*1.1)%1,ch=Math.sin(t*Math.PI),cx=x+f*15,cy=by-12-ch*6;cbGl(()=>cbCoin(cx,cy,3,.45+.55*Math.abs(Math.cos(now*6))),7);}
  else if(part==='leg'){const {fx,fy}=v;ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.roundRect(fx-1.2,fy-3.6,2.4,1.8,.4);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // burgundy sleeve garters, gold cufflinks
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.vest;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(L*.36,-3.9,L*.12,7.8,1);fs();
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(L*.82,0,1,0,7);ctx.fill();ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a burgundy waistcoat with two rows of gold buttons, a green sash, a gold coin chain across
      for(const s of [-1,1]){ctx.fillStyle=K.vest;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x+s*1.4,by-12.6);ctx.lineTo(x+s*7.4,by-13.6);ctx.lineTo(x+s*8,by-1);ctx.lineTo(x+s*.6,by+1.6);ctx.closePath();fs();
        ctx.fillStyle=K.gold;for(const b of [-9,-5.6]){ctx.beginPath();ctx.arc(x+s*3.4,by+b,.9,0,7);ctx.fill();}}
      ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.setLineDash([1.2,.8]);ctx.beginPath();ctx.moveTo(x-f*6.4,by-4.4);ctx.quadraticCurveTo(x,by-1.6,x+f*6.4,by-5.4);ctx.stroke();ctx.setLineDash([]);
      cbCoin(x+f*6.4,by-5.4,1.4,1);}
    ctx.fillStyle=K.green;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.2,16,3,1.2);fs();
    // a heavy coin purse at the hip, a little gold spilling from it
    const px=x-f*8,py=by+2;ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(px-1.4,py-3);ctx.lineTo(px+1.4,py-3);ctx.quadraticCurveTo(px+4,py,px+3,py+3);ctx.quadraticCurveTo(px,py+4.4,px-3,py+3);ctx.quadraticCurveTo(px-4,py,px-1.4,py-3);ctx.closePath();fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(px-1.6,py-2.2);ctx.lineTo(px+1.6,py-2.2);ctx.stroke();cbGl(()=>cbCoin(px+f*.4,py-3.6,1.3,1),4);
    // a small ledger book at the other hip
    const lx=x+f*7.6;ctx.fillStyle=K.green;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(lx-2,by-.6,4,5,.6);fs();ctx.fillStyle=K.gold;ctx.fillRect(lx-2,by+1.4,4,.8);}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
