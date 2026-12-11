"use strict";
/* ================= the Dawnknight as a Sunrise Dawnknight (v2.3.273, user approved) =================
   The Templar's master in cloth only, grown out of the Sunward Templar (js/templarsunward.js) in sunrise crimson, gold
   and orange on a cream robe: a long crimson cape whose hem glows orange like sunrise with a rising sun on the back, a
   crimson tabard edged in gold and banded in orange with a glowing rising sun on it, a gold sash across the body, a dark
   belt with a gold buckle, a crimson holy book with a gold sun chained at the hip, crimson forearm wraps with gold bands.
   The master's red sun disc stays. The black war-priest robe with the red stole (js/outfits_masters2.js, the user's v1.70.1
   swap) stays in OUTFITS.cleric as dawnknight_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.cleric||typeof outfitPart!=='function')return;
if(OUTFITS.cleric.dawnknight)OUTFITS.cleric.dawnknight_v1=OUTFITS.cleric.dawnknight;
const K={fam:'dawn2',robe:'#f6efe2',body:'#f6efe2',sleeve:'#f6efe2',red:'#b8202e',red2:'#7a1420',gold:'#f0c050',gold2:'#b8862a',orange:'#ff9a3a',leather:'#3a2020',book:'#7a1420',pant:'#e8dcc8',boot:'#5a2a22',tall:1};
OUTFITS.cleric.dawnknight=K;
const dkGl=(fn,b=8,c='#ffb040')=>{ctx.save();ctx.shadowColor=c;ctx.shadowBlur=b*(.8+.2*Math.sin(now*2.4));try{fn();}finally{ctx.restore();}};
// a rising sun: a half disc on a line, long rays fanning up
const dkRise=(cx,cy,r)=>{ctx.fillStyle=K.gold;ctx.strokeStyle='#2a1414';ctx.lineWidth=.8;ctx.beginPath();for(let i=0;i<=10;i++){const an=Math.PI+i*Math.PI/10,rr=i%2?r:r*1.7;ctx.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=K.orange;ctx.beginPath();ctx.arc(cx,cy,r*.75,Math.PI,0);ctx.closePath();ctx.fill();ctx.stroke();};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='dawn2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){ // a long crimson cape whose hem glows like sunrise
    const w=Math.sin(now*2)*.8,hx=-f*4+sway+w;ctx.fillStyle=K.red;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-9,by-15);ctx.lineTo(x+9,by-15);ctx.quadraticCurveTo(x+12-f*2,by-2,x+11+hx,y+1);ctx.lineTo(x-11+hx,y+1);ctx.quadraticCurveTo(x-12-f*2,by-2,x-9,by-15);ctx.closePath();fs();
    const g=ctx.createLinearGradient(0,y-6,0,y+1);g.addColorStop(0,'rgba(255,154,58,0)');g.addColorStop(1,K.orange);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-10.6+hx,y-6);ctx.lineTo(x+10.6+hx,y-6);ctx.lineTo(x+11+hx,y+1);ctx.lineTo(x-11+hx,y+1);ctx.closePath();ctx.fill();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x-10.6+hx,y);ctx.lineTo(x+10.6+hx,y);ctx.stroke();
    if(bk)dkRise(x,by-1,3.6);}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // crimson cloth forearm wraps with gold bands, an orange flame edge at the cuff
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.red;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.48,-3.3,L*.42,6.6,1.6);fs();
    ctx.strokeStyle=K.gold;ctx.lineWidth=1.1;for(const d of [.56,.84]){ctx.beginPath();ctx.moveTo(L*d,-3);ctx.lineTo(L*d,3);ctx.stroke();}ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a crimson tabard with gold edges, a glowing rising sun on it, sunrise flames along the hem
      ctx.fillStyle=K.red;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-3.8,by-13);ctx.lineTo(x+3.8,by-13);ctx.lineTo(x+4.6+sway*.15,by+8.4);ctx.lineTo(x-4.6+sway*.15,by+8.4);ctx.closePath();fs();
      ctx.fillStyle=K.orange;ctx.fillRect(x-4.4+sway*.15,by+6.6,8.8,1.6);
      ctx.strokeStyle=K.gold;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-3.2,by-12);ctx.lineTo(x-4,by+7.8);ctx.moveTo(x+3.2,by-12);ctx.lineTo(x+4,by+7.8);ctx.stroke();
      dkGl(()=>dkRise(x+sway*.15,by+5,2.4),7);
      // a gold sash across the body
      ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+f*7,by-12);ctx.lineTo(x+f*8,by-9.4);ctx.lineTo(x-f*7,by-1.8);ctx.lineTo(x-f*8,by-4.4);ctx.closePath();fs();}
    // a dark belt, a rising-sun buckle
    ctx.fillStyle=K.leather;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.8,16,2.6,1);fs();
    ctx.fillStyle=K.gold;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,by-1.5,1.6,0,7);fs();
    // the crimson holy book chained at the hip, a gold sun on its cover
    const bx=x-f*8.4,byy=by+1.2+Math.sin(now*2)*.3;ctx.strokeStyle=K.gold2;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x-f*6,by-1.4);ctx.quadraticCurveTo(bx+f*.8,by,bx,byy-2.2);ctx.stroke();
    ctx.fillStyle=K.book;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(bx-2.3,byy-2.2,4.6,5.4,.8);fs();ctx.fillStyle='#f4efe2';ctx.fillRect(bx+(f>0?-2.3:1.5),byy-1.6,.8,4.4);
    ctx.fillStyle=K.gold;ctx.beginPath();ctx.arc(bx,byy+.6,1.1,0,7);ctx.fill();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
