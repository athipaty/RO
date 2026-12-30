"use strict";
/* ================= Hearthvale's buildings, each built for its trade (v1.28.0) =================
   Every building in Hearthvale gets a shape of its own, plus the things you would find at that trade, so you can
   tell what it is from across the plaza without reading its sign:
     shop   General Store: a two-storey market house, an open shop front with shelves, the upper floor overhanging
            the street with a bay window, a striped awning over a counter of produce crates, a hanging balance scale,
            a coin-purse sign on an iron bracket, a hand cart of pumpkins with barrels and sacks
     smith  Smithy: an open forge shed under a high slate roof, stone back walls hung with tongs and hammers, a stone
            hearth with a live fire, bellows and coal, the chimney through the roof (smoke), an anvil on a stump
            (sparks with every strike), a quench barrel (steam), a rack of swords, an axe and shields, a horseshoe sign
     job    Guild Hall: an adventurers' longhall, low plank walls under a steep mossy shingle roof with crossed dragon
            heads at both ends, a porch with the guild crest (a shield on crossed swords), blue star banners, a quest
            board of notices and a WANTED poster, two braziers burning by the door, smoke from the roof's smoke hole
     heal   Chapel: a white stone chapel, its gable to the street with a stained-glass sun, a bell tower with a swinging
            bell under a slate spire crowned by a golden sun, stained-glass windows between buttresses, a glowing
            healing basin sending up motes of light, a fenced herb garden of lavender, doves on the ridge and one circling
     storage Warehouse: a tall brick storehouse with stone corners, loft doors up the front, a hoist beam with a crate
            swinging on a rope, a sliding door with a padlock and a key sign, a loading dock of crates, barrels and
            sacks, a hand truck, barrels down the side and a tarp-covered stack
     warp   Waystation: a coaching stable under a hip roof with a cupola and a swinging arrow weathervane, a horse
            nodding over its stall door, a covered wagon, a signpost of coloured arrows with a lantern, a water trough,
            and the waystone: a rune-cut obelisk glowing over a turning magic circle with motes of light rising
   The body is drawn once into a cached picture (js/archi.js bldCacheBlit); anything that moves is drawn live on top.
   Buildings not listed here keep the shared styles from js/archi.js. All drawn in code, original art. */
const TB_P=(x,y,h=0)=>{const p=proj(x,y);return{x:p.x,y:p.y-h};};
const TB_OL='#5a3f34';
// (v2.3.806) the roofs a little brighter than their colour on the map, which stays as it was
const TB_ROOF={'#8e3b2e':'#c65a40','#3e7a4a':'#4f9c60','#d86a9a':'#e684ae','#a8452e':'#cf6440','#2a4a8a':'#4270bd','#2e6e6a':'#3f958d','#4a7a4a':'#5fa05a','#5a3a8a':'#7c5ab4','#5a4a42':'#8f6d5a','#2e4f6e':'#4d78a0','#a8323a':'#c4484c','#2e4f8e':'#4270bd'};
const tbRoof=b=>TB_ROOF[b.roof]||b.roof;
function tbSeg(a,b,col,w){ctx.strokeStyle=col;ctx.lineWidth=w||1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
// a solid box: the front (+y) face, the right (+x) face and, if given, the top
function tbBox(x0,y0,x1,y1,h0,h1,front,right,top,line){const P=TB_P,l=line||TB_OL;
  poly([P(x1,y1,h0),P(x1,y0,h0),P(x1,y0,h1),P(x1,y1,h1)],right,l);
  poly([P(x0,y1,h0),P(x1,y1,h0),P(x1,y1,h1),P(x0,y1,h1)],front,l);
  if(top)poly([P(x0,y0,h1),P(x1,y0,h1),P(x1,y1,h1),P(x0,y1,h1)],top,l);}
// points on a box's front face (u along x from x0) and right face (u along -y from y1)
const tbF=(x0,y1)=>(u,h)=>TB_P(x0+u,y1,h),tbR=(x1,y1)=>(u,h)=>TB_P(x1,y1-u,h);
function tbQuad(S,u0,h0,u1,h1,fill,line){poly([S(u0,h0),S(u1,h0),S(u1,h1),S(u0,h1)],fill,line===undefined?TB_OL:line);}
// a gable roof whose ridge runs along x; the gable end shows on the right face
function tbGableX(x0,y0,x1,y1,h,rh,col,wallR){const P=TB_P,e=10,yc=(y0+y1)/2,eT=P(x0-e,y0-e,h),eR=P(x1+e,y0-e,h),eB=P(x1+e,y1+e,h),eL=P(x0-e,y1+e,h),rL=P(x0-e,yc,h+rh),rR=P(x1+e,yc,h+rh);
  poly([eT,eR,rR,rL],shade(col,-40));poly([P(x1,y1,h),P(x1,y0,h),P(x1,yc,h+rh)],wallR,TB_OL);
  poly([eL,eB,rR,rL],col,shade(col,-60));
  // rows of tiles, each one a little lighter or darker, a shadow under every row, a few mossy patches
  tbTexQ(eL,eB,rR,rL,'tiles',x0*7+y0*13,x1-x0+2*e,Math.hypot(y1+e-yc,rh));
  // the bargeboard along the gable
  tbSeg(eB,rR,shade(col,-70),2.5);tbSeg(eR,rR,shade(col,-70),2.5);}
function tbDisc(x,y,rx,ry,fill,line){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill();if(line){ctx.strokeStyle=line;ctx.lineWidth=1;ctx.stroke();}}
// surface textures, so walls and roofs read as real materials: plaster, cut stone, brick, boards, roof tiles and slates.
// tbTexQ paints inside the quad A (bottom-left) B (bottom-right) C (top-right) D (top-left); L and V are its width and height in
// world pixels, so the pattern keeps a steady size whatever the face. tbTex does the same for a face given by tbF/tbR (u,h ranges).
// (v2.3.806, owner request: prettier and quicker) every stone or tile used to be its own few strokes, hundreds to a face. Now each
// material is one small see-through sheet, made once, that repeats without a seam and is laid tilted over the face; then light from
// above on roofs, and soft shade under the eaves and at the foot of walls.
const TB_SHEET={};
function tbSheet(kind){const old=TB_SHEET[kind];if(old&&old.c.width)return old;
  const [L,V]={tiles:[168,72],slate:[168,68],stone:[240,96],brick:[208,48],wood:[170,64],plaster:[160,96]}[kind],K=2,R=seeded(kind.length*7+kind.charCodeAt(0)),e={c:document.createElement('canvas'),K};
  e.c.width=L*K;e.c.height=V*K;const c=e.c.getContext('2d'),T=[new Path2D(),new Path2D(),new Path2D()],lo=new Path2D(),hi=new Path2D(),gr=new Path2D();
  const lay=cols=>[-L,0,L].forEach(dx=>[-V,0,V].forEach(dy=>{c.setTransform(K,0,0,K,dx*K,dy*K);cols.forEach(([p,col,w])=>{if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke(p);}else{c.fillStyle=col;c.fill(p);}});}));
  if(kind==='tiles'||kind==='slate'){const rh=kind==='slate'?8.5:9,tw=kind==='slate'?12:10.5,d=kind==='slate'?1:3.6;
    for(let v=0,row=0;v<V-1;v+=rh,row++)for(let n=0;n<L/tw;n++){const u=(n-(row%2)/2)*tw,t=R(),k=t<.2?0:t<.42?1:t<.56?2:3,a=u+.5,b=u+tw-.5;
      if(k<3){const p=T[k];p.moveTo(a,v+rh);p.lineTo(a,v+d);p.quadraticCurveTo(a,v,u+tw/2,v);p.quadraticCurveTo(b,v,b,v+d);p.lineTo(b,v+rh);p.closePath();}
      lo.moveTo(u,v+rh);lo.lineTo(u,v+d);lo.quadraticCurveTo(u,v,u+tw/2,v);lo.quadraticCurveTo(u+tw,v,u+tw,v+d);
      hi.moveTo(u+1.6,v+d+1);hi.quadraticCurveTo(u+2,v+1.5,u+tw/2,v+1.5);hi.quadraticCurveTo(u+tw-2,v+1.5,u+tw-1.6,v+d+1);}
    lay([[T[0],'rgba(40,10,40,.15)'],[T[1],'rgba(255,236,200,.13)'],[T[2],'rgba(255,150,70,.15)'],[hi,'rgba(255,246,224,.22)',1.1],[lo,'rgba(44,18,34,.42)',1]]);}
  else if(kind==='stone'){let v=0,row=0;for(const h of [12,11,13,11.5,12.5,11,13,12]){let u=-(row%2)*10-R()*4;const end=u+L;while(u<end-1){let w=17+R()*13;if(end-u-w<17)w=end-u>34?(end-u)/2:end-u;const t=R(),k=t<.24?0:t<.52?1:t<.68?2:3;
        if(k<3)T[k].roundRect(u+.7,v+.7,w-1.4,h-1.4,2.2);lo.roundRect(u+.3,v+.3,w-.6,h-.6,2.4);hi.moveTo(u+2.4,v+h-1.7);hi.lineTo(u+w-2.4,v+h-1.7);u+=w;}v+=h;row++;}
    lay([[T[0],'rgba(66,54,74,.13)'],[T[1],'rgba(255,252,240,.24)'],[T[2],'rgba(200,150,90,.16)'],[lo,'rgba(74,58,50,.36)',.9],[hi,'rgba(255,255,248,.42)',1]]);}
  else if(kind==='brick'){for(let v=0,row=0;v<V;v+=6,row++){lo.moveTo(0,v);lo.lineTo(L,v);for(let n=0;n<16;n++){const u=n*13-(row%2)*6.5,t=R();if(t<.62)T[t<.25?0:t<.45?1:2].rect(u,v,13,6);lo.moveTo(u,v);lo.lineTo(u,v+6);}}
    lay([[T[0],'rgba(80,20,30,.18)'],[T[1],'rgba(255,214,180,.26)'],[T[2],'rgba(240,130,70,.16)'],[lo,'rgba(250,234,212,.5)',.9]]);}
  else if(kind==='wood'){for(let u=0;u<L-1;u+=8.5){const t=R();if(t<.6)T[t<.3?0:1].rect(u,0,8.5,V);lo.moveTo(u,0);lo.lineTo(u,V);hi.moveTo(u+1.2,0);hi.lineTo(u+1.2,V);const a=u+3+R()*3.4,q=V*R()*.4;gr.moveTo(a,q);gr.quadraticCurveTo(a+1.2,q+V*.25,a,q+V*(.3+R()*.3));}
    lay([[T[0],'rgba(50,24,20,.12)'],[T[1],'rgba(255,226,176,.2)'],[gr,'rgba(74,42,24,.26)',.9],[lo,'rgba(62,34,20,.46)',1.1],[hi,'rgba(255,236,200,.3)',.9]]);}
  else{for(let i=0;i<58;i++){const x=R()*L,y=R()*V,r=3+R()*6;T[i%2].moveTo(x+r,y);T[i%2].ellipse(x,y,r,r*.6,0,0,7);}lay([[T[0],'rgba(196,150,96,.1)'],[T[1],'rgba(255,255,255,.2)']]);}
  e.M=new DOMMatrix([1/K,0,0,1/K,0,0]);return TB_SHEET[kind]=e;}
// one pattern to a sheet, kept: making it again for every wall was a good part of a building's cost
function tbPat(e){return e.p||(e.p=ctx.createPattern(e.c,'repeat'));}
function tbTexQ(A,B,C,D,kind,seed,L,V){const c=ctx,e=tbSheet(kind),sd=Math.abs(seed|0),roof=kind==='tiles'||kind==='slate';c.save();c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.lineTo(C.x,C.y);c.lineTo(D.x,D.y);c.closePath();
  c.transform((B.x-A.x)/L,(B.y-A.y)/L,(D.x-A.x)/V,(D.y-A.y)/V,A.x,A.y); // u to the right, v up; the path stays where it is
  const p=tbPat(e);p.setTransform(new DOMMatrix([1,0,0,1,-(sd*37%240),0]).multiply(e.M));c.fillStyle=p;c.fill();
  if(roof||V>18){const g=c.createLinearGradient(0,0,0,V);if(roof){g.addColorStop(0,'rgba(40,14,50,.2)');g.addColorStop(.45,'rgba(80,40,60,.05)');g.addColorStop(.5,'rgba(255,232,180,.02)');g.addColorStop(1,'rgba(255,232,180,.15)');}
    else{const a=Math.min(16,V*.3)/V,b=1-Math.min(12,V*.22)/V;g.addColorStop(0,'rgba(54,40,52,.24)');g.addColorStop(a,'rgba(54,40,52,0)');g.addColorStop(b,'rgba(54,36,60,0)');g.addColorStop(1,'rgba(54,36,60,.2)');}c.fillStyle=g;c.fill();}
  if(roof&&sd%3){const R=seeded(sd+3),u=L*(.1+R()*.75);c.fillStyle='rgba(112,156,70,.55)';c.beginPath();for(let k=0;k<7;k++){const x=u+(R()-.5)*16,y=2+R()*5,r=1.6+R()*1.8;c.moveTo(x+r,y);c.arc(x,y,r,0,7);}c.fill();} // a little moss at the eaves
  c.restore();}
