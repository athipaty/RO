"use strict";
/* ================= heroes in eight directions (v2.3.820, owner request) =================
   A hero was drawn from four sides (down-right, down-left, up-right, up-left). Now also straight down (the whole face),
   straight up (the whole back) and from the side, left and right, for every job: standing, walking, casting, shooting,
   skills and every swing.
     d8Track   which way somebody really goes or strikes, on the screen (0 right, 1 down-right, 2 down ... 7 up-right)
     drawPlayer  picks the picture: a turn runs round through the pictures between, it never snaps
     D8V       the picture being drawn: {d, side, dir (1 to you, -1 away, 0 otherwise), f}; null = as before
     from the side: the body is slimmer and the head is a true profile (haFaceSide, haHairSide)
     to you and away: d8Proj draws a swing foreshortened, down or up the screen
   (v2.3.821) sitting (d8SitLegs, d8Rest) and riding (d8Ride: the way the mount really goes, js/mount3d.js) have all eight too.
   Nothing is sent: everyone's direction comes from how they move and strike. Lying down and the pictures in the menus keep
   their old sides. window.DIR8_OFF shows the four sides. Looks only. */
const D8={m:new Map(),TURN:.16,snap:0};
let D8V=null;
const d8Key=p=>p===P||(P&&p&&p.name===P.name)?'me':p&&p.name||null;
const d8Base=(f,b)=>b?(f<0?5:7):(f<0?3:1);
function d8Rec(key,f,b){let r=D8.m.get(key);if(!r){if(D8.m.size>300)D8.m.clear();const d=d8Base(f,b);D8.m.set(key,r={d,hx:0,hy:0,y0:d*Math.PI/4,to:d,t:-9});}return r;}
// a direction on the screen into one of the eight, a little unwilling to leave the one it has
function d8Turn(r,sx,sy){const a=Math.atan2(sy*1.4,sx),c=r.d*Math.PI/4;let e=a-c;e-=Math.round(e/(2*Math.PI))*2*Math.PI;if(Math.abs(e)>.5)r.d=(Math.round(a/(Math.PI/4))+8)%8;}
const d8Fits=(d,f,b)=>d===0?f>=0:d===4?f<0:d===2?!b:d===6?!!b:d===d8Base(f,b);
function d8Track(r,x,y,moving){const dx=x-r.x,dy=y-r.y,d=Math.hypot(dx,dy);r.x=x;r.y=y;if(!moving||!(d>.05&&d<80))return;
  let sx=dx-dy,sy=(dx+dy)/2;const n=Math.hypot(sx,sy)||1;sx/=n;sy/=n;const k=r.hx||r.hy?Math.min(1,Math.max(.3,1-Math.exp(-(now-(r.at||0))/.045))):1;r.at=now;r.hx+=(sx-r.hx)*k;r.hy+=(sy-r.hy)*k;const m=Math.hypot(r.hx,r.hy)||1;r.hx/=m;r.hy/=m;d8Turn(r,r.hx,r.hy);}
// the direction somebody has now; striking they face the one they strike
function d8Of(key,f,b,lgT,lgX,lgY){const r=d8Rec(key,f,b);
  if(lgT&&now-lgT<.62&&(lgX||lgY)){if(r.lg!==lgT){r.lg=lgT;d8Turn(r,lgX,lgY);r.hx=0;r.hy=0;}return r;}
  if(!d8Fits(r.d,f,b)){r.d=d8Base(f,b);r.hx=r.hy=0;}return r;}
function d8Yaw(r){if(r.d!==r.to){const y=d8YawNow(r);r.y0=y;r.to=r.d;r.t=now;}return D8.snap?r.to*Math.PI/4:d8YawNow(r);}
function d8YawNow(r){const k=(now-r.t)/D8.TURN,z=r.to*Math.PI/4;if(!(k>=0&&k<1))return z;let e=z-r.y0;e-=Math.round(e/(2*Math.PI))*2*Math.PI;return r.y0+e*k*k*(3-2*k);}
function d8View(yaw){const c=Math.cos(yaw),s=Math.sin(yaw),d=((Math.round(yaw/(Math.PI/4))%8)+8)%8;
  if(Math.abs(s)<.36)return {d,side:1,dir:0,f:c<0?-1:1,bk:false,yaw};
  const f=Math.abs(c)>.69?(c<0?-1:1):c/.7071;return {d,side:0,dir:Math.abs(c)<.36?(s<0?-1:1):0,f,bk:s<0,yaw};}
