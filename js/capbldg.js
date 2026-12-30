"use strict";
/* ================= Aurelmark's own buildings (v1.35.0) =================
   Like townbldg.js does for Hearthvale: pieces of the capital that have a design of their own. Bodies are drawn once into
   the building cache; moving parts (water, flames, banners) are drawn live on top. Uses townbldg.js's helpers. */
const cbRing=(cx,cy,r,h,a0=0,a1=Math.PI*2,n=36)=>{const out=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;out.push(TB_P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,h));}return out;};
// a round drum: the side facing the camera (from the right-most point round the front to the left-most) and the top
function cbCyl(cx,cy,r,h0,h1,side,top,line){poly([...cbRing(cx,cy,r,h1,-Math.PI/4,Math.PI*.75),...cbRing(cx,cy,r,h0,Math.PI*.75,-Math.PI/4)],side,line||TB_OL);
  if(top)poly(cbRing(cx,cy,r,h1),top,line||TB_OL);}

/* ---------------- the great fountain ---------------- */
// a wide round basin on a paved ring, a tiered column with two bowls, and a golden crown on top; the water is live
const cbFountGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE;return{cx:(X0+X1)/2,cy:(Y0+Y1)/2,R:56,mid:{r:26,h:44},top:{r:14,h:74}};};
function cbFount(b){const G=cbFountGeo(b),{cx,cy,R}=G,st='#e2dacb',stS='#bdb3a0',stT='#f0eadc',gold='#e8c25a';
  // the paving under it: a ring of pale flagstones with a darker border
  poly(cbRing(cx,cy,R+22,0),'#cfc7b6','#8a8272');
  {const Rn=seeded(b.x*7+b.y*3+1),ring=(r0,r1,n,off)=>{for(let k=0;k<n;k++){const a0=(k+off)*Math.PI*2/n,a1=(k+1+off)*Math.PI*2/n,q=[];
      for(let i=0;i<=4;i++){const a=a0+(a1-a0)*i/4;q.push(TB_P(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1));}for(let i=4;i>=0;i--){const a=a0+(a1-a0)*i/4;q.push(TB_P(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0));}
      {const d=Math.round((Rn()-.5)*22);poly(q,`rgb(${207+d},${199+d},${182+d})`,'rgba(106,98,82,.75)');}}};
    ring(R,R+11,24,0);ring(R+11,R+22,30,.5);
    for(let k=0;k<10;k++){const a=Rn()*Math.PI*2,r=R+2+Rn()*18,p=TB_P(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.fillStyle='rgba(90,130,60,.45)';ctx.beginPath();ctx.ellipse(p.x,p.y,1.8+Rn()*1.5,1+Rn()*.6,0,0,7);ctx.fill();}}
  // the basin: an outer wall of dressed blocks with a broad rim, water inside
  cbCyl(cx,cy,R,0,18,stS,stT);
  {const n=28;ctx.globalAlpha=.7;poly(cbRing(cx,cy,R,9,-Math.PI/4,Math.PI*.75,30),null,'#7a705e');
    for(let k=0;k<n;k++){const a=-Math.PI/4+k*Math.PI/n*1.0;for(const [h0,h1,o] of [[0,9,0],[9,18,.5]]){const aa=a+o*Math.PI/n;if(aa>Math.PI*.75)continue;tbSeg(TB_P(cx+Math.cos(aa)*R,cy+Math.sin(aa)*R,h0),TB_P(cx+Math.cos(aa)*R,cy+Math.sin(aa)*R,h1),'#7a705e',1);}}
    for(let k=0;k<24;k++){const a=k*Math.PI/12;tbSeg(TB_P(cx+Math.cos(a)*(R-7),cy+Math.sin(a)*(R-7),18),TB_P(cx+Math.cos(a)*R,cy+Math.sin(a)*R,18),'#9a907c',1);}ctx.globalAlpha=1;
    // moss along the foot of the wall
    const Rm=seeded(b.x+b.y*5+9);for(let k=0;k<9;k++){const a=-Math.PI/4+Rm()*Math.PI,p=TB_P(cx+Math.cos(a)*R,cy+Math.sin(a)*R,1);for(let j=0;j<4;j++){ctx.fillStyle=j%2?'rgba(60,105,45,.8)':'rgba(95,140,60,.75)';ctx.beginPath();ctx.arc(p.x+(j-1.5)*2.2,p.y-1-Rm()*4,1.3+Rm()*.8,0,7);ctx.fill();}ctx.beginPath();ctx.fill();}}
  // the water: deep in the middle, lighter at the edge, with lily pads and coins on the bottom
  {const w0=TB_P(cx,cy,18),g=ctx.createRadialGradient(w0.x,w0.y,4,w0.x,w0.y,(R-7)*1.1);g.addColorStop(0,'#2a5f8e');g.addColorStop(1,'#5a9cc8');poly(cbRing(cx,cy,R-7,18),g,'#6a6252');
    const Rl=seeded(b.x*11+b.y+3);for(let k=0;k<7;k++){const a=Rl()*Math.PI*2,r=G.mid.r+6+Rl()*(R-G.mid.r-18),p=TB_P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,18);ctx.fillStyle='#e8c25a';ctx.beginPath();ctx.ellipse(p.x,p.y,1.6,.9,0,0,7);ctx.fill();}
    for(const [a,r,fl] of [[2.1,R-16,1],[2.6,R-20,0],[.9,R-15,1],[3.9,R-17,0],[5.2,R-14,1]]){const p=TB_P(cx+Math.cos(a)*r,cy+Math.sin(a)*r,18);ctx.fillStyle='#4a8a3a';ctx.strokeStyle='#2e5a22';ctx.lineWidth=.8;
      ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.ellipse(p.x,p.y,6,3,0,.4,Math.PI*2-.1);ctx.closePath();ctx.fill();ctx.stroke();if(fl){ctx.fillStyle='#f4b8d0';ctx.beginPath();ctx.arc(p.x-1,p.y-1.5,1.8,0,7);ctx.fill();ctx.fillStyle='#ffe07a';ctx.beginPath();ctx.arc(p.x-1,p.y-1.5,.7,0,7);ctx.fill();}}}
  // carved panels round the front of the basin wall
  for(let k=0;k<6;k++){const a=-Math.PI/4+(k+.5)*Math.PI/6,p=TB_P(cx+Math.cos(a)*R,cy+Math.sin(a)*R,9);ctx.fillStyle='rgba(120,110,95,.55)';ctx.fillRect(p.x-4,p.y-4,8,8);}
  // the column, the middle bowl, the upper stem and the top bowl
  cbCyl(cx,cy,9,16,G.mid.h-6,st,null);for(const h of [22,28,34])poly(cbRing(cx,cy,9.5,h,-Math.PI/4,Math.PI*.75),null,'rgba(90,80,70,.7)');
  cbCyl(cx,cy,G.mid.r,G.mid.h-6,G.mid.h,stS,stT);poly(cbRing(cx,cy,G.mid.r-4,G.mid.h),'#4a8cba');
  cbCyl(cx,cy,6,G.mid.h,G.top.h-4,st,null);
  cbCyl(cx,cy,G.top.r,G.top.h-4,G.top.h,stS,stT);poly(cbRing(cx,cy,G.top.r-3,G.top.h),'#5a9cc8');
  // the crown of Aurelmark on top
  {const p=TB_P(cx,cy,G.top.h+4),c=ctx;c.fillStyle=gold;c.strokeStyle='#8a6a1a';c.lineWidth=1.2;
    c.beginPath();c.moveTo(p.x-9,p.y);c.lineTo(p.x-10,p.y-12);c.lineTo(p.x-5,p.y-6);c.lineTo(p.x,p.y-15);c.lineTo(p.x+5,p.y-6);c.lineTo(p.x+10,p.y-12);c.lineTo(p.x+9,p.y);c.closePath();c.fill();c.stroke();
    c.fillRect(p.x-9,p.y-1,18,4);c.strokeRect(p.x-9,p.y-1,18,4);c.fillStyle='#c8283a';c.beginPath();c.arc(p.x,p.y+1,1.6,0,7);c.fill();
    for(const dx of [-10,0,10]){c.fillStyle='#fff3c0';c.beginPath();c.arc(p.x+dx,p.y-(dx?12:15),1.6,0,7);c.fill();}}
}
function cbFountLive(b){const G=cbFountGeo(b),{cx,cy,R}=G,c=ctx,t=now;c.save();
  // ripples on the basin
  for(let k=0;k<3;k++){const ph=(t*.35+k/3)%1,r=G.mid.r+4+ph*(R-G.mid.r-12);c.globalAlpha=(1-ph)*.5;poly(cbRing(cx,cy,r,18,0,Math.PI*2,28),null,'#d8f0ff');}
  c.globalAlpha=1;
  // curtains of water from the top bowl into the middle one, and from the middle bowl into the basin
  c.lineCap='round';
  for(const [from,to,h0,h1,n,w] of [[G.top.r,G.mid.r-6,G.top.h,G.mid.h,8,1.6],[G.mid.r,R-16,G.mid.h,18,12,2]])
    for(let k=0;k<n;k++){const a=k*Math.PI*2/n+.2;if(Math.sin(a+Math.PI/4)<-.35)continue; // only the jets on the near side show
      const s=TB_P(cx+Math.cos(a)*from,cy+Math.sin(a)*from,h0),e=TB_P(cx+Math.cos(a)*to,cy+Math.sin(a)*to,h1),m={x:(s.x*.4+e.x*.6),y:Math.min(s.y,e.y)-6};
      c.strokeStyle='rgba(215,240,255,.75)';c.lineWidth=w;c.beginPath();c.moveTo(s.x,s.y);c.quadraticCurveTo(m.x,m.y,e.x,e.y);c.stroke();
      const ph=(t*1.6+k*.37)%1,q=1-ph;c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(q*q*s.x+2*q*ph*m.x+ph*ph*e.x,q*q*s.y+2*q*ph*m.y+ph*ph*e.y,1.4,0,7);c.fill();}
  // the jet out of the crown
  {const p=TB_P(cx,cy,G.top.h+20);for(let k=0;k<4;k++){const a=k*Math.PI/2+t*.6,dx=Math.cos(a)*10,dy=Math.sin(a)*4;c.strokeStyle='rgba(225,245,255,.8)';c.lineWidth=1.4;
    c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(p.x+dx*.6,p.y-10,p.x+dx,p.y+18+dy);c.stroke();}}
  // a glint on the crown now and then
  {const ph=(t*.5)%3;if(ph<.4){const p=TB_P(cx,cy,G.top.h+14);c.globalAlpha=1-ph/.4;c.strokeStyle='#fff8d0';c.lineWidth=1.4;c.beginPath();c.moveTo(p.x-6,p.y);c.lineTo(p.x+6,p.y);c.moveTo(p.x,p.y-6);c.lineTo(p.x,p.y+6);c.stroke();}}
  c.restore();}
