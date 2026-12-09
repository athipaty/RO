"use strict";
/* ================= reading pixels without freezing the game (v2.3.147, user request: desktop lag) =================
   A few checks read pixels back from pictures the graphics card holds: "was the ground picture wiped?", "was this
   building picture wiped?", "what colour is this region's ground?". Reading a pixel straight away makes the game wait
   until the graphics card has finished ALL its queued drawing. Right after a region change that queue is long, so each
   read froze the game for 0.3-1.5 s (measured on a Ryzen laptop: 1.7 s of freezes entering Hearthvale).
   pixRead hands the read to a small background worker instead: the game asks for a copy of the few pixels it needs
   (the browser makes it in the background), the worker reads them, and the answer comes back a frame or two later.
   The game itself waits about 0.1 ms. Browsers without OffscreenCanvas (old iPhones) read straight away as before.
   pixRead([{src, x, y, w=1, h=1, ow=w, oh=h}]) -> Promise of one Uint8ClampedArray (RGBA, ow x oh) per request.
   window.__pixOff = 1 before the game loads: the old direct reads (tests, comparisons). */
const PIX={w:null,ok:null,id:0,wait:new Map(),reads:0,syncReads:0};
function pixWorker(){if(window.__pixOff||PIX.ok===false)return null;if(PIX.w)return PIX.w;
  try{if(typeof OffscreenCanvas==='undefined'||typeof createImageBitmap!=='function'||typeof Worker==='undefined')throw new Error('no');
    const src='onmessage=e=>{const out=[];let err=null;try{for(const b of e.data.bms){const o=new OffscreenCanvas(b.width,b.height),x=o.getContext("2d",{willReadFrequently:true});'+
      'x.drawImage(b,0,0);out.push(x.getImageData(0,0,b.width,b.height).data);b.close();}}catch(er){err=String(er);}postMessage({id:e.data.id,out,err},out.map(d=>d.buffer));};';
    const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
    w.onmessage=e=>{const r=PIX.wait.get(e.data.id);if(!r)return;PIX.wait.delete(e.data.id);if(e.data.err)r.no(new Error(e.data.err));else r.ok(e.data.out);};
    w.onerror=()=>{PIX.ok=false;PIX.w=null;for(const r of PIX.wait.values())r.no(new Error('pixel worker'));PIX.wait.clear();};
    PIX.w=w;PIX.ok=true;return w;}catch(e){PIX.ok=false;return null;}}
// the old way: read straight away (the game waits for the graphics card)
function pixSync(q){const w=q.w||1,h=q.h||1,ow=q.ow||w,oh=q.oh||h,c=document.createElement('canvas');c.width=ow;c.height=oh;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(q.src,q.x,q.y,w,h,0,0,ow,oh);PIX.syncReads++;return g.getImageData(0,0,ow,oh).data;}
function pixRead(list){PIX.reads++;const w=pixWorker(),sync=()=>list.map(pixSync);
  if(!w)return Promise.resolve().then(sync);
  let bms;try{ // the copies are taken now, so a picture wiped a moment later does not change the answer
    // the pixels wanted are first copied by the graphics card into a small ordinary canvas (cut out, and shrunk if asked):
    // asking createImageBitmap for a piece of a big picture made the browser copy the WHOLE picture first, which froze
    // the first half second in a new region (and shrinking a big picture there froze ~1.5 s)
    bms=list.map(q=>{const qw=q.w||1,qh=q.h||1,ow=q.ow||qw,oh=q.oh||qh;
      const s=document.createElement('canvas');s.width=ow;s.height=oh;s.getContext('2d').drawImage(q.src,q.x,q.y,qw,qh,0,0,ow,oh);return createImageBitmap(s);});}
  catch(e){return Promise.resolve().then(sync);}
  return Promise.all(bms).then(b=>new Promise((ok,no)=>{const id=++PIX.id;PIX.wait.set(id,{ok,no});w.postMessage({id,bms:b},b);}))
    .catch(()=>sync());}
// start the worker on the title screen, where nobody notices: its first read (the worker and its graphics connection
// starting up) froze the first half second after entering a region
{const warm=()=>{try{const c=document.createElement('canvas');c.width=c.height=1;c.getContext('2d').fillRect(0,0,1,1);pixRead([{src:c,x:0,y:0}]).catch(()=>{});}catch(e){}};
  if(typeof requestIdleCallback==='function')requestIdleCallback(warm,{timeout:1500});else setTimeout(warm,500);}
