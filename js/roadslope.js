"use strict";
/* ================= roads that follow the land (v2.3.363, user request: "the road that cuts through the high ground
   still looks straight; make it slope a little so it looks real") =================
   Since v2.0.22 a hill sank all the way to nothing on a road (and within 3 tiles of it), so the road stayed dead flat and
   the hill looked sliced away beside it. Now a road keeps 45% of the hill's height and the land around it blends in
   from there, so the road rises gently over a hill's shoulder and comes down again, and the slope beside it is softer.
   Heights are per tile corner and corners are shared, so a sloping road is walked like any ground.
   One safeguard: a hill with a bank (a steep earth edge nobody climbs) could put a step across the road where the bank
   cuts it. So each hill is first laid with the rising road and every road tile is checked; if any step on or off the road
   that was walkable before would no longer be, that hill is laid again the old way (flat road) instead.
   Only how the land looks and where your own hero can step: the server does not use heights. */
const LV_ROAD_RISE=.45;
let lvRise=0;
if(typeof lvRoadKeep==='function'){lvRoadKeep=function(z,L,cx,cy){const d=lvRoadDist(z,L),W=z.w,H=z.h;let m=255;
  for(const [x,y] of [[cx-1,cy-1],[cx,cy-1],[cx-1,cy],[cx,cy]])if(x>=0&&y>=0&&x<W&&y<H)m=Math.min(m,d[y*W+x]);
  if(m>=LV_ROAD_FADE+1)return 1;const u=m/(LV_ROAD_FADE+1),s=u*u*(3-2*u);return lvRise+(1-lvRise)*s;};}
// every step on, off and along a road near the hill that worked before must still work
function lvRoadOk(z,L,before,x0,y0,x1,y1){const W=z.w,H=z.h,cur=L.hc;
  const step=(hc,a,b,dx,dy)=>{const s=L.hc;L.hc=hc;const r=lvStep(L,a,b,dx,dy);L.hc=s;return r;};
  for(let y=Math.max(0,y0-1);y<=Math.min(H-1,y1+1);y++)for(let x=Math.max(0,x0-1);x<=Math.min(W-1,x1+1);x++){const a=y*W+x;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const b=ny*W+nx;
      if(z.t[a]!==1&&z.t[a]!==6&&z.t[b]!==1&&z.t[b]!==6)continue; // only steps that touch a road
      if(step(before,a,b,dx,dy)&&!step(cur,a,b,dx,dy))return false;}}
  return true;}
if(typeof lvAddHill==='function'){const _ahRS=lvAddHill;lvAddHill=function(z,L,h){
  const snap={hc:L.hc.slice(),H:L.H,hills:L.hills.length,feats:L.feats.length,dens:L.dens.length,objs:z.objs?z.objs.length:0};
  lvRise=LV_ROAD_RISE;let r;try{r=_ahRS.apply(this,arguments);}finally{lvRise=0;}
  if(!r||!r.tiles)return r;
  if(lvRoadOk(z,L,snap.hc,r.x,r.y,r.x+r.w-1,r.y+r.hh-1))return r;
  // not safe: undo and lay this hill the old way
  L.hc.set(snap.hc);L.H=snap.H;L.hills.length=snap.hills;L.feats.length=snap.feats;L.dens.length=snap.dens;if(z.objs)z.objs.length=snap.objs;
  return _ahRS.apply(this,arguments);};}
/* The hills are painted from the region's flat ground picture (so a road, flowers and grass show on the slope). On phones
   that picture is freed once the angled view is made (js/groundkeeper.js), and a hill painted after that got plain grass:
   a road over a hill turned green. Now a hill that needs painting then gets a temporary copy of the flat picture, made
   once for all the region's hills and freed again a few seconds later. */
if(typeof lvPaint==='function'){const _lpRS=lvPaint;lvPaint=function(z,hill){
  if(!z||(z.img&&z.img.width)||typeof renderZone!=='function')return _lpRS.apply(this,arguments);
  let tmp=z._lvFlat;if(!tmp||!tmp.img||!tmp.img.width){tmp={...z};try{renderZone(tmp,null);}catch(e){tmp=null;}z._lvFlat=tmp;}
  clearTimeout(z._lvFlatT);z._lvFlatT=setTimeout(()=>{const f=z._lvFlat;z._lvFlat=null;if(f&&f.img){f.img.width=0;f.img.height=0;}},4000);
  if(!tmp||!tmp.img)return _lpRS.apply(this,arguments);
  const keep=z.img;z.img=tmp.img;try{return _lpRS.apply(this,arguments);}finally{z.img=keep;}};}