const d8Has=p=>!window.DIR8_OFF&&p&&!p.held&&!p.stand&&!p.dead&&CLASSES[p.cls]&&(p.cls==='warden'||Object.prototype.hasOwnProperty.call(HBJ,p.cls))&&!window.HERO_OLDART&&!window.FIT3_OFF&&HERO2_ON?d8Key(p):null;
{const _dp=drawPlayer;drawPlayer=function(p){
  const key=!(p&&p._rider)&&!(p===P?typeof riding==='function'&&riding():p&&p.riding)?d8Has(p):null;
  if(!key){if(!D8V)return _dp.apply(this,arguments);const v0=D8V;D8V=null;try{return _dp.apply(this,arguments);}finally{D8V=v0;}}
  const f0=p.face,b0=p.back,v0=D8V,r=d8Of(key,f0,b0,p.lungeT,p.lgX,p.lgY),v=d8View(d8Yaw(r));
  v.hx=r.hx;v.hy=r.hy;if(v.dir&&Math.abs(v.f)<.06)v.f=f0<0?-.04:.04;
  D8V=v;p.face=v.f<0?-1:1;p.back=v.bk;
  try{return _dp.apply(this,arguments);}finally{D8V=v0;p.face=f0;p.back=b0;}};}
/* ---- riding ---- */
// the mount standing still keeps the way it went (js/mount3d.js turned it to one of the four corners): p with that heading on the ground
function d8Mount(p){const key=!p.moving&&p.head==null?d8Has(p):null;if(!key)return p;const a=d8Of(key,p.face,p.back).d*Math.PI/4,sx=Math.cos(a),sy=Math.sin(a)/1.4;return Object.assign(Object.create(p),{head:Math.atan2(2*sy-sx,2*sy+sx)});}
// the rider (js/mount.js): turned with the mount, all the way round
function d8Ride(p,go){if(!d8Has(p)||typeof M3==='undefined'||!M3.seat)return go(p);const v=d8View(M3.yaw),v0=D8V;v.hx=v.hy=0;if(v.dir&&Math.abs(v.f)<.06)v.f=v.f<0?-.04:.04;D8V=v;try{return go(Object.assign({},p,{face:v.f<0?-1:1,back:v.bk}));}finally{D8V=v0;}}
const d8Lean=()=>D8V&&D8V.dir?Math.abs(D8V.f)*.5:1; // leaning forward hardly shows straight on

/* ---- sitting and riding: legs and hands from the side, straight on and from behind ---- */
// knee and foot of the near leg (A) and the far one (B): forward, out to the side, up from the ground; the hands: on the knee (1) or where
const D8_SIT={cross:{A:[[4,10,3.4],[6.5,-3,1.4]],B:[[4,10,3.4],[7.5,-3,1]],h:[1,1]},lotus:{A:[[4,10,3],[5,-3.4,3]],B:[[4,10,3],[6,-3.4,2.4]],h:[1,1]},knees:{A:[[8,3.6,10.6],[11,3.6,1.6]],B:[[8,3.6,10.6],[11,3.6,1.6]],h:[1,1]},
  seiza:{A:[[9.5,3.4,2.4],[-7,3.2,1.2]],B:[[9.5,3.4,2.4],[-7,3.2,1.2]],h:[[5,2.6,6],[5,2.6,6]]},wide:{A:[[6.5,10,7.4],[10,12.6,1.6]],B:[[6.5,10,7.4],[10,12.6,1.6]],h:[1,1]},kneel:{A:[[8,4,10],[9,4,1.6]],B:[[2.4,4.6,2],[-9.5,4.4,1.4]],h:[1,[2,6.4,6]]},
  squat:{A:[[8,7.6,10],[5,6.6,1.6]],B:[[8,7.6,10],[5,6.6,1.6]],h:[1,1]},side:{A:[[8,2,2.6],[-1,8,1.4]],B:[[9,-1,2],[3,-9,1.2]],h:[[5,3,6],[-3,9,1.6]]},stretch:{A:[[8,4.4,10],[9.5,4.4,1.6]],B:[[9.5,3.8,3],[17.5,4,2.6]],h:[1,[-7,8,2]]}};
