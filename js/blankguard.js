"use strict";
/* ================= the whole picture comes back (v2.3.300) =================
   Seen on an iPhone (with the game open in two tabs): the screen showed only a plain green field and the buttons, with
   no ground, trees, players or monsters. The phone had wiped the game's stored pictures (it does this when memory runs
   short or after the game sits in the background). js/groundkeeper.js only checked the ground picture, and when the
   phone refused the check it gave up quietly. Now:
   1. a tiny test picture (a "canary") is checked every few seconds and whenever you come back to the game; if it has
      been wiped, every stored picture is thrown away and drawn again (ground, the forest past the map's edge, hills,
      names, characters, NPCs)
   2. a ground check that fails twice in a row counts as wiped (it used to count as fine)
   3. after a wipe the region you came from gives its pictures back first, so the redraw has room
   4. a broken position (not a number) puts the camera, and you, back on the map instead of drawing everything off screen */
const BG={cv:null,busy:false,fails:0,wipes:0,lastFix:0};
function bgCanary(){const c=document.createElement('canvas');c.width=c.height=4;const g=c.getContext('2d');if(g){g.fillStyle='#ff2a2a';g.fillRect(0,0,4,4);}BG.cv=c;return c;}
function bgRedrawAll(why){const t=performance.now();if(t-BG.lastFix<1500)return;BG.lastFix=t;BG.wipes++;try{if(typeof GK!=='undefined')GK.rebuilds++;}catch(e){}
  try{if(typeof GK!=='undefined'&&GK.prev&&GK.prev!==Z&&typeof gkRelease==='function'){gkRelease(GK.prev);GK.prev=null;}}catch(e){}
  try{if(typeof gkClearCaches==='function')gkClearCaches();}catch(e){}
  try{for(const z of (typeof zoneCache!=='undefined'?Object.values(zoneCache):[Z]))if(z){z._off=null;}}catch(e){}
  try{if(typeof DARK_VG!=='undefined')DARK_VG=null;}catch(e){}
  try{if(Z){Z._gkBad=true;if(typeof isoGround==='function')isoGround(Z);}}catch(e){}
  bgPicsClear();bgCanary();BG.why=why;}
// (v2.3.547) the pictures of trees, rocks, bushes, city props, signs, buildings and the like are drawn once and kept.
// A phone that wipes stored pictures (a black flash, then the game comes back) left them see-through, so trees and
// rocks went missing while the ground came back. Throw them away too; each is drawn again the next time it is needed.
function bgPicsClear(){const empty=o=>{try{if(!o)return;if(typeof o.clear==='function')o.clear();else for(const k of Object.keys(o))delete o[k];}catch(e){}};
  empty(typeof SPR!=='undefined'&&SPR);empty(typeof FL_SPR!=='undefined'&&FL_SPR);empty(typeof CL_SPR!=='undefined'&&CL_SPR);empty(typeof LW_SPR!=='undefined'&&LW_SPR);
  empty(typeof MR_TEX!=='undefined'&&MR_TEX);empty(typeof MARK_SPR!=='undefined'&&MARK_SPR);empty(typeof NPC_SPR!=='undefined'&&NPC_SPR);
  empty(typeof DSIGN_CACHE!=='undefined'&&DSIGN_CACHE);empty(typeof GLYPHS!=='undefined'&&GLYPHS);empty(typeof FLOATS!=='undefined'&&FLOATS);
  empty(typeof GLOW_DOTS!=='undefined'&&GLOW_DOTS);empty(typeof BEAMS!=='undefined'&&BEAMS);
  try{if(typeof tbSheetsClear==='function')tbSheetsClear();if(typeof bldCacheClear==='function')bldCacheClear();}catch(e){}}
function bgCheck(){if(!running||!Z||BG.busy||document.hidden)return;if(typeof pixRead!=='function')return;
  const c=BG.cv||bgCanary();BG.busy=true;
  // the canary: 4×4 red; wiped means see-through
  pixRead([{src:c,x:1,y:1}]).then(px=>{BG.busy=false;BG.fails=0;if(px&&px[0]&&px[0][3]===0)bgRedrawAll('canary');},
    ()=>{BG.busy=false;if(++BG.fails>=2){BG.fails=0;bgRedrawAll('read failed');}});
  // the ground as well, with a failed read counted (two in a row = redraw)
  try{if(typeof gkBlankSoon==='function'){const z=Z,pic=z._iso;
    gkBlankSoon(z).then(bad=>{if(bad&&running&&Z===z&&z._iso===pic)bgRedrawAll('ground');}).catch(()=>{});}}catch(e){}}
bgCanary();
setInterval(()=>{if(typeof BS!=='undefined'&&BS.bossOn)return;bgCheck();bgCheckScenery();},5000);
const bgSoon=()=>{setTimeout(bgCheck,200);setTimeout(bgCheck,1500);};
// (v2.3.659, user report: rocks and other scenery gone in some maps, the ground still there) a phone short of memory can
// empty some stored pictures and leave the tiny canary alone. So: coming back to the game, the scenery pictures are drawn
// afresh; and while playing, a few of the real ones are checked in turn. An empty one means a wipe: redraw everything.
const BGP={k:0,busy:false,blank:new Set()}; // blank: ones still empty after a redraw are meant to be, not asked again
function bgScenery(){const out=[];for(const [n,o] of [['a',typeof SPR!=='undefined'&&SPR],['f',typeof FL_SPR!=='undefined'&&FL_SPR],['c',typeof CL_SPR!=='undefined'&&CL_SPR],['l',typeof LW_SPR!=='undefined'&&LW_SPR]])
  if(o)for(const k of Object.keys(o))if(o[k]&&o[k].c)out.push([n+k,o[k].c]);return out;}
function bgCheckScenery(){if(!running||!Z||BGP.busy||document.hidden||typeof pixRead!=='function')return;
  const all=bgScenery();if(!all.length)return;const pick=[];
  for(let i=0;i<all.length&&pick.length<3;i++){const e=all[BGP.k++%all.length];if(!BGP.blank.has(e[0]))pick.push(e);}
  if(!pick.length)return;BGP.busy=true;
  pixRead(pick.map(([,c])=>({src:c,x:0,y:0,w:c.width||1,h:c.height||1}))).then(px=>{BGP.busy=false;
    const i=px.findIndex(d=>{for(let a=3;a<d.length;a+=4)if(d[a])return false;return true;});if(i<0)return;
    const key=pick[i][0];if(BGP.last===key)BGP.blank.add(key);else{BGP.last=key;BGP.k=all.findIndex(e=>e[0]===key);bgRedrawAll('scenery');}},()=>{BGP.busy=false;});}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){bgPicsClear();bgSoon();}});
addEventListener('pageshow',bgPicsClear);
addEventListener('pageshow',bgSoon);addEventListener('focus',bgSoon);addEventListener('orientationchange',bgSoon);
if(typeof cv!=='undefined'&&cv)cv.addEventListener('contextrestored',()=>bgRedrawAll('context'));
// a position that is not a number: back on the map (spawn point of the region), camera snapped
{const _rBG=render;render=function(){
  try{if(running&&P&&Z&&!(Number.isFinite(P.x)&&Number.isFinite(P.y))){const s=Z.spawn||{x:(Z.w||20)*TILE/2,y:(Z.h||20)*TILE/2};P.x=s.x;P.y=s.y;P.tx=P.ty=undefined;}
    if(!(Number.isFinite(camFX)&&Number.isFinite(camFY)))camFX=camFY=null;}catch(e){}
  return _rBG.apply(this,arguments);};}
