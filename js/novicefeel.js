"use strict";
/* ================= the Novice's swings (v2.3.819, owner request) =================
   New players said the Novice stood still between swings. Picture only: three different swings in turn (over the
   shoulder, up from behind, a jump and a slam), each drawn back first, the arm with it, a step toward the monster, a
   harder recoil and a clearer hit. Other Novices on screen show them too. Attack speed, misses and damage are as before
   (the owner chose the new swings only, no number changes). */
const NVF={DUR:.6,on:true};
/* ---- the right arm (owner: "from every side the weapon must be in the right hand", "the arm does not follow the weapon") ----
   The weapon is always in the hero's own right hand: on the screen's left seen from the front, on its right seen from
   behind. Shoulder, elbow and hand are worked out each frame and the weapon sits in the fist, so nothing floats.
   Hand places are measured from the body: u = forward (the way the hero faces), h = up from the belt, a = the weapon's
   angle (0 = up, + = forward), s = how far the shoulder turns with the blow; lu, lh = the left hand, which balances.
   Two sets: T = the right shoulder is the rear one (facing right from the front, left from behind), L = the front one. */
const NVF_HIT=.5; // the blow lands here in the swing
const NVF_AR0={push:0,lean:0,hop:0,u:0,h:0,a:0,s:0,lu:0,lh:0};
function nvfKeys(p,K){let i=0;while(i<K.length-2&&p>=K[i+1][0])i++;const a=K[i],b=K[i+1],q=HIT_SEG(p,a[0],b[0]),k=b[2]==='o'?q*q*(2-q):b[2]==='l'?q:ease3(q),o={};for(const n in NVF_AR0){const x=a[1][n]||0;o[n]=x+((b[1][n]||0)-x)*k;}return o;}
const NVF_TAU=Math.PI*2,NVF_TR={u:-9.9,h:3,a:-.5,lu:9.9,lh:3},NVF_LR={u:9.9,h:3,a:.5,lu:-9.9,lh:3};
const nvfAr3=(R,w1,w2,hit,fol,end)=>[[0,R],[.24,w1],[.41,w2],[.52,hit,'o'],[.7,fol],[1.2,end||R]];
const NVF_ARM=[
  // over the shoulder and down
  {T:nvfAr3(NVF_TR,{push:-5,lean:-.15,u:-18,h:17,a:-.7,s:-2.5,lu:12,lh:9},{push:-7,lean:-.22,u:-20,h:19.5,a:-1.05,s:-4,lu:14,lh:10},{push:15,lean:.24,u:13.5,h:4,a:1.9,s:7,lu:5,lh:3},{push:14,lean:.21,u:12,h:0,a:2.45,s:7,lu:4,lh:3},{...NVF_TR,a:NVF_TAU-.5}),
   L:nvfAr3(NVF_LR,{push:-5,lean:-.15,u:19,h:18,a:-.05,s:2,lu:-10,lh:8},{push:-7,lean:-.22,u:20,h:20.5,a:-.6,s:3,lu:-9,lh:9},{push:15,lean:.24,u:20,h:8,a:1.8,s:3,lu:-13,lh:6},{push:14,lean:.21,u:17,h:1.5,a:2.5,s:2.5,lu:-13,lh:5})},
  // drawn low behind the hip, then swept up
  {T:nvfAr3(NVF_TR,{push:-4,lean:.1,hop:-1,u:-15,h:4,a:-1.7,s:-2,lu:12,lh:8},{push:-6,lean:.16,hop:-2,u:-17,h:5,a:-2.1,s:-3.5,lu:13,lh:8},{push:14,lean:-.04,hop:2,u:11,h:9,a:1.2-NVF_TAU,s:6,lu:4,lh:4},{push:13,lean:-.12,hop:1,u:9,h:18,a:.3-NVF_TAU,s:5,lu:4,lh:3},{...NVF_TR,a:-.5-NVF_TAU}),
   L:nvfAr3(NVF_LR,{push:-4,lean:.1,hop:-1,u:9,h:0,a:2.6,s:-2,lu:-11,lh:6},{push:-6,lean:.16,hop:-2,u:4,h:-1,a:3.5,s:-4,lu:-10,lh:7},{push:14,lean:-.04,hop:2,u:20,h:10,a:1.1,s:3,lu:-13,lh:5},{push:13,lean:-.12,hop:1,u:16,h:20,a:.1,s:2,lu:-13,lh:4})},
  // a jump with the arm at full stretch, and a slam
  {T:nvfAr3(NVF_TR,{push:-3,lean:-.14,hop:10,u:-18,h:19,a:-.5,s:-2.5,lu:12,lh:12},{push:3,lean:-.25,hop:16,u:-19.5,h:21.5,a:-1,s:-4,lu:14,lh:14},{push:19,lean:.34,u:13.5,h:2,a:2.1,s:8,lu:4,lh:3},{push:18,lean:.3,hop:-1,u:12,h:1,a:2.5,s:7,lu:3,lh:3},{...NVF_TR,a:NVF_TAU-.5}),
   L:nvfAr3(NVF_LR,{push:-3,lean:-.14,hop:10,u:19,h:19,a:-.1,s:2,lu:-11,lh:11},{push:3,lean:-.25,hop:16,u:20,h:22,a:-.65,s:3,lu:-11,lh:13},{push:19,lean:.34,u:20,h:5,a:2.1,s:3,lu:-13,lh:6},{push:18,lean:.3,hop:-1,u:16,h:-1,a:2.6,s:2.5,lu:-13,lh:5})}];