// (forward, out, up) on the screen; k: that side of the body
function d8At(x,y,sf,k,q){const c=Math.cos(D8V.yaw),s=Math.sin(D8V.yaw);return [x+q[0]*c+k*q[1]*Math.abs(s),y+q[0]*.5*s+(k===sf?1:-1)*q[1]*.26*Math.abs(c)-q[2]];}
function d8SitLegs(x,y,by,sf,kind,D,B,G,part){const K=D8_SIT[kind]||D8_SIT.cross,away=D8V.dir<0;for(const k of [-sf,sf]){const near=k===sf||D8V.dir;if((away?0:near?1:0)!==part)continue;
    const q=k===sf?K.A:K.B,h=d8At(x,by+2,sf,k,[0,3.2,0]),kn=d8At(x,y,sf,k,q[0]),ft=d8At(x,y,sf,k,q[1]),back=q[1][0]<q[0][0]-6,shin=()=>{hbLimb([kn,ft],G?4.4:4.6,G?B:D);if(!G)hbLimb([[kn[0]*.45+ft[0]*.55,kn[1]*.45+ft[1]*.55],ft],4.8,B);else haL([[ft[0]-2,ft[1]-2],[ft[0]+2,ft[1]-2]],G[2],.8);},
      foot=()=>{if(D8V.side)hbShoe(ft[0]+sf*(back?-1.4:1),ft[1]+.2,back?-sf:sf,B,kind==='stretch'&&k!==sf);else ha([[ft[0]-2.8,ft[1]+.6],[ft[0]-3,ft[1]-3.4,ft[0],ft[1]-3.4],[ft[0]+3,ft[1]-3.4,ft[0]+2.8,ft[1]+.6],[ft[0]+2.6,ft[1]+2.2,ft[0],ft[1]+2.2],[ft[0]-2.6,ft[1]+2.2,ft[0]-2.8,ft[1]+.6]],B,[ft[0]-1,ft[1]-3,ft[0]+1,ft[1]+2],.7,[[0,1],[.45,2],[1,4]]);};
    if(back){foot();shin();hbLimb([h,kn],5,D);}else{hbLimb([h,kn],5,D);shin();foot();}
    if(G){ctx.beginPath();ctx.arc(kn[0],kn[1]-.4,2.7,0,7);ctx.fillStyle=B[1];ctx.fill();ctx.strokeStyle=B[5];ctx.lineWidth=.7;ctx.stroke();haL([[kn[0]-2,kn[1]-.2],[kn[0],kn[1]-1.6],[kn[0]+2,kn[1]-.2]],G[2],.7);}}}
// where a hand rests; null: as in the four old sides
function d8Rest(k,opt,x,y,by,sf,kind){if(!D8V.side&&!D8V.dir)return null;const i=k===sf?0:1,h=opt.hands&&opt.hands[i],S=D8V.side;
  if(opt.ride){if(!h)return null;const u=h[0];if(S)return [x+sf*(u>0?u*.82+1:h[1]<-5?u*.8:u*.3),by+h[1]-(i?1:0)];return u>0?(D8V.dir>0?[x+k*3.2,by+h[1]]:[x+k*7.6,by-3]):[x+k*Math.abs(u),by+h[1]];}
  const P=opt.sitPose;if(P&&P.hands2){const [u,v]=P.hands2[i],m=Math.abs(u);return S?[x+sf*(m<3?6+(i?-.6:.6):Math.max(5,m*.9)),by+v]:[x+k*(m<3?(D8V.dir>0?1.5:7):m),by+v+(D8V.dir>0?1:0)];} // held its own way: praying, a raised hand
  const K=D8_SIT[(P&&P.legs)||kind]||D8_SIT.cross,q=K.h[i],n=(i?K.B:K.A)[0];return d8At(x,y,sf,k,q===1?[n[0]-1.4,n[1]*.94,n[2]+2.6]:q);}
// your hero: how it moves, or where it was told to look
{const _up=update;update=function(){const r=_up.apply(this,arguments);if(P)try{const q=d8Rec('me',P.face,P.back);if(q.x===undefined){q.x=P.x;q.y=P.y;}d8Track(q,P.x,P.y,P.moving);}catch(e){}return r;};}
{const _ft=faceTo;faceTo=function(e,dx,dy){const r=_ft.apply(this,arguments);if(e===P&&Math.hypot(dx,dy)>1){const q=d8Rec('me',P.face,P.back);d8Turn(q,dx-dy,(dx+dy)/2);q.hx=q.hy=0;}return r;};}
if(typeof netTick==='function'){const _nt=netTick;netTick=function(){const r=_nt.apply(this,arguments);try{for(const o of NET.others.values()){const q=d8Rec(o.n,o.face,o.back);if(q.x===undefined){q.x=o.rx;q.y=o.ry;}d8Track(q,o.rx,o.ry,o.moving);}}catch(e){}return r;};}
// the pushcart turns with the hero (js/cart.js, js/cart3d.js know all eight)
{const _h4=heroDir4;heroDir4=function(p){return D8V?D8V.d:_h4.apply(this,arguments);};}

/* ---- a swing seen from the front or from behind ---- */
// o: a pose of js/novicefeel.js (u forward, h up, a the weapon's angle); k: the side of the weapon hand on the screen
function d8Proj(o,k,lead,dir){const w=o.u-(lead?7.4:-7.4),t=Math.max(-1,Math.min(1,w/14)),F=Math.sin(o.a),U=Math.cos(o.a);
  const far=dir<0,lat=k*(8.6-(t>0?(far?17:8.4)*t:2.2*t)),vx=k*(.3*Math.max(0,U)-(F>0?(far?.95:.75)*F:.42*F)), // away from you it swings wide, or the head would hide it
   vy=-U*.94+dir*F*.62;
  return {x:lat,y:-o.h*.94+dir*w*.42,vx,vy,back:w*dir<-1};}
