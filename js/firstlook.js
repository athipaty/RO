"use strict";
/* ================= a better first look (v2.3.363, user request: new players log in for a few seconds and leave; the
   first map did not look good enough) =================
   Played as a new player, the first screen was Greenmoss Meadow at night: a dim field of one tree copied over and over,
   a region card over the middle of the screen and some twenty buttons. Now:
   1. Daylight for new heroes: up to level 5, the meadow and Hearthvale are drawn in daylight whatever the game clock
      says (only the darkness: the clock, weather and night monsters are the same as for everyone).
   2. Greenmoss Meadow is dressed up. On the ground: sunny and shaded patches, grass tufts, drifts of wildflowers in four
      colours, pebbles along the road. Standing up: flowering bushes, stumps, mossy rocks, mushrooms, fallen logs and
      cattails at the ponds, and the trees are a mix of round oaks, white birches, blossom trees and tall poplars.
      All of it is picture only: the map's tiles (walls, water, where monsters walk) are untouched, so it is the same
      map for everyone and for the server, and nothing new blocks your way.
   3. A calm first screen: until your first monster falls, a new hero sees the world, the attack button, potions and the
      menu; the empty skill slots, emotes, sit, auto and the four quick buttons come in after the first kill. The new
      region card is smaller and goes after 2.5 s, so the "drag to walk" tip comes sooner. */

/* ---- 1. daylight for new heroes ---- */
const FL_DAY_ZONES={meadow:1,town:1};
const flNewHero=()=>!!(typeof P!=='undefined'&&P&&P.lv<=5);
if(typeof darkness==='function'){const _dkFL=darkness;darkness=function(h){
  if(flNewHero()&&typeof zoneId!=='undefined'&&FL_DAY_ZONES[zoneId])return 0;return _dkFL.apply(this,arguments);};}

/* ---- 2. Greenmoss Meadow ---- */
// a picture drawn once at twice the size, so it stays sharp on phones; drawn with its foot at (ax, ay)
const FL_SPR={};
// (in Performance mode, window.LITE, at the plain size: lighter to draw on a slow phone)
function flPic(key,w,h,ax,ay,draw){const k=window.LITE?1:2;key+='@'+k;if(FL_SPR[key])return FL_SPR[key];const c=document.createElement('canvas');c.width=w*k;c.height=h*k;
  const g=c.getContext('2d');g.scale(k,k);try{draw(g);}catch(e){}return FL_SPR[key]={c,w,h,ax,ay};}
const flE=(g,x,y,rx,ry,c,a)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),a||0,0,7);g.fill();};
const flC=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(.1,r),0,7);g.fill();};
const flShadow=(g,x,y,rx)=>flE(g,x,y,rx,rx*.38,'rgba(0,0,0,.22)');
// the trees
function flTree(kind){return flPic('t'+kind,84,124,42,112,g=>{const ax=42,ay=112,R=seeded(kind.length*17+3);
  if(kind==='birch'){flShadow(g,ax,ay,18);
    g.fillStyle='#ece8dc';g.fillRect(ax-3.5,ay-50,7,50);g.fillStyle='#cfc9ba';g.fillRect(ax+1,ay-50,2.5,50);
    g.fillStyle='#3a342c';for(let k=0;k<6;k++)g.fillRect(ax-3.5+(k%2)*3,ay-46+k*8,3+(k%3),1.6);
    g.strokeStyle='#d9d3c4';g.lineWidth=2;g.beginPath();g.moveTo(ax,ay-38);g.lineTo(ax+11,ay-52);g.stroke();
    for(const [dx,dy,r,c] of [[-4,-70,17,'#78b24c'],[10,-62,15,'#6ea644'],[-12,-58,13,'#6ea644'],[2,-84,12,'#86bf56'],[12,-76,11,'#86bf56'],[-10,-78,10,'#8fca5e']])flC(g,ax+dx,ay+dy,r,c);
    for(let k=0;k<14;k++)flC(g,ax-18+R()*36,ay-92+R()*40,1.6,'rgba(230,250,170,.55)');}
  else if(kind==='blossom'){flShadow(g,ax,ay,22);
    for(let k=0;k<10;k++)flC(g,ax-22+R()*44,ay-5+R()*8,1.5,'#f6c2d6');
    g.fillStyle='#6a4630';g.fillRect(ax-4,ay-34,8,34);g.fillStyle='#57392a';g.fillRect(ax,ay-34,4,34);
    g.strokeStyle='#6a4630';g.lineWidth=3;g.beginPath();g.moveTo(ax,ay-30);g.lineTo(ax-12,ay-46);g.moveTo(ax+1,ay-28);g.lineTo(ax+13,ay-44);g.stroke();
    for(const [dx,dy,r,c] of [[0,-56,22,'#e88fb2'],[-15,-48,14,'#e88fb2'],[15,-46,14,'#de7fa5'],[-6,-70,14,'#f2a9c6'],[9,-66,13,'#f2a9c6']])flC(g,ax+dx,ay+dy,r,c);
    for(const [dx,dy,r] of [[-9,-64,8],[6,-54,7],[-14,-50,6]])flC(g,ax+dx,ay+dy,r,'#f8c8db');
    for(let k=0;k<26;k++)flC(g,ax-26+R()*52,ay-80+R()*44,1.4,R()<.5?'#ffffff':'#ffe2ee');}
  else if(kind==='poplar'){flShadow(g,ax,ay,14);
    g.fillStyle='#5a3d24';g.fillRect(ax-3,ay-22,6,22);
    flE(g,ax,ay-62,15,42,'#3f7d34');flE(g,ax-4,ay-66,10,34,'#4e9440');flE(g,ax-6,ay-80,5,14,'rgba(255,255,255,.12)');
    g.strokeStyle='rgba(20,50,20,.35)';g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();g.arc(ax+3,ay-36-k*12,9,3.6,5.2);g.stroke();}}
  else { // a round oak with a fuller crown and a few apples or none
    flShadow(g,ax,ay,24);g.fillStyle='#5a3d24';g.fillRect(ax-5,ay-34,10,34);g.fillStyle='#4a3020';g.fillRect(ax+1,ay-34,4,34);
    for(const [dx,dy,r] of [[0,-56,25],[-15,-46,16],[15,-44,16],[-7,-70,16],[9,-66,14]])flC(g,ax+dx,ay+dy,r,'#47883a');
    for(const [dx,dy,r] of [[-9,-64,11],[7,-54,10],[-13,-48,8],[2,-74,8]])flC(g,ax+dx,ay+dy,r,'#5da24a');
    flC(g,ax-11,ay-70,6,'rgba(255,255,255,.13)');flC(g,ax+13,ay-42,12,'rgba(0,0,0,.13)');
    if(kind==='apple')for(const [dx,dy] of [[-10,-50],[8,-60],[14,-46],[-2,-66],[-16,-58]])flC(g,ax+dx,ay+dy,2.6,'#e0483a');}});}
