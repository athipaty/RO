"use strict";
/* (v2.3.809) Aurelmark as a stone castle town: every trade building, the bandstand, the city walls and the gate towers.
   Looks only: places, sizes and the parts that move (js/capbldg.js: *Geo, *Live, *Lights) are as before. Bodies are painted
   once into a picture; after changing a shape run `node tools/bldboxes.js` */
/* ---- castle kit: smooth dressed stone, round towers, chunky battlements ---- */
const KST={wall:'#f1e8d6',wallR:'#cdbfae',foot:'#b3a596',cap:'#fffaec',blue:'#3f76cc',red:'#cf4a44',iron:'#5a6184'};
// everything here is gathered into as few strokes as possible: a whole building is made in a few thousandths of a second
const kstInk=(p,w,q)=>{const c=ctx;c.strokeStyle=q||BN.ink;c.lineWidth=w||1.1;c.lineJoin='round';c.stroke(p);},kstPut=(p,a)=>{a.forEach((v,i)=>i?p.lineTo(v.x,v.y):p.moveTo(v.x,v.y));p.closePath();},kstSeg=(p,a,b)=>{p.moveTo(a.x,a.y);p.lineTo(b.x,b.y);};
// a round wall between two heights
function kstDrumP(p,x,y,r,h0,h1){const a=mshEl(x,y,r,h0),b=mshEl(x,y,r,h1);p.moveTo(b.x-b.rx,b.y);p.lineTo(a.x-a.rx,a.y);p.ellipse(a.x,a.y,a.rx,a.ry,0,Math.PI,0,true);p.lineTo(b.x+b.rx,b.y);p.ellipse(b.x,b.y,b.rx,b.ry,0,0,Math.PI);p.closePath();}
// a ledge a round wall stands on: its top shows all round
function kstFoot(x,y,r,h0,h1,fill){const a=mshEl(x,y,r,h0),b=mshEl(x,y,r,h1),p=new Path2D(),q=new Path2D();p.moveTo(b.x-b.rx,b.y);p.lineTo(a.x-a.rx,a.y);p.ellipse(a.x,a.y,a.rx,a.ry,0,Math.PI,0,true);p.lineTo(b.x+b.rx,b.y);p.ellipse(b.x,b.y,b.rx,b.ry,0,0,Math.PI,true);p.closePath();q.ellipse(b.x,b.y,b.rx,b.ry,0,0,Math.PI);ctx.fillStyle=fill;ctx.fill(p);p.addPath(q);kstInk(p);}
function kstDrum(x,y,r,h0,h1,fill){const p=new Path2D();kstDrumP(p,x,y,r,h0,h1);ctx.fillStyle=fill;ctx.fill(p);kstInk(p);}
// the same as cbRound and bnHex, but each shade is worked out once
const kstHexM=new Map(),kstHex=(q,k)=>{const n=q+k;let v=kstHexM.get(n);if(!v)kstHexM.set(n,v=bnHex(q,k));return v;};
const kstRnd=(x,y,r,col)=>{const e=mshEl(x,y,r,0),g=ctx.createLinearGradient(e.x-e.rx,0,e.x+e.rx,0);g.addColorStop(0,kstHex(col,2));g.addColorStop(.3,kstHex(col,24));g.addColorStop(.62,kstHex(col,-14));g.addColorStop(1,kstHex(col,-52));return g;};
// a wall: lit from above, a course of big stones at the foot, a stone showing here and there
function kstWall(S,L,h0,h1,col,seed,open){const c=ctx,R=seeded(seed),q=[S(0,h0),S(L,h0),S(L,h1),S(0,h1)],a=S(L/2,h1),b=S(L/2,h0),g=c.createLinearGradient(a.x,a.y,a.x,b.y);g.addColorStop(0,kstHex(col,-12));g.addColorStop(.3,kstHex(col,6));g.addColorStop(1,kstHex(col,-22));bnFill(q,g);
  const p=new Path2D(),l=new Path2D();for(let i=0,n=Math.round(L*(h1-h0)/760);i<n;i++){const u=6+R()*(L-24),h=h0+14+Math.floor(R()*((h1-h0-26)/9))*9,w=9+R()*6;kstPut(p,[S(u,h),S(u+w,h),S(u+w,h+7),S(u,h+7)]);}
  c.fillStyle='rgba(120,92,84,.2)';c.fill(p);
  const o=new Path2D();if(open)kstSeg(o,q[0],q[1]);else kstPut(o,q);
  if(!h0){const n=Math.max(2,Math.round(L/19)),w=L/n;bnFill([S(0,0),S(L,0),S(L,9),S(0,9)],KST.foot);for(let i=1;i<n;i++)kstSeg(l,S(i*w,0),S(i*w,9));kstSeg(o,S(0,9),S(L,9));}
  kstInk(l,1,'rgba(90,64,60,.36)');kstInk(o);}
// battlements along a wall's top: a projecting ledge, then merlons with a pale cap. col = the wall's colour
function kstCren(S,L,h,col,o={}){const c=ctx,n=Math.max(2,Math.round(L/16)),w=L/n,mh=o.mh||10,m=new Path2D(),k=new Path2D(),t=new Path2D();kstPut(k,[S(0,h-5),S(L,h-5),S(L,h+1),S(0,h+1)]);for(let i=0;i<n;i++){const u=i*w+w*.18,v=u+w*.64;kstPut(m,[S(u,h),S(v,h),S(v,h+mh+1),S(u,h+mh+1)]);kstPut(t,[S(u,h+mh-2.8),S(v,h+mh-2.8),S(v,h+mh+1),S(u,h+mh+1)]);}c.fillStyle=KST.cap;c.fill(k);kstInk(k);c.fillStyle=col;c.fill(m);c.fillStyle=KST.cap;c.fill(t);kstInk(m);}
// a pointed roof with a swept edge
function kstCone(x,y,r,h,rh,col){const c=ctx,e=mshEl(x,y,r,h),k=.36,f=new Path2D(),g=c.createLinearGradient(e.x-e.rx,0,e.x+e.rx,0);f.moveTo(e.x-e.rx,e.y);f.quadraticCurveTo(e.x-e.rx*k,e.y-rh*k,e.x,e.y-rh);f.quadraticCurveTo(e.x+e.rx*k,e.y-rh*k,e.x+e.rx,e.y);f.ellipse(e.x,e.y,e.rx,e.ry,0,0,Math.PI);f.closePath();
  g.addColorStop(0,kstHex(col,4));g.addColorStop(.3,kstHex(col,46));g.addColorStop(.6,kstHex(col,-6));g.addColorStop(1,kstHex(col,-54));c.fillStyle=g;c.fill(f);
  const s=new Path2D();for(let i=1;i<5;i++){const t=i/5.6,w=e.rx*((1-t)**2+2*t*(1-t)*k),yy=e.y-rh*(2*t*(1-t)*k+t*t),n=Math.max(3,Math.round(6.4-i*.8));for(let j=0;j<n;j++){const a0=.16+(Math.PI-.32)*j/n,a1=.16+(Math.PI-.32)*(j+1)/n,am=(a0+a1)/2;if(!j)s.moveTo(e.x+Math.cos(a0)*w,yy+Math.sin(a0)*w*.5);s.quadraticCurveTo(e.x+Math.cos(am)*w,yy+Math.sin(am)*w*.5+5,e.x+Math.cos(a1)*w,yy+Math.sin(a1)*w*.5);}}kstInk(s,1.1,'rgba(20,20,60,.3)');
  kstInk(f,1.3);const b=new Path2D();b.ellipse(e.x,e.y,e.rx-.6,e.ry-.4,0,0,Math.PI);kstInk(b,5.4);kstInk(b,3.4,BN.edge);
  const t={x:e.x,y:e.y-rh};tbDisc(t.x,t.y-2,3.2,3.6,BN.gold,BN.ink);bnLine([{x:t.x,y:t.y-5},{x:t.x,y:t.y-16}],BN.gold,1.7);return t;}
// a lit window with an arched top: frame and sill in one, panes, bars. Flowers on the sill if o.fl
function kstWin(S,u,w,h0,h1,o={}){const c=ctx,arch=p=>{const q=[S(u-w-p,h0-p),S(u-w-p,h1)];for(let i=1;i<7;i++){const a=Math.PI-i*Math.PI/7;q.push(S(u+Math.cos(a)*(w+p),h1+Math.sin(a)*(w*.85+p)));}q.push(S(u+w+p,h1),S(u+w+p,h0-p));return q;},f=new Path2D(),l=new Path2D(),a=S(u,h1+w),b=S(u,h0),g=c.createLinearGradient(a.x,a.y,b.x,b.y);
  kstPut(f,arch(2.4));if(!o.fl)kstPut(f,[S(u-w-3.5,h0-5),S(u+w+3.5,h0-5),S(u+w+3.5,h0-2.4),S(u-w-3.5,h0-2.4)]);c.fillStyle=BN.edge;c.fill(f);kstInk(f);g.addColorStop(0,'#e89a48');g.addColorStop(.55,'#ffd27a');g.addColorStop(1,'#fff0b4');bnFill(arch(0),g);
  kstSeg(l,b,S(u,h1+w*.85));kstSeg(l,S(u-w,(h0+h1)/2+1),S(u+w,(h0+h1)/2+1));kstInk(l,1.5,BN.edge);if(o.fl)bnFlowers(S,u-w-3,u+w+3,h0-2,o.fl);}
