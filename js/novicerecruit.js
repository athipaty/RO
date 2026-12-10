"use strict";
/* ================= the Novice as a Hearthvale recruit (v2.3.254, user approved) =================
   Replaces the cream tank top (js/novicetank.js): a cream linen tunic with short sleeves, a laced V-neck and a hem
   below the belt; a brown satchel strap across the chest with a brass buckle and the satchel on the hip; a leather belt
   with a wooden training tag; cloth wraps on the forearms. The red scarf stays as the Novice's mark. Humble on purpose,
   so the first job feels like an upgrade. Drawn through outfitPart (js/outfits.js). */
const NOVICE_RECRUIT={fam:'novice2',body:'#efe6d2',sleeve:'skin',tunic:'#efe6d2',tunic2:'#d9ccb0',lace:'#7a5232',strap:'#6b4423',brass:'#e0b04a',bag:'#7a5232',bag2:'#5a3a22',wrap:'#e8dcc4',belt:'#5a3a22',tag:'#c89a5a',pant:'#5a4632',boot:'#4a3020',tall:1};
if(typeof OUTFITS!=='undefined')OUTFITS.novice={novice:NOVICE_RECRUIT};
if(typeof outfitPart==='function'){const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='novice2')return _op.apply(this,arguments);
 const {x,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){} // nothing behind
  else if(part==='arm'){const {sx,sy,hx,hy2,k}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);
    // a short linen sleeve
    ctx.fillStyle=K.tunic;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-2.2,-3.3,L*.42,6.6,2);fs();
    ctx.strokeStyle=K.tunic2;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L*.42-2.6,-2.6);ctx.lineTo(L*.42-2.6,2.6);ctx.stroke();
    // cloth wraps on the forearm
    ctx.strokeStyle=K.wrap;ctx.lineWidth=1.4;for(const d of [.62,.72,.82]){ctx.beginPath();ctx.moveTo(L*d-.8,-2.2);ctx.lineTo(L*d+.8,2.2);ctx.stroke();}
    ctx.restore();}
  else if(part==='torso'){const hip=v.hip;
    // tunic hem below the belt
    ctx.fillStyle=K.tunic;ctx.strokeStyle=OL;ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-7.6,by-1);ctx.lineTo(x+7.6,by-1);ctx.lineTo(x+8.4,by+4.4);ctx.quadraticCurveTo(x,by+5.8,x-8.4,by+4.4);ctx.closePath();fs();
    // laced V-neck
    ctx.fillStyle=v.skin||'#f6d6b8';ctx.beginPath();ctx.moveTo(x-2.6,by-15.4);ctx.lineTo(x,by-10.6);ctx.lineTo(x+2.6,by-15.4);ctx.closePath();ctx.fill();
    ctx.strokeStyle=K.lace;ctx.lineWidth=.9;for(const yy of [-14,-12.4]){ctx.beginPath();ctx.moveTo(x-1.8+(yy+14)*.4,by+yy);ctx.lineTo(x+1.8-(yy+14)*.4,by+yy+.9);ctx.stroke();}
    // satchel strap across the chest, brass buckle
    if(!bk){ctx.strokeStyle=OL;ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(x+f*6.6,by-14);ctx.lineTo(x-f*6.4,by-1.6);ctx.stroke();ctx.strokeStyle=K.strap;ctx.lineWidth=1.8;ctx.stroke();
      ctx.fillStyle=K.brass;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x+f*1.2-1.4,by-9.4,2.8,2.6,.6);fs();}
    // belt with a wooden training tag
    ctx.strokeStyle=OL;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-7.8,by-1.4);ctx.lineTo(x+7.8,by-1.4);ctx.stroke();ctx.strokeStyle=K.belt;ctx.lineWidth=1.8;ctx.stroke();
    ctx.fillStyle=K.tag;ctx.strokeStyle=OL;ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(x+f*3.2-1.3,by-.4+sway*.1,2.6,3.6,.6);fs();
    // the satchel on the far hip
    ctx.fillStyle=K.bag;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(x-f*8.6-3.4,by-2.6,6.8,5.8,1.4);fs();
    ctx.fillStyle=K.bag2;ctx.beginPath();ctx.roundRect(x-f*8.6-3.4,by-2.6,6.8,2.8,1.2);fs();ctx.fillStyle=K.brass;ctx.beginPath();ctx.arc(x-f*8.6,by,.9,0,7);ctx.fill();}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};}