// (v2.3.411) climbing ivy on a face: a few wandering vines from the ground up, dense leaves along them, small blossoms among them
function tbIvy(S,u,h0,h1,seed,spread){const c=ctx,R=seeded(seed||9),sp=(spread||14)*.8,stem=new Path2D(),leaf=[new Path2D(),new Path2D(),new Path2D()],fl=new Path2D();
  for(let v=0;v<3;v++){let uu=u+(R()-.5)*sp,h=h0,p=S(uu,h);const top=h0+(h1-h0)*(v?.55+R()*.3:.92);stem.moveTo(p.x,p.y);
    while(h<top){h+=5+R()*4;uu+=(R()-.5)*6;p=S(uu,h);stem.lineTo(p.x,p.y);const w=1-.55*(h-h0)/(h1-h0+1);for(let k=0;k<3;k++){const x=p.x+(R()-.5)*11*w,y=p.y+(R()-.5)*6,r=(2.3+R()*1.1)*(.6+w*.5);for(const [q,l,d] of [[r,leaf[0],1],[r*.8,leaf[1],0]]){l.moveTo(x+q,y+d);l.ellipse(x,y+d,q,q*.8,0,0,7);}
        if(k===0){leaf[2].moveTo(x+r*.3,y-r*.3);leaf[2].arc(x-r*.2,y-r*.3,r*.4,0,7);}if(R()<.06){fl.moveTo(x+1.5,y-1);fl.arc(x,y-1,1.5,0,7);}}}}
  c.strokeStyle='#5a5230';c.lineWidth=1.1;c.stroke(stem);['#2f6a34','#4b9040','#86c25a'].forEach((q,i)=>{c.fillStyle=q;c.fill(leaf[i]);});c.fillStyle='#ffd9e6';c.fill(fl);}
// an iron wall lantern with a warm glass (the glow is part of the picture)
function tbLantern(p){const c=ctx;c.strokeStyle='#2a2420';c.lineWidth=1.6;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+7,p.y);c.lineTo(p.x+7,p.y+3);c.stroke();
  const g=c.createRadialGradient(p.x+7,p.y+9,0,p.x+7,p.y+9,14);g.addColorStop(0,'rgba(255,210,120,.45)');g.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=g;c.fillRect(p.x-7,p.y-5,28,28);
  c.fillStyle='#2a2420';c.fillRect(p.x+3,p.y+3,8,2);c.fillRect(p.x+3,p.y+13,8,2);c.fillStyle='#ffd88a';c.fillRect(p.x+4,p.y+5,6,8);c.fillStyle='#fff4d0';c.fillRect(p.x+6,p.y+7,2,4);c.strokeStyle='#2a2420';c.lineWidth=.8;c.strokeRect(p.x+4,p.y+5,6,8);}
// a window flower box under the sill
function tbFlowerBox(S,u0,u1,h,seed){const c=ctx,R=seeded(seed||5);tbQuad(S,u0,h-4,u1,h,'#7a4a2a');for(let u=u0+2;u<u1-1;u+=3.2){const p=S(u,h);c.fillStyle='#3e7a2a';c.beginPath();c.ellipse(p.x,p.y-1,2.4,2,0,0,7);c.fill();
    c.fillStyle=['#f07ca0','#f2e46b','#e8503a','#ffffff','#a87ad8'][Math.floor(R()*5)];c.beginPath();c.arc(p.x+(R()-.5)*2,p.y-2.6-R()*2,1.5,0,7);c.fill();}}
function tbTex(S,u0,h0,u1,h1,kind,seed){tbTexQ(S(u0,h0),S(u1,h0),S(u1,h1),S(u0,h1),kind,seed,Math.abs(u1-u0),Math.abs(h1-h0));}

/* ---------------- the General Store ---------------- */
function tbStore(b){const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,P=TB_P,c=ctx;
  const bx0=X0+6,bx1=X1-50,by0=Y0+4,byF=Y1-50,H1=44,H2=88,J=12; // J: how far the upper floor overhangs the street
  const plaster='#fbf0d6',plasterR='#e2d0aa',beam='#84583a',roof=tbRoof(b)||'#8e3b2e';
  poly([P(bx0,Y1),P(X1+24,Y1),P(X1+24,Y0+24),P(bx1,Y0)],'rgba(0,0,0,.2)');
  // ground floor: plaster, the side door on the right face
  tbBox(bx0,by0,bx1,byF,0,H1,plaster,plasterR);
  const GF=tbF(bx0,byF),GR=tbR(bx1,byF),W=bx1-bx0,D=byF-by0;
  tbTex(GF,0,0,W,H1,'plaster',11);tbTex(GR,0,0,D,H1,'plaster',12);tbTex(GF,0,0,W,7,'stone',13);tbTex(GR,0,0,D,7,'stone',14); // a stone plinth under the plaster
  tbQuad(GR,D*.5-11,0,D*.5+11,32,'#6a4426');tbSeg(GR(D*.5,0),GR(D*.5,32),'#3a2410',1.2);
  // the open shop front: dark inside, two shelves of jars and bottles, a lintel beam
  tbQuad(GF,14,4,W-14,38,'#3e2a1a');
  const jar=['#c84a3a','#e8c040','#5aa04a','#4a7ac8','#d88a3a','#a85ac8'];
  for(const [h,n] of [[14,9],[27,9]]){tbSeg(GF(16,h),GF(W-16,h),'#8a6a42',2);for(let i=0;i<n;i++){const p=GF(22+(W-44)*i/(n-1),h);c.fillStyle=jar[(i+h)%6];c.fillRect(p.x-2.5,p.y-7,5,7);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(p.x-1.5,p.y-6,1.2,4);}}
  tbQuad(GF,10,38,W-10,44,beam);
  for(const u of [10,W-10])tbSeg(GF(u,0),GF(u,40),beam,3);
  tbIvy(GR,D-8,0,H1+30,61,10);tbLantern(GR(D*.5+14,34));
  // upper floor, pushed out over the street, half-timbered
  tbBox(bx0-4,by0,bx1+4,byF+J,H1,H2,plaster,plasterR);
  const UF=tbF(bx0-4,byF+J),UR=tbR(bx1+4,byF+J),UW=W+8,UD=D+J;
  tbTex(UF,0,H1,UW,H2,'plaster',15);tbTex(UR,0,H1,UD,H2,'plaster',16);
  for(const [S,L] of [[UF,UW],[UR,UD]]){for(const t of [0,.25,.5,.75,1])tbSeg(S(L*t,H1),S(L*t,H2),beam,2.6);tbSeg(S(0,H1+2),S(L,H1+2),beam,3);tbSeg(S(0,H2-2),S(L,H2-2),beam,2.6);
    for(const t of [0,.5])tbSeg(S(L*t,H1+2),S(L*(t+.25),H2-2),beam,1.6);for(const t of [.5,1])tbSeg(S(L*t,H1+2),S(L*(t-.25),H2-2),beam,1.6);}
  // joist ends under the overhang
  for(let u=6;u<UW;u+=14){const p=UF(u,H1);c.fillStyle=beam;c.fillRect(p.x-2,p.y-1,4,4);}
  // a bay window in the middle of the upper floor, small panes
  {const u0=UW*.5-22,u1=UW*.5+22,d=8;tbBox(bx0-4+u0,byF+J,bx0-4+u1,byF+J+d,H1+8,H2-6,'#d8c8a4','#b8a684','#c9b38e');
    const BF=tbF(bx0-4+u0,byF+J+d);tbQuad(BF,4,H1+12,40,H2-10,'#9cc8e4');for(const u of [16,28])tbSeg(BF(u,H1+12),BF(u,H2-10),'#f4ead6',1.2);tbSeg(BF(4,H1+24),BF(40,H1+24),'#f4ead6',1.2);}
  // a window on the right face upstairs with flower box
  tbQuad(UR,UD*.5-12,H1+12,UD*.5+12,H2-12,'#8cb8d8');tbSeg(UR(UD*.5,H1+12),UR(UD*.5,H2-12),'#f4ead6',1.2);
  tbQuad(UR,UD*.5-14,H1+8,UD*.5+14,H1+12,'#7a4a2a');for(let i=0;i<5;i++){const p=UR(UD*.5-11+i*5.5,H1+13);tbDisc(p.x,p.y,2.4,2,i%2?'#f07ca0':'#f2e46b');}
  // the roof and a brick chimney
  tbGableX(bx0-4,by0,bx1+4,byF+J,H2,54,roof,plasterR);
  {const cx=bx0+26,cy=by0+14;tbBox(cx,cy,cx+14,cy+14,H2+24,H2+66,'#a85a3e','#8a4632','#6a3a2a');tbTex(tbF(cx,cy+14),0,H2+24,14,H2+66,'brick',17);tbTex(tbR(cx+14,cy+14),0,H2+24,14,H2+66,'brick',18);
    tbBox(cx-1.5,cy-1.5,cx+15.5,cy+15.5,H2+62,H2+66,'#8a4632','#6a3a2a','#3a2a22');}
  // the hanging sign: an iron bracket off the front corner, a round board with a coin purse
  {const a=UF(2,H2-14),z=P(bx0-4,byF+J+30,H2-14);tbSeg(a,z,'#2a2420',2.4);tbSeg(UF(2,H2-30),P(bx0-4,byF+J+18,H2-14),'#2a2420',1.4);
    const s=P(bx0-4,byF+J+26,H2-30);tbSeg({x:s.x,y:s.y-16},{x:s.x,y:s.y-7},'#2a2420',1);
    tbDisc(s.x,s.y+4,12,12,'#6a4426',TB_OL);tbDisc(s.x,s.y+4,9.5,9.5,'#2e4a2e');
    c.fillStyle='#c8a050';c.beginPath();c.ellipse(s.x,s.y+7,6,5,0,0,7);c.fill();c.fillStyle='#8a6a2a';c.fillRect(s.x-3,s.y,6,2);
    c.fillStyle='#ffd24a';c.beginPath();c.arc(s.x+5,s.y+9,3,0,7);c.fill();c.strokeStyle='#8a6a2a';c.lineWidth=.8;c.stroke();}
  // the market stall: a striped awning on posts over a long counter of produce
  const sy1=Y1-6,ay=byF+22,ax0=bx0+4,ax1=bx1-4,n=9; // ay: where the awning ends, the counter stands in front of it
  for(const x of [ax0+4,ax1-4]){tbBox(x-2,ay-2,x+2,ay+2,0,30,'#7a5230','#5e3e22');}
  // the awning: red and cream stripes from the wall down to the posts, a scalloped edge
  for(let i=0;i<n;i++){const xa=ax0+(ax1-ax0)*i/n,xb=ax0+(ax1-ax0)*(i+1)/n,col=i%2?'#f4ead6':roof;
    poly([P(xa,byF,H1-2),P(xb,byF,H1-2),P(xb,ay,30),P(xa,ay,30)],col,'rgba(60,30,20,.5)');
    const m=P((xa+xb)/2,ay,30);c.fillStyle=col;c.beginPath();c.arc(m.x,m.y,(xb-xa)*.38,0,Math.PI);c.fill();}
  // a balance scale hanging from the awning's front edge
  {const h=P(ax0+(ax1-ax0)*.72,ay,30);tbSeg(h,{x:h.x,y:h.y+8},'#5a4632',1);c.strokeStyle='#8a6a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(h.x-11,h.y+8);c.lineTo(h.x+11,h.y+8);c.stroke();
    for(const s of [-1,1]){tbSeg({x:h.x+s*11,y:h.y+8},{x:h.x+s*8,y:h.y+17},'#8a6a2a',.8);tbSeg({x:h.x+s*11,y:h.y+8},{x:h.x+s*14,y:h.y+17},'#8a6a2a',.8);
      c.fillStyle='#c8a050';c.beginPath();c.ellipse(h.x+s*11,h.y+17,4.5,1.8,0,0,Math.PI);c.fill();}}
  // the counter
  tbBox(ax0+14,sy1-26,ax1-14,sy1-8,0,20,'#9a6a3a','#7a5230','#b8844a');
  // produce crates along the counter top
  const goods=[['#d83a2a','#f05a3a'],['#5aa040','#7ac85a'],['#e8892a','#f0a84a'],['#d8b070','#e8c890'],['#7a3a8a','#9a5aa8'],['#e8c040','#f4d860']];
  const cw=(ax1-ax0-36)/6;
  for(let i=0;i<6;i++){const x=ax0+18+i*cw;tbBox(x,sy1-24,x+cw-4,sy1-10,20,27,'#c8a060','#a07a42','#5a3a20');
    const m=P(x+cw/2-2,sy1-17,27);for(let k=0;k<6;k++){const dx=(k%3-1)*5.2,dy=(k<3?-2:2);tbDisc(m.x+dx,m.y+dy-2,goods[i][k%2?1:0]===undefined?3:3.2,2.6,goods[i][k%2]);}
    if(i===3){c.fillStyle='#b88848';for(const dx of [-5,5]){c.beginPath();c.ellipse(m.x+dx,m.y-3,4.5,2.6,.3,0,7);c.fill();}}}
  // the side yard: a hand cart of pumpkins, barrels and sacks
  {const x=bx1+8,y=by0+16;tbBox(x,y,x+30,y+40,10,22,'#9a6a3a','#7a5230','#5a3a20');
    const wl=P(x+30,y+30,9);tbDisc(wl.x,wl.y,4,9,'#6a4426',TB_OL);tbDisc(wl.x,wl.y,1.5,3,'#3a2716');
    tbSeg(P(x,y+40,18),P(x-4,y+64,14),'#7a5230',2.4);tbSeg(P(x+30,y+40,18),P(x+26,y+64,14),'#7a5230',2.4);
    for(const [dx,dy] of [[8,10],[20,12],[12,26],[22,28],[15,18]]){const p=P(x+dx,y+dy,24);tbDisc(p.x,p.y-3,5.5,4.2,'#e07a2a','#a04a1a');tbSeg({x:p.x,y:p.y-7},{x:p.x+1,y:p.y-10},'#4a6a2a',1.5);}}
  barrel(bx1+16,Y1-14,'#8a5a32');barrel(bx1+34,Y1-24,'#7a4a2a');sack(bx1+38,Y1-4);sack(bx1+26,Y1+2);}


