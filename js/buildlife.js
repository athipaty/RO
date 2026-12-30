"use strict";
/* ================= buildings that live (v2.3.365, user request: "make all the buildings look alive and real too") =================
   1. Standing on the ground: a soft shadow where the walls meet the ground, and rain-splashed grime low on the walls,
      so a building no longer looks pasted onto the map.
   2. People come and go: in the cities, townsfolk step out of the doors and walk off down the street, and others walk
      up to a door and go in.
   3. Windows: by day the sun glints across a pane now and then; at night lights go out in some windows and come on in
      others, as people go to bed and get up.
   Picture only: no tiles change, the walkers are not people you can talk to, nothing blocks your way. */

const blReal=b=>!/wall|gatetower|fountain|cliff/.test(String(b.kind||b.id||b.name||'').toLowerCase());
const blHash=(x,y)=>{let h=((x*73856093)^(y*19349663))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return (h&65535)/65536;};
const blDay=()=>{try{return (typeof hasSky!=='function'||hasSky())&&typeof darkness==='function'?1-darkness(gameHour()):1;}catch(e){return 1;}};

/* ---- 1. grounded ---- */
const blP=(x,y,h)=>{const p=proj(x,y);return {x:p.x,y:p.y-(h||0)};};
function blQuad(a,b,c,d,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.closePath();ctx.fill();}
// on the ground, under everyone: a soft dark band hugging the front and right walls
function blGroundShade(){if(!Z||!Z.buildings)return;const T=TILE;
  for(const b of Z.buildings){if(!blReal(b))continue;const X0=b.x*T,Y0=b.y*T,X1=(b.x+b.w)*T,Y1=(b.y+b.h)*T,c=blP((X0+X1)/2,(Y0+Y1)/2);
    if(c.x<camX-400||c.x>camX+VW+400||c.y<camY-300||c.y>camY+VH+300)continue;
    for(const [w,a] of [[14,.06],[8,.07],[4,.09]]){blQuad(blP(X0-2,Y1),blP(X1+w,Y1),blP(X1+w,Y1+w),blP(X0-2,Y1+w),`rgba(10,15,10,${a})`);
      blQuad(blP(X1,Y0-2),blP(X1+w,Y0-2),blP(X1+w,Y1),blP(X1,Y1),`rgba(10,15,10,${a})`);}}}
if(typeof drawGround==='function'){const _dgBL=drawGround;drawGround=function(){try{if(Z&&P&&!(Z._iso&&Z._iso._sh)&&!(typeof ldBaked==='function'&&ldBaked()))blGroundShade();}catch(e){}return _dgBL.apply(this,arguments);};}

/* ---- 3. windows ---- */
// at night some windows go dark for a while and others light up (every window's glow and its light on the street)
if(typeof nlWindows==='function'){const _nlwBL=nlWindows;nlWindows=function(b){const a=_nlwBL.apply(this,arguments);
  try{return a.filter((w,i)=>w.door||blHash(b.x*7+i*3,Math.floor((now+i*11+b.y*5)/30))>.3);}catch(e){return a;}};
  // the glint uses every window, lit or not
  window.blWin=b=>_nlwBL(b);}
function blGlints(b){const day=blDay();if(day<.4||typeof blWin!=='function')return;const W=blWin(b);
  for(let i=0;i<W.length;i++){const w=W[i];if(w.door)continue;const h=blHash(b.x*5+i,b.y*3+i),t=(now*.09+h)%1;if(t>.05)continue;
    const s=t/.05,a=Math.sin(Math.PI*s)*.6*day;ctx.save();ctx.beginPath();ctx.ellipse(w.x,w.y,6,7,0,0,7);ctx.clip();
    ctx.strokeStyle=`rgba(255,255,250,${a.toFixed(3)})`;ctx.lineWidth=2.4;const x=w.x-12+24*s;ctx.beginPath();ctx.moveTo(x-4,w.y+8);ctx.lineTo(x+4,w.y-8);ctx.stroke();
    ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x+1,w.y+8);ctx.lineTo(x+9,w.y-8);ctx.stroke();ctx.restore();}}
