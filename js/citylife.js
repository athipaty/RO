"use strict";
/* ================= the cities, from a player's walk-through (v2.3.74, user request) =================
   1. Past the edge of a map the screen was black (a big black triangle near the south and west edges of Hearthvale and
      Aurelmark). It is now the ground colour of the map's edge, darker, and where the region has trees, a forest
      canopy that scrolls with the world, so the land seems to go on.
   2. Hearthvale's people were crowded in places (Corvin / Orrin, Wenna / Pim, Hollis / Ondine: their names ran into each
      other) and four stood behind trees (Tobin, Pim, Nyx, Hilde). Each one keeps to their own corner, spaced out.
   3. Aurelmark's districts no longer pop a big title over the middle of the screen (it covered people's names): the
      district you are in is added to the region name, top right ("Aurelmark · Noble Gardens").
   4. Aurelmark felt empty: a few townsfolk now stroll around the squares and streets. Tap one and they say something.
   5. The city ponds get a stone rim and lily pads, so they read as ponds rather than a soft blue patch. */

/* ---- 2. Hearthvale: everyone in their own spot (checked so no two names overlap and no tree stands in front) ---- */
const CITY_SPOTS={town:{'Keep Herald Orrin':[34.0,4.0],'Captain Brega':[35.6,11.2],'Festival Keeper Pim':[30.5,14.6],
  'Magister Ondine':[15.6,26.6],'Tobin the Wayfarer':[36.0,24.0],'Nyx of the Veil':[4.6,24.4],'Forgemistress Hilde':[19.6,23.6]}};
// the story givers' own records too, so quest arrows and pictures agree
if(typeof QNPC!=='undefined')for(const k in QNPC){const q=QNPC[k],s=CITY_SPOTS[q.zone]&&CITY_SPOTS[q.zone][q.name];if(s){q.tx=s[0];q.ty=s[1];}}
{const _gzCL=getZone;getZone=function(id){const z=_gzCL.apply(this,arguments);
  if(z&&!z._cityLaid){z._cityLaid=true;const S=CITY_SPOTS[id];
    if(S&&Array.isArray(z.npcs))for(const n of z.npcs)if(S[n.name]){n.x=S[n.name][0]*TILE;n.y=S[n.name][1]*TILE;}
    if(id==='capital')folkAdd(z);}
  return z;};}

/* ---- 1. past the edge of the map ---- */
// (v2.3.147) the ground picture is read in the background (js/pixcheck.js): reading it straight away froze region changes
// for ~0.1 s. Until the answer comes (a frame or two) the edge is plain dark.
function offMapLook(){if(Z._off)return Z._off;const o={col:'#0b0d12',pat:null};Z._off=o;
  try{const g=typeof isoGround==='function'?isoGround(Z):null;if(!g||!g.width||!g.height)return o;const trees=(Z.objs||[]).some(t=>t.kind==='tree');
    const W=120,H=Math.max(30,Math.round(120*g.height/g.width));
    pixRead([{src:g,x:0,y:0,w:g.width,h:g.height,ow:W,oh:H}]).then(px=>offMapPaint(o,px[0],W,H,trees)).catch(()=>{});}catch(e){}
  return o;}
function offMapPaint(o,d,W,H,trees){
    let r=0,gg=0,b=0,n=0;const A=(i,j)=>i<0||j<0||i>=W||j>=H?0:d[(j*W+i)*4+3];
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;if(d[k+3]<220)continue;if(A(i-2,j)>40&&A(i+2,j)>40&&A(i,j-2)>40&&A(i,j+2)>40)continue;r+=d[k];gg+=d[k+1];b+=d[k+2];n++;}
    if(!n)return;r/=n;gg/=n;b/=n;const sh=(f,a=1)=>`rgba(${Math.round(r*f)},${Math.round(gg*f)},${Math.round(b*f)},${a})`;
    // a forest where the region has trees: rows of dark crowns
    if(trees){const P2=document.createElement('canvas');P2.width=160;P2.height=96;const p=P2.getContext('2d');
      p.fillStyle=sh(.55);p.fillRect(0,0,160,96);const rnd=seeded(11);
      for(let row=0;row<3;row++)for(let k=0;k<4;k++){const cx=k*40+(row%2?20:0)+rnd()*8,cy=row*32+14+rnd()*6,rr=20+rnd()*6;
        for(const [dx,dy,f,a] of [[3,5,.3,.55],[0,0,.48,1],[-5,-6,.62,.9]]){p.fillStyle=sh(f,a);p.beginPath();p.arc(cx+dx,cy+dy,rr*(dx<0?.55:1),0,7);p.fill();
          p.beginPath();p.arc(cx+dx+(cx+dx>140?-160:cx+dx<20?160:0),cy+dy,rr*(dx<0?.55:1),0,7);p.fill();}}
      o.pat=p.createPattern(P2,'repeat');}
    o.col=sh(.55);}