// a round tower: foot, drum, a flared head on corbels; o.roof a pointed roof o.rh high, else battlements
function kstTower(x,y,r,h,o={}){const c=ctx,P=TB_P,col=o.col||KST.wall,R=r+4,A=-Math.PI/4,B=Math.PI*.75,on=mshOn(x,y,r),q=h-13,g=kstRnd(x,y,R,col),z=seeded(x*3+y);kstFoot(x,y,r+3,0,9,kstRnd(x,y,r+3,KST.foot));{const p=new Path2D();kstDrumP(p,x,y,r,9,q);kstDrumP(p,x,y,R,q+3,h);c.fillStyle=g;c.fill(p);kstInk(p);}
  {const p=new Path2D();for(let i=0,n=Math.min(6,Math.round(h/19));i<n;i++){const F=on(.05+z()*1.9),k=18+Math.floor(z()*((h-50)/9))*9,u=5+z()*3;kstPut(p,[F(-u,k),F(u,k),F(u,k+7),F(-u,k+7)]);}c.fillStyle='rgba(120,92,84,.2)';c.fill(p);}
  for(const [a,k,w] of o.win||[[Math.PI*.42,h*.56,4.6],[Math.PI*.1,h*.42,4.4]])kstWin(on(a),0,w,k,k+9,{});
  // the head on its corbels
  {const p=new Path2D(),l=new Path2D(),n=8;kstPut(p,[...cbRing(x,y,R,q+3,A,B,12),...cbRing(x,y,r,q-5,B,A,12)]);c.fillStyle=kstHex(KST.foot,14);c.fill(p);for(let i=1;i<n;i++){const a=A+(B-A)*i/n,C=Math.cos(a),D=Math.sin(a);kstSeg(l,P(x+C*r,y+D*r,q-5),P(x+C*R,y+D*R,q+3));}l.addPath(p);kstInk(l);}
  if(o.band){const e=mshEl(x,y,R+.4,h-5),b=new Path2D();b.ellipse(e.x,e.y,e.rx,e.ry,0,0,Math.PI);kstInk(b,3,o.band);}
  if(o.roof)return kstCone(x,y,R+4,h-1,o.rh,o.roof);
  {const e=mshEl(x,y,R,h);tbDisc(e.x,e.y,e.rx,e.ry,'#d8cbb8',BN.ink);}kstRing(x,y,R,h,g,-1);kstRing(x,y,R,h,g,1);}
// battlements round a tower's top: s -1 the far half, 1 the near half
function kstRing(x,y,R,h,near,s){const c=ctx,P=TB_P,n=Math.round(R*.62),m=new Path2D(),k=new Path2D(),d=Math.PI/n*.66,rr=s>0?R:R-3;for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2;if((Math.sin(a+Math.PI/4)>0)!==(s>0))continue;const g=(j,z)=>P(x+Math.cos(a+j)*rr,y+Math.sin(a+j)*rr,h+z);kstPut(m,[g(-d,0),g(d,0),g(d,10),g(0,10),g(-d,10)]);const [t,u,v]=[g(-d,10),g(0,10),g(d,10)];kstSeg(k,t,u);k.lineTo(v.x,v.y);}c.fillStyle=s>0?near:kstHex(KST.wallR,-10);c.fill(m);kstInk(m);kstInk(k,2.4,KST.cap);}
// a hipped roof set behind the battlements
function kstHip(x0,y0,x1,y1,h,rh,col){const P=TB_P,yc=(y0+y1)/2,d=Math.min(y1-y0,x1-x0)/2,a=P(x0+d,yc,h+rh),b=P(x1-d,yc,h+rh),T=P(x0,y0,h),R=P(x1,y0,h),B=P(x1,y1,h),L=P(x0,y1,h),c=ctx,mix=(p,q,t)=>({x:p.x+(q.x-p.x)*t,y:p.y+(q.y-p.y)*t}),sc=new Path2D(),out=new Path2D(),
    face=(p,q,r,s,k)=>{const o=[p,q,r,s],[e,f]=bnAcross(s,r.x===s.x&&r.y===s.y?mix(p,q,.5):r,p);bnGlow(o,e,f,[[0,kstHex(col,k+44)],[.5,kstHex(col,k+4)],[1,kstHex(col,k-26)]]);kstPut(out,o);const n=Math.max(3,Math.round(rh/9));for(let i=1;i<n;i++){const u=mix(p,s,i/n),v=mix(q,r,i/n),l=Math.hypot(v.x-u.x,v.y-u.y),m=Math.max(1,Math.round(l/17));sc.moveTo(u.x,u.y);for(let j=0;j<m;j++){const e=mix(u,v,j/m),f=mix(u,v,(j+1)/m);sc.quadraticCurveTo((e.x+f.x)/2,(e.y+f.y)/2+5,f.x,f.y);}}};
  bnFill([T,R,b,a],kstHex(col,-46),BN.ink);bnFill([L,T,a],kstHex(col,-30),BN.ink);face(L,B,b,a,0);face(B,R,b,b,-34);kstInk(sc,1.1,'rgba(20,20,60,.26)');kstInk(out);
  bnLine([b,B],kstHex(col,-50),3);bnLine([b,B],kstHex(col,40),1.6);const l=new Path2D(),l2=new Path2D();kstSeg(l,L,a);if(b.x>a.x+1)l.lineTo(b.x,b.y);kstSeg(l2,b,R);kstInk(l,5);kstInk(l2,5);kstInk(l,3,BN.edge);kstInk(l2,3,BN.edgeD);for(const p of b.x>a.x+1?[a,b]:[a])tbDisc(p.x,p.y-2,3,3.4,BN.gold,BN.ink);}
function kstBanner(S,u,h1,h0,w,col,crown){bnFill([S(u-w,h1),S(u+w,h1),S(u+w,h0+6),S(u,h0),S(u-w,h0+6)],col,BN.ink);bnLine([S(u-w-2,h1),S(u+w+2,h1)],BN.gold,2.6);const p=S(u,(h0+h1)/2+4);if(crown)kstCrown(p.x,p.y,w*.62);else bnStar(p.x,p.y,w*.7);}
function kstCrown(x,y,s){bnFill([[-1,.6],[-1.15,-.7],[-.5,-.1],[0,-1.1],[.5,-.1],[1.15,-.7],[1,.6]].map(([a,b])=>({x:x+a*s,y:y+b*s})),BN.gold);}
function kstShield(p,s,col){const c=ctx;c.beginPath();c.moveTo(p.x-s,p.y-s);c.quadraticCurveTo(p.x,p.y-s*1.3,p.x+s,p.y-s);c.lineTo(p.x+s,p.y+s*.2);c.quadraticCurveTo(p.x+s*.8,p.y+s,p.x,p.y+s*1.4);c.quadraticCurveTo(p.x-s*.8,p.y+s,p.x-s,p.y+s*.2);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=BN.ink;c.lineWidth=4;c.stroke();c.strokeStyle=BN.gold;c.lineWidth=2.4;c.stroke();kstCrown(p.x,p.y,s*.52);}

/* ---- the Royal Palace ---- */
function kstPalace(b){const G=cbPalGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc,W,D,H,keep,gate}=G,P=TB_P,c=ctx,w=KST.wall,blue=KST.blue,red=KST.red;bnShade([P(bx0-16,Y1),P(X1+22,Y1),P(X1+22,Y0+34),P(bx1,Y0)]);
  // the great keep behind the hall
  {const x=xc,y=(keep.y0+keep.y1)/2,on=mshOn(x,y,34);const t=kstTower(x,y,34,160,{roof:blue,rh:50,band:BN.gold,win:[[Math.PI*.42,112,6],[Math.PI*.1,112,6]]});kstBanner(on(Math.PI*.26),0,140,96,7,red,1);const f=P(x,y,keep.h+46);bnLine([t,f],BN.ink,3.4);bnLine([t,f],BN.gold,1.8);}
  kstTower(G.tw[2].x,G.tw[2].y,18,G.tw[2].h,{roof:blue,rh:18*2.4,band:BN.gold});
  // the hall: battlements, tall windows, the blue roof behind them
  const F=tbF(bx0,byF),R=tbR(bx1,byF);kstWall(R,D,0,H,KST.wallR,71);kstWall(F,W,0,H,w,72);for(const [S,L] of [[F,W],[R,D]])bnLine([S(0,40),S(L,40)],BN.gold,3);
  for(const u of [38,62,W-62,W-38]){kstWin(F,u,7,50,64,{});kstWin(F,u,5.5,17,26,{fl:u});}for(const u of [D*.32,D*.68]){kstWin(R,u,6.5,50,64,{});kstWin(R,u,5.5,17,26,{fl:u});}
  bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#d8cbb8',BN.ink);kstHip(bx0+9,by0+7,bx1-9,byF-9,H+2,G.RH+6,blue);kstCren(R,D,H,KST.wallR);kstCren(F,W,H,w);
  // corner towers in front, the gatehouse between its own two turrets
  kstTower(G.tw[0].x,G.tw[0].y,22,G.tw[0].h,{roof:blue,rh:22*2.4,band:BN.gold});kstTower(G.tw[1].x,G.tw[1].y,22,G.tw[1].h,{roof:blue,rh:22*2.4,band:BN.gold});
  {const {x0,x1,y0,y1}=gate,h=98,L=x1-x0,GF=tbF(x0,y1),GR=tbR(x1,y1);kstWall(GR,y1-y0,0,h,KST.wallR,73);kstWall(GF,L,0,h,w,74);bnFill([P(x0,y0,h),P(x1,y0,h),P(x1,y1,h),P(x0,y1,h)],'#d8cbb8',BN.ink);kstCren(GR,y1-y0,h,KST.wallR);kstCren(GF,L,h,w);
    for(const x of [x0,x1])kstTower(x,y1-2,13,h+18,{win:[[Math.PI*.42,70,3.8]]});
    bnDoor(GF,L/2,20,36,'#c08a3c',{two:1,frame:KST.cap,iron:BN.gold});kstShield(GF(L/2,80),11,blue);for(const u of [L/2-24,L/2+24])kstBanner(GF,u,88,52,5,red);}
  // the steps with a red carpet, roses at the foot of the walls, the braziers
  for(let k=0;k<4;k++)tbBox(gate.x0+14-6+k*2,gate.y1,gate.x1-14+6-k*2,gate.y1+30-k*7,k*3,k*3+3,'#e8dcc8','#c4b6a4','#fbf4e6');
  {const q=[];for(let k=0;k<4;k++){q.push([gate.y1+30-k*7,k*3],[gate.y1+30-k*7,k*3+3]);}q.push([gate.y1,12]);bnFill([...q.map(([y,h])=>P(xc-10,y,h)),...q.slice().reverse().map(([y,h])=>P(xc+10,y,h))],red,BN.ink);for(const d of [-7.5,7.5])bnLine(q.map(([y,h])=>P(xc+d,y,h)),BN.gold,1.5);}
  for(const {x,y} of G.br){kstDrum(x,y,6,0,20,kstRnd(x,y,6,'#d8cbb8'));cbCyl(x,y,10,20,28,kstRnd(x,y,10,BN.gold),'#5a3420',BN.ink);}
  for(const [x,y,s,k] of [[bx0+44,byF+9,.85,3],[bx0+66,byF+10,.7,4],[bx1-62,byF+10,.8,5],[bx1-40,byF+9,.7,8],[bx1+9,by0+34,.8,6],[bx1+9,byF-34,.7,9]])bnBush(x,y,s,k);}

