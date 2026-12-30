"use strict";
/* ================= tall grass, the short way (v2.3.815, owner request: "make the game play faster") =================
   The leafy regions show up to 330 tufts of grass at once. Each went through ten layers of drawObj, three looks at the land's
   height, and a save, a lean and a restore of the canvas. Same grass, same wind, same bending round your hero: here the lean is
   put straight into the canvas's matrix, from one sheet that holds all the clumps (so a phone's graphics can take a run of them
   in one go). window.__gfOff = true: the old way (comparing). */
const GF={wet:1,sheet:{},live:false};
// once a frame, before anything that stands up is drawn; null: the old way
function grassStart(){if(window.__gfOff||ctx!==CTX_MAIN||typeof lwGrassPic!=='function')return null;
  const t=ctx.getTransform();if(t.b||t.c)return null;GF.a=t.a;GF.d=t.d;GF.e=t.e;GF.f=t.f;GF.wet=lwWet()?1.8:1;GF.live=!P.dead;return GF;}
function gfSheet(col){let s=GF.sheet[col];if(s&&s.c.width)return s;const l=[0,1,2].map(v=>lwGrassPic(v,col)),w=l[0].c.width+4,h=l[0].c.height,c=document.createElement('canvas');c.width=w*3;c.height=h;const g=c.getContext('2d');
  l.forEach((q,i)=>g.drawImage(q.c,i*w+2,0));return GF.sheet[col]={c,w,sw:l[0].c.width,sh:h,W:l[0].w,H:l[0].h,ax:l[0].ax,ay:l[0].ay};}
function grassTuft(o,p,G,pp){if(!G||ctx!==CTX_MAIN)return false;
  if(o.off===undefined){const L=Z.lvd,i=Math.floor(o.y/TILE)*Z.w+Math.floor(o.x/TILE);o.off=!!(L&&L.wet&&L.wet[i]);if(o.off)return true;}
  const x=o.x,y=o.y,q=Math.max(0,Math.sin(now*.42-(x+y)*.0035));
  let c=-(Math.sin(now*1.7+x*.021+y*.013)*.35+Math.sin(now*2.9+x*.05)*.12+q*q*q*1.1+.3)*G.wet*.13; // lwWind
  if(G.live){const dx=x-P.x,dy=y-P.y;if(dx<30&&dx>-30&&dy<30&&dy>-30){const d=Math.hypot(dx,dy);if(d<30)c-=(dx-dy>=0?1:-1)*.55*(1-d/30);}}
  const s=gfSheet(o.col||'#5e9b4a'),k=o.sc||1,cover=G.live&&x+y>P.x+P.y&&Math.abs(p.x-pp.x)<34&&p.y-pp.y<95&&p.y>pp.y,M=CTX_MAIN;
  if(cover)M.globalAlpha=.4;M.setTransform(G.a,0,G.a*c,G.d,G.e-G.a*c*p.y,G.f);
  M.drawImage(s.c,(o.v||0)*s.w+2,0,s.sw,s.sh,p.x-s.ax*k,p.y-s.ay*k,s.W*k,s.H*k);
  M.setTransform(G.a,0,0,G.d,G.e,G.f);if(cover)M.globalAlpha=1;return true;}
// a phone's graphics can restart and wipe drawings: make the clumps again then (js/groundkeeper.js)
if(typeof gkClearCaches==='function'){const _gkcGF=gkClearCaches;gkClearCaches=function(){GF.sheet={};for(const k in LW_SPR)delete LW_SPR[k];return _gkcGF.apply(this,arguments);};}