const d8Left=(o,k,lead,dir)=>{const w=o.lu-(lead?-7.4:7.4),t=Math.max(-1,Math.min(1,w/14));
  if(o.g>.5){const q=d8Proj(o,k,lead,dir);return [q.x-q.vx*5-k*1.5,q.y-q.vy*5];}return [-k*(8.8-(t>0?6*t:3*t)),-o.lh*.94+dir*w*.42];};
function d8Arm(v,W,C,restHand,part){const {x,by,bw}=v,o=W.o,k=W.k,dir=W.dir,sx=x+k*7.4*bw,sy=by-12;let hx,hy,vx,vy;
  if(o){const q=d8Proj(o,k,W.lead,dir);const e=W.e,a=Math.abs(W.rest)>1?.95:.42;hx=x+q.x*e+k*9.9*bw*(1-e);hy=by+q.y*e-3*(1-e);vx=q.vx*e+k*Math.sin(a)*(1-e);vy=q.vy*e-Math.cos(a)*(1-e);}
  else{[hx,hy]=restHand;const a=(Math.abs(W.rest)>1?.95:.42)+(v.walk?v.wk*.1:Math.sin(now*2.2)*.02);vx=k*Math.sin(a);vy=-Math.cos(a);}
  let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;if(d>15){hx=sx+dx*15/d;hy=sy+dy*15/d;dx=hx-sx;dy=hy-sy;d=15;}
  const B=Math.max(5,d*.54),e=Math.sqrt(Math.max(0,B*B-d*d/4)),s=k*dy>0?-1:1,ex=(sx+hx)/2-dy/d*e*s*1,ey=(sy+hy)/2+dx/d*e*s,L=Math.hypot(vx,vy)||1,ang=Math.atan2(vx,-vy),len=Math.max(.8,Math.min(1,L));
  if(part!==1&&W.o0){const T=[],N=8;let far=0;for(let i=0;i<=N;i++){const m={},u=i/N;for(const n of ['u','h','a'])m[n]=W.o0[n]+(o[n]-W.o0[n])*u;const q=d8Proj(m,k,W.lead,dir),z=Math.max(1,.95/(Math.hypot(q.vx,q.vy)||1));q.vx*=z;q.vy*=z;T.push([x+q.x+q.vx*27,by+q.y+q.vy*27,x+q.x+q.vx*12,by+q.y+q.vy*12]);}
    far=Math.hypot(T[N][0]-T[0][0],T[N][1]-T[0][1]);if(far>5){const fan=(a,c)=>{ctx.beginPath();T.slice(a).forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));T.slice(a).reverse().forEach(q=>ctx.lineTo(q[0]+(q[2]-q[0])*c,q[1]+(q[3]-q[1])*c));ctx.closePath();ctx.fill();};
      ctx.fillStyle=W.col?rgba(W.col,.55):'rgba(255,246,220,.55)';fan(2,1);ctx.fillStyle='rgba(255,255,255,.8)';fan(5,.4);}}
  if(part!==1){ctx.save();ctx.translate(hx,hy);ctx.rotate(ang);ctx.scale(-k,len);drawWeaponShape(W.w,o?o.a:0);ctx.restore();}
  ctx.lineCap='round';ctx.lineJoin='round';
  if(part!==2){hbLimb([[sx,sy],[ex,ey],[hx,hy]],3.6,C.lo||C.up);hbLimb([[sx,sy],[sx+(ex-sx)*.9,sy+(ey-sy)*.9]],4.6,C.up);
    if(W.job&&(C.bell||C.cuff)){const l=Math.hypot(hx-ex,hy-ey)||1,c=(hx-ex)/l,n=(hy-ey)/l,X=(u,w)=>[ex+c*u*l-n*w,ey+n*u*l+c*w];
      if(C.bell)ha([X(-.1,-2.4),[...X(.4,-2.8),...X(.86,-4.4)],[...X(.94,0),...X(.86,4.4)],[...X(.4,2.8),...X(-.1,2.4)]],C.up,[...X(0,-3),...X(0,3)],.7);
      if(C.cuff)haL([X(.78,C.bell?-3.8:-2),X(.78,C.bell?3.8:2)],C.cuff[C.bell?1:2],C.bell?1.5:2.6);}
    if(part===1)return [sx,sy,hx,hy];}
  const G=C.glove||v.skin,r=W.job&&C.r||2.7;ctx.beginPath();ctx.arc(hx,hy,r,0,7);ctx.fillStyle=G[2];ctx.fill();ctx.strokeStyle=G[5];ctx.lineWidth=.7;ctx.stroke();for(const q of [-.9,.6])haL([[hx-1.8,hy+q],[hx+1.8,hy+q]],G[4],.5);return [sx,sy,hx,hy];}
{const _ra=rightArm;rightArm=function(){const W=_ra.apply(this,arguments);if(!W||!D8V||!D8V.dir&&!D8V.side)return W;
  // e: how far from the resting pose (0) the motion is, so it starts and ends in the pose the hero stands in
  const p=arguments[0],k=actPhase(p),q=k>=0?k:swingPhase(p),e=W.e=W.o?Math.max(0,k>=0?Math.min(1,k/.12,(1-k)/.14):Math.min(1,q/.2,(1.2-q)/.35)):0;
  if(D8V.side){const axe=Math.abs(W.rest)>1,R=W.near?(axe?-1.35:-.85):(axe?1.25:.85),d=R-W.rest;W.rest=R;W.fwd=W.near?-1.5:4.5;if(W.o){W.o.a+=d*(1-e);W.o.u-=(W.near?0:1)*(1-e);}return W;}
  W.dir=D8V.dir;W.near=W.o?!d8Proj(W.o,W.k,W.lead,W.dir).back:true;if(W.late)W.late=W.near;return W;};}
{const _rd=rightArmDraw;rightArmDraw=function(v,W){return W.dir?d8Arm.apply(this,arguments):_rd.apply(this,arguments);};}
// where the tip of the weapon is at the blow, for the flash (js/atkbody.js)
function d8Tip(p,hp,L,wand){if(wand){const q=d8Wand(p,hp.ang,hp.lift||0,hp.reach||0);return [q.x+Math.sin(q.a)*L*q.l,q.y-Math.cos(q.a)*L*q.l];}const S=nvfSide(p),l=hp.lift||0,q=d8Proj({u:(hp.reach||0)+11-l*15,h:3+l*9,a:hp.ang},S.k,S.lead,D8V.dir);return [q.x+q.vx*L,q.y+q.vy*L];}
// a wand's blow, and the bow drawn, up or down the screen
function d8Wand(p,ang,lift,reach){const f=p.face<0?-1:1,D=D8V.dir,F=Math.sin(ang),U=Math.cos(ang),t=Math.max(0,Math.min(1,(reach+1)/9)),vx=f*(.3+.3*Math.max(0,F)),vy=-U*.94+D*F*.62;
  return {x:f*(9-lift*3-4*t),y:-3-lift*9+D*5*t,a:Math.atan2(vx,-vy),l:Math.max(.8,Math.min(1,Math.hypot(vx,vy))),back:D<0&&F>.6};}
