"use strict";
/* ================= the new Hearthvale (v2.3.439, user request) =================
   The layout is in js/world.js (four quarters round a fountain square, each built round what a hero comes to town for).
   This file places the townsfolk in it and draws the buildings that are new to Hearthvale, in the style of
   js/townbldg.js (the body drawn once into the building cache, moving parts live on top):
     arena     the Arena: a round stone amphitheatre with arches in two tiers, a gatehouse with a portcullis and
               crossed swords, red banners round the rim
     keep      the Keep Tower: a tall square stone tower with battlements, arrow slits, the guild-war banners down its
               front and a purple flag flying from the top
     stylist   the Stylist: a pink plastered parlour with a striped awning, a shop window with a dressed mannequin and
               a round sign of scissors and comb, a standing mirror by the door
     festival  the Festival Tent: a round striped pavilion with a pointed roof, a pennant on top, bunting and a table
               of treats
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
function hvArena(b){const G=hvArenaGeo(b),{cx,cy,r,H,gate}=G,P=TB_P,c=ctx,st='#d8ccb4',stS='#b8a888',stT='#e8dcc4',red=tbRoof(b)||'#a8323a';
  poly(cbRing(cx+14,cy+10,r+8,0),'rgba(0,0,0,.18)');
  cbCyl(cx,cy,r,0,H,cbRound(cx,cy,r,st),null);
  c.beginPath();for(let k=12,row=0;k<H;k+=12,row++){cbRing(cx,cy,r,k,-Math.PI/4,Math.PI*.75,24).forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));for(let i=0;i<16;i++){const a=-Math.PI/4+(i+(row%2)*.5)*Math.PI/16,p=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,k),q=P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,k+12);c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);}}c.strokeStyle='rgba(110,90,74,.26)';c.lineWidth=.9;c.stroke();
  // the open top: the stone rim, the tiers of seats and the sand of the ring inside
  poly(cbRing(cx,cy,r,H),stT,TB_OL);poly(cbRing(cx,cy,r-10,H),'#9a8a70',null);
  for(let k=1;k<4;k++)poly(cbRing(cx,cy,r-10-k*7,H-k*6),k%2?'#b8a888':'#a89878',null);
  poly(cbRing(cx,cy,r-38,H-24),'#e0c890','#8a7a5a');
  {const R=seeded(b.x*5+b.y),p=TB_P(cx,cy,H-24);for(let i=0;i<14;i++){c.fillStyle='rgba(150,120,70,.4)';c.beginPath();c.ellipse(p.x+(R()-.5)*(r-40)*1.6,p.y+(R()-.5)*(r-40)*.8,3+R()*4,1.5+R()*2,0,0,7);c.fill();}}
  // stone courses and two tiers of arches round the front
  for(const h of [6,34,H-4])poly([...cbRing(cx,cy,r+.5,h+3,-Math.PI/4,Math.PI*.75),...cbRing(cx,cy,r+.5,h,Math.PI*.75,-Math.PI/4)],stS,null);
  for(let k=0;k<9;k++){const a=-.15+k*(Math.PI+.3)/8;if(Math.abs(a-Math.PI/2)<.32)continue;
    hvArc(cx,cy,r+.6,a,.2,10,32,'#4a3a2a');hvArc(cx,cy,r+.6,a,.17,38,60,'#5a4a36');}
  // the gatehouse: a portcullis under a round arch, crossed swords over it, torches either side
  {const {x0,x1,y0,y1,h}=gate;tbBox(x0,y0,x1,y1,0,h,st,stS,stT);const F=tbF(x0,y1),W=x1-x0;tbTex(F,0,0,W,h,'stone',b.x*7+3);tbTex(tbR(x1,y1),0,0,y1-y0,h,'stone',b.x*7+4);
    for(let u=2;u<W;u+=12)tbBox(x0+u,y0+2,x0+u+7,y1,h,h+9,st,stS,stT);
    const ap=[];for(let i=0;i<=10;i++){const t=Math.PI*i/10;ap.push(F(W/2-Math.cos(t)*16,44+Math.sin(t)*14));}poly([F(W/2-16,0),...ap,F(W/2+16,0)],'#1e1814',TB_OL);
    for(let u=W/2-13;u<=W/2+13;u+=5.2)tbSeg(F(u,0),F(u,52),'#5a5652',1.6);for(let hh=8;hh<52;hh+=9)tbSeg(F(W/2-15,hh),F(W/2+15,hh),'#5a5652',1.4);
    const s=F(W/2,76);c.strokeStyle='#d8dce4';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(s.x-12,s.y+10);c.lineTo(s.x+12,s.y-10);c.moveTo(s.x+12,s.y+10);c.lineTo(s.x-12,s.y-10);c.stroke();
    c.strokeStyle='#8a5a2a';c.lineWidth=3.4;c.beginPath();c.moveTo(s.x-15,s.y+13);c.lineTo(s.x-10,s.y+8);c.moveTo(s.x+15,s.y+13);c.lineTo(s.x+10,s.y+8);c.stroke();c.lineCap='butt';
    tbDisc(s.x,s.y,6,6,red,TB_OL);
    for(const u of [6,W-6]){const p=F(u,40);c.fillStyle='#3a2a1a';c.fillRect(p.x-2,p.y-2,4,14);}}
}
function hvArenaLive(b){const G=hvArenaGeo(b),{cx,cy,r,H,gate}=G,c=ctx,t=now,red=tbRoof(b)||'#a8323a';
  // banners on poles round the rim, waving
  for(const a of [Math.PI*.1,Math.PI*.35,Math.PI*.65,Math.PI*.9,-Math.PI*.2,-Math.PI*.8]){const p=TB_P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,H);
    c.strokeStyle='#3a2a1a';c.lineWidth=2;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x,p.y-34);c.stroke();
    const w=Math.sin(t*3+a*4)*3;c.fillStyle=red;c.beginPath();c.moveTo(p.x,p.y-34);c.quadraticCurveTo(p.x+9,p.y-34+w,p.x+18,p.y-30+w);c.lineTo(p.x+18,p.y-22+w);c.quadraticCurveTo(p.x+9,p.y-24-w,p.x,p.y-22);c.closePath();c.fill();}
  // the torches by the gate
  const F=tbF(gate.x0,gate.y1),W=gate.x1-gate.x0;for(const u of [6,W-6]){const p=F(u,54),f=Math.sin(t*14+u)*1.5;c.fillStyle='#ffb040';c.beginPath();c.ellipse(p.x,p.y-2,3.5,6+f,0,0,7);c.fill();c.fillStyle='#fff0b0';c.beginPath();c.ellipse(p.x,p.y,1.6,3,0,0,7);c.fill();}}
const hvArenaLights=b=>{const G=hvArenaGeo(b);return tbLit([[G.cx,G.gate.y1,54],[G.cx,G.gate.y1,20,1]]);};

/* ---- the Keep Tower ---- */
const hvKeepGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+26,bx1=X1-26,by0=Y0+14,byF=Y1-44;return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,H:150};};
function hvKeep(b){const G=hvKeepGeo(b),{X1,Y0,Y1,bx0,bx1,by0,byF,H}=G,P=TB_P,c=ctx,st='#d2c8b8',stR='#aea392',stT='#e6dece',pur=tbRoof(b)||'#5a3a8a',gold='#e8c25a';
  poly([P(bx0,byF+20),P(X1+40,byF+20),P(X1+40,Y0+30),P(bx1,by0)],'rgba(0,0,0,.2)');
  // a stepped stone footing, then the tower
  tbBox(bx0-8,by0-4,bx1+8,byF+8,0,12,'#8a8478','#746e64','#a09a8e');
  tbBox(bx0,by0,bx1,byF,12,H,st,stR);const F=tbF(bx0,byF),R=tbR(bx1,byF),W=bx1-bx0,D=byF-by0;
  for(const [S,L] of [[F,W],[R,D]]){tbTex(S,0,12,L,H,'stone',L*5+b.x);for(const h of [56,104])tbQuad(S,0,h,L,h+4,stT);}
  // battlements on top, a wooden hoarding roof inside them
  tbBox(bx0,by0,bx1,byF,H,H+4,stT,stR,stT);tbTexQ(P(bx0+2,byF-2,H+4),P(bx1-2,byF-2,H+4),P(bx1-2,by0+2,H+4),P(bx0+2,by0+2,H+4),'stone',b.x+9,W-4,D-4);
  for(let u=0;u<W;u+=16)tbBox(bx0+u,byF-8,bx0+u+9,byF,H+4,H+18,st,stR,stT);
  for(let u=0;u<D;u+=16)tbBox(bx1-8,by0+u,bx1,by0+u+9,H+4,H+18,st,stR,stT);
  // arrow slits and a door under a stone arch
  for(const [S,L] of [[F,W],[R,D]])for(const h of [72,118])for(const u of [L*.3,L*.7]){tbQuad(S,u-2,h,u+2,h+16,'#1e1a16');tbQuad(S,u-6,h+6,u+6,h+9,'#1e1a16');}
  {const ap=[];for(let i=0;i<=10;i++){const t=Math.PI*i/10;ap.push(F(W/2-Math.cos(t)*14,40+Math.sin(t)*12));}poly([F(W/2-14,12),...ap,F(W/2+14,12)],'#5a3a22',TB_OL);
    for(let u=W/2-10;u<=W/2+10;u+=5)tbSeg(F(u,12),F(u,46),'#3a2414',1);const k=F(W/2+7,28);tbDisc(k.x,k.y,1.6,1.6,gold);tbLantern(F(W/2-30,48));tbLantern(F(W/2+22,48));}
  // the guild-war banners down the front: a gold crystal on purple
  for(const u of [10,W-26]){const t0=F(u,H-8),t1=F(u+16,H-8),b0=F(u,62),b1=F(u+16,62),bm=F(u+8,70);c.fillStyle='#3a2410';c.fillRect(t0.x-2,t0.y-3,22,3);
    poly([t0,t1,b1,bm,b0],pur,TB_OL);const m=F(u+8,H-36);c.fillStyle=gold;c.beginPath();c.moveTo(m.x,m.y-9);c.lineTo(m.x+5,m.y);c.lineTo(m.x,m.y+9);c.lineTo(m.x-5,m.y);c.closePath();c.fill();}
  tbIvy(R,8,12,70,b.x*3+1,10);
  // the flag pole (the flag is drawn live)
  const top=P((bx0+bx1)/2,(by0+byF)/2,H+4);c.strokeStyle='#3a3632';c.lineWidth=2.4;c.beginPath();c.moveTo(top.x,top.y);c.lineTo(top.x,top.y-54);c.stroke();tbDisc(top.x,top.y-55,2.6,2.6,gold);}
