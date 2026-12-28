"use strict";
/* ================= a new city look (v2.3.365, user request: "I want to see the new city look") =================
   Hearthvale and Aurelmark were fine buildings standing on bare dirt plazas, flat grass and squared paving. Now:
   1. Paved streets: the dirt roads are laid with stone setts in rows (warm sandstone in Hearthvale, pale granite in
      Aurelmark), each stone lit on one edge and shaded on the other, worn and stained in places, with a border of kerb
      stones where the street meets the grass. Aurelmark's fountain square is paved in rings round the fountain.
   2. Tended lawns: the grass is mown in stripes, and the buildings' fronts have beds of soil and flowers.
   3. Street furniture: iron street lamps along the streets (lit at dusk, their light spilling onto the stones), benches
      beside some of them, market stalls under striped awnings with their goods out, stone planters of flowers, and
      barrels and crates by the shops.
   4. Strings of bunting across the streets between the lamps, fluttering in the wind.
   5. Pigeons pecking on the squares; they take off when you walk up to them and come back later.
   All of it is picture only: the map's tiles are untouched, nothing new blocks your way, the same map for everyone and
   for the server. */

const clCity=z=>!!(z&&z.D&&z.D.theme==='town');
const clCap=z=>!!(z&&typeof ZONES!=='undefined'&&z.D===ZONES.capital);
const clBn=b=>String(b.kind||b.id||b.name||'').toLowerCase();
const clReal=b=>!/wall|gatetower|fountain/.test(clBn(b));
const CL_SPR={};
function clPic(key,w,h,ax,ay,draw){if(CL_SPR[key])return CL_SPR[key];const k=2,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);try{draw(g);}catch(e){}return CL_SPR[key]={c,w,h,ax,ay};}

/* ---- 1. the stone setts ---- */
const CL_STONE={town:{st:['#d3c19c','#c8b48c','#dccca9','#bfa983','#cfba94','#c3ad85'],mortar:'#8c7a5a',kerb:'#9a8a6c',kerbT:'#b5a585'},
  capital:{st:['#bdb8ae','#c8c3b8','#b1ab9f','#d2cdc3','#a8a296','#c0b9ab'],mortar:'#77716a',kerb:'#8e887c',kerbT:'#aaa498'}};
function clSettPattern(g,pal,seed){const S=192,c=document.createElement('canvas');c.width=c.height=S;const p=c.getContext('2d'),R=seeded(seed);
  p.fillStyle=pal.mortar;p.fillRect(0,0,S,S);
  const rh=8;for(let row=0;row<S/rh;row++){let x=-(row%2)*7-R()*4;const y=row*rh;
    while(x<S){const w=10+R()*6,col=pal.st[Math.floor(R()*pal.st.length)],draw=ox=>{
        const x0=x+ox+.8,y0=y+.8,ww=w-1.6,hh=rh-1.6,r=2.2;p.fillStyle=col;p.beginPath();p.moveTo(x0+r,y0);p.lineTo(x0+ww-r,y0);p.quadraticCurveTo(x0+ww,y0,x0+ww,y0+r);p.lineTo(x0+ww,y0+hh-r);p.quadraticCurveTo(x0+ww,y0+hh,x0+ww-r,y0+hh);
        p.lineTo(x0+r,y0+hh);p.quadraticCurveTo(x0,y0+hh,x0,y0+hh-r);p.lineTo(x0,y0+r);p.quadraticCurveTo(x0,y0,x0+r,y0);p.closePath();p.fill();
        p.fillStyle='rgba(255,255,255,.22)';p.fillRect(x0+1.5,y0+.6,ww-3,1);p.fillStyle='rgba(0,0,0,.16)';p.fillRect(x0+1.5,y0+hh-1.4,ww-3,1);
        if(R()<.08){p.fillStyle='rgba(0,0,0,.08)';p.fillRect(x0+2,y0+2,ww-4,hh-4);}};
      draw(0);if(x+w>S)draw(-S);x+=w;}}
  // moss in a few joints
  for(let i=0;i<40;i++){p.fillStyle=`rgba(90,120,50,${.15+R()*.2})`;p.fillRect(R()*S,Math.floor(R()*S/rh)*rh-1,2+R()*4,1.6);}
  return g.createPattern(c,'repeat');}