function d8Bow(x,by,f,D,up,recoil,BS){return [x+f*(9+(D>0?-6:3)*up),by-4+D*((D>0?5:19)*up-recoil),D*1.3*up+BS.tilt*.25*up];}
{const _bp=bowPose;bowPose=function(){const o=_bp.apply(this,arguments);if(o&&D8V&&D8V.dir){o.lean=(o.lean||0)*.15;o.push=(o.push||0)*.2;}return o;};}
// where the other hand goes while the right one strikes
function d8Hand(W,x,by,sf){const o=W.o;if(W.dir){const q=d8Left(o,W.k,W.lead,W.dir);return [x+q[0],by+q[1]];}return [x+sf*o.lu+(D8V&&D8V.side?-W.k*7.4*(D8_ARM-1):0),by-o.lh];}
const D8_ARM=.34; // from the side the shoulders are this close together
// leaning is for the sides: towards you or away the hero dips instead
{const _hp=hitPose;hitPose=function(){const o=_hp.apply(this,arguments);if(o&&D8V&&D8V.dir&&o.lean)o.lean*=.12;return o;};}

/* ---- the light of a skill (js/skillact.js) goes the way the hero looks ---- */
const D8_TURNED=new Set(['slash','cleave','coin','thrust','bash','charge','combo','shoot','kneel']); // drawn forward: turned to point down or up the screen
{const _aw=actWhere;actWhere=function(p,o){const w=_aw.apply(this,arguments);if(!D8V||!D8V.dir||D8_TURNED.has(p.act.m))return w;
  const S=nvfSide(p),D=D8V.dir,by=p.y-9-o.hop+D*o.push*.7,q=d8Proj({u:o.hx,h:-o.hy,a:o.ang},S.k,S.lead,D),l=d8Left({lu:o.ox,lh:-o.oy},S.k,S.lead,D);
  if(baseOf(p.cls)==='arcanist'){const i=(-3-o.hy)/9,z=d8Wand(p,o.ang,i,o.hx-11+i*15),hx=p.x+z.x,hy=p.y-9-o.hop+D*o.push*.7+z.y;return {f:w.f,hx,hy,ox:p.x+l[0],oy:by+l[1],tx:hx+Math.sin(z.a)*20,ty:hy-Math.cos(z.a)*20,bx:p.x,by};}
  return {f:w.f,hx:p.x+q.x,hy:by+q.y,ox:p.x+l[0],oy:by+l[1],tx:p.x+q.x+q.vx*22,ty:by+q.y+q.vy*22,bx:p.x,by};};}
{const _af=actFront;actFront=function(p){const m=D8V&&D8V.dir&&actPhase(p)>=0?p.act.m:null;if(!m)return _af.apply(this,arguments);
  const f=p.face<0?-1:1,D=D8V.dir;ctx.save();
  if(D8_TURNED.has(m)){ctx.translate(p.x,p.y-14);ctx.rotate(D*f*Math.PI/2);ctx.scale(.8,.9);ctx.translate(-p.x,14-p.y);}
  else if(m==='slam'&&actPhase(p)>=ACT_M.slam.hit)ctx.translate(-f*30,D*15);
  try{return _af.apply(this,arguments);}finally{ctx.restore();}};}
{const _ag=actGround;actGround=function(p){const m=D8V&&D8V.dir&&actPhase(p)>=0?p.act.m:null;if(m!=='slam'&&m!=='plant')return _ag.apply(this,arguments);
  const f=p.face<0?-1:1,d=m==='slam'?28:18;ctx.save();ctx.translate(-f*d,D8V.dir*d*.5);try{return _ag.apply(this,arguments);}finally{ctx.restore();}};}

