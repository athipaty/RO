"use strict";
/* ================= sigils show their monster (v2.3.71, user request) =================
   "instead of showing the static image, show the monster image: it makes it easier for the player".
   Every monster sigil (and its Radiant version) is drawn as the monster that drops it, everywhere an item picture is shown: bag, shop, storage, the sigil slots under gear, loot on the ground.
   Sigils that no monster drops (the element sigils) keep their old picture. */
// the monster a sigil comes from, or null
function sigilMob(id){const it=ITEMS[id];if(!it||it.type!=='sigil')return null;
  const base=it.base||id;const m=String(base).replace(/_sig$/,'');return base!==m&&MOBS[m]?m:null;}
// the monster drawn big once, its real outline measured, then fitted into a square (cached)
/* (v2.3.665, owner: "why the black background? it is hard to see; make it bigger") no dark card any more: the monster itself
   fills the picture, cut out like a sticker with a pale edge and a thin brown line, so it reads on parchment and on dark
   windows alike. Its shadow on the ground is left out (it was measured too and made the monster smaller), and it is drawn
   a second time at its final size, so small monsters are sharp instead of blown up. */
const SIGMOB={},SIGPX=144;
function sigilMobRaw(d,c2,k,px,py){const prev=ctx,sh=shadow;c2.setTransform(k,0,0,k,px,py);ctx=c2;shadow=function(){};
  try{drawMob({d,x:0,y:0,face:1,ph:0,hp:d.hp,dead:false,hitF:-9,lunge:0,kbT:0,state:'idle',moving:false,slowUntil:0});}finally{ctx=prev;shadow=sh;c2.setTransform(1,0,0,1,0,0);}}
function sigilMobCanvas(mid){if(SIGMOB[mid])return SIGMOB[mid];const d=MOBS[mid],N=SIGPX,out=document.createElement('canvas');out.width=out.height=N;
  // (v2.3.73) a 260px scratch at 1x (was 520px at 2x: 4x the pixels to scan) and a 32-bit scan of the alpha: ~5x faster
  try{const S=260,sc=document.createElement('canvas');sc.width=sc.height=S;const s2=sc.getContext('2d',{willReadFrequently:true});sigilMobRaw(d,s2,1,S/2,S*.68);
    const px=new Uint32Array(s2.getImageData(0,0,S,S).data.buffer);let x0=S,y0=-1,x1=-1,y1=-1;
    for(let y=0;y<S;y++){const r=y*S;let any=false;for(let x=0;x<S;x++)if((px[r+x]>>>24)>=125){any=true;if(x<x0)x0=x;break;} // faint glows and shadows do not count
      if(any){if(y0<0)y0=y;y1=y;for(let x=S-1;x>x1;x--)if((px[r+x]>>>24)>=125){x1=x;break;}}}
    if(y0<0||x1<0){sc.width=sc.height=0;return null;} // nothing drawn (the game still starting): try again later, never keep a blank picture
    const M=8,bw=x1-x0+1,bh=y1-y0+1,k=Math.min((N-M*2)/bw,(N-M*2)/bh,6),pic=document.createElement('canvas');pic.width=pic.height=N;
    sigilMobRaw(d,pic.getContext('2d',{willReadFrequently:true}),k,N/2-((x0+x1+1)/2-S/2)*k,N/2-((y0+y1+1)/2-S*.68)*k);
    // faint things (shadows on the ground, glows, puffs of smoke) are cleaned away, or the pale edge would turn them into a grey plate
    {const h=pic.getContext('2d'),im=h.getImageData(0,0,N,N),q=im.data;for(let i=3;i<q.length;i+=4){const a=q[i];if(a<150)q[i]=a<=105?0:(a-105)*150/45;}h.putImageData(im,0,0);}
    const edge=(col,r)=>{const e=document.createElement('canvas');e.width=e.height=N;const g=e.getContext('2d');for(let i=0;i<16;i++)g.drawImage(pic,Math.cos(i*Math.PI/8)*r,Math.sin(i*Math.PI/8)*r);
      g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,N,N);return e;};
    const g=out.getContext('2d',{willReadFrequently:true});for(const [col,r] of [['#4a2c12',6],['#fffaf0',4]]){const e=edge(col,r);g.drawImage(e,0,0);e.width=e.height=0;}g.drawImage(pic,0,0); // (v2.3.713) freed at once: each picture left two behind
    // (v2.3.690, player picture) a phone short of picture memory can hand back an empty drawing: never keep it, try again next time
    const z=new Uint32Array(g.getImageData(0,0,N,N).data.buffer);let full=false;for(let i=0;i<z.length;i+=3)if(z[i]>>>24){full=true;break;}
    sc.width=sc.height=pic.width=pic.height=0;if(!full)return null;}catch(e){return null;}
  return SIGMOB[mid]=out;}
// the same picture on its own, for the place cards of the Waystation and the world map (v2.3.685, user request)
const SIGURL={};
function mobStickerURL(mid){if(SIGURL[mid])return SIGURL[mid];
  for(let i=0;i<2;i++){const c=sigilMobCanvas(mid);if(!c)break;const u=picURL(c);if(u)return SIGURL[mid]=u;delete SIGMOB[mid];} // (v2.3.763) wiped or no room: draw it again, never keep an empty one
  return typeof mobPicURL==='function'?mobPicURL(mid):'';}
// the picture, in the 32x32 icon space: the monster, and a small gold mark in the corner; a Radiant one stands in golden rays
function drawSigilCard(g,id,mid){const it=ITEMS[id],rad=!!it.radiant,pic=sigilMobCanvas(mid);if(!pic)return false;g.save();
  if(rad){const l=g.createRadialGradient(16,16,2,16,16,16);l.addColorStop(0,'#fff3b0');l.addColorStop(.55,'rgba(255,205,70,.95)');l.addColorStop(1,'rgba(255,170,30,0)');g.fillStyle=l;
    g.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?11:16;g.lineTo(16+Math.cos(a)*r,16+Math.sin(a)*r);}g.closePath();g.fill();}
  g.imageSmoothingQuality='high';const z=rad?29:32;g.drawImage(pic,(32-z)/2,(32-z)/2,z,z);
  // the sigil mark in the corner, so it still reads as a sigil
  const star=(r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(27,27-r);g.quadraticCurveTo(27,27,27+r,27);g.quadraticCurveTo(27,27,27,27+r);g.quadraticCurveTo(27,27,27-r,27);g.quadraticCurveTo(27,27,27,27-r);g.fill();};
  g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#4a2c12';star(4.4,'#4a2c12');g.stroke();star(4.4,rad?'#fff2b0':'#ffc93c');g.restore();return true;}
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
  // (v2.3.813) in town also what its shops sell, and what the brewing table shows, after your own things: they open with their pictures ready
  try{if(typeof zoneId!=='undefined'&&(zoneId==='town'||zoneId==='capital'))for(const l of [SHOP,typeof ROYAL_SHOP!=='undefined'&&zoneId==='capital'?ROYAL_SHOP:[]])for(const id of l)if(ITEMS[id])out.add(id);
    if(zoneId==='town'&&typeof BREWS!=='undefined')for(const b of BREWS){if(ITEMS[b[0]])out.add(b[0]);for(const id in b[2]||{})if(ITEMS[id])out.add(id);}}catch(e){}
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
