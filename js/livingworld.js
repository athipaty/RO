"use strict";
/* ================= a living world (v2.3.364, user request: the map looks good but not real enough yet) =================
   The open country now moves and breathes:
   1. Wind: trees, bushes, reeds and new clumps of tall grass lean with a breeze that rolls over the field in waves,
      harder in rain or a storm. Tall grass bends away from your hero as you walk through it.
   2. Cloud shadows drift slowly over the land (and over everyone on it) on a clear day.
   3. Sunlight: a warm light from the upper left and softly darker edges, in the daytime under the open sky.
   4. Life: butterflies over the green regions by day, birds crossing high up with their shadows on the ground,
      seeds and pollen floating in the air, leaves and blossom petals falling from the trees, fireflies at dusk and
      at night.
   5. Water: sparkles of sunlight, rings where a fish rises, lily pads near the banks.
   6. Dust puffs under your feet on a dirt path.
   All of it is picture only: the map's tiles are untouched, nothing new blocks your way, it is the same map for everyone
   and for the server. Weather off in Settings also leaves the cloud shadows out. */

const LW_GREEN=typeof FP_THEMES!=='undefined'?FP_THEMES:{meadow:1,woods:1};
const lwGreen=()=>!!(typeof Z!=='undefined'&&Z&&Z.D&&LW_GREEN[Z.D.theme]);
const lwSky=()=>{try{return typeof hasSky!=='function'||hasSky();}catch(e){return false;}};
const lwDark=()=>{try{return lwSky()&&typeof darkness==='function'&&typeof gameHour==='function'?darkness(gameHour()):0;}catch(e){return 0;}};
const lwWeather=()=>{try{return typeof skyOn!=='undefined'&&skyOn&&typeof weatherNow==='function'?weatherNow(zoneId):'clear';}catch(e){return 'clear';}};
const lwWet=()=>{const w=lwWeather();return w==='rain'||w==='snow'||w==='blizzard'||w==='sand';};
const lwH=(x,y)=>{let h=((x*73856093)^(y*19349663))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return (h&65535)/65536;};
const LW={t:performance.now(),dt:0,bf:[],birds:[],bNext:0,motes:[],leaves:[],lNext:0,ffs:[],puffs:[],pNext:0,lastP:null,ripples:[],rNext:0,trees:null,treesZ:null,water:null,waterZ:null};

/* ---- 1. wind ---- */
// how hard the breeze leans things at a spot: a steady sway plus slow gusts that roll across the field
function lwWind(x,y){const t=now,g=Math.max(0,Math.sin(t*.42-(x+y)*.0035));
  return (Math.sin(t*1.7+x*.021+y*.013)*.35+Math.sin(t*2.9+x*.05)*.12+g*g*g*1.1+.3)*(lwWet()?1.8:1);}
const LW_SWAY={tree:.02,pine:.014,palm:.03,birch:.022},LW_FLP={bush:.035,reeds:.08};
// tall grass: three clumps, drawn once at twice the size
const LW_SPR={};
function lwGrassPic(v,col){const key=v+col;if(LW_SPR[key])return LW_SPR[key];const k=2,w=38,h=26,c=document.createElement('canvas');c.width=w*k;c.height=h*k;
  const g=c.getContext('2d');g.scale(k,k);const R=seeded(v*977+11),ax=w/2,ay=h-3,n=14+v*4;
  g.fillStyle='rgba(0,30,0,.12)';g.beginPath();g.ellipse(ax,ay,13,3.2,0,0,7);g.fill();
  const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255,m=x=>Math.max(0,Math.min(255,Math.round(x*f)));return `rgb(${m(r)},${m(gg)},${m(b)})`;};
  for(let i=0;i<n;i++){const u=R()-.5,bx=ax+u*22,len=(8+R()*9)*(1-Math.abs(u)*.8),lean=u*10+(R()-.5)*5,wd=.9+R()*.9;
    g.fillStyle=shade(col,i<n*.35?.8:i<n*.7?.97:1.14);g.beginPath();g.moveTo(bx-wd,ay);g.quadraticCurveTo(bx+lean*.3,ay-len*.6,bx+lean,ay-len);g.quadraticCurveTo(bx+lean*.3+wd*.4,ay-len*.6,bx+wd,ay);g.closePath();g.fill();}
  if(v===2){g.fillStyle='rgba(236,226,170,.85)';for(let i=0;i<2;i++){const bx=ax+(R()-.5)*10;g.beginPath();g.ellipse(bx,ay-14-R()*4,1,2.2,0,0,7);g.fill();}} // seed heads
  return LW_SPR[key]={c,w,h,ax,ay};}