/* ---- the Forge Royal: a furnace tower for a chimney ---- */
function kstForge(b){const G=cbForgeGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W,D,H,RH,ch}=G,P=TB_P,c=ctx,st='#e6dccb',sR='#bfb1a2',iron='#4a4a52',gold=BN.gold,roof=KST.iron;bnShade([P(bx0,Y1),P(X1+22,Y1),P(X1+22,Y0+28),P(bx1,Y0)]);
  const F=tbF(bx0,byF),R=tbR(bx1,byF),tx=ch.x0+ch.s/2,ty=ch.y0+ch.s/2;
  kstWall(R,D,0,H,sR,81);kstWall(F,W,0,H,st,82);bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#cbbdac',BN.ink);kstHip(bx0+44,by0+6,bx1-8,byF-9,H+2,RH-4,roof);
  // the furnace tower: embers show through its slits
  kstTower(tx,ty,19,ch.h-2,{col:st,win:[[Math.PI*.42,100,4.6],[Math.PI*.1,100,4.6]],band:KST.red});{const p=P(tx,ty,ch.h+2);tbDisc(p.x,p.y,11,5.4,'#4a2a26',BN.ink);tbDisc(p.x,p.y+.6,7,3,'#ff9a40');}
  kstCren(R,D,H,sR);kstCren(F,W,H,st);
  // the mouth of the furnace (its fire is live)
  {const u0=W/2-32,u1=W/2+32,cx=W/2;cbArch(F,u0-8,u1+8,0,30,'#8f8a94',BN.ink);for(let i=1;i<10;i++){const a=Math.PI*i/10;bnLine([F(cx+Math.cos(a)*32,30+Math.sin(a)*35),F(cx+Math.cos(a)*40,30+Math.sin(a)*44)],'rgba(60,40,50,.6)',1.2);}cbArch(F,u0,u1,0,30,'#3a1a1c',BN.ink);for(const u of [u0-16,u1+15])tbLantern(F(u,40));}
  kstTower(bx0+1,byF-1,15,86,{col:st,roof,rh:42,win:[[Math.PI*.42,46,4],[Math.PI*.1,46,4]]});kstTower(bx1-1,by0+6,14,92,{col:st,roof,rh:40});
  for(const u of [D*.3,D*.72])kstWin(R,u,5.4,34,43,{});kstBanner(F,W-13,H-10,28,6,KST.red,1);
  // the millrace along the side: a stone channel with water (its flow is drawn live)
  {const x0=bx1+6,x1=bx1+30;tbBox(x0,by0-6,x1,byF+8,0,10,'#8a8278','#6a6258','#8a8278');poly([P(x0+4,by0-6,9),P(x1-4,by0-6,9),P(x1-4,byF+8,9),P(x0+4,byF+8,9)],'#3a7ab8',null);}
  // the weapon rack: a timber frame with a sword, an axe, a spear and a halberd, a crested shield leaning on it
  {const {x,y}=G.rack;tbBox(x,y,x+44,y+6,0,4,'#6a4426','#4a3018','#8a5a32');for(const dx of [2,42])tbSeg(P(x+dx,y+3,0),P(x+dx,y+3,34),'#5a3a1c',2.6);tbSeg(P(x+2,y+3,30),P(x+42,y+3,30),'#5a3a1c',2.4);
    const wpn=[[8,'sword'],[17,'axe'],[26,'spear'],[35,'halberd']];
    for(const [dx,k] of wpn){const a=P(x+dx,y+3,4),z=P(x+dx,y+3,k==='spear'||k==='halberd'?46:38);tbSeg(a,z,k==='sword'?'#d8dce4':'#6a4a2a',k==='sword'?2.4:1.8);
      if(k==='sword'){tbSeg({x:z.x-4,y:a.y-10},{x:z.x+4,y:a.y-10},gold,2);c.fillStyle=gold;c.beginPath();c.arc(a.x,a.y-2,1.8,0,7);c.fill();}
      if(k==='axe'){c.fillStyle='#c8ccd4';c.strokeStyle=iron;c.lineWidth=1;c.beginPath();c.moveTo(z.x,z.y+2);c.quadraticCurveTo(z.x+9,z.y-2,z.x+8,z.y+10);c.lineTo(z.x,z.y+8);c.closePath();c.fill();c.stroke();}
      if(k==='spear'){c.fillStyle='#d8dce4';c.beginPath();c.moveTo(z.x,z.y-8);c.lineTo(z.x+2.5,z.y);c.lineTo(z.x-2.5,z.y);c.closePath();c.fill();}
      if(k==='halberd'){c.fillStyle='#c8ccd4';c.strokeStyle=iron;c.lineWidth=1;c.beginPath();c.moveTo(z.x,z.y-6);c.lineTo(z.x+2,z.y);c.lineTo(z.x+8,z.y+2);c.lineTo(z.x+7,z.y+9);c.lineTo(z.x,z.y+7);c.closePath();c.fill();c.stroke();}}
    const sp=P(x+40,y+12,14);c.fillStyle='#2a4a8a';c.strokeStyle=gold;c.lineWidth=1.6;c.beginPath();c.moveTo(sp.x-9,sp.y-12);c.lineTo(sp.x+9,sp.y-12);c.lineTo(sp.x+9,sp.y+2);c.quadraticCurveTo(sp.x+9,sp.y+10,sp.x,sp.y+14);c.quadraticCurveTo(sp.x-9,sp.y+10,sp.x-9,sp.y+2);c.closePath();c.fill();c.stroke();
    c.fillStyle=gold;c.beginPath();c.moveTo(sp.x-5,sp.y+2);c.lineTo(sp.x-6,sp.y-5);c.lineTo(sp.x-2.5,sp.y-2);c.lineTo(sp.x,sp.y-7);c.lineTo(sp.x+2.5,sp.y-2);c.lineTo(sp.x+6,sp.y-5);c.lineTo(sp.x+5,sp.y+2);c.closePath();c.fill();}
  // the golden anvil on its stone block, a quench barrel and a hammer
  {const {x,y}=G.anvil;tbBox(x-12,y-10,x+12,y+8,0,14,'#8a8278','#6a6258','#a49c90');const p=P(x,y,14);
    c.fillStyle=gold;c.strokeStyle='#7a5a10';c.lineWidth=1.3;c.beginPath();c.moveTo(p.x-16,p.y-14);c.lineTo(p.x+12,p.y-14);c.quadraticCurveTo(p.x+20,p.y-13,p.x+22,p.y-9);c.lineTo(p.x+8,p.y-8);c.lineTo(p.x+6,p.y-3);c.lineTo(p.x+10,p.y);c.lineTo(p.x-10,p.y);c.lineTo(p.x-6,p.y-3);c.lineTo(p.x-8,p.y-8);c.lineTo(p.x-16,p.y-9);c.closePath();c.fill();c.stroke();
    c.fillStyle='rgba(255,250,210,.6)';c.fillRect(p.x-14,p.y-13.5,24,1.6);
    tbSeg({x:p.x-10,y:p.y-16},{x:p.x+2,y:p.y-22},'#6a4426',2.2);c.fillStyle=iron;c.fillRect(p.x+1,p.y-26,6,7);
    barrel(x+26,y-2,'#5a4a3a');}
  // the sign bracket off the front corner
  {tbSeg(P(bx1,byF,58),P(bx1,byF+24,58),iron,2.4);tbSeg(P(bx1,byF,46),P(bx1,byF+14,58),iron,1.6);}
}