if(typeof ATKB!=='undefined')ATKB.novice=[.41,.52,2.6,4.5,1.15,1.1,'#fff4c8'];
const nvfK=p=>p.nvK!==undefined?p.nvK:Math.floor(p.swingT||0)%3; // others: the count is not sent, so the second of the swing picks one
// how far into its swing a hero is: the plain attack, or the jump and slam for the Novice's own skill (its hit moment kept)
function nvfPhase(p){const k=actPhase(p);if(k<0)return [swingPhase(p),nvfK(p)];if(p.act.m!=='slash')return [-1,0];const h=ACT_M.slash.hit;return [k<h?k/h*.52:.52+(k-h)/(1-h)*.68,2];}
const nvfSide=p=>{const f=p.face<0?-1:1,k=p.back?1:-1;return {f,k,near:f>0,lead:k*f>0};};
HIT_STYLE.novice=()=>null;
{const _hp=hitPose;hitPose=function(p,phase,w){
  if(!p||p.cls!=='novice'||(actPhase(p)>=0&&p.act.m!=='slash'))return _hp.apply(this,arguments);
  if(!NVF.on||phase<0||(w&&(w.wt==='bow'||w.wt==='wand')))return null;
  const q=nvfPhase(p),o=nvfKeys(actPhase(p)>=0?q[0]:phase,NVF_ARM[q[1]][nvfSide(p).lead?'L':'T']),lift=(o.h-3)/9;
  return {push:o.push,lean:o.lean,hop:o.hop,sx:1,ang:o.a,lift,reach:o.u-11+lift*15,aim:true};};}
// what the body drawing (js/heroart2.js) needs to draw the arm with the weapon in its fist; null = as before
function rightArm(p,w){
  if(!NVF.on||p.cls!=='novice'||window.HERO_OLDART||window.FIT3_OFF||!HERO2_ON||p.sitting||p._rider||p.casting||p.dead||w.wt==='bow'||w.wt==='wand')return null;
  const S=nvfSide(p),R=S.lead?NVF_LR:NVF_TR,A=p.act&&p.act.m==='slash'?null:actPose(p);let o=null,o0=null;
  if(A){const k=actPhase(p),e=Math.min(1,k/.12,(1-k)/.14),m=(a,b)=>a+(b-a)*e;o={u:m(R.u,A.hx),h:m(R.h,-A.hy),a:m(R.a,A.ang),s:e*(A.hx>8?4:0),lu:m(R.lu,A.ox),lh:m(R.lh,-A.oy)};}
  else{const [q,n]=nvfPhase(p);if(q>=0){const K=NVF_ARM[n][S.lead?'L':'T'];o=nvfKeys(q,K);if(q>.41&&q<.72)o0=nvfKeys(Math.max(.41,q-.09),K);}}
  return {...S,w,o,o0,rest:R.a};}
