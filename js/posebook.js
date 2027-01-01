"use strict";
/* ================= the pose book: 3D monsters are drawn once and stamped (v2.3.700, owner request: "10 times faster") =================
   A 3D monster is dozens of shaded shapes, worked out again for every monster on every frame: in a fight that was three
   quarters of all the work on a slow phone. On a device that struggles, each kind's poses are drawn once into small
   sheets (which way it heads, calm or alert, each step of its walk) and copied after that. The steps still follow the
   ground each monster really covers, each keeps its own heading and rhythm, and lunges, squashes, hit flashes, health
   bars, elite glows and names are live as before. A sheet fills up a pose or two per frame; until then the nearest pose
   is shown. Bosses are not in the book. Devices that keep up draw every monster live, as before.
   Who gets it: the battle smoother had to step down for a few seconds (js/battlesmooth.js) or Performance mode is on; it then stays on for
   a week on that device, or the game would go back and forth. window.__pbForce = true/false pins it (tests, comparing). */
const PB={on:false,sheets:new Map(),bytes:0,made:0,stamped:0,live:0,left:0,f:0,DP:1,BUDGET:(typeof navigator!=='undefined'&&navigator.deviceMemory&&navigator.deviceMemory<=2)?16e6:32e6,HEAD:16};
// how far each kind reaches from its feet (left/right, up, down), in the units of a size-14 monster: tools/posebounds.js
const PB_BOX={hopper:[18,42,10],greylupe:[30,48,12],dunejackal:[28,46,10],gravehound:[30,50,12],rimestalker:[30,50,12],magmahound:[32,52,12],ridgeram:[24,34,12],fluffwool:[22,34,10],barkhound:[30,48,12],bramblelupe:[30,50,12],slaghound:[30,48,12],voidstalker:[32,52,12],barrowhound:[30,50,12],valestag:[24,66,12],gloamstag:[26,68,12],cliffgoat:[24,36,12],timberboar:[30,38,12],hedgeboar:[30,36,12],cinderlizard:[34,28,16],mossnewt:[54,42,28],firenewt:[50,40,26],salamander:[40,34,20],duskpanther:[28,42,12],glasslynx:[26,52,12],fenlurker:[38,28,18],reefstalker:[42,38,20],mossbug:[30,28,14],scarab:[32,26,16],glacierbeetle:[32,32,16],screebeetle:[30,26,14],amberbeetle:[30,22,14],cropweevil:[30,22,14],gravecrawler:[30,22,14],bogmantis:[32,60,14],webspinner:[32,92,16],crystalmite:[26,28,14],stonecrab:[30,30,14],tidecrab:[24,22,10],basaltcrawler:[34,34,16],glowworm:[34,30,20],puffcap:[46,76,16],mushcap:[30,38,14],shriekcap:[24,42,12],gloomcap:[36,68,16],rotcap:[36,66,16],sproutling:[30,50,14],dewdrop:[30,36,14],mudpuddle:[38,30,18],thornling:[34,36,16],cactoid:[26,44,12],snowhulk:[32,54,16],bogling:[44,28,22],pebblecrab:[18,18,8],abysscrab:[28,30,14],ashcrawler:[22,16,10],rustmite:[22,16,10],inkcrawler:[20,24,10],duskweaver:[24,64,12],tombweaver:[24,24,12],reedfrog:[24,18,12],cidertoad:[24,34,12],jadetoad:[38,22,18],tidepoolslime:[32,16,16],ashgolem:[34,68,16],miregolem:[34,40,16],pebblet:[28,28,14],obsidiangolem:[34,54,16],thornstonegolem:[28,32,14],cragling:[26,34,12],claygolem:[32,36,16],quarrygolem:[30,34,14],shardling:[26,32,12],meteorgolem:[38,38,18],barnaclebrute:[34,38,16],ridgebruin:[26,42,8],howlerape:[22,36,8],frostyeti:[26,42,8],peakgiant:[32,56,10],emberimp:[40,74,10],iceimp:[40,74,10],hellimp:[42,78,10],bonearcher:[30,44,14],bonewarden:[30,60,14],stonesentry:[34,58,16],barrowknight:[38,58,18],drownedknight:[36,60,18],emberhusker:[34,46,16],cavetroll:[42,56,20],barkling:[28,48,14],driftgolem:[34,48,16],starshard:[24,52,6],cinderling:[38,76,18],coralguard:[32,38,16],deepshade:[26,56,12],flamewraith:[26,58,12],ashrevenant:[36,66,12],ashwraith:[26,70,12],barrowshade:[30,60,12],bogwight:[26,60,12],turnipsprite:[26,42,12],briarling:[24,32,12],sheafling:[24,48,12],reedling:[24,52,12],applesprite:[24,36,12],kelpling:[24,32,12],pinesprite:[24,36,12],cavebat:[30,54,6],emberbat:[44,82,8],saltwing:[32,54,6],cragkestrel:[30,54,6],canyonvulture:[46,72,8],seagull:[36,58,6],hollowowl:[32,54,6],thunderhawk:[48,82,8],gallowsraven:[38,62,6],fieldvole:[34,24,16],thornrat:[44,26,22],relicrat:[44,22,22],brookotter:[44,22,22],lavaslug:[56,38,28],marshleech:[56,32,28],bogmussel:[28,64,14],grottoeel:[22,46,10],pearlclam:[26,24,12],relicmimic:[22,26,10],tuskwalrus:[28,26,16],mirebloom:[24,42,12],bloomtrap:[22,46,10],vineviper:[48,32,16],ivycreeper:[28,18,12],rimedrake:[36,54,8],reedsnapper:[34,40,14],skygriffin:[32,56,12],burrowmole:[32,22,14],thistlehog:[24,24,12],redscorpion:[32,36,14]};
const slowDevice=(()=>{const KEY='embervale.slowdev';let on=false,low=0;try{const t=+localStorage.getItem(KEY)||0;on=Date.now()-t<7*864e5&&Date.now()>=t;}catch(e){}
  setInterval(()=>{if(on||typeof running==='undefined'||!running||document.hidden||typeof BS==='undefined'||typeof window.__bsForce==='number')return;
    low=BS.level>=1?low+1:Math.max(0,low-1);if(low>=4){on=true;try{localStorage.setItem(KEY,String(Date.now()));}catch(e){}}},1000);
  // once on it stays on until the game is opened again: going back repaints the whole ground, a pause of a second or two on a phone
  return ()=>{if(typeof window.__pbForce==='boolean')return window.__pbForce;if(!on&&((typeof window.__bsForce==='number'&&window.__bsForce>=2)||(typeof SETS!=='undefined'&&SETS&&SETS.lite)))on=true;return on;};})();
