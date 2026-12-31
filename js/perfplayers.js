"use strict";
/* ================= crowds of players stay smooth =================
   Every other player is a full hero drawing (body, hair, outfit, gear, weapon, mount, aura): a few dozen shapes.
   With 6+ other players on screen (3+ with the new hero art, the default) (3+ once the battle smoother has stepped down), each player's look is drawn
   into its own small picture 15 times a second and that picture is copied every frame at the player's smooth
   position. Movement stays at full frame rate; only the walk/swing animation steps at 15 a second.
   Each player redraws at its own moment within the 15 Hz step, so the work is spread over frames.
   Fewer players draw live as before. window.__pcrowdForce = true/false pins it (tests). */
const PCROWD={frame:-1,on:false,near:0,pics:new Map(),draws:0,sweep:0};
// picture size: a hero on foot, or a bigger one for mounts and pushcarts
const PC_SZ={s:[140,132,70,104],b:[200,190,100,146]};
function pcrowdOn(){if(PCROWD.frame===now)return PCROWD.on;PCROWD.frame=now;
  if(typeof window.__pcrowdForce==='boolean')return PCROWD.on=window.__pcrowdForce;
  let n=0;if(P&&typeof NET!=='undefined')for(const o of NET.others.values())if(o.z===zoneId&&Math.abs(o.rx-P.x)<700&&Math.abs(o.ry-P.y)<600)n++;
  PCROWD.near=n;return PCROWD.on=n>=pcrowdMin()||(typeof BS!=='undefined'&&BS.level>=2&&n>=3);}
// with the new hero art (the default; ?hero2=0 is the classic art) each hero costs more to draw, so pictures start from 3 players nearby instead of 6
const pcrowdMin=()=>typeof HERO2_ON!=='undefined'&&HERO2_ON?3:6;
const pcDraw=drawOther; // one other player, drawn for real
{const _doPC=drawOther;drawOther=function(o){
  if(!o||!o.peer||!pcrowdOn())return _doPC.apply(this,arguments);
  let e=PCROWD.pics.get(o.peer);const dp=DPR,tick=Math.floor(now*pcRate(o)+(e?e.ph:0)),sz=o.rd||o.ct?'b':'s',[W,H,OX,OY]=PC_SZ[sz];
  if(!e||e.dp!==dp||e.sz!==sz){if(e)freePic(e.c);const c=document.createElement('canvas');c.width=Math.ceil(W*dp);c.height=Math.ceil(H*dp);e={c,dp,sz,tick:-1,ph:e?e.ph:(PCROWD.pics.size*.37)%1};PCROWD.pics.set(o.peer,e);}
  if(e.tick!==tick){const g=e.c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,e.c.width,e.c.height);g.setTransform(dp,0,0,dp,0,0);
    const rx=o.rx,ry=o.ry,main=ctx;o.rx=OX;o.ry=OY;ctx=g;
    HA.thin=PCROWD.near>6;try{_doPC.call(this,o);}catch(err){}finally{HA.thin=false;ctx=main;o.rx=rx;o.ry=ry;}e.tick=tick;e.seen=now;PCROWD.draws++;}
  e.seen=now;ctx.drawImage(e.c,o.rx-OX,o.ry-OY,W,H);
  // forget players who left (every few seconds)
  if(now-PCROWD.sweep>5){PCROWD.sweep=now;for(const [k,v] of PCROWD.pics)if(now-v.seen>5){freePic(v.c);PCROWD.pics.delete(k);}}};}
if(typeof gkClearCaches==='function'){const _gkcP=gkClearCaches;gkClearCaches=function(){try{for(const v of PCROWD.pics.values())freePic(v.c);PCROWD.pics.clear();}catch(e){}return _gkcP.apply(this,arguments);};}
/* (v1.60.8) a redraw budget per frame. The 15 Hz step was per player, so on a slow phone (an arena fight at 10-20 frames
   a second) every player came due every frame and all of them were redrawn each frame: the pictures saved nothing and
   the drawing of others was most of the frame. Now each frame redraws at most a quarter of the nearby players (2 at
   least), the ones whose picture is oldest first. At 60 frames a second that is the same 15 Hz as before; on a slow
   phone their walk and swing animate a little less often while their movement stays smooth. A player never drawn yet
   is always drawn. */
const PC_BUDGET={left:0,allow:null};
/* (user request: "other players don't walk smoothly") the pictures were redrawn 15 times a second, so a walking hero
   slid smoothly but their legs and bob stepped at 15. With a few players nearby (8 or fewer) and the game keeping up
   (battle smoother not stepped down), they redraw 30 times a second; big crowds and struggling phones stay at 15. */
