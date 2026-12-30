"use strict";
/* ================= Hearthvale's buildings, each built for its trade (v1.28.0; mushroom houses since v2.3.808) =================
   What a building looks like is in js/bldnew.js. Here: the drawing kit both towns use (boxes, faces, materials, ivy,
   lanterns, flower boxes), each trade's measures (*Geo), what stands round it (forge, anvil, healing basin, waystone,
   wagon, signpost) and what moves (fire, smoke, water, runes, the horse).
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


/* ---------------- the Smithy ---------------- */
function tbSmithProps(G){const {X1,Y1}=G,P=TB_P,c=ctx;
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
    for(const [dx,col] of [[-14,'#a83a2a'],[34,'#3a5a9a']]){const p=P(x0+dx,y+10,14);tbDisc(p.x,p.y,10,12,col,TB_OL);tbDisc(p.x,p.y,7,8.5,shade(col,20));tbDisc(p.x,p.y,2.6,2.6,'#d8c070',TB_OL);}}}
// what moves: the fire in the hearth, sparks off the anvil, smoke from the chimney, steam over the barrel
function tbSmithLive(G){const P=TB_P,c=ctx,t=now;c.save();
  const f=G.fire,fl=.75+Math.sin(t*9)*.12+Math.sin(t*23)*.08;
  c.globalCompositeOperation='lighter';{const g=c.createRadialGradient(f.x,f.y,2,f.x,f.y,70);g.addColorStop(0,`rgba(255,150,50,${.55*fl})`);g.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=g;c.beginPath();c.ellipse(f.x,f.y+14,80,46,0,0,7);c.fill();}
  c.globalCompositeOperation='source-over';
  tbDisc(f.x,f.y,15,6,`rgba(255,${120+Math.round(60*fl)},40,.95)`);
  for(let k=0;k<5;k++){const ph=(t*2.2+k*.37)%1,x=f.x-10+k*5+Math.sin(t*7+k)*2,hgt=10+12*(1-ph)*fl;c.fillStyle=k%2?'rgba(255,210,90,.9)':'rgba(255,120,40,.9)';c.beginPath();c.moveTo(x-3.5,f.y);c.quadraticCurveTo(x,f.y-hgt*1.4,x+3.5,f.y);c.closePath();c.fill();}
  // a hot bar on the anvil, and sparks every strike
  const a=P(G.anv.x,G.anv.y,31);c.fillStyle=`rgb(255,${150+Math.round(50*Math.sin(t*3))},60)`;c.fillRect(a.x-6,a.y-2,12,3);
  const strike=(t%1.4)/1.4;if(strike<.45){for(let k=0;k<9;k++){const ang=-Math.PI*(.15+.7*((k*.37)%1)),sp=30+((k*53)%40),d=strike*sp*2.2;
    c.fillStyle=k%3?'#ffd060':'#fff2b0';c.globalAlpha=1-strike/.45;c.fillRect(a.x+Math.cos(ang)*d,a.y+Math.sin(ang)*d+d*d*.012,2,2);}c.globalAlpha=1;}
  // chimney smoke
  const ch=G.smoke;for(let k=0;k<5;k++){const ph=(t*.25+k/5)%1;tbDisc(ch.x+ph*26+Math.sin(t+k)*4,ch.y-ph*70,6+ph*14,5+ph*11,`rgba(110,105,100,${.45*(1-ph)})`);}
  // steam off the barrel now and then
  const bb=P(G.bar.x,G.bar.y,16),sp=(t*.5)%1;if(sp<.6)for(let k=0;k<3;k++){const ph=Math.min(1,sp/.6+k*.15);tbDisc(bb.x+Math.sin(t*2+k)*4,bb.y-ph*30,4+ph*6,3+ph*4,`rgba(235,240,245,${.4*(1-ph)})`);}
  c.restore();}

