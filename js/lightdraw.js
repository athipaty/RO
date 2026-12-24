"use strict";
/* ================= light drawing for phones that struggle (v2.3.700, owner request: "as few ms as possible on each map") =================
   Same switch as the pose book (js/posebook.js, slowDevice()). On such a phone:
   1. Tall grass (up to 170 tufts a screen) and the shape of the land are painted once into the region's ground picture
      instead of one by one on every frame. The grass no longer sways there.
   2. Trees, bushes and small plants are copied straight from their pictures, without the sway.
   3. Your hero and a boss keep their picture for one frame in two (they still move on every frame).
   4. Layout checks that keep buttons in place run a little less often, and the weather is looked up once a frame.
   Devices that keep up draw everything as before. window.__ldOff = true switches this file off (comparing). */
const LD={f:0,on:false,baked:0,hero:null,boss:new Map(),reused:0,HB:[240,270,120,205]}; // HB: the hero's picture, as in js/anim.js hurtTint
const ldOn=()=>!window.__ldOff&&slowDevice();
{const _r=render;render=function(){LD.f++;const on=ldOn();if(on!==LD.on){LD.on=on;if(Z)Z._gkBad=true;}return _r.apply(this,arguments);};}

/* ---- 1. grass and land in the ground picture ---- */
if(typeof isoGround==='function'){const _ig=isoGround;isoGround=function(z){let c=_ig.apply(this,arguments);if(!c||!c.width||!z)return c;
  if(!LD.on&&c._ld){z._gkBad=true;c=_ig.apply(this,arguments);if(!c||!c.width)return c;} // painted while the switch was on: a clean one
  if(LD.on&&!c._ld&&z===Z){c._ld=1;const g=c.getContext('2d'),main=ctx,cx=camX,cy=camY,vw=VW,vh=VH,lite=window.LITE;
    try{g.setTransform(1,0,0,1,c._ox,0);g.globalAlpha=1;ctx=g;camX=-1e5;camY=-1e5;VW=VH=1e6;window.LITE=true;g.save();if(typeof drawLowLand==='function')drawLowLand();g.restore();
      g.setTransform(1,0,0,1,c._ox,0);const l=z.objs.filter(o=>o.kind==='lwg').sort((a,b)=>a.x+a.y-b.x-b.y);for(const o of l){if(o.off===undefined){const L=z.lvd,i=Math.floor(o.y/TILE)*z.w+Math.floor(o.x/TILE);o.off=!!(L&&L.wet&&L.wet[i]);}if(o.off)continue;
        const s=lwGrassPic(o.v,o.col||'#5e9b4a'),p=proj(o.x,o.y),sc=o.sc||1;g.drawImage(s.c,p.x-s.ax*sc,p.y-s.ay*sc,s.w*sc,s.h*sc);}
      LD.baked++;c._ld=2;}
    catch(e){}finally{ctx=main;camX=cx;camY=cy;VW=vw;VH=vh;window.LITE=lite;g.setTransform(1,0,0,1,0,0);}}
  return c;};}
const ldBaked=()=>LD.on&&Z&&Z._iso&&Z._iso._ld===2;
if(typeof drawLowLand==='function'){const _dl=drawLowLand;drawLowLand=function(){if(ctx===CTX_MAIN&&ldBaked())return;return _dl.apply(this,arguments);};}
// what stands up in the region, without the tufts that are in the ground now
function standObjs(z){if(!ldBaked())return z.objs;const a=z.objs;if(z._soA!==a||z._soN!==a.length){z._soA=a;z._soN=a.length;z._so=a.filter(o=>o.kind!=='lwg');}return z._so;}

/* ---- 2. plants copied straight ---- */
if(typeof drawObj==='function'){const _do=drawObj;drawObj=function(o){
  if(!LD.on)return _do.apply(this,arguments);
  let s=null,k=1;if(o.md){s=mdSprite(o.md,o.mv||0);}else if(o.kind==='flp')s=flProp(o.fk,o.v);else if(o.fl&&o.kind==='tree')s=flTree(o.fl);
  else if(LW_SWAY[o.kind]){const w=window.LW_OFF;window.LW_OFF=true;try{return _do.apply(this,arguments);}finally{window.LW_OFF=w;}}
  if(!s)return _do.apply(this,arguments);k=o.sc||1;const p=proj(o.x,o.y);ctx.drawImage(s.c,p.x-s.ax*k,p.y-s.ay*k,s.w*k,s.h*k);};}