function lwBend(o,a){let c=-lwWind(o.x,o.y)*a;
  if(o.kind==='lwg'||o.fk==='reeds'){const P0=typeof P!=='undefined'&&P;if(P0&&!P0.dead){const dx=o.x-P0.x,dy=o.y-P0.y,d=Math.hypot(dx,dy);
      if(d<30){const s=(dx-dy)>=0?1:-1;c-=s*.55*(1-d/30);}}}
  return c;}
if(typeof drawObj==='function'){const _doLW=drawObj;drawObj=function(o){
  if(o.kind==='lwg'){if(o.off)return;const L=Z&&Z.lvd;if(o.off===undefined){const i=Math.floor(o.y/TILE)*Z.w+Math.floor(o.x/TILE);o.off=!!(L&&L.wet&&L.wet[i]);if(o.off)return;}
    const s=lwGrassPic(o.v,o.col||'#5e9b4a'),p=proj(o.x,o.y),sc=o.sc||1,c=lwBend(o,.13);
    ctx.save();ctx.transform(1,0,c,1,-c*p.y,0);ctx.drawImage(s.c,p.x-s.ax*sc,p.y-s.ay*sc,s.w*sc,s.h*sc);ctx.restore();return;}
  const a=o.kind==='flp'?LW_FLP[o.fk]:(o.fl==='birch'||o.fl==='poplar')?.026:LW_SWAY[o.kind];
  if(!a||window.LW_OFF)return _doLW.apply(this,arguments);
  const p=proj(o.x,o.y),c=lwBend(o,a);ctx.save();ctx.transform(1,0,c,1,-c*p.y,0);try{return _doLW.apply(this,arguments);}finally{ctx.restore();}};}

/* ---- ground details made with the map: tall grass, lily pads ---- */
function lwNoise(x,y,salt){const x0=Math.floor(x),y0=Math.floor(y),u=x-x0,v=y-y0,su=u*u*(3-2*u),sv=v*v*(3-2*v),q=(i,j)=>lwH(i*7+salt,j*13+salt*3);
  return (q(x0,y0)*(1-su)+q(x0+1,y0)*su)*(1-sv)+(q(x0,y0+1)*(1-su)+q(x0+1,y0+1)*su)*sv;}