function pbDrop(k){const s=PB.sheets.get(k);if(!s)return;PB.bytes-=s.b;freePic(s.c);PB.sheets.delete(k);}
function pbClear(){for(const s of PB.sheets.values())freePic(s.c);PB.sheets.clear();PB.bytes=0;}
// how a kind's walk repeats: by the ground it covers (four legs), or by the clock (bugs, ghosts, shaggy ones)
function pbGait(B,k){if(B.bug)return {t:B.kind==='bird'?1.0472:1.02,n:10};if(B.shag)return {t:.9817,n:10};if(B.robe)return {t:3.927,n:12};
  const o=(!window.M3D_PLAIN&&B.slim?B.slim:B.R)||{},st=o.stride||(M3_RIG[B.rig]||{}).stride||16.5;return B.rig==='hopper'?{d:78*k,hop:1,n:10}:{d:4*st*k,st,n:10};}
const PB_V=[40,100,150]; // walking, trotting, running (four-legged ones reach further the faster they go)
// one pose, drawn by the real drawing code with the clock and the legs set to that moment
function pbPose(draw,d,sh,i){const {B,k,hd:h,go,alert,v,gait,ax,ay}=sh,f=i/sh.n,key='pb:gen',keepNow=now,T=5000+(go&&gait.d?f:f*sh.T),pt=performance.now(),dust=MART.dust.length,spark=MART.spark.length;
  const q={d,idx:-1,face:Math.cos(h)-Math.sin(h)<0?-1:1,ph:0,x:ax,y:ay,moving:go,aggroed:alert,state:alert?'chase':'idle',hitF:-9,lunge:0,dying:0,ailUntil:0,
    _m3:key,_m3h:h,_m3h0:h,_m3w:0,_m3go:go,_m3t:pt/1000,_m3px:ax,_m3py:ay,_m3vx:go?Math.cos(h)*v:0,_m3vy:go?Math.sin(h)*v:0,_m3idle:T+99,_m3dist:-1e9,_m3dr:alert?-1.5:go&&v<70?8:1,_m3yaw:go?Math.PI/2:0,_m3yt:pt};
  const cx=(i%sh.cols)*sh.w,cy=Math.floor(i/sh.cols)*sh.h,g=sh.g,main=ctx;let ok=false;
  try{now=T;MART.lastPos.set(key,{x:ax,y:ay});MART.phase.set(key,go&&gait.d?(gait.hop?f*2*Math.PI*k:f*8*Math.PI*gait.st/66*k):0);M3.ang.set(key,h);M3.t.set(key,pt);M3.live.set(key,{x:ax,y:ay,t:T,v:go?v:0,a:h,w:0,steps:[0,0,0,0],ear:0});
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.save();g.beginPath();g.rect(cx,cy,sh.w,sh.h);g.clip();g.setTransform(sh.dp,0,0,sh.dp,cx,cy);ctx=g;
    ok=draw(q,{x:ax,y:ay,s:d.size,f:q.face,t:T,col:d.col,mv:go,flash:false});}
  catch(e){ok=false;}finally{ctx=main;now=keepNow;g.restore();MART.dust.length=Math.min(MART.dust.length,dust);MART.spark.length=Math.min(MART.spark.length,spark);}
  if(ok){sh.has[i]=1;sh.cnt++;PB.made++;}return ok;}
