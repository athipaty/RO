"use strict";
/* ================= light drawing, part 3: one sheet of light (v2.3.791, owner request: a smoother Thornveil Jungle) =================
   Under the open sky up to five see-through layers were laid over the whole screen on every frame: the cloud shadows,
   the sunlight, the night, the warm dusk, the rain or fog. Painting a full screen is what a weak phone does worst. There
   (ldOn(), js/lightdraw.js) they are now put together on one sheet a third of the size, and only that sheet covers the
   screen. Layers laid over each other give the same colours whichever way they are grouped, so it looks as before; only
   the cloud shadows now pass over names too. Devices that keep up draw everything as before. window.__lsOff compares. */
const LS={c:null,n:0};
// (v2.3.815) on every device: it looks the same and saves painting the whole screen two to five times
const lsOn=()=>!window.__lsOff&&ctx===CTX_MAIN&&!!hasSky();
const lsClouds=typeof lwClouds==='function'?lwClouds:null;
if(lsClouds)lwClouds=function(){if(lsOn())return;return lsClouds.apply(this,arguments);};
// the empty sheet with the clouds and the sunlight on it; js/sky.js adds the night and the weather, then stamps it
function lsLayer(W,H){if(!lsOn())return null;const k=window.LITE?.25:.34,w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k));
  const cv2=LS.c||(LS.c=document.createElement('canvas'));if(cv2.width!==w||cv2.height!==h){cv2.width=w;cv2.height=h;}const g=cv2.getContext('2d');if(!g)return null;
  g.setTransform(w/W,0,0,h/H,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);LS.n++;
  if(!window.LW_OFF&&P){const main=ctx,dp=DPR;try{ctx=g;DPR=w/W;if(lsClouds)lsClouds();}catch(e){}finally{ctx=main;DPR=dp;}
    g.setTransform(w/W,0,0,h/H,0,0);const day=1-lwDark();if(lwSky()&&day>.05){g.globalAlpha=day;g.drawImage(lwLight(),0,0,W,H);g.globalAlpha=1;}}
  return g;}
