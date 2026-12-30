"use strict";
/* ================= the new Hearthvale (v2.3.439, user request) =================
   The layout is in js/world.js (four quarters round a fountain square, each built round what a hero comes to town for).
   This file places the townsfolk in it and draws the buildings that are new to Hearthvale, in the style of
   js/townbldg.js (the body drawn once into the building cache, moving parts live on top):
     arena, keep, stylist, festival: the Arena, the Keep Tower, the Stylist and the Festival Tent (looks: js/bldnew.js)
   plus training dummies in the Adventurers' Quarter yard, and the great fountain (Aurelmark's design) on the square. */

/* ---- where everyone stands (tiles) ---- */
if(typeof CITY_SPOTS!=='undefined')CITY_SPOTS.town={
  'Elder Hollis':[3.8,26.8],            // greets new heroes where they arrive
  'Captain Brega':[33.6,10.6],          // by the training dummies
  'Magister Ondine':[13.2,11.4],'Nyx of the Veil':[17.4,3.7],   // Lantern Lane
  'Forgemistress Hilde':[34.6,26.6]};   // across the square from the Smithy
if(typeof FB_SPOT!=='undefined'){FB_SPOT[0]=16.8;FB_SPOT[1]=21.4;} // Wren, on the square where the heroes walk in
// the story givers' records, so quest arrows and pictures agree
if(typeof QNPC!=='undefined')for(const k in QNPC){const q=QNPC[k],s=CITY_SPOTS.town[q.name];if(q.zone==='town'&&s){q.tx=s[0];q.ty=s[1];}}

/* ---- the Arena ---- */
const hvArenaGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,cx=(X0+X1)/2,cy=(Y0+Y1)/2-8,r=Math.min(X1-X0,Y1-Y0)/2-12;
  return{X0,Y0,X1,Y1,cx,cy,r,H:66,gate:{x0:cx-30,x1:cx+30,y0:cy+r-14,y1:cy+r+10,h:96}};};
function hvArc(cx,cy,r,a,span,h0,h1,col){const P=TB_P,n=8,pts=[];for(let i=0;i<=n;i++){const t=a-span/2+span*i/n;pts.push(P(cx+Math.cos(t)*r,cy+Math.sin(t)*r,h0));}
  for(let i=n;i>=0;i--){const t=a-span/2+span*i/n,k=Math.sin(Math.PI*i/n);pts.push(P(cx+Math.cos(t)*r,cy+Math.sin(t)*r,h1-(h1-h0)*.28*(1-k)));}poly(pts,col,null);}

/* ---- the Keep Tower ---- */
const hvKeepGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+26,bx1=X1-26,by0=Y0+14,byF=Y1-44;return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,H:150};};
function hvKeepLive(b){const G=hvKeepGeo(b),c=ctx,t=now,top=TB_P((G.bx0+G.bx1)/2,(G.by0+G.byF)/2,G.H+4),pur=tbRoof(b)||'#5a3a8a';
  const x=top.x,y=top.y-52;c.fillStyle=pur;c.strokeStyle='#2a1a3a';c.lineWidth=1;c.beginPath();c.moveTo(x,y);
  for(let i=0;i<=8;i++){const u=i/8;c.lineTo(x+u*34,y+Math.sin(t*4-u*5)*3*u);}for(let i=8;i>=0;i--){const u=i/8;c.lineTo(x+u*34,y+20-u*2+Math.sin(t*4-u*5)*3*u);}c.closePath();c.fill();c.stroke();
  const m={x:x+14,y:y+10+Math.sin(t*4-2)*1.2};c.fillStyle='#e8c25a';c.beginPath();c.moveTo(m.x,m.y-6);c.lineTo(m.x+4,m.y);c.lineTo(m.x,m.y+6);c.lineTo(m.x-4,m.y);c.closePath();c.fill();}

/* ---- the Stylist ---- */
const hvStyGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+14,bx1=X1-22,by0=Y0+10,byF=Y1-40;return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,H:62,RH:48};};
function hvStylistLive(b){const G=hvStyGeo(b),c=ctx,t=now,p=TB_P(G.bx1+10,G.byF+14),k=(t*.6)%2;if(k<1){c.save();c.globalAlpha=Math.sin(k*Math.PI)*.8;c.fillStyle='#ffffff';
  const y=p.y-36+k*22;c.beginPath();c.moveTo(p.x+2,y-4);c.lineTo(p.x+3,y);c.lineTo(p.x+7,y+1);c.lineTo(p.x+3,y+2);c.lineTo(p.x+2,y+6);c.lineTo(p.x+1,y+2);c.lineTo(p.x-3,y+1);c.lineTo(p.x+1,y);c.closePath();c.fill();c.restore();}}

