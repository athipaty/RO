"use strict";
/* ================= the ground never goes black =================
   Each region's ground is drawn once into a big picture and copied to the screen every frame (render.js
   isoGround). Phones limit how much memory pictures may use in total (iPhone Safari especially), and they can
   wipe pictures while the game is in the background. A wiped picture shows as a black map while you can still
   walk around. So:
   1. Only the region you are in (and the one you just left, for quick trips back through a gate) keep their
      ground pictures; the others are freed and rebuilt when you return (maps are generated from a fixed seed, so
      they come out the same). The flat source picture is freed once the diamond view is made.
      That is ~25-50 MB instead of ~240 MB after visiting every region.
   2. The ground picture is checked (one pixel in the middle of the map) when you come back to the game, after the
      browser resets its graphics, and every few seconds; if it has gone blank it is redrawn at once, together
      with the cached names and pictures that may have been wiped with it. */
const GK={prev:null,checkAt:0,rebuilds:0};
function gkFree(c){if(c&&c.width){c.width=0;c.height=0;}}
function gkRelease(z){if(!z)return;gkFree(z.img);gkFree(z._iso);z.img=null;z._iso=null;z._isoSrc=undefined;}
const _isoGroundGK=isoGround;
isoGround=function(z){
  if(z._iso&&z._iso.width&&!z._gkBad)return z._iso;
  z._gkBad=false;gkFree(z._iso);z._iso=null;
  if(twOn(z)){z._isoSrc=null;z.img=null;return z._iso=twPaint(z);} // the two towns: straight into the diamond view (js/townlook.js)
  if(!z.img||!z.img.width)renderZone(z,null);      // rebuild the flat map (same seed, same map)
  z._isoSrc=undefined;const c=_isoGroundGK(z);
  if(typeof softLayerDone==='function')softLayerDone(); // the shared layer of js/world.js
  if(c&&c.width){gkFree(z.img);z.img=null;z._isoSrc=null;} // the diamond view is all we draw from now on
  return c;};
// render.js keeps the cache only while z._isoSrc===z.img: after freeing the flat map both are null, so it stays valid
function gkSweep(){if(typeof zoneCache==='undefined'||!Z)return;
  for(const z of Object.values(zoneCache))if(z!==Z&&z!==GK.prev)gkRelease(z);}
const _enterZoneGK=enterZone;
enterZone=function(){const before=Z;const r=_enterZoneGK.apply(this,arguments);if(before&&before!==Z)GK.prev=before;gkSweep();return r;};

/* ---- is the ground picture still there? ---- */
function gkBlank(z){if(!z)return false;if(z._gkBad)return true;const c=z._iso;if(!c)return true;if(!c.width)return true; // (v2.3.77) missing or marked bad: redraw
  try{const g=c.getContext('2d');if(!g||(g.isContextLost&&g.isContextLost()))return true;
    const T=TILE,cx=Math.round((z.w-z.h)/2*T*ISO+c._ox),cy=Math.round((z.w+z.h)/2*T*ISO/2);
    // read the pixel through a tiny canvas of its own: reading the big ground picture directly can make the browser
    // move it off the graphics card for good, and it is copied to the screen every frame
    const pc=gkBlank.pc||(gkBlank.pc=document.createElement('canvas'));pc.width=pc.height=1;const pg=pc.getContext('2d',{willReadFrequently:true});
    pg.clearRect(0,0,1,1);pg.drawImage(c,Math.max(0,Math.min(c.width-1,cx)),Math.max(0,Math.min(c.height-1,cy)),1,1,0,0,1,1);
    return pg.getImageData(0,0,1,1).data[3]===0;}catch(e){return false;}}
// throw away pictures that may have been wiped with the ground (they redraw themselves on next use)
/* (v1.97.0) the hills and slopes are each painted once into a picture of their own (heights.js drawFeat). A graphics
   reset (the screen goes black for a moment) wipes those too, but their cache still looked valid, so the slopes vanished
   while you could still walk them. Dropping the pictures makes them repaint on the next frame. */
function gkHillsClear(){try{for(const z of (typeof zoneCache!=='undefined'?Object.values(zoneCache):[Z]))if(z&&z.lvd&&z.lvd.feats)for(const f of z.lvd.feats)f.pic=null;}catch(e){}}
function gkHillsLost(){try{const L=Z&&Z.lvd;if(!L||!L.feats)return false;for(const f of L.feats){const c=f.pic&&f.pic.cv;if(!c)continue;if(!c.width)return true;
  const g=c.getContext('2d');if(!g||(g.isContextLost&&g.isContextLost()))return true;}}catch(e){}return false;}