function lwDecorate(z){if(!z||!z.D||!LW_GREEN[z.D.theme]||!z.t||!z.objs)return;const W=z.w,H=z.h,t=z.t,T=TILE,at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:t[y*W+x];
  const th=THEMES[z.D.theme]||{},col=(th.g&&th.g[0])||'#5e9b4a';
  if(z._lwProps!==z.objs){z._lwProps=z.objs;const R=seeded(9151+W*3+H);
    const nearRoad=(x,y)=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(at(x+i,y+j)===1||at(x+i,y+j)===6)return true;return false;};
    const nearPortal=(x,y)=>(z.portals||[]).some(p=>Math.hypot(p.x-(x+.5)*T,p.y-(y+.5)*T)<T*2.5);
    const inTown=(x,y)=>(z.buildings||[]).some(b=>x>=b.x-2&&x<b.x+b.w+2&&y>=b.y-2&&y<b.y+b.h+2);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==0||nearRoad(x,y)||nearPortal(x,y)||inTown(x,y))continue;
      // in patches: a soft noise over the map (about four tiles across) says where the grass grows tall; open lawn between
      const nz=lwNoise(x/4.5,y/4.5,W),nearTree=at(x-1,y)===2||at(x+1,y)===2||at(x,y-1)===2||at(x,y+1)===2,p=Math.min(.95,Math.max(0,(nz-.48)/.25))*.9+(nearTree?.3:0);
      for(let k=0;k<3;k++)if(R()<p*(k?.6:1))z.objs.push({x:(x+.1+R()*.8)*T,y:(y+.1+R()*.8)*T,kind:'lwg',v:Math.floor(R()*3),col,sc:.8+R()*.5});}}
  if(z.img&&z.img.width&&z._lwPaint!==z.img){const g=z.img.getContext('2d');if(!g)return;z._lwPaint=z.img;const R=seeded(5531+W+H*9);
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==3)continue;const shore=[at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)].some(v=>v!==3&&v!==-1);
      if(!shore||R()>.45)continue;const n=1+Math.floor(R()*3);
      for(let k=0;k<n;k++){const px=x*T+4+R()*24,py=y*T+4+R()*24,r=3.5+R()*3,a0=R()*6.28;
        g.fillStyle='rgba(0,30,40,.25)';g.beginPath();g.ellipse(px+1,py+1.2,r,r,0,0,7);g.fill();
        g.fillStyle=R()<.5?'#5f9a45':'#4f8a3c';g.beginPath();g.moveTo(px,py);g.arc(px,py,r,a0+.5,a0+6.28);g.closePath();g.fill();
        g.strokeStyle='rgba(30,70,25,.6)';g.lineWidth=.6;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a0+2)*r*.8,py+Math.sin(a0+2)*r*.8);g.stroke();
        if(R()<.25){g.fillStyle='#f6c6da';for(let q=0;q<5;q++){const qa=q*1.256;g.beginPath();g.ellipse(px+Math.cos(qa)*1.6,py+Math.sin(qa)*1.6,1.5,.9,qa,0,7);g.fill();}g.fillStyle='#f2d36b';g.beginPath();g.arc(px,py,.9,0,7);g.fill();}}}}}
if(typeof renderZone==='function'){const _rzLW=renderZone;renderZone=function(z){const r=_rzLW.apply(this,arguments);try{lwDecorate(z);}catch(e){}return r;};}
try{if(typeof zoneCache!=='undefined')for(const id in zoneCache)lwDecorate(zoneCache[id]);}catch(e){}

/* ---- the zone's trees and water, found once per region (for falling leaves and sparkles) ---- */
function lwScan(){if(LW.treesZ===Z)return;LW.treesZ=Z;LW.trees=(Z.objs||[]).filter(o=>o.kind==='tree'||o.kind==='pine');
  const w=[];if(Z.t)for(let y=0;y<Z.h;y++)for(let x=0;x<Z.w;x++)if(Z.t[y*Z.w+x]===3)w.push((x+.5)*TILE,(y+.5)*TILE);LW.water=w;
  LW.bf=[];LW.motes=[];LW.leaves=[];LW.ffs=[];LW.birds=[];LW.puffs=[];LW.ripples=[];}
const lwOn=(x,y,m)=>{const s=scr(x,y);m=m||60;return s.x>-m&&s.x<VW+m&&s.y>-m&&s.y<VH+m;};