/* ---- 3. the hero and bosses, a new picture every second frame ---- */
// e: the kept picture; W,H its size and ox,oy where the feet are in it; x,y the feet on the canvas now
function ldKeep(e,every,W,H,ox,oy,x,y,draw){const dp=DPR;if(!e.c)e.c=document.createElement('canvas');const w=Math.ceil(W*dp),h=Math.ceil(H*dp);
  if(e.c.width!==w||e.c.height!==h){e.c.width=w;e.c.height=h;e.at=-9;}
  if(LD.f-e.at>=every||LD.f<e.at){const g=e.c.getContext('2d'),main=ctx;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);g.setTransform(dp,0,0,dp,(ox-x)*dp,(oy-y)*dp);
    g.save();g._ldp=1;ctx=g;try{e.r=draw();}finally{ctx=main;g.restore();}e.at=LD.f;}
  else LD.reused++;
  if(e.r!==false)ctx.drawImage(e.c,x-ox,y-oy,W,H);return e.r;}
{const _dp=drawPlayer;drawPlayer=function(p,wid){
  // dashes, jumps, casts and riding reach far past the hero: those are drawn in full
  if(!LD.on||p!==P||ctx!==CTX_MAIN||P.dead||P.casting||P.riding||P.mvJ||(typeof FD!=='undefined'&&FD.j)||(typeof CREL!=='undefined'&&CREL.length)||now-(P.leapT||-9)<1)return _dp.apply(this,arguments);
  const e=LD.hero||(LD.hero={at:-9});const a=arguments,f=P.face+'|'+(P.atkT||P.swing||0)+'|'+!!P.sitting;if(e.f!==f){e.f=f;e.at=-9;} // turned or struck: at once
  return ldKeep(e,2,LD.HB[0],LD.HB[1],LD.HB[2],LD.HB[3],p.x,p.y,()=>_dp.apply(this,a));};}
if(typeof drawBoss3d==='function'){const _db=drawBoss3d;drawBoss3d=function(m,o){
  if(!LD.on||ctx!==CTX_MAIN||m.dying||m._icon||!mobs||mobs[m.idx]!==m)return _db.apply(this,arguments);
  let e=LD.boss.get(m);if(!e)LD.boss.set(m,e={at:-9});const k=B3_K(m.d)*1.05,a=arguments;
  const W=Math.ceil(210*k),H=Math.ceil(190*k);return ldKeep(e,m._b3atk!=null&&now-m._b3atk<B3_ATK_DUR?2:3,W,H,W/2,Math.ceil(140*k),o.x,o.y,()=>_db.apply(this,a));};}
setInterval(()=>{for(const [m,e] of LD.boss)if(m.dead||LD.f-e.at>90||!LD.on){freePic(e.c);LD.boss.delete(m);}},3000);

/* ---- 4. small things asked for again and again ---- */
if(typeof weatherNow==='function'){const _wn=weatherNow;let f=-1,z=null,v='clear';weatherNow=function(zone,t){if(t)return _wn.apply(this,arguments);if(f===LD.f&&z===zone)return v;v=_wn.apply(this,arguments);f=LD.f;z=zone;return v;};}
function ldPace(fn,ms){let last=-1e9;return function(){if(LD.on){const t=performance.now();if(t-last<ms)return;last=t;}return fn.apply(this,arguments);};}
if(typeof uprPlace==='function'){const _u=uprPlace,slow=ldPace(_u,1200);let w=0,h=0;uprPlace=function(){if(w!==innerWidth||h!==innerHeight){w=innerWidth;h=innerHeight;return _u();}return slow();};}
if(typeof bossBar==='function')bossBar=ldPace(bossBar,350);
if(typeof gkClearCaches==='function'){const _g=gkClearCaches;gkClearCaches=function(){try{if(LD.hero)LD.hero.at=-9;for(const e of LD.boss.values())e.at=-9;}catch(e){}return _g.apply(this,arguments);};}