const cbFountLights=b=>{const G=cbFountGeo(b);return tbLit([[G.cx,G.cy,G.top.h+10]]);};

/* ---------------- the Aurel Market ---------------- */
// a royal market hall: a pale stone arcade whose arches show the goods inside, crimson crown banners, a red hip roof with
// a gilded clock cupola and a pennant, striped stalls (fruit, cloth) on the forecourt and a gold-coin sign on a bracket
const cbMarketGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+8,bx1=X1-40,by0=Y0+6,byF=Y1-46;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc:(bx0+bx1)/2,yc:(by0+byF)/2,H1:50,H2:86,RH:44};};
// an arched opening on a face: straight sides up to hs, then a half-round head
function cbArch(S,u0,u1,h0,hs,fill,line){const r=(u1-u0)/2,pts=[S(u0,h0),S(u0,hs)];for(let i=1;i<12;i++){const a=Math.PI-i*Math.PI/12;pts.push(S(u0+r+Math.cos(a)*r,hs+Math.sin(a)*r*1.1));}
  pts.push(S(u1,hs),S(u1,h0));poly(pts,fill,line===undefined?TB_OL:line);}
// a market stall: four posts and a striped canopy sloping to the front
function cbStall(x0,y0,x1,y1,c1,c2,goods){const P=TB_P,c=ctx,hT=34,hF=26;
  tbBox(x0,y0,x1,y1,0,12,'#8a6040','#6a4628','#a87a50');goods(P,x0,y0,x1,y1);
  for(const [x,y] of [[x0,y1],[x1,y1],[x1,y0]])tbSeg(P(x,y,12),P(x,y,y===y1?hF:hT),'#5a3a1c',2);
  const n=6;for(let i=0;i<n;i++){const a=x0-4+(x1-x0+8)*i/n,z=x0-4+(x1-x0+8)*(i+1)/n;poly([P(a,y0-4,hT),P(z,y0-4,hT),P(z,y1+6,hF),P(a,y1+6,hF)],i%2?c2:c1,'rgba(40,20,10,.5)');}
  // the scalloped valance along the front
  for(let i=0;i<n;i++){const a=P(x0-4+(x1-x0+8)*(i+.5)/n,y1+6,hF);c.fillStyle=i%2?c2:c1;c.beginPath();c.arc(a.x,a.y,4.2,0,Math.PI);c.fill();}}
function cbMarketLive(b){const G=cbMarketGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // the sign swings a little on its bracket
  {const a=P(G.bx1,G.byF+20,G.H1+30),sw=Math.sin(t*1.4)*.12;c.translate(a.x,a.y);c.rotate(sw);
    tbSeg({x:-4,y:0},{x:-4,y:6},'#3a3632',1);tbSeg({x:4,y:0},{x:4,y:6},'#3a3632',1);
    c.fillStyle='#e8c25a';c.strokeStyle='#8a6a1a';c.lineWidth=1.6;c.beginPath();c.arc(0,17,11,0,7);c.fill();c.stroke();c.beginPath();c.arc(0,17,8,0,7);c.stroke();
    c.fillStyle='#8a6a1a';c.beginPath();c.moveTo(-5,20);c.lineTo(-6,13);c.lineTo(-2.5,16);c.lineTo(0,11);c.lineTo(2.5,16);c.lineTo(6,13);c.lineTo(5,20);c.closePath();c.fill();}
  c.restore();c.save();
  // the pennant on the cupola
  {const top=P(G.xc,G.yc,G.H2+G.RH-8+30+4),x=top.x,y=top.y-50,ph=t*4;c.fillStyle='#c8283a';c.strokeStyle='#5a1018';c.lineWidth=1;c.beginPath();c.moveTo(x,y);
    for(let i=1;i<=6;i++){const u=i/6;c.lineTo(x+u*26,y+4*u+Math.sin(ph-u*3)*3*u);}for(let i=6;i>=0;i--){const u=i/6;c.lineTo(x+u*26,y+12-4*u+Math.sin(ph-u*3)*3*u);}c.closePath();c.fill();c.stroke();}
  // the clock hands tell the game's hour
  {const k=P(G.xc,G.yc+15,G.H2+G.RH-8+15),h=typeof gameHour==='function'?gameHour():12,ah=(h%12)/12*Math.PI*2-Math.PI/2,am=(h%1)*Math.PI*2-Math.PI/2;
    tbSeg(k,{x:k.x+Math.cos(ah)*4.5,y:k.y+Math.sin(ah)*4.5},'#2a1a10',1.6);tbSeg(k,{x:k.x+Math.cos(am)*6.5,y:k.y+Math.sin(am)*6.5},'#2a1a10',1);}
  c.restore();}