/* ---- the Aurel Market: an arcade under battlements, the clock tower over it ---- */
function kstMarket(b){const G=cbMarketGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc,yc,H1,H2,RH}=G,P=TB_P,c=ctx,w=KST.wall,red=KST.red,F=tbF(bx0,byF),R=tbR(bx1,byF),W=bx1-bx0,D=byF-by0,crim=red;bnShade([P(bx0,Y1),P(X1+20,Y1),P(X1+20,Y0+26),P(bx1,Y0)]);
  kstTower(bx1-3,by0+6,15,106,{roof:red,rh:44,band:BN.gold});
  kstWall(R,D,0,H2,KST.wallR,91);kstWall(F,W,0,H2,w,92);for(const [S,L] of [[F,W],[R,D]])bnLine([S(0,H1),S(L,H1)],BN.gold,3.4);
  // four arches, a counter of goods in each
  const n=4,m=20,aw=(W-m*2)/n,goods=[['#e8584a','#f4cc48','#6cbc4c'],['#5a8fd8','#e8eef6','#9aa0b0'],['#b070d8','#ff9cc0','#fff0b0'],['#6cbc4c','#f0963a','#e8584a']];
  for(let i=0;i<n;i++){const u0=m+i*aw+5,u1=u0+aw-10,z=(u0+u1)/2,rr=(u1-u0)/2;cbArch(F,u0-4,u1+4,0,26,KST.cap,BN.ink);{const p=F(z,20),g=c.createRadialGradient(p.x,p.y,2,p.x,p.y,rr*1.4);g.addColorStop(0,'#d69c5a');g.addColorStop(1,'#5a3c3a');cbArch(F,u0,u1,0,26,g,BN.ink);}
    tbQuad(F,u0+1,0,u1-1,11,'#b8824e',BN.ink);for(let k=0;k<5;k++){const p=F(u0+4+(u1-u0-8)*k/4,12);tbDisc(p.x,p.y-2.6,3.3,3.1,goods[i][k%3],'rgba(70,40,40,.5)');}
    kstWin(F,z,6.4,H1+10,H1+20,i%3?{}:{fl:i+2});}
  for(let i=1;i<n;i++){const u=m+i*aw;kstBanner(F,u,H2-8,H1-2,5.6,i%2?red:KST.blue,1);tbLantern(F(u,30));}
  bnDoor(R,D/2,11,24,'#8a5030',{two:1,frame:KST.cap});for(const u of [D*.26,D*.74])kstWin(R,u,5.6,H1+10,H1+19,{});
  bnFill([P(bx0,byF,H2),P(bx1,byF,H2),P(bx1,by0,H2),P(bx0,by0,H2)],'#d8cbb8',BN.ink);kstHip(bx0+9,by0+7,bx1-9,byF-9,H2+2,RH-10,red);
  // the clock tower (its hands and pennant are live)
  {const r=16,h0=H2+16,h1=H2+72;kstDrum(xc,yc,r,h0,h1,kstRnd(xc,yc,r,w));kstDrum(xc,yc,r+4,h1-9,h1,kstRnd(xc,yc,r+4,w));bnLine(cbRing(xc,yc,r+4.4,h1-5,-Math.PI/4,Math.PI*.75,14),BN.gold,3);kstWin(mshOn(xc,yc,r)(Math.PI*.06),0,3.8,h1-34,h1-26,{});const k=P(xc,yc+15,H2+RH+7);tbDisc(k.x,k.y,11,11,BN.gold,BN.ink);tbDisc(k.x,k.y,8.6,8.6,'#fffaf0','#a87428');for(let i=0;i<12;i++){const a=i*Math.PI/6;c.fillStyle='#5a3f34';c.fillRect(k.x+Math.cos(a)*7-.6,k.y+Math.sin(a)*7-.6,1.2,1.2);}
    const t=kstCone(xc,yc,r+8,h1-1,38,red),f=P(xc,yc,H2+RH+26+50);bnLine([t,f],BN.gold,1.8);}
  kstCren(R,D,H2,KST.wallR);kstCren(F,W,H2,w);kstTower(bx0+2,byF-2,16,112,{roof:red,rh:46,band:BN.gold});kstTower(bx1-2,byF-2,16,104,{roof:red,rh:46,band:BN.gold});
  // the forecourt: a fruit stall on the left, a cloth stall on the right of the door
  cbStall(X0+6,byF+8,X0+64,byF+30,'#c8283a','#f4ead2',(P,x0,y0,x1,y1)=>{const cols=['#e8c040','#c84a3a','#5aa04a','#d88a3a'];
    for(let i=0;i<8;i++){const p=P(x0+6+i*6.8,y0+6+(i%2)*8,12);tbDisc(p.x,p.y-3,3.2,3.2,cols[i%4],'rgba(0,0,0,.3)');}});
  cbStall(bx1-62,byF+8,bx1-6,byF+30,'#2a5aa8','#e8c25a',(P,x0,y0,x1,y1)=>{const cols=['#a85ac8','#c8283a','#2a8a7a','#e8d8b8','#4a6ac8'];
    for(let i=0;i<5;i++){const a=P(x0+5+i*10,y1-4,12);c.fillStyle=cols[i];c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.beginPath();c.ellipse(a.x,a.y-5,4.5,6,0,0,7);c.fill();c.stroke();}});
  // goods by the side door: crates and a barrel
  tbCrate(bx1+6,by0+30,20,18,0,18,'#c8a060');tbCrate(bx1+8,by0+32,16,14,18,32,'#b89058');barrel(bx1+18,by0+70,'#7a4a2a');
  // the hanging sign: a gold coin with a crown on an iron bracket off the front corner
  {const a=P(bx1,byF,H1+30),z=P(bx1,byF+24,H1+30);tbSeg(a,z,'#3a3632',2.4);tbSeg(P(bx1,byF,H1+16),P(bx1,byF+14,H1+30),'#3a3632',1.6);}
}
/* ---- the Grand Library: a green spire over the reading hall, a gabled porch with an open book ---- */
function kstBook(p,s){const c=ctx;for(const d of [-1,1]){c.beginPath();c.moveTo(p.x,p.y+3*s);c.quadraticCurveTo(p.x+d*6*s,p.y-1*s,p.x+d*13*s,p.y+1*s);c.lineTo(p.x+d*13*s,p.y-8*s);c.quadraticCurveTo(p.x+d*6*s,p.y-10*s,p.x,p.y-6*s);c.closePath();c.fillStyle='#fffaf0';c.fill();c.strokeStyle='#8a5a1a';c.lineWidth=1.2;c.stroke();c.beginPath();for(let i=0;i<3;i++){c.moveTo(p.x+d*3*s,p.y+(-4+i*2.4)*s);c.lineTo(p.x+d*10*s,p.y+(-6+i*2.4)*s);}c.strokeStyle='rgba(120,90,60,.6)';c.lineWidth=.9;c.stroke();}}
function kstLib(b){const G=cbLibGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W,xc,yc,H,po}=G,P=TB_P,c=ctx,w=KST.wall,grn='#2f9a7c',D=byF-by0,gold=BN.gold,trim='#d6cab0',stoneR=KST.wallR,bookCols=['#c8433c','#3a6ac0','#3f9a58','#d8963a','#8a56b8'];bnShade([P(bx0,Y1),P(X1+22,Y1),P(X1+22,Y0+28),P(bx1,Y0)]);
  const F=tbF(bx0,byF),R=tbR(bx1,byF);kstTower(bx1-3,by0+5,15,98,{roof:grn,rh:42,band:gold});
  kstWall(R,D,0,H,KST.wallR,101);kstWall(F,W,0,H,w,102);for(const [S,L] of [[F,W],[R,D]])bnLine([S(0,H-12),S(L,H-12)],gold,3);
  // tall windows with the shelves showing
  for(const [S,u] of [[F,34],[F,62],[F,W-62],[F,W-34],[R,D*.32],[R,D*.68]]){kstWin(S,u,9,17,42,{});for(let j=0;j<2;j++){const h=18+j*11;for(let i=0;i<5;i++){const a=S(u-7.4+i*3,h),q=S(u-4.9+i*3,h);c.fillStyle=bookCols[(i*2+j)%5];c.beginPath();c.moveTo(a.x,a.y);c.lineTo(q.x,q.y);c.lineTo(q.x,q.y-(i%2?8:6.6));c.lineTo(a.x,a.y-(i%2?8:6.6));c.fill();}}}
  bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#d8cbb8',BN.ink);
  kstHip(bx0+9,by0+7,bx1-52,byF-9,H+2,26,grn);
  // the brass telescope on its round platform at the back corner
  {const {x,y}=G.tel;cbCyl(x,y,15,H,H+8,kstRnd(x,y,15,KST.wall),trim,BN.ink);const a=P(x,y,H+12);
    for(const dx of [-6,0,6])tbSeg(P(x+dx,y+(dx?4:-4),H+8),a,'#5a4a2a',1.4);
    c.save();c.translate(a.x,a.y);c.rotate(-.75);c.fillStyle='#c8963a';c.strokeStyle='#5a3a10';c.lineWidth=1.2;c.beginPath();c.moveTo(-8,-3);c.lineTo(26,-5);c.lineTo(26,5);c.lineTo(-8,3);c.closePath();c.fill();c.stroke();
    c.fillStyle='#e8c25a';c.fillRect(22,-6,4,12);c.fillRect(-9,-3.5,4,7);c.restore();}
  // the round reading room over the hall
  {const r=32,h1=H+44,on=mshOn(xc,yc,r);kstDrum(xc,yc,r,H+6,h1-8,kstRnd(xc,yc,r,w));kstDrum(xc,yc,r+4,h1-10,h1,kstRnd(xc,yc,r+4,w));bnLine(cbRing(xc,yc,r+4.4,h1-5,-Math.PI/4,Math.PI*.75,18),gold,3);for(const a of [.62,.42,.22,.02])kstWin(on(Math.PI*a),0,5,H+17,H+25,{});kstCone(xc,yc,r+8,h1-1,50,grn);}
  kstCren(R,D,H,KST.wallR);kstCren(F,W,H,w);for(const x of [bx0+1,bx1-1])kstTower(x,byF-1,15,94,{roof:grn,rh:42,band:gold});
  // the porch
  {const x0=xc-40,x1=xc+40,yF=byF+po.d,h=60,ap=100,PF=tbF(x0,yF),PR=tbR(x1,yF);for(let i=0;i<3;i++)tbBox(x0-6+i*3,byF,x1+6-i*3,yF+10-i*4,i*3,i*3+3,'#e8dcc8','#c4b6a4','#fbf4e6');
    kstWall(PR,yF-byF,0,h,KST.wallR,103);kstWall(PF,80,0,h,w,104);kstWin(PR,15,5.4,28,40,{});
    const Lf=[P(x0-5,yF+3,h-3),P(xc,yF+3,ap)],Rt=[P(x1+5,yF+3,h-3),P(xc,yF+3,ap)],bk=P(xc,byF,ap);bnFill([P(x0-5,byF,h-3),Lf[0],Lf[1],bk],kstHex(grn,20),BN.ink);bnFill([P(x0,yF,h),P(x1,yF,h),P(xc,yF,ap-3)],kstHex(w,4),BN.ink);bnFill([P(x1+5,byF,h-3),Rt[0],Rt[1],bk],kstHex(grn,-26),BN.ink);for(const l of [Lf,Rt]){bnLine(l,BN.ink,5.4);bnLine(l,BN.edge,3.4);}tbDisc(Lf[1].x,Lf[1].y-2,3,3.4,gold,BN.ink);
    const DF=(u,z)=>PF(u,z+9);bnDoor(DF,40,14,27,'#9a5f34',{two:1,frame:KST.cap,iron:gold});for(const u of [16,64])kstBanner(PF,u,52,22,5.4,grn);kstBook(PF(40,86),.8);}
  // the forecourt: a globe on a stand and a stack of books
  {const {x,y}=G.globe,p=P(x,y);tbSeg(p,{x:p.x,y:p.y-16},'#5a3a1c',2.4);c.fillStyle='#5a3a1c';c.fillRect(p.x-7,p.y-2,14,3);
    const g=c.createRadialGradient(p.x-3,p.y-26,1,p.x,p.y-23,9);g.addColorStop(0,'#8ac8f0');g.addColorStop(1,'#2a6aa8');c.fillStyle=g;c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.arc(p.x,p.y-23,8.5,0,7);c.fill();c.stroke();
    c.fillStyle='#5aa04a';c.beginPath();c.ellipse(p.x-2,p.y-25,3.5,2.5,.4,0,7);c.fill();c.beginPath();c.ellipse(p.x+3,p.y-20,2.5,1.8,0,0,7);c.fill();
    c.strokeStyle=gold;c.lineWidth=1.4;c.beginPath();c.arc(p.x,p.y-23,11,-1.9,1.2);c.stroke();}
  {const p=P(G.lect.x+30,G.lect.y-8);for(let k=0;k<4;k++){c.fillStyle=bookCols[k];c.strokeStyle=TB_OL;c.lineWidth=.8;c.fillRect(p.x-8+(k%2)*2,p.y-4-k*4,16,4);c.strokeRect(p.x-8+(k%2)*2,p.y-4-k*4,16,4);c.fillStyle='#f4ecdc';c.fillRect(p.x+6+(k%2)*2,p.y-3.5-k*4,1.6,3);}}
  // the lectern (the book on it is drawn live)
  {const {x,y}=G.lect,p=P(x,y);c.fillStyle='#6a4426';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.fillRect(p.x-3,p.y-24,6,24);c.strokeRect(p.x-3,p.y-24,6,24);c.fillRect(p.x-8,p.y-2,16,3);
    c.beginPath();c.moveTo(p.x-13,p.y-24);c.lineTo(p.x+13,p.y-24);c.lineTo(p.x+11,p.y-31);c.lineTo(p.x-11,p.y-31);c.closePath();c.fill();c.stroke();}
}