const pbKey=(d,k,hd,go,alert,sb)=>d.id+'|'+k.toFixed(3)+'|'+hd+(go?'w'+sb:'s')+(alert?'a':'');
function pbSheet(d,B,k,hd,go,alert,sb){const dp=PB.DP,key=pbKey(d,k,hd,go,alert,sb);let s=PB.sheets.get(key);
  if(s&&s.c.width){if(s.at!==PB.f){s.at=PB.f;PB.sheets.delete(key);PB.sheets.set(key,s);}return s;}
  const b=PB_BOX[d.id]||[70,95,26],u=Math.max(.8,(d.size||14)/14),ax=Math.ceil(b[0]*u)+2,ay=Math.ceil(b[1]*u)+2,gait=pbGait(B,k),fly=B.kind==='bird'||B.kind==='bat',n=go?gait.n:fly?12:8;
  const w=Math.ceil(ax*2*dp),h=Math.ceil((ay+Math.ceil(b[2]*u)+2)*dp),cols=Math.min(n,Math.max(1,Math.round(Math.sqrt(n*h/w)))),rows=Math.ceil(n/cols),by=cols*w*rows*h*4;
  // room is made by dropping the sheets nobody has used for the longest; never one that is on screen right now
  while(PB.bytes+by>PB.BUDGET){const o=PB.sheets.keys().next().value;if(o===undefined||PB.sheets.get(o).at>=PB.f-2)return null;pbDrop(o);}
  const c=document.createElement('canvas');c.width=cols*w;c.height=rows*h;s={c,g:c.getContext('2d'),B,k,dp,hd:hd*2*Math.PI/PB.HEAD,go,alert,v:PB_V[sb],gait,n,T:go?gait.t||1:fly?2.0944:2.4,swing:!go&&!fly,cols,w,h,ax,ay,b:by,has:new Uint8Array(n),cnt:0,at:PB.f};
  PB.sheets.set(key,s);PB.bytes+=by;return s;}