// the small things standing in the grass
function flProp(kind,v){return flPic('p'+kind+v,60,52,30,46,g=>{const ax=30,ay=46,R=seeded(v*31+kind.length*7);
  if(kind==='bush'){flShadow(g,ax,ay,18);const fl=['#f6e26a','#ffffff','#f29ac0','#b9a2f2'][v%4];
    for(const [dx,dy,r,c] of [[-8,-11,11,'#4a8a3a'],[8,-11,11,'#4a8a3a'],[0,-17,13,'#559a42'],[-4,-21,8,'#66ad4f'],[7,-19,7,'#66ad4f']])flC(g,ax+dx,ay+dy,r,c);
    for(let k=0;k<9;k++)flC(g,ax-14+R()*28,ay-28+R()*18,1.8,fl);}
  else if(kind==='stump'){flShadow(g,ax,ay,14);g.fillStyle='#7a5233';g.fillRect(ax-10,ay-14,20,12);flE(g,ax,ay-2,10,4,'#7a5233');
    flE(g,ax,ay-14,10,4.2,'#d2ac74');g.strokeStyle='rgba(120,80,40,.6)';g.lineWidth=.8;for(const r of [3,6]){g.beginPath();g.ellipse(ax,ay-14,r*1.3,r*.55,0,0,7);g.stroke();}
    flE(g,ax-7,ay-6,4,2.4,'#6c9a43');g.fillStyle='#5b3b22';g.fillRect(ax+9,ay-6,7,3);}
  else if(kind==='rock'){flShadow(g,ax,ay,16);flE(g,ax+2,ay-8,15,9,'#878b90');flE(g,ax-2,ay-11,12,8,'#a3a7ac',-.2);flE(g,ax-5,ay-14,5,2.4,'rgba(255,255,255,.22)');
    flE(g,ax+1,ay-16,9,3.2,'#6f9e45');flC(g,ax+7,ay-15,2.6,'#7fb052');}
  else if(kind==='shroom'){flShadow(g,ax,ay,12);for(const [dx,s] of [[-6,1],[5,.75],[0,.55]]){const x=ax+dx,y=ay-2;
      g.fillStyle='#efe6d2';g.fillRect(x-2*s,y-10*s,4*s,10*s);flE(g,x,y-10*s,7*s,4.6*s,'#d2483c');flC(g,x-2.5*s,y-12*s,1.2*s,'#fff');flC(g,x+2.5*s,y-11*s,1*s,'#fff');}}
  else if(kind==='log'){flShadow(g,ax,ay,20);g.fillStyle='#6e4a2c';g.beginPath();g.roundRect(ax-18,ay-13,34,11,5);g.fill();
    g.fillStyle='#5a3b22';g.fillRect(ax-18,ay-7,34,3);flE(g,ax+16,ay-7.5,4,5.5,'#cfa46c');g.strokeStyle='rgba(110,70,35,.7)';g.lineWidth=.8;g.beginPath();g.ellipse(ax+16,ay-7.5,2,3,0,0,7);g.stroke();
    flE(g,ax-6,ay-13,7,2.4,'#6c9a43');flE(g,ax+4,ay-13,4,1.8,'#7fb052');}
  else if(kind==='reeds'){for(let k=0;k<7;k++){const x=ax-12+k*4+R()*2,h=20+R()*14,lean=(R()-.5)*6;g.strokeStyle=k%2?'#5d8f3a':'#6ea444';g.lineWidth=1.6;
      g.beginPath();g.moveTo(x,ay-2);g.quadraticCurveTo(x+lean*.3,ay-h*.6,x+lean,ay-h);g.stroke();if(k%2===0)flE(g,x+lean,ay-h+3,1.8,4.6,'#6b4426');}}});}
