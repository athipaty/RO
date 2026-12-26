"use strict";
// (v2.3.657, owner: "improve all the rest") two groups of icons redrawn; iconfit.js then centres and sizes them like the rest.
// 1. Boots that had no picture of their own (Leather, Trail, Ironshod, Windstep, Lupe-paw, Scarab, Yeti...) were two flat
//    blocks: now one proper boot seen from the side, in the item's colour, with a sole, heel, cuff and laces; tall ones
//    (greaves) get metal plates with rivets and a knee guard instead of laces.
// 2. Recipes were all the same scroll with the item drawn tiny on it: now the item the recipe teaches is drawn big, with a
//    small rolled scroll in the corner, so a recipe is known at a glance. Looks only.
function iconBoot(g,it){const c=it.col||'#8a6a3a',dk=shade(c,-.38),lt=shade(c,.32),OLb='#2a1c14',tall=!!it.tall;
  g.save();g.lineJoin='round';g.lineCap='round';g.strokeStyle=OLb;g.lineWidth=1.5;
  const top=tall?3.5:8.5;
  // shaft and foot in one piece
  g.fillStyle=c;g.beginPath();g.moveTo(9,top);g.lineTo(19.5,top);g.lineTo(19.5,16.5);g.quadraticCurveTo(21,18.6,25,19.4);g.quadraticCurveTo(28.6,20.4,28.4,23.6);
  g.lineTo(28.2,25.2);g.lineTo(7.6,25.2);g.quadraticCurveTo(7.2,20,8.4,16);g.closePath();g.fill();g.stroke();
  // shine down the back of the shaft
  g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(10.6,top+2);g.lineTo(12.4,top+2);g.lineTo(12,20);g.lineTo(10.2,20);g.closePath();g.fill();
  // cuff
  g.fillStyle=lt;g.beginPath();g.roundRect(8,top-1.6,12.6,4,1.6);g.fill();g.stroke();
  // sole and heel
  g.fillStyle=dk;g.beginPath();g.moveTo(7.2,24.6);g.lineTo(28.6,24.6);g.quadraticCurveTo(29,27.6,26.6,27.6);g.lineTo(8.4,27.6);g.quadraticCurveTo(6.8,27.6,7.2,24.6);g.closePath();g.fill();g.stroke();
  g.fillStyle=shade(c,-.55);g.beginPath();g.rect(8.6,27.6,5.4,1.8);g.fill();g.stroke();
  // toe cap
  g.fillStyle=lt;g.beginPath();g.moveTo(23.4,19.2);g.quadraticCurveTo(28.4,20,28.2,24.4);g.lineTo(24,24.4);g.quadraticCurveTo(24.4,21.4,23.4,19.2);g.closePath();g.fill();
  if(tall){ // plates, rivets and a knee guard
    g.fillStyle=lt;for(const y of [top+5.4,top+10.6]){g.beginPath();g.roundRect(8.4,y,11.6,3.2,1.2);g.fill();g.stroke();
      g.fillStyle='#f4ecd8';for(const x of [10.4,18]){g.beginPath();g.arc(x,y+1.6,.8,0,7);g.fill();}g.fillStyle=lt;}
    g.fillStyle=shade(c,.12);g.beginPath();g.moveTo(19.5,top+1.6);g.quadraticCurveTo(24,top+3.4,21.6,top+8);g.lineTo(19.5,top+7);g.closePath();g.fill();g.stroke();}
  else{ // laces up the front
    g.strokeStyle=shade(c,.55);g.lineWidth=1.1;for(let i=0;i<3;i++){const y=top+3.6+i*3;g.beginPath();g.moveTo(16,y);g.lineTo(19.2,y+1.8);g.moveTo(16,y+1.8);g.lineTo(19.2,y);g.stroke();}
    g.strokeStyle=OLb;g.lineWidth=1;g.beginPath();g.moveTo(15.4,top+2.6);g.lineTo(15.4,top+12);g.stroke();}
  g.restore();}
{const prev=drawItemIcon;
  // the boot: only where the plain two-block picture was drawn (shoes.js), every boot with its own art keeps it
  // (v2.3.661) asked the first time a pair of boots is drawn, not for every pair while the game starts (it cost a
  // quarter of a second on a slow phone)
  const SH_BASE=new Map();
  const plainBoot=id=>{if(SH_BASE.has(id))return SH_BASE.get(id);let plain=false;try{if(ITEMS[id]&&ITEMS[id].type==='shoes'){
      const a=document.createElement('canvas');a.width=a.height=64;const b=document.createElement('canvas');b.width=b.height=64;
      const ga=a.getContext('2d'),gb=b.getContext('2d');ga.scale(2,2);gb.scale(2,2);prev(ga,id);
      // the plain picture, drawn as shoes.js draws it
      const it=ITEMS[id];gb.lineJoin='round';gb.lineWidth=1.6;gb.strokeStyle='#2a1c14';const sh=it.tall?13:8,dk=typeof mlShade==='function'?mlShade(it.col,-.3):'#3a2a20';
      for(const [ox,al] of [[-4,.75],[3,1]]){gb.globalAlpha=al;gb.fillStyle=it.col;gb.beginPath();gb.roundRect(10+ox,22-sh,8,sh,2);gb.fill();gb.stroke();gb.beginPath();gb.roundRect(8+ox,19,14,6,3);gb.fill();gb.stroke();gb.fillStyle=dk;gb.fillRect(9+ox,23.5,12,1.6);}
      plain=a.toDataURL()===b.toDataURL();}}catch(e){}
    SH_BASE.set(id,plain);return plain;};
  drawItemIcon=function(g,id){const it=ITEMS[id];
    if(it&&it.type==='shoes'&&!window.ICONPLUS_OFF&&plainBoot(id)){iconBoot(g,it);return;}
    if(it&&it.rcLearn&&ITEMS[it.rcLearn]&&!window.ICONPLUS_OFF){
      g.save();g.translate(1,0);g.scale(.84,.84);drawItemIcon(g,it.rcLearn);g.restore();
      // a small rolled scroll in the corner
      g.save();g.translate(23.4,24.4);g.rotate(-.35);g.lineJoin='round';g.strokeStyle='#2a1c14';g.lineWidth=1.3;
      g.fillStyle='#f2e4bc';g.beginPath();g.roundRect(-6.4,-4.2,12.8,8.4,1.4);g.fill();g.stroke();
      g.fillStyle='#d8c08a';for(const x of [-6.6,6.6]){g.beginPath();g.ellipse(x,0,1.8,4.8,0,0,7);g.fill();g.stroke();}
      g.strokeStyle='#a8884a';g.lineWidth=.9;for(const y of [-1.8,0,1.8]){g.beginPath();g.moveTo(-3.6,y);g.lineTo(3.6,y);g.stroke();}
      g.fillStyle='#c83a2a';g.beginPath();g.arc(0,3.6,1.6,0,7);g.fill();g.restore();return;}
    return prev.apply(this,arguments);};
  for(const id in ITEMS){delete ICON_CACHE[id];delete ICON_CANVAS[id];}}