// where light shines out at night (js/nightlights.js), in world-view coordinates
const tbLit=(pts)=>pts.map(([x,y,h,door])=>{const p=proj(x,y);return{x:p.x,y:p.y-h,door:door?1:0};});
/* ---------------- the Guild Hall ---------------- */
const tbGuildGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+8,bx1=X1-8,by0=Y0+8,byF=Y1-52,Xc=(bx0+bx1)/2;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,Xc,H:42,RH:86,pd:26,brz:[{x:Xc-44,y:Y1-12},{x:Xc+44,y:Y1-12}],vent:{x:bx0+70,y:(by0+byF)/2}};};
function tbGuildLive(b){const G=tbGuildGeo(b),P=TB_P,c=ctx,t=now;c.save();
  for(const [i,z] of G.brz.entries()){const p=P(z.x,z.y,27),fl=.8+Math.sin(t*8+i*2)*.12+Math.sin(t*21+i)*.08;
    c.globalCompositeOperation='lighter';const g=c.createRadialGradient(p.x,p.y-6,1,p.x,p.y-6,40);g.addColorStop(0,`rgba(255,150,60,${.5*fl})`);g.addColorStop(1,'rgba(255,100,30,0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y-6,40,0,7);c.fill();c.globalCompositeOperation='source-over';
    for(let k=0;k<4;k++){const x=p.x-7+k*4.6+Math.sin(t*6+k+i)*1.5,h=(12+((k*7)%5)*2)*fl;c.fillStyle=k%2?'rgba(255,214,100,.95)':'rgba(255,120,40,.95)';c.beginPath();c.moveTo(x-3.5,p.y);c.quadraticCurveTo(x+Math.sin(t*9+k)*2,p.y-h*1.5,x+3.5,p.y);c.closePath();c.fill();}
    for(let k=0;k<3;k++){const ph=(t*.9+k/3+i*.2)%1;c.fillStyle=`rgba(255,200,90,${1-ph})`;c.fillRect(p.x+Math.sin(k*3+t)*6,p.y-12-ph*30,1.6,1.6);}}
  const yc=(G.by0+G.byF)/2,v=P(G.vent.x,yc,G.H+G.RH+12);for(let k=0;k<4;k++){const ph=(t*.2+k/4)%1;tbDisc(v.x+ph*20+Math.sin(t+k)*3,v.y-ph*60,5+ph*12,4+ph*9,`rgba(120,115,110,${.35*(1-ph)})`);}
  c.restore();}
/* ---------------- the Chapel ---------------- */
const tbChapelGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,nx0=X0+56,nx1=X1-44,ny0=Y0+52,nyF=Y1-40,xc=(nx0+nx1)/2;
  // the bell tower stands behind the nave, on its ridge line, tall enough for the belfry to show over the roof (v1.33.3)
  return{X0,Y0,X1,Y1,nx0,nx1,ny0,nyF,H:52,RH:62,tx0:xc-22,tx1:xc+22,ty0:Y0+4,ty1:Y0+48,TH:132,BH:30,SH:50,well:{x:X0+28,y:Y1-30}};};