/* ---------------- the Smithy ---------------- */
// an open forge shed: the inside shows under a high slate roof; the anvil, barrel and weapon rack stand in the yard in front
const tbSmithGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE;
  return{X0,Y0,X1,Y1,Yr:Y0+78,HB:108,HF:88,hx0:X0+14,hx1:X0+74,hy0:Y0+12,hy1:Y0+58,HH:30,anv:{x:X0+96,y:Y0+104},bar:{x:X0+44,y:Y1-20}};};
function tbSmith(b){const G=tbSmithGeo(b),{X0,Y0,X1,Y1,Yr,HB,HF,hx0,hx1,hy0,hy1,HH}=G,P=TB_P,c=ctx,stone='#bdb4a6',stoneR='#9c9284',slate='#7384a6';
  const roofH=y=>HB-(HB-HF)*(y-(Y0-8))/(Yr-(Y0-8));
  poly([P(X0,Y1),P(X1+24,Y1),P(X1+24,Y0+24),P(X1,Y0)],'rgba(0,0,0,.18)');
  // a floor of flagstones under the shed, packed earth in the yard
  poly([P(X0,Y0),P(X1,Y0),P(X1,Y1),P(X0,Y1)],'#8a7a62');
  poly([P(X0,Y0),P(X1,Y0),P(X1,Yr),P(X0,Yr)],'#6e6a64');ctx.globalAlpha=.35;for(let x=X0+16;x<X1;x+=22)tbSeg(P(x,Y0),P(x,Yr),'#4a4640',1);for(let y=Y0+18;y<Yr;y+=18)tbSeg(P(X0,y),P(X1,y),'#4a4640',1);ctx.globalAlpha=1;
  // stone walls at the back and on the left, up to the roof
  const course=(S,L,h0,h1,col)=>{ctx.globalAlpha=.5;for(let h=h0+10;h<h1;h+=10)tbSeg(S(0,h),S(L,h),col,1);ctx.globalAlpha=1;};
  tbBox(X0,Y0,X1,Y0+10,0,HB,stone,stoneR);tbTex(tbF(X0,Y0+10),0,0,X1-X0,HB,'stone',21);
  tbBox(X0,Y0+10,X0+10,Yr,0,HF+6,stone,stoneR);tbTex(tbR(X0+10,Yr),0,0,Yr-Y0-10,HF+6,'stone',22);tbIvy(tbR(X0+10,Yr),10,0,HF-10,62,12);
  // tools hanging on the back wall: tongs, two hammers, a rasp
  {const S=tbF(X0,Y0+10);for(const [u,k] of [[96,'t'],[112,'h'],[124,'h'],[140,'t'],[156,'r']]){const a=S(u,74),z=S(u,48);c.fillStyle='#3a3632';c.beginPath();c.arc(a.x,a.y,1.6,0,7);c.fill();
      if(k==='t'){tbSeg(a,z,'#2a2826',2);tbSeg(a,{x:z.x+4,y:z.y},'#2a2826',2);}
      else if(k==='h'){tbSeg(a,{x:z.x,y:z.y+6},'#7a5230',2.4);c.fillStyle='#4a4846';c.fillRect(z.x-5,z.y+4,10,6);}
      else{c.fillStyle='#5a5856';c.fillRect(z.x-2,a.y,4,z.y-a.y);}}}
  // the hearth: a stone block with a fire pit, bellows beside it, a heap of coal
  tbBox(hx0,hy0,hx1,hy1,0,HH,'#a8a096','#888076','#6a645c');tbTex(tbF(hx0,hy1),0,0,hx1-hx0,HH,'stone',23);tbTex(tbR(hx1,hy1),0,0,hy1-hy0,HH,'stone',24);
  poly([P(hx0+8,hy0+8,HH),P(hx1-8,hy0+8,HH),P(hx1-8,hy1-8,HH),P(hx0+8,hy1-8,HH)],'#2a1a14');
  {const S=tbF(hx0,hy1);tbQuad(S,18,6,42,20,'#1a120e');}
  // the hood and the chimney stack, through the roof
  tbBox(hx0+6,hy0,hx1-6,hy0+20,HH+30,roofH(hy0+20)-2,'#8a847a','#6e685e');
  poly([P(hx0+2,hy0+30,HH+22),P(hx1-2,hy0+30,HH+22),P(hx1-6,hy0+20,HH+30),P(hx0+6,hy0+20,HH+30)],'#7e786e',TB_OL);
  {const bx=hx1+4,by=hy0+18;poly([P(bx,by,22),P(bx+22,by+4,16),P(bx+22,by+24,14),P(bx,by+20,22)],'#7a4a2a',TB_OL);tbSeg(P(bx+22,by+14,15),P(bx+34,by+14,12),'#5a3a1c',2.4);
    const n=P(bx-2,by+10,24);tbSeg(n,P(hx1-2,by+8,HH-6),'#3a3632',2);}
  for(let i=0;i<9;i++){const p=P(hx0+6+(i%3)*7,hy1+8+Math.floor(i/3)*5,0);tbDisc(p.x,p.y-3-(i%2)*2,4,3,'#1e1c1c');}
  // the slate roof, high enough to see the forge under it
  const e=8;poly([P(X0-e,Yr+e,HF),P(X1+e,Yr+e,HF),P(X1+e,Y0-8,HB),P(X0-e,Y0-8,HB)],slate,'#2a2c34');
  tbTexQ(P(X0-e,Yr+e,HF),P(X1+e,Yr+e,HF),P(X1+e,Y0-8,HB),P(X0-e,Y0-8,HB),'slate',25,X1-X0+2*e,Math.hypot(Yr+e-Y0+8,HB-HF));
  poly([P(X0-e,Yr+e,HF),P(X1+e,Yr+e,HF),P(X1+e,Yr+e,HF-6),P(X0-e,Yr+e,HF-6)],'#3a3e4a',TB_OL);
  poly([P(X1+e,Yr+e,HF),P(X1+e,Y0-8,HB),P(X1+e,Y0-8,HB-6),P(X1+e,Yr+e,HF-6)],'#30343e',TB_OL);
  {const cy0=hy0+2,cy1=hy0+20,cx0=hx0+16,cx1=hx1-16;tbBox(cx0,cy0,cx1,cy1,roofH(cy1)-4,HB+46,'#8a847a','#6e685e','#4a4642');tbTex(tbF(cx0,cy1),0,roofH(cy1)-4,cx1-cx0,HB+40,'stone',26);tbTex(tbR(cx1,cy1),0,roofH(cy1)-4,cy1-cy0,HB+40,'stone',27);tbQuad(tbF(cx0,cy1),-2,HB+40,cx1-cx0+2,HB+46,'#6e685e');}
  // timber posts holding the roof's front edge
  for(const x of [X0+4,(X0+X1)/2,X1-6]){tbBox(x-3,Yr-3,x+3,Yr+3,0,HF-6,'#6a4a2a','#4e3620');tbTex(tbF(x-3,Yr+3),0,0,6,HF-6,'wood',28+x);}
  tbBox(X1-9,Y0+30,X1-3,Y0+36,0,HB-14,'#6a4a2a','#4e3620');
  // the quench barrel of water
  barrel(G.bar.x,G.bar.y,'#6a4a2a');{const p=P(G.bar.x,G.bar.y,15);tbDisc(p.x,p.y,6,3,'#3a6a8a');}
  // the anvil on its stump
  {const p=P(G.anv.x,G.anv.y);c.fillStyle='#6a4426';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y,11,5.5,0,0,Math.PI);c.lineTo(p.x-11,p.y-14);c.ellipse(p.x,p.y-14,11,5.5,0,Math.PI,0,true);c.closePath();c.fill();c.stroke();
    tbDisc(p.x,p.y-14,11,5.5,'#9a6a3a',TB_OL);tbDisc(p.x,p.y-14,6,3,'#7a5230');
    const t=p.y-30;c.fillStyle='#3e3c3e';c.beginPath();c.moveTo(p.x-6,p.y-16);c.lineTo(p.x+6,p.y-16);c.lineTo(p.x+4,t+6);c.lineTo(p.x-4,t+6);c.closePath();c.fill();
    c.fillStyle='#55535a';c.beginPath();c.moveTo(p.x-12,t+6);c.lineTo(p.x+11,t+6);c.lineTo(p.x+13,t);c.lineTo(p.x-12,t);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(p.x-12,t);c.lineTo(p.x-24,t+2);c.lineTo(p.x-12,t+5);c.closePath();c.fill();c.stroke();
    c.fillStyle='#7a787e';c.fillRect(p.x-11,t-1,23,2);
    tbSeg({x:p.x+10,y:p.y-2},{x:p.x+16,y:p.y-18},'#7a5230',2);c.fillStyle='#3e3c3e';c.fillRect(p.x+12,p.y-22,8,5);}
  // the weapon rack: three swords standing, an axe, two round shields leaning
  {const x0=X1-40,x1=X1-12,y=Y1-26;for(const x of [x0,x1])tbBox(x-2,y-2,x+2,y+2,0,30,'#7a5230','#5a3a1c');tbSeg(P(x0,y,26),P(x1,y,26),'#7a5230',2.6);tbSeg(P(x0,y,8),P(x1,y,8),'#7a5230',2.6);
    for(const u of [.2,.45,.7]){const bt=P(x0+(x1-x0)*u,y,2),tp=P(x0+(x1-x0)*u,y,40);tbSeg(bt,tp,'#c8ccd4',2.4);tbSeg(tp,{x:tp.x,y:tp.y-3},'#e8ecf4',1.2);
      const g=P(x0+(x1-x0)*u,y,14);tbSeg({x:g.x-5,y:g.y},{x:g.x+5,y:g.y},'#8a6a2a',2.2);tbSeg(g,P(x0+(x1-x0)*u,y,4),'#5a3a1c',2.4);}
    {const a=P(x0+(x1-x0)*.92,y,4),z=P(x0+(x1-x0)*.92,y,34);tbSeg(a,z,'#7a5230',2);c.fillStyle='#9aa0a8';c.beginPath();c.moveTo(z.x,z.y+2);c.quadraticCurveTo(z.x+11,z.y+4,z.x+9,z.y+13);c.lineTo(z.x,z.y+9);c.closePath();c.fill();c.strokeStyle=TB_OL;c.stroke();}
    for(const [dx,col] of [[-14,'#a83a2a'],[34,'#3a5a9a']]){const p=P(x0+dx,y+10,14);tbDisc(p.x,p.y,10,12,col,TB_OL);tbDisc(p.x,p.y,7,8.5,shade(col,20));tbDisc(p.x,p.y,2.6,2.6,'#d8c070',TB_OL);}}
  // the trade sign: a horseshoe on a board hanging from the roof edge
  {const h=P(X0+30,Yr+e,HF-6);tbSeg(h,{x:h.x,y:h.y+8},'#2a2420',1.2);const s={x:h.x,y:h.y+20};c.fillStyle='#6a4426';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.roundRect(s.x-12,s.y-12,24,22,3);c.fill();c.stroke();
    c.strokeStyle='#c8ccd4';c.lineWidth=3.2;c.beginPath();c.arc(s.x,s.y-1,6.5,Math.PI*.85,Math.PI*2.15,false);c.stroke();c.fillStyle='#2a2826';for(const a of [1.1,1.5,1.9]){c.beginPath();c.arc(s.x+Math.cos(a*Math.PI)*6.5,s.y-1+Math.sin(a*Math.PI)*6.5,.9,0,7);c.fill();}}
}
// what moves: the fire in the hearth, sparks off the anvil, smoke from the chimney, steam over the barrel
function tbSmithLive(b){const G=tbSmithGeo(b),P=TB_P,c=ctx,t=now;c.save();
  const f=P((G.hx0+G.hx1)/2,(G.hy0+G.hy1)/2,G.HH),fl=.75+Math.sin(t*9)*.12+Math.sin(t*23)*.08;
  c.globalCompositeOperation='lighter';{const g=c.createRadialGradient(f.x,f.y,2,f.x,f.y,70);g.addColorStop(0,`rgba(255,150,50,${.55*fl})`);g.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=g;c.beginPath();c.ellipse(f.x,f.y+14,80,46,0,0,7);c.fill();}
  c.globalCompositeOperation='source-over';
  tbDisc(f.x,f.y,15,6,`rgba(255,${120+Math.round(60*fl)},40,.95)`);
  for(let k=0;k<5;k++){const ph=(t*2.2+k*.37)%1,x=f.x-10+k*5+Math.sin(t*7+k)*2,hgt=10+12*(1-ph)*fl;c.fillStyle=k%2?'rgba(255,210,90,.9)':'rgba(255,120,40,.9)';c.beginPath();c.moveTo(x-3.5,f.y);c.quadraticCurveTo(x,f.y-hgt*1.4,x+3.5,f.y);c.closePath();c.fill();}
  // a hot bar on the anvil, and sparks every strike
  const a=P(G.anv.x,G.anv.y,31);c.fillStyle=`rgb(255,${150+Math.round(50*Math.sin(t*3))},60)`;c.fillRect(a.x-6,a.y-2,12,3);
  const strike=(t%1.4)/1.4;if(strike<.45){for(let k=0;k<9;k++){const ang=-Math.PI*(.15+.7*((k*.37)%1)),sp=30+((k*53)%40),d=strike*sp*2.2;
    c.fillStyle=k%3?'#ffd060':'#fff2b0';c.globalAlpha=1-strike/.45;c.fillRect(a.x+Math.cos(ang)*d,a.y+Math.sin(ang)*d+d*d*.012,2,2);}c.globalAlpha=1;}
  // chimney smoke
  const ch=P(G.hx0+30,G.hy0+11,G.HB+46);for(let k=0;k<5;k++){const ph=(t*.25+k/5)%1;tbDisc(ch.x+ph*26+Math.sin(t+k)*4,ch.y-ph*70,6+ph*14,5+ph*11,`rgba(110,105,100,${.45*(1-ph)})`);}
  // steam off the barrel now and then
  const bb=P(G.bar.x,G.bar.y,16),sp=(t*.5)%1;if(sp<.6)for(let k=0;k<3;k++){const ph=Math.min(1,sp/.6+k*.15);tbDisc(bb.x+Math.sin(t*2+k)*4,bb.y-ph*30,4+ph*6,3+ph*4,`rgba(235,240,245,${.4*(1-ph)})`);}
  c.restore();}