function hvKeepLive(b){const G=hvKeepGeo(b),c=ctx,t=now,top=TB_P((G.bx0+G.bx1)/2,(G.by0+G.byF)/2,G.H+4),pur=tbRoof(b)||'#5a3a8a';
  const x=top.x,y=top.y-52;c.fillStyle=pur;c.strokeStyle='#2a1a3a';c.lineWidth=1;c.beginPath();c.moveTo(x,y);
  for(let i=0;i<=8;i++){const u=i/8;c.lineTo(x+u*34,y+Math.sin(t*4-u*5)*3*u);}for(let i=8;i>=0;i--){const u=i/8;c.lineTo(x+u*34,y+20-u*2+Math.sin(t*4-u*5)*3*u);}c.closePath();c.fill();c.stroke();
  const m={x:x+14,y:y+10+Math.sin(t*4-2)*1.2};c.fillStyle='#e8c25a';c.beginPath();c.moveTo(m.x,m.y-6);c.lineTo(m.x+4,m.y);c.lineTo(m.x,m.y+6);c.lineTo(m.x-4,m.y);c.closePath();c.fill();}
const hvKeepLights=b=>{const G=hvKeepGeo(b),xc=(G.bx0+G.bx1)/2;return tbLit([[xc-26,G.byF,58],[xc+26,G.byF,58],[xc,G.byF,24,1]]);};

