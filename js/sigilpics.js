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
  // (v2.3.73) a 260px scratch at 1x (was 520px at 2x: 4x the pixels to scan) and a 32-bit scan of the alpha: ~5x faster
  try{const S=260,sc=document.createElement('canvas');sc.width=sc.height=S;const s2=sc.getContext('2d',{willReadFrequently:true});s2.translate(S/2,S*.68);
    const prev=ctx;ctx=s2;try{drawMob({d,x:0,y:0,face:1,ph:0,hp:d.hp,dead:false,hitF:-9,lunge:0,kbT:0,state:'idle',moving:false,slowUntil:0});}finally{ctx=prev;}
    const px=new Uint32Array(s2.getImageData(0,0,S,S).data.buffer),A=0x0b000000;let x0=S,y0=-1,x1=-1,y1=-1;
    for(let y=0;y<S;y++){const r=y*S;let any=false;for(let x=0;x<S;x++)if((px[r+x]>>>0)>=A){any=true;if(x<x0)x0=x;break;}
      if(any){if(y0<0)y0=y;y1=y;for(let x=S-1;x>x1;x--)if((px[r+x]>>>0)>=A){x1=x;break;}}}
    if(y0<0||x1<0)return null; // nothing drawn (the game still starting): try again later, never keep a blank picture
    const bw=x1-x0+1,bh=y1-y0+1,k=Math.min(128/bw,128/bh,4.4),g=out.getContext('2d');g.imageSmoothingQuality='high';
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

/* (v2.3.73, user request: "Storage is kind of loading when I open it") every item picture is made the first time it is
   shown (drawn, then turned into an image), about 10ms each, so a full Storage took over a second to open the first
   time. Now the pictures of everything you own (bag, storage, pushcart, gear and the sigils in it) are made ahead, a few
   at a time in idle moments while you play, and are ready when a window opens. */
function iconWarmList(){const out=new Set();if(typeof P==='undefined'||!P)return [];
  const add=e=>{if(!e)return;if(e.id&&ITEMS[e.id])out.add(e.id);if(Array.isArray(e.s))for(const k of e.s)if(k&&ITEMS[k])out.add(k);};
  for(const arr of [P.inv,P.storage,P.cart])if(Array.isArray(arr))arr.forEach(add);
  if(P.eq)for(const k in P.eq)add(P.eq[k]);
  return [...out].filter(id=>!ICON_CACHE[id]);}
const IW={q:[],busy:new Set()};
// drawing is quick; the slow part, turning the drawing into an image, is done by the browser in the background (toBlob)
function iconWarmOne(id){if(ICON_CACHE[id]||IW.busy.has(id))return;const c=itemIconCanvas(id);
  if(!c.toBlob){itemIconURL(id);return;}IW.busy.add(id);
  c.toBlob(b=>{IW.busy.delete(id);if(b&&!ICON_CACHE[id])ICON_CACHE[id]=URL.createObjectURL(b);if(IW.q.length)iconWarmLater();},'image/png');}
function iconWarmStep(dl){const end=performance.now()+Math.max(4,Math.min(10,dl&&dl.timeRemaining?dl.timeRemaining():10));let n=0;
  while(IW.q.length&&IW.busy.size<12&&(n<2||performance.now()<end)){const id=IW.q.shift();n++;try{iconWarmOne(id);}catch(e){}}
  if(IW.q.length&&IW.busy.size<12)iconWarmLater();}
function iconWarmLater(){if(IW.t)return;IW.t=1;const go=dl=>{IW.t=0;iconWarmStep(dl);};
  if(typeof requestIdleCallback==='function')requestIdleCallback(go,{timeout:150});else setTimeout(()=>go(null),40);}
// look for new things every few seconds (a new drop, storage arriving from the cloud); nothing to do costs almost nothing
setInterval(()=>{if(IW.q.length||typeof running==='undefined'||!running||document.hidden)return;const l=iconWarmList();if(l.length){IW.q=l;iconWarmLater();}},3000);