// part 1 = the arm, 2 = the weapon and the fist (over the head when the arm is the near one), 0 = both
function rightArmDraw(v,W,C,restHand,part){const {x,by,bw}=v,o=W.o,f=W.f,sx=x+W.k*7.4*bw+(o?o.s*f:0),sy=by-12;let hx,hy,a=W.rest;
  const sh=typeof D8V!=='undefined'&&D8V&&D8V.side?W.k*7.4*(bw-1):0; // from the side the shoulders are close together
  if(o){hx=x+f*o.u+sh;hy=by-o.h;a=o.a;}else{[hx,hy]=restHand;a+=v.walk?v.wk*.12*f:Math.sin(now*2.2)*.02;}
  let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const MAX=15;if(d>MAX){hx=sx+dx*MAX/d;hy=sy+dy*MAX/d;dx=hx-sx;dy=hy-sy;d=MAX;}
  // the elbow: hangs down, out from the body
  const B=Math.max(5,d*.54),e=Math.sqrt(Math.max(0,B*B-d*d/4)),nx=-dy/d,ny=dx/d,s=ny>0?1:-1,ex=(sx+hx)/2+nx*e*s,ey=(sy+hy)/2+ny*e*s;
  if(part!==1&&W.o0){let d0=W.o0.a-o.a;d0=Math.max(-2.1,Math.min(2.1,d0));if(Math.abs(d0)>.12){const R=25,a1=(f>0?a:-a)-Math.PI/2,a0=a1+(f>0?d0:-d0),cc=a0>a1;ctx.fillStyle=W.col?rgba(W.col,.55):'rgba(255,246,220,.55)';ctx.beginPath();ctx.arc(hx,hy,R,a0,a1,cc);ctx.arc(hx,hy,R*.45,a1,a0,!cc);ctx.closePath();ctx.fill();
    const a2=a1+(a0-a1)*.4;ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(hx,hy,R+1,a2,a1,cc);ctx.arc(hx,hy,R*.8,a1,a2,!cc);ctx.closePath();ctx.fill();}
    // a stab leaves lines of speed along the blade instead (js/jobswing.js)
    else if(W.job){const g=Math.hypot(o.u-W.o0.u,o.h-W.o0.h);if(g>3){const c=f*Math.sin(a),n=-Math.cos(a),L=Math.min(30,10+g*2);ctx.strokeStyle=rgba(W.col,.7);ctx.lineCap='round';for(const [q,l,w] of [[-5,.7,1.2],[0,1,2],[5,.7,1.2]]){ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(hx+c*26-n*q,hy+n*26+c*q);ctx.lineTo(hx+c*(26-L*l)-n*q,hy+n*(26-L*l)+c*q);ctx.stroke();}}}}
  if(part!==1){ctx.save();ctx.translate(hx,hy);ctx.scale(f,1);ctx.rotate(a);drawWeaponShape(W.w,a);ctx.restore();}
  ctx.lineCap='round';ctx.lineJoin='round';
  if(part!==2){hbLimb([[sx,sy],[ex,ey],[hx,hy]],3.6,C.lo||C.up);hbLimb([[sx,sy],[sx+(ex-sx)*.9,sy+(ey-sy)*.9]],4.6,C.up);
    if(W.job&&(C.bell||C.cuff)){const l=Math.hypot(hx-ex,hy-ey)||1,c=(hx-ex)/l,n=(hy-ey)/l,X=(u,v)=>[ex+c*u*l-n*v,ey+n*u*l+c*v]; // a wide sleeve or a cuff at the wrist
      if(C.bell)ha([X(-.1,-2.4),[...X(.4,-2.8),...X(.86,-4.4)],[...X(.94,0),...X(.86,4.4)],[...X(.4,2.8),...X(-.1,2.4)]],C.up,[...X(0,-3),...X(0,3)],.7);
      if(C.cuff)haL([X(.78,C.bell?-3.8:-2),X(.78,C.bell?3.8:2)],C.cuff[C.bell?1:2],C.bell?1.5:2.6);}
    if(part===1)return [sx,sy,hx,hy];}
  const G=C.glove||v.skin,r=W.job&&C.r||2.7;ctx.beginPath();ctx.arc(hx,hy,r,0,7);ctx.fillStyle=G[2];ctx.fill();ctx.strokeStyle=G[5];ctx.lineWidth=.7;ctx.stroke();
  const ca=Math.cos(a),sa=Math.sin(a)*f;for(const q of [-.9,.6])haL([[hx+f*ca*2-sa*-q,hy+sa*f*2+ca*q],[hx-f*ca*.4-sa*-q,hy-sa*f*.4+ca*q]],G[4],.5);return [sx,sy,hx,hy];}
{const _ba=basicAttack;basicAttack=function(t){const r=_ba.apply(this,arguments);
  if(NVF.on&&P&&P.cls==='novice'&&P.meleeHit&&P.swingT===now){P.nvK=P.nvT&&now-P.nvT<3?((P.nvK|0)+1)%3:0;P.nvT=now;
    P.swingDur=Math.min(NVF.DUR,Math.max(.16,S.delay*.62));P.meleeHit.at=now+P.swingDur*NVF_HIT;}
  return r;};}
// the monster is pushed further back (seen only: where it stands does not change)
{const _kn=knock;knock=function(m,src){const r=_kn.apply(this,arguments);m.kbA=NVF.on&&src===P&&P.cls==='novice'?(P.nvK===2?15:10):0;return r;};}
{const _mi=meleeImpact;meleeImpact=function(force){const h=P&&P.meleeHit,r=_mi.apply(this,arguments);
  if(!NVF.on||!h||P.meleeHit===h||P.cls!=='novice'||!h.t||!h.t.d)return r;
  try{const t=h.t,big=P.nvK===2,H=typeof fxSz==='function'?fxSz(t):14,left=t.x-t.y<P.x-P.y;
    fxF({k:'crescent',x:t.x,y:t.y,ang:P.nvK===1?(left?-2.2:-.9):left?2.2:.5,r:big?30:23,w:big?9:6,col:big?'#ffc04a':'#ffe6a8',dur:.24,h:H});
    if(big){fxF({k:'flare',x:t.x,y:t.y,col:'#ffe08a',r:28,dur:.24,h:H});fx.push({k:'poof',x:t.x,y:t.y,col:'#d8c8a0',t0:now,dur:.4});}
  }catch(e){}return r;};}
/* ---- a truer three-quarter turn (owner: "it must show the up-right, up-left, down-right and down-left sides") ---- */
if(typeof HERO_TURN!=='undefined')HERO_TURN.novice=1.55;
