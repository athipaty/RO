"use strict";
/* ================= heroes walk the way they really go (v2.3.357, user request: "like the ride") =================
   - The feet step along the real path on screen: walking right they step right, walking down the screen the forward
     foot is the lower one, walking up it is the higher one (before, the feet always stepped left and right, so a hero
     going up or down looked as if they shuffled sideways). The arms swing the same way, against the legs.
   - Steps follow the ground: the step rate comes from how far the hero really moved (at the usual walking speed it is
     the same as before), so a faster hero steps faster, a slowed one slower, and a hero pressed against a wall stops
     stepping instead of walking on the spot.
   - Turning round is a real turn: the hero swings round through facing you (v2.3.359; it was a squeeze before).
   Works for your hero and everyone you see. Sitting, riding and the menus' pictures are unchanged. */
const HW={m:new Map(),BASE:145,TURN:.2};
function hwKey(p){return p===P?'me':(p.name||null);}
// (v2.3.359) the facing shown right now: during a turn it slides from the old side through facing you to the new one
function hwFacing(r){const k=(now-r.turnT)/HW.TURN;if(!(k>=0&&k<1))return r.face;const e=k*k*(3-2*k),f0=r.f0===undefined?-r.face:r.f0;return f0+(r.face-f0)*e;}
// the screen direction a hero walks, smoothed a little so it turns instead of snapping
function hwHeading(key,p){let r=HW.m.get(key);if(!r){r={x:p.x,y:p.y,hx:p.face<0?-1:1,hy:0,face:p.face<0?-1:1,turnT:-9};HW.m.set(key,r);}
  const dx=p.x-r.x,dy=p.y-r.y,d=Math.hypot(dx,dy);r.x=p.x;r.y=p.y;
  if(d>.2&&d<80){let sx=dx-dy,sy=(dx+dy)/2;const n=Math.hypot(sx,sy)||1;sx/=n;sy/=n;r.hx+=(sx-r.hx)*.35;r.hy+=(sy-r.hy)*.35;const m=Math.hypot(r.hx,r.hy)||1;r.hx/=m;r.hy/=m;}
  const f=p.face<0?-1:1;if(f!==r.face){r.f0=hwFacing(r);r.face=f;r.turnT=now;}
  if(HW.m.size>300)HW.m.clear();return r;}
{const _dp=drawPlayer;drawPlayer=function(p){
  const key=p&&!p.held?hwKey(p):null,rid=p&&(p===P?(typeof riding==='function'&&riding()):!!p.riding);
  if(!key||p.dead||p.sitting||rid||p._rider){HW_CUR=null;return _dp.apply(this,arguments);}
  const r=hwHeading(key,p),prev=HW_CUR;HW_CUR=p.moving?(typeof D8V!=='undefined'&&D8V&&(D8V.hx||D8V.hy)?{x:D8V.hx,y:D8V.hy}:{x:r.hx,y:r.hy}):null;
  /* (v2.3.359, the user found the squeeze unreal) a real turn: the head, face, hair, arms and legs swing round from one
     side through facing you to the other (the drawing takes the facing as a number between -1 and 1), the hat, face gear
     and weapon change sides at the middle, when the hero looks straight at you */
  const fc=typeof D8V!=='undefined'&&D8V?D8V.f:hwFacing(r),pT=HW_TURN,of=p.face;
  /* (v2.3.561, user request: the walk did not look natural) the hero leans a little into the way they walk, squashes a
     touch as each foot lands, eases into the first steps and settles with a small dip on stopping (all about the feet) */
  const W2=typeof WALK2!=='undefined'&&WALK2,dt=Math.min(.1,Math.max(0,now-(r.lt||now)));r.lt=now;
  if(p.moving){if(!r.mv)r.startT=now;r.mv=1;}else if(r.mv){r.mv=0;r.stopT=now;}
  const amp=W2&&p.moving?.45+.55*Math.min(1,(now-(r.startT||-9))/.22):1,pa=typeof HW_AMP!=='undefined'?HW_AMP:1;
  const GT=W2&&typeof WALK_JOB!=='undefined'&&WALK_JOB&&typeof HERO2_GAIT!=='undefined'?HERO2_GAIT[typeof baseOf==='function'?baseOf(p.cls):p.cls]||null:null,pg=typeof HW_GAIT!=='undefined'?HW_GAIT:null;
  let tf=null;
  if(W2&&p.moving&&HW_CUR){const c=Math.abs(Math.sin((p.walkT||0)*12))**6*(GT?GT.squash:1),lean=HW_CUR.x*.06*amp*(GT?GT.lean:1);tf=[lean,1+.02*c,1-.035*c];}
  else if(W2&&!p.moving&&r.stopT&&now-r.stopT<.24){const k=(now-r.stopT)/.24,d=Math.sin(k*Math.PI)*(1-k*.4);tf=[0,1+.025*d,1-.045*d];}
  try{if(fc!==r.face){HW_TURN=Math.abs(fc)<.04?(fc<0?-.04:.04):fc;p.face=fc<0?-1:1;}
    if(typeof HW_AMP!=='undefined')HW_AMP=amp;if(typeof HW_GAIT!=='undefined')HW_GAIT=GT;
    if(tf){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(tf[0]);ctx.scale(tf[1],tf[2]);ctx.translate(-p.x,-p.y);try{return _dp.apply(this,arguments);}finally{ctx.restore();}}
    return _dp.apply(this,arguments);}finally{HW_CUR=prev;HW_TURN=pT;p.face=of;if(typeof HW_AMP!=='undefined')HW_AMP=pa;if(typeof HW_GAIT!=='undefined')HW_GAIT=pg;}};}
// steps measured against the ground: your hero
{const _up=update;update=function(dt){const x0=P?P.x:0,y0=P?P.y:0,w0=P?P.walkT||0:0;const r=_up.apply(this,arguments);
  try{if(P&&P.walkT>w0){const d=Math.hypot(P.x-x0,P.y-y0);if(d<60)P.walkT=w0+d/HW.BASE;}}catch(e){}return r;};}
// and everyone else
if(typeof netTick==='function'){const _nt=netTick;netTick=function(dt){const was=[];try{for(const o of NET.others.values())was.push([o,o.rx,o.ry,o.walkT||0]);}catch(e){}
  const r=_nt.apply(this,arguments);
  try{for(const [o,x0,y0,w0] of was)if(o.walkT>w0){const d=Math.hypot(o.rx-x0,o.ry-y0);if(d<60)o.walkT=w0+Math.max(d/HW.BASE,(o.walkT-w0)*.35);}}catch(e){}return r;};}