function offMapFill(){if(!Z)return;const o=offMapLook();ctx.fillStyle=o.col;ctx.fillRect(0,0,VW,VH);
  if(o.pat){try{o.pat.setTransform(new DOMMatrix([1,0,0,1,-(camX%160),-(camY%96)]));}catch(e){}ctx.fillStyle=o.pat;ctx.fillRect(0,0,VW,VH);}}

/* ---- 3. the district you are in: added to the region name, top right ("Aurelmark · Noble Gardens") ---- */
function distTag(d){const zn=document.getElementById('zName');if(!zn||!Z||!Z.D)return;
  const th=typeof LANG!=='undefined'&&LANG==='th',nm=d?(th&&typeof DSIGN_TH!=='undefined'&&DSIGN_TH[d.name]?DSIGN_TH[d.name]:d.name):'';
  zn.textContent=Z.D.name+(nm?' · '+nm:'');zn.title=d?d.sub:'';zn.classList.toggle('district',!!d);
  if(d){zn.classList.remove('flash');void zn.offsetWidth;zn.classList.add('flash');}}

/* ---- 4. townsfolk in Aurelmark: they stroll between nearby spots and chat when tapped ---- */
const FOLK=[
  {name:'Strolling Noble',col:'#6a3a8a',hair:'#e8d8a8',at:[24,21]},{name:'Flower Seller',col:'#c85a7a',hair:'#7a3a1a',at:[21,27]},
  {name:'Young Squire',col:'#3a5a9a',hair:'#3a2a1a',at:[35,24]},{name:'Travelling Bard',col:'#3a8a5a',hair:'#c86a2a',at:[30,30]},
  {name:'Scribe Apprentice',col:'#8a7a4a',hair:'#1a1a2a',at:[38,16]},{name:'Market Porter',col:'#8a5a2a',hair:'#5a3a1a',at:[14,17]},
  {name:'Old Gardener',col:'#4a6a2a',hair:'#d8d8d8',at:[10,31]},{name:'Gate Guard',col:'#5a5a6a',hair:'#2a2a2a',at:[46,24]}];
const FOLK_SAY={en:['Fine day in the capital, isn\'t it?','Have you seen the fountain at night? It glows.','The Library has a book on every monster, they say.',
  'Mind the guards, they never smile.','I came all the way from Hearthvale for the market.','The Sigil Forge hums at midnight. Strange place.',
  'If you are strong enough, the Seer may show you a second life.','My feet ache. Too many cobblestones.'],
  th:['วันนี้อากาศดีในเมืองหลวงนะ','เคยเห็นน้ำพุตอนกลางคืนไหม มันเรืองแสงด้วย','ว่ากันว่าหอสมุดมีหนังสือเรื่องมอนสเตอร์ทุกตัว',
  'ระวังทหารยามหน่อย พวกเขาไม่เคยยิ้มเลย','ฉันเดินทางมาจากเฮิร์ธเวลเพื่อมาตลาดนี่แหละ','โรงหลอมซิจิลมีเสียงหึ่งๆ ตอนเที่ยงคืน แปลกดี',
  'ถ้าเก่งพอ ท่านผู้หยั่งรู้อาจพาไปเกิดใหม่ได้นะ','เมื่อยเท้าจัง ถนนหินเยอะเกินไป']};
function folkAdd(z){for(const f of FOLK){const x=(f.at[0]+.5)*TILE,y=(f.at[1]+.5)*TILE;
  z.npcs.push({name:f.name,role:'folk',folk:true,col:f.col,hair:f.hair,x,y,hx:x,hy:y,tx:x,ty:y,face:1,walk:0,rest:1+Math.random()*3,arrived:true,moving:false});}}
// never into water (the garden pond) or a wall
const folkOk=(x,y)=>{try{const tx=Math.floor(x/TILE),ty=Math.floor(y/TILE);if(Z.t[ty*Z.w+tx]===3)return false;return canStand(x,y,10);}catch(e){return false;}};
{const _upFolk=update;update=function(dt){_upFolk.apply(this,arguments);if(!Z||typeof zoneId==='undefined'||zoneId!=='capital')return;
  for(const n of Z.npcs){if(!n.folk)continue;
    if(n.talkUntil&&now<n.talkUntil){n.moving=false;continue;}
    if(n.rest>0){n.rest-=dt;n.moving=false;continue;}
    const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);
    if(d<4){n.moving=false; // arrived: stand a while, then (next time round) set off for a new spot near home
      if(!n.arrived){n.arrived=true;n.rest=2+Math.random()*5;continue;}
      n.arrived=false;for(let k=0;k<8;k++){const a=Math.random()*6.283,r=TILE*(1.5+Math.random()*4),tx=n.hx+Math.cos(a)*r,ty=n.hy+Math.sin(a)*r;if(folkOk(tx,ty)){n.tx=tx;n.ty=ty;break;}}continue;}
    const s=Math.min(d,30*dt),nx=n.x+dx/d*s,ny=n.y+dy/d*s;
    if(folkOk(nx,ny)){n.x=nx;n.y=ny;n.moving=true;n.walk+=dt*6;n.face=typeof sface==='function'?sface(dx,dy):(dx<0?-1:1);}else{n.tx=n.x;n.ty=n.y;}}};}