/* ---- the Festival Tent ---- */
const hvTentGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,cx=(X0+X1)/2,cy=(Y0+Y1)/2-10,r=Math.min(X1-X0,Y1-Y0)/2-12;return{X0,Y0,X1,Y1,cx,cy,r,H:40,RH:58};};
function hvTentTable(b){const G=hvTentGeo(b),{cx,r,Y1}=G,P=TB_P,pink=tbRoof(b)||'#e07ab0';
  // a table of treats out front: cakes, sweets and a jar of lollipops
  {const x0=cx+r*.2,y0=Y1-26,F=tbF(x0,y0+12);tbBox(x0,y0,x0+40,y0+12,0,16,'#c8a070','#a8804a','#f4e8d0');tbQuad(F,0,8,40,16,pink,null);
    for(const [u,col] of [[6,'#f4d0e0'],[18,'#ffe08a'],[30,'#c8e8a0']]){const p=P(x0+u,y0+6,16);tbDisc(p.x,p.y-3,5,3,col,'#8a5a4a');tbDisc(p.x,p.y-5,5,3,col);tbDisc(p.x,p.y-7,1.6,1.6,'#e8503a');}}}
function hvTentLive(b){const G=hvTentGeo(b),c=ctx,t=now,apex=TB_P(G.cx,G.cy,G.H+G.RH),x=apex.x,y=apex.y-26;
  c.fillStyle='#f0c040';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+10,y+2+Math.sin(t*5)*3,x+22,y+5+Math.sin(t*5-1)*4);c.quadraticCurveTo(x+10,y+9+Math.sin(t*5)*2,x,y+11);c.closePath();c.fill();
  // bunting from the top down to two posts
  for(const s of [-1,1]){const d=G.Y1-6-G.cy,g=s<0?TB_P(G.cx-G.r-26,G.cy+d):TB_P(G.cx+d,G.cy-G.r-26),top={x:g.x,y:g.y-46};c.strokeStyle='#5a3a2a';c.lineWidth=2;c.beginPath();c.moveTo(g.x,g.y);c.lineTo(top.x,top.y);c.stroke();
    c.strokeStyle='rgba(80,60,40,.8)';c.lineWidth=1;c.beginPath();c.moveTo(x,y+4);c.quadraticCurveTo((x+top.x)/2,(y+top.y)/2+18,top.x,top.y);c.stroke();
    for(let k=1;k<8;k++){const u=k/8,mx=(x+top.x)/2,my=(y+top.y)/2+18,px=(1-u)*(1-u)*x+2*u*(1-u)*mx+u*u*top.x,py=(1-u)*(1-u)*(y+4)+2*u*(1-u)*my+u*u*top.y,sw=Math.sin(t*4+k)*1.5;
      c.fillStyle=['#e8503a','#f0c040','#5ab0e8','#7ac850','#e07ab0'][k%5];c.beginPath();c.moveTo(px-3,py);c.lineTo(px+3,py);c.lineTo(px+sw,py+7);c.closePath();c.fill();}}}

if(typeof TOWN_BLD!=='undefined')Object.assign(TOWN_BLD,{
  arena:{},keep:{live:hvKeepLive},stylist:{live:hvStylistLive},festival:{live:hvTentLive}}); // their bodies: js/bldnew.js

/* ---- training dummies, and the fountain on the square ---- */
function hvDummy(b){const P=TB_P,c=ctx,x=(b.x+.5)*TILE,y=(b.y+.5)*TILE,p=P(x,y),hit=Math.sin(now*2+b.x)*.06;
  c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(p.x,p.y,13,5,0,0,7);c.fill();
  c.save();c.translate(p.x,p.y);c.rotate(hit);c.fillStyle='#6a4a2a';c.fillRect(-2,-46,4,46);
  c.fillStyle='#d8b860';c.strokeStyle='#8a6a2a';c.lineWidth=1.2;c.beginPath();c.ellipse(0,-30,10,14,0,0,7);c.fill();c.stroke();
  for(let k=-8;k<=8;k+=5){c.beginPath();c.moveTo(k,-42);c.lineTo(k*.8,-18);c.stroke();}
  c.fillStyle='#6a4a2a';c.fillRect(-18,-38,36,3.5);c.fillStyle='#d8b860';c.beginPath();c.arc(0,-50,7,0,7);c.fill();c.stroke();
  tbDisc(0,-30,5.5,5.5,'#f4ead6','#a8323a');tbDisc(0,-30,3,3,'#e8503a');tbDisc(0,-30,1.2,1.2,'#f4ead6');c.restore();}
{const _dbHV=drawBuilding;drawBuilding=function(b){
  if(typeof zoneId!=='undefined'&&(zoneId==='town'||zoneId==='siege')&&b){
    if(b.kind==='tdummy'){hvDummy(b);return;}
    if(b.kind==='fountain'&&typeof CAP_BLD!=='undefined'&&CAP_BLD.fountain){const T=CAP_BLD.fountain;if(T.lights&&!b._cbl){b._nl=T.lights(b);b._cbl=1;}
      if(!bldCacheBlit(b,()=>T.body(b)))T.body(b);if(T.live)try{T.live(b);}catch(e){}return;}}
  return _dbHV.apply(this,arguments);};}

/* ---- Thai names for the new buildings and quarters ---- */
if(typeof NPC_TH!=='undefined')Object.assign(NPC_TH,{'Arena':'สนามประลอง','Keep Tower':'หอป้อม','Stylist':'ร้านแต่งตัว','Festival Tent':'เต็นท์เทศกาล'});
if(typeof DSIGN_TH!=='undefined')Object.assign(DSIGN_TH,{'Lantern Lane':'ซอยตะเกียง',"Adventurers' Quarter":'ย่านนักผจญภัย',"Travellers' Rest":'ย่านพักนักเดินทาง','Market Square':'จัตุรัสตลาด'});