// where light shines out at night (js/nightlights.js), in world-view coordinates
const tbLit=(pts)=>pts.map(([x,y,h,door])=>{const p=proj(x,y);return{x:p.x,y:p.y-h,door:door?1:0};});
const tbStoreLights=b=>{const X0=b.x*TILE,X1=(b.x+b.w)*TILE,Y0=b.y*TILE,Y1=(b.y+b.h)*TILE;return tbLit([[X0+60,Y1-50,20],[X0+150,Y1-50,20],[(X0+X1)/2-24,Y1-30,66],[X1-46,Y0+40,66]]);};
const tbSmithLights=b=>{const G=tbSmithGeo(b);return tbLit([[(G.hx0+G.hx1)/2,G.hy1,34],[(G.hx0+G.hx1)/2,G.hy1+20,10,1],[G.anv.x,G.anv.y,30]]);};
/* ---------------- the Guild Hall ---------------- */
// an adventurers' longhall: low plank walls under a steep shingle roof with crossed dragon heads, a porch with the guild
// shield, banners, a quest board out front and two braziers by the door
const tbGuildGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+8,bx1=X1-8,by0=Y0+8,byF=Y1-52,Xc=(bx0+bx1)/2;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,Xc,H:42,RH:86,pd:26,brz:[{x:Xc-44,y:Y1-12},{x:Xc+44,y:Y1-12}],vent:{x:bx0+70,y:(by0+byF)/2}};};
// a dragon head at the end of a carved beam: the beam rises from (a) towards (z) and curls into a head facing out
function tbDragon(a,z,dir,col){const c=ctx;c.save();c.translate(z.x,z.y);c.scale(1.5,1.5);c.translate(-z.x,-z.y);c.strokeStyle=col;c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+z.x)/2+dir*2,(a.y+z.y)/2-6,z.x,z.y);c.stroke();
  c.fillStyle=col;c.beginPath();c.ellipse(z.x+dir*3,z.y-3,6,4.5,dir*.3,0,7);c.fill();
  c.beginPath();c.moveTo(z.x+dir*6,z.y-6);c.lineTo(z.x+dir*16,z.y-2);c.lineTo(z.x+dir*6,z.y+1);c.closePath();c.fill();
  c.beginPath();c.moveTo(z.x-dir*1,z.y-6);c.lineTo(z.x-dir*5,z.y-14);c.lineTo(z.x+dir*3,z.y-7);c.closePath();c.fill();
  c.fillStyle='#ffcf4a';c.beginPath();c.arc(z.x+dir*5,z.y-4.5,1.4,0,7);c.fill();c.lineCap='butt';c.restore();}
