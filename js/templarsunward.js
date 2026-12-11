"use strict";
/* ================= the Templar as a Sunward Templar (v2.3.271, user approved) =================
   A holy warrior priest in cloth only, no armour, a step up from the Dawnlight Acolyte (js/clericdawnlight.js) with
   deep navy added: a long navy cape to the ground with a gold hem and a gold sun on the back, a navy tabard down the front
   edged in gold with a big glowing gold sun on it, a sky-blue sash across the body, a wide leather belt with a gold buckle,
   a red holy book chained at the hip, navy cloth forearm wraps tied with gold bands. The white robe with the blue stole
   panels (js/outfits_masters2.js, the user's v1.70.1 swap) stays in OUTFITS.cleric as templar_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.cleric||typeof outfitPart!=='function')return;
if(OUTFITS.cleric.templar)OUTFITS.cleric.templar_v1=OUTFITS.cleric.templar;
const K={fam:'temp3',robe:'#f6f2e8',body:'#f6f2e8',sleeve:'#f6f2e8',navy:'#24407a',navy2:'#182c58',blue:'#3a6ab8',gold:'#e8c25a',gold2:'#b08a2a',leather:'#6a4a2a',book:'#8a3a2a',pant:'#e4dcc8',boot:'#8a6a44'};
OUTFITS.cleric.templar=K;
const tpGl=(fn,b=7)=>{ctx.save();ctx.shadowColor='#fff0a0';ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.4));try{fn();}finally{ctx.restore();}};
const tpSun=(cx,cy,r,c)=>{ctx.fillStyle=c||K.gold;ctx.strokeStyle='#2a1c14';ctx.lineWidth=.8;ctx.beginPath();for(let i=0;i<16;i++){const rr=i%2?r*.42:r,an=i*Math.PI/8;ctx.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.arc(cx,cy,r*.3,0,7);ctx.fill();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='temp3')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a long navy cape to the ground with a gold hem, a gold sun on the back
    const w=Math.sin(now*2)*.8;ctx.fillStyle=K.navy;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9,by-15);ctx.lineTo(x+9,by-15);ctx.quadraticCurveTo(x+12-f*2,by-2,x+11-f*4+sway+w,y+1);ctx.lineTo(x-11-f*4+sway+w,y+1);ctx.quadraticCurveTo(x-12-f*2,by-2,x-9,by-15);ctx.closePath();fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-10.4-f*4+sway+w,y);ctx.lineTo(x+10.4-f*4+sway+w,y);ctx.stroke();
    if(bk)tpSun(x,by-5,4.4);}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // navy cloth forearm wraps tied with gold bands
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.navy;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.5,-3.3,L*.4,6.6,1.6);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.1;for(const d of [.58,.82]){ctx.beginPath();ctx.moveTo(L*d,-3);ctx.lineTo(L*d,3);ctx.stroke();}ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a long navy tabard to the knees, gold edges, a big gold sun on it
      ctx.fillStyle=K.navy;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-3.8,by-13);ctx.lineTo(x+3.8,by-13);ctx.lineTo(x+4.4+sway*.15,by+8.4);ctx.lineTo(x-4.4+sway*.15,by+8.4);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-3.2,by-12);ctx.lineTo(x-3.8+sway*.15,by+7.8);ctx.lineTo(x+3.8+sway*.15,by+7.8);ctx.lineTo(x+3.2,by-12);ctx.stroke();
      tpGl(()=>tpSun(x+sway*.15,by+3.4,3.6),6);
      // a sky-blue sash across the body, gold-edged
      ctx.fillStyle=K.blue;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+f*7,by-12);ctx.lineTo(x+f*8,by-9);ctx.lineTo(x-f*7,by-1.6);ctx.lineTo(x-f*8,by-4.6);ctx.closePath();fs();
      ctx.strokeStyle=K.gold;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x+f*7.2,by-11);ctx.lineTo(x-f*7.6,by-3.6);ctx.stroke();}
    // a wide leather belt, a gold sun buckle
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.8,16,2.6,1);fs();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,by-1.5,1.6,0,7);fs();
    // the holy book chained at the hip
    const bx=x-f*8.4,byy=by+1.2+Math.sin(now*2)*.3;ctx.strokeStyle=K.gold2;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-f*6,by-1.4);ctx.quadraticCurveTo(bx+f*.8,by,bx,byy-2.6);ctx.stroke();
    ctx.fillStyle=K.book;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(bx-2.3,byy-2.2,4.6,5.4,.8);fs();ctx.fillStyle='#f4efe2';ctx.fillRect(bx+(f>0?-2.3:1.5),byy-1.6,.8,4.4);
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(bx,byy+.6,1.1,0,7);ctx.fill();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