/* ---- the Stylist ---- */
const hvStyGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+14,bx1=X1-22,by0=Y0+10,byF=Y1-40;return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,H:62,RH:48};};
function hvStylist(b){const G=hvStyGeo(b),{X1,Y0,Y1,bx0,bx1,by0,byF,H,RH}=G,P=TB_P,c=ctx,wall='#f6dfe8',wallR='#e0c2d0',trim='#ffffff',roof=tbRoof(b)||'#d86a9a',gold='#e8c25a';
  poly([P(bx0,Y1-10),P(X1+16,Y1-10),P(X1+16,Y0+20),P(bx1,by0)],'rgba(0,0,0,.18)');
  tbBox(bx0,by0,bx1,byF,0,H,wall,wallR);const F=tbF(bx0,byF),R=tbR(bx1,byF),W=bx1-bx0,D=byF-by0;
  for(const [S,L] of [[F,W],[R,D]]){tbTex(S,0,0,L,H,'plaster',L*3+b.y);tbQuad(S,0,0,L,7,'#c8a8b8');tbQuad(S,0,H-5,L,H,trim);}
  tbGableX(bx0,by0,bx1,byF,H,RH,roof,wallR);
  // the shop window: a mannequin in a gown, hats on stands
  {const u0=16,u1=W*.55;tbQuad(F,u0-3,12,u1+3,50,trim);tbQuad(F,u0,15,u1,47,'#bfe0ea');
    const m=F((u0+u1)/2-12,16);c.fillStyle='#8a5aa8';c.beginPath();c.moveTo(m.x-9,m.y);c.quadraticCurveTo(m.x-4,m.y-16,m.x-3,m.y-20);c.lineTo(m.x+3,m.y-20);c.quadraticCurveTo(m.x+4,m.y-16,m.x+9,m.y);c.closePath();c.fill();
    tbDisc(m.x,m.y-23,3.4,3.4,'#e8d8c8');c.fillStyle='#c89ad8';c.fillRect(m.x-3,m.y-21,6,5);
    const h=F((u0+u1)/2+14,24);c.strokeStyle='#5a4a3a';c.lineWidth=1.2;c.beginPath();c.moveTo(h.x,h.y+8);c.lineTo(h.x,h.y);c.stroke();tbDisc(h.x,h.y-1,8,2.6,'#e8c25a','#8a6a2a');tbDisc(h.x,h.y-4,4,3.4,'#e8c25a','#8a6a2a');c.fillStyle='#d86a9a';c.fillRect(h.x-4,h.y-3,8,1.6);
    c.globalAlpha=.35;for(let k=0;k<2;k++){const a=F(u0+6+k*30,44),z=F(u0+18+k*30,20);tbSeg(a,z,'#ffffff',3);}c.globalAlpha=1;}
  // the door
  {const u=W*.72;tbQuad(F,u,0,u+20,42,'#7a3a5a');tbQuad(F,u+3,24,u+17,38,'#bfe0ea');const k=F(u+15,20);tbDisc(k.x,k.y,1.6,1.6,gold);tbQuad(F,u-3,42,u+23,46,trim);}
  // the striped awning over the window and door
  {const n=10,h0=H-6,h1=50,out=18;for(let i=0;i<n;i++){const u0=8+i*(W-16)/n,u1=u0+(W-16)/n;poly([F(u0,h0),F(u1,h0),P(bx0+u1,byF+out,h1),P(bx0+u0,byF+out,h1)],i%2?'#ffffff':roof,null);}
    poly([F(8,h0),F(W-8,h0),P(bx1-8,byF+out,h1),P(bx0+8,byF+out,h1)],null,TB_OL);
    for(let i=0;i<n;i++){const u=8+(i+.5)*(W-16)/n,p=P(bx0+u,byF+out,h1);tbDisc(p.x,p.y+1,(W-16)/n*.5,3,i%2?'#ffffff':roof);}}
  tbFlowerBox(F,16,W*.55,11,b.x*9+2);
  // a round sign of scissors and comb on a bracket at the corner
  {const p=F(W-2,H-14);c.strokeStyle='#2a2420';c.lineWidth=1.6;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+16,p.y);c.stroke();
    const s={x:p.x+16,y:p.y+12};tbDisc(s.x,s.y,10,10,'#fff4f8',TB_OL);c.strokeStyle='#5a4a5a';c.lineWidth=1.6;c.beginPath();c.moveTo(s.x-5,s.y-5);c.lineTo(s.x+4,s.y+4);c.moveTo(s.x+5,s.y-5);c.lineTo(s.x-4,s.y+4);c.stroke();
    c.beginPath();c.arc(s.x-5,s.y+5,2,0,7);c.arc(s.x+5,s.y+5,2,0,7);c.stroke();}
  // a tall standing mirror outside, by the door
  {const x=bx1+10,y=byF+14,p=P(x,y);c.fillStyle='#8a5a2a';c.fillRect(p.x-1.5,p.y-4,3,6);c.beginPath();c.ellipse(p.x,p.y-24,9,18,0,0,7);c.fill();
    const g=c.createLinearGradient(p.x-7,p.y-40,p.x+7,p.y-8);g.addColorStop(0,'#e8f4fa');g.addColorStop(.5,'#9ac8dc');g.addColorStop(1,'#e8f4fa');c.fillStyle=g;c.beginPath();c.ellipse(p.x,p.y-24,7,15.5,0,0,7);c.fill();
    c.strokeStyle='#e8c25a';c.lineWidth=1.2;c.stroke();}}