const cbMarketLights=b=>{const G=cbMarketGeo(b),W=G.bx1-G.bx0,aw=(W-40)/4,out=[];for(let i=0;i<4;i++)out.push([G.bx0+20+i*aw+aw/2,G.byF,18]);
  for(let i=1;i<5;i++)out.push([G.bx0+12+i*aw,G.byF,G.H1+22]);out.push([G.xc,G.yc+15,G.H2+G.RH+7]);return tbLit(out);};

/* ---------------- the Gemcutter ---------------- */
// a jeweller's house of grey-violet stone with a round tower; over the tower's spire a great crystal floats and turns;
// a bay window of gems on velvet, a cutting wheel that spins and throws sparks, a split geode by the door, a gem sign
const cbGemGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+10,bx1=X0+140,by0=Y0+34,byF=Y1-42;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,H:74,RH:36,tw:{x:X1-50,y:Y0+52,r:28,h:118,rh:58},wheel:{x:X0+26,y:Y1-16},geode:{x:X1-26,y:Y1-30}};};
const CB_GEMS=['#e83a5a','#3a8ae8','#3ac88a','#b05ae8','#f0c040','#e8e8f8'];
// a cut gem seen from the side: a flat table, a crown and a pointed pavilion
function cbGem(x,y,s,col){const c=ctx;c.fillStyle=col;c.strokeStyle=shade(col,-50);c.lineWidth=Math.max(.8,s*.12);
  c.beginPath();c.moveTo(x-s*.5,y-s*.9);c.lineTo(x+s*.5,y-s*.9);c.lineTo(x+s,y-s*.5);c.lineTo(x,y+s*.6);c.lineTo(x-s,y-s*.5);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(x-s*.5,y-s*.9);c.lineTo(x,y-s*.9);c.lineTo(x-s*.2,y-s*.5);c.lineTo(x-s,y-s*.5);c.closePath();c.fill();
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.moveTo(x+s,y-s*.5);c.lineTo(x,y+s*.6);c.lineTo(x+s*.15,y-s*.5);c.closePath();c.fill();}
function cbGemcutLive(b){const G=cbGemGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // the great crystal over the spire: it bobs, turns and glows
  {const {x,y,h,rh}=G.tw,top=P(x,y,h+rh+30+Math.sin(t*1.6)*4),s=13,turn=Math.cos(t*.9),w=Math.max(.25,Math.abs(turn));
    const gl=c.createRadialGradient(top.x,top.y,2,top.x,top.y,34);gl.addColorStop(0,'rgba(200,150,255,.55)');gl.addColorStop(1,'rgba(200,150,255,0)');c.fillStyle=gl;c.beginPath();c.arc(top.x,top.y,34,0,7);c.fill();
    const L=s*w;c.fillStyle='#b070f0';c.strokeStyle='#4a1a7a';c.lineWidth=1.4;c.beginPath();c.moveTo(top.x,top.y-s*1.7);c.lineTo(top.x+L,top.y-s*.3);c.lineTo(top.x,top.y+s*1.5);c.lineTo(top.x-L,top.y-s*.3);c.closePath();c.fill();c.stroke();
    c.fillStyle=turn>0?'rgba(255,255,255,.5)':'rgba(60,20,110,.35)';c.beginPath();c.moveTo(top.x,top.y-s*1.7);c.lineTo(top.x-L,top.y-s*.3);c.lineTo(top.x,top.y-s*.1);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(top.x,top.y-s*.1);c.lineTo(top.x+L,top.y-s*.3);c.lineTo(top.x,top.y+s*1.5);c.closePath();c.fill();
    tbSeg({x:top.x-L,y:top.y-s*.3},{x:top.x+L,y:top.y-s*.3},'#4a1a7a',1);
    for(let k=0;k<4;k++){const a=t*1.2+k*Math.PI/2,px=top.x+Math.cos(a)*22,py=top.y+Math.sin(a)*8;c.globalAlpha=Math.sin(a)>0?1:.4;c.fillStyle='#f0e0ff';c.fillRect(px-1.2,py-1.2,2.4,2.4);}c.globalAlpha=1;}
  // the cutting wheel spins; now and then sparks fly off it
  {const {x,y}=G.wheel,p=P(x+2,y,34),sp=t*9;c.fillStyle='#8a8692';c.strokeStyle='#3a3632';c.lineWidth=1.4;c.beginPath();c.ellipse(p.x,p.y,10,10,0,0,7);c.fill();c.stroke();
    c.fillStyle='#b8b4c0';c.beginPath();c.ellipse(p.x,p.y,6,6,0,0,7);c.fill();
    for(let k=0;k<4;k++){const a=sp+k*Math.PI/2;tbSeg(p,{x:p.x+Math.cos(a)*9,y:p.y+Math.sin(a)*9},'#4a4652',1.2);}
    if((t%2.4)<1.2)for(let k=0;k<6;k++){const ph=((t*3+k/6)%1),a=-.4-k*.12;c.globalAlpha=1-ph;c.fillStyle=k%2?'#ffe08a':'#fff6d0';c.fillRect(p.x+10+Math.cos(a)*ph*24,p.y-2+Math.sin(a)*ph*14+ph*ph*14,2,2);}
    c.globalAlpha=1;}
  // gems in the window wink in turn
  {const x0=G.bx0+14,y1=G.byF+12,BF=tbF(x0,y1),i=Math.floor(t*1.3)%9,ph=(t*1.3)%1,p=BF(5+i*6.2,(i%2?20:14)+1);
    c.globalAlpha=Math.sin(ph*Math.PI);c.strokeStyle='#ffffff';c.lineWidth=1.2;c.beginPath();c.moveTo(p.x-5,p.y-3);c.lineTo(p.x+5,p.y-3);c.moveTo(p.x,p.y-8);c.lineTo(p.x,p.y+2);c.stroke();c.globalAlpha=1;}
  // the sign swings: a dark board with a blue gem
  {const a=P(G.bx1+4,G.byF+18,72),sw=Math.sin(t*1.2+1)*.1;c.translate(a.x,a.y);c.rotate(sw);
    tbSeg({x:-6,y:0},{x:-6,y:5},'#3a3632',1);tbSeg({x:6,y:0},{x:6,y:5},'#3a3632',1);c.fillStyle='#2e2440';c.strokeStyle='#c8b070';c.lineWidth=1.4;c.beginPath();c.roundRect(-11,5,22,20,3);c.fill();c.stroke();
    cbGem(0,17,6,'#4a9ae8');}
  c.restore();}
const cbGemcutLights=b=>{const G=cbGemGeo(b),W=G.bx1-G.bx0;return tbLit([[G.bx0+44,G.byF+12,20],[G.bx0+30,G.byF,55],[G.bx0+60,G.byF,55],[G.bx0+W-26,G.byF,55],[G.tw.x,G.tw.y+G.tw.r,81],[G.bx0+W-28,G.byF,14,1]]);};

/* ---------------- the Grand Library ---------------- */
// a scholars' hall of pale stone: a columned portico with steps and a pediment bearing an open book, tall arched windows
// lined with bookshelves, a balustraded roof with a green copper dome and lantern, a brass telescope on the roof,
// a lectern with an open book (its pages turn) and a globe on the forecourt, and glowing letters drifting from the lantern
const cbLibGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+10,bx1=X1-44,by0=Y0+18,byF=Y1-60;
  const W=bx1-bx0;return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W,xc:(bx0+bx1)/2,yc:(by0+byF)/2,H:72,po:{u0:W/2-52,u1:W/2+52,d:30,h:64},dome:{r:38,dh:24,h:44},
    tel:{x:bx1-28,y:by0+28},lect:{x:bx0+26,y:byF+34},globe:{x:bx0+58,y:byF+40}};};