function pcHz(){return PCROWD.near<=8&&!(typeof BS!=='undefined'&&BS.level>=1)?24:15;}
/* (v2.3.778, owner: "pretty but slower is no good") the redrawn heroes cost more lines each. A player who only stands or sits
   (most of a town) breathes at 8 pictures a second; the moment they walk, fight, cast or are hit they are back at full pace.
   In a crowd of more than 6 the finest lines are left out (HA.thin, js/heroart.js). */
const PC_CALM=8;
function pcCalm(o){if(o.moving||o.cs||o.mvJ||o.dead||o.kd||(o.act&&typeof actPhase==='function'&&actPhase(o)>=0))return false;const t=now-1;return !(o.swingT>t||o.lungeT>t||o.atkFaceT>t||o.hurtT>t);}
function pcRate(o){const r=pcCalm(o)?Math.min(PC_CALM,pcHz()):pcHz(),e=PCROWD.pics.get(o.peer);if(e)e.hz=r;return r;}
{const _rPB=render;render=function(){try{PC_BUDGET.allow=null;if(PCROWD.on&&PCROWD.pics.size){const due=[];let sum=0;
      for(const [k,e] of PCROWD.pics)if(now-e.seen<1&&(sum+=e.hz||15,e.tick!==Math.floor(now*(e.hz||15)+e.ph)))due.push([k,(e.drawnAt||0)+(e.hz<=PC_CALM?.12:0)]); // who walks or fights goes before who stands
      const K=Math.max(2,Math.ceil(sum/(typeof BS!=='undefined'&&BS.level>0?90:60)));if(due.length>K){due.sort((a,b)=>a[1]-b[1]);PC_BUDGET.allow=new Set(due.slice(0,K).map(d=>d[0]));}}}catch(e){PC_BUDGET.allow=null;}
    return _rPB.apply(this,arguments);};}
{const _doPB=drawOther;drawOther=function(o){const e=o&&o.peer&&PCROWD.pics.get(o.peer);
    // over budget this frame: keep its picture (pretend it is up to date) unless it is one of the oldest
    if(e&&PC_BUDGET.allow&&!PC_BUDGET.allow.has(o.peer)&&e.tick>=0&&typeof pcrowdOn==='function'&&pcrowdOn()){const t=e.tick;e.tick=Math.floor(now*pcRate(o)+e.ph);
      const r=_doPB.apply(this,arguments);if(e.tick===Math.floor(now*pcRate(o)+e.ph)&&PCROWD.pics.get(o.peer)===e)e.tick=t;return r;}
    const d0=PCROWD.draws,r=_doPB.apply(this,arguments);const e2=o&&o.peer&&PCROWD.pics.get(o.peer);if(e2&&PCROWD.draws>d0)e2.drawnAt=now;return r;};}
/* ================= steps are drawn once (v2.3.810, owner: "make it smooth and fast when I play with another player") =================
   Even 15 times a second, drawing everybody's picture again was most of what a crowd cost. But a walk repeats itself every
   couple of steps, and standing is one breath over and over. So with 5 or more players nearby (or when the game has to
   work hard) each step of a player's walk is drawn once, kept as a small picture, and shown again the next time that step
   comes round. Attacks, spells, mounts, carts, turning round, starting and stopping are drawn as before. A picture
   is drawn again now and then (one every few frames at most), and at once when their look changes. window.__stepBook = false turns it off (tests). */
const SBK={N:8,M:5,BREATH:2*Math.PI/2.2,AGE:8,redo:0,f:0,bytes:0,MAX:typeof navigator!=='undefined'&&navigator.deviceMemory&&navigator.deviceMemory<=2?14e6:36e6,sets:new Map(),left:0,made:0,shown:0};
function sbDrop(k){const e=SBK.sets.get(k);if(!e)return;for(const p of e.p.values()){SBK.bytes-=p.b;freePic(p.c);}SBK.sets.delete(k);}
function sbClear(){for(const k of [...SBK.sets.keys()])sbDrop(k);SBK.bytes=0;}
const sbOn=()=>window.__stepBook!==false&&(PCROWD.near>=5||(typeof BS!=='undefined'&&BS.level>=1));
function sbSig(o,e){if(e.look!==o.look){e.look=o.look;e.ls=JSON.stringify(o.look||0);}if(e.wd!==o.wd){e.wd=o.wd;e.ws=JSON.stringify(o.wd||0);}
  return [o.n,o.cls,o.hat,o.fc,o.mo,o.sh,o.ar,o.wid,o.rb,e.ls,e.ws,DPR,PCROWD.near>6?1:0,typeof slowDevice==='function'&&slowDevice()?1:0].join();}