/* ---- the head from the side: u goes forward, v down ---- */
function haFaceSide(hx,hy,s,L,H,o){const fem=(L.body|0)===2||(L.body|0)===4,line=haMix(L.skin,'#4a2018',.74),X=(u,v)=>[hx+u*s,hy+v];
  const face=[X(-8,-7),[...X(-4,-14),...X(4,-13)],[...X(9.4,-11.5),...X(10.3,-4.6)],[...X(10.7,-1.6),...X(10.4,.8)],[...X(11.4,2.6),...X(12.7,4.3)],[...X(12.9,5.5),...X(11,5.7)],[...X(11.6,7),...X(10.8,7.8)],[...X(11.2,11.4),...X(7,11.9)],[...X(0,12.4),...X(-5,7.4)],[...X(-9,3),...X(-8,-7)]];
  haPath(face);ctx.closePath();if(HA.flat)ctx.fillStyle=L.skin;else{const G=ctx.createRadialGradient(hx+s*5,hy,2,hx+s*3,hy+1,15);G.addColorStop(0,haMix(L.skin,'#fff6ea',.5));G.addColorStop(.55,L.skin);G.addColorStop(1,haMix(L.skin,'#b06a48',.3));ctx.fillStyle=G;}ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=.75;ctx.stroke();
  const cx=hx+s*6.7,ey=hy+4,W=fem?1.95:1.8,h=fem?3.2:2.9,E=(u,v)=>[cx+u*s,ey+v],blink=HA.eyes?HA.eyes<0:((now+(L.seed||0))%4.2)<.12,dk=haMix(L.eye,'#120a24',.72);
  ctx.fillStyle=fem?'rgba(236,110,96,.24)':'rgba(220,120,90,.12)';ctx.beginPath();ctx.ellipse(hx+s*4.6,hy+8.4,2.4,1.4,0,0,7);ctx.fill();
  if(o.down||blink||o.shut){ctx.strokeStyle=H[5];ctx.lineWidth=1.05;ctx.beginPath();ctx.moveTo(...E(-W,.6));ctx.quadraticCurveTo(...E(0,o.shut?-1.6:1.8),...E(W,.6));ctx.stroke();}
  else{const eye=[E(-W,-1.4),[...E(-W,2.4),...E(-.2,h)],[...E(W*.9,h*.8),...E(W,-.6)],[...E(W-.1,-h),...E(.4,-h-.1)],[...E(-W+.1,-h),...E(-W,-1.4)]];ctx.save();haPath(eye);ctx.closePath();ctx.fillStyle='#fffdf8';ctx.fill();ctx.clip();
    const g=ctx.createLinearGradient(0,ey-3.4,0,ey+3.9);g.addColorStop(0,dk);g.addColorStop(.5,L.eye);g.addColorStop(1,haMix(L.eye,'#fffbe0',.22));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(cx+s*.55,ey+.2,W*.72,h*.98,0,0,7);ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=.5;ctx.stroke();
    ctx.fillStyle=haMix(L.eye,'#08040e',.9);ctx.beginPath();ctx.ellipse(cx+s*.7,ey+.2,W*.36,1.5,0,0,7);ctx.fill();ctx.fillStyle='rgba(40,20,60,.28)';ctx.fillRect(cx-4,ey-5,8,2.5);ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(cx+s*.2,ey-1.1,.62,.85,0,0,7);ctx.fill();ctx.restore();
    const q=fem?.8:0;haPath([E(W+.2,-1.9),[...E(.8,-3.7-q*.4),...E(-W+.2,-3)],E(-W-.7-q,-2.3-q*.6),[...E(-W-.2,-1.8),...E(-W,-1)],[...E(-W+.7,-2.4),...E(W+.2,-1.9)]]);ctx.closePath();ctx.fillStyle=H[5];ctx.fill();}
  haPath(fem?[E(2.4,-4.6),[...E(-.4,-6.2),...E(-2.8,-5.3)],[...E(-.4,-5.4),...E(2.4,-3.9)]]:[E(2.7,-4.2),[...E(-.4,-6),...E(-3,-5.3)],E(-2.8,-4.7),[...E(-.3,-4.9),...E(2.6,-2.9)]]);ctx.closePath();ctx.fillStyle=H[4];ctx.fill();
  ctx.strokeStyle=haMix(L.skin,'#5a2418',.8);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(...X(10.9,o.shout?8.4:8));if(o.shout)ctx.lineTo(...X(8.2,8.9));else ctx.quadraticCurveTo(...X(9.4,o.down?7.8:9.1),...X(7.9,8.3));ctx.stroke();
  return face;}