/* ---- 2 and 5 and 6: on the ground, under everyone ---- */
if(typeof drawGround==='function'){const _dgLW=drawGround;drawGround=function(){try{lwGroundLayer();}catch(e){}return _dgLW.apply(this,arguments);};}
function lwGroundLayer(){if(!Z||!P||window.LW_OFF)return;const t=performance.now();LW.dt=Math.min(.05,(t-LW.t)/1000);LW.t=t;lwScan();const dt=LW.dt,dark=lwDark();
  // water: twinkles of sun (moonlight is dimmer) and rings where a fish rises
  if(LW.water.length){const W=LW.water,sun=1-dark*.7;ctx.save();
    for(let i=0;i<W.length;i+=2){const x=W[i],y=W[i+1];if(!lwOn(x,y,40))continue;
      for(let k=0;k<2;k++){const h=lwH(x+k*7,y),a=Math.sin(now*(1.6+h)+h*40);if(a<.82)continue;const q=(a-.82)/.18,ox=(lwH(x,y+k*3)-.5)*26,oy=(lwH(y,x+k)-.5)*26,p=proj(x+ox,y+oy),s=1.2+q*2.4;
        ctx.globalAlpha=q*.9*sun;ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(p.x-s*1.8,p.y);ctx.lineTo(p.x,p.y-s*.5);ctx.lineTo(p.x+s*1.8,p.y);ctx.lineTo(p.x,p.y+s*.5);ctx.closePath();ctx.fill();}}
    if(now>LW.rNext){LW.rNext=now+.8+Math.random()*1.8;for(let tries=0;tries<6;tries++){const i=2*Math.floor(Math.random()*W.length/2);if(lwOn(W[i],W[i+1])){LW.ripples.push({x:W[i]+(Math.random()-.5)*20,y:W[i+1]+(Math.random()-.5)*20,t0:now});break;}}}
    ctx.lineWidth=1.2;for(const r of LW.ripples){const a=(now-r.t0)/2.4;if(a>=1)continue;const p=proj(r.x,r.y);ctx.strokeStyle=`rgba(230,245,255,${(1-a)*.55})`;
      for(const f of [1,.55]){const rr=3+a*22*f;ctx.beginPath();ctx.ellipse(p.x,p.y,rr*1.4,rr*.7,0,0,7);ctx.stroke();}}
    LW.ripples=LW.ripples.filter(r=>now-r.t0<2.4);ctx.restore();}
  // dust from your feet on a dirt path
  const lp=LW.lastP,moved=lp&&Math.hypot(P.x-lp.x,P.y-lp.y);LW.lastP={x:P.x,y:P.y};
  if(moved>.4&&moved<40&&!P.dead&&Z.t){const v=Z.t[Math.floor(P.y/TILE)*Z.w+Math.floor(P.x/TILE)];
    if((v===1||v===6||Z.D.theme==='dunes')&&now>LW.pNext){LW.pNext=now+.16;LW.puffs.push({x:P.x+(Math.random()-.5)*8,y:P.y+(Math.random()-.5)*6,t0:now,s:.7+Math.random()*.6,stone:v===6});}}
  for(const f of LW.puffs){const a=(now-f.t0)/.7;if(a>=1)continue;const p=proj(f.x,f.y),r=(3+a*9)*f.s;ctx.fillStyle=f.stone?`rgba(210,205,195,${(1-a)*.35})`:`rgba(196,168,120,${(1-a)*.42})`;
    ctx.beginPath();ctx.ellipse(p.x,p.y-a*5,r*1.3,r*.7,0,0,7);ctx.fill();}
  LW.puffs=LW.puffs.filter(f=>now-f.t0<.7);}

/* ---- 2. cloud shadows: over the land and everyone on it, under spells and names ---- */
let LW_CLOUD=null;function lwCloudPic(){if(LW_CLOUD)return LW_CLOUD;const c=document.createElement('canvas');c.width=256;c.height=160;const g=c.getContext('2d'),R=seeded(808);
  for(let i=0;i<9;i++){const x=50+R()*156,y=40+R()*80,r=30+R()*42,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(.6,'rgba(0,0,0,.32)');gr.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}return LW_CLOUD=c;}
const LW_CLOUDS=[[0,0,1],[1300,500,1.2],[600,1700,.9],[2100,1400,1.1],[1700,2500,.8],[300,2600,1.25],[2600,300,1]];
function lwClouds(){if(!lwSky()||!skyOn||lwWet()||lwWeather()==='fog')return;const day=1-lwDark();if(day<=.05)return;const S=3000,vx=16,vy=7,pic=lwCloudPic();
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalAlpha=.32*day;
  for(const [bx,by,k] of LW_CLOUDS){const wx=P.x+(((bx+vx*now-P.x)%S)+S*1.5)%S-S/2,wy=P.y+(((by+vy*now-P.y)%S)+S*1.5)%S-S/2,p=scr(wx,wy),w=760*k,h=w*.5;
    if(p.x+w/2<0||p.x-w/2>VW||p.y+h/2<0||p.y-h/2>VH)continue;ctx.drawImage(pic,p.x-w/2,p.y-h/2,w,h);}
  ctx.restore();}