function tbChapelBasin(b){const G=tbChapelGeo(b),P=TB_P,c=ctx;
  // the healing basin: a round stone bowl (its glowing water is drawn live)
  {const p=P(G.well.x,G.well.y);c.fillStyle='#c8c0b0';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y,18,9,0,0,Math.PI);c.lineTo(p.x-18,p.y-12);c.ellipse(p.x,p.y-12,18,9,0,Math.PI,0,true);c.closePath();c.fill();c.stroke();
    tbDisc(p.x,p.y-12,18,9,'#d8d0c0',TB_OL);for(const [dx,dy] of [[-22,4],[22,4],[0,12]]){tbDisc(p.x+dx,p.y+dy,3.5,2.5,'#f07ca0');tbDisc(p.x+dx+4,p.y+dy-1,3,2.2,'#ffffff');}}
}
function tbChapelWater(b){const G=tbChapelGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // the healing water glows and sends up motes of light
  const w=P(G.well.x,G.well.y,12),pl=.6+Math.sin(t*2)*.15;
  c.globalCompositeOperation='lighter';const g=c.createRadialGradient(w.x,w.y,2,w.x,w.y,26);g.addColorStop(0,`rgba(140,230,200,${.45*pl})`);g.addColorStop(1,'rgba(100,200,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(w.x,w.y,28,14,0,0,7);c.fill();c.globalCompositeOperation='source-over';
  tbDisc(w.x,w.y,15,7,'#7ad8d0');for(let k=0;k<2;k++){const ph=(t*.6+k/2)%1;c.strokeStyle=`rgba(255,255,255,${.7*(1-ph)})`;c.lineWidth=1;c.beginPath();c.ellipse(w.x,w.y,15*ph,7*ph,0,0,7);c.stroke();}
  for(let k=0;k<6;k++){const ph=(t*.35+k/6)%1,x=w.x+Math.sin(k*2.1+t*.8)*12;c.fillStyle=`rgba(220,255,240,${1-ph})`;c.beginPath();c.arc(x,w.y-ph*44,1.8,0,7);c.fill();}
  // a dove circling over the chapel
  const cx=P((G.nx0+G.nx1)/2,(G.ny0+G.nyF)/2,G.H+G.RH+40),a=t*.8,dx=cx.x+Math.cos(a)*46,dy=cx.y+Math.sin(a)*16,fl=Math.sin(t*12)*4;
  c.fillStyle='#fbfbf6';c.strokeStyle='#a8a8a0';c.lineWidth=.8;tbDisc(dx,dy,5,3,'#fbfbf6','#a8a8a0');c.beginPath();c.moveTo(dx-2,dy);c.lineTo(dx-7,dy-5-fl);c.lineTo(dx+1,dy-1);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(dx+1,dy);c.lineTo(dx+6,dy-5+fl);c.lineTo(dx+3,dy);c.closePath();c.fill();c.stroke();
  c.restore();}
/* ---------------- the Warehouse ---------------- */
const tbWareGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+34,bx1=X1-34,by0=Y0+6,byF=Y1-48;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc:(bx0+bx1)/2,H:98,RH:40,dk:24,hook:{x:(bx0+bx1)/2,y:byF+34}};};
function tbCrate(x,y,w,d,h0,h1,col){tbBox(x,y,x+w,y+d,h0,h1,col||'#c8a060',shade(col||'#c8a060',-25),shade(col||'#c8a060',12));
  const F=tbF(x,y+d);tbSeg(F(0,h0),F(w,h1),'#7a5a32',1.2);tbSeg(F(0,h1),F(w,h0),'#7a5a32',1.2);}
/* ---------------- the Waystation ---------------- */
const tbWayGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,sx0=X0+8,sx1=X1-74,sy0=Y0+6,syF=Y0+84;
  return{X0,Y0,X1,Y1,sx0,sx1,sy0,syF,H:46,RH:40,stone:{x:X0+36,y:Y1-34},post:{x:X0+150,y:Y1-14}};};
function tbWheel(p,r,col){tbDisc(p.x,p.y,r*.55,r,col||'#6a4426',TB_OL);tbDisc(p.x,p.y,r*.38,r*.7,'#8a6040');for(let k=0;k<6;k++){const a=k*Math.PI/3;tbSeg(p,{x:p.x+Math.cos(a)*r*.5,y:p.y+Math.sin(a)*r*.92},'#4a3018',1.2);}tbDisc(p.x,p.y,1.8,2.6,'#3a2410');}
// what stands round the stable (also round the mushroom one, js/bldnew.js)
function tbWayProps(b){const G=tbWayGeo(b),{X0,Y0,X1,Y1,sx0,sx1,sy0,syF}=G,P=TB_P,c=ctx;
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
// role -> {body, live, signAt, lights}: what a building looks like is in js/bldnew.js (the mushroom village) since v2.3.808;
// here are the measures and the things that stand round it
const TOWN_BLD={shop:{},smith:{},job:{live:tbGuildLive},heal:{},storage:{},warp:{live:tbWayLive}};
// take over the drawing of Hearthvale's buildings that have a design of their own
{const _prev=drawBuilding;
  drawBuilding=function(b){const T=typeof zoneId!=='undefined'&&(zoneId==='town'||zoneId==='siege')&&b.npc&&TOWN_BLD[b.npc.role];if(!T)return _prev.apply(this,arguments);
    if(T.lights&&!b._tbl){b._nl=T.lights(b);b._tbl=1;}
    if(!bldCacheBlit(b,()=>T.body(b)))T.body(b);
    if(T.live)try{T.live(b);}catch(e){}
    try{const sa=T.signAt?T.signAt(b):[b,T.sign||54];drawSign(sa[0],sa[1]);}catch(e){}};}