function cbLibLive(b){const G=cbLibGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // the open book on the lectern: now and then a page turns
  {const p=P(G.lect.x,G.lect.y),y=p.y-31;c.fillStyle='#fffaf0';c.strokeStyle='#8a7a5a';c.lineWidth=1;
    c.beginPath();c.moveTo(p.x,y);c.lineTo(p.x-12,y+1);c.lineTo(p.x-11,y-6);c.lineTo(p.x,y-7);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(p.x,y);c.lineTo(p.x+12,y+1);c.lineTo(p.x+11,y-6);c.lineTo(p.x,y-7);c.closePath();c.fill();c.stroke();
    const ph=(t*.4)%1;if(ph<.25){const k=ph/.25,ex=p.x+Math.cos(k*Math.PI)*11,ey=y-3-Math.sin(k*Math.PI)*8;c.fillStyle='#f4ecd8';c.beginPath();c.moveTo(p.x,y);c.lineTo(ex,ey+3);c.lineTo(ex,ey-4);c.lineTo(p.x,y-7);c.closePath();c.fill();c.stroke();}}
  // glowing letters drift up from the lantern of the dome
  {const lt=P(G.xc,G.yc,G.H+G.dome.dh+4+G.dome.h),gl='ᚨᛒᛞΣΩ✶';c.font='700 10px serif';c.textAlign='center';
    for(let k=0;k<5;k++){const ph=(t*.18+k/5)%1;c.globalAlpha=Math.sin(ph*Math.PI)*.85;c.fillStyle=k%2?'#ffe6a0':'#bfe8ff';c.fillText(gl[k],lt.x+Math.sin(t*.8+k*1.7)*14*ph,lt.y-30-ph*60);}c.globalAlpha=1;}
  // a twinkle on the telescope's lens
  {const ph=(t*.6)%2.5;if(ph<.3){const a=P(G.tel.x,G.tel.y,G.H+12),lx=a.x+Math.cos(-.75)*26,ly=a.y+Math.sin(-.75)*26;c.globalAlpha=1-ph/.3;c.strokeStyle='#fffbe0';c.lineWidth=1.2;c.beginPath();c.moveTo(lx-5,ly);c.lineTo(lx+5,ly);c.moveTo(lx,ly-5);c.lineTo(lx,ly+5);c.stroke();}}
  c.restore();}
const cbLibLights=b=>{const G=cbLibGeo(b),D=G.byF-G.by0;return tbLit([...[34,62,G.W-62,G.W-34].map(u=>[G.bx0+u,G.byF,32]),[G.bx1,G.byF-D*.3,32],[G.bx1,G.byF-D*.7,32],[G.xc,G.byF+G.po.d,26,1],[G.xc,G.yc,G.H+G.dome.dh+G.dome.h+10]]);};

/* ---------------- the Forge Royal ---------------- */
// a great stone forge: a tall brick chimney breathing smoke, a wide arched furnace mouth glowing and flickering, a
// waterwheel turning in a millrace along the side, a rack of royal weapons with a crested shield, a golden anvil on a
// stone block, and a crowned-anvil sign
const cbForgeGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+8,bx1=X1-60,by0=Y0+12,byF=Y1-50;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W:bx1-bx0,D:byF-by0,H:66,RH:38,ch:{x0:bx0+18,y0:by0+14,s:24,h:150},
    wheel:{x:bx1+18,y:(by0+byF)/2+6,h:40,r:34},anvil:{x:bx0+(bx1-bx0)*.72,y:byF+30},rack:{x:bx0+6,y:byF+22}};};
function cbForgeLive(b){const G=cbForgeGeo(b),{bx0,bx1,by0,byF,W,D,ch,wheel}=G,P=TB_P,c=ctx,t=now;c.save();
  // the fire in the furnace mouth flickers
  {const F=tbF(bx0,byF),f=.75+Math.sin(t*9)*.12+Math.sin(t*23)*.08,base=F(W/2,0);
    const gr=c.createRadialGradient(base.x,base.y-10,2,base.x,base.y-14,38);gr.addColorStop(0,`rgba(255,240,170,${f})`);gr.addColorStop(.45,`rgba(255,140,40,${f*.85})`);gr.addColorStop(1,'rgba(120,30,10,0)');
    c.fillStyle=gr;c.beginPath();const pts=[];const r=32;pts.push(F(W/2-r,0),F(W/2-r,30));for(let i=1;i<12;i++){const a=Math.PI-i*Math.PI/12;pts.push(F(W/2+Math.cos(a)*r,30+Math.sin(a)*r*1.1));}pts.push(F(W/2+r,30),F(W/2+r,0));
    c.moveTo(pts[0].x,pts[0].y);for(const p of pts)c.lineTo(p.x,p.y);c.closePath();c.fill();
    for(let k=0;k<5;k++){const ph=(t*1.4+k*.2)%1,p=F(W/2-18+k*9,4+ph*30);c.globalAlpha=1-ph;c.fillStyle=k%2?'#ffd060':'#ff8a2a';c.beginPath();c.ellipse(p.x,p.y,3-ph*2,6-ph*4,0,0,7);c.fill();}c.globalAlpha=1;}
  // smoke rising from the chimney
  {const top=P(ch.x0+ch.s/2,ch.y0+ch.s/2,ch.h+7);for(let k=0;k<6;k++){const ph=(t*.22+k/6)%1;c.globalAlpha=(1-ph)*.45;c.fillStyle=k%2?'#8a8682':'#a8a4a0';
    c.beginPath();c.arc(top.x+ph*22+Math.sin(t+k)*4,top.y-ph*70,5+ph*12,0,7);c.fill();}c.globalAlpha=1;}
  // the water in the millrace runs, and the wheel turns in it
  {const x0=bx1+10,x1=bx1+26;c.strokeStyle='rgba(220,240,255,.6)';c.lineWidth=1.2;for(let k=0;k<6;k++){const ph=((t*.5+k/6)%1),y=by0-4+(byF+6-by0+4)*ph;tbSeg(P(x0,y,9),P(x0+6,y,9),'rgba(220,240,255,.6)',1.2);tbSeg(P(x1-6,y-12,9),P(x1,y-12,9),'rgba(220,240,255,.45)',1);}
    const {x,y,h,r}=wheel,rot=t*1.1,W2=(a,rr)=>P(x,y+Math.cos(a)*rr,h+Math.sin(a)*rr);
    // the axle bracket on the wall, the rim, the spokes and the paddles
    tbBox(bx1,y-4,x,y+4,h-4,h+4,'#5a3a1c','#4a3018','#6a4426');
    c.strokeStyle='#6a4426';c.lineWidth=3;c.beginPath();for(let i=0;i<=32;i++){const p=W2(i*Math.PI/16,r);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);}c.stroke();
    c.lineWidth=1.6;c.beginPath();for(let i=0;i<=32;i++){const p=W2(i*Math.PI/16,r-8);i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y);}c.stroke();
    for(let k=0;k<8;k++){const a=rot+k*Math.PI/4;tbSeg(W2(0,0),W2(a,r),'#5a3a1c',2);const p0=W2(a,r),p1=W2(a,r+8);poly([{x:p0.x-4,y:p0.y},{x:p0.x+4,y:p0.y},{x:p1.x+4,y:p1.y},{x:p1.x-4,y:p1.y}],'#7a5232','#3a2410');}
    const hub=W2(0,0);tbDisc(hub.x,hub.y,5,5,'#3a3632','#1a1612');
    // splashes where the paddles hit the water
    for(let k=0;k<4;k++){const ph=(t*1.6+k/4)%1,p=P(x,y-r*.5+k*10,10);c.globalAlpha=1-ph;c.fillStyle='#e8f6ff';c.beginPath();c.arc(p.x+(k-1.5)*3,p.y-ph*10,1.6,0,7);c.fill();}c.globalAlpha=1;}
  // the crowned-anvil sign swings
  {const a=P(bx1,byF+20,58),sw=Math.sin(t*1.3+2)*.1;c.translate(a.x,a.y);c.rotate(sw);tbSeg({x:-7,y:0},{x:-7,y:5},'#3a3632',1);tbSeg({x:7,y:0},{x:7,y:5},'#3a3632',1);
    c.fillStyle='#2a2420';c.strokeStyle='#e8c25a';c.lineWidth=1.6;c.beginPath();c.roundRect(-14,5,28,22,4);c.fill();c.stroke();
    c.fillStyle='#e8c25a';c.beginPath();c.moveTo(-9,17);c.lineTo(7,17);c.lineTo(10,19);c.lineTo(3,20);c.lineTo(4,24);c.lineTo(-4,24);c.lineTo(-3,20);c.lineTo(-9,19);c.closePath();c.fill();
    c.beginPath();c.moveTo(-5,14);c.lineTo(-6,8);c.lineTo(-2.5,11);c.lineTo(0,7);c.lineTo(2.5,11);c.lineTo(6,8);c.lineTo(5,14);c.closePath();c.fill();}
  c.restore();}
