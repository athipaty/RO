"use strict";
/* ================= head gear fits the outfit (v2.3.344, user request: "some head gear block the outfit") =================
   Worn on a hero, a few hats covered the job outfit: a veil over the face and chest, a hood down to the shoulders, wide
   brims over the pauldrons, and tall pieces towering over everything. On the hero only (the item picture in the bag
   and shop is unchanged) each of those is now fitted:
     cut  - nothing of it is drawn lower than this many px below the top of the head (the veil, the hood's sides)
     w, h - narrower / shorter, scaled about the top of the head so it still sits where it did */
const HAT_FIT={
  regentcrown:{cut:-4},           // the veil stops at the brow
  silkhood:{cut:3,w:.92},         // the hood's sides stop at the cheeks
  strawhat:{w:.82},scarecrowhat:{w:.8,h:.88},foremanhelm:{w:.82},gloomhat:{w:.84},   // wide brims
  reedcrown:{h:.72},antlercrown:{h:.74,w:.86},lanternhat:{h:.75},tempestplume:{h:.76},eagleplume:{h:.78,w:.88},hollowcrown:{h:.8},imphorns:{h:.8},  // tall pieces
  tyranthelm:{w:.9,h:.88},
};
let HAT_FIT_ON=0;
if(typeof hero2Hat==='function'){const _hh=hero2Hat;hero2Hat=function(){HAT_FIT_ON=1;try{return _hh.apply(this,arguments);}finally{HAT_FIT_ON=0;}};}
if(typeof drawHat==='function'){const _dh=drawHat;drawHat=function(id,x,hy,f){const F=HAT_FIT_ON&&HAT_FIT[id];if(!F)return _dh.apply(this,arguments);
  ctx.save();try{if(F.cut!=null){ctx.beginPath();ctx.rect(x-80,hy-120,160,120+F.cut);ctx.clip();}
    ctx.translate(x,hy);ctx.scale(F.w||1,F.h||1);ctx.translate(-x,-hy);return _dh.apply(this,arguments);}finally{ctx.restore();}};}