function tbGuild(b){const G=tbGuildGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,Xc,H,RH,pd}=G,P=TB_P,c=ctx,wood='#a4744a',woodR='#825836',shingle='#a8744a',ban=tbRoof(b)||'#2e4f8e',gold='#e8c25a';
  poly([P(bx0,Y1),P(X1+26,Y1),P(X1+26,Y0+26),P(bx1,Y0)],'rgba(0,0,0,.2)');
  // a plank boardwalk in front
  poly([P(bx0,byF),P(bx1,byF),P(bx1,Y1-2),P(bx0,Y1-2)],'#9a7a52',TB_OL);tbTexQ(P(bx0,Y1-2),P(bx0,byF),P(bx1,byF),P(bx1,Y1-2),'wood',35,Y1-2-byF,bx1-bx0);
  // plank walls on a stone footing
  tbBox(bx0,by0,bx1,byF,0,H,wood,woodR);
  const F=tbF(bx0,byF),R=tbR(bx1,byF),W=bx1-bx0,D=byF-by0;
  for(const [S,L,col] of [[F,W,'#4a3018'],[R,D,'#3e2814']]){tbTex(S,0,8,L,H,'wood',31+L);tbQuad(S,0,0,L,8,'#857e72');tbTex(S,0,0,L,8,'stone',33+L);tbSeg(S(0,H-3),S(L,H-3),'#3a2410',3);}
  // small shuttered windows
  for(const [S,u] of [[F,22],[F,W-44],[R,D/2-11]]){tbQuad(S,u,16,u+22,32,'#e8c878');tbSeg(S(u+11,16),S(u+11,32),'#3a2410',1.6);tbSeg(S(u,24),S(u+22,24),'#3a2410',1.6);
    tbQuad(S,u-7,15,u,33,'#3e5a8a');tbQuad(S,u+22,15,u+29,33,'#3e5a8a');tbFlowerBox(S,u-2,u+24,16,63+u);}
  tbIvy(R,6,8,H-4,64,10);for(const u of [W/2-27,W/2+19])tbLantern(F(u,30));
  // the steep shingle roof, and a log pile against the gable end
  tbGableX(bx0,by0,bx1,byF,H,RH,shingle,woodR);
  {const yc=(by0+byF)/2;ctx.globalAlpha=.25;for(let k=0;k<40;k++){const t=(k*.618)%1,s=((k*.381)%1),p=P(bx0+(bx1-bx0)*t,byF+10-(byF+10-yc)*s,H+RH*s);tbDisc(p.x,p.y,5,2.5,'#6a8a3a');}ctx.globalAlpha=1;
    // a round window high in the gable
    const gw=P(bx1,yc,H+RH*.42);tbDisc(gw.x,gw.y,7,9,'#e8c878',TB_OL);tbSeg({x:gw.x,y:gw.y-9},{x:gw.x,y:gw.y+9},'#3a2410',1.2);
    // crossed dragon heads at both ends of the ridge
    const e=10,rR=P(bx1+e,yc,H+RH),rL=P(bx0-e,yc,H+RH);
    tbDragon(P(bx1+e,yc+22,H+RH-20),{x:rR.x-14,y:rR.y-24},-1,'#3e2814');tbDragon(P(bx1+e,yc-22,H+RH-20),{x:rR.x+16,y:rR.y-26},1,'#4e3420');
    tbDragon(P(bx0-e,yc+22,H+RH-20),{x:rL.x-14,y:rL.y-24},-1,'#3e2814');tbDragon(P(bx0-e,yc-22,H+RH-20),{x:rL.x+16,y:rL.y-26},1,'#4e3420');
    // the smoke hole on the ridge
    const v=G.vent;tbBox(v.x-8,yc-8,v.x+8,yc+8,H+RH-6,H+RH+10,'#5a4028','#4a3420','#2a1c10');tbTex(tbF(v.x-8,yc+8),0,H+RH-6,16,H+RH+10,'wood',37);}
  for(let i=0;i<7;i++){const p=P(bx1+14+(i%3)*8,byF-30+Math.floor(i/3)*9,0);tbDisc(p.x,p.y-4-Math.floor(i/3)*7,4.5,4.5,'#8a6040',TB_OL);tbDisc(p.x,p.y-4-Math.floor(i/3)*7,2,2,'#c8a070');}
  // banners on the wall either side of the porch
  for(const u of [W/2-58,W/2+42]){const top=F(u,H-2);c.fillStyle='#3a2410';c.fillRect(top.x-1,top.y-2,18,3);const t0=F(u+1,H-4),t1=F(u+15,H-4),b0=F(u+1,6),b1=F(u+15,6),bm=F(u+8,14);
    poly([t0,t1,b1,bm,b0],ban,TB_OL);const m=F(u+8,26);c.fillStyle=gold;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,r=k%2?2.6:6;c.lineTo(m.x+Math.cos(a)*r,m.y+Math.sin(a)*r);}c.closePath();c.fill();}
  // the porch: two carved posts, a little gable roof facing the street, the guild shield in its gable
  {const y1=byF+pd,pw=30,ph=40,rh=26;for(const x of [Xc-pw+3,Xc+pw-3])tbBox(x-3,y1-3,x+3,y1+3,0,ph,'#6a4426','#4e3220');
    // the door under it
    tbQuad(F,W/2-17,0,W/2+17,32,'#3a2414');tbSeg(F(W/2,0),F(W/2,32),'#24160a',2);for(const h of [8,24]){tbSeg(F(W/2-17,h),F(W/2+17,h),'#8a8a8a',2);}
    poly([P(Xc-pw-4,byF,ph),P(Xc-pw-4,y1+4,ph),P(Xc,y1+4,ph+rh),P(Xc,byF,ph+rh)],shade(shingle,-30),TB_OL);
    poly([P(Xc-pw,y1,ph),P(Xc+pw,y1,ph),P(Xc,y1,ph+rh-2)],'#8a6040',TB_OL);
    poly([P(Xc,byF,ph+rh),P(Xc,y1+4,ph+rh),P(Xc+pw+4,y1+4,ph),P(Xc+pw+4,byF,ph)],shingle,TB_OL);tbTexQ(P(Xc+pw+4,y1+4,ph),P(Xc+pw+4,byF,ph),P(Xc,byF,ph+rh),P(Xc,y1+4,ph+rh),'tiles',36,y1+4-byF,Math.hypot(pw+4,rh));
    tbSeg(P(Xc-pw-4,y1+4,ph),P(Xc,y1+4,ph+rh),'#3e2814',3);tbSeg(P(Xc+pw+4,y1+4,ph),P(Xc,y1+4,ph+rh),'#3e2814',3);
    // the guild crest: a round shield, two crossed swords behind it
    const s=P(Xc,y1+2,ph+9);for(const d of [-1,1]){tbSeg({x:s.x-d*14,y:s.y+12},{x:s.x+d*14,y:s.y-12},'#d8dce4',2.6);tbSeg({x:s.x-d*11,y:s.y+6},{x:s.x-d*15,y:s.y+11},gold,2);}
    tbDisc(s.x,s.y,9,9,ban,TB_OL);tbDisc(s.x,s.y,6,6,shade(ban,25));tbDisc(s.x,s.y,2.4,2.4,gold,TB_OL);}
  // the quest board: two posts, a capped board pinned with notices and a WANTED poster
  {const x0=X0+12,x1=X0+70,y=Y1-16;for(const x of [x0,x1])tbBox(x-2,y-2,x+2,y+2,0,46,'#6a4426','#4e3220');
    tbBox(x0-2,y-3,x1+2,y,12,42,'#8a6040','#6a4426');poly([P(x0-6,y+4,42),P(x1+6,y+4,42),P(x1+6,y-6,48),P(x0-6,y-6,48)],shingle,TB_OL);
    const S=tbF(x0-2,y);const notes=[[4,30,12,10,'#f4ead6'],[18,32,10,8,'#f0e0a0'],[30,28,12,12,'#f4ead6'],[45,31,10,9,'#e8d8b8'],[6,16,10,10,'#e8d8b8'],[46,15,12,11,'#f4ead6']];
    for(const [u,h,w,hh,col] of notes){tbQuad(S,u,h,u+w,h+hh,col,'rgba(60,40,20,.5)');for(let k=2;k<hh-2;k+=3)tbSeg(S(u+2,h+k),S(u+w-2,h+k),'rgba(60,40,20,.5)',.7);const pin=S(u+w/2,h+hh-1);c.fillStyle='#c8382a';c.beginPath();c.arc(pin.x,pin.y,1.2,0,7);c.fill();}
    // the WANTED poster with a monster's face
    tbQuad(S,19,13,41,27,'#e8c890','rgba(60,40,20,.6)');tbQuad(S,19,24,41,27,'#a8382a',null);const f=S(30,18);tbDisc(f.x,f.y,4.5,3.8,'#5a3a2a');c.fillStyle='#e8c890';c.fillRect(f.x-2.5,f.y-1.5,1.6,1.6);c.fillRect(f.x+1,f.y-1.5,1.6,1.6);
    c.fillStyle='#5a3a2a';c.beginPath();c.moveTo(f.x-4,f.y-3);c.lineTo(f.x-6,f.y-7);c.lineTo(f.x-2,f.y-4);c.fill();c.beginPath();c.moveTo(f.x+4,f.y-3);c.lineTo(f.x+6,f.y-7);c.lineTo(f.x+2,f.y-4);c.fill();}
  // the brazier stands (their fire is drawn live)
  for(const z of G.brz){const p=P(z.x,z.y);for(const dx of [-6,0,6])tbSeg({x:p.x+dx,y:p.y+(dx?0:3)},{x:p.x+dx*.4,y:p.y-18},'#2a2622',2);
    c.fillStyle='#3a3632';c.beginPath();c.ellipse(p.x,p.y-20,10,4,0,0,Math.PI);c.lineTo(p.x-8,p.y-26);c.ellipse(p.x,p.y-26,10,4,0,Math.PI,0,true);c.closePath();c.fill();c.strokeStyle=TB_OL;c.lineWidth=1;c.stroke();tbDisc(p.x,p.y-26,9,3.6,'#2a1a10');}
}
function tbGuildLive(b){const G=tbGuildGeo(b),P=TB_P,c=ctx,t=now;c.save();
  for(const [i,z] of G.brz.entries()){const p=P(z.x,z.y,27),fl=.8+Math.sin(t*8+i*2)*.12+Math.sin(t*21+i)*.08;
    c.globalCompositeOperation='lighter';const g=c.createRadialGradient(p.x,p.y-6,1,p.x,p.y-6,40);g.addColorStop(0,`rgba(255,150,60,${.5*fl})`);g.addColorStop(1,'rgba(255,100,30,0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y-6,40,0,7);c.fill();c.globalCompositeOperation='source-over';
    for(let k=0;k<4;k++){const x=p.x-7+k*4.6+Math.sin(t*6+k+i)*1.5,h=(12+((k*7)%5)*2)*fl;c.fillStyle=k%2?'rgba(255,214,100,.95)':'rgba(255,120,40,.95)';c.beginPath();c.moveTo(x-3.5,p.y);c.quadraticCurveTo(x+Math.sin(t*9+k)*2,p.y-h*1.5,x+3.5,p.y);c.closePath();c.fill();}
    for(let k=0;k<3;k++){const ph=(t*.9+k/3+i*.2)%1;c.fillStyle=`rgba(255,200,90,${1-ph})`;c.fillRect(p.x+Math.sin(k*3+t)*6,p.y-12-ph*30,1.6,1.6);}}
  const yc=(G.by0+G.byF)/2,v=P(G.vent.x,yc,G.H+G.RH+12);for(let k=0;k<4;k++){const ph=(t*.2+k/4)%1;tbDisc(v.x+ph*20+Math.sin(t+k)*3,v.y-ph*60,5+ph*12,4+ph*9,`rgba(120,115,110,${.35*(1-ph)})`);}
  c.restore();}
const tbGuildLights=b=>{const G=tbGuildGeo(b);return tbLit([[G.bx0+33,G.byF,24],[G.bx1-33,G.byF,24],[G.bx1,(G.by0+G.byF)/2,24],[G.Xc,G.byF,14,1],[G.brz[0].x,G.brz[0].y,34],[G.brz[1].x,G.brz[1].y,34]]);};
/* ---------------- the Chapel ---------------- */
// a white stone chapel: the nave's gable faces the street with a stained-glass sun, a bell tower with a swinging bell and
// a spire crowned by a golden sun, stained-glass windows down the side, a glowing healing basin, an herb garden, doves
const tbChapelGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,nx0=X0+56,nx1=X1-44,ny0=Y0+52,nyF=Y1-40,xc=(nx0+nx1)/2;
  // the bell tower stands behind the nave, on its ridge line, tall enough for the belfry to show over the roof (v1.33.3)
  return{X0,Y0,X1,Y1,nx0,nx1,ny0,nyF,H:52,RH:62,tx0:xc-22,tx1:xc+22,ty0:Y0+4,ty1:Y0+48,TH:132,BH:30,SH:50,well:{x:X0+28,y:Y1-30}};};
function tbArchWin(S,uc,hw,h0,h1,fill){const pts=[S(uc-hw,h0),S(uc+hw,h0)];for(let i=0;i<=10;i++){const t=i/10,u=uc+hw-2*hw*t;pts.push(S(u,h1+Math.sqrt(Math.max(0,1-(2*t-1)**2))*hw));}poly(pts,fill,TB_OL);}
// the top of the bell tower: the stone cap, the slate spire and the golden sun (drawn again over the swinging bell)
function tbChapelTop(G){const {tx0,tx1,ty0,ty1,TH,BH,SH}=G,P=TB_P,c=ctx,slate='#7088b4',gold='#e8c25a';
  tbBox(tx0-3,ty0-3,tx1+3,ty1+3,TH+BH,TH+BH+6,'#d8d0c0','#c0b8a8','#c8c0b0');
  const apex=P((tx0+tx1)/2,(ty0+ty1)/2,TH+BH+6+SH);
  poly([P(tx0-3,ty1+3,TH+BH+6),P(tx1+3,ty1+3,TH+BH+6),apex],slate,TB_OL);tbTexQ(P(tx0-3,ty1+3,TH+BH+6),P(tx1+3,ty1+3,TH+BH+6),apex,apex,'slate',48,tx1-tx0+6,SH);
  poly([P(tx1+3,ty1+3,TH+BH+6),P(tx1+3,ty0-3,TH+BH+6),apex],shade(slate,-30),TB_OL);tbTexQ(P(tx1+3,ty1+3,TH+BH+6),P(tx1+3,ty0-3,TH+BH+6),apex,apex,'slate',49,ty1-ty0+6,SH);
  c.fillStyle=gold;c.strokeStyle='#8a6a2a';c.lineWidth=1;c.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,r=k%2?4:8;c.lineTo(apex.x+Math.cos(a)*r,apex.y-10+Math.sin(a)*r);}c.closePath();c.fill();c.stroke();tbSeg(apex,{x:apex.x,y:apex.y-4},'#8a6a2a',1.6);}