const cbForgeLights=b=>{const G=cbForgeGeo(b);return tbLit([[G.bx0+G.W/2,G.byF,26],[G.bx0+G.W/2-18,G.byF,14],[G.bx0+G.W/2+18,G.byF,14],[G.bx1,G.byF-G.D*.22,47],[G.bx1,G.byF-G.D*.78,47]]);};

/* ---------------- the Royal Palace ---------------- */
// white marble with gold, under blue slate: a tall keep at the back flying the colours of whoever holds Emberkeep,
// round corner towers with blue cones and pennants, a crenellated gatehouse with gold-studded doors, the royal crest
// and two long banners, broad steps and two burning braziers
const cbPalGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+30,bx1=X1-30,by0=Y0+52,byF=Y1-66,xc=(X0+X1)/2;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc,yc:(by0+byF)/2,W:bx1-bx0,D:byF-by0,H:84,RH:40,keep:{x0:xc-28,y0:Y0+8,x1:xc+28,y1:Y0+62,h:176},
    tw:[{x:bx0,y:byF,r:22,h:128},{x:bx1,y:byF,r:22,h:128},{x:bx1,y:by0,r:18,h:116}],gate:{x0:xc-42,x1:xc+42,y0:byF-8,y1:byF+16,h:112},br:[{x:xc-64,y:byF+46},{x:xc+64,y:byF+46}]};};
// (v2.3.806) round light on the drum, stones in rows, and rows of shingles on the cone
function cbRound(x,y,r,col){const a=TB_P(x-r,y+r,0).x,b=TB_P(x+r,y-r,0).x,g=ctx.createLinearGradient(a,0,b,0);g.addColorStop(0,shade(col,2));g.addColorStop(.3,shade(col,24));g.addColorStop(.62,shade(col,-14));g.addColorStop(1,shade(col,-52));return g;}
function cbPalaceLive(b){const G=cbPalGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // pennants on the corner towers
  for(const [i,tw] of G.tw.entries()){const top=P(tw.x,tw.y,tw.h+tw.r*2.4),x=top.x,y=top.y-16,ph=t*4+i;c.fillStyle=i===2?'#e8c25a':'#a8283a';c.strokeStyle='#3a1a10';c.lineWidth=.8;c.beginPath();c.moveTo(x,y);
    for(let k=1;k<=5;k++){const u=k/5;c.lineTo(x+u*16,y+2.5*u+Math.sin(ph-u*3)*2*u);}for(let k=5;k>=0;k--){const u=k/5;c.lineTo(x+u*16,y+7-2.5*u+Math.sin(ph-u*3)*2*u);}c.closePath();c.fill();c.stroke();}
  // the great flag on the keep: the colours of the guild that holds Emberkeep, else the Crown's blue and gold
  {const k=G.keep,top=P((k.x0+k.x1)/2,(k.y0+k.y1)/2,k.h+46),x=top.x,y=top.y,ph=t*3,col=typeof GW!=='undefined'&&GW.owner&&typeof keepColour==='function'?keepColour():'#2a4a8a';
    const pts=[];for(let i=0;i<=8;i++){const u=i/8;pts.push({x:x+u*34,y:y+Math.sin(ph-u*3.5)*3*u});}
    c.fillStyle=col;c.strokeStyle='#1a1a2a';c.lineWidth=1;c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(const p of pts)c.lineTo(p.x,p.y);for(let i=8;i>=0;i--)c.lineTo(pts[i].x,pts[i].y+20);c.closePath();c.fill();c.stroke();
    if(!(typeof GW!=='undefined'&&GW.owner)){const m=pts[4];c.fillStyle='#e8c25a';c.beginPath();c.moveTo(m.x-5,m.y+14);c.lineTo(m.x-6,m.y+6);c.lineTo(m.x-2.5,m.y+9);c.lineTo(m.x,m.y+4);c.lineTo(m.x+2.5,m.y+9);c.lineTo(m.x+6,m.y+6);c.lineTo(m.x+5,m.y+14);c.closePath();c.fill();}
    else if(typeof drawEmblem==='function')try{drawEmblem(c,GW.owner.emblem,pts[4].x,pts[4].y+10,14);}catch(e){}}
  // the braziers burn
  for(const [i,{x,y}] of G.br.entries()){const p=P(x,y,28);for(let k=0;k<5;k++){const ph=(t*1.8+k*.21+i*.37)%1;c.globalAlpha=1-ph;c.fillStyle=k%2?'#ffd060':'#ff7a2a';c.beginPath();c.ellipse(p.x+Math.sin(t*5+k)*3*(1-ph),p.y-2-ph*18,4.5-ph*3,7-ph*4,0,0,7);c.fill();}
    c.globalAlpha=.35;const g=c.createRadialGradient(p.x,p.y-6,1,p.x,p.y-6,20);g.addColorStop(0,'rgba(255,200,90,.8)');g.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y-6,20,0,7);c.fill();c.globalAlpha=1;}
  c.restore();}
const cbPalaceLights=b=>{const G=cbPalGeo(b),out=[];for(const u of [38,62,G.W-62,G.W-38])for(const h of [23,58])out.push([G.bx0+u,G.byF,h]);
  for(const u of [.32,.68])out.push([G.bx1,G.byF-G.D*u,58]);for(const t of G.tw.slice(0,2))out.push([t.x,t.y+t.r,82]);out.push([G.xc,G.gate.y1,20,1]);for(const r of G.br)out.push([r.x,r.y,34]);return tbLit(out);};

/* ---------------- the city wall (v1.37.1) ---------------- */
// far sides (north, west): a tall wall of pale dressed stone with a walk and merlons along the city side, arrow slits,
// round watchtowers with blue cones and pennants. Near sides (south, east): a knee-high parapet with gold-capped posts.
// Each 8-tile section is drawn once into a picture and reused; only the pennants move (v1.60.5).
const CB_WALL={stone:'#e4dccb',stoneR:'#c4baa6',top:'#d2c9b6',gold:'#e8c25a',roof:'#4270bd'};
function cbOnScreen(b,up){const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,ps=[proj(X0,Y0),proj(X1,Y0),proj(X1,Y1),proj(X0,Y1)];
  const x0=Math.min(...ps.map(p=>p.x)),x1=Math.max(...ps.map(p=>p.x)),y0=Math.min(...ps.map(p=>p.y))-(up||0),y1=Math.max(...ps.map(p=>p.y));
  return x1>camX-60&&x0<camX+VW+60&&y1>camY-60&&y0<camY+VH+60;}
