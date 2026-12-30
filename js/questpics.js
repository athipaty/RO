"use strict";
/* ================= pictures in quests =================
   Every quest objective shows what to look for: the monster to defeat, the item to bring (and the monsters
   that drop it), and the face of the person to talk to. Used in the quest window, the quest log (J) and the
   pinned tracker in the status box. Pictures are drawn once and cached. */
const QPIC={};
function picCanvas(key,draw,w=44,h=44){if(QPIC[key])return QPIC[key];const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const g=c.getContext('2d',{willReadFrequently:true});g.scale(2,2);
  const main=ctx;let ok=true;ctx=g;try{ok=draw(g)!==false;}catch(e){}finally{ctx=main;}const u=ok?picURL(c):'';if(!u){c.width=c.height=0;return '';}return QPIC[key]=u;}
/* (v2.3.763, owner picture: no monsters on a Waystation card) the drawing can be fine and still come out empty when it is turned into a
   picture: the phone had no room for it, or its graphics restarted and wiped the drawing. '' then, so nobody keeps an empty one. */
// (v2.3.815) looked at directly, and saved the quick way (iconPNG, js/icons.js): was turned into text twice
function picURL(c){try{const a=new Uint32Array(c.getContext('2d').getImageData(0,0,c.width,c.height).data.buffer);let full=false;for(let i=0;i<a.length;i++)if(a[i]>>>24){full=true;break;}return full?iconPNG(c):'';}catch(e){return '';}}
// a monster picture the phone could not open: forget it, show the paw print, and the timer below draws it again
document.addEventListener('error',ev=>{const im=ev.target;if(!im||im.tagName!=='IMG'||!/^(blob|data):/.test(im.src))return;const s=im.src;
  let id=typeof SIGURL!=='undefined'?Object.keys(SIGURL).find(k=>SIGURL[k]===s):null;if(id)delete SIGURL[id];else{const k=Object.keys(QPIC).find(k=>k.startsWith('m:')&&QPIC[k]===s);if(!k)return;id=k.slice(2);delete QPIC[k];}
  im.src=mobWait(id);},true);
// v1.36.4: the monster is drawn big on a scratch canvas first, its real outline is measured, and the whole of it is then
// fitted in the middle of the picture with a little room around it, so no monster is cut off at any side
/* (v2.3.713, player picture: some quest cards had an empty picture) a phone short of picture memory hands back an empty drawing.
   It was kept for good. Now an empty one is never kept: a paw print stands in, and the monster is tried again until it is there. */