/* ---- the Royal Stables: stone arches for the animals, a hay loft and a cupola ---- */
function kstStables(b){const G=cbStbGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W,D,H,RH,ken}=G,P=TB_P,c=ctx,w='#efe2cb',wR='#cbb9a2',roof='#c4733a',gold=BN.gold,hay='#f0cc60';bnShade([P(bx0,Y1),P(X1+22,Y1),P(X1+22,Y0+26),P(bx1,Y0)]);
  const F=tbF(bx0,byF),R=tbR(bx1,byF);kstTower(bx1-2,by0+6,14,86,{col:w,roof,rh:38});
  kstWall(R,D,0,H,wR,111);kstWall(F,W,0,H,w,112);
  for(const u of G.stall){cbArch(F,u-17,u+17,0,30,KST.cap,BN.ink);cbArch(F,u-13,u+13,0,30,'#4a2c22',BN.ink);tbQuad(F,u-13,0,u+13,20,'#a9683a',BN.ink);bnLine([F(u-12,2),F(u+12,18)],'#7a4526',2);bnLine([F(u-12,18),F(u+12,2)],'#7a4526',2);tbQuad(F,u-14,19,u+14,22.5,'#c98a52',BN.ink);}
  {const p=F(G.stall[2],22);tbDisc(p.x,p.y-3,10,5,hay,'#a8883a');}
  for(let i=0;i<2;i++)tbLantern(F((G.stall[i]+G.stall[i+1])/2,34));kstWin(R,D*.36,5.6,26,36,{});kstBanner(R,D*.7,H-10,20,6,roof);
  bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#d8c8b0',BN.ink);kstHip(bx0+8,by0+6,bx1-8,byF-8,H+2,RH-6,roof);
  // the cupola: the weathervane turns on it
  {const x=bx0+W*.5,y=(by0+byF)/2,h=H+RH+8;kstDrum(x,y,10,H+16,h,kstRnd(x,y,10,w));kstWin(mshOn(x,y,10)(Math.PI*.3),0,3,h-16,h-10,{});const e=mshEl(x,y,14,h);c.beginPath();c.moveTo(e.x-e.rx,e.y);c.quadraticCurveTo(e.x-4,e.y-6,e.x,e.y-18);c.quadraticCurveTo(e.x+4,e.y-6,e.x+e.rx,e.y);c.ellipse(e.x,e.y,e.rx,e.ry,0,0,Math.PI);c.closePath();const g=c.createLinearGradient(e.x-e.rx,0,e.x+e.rx,0);g.addColorStop(0,kstHex(roof,34));g.addColorStop(1,kstHex(roof,-40));c.fillStyle=g;c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.3;c.stroke();const t=P(x,y,H+RH+26);bnLine([t,{x:t.x,y:t.y-16}],BN.ink,1.6);tbDisc(t.x,t.y-1,2.6,2.6,gold,BN.ink);}
  kstCren(R,D,H,wR);kstCren(F,W,H,w);kstTower(bx0+1,byF-1,14,82,{col:w,roof,rh:38});
  // the kennel, a little round one
  {const x=(ken.x0+ken.x1)/2,y=(ken.y0+ken.y1)/2+4;kstDrum(x,y,17,0,22,kstRnd(x,y,17,w));const K=mshOn(x,y,17)(Math.PI*.4);cbArch(K,-7,7,0,10,'#4a2c22',BN.ink);const t=kstCone(x,y,21,21,26,roof),q=P(ken.x0-8,ken.y1+10);tbDisc(q.x,q.y-2,6,3,'#5a8ac8',BN.ink);tbDisc(q.x,q.y-3,4,1.7,'#a87a40');}
  // the paddock: a fence corner in front-left with a saddle on the rail, a trough and two hay bales
  {const x0=X0+2,y1=Y1-6,xA=X0+2,yA=byF+10;for(const [a,z] of [[[xA,yA],[xA,y1]],[[xA,y1],[bx0+56,y1]]]){const n=4;
      for(let i=0;i<=n;i++){const x=a[0]+(z[0]-a[0])*i/n,y=a[1]+(z[1]-a[1])*i/n;tbSeg(P(x,y,0),P(x,y,18),'#6a4426',2.4);}
      for(const h of [8,16])tbSeg(P(a[0],a[1],h),P(z[0],z[1],h),'#8a5a32',2);}
    const s=P(X0+2,byF+30,18);c.fillStyle='#8e2a22';c.strokeStyle=TB_OL;c.lineWidth=1;c.beginPath();c.ellipse(s.x,s.y-2,7,4,0,Math.PI,0);c.lineTo(s.x+6,s.y+6);c.lineTo(s.x-6,s.y+6);c.closePath();c.fill();c.stroke();
    c.fillStyle=gold;c.fillRect(s.x-1.5,s.y+1,3,3);
    tbBox(X0+14,byF+14,X0+44,byF+24,0,9,'#7a5232','#5a3a1c','#5a9ad8');
    for(const [x,y] of [[bx0+40,Y1-22],[bx0+58,Y1-30]])tbBox(x-9,y-6,x+9,y+6,0,11,hay,shade(hay,-15),shade(hay,8));}
  bnBush(bx1+8,byF-14,.7,115);
  // the sign bracket off the front corner
  tbSeg(P(bx1,byF,54),P(bx1,byF+22,54),'#3a3632',2.2);
}

/* ---- the Hall of Awakening: a round keep of eight stout pillars under a violet spire.
   Its front half stands before the light, so it is a picture of its own (it used to be painted anew every frame) ---- */
function kstAwCol(G,i){const a=i*Math.PI*2/G.n+Math.PI/8,x=G.cx+Math.cos(a)*G.cr,y=G.cy+Math.sin(a)*G.cr;cbCyl(x,y,9.5,12,18,kstRnd(x,y,9.5,KST.foot),KST.cap,BN.ink);kstDrum(x,y,7,18,G.ch-9,kstRnd(x,y,7,KST.wall));kstDrum(x,y,9.5,G.ch-9,G.ch,kstRnd(x,y,9.5,BN.gold));}
function kstAwaken(b){const G=cbAwGeo(b),{cx,cy,R}=G,P=TB_P;bnFill(cbRing(cx+14,cy+14,R+14,0),'rgba(20,24,40,.2)');
  for(const [r,h,q] of [[R+10,0,KST.foot],[R+4,4,'#d9cdbb'],[R-2,8,KST.wall]])cbCyl(cx,cy,r,h,h+4,kstRnd(cx,cy,r,q),kstHex(q,14),BN.ink);
  bnFill(cbRing(cx,cy,G.cr-10,12),BN.gold,BN.ink);bnFill(cbRing(cx,cy,G.cr-14,12),'#43306e',BN.ink);for(let i=0;i<G.n;i++)if(!cbAwFront(G,i))kstAwCol(G,i);
  for(const {x,y} of G.br){kstDrum(x,y,6,0,20,kstRnd(x,y,6,'#d8cbb8'));cbCyl(x,y,10,20,26,kstRnd(x,y,10,'#9a7ad0'),'#2a1a3a',BN.ink);}}