function tbChapel(b){const G=tbChapelGeo(b),{X0,Y0,X1,Y1,nx0,nx1,ny0,nyF,H,RH,tx0,tx1,ty0,ty1,TH,BH,SH}=G,P=TB_P,c=ctx,wall='#f2ede2',wallR='#d4cdbe',slate='#7088b4',gold='#e8c25a';
  poly([P(X0,Y1),P(X1+26,Y1),P(X1+26,Y0+26),P(X1,Y0)],'rgba(0,0,0,.18)');
  // a flagstone path from the door to the street
  const xc=(nx0+nx1)/2;poly([P(xc-16,nyF),P(xc+16,nyF),P(xc+16,Y1),P(xc-16,Y1)],'#c8c0b0',TB_OL);ctx.globalAlpha=.4;for(let y=nyF+9;y<Y1;y+=9)tbSeg(P(xc-16,y),P(xc+16,y),'#7a7468',1);ctx.globalAlpha=1;
  // the herb garden beside the nave: a low fence, rows of herbs and lavender
  {const gx0=nx1+6,gx1=X1-4,gy0=Y0+14,gy1=nyF+30;poly([P(gx0,gy0),P(gx1,gy0),P(gx1,gy1),P(gx0,gy1)],'#6a4a30');
    for(let r=0;r<4;r++)for(let k=0;k<5;k++){const p=P(gx0+6+(gx1-gx0-12)*(r+.5)/4,gy0+10+(gy1-gy0-20)*k/4);const lav=r%2;
      if(lav){for(let j=0;j<3;j++){tbSeg({x:p.x-3+j*3,y:p.y},{x:p.x-4+j*4,y:p.y-11},'#5a7a3a',1.2);tbDisc(p.x-4+j*4,p.y-12,1.6,3,'#9a7ad8');}}
      else{tbDisc(p.x,p.y-4,6,4.5,'#4e8a3a');tbDisc(p.x-2,p.y-6,3,2.2,'#6aa84a');}}
    for(const [ya,yb,xa,xb] of [[gy1,gy1,gx0,gx1],[gy0,gy1,gx1,gx1]])for(let k=0;k<=8;k++){const x=xa+(xb-xa)*k/8,y=ya+(yb-ya)*k/8;tbSeg(P(x,y),P(x,y,10),'#f4ead6',2);}
    tbSeg(P(gx0,gy1,8),P(gx1,gy1,8),'#f4ead6',1.6);tbSeg(P(gx1,gy1,8),P(gx1,gy0,8),'#f4ead6',1.6);}
  // the bell tower, behind the nave (drawn first, so the nave stands in front of its foot)
  // the bell tower: a stone shaft, an open belfry (the bell is drawn live), a slate spire with a golden sun
  tbBox(tx0,ty0,tx1,ty1,0,TH,wall,wallR);tbTex(tbF(tx0,ty1),0,0,tx1-tx0,TH,'stone',41);tbTex(tbR(tx1,ty1),0,0,ty1-ty0,TH,'stone',42);
  {const TF=tbF(tx0,ty1),TR=tbR(tx1,ty1),tw=tx1-tx0,td=ty1-ty0;for(const [S,L] of [[TF,tw],[TR,td]]){tbArchWin(S,L/2,5,TH-44,TH-24,'#3a5a8a');tbQuad(S,0,TH-4,L,TH,'#c8c0b0');}
    // the belfry: the back of the opening dark, then four corner piers
    poly([P(tx0,ty0,TH),P(tx1,ty0,TH),P(tx1,ty1,TH),P(tx0,ty1,TH)],'#2e2a26');
    tbBox(tx0,ty0,tx1,ty0+4,TH,TH+BH,'#3a3430','#3a3430');
    for(const [x,y] of [[tx0,ty0],[tx1-6,ty0],[tx0,ty1-6],[tx1-6,ty1-6]])tbBox(x,y,x+6,y+6,TH,TH+BH,wall,wallR);
    tbIvy(tbF(tx0,ty1),6,0,TH*.6,66,10);tbChapelTop(G);}
  // the nave
  tbBox(nx0,ny0,nx1,nyF,0,H,wall,wallR);
  const F=tbF(nx0,nyF),R=tbR(nx1,nyF),W=nx1-nx0,D=nyF-ny0;tbTex(F,0,0,W,H,'stone',43);tbTex(R,0,0,D,H,'stone',44);
  tbQuad(F,0,0,W,7,'#c8c0b0');tbQuad(R,0,0,D,7,'#b0a898');
  // buttresses and tall stained-glass windows down the side
  const glassCols=['#c84a4a','#4a7ac8','#e8c040','#5aa84a','#a85ac8'];
  for(let k=0;k<3;k++){const u=D*(k+.5)/3;tbArchWin(R,u,7,10,34,'#3a5a8a');
    for(let j=0;j<4;j++){const p=R(u-3.5+(j%2)*7,16+Math.floor(j/2)*9);c.fillStyle=glassCols[(j+k)%5];c.globalAlpha=.85;c.fillRect(p.x-3,p.y-7,5,7);}c.globalAlpha=1;}
  for(const u of [4,D/3,2*D/3,D-4]){const p0=u;tbBox(nx1,nyF-p0-4,nx1+7,nyF-p0+4,0,H-14,'#e2dccf','#c4bcab');tbTex(tbF(nx1,nyF-p0+4),0,0,7,H-14,'stone',70+u);}
  tbIvy(F,8,0,H-6,65,12);tbLantern(F(W/2+16,26));
  // the roof, its gable to the street with a stained-glass sun
  {const e=8,rF=P(xc,nyF+e,H+RH),rB=P(xc,ny0-e,H+RH),eL=P(nx0-e,nyF+e,H),eT=P(nx0-e,ny0-e,H),eB=P(nx1+e,nyF+e,H),eR=P(nx1+e,ny0-e,H);
    poly([eL,eT,rB,rF],shade(slate,-25),TB_OL);tbTexQ(eL,eT,rB,rF,'slate',45,nyF-ny0+2*e,Math.hypot(xc-nx0+e,RH));poly([F(0,H),F(W,H),F(W/2,H+RH)],wall,TB_OL);tbTexQ(F(0,H),F(W,H),F(W/2,H+RH),F(W/2,H+RH),'stone',46,W,RH);
    const s=F(W/2,H+RH*.36),rr=13;for(let k=0;k<12;k++){const a0=k/12*6.283,a1=(k+1)/12*6.283;c.fillStyle=glassCols[k%5];c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x+Math.cos(a0)*rr,s.y+Math.sin(a0)*rr*1.1);c.lineTo(s.x+Math.cos(a1)*rr,s.y+Math.sin(a1)*rr*1.1);c.closePath();c.fill();}
    c.strokeStyle='#8a8070';c.lineWidth=2;c.beginPath();c.ellipse(s.x,s.y,rr,rr*1.1,0,0,7);c.stroke();tbDisc(s.x,s.y,4.5,5,gold,'#8a6a2a');
    poly([eB,eR,rB,rF],slate,shade(slate,-40));tbTexQ(eB,eR,rB,rF,'slate',47,nyF-ny0+2*e,Math.hypot(nx1+e-xc,RH));
    tbSeg(eL,rF,'#e8e2d4',3);tbSeg(eB,rF,'#e8e2d4',3);
    // a small gold sun on the gable top and doves along the ridge
    const g=P(xc,nyF+e,H+RH+4);tbDisc(g.x,g.y-6,4,4,gold,'#8a6a2a');
    for(const t of [.25,.5,.72]){const p=P(xc,nyF+e-(nyF-ny0+2*e)*t,H+RH);tbDisc(p.x,p.y-4,5,3.5,'#fbfbf6','#a8a8a0');tbDisc(p.x+4,p.y-7,2.6,2.4,'#fbfbf6');c.fillStyle='#e8a040';c.fillRect(p.x+6,p.y-7.5,2.4,1.2);}}
  // the door: arched, double, studded, with a stone step
  tbBox(nx0+W/2-20,nyF,nx0+W/2+20,nyF+6,0,4,'#c8c0b0','#b0a898','#d8d0c0');
  tbArchWin(F,W/2,13,0,22,'#6a4426');tbSeg(F(W/2,0),F(W/2,34),'#3a2410',1.6);for(const h of [8,18])for(const u of [-8,-4,4,8]){const p=F(W/2+u,h);c.fillStyle='#d8b060';c.fillRect(p.x-.8,p.y-.8,1.6,1.6);}
  // the healing basin: a round stone bowl (its glowing water is drawn live)
  {const p=P(G.well.x,G.well.y);c.fillStyle='#c8c0b0';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y,18,9,0,0,Math.PI);c.lineTo(p.x-18,p.y-12);c.ellipse(p.x,p.y-12,18,9,0,Math.PI,0,true);c.closePath();c.fill();c.stroke();
    tbDisc(p.x,p.y-12,18,9,'#d8d0c0',TB_OL);for(const [dx,dy] of [[-22,4],[22,4],[0,12]]){tbDisc(p.x+dx,p.y+dy,3.5,2.5,'#f07ca0');tbDisc(p.x+dx+4,p.y+dy-1,3,2.2,'#ffffff');}}
}
function tbChapelLive(b){const G=tbChapelGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // the bell swings in its belfry
  const bp=P((G.tx0+G.tx1)/2,(G.ty0+G.ty1)/2+6,G.TH+G.BH-4),sw=Math.sin(t*2.4)*.35;c.translate(bp.x,bp.y);c.rotate(sw);
  c.fillStyle='#c89a3a';c.strokeStyle='#6a4a1a';c.lineWidth=1.2;c.beginPath();c.moveTo(-4,2);c.quadraticCurveTo(-6,10,-10,18);c.lineTo(10,18);c.quadraticCurveTo(6,10,4,2);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e8c25a';c.fillRect(-9,15,4,2);tbDisc(0,20,2.4,2.4,'#6a4a1a');c.restore();c.save();
  // the belfry's front piers again, so the bell hangs behind them
  for(const [x,y] of [[G.tx0,G.ty1-6],[G.tx1-6,G.ty0],[G.tx1-6,G.ty1-6]])tbBox(x,y,x+6,y+6,G.TH,G.TH+G.BH,'#f2ede2','#d4cdbe');
  // and the tower's roof again, so it stays in front of the bell and the piers
  tbChapelTop(G);
  // the healing water glows and sends up motes of light
  const w=P(G.well.x,G.well.y,12),pl=.6+Math.sin(t*2)*.15;
  c.globalCompositeOperation='lighter';const g=c.createRadialGradient(w.x,w.y,2,w.x,w.y,26);g.addColorStop(0,`rgba(140,230,200,${.45*pl})`);g.addColorStop(1,'rgba(100,200,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(w.x,w.y,28,14,0,0,7);c.fill();c.globalCompositeOperation='source-over';
  tbDisc(w.x,w.y,15,7,'#7ad8d0');for(let k=0;k<2;k++){const ph=(t*.6+k/2)%1;c.strokeStyle=`rgba(255,255,255,${.7*(1-ph)})`;c.lineWidth=1;c.beginPath();c.ellipse(w.x,w.y,15*ph,7*ph,0,0,7);c.stroke();}
  for(let k=0;k<6;k++){const ph=(t*.35+k/6)%1,x=w.x+Math.sin(k*2.1+t*.8)*12;c.fillStyle=`rgba(220,255,240,${1-ph})`;c.beginPath();c.arc(x,w.y-ph*44,1.8,0,7);c.fill();}
  // a dove circling over the chapel
  const cx=P((G.nx0+G.nx1)/2,(G.ny0+G.nyF)/2,G.H+G.RH+40),a=t*.8,dx=cx.x+Math.cos(a)*46,dy=cx.y+Math.sin(a)*16,fl=Math.sin(t*12)*4;
  c.fillStyle='#fbfbf6';c.strokeStyle='#a8a8a0';c.lineWidth=.8;tbDisc(dx,dy,5,3,'#fbfbf6','#a8a8a0');c.beginPath();c.moveTo(dx-2,dy);c.lineTo(dx-7,dy-5-fl);c.lineTo(dx+1,dy-1);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(dx+1,dy);c.lineTo(dx+6,dy-5+fl);c.lineTo(dx+3,dy);c.closePath();c.fill();c.stroke();
  c.restore();}
const tbChapelLights=b=>{const G=tbChapelGeo(b),xc=(G.nx0+G.nx1)/2;return tbLit([[xc,G.nyF,G.H+G.RH*.36],[G.nx1,G.nyF-20,24],[G.nx1,G.ny0+30,24],[xc,G.nyF,12,1],[G.well.x,G.well.y,14]]);};
/* ---------------- the Warehouse ---------------- */
// a tall brick storehouse: loft doors up the front, a hoist beam with a crate on a rope, a sliding door with a padlock and
// a key sign, a loading dock of crates, barrels and sacks, a hand truck, a tarp-covered stack at the side
const tbWareGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+34,bx1=X1-34,by0=Y0+6,byF=Y1-48;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc:(bx0+bx1)/2,H:98,RH:40,dk:24,hook:{x:(bx0+bx1)/2,y:byF+34}};};
function tbCrate(x,y,w,d,h0,h1,col){tbBox(x,y,x+w,y+d,h0,h1,col||'#c8a060',shade(col||'#c8a060',-25),shade(col||'#c8a060',12));
  const F=tbF(x,y+d);tbSeg(F(0,h0),F(w,h1),'#7a5a32',1.2);tbSeg(F(0,h1),F(w,h0),'#7a5a32',1.2);}