// a hit flash: the pose painted white on a small scratch picture
let pbWhite=null;
function pbFlash(s,sx,sy){const c=pbWhite||(pbWhite=document.createElement('canvas'));if(c.width<s.w||c.height<s.h){c.width=Math.max(c.width,s.w);c.height=Math.max(c.height,s.h);}
  const g=c.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(s.c,sx,sy,s.w,s.h,0,0,s.w,s.h);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.82)';g.fillRect(0,0,s.w,s.h);return c;}
if(typeof drawMob3d==='function'){const _dmP=window.__pbBase=drawMob3d;
  {const _r=render;render=function(){PB.f=(PB.f||0)+1;PB.on=slowDevice();PB.left=PB.f&1;PB.fresh=0;
    if(PB.on){const k=DPR+'|'+VW+'|'+VH;if(PB.bk!==k){PB.bk=k;PB.bv=bsBase();} // (v2.3.754) bsBase reads the page's layout: only after a change of size, not every frame
      const dp=Math.min(1.5,Math.round(PB.bv*10)/8);if(Math.abs(dp-PB.DP)>.1){pbClear();PB.DP=dp;}}
    else if(PB.sheets.size&&!(PB.f%120))pbClear();return _r.apply(this,arguments);};}
  drawMob3d=function(m,o){const d=m&&m.d,B=d&&MOB3D[d.id];
    if(!PB.on||ctx!==CTX_MAIN||!B||window.MOB3D_OFF||m._icon||m.orn||d.boss||d.world||!(B.bug||B.shag||B.robe||M3_RIG[B.rig])||(m._b3atk!=null&&now-m._b3atk<1))return _dmP.apply(this,arguments);
    const x=o.x,y=o.y,t=performance.now()/1000,dt=Math.min(.1,t-(m._m3t||t)),k=B.k*Math.max(.8,(d.size||14)/14);m._m3t=t;m._m3at=now;
    if(m._pbO==null){m._pbO=Math.random()*9;m._pbP=Math.random();}
    // how it really moves over the ground, as in js/mob3d.js
    if(m._m3px!=null&&dt>0){const e=1-Math.exp(-dt*6),jx=x-m._m3px,jy=y-m._m3py;if(jx*jx+jy*jy<3600){m._m3vx=(m._m3vx||0)+(jx/dt-(m._m3vx||0))*e;m._m3vy=(m._m3vy||0)+(jy/dt-(m._m3vy||0))*e;}}
    m._m3px=x;m._m3py=y;const vx=m._m3vx||0,vy=m._m3vy||0,sp=Math.hypot(vx,vy),go=!m.dying&&(sp>9||(m._m3go&&sp>4));m._m3go=go;
    const tg=m.lunge&&now-m.lunge<.45?b3Target(m):null;
    if(tg)m._m3h=Math.atan2(tg.y-y,tg.x-x);else if(sp>12)m._m3h=Math.atan2(vy,vx);else if(m._m3h==null)m._m3h=Math.atan2(m.face<0?1:-1,m.face<0?-1:1);
    else if(!go&&!m.aggroed&&!m.dying){if(!m._m3idle)m._m3idle=now+3+Math.random()*5;if(now>m._m3idle){m._m3idle=now+4+Math.random()*6;m._m3h+=(Math.random()<.5?-1:1)*(.5+Math.random()*.7);}}
    // turning: the same easing, then the nearest of 16 headings (it holds one until the next is clearly nearer)
    let a=m._pbH??m._m3h,da=m._m3h-a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const e2=1-Math.exp(-dt*14);a+=da*e2;m._pbH=a;m._m3w=(m._m3w||0)+((dt>0?da*e2/dt:0)-(m._m3w||0))*Math.min(1,dt*6);
    const hx=((a/(2*Math.PI)*PB.HEAD)%PB.HEAD+PB.HEAD)%PB.HEAD;let hb=m._pbB;if(hb==null||Math.abs(((hx-hb+PB.HEAD*1.5)%PB.HEAD)-PB.HEAD/2)>.62)hb=m._pbB=Math.round(hx)%PB.HEAD;
    const alert=!!m.aggroed||m.state==='chase',legs=!(B.bug||B.shag||B.robe);let sb=0;if(go&&legs){sb=m._pbS||0;if(sp>PB_V[sb]+35&&sb<2)sb++;else if(sb&&sp<PB_V[sb]-40)sb--;m._pbS=sb;}
    // headings to the left are the ones to the right, mirrored: half the pictures
    const mir=hb>2&&hb<10,hc=mir?(20-hb)%16:hb;
    // the nearest heading of this kind that already has a picture (calm or alert)
    const near=()=>{const at=q=>{const e=PB.sheets.get(q);return e&&e.cnt&&e.c.width?e:null;};for(let j=0;j<4;j++)for(const h2 of j?[hc+j,hc-j]:[hc]){const h3=(h2+16)%16;if(h3>2&&h3<10)continue;const b=(j&&at(pbKey(d,k,h3,go,alert,sb)))||at(pbKey(d,k,h3,go,!alert,sb));if(b)return b;}return null;};
    // (v2.3.791) at most one new sheet a frame: on arriving at a map every monster asked for its own at once, a stutter
    let s=null,fx=mir?-1:1;const nk=!PB.sheets.has(pbKey(d,k,hc,go,alert,sb));if(nk&&PB.fresh>0){s=near();if(s){s.at=PB.f;PB.lent=(PB.lent||0)+1;}}
    if(!s){s=pbSheet(d,B,k,hc,go,alert,sb);if(nk&&s)PB.fresh++;}if(!s){PB.live++;return _dmP.apply(this,arguments);}
    let u;if(go&&s.gait.d)u=m._pbP=((m._pbP||0)+sp*dt/s.gait.d)%1;else{u=(now+m._pbO)/s.T;if(s.swing){u=u%2;if(u>1)u=1.999-u;}else u%=1;}
    let i=Math.min(s.n-1,Math.max(0,Math.floor(u*s.n)));
    // a sheet with nothing on it yet borrows the nearest heading that has something
    if(!s.cnt&&PB.left<=0){const b=near();if(b){s=b;i=Math.min(s.n-1,i);}}
    if(!s.has[i]){if(PB.left>0||!s.cnt){PB.left--;if(!pbPose(_dmP,d,s,i))return _dmP.apply(this,arguments);}
      else{let j=1;for(;j<s.n;j++){if(s.has[(i+j)%s.n]){i=(i+j)%s.n;break;}if(s.has[(i-j+s.n)%s.n]){i=(i-j+s.n)%s.n;break;}}}}
    const sx=(i%s.cols)*s.w,sy=Math.floor(i/s.cols)*s.h,c=ctx,W=s.w/s.dp,H=s.h/s.dp,lean=go?Math.max(-.09,Math.min(.09,-(m._m3w||0)*.035)):0;PB.stamped++;
    const im=o.flash?pbFlash(s,sx,sy):s.c,ix=o.flash?0:sx,iy=o.flash?0:sy;
    if(fx<0||Math.abs(lean)>.02){c.save();c.translate(x,y);if(Math.abs(lean)>.02)c.rotate(lean);if(fx<0)c.scale(-1,1);c.drawImage(im,ix,iy,s.w,s.h,-s.ax,-s.ay,W,H);c.restore();}
    else c.drawImage(im,ix,iy,s.w,s.h,x-s.ax,y-s.ay,W,H);
    return true;};}
// the browser dropping its graphics wipes these too
if(typeof gkClearCaches==='function'){const _gkcP=gkClearCaches;gkClearCaches=function(){try{pbClear();}catch(e){}return _gkcP.apply(this,arguments);};}