function kstAwTop(b){const G=cbAwGeo(b),{cx,cy}=G,P=TB_P,h=G.ch,r=G.cr+11,w=KST.wall,v='#8a5ad8',A=-Math.PI/4,B=Math.PI*.75,on=mshOn(cx,cy,r);for(let i=0;i<G.n;i++)if(cbAwFront(G,i))kstAwCol(G,i);
  cbCyl(cx,cy,r,h,h+18,kstRnd(cx,cy,r,w),'#d8cbb8',BN.ink);bnLine(cbRing(cx,cy,r+.4,h+3,A,B,22),BN.gold,3);
  for(let i=0;i<5;i++){const a=A+(B-A)*(i+.5)/5,p=on(a)(0,h+11);bnFill([{x:p.x,y:p.y-5},{x:p.x+4,y:p.y},{x:p.x,y:p.y+5},{x:p.x-4,y:p.y}],'#c890ff',BN.ink);}
  kstRing(cx,cy,r,h+18,0,-1);kstDrum(cx,cy,r-10,h+18,h+24,kstRnd(cx,cy,r-10,w));const t=kstCone(cx,cy,r-5,h+23,48,v);bnStar(t.x,t.y-18,8);
  kstRing(cx,cy,r,h+18,kstRnd(cx,cy,r,w),1);}
function kstAwakenLive(b){const G=cbAwGeo(b),{cx,cy}=G,P=TB_P,c=ctx,t=now;c.save();
  // the rune circle turns on the floor
  {const r1=G.cr-18,ctr=P(cx,cy,12);const g=c.createRadialGradient(ctr.x,ctr.y,2,ctr.x,ctr.y,r1*1.1);g.addColorStop(0,'rgba(200,150,255,.55)');g.addColorStop(1,'rgba(120,80,220,0)');
    c.fillStyle=g;c.beginPath();c.ellipse(ctr.x,ctr.y,r1*1.103,r1*.552,0,0,7);c.fill();
    c.strokeStyle='rgba(220,190,255,.9)';c.lineWidth=1.6;poly(cbRing(cx,cy,r1,12,0,Math.PI*2,40),null,'rgba(220,190,255,.9)');poly(cbRing(cx,cy,r1-9,12,0,Math.PI*2,40),null,'rgba(220,190,255,.6)');
    c.font='bold 9px serif';c.textAlign='center';c.fillStyle='#f0e0ff';const gl='ᚨᛒᛞᛖᚠᛟᛗᛉ';for(let k=0;k<8;k++){const a=t*.5+k*Math.PI/4,p=P(cx+Math.cos(a)*(r1-4.5),cy+Math.sin(a)*(r1-4.5),12);c.fillText(gl[k],p.x,p.y+3);}
    for(let k=0;k<3;k++){const a=-t*.8+k*Math.PI*2/3,p1=P(cx+Math.cos(a)*(r1-9),cy+Math.sin(a)*(r1-9),12),p2=P(cx+Math.cos(a+Math.PI*2/3)*(r1-9),cy+Math.sin(a+Math.PI*2/3)*(r1-9),12);tbSeg(p1,p2,'rgba(220,190,255,.55)',1.2);}}
  // a column of light and the floating crystal
  {const base=P(cx,cy,12),top=P(cx,cy,G.ch+6),pulse=.5+Math.sin(t*2)*.15;const g=c.createLinearGradient(0,base.y,0,top.y);g.addColorStop(0,`rgba(210,170,255,${pulse})`);g.addColorStop(1,'rgba(210,170,255,0)');
    c.fillStyle=g;c.beginPath();c.moveTo(base.x-14,base.y);c.lineTo(top.x-8,top.y);c.lineTo(top.x+8,top.y);c.lineTo(base.x+14,base.y);c.closePath();c.fill();
    const p=P(cx,cy,50+Math.sin(t*1.5)*4),s=12,w=Math.max(.3,Math.abs(Math.cos(t*1.1)));
    const gl=c.createRadialGradient(p.x,p.y,1,p.x,p.y,26);gl.addColorStop(0,'rgba(230,200,255,.7)');gl.addColorStop(1,'rgba(230,200,255,0)');c.fillStyle=gl;c.beginPath();c.arc(p.x,p.y,26,0,7);c.fill();
    c.fillStyle='#c890ff';c.strokeStyle='#4a1a7a';c.lineWidth=1.3;c.beginPath();c.moveTo(p.x,p.y-s*1.6);c.lineTo(p.x+s*w,p.y-s*.2);c.lineTo(p.x,p.y+s*1.4);c.lineTo(p.x-s*w,p.y-s*.2);c.closePath();c.fill();c.stroke();
    c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(p.x,p.y-s*1.6);c.lineTo(p.x-s*w,p.y-s*.2);c.lineTo(p.x,p.y);c.closePath();c.fill();
    for(let k=0;k<6;k++){const ph=(t*.3+k/6)%1,a=k*1.05+t*.4,q=P(cx+Math.cos(a)*18,cy+Math.sin(a)*18,14+ph*(G.ch-10));c.globalAlpha=Math.sin(ph*Math.PI);c.fillStyle='#f0e0ff';c.fillRect(q.x-1.2,q.y-1.2,2.4,2.4);}c.globalAlpha=1;}
  c.restore();c.save();const T=b._kst||(b._kst={x:b.x,y:b.y+.01,w:b.w,h:b.h,kind:'awakenwall'});if(!bldCacheBlit(T,()=>kstAwTop(b)))kstAwTop(b);
  // violet fire in the braziers
  for(const [i,{x,y}] of G.br.entries()){const p=P(x,y,26);for(let k=0;k<5;k++){const ph=(t*1.8+k*.21+i*.37)%1;c.globalAlpha=1-ph;c.fillStyle=k%2?'#e0b0ff':'#9a5ae8';c.beginPath();c.ellipse(p.x+Math.sin(t*5+k)*3*(1-ph),p.y-2-ph*16,4-ph*2.6,6.5-ph*3.5,0,0,7);c.fill();}c.globalAlpha=1;}
  c.restore();}

/* ---- the Sigil Forge: lilac stone, a teal roof, the tower the sigils circle ---- */
function kstSigil(b){const G=cbSfGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W,D,H,RH,pot,tw}=G,P=TB_P,c=ctx,w='#d6cfe6',wR='#a9a0c2',roof='#259a96',gold=BN.gold,rune='#5ae0d0',v='#5b3a94';bnShade([P(bx0-16,Y1),P(X1+20,Y1),P(X1+20,Y0+24),P(bx1,Y0)]);
  const F=tbF(bx0,byF),R=tbR(bx1,byF);kstWall(R,D,0,H,wR,121);kstWall(F,W,0,H,w,122);
  for(const [S,L] of [[F,W],[R,D]]){bnLine([S(0,53),S(L,53)],BN.ink,4.6);bnLine([S(0,53),S(L,53)],rune,2.8);}
  bnDoor(F,W*.5,14,33,'#6a4a9a',{two:1,frame:gold,iron:gold});for(const u of [W*.5-34,W*.5+34]){kstBanner(F,u,H-8,16,7.4,v);const p=F(u,42);cbSigil(p.x,p.y,5.4,'#ffd86a');}
  for(const u of [D*.28,D*.72]){tbQuad(R,u-12,17,u+12,43,'#8a5a36',BN.ink);for(const [du,h] of [[-6,37],[6,37],[-6,24],[6,24]]){const p=R(u+du,h);cbSigil(p.x,p.y,3.8,CB_SIGC[(u+du+h|0)%3]);}}
  bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#c3bbd4',BN.ink);kstHip(bx0+8,by0+6,bx1-8,byF-8,H+2,RH-6,roof);kstCren(R,D,H,wR);kstCren(F,W,H,w);
  {const {x,y,r,h}=tw;kstTower(x,y,r,h,{col:w,roof,rh:50,band:gold});for(const hh of [56,106])bnLine(cbRing(x,y,r+.4,hh,-Math.PI/4,Math.PI*.75,14),rune,2.6);}
  kstTower(bx0+1,byF-1,13,90,{col:w,roof,rh:38,win:[[Math.PI*.42,58,3.8]]});
  // the rune circle on the ground, the stepped dais, the three obelisk pedestals
  {const {x,y}=pot;poly(cbRing(x,y,40,0),'#3a3448','#1a1626');poly(cbRing(x,y,36,0),null,rune);poly(cbRing(x,y,28,0),null,'rgba(90,224,208,.5)');
    cbCyl(x,y,22,0,4,'#8a84a0','#a8a2b8');cbCyl(x,y,17,4,8,'#9a94b0','#b8b2c8');
    for(let k=0;k<3;k++){const a=-Math.PI/2+k*Math.PI*2/3+Math.PI/6,px=x+Math.cos(a)*32,py=y+Math.sin(a)*24;tbBox(px-4,py-4,px+4,py+4,0,20,'#8a84a0','#6e6880','#a8a2b8');
      const tp=P(px,py,20);c.fillStyle='#a8a2b8';c.strokeStyle=TB_OL;c.lineWidth=1;c.beginPath();c.moveTo(tp.x-5,tp.y);c.lineTo(tp.x,tp.y-6);c.lineTo(tp.x+5,tp.y);c.closePath();c.fill();c.stroke();}}
  // the copper pipe from the workshop's corner over to the crucible
  {const a=P(bx0,byF-6,40),m=P((bx0+pot.x)/2,(byF+pot.y)/2,58),z=P(pot.x+8,pot.y,36);c.strokeStyle='#8a5a2a';c.lineWidth=5;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(m.x,m.y,z.x,z.y);c.stroke();
    c.strokeStyle='#d8964a';c.lineWidth=1.6;c.beginPath();c.moveTo(a.x,a.y-1.5);c.quadraticCurveTo(m.x,m.y-1.5,z.x,z.y-1.5);c.stroke();
    for(const t of [.25,.6]){const q={x:(1-t)*(1-t)*a.x+2*(1-t)*t*m.x+t*t*z.x,y:(1-t)*(1-t)*a.y+2*(1-t)*t*m.y+t*t*z.y};tbDisc(q.x,q.y,3.5,3.5,'#b87a3a',TB_OL);}}
}