// twelve heads of hair from the side: top (from the brow over the crown to the back), nape (down and in to the ear), fr (the fringe)
const HS_TOP={dome:[[11.6,-7,-.08],[7,-13,-.14],[-1,-15.3,-.12],[-9.6,-12,-.14],[-13.6,-4,-.12]],flat:[[11.2,-7,-.08],[6.6,-11.2,-.14],[-1,-13.2,-.12],[-9,-10.8,-.14],[-13,-4,-.12]],
    spiky:[[12.6,-7.6],[8.4,-9.4],[9.6,-14.8],[3.6,-13.8],[1,-18.4],[-4,-14.6],[-9.6,-16.4],[-10.2,-11],[-15.8,-9.6],[-13.2,-4.6]],curl:[[13,-5,-.5],[11.6,-10.4,-.5],[7,-14.4,-.5],[1,-16.4,-.5],[-5,-15.6,-.5],[-10.4,-12.6,-.5],[-14,-7.4,-.5],[-15,-1.6,-.5]]},
  HS_NAPE={nape:[[-13.6,3.6,-.06],[-10.8,9.4],[-8.8,7.4],[-6.6,9],[-5.2,3,.1],[-4.6,-.6]],spiky:[[-17,1.4],[-13.4,3.6],[-14.6,8.8],[-10,7.6],[-8.4,11.4],[-5.6,6],[-4.6,-.6]],
    sweep:[[-13.8,3,-.06],[-12.6,9.4],[-9.8,8],[-7.4,11.6],[-5,7],[-4.4,-.6]],bob:[[-15.4,4,-.14],[-13.6,11.4,-.16],[-7,12.4,-.05],[-.6,11,-.1],[.6,3,-.06],[1.4,-1.6]],
    long:[[-15,5,-.06],[-16,18,-.04],[-12.8,16],[-11,21.6],[-7.4,17.6],[-4,20.4],[-1.4,12,-.04],[.6,3,-.06],[1.4,-1.6]],curl:[[-15,4,-.5],[-13.4,9.4,-.55],[-8.6,12.2,-.55],[-3.4,11,-.55],[-.4,6.4,-.5],[1.2,1.6,-.45],[2,-2]],
    wavy:[[-15.4,3.4,-.24],[-14,9,.24],[-17.4,15,-.3],[-14,20,.2],[-12.6,23.6,.1],[-8.4,19.4],[-4.6,22.4],[-1.8,14,-.2],[.4,7,.2],[1.4,-1.6,-.1]]},
  HS_FR={spiky:[[-1,5.4],[.8,-3],[4.4,.8],[5.6,-5.4],[9,-1.2],[11.4,-4]],split:[[-.4,6.8,.06],[1,-3.4],[4,-1],[6.4,-6.4],[9.4,-2],[11.4,-4.6]],side:[[-.8,5.8],[1,-3.4],[6,.6],[6.6,-5.4],[10,-1.6],[11.6,-4.4]],blunt:[[-1.2,6.4],[.6,-2],[4,-1.2,.05],[4.8,-3.2],[8,-1.2,.05],[8.8,-3.4],[11.4,-1.8,.05]],
    crop:[[-1.2,3.2],[.6,-4.4],[3.6,-2.6],[5.2,-6],[8.2,-3],[11,-5]],curl:[[-1.4,3.8,-.5],[1.4,-1.6,-.6],[5.4,-2.6,-.6],[9,-2.8,-.6],[12.2,-3,-.5]],bare:[[-1.4,2.4],[-.2,-4,.1],[4,-7,.05],[10.4,-6.8]],sweep:[[-1,4.6],[.6,-3.6],[4.6,-.4],[7.6,-1.4],[10.8,6.6,.12],[13,2.6,-.1],[12.6,-4]]};