function hvStylistLive(b){const G=hvStyGeo(b),c=ctx,t=now,p=TB_P(G.bx1+10,G.byF+14),k=(t*.6)%2;if(k<1){c.save();c.globalAlpha=Math.sin(k*Math.PI)*.8;c.fillStyle='#ffffff';
  const y=p.y-36+k*22;c.beginPath();c.moveTo(p.x+2,y-4);c.lineTo(p.x+3,y);c.lineTo(p.x+7,y+1);c.lineTo(p.x+3,y+2);c.lineTo(p.x+2,y+6);c.lineTo(p.x+1,y+2);c.lineTo(p.x-3,y+1);c.lineTo(p.x+1,y);c.closePath();c.fill();c.restore();}}
const hvStylistLights=b=>{const G=hvStyGeo(b);return tbLit([[G.bx0+40,G.byF,30],[G.bx0+(G.bx1-G.bx0)*.72+10,G.byF,20,1]]);};

/* ---- the Festival Tent ---- */
const hvTentGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,cx=(X0+X1)/2,cy=(Y0+Y1)/2-10,r=Math.min(X1-X0,Y1-Y0)/2-12;return{X0,Y0,X1,Y1,cx,cy,r,H:40,RH:58};};
function hvTent(b){const G=hvTentGeo(b),{cx,cy,r,H,RH,Y1}=G,P=TB_P,c=ctx,pink=tbRoof(b)||'#e07ab0',cream='#fff4dc',gold='#f0c040';
  poly(cbRing(cx+10,cy+8,r+6,0),'rgba(0,0,0,.18)');
  // the striped wall, the front flaps tied open
  const n=16;for(let i=0;i<n;i++){const a0=i*Math.PI*2/n,a1=(i+1)*Math.PI*2/n;if(Math.sin((a0+a1)/2)<-.05)continue;
    const p=(a,h)=>P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,h);poly([p(a0,0),p(a1,0),p(a1,H),p(a0,H)],i%2?cream:pink,'rgba(60,30,40,.5)');}
  {const a=Math.PI/2,p=(aa,h)=>P(cx+Math.cos(aa)*r,cy+Math.sin(aa)*r,h);poly([p(a-.22,0),p(a+.22,0),p(a+.22,H-6),p(a-.22,H-6)],'#3a2430',null);
    poly([p(a-.22,0),p(a-.22,H-4),p(a-.34,4)],pink,TB_OL);poly([p(a+.22,0),p(a+.22,H-4),p(a+.34,4)],pink,TB_OL);}
  // the pointed roof: stripes from the rim to the top, the back ones first
  const apex=P(cx,cy,H+RH),segs=[];for(let i=0;i<n;i++){const a0=i*Math.PI*2/n,a1=(i+1)*Math.PI*2/n;segs.push([Math.sin((a0+a1)/2),a0,a1,i]);}
  segs.sort((x,y)=>x[0]-y[0]);for(const [,a0,a1,i] of segs){const e=6;poly([P(cx+Math.cos(a0)*(r+e),cy+Math.sin(a0)*(r+e),H),P(cx+Math.cos(a1)*(r+e),cy+Math.sin(a1)*(r+e),H),apex],i%2?pink:cream,'rgba(60,30,40,.45)');}
  // scalloped valance round the rim
  for(let i=0;i<n;i++){const a=(i+.5)*Math.PI*2/n;if(Math.sin(a)<-.05)continue;const p=P(cx+Math.cos(a)*(r+6),cy+Math.sin(a)*(r+6),H);tbDisc(p.x,p.y+2,7,4,i%2?pink:gold);}
  c.strokeStyle='#5a3a2a';c.lineWidth=2;c.beginPath();c.moveTo(apex.x,apex.y);c.lineTo(apex.x,apex.y-26);c.stroke();tbDisc(apex.x,apex.y-27,2.6,2.6,gold);
  // a table of treats out front: cakes, sweets and a jar of lollipops
  {const x0=cx+r*.2,y0=Y1-26,F=tbF(x0,y0+12);tbBox(x0,y0,x0+40,y0+12,0,16,'#c8a070','#a8804a','#f4e8d0');tbQuad(F,0,8,40,16,pink,null);
    for(const [u,col] of [[6,'#f4d0e0'],[18,'#ffe08a'],[30,'#c8e8a0']]){const p=P(x0+u,y0+6,16);tbDisc(p.x,p.y-3,5,3,col,'#8a5a4a');tbDisc(p.x,p.y-5,5,3,col);tbDisc(p.x,p.y-7,1.6,1.6,'#e8503a');}}}