/* ---- the Alchemist's Laboratory: a green roof, a smoking tower, the glass house beside it ---- */
function kstLab(b){const G=cbLabGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W,D,H,RH,dome,ch}=G,P=TB_P,c=ctx,w=KST.wall,wR=KST.wallR,roof='#5aa03e',copper='#c8843f',gold=BN.gold;bnShade([P(X0,Y1),P(X1+20,Y1),P(X1+20,Y0+24),P(bx1,Y0)]);
  const F=tbF(bx0,byF),R=tbR(bx1,byF);kstWall(R,D,0,H,wR,131);kstWall(F,W,0,H,w,132);
  // windows with bottles in a row
  for(const [S,u] of [[F,20],[F,W-22],[R,D*.5]]){kstWin(S,u,9,24,38,{fl:u|0});for(let i=0;i<4;i++){const p=S(u-6+i*4,25);tbDisc(p.x,p.y-3,2.1,2.9,CB_POT[(i+u|0)%6],'rgba(60,40,40,.6)');c.fillStyle='#fff6e0';c.fillRect(p.x-.8,p.y-7.4,1.6,2.4);}}
  bnDoor(F,W*.5,11,24,'#4f8a4a',{frame:KST.cap,iron:gold});tbLantern(F(W*.5+17,30));
  bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#d8cbb8',BN.ink);kstHip(bx0+8,by0+6,bx1-8,byF-8,H+2,RH-4,roof);
  kstTower(ch.x,ch.y,14,H+RH+25,{band:roof,win:[[Math.PI*.42,H+36,4],[Math.PI*.1,H+36,4]]});{const p=P(ch.x,ch.y,H+RH+26);tbDisc(p.x,p.y,8,4,'#3a2a3a',BN.ink);tbDisc(p.x,p.y+.5,5,2.2,'#a8e07a');}
  kstCren(R,D,H,wR);kstCren(F,W,H,w);kstTower(bx1-1,byF-1,13,82,{roof,rh:36,win:[[Math.PI*.42,46,3.8],[Math.PI*.1,46,3.8]]});
  // the greenhouse dome: a stone ring, glass panes on a copper frame, herbs inside
  {const {x,y,r}=dome;cbCyl(x,y,r+2,0,10,kstRnd(x,y,r+2,w),'#d8d0bc',BN.ink);
    for(let k=0;k<7;k++){const a=k*.9,px=x+Math.cos(a)*r*.55,py=y+Math.sin(a)*r*.4,p=P(px,py,10);c.fillStyle=k%2?'#4a9a4a':'#6ac06a';c.beginPath();c.ellipse(p.x,p.y-5,5,7,0,0,7);c.fill();
      c.fillStyle=CB_POT[k%6];c.beginPath();c.arc(p.x+1,p.y-10,1.6,0,7);c.fill();}
    const ct=P(x,y,10),rx=r*1.103,ry=r*.552,dh=r*1.15;c.fillStyle='rgba(190,240,230,.38)';c.strokeStyle=copper;c.lineWidth=1.6;
    c.beginPath();c.ellipse(ct.x,ct.y,rx,dh,0,Math.PI,Math.PI*2);c.ellipse(ct.x,ct.y,rx,ry,0,0,Math.PI);c.closePath();c.fill();c.stroke();
    c.lineWidth=1.1;for(let k=1;k<6;k++){const a=Math.PI*k/6,qx=ct.x-Math.cos(a)*rx,qy=ct.y+Math.sin(a)*ry;c.beginPath();c.moveTo(qx,qy);c.quadraticCurveTo(qx,ct.y-dh*.75,ct.x,ct.y-dh);c.stroke();}
    c.beginPath();c.ellipse(ct.x,ct.y-dh*.5,rx*.86,ry*.55,0,Math.PI,0);c.stroke();
    c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.ellipse(ct.x-rx*.45,ct.y-dh*.55,4,10,-.4,0,7);c.fill();
    c.fillStyle=gold;c.beginPath();c.arc(ct.x,ct.y-dh-2,2.6,0,7);c.fill();}
  // the still: the burner and stand under the flask, the copper coil, the receiving jar
  {const f=G.flask,j=G.jar;cbCyl(f.x,f.y,10,0,8,'#5a5652','#3a3632');for(const dx of [-9,9])tbSeg(P(f.x+dx,f.y+4,0),P(f.x+dx*.7,f.y,16),'#3a3632',2);
    const a=P(f.x+6,f.y,46),z=P(j.x,j.y,26);c.strokeStyle=copper;c.lineWidth=3;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+z.x)/2,a.y-14,z.x,z.y-4);c.stroke();
    const mx=(a.x+z.x)/2+4,my=(a.y+z.y)/2-2;for(let k=0;k<3;k++){c.beginPath();c.ellipse(mx,my+k*4,6,2.4,0,0,7);c.stroke();}
    c.fillStyle='rgba(200,240,255,.5)';c.strokeStyle=TB_OL;c.lineWidth=1.2;const jp=P(j.x,j.y,0);c.beginPath();c.roundRect(jp.x-6,jp.y-20,12,20,3);c.fill();c.stroke();
    c.fillStyle='#c890ff';c.fillRect(jp.x-5,jp.y-9,10,8);}
  // a mortar and two herb baskets by the door
  {const p=P(bx0+W*.5+26,byF+14);c.fillStyle='#9a948a';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y-4,7,4,0,0,7);c.fill();c.stroke();tbSeg({x:p.x+2,y:p.y-6},{x:p.x+7,y:p.y-14},'#6a4426',2.2);
    for(const dx of [40,54]){const q=P(bx0+W*.5+dx,byF+10);c.fillStyle='#b8884a';c.beginPath();c.ellipse(q.x,q.y-3,6,3.5,0,0,7);c.fill();c.stroke();c.fillStyle=dx===40?'#6ac06a':'#e8a040';c.beginPath();c.ellipse(q.x,q.y-5,4.5,2.2,0,0,7);c.fill();}}
}

/* ---- the Dye & Wardrobe house: a violet tower under the great crystal, gems in the bay window ---- */
function kstGem(b){const G=cbGemGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,H,RH,tw}=G,P=TB_P,c=ctx,w='#f2e8ee',wR='#cbb9cb',roof='#9a56c8',gold=BN.gold,W=bx1-bx0,D=byF-by0;bnShade([P(bx0,Y1),P(X1+20,Y1),P(X1+20,Y0+26),P(bx1,Y0)]);
  const F=tbF(bx0,byF),R=tbR(bx1,byF);kstWall(R,D,0,H,wR,141);kstWall(F,W,0,H,w,142);for(const [S,L] of [[F,W],[R,D]])bnLine([S(0,42),S(L,42)],gold,3);
  for(const u of [30,60,W-26])kstWin(F,u,6.4,50,59,{fl:u});kstWin(R,D*.5,6,50,59,{});
  // cloth hung out to show its colours
  for(const [i,q] of ['#e8587a','#3f8ad8','#f0b840'].entries()){const u=D*.5-16+i*16;bnFill([R(u-6,36),R(u+6,36),R(u+6,12+i%2*4),R(u,9+i%2*4),R(u-6,12+i%2*4)],q,BN.ink);}bnLine([R(D*.5-26,36),R(D*.5+26,36)],'#8a5a36',2.6);
  {const u0=14,u1=74,x0=bx0+u0,x1=bx0+u1,y1=byF+12;tbBox(x0,byF,x1,y1,0,8,w,wR,KST.cap);tbBox(x0,byF,x1,y1,8,32,'#4a2258','#381844');const BF=tbF(x0,y1);for(let i=0;i<9;i++){const p=BF(5+i*6.2,i%2?20:14);cbGem(p.x,p.y,3.2,CB_GEMS[i%6]);}
    for(let i=0;i<5;i++)bnLine([BF((u1-u0)*i/4,8),BF((u1-u0)*i/4,32)],gold,1.8);bnAwning(x0-3,x1+3,byF,42,16,33,roof,'#fff4e2');}
  bnDoor(F,W-28,11,25,'#8a4aa8',{frame:KST.cap,iron:gold});{const p=F(W-28,22);cbGem(p.x,p.y,3.6,'#b8e0ff');}
  bnFill([P(bx0,byF,H),P(bx1,byF,H),P(bx1,by0,H),P(bx0,by0,H)],'#d8c8d4',BN.ink);kstHip(bx0+8,by0+6,bx1-8,byF-8,H+2,RH-6,roof);kstCren(R,D,H,wR);kstCren(F,W,H,w);
  kstTower(bx0+1,byF-1,13,96,{col:w,roof,rh:38,win:[[Math.PI*.42,56,3.8]]});{const {x,y,r,h,rh}=tw;kstTower(x,y,r,h,{col:w,roof,rh:rh-4,band:gold,win:[[Math.PI*.46,76,5.4],[Math.PI*.2,76,5.4],[Math.PI*.33,34,5.4]]});}
  // a split geode by the door, crystals inside
  {const {x,y}=G.geode,p=P(x,y);c.fillStyle='#7a7480';c.strokeStyle=TB_OL;c.lineWidth=1.2;c.beginPath();c.ellipse(p.x,p.y-8,15,11,0,0,7);c.fill();c.stroke();
    c.fillStyle='#3a2050';c.beginPath();c.ellipse(p.x,p.y-9,11,8,0,0,7);c.fill();
    for(const [dx,dy,s] of [[-5,-6,4],[0,-10,5],[5,-6,4],[-2,-3,3],[4,-2,3]]){const q={x:p.x+dx,y:p.y+dy};c.fillStyle='#c88af0';c.beginPath();c.moveTo(q.x,q.y-s*1.6);c.lineTo(q.x+s*.6,q.y);c.lineTo(q.x-s*.6,q.y);c.closePath();c.fill();
      c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(q.x,q.y-s*1.6);c.lineTo(q.x-s*.6,q.y);c.lineTo(q.x-s*.1,q.y);c.closePath();c.fill();}}
  // the cutting wheel's bench (the wheel itself turns, drawn live)
  {const {x,y}=G.wheel;tbBox(x-14,y-8,x+14,y+6,0,16,'#7a5232','#5a3a1c','#9a7050');const a=P(x+2,y,16),z=P(x+2,y,28);tbSeg(a,z,'#5a5652',2.4);
    const p=P(x-8,y+8);c.fillStyle='#5a3a1c';c.fillRect(p.x-6,p.y-3,12,3);}
  // the hanging sign: a blue gem on a board under an iron arm off the tower
  {const a=P(bx1+4,byF,72),z=P(bx1+4,byF+22,72);tbSeg(a,z,'#3a3632',2.2);}
  bnBush(X1-50,Y0+92,.8,143);bnBush(X1-30,Y0+86,.7,144);}

