"use strict";
/* ================= the Forgemaster as a Molten Forgemaster (v2.3.278, user approved) =================
   The master smith, grown out of the Ember Apprentice and the Runeglow Smith, its metal so hot it glows: a huge black-iron
   forge hammer across the back with glowing molten cracks in its head, sparks rising off the back, a heavy dark leather
   apron with molten seams down its edges and a glowing orange anvil mark below the belt, a thick leather harness strap
   with a brass ring, heavy forge gloves to the elbow with brass bands (the hammer hand's glove glowing with molten seams),
   a wide belt with a brass buckle and tongs at the hip, brass boot caps. No armour. The master's circle, aura and embers
   turn from blue to orange. The steel-and-blue v1.71.9 look (js/outfits_masters2.js 'forgemaster') stays in
   OUTFITS.forgehand as forgemaster_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.forgehand||typeof outfitPart!=='function')return;
if(OUTFITS.forgehand.forgemaster)OUTFITS.forgehand.forgemaster_v1=OUTFITS.forgehand.forgemaster;
const K={fam:'fmas2',body:'#2a2a30',sleeve:'#2a2a30',roll:'#3a3a44',handc:'#3a2418',apron:'#3a2418',apron2:'#24160e',lava:'#ff7a2a',lava2:'#ffd24a',iron:'#3a3a42',iron2:'#24242a',brass:'#d8a040',wood:'#5a3a22',belt:'#24160e',pant:'#2a2e36',boot:'#1e1a18',tall:1};
OUTFITS.forgehand.forgemaster=K;
// js/masterlook.js sets JOB_LOOK.forgemaster later in the load order, so the orange master look goes on once the page has loaded
const fmOrange=()=>{if(typeof JOB_LOOK!=='undefined')JOB_LOOK.forgemaster={aura:'#ff9a3a',b:[['sigil',{c:'#ff9a3a',t:'#fff0c8'}]],s:[['embers',{c:'#ffb24a'}]]};};if(typeof addEventListener==='function')addEventListener('load',fmOrange);
const fmGl=(fn,b=8)=>{ctx.save();ctx.shadowColor=K.lava;ctx.shadowBlur=b*(.7+.3*Math.sin(now*3.2));try{fn();}finally{ctx.restore();}};
// glowing molten cracks: a zigzag line from a to b
const fmCrack=(pts,lw)=>{fmGl(()=>{ctx.strokeStyle=K.lava;ctx.lineWidth=lw||1.2;ctx.beginPath();ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.stroke();ctx.strokeStyle=K.lava2;ctx.lineWidth=(lw||1.2)*.45;ctx.stroke();},7);};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='fmas2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // a huge black-iron forge hammer across the back, molten cracks glowing in its head
    ctx.save();ctx.translate(x-f*2,by-8);ctx.rotate(f*1.0);ctx.fillStyle=K.wood;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(-1.4,-19,2.8,29,1);fs();
    ctx.fillStyle=K.brass;ctx.fillRect(-1.6,4,3.2,1.6);
    ctx.fillStyle=K.iron;ctx.beginPath();ctx.roundRect(-7.4,-27,14.8,9,1.6);fs();ctx.fillStyle=K.iron2;ctx.fillRect(-6.8,-20.4,13.6,1.6);
    fmCrack([[-5,-25],[-2.4,-23],[-3.4,-21],[0,-19.4]],1.1);fmCrack([[5.4,-25.6],[3,-23.6],[4.4,-21.6]],1);ctx.restore();
    // sparks rising off the back
    for(let i=0;i<4;i++){const t=(now*.7+i*.25)%1,sx2=x-f*6+Math.sin(i*2.3+now)*5,sy2=by-6-t*22;ctx.globalAlpha=1-t;ctx.fillStyle=i%2?K.lava2:K.lava;ctx.beginPath();ctx.arc(sx2,sy2,.9,0,7);ctx.fill();}ctx.globalAlpha=1;}
  else if(part==='leg'){const {fx,fy}=v;ctx.fillStyle=K.brass;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(fx-3,fy-2.6,6,1.6,.6);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // heavy dark forge gloves to the elbow, the hammer hand's glove glowing with molten seams
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.handc;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(L*.46,-4.6);ctx.lineTo(L*.9,-3.6);ctx.lineTo(L*.9,3.6);ctx.lineTo(L*.46,4.6);ctx.closePath();fs();
    ctx.fillStyle=K.brass;ctx.fillRect(L*.46,-4.4,L*.06,8.8);
    if(k===f)fmCrack([[L*.56,-3],[L*.66,0],[L*.6,1.6],[L*.8,3]],1);ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // a heavy dark leather apron, molten seams down its edges, a glowing anvil mark below the belt
      ctx.fillStyle=K.apron;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-3.8,by-12);ctx.lineTo(x+3.8,by-12);ctx.lineTo(x+6+sway*.15,by+8);ctx.quadraticCurveTo(x,by+9.4,x-6+sway*.15,by+8);ctx.closePath();fs();
      fmCrack([[x-3.4,by-10],[x-4.2,by-4],[x-4.6,by+2],[x-5.2+sway*.15,by+7]],.9);fmCrack([[x+3.4,by-10],[x+4.2,by-4],[x+4.6,by+2],[x+5.2+sway*.15,by+7]],.9);
      const ax=x+sway*.15,ay=by+3.8;fmGl(()=>{ctx.fillStyle=K.lava;ctx.beginPath();ctx.moveTo(ax-3.4,ay-1.8);ctx.lineTo(ax+3.4,ay-1.8);ctx.lineTo(ax+2,ay);ctx.lineTo(ax+1.2,ay);ctx.lineTo(ax+2.2,ay+2);ctx.lineTo(ax-2.2,ay+2);ctx.lineTo(ax-1.2,ay);ctx.lineTo(ax-2,ay);ctx.closePath();ctx.fill();},9);
      ctx.fillStyle=K.lava2;ctx.fillRect(ax-2.6,ay-1.6,5.2,.6);
      // a thick leather harness strap across the chest, a brass ring
      ctx.fillStyle=K.belt;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+f*7,by-13);ctx.lineTo(x+f*8.2,by-10.4);ctx.lineTo(x-f*6.6,by-1.8);ctx.lineTo(x-f*7.8,by-4.4);ctx.closePath();fs();
      ctx.strokeStyle=K.brass;ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(x+f*2,by-7.4,1.4,0,7);ctx.stroke();}
    // a wide belt, a brass buckle, tongs hanging at the hip
    ctx.fillStyle=K.belt;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-2.8,16,2.8,1);fs();
    ctx.fillStyle=K.brass;ctx.beginPath();ctx.roundRect(x-1.8,by-3.1,3.6,3.4,.6);fs();
    ctx.save();ctx.translate(x-f*7.8,by);ctx.rotate(f*.15);ctx.strokeStyle=OL;ctx.lineWidth=2;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(s*.6,-1);ctx.lineTo(s*.9,6);ctx.lineTo(s*1.6,8);ctx.stroke();}ctx.strokeStyle=K.iron;ctx.lineWidth=1;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(s*.6,-1);ctx.lineTo(s*.9,6);ctx.lineTo(s*1.6,8);ctx.stroke();}ctx.restore();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