// (v1.60.5) the pennants are the only moving part: the stone is cached per section like any building (see CAP_BLD.wall)
function cbWallPennants(b){
  // pennants on the watchtowers
  const t=now,c=ctx,pen=(x,y,h,i)=>{const top=TB_P(x,y,h),px=top.x,py=top.y-16,ph=t*4+i;c.fillStyle='#a8283a';c.strokeStyle='#3a1a10';c.lineWidth=.8;c.beginPath();c.moveTo(px,py);
    for(let k=1;k<=5;k++){const u=k/5;c.lineTo(px+u*15,py+2.4*u+Math.sin(ph-u*3)*2*u);}for(let k=5;k>=0;k--){const u=k/5;c.lineTo(px+u*15,py+7-2.4*u+Math.sin(ph-u*3)*2*u);}c.closePath();c.fill();c.stroke();};
  const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,n=b.side==='n';
  if(b.tower)pen(n?X0:X0+30,n?Y0+30:Y0,112+26*2.4,b.x+b.y);if(b.towerEnd)pen(n?X1-6:X0+30,n?Y0+30:Y1-6,124+30*2.4,b.x+b.y+1);if(n&&b.x===0)pen(X0+30,Y0+30,128+32*2.4,0);}
// the east gate: two square towers either side of the road, blue pyramid roofs, a long banner and a torch each
function cbGateLive(b){const P=TB_P,c=ctx,t=now,X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE;
  // a torch on the road side
  const p=P(X0+18,b.up?Y1:Y0+10,58);tbSeg({x:p.x,y:p.y+10},p,'#5a3a1c',2.4);
  for(let k=0;k<4;k++){const ph=(t*2+k*.25)%1;c.globalAlpha=1-ph;c.fillStyle=k%2?'#ffd060':'#ff7a2a';c.beginPath();c.ellipse(p.x+Math.sin(t*6+k)*2*(1-ph),p.y-2-ph*12,3.5-ph*2,5.5-ph*3,0,0,7);c.fill();}c.globalAlpha=1;}

/* ---------------- the Royal Stables & Kennels ---------------- */
// a long stable of stone below and timber above under blue slate: three half-doors with a Meadow Hopper and a Grey
// Lupe looking out (ears twitch, heads nod), a hay loft, a cupola with a turning weathervane; a paddock fence with a
// saddle on the rail, a trough and hay bales; a kennel with a bowl on the side; a horseshoe-and-paw sign
const cbStbGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+8,bx1=X1-62,by0=Y0+18,byF=Y1-50;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W:bx1-bx0,D:byF-by0,H:60,RH:36,stall:[30,74,118],ken:{x0:bx1+12,y0:by0+30,x1:bx1+46,y1:by0+64}};};
function cbStablesLive(b){const G=cbStbGeo(b),P=TB_P,c=ctx,t=now,F=tbF(G.bx0,G.byF);c.save();
  // a Meadow Hopper and a Grey Lupe look out over their half-doors
  {const nod=Math.sin(t*1.6)*1.5,tw=Math.sin(t*3)>0.85?-.35:0,p=F(G.stall[0],30);const y=p.y+nod;
    c.fillStyle='#d8b48a';c.strokeStyle='#5a3a1c';c.lineWidth=1.2;
    c.save();c.translate(p.x-4,y-8);c.rotate(-.25+tw);c.beginPath();c.ellipse(0,-9,3.2,10,0,0,7);c.fill();c.stroke();c.fillStyle='#f0c8c0';c.beginPath();c.ellipse(0,-9,1.4,7,0,0,7);c.fill();c.restore();
    c.save();c.translate(p.x+5,y-8);c.rotate(.25);c.fillStyle='#d8b48a';c.beginPath();c.ellipse(0,-9,3.2,10,0,0,7);c.fill();c.stroke();c.fillStyle='#f0c8c0';c.beginPath();c.ellipse(0,-9,1.4,7,0,0,7);c.fill();c.restore();
    c.fillStyle='#d8b48a';c.beginPath();c.ellipse(p.x,y,10,8,0,0,7);c.fill();c.stroke();c.fillStyle='#2a1a10';c.beginPath();c.arc(p.x-4,y-1,1.4,0,7);c.arc(p.x+4,y-1,1.4,0,7);c.fill();
    c.fillStyle='#e88a9a';c.beginPath();c.arc(p.x,y+3,1.4,0,7);c.fill();}
  {const nod=Math.sin(t*1.3+1)*1.5,p=F(G.stall[1],30),y=p.y+nod,tw=Math.sin(t*2.6+2)>0.85?.3:0;c.fillStyle='#8a909c';c.strokeStyle='#2a2a32';c.lineWidth=1.2;
    for(const [dx,r] of [[-6,-.3-tw],[6,.3]]){c.save();c.translate(p.x+dx,y-7);c.rotate(r);c.beginPath();c.moveTo(-4,0);c.lineTo(0,-10);c.lineTo(4,0);c.closePath();c.fill();c.stroke();c.restore();}
    c.beginPath();c.ellipse(p.x,y,10,8,0,0,7);c.fill();c.stroke();c.fillStyle='#b8bcc6';c.beginPath();c.moveTo(p.x-4,y+1);c.lineTo(p.x+4,y+1);c.lineTo(p.x,y+8);c.closePath();c.fill();
    c.fillStyle='#2a2a32';c.beginPath();c.arc(p.x,y+7,1.6,0,7);c.fill();c.fillStyle='#f0c040';c.beginPath();c.arc(p.x-4,y-2,1.4,0,7);c.arc(p.x+4,y-2,1.4,0,7);c.fill();}
  // the weathervane turns slowly
  {const yc=(G.by0+G.byF)/2,cx=G.bx0+G.W*.5,ap=P(cx,yc,G.H+G.RH+26),a=Math.sin(t*.4)*1.2,L=11;c.strokeStyle='#3a3632';c.lineWidth=1.6;
    c.beginPath();c.moveTo(ap.x-Math.cos(a)*L,ap.y-14-Math.sin(a)*3);c.lineTo(ap.x+Math.cos(a)*L,ap.y-14+Math.sin(a)*3);c.stroke();
    const hx=ap.x+Math.cos(a)*L,hy=ap.y-14+Math.sin(a)*3;c.fillStyle='#3a3632';c.beginPath();c.moveTo(hx,hy-3);c.lineTo(hx+Math.cos(a)*5,hy);c.lineTo(hx,hy+3);c.closePath();c.fill();}
  // the sign swings: a horseshoe and a paw
  {const a=P(G.bx1,G.byF+18,54),sw=Math.sin(t*1.2+3)*.1;c.translate(a.x,a.y);c.rotate(sw);tbSeg({x:-7,y:0},{x:-7,y:5},'#3a3632',1);tbSeg({x:7,y:0},{x:7,y:5},'#3a3632',1);
    c.fillStyle='#2a4a8a';c.strokeStyle='#e8c25a';c.lineWidth=1.4;c.beginPath();c.roundRect(-15,5,30,20,4);c.fill();c.stroke();
    c.strokeStyle='#e8c25a';c.lineWidth=2.4;c.beginPath();c.arc(-6,15,5,Math.PI*.15,Math.PI*.85,true);c.stroke();
    c.fillStyle='#e8c25a';c.beginPath();c.arc(7,17,3,0,7);c.fill();for(const [dx,dy] of [[-3,-4],[0,-6],[3,-6],[6,-4]]){c.beginPath();c.arc(4+dx,17+dy,1.3,0,7);c.fill();}}
  c.restore();}
const cbStablesLights=b=>{const G=cbStbGeo(b);return tbLit([...G.stall.map(u=>[G.bx0+u,G.byF,36]),[G.bx1,(G.by0+G.byF)/2,40]]);};