// grime: rain splashes darken the foot of the walls
function blGrime(b){const T=TILE,X0=b.x*T,Y0=b.y*T,X1=(b.x+b.w)*T,Y1=(b.y+b.h)*T;
  for(const [h,a] of [[13,.06],[8,.07],[4,.08]]){blQuad(blP(X0,Y1),blP(X1,Y1),blP(X1,Y1,h),blP(X0,Y1,h),`rgba(45,35,25,${a})`);
    blQuad(blP(X1,Y1),blP(X1,Y0),blP(X1,Y0,h),blP(X1,Y1,h),`rgba(30,25,20,${a+.01})`);}}
if(typeof drawBuilding==='function'){const _dbBL=drawBuilding;drawBuilding=function(b){const r=_dbBL.apply(this,arguments);
  try{if(b&&blReal(b)&&(typeof cbOnScreen!=='function'||cbOnScreen(b,320))){blGrime(b);blGlints(b);}}catch(e){}return r;};}

/* ---- 2. people come and go through the doors ---- */
const BL={vis:[],next:0,z:null,doors:[],n:0};
const BL_COL=['#6a3a8a','#c85a7a','#3a5a9a','#3a8a5a','#8a7a4a','#8a5a2a','#4a6a2a','#a04a3a','#2a6a7a','#7a5a9a'],BL_HAIR=['#e8d8a8','#7a3a1a','#3a2a1a','#c86a2a','#1a1a2a','#d8d8d8','#5a3a1a','#e0b060'];
const blOk=(x,y)=>{try{const tx=Math.floor(x/TILE),ty=Math.floor(y/TILE);if(!Z.t||Z.t[ty*Z.w+tx]===3)return false;return typeof canStand!=='function'||canStand(x,y,8);}catch(e){return false;}};
function blDoors(){if(BL.z===Z)return BL.doors;BL.z=Z;BL.vis=[];const T=TILE,out=[];
  for(const b of Z.buildings||[]){if(!blReal(b))continue;const x=(b.x+b.w/2)*T,y=(b.y+b.h)*T+8;if(blOk(x,y)&&blOk(x,y+T*2))out.push({b,x,y});}return BL.doors=out;}
function blSpawn(){const D=blDoors();if(!D.length)return;const near=D.filter(d=>Math.hypot(d.x-P.x,d.y-P.y)<650);if(!near.length)return;
  const d=near[Math.floor(Math.random()*near.length)];if(BL.vis.some(v=>v.door===d))return;
  // a way out from the door: straight out a few steps, then along the street either way
  const T=TILE,out=2+Math.random()*1.5,side=Math.random()<.5?1:-1,far=4+Math.random()*4,pts=[{x:d.x,y:d.y},{x:d.x,y:d.y+out*T},{x:d.x+side*far*T,y:d.y+out*T+(Math.random()-.5)*T}];
  if(!pts.every(p=>blOk(p.x,p.y)))return;const goIn=Math.random()<.5;if(goIn)pts.reverse();
  BL.n++;BL.vis.push({visitor:true,name:'Townsfolk '+(BL.n%23),role:'folk',folk:true,col:BL_COL[Math.floor(Math.random()*BL_COL.length)],hair:BL_HAIR[Math.floor(Math.random()*BL_HAIR.length)],
    x:pts[0].x,y:pts[0].y,face:1,pts,i:1,door:d,t0:now,goIn,a:0,moving:true,walk:0});}
function blTick(){if(!Z||!P||!Z.D||!Z.D.safe){BL.vis.length=0;return;}const dt=Math.min(.05,typeof LW!=='undefined'&&LW.dt?LW.dt:.016);
  if(now>BL.next){BL.next=now+3+Math.random()*5;if(BL.vis.length<5)try{blSpawn();}catch(e){}}
  for(const v of BL.vis){const p=v.pts[v.i];if(!p){v.done=true;continue;}const dx=p.x-v.x,dy=p.y-v.y,d=Math.hypot(dx,dy);
    if(d<2){v.i++;continue;}const s=Math.min(d,32*dt);v.x+=dx/d*s;v.y+=dy/d*s;v.walk+=dt*6;if(typeof faceTo==='function')faceTo(v,dx,dy);
    // fade in when stepping out of a door or coming into view, fade out when going in or walking off
    const first=v.i===1&&Math.hypot(v.x-v.pts[0].x,v.y-v.pts[0].y)<14,last=v.i===v.pts.length-1&&d<14;v.a=first?Math.hypot(v.x-v.pts[0].x,v.y-v.pts[0].y)/14:last?d/14:1;}
  BL.vis=BL.vis.filter(v=>!v.done);}