/* ---- the bandstand: a round stone stage under a rose spire ---- */
function kstBand(b){const {cx,cy,r,ph,ch}=amBandGeo(b),P=TB_P,c=ctx,w=KST.wall,rose='#e0688c',gold=BN.gold,H=ph+ch;bnFill(cbRing(cx+10,cy+8,r+12,0),'rgba(20,24,40,.2)');
  kstFoot(cx,cy,r+10,0,5,kstRnd(cx,cy,r+10,KST.foot));cbCyl(cx,cy,r+7,5,ph,kstRnd(cx,cy,r+7,w),KST.cap,BN.ink);for(let k=0;k<3;k++){const y0=cy+r+4+k*6;tbBox(cx-20,y0,cx+20,y0+6,0,ph-(k+1)*4,'#e8dcc8','#c4b6a4','#fbf4e6');}
  bnFill(cbRing(cx,cy,r+2,ph),'#c99a68',BN.ink);{const p=P(cx,cy,ph);bnStar(p.x,p.y,9);bnLine([p,{x:p.x,y:p.y-22}],BN.ink,1.8);c.fillStyle='#8a5a36';c.fillRect(p.x-8,p.y-29,16,7);c.fillStyle='#fff6e0';c.fillRect(p.x-7,p.y-28,6,5);c.fillRect(p.x+1,p.y-28,6,5);}
  const at=a=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r],cols=[];for(let i=0;i<8;i++)cols.push(i*Math.PI/4+Math.PI/8);cols.sort((p,q)=>Math.sin(p+Math.PI/4)-Math.sin(q+Math.PI/4));
  for(const a of cols){const [x,y]=at(a),t=Math.sin(a+Math.PI/4)<0?H-24:H;kstDrum(x,y,4.6,ph,t-5,kstRnd(x,y,4.6,w));if(t===H)kstDrum(x,y,6.4,H-6,H,kstRnd(x,y,6.4,gold));}
  // low walls between the front pillars
  for(let i=0;i<8;i++){const a0=i*Math.PI/4+Math.PI/8,am=a0+Math.PI/8;if(Math.sin(am+Math.PI/4)<.1||Math.abs(am-Math.PI/2)<.3)continue;const A=[];for(let k=0;k<=4;k++)A.push(at(a0+.1+(Math.PI/4-.2)*k/4));bnFill([...A.map(([x,y])=>P(x,y,ph+13)),...A.slice().reverse().map(([x,y])=>P(x,y,ph))],w,BN.ink);bnLine(A.map(([x,y])=>P(x,y,ph+13)),BN.ink,4.6);bnLine(A.map(([x,y])=>P(x,y,ph+13)),KST.cap,2.8);}
  kstDrum(cx,cy,r+8,H,H+9,kstRnd(cx,cy,r+8,w));kstCone(cx,cy,r+13,H+8,40,rose);
  for(let i=0;i<7;i++){const a=-Math.PI/4+Math.PI*(i+.5)/7,p=P(cx+Math.cos(a)*(r+9),cy+Math.sin(a)*(r+9),H+4);for(let k=0;k<3;k++)tbDisc(p.x-4+k*4,p.y+(k===1?2:0),2.4,2.4,['#ff8fb4','#ffffff','#ffd45a'][k]);}}

/* ---- the city wall and its gate towers ---- */
function kstCity(b){const P=TB_P,c=ctx,X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,n=b.side==='n'||b.side==='s',L=n?X1-X0:Y1-Y0,tall=b.side==='n'||b.side==='w',f=(n?Y0:X0)+(tall?50:22),bk=(n?Y0:X0)+(tall?10:8),H=tall?74:20,S=n?tbF(X0,f):tbR(f,Y1),B=n?tbF(X0,bk):tbR(bk,Y1),col=n?KST.wall:KST.wallR,tw=(x,y,r,h)=>kstTower(x,y,r,h,{roof:KST.blue,rh:r*2.4+1,band:BN.gold});
  if(tall)kstWall(S,L,0,H,col,b.x*31+b.y*17+5,1);else{bnFill([S(0,0),S(L,0),S(L,H),S(0,H)],col);bnFill([S(0,0),S(L,0),S(L,6),S(0,6)],KST.foot);bnLine([S(0,0),S(L,0)],BN.ink,1.1);}bnFill([S(0,H),S(L,H),B(L,H),B(0,H)],'#d8cbb8');for(const Q of [S,B])bnLine([Q(0,H),Q(L,H)],BN.ink,1.2);
  if(tall){bnLine([S(0,H-10),S(L,H-10)],BN.gold,2.8);const p=new Path2D();for(let u=22;u<L-8;u+=44){const q=S(u,36);p.roundRect(q.x-2,q.y-13,4,13,2);}c.fillStyle='#4a4058';c.fill(p);const R=seeded(b.x*13+b.y*7+3);for(let u=30;u<L-20;u+=110+R()*70)tbIvy(S,u,0,H*(.4+R()*.4),b.x+b.y+u|0,12);kstCren(S,L,H,col);
    if(b.tower)tw(n?X0:X0+30,n?Y0+30:Y0,26,112);if(b.towerEnd)tw(n?X1-6:X0+30,n?Y0+30:Y1-6,30,124);if(b.side==='n'&&b.x===0)tw(X0+30,Y0+30,32,128);}
  else{const a=new Path2D(),t=new Path2D(),g=new Path2D();for(let u=0;u<=L;u+=TILE*4){const x=n?X0+u:X0+15,y=n?Y0+15:Y0+u,e=mshEl(x,y,7,28);kstDrumP(a,x,y,7,0,28);t.moveTo(e.x+e.rx,e.y);t.ellipse(e.x,e.y,e.rx,e.ry,0,0,7);g.moveTo(e.x+3.8,e.y-5);g.arc(e.x,e.y-5,3.8,0,7);}for(const [q,f] of [[a,KST.wall],[t,KST.cap],[g,BN.gold]]){c.fillStyle=f;c.fill(q);kstInk(q);}}}
function kstGate(b){const P=TB_P,x0=b.x*TILE+6,x1=(b.x+b.w)*TILE-6,y0=b.y*TILE+6,y1=(b.y+b.h)*TILE-6,H=104,L=x1-x0,D=y1-y0,F=tbF(x0,y1),R=tbR(x1,y1);kstWall(R,D,0,H,KST.wallR,151);kstWall(F,L,0,H,KST.wall,152);kstWin(R,D/2,5.4,62,72,{});for(const [S,l] of [[F,L],[R,D]])bnLine([S(0,H-7),S(l,H-7)],BN.gold,3.4);kstBanner(F,L/2,H-14,22,8.4,KST.red,1);kstHip(x0-4,y0-4,x1+4,y1+4,H,42,KST.blue);}
const KST_T={palace:kstPalace,smith:kstForge,shop:kstMarket,library:kstLib,stables:kstStables,awaken:kstAwaken,fuse:kstSigil,alchemy:kstLab,gemcut:kstGem,bandstand:kstBand,wall:kstCity,gatetower:kstGate};
{for(const k in KST_T)CAP_BLD[k]={...CAP_BLD[k],body:KST_T[k]};CAP_BLD.awaken.live=kstAwakenLive;CAP_BLD.library.signAt=b=>{const G=cbLibGeo(b);return[{name:b.name,x:G.xc/TILE,w:0,y:(G.byF+G.po.d+2)/TILE,h:0},60];};}
// where the front of the Hall of Awakening is painted, from its back corner (measured; see bldBox.t in js/archi.js)
bldBox.t['capital|awakenwall|7|5||0|0|0']=[-54,-145,101,98];