/* ---------------- the Hall of Awakening (v1.37.4) ---------------- */
// an open round temple on a stepped platform: white columns in a ring, a violet glass dome with gold ribs and a star;
// inside, a rune circle turns on the floor, a column of light rises and a crystal floats and spins; violet braziers
const cbAwGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE;return{X0,Y0,X1,Y1,cx:(X0+X1)/2-6,cy:(Y0+Y1)/2-4,R:66,cr:52,ch:112,n:8,br:[{x:X0+18,y:Y1-12},{x:X1+12,y:Y1-12}]};};
const cbAwFront=(G,i)=>Math.sin(i*Math.PI*2/G.n+Math.PI/8+Math.PI/4)>-.05;
const cbAwakenLights=b=>{const G=cbAwGeo(b);return tbLit([[G.cx,G.cy,46],...G.br.map(r=>[r.x,r.y,32])]);};

/* ---------------- the Sigil Forge (v1.38.3) ---------------- */
// an arcane workshop of dark stone under a teal roof: a round window with a glowing star sigil, racks of sigil moulds,
// a chimney throwing coloured sparks; out front a crucible bubbles over blue fire with three sigils floating over
// pedestals around it, each sending its light into the pot (three in, one out)
const cbSfGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+66,bx1=X1-34,by0=Y0+12,byF=Y1-60;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W:bx1-bx0,D:byF-by0,H:70,RH:36,pot:{x:X0+36,y:Y1-42},tw:{x:X1-22,y:Y0+40,r:20,h:142}};};
const CB_SIGC=['#ff7a5a','#5ab0ff','#7ae07a'];
function cbSigil(x,y,r,col){const c=ctx;c.fillStyle='#2a2440';c.strokeStyle=col;c.lineWidth=1.6;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
  c.fillStyle=col;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?r*.35:r*.75;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();}
// v1.38.5 the forge made grander: an arcane tower with sigils orbiting its top, buttresses and a glowing rune band,
// a tall gold-framed door with pulsing runes, two sigil banners, the crucible on a stepped dais inside a rune circle,
// three obelisk pedestals, and a copper pipe carrying light from the workshop to the crucible
function cbSfPipe(G){const a=TB_P(G.bx0,G.byF-6,40),m=TB_P((G.bx0+G.pot.x)/2,(G.byF+G.pot.y)/2,58),z=TB_P(G.pot.x+8,G.pot.y,36);return t=>({x:(1-t)*(1-t)*a.x+2*(1-t)*t*m.x+t*t*z.x,y:(1-t)*(1-t)*a.y+2*(1-t)*t*m.y+t*t*z.y});}
function cbSigilForgeLive(b){const G=cbSfGeo(b),{pot,tw,bx0,byF,W}=G,P=TB_P,c=ctx,t=now;c.save();
  // the rune circle pulses and its runes turn
  {c.globalAlpha=.35+Math.sin(t*2)*.2;poly(cbRing(pot.x,pot.y,36,0),null,'#a8fff0');
    c.font='bold 8px serif';c.textAlign='center';c.fillStyle='#a8fff0';c.globalAlpha=.7;const gl='ᚨᛒᛞᛖᚠᛟ';for(let k=0;k<6;k++){const a=t*.4+k*Math.PI/3,p=P(pot.x+Math.cos(a)*32,pot.y+Math.sin(a)*32,0);c.fillText(gl[k],p.x,p.y+3);}c.globalAlpha=1;}
  // blue fire, the crucible with a gold rim, its bubbling top
  {const {x,y}=pot,f=P(x,y,8);for(let k=0;k<5;k++){const ph=(t*2.2+k*.2)%1;c.globalAlpha=1-ph;c.fillStyle=k%2?'#8ad0ff':'#3a7aff';c.beginPath();c.ellipse(f.x-10+k*5,f.y-ph*10,3.4-ph*2,5.5-ph*3,0,0,7);c.fill();}c.globalAlpha=1;
    cbCyl(x,y,16,12,34,'#3a3448',null,'#1a1626');cbCyl(x,y,18,32,36,'#e8c25a',null,'#8a6a1a');const top=P(x,y,36),pulse=.6+Math.sin(t*3)*.2;
    c.fillStyle=`rgba(200,150,255,${pulse})`;c.beginPath();c.ellipse(top.x,top.y,15*1.1,15*.55,0,0,7);c.fill();
    for(let k=0;k<3;k++){const ph=(t*1.2+k/3)%1;c.globalAlpha=1-ph;c.fillStyle='#f0e0ff';c.beginPath();c.arc(top.x-6+k*6,top.y-2-ph*10,1.6+ph*1.5,0,7);c.fill();}c.globalAlpha=1;
    // three sigils float over the obelisks and send their light into the pot
    for(let k=0;k<3;k++){const a=-Math.PI/2+k*Math.PI*2/3+Math.PI/6,px=x+Math.cos(a)*32,py=y+Math.sin(a)*24,s=P(px,py,36+Math.sin(t*2+k*2)*3);
      const ph=(t*.8+k/3)%1;c.strokeStyle=CB_SIGC[k];c.globalAlpha=.35+Math.sin(t*3+k)*.2;c.lineWidth=2;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(top.x,top.y);c.stroke();
      c.globalAlpha=1;const q={x:s.x+(top.x-s.x)*ph,y:s.y+(top.y-s.y)*ph};c.fillStyle=CB_SIGC[k];c.beginPath();c.arc(q.x,q.y,1.8,0,7);c.fill();
      c.save();c.translate(s.x,s.y);c.scale(Math.cos(t*1.4+k),1);cbSigil(0,0,7,CB_SIGC[k]);c.restore();}}
  // light running down the copper pipe
  {const at=cbSfPipe(G);c.fillStyle='#a8fff0';for(let k=0;k<3;k++){const q=at((t*.7+k/3)%1);c.beginPath();c.arc(q.x,q.y-1.5,2,0,7);c.fill();}}
  // the runes round the door pulse
  {const F=tbF(bx0,byF),u=W*.5,pts=[];for(let i=0;i<=12;i++){const a=Math.PI-i*Math.PI/12;pts.push(F(u+Math.cos(a)*18,34+Math.sin(a)*18*1.1));}
    c.globalAlpha=.4+Math.sin(t*2.4)*.35;c.strokeStyle='#a8fff0';c.lineWidth=2;c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(const p of pts)c.lineTo(p.x,p.y);c.stroke();c.globalAlpha=1;}
  // sigils orbit the top of the tower (only the ones on the near side show)
  {const {x,y,r,h}=tw;for(let k=0;k<5;k++){const a=t*.6+k*Math.PI*2/5;if(Math.sin(a+Math.PI/4)<-.2)continue;const p=P(x+Math.cos(a)*(r+16),y+Math.sin(a)*(r+16),h+18+Math.sin(t*2+k)*3);
    c.save();c.translate(p.x,p.y);c.scale(.8,.8);cbSigil(0,0,6,CB_SIGC[k%3]);c.restore();}}
  c.restore();}
const cbSigilForgeLights=b=>{const G=cbSfGeo(b);return tbLit([[G.bx0+G.W*.5,G.byF,46],[G.pot.x,G.pot.y,30],[G.bx0+G.W*.5,G.byF,14,1]]);};

/* ---------------- the Alchemist's Laboratory (v1.40.1) ---------------- */
// a stone workshop under a green copper roof with shelves of coloured bottles in its windows; a round glass greenhouse
// dome full of herbs on its left; out front a giant glass flask bubbling over a burner, joined by a coiled copper still
// to a dripping receiving jar; a chimney puffing coloured smoke; a mortar and herb baskets by the door
const cbLabGeo=b=>{const X0=b.x*TILE,Y0=b.y*TILE,X1=(b.x+b.w)*TILE,Y1=(b.y+b.h)*TILE,bx0=X0+60,bx1=X1-12,by0=Y0+14,byF=Y1-60;
  return{X0,Y0,X1,Y1,bx0,bx1,by0,byF,W:bx1-bx0,D:byF-by0,H:62,RH:32,dome:{x:X0+28,y:Y0+44,r:31},flask:{x:X0+40,y:Y1-30},jar:{x:X0+88,y:Y1-22},ch:{x:bx1-22,y:by0+16}};};