if(typeof petItems==='function'){const _piBL=petItems;petItems=function(){const out=_piBL.apply(this,arguments);try{blTick();for(const v of BL.vis)if(v.a>0)out.push({pet:v,x:v.x,y:v.y});}catch(e){}return out;};}
if(typeof drawPet==='function'){const _dpBL=drawPet;drawPet=function(w){if(!w||!w.visitor)return _dpBL.apply(this,arguments);
  try{ctx.save();ctx.globalAlpha*=Math.max(0,Math.min(1,w.a));ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(w.x,w.y,9,3.5,0,0,7);ctx.fill();npcBody(w);ctx.restore();}catch(e){ctx.restore();}};}

/* ---- 4. smoke from the chimneys that had none (Hearthvale's General Store), drifting with the wind ---- */
const BL_SMOKE=[{zone:'town',name:/general store/i,at:b=>({x:b.x*TILE+6+33,y:b.y*TILE+4+21,h:88+66})}];
function blSmokeAt(x,y,h){const p=proj(x,y),w=typeof lwWind==='function'?lwWind(x,y):.4,t=now;
  for(let k=0;k<7;k++){const ph=(t*.18+k/7)%1,r=6+ph*18,a=.6*(1-ph)*Math.min(1,ph*10);if(a<=0)continue;
    const sx=p.x+ph*(20+w*30)+Math.sin(t*.8+k*1.7)*5,sy=p.y-h-ph*80;ctx.fillStyle=`rgba(118,112,108,${a.toFixed(3)})`;ctx.beginPath();ctx.ellipse(sx,sy,r,r*.8,0,0,7);ctx.fill();
    ctx.fillStyle=`rgba(225,222,215,${(a*.5).toFixed(3)})`;ctx.beginPath();ctx.ellipse(sx-r*.3,sy-r*.3,r*.55,r*.45,0,0,7);ctx.fill();}}
if(typeof drawFx==='function'){const _dfBL=drawFx;drawFx=function(){try{if(Z&&P&&Z.buildings)for(const S of BL_SMOKE){if(zoneId!==S.zone)continue;
    for(const b of Z.buildings)if(S.name.test(String(b.name||b.kind||''))){const c=S.at(b);blSmokeAt(c.x,c.y,c.h);}}}catch(e){}return _dfBL.apply(this,arguments);};}

/* ---- 5. which way people face (user request: "check the way the NPCs should face") ----
   Standing NPCs always showed the same side, looking to the right, whatever was going on. Now:
   - by default they face into the town (toward the middle of the map), not off at a wall;
   - when you come near they turn to you, left or right, and show their back if you walk round behind them;
   - townsfolk walking away from you (up the screen) are seen from behind, not walking backwards. */
function npcFacing(n){const P0=typeof P!=='undefined'&&P;let tx,ty,near=false;
  if(P0&&!P0.dead&&Math.hypot(P0.x-n.x,P0.y-n.y)<170){tx=P0.x;ty=P0.y;near=true;}
  else if(Z){tx=Z.w*TILE/2;ty=Z.h*TILE/2;}else return {face:1,back:false};
  const dx=tx-n.x,dy=ty-n.y;if(n._fc===undefined)n._fc=sface(dx,dy);if(Math.abs(dx-dy)>14)n._fc=sface(dx,dy);
  return {face:n._fc,back:near&&dx+dy<-50};}
if(typeof npcBody==='function'){const _nbFace=npcBody;npcBody=function(n){
  try{if(n.folk||n.visitor){const back=n.visitor?!!n.back:!!(n.moving&&(n.tx-n.x)+(n.ty-n.y)<-1);
      if(back&&(n.moving||n.visitor))return drawHuman(n.x,n.y,n.col,n.hair,n.face||1,n.moving?n.walk:0,{look:{...lookFor(n.name),hair:n.hair},back:true});
      return _nbFace.apply(this,arguments);}
    if(n.board)return _nbFace.apply(this,arguments);
    const f=npcFacing(n);
    if(f.back)return drawHuman(n.x,n.y,n.col,n.hair,f.face,0,{look:{...lookFor(n.name),hair:n.hair},back:true});
    if(f.face<0){ctx.save();ctx.translate(n.x,0);ctx.scale(-1,1);ctx.translate(-n.x,0);try{return _nbFace.apply(this,arguments);}finally{ctx.restore();}}}catch(e){}
  return _nbFace.apply(this,arguments);};}