function tbWare(b){const G=tbWareGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc,H,RH,dk}=G,P=TB_P,c=ctx,brick='#c8785e',brickR='#a45e4a',stone='#d8d0c0',roof='#8a7264',wood='#7a5232';
  poly([P(bx0,Y1),P(X1+30,Y1),P(X1+30,Y0+30),P(bx1,Y0)],'rgba(0,0,0,.2)');
  // the tarp-covered stack on the left
  tbCrate(X0+4,Y0+30,26,26,0,22);tbCrate(X0+4,Y0+58,26,24,0,22);tbCrate(X0+6,Y0+40,22,24,22,42);
  poly([P(X0+2,Y0+28,46),P(X0+32,Y0+28,46),P(X0+32,Y0+84,26),P(X0+2,Y0+84,26)],'#5a7a4a','#2a3a22');
  // the building: brick with stone corners and a stone band at each floor
  tbBox(bx0,by0,bx1,byF,0,H,brick,brickR);
  const F=tbF(bx0,byF),R=tbR(bx1,byF),W=bx1-bx0,D=byF-by0;
  for(const [S,L,col] of [[F,W,'#7a3a2a'],[R,D,'#6a3022']]){tbTex(S,0,0,L,H,'brick',L*3+7);tbTex(S,0,0,L,8,'stone',L+11);
    for(const h of [34,66])tbQuad(S,0,h,L,h+4,stone);for(let h=0;h<H;h+=12){tbQuad(S,0,h,h%24?6:10,h+10,stone);tbQuad(S,L-(h%24?6:10),h,L,h+10,stone);}}
  tbIvy(R,D-10,0,H-8,81,14);tbIvy(R,8,0,40,82,8);
  // barred windows down the side
  for(const h of [44,76])for(const u of [D*.3,D*.7]){tbQuad(R,u-7,h,u+7,h+14,'#2e2a26');for(const k of [-3.5,0,3.5])tbSeg(R(u+k,h),R(u+k,h+14),'#5a5652',1.2);tbQuad(R,u-8,h-3,u+8,h,stone);}
  // the gable roof to the street, with a hoist beam out of the top
  {const e=6,rF=P(xc,byF+e,H+RH),rB=P(xc,by0-e,H+RH),eL=P(bx0-e,byF+e,H),eT=P(bx0-e,by0-e,H),eB=P(bx1+e,byF+e,H),eR=P(bx1+e,by0-e,H);
    poly([eL,eT,rB,rF],shade(roof,-20),TB_OL);poly([F(0,H),F(W,H),F(W/2,H+RH)],brick,TB_OL);poly([eB,eR,rB,rF],roof,shade(roof,-40));
    tbTexQ(eB,eR,rB,rF,'slate',83,byF-by0+2*e,Math.hypot(bx1+e-xc,RH));tbTexQ(eT,eL,rF,rB,'slate',84,byF-by0+2*e,Math.hypot(xc-bx0+e,RH));
    tbSeg(eL,rF,'#5a4a3a',3);tbSeg(eB,rF,'#5a4a3a',3);}
  // loft doors stacked up the front, the top pair swung open
  for(const [h0,h1,open] of [[40,62,false],[72,94,true]]){tbQuad(F,W/2-12,h0,W/2+12,h1,open?'#2a2420':wood);
    if(open){poly([F(W/2-12,h0),F(W/2-12,h1),P(bx0+W/2-24,byF+10,h1),P(bx0+W/2-24,byF+10,h0)],wood,TB_OL);poly([F(W/2+12,h0),F(W/2+12,h1),P(bx0+W/2+24,byF+10,h1),P(bx0+W/2+24,byF+10,h0)],shade(wood,-15),TB_OL);
      for(let i=0;i<3;i++){const p=F(W/2-6+i*6,h0);tbDisc(p.x,p.y-4,3,3,'#c8a060','#7a5a32');}}
    else{tbSeg(F(W/2,h0),F(W/2,h1),'#3a2410',1.4);tbSeg(F(W/2-12,h0),F(W/2+12,h1),'#3a2410',1.2);}
    tbQuad(F,W/2-14,h0-3,W/2+14,h0,stone);}
  // the hoist beam and its pulley (the rope and crate are drawn live)
  {const a=P(xc,byF,H+RH-12),z=P(xc,G.hook.y,H+RH-12);tbBox(xc-3,byF,xc+3,G.hook.y,H+RH-16,H+RH-10,wood,shade(wood,-20),shade(wood,15));
    tbSeg(P(xc,byF,H+RH-30),P(xc,byF+18,H+RH-14),wood,3);tbDisc(z.x,z.y+6,4,4,'#5a5652',TB_OL);}
  // the loading dock: a plank platform with steps, goods stacked on it
  tbBox(bx0-8,byF,bx1+8,byF+dk,0,12,'#8a6040','#6a4628','#a87a50');tbTexQ(P(bx0-8,byF+dk,12),P(bx1+8,byF+dk,12),P(bx1+8,byF,12),P(bx0-8,byF,12),'wood',85,bx1-bx0+16,dk);tbTex(tbF(bx0-8,byF+dk),0,0,bx1-bx0+16,12,'wood',86);
  for(let k=0;k<3;k++)tbBox(bx1+8,byF+4+k*0,bx1+14+k*6,byF+dk,0,12-k*4,'#8a6040','#6a4628','#a87a50');
  // the sliding door on its rail, a padlock, and the key sign over it
  {tbQuad(F,W/2-30,12,W/2+30,48,'#2a2420');tbSeg(F(W/2-36,50),F(W/2+40,50),'#3a3632',2.4);
    tbQuad(F,W/2-8,12,W/2+30,48,'#6a4a2a');for(let u=W/2-4;u<W/2+30;u+=6)tbSeg(F(u,12),F(u,48),'#4a3018',1);tbSeg(F(W/2-8,12),F(W/2+30,48),'#4a3018',1.6);
    const lk=F(W/2-6,28);c.fillStyle='#c8a050';c.fillRect(lk.x-3,lk.y-3,6,6);c.strokeStyle='#8a6a2a';c.lineWidth=1.4;c.beginPath();c.arc(lk.x,lk.y-3,2.4,Math.PI,0);c.stroke();
    tbLantern(F(W/2-40,40));tbLantern(F(W/2+40,40));
    const s=F(W/2,58);c.fillStyle='#2e3a4a';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.roundRect(s.x-15,s.y-8,30,16,3);c.fill();c.stroke();
    c.strokeStyle='#e8c25a';c.lineWidth=2.4;c.beginPath();c.arc(s.x-6,s.y,4,0,7);c.stroke();tbSeg({x:s.x-2,y:s.y},{x:s.x+10,y:s.y},'#e8c25a',2.4);tbSeg({x:s.x+6,y:s.y},{x:s.x+6,y:s.y+4},'#e8c25a',2);tbSeg({x:s.x+9,y:s.y},{x:s.x+9,y:s.y+3},'#e8c25a',2);}
  // goods on the dock
  tbCrate(bx0-6,byF+4,18,18,12,30);tbCrate(bx0-4,byF+6,14,14,30,42,'#d8b070');
  barrel(bx1-6,byF+14,'#7a4a2a');sack(bx1-22,byF+18);
  // the right side: a line of barrels
  for(let k=0;k<3;k++)barrel(bx1+18,by0+24+k*22,k%2?'#8a5a32':'#6a4a2a');
  // a hand truck with a crate, out on the street side
  {const x=X0+18,y=Y1-14,p=P(x,y);tbCrate(x-8,y-12,16,14,2,18,'#c8a060');tbSeg({x:p.x+10,y:p.y+2},{x:p.x+14,y:p.y-30},'#5a5652',2.4);tbSeg({x:p.x-8,y:p.y+4},{x:p.x+10,y:p.y+2},'#5a5652',2.4);
    tbDisc(p.x+8,p.y+3,4.5,4.5,'#2a2826',TB_OL);c.fillStyle='#5a5652';c.fillRect(p.x+12,p.y-33,6,3);}
}
function tbWareLive(b){const G=tbWareGeo(b),P=TB_P,c=ctx,t=now;c.save();
  const z=P(G.xc,G.hook.y,G.H+G.RH-12),top={x:z.x,y:z.y+10},sw=Math.sin(t*1.3)*.12,L=34,hx=top.x+Math.sin(sw)*L,hy=top.y+Math.cos(sw)*L;
  tbSeg(top,{x:hx,y:hy},'#c8b088',1.4);tbSeg({x:hx,y:hy},{x:hx-8,y:hy+6},'#c8b088',1);tbSeg({x:hx,y:hy},{x:hx+8,y:hy+6},'#c8b088',1);
  c.translate(hx,hy+6);c.rotate(sw*.6);c.fillStyle='#c8a060';c.strokeStyle='#7a5a32';c.lineWidth=1.2;c.fillRect(-10,0,20,16);c.strokeRect(-10,0,20,16);c.fillStyle='#a07a42';c.fillRect(-10,0,20,3);
  c.beginPath();c.moveTo(-10,3);c.lineTo(10,16);c.moveTo(10,3);c.lineTo(-10,16);c.stroke();c.restore();}
const tbWareLights=b=>{const G=tbWareGeo(b);return tbLit([[G.xc,G.byF,83],[G.bx1,G.byF-20,50],[G.bx1,G.by0+24,50],[G.xc+6,G.byF,26,1]]);};
/* ---------------- the Waystation ---------------- */
// a coaching stable: a hip roof with a cupola and an arrow weathervane, a horse looking out of its stall, a covered wagon,
// a signpost of arrows, a water trough, and the waystone itself: a rune-cut obelisk glowing over a turning magic circle
const tbWayGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,sx0=X0+8,sx1=X1-74,sy0=Y0+6,syF=Y0+84;
  return{X0,Y0,X1,Y1,sx0,sx1,sy0,syF,H:46,RH:40,stone:{x:X0+36,y:Y1-34},post:{x:X0+150,y:Y1-14}};};