const MOBW={n:new Map(),art:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cg fill='%23c89a5a' fill-opacity='.7'%3E%3Cellipse cx='22' cy='28' rx='9' ry='7.5'/%3E%3Cellipse cx='10.5' cy='20' rx='3.6' ry='4.8'/%3E%3Cellipse cx='17.5' cy='13' rx='3.6' ry='5'/%3E%3Cellipse cx='26.5' cy='13' rx='3.6' ry='5'/%3E%3Cellipse cx='33.5' cy='20' rx='3.6' ry='4.8'/%3E%3C/g%3E%3C/svg%3E"};
const mobWait=id=>MOBW.art+'#mobw:'+id;
// one monster at a time, only while its card is on the page; slower after the first tries
setInterval(()=>{if(document.hidden)return;const im=document.querySelector('img[src*="#mobw:"]');if(!im)return;
  const seen=new Set();for(const e of document.querySelectorAll('img[src*="#mobw:"]')){const id=e.src.split('#mobw:')[1];if(seen.has(id))continue;seen.add(id);
    const w=MOBW.n.get(id)||{n:0,at:0};MOBW.n.set(id,w);if(performance.now()<w.at)continue;w.n++;w.at=performance.now()+(w.n<8?500:5000);
    const u=typeof mobStickerURL==='function'?mobStickerURL(id):mobPicURL(id);if(!u||u.includes('#'))return;
    MOBW.n.delete(id);for(const x of document.querySelectorAll('img[src*="#mobw:"]'))if(x.src.endsWith('#mobw:'+id))x.src=u;return;}},350);
function mobPicURL(id){const d=MOBS[id];if(!d)return '';
  return picCanvas('m:'+id,g=>{const S=520,sc=document.createElement('canvas');sc.width=sc.height=S;const s2=sc.getContext('2d',{willReadFrequently:true});
    const zk=typeof BOSS3D!=='undefined'&&BOSS3D[id]&&BOSS3D[id].own?1.3:2; // the newly drawn bosses are taller and wider: leave room for wings and crowns
    s2.translate(S/2,S*(zk<2?.8:.68));s2.scale(zk,zk);const prev=ctx;ctx=s2;
    try{drawMob({d,x:0,y:0,face:1,ph:0,hp:d.hp,dead:false,hitF:-9,lunge:0,kbT:0,state:'idle',moving:false,slowUntil:0});}finally{ctx=prev;}
    const px=new Uint32Array(s2.getImageData(0,0,S,S).data.buffer);let x0=S,y0=S,x1=-1,y1=-1;
    for(let y=0,r=0;y<S;y++,r+=S){let l=-1;for(let x=0;x<S;x++)if((px[r+x]>>>24)>10){l=x;break;}if(l<0)continue;if(l<x0)x0=l;if(y<y0)y0=y;y1=y;for(let x=S-1;x>x1;x--)if((px[r+x]>>>24)>10){x1=x;break;}}
    if(x1<0){sc.width=sc.height=0;return false;}const bw=x1-x0+1,bh=y1-y0+1,out=g.canvas.width,pad=out*.07,k=Math.min((out-pad*2)/bw,(out-pad*2)/bh,1.6);
    g.setTransform(1,0,0,1,0,0);g.imageSmoothingQuality='high';g.drawImage(sc,x0,y0,bw,bh,(out-bw*k)/2,(out-bh*k)/2,bw*k,bh*k);sc.width=sc.height=0;
    const z=g.getImageData(0,0,out,out).data;for(let i=3;i<z.length;i+=16)if(z[i]>10)return;return false;})||mobWait(id);}
function npcPicURL(key){
  let n=QNPC[key]?{name:QNPC[key].name,col:QNPC[key].col,hair:QNPC[key].hair}:null;
  if(!n)for(const z of ['town','capital']){const Zc=typeof getZone==='function'?getZone(z):null;const f=Zc&&Zc.npcs.find(x=>NPC_KEY[x.name]===key);if(f){n=f;break;}}
  if(!n)return '';
  // just the head and shoulders
  return picCanvas('n:'+key,()=>{ctx.translate(22,52);ctx.scale(1.25,1.25);ctx.translate(-22,-52);drawHuman(22,62,n.col,n.hair,1,0,{look:{...lookFor(n.name),hair:n.hair}});});}
const qimg=(src,alt)=>src?`<img class="qpic" src="${src}" alt="${esc(alt||'')}" title="${esc(alt||'')}">`:'';
// monsters that drop an item (normal monsters first; at most two)
const dropSources=id=>Object.values(MOBS).filter(m=>(m.drops||[]).some(([d])=>d===id)).sort((a,b)=>(a.boss?1:0)-(b.boss?1:0)||a.lv-b.lv).slice(0,2);
function npcLine(key,verb){return `<span class="qo">${qimg(npcPicURL(key),npcName(key))}${verb} ${esc(npcName(key))}</span>`;}
// a whole objective line: check mark, picture, text, and where an item comes from
function objLineHTML(id,o,on){const mark=on?(objHave(id,o)>=objNeed(o)?'✓':'·'):'·';
  const text=on?objText(id,o):o.kill?`Defeat ${o.n} ${MOBS[o.kill].name}`:o.item?`Bring ${o.n} ${ITEMS[o.item].name}`:`Reach ${ZONES[o.visit].name}`;
  const pic=o.kill?qimg(mobPicURL(o.kill),MOBS[o.kill].name):o.item?`<span class="qtap" data-item="${o.item}" tabindex="0">${qimg(itemIconURL(o.item),ITEMS[o.item].name)}</span>`:'';
  const src=o.item?dropSources(o.item):[];
  return `<span class="qo"><span class="qm">${mark}</span>${pic}<span class="qot">${esc(text)}${src.length?` <span class="qfrom">· ${typeof LANG!=='undefined'&&LANG==='th'?'จาก':'from'} ${src.map(m=>qimg(mobPicURL(m.id),m.name)+esc(m.name)).join(', ')}</span>`:''}</span></span>`;}