if(typeof drawFx==='function'){const _dfLW=drawFx;drawFx=function(){try{if(Z&&P&&!window.LW_OFF)lwClouds();}catch(e){}return _dfLW.apply(this,arguments);};}

/* ---- 3 and 4: light and life in the air (screen space, before the night and the weather) ---- */
let LW_LIGHT=null;function lwLight(){const k=VW+'x'+VH;if(LW_LIGHT&&LW_LIGHT._k===k)return LW_LIGHT;const c=document.createElement('canvas'),w=Math.max(2,Math.ceil(VW/3)),h=Math.max(2,Math.ceil(VH/3));
  c.width=w;c.height=h;const g=c.getContext('2d');g.scale(w/VW,h/VH);
  let gr=g.createLinearGradient(0,0,VW*.75,VH*.9);gr.addColorStop(0,'rgba(255,236,170,.16)');gr.addColorStop(.55,'rgba(255,236,170,0)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  gr=g.createRadialGradient(VW/2,VH*.55,Math.min(VW,VH)*.35,VW/2,VH*.55,Math.max(VW,VH)*.78);gr.addColorStop(0,'rgba(10,25,20,0)');gr.addColorStop(1,'rgba(10,25,20,.22)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  c._k=k;return LW_LIGHT=c;}
const LW_BF=[['#fff6e0','#d8c9a0'],['#ffd84a','#c89a20'],['#ff9a3c','#8a3a10'],['#8fc4ff','#2f5ea8'],['#f4a8d8','#a04a80']];
function lwAir(){const dt=LW.dt,dark=lwDark(),day=1-dark,green=lwGreen(),wet=lwWet(),sky=lwSky(),wx=lwWind(P.x,P.y);
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  if(sky&&day>.05&&!(typeof lsOn==='function'&&lsOn())){ctx.globalAlpha=day;ctx.drawImage(lwLight(),0,0,VW,VH);ctx.globalAlpha=1;}
  // falling leaves and petals from the trees in view
  if(green&&LW.trees.length&&now>LW.lNext&&LW.leaves.length<46){LW.lNext=now+(wet?.12:.22);for(let tries=0;tries<5;tries++){const o=LW.trees[Math.floor(Math.random()*LW.trees.length)];
      if(!lwOn(o.x,o.y,80))continue;const bl=o.fl==='blossom'||o.fl==='apple';LW.leaves.push({x:o.x+(Math.random()-.5)*30,y:o.y+(Math.random()-.5)*30,z:45+Math.random()*45*(o.sc||1),
        r:Math.random()*6,vr:(Math.random()-.5)*5,col:bl?(Math.random()<.7?'#f7c6dc':'#fde6ef'):['#7fb24a','#a8c44a','#d8b040','#6a9a3a'][Math.floor(Math.random()*4)],t0:now,land:0,ph:Math.random()*6});break;}}
  for(const l of LW.leaves){if(!l.land){l.z-=dt*(14+Math.sin(now*2+l.ph)*6);l.x+=dt*(10+wx*14+Math.sin(now*1.5+l.ph)*10);l.y+=dt*(4+wx*5);l.r+=dt*l.vr;if(l.z<=0){l.z=0;l.land=now;}}
    const a=l.land?Math.max(0,1-(now-l.land)/3):1;if(a<=0)continue;const p=scr(l.x,l.y);ctx.globalAlpha=a*.95;ctx.fillStyle=l.col;
    ctx.save();ctx.translate(p.x,p.y-l.z);ctx.rotate(l.r);ctx.scale(1,l.land?.5:Math.abs(Math.sin(now*3+l.ph))*.7+.3);ctx.beginPath();ctx.ellipse(0,0,3.2,1.7,0,0,7);ctx.fill();ctx.restore();}
  LW.leaves=LW.leaves.filter(l=>!(l.land&&now-l.land>3)&&Math.hypot(l.x-P.x,l.y-P.y)<1400);ctx.globalAlpha=1;
  // seeds and pollen in the air
  if(sky&&!wet&&day>.2){const n=green?26:12;while(LW.motes.length<n)LW.motes.push({x:P.x+(Math.random()-.5)*1200,y:P.y+(Math.random()-.5)*1200,z:10+Math.random()*70,ph:Math.random()*6,s:.6+Math.random()*.9});
    ctx.fillStyle='rgba(255,252,225,.85)';for(const m of LW.motes){m.x+=dt*(8+wx*16);m.y+=dt*(2+wx*4);m.z+=Math.sin(now*.9+m.ph)*dt*6;
      if(Math.abs(m.x-P.x)>700||Math.abs(m.y-P.y)>700){m.x=P.x-(m.x-P.x)*.95;m.y=P.y-(m.y-P.y)*.95;}
      const p=scr(m.x,m.y);if(p.x<-10||p.x>VW+10||p.y<-90||p.y>VH+10)continue;ctx.globalAlpha=(.35+.35*Math.sin(now*2+m.ph))*day;ctx.beginPath();ctx.arc(p.x,p.y-m.z,m.s,0,7);ctx.fill();}
    ctx.globalAlpha=1;}else LW.motes.length=0;
  // butterflies over the green regions by day
  if(green&&!wet&&day>.4){while(LW.bf.length<7){const a=Math.random()*6.28,d=120+Math.random()*380;LW.bf.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,tx:0,ty:0,tn:0,z:14,ph:Math.random()*6,c:LW_BF[Math.floor(Math.random()*LW_BF.length)],s:.8+Math.random()*.5});}
    for(const b of LW.bf){if(Math.hypot(b.x-P.x,b.y-P.y)>650){const a=Math.random()*6.28,d=300+Math.random()*250;b.x=P.x+Math.cos(a)*d;b.y=P.y+Math.sin(a)*d;}
      if(now>b.tn){b.tn=now+1+Math.random()*2.5;b.tx=b.x+(Math.random()-.5)*160;b.ty=b.y+(Math.random()-.5)*160;}
      // shy: they flutter away from your hero
      const fx=b.x-P.x,fy=b.y-P.y,fd=Math.hypot(fx,fy)||1;let vx=(b.tx-b.x)*.6,vy=(b.ty-b.y)*.6;if(fd<70){vx+=fx/fd*90;vy+=fy/fd*90;}
      const vm=Math.hypot(vx,vy),mx=55;if(vm>mx){vx*=mx/vm;vy*=mx/vm;}b.x+=(vx+Math.sin(now*7+b.ph)*30)*dt;b.y+=(vy+Math.cos(now*6+b.ph)*30)*dt;
      b.z=16+Math.sin(now*2.3+b.ph)*7+(fd<70?14:0);const p=scr(b.x,b.y);if(p.x<-20||p.x>VW+20||p.y<-60||p.y>VH+20)continue;
      ctx.fillStyle='rgba(0,0,0,.13)';ctx.beginPath();ctx.ellipse(p.x,p.y,3,1.2,0,0,7);ctx.fill();
      const f=Math.abs(Math.sin(now*17+b.ph)),s=b.s,dir=vx-vy>=0?1:-1;ctx.save();ctx.translate(p.x,p.y-b.z);ctx.scale(dir*s,s);
      for(const side of [-1,1]){ctx.save();ctx.scale(side*(.25+.75*f),1);ctx.fillStyle=b.c[0];ctx.beginPath();ctx.ellipse(3.2,-2,3.6,2.8,-.5,0,7);ctx.fill();ctx.fillStyle=b.c[1];ctx.beginPath();ctx.ellipse(2.6,1.6,2.4,1.8,.4,0,7);ctx.fill();ctx.restore();}
      ctx.fillStyle='#2a2220';ctx.fillRect(-.6,-2.6,1.2,5);ctx.restore();}}else LW.bf.length=0;
  // birds crossing high up, their shadows passing over the ground
  if(sky&&day>.3&&lwWeather()!=='blizzard'){if(!LW.bNext)LW.bNext=now+4+Math.random()*6;
    if(now>LW.bNext){LW.bNext=now+14+Math.random()*16;const left=Math.random()<.5,n=3+Math.floor(Math.random()*5),ang=(left?0:Math.PI)+(Math.random()-.5)*.8,cx=P.x-Math.cos(ang)*900+(Math.random()-.5)*300,cy=P.y-Math.sin(ang)*900+(Math.random()-.5)*300;
      for(let i=0;i<n;i++){const row=Math.ceil(i/2),sd=i%2?1:-1;LW.birds.push({x:cx-Math.cos(ang)*row*26+Math.sin(ang)*sd*row*22,y:cy-Math.sin(ang)*row*26-Math.cos(ang)*sd*row*22,a:ang,z:170+Math.random()*30,ph:Math.random()*6,t0:now});}}
    for(const b of LW.birds){b.x+=Math.cos(b.a)*dt*120;b.y+=Math.sin(b.a)*dt*120;const p=scr(b.x,b.y);if(p.x<-300||p.x>VW+300||p.y<-300||p.y>VH+300)continue;
      const f=Math.sin(now*9+b.ph),sx=Math.cos(b.a)-Math.sin(b.a)>=0?1:-1;
      ctx.fillStyle=`rgba(0,0,0,${.12*day})`;ctx.beginPath();ctx.ellipse(p.x+b.z*.35,p.y+8,6,2,0,0,7);ctx.fill();
      ctx.strokeStyle='#2c2a33';ctx.lineWidth=1.8;ctx.lineCap='round';const y=p.y-b.z;ctx.beginPath();ctx.moveTo(p.x-7,y-f*4);ctx.quadraticCurveTo(p.x-3,y-2-f*2,p.x,y);ctx.quadraticCurveTo(p.x+3,y-2-f*2,p.x+7,y-f*4);ctx.stroke();
      ctx.fillStyle='#2c2a33';ctx.beginPath();ctx.arc(p.x+sx*1.2,y,1.4,0,7);ctx.fill();}
    LW.birds=LW.birds.filter(b=>now-b.t0<20);}
  ctx.restore();}