function clPave(z){const W=z.w,H=z.h,T=TILE,t=z.t,g=z.img.getContext('2d');if(!g)return;const cap=clCap(z),pal=CL_STONE[cap?'capital':'town'];
  const cells=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[y*W+x];if(v===1||v===6)cells.push(x*T,y*T);}
  if(!cells.length||typeof softLayer!=='function')return;
  const R=seeded(717+W*H);
  // the kerb: a band of bigger stones round the paving
  softLayer(g,W,H,cells,2,11,lg=>{lg.fillStyle=pal.kerb;lg.fillRect(0,0,W*T,H*T);lg.fillStyle=pal.kerbT;
    for(let y=0;y<H*T;y+=7)for(let x=(y/7%2)*9;x<W*T;x+=18){lg.fillRect(x+1,y+1,15,5);}},.2);
  softLayer(g,W,H,cells,2,12,lg=>{lg.fillStyle=clSettPattern(lg,pal,cap?91:37);lg.fillRect(0,0,W*T,H*T);
    // Aurelmark: the fountain square paved in rings
    const f=(z.buildings||[]).find(b=>/fountain/.test(clBn(b)));
    if(f){const cx=(f.x+f.w/2)*T,cy=(f.y+f.h/2)*T,R0=Math.max(f.w,f.h)*T*.5+6,R1=R0+6.2*T;
      lg.save();lg.beginPath();lg.arc(cx,cy,R1,0,7);lg.fill();lg.fillStyle=pal.mortar;lg.fill();lg.clip();
      for(let r=R0;r<R1;r+=8){const n=Math.max(8,Math.round(2*Math.PI*r/13)),off=(r/8)%2*.5;
        for(let i=0;i<n;i++){const a0=(i+off)/n*Math.PI*2,a1=(i+off+.86)/n*Math.PI*2;lg.fillStyle=pal.st[Math.floor(R()*pal.st.length)];
          lg.beginPath();lg.arc(cx,cy,r+6.8,a0,a1);lg.arc(cx,cy,r+.8,a1,a0,true);lg.closePath();lg.fill();
          lg.fillStyle='rgba(255,255,255,.16)';lg.beginPath();lg.arc(cx,cy,r+6.6,a0,a1);lg.arc(cx,cy,r+5.8,a1,a0,true);lg.closePath();lg.fill();}}
      // a ring of darker stone at the edge, and a compass rose of gold-brown stone set in it, north to the palace
      lg.strokeStyle='#8a7a5a';lg.lineWidth=5;lg.beginPath();lg.arc(cx,cy,R1-3,0,7);lg.stroke();lg.restore();}
    // wear: soft dirt stains and lighter, polished paths down the middle
    for(let i=0;i<cells.length/2/6;i++){const k=2*Math.floor(R()*cells.length/2),x=cells[k]+R()*T,y=cells[k+1]+R()*T,r=20+R()*40,gr=lg.createRadialGradient(x,y,0,x,y,r);
      const dirt=R()<.6;gr.addColorStop(0,dirt?'rgba(110,85,50,.14)':'rgba(255,250,235,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.fillRect(x-r,y-r,r*2,r*2);}},.34);}

/* ---- 2. lawns and flower beds ---- */
function clLawn(z){const W=z.w,H=z.h,T=TILE,t=z.t,g=z.img.getContext('2d');const cells=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=t[y*W+x];if(v===0||v===7)cells.push(x*T,y*T);}
  if(!cells.length)return;
  softLayer(g,W,H,cells,2,13,lg=>{for(let k=-H*T;k<W*T;k+=28){lg.fillStyle=(k/28)%2?'rgba(255,255,220,.045)':'rgba(0,40,0,.045)';lg.beginPath();lg.moveTo(k,0);lg.lineTo(k+28,0);lg.lineTo(k+28+H*T,H*T);lg.lineTo(k+H*T,H*T);lg.closePath();lg.fill();}},.5);
  // beds along the fronts (south and east sides, the sides you see) of the buildings
  const R=seeded(313+W),FL=['#f05a7e','#ffd54a','#ffffff','#b48cf0','#ff8a3c'];
  const grass=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&(t[y*W+x]===0||t[y*W+x]===7);
  for(const b of z.buildings||[]){if(!clReal(b))continue;const mid=b.x+b.w/2;
    const bed=(x0,y0,x1,y1)=>{g.fillStyle='#6a4a2c';g.fillRect(x0,y0,x1-x0,y1-y0);g.fillStyle='#57391f';for(let i=0;i<(x1-x0)*(y1-y0)/14;i++)g.fillRect(x0+R()*(x1-x0),y0+R()*(y1-y0),2,1.2);
      g.fillStyle='#8a7a66';g.fillRect(x0,y1-1.5,x1-x0,1.5);g.fillRect(x1-1.5,y0,1.5,y1-y0);
      for(let i=0;i<(x1-x0)*(y1-y0)/22;i++){const fx=x0+2+R()*(x1-x0-4),fy=y0+2+R()*(y1-y0-4);g.fillStyle='#3f7d34';g.beginPath();g.arc(fx,fy,2.4,0,7);g.fill();
        g.fillStyle=FL[Math.floor(R()*FL.length)];g.beginPath();g.arc(fx+.5,fy-.5,1.4,0,7);g.fill();}};
    const yb=(b.y+b.h)*T;for(let x=b.x;x<b.x+b.w;x++){if(Math.abs(x+.5-mid)<1.2||!grass(x,b.y+b.h))continue;bed(x*T,yb,(x+1)*T,yb+9);}
    const xb=(b.x+b.w)*T;for(let y=b.y;y<b.y+b.h;y++){if(!grass(b.x+b.w,y))continue;bed(xb,y*T,xb+9,(y+1)*T);}}}

/* ---- 3. street furniture: where it goes ---- */
function clPlace(z){const W=z.w,H=z.h,T=TILE,t=z.t,at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:t[y*W+x],road=(x,y)=>{const v=at(x,y);return v===1||v===6;};
  const blds=(z.buildings||[]),inB=(x,y,m)=>blds.some(b=>x>=b.x-m&&x<b.x+b.w+m&&y>=b.y-m&&y<b.y+b.h+m);
  const busy=[];for(const n of z.npcs||[]){busy.push([n.x/T,n.y/T,1.8]);if(n.role==='fuse')busy.push([n.x/T+1.3,n.y/T+1.3,1.6]);} // (v2.3.761) no lamp in front of Dorn
  for(const p of z.portals||[])busy.push([p.x/T,p.y/T,2.6]);for(const s of z.signs||[])busy.push([s.x,s.y,1.6]);
  const free=(x,y,m)=>!busy.some(([bx,by,r])=>Math.hypot(bx-(x+.5),by-(y+.5))<r+(m||0));
  const out=[],taken=new Set(),take=(x,y)=>taken.add(x+','+y),isT=(x,y)=>taken.has(x+','+y);
  const H2=(x,y)=>clHash(x*3+1,y*7+2);
  // lamps: on the grass at the edge of a street, about six tiles apart
  const cand=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const v=at(x,y);if(v!==0&&v!==7)continue;
    const dirs=[[0,1],[1,0],[0,-1],[-1,0]].filter(([dx,dy])=>road(x+dx,y+dy));if(!dirs.length||inB(x,y,1)||!free(x,y))continue;cand.push([x,y,dirs[0],H2(x,y)]);}
  cand.sort((a,b)=>a[3]-b[3]);const lamps=[];
  for(const [x,y,[dx,dy]] of cand){if(lamps.some(l=>Math.hypot(l.tx-x,l.ty-y)<5.5))continue;
    const L={kind:'clp',ck:'lamp',x:(x+.5+dx*.32)*T,y:(y+.5+dy*.32)*T,tx:x,ty:y,dx,dy,sc:1};lamps.push(L);out.push(L);take(x,y);
    // its partner straight across the street, with a string of bunting between the two
    if(L.pair)continue;for(let k=1;k<=8;k++){const qx=x+dx*k,qy=y+dy*k;if(road(qx,qy))continue;const v=at(qx,qy);
      if(k>=3&&(v===0||v===7)&&!inB(qx,qy,1)&&free(qx,qy)&&!isT(qx,qy)&&!lamps.some(l=>Math.hypot(l.tx-qx,l.ty-qy)<3)){
        const M={kind:'clp',ck:'lamp',x:(qx+.5-dx*.32)*T,y:(qy+.5-dy*.32)*T,tx:qx,ty:qy,dx:-dx,dy:-dy,sc:1,pair:L,mate:1};L.pair=M;lamps.push(M);out.push(M);take(qx,qy);}
      break;}}
  // benches beside some lamps, along the street
  for(const L of lamps){if(H2(L.tx+5,L.ty)>.5)continue;const ax=L.dy?1:0,ay=L.dx?1:0;
    for(const s of [1,-1]){const x=L.tx+ax*s,y=L.ty+ay*s,v=at(x,y);if((v!==0&&v!==7)||isT(x,y)||inB(x,y,0)||!free(x,y)||!road(x+L.dx,y+L.dy))continue;
      out.push({kind:'clp',ck:'bench',x:(x+.5+L.dx*.25)*T,y:(y+.5+L.dy*.25)*T,along:ax?'x':'y',sc:1});take(x,y);break;}}
  // market stalls: on the grass beside a street, facing it (at most five, well apart)
  const stalls=[];const cand2=cand.filter(([x,y])=>!isT(x,y)&&!isT(x+1,y)&&!isT(x,y+1)).sort((a,b)=>H2(a[0]+9,a[1])-H2(b[0]+9,b[1]));
  for(const [x,y,[dx,dy]] of cand2){if(stalls.length>=5)break;if(!(dx===0&&dy===1)&&!(dx===1&&dy===0))continue; // facing south or east: the side you see
    const ax=dy?1:0,ay=dx?1:0,x2=x+ax,y2=y+ay,v2=at(x2,y2);if((v2!==0&&v2!==7)||isT(x2,y2)||inB(x2,y2,2)||inB(x,y,2)||!free(x2,y2,.4)||!free(x,y,.4)||!road(x2+dx,y2+dy))continue;
    if(stalls.some(s=>Math.hypot(s.tx-x,s.ty-y)<7))continue;
    const S={kind:'clp',ck:'stall',x:(x+.5+ax*.5)*T,y:(y+.5+ay*.5)*T,tx:x,ty:y,along:ax?'x':'y',v:stalls.length%4,sc:1};stalls.push(S);out.push(S);take(x,y);take(x2,y2);}
  // planters, barrels and crates at the front corners of the buildings
  for(const b of blds){if(!clReal(b))continue;const spots=[[b.x+b.w,b.y+b.h],[b.x-1,b.y+b.h],[b.x+b.w,b.y-1]];let n=0;
    for(const [x,y] of spots){const v=at(x,y);if((v!==0&&v!==7)||isT(x,y)||!free(x,y)||n>=2)continue;const h=H2(x,y);take(x,y);n++;
      if(h<.45)out.push({kind:'clp',ck:'planter',x:(x+.5)*T,y:(y+.5)*T,v:Math.floor(h*20)%3,sc:1});
      else{out.push({kind:'clp',ck:'barrel',x:(x+.35)*T,y:(y+.4)*T,sc:1});out.push({kind:'clp',ck:'crate',x:(x+.7)*T,y:(y+.65)*T,sc:1});if(h>.75)out.push({kind:'clp',ck:'barrel',x:(x+.7)*T,y:(y+.25)*T,sc:.9});}}}
  // bunting between two lamps on either side of a street
  const bunt=[];for(const a of lamps)if(a.pair&&!a.mate)bunt.push([a,a.pair,bunt.length]);
  // pigeons: on open stretches of paving away from people
  const flocks=[];for(let y=2;y<H-2&&flocks.length<4;y++)for(let x=2;x<W-2&&flocks.length<4;x++){if(H2(x+31,y)>.06)continue;let ok=true;
    for(let j=-1;j<=1&&ok;j++)for(let i=-1;i<=1;i++)if(!road(x+i,y+j)){ok=false;break;}
    if(!ok||!free(x,y,1.5)||flocks.some(f=>Math.hypot(f.tx-x,f.ty-y)<8))continue;flocks.push({tx:x,ty:y,x:(x+.5)*T,y:(y+.5)*T,birds:null,away:0});}
  return {objs:out,lamps,bunt,flocks};}
const clHash=(x,y)=>{let h=((x*73856093)^(y*19349663))>>>0;h=Math.imul(h^h>>>13,1274126177)>>>0;return (h&65535)/65536;};

function clDecorate(z){if(!clCity(z)||!z.t)return;
  if(z.img&&z.img.width&&z._clPaint!==z.img){z._clPaint=z.img;try{clPave(z);}catch(e){}try{clLawn(z);}catch(e){}}
}
// the furniture is placed when the region is first drawn, once its people stand in their own spots (js/citylife.js)
function clFurnish(z){if(!clCity(z)||!z.objs||z._clProps===z.objs)return;z._clProps=z.objs;if(z.objs.some(o=>o.kind==='clp'))return; /* (the list may be copied: furnish it once) */try{const r=clPlace(z);for(const o of r.objs)z.objs.push(o);z._cl=r;}catch(e){}}
if(typeof renderZone==='function'){const _rzCL=renderZone;renderZone=function(z){const r=_rzCL.apply(this,arguments);try{clDecorate(z);}catch(e){}return r;};}
try{if(typeof zoneCache!=='undefined')for(const id in zoneCache)clDecorate(zoneCache[id]);}catch(e){}

/* ---- drawing the furniture ---- */
// a box in the world: footprint x0..x1, y0..y1, from height h0 to h1 (the two sides you can see, and the top)
function clBox(x0,y0,x1,y1,h0,h1,top,sideS,sideE,line){const P_=(x,y,h)=>{const p=proj(x,y);return {x:p.x,y:p.y-h};};
  const q=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fill();if(line){ctx.strokeStyle=line;ctx.lineWidth=.8;ctx.stroke();}};
  if(sideS)q([P_(x0,y1,h0),P_(x1,y1,h0),P_(x1,y1,h1),P_(x0,y1,h1)],sideS);
  if(sideE)q([P_(x1,y0,h0),P_(x1,y1,h0),P_(x1,y1,h1),P_(x1,y0,h1)],sideE);
  if(top)q([P_(x0,y0,h1),P_(x1,y0,h1),P_(x1,y1,h1),P_(x0,y1,h1)],top);}
const clShadow=(x,y,rx,ry)=>{const p=proj(x,y);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(p.x+2,p.y+1,rx,ry,0,0,7);ctx.fill();};
// the street lamp: a picture drawn once (the glass is lit live at night)
function clLampPic(){return clPic('lamp',26,78,13,74,g=>{const ax=13,ay=74;
  g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(ax+2,ay,8,3,0,0,7);g.fill();
  g.fillStyle='#2b2e33';g.fillRect(ax-4,ay-6,8,6);g.fillRect(ax-3,ay-9,6,3);g.fillStyle='#3d4148';g.fillRect(ax-1.6,ay-52,3.2,44);g.fillStyle='#565b63';g.fillRect(ax-1.6,ay-52,1.2,44);
  g.fillStyle='#2b2e33';g.fillRect(ax-3,ay-30,6,2);g.fillRect(ax-4,ay-54,8,3); // collar and the lantern's foot
  g.fillStyle='#fff3c4';g.fillRect(ax-5,ay-66,10,12);g.fillStyle='rgba(255,210,120,.55)';g.fillRect(ax-5,ay-60,10,6);
  g.strokeStyle='#2b2e33';g.lineWidth=1.4;g.strokeRect(ax-5,ay-66,10,12);g.beginPath();g.moveTo(ax,ay-66);g.lineTo(ax,ay-54);g.stroke();
  g.fillStyle='#2b2e33';g.beginPath();g.moveTo(ax-7,ay-66);g.lineTo(ax+7,ay-66);g.lineTo(ax,ay-72);g.closePath();g.fill();g.fillRect(ax-1,ay-75,2,3);});}
function clBarrelPic(){return clPic('barrel',22,26,11,23,g=>{const ax=11,ay=23;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(ax+1,ay,9,3.4,0,0,7);g.fill();
  const gr=g.createLinearGradient(ax-8,0,ax+8,0);gr.addColorStop(0,'#6a4524');gr.addColorStop(.45,'#9a6a3a');gr.addColorStop(1,'#5a3a1e');g.fillStyle=gr;
  g.beginPath();g.moveTo(ax-7,ay-1);g.quadraticCurveTo(ax-9,ay-9,ax-7,ay-17);g.lineTo(ax+7,ay-17);g.quadraticCurveTo(ax+9,ay-9,ax+7,ay-1);g.closePath();g.fill();
  g.fillStyle='#3a3a3e';for(const h of [3,9,15])g.fillRect(ax-8,ay-h-1,16,1.6);g.fillStyle='#b08454';g.beginPath();g.ellipse(ax,ay-17,7,2.6,0,0,7);g.fill();g.strokeStyle='#5a3a1e';g.lineWidth=1;g.stroke();});}
const CL_AWN=[['#d8453c','#f6efe2'],['#3a6fb8','#f6efe2'],['#3f8a4a','#f3e6c0'],['#e0a030','#fff6dc']];
const CL_GOODS=[['#e04a3a','#f2b33c','#8ac24a'],['#7a4ab0','#e8d070','#4a8ad0'],['#c89050','#f0e0b0','#a06030'],['#ffffff','#e0b070','#60a0c0']];
function clDrawStall(o){const T=TILE,ax=o.along==='x',hw=T*.95,hd=T*.42,x0=o.x-(ax?hw:hd),x1=o.x+(ax?hw:hd),y0=o.y-(ax?hd:hw),y1=o.y+(ax?hd:hw),[c1,c2]=CL_AWN[o.v],G=CL_GOODS[o.v];
  const P_=(x,y,h)=>{const p=proj(x,y);return {x:p.x,y:p.y-h};};
  clShadow(o.x,o.y,30,12);
  // back posts, counter, goods, front posts, awning
  ctx.fillStyle='#5a3d22';for(const [x,y] of [[x0,y0],[ax?x1:x0,ax?y0:y1]]){const a=P_(x,y,0),b=P_(x,y,40);ctx.fillRect(a.x-1.3,b.y,2.6,a.y-b.y);}
  clBox(x0+2,y0+2,x1-2,y1-2,0,17,'#b88a55','#8a6238','#7a5430','rgba(40,25,10,.5)');
  ctx.fillStyle='#f2ead6';{const a=P_(x0+3,y0+3,17.2),b=P_(x1-3,y0+3,17.2),c=P_(x1-3,y1-3,17.2),d=P_(x0+3,y1-3,17.2);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.closePath();ctx.globalAlpha=.6;ctx.fill();ctx.globalAlpha=1;}
  const R=seeded(o.v*31+7);for(let i=0;i<14;i++){const u=.12+R()*.76,w=.2+R()*.6,x=ax?x0+(x1-x0)*u:x0+(x1-x0)*w,y=ax?y0+(y1-y0)*w:y0+(y1-y0)*u,p=P_(x,y,18.5);
    ctx.fillStyle=G[i%3];ctx.beginPath();ctx.arc(p.x,p.y,2.6,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(p.x-.8,p.y-.9,.9,0,7);ctx.fill();}
  ctx.fillStyle='#5a3d22';for(const [x,y] of [[ax?x0:x1,ax?y1:y0],[x1,y1]]){const a=P_(x,y,0),b=P_(x,y,36);ctx.fillRect(a.x-1.3,b.y,2.6,a.y-b.y);}
  // the awning slopes down toward the street; stripes across it, a scalloped hem, and it stirs in the wind
  const wv=(typeof lwWind==='function'?lwWind(o.x,o.y):.3)*1.2,back=[P_(x0-3,y0-3,46),ax?P_(x1+3,y0-3,46):P_(x0-3,y1+3,46)],front=ax?[P_(x0-3,y1+8,35+wv),P_(x1+3,y1+8,35-wv)]:[P_(x1+8,y0-3,35+wv),P_(x1+8,y1+3,35-wv)];
  const n=6;for(let i=0;i<n;i++){const L=(a,b,f)=>({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}),f0=i/n,f1=(i+1)/n;ctx.fillStyle=i%2?c2:c1;ctx.beginPath();
    const a=L(back[0],back[1],f0),b=L(back[0],back[1],f1),c=L(front[0],front[1],f1),d=L(front[0],front[1],f0);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(d.x,d.y);const m={x:(c.x+d.x)/2,y:(c.y+d.y)/2+4};ctx.quadraticCurveTo(m.x,m.y+2,c.x,c.y);ctx.closePath();ctx.fill();}
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(back[0].x,back[0].y);ctx.lineTo(back[1].x,back[1].y);ctx.lineTo(front[1].x,front[1].y);ctx.lineTo(front[0].x,front[0].y);ctx.closePath();ctx.stroke();}
function clDrawBench(o){const T=TILE,ax=o.along==='x',hl=T*.42,hd=T*.12,x0=o.x-(ax?hl:hd),x1=o.x+(ax?hl:hd),y0=o.y-(ax?hd:hl),y1=o.y+(ax?hd:hl);
  clShadow(o.x,o.y,16,6);ctx.fillStyle='#2b2e33';for(const f of [.1,.9]){const x=ax?x0+(x1-x0)*f:x1,y=ax?y1:y0+(y1-y0)*f,p=proj(x,y);ctx.fillRect(p.x-1,p.y-9,2,9);}
  clBox(x0,y0,x1,y1,8,10.5,'#a8743f','#7a5028','#6a4422','rgba(40,25,10,.45)');
  // the backrest, on the side away from the street
  const bx0=ax?x0:x0-2,bx1=ax?x1:x0,by0=ax?y0-2:y0,by1=ax?y0:y1;clBox(bx0,by0,bx1,by1,12,20,'#b07c46','#8a5a2e','#7a5028','rgba(40,25,10,.45)');}
function clDrawPlanter(o){const s=10;clShadow(o.x,o.y,14,6);clBox(o.x-s,o.y-s,o.x+s,o.y+s,0,10,'#5a3e24','#b8ae9c','#a09684','rgba(60,55,45,.5)');
  const R=seeded(o.v*17+3),F=[['#f05a7e','#ffd0dc'],['#ffd54a','#fff2b0'],['#b48cf0','#e8dcff']][o.v];
  for(let i=0;i<9;i++){const p=proj(o.x+(R()-.5)*16,o.y+(R()-.5)*16);ctx.fillStyle=R()<.5?'#3f7d34':'#4e9440';ctx.beginPath();ctx.arc(p.x,p.y-12-R()*3,3.6,0,7);ctx.fill();}
  for(let i=0;i<8;i++){const p=proj(o.x+(R()-.5)*15,o.y+(R()-.5)*15);ctx.fillStyle=F[i%2];ctx.beginPath();ctx.arc(p.x,p.y-14-R()*4,1.9,0,7);ctx.fill();}}
function clDrawCrate(o){const s=8*(o.sc||1);clShadow(o.x,o.y,11,5);clBox(o.x-s,o.y-s,o.x+s,o.y+s,0,s*1.6,'#c49a62','#9a7040','#8a6236','rgba(50,30,10,.6)');
  const a=proj(o.x-s,o.y+s),b=proj(o.x+s,o.y+s);ctx.strokeStyle='rgba(60,35,15,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y-s*1.6);ctx.stroke();}
if(typeof drawObj==='function'){const _doCL=drawObj;drawObj=function(o){if(o.kind!=='clp')return _doCL.apply(this,arguments);
  try{if(o.ck==='lamp'){const s=clLampPic(),p=proj(o.x,o.y);ctx.drawImage(s.c,p.x-s.ax,p.y-s.ay,s.w,s.h);}
    else if(o.ck==='barrel'){const s=clBarrelPic(),p=proj(o.x,o.y),k=o.sc||1;ctx.drawImage(s.c,p.x-s.ax*k,p.y-s.ay*k,s.w*k,s.h*k);}
    else if(o.ck==='stall')clDrawStall(o);else if(o.ck==='bench')clDrawBench(o);else if(o.ck==='planter')clDrawPlanter(o);else if(o.ck==='crate')clDrawCrate(o);}catch(e){}};}

/* ---- 4 and 5: bunting and pigeons, and the lamps at night ---- */
const CL_FLAG=['#d8453c','#f2c94c','#3a6fb8','#3f8a4a','#f6efe2','#b05ac0'];
function clBunting(){const r=Z._cl;if(!r||!r.bunt.length)return;ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
  for(const [a,b,k] of r.bunt){const pa=scr(a.x,a.y),pb=scr(b.x,b.y);if(Math.max(pa.x,pb.x)<-40||Math.min(pa.x,pb.x)>VW+40||Math.max(pa.y,pb.y)<-40||Math.min(pa.y,pb.y)>VH+120)continue;
    const A={x:pa.x,y:pa.y-62},B={x:pb.x,y:pb.y-62},sag=14+Math.hypot(B.x-A.x,B.y-A.y)*.06,w=typeof lwWind==='function'?lwWind((a.x+b.x)/2,(a.y+b.y)/2):.3;
    const at=f=>({x:A.x+(B.x-A.x)*f,y:A.y+(B.y-A.y)*f+sag*4*f*(1-f)+Math.sin(now*2+f*6)*w*1.2});
    ctx.strokeStyle='rgba(60,50,40,.8)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<=20;i++){const p=at(i/20);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();
    const n=Math.max(5,Math.round(Math.hypot(B.x-A.x,B.y-A.y)/11));for(let i=1;i<n;i++){const f=i/n,p=at(f),q=at(f+.5/n),sw=Math.sin(now*4+i*1.7+k)*w*2.5;
      ctx.fillStyle=CL_FLAG[(i+k)%CL_FLAG.length];ctx.beginPath();ctx.moveTo(p.x-3.4,p.y);ctx.lineTo(p.x+3.4,p.y);ctx.lineTo(p.x+sw,p.y+9);ctx.closePath();ctx.fill();}}
  ctx.restore();}
function clPigeons(air){const r=Z._cl;if(!r)return;const dt=Math.min(.05,typeof LW!=='undefined'?LW.dt||.016:.016);
  for(const f of r.flocks){if(!f.birds){const R=seeded(f.tx*13+f.ty);f.birds=[];const n=4+Math.floor(R()*4);for(let i=0;i<n;i++)f.birds.push({hx:f.x+(R()-.5)*60,hy:f.y+(R()-.5)*40,x:0,y:0,z:0,ph:R()*6,c:R()<.25?'#a8a8b0':R()<.5?'#7a7f8a':'#8e93a0',vx:0,vy:0,face:R()<.5?1:-1});for(const b of f.birds){b.x=b.hx;b.y=b.hy;}}
    const near=P&&!P.dead&&Math.hypot(P.x-f.x,P.y-f.y)<80;
    if(near&&!f.away){f.away=now;for(const b of f.birds){const a=Math.atan2(b.y-P.y,b.x-P.x)+(Math.random()-.5);b.vx=Math.cos(a)*(110+Math.random()*60);b.vy=Math.sin(a)*(110+Math.random()*60);}}
    if(f.away&&now-f.away>18&&(!P||Math.hypot(P.x-f.x,P.y-f.y)>200)){f.away=0;for(const b of f.birds){b.x=b.hx;b.y=b.hy;b.z=0;}}
    for(const b of f.birds){const fly=!!f.away;if(fly!==air)continue;
      if(fly){b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=dt*(40+b.z*.8);b.face=b.vx-b.vy>=0?1:-1;}
      else{const step=Math.sin(now*.7+b.ph)>.6;if(step){b.x+=Math.cos(b.ph+now*.2)*dt*8;b.y+=Math.sin(b.ph+now*.2)*dt*5;b.face=Math.cos(b.ph+now*.2)>=0?1:-1;}
        if(Math.hypot(b.x-b.hx,b.y-b.hy)>40){b.x+=(b.hx-b.x)*dt;b.y+=(b.hy-b.y)*dt;}}
      if(b.z>400)continue;const p=scr(b.x,b.y);if(p.x<-20||p.x>VW+20||p.y<-40||p.y>VH+20)continue;
      ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(p.x+(fly?b.z*.3:0),p.y+1,4,1.5,0,0,7);ctx.fill();
      const y=p.y-b.z,peck=!fly&&Math.sin(now*3+b.ph*3)>.7;ctx.save();ctx.translate(p.x,y);ctx.scale(b.face,1);
      if(fly){const fl=Math.sin(now*22+b.ph);ctx.fillStyle=b.c;ctx.beginPath();ctx.ellipse(0,-3,4.5,2.2,0,0,7);ctx.fill();ctx.fillStyle='#6a6f7a';
        ctx.beginPath();ctx.moveTo(-2,-4);ctx.lineTo(1,-4-fl*6);ctx.lineTo(3,-3.5);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-2,-3);ctx.lineTo(-1,-3+fl*5);ctx.lineTo(2,-3);ctx.closePath();ctx.fill();}
      else{ctx.fillStyle=b.c;ctx.beginPath();ctx.ellipse(0,-3.2,4.2,2.6,0,0,7);ctx.fill();ctx.fillStyle='#5f6470';ctx.beginPath();ctx.moveTo(-4,-3.5);ctx.lineTo(-7,-2.5);ctx.lineTo(-3.4,-2);ctx.closePath();ctx.fill();
        const hx=peck?4.6:3.4,hy=peck?-2:-5.6;ctx.fillStyle='#6a8a8a';ctx.beginPath();ctx.arc(hx-.6,hy+1.4,1.5,0,7);ctx.fill();ctx.fillStyle='#7a7f8a';ctx.beginPath();ctx.arc(hx,hy,1.7,0,7);ctx.fill();
        ctx.fillStyle='#d89a5a';ctx.fillRect(hx+1.4,hy-.3,1.4,.8);ctx.fillStyle='#c0605a';ctx.fillRect(-1,-1,1,1.2);ctx.fillRect(1,-1,1,1.2);}
      ctx.restore();}}}
if(typeof drawGround==='function'){const _dgCL=drawGround;drawGround=function(){const r=_dgCL.apply(this,arguments);
  try{if(Z&&P&&clCity(Z)){clFurnish(Z);ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);clPigeons(false);ctx.restore();}}catch(e){}return r;};}
if(typeof drawFx==='function'){const _dfCL=drawFx;drawFx=function(){try{if(Z&&P&&clCity(Z)){clBunting();ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);clPigeons(true);ctx.restore();}}catch(e){}return _dfCL.apply(this,arguments);};}
// the lamps at night: a hole in the darkness under each, and a warm glow round the lantern
const clLampsOn=()=>Z&&Z._cl&&clCity(Z)&&typeof nightLevel==='function'?nightLevel():0;
if(typeof nightLights==='function'){const _nlCL=nightLights;nightLights=function(){const out=_nlCL.apply(this,arguments);
  try{if(clLampsOn()>.05)for(const l of Z._cl.lamps){const p=scr(l.x,l.y);if(p.x>-120&&p.x<VW+120&&p.y>-160&&p.y<VH+120)out.push({x:p.x,y:p.y-20,r:95});}}catch(e){}return out;};}
if(typeof render==='function'){const _rCL=render;render=function(){const r=_rCL.apply(this,arguments);try{const k=clLampsOn();if(k>.05&&P&&typeof nlGlow==='function'){
    ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);ctx.globalCompositeOperation='lighter';const g=nlGlow();
    for(const l of Z._cl.lamps){const p=scr(l.x,l.y);if(p.x<-80||p.x>VW+80||p.y<-120||p.y>VH+80)continue;const fl=.92+.08*Math.sin(now*3+l.x);
      ctx.globalAlpha=k*.85;ctx.drawImage(g,p.x-26*fl,p.y-60-26*fl,52*fl,52*fl);ctx.globalAlpha=k*.35;ctx.drawImage(g,p.x-50,p.y-14,100,40);}
    ctx.restore();}}catch(e){}return r;};}