// drawn as they are (facing and walking), not from the still picture the standing NPCs use
{const _nbFolk=npcBody;npcBody=function(n){if(!n.folk)return _nbFolk.apply(this,arguments);
  return drawHuman(n.x,n.y,n.col,n.hair,n.face||1,n.moving?n.walk:0,{look:{...lookFor(n.name),hair:n.hair}});};}
{const _nmFolk=npcMark;npcMark=function(n){return n&&n.folk?null:_nmFolk.apply(this,arguments);};}
{const _onFolk=openNpc;openNpc=function(n){if(!n||!n.folk)return _onFolk.apply(this,arguments);
  const L=typeof LANG!=='undefined'&&LANG==='th'?FOLK_SAY.th:FOLK_SAY.en;n.talkUntil=now+3.2;n.face=n.x<P.x?1:-1;P.face=sface(n.x-P.x,n.y-P.y);
  if(typeof bubbleSay==='function')bubbleSay(n,L[(Math.random()*L.length)|0]);};}
if(typeof TH!=='undefined')Object.assign(TH,{'Strolling Noble':'ขุนนางเดินเล่น','Flower Seller':'แม่ค้าดอกไม้','Young Squire':'อัศวินฝึกหัด','Travelling Bard':'นักกวีพเนจร',
  'Scribe Apprentice':'อาลักษณ์ฝึกหัด','Market Porter':'คนแบกของ','Old Gardener':'คนสวนชรา','Gate Guard':'ทหารยามประตู',
  'Shops and the Dye & Wardrobe':'ร้านค้าและร้านย้อมสีกับตู้เสื้อผ้า','The Grand Library':'หอสมุดใหญ่','The Hall of Awakening and the Sigil Forge':'หอปลุกพลังและโรงหลอมซิจิล',
  'The Forge Royal and the road east to Hearthvale':'โรงตีเหล็กหลวงและถนนไปทางตะวันออกสู่เฮิร์ธเวล','Market Lane':'ย่านตลาด'});

/* ---- 5. pond rims: small stones along the water's edge, and a few lily pads ---- */
function pondLook(){if(Z._pond!==undefined)return Z._pond;Z._pond=null;if(zoneId!=='capital'&&zoneId!=='town')return null;
  const W=Z.w,H=Z.h,T=Z.t,wat=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&T[y*W+x]===3,stones=[],pads=[],rnd=seeded(5);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!wat(x,y))continue;
    for(const [ex,ey,ax,ay,bx,by] of [[0,-1,0,0,1,0],[0,1,0,1,1,1],[-1,0,0,0,0,1],[1,0,1,0,1,1]]){if(wat(x+ex,y+ey))continue;
      for(let k=0;k<3;k++){const f=(k+.5)/3,wx=(x+ax+(bx-ax)*f)*TILE,wy=(y+ay+(by-ay)*f)*TILE;stones.push({x:wx,y:wy,r:3.2+rnd()*2.2,s:.75+rnd()*.25});}}
    if(rnd()<.18)pads.push({x:(x+.5)*TILE,y:(y+.5)*TILE,r:5+rnd()*3,a:rnd()*6});}
  return Z._pond=stones.length?{stones,pads}:null;}
{const _dgPond=drawGround;drawGround=function(){const r=_dgPond.apply(this,arguments);if(!Z||!P)return r;const pd=pondLook();if(!pd)return r;
  for(const p of pd.pads)at(p.x,p.y,()=>{ctx.fillStyle='#4f8a3a';ctx.beginPath();ctx.ellipse(p.x,p.y,p.r,p.r*.55,0,p.a,p.a+5.6);ctx.lineTo(p.x,p.y);ctx.fill();
    if(p.r>7){ctx.fillStyle='#f4c8d8';ctx.beginPath();ctx.arc(p.x+1,p.y-1,1.8,0,7);ctx.fill();}});
  for(const s of pd.stones)at(s.x,s.y,()=>{const v=Math.round(150*s.s);ctx.fillStyle=`rgb(${v},${v-4},${v-12})`;ctx.strokeStyle='rgba(60,52,44,.55)';ctx.lineWidth=1;
    ctx.beginPath();ctx.ellipse(s.x,s.y,s.r*1.1,s.r*.6,0,0,7);ctx.fill();ctx.stroke();});
  return r;};}