const CB_POT=['#e85a5a','#5ab0ff','#7ae07a','#c890ff','#f0c040','#ff9a4a'];
function cbLabLive(b){const G=cbLabGeo(b),P=TB_P,c=ctx,t=now;c.save();
  // the burner's flame and the giant flask bubbling green
  {const f=G.flask,fl=P(f.x,f.y,10);for(let k=0;k<4;k++){const ph=(t*2.4+k*.25)%1;c.globalAlpha=1-ph;c.fillStyle=k%2?'#8ad0ff':'#3a7aff';c.beginPath();c.ellipse(fl.x-4+k*3,fl.y-ph*8,2.4-ph*1.4,4-ph*2.4,0,0,7);c.fill();}c.globalAlpha=1;
    const p=P(f.x,f.y,16),R=15;c.fillStyle='rgba(200,240,255,.55)';c.strokeStyle=TB_OL;c.lineWidth=1.4;c.beginPath();c.arc(p.x,p.y-R,R,0,7);c.fill();c.stroke();
    c.save();c.beginPath();c.arc(p.x,p.y-R,R-1.5,0,7);c.clip();const lv=p.y-R+2+Math.sin(t*2)*1.5;c.fillStyle='#5ad07a';c.fillRect(p.x-R,lv,R*2,R*2);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(p.x-R,lv,R*2,2);c.restore();
    c.fillStyle='rgba(200,240,255,.55)';c.beginPath();c.roundRect(p.x-4,p.y-R*2-14,8,16,2);c.fill();c.stroke();
    c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(p.x-6,p.y-R-5,2.5,5,-.4,0,7);c.fill();
    for(let k=0;k<5;k++){const ph=(t*.9+k/5)%1;c.globalAlpha=1-ph;c.fillStyle='#c8ffd8';c.beginPath();c.arc(p.x-7+k*3.5,p.y-R+6-ph*(R+4),1.2+ph,0,7);c.fill();}c.globalAlpha=1;
    // a drop runs down the coil into the jar now and then
    const ph=(t*.6)%1,jp=P(G.jar.x,G.jar.y,26);if(ph<.5){c.globalAlpha=1-ph*2;c.fillStyle='#c890ff';c.beginPath();c.arc(jp.x,jp.y-2+ph*14,1.6,0,7);c.fill();c.globalAlpha=1;}}
  // coloured smoke from the chimney
  {const top=P(G.ch.x,G.ch.y,G.H+G.RH+31);for(let k=0;k<6;k++){const ph=(t*.25+k/6)%1;c.globalAlpha=(1-ph)*.5;c.fillStyle=CB_POT[k%6];c.beginPath();c.arc(top.x+ph*18+Math.sin(t+k)*3,top.y-ph*60,4+ph*10,0,7);c.fill();}c.globalAlpha=1;}
  // the herbs in the dome sway
  {const {x,y,r}=G.dome;for(let k=0;k<3;k++){const p=P(x-8+k*8,y+4,14);c.strokeStyle='#3a8a3a';c.lineWidth=1.4;c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(p.x+Math.sin(t*1.5+k)*3,p.y-8,p.x+Math.sin(t*1.5+k)*4,p.y-14);c.stroke();}}
  c.restore();}
const cbLabLights=b=>{const G=cbLabGeo(b);return tbLit([[G.bx0+22,G.byF,36],[G.bx0+G.W-22,G.byF,36],[G.bx1,(G.by0+G.byF)/2,36],[G.flask.x,G.flask.y,30],[G.dome.x,G.dome.y,20],[G.bx0+G.W*.5,G.byF,14,1]]);};

const CAP_BLD={fountain:{body:cbFount,live:cbFountLive,lights:cbFountLights},
  gemcut:{live:cbGemcutLive,signAt:b=>{const G=cbGemGeo(b);return[{name:b.name,x:(G.bx0+44)/TILE,w:0,y:(G.byF+12)/TILE,h:0},40];},lights:cbGemcutLights},
  library:{live:cbLibLive,signAt:b=>{const G=cbLibGeo(b);return[{name:b.name,x:G.xc/TILE,w:0,y:(G.byF+G.po.d+2)/TILE,h:0},G.po.h+9];},lights:cbLibLights},
  smith:{live:cbForgeLive,signAt:b=>{const G=cbForgeGeo(b);return[{name:b.name,x:(G.bx0+G.W/2)/TILE,w:0,y:G.byF/TILE,h:0},G.H-4];},lights:cbForgeLights},
  palace:{live:cbPalaceLive,signAt:b=>{const G=cbPalGeo(b);return[{name:b.name,x:G.xc/TILE,w:0,y:G.gate.y1/TILE,h:0},58];},lights:cbPalaceLights},
  wall:{live:cbWallPennants,lights:()=>[]}, // (v1.60.5) each 8-tile section drawn once and reused (it was redrawn every frame: a third of a Hearthvale frame)
  gatetower:{live:cbGateLive,lights:b=>tbLit([[b.x*TILE+18,b.up?(b.y+b.h)*TILE:b.y*TILE+10,58]])},
  stables:{live:cbStablesLive,signAt:b=>{const G=cbStbGeo(b);return[{name:b.name,x:(G.bx0+G.stall[1]+10)/TILE,w:0,y:G.byF/TILE,h:0},G.H+20];},lights:cbStablesLights},
  awaken:{signAt:b=>{const G=cbAwGeo(b);return[{name:b.name,x:G.cx/TILE,w:0,y:(G.cy+G.cr+9)/TILE,h:0},G.ch+4];},lights:cbAwakenLights},
  fuse:{live:cbSigilForgeLive,signAt:b=>{const G=cbSfGeo(b);return[{name:b.name,x:(G.bx0+G.W*.5)/TILE,w:0,y:G.byF/TILE,h:0},G.H+2];},lights:cbSigilForgeLights},
  alchemy:{live:cbLabLive,signAt:b=>{const G=cbLabGeo(b);return[{name:b.name,x:(G.bx0+G.W*.5)/TILE,w:0,y:G.byF/TILE,h:0},G.H-22];},lights:cbLabLights},
  shop:{live:cbMarketLive,signAt:b=>{const G=cbMarketGeo(b);return[{name:b.name,x:G.xc/TILE,w:0,y:G.byF/TILE,h:0},G.H1+20];},lights:cbMarketLights}};
// take over the drawing of the capital's pieces that have a design of their own
{const _prev=drawBuilding;
  drawBuilding=function(b){const T=typeof zoneId!=='undefined'&&(zoneId==='capital'||b.kind==='wall'||b.kind==='gatetower')&&CAP_BLD[b.kind||(b.npc&&b.npc.role)];if(!T)return _prev.apply(this,arguments);
    if(T.lights&&!b._cbl){b._nl=T.lights(b);b._cbl=1;}
    if(T.draw){T.draw(b);return;} // drawn straight to the screen, not cached (the long city wall)
    if(!bldCacheBlit(b,()=>T.body(b)))T.body(b);
    if(T.live)try{T.live(b);}catch(e){}
    if(b.name)try{const sa=T.signAt?T.signAt(b):[b,T.sign||54];drawSign(sa[0],sa[1]);}catch(e){}};}
// v1.40.7 a building that is off screen is not drawn at all (its cached picture and its animations cost time every
// frame in the busy cities); the margin above leaves room for tall towers, flags and smoke
{const _dbOn=drawBuilding;drawBuilding=function(b){if(b&&typeof cbOnScreen==='function'&&!cbOnScreen(b,320))return;return _dbOn.apply(this,arguments);};}