function gkClearCaches(){try{if(typeof smallPicsClear==='function')smallPicsClear();}catch(e){}gkHillsClear();
  try{if(typeof LABELS!=='undefined')LABELS.clear();}catch(e){}
  try{if(typeof SPR!=='undefined')for(const k in SPR)delete SPR[k];}catch(e){}
  try{if(typeof NPC_SPR!=='undefined')NPC_SPR.clear();if(typeof MARK_SPR!=='undefined')MARK_SPR.clear();}catch(e){}
  try{if(typeof texts!=='undefined')for(const t of texts)t.img=null;if(typeof GLYPHS!=='undefined')GLYPHS.clear();if(typeof FLOATS!=='undefined')FLOATS.clear();}catch(e){}}
// (v2.3.147) the same check read in the background (js/pixcheck.js): reading the pixel straight away made the game wait for the
// graphics card, up to 1 s right after a region change, several times in the first half minute. Promise of true = wiped.
function gkBlankSoon(z){if(!z)return Promise.resolve(false);if(z._gkBad)return Promise.resolve(true);const c=z._iso;if(!c||!c.width)return Promise.resolve(true);
  try{const g=c.getContext('2d');if(!g||(g.isContextLost&&g.isContextLost()))return Promise.resolve(true);
    const T=TILE,cx=Math.round((z.w-z.h)/2*T*ISO+c._ox),cy=Math.round((z.w+z.h)/2*T*ISO/2);
    return pixRead([{src:c,x:Math.max(0,Math.min(c.width-1,cx)),y:Math.max(0,Math.min(c.height-1,cy))}]).then(px=>px[0][3]===0).catch(()=>false);}
  catch(e){return Promise.resolve(false);}}
function gkRebuild(force){Z._gkBad=true;GK.rebuilds++;if(!force)gkClearCaches();isoGround(Z);}
function gkCheck(force){if(!running||!Z)return;
  if(gkHillsLost())gkHillsClear();
  if(force){gkRebuild(true);return;}
  if(GK.busy)return;GK.busy=true;const z=Z,pic=z._iso;
  gkBlankSoon(z).then(bad=>{GK.busy=false;if(bad&&running&&Z===z&&z._iso===pic)try{gkRebuild(false);}catch(e){}},()=>{GK.busy=false;});}
// every 20 s while playing (v1.40.7, was 4 s: the read-back stalls the graphics on phones); coming back to the game
// checks straight away below. Not during a boss fight.
setInterval(()=>{if(document.hidden||(typeof BS!=='undefined'&&BS.bossOn))return;gkCheck(false);},20000);
// (v2.3.703) the maps are bigger, so the region you came from keeps its picture for a minute only, not until the next gate
setInterval(()=>{if(GK.prev&&GK.prev!==Z&&GK.zoneAt&&performance.now()-GK.zoneAt>60000){gkRelease(GK.prev);GK.prev=null;}},10000);
// coming back to the game, or the browser restoring its graphics: check straight away
const gkSoon=()=>setTimeout(()=>gkCheck(false),150);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){gkHillsClear();gkSoon();}});
addEventListener('pageshow',gkSoon);addEventListener('focus',gkSoon);
if(typeof cv!=='undefined'&&cv){cv.addEventListener('contextrestored',()=>{gkClearCaches();gkCheck(true);});cv.addEventListener('contextlost',()=>{gkHillsClear();});}

/* (v2.3.77) a wiped ground showed as a plain green field (the colour past the map's edge, js/citylife.js) with only the
   buttons on top, for up to 20 seconds. Now the ground is checked right after every region change, when the page is
   shown again (a reload or coming back from another app, including Safari's back-forward cache), when the window
   regains focus or turns, and every 3 seconds for the first half minute in a region. */
GK.zoneAt=0;
{const _ezGK2=enterZone;enterZone=function(){const r=_ezGK2.apply(this,arguments);GK.zoneAt=performance.now();
  setTimeout(()=>gkCheck(false),250);setTimeout(()=>gkCheck(false),1200);return r;};}
addEventListener('pageshow',e=>{gkHillsClear();if(e.persisted&&Z)Z._gkBad=true;gkSoon();setTimeout(()=>gkCheck(false),1200);});
addEventListener('focus',()=>gkSoon());addEventListener('orientationchange',()=>setTimeout(()=>gkCheck(false),400));
setInterval(()=>{if(document.hidden||!GK.zoneAt||performance.now()-GK.zoneAt>30000)return;gkCheck(false);},3000);