const HS_HAIR=[['spiky','spiky','spiky'],['dome','long','split'],['dome','nape','side'],['dome','nape','blunt'],['dome','bob','blunt'],['curl','curl','curl'],['dome','nape','side'],['dome','nape','crop'],['dome','nape','split'],['flat','nape','bare'],['dome','sweep','sweep'],['dome','wavy','split']];
const HS_COVER=new Set(['bob','long','curl','wavy']); // hair over the ear
function haEar(hx,hy,s,skin){const line=haMix(skin,'#4a2018',.74),x=hx-s*2,y=hy+3.6;ctx.beginPath();ctx.ellipse(x,y,2.7,3.5,s*-.15,0,7);ctx.fillStyle=haMix(skin,'#c85a48',.1);ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=.7;ctx.stroke();haL([[x+s*1,y-1.8],[x-s*1.6,y-1.4,x-s*.6,y+1.2]],line,.55);}
function haHairSide(hx,hy,s,H,t,walk,face,Y,hat,skin){const {map,X}=haHair(hx,hy,s,H,0,t,walk),i=Math.max(0,HA_HAIR.indexOf(Y)),K=HS_HAIR[i]||HS_HAIR[0],w=Math.sin(t*3)*.8+(walk?1.6+Math.sin(walk*12-.6)*1.4:0),b=-.16*s,HH=Y.shaved?[H[2],H[3],H[3],H[4],H[4],H[5]]:H;
  if(Y.x==='tail')haLockTail(X,H,-11.4,-5.6,-22-w,-2,-18.6-w*1.6,17,5);
  if(Y.x==='bun'&&!hat)haBun((u,v)=>X(u-6.4,v+3.4),H,hx-s*6.4,hy+3.4,s);
  const flow=q=>q[1]>10?[q[0]-w*.14*(q[1]-8)*.4,q[1],...q.slice(2)]:q,P=[[HS_FR[K[2]][HS_FR[K[2]].length-1][0],HS_FR[K[2]][HS_FR[K[2]].length-1][1]],...HS_TOP[hat?'flat':K[0]],...HS_NAPE[K[1]].map(flow),...HS_FR[K[2]]].map(q=>q[2]===undefined?q:[q[0],q[1],-q[2]]); // (the lists turn the other way than HA_CAP)
  if(!Y.shaved&&!HA.flat){ctx.save();haPath(face);ctx.clip();ctx.translate(s*.6,1.6);haPath(haLocks(map(P),b));ctx.closePath();ctx.fillStyle='rgba(120,44,52,.32)';ctx.fill();ctx.restore();}
  if(!HS_COVER.has(K[1]))haEar(hx,hy,s,skin);
  const cap=haLocks(map(P),b);ha(cap,HH,[hx-s*9,hy-17,hx+s*4,hy+10],.8,[[0,1],[.36,2],[.7,2],[1,4]]);
  if(!HA.flat){ctx.save();haPath(cap);ctx.clip();const lo=K[1]==='long'||K[1]==='wavy'?9:0;
    if(!Y.round&&!Y.shaved)for(const q of [[1,-13,-8,-9,-11.4,2],[1.4,-13,-5,-7,-8,6+lo],[2,-13,-1,-7,-4.4+(lo?1:0),3+lo],[2.6,-13,2.4,-8,2.2,-1],[3.4,-13,7,-9,8,-4]])haL([X(q[0],q[1]),[...X(q[2],q[3]),...X(q[4],q[5])]],H[3],.7);
    haShine(X,HH,hx,hy,s,Y);ctx.restore();}
  if(Y.x==='crest'&&!hat){ha(haLocks(map([[8.6,-7.6],[11,-13.4],[6.4,-13.2],[6.6,-19.6],[1.4,-16.4],[-2.4,-22],[-5.4,-15.8],[-11.4,-18.4],[-10.8,-11.8],[-17,-10.6],[-13.4,-5.4],[-17.4,-.4],[-12.4,1],[-11.4,-4.6,-.06],[-6.6,-9.6,-.06],[1,-10.6,-.06]]),-b),H,[hx-s*7,hy-20,hx+s*3,hy-4],.8,[[0,1],[.36,2],[.7,2],[1,4]]);for(const [a,c] of [[[4,-10.4],[5.6,-17]],[[-1.6,-10.4],[-2.4,-19]],[[-7,-9],[-10.4,-16]],[[-10.6,-5.6],[-15,-9.4]]])haL(map([a,c]),H[3],.7);}
  if(Y.x==='twin'){haLockTail(X,H,-5.4,-3.4,-13.4-w*.6,3,-9.6-w*1.4,20,4.6);haTie(X,-5.2,-3.4,2);}
  if(Y.x==='tail')haTie(X,-12.2,-5.2,2);
  if(Y.x==='braid')haBraid(X,H,-10.4,8.6,-.3-w*.12,4,3.6,t);}
// glasses and masks turned with the head
function d8Gear(fc,mo,hx,hy,s){ctx.save();ctx.translate(hx+s*6.7,0);ctx.scale(.62,1);ctx.translate(-hx-s*2.6-s*2.4,0);try{drawFaceGear(fc,mo,hx,hy,s);}finally{ctx.restore();}}