function hvTentLive(b){const G=hvTentGeo(b),c=ctx,t=now,apex=TB_P(G.cx,G.cy,G.H+G.RH),x=apex.x,y=apex.y-26;
  c.fillStyle='#f0c040';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+10,y+2+Math.sin(t*5)*3,x+22,y+5+Math.sin(t*5-1)*4);c.quadraticCurveTo(x+10,y+9+Math.sin(t*5)*2,x,y+11);c.closePath();c.fill();
  // bunting from the top down to two posts
  for(const s of [-1,1]){const g=TB_P(G.cx+s*(G.r+26),G.Y1-6),top={x:g.x,y:g.y-46};c.strokeStyle='#5a3a2a';c.lineWidth=2;c.beginPath();c.moveTo(g.x,g.y);c.lineTo(top.x,top.y);c.stroke();
    c.strokeStyle='rgba(80,60,40,.8)';c.lineWidth=1;c.beginPath();c.moveTo(x,y+4);c.quadraticCurveTo((x+top.x)/2,(y+top.y)/2+18,top.x,top.y);c.stroke();
    for(let k=1;k<8;k++){const u=k/8,mx=(x+top.x)/2,my=(y+top.y)/2+18,px=(1-u)*(1-u)*x+2*u*(1-u)*mx+u*u*top.x,py=(1-u)*(1-u)*(y+4)+2*u*(1-u)*my+u*u*top.y,sw=Math.sin(t*4+k)*1.5;
      c.fillStyle=['#e8503a','#f0c040','#5ab0e8','#7ac850','#e07ab0'][k%5];c.beginPath();c.moveTo(px-3,py);c.lineTo(px+3,py);c.lineTo(px+sw,py+7);c.closePath();c.fill();}}}
