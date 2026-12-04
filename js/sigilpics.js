"use strict";
/* ================= sigils show their monster (v2.3.71, user request) =================
   "instead of showing the static image, show the monster image: it makes it easier for the player".
   Every monster sigil (and its Radiant version) is drawn as a small gold-framed card with the monster that drops it
   inside, everywhere an item picture is shown: bag, shop, storage, the sigil slots under gear, loot on the ground.
   Sigils that no monster drops (the element sigils) keep their old picture. */
// the monster a sigil comes from, or null
function sigilMob(id){const it=ITEMS[id];if(!it||it.type!=='sigil')return null;
  const base=it.base||id;const m=String(base).replace(/_sig$/,'');return base!==m&&MOBS[m]?m:null;}
// the monster drawn big once, its real outline measured, then fitted into a 128px square (cached)
const SIGMOB={};
function sigilMobCanvas(mid){if(SIGMOB[mid])return SIGMOB[mid];const d=MOBS[mid],out=document.createElement('canvas');out.width=out.height=128;
  try{const S=520,sc=document.createElement('canvas');sc.width=sc.height=S;const s2=sc.getContext('2d');s2.translate(S/2,S*.68);s2.scale(2,2);
    const prev=ctx;ctx=s2;try{drawMob({d,x:0,y:0,face:1,ph:0,hp:d.hp,dead:false,hitF:-9,lunge:0,kbT:0,state:'idle',moving:false,slowUntil:0});}finally{ctx=prev;}
    const px=s2.getImageData(0,0,S,S).data;let x0=S,y0=S,x1=-1,y1=-1;
    for(let y=0;y<S;y++)for(let x=0;x<S;x++)if(px[(y*S+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
    if(x1<0)return null; // nothing drawn (the game still starting): try again later, never keep a blank picture
    const bw=x1-x0+1,bh=y1-y0+1,k=Math.min(128/bw,128/bh,2.2),g=out.getContext('2d');g.imageSmoothingQuality='high';
    g.drawImage(sc,x0,y0,bw,bh,(128-bw*k)/2,(128-bh*k)/2,bw*k,bh*k);}catch(e){return null;}
  return SIGMOB[mid]=out;}
// the card, in the 32x32 icon space
function drawSigilCard(g,id,mid){const it=ITEMS[id],rad=!!it.radiant,pic=sigilMobCanvas(mid);if(!pic)return false;
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
  const bg=g.createLinearGradient(0,1,0,31);bg.addColorStop(0,rad?'#4a3a10':'#2a2f3c');bg.addColorStop(1,rad?'#2a1e06':'#161a22');
  g.save();if(rad){g.shadowColor='rgba(255,226,122,.8)';g.shadowBlur=4;}rr(2,1,28,30,4);g.fillStyle=bg;g.fill();g.restore();
  g.save();rr(2,1,28,30,4);g.clip();g.drawImage(pic,4,3,24,24);g.restore();
  rr(2,1,28,30,4);g.lineWidth=rad?2:1.5;g.strokeStyle=rad?'#ffe27a':'#d8b04a';g.stroke();
  // the sigil mark in the corner, so it still reads as a sigil
  g.fillStyle=rad?'#fff2b0':'#ffcf5a';g.font='bold 9px sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=2;g.strokeText('✦',25.5,26.5);g.fillText('✦',25.5,26.5);return true;}
{const _diSP=drawItemIcon;drawItemIcon=function(g,id){const mid=sigilMob(id);if(!mid)return _diSP.apply(this,arguments);
  let ok=false;try{ok=drawSigilCard(g,id,mid);}catch(e){}
  if(!ok){_diSP.apply(this,arguments);const n=(SIG_TRIES.get(id)||0)+1;SIG_TRIES.set(id,n);if(n<=5)SIG_RETRY.add(id);}};} // at most 5 tries
// sigils first drawn before their monster could be: the old picture now, the monster a moment later
const SIG_RETRY=new Set(),SIG_TRIES=new Map();
setInterval(()=>{if(!SIG_RETRY.size)return;const ids=[...SIG_RETRY];SIG_RETRY.clear();
  for(const id of ids){delete ICON_CANVAS[id];delete ICON_CACHE[id];}
  if(typeof refreshPanel==='function')try{refreshPanel();}catch(e){}},1500);
// pictures made before this file loaded are made again
for(const id in ICON_CANVAS)if(sigilMob(id)){delete ICON_CANVAS[id];delete ICON_CACHE[id];}
