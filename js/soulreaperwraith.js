"use strict";
/* ================= the Soulreaper as a Wraith Harvester (v2.3.283, user approved) =================
   The Nightblade's master, grown out of the Moonlit Assassin (js/nightblademoonlit.js) in black, crimson and bone white:
   a reaper's scythe across the back, its long pale blade curving over the top of the head with a glowing crimson edge, a
   long tattered black coat open at the front with crimson edges and a crimson lining falling to ragged points, a crimson
   sash, a small soul lantern on a silver chain at the hip with a red soul flickering inside, black arm wraps banded in
   bone white. The master's skull pauldron and soul wisps stay. The black-and-red strap look (js/outfits_masters2.js, the
   user's v1.70.2 swap) stays in OUTFITS.shade as soulreaper_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.shade||typeof outfitPart!=='function')return;
if(OUTFITS.shade.soulreaper)OUTFITS.shade.soulreaper_v1=OUTFITS.shade.soulreaper;
const K={fam:'soul2',body:'#14121a',sleeve:'#14121a',coat:'#1c1824',coat2:'#0e0c12',red:'#c8203a',red2:'#7a1424',bone:'#ece4d0',soul:'#ff4a5a',steel:'#d0d4de',steel2:'#7a8090',wood:'#2a1e1a',handc:'#14121a',pant:'#121018',boot:'#0c0a10',tall:1};
OUTFITS.shade.soulreaper=K;
const srGl=(fn,b=8)=>{ctx.save();ctx.shadowColor=K.soul;ctx.shadowBlur=b*(.7+.3*Math.sin(now*2.6));try{fn();}finally{ctx.restore();}};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='soul2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a reaper's scythe across the back: the dark shaft, a long pale crescent blade sweeping out over the head
    ctx.save();ctx.translate(x+f*1,by-6);ctx.rotate(f*.35);ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-1.2,-30,2.4,40,1);fs();
    ctx.fillStyle=K.bone;for(const yy of [-6,4]){ctx.fillRect(-1.4,yy,2.8,1.2);}
    ctx.fillStyle=K.steel;ctx.beginPath();ctx.moveTo(0,-29);ctx.quadraticCurveTo(-f*12,-36,-f*22,-26);ctx.quadraticCurveTo(-f*13,-30,0,-24.6);ctx.closePath();fs();
    srGl(()=>{ctx.strokeStyle=K.soul;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-f*1.6,-26);ctx.quadraticCurveTo(-f*12,-31.6,-f*20.4,-26.4);ctx.stroke();},7);
    ctx.fillStyle=K.red;ctx.beginPath();ctx.roundRect(-1.8,-30.8,3.6,3,.8);fs();ctx.restore();
    // a long tattered coat behind, crimson lining
    const w=Math.sin(now*2.2)*.8;ctx.fillStyle=K.red2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-9,by-14);ctx.lineTo(x+9,by-14);ctx.quadraticCurveTo(x+11-f*2,by-4,x+10-f*3+sway+w,y);
    for(let i=1;i<=6;i++){const t=i/6;ctx.lineTo(x+10-20*t-f*3+sway+w,i%2?y-3.6:y+.6);}ctx.quadraticCurveTo(x-11-f*2,by-4,x-9,by-14);ctx.closePath();fs();
    ctx.fillStyle=K.coat;ctx.beginPath();ctx.moveTo(x-8.4,by-14);ctx.lineTo(x+8.4,by-14);ctx.quadraticCurveTo(x+10-f*2,by-4,x+9-f*3+sway+w,y-1.6);
    for(let i=1;i<=6;i++){const t=i/6;ctx.lineTo(x+9-18*t-f*3+sway+w,i%2?y-5:y-1);}ctx.quadraticCurveTo(x-10-f*2,by-4,x-8.4,by-14);ctx.closePath();ctx.fill();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // black wraps banded in bone white
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.handc;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.5,-3.4,L*.4,6.8,1.4);fs();
    ctx.strokeStyle=K.bone;ctx.lineWidth=1;for(const d of [.6,.78]){ctx.beginPath();ctx.moveTo(L*d,-3.2);ctx.lineTo(L*d,3.2);ctx.stroke();}ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // the coat's open front, crimson edges
      for(const s of [-1,1]){ctx.fillStyle=K.coat;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*2.4,by-12.8);ctx.lineTo(x+s*7.6,by-13.6);ctx.lineTo(x+s*8.6+sway*.2,by+7);ctx.lineTo(x+s*5+sway*.2,by+4.6);ctx.lineTo(x+s*3.2+sway*.2,by+7.4);ctx.lineTo(x+s*3,by-1);ctx.closePath();fs();
        ctx.strokeStyle=K.red;ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+s*2.6,by-12.4);ctx.lineTo(x+s*3.2,by-1);ctx.lineTo(x+s*3.4+sway*.2,by+7);ctx.stroke();}}
    // a crimson sash, a silver chain, a soul lantern swinging at the hip
    ctx.fillStyle=K.red;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-3.2,16,3,1.2);fs();
    const lx=x-f*8.4+Math.sin(now*2)*.6,ly=by+3;ctx.strokeStyle=K.steel2;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x-f*6,by-1.6);ctx.lineTo(lx,ly-3.4);ctx.stroke();
    ctx.fillStyle=K.coat2;ctx.strokeStyle=OL;ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(lx-2.2,ly-3,4.4,5.4,1);fs();srGl(()=>{ctx.fillStyle=K.soul;ctx.beginPath();ctx.ellipse(lx,ly,1.2,1.7+Math.sin(now*5)*.2,0,0,7);ctx.fill();},8);
    ctx.strokeStyle=K.steel2;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(lx-2.2,ly-.4);ctx.lineTo(lx+2.2,ly-.4);ctx.stroke();ctx.fillStyle=K.steel;ctx.fillRect(lx-1.4,ly-3.8,2.8,1);}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