const hvTentLights=b=>{const G=hvTentGeo(b);return tbLit([[G.cx,G.cy+G.r,30],[G.cx,G.cy+G.r,14,1]]);};

if(typeof TOWN_BLD!=='undefined')Object.assign(TOWN_BLD,{
  arena:{body:hvArena,live:hvArenaLive,signAt:b=>{const G=hvArenaGeo(b);return[{name:b.name,x:G.cx/TILE,w:0,y:G.gate.y1/TILE,h:0},G.gate.h+24];},lights:hvArenaLights},
  keep:{body:hvKeep,live:hvKeepLive,signAt:b=>{const G=hvKeepGeo(b);return[{name:b.name,x:(G.bx0+G.bx1)/2/TILE,w:0,y:G.byF/TILE,h:0},40];},lights:hvKeepLights},
  stylist:{body:hvStylist,live:hvStylistLive,signAt:b=>{const G=hvStyGeo(b);return[{name:b.name,x:(G.bx0+G.bx1)/2/TILE,w:0,y:G.byF/TILE,h:0},G.H+G.RH+14];},lights:hvStylistLights},
  festival:{body:hvTent,live:hvTentLive,signAt:b=>{const G=hvTentGeo(b);return[{name:b.name,x:G.cx/TILE,w:0,y:(G.cy+G.r)/TILE,h:0},G.H+8];},lights:hvTentLights}});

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