// one step, drawn by the real drawing code with the legs and the clock set to that moment
function sbPose(o,e,i,p,shut){const [W,H,OX,OY]=PC_SZ.s,g=p.c.getContext('2d'),main=ctx,keep=now,step=2*Math.PI/12;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,p.c.width,p.c.height);g.setTransform(DPR,0,0,DPR,0,0);
  const rate=typeof walkGait==='function'?walkGait(o.cls).rate||1:1,f=(i+.5)/(o.moving?SBK.N:SBK.M);
  const q=Object.assign({},o,{rx:OX,ry:OY,swingT:0,lungeT:0,atkFaceT:0,hurtT:0,act:null,walkT:o.moving?(f+1)*step/rate:0});
  // the walk's own memory (js/herowalk.js): already facing this way and in full stride, no turn or first step in the picture
  if(typeof HW!=='undefined'){const r=HW.m.get(o.n)||{x:OX,y:OY,hx:o.face<0?-1:1,hy:0};Object.assign(r,{x:OX,y:OY,face:o.face<0?-1:1,turnT:-9,startT:-9,stopT:-9,mv:o.moving?1:0});HW.m.set(o.n,r);}
  try{D8.snap=1;now=e.t0+(o.moving?f*step:f*SBK.BREATH);ctx=g;HA.thin=PCROWD.near>6;HA.eyes=shut?-1:1;pcDraw(q);}catch(err){}finally{D8.snap=0;HA.thin=false;HA.eyes=0;ctx=main;now=keep;}
  p.at=now;SBK.made++;}
{const _doSB=drawOther;drawOther=function(o){
  if(!o||!o.peer||!pcrowdOn()||!sbOn())return _doSB.apply(this,arguments);
  let e=SBK.sets.get(o.peer);if(!e){e={p:new Map(),t0:Math.floor(now),key:'',hold:now+.25};SBK.sets.set(o.peer,e);}e.seen=now;
  // turning round, starting and stopping have their own little movement: those are drawn live
  const st=(o.face<0?'l':'r')+(o.moving?'m':o.sitting?'t':'s')+(o.back?'b':'')+(typeof d8Of==='function'?d8Of(o.n,o.face,o.back).d:'');if(st!==e.st){e.st=st;e.hold=now+.27;}
  if(now<e.hold||o.rd||o.ct||!pcCalm(o.moving?Object.assign(Object.create(o),{moving:false}):o))return _doSB.apply(this,arguments);
  const sig=sbSig(o,e);if(sig!==e.sig){for(const p of e.p.values()){SBK.bytes-=p.b;freePic(p.c);}e.p.clear();e.sig=sig;}
  const n=o.moving?SBK.N:SBK.M,ph=o.moving?gaitWalk(o)*12/(2*Math.PI):now/SBK.BREATH+(e.t0*.37)%1,i=Math.floor((ph-Math.floor(ph))*n)%n,[W,H,OX,OY]=PC_SZ.s;
  // eyes stay open in the steps (a blink kept in one would come back every step); who stands blinks with a picture of its own
  const shut=!o.moving&&!o.back&&(now+e.t0*.37%4)%4.2<.12,key=st+(shut?'x':i);
  let p=e.p.get(key);
  if(!p||(SBK.redo>0&&now-p.at>SBK.AGE)){
    if(!p&&SBK.left<=0)for(let k=1;k<n&&!p;k++)p=e.p.get(st+(i+n-k)%n); // no time left this frame: the step before it
    else{if(p)SBK.redo--;else{const w=Math.ceil(W*DPR),h=Math.ceil(H*DPR),b=w*h*4;
        if(SBK.bytes+b>SBK.MAX)for(const [k,v] of e.p)if(!k.startsWith(st)){SBK.bytes-=v.b;freePic(v.c);e.p.delete(k);} // room: the other way round goes first
        if(SBK.bytes+b>SBK.MAX)return _doSB.apply(this,arguments);
        const c=document.createElement('canvas');c.width=w;c.height=h;p={c,b};e.p.set(key,p);SBK.bytes+=b;}
      SBK.left--;sbPose(o,e,shut?0:i,p,shut);}
    if(!p)return _doSB.apply(this,arguments);}
  const pc=PCROWD.pics.get(o.peer);if(pc)pc.tick=-1; // its own picture is old now: drawn anew when it is needed again
  SBK.shown++;ctx.drawImage(p.c,o.rx-OX,o.ry-OY,W,H);};}
{const _rSB=render;render=function(){SBK.redo=(SBK.f=SBK.f+1&3)?0:1;SBK.left=typeof BS!=='undefined'&&BS.level>=1?2:3;
    if(SBK.sets.size&&now-(SBK.sweep||0)>2){SBK.sweep=now;for(const [k,e] of SBK.sets)if(now-e.seen>4)sbDrop(k);}return _rSB.apply(this,arguments);};}
if(typeof gkClearCaches==='function'){const _gkcS=gkClearCaches;gkClearCaches=function(){try{sbClear();}catch(e){}return _gkcS.apply(this,arguments);};}