function tbWheel(p,r,col){tbDisc(p.x,p.y,r*.55,r,col||'#6a4426',TB_OL);tbDisc(p.x,p.y,r*.38,r*.7,'#8a6040');for(let k=0;k<6;k++){const a=k*Math.PI/3;tbSeg(p,{x:p.x+Math.cos(a)*r*.5,y:p.y+Math.sin(a)*r*.92},'#4a3018',1.2);}tbDisc(p.x,p.y,1.8,2.6,'#3a2410');}
function tbWay(b){const G=tbWayGeo(b),{X0,Y0,X1,Y1,sx0,sx1,sy0,syF,H,RH}=G,P=TB_P,c=ctx,wood='#c08e5a',woodR='#9c7046',roof=tbRoof(b)||'#3e7a4a';
  poly([P(sx0,Y1),P(X1+26,Y1),P(X1+26,Y0+26),P(X1,Y0)],'rgba(0,0,0,.18)');
  // the stable: plank walls, a stone footing
  tbBox(sx0,sy0,sx1,syF,0,H,wood,woodR);
  const F=tbF(sx0,syF),R=tbR(sx1,syF),W=sx1-sx0,D=syF-sy0;
  for(const [S,L,col] of [[F,W,'#6a4426'],[R,D,'#5a3a20']]){tbTex(S,0,0,L,H,'wood',L*5+3);tbQuad(S,0,0,L,7,'#8a8478');tbTex(S,0,0,L,7,'stone',L+9);for(const u of [0,L])tbSeg(S(u,0),S(u,H),'#4a2e18',3);}
  // two stall doors: the left one a half door with a horse looking out, the right one a big X-braced door
  {const u0=W*.24;tbQuad(F,u0-16,0,u0+16,36,'#2a1c12');tbQuad(F,u0-16,0,u0+16,18,'#7a4a2a');tbSeg(F(u0-16,0),F(u0+16,18),'#4a2e18',1.6);tbSeg(F(u0-16,18),F(u0+16,0),'#4a2e18',1.6);
    // hay inside
    const hy=F(u0+8,22);tbDisc(hy.x,hy.y,6,4,'#d8b850');}
  {const u1=W*.62;tbQuad(F,u1-20,0,u1+20,38,'#7a4a2a');tbSeg(F(u1,0),F(u1,38),'#4a2e18',1.6);for(const s of [-1,1]){tbSeg(F(u1+s*20,0),F(u1,38),'#4a2e18',1.4);tbSeg(F(u1,0),F(u1+s*20,38),'#4a2e18',1.4);}
    tbQuad(F,u1-22,38,u1+22,42,'#4a2e18');tbLantern(F(u1+26,34));}
  tbIvy(F,4,0,H-4,91,10);tbIvy(R,D-6,0,H-6,92,10);tbFlowerBox(R,D/2-10,D/2+10,20,93);
  // a round window on the side and a horseshoe over the big door
  {const p=R(D/2,30);tbDisc(p.x,p.y,6,8,'#e8c878',TB_OL);tbSeg({x:p.x,y:p.y-8},{x:p.x,y:p.y+8},'#4a2e18',1);
    const hs=F(W*.62,44);c.strokeStyle='#c8ccd4';c.lineWidth=2.4;c.beginPath();c.arc(hs.x,hs.y,4,Math.PI*.85,Math.PI*2.15);c.stroke();}
  // the hip roof with a cupola and a weathervane
  {const e=10,yc=(sy0+syF)/2,hh=D/2,eT=P(sx0-e,sy0-e,H),eR=P(sx1+e,sy0-e,H),eB=P(sx1+e,syF+e,H),eL=P(sx0-e,syF+e,H),r1=P(sx0+hh,yc,H+RH),r2=P(sx1-hh,yc,H+RH);
    poly([eT,eR,r2,r1],shade(roof,-40));poly([eL,eT,r1],shade(roof,-25),shade(roof,-55));poly([eR,eB,r2],shade(roof,-12),shade(roof,-55));poly([eB,eL,r1,r2],roof,shade(roof,-55));
    const sl=Math.hypot(syF+e-yc,RH),clipT=(pts,f)=>{c.save();c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(const q of pts)c.lineTo(q.x,q.y);c.closePath();c.clip();f();c.restore();};
    clipT([eL,eB,r2,r1],()=>tbTexQ(eL,eB,P(sx1+e,yc,H+RH),P(sx0-e,yc,H+RH),'tiles',94,W+2*e,sl));
    clipT([eR,eB,r2],()=>tbTexQ(eB,eR,P(sx1-hh,sy0-e,H+RH),P(sx1-hh,syF+e,H+RH),'tiles',95,D+2*e,Math.hypot(hh+e,RH)));
        const cx=(sx0+sx1)/2;tbBox(cx-10,yc-10,cx+10,yc+10,H+RH-4,H+RH+16,'#f0e6d0','#d0c4a8');tbQuad(tbF(cx-10,yc+10),5,H+RH+2,15,H+RH+12,'#2a2420',null);
    const ap=P(cx,yc,H+RH+34);poly([P(cx-13,yc+13,H+RH+16),P(cx+13,yc+13,H+RH+16),ap],roof,TB_OL);poly([P(cx+13,yc+13,H+RH+16),P(cx+13,yc-13,H+RH+16),ap],shade(roof,-25),TB_OL);
    tbSeg(ap,{x:ap.x,y:ap.y-16},'#2a2420',1.4);}
  // the water trough by the stable
  tbBox(sx1-34,syF+6,sx1-4,syF+16,0,10,'#8a6040','#6a4628');{const p=P(sx1-19,syF+11,10);tbDisc(p.x,p.y,10,3,'#5a8ab0');}
  // the covered wagon: a plank bed on four spoked wheels under a canvas hood, its shaft out front
  {const x0=G.sx1+8,x1=X1-4,y0=Y0+18,y1=Y0+46;tbWheel(P(x0+12,y0,10),11);tbWheel(P(x1-12,y0,10),11);
    tbBox(x0,y0,x1,y1,12,24,'#8a5a32','#6a4426','#a87a4a');
    // the canvas hood: arched hoops
    const hoop=(x,ang)=>{const yy=y0+(y1-y0)*(1-Math.cos(ang))/2;return P(x,yy,24+Math.sin(ang)*30);};
    for(let k=0;k<8;k++){const a0=k/8*Math.PI,a1=(k+1)/8*Math.PI;poly([hoop(x0+4,a0),hoop(x1-4,a0),hoop(x1-4,a1),hoop(x0+4,a1)],k<4?'#ede4cc':'#f6efdc','rgba(90,70,40,.35)');}
    {const pts=[];for(let k=0;k<=12;k++)pts.push(hoop(x1-4,k/12*Math.PI));poly(pts,'#ddd2b4',TB_OL);for(const x of [x0+22,x0+44])tbSeg(hoop(x,0),hoop(x,Math.PI*.999),'rgba(90,70,40,.5)',1);}
    tbWheel(P(x0+12,y1,10),11);tbWheel(P(x1-12,y1,10),11);
    tbSeg(P(x0+20,y1,14),P(x0+16,y1+34,6),'#6a4426',2.4);tbSeg(P(x0+40,y1,14),P(x0+44,y1+34,6),'#6a4426',2.4);}
  // the signpost: a pole with arrows pointing all ways, a lantern on top
  {const p=P(G.post.x,G.post.y);tbBox(G.post.x-3,G.post.y-3,G.post.x+3,G.post.y+3,0,62,'#7a5230','#5a3a1c');
    const arrows=[[46,1,'#c84a3a'],[38,-1,'#4a7ac8'],[30,1,'#e8c040'],[22,-1,'#5aa84a']];
    for(const [h,d,col] of arrows){const y=p.y-h,x0=p.x,len=26;c.fillStyle=col;c.strokeStyle=TB_OL;c.lineWidth=1;c.beginPath();c.moveTo(x0,y-4);c.lineTo(x0+d*len,y-4+d*2);c.lineTo(x0+d*(len+7),y+d*2);c.lineTo(x0+d*len,y+4+d*2);c.lineTo(x0,y+4);c.closePath();c.fill();c.stroke();
      c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x0+d*6-(d<0?10:0),y-1+d,10,1.4);}
    const l=P(G.post.x,G.post.y,66);c.fillStyle='#2a2420';c.fillRect(l.x-5,l.y-12,10,12);c.fillStyle='#ffd27a';c.fillRect(l.x-3,l.y-10,6,8);c.beginPath();c.moveTo(l.x-6,l.y-12);c.lineTo(l.x,l.y-18);c.lineTo(l.x+6,l.y-12);c.closePath();c.fillStyle='#2a2420';c.fill();}
  // the waystone: a stone dais, a tall obelisk cut with runes (they glow live)
  {const s=G.stone,p=P(s.x,s.y);c.fillStyle='#8a8478';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y,30,15,0,0,Math.PI);c.lineTo(p.x-30,p.y-6);c.ellipse(p.x,p.y-6,30,15,0,Math.PI,0,true);c.closePath();c.fill();c.stroke();
    tbDisc(p.x,p.y-6,30,15,'#a8a294',TB_OL);tbDisc(p.x,p.y-6,22,11,'#5a5a6a');
    const o0=P(s.x-8,s.y+8,6),o1=P(s.x+8,s.y+8,6),o2=P(s.x+8,s.y-8,6),tp=P(s.x,s.y,94);
    poly([o0,o1,{x:(o1.x+tp.x)/2+2,y:tp.y+10},{x:tp.x,y:tp.y}],'#7a7a8a',TB_OL);poly([o1,o2,{x:tp.x,y:tp.y},{x:(o1.x+tp.x)/2+2,y:tp.y+10}],'#5e5e6e',TB_OL);}
}
function tbWayLive(b){const G=tbWayGeo(b),P=TB_P,c=ctx,t=now;c.save();
  const s=G.stone,p=P(s.x,s.y,6),pl=.7+Math.sin(t*2.2)*.2;
  // the magic circle on the dais turns slowly
  c.globalCompositeOperation='lighter';{const g=c.createRadialGradient(p.x,p.y-30,4,p.x,p.y-30,80);g.addColorStop(0,`rgba(110,210,255,${.45*pl})`);g.addColorStop(1,'rgba(80,140,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(p.x,p.y-24,80,60,0,0,7);c.fill();}
  c.strokeStyle=`rgba(140,230,255,${.8*pl})`;c.lineWidth=1.6;c.beginPath();c.ellipse(p.x,p.y,20,10,0,0,7);c.stroke();c.beginPath();c.ellipse(p.x,p.y,14,7,0,0,7);c.stroke();
  for(let k=0;k<6;k++){const a=t*.8+k*Math.PI/3,x=p.x+Math.cos(a)*17,y=p.y+Math.sin(a)*8.5;c.fillStyle=`rgba(200,245,255,${pl})`;c.fillRect(x-1.5,y-1.5,3,3);}
  // runes down the obelisk
  const o1=P(s.x+8,s.y+8,6),tp=P(s.x,s.y,94);for(let k=0;k<4;k++){const f=.2+k*.17,x=o1.x+(tp.x-o1.x)*f-6,y=o1.y+(tp.y-o1.y)*f;const a=.5+.5*Math.sin(t*3-k*.8);
    c.strokeStyle=`rgba(150,235,255,${a})`;c.lineWidth=1.6;c.beginPath();if(k%2){c.moveTo(x-3,y-4);c.lineTo(x,y+4);c.lineTo(x+3,y-4);}else{c.moveTo(x,y-5);c.lineTo(x,y+5);c.moveTo(x-3,y-1);c.lineTo(x+3,y+2);}c.stroke();}
  // motes of light rising
  for(let k=0;k<7;k++){const ph=(t*.3+k/7)%1;c.fillStyle=`rgba(190,240,255,${1-ph})`;c.beginPath();c.arc(p.x+Math.sin(k*2.3+t)*18,p.y-ph*100,1.6,0,7);c.fill();}
  c.globalCompositeOperation='source-over';
  // the horse looks out of its stall, nodding
  const W=G.sx1-G.sx0,hp=TB_P(G.sx0+W*.24+2,G.syF+4,22+Math.sin(t*1.6)*1.5);
  c.fillStyle='#7a4a2a';c.strokeStyle=TB_OL;c.lineWidth=1;c.beginPath();c.ellipse(hp.x,hp.y-6,7,10,-.25,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(hp.x-5,hp.y+3,5,6.5,-.5,0,7);c.fill();c.stroke();tbDisc(hp.x-7,hp.y+7,3,2.2,'#5a3420');
  c.fillStyle='#3a2414';c.beginPath();c.moveTo(hp.x+2,hp.y-16);c.quadraticCurveTo(hp.x+9,hp.y-6,hp.x+5,hp.y+4);c.lineTo(hp.x+2,hp.y-4);c.closePath();c.fill();
  c.fillStyle='#f4ead6';c.fillRect(hp.x-3,hp.y-10,2.4,5);c.fillStyle='#1a1410';c.beginPath();c.arc(hp.x-1,hp.y-7,1.3,0,7);c.fill();
  c.fillStyle='#7a4a2a';c.beginPath();c.moveTo(hp.x-1,hp.y-15);c.lineTo(hp.x+1,hp.y-21);c.lineTo(hp.x+3,hp.y-14);c.closePath();c.fill();c.stroke();
  // the weathervane arrow swings in the wind
  const cx=(G.sx0+G.sx1)/2,yc=(G.sy0+G.syF)/2,v=P(cx,yc,G.H+G.RH+48),a=Math.sin(t*.5)*.6;c.translate(v.x,v.y);c.scale(1,.5);c.rotate(a);c.strokeStyle='#2a2420';c.lineWidth=2;
  c.beginPath();c.moveTo(-12,0);c.lineTo(12,0);c.stroke();c.fillStyle='#2a2420';c.beginPath();c.moveTo(12,0);c.lineTo(6,-5);c.lineTo(6,5);c.closePath();c.fill();c.beginPath();c.moveTo(-12,0);c.lineTo(-16,-5);c.lineTo(-9,0);c.lineTo(-16,5);c.closePath();c.fill();
  c.restore();}
const tbWayLights=b=>{const G=tbWayGeo(b);return tbLit([[G.stone.x,G.stone.y,50],[G.post.x,G.post.y,60],[G.sx1,(G.sy0+G.syF)/2,30],[G.sx0+(G.sx1-G.sx0)*.24,G.syF,20,1]]);};
const TOWN_BLD={shop:{body:tbStore,sign:96,lights:tbStoreLights},smith:{body:tbSmith,live:tbSmithLive,sign:60,lights:tbSmithLights},
  job:{body:tbGuild,live:tbGuildLive,sign:98,lights:tbGuildLights},
  heal:{body:tbChapel,live:tbChapelLive,signAt:b=>{const G=tbChapelGeo(b);return[{name:b.name,x:(G.nx0+G.nx1)/2/TILE,w:0,y:G.nyF/TILE,h:0},48];},lights:tbChapelLights},
  storage:{body:tbWare,live:tbWareLive,sign:30,lights:tbWareLights},
  warp:{body:tbWay,live:tbWayLive,signAt:b=>{const G=tbWayGeo(b);return[{name:b.name,x:(G.sx0+G.sx1)/2/TILE,w:0,y:G.syF/TILE,h:0},50];},lights:tbWayLights}};
// take over the drawing of Hearthvale's buildings that have a design of their own
{const _prev=drawBuilding;
  drawBuilding=function(b){const T=typeof zoneId!=='undefined'&&(zoneId==='town'||zoneId==='siege')&&b.npc&&TOWN_BLD[b.npc.role];if(!T)return _prev.apply(this,arguments);
    if(T.lights&&!b._tbl){b._nl=T.lights(b);b._tbl=1;}
    if(!bldCacheBlit(b,()=>T.body(b)))T.body(b);
    if(T.live)try{T.live(b);}catch(e){}
    try{const sa=T.signAt?T.signAt(b):[b,T.sign||54];drawSign(sa[0],sa[1]);}catch(e){}};}