// fireflies: after the night has fallen over everything, so they glow in it
let LW_FF=null;function lwFFPic(){if(LW_FF)return LW_FF;const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),gr=g.createRadialGradient(16,16,0,16,16,16);
  gr.addColorStop(0,'rgba(250,255,190,1)');gr.addColorStop(.25,'rgba(210,255,120,.7)');gr.addColorStop(1,'rgba(160,255,80,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return LW_FF=c;}
function lwFireflies(){const dark=lwDark();if(!lwGreen()||dark<.3||lwWet()){LW.ffs.length=0;return;}const dt=LW.dt,pic=lwFFPic();
  while(LW.ffs.length<26)LW.ffs.push({x:P.x+(Math.random()-.5)*1100,y:P.y+(Math.random()-.5)*900,z:8+Math.random()*30,ph:Math.random()*20,sp:.6+Math.random()*.8});
  ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';
  for(const f of LW.ffs){f.x+=Math.sin(now*f.sp+f.ph)*dt*14;f.y+=Math.cos(now*f.sp*.8+f.ph)*dt*10;
    if(Math.abs(f.x-P.x)>650||Math.abs(f.y-P.y)>550){f.x=P.x+(Math.random()-.5)*1100;f.y=P.y+(Math.random()-.5)*900;}
    const b=Math.max(0,Math.sin(now*1.3*f.sp+f.ph));if(b<.05)continue;const p=scr(f.x,f.y),r=4.5+b*4;ctx.globalAlpha=b*Math.min(1,(dark-.3)*2.5);
    ctx.drawImage(pic,p.x-r,p.y-f.z-r,r*2,r*2);}
  ctx.restore();}
if(typeof drawSky==='function'){const _dsLW=drawSky;drawSky=function(){
  if(Z&&P&&!window.LW_OFF){try{lwScan();lwAir();}catch(e){}}
  const r=_dsLW.apply(this,arguments);
  if(Z&&P&&!window.LW_OFF){try{lwFireflies();}catch(e){}}return r;};}
