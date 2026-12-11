"use strict";
/* ================= the Plaguelord as a Miasma Lord (v2.3.284, user approved) =================
   The Venomancer's master, the Viper Alchemist's (js/venomancerviper.js) single flask grown into a full toxic rig, in deep
   purple with glowing lime and violet: twin glass tanks on a brass frame beside the head on both sides (one lime, one
   violet) joined by a brass pipe arching over the head, bubbles rising inside, a long dark purple coat with glowing lime
   seams and a ragged hem, a belt of four glowing vials, long dark gloves with a glowing lime seam, soft green mist round
   the feet. The master's toxic bubbles stay. The dark green look (js/outfits_masters2.js, the user's v1.70.2 swap) stays
   in OUTFITS.shade as plaguelord_v1. */
(function(){
if(typeof OUTFITS==='undefined'||!OUTFITS.shade||typeof outfitPart!=='function')return;
if(OUTFITS.shade.plaguelord)OUTFITS.shade.plaguelord_v1=OUTFITS.shade.plaguelord;
const K={fam:'plag2',body:'#2e1a40',sleeve:'#2e1a40',coat:'#2e1a40',coat2:'#1e1030',lime:'#b8ff3a',lime2:'#6ac82a',violet:'#c86aff',brass:'#c8a050',brass2:'#8a6a2a',glass:'#d8eef4',handc:'#16121c',belt:'#1a1020',pant:'#1e1428',boot:'#120c18',tall:1};
OUTFITS.shade.plaguelord=K;
const plGl=(fn,b=8,c)=>{ctx.save();ctx.shadowColor=c||K.lime;ctx.shadowBlur=b*(.7+.3*Math.sin(now*2.8));try{fn();}finally{ctx.restore();}};
const plTank=(tx,ty,liq,ph)=>{ctx.fillStyle=K.glass;ctx.strokeStyle='#14101a';ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(tx-3.4,ty-8,6.8,13,3);ctx.fill();ctx.stroke();
  plGl(()=>{ctx.fillStyle=liq;ctx.beginPath();ctx.roundRect(tx-2.8,ty-4+Math.sin(now*2.4+ph)*.5,5.6,8.4,2.4);ctx.fill();},8,liq);
  ctx.fillStyle='#ffffff';for(let i=0;i<2;i++){const t=(now*.7+i*.5+ph)%1;ctx.globalAlpha=1-t;ctx.beginPath();ctx.arc(tx-1+i*2,ty+3-t*7,.6,0,7);ctx.fill();}ctx.globalAlpha=1;
  ctx.fillStyle=K.brass;ctx.strokeStyle='#14101a';ctx.lineWidth=.9;ctx.beginPath();ctx.roundRect(tx-3.8,ty-9.6,7.6,2.4,.8);ctx.fill();ctx.stroke();ctx.beginPath();ctx.roundRect(tx-3.8,ty+4.2,7.6,2,.8);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(tx-2.4,ty-6,.9,7);};
const _op=outfitPart;outfitPart=function(K,part,v){if(!K||K.fam!=='plag2')return _op.apply(this,arguments);
 const {x,y,by,f,bk,sway,OL,fs}=v;ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 try{
  if(part==='back'){
    // twin glass tanks on a brass frame, one lime and one violet, rising beside the head on both sides, joined by a pipe
    ctx.strokeStyle=OL;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x-14,by-21);ctx.quadraticCurveTo(x,by-28,x+14,by-21);ctx.stroke();ctx.strokeStyle=K.brass;ctx.lineWidth=1.4;ctx.stroke();
    ctx.fillStyle=K.brass2;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-12,by-12,24,3,1);fs();
    plTank(x-14,by-15,K.lime,0);plTank(x+14,by-15,K.violet,.5);
    // a long purple coat behind, ragged hem
    const w=Math.sin(now*2)*.8;ctx.fillStyle=K.coat2;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x-8.6,by-13);ctx.lineTo(x+8.6,by-13);ctx.quadraticCurveTo(x+10.6-f*2,by-3,x+10-f*3+sway+w,y);
    for(let i=1;i<=5;i++){const t=i/5;ctx.lineTo(x+10-20*t-f*3+sway+w,i%2?y-3:y+.4);}ctx.quadraticCurveTo(x-10.6-f*2,by-3,x-8.6,by-13);ctx.closePath();fs();}
  else if(part==='leg'){const {fx,fy}=v;ctx.fillStyle=K.lime2;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.roundRect(fx-3,fy-4.6,6,1.2,.5);fs();}
  else if(part==='arm'){const {sx,sy,hx,hy2}=v,ang=Math.atan2(hy2-sy,hx-sx),L=Math.hypot(hx-sx,hy2-sy);
    // long dark gloves with glowing lime seams
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);ctx.fillStyle=K.handc;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(L*.46,-3.6,L*.44,7.2,1.4);fs();
    plGl(()=>{ctx.strokeStyle=K.lime;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(L*.5,0);ctx.lineTo(L*.88,0);ctx.stroke();},5);ctx.restore();}
  else if(part==='torso'){
    if(!bk){
      // the coat's open front with glowing lime seams
      for(const s of [-1,1]){ctx.fillStyle=K.coat;ctx.strokeStyle=OL;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(x+s*2.4,by-12.8);ctx.lineTo(x+s*7.6,by-13.6);ctx.lineTo(x+s*8.6+sway*.2,by+7.6);ctx.lineTo(x+s*3.2+sway*.2,by+7.6);ctx.lineTo(x+s*3,by-1);ctx.closePath();fs();
        plGl(()=>{ctx.strokeStyle=K.lime;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x+s*2.8,by-12);ctx.lineTo(x+s*3.4,by-1);ctx.lineTo(x+s*3.6+sway*.2,by+7);ctx.stroke();},5);}}
    // a belt with a row of glowing vials, lime and violet
    ctx.fillStyle=K.belt;ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x-8,by-3,16,2.8,1);fs();
    if(!bk)[K.lime,K.violet,K.lime,K.violet].forEach((c,i)=>{const vx=x-4.2+i*2.8,vy=by+1;ctx.fillStyle=K.glass;ctx.strokeStyle=OL;ctx.lineWidth=.6;ctx.beginPath();ctx.roundRect(vx-1,vy-2.6,2,3.4,.8);fs();plGl(()=>{ctx.fillStyle=c;ctx.fillRect(vx-.7,vy-1,1.4,1.6);},4,c);ctx.fillStyle=K.brass;ctx.fillRect(vx-.7,vy-3.2,1.4,.7);});
    // green miasma curling round the feet
    ctx.globalAlpha=.35;ctx.fillStyle=K.lime2;for(let i=0;i<4;i++){const t=now*.6+i*1.6,px=x+Math.sin(t)*9,py=y-1+Math.cos(t*1.3)*1;ctx.beginPath();ctx.ellipse(px,py,3.6,1.6,0,0,7);ctx.fill();}ctx.globalAlpha=1;}
 }catch(e){}finally{ctx.restore();ctx.lineWidth=1.5;ctx.strokeStyle=OL;}};
})();