// decorate one region: ground paint (once, into its ground picture) and standing props (into its objects)
const FL_ZONES={meadow:1};
function flDecorate(z){if(!z||!z.D||!FL_ZONES[z.D.theme]||!z.t)return;
  const W=z.w,H=z.h,t=z.t,T=TILE,at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:t[y*W+x];let R=seeded(4242+W*7+H);
  const grass=(x,y)=>{const v=at(x,y);return v===0||v===7;};
  const nearRoad=(x,y,d)=>{for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++)if(at(x+i,y+j)===1)return true;return false;};
  const nearPortal=(x,y)=>(z.portals||[]).some(p=>Math.hypot(p.x-(x+.5)*T,p.y-(y+.5)*T)<T*3);
  // the ground picture
  if(z.img&&z.img.width&&z._flPaint!==z.img){const g=z.img.getContext('2d');if(g){z._flPaint=z.img;
    // sunny and shaded patches
    for(let i=0;i<W*H/55;i++){const x=R()*W*T,y=R()*H*T,r=40+R()*70,sun=R()<.6,gr=g.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,sun?'rgba(214,236,120,.16)':'rgba(24,64,28,.13)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);}
    // grass tufts
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==0||R()>.55)continue;const bx=x*T+4+R()*24,by=y*T+8+R()*20,n=3+Math.floor(R()*3);
      for(let k=0;k<n;k++){g.strokeStyle=k%2?'rgba(60,110,40,.55)':'rgba(140,200,90,.55)';g.lineWidth=1.2;g.beginPath();g.moveTo(bx+k*1.6,by);g.lineTo(bx+k*1.6+(R()-.5)*4,by-4-R()*4);g.stroke();}}
    // drifts of wildflowers
    const FLOW=[['#f6e26a','#d89a2a'],['#ffffff','#f2c94c'],['#f29ac0','#b8487a'],['#b9a2f2','#6a54b0']];
    for(let i=0;i<W*H/30;i++){const cx=1+Math.floor(R()*(W-2)),cy=1+Math.floor(R()*(H-2));if(!grass(cx,cy)||nearRoad(cx,cy,0))continue;
      const [pc,cc]=FLOW[Math.floor(R()*FLOW.length)],n=10+Math.floor(R()*14),rad=T*(.8+R()*1.3);
      for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*rad,fx=(cx+.5)*T+Math.cos(a)*d,fy=(cy+.5)*T+Math.sin(a)*d;
        if(!grass(Math.floor(fx/T),Math.floor(fy/T)))continue;g.fillStyle=pc;
        const fs=1+R()*.5;for(let p=0;p<5;p++){const pa=p*1.2566;g.beginPath();g.arc(fx+Math.cos(pa)*2.6*fs,fy+Math.sin(pa)*2.6*fs,1.9*fs,0,7);g.fill();}
        g.fillStyle=cc;g.beginPath();g.arc(fx,fy,1.4*fs,0,7);g.fill();}}
    // pebbles where the grass meets the road
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==0||!nearRoad(x,y,1)||R()>.18)continue;
      for(let k=0;k<1+Math.floor(R()*3);k++){const px=x*T+R()*T,py=y*T+R()*T;g.fillStyle='rgba(120,112,100,.75)';g.beginPath();g.ellipse(px,py,2.2+R()*1.5,1.6+R(),R()*3,0,7);g.fill();
        g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.arc(px-.6,py-.6,.8,0,7);g.fill();}}
    z._iso=null;z._isoSrc=undefined;}}
  // the standing props (picture only: they never block)
  if(z.objs&&z._flProps!==z.objs){z._flProps=z.objs;const used=new Set();R=seeded(7331+W*5+H); // its own sequence: the same props whether or not the ground was painted again
    const put=(x,y,kind,v,sc)=>{const k=x+','+y;if(used.has(k))return;used.add(k);z.objs.push({x:(x+.2+R()*.6)*T,y:(y+.2+R()*.6)*T,kind:'flp',fk:kind,v,sc});};
    for(let i=0;i<W*H*.02;i++){const x=1+Math.floor(R()*(W-2)),y=1+Math.floor(R()*(H-2));if(at(x,y)!==0||nearRoad(x,y,1)||nearPortal(x,y))continue;
      const r=R(),kind=r<.38?'bush':r<.55?'rock':r<.7?'shroom':r<.85?'stump':'log';put(x,y,kind,Math.floor(R()*4),.9+R()*.3);}
    // cattails along the ponds
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(at(x,y)!==0||R()>.35)continue;let wet=false;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(at(x+dx,y+dy)===3)wet=true;
      if(wet)put(x,y,'reeds',Math.floor(R()*3),.9+R()*.25);}
    // the tree mix (by place, so it is the same every visit)
    for(const o of z.objs)if(o.kind==='tree'&&!o.oak){const h=((Math.floor(o.x)*73856093)^(Math.floor(o.y)*19349663))>>>0,r=(h%1000)/1000;
      o.fl=r<.55?'oak':r<.62?'apple':r<.8?'birch':r<.9?'poplar':'blossom';}}}
// in the meadow (and any region that borrows its look) the decoration goes in as the region is drawn
if(typeof renderZone==='function'){const _rzFL=renderZone;renderZone=function(z){const r=_rzFL.apply(this,arguments);
  try{if(z&&z.D&&z.D.theme==='meadow')flDecorate(z);}catch(e){}return r;};}
// regions already made before this file ran (the one you stand in)
try{if(typeof zoneCache!=='undefined')for(const id in zoneCache){const z=zoneCache[id];if(z&&z.D&&z.D.theme==='meadow')flDecorate(z);}}catch(e){}
if(typeof drawObj==='function'){const _doFL=drawObj;drawObj=function(o){
  if(o.kind==='flp'){const s=flProp(o.fk,o.v),p=proj(o.x,o.y),sc=o.sc||1;ctx.drawImage(s.c,p.x-s.ax*sc,p.y-s.ay*sc,s.w*sc,s.h*sc);return;}
  if(o.fl&&o.kind==='tree'){const s=flTree(o.fl),p=proj(o.x,o.y),sc=o.sc||1;ctx.drawImage(s.c,p.x-s.ax*sc,p.y-s.ay*sc,s.w*sc,s.h*sc);return;}
  return _doFL.apply(this,arguments);};}

/* ---- 3. a calm first screen until the first kill ---- */
const flCalm=()=>!!(typeof P!=='undefined'&&P&&typeof isNewbie==='function'&&isNewbie()&&P.lv===1&&!(P.exp>0)&&!(P.jexp>0));
const FL={calm:null,card:0};
setInterval(()=>{try{const c=!!(typeof running!=='undefined'&&running&&flCalm());if(c===FL.calm)return;const was=FL.calm;FL.calm=c;
  document.body.classList.toggle('flCalm',c);
  if(was&&!c){document.body.classList.add('flReveal');setTimeout(()=>document.body.classList.remove('flReveal'),1600);}}catch(e){}},300);
// the new-region card: short while calm, so the first tip comes soon
(()=>{const zc=document.getElementById('zoneCard');if(!zc||typeof MutationObserver==='undefined')return;
  new MutationObserver(()=>{if(!FL.calm||!zc.classList.contains('show'))return;clearTimeout(FL.card);FL.card=setTimeout(()=>zc.classList.remove('show'),2500);})
    .observe(zc,{attributes:true,attributeFilter:['class']});})();
(()=>{const st=document.createElement('style');st.id='flCss';st.textContent=`
html body.flCalm #hotbar .slot.empty,html body.flCalm #hbEdit,html body.flCalm #hotPage,html body.flCalm #emoR,html body.flCalm.flCalm #quick,body.flCalm #autoBtn,body.flCalm #sitBtn,body.flCalm #hudToggle{display:none!important}
body.flCalm #zoneCard .zcp{display:none!important}
body.flReveal #hotbar .slot.empty,body.flReveal #hbEdit,body.flReveal #hotPage,body.flReveal #emoR,body.flReveal #quick,body.flReveal #autoBtn,body.flReveal #sitBtn{animation:flIn .9s ease-out backwards}
/* scale, not transform: on phones the slots are placed in an arc by transform (css), which must stay */
@keyframes flIn{from{opacity:0;scale:.6}to{opacity:1;scale:1}}
@media (prefers-reduced-motion:reduce){body.flReveal *{animation:none!important}}`;document.head.appendChild(st);})();
