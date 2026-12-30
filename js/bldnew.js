"use strict";
/* ================= Hearthvale, the mushroom village (v2.3.808, the owner picked it out of seven styles) =================
   Every building in Hearthvale is a mushroom house now, each trade with a cap, colour and shape of its own, so a shop is known
   from across the square. Same places, same footprints, about the same heights; the things that stood round a trade (the
   anvil, the horse, the waystone, the quest board...) are still there. Each body is painted once into the building's picture.
     mshCap   a mushroom cap (shape, colour, spots or stripes)      mshHut  a stalk with its foot, and the cap to put on after
     mshOn    the face of a round stalk, for doors and windows      MSH     which building is drawn how
   The designs before are in git (v2.3.807: js/townbldg.js, js/hearthvale2.js, js/spiretower.js). */
const BN={cream:'#fdf3dc',creamR:'#e6d4b2',beam:'#8a5a3a',beamD:'#6b432b',stone:'#d9cfbf',stoneR:'#b7ab9b',edge:'#fff1cf',edgeD:'#c9a26a',gold:'#f0c95a',ink:'#5a3f34'};
const bnHex=(q,k)=>'#'+shade(q,k).match(/\d+/g).map(v=>(+v).toString(16).padStart(2,'0')).join(''); // a shaded colour that can be shaded again
function bnFill(pts,fill,line,w){const c=ctx;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(line){c.strokeStyle=line;c.lineWidth=w||1.1;c.lineJoin='round';c.stroke();}}
function bnLine(pts,col,w){const c=ctx;c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.lineCap='butt';}
// light over an outline, from a to b (screen points)
function bnGlow(pts,a,b,stops){const g=ctx.createLinearGradient(a.x,a.y,b.x,b.y);for(const [t,q] of stops)g.addColorStop(t,q);bnFill(pts,g);}
// the way across a slope whose ridge runs from r0 to r1, down to the eave point e: so bands of light stay level with the ridge
function bnAcross(r0,r1,e){const dx=r1.x-r0.x,dy=r1.y-r0.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,k=(e.x-r0.x)*nx+(e.y-r0.y)*ny;return[r0,{x:r0.x+nx*k,y:r0.y+ny*k}];}
// an arched window on a face: frame, warm glass, glazing bars, a sill; o.fl a flower box, o.sh shutters in that colour
function bnWin(S,u,w,h0,h1,o={}){const c=ctx,arch=(p,top)=>{const pts=[S(u-w-p,h0-p),S(u-w-p,h1)];for(let i=1;i<9;i++){const a=Math.PI-i*Math.PI/9;pts.push(S(u+Math.cos(a)*(w+p),h1+Math.sin(a)*(w*.85+p)));}pts.push(S(u+w+p,h1),S(u+w+p,h0-p));return pts;};
  if(o.sh)for(const d of [-1,1]){const a=u+d*(w+2),b=u+d*(w*2+1);tbQuad(S,Math.min(a,b),h0,Math.max(a,b),h1+3,o.sh);for(let k=h0+4;k<h1;k+=4)bnLine([S(Math.min(a,b)+1.5,k),S(Math.max(a,b)-1.5,k)],shade(o.sh,-28),.9);}
  bnFill(arch(2.4),o.frame||BN.edge,BN.ink);const a=S(u,h1+w),b=S(u,h0),g=c.createLinearGradient(a.x,a.y,b.x,b.y);if(o.cool){g.addColorStop(0,'#7fb6e2');g.addColorStop(1,'#d4eefa');}else{g.addColorStop(0,'#e89a48');g.addColorStop(.55,'#ffd27a');g.addColorStop(1,'#fff0b4');}bnFill(arch(0),g,'rgba(90,50,30,.7)',.9);
  bnLine([S(u,h0),S(u,h1+w*.85)],o.frame||BN.edge,1.6);bnLine([S(u-w,(h0+h1)/2+1),S(u+w,(h0+h1)/2+1)],o.frame||BN.edge,1.4);
  bnLine([S(u-w*.55,h1),S(u-w*.15,h0+3)],'rgba(255,255,255,.4)',1.6);
  if(o.fl)bnFlowers(S,u-w-3,u+w+3,h0-2,o.fl);else tbQuad(S,u-w-3.5,h0-5,u+w+3.5,h0-2.4,o.frame||BN.edge);}
function bnFlowers(S,u0,u1,h,seed){const R=seeded(seed*7+3),c=ctx,g=[new Path2D(),new Path2D(),new Path2D(),new Path2D()],F=['#ff8fb4','#fff2f6','#ffd45a','#e8584a'];tbQuad(S,u0,h-5,u1,h,'#9a6238');const gr=new Path2D();
  for(let u=u0+1;u<u1;u+=2.6){const p=S(u,h);gr.moveTo(p.x+3,p.y);gr.arc(p.x,p.y-1,3,0,7);for(let k=0;k<2;k++){const f=g[Math.floor(R()*4)],x=p.x+(R()-.5)*4,y=p.y-2-R()*4;f.moveTo(x+1.7,y);f.arc(x,y,1.7,0,7);}}
  c.fillStyle='#4c9444';c.fill(gr);g.forEach((q,i)=>{c.fillStyle=F[i];c.fill(q);});}
// a rounded door of boards with iron bands and a ring
function bnDoor(S,u,w,h,col,o={}){const pts=p=>{const q=[S(u-w-p,0),S(u-w-p,h)];for(let i=1;i<11;i++){const a=Math.PI-i*Math.PI/11;q.push(S(u+Math.cos(a)*(w+p),h+Math.sin(a)*(w*.9+p)));}q.push(S(u+w+p,h),S(u+w+p,0));return q;};
  bnFill(pts(4),o.frame||BN.stone,BN.ink);for(let i=1;i<7;i++){const a=Math.PI*i/7;bnLine([S(u+Math.cos(a)*w,h+Math.sin(a)*w*.9),S(u+Math.cos(a)*(w+4),h+Math.sin(a)*(w*.9+4))],'rgba(80,60,50,.5)',.9);}
  bnFill(pts(0),col,BN.ink);for(let k=-w+4;k<w-1;k+=4.4)bnLine([S(u+k,0),S(u+k,h+Math.sqrt(Math.max(0,1-(k/w)**2))*w*.86)],shade(col,-26),.9);
  if(o.two)bnLine([S(u,0),S(u,h+w*.88)],shade(col,-60),1.8);for(const k of [h*.25,h*.85])bnLine([S(u-w+1,k),S(u+w-1,k)],o.iron||'#5b5560',2);
  for(const d of o.two?[-3.4,3.4]:[w*.55]){const p=S(u+d,h*.5);tbDisc(p.x,p.y,1.9,1.9,BN.gold,BN.ink);}}
// a striped awning with a scalloped edge: from the wall (y, h1) out to (y+d, h0)
function bnAwning(x0,x1,y,h1,d,h0,c1,c2){const P=TB_P,n=Math.max(4,Math.round((x1-x0)/12)),w=(x1-x0)/n;for(let i=0;i<n;i++){const a=x0+i*w,b=a+w,q=i%2?c2:c1;bnFill([P(a,y,h1),P(b,y,h1),P(b,y+d,h0),P(a,y+d,h0)],q);
    const m=P(a+w/2,y+d,h0),L=P(a,y+d,h0),R=P(b,y+d,h0);ctx.beginPath();ctx.moveTo(L.x,L.y);ctx.quadraticCurveTo(m.x,m.y+9,R.x,R.y);ctx.closePath();ctx.fillStyle=shade(q[0]==='#'?q:'#ffffff',-14);ctx.fill();}
  const o=[P(x0,y,h1),P(x1,y,h1),P(x1,y+d,h0),P(x0,y+d,h0)];bnGlow(o,...bnAcross(o[0],o[1],o[3]),[[0,'rgba(60,20,50,.26)'],[.4,'rgba(60,20,50,0)'],[1,'rgba(255,250,220,.22)']]);bnFill(o,null,BN.ink);}
const bnShade=pts=>bnFill(pts,'rgba(20,24,40,.2)');
// rounded bushes at the foot of a wall
function bnBush(x,y,s,seed){const p=TB_P(x,y),R=seeded(seed||5),c=ctx;for(const [q,dy,k] of [['#3f7f3c',0,1],['#5da74c',-2.5,.8],['#8fce62',-4.5,.45]]){c.fillStyle=q;c.beginPath();for(const [dx,r] of [[-7,6],[0,8],[7,6]]){c.moveTo(p.x+dx*s+r*s*k,p.y-r*s*.7+dy*s);c.arc(p.x+dx*s*k,p.y-r*s*.7+dy*s,r*s*k,0,7);}c.fill();}
  for(let i=0;i<5;i++){c.fillStyle=['#ffb3cc','#fff6e0','#ffd860'][Math.floor(R()*3)];c.beginPath();c.arc(p.x+(R()-.5)*18*s,p.y-4*s-R()*8*s,1.5,0,7);c.fill();}}

function bnStar(x,y,r){const c=ctx;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,q=k%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();c.fillStyle='#ffe07a';c.fill();c.strokeStyle='#a87428';c.lineWidth=.9;c.stroke();}

/* ---- mushrooms ---- */
const MSH_SPOTS=[[-.45,-.55,.17],[.12,-.72,.14],[.5,-.42,.15],[-.05,-.28,.19],[-.75,-.12,.12],[.42,.12,.16],[-.38,.2,.15],[.82,-.02,.1],[.05,.45,.13]],MSH_FEW=[[-.4,-.5,.2],[.3,-.55,.17],[.02,-.08,.22],[-.68,.08,.13],[.62,.02,.17]];
// how the outline of a cap goes up: [side out, side up, top out]
const MSH_SH={dome:[1.02,.75,.5],flat:[1,.9,.72],cone:[.72,.42,.14],bell:[.8,.72,.5],tent:[.55,.3,.1]};
function mshEl(x,y,r,h){const p=TB_P(x,y,h),q=TB_P(x+r*.7071,y-r*.7071,h),z=TB_P(x+r*.7071,y+r*.7071,h);return{x:p.x,y:p.y,rx:q.x-p.x,ry:z.y-p.y};}
function mshCap(x,y,r,h,H,col,o={}){const c=ctx,e=mshEl(x,y,r,h),[a,b,t]=MSH_SH[o.sh||'dome'],g0=o.gill||'#f6e2c0';
  // the pale underside with its gills
  tbDisc(e.x,e.y+5,e.rx*.9,e.ry*.95,g0,BN.ink);if(r>20){c.beginPath();for(let i=1;i<16;i++){const q=i/16*Math.PI,cs=Math.cos(q),sn=Math.sin(q);c.moveTo(e.x+cs*e.rx*.6,e.y+5+sn*e.ry*.6);c.lineTo(e.x+cs*e.rx*.88,e.y+5+sn*e.ry*.93);}c.strokeStyle='rgba(150,100,70,.45)';c.lineWidth=1;c.stroke();}
  const path=()=>{c.beginPath();c.moveTo(e.x-e.rx,e.y);c.bezierCurveTo(e.x-e.rx*a,e.y-H*b,e.x-e.rx*t,e.y-H,e.x,e.y-H);c.bezierCurveTo(e.x+e.rx*t,e.y-H,e.x+e.rx*a,e.y-H*b,e.x+e.rx,e.y);c.ellipse(e.x,e.y,e.rx,e.ry*.92,0,0,Math.PI);c.closePath();};
  path();const g=c.createRadialGradient(e.x-e.rx*.35,e.y-H*.7,4,e.x,e.y-H*.2,Math.max(e.rx,H)*1.12);g.addColorStop(0,bnHex(col,52));g.addColorStop(.45,col);g.addColorStop(1,bnHex(col,-58));c.fillStyle=g;c.fill();c.save();if(o.stripe)c.clip(); // the spots all lie inside the outline: only stripes need cutting
  if(o.stripe){const n=5;c.fillStyle=o.stripe;for(let i=-n;i<n;i+=2){const u=i/n,v=(i+1)/n,k=q=>Math.sin(q*Math.PI/2);c.beginPath();c.moveTo(e.x,e.y-H);c.bezierCurveTo(e.x+k(u)*e.rx*t,e.y-H,e.x+k(u)*e.rx*a,e.y-H*b,e.x+k(u)*e.rx,e.y+Math.sqrt(1-k(u)**2)*e.ry);c.lineTo(e.x+k(v)*e.rx,e.y+Math.sqrt(Math.max(0,1-k(v)**2))*e.ry+2);c.bezierCurveTo(e.x+k(v)*e.rx*a,e.y-H*b,e.x+k(v)*e.rx*t,e.y-H,e.x,e.y-H);c.fill();}
    const s=c.createLinearGradient(e.x-e.rx,0,e.x+e.rx,0);s.addColorStop(0,'rgba(255,255,255,.16)');s.addColorStop(.5,'rgba(90,30,60,0)');s.addColorStop(1,'rgba(90,30,60,.32)');c.fillStyle=s;c.fillRect(e.x-e.rx,e.y-H,e.rx*2,H+e.ry);}
  else{const sh=new Path2D(),dt=new Path2D(),hl=new Path2D(),add=(p,x,y,a,b)=>{p.moveTo(x+a,y);p.ellipse(x,y,a,b,0,0,7);};for(const [u,v,s] of o.few?MSH_FEW:MSH_SPOTS){const taper=o.sh==='cone'&&v<0?1+v*.62:1,px=e.x+u*e.rx*taper,py=e.y+v*(v<0?H:e.ry),w=s*e.rx*(taper<1?.55+taper*.45:1);add(sh,px,py+1.6,w,w*.74);add(dt,px,py,w,w*.74);add(hl,px-w*.2,py-w*.16,w*.5,w*.32);}
    c.fillStyle='rgba(50,16,40,.24)';c.fill(sh);c.fillStyle=o.dot||'#fff6e2';c.fill(dt);c.fillStyle=o.hi||'#ffffff';c.fill(hl);}
  // a soft shine on the shoulder and light along the brim
  c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.ellipse(e.x,e.y-2.4,e.rx*.97,e.ry*.9,0,Math.PI*.55,Math.PI*.95);c.stroke();c.lineCap='butt';c.restore();path();c.strokeStyle=BN.ink;c.lineWidth=1.3;c.stroke();return{x:e.x,y:e.y-H};}
// a stalk: a little wider at the foot, a ring of stones round it, shade under the cap. on(a): its face at the angle a (0 = right side, PI/2 = street side)
const mshOn=(x,y,r)=>a=>(u,h)=>TB_P(x+Math.cos(a-u/r)*(r+.6),y+Math.sin(a-u/r)*(r+.6),h);
function mshHut(x,y,r,h,o={}){const c=ctx,wall=o.wall||'#f8ebcf',lo=mshEl(x,y,r+2.5,0),hi=mshEl(x,y,r,h),pts=()=>{c.beginPath();c.moveTo(hi.x-hi.rx,hi.y);c.quadraticCurveTo(hi.x-hi.rx+.5,(hi.y+lo.y)/2+h*.2,lo.x-lo.rx,lo.y);c.ellipse(lo.x,lo.y,lo.rx,lo.ry,0,Math.PI,0,true);c.quadraticCurveTo(hi.x+hi.rx-.5,(hi.y+lo.y)/2+h*.2,hi.x+hi.rx,hi.y);c.closePath();};
  pts();c.fillStyle=cbRound(x,y,r,wall);c.fill();const g=c.createLinearGradient(0,hi.y+hi.ry-4,0,hi.y+hi.ry+16);g.addColorStop(0,'rgba(70,36,60,.34)');g.addColorStop(1,'rgba(70,36,60,0)');c.fillStyle=g;c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.2;c.stroke();
  if(!o.bare){const st=o.stone||'#b9aa94',n=Math.max(7,Math.round(r*.42));const Q=[new Path2D(),new Path2D(),new Path2D()];for(let i=0;i<=n;i++){const a=-Math.PI*.25+Math.PI*i/n,p=TB_P(x+Math.cos(a)*(r+3),y+Math.sin(a)*(r+3)),w=lo.rx*Math.PI/n*.34*(.55+.45*Math.sin(Math.PI*i/n))+1.6,k=(i*7)%3;Q[k].moveTo(p.x+w,p.y-3);Q[k].ellipse(p.x,p.y-3,w,4.6+k*.6,0,0,7);}
    c.strokeStyle='rgba(90,63,52,.75)';c.lineWidth=1;Q.forEach((q,k)=>{c.fillStyle=bnHex(st,k*10-10);c.fill(q);c.stroke(q);});}
  return mshOn(x,y,r);}
function mshTiny(x,y,s,col){const p=TB_P(x,y);bnFill([{x:p.x-3*s,y:p.y},{x:p.x+3*s,y:p.y},{x:p.x+2.2*s,y:p.y-10*s},{x:p.x-2.2*s,y:p.y-10*s}],'#fff0d4',BN.ink);mshCap(x,y,10*s,9*s,10*s,col,{few:1});}
function mshChimney(x,y,h0,h1,q){const a=TB_P(x,y,h0),b=TB_P(x,y,h1),c=ctx;c.beginPath();c.moveTo(a.x-7,a.y);c.quadraticCurveTo(a.x-5,(a.y+b.y)/2,b.x-6,b.y);c.lineTo(b.x+6,b.y);c.quadraticCurveTo(a.x+5,(a.y+b.y)/2,a.x+7,a.y);c.closePath();c.fillStyle=q||'#c9a27a';c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.2;c.stroke();tbDisc(b.x,b.y,8,3.4,bnHex(q||'#c9a27a',18),BN.ink);tbDisc(b.x,b.y,5,2,'#4a3030');}
const mshGround=(x,y,r)=>{const e=mshEl(x+r*.35,y+r*.1,r*1.12,0);tbDisc(e.x,e.y,e.rx,e.ry,'rgba(20,24,40,.2)');};
const mshPts=a=>a.map(([p,d])=>({x:p.x,y:p.y,door:d?1:0}));
const mshG=b=>({X0:b.x*TILE,Y0:b.y*TILE,X1:(b.x+b.w)*TILE,Y1:(b.y+b.h)*TILE});

/* ---- the General Store: a big red cap, a little orange one, a counter under a green awning ---- */
function mshStore(b){const {X0,Y0,X1,Y1}=mshG(b),S1=mshOn(X0+52,Y0+44,32),x=X0+128,y=Y0+56;mshGround(X0+52,Y0+44,44);mshGround(x,y,64);
  mshHut(X0+52,Y0+44,32,46);bnWin(S1(Math.PI*.45),0,7,18,28,{fl:4});mshCap(X0+52,Y0+44,48,44,46,'#ee8a34',{few:1});
  const C=mshHut(x,y,46,60);bnDoor(C(Math.PI*.12),0,11,24,'#8a5a36');bnWin(C(Math.PI*.42),0,9,20,33,{fl:8,sh:'#6a9a4a'});tbLantern(C(Math.PI*.27)(0,36));mshCap(x,y,70,58,74,'#df463e');mshChimney(x+12,y-22,104,146);
  mshStall(X0+12,X0+94,Y1,'#6fae4c');mshTiny(X1-22,Y1-40,1.1,'#ee8a34');mshTiny(X1-10,Y1-26,.75,'#df463e');mshTiny(X0+108,Y1-8,.75,'#e8b04a');bnBush(X1-44,Y1-16,.8,3);bnBush(X0+4,Y1-44,.8,6);barrel(X0+116,Y1-24,'#a06c3e');}
function mshStall(x0,x1,Y1,col){const ay=Y1-12,sy=Y1-8;for(const x of [x0+3,x1-3])tbBox(x-2,ay-3,x+2,ay+1,0,27,BN.beam,BN.beamD);tbBox(x0+7,sy-19,x1-7,sy-4,0,16,'#c08a54','#946640','#d8a468');
  const G=[['#e8483a','#ff7a5a'],['#6cbc4c','#a4dc68'],['#f0963a','#ffc060'],['#9a58b8','#c084dc'],['#f4cc48','#ffe88a']],w=(x1-x0-18)/5;G.forEach(([a,q],i)=>{const x=x0+9+i*w;tbBox(x,sy-18,x+w-3,sy-6,16,22,'#d8ac6c','#ac8048','#6a4628');const m=TB_P(x+w/2-1.5,sy-12,23);for(let k=0;k<5;k++){const dx=(k%3-1)*4.6,dy=k<3?-2:2;tbDisc(m.x+dx,m.y+dy-1.6,3.1,2.8,a);tbDisc(m.x+dx-.8,m.y+dy-2.6,1.3,1.1,q);}});bnAwning(x0,x1,ay-30,40,28,27,col,'#fff6dc');}
const mshStoreL=b=>{const {X0,Y0}=mshG(b),C=mshOn(X0+128,Y0+56,46);return mshPts([[C(Math.PI*.42)(0,27)],[C(Math.PI*.12)(0,14),1],[mshOn(X0+52,Y0+44,32)(Math.PI*.45)(0,24)]]);};

/* ---- the Smithy: a round forge house, fire in its great arched mouth, a stone chimney, the yard with the anvil ---- */
const mshSmG=b=>{const {X0,Y0,X1,Y1}=mshG(b),x=X0+66,y=Y0+52,F=mshOn(x,y,47)(Math.PI*.44),t=TB_P(x-16,y-20,158);return{X0,Y0,X1,Y1,x,y,F,fire:F(0,11),smoke:{x:t.x,y:t.y-3},anv:{x:X0+116,y:Y0+118},bar:{x:X0+24,y:Y1-12}};};
function mshSmith(b){const G=mshSmG(b),{X0,Y0,X1,Y1,x,y,F}=G,c=ctx,cap='#5d6484',emb='#ffb75e',arch=(w,h,n=12)=>[F(-w,0),...Array.from({length:n+1},(_,i)=>{const a=Math.PI-i*Math.PI/n;return F(Math.cos(a)*w,h+Math.sin(a)*w*.95);}),F(w,0)];mshGround(x,y,66);mshGround(X0+148,Y0+44,42);
  // a yard of flagstones in front
  {const e=mshEl(X0+92,Y0+92,58,0);tbDisc(e.x,e.y,e.rx,e.ry,'#b3a694','rgba(90,63,52,.6)');c.strokeStyle='rgba(90,70,60,.3)';c.lineWidth=1.2;c.beginPath();for(const k of [.4,.72]){c.moveTo(e.x+e.rx*k,e.y);c.ellipse(e.x,e.y,e.rx*k,e.ry*k,0,0,7);}for(let i=0;i<10;i++){const a=i*.628,k=i%2?.4:.0;c.moveTo(e.x+Math.cos(a)*e.rx*(k+.4),e.y+Math.sin(a)*e.ry*(k+.4));c.lineTo(e.x+Math.cos(a)*e.rx,e.y+Math.sin(a)*e.ry);}c.stroke();}
  mshHut(x,y,47,62,{wall:'#f3e2c6',stone:'#8f8a94'});
  // the forge mouth: a ring of big stones round it, bricks and embers inside
  bnFill(arch(22,21),'#8f8a94',BN.ink,1.4);{const o=arch(22,21,8),q=arch(16,21,8);for(let i=1;i<o.length-1;i++)bnLine([q[i],o[i]],'rgba(60,40,50,.6)',1.2);const k=arch(19,21);bnLine(k.slice(2,8),'rgba(255,255,255,.28)',2);}
  {const m=arch(16,21),a=F(0,0),g=c.createRadialGradient(a.x,a.y-8,2,a.x,a.y-12,34);g.addColorStop(0,'#ffd070');g.addColorStop(.35,'#f0702a');g.addColorStop(1,'#3a1a1c');bnFill(m,g,BN.ink,1.4);}
  for(const [u,h,w] of [[-10,4,4.6],[-3,3.4,5],[5,4,5],[11,4,4],[-6,8,4],[2,8,4.4],[8,8,3.6]]){const p=F(u,h);tbDisc(p.x,p.y,w,w*.7,u%2?'#4a2a2a':'#6a2c22','#2a1618');}
  bnWin(mshOn(x,y,47)(Math.PI*.17),0,8,24,38,{fl:0,sh:'#8a5a3a'});
  // the hood over the mouth, tongs and hammer hanging beside it
  {const S=F;tbQuad(S,-25,42,25,46,'#8a5a36',BN.ink);for(const [u,k] of [[-29,0],[28,1]]){const a=S(u,38),z=S(u,20);bnLine([a,z],k?'#8a5a36':'#5b5560',2.6);if(k){c.fillStyle='#6a6674';c.strokeStyle=BN.ink;c.lineWidth=1;c.beginPath();c.roundRect(z.x-6,z.y-3,12,7,2);c.fill();c.stroke();}else{bnLine([{x:a.x+3,y:a.y},{x:z.x-2,y:z.y}],'#5b5560',2.2);tbDisc(z.x,z.y,2.4,3.4,'#5b5560');}}}
  mshCap(x,y,70,60,74,cap,{dot:emb,hi:'#ffe2a4'});
  // a stone chimney with an iron ring
  {const a=TB_P(x-16,y-20,104),t=G.smoke;bnFill([{x:a.x-12,y:a.y},{x:a.x+12,y:a.y},{x:t.x+9,y:t.y+4},{x:t.x-9,y:t.y+4}],'#a49ca4',BN.ink);bnFill([{x:a.x+3,y:a.y-.6},{x:a.x+11.4,y:a.y-.6},{x:t.x+8.4,y:t.y+4},{x:t.x+3,y:t.y+4}],'rgba(70,50,80,.22)');for(let k=1;k<5;k++){const u=k/5,w=12-3*u,yy=a.y+(t.y+4-a.y)*u;bnLine([{x:a.x-w,y:yy},{x:a.x+w,y:yy}],'rgba(80,60,70,.4)',1);bnLine([{x:a.x+(k%2?-3:4),y:yy},{x:a.x+(k%2?-3:4),y:yy+9}],'rgba(80,60,70,.4)',1);}tbDisc(t.x,t.y+4,12,4.6,'#5b5560',BN.ink);tbDisc(t.x,t.y+2,12,4.6,'#7a7482',BN.ink);tbDisc(t.x,t.y+2,7.6,2.7,'#3a2426');}
  // the horseshoe, on the brim over the fire
  {const s=TB_P(x+10,y+62,78);tbDisc(s.x,s.y,13,13,'#8a5a36',BN.ink);tbDisc(s.x,s.y,10.4,10.4,'#f3e2c6');for(const [q,w] of [[BN.ink,6],['#a9b0c0',4]]){c.strokeStyle=q;c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(s.x,s.y-.6,5.6,Math.PI*.78,Math.PI*2.22);c.stroke();c.lineCap='butt';}}
  // the master's little house beside it
  const C=mshHut(X0+148,Y0+44,29,46,{wall:'#f3e2c6',stone:'#8f8a94'});bnDoor(C(Math.PI*.16),0,9.5,20,'#7a5040',{iron:'#b8b4c0'});bnWin(C(Math.PI*.44),0,6,20,30,{fl:3});mshCap(X0+148,Y0+44,44,44,44,'#e8703a',{few:1});
  // coal, the barrel, the anvil, the rack
  for(const [dx,dy,w] of [[0,0,7],[9,3,6],[-8,3,6],[2,5,6],[1,-5,5]]){const p=TB_P(X0+44,Y1-10);tbDisc(p.x+dx,p.y+dy-3,w,w*.7,'#3c3844','#241f2a');tbDisc(p.x+dx-1.6,p.y+dy-4.6,w*.35,w*.2,'#6a6678');}
  tbSmithProps(G);mshTiny(X1-4,Y0+74,.8,'#e8703a');}
const mshSmithLive=b=>tbSmithLive(mshSmG(b));
const mshSmithL=b=>{const G=mshSmG(b),C=mshOn(G.X0+148,G.Y0+44,29);return mshPts([[G.F(0,18)],[G.F(0,4),1],[mshOn(G.x,G.y,47)(Math.PI*.17)(0,32)],[TB_P(G.anv.x,G.anv.y,30)],[C(Math.PI*.16)(0,12)]]);};

/* ---- the Guild Hall: a great royal-blue cap, a guard hut on each side, the terrace with the quest board ---- */
function mshGuild(b){const G=tbGuildGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,Xc}=G,P=TB_P,c=ctx,blue='#4377cf',y=by0+46,W=bx1-bx0;bnShade([P(bx0,Y1),P(X1+16,Y1),P(X1+16,Y0+30),P(bx1,Y0+10)]);
  {const q=[P(bx0,byF-26),P(bx1,byF-26),P(bx1,Y1-2),P(bx0,Y1-2)];bnFill(q,'#e2d6c0',BN.ink);tbTexQ(q[3],q[2],q[1],q[0],'stone',20,W,76);bnFill([q[3],q[2],{x:q[2].x,y:q[2].y+4},{x:q[3].x,y:q[3].y+4}],'#b8a890',BN.ink);
    bnFill([P(Xc-14,byF-6),P(Xc+14,byF-6),P(Xc+14,Y1-3),P(Xc-14,Y1-3)],'#c8463e',BN.ink);for(const d of [-11,11])bnLine([P(Xc+d,byF-6),P(Xc+d,Y1-3)],BN.gold,1.8);}
  // the hut on the left, the great hall, the hut on the right
  const L=mshHut(bx0+30,by0+48,26,50);bnWin(L(Math.PI*.45),0,7,22,33,{fl:3,sh:'#4377cf'});mshCap(bx0+30,by0+48,42,48,42,'#6b9be6',{few:1});
  const C=mshHut(Xc,y,50,66,{wall:'#fbf0d8'}),A=C(Math.PI*.5);bnDoor(A,0,16,26,'#8a5030',{two:1,frame:'#efe2c8'});for(const d of [-1,1]){const S=C(Math.PI*(.5-d*.17));bnFill([S(-6,60),S(6,60),S(6,18),S(0,11),S(-6,18)],'#c8463e',BN.ink);const m=S(0,38);bnStar(m.x,m.y,5);}bnWin(C(Math.PI*.1),0,8,26,40,{fl:7,sh:'#4377cf'});tbLantern(A(24,42));
  mshCap(Xc,y,80,64,70,blue,{dot:'#fff2c8'});mshChimney(G.vent.x,y,98,G.H+G.RH+10,'#d8ccb8');
  // the guild's shield over the door, on the brim
  {const s=P(Xc+6,y+74,72);for(const d of [-1,1]){bnLine([{x:s.x-d*17,y:s.y+13},{x:s.x+d*17,y:s.y-15}],BN.ink,4.8);bnLine([{x:s.x-d*17,y:s.y+13},{x:s.x+d*17,y:s.y-15}],'#eef2fa',2.9);bnLine([{x:s.x-d*14,y:s.y+5},{x:s.x-d*8,y:s.y+12}],BN.gold,2.6);}
    c.beginPath();c.moveTo(s.x-12,s.y-12);c.quadraticCurveTo(s.x,s.y-16,s.x+12,s.y-12);c.lineTo(s.x+12,s.y+1);c.quadraticCurveTo(s.x+9,s.y+12,s.x,s.y+16);c.quadraticCurveTo(s.x-9,s.y+12,s.x-12,s.y+1);c.closePath();c.fillStyle='#c8463e';c.fill();c.strokeStyle=BN.gold;c.lineWidth=2.4;c.stroke();bnStar(s.x,s.y,7);}
  const Q=mshHut(bx1-28,byF-32,25,60);bnWin(Q(Math.PI*.3),0,7,28,40,{fl:9});const top=mshCap(bx1-28,byF-32,40,58,54,'#6b9be6',{few:1,sh:'cone'});bnLine([{x:top.x,y:top.y+1},{x:top.x,y:top.y-20}],BN.beamD,1.8);bnFill([{x:top.x,y:top.y-20},{x:top.x+16,y:top.y-15},{x:top.x,y:top.y-9}],'#e8584a',BN.ink);
  // the quest board, its roof a flat cap of its own colour
  {const x0=X0+12,x1=X0+68,yb=Y1-15;for(const q of [x0,x1])tbBox(q-2.4,yb-2,q+2.4,yb+2,0,46,BN.beam,BN.beamD);tbBox(x0-2,yb-3,x1+2,yb,12,41,'#b8824e','#8c5e3a');const S=tbF(x0-2,yb+.5),q=['#fff6de','#ffe9a8','#ffd8c8','#e4f0d8'];
    for(const [u,k,w,hh] of [[4,28,12,10],[18,30,10,8],[30,27,12,11],[45,29,11,9],[5,15,11,10],[18,14,22,12],[44,14,13,12]]){tbQuad(S,u,k,u+w,k+hh,q[(u+k)%4],'rgba(90,60,40,.6)');for(let r=2.5;r<hh-2;r+=3)bnLine([S(u+2,k+r),S(u+w-2,k+r)],'rgba(100,70,50,.45)',.8);const n=S(u+w/2,k+hh-1);tbDisc(n.x,n.y,1.4,1.4,'#e8483a');}
    const e=[P(x0-7,yb+7,40),P(x1+7,yb+7,40),P(x1+7,yb-3,49),P(x0-7,yb-3,49)];bnFill(e,blue,BN.ink);bnLine([e[0],e[1]],BN.edge,2.6);for(const t of [.14,.38,.62,.86]){const m=TB_P(x0-7+(x1-x0+14)*t,yb+2,44.5);tbDisc(m.x,m.y,4,2.6,'#fff2c8');}}
  for(const z of G.brz){const p=P(z.x,z.y);for(const dx of [-6,0,6])bnLine([{x:p.x+dx,y:p.y+(dx?0:3)},{x:p.x+dx*.4,y:p.y-18}],'#5b5560',2.4);c.beginPath();c.moveTo(p.x-10,p.y-26);c.quadraticCurveTo(p.x-8,p.y-16,p.x,p.y-16);c.quadraticCurveTo(p.x+8,p.y-16,p.x+10,p.y-26);c.closePath();c.fillStyle='#7a7280';c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.1;c.stroke();tbDisc(p.x,p.y-26,10,3.8,'#5a3420',BN.gold);}
  bnBush(bx1+3,byF-8,.7,3);mshTiny(bx1+6,by0+40,.8,'#4377cf');}
const mshGuildL=b=>{const G=tbGuildGeo(b),A=mshOn(G.Xc,G.by0+46,50);return mshPts([[A(Math.PI*.5)(0,16),1],[A(Math.PI*.1)(0,34)],[mshOn(G.bx0+30,G.by0+48,26)(Math.PI*.45)(0,28)],[mshOn(G.bx1-28,G.byF-32,25)(Math.PI*.3)(0,35)],[TB_P(G.brz[0].x,G.brz[0].y,34)],[TB_P(G.brz[1].x,G.brz[1].y,34)]]);};

/* ---- the Chapel: a white hall under a sky-blue cap, a slim bell tower behind it ---- */
const mshChG=b=>{const G=tbChapelGeo(b);return{...G,xc:(G.nx0+G.nx1)/2,yc:G.nyF-44,tx:(G.nx0+G.nx1)/2-24,ty:G.Y0+18};};
function mshChapel(b){const G=mshChG(b),{X0,Y0,X1,Y1,nyF,xc,yc,tx,ty}=G,P=TB_P,c=ctx,sky='#74b6e8';mshGround(xc,yc,62);mshGround(tx,ty,30);
  bnFill([P(xc-15,nyF-6),P(xc+15,nyF-6),P(xc+15,Y1),P(xc-15,Y1)],'#e4dccd',BN.ink);for(let y=nyF+2;y<Y1;y+=9)bnLine([P(xc-15,y),P(xc+15,y)],'rgba(110,100,90,.35)',1);
  // the bell tower: the bell hangs in the opening (drawn live)
  const T=mshHut(tx,ty,19,130,{wall:'#fdf9f0'}),O=T(Math.PI*.25);bnFill([O(-9,96),...Array.from({length:9},(_,i)=>{const a=Math.PI-i*Math.PI/8;return O(Math.cos(a)*9,113+Math.sin(a)*9);}),O(9,96)],'#4a4668',BN.gold,2.4);const tp=mshCap(tx,ty,33,128,50,'#4f97d8',{few:1,sh:'cone',dot:'#ffffff'});
  {const p={x:tp.x,y:tp.y-9};c.beginPath();for(let k=0;k<16;k++){const a=k*Math.PI/8,r=k%2?4:8.4;c.lineTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);}c.closePath();c.fillStyle=BN.gold;c.fill();c.strokeStyle='#a87428';c.lineWidth=1;c.stroke();}
  // the herb garden: a low white fence, rows of lavender
  {const gx0=X1-46,gx1=X1-4,gy0=Y0+16,gy1=nyF+26;bnFill([P(gx0,gy0),P(gx1,gy0),P(gx1,gy1),P(gx0,gy1)],'#8a6242',BN.ink);for(let r=0;r<3;r++)for(let k=0;k<5;k++){const p=P(gx0+8+(gx1-gx0-16)*r/2,gy0+9+(gy1-gy0-18)*k/4);tbDisc(p.x,p.y-3,6,4,r%2?'#6aa84a':'#4e8a3a');for(let j=0;j<3;j++)tbDisc(p.x-4+j*4,p.y-9+(j%2)*2,1.8,3.4,r%2?'#ff9cc0':'#a486e8');}
    for(const [a,z] of [[[gx0,gy1],[gx1,gy1]],[[gx1,gy1],[gx1,gy0]]]){for(let k=0;k<=7;k++){const x=a[0]+(z[0]-a[0])*k/7,y=a[1]+(z[1]-a[1])*k/7;bnLine([P(x,y),P(x,y,11)],'#fffaf0',2.4);}bnLine([P(a[0],a[1],7),P(z[0],z[1],7)],'#fffaf0',1.8);}}
  const C=mshHut(xc,yc,44,56,{wall:'#fdf9f0',stone:'#c8c2bc'});bnDoor(C(Math.PI*.5),0,12,24,'#c08a54',{two:1,frame:BN.gold});
  for(const a of [.27,.06]){const S=C(Math.PI*a);bnWin(S,0,6.5,16,36,{cool:1,frame:'#fffaf0'});const q=['#ee6a6a','#f6d050','#7ac86a','#b088e8'];for(let j=0;j<4;j++){const p=S(j%2?3:-3,21+(j>>1)*9);c.globalAlpha=.75;tbDisc(p.x,p.y,2.6,3.6,q[j]);}c.globalAlpha=1;}
  mshCap(xc,yc,68,54,62,sky,{dot:'#ffffff'});
  // a round window of coloured glass, a sun, on the brim
  {const s=P(xc+4,yc+58,68),q=['#ee6a6a','#5a9ae0','#f6d050','#7ac86a','#b088e8'];tbDisc(s.x,s.y,13.5,13.5,BN.gold,BN.ink);for(let k=0;k<10;k++){const a=k/10*6.283;c.fillStyle=q[k%5];c.beginPath();c.moveTo(s.x,s.y);c.arc(s.x,s.y,11,a,a+.6283);c.fill();}tbDisc(s.x,s.y,4.6,4.6,'#fff0a8',BN.gold);}
  tbChapelBasin(b);mshTiny(X0+8,Y1-60,.9,sky);bnBush(xc-34,Y1-14,.65,8);}
function mshChapelLive(b){const G=mshChG(b),c=ctx,t=now,q=mshOn(G.tx,G.ty,19)(Math.PI*.25)(0,117);c.save();c.translate(q.x,q.y);c.rotate(Math.sin(t*2.4)*.3);c.fillStyle='#f0c95a';c.strokeStyle='#8a5a1a';c.lineWidth=1.1;c.beginPath();c.moveTo(-2.6,0);c.quadraticCurveTo(-4,7,-7,13);c.lineTo(7,13);c.quadraticCurveTo(4,7,2.6,0);c.closePath();c.fill();c.stroke();tbDisc(0,14.4,2,2,'#8a5a1a');c.restore();tbChapelWater(b);}
const mshChapelL=b=>{const G=mshChG(b),C=mshOn(G.xc,G.yc,44);return mshPts([[C(Math.PI*.5)(0,14),1],[C(Math.PI*.27)(0,28)],[C(Math.PI*.06)(0,28)],[TB_P(G.well.x,G.well.y,14)]]);};

/* ---- the Warehouse: a stout brown porcini with loft doors, a crane beside the dock ---- */
function mshWare(b){const G=tbWareGeo(b),{X0,Y0,X1,Y1,bx0,bx1,by0,byF,xc}=G,P=TB_P,c=ctx,y=by0+38;mshGround(xc,y,66);
  tbCrate(X0+2,Y0+32,24,24,0,20);tbCrate(X0+2,Y0+58,24,22,0,20);tbCrate(X0+4,Y0+42,20,22,20,38);
  const C=mshHut(xc,y,46,84,{wall:'#efdcb8',stone:'#a08a74'}),A=C(Math.PI*.42);
  tbBox(bx0-4,byF-4,bx1+8,byF+22,0,12,'#a87a4c','#80582f','#c8985e');tbTexQ(P(bx0-4,byF+22,12),P(bx1+8,byF+22,12),P(bx1+8,byF-4,12),P(bx0-4,byF-4,12),'wood',85,bx1-bx0+12,26);
  // the wide door with its key, two loft windows above
  {const S=(u,h)=>A(u,h+10);bnDoor(S,0,19,22,'#8a5a36',{two:1,frame:'#d8c4a0',iron:'#6a6470'});}{const s=A(0,62);c.beginPath();c.roundRect(s.x-15,s.y-9,30,18,4);c.fillStyle='#4a5a78';c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.2;c.stroke();c.strokeStyle=BN.gold;c.lineWidth=2.6;c.beginPath();c.arc(s.x-6,s.y,4,0,7);c.stroke();bnLine([{x:s.x-2,y:s.y},{x:s.x+10,y:s.y},{x:s.x+10,y:s.y+4}],BN.gold,2.4);bnLine([{x:s.x+6,y:s.y},{x:s.x+6,y:s.y+4}],BN.gold,2);}
  bnWin(C(Math.PI*.1),0,7,24,36,{sh:'#8a5a36'});bnWin(C(Math.PI*.1),0,5,54,62,{});tbLantern(C(Math.PI*.25)(0,46));
  mshCap(xc,y,72,82,56,'#a86a3e',{dot:'#e8c493',hi:'#f6dcb4',gill:'#f2e2b8'});
  tbCrate(bx0-2,byF+2,17,16,12,28);tbCrate(bx0,byF+3,13,13,28,39,'#d8b070');sack(bx1-14,byF+16);barrel(X1-14,byF+34,'#8a5a32');barrel(X1-30,byF+40,'#a06c3e');
  // the crane (its rope and crate are live)
  {const p=mshCrane(G);bnLine([p.foot,p.top],BN.ink,7);bnLine([p.foot,p.top],BN.beam,4.6);bnLine([p.top,p.tip],BN.ink,6.4);bnLine([p.top,p.tip],BN.beam,4);bnLine([{x:p.top.x,y:p.top.y+18},{x:p.top.x+16,y:p.top.y+1}],BN.beamD,2.6);tbDisc(p.tip.x-3,p.tip.y+4,3.6,3.6,'#7a7280',BN.ink);}
  mshTiny(X0+14,Y1-22,.9,'#a86a3e');bnBush(X0+30,Y1-12,.7,5);}
const mshCrane=G=>{const f=TB_P(G.bx1+4,G.byF-10),t={x:f.x,y:f.y-78};return{foot:f,top:t,tip:{x:t.x+34,y:t.y-3}};};
function mshWareLive(b){const p=mshCrane(tbWareGeo(b)).tip,c=ctx,sw=Math.sin(now*1.3)*.12,L=26,x=p.x-3+Math.sin(sw)*L,y=p.y+7+Math.cos(sw)*L;c.save();tbSeg({x:p.x-3,y:p.y+7},{x,y},'#e0c89a',1.5);tbSeg({x,y},{x:x-8,y:y+6},'#e0c89a',1);tbSeg({x,y},{x:x+8,y:y+6},'#e0c89a',1);
  c.translate(x,y+6);c.rotate(sw*.6);c.fillStyle='#d8a868';c.strokeStyle='#7a5a32';c.lineWidth=1.2;c.fillRect(-9,0,18,15);c.strokeRect(-9,0,18,15);c.beginPath();c.moveTo(-9,0);c.lineTo(9,15);c.moveTo(9,0);c.lineTo(-9,15);c.stroke();c.restore();}
const mshWareL=b=>{const G=tbWareGeo(b),C=mshOn(G.xc,G.by0+38,46);return mshPts([[C(Math.PI*.42)(0,24),1],[C(Math.PI*.1)(0,30)],[C(Math.PI*.1)(0,60)],[C(Math.PI*.25)(0,46)]]);};

/* ---- the Waystation: a green cap with a weathervane, the horse in its own little stall ---- */
function mshWay(b){const G=tbWayGeo(b),{X0,Y0,X1,Y1,sx0,sx1,sy0,syF}=G,P=TB_P,x=(sx0+sx1)/2+8,y=(sy0+syF)/2-4,hx=sx0+(sx1-sx0)*.24,hy=syF-22;bnShade([P(sx0,Y1),P(X1+14,Y1),P(X1+14,Y0+30),P(X1-10,Y0+10)]);
  const C=mshHut(x,y,37,60);bnDoor(C(Math.PI*.33),0,13,25,'#5a8a4e',{two:1});bnWin(C(Math.PI*.05),0,6.5,24,35,{fl:3,sh:'#5a8a4e'});tbLantern(C(Math.PI*.2)(0,40));const t=mshCap(x,y,62,58,58,'#5aa84e',{dot:'#fdf6d0'}),v=P((sx0+sx1)/2,(sy0+syF)/2,G.H+G.RH+48);bnLine([{x:v.x,y:t.y+6},v],BN.ink,1.8);
  // the stall: a half door, hay, the horse looks out (live)
  const S=mshHut(hx,hy,24,46),A=S(Math.PI*.5);bnFill([A(-13,0),A(-13,30),A(-7,37),A(7,37),A(13,30),A(13,0)],'#4a3226',BN.ink);const q=A(6,18);tbDisc(q.x,q.y,7,4.6,'#ecc85a');bnFill([A(-13,0),A(-13,17),A(13,17),A(13,0)],'#a8743e',BN.ink);bnLine([A(-12,1),A(12,16)],BN.beamD,1.8);bnLine([A(-12,16),A(12,1)],BN.beamD,1.8);mshCap(hx,hy,36,46,34,'#9ccc52',{few:1});
  tbWayProps(b);mshTiny(sx0+4,Y1-70,.7,'#5aa84e');}
const mshWayL=b=>{const G=tbWayGeo(b),C=mshOn((G.sx0+G.sx1)/2+8,(G.sy0+G.syF)/2-4,37);return mshPts([[TB_P(G.stone.x,G.stone.y,50)],[TB_P(G.post.x,G.post.y,60)],[C(Math.PI*.05)(0,30)],[C(Math.PI*.33)(0,14),1]]);};

/* ---- the Arena: a low round ring with sand inside, parasol mushrooms over the back seats, a round gatehouse with a portcullis ---- */
const mshArG=b=>{const G=hvArenaGeo(b);return{cx:G.cx,cy:G.cy,r:G.r+2,H:46,gx:G.cx,gy:G.cy+G.r-8,gr:27};},MSH_ARF=[-.36,-.14]; // where the banners fly, in half turns
function mshArena(b){const G=mshArG(b),{cx,cy,r,H,gx,gy,gr}=G,c=ctx,P=TB_P,red='#d8413c',ring=(rr,h)=>cbRing(cx,cy,rr,h),band=(h0,h1,col)=>bnFill([...cbRing(cx,cy,r+.6,h1,-Math.PI/4,Math.PI*.75,26),...cbRing(cx,cy,r+.6,h0,Math.PI*.75,-Math.PI/4,26)],col);mshGround(cx,cy,r+4);
  cbCyl(cx,cy,r,0,H,cbRound(cx,cy,r,'#f5e6c8'),null,BN.ink);band(0,7,'#a89a8c');band(H-9,H,red);
  {const g=[],on=mshOn(cx,cy,r);c.fillStyle='#ffd45a';for(let i=0;i<13;i++){const p=on(-.6+i*.262)(0,H-4.5);g.push(p);c.beginPath();c.moveTo(p.x,p.y-3.4);c.lineTo(p.x+2.6,p.y);c.lineTo(p.x,p.y+3.4);c.lineTo(p.x-2.6,p.y);c.closePath();c.fill();}
    for(let k=0;k<8;k++){const a=-.42+k*.33;if(a>1.15)break;hvArc(cx,cy,r+.6,a,.23,7,33,'#c9ae86');hvArc(cx,cy,r+.7,a,.17,7,29,'#5a3c3a');}for(const a of [2.02]){hvArc(cx,cy,r+.6,a,.23,7,33,'#c9ae86');hvArc(cx,cy,r+.7,a,.17,7,29,'#5a3c3a');}}
  // the open top: rim, two tiers of seats, the sand with a circle raked in it
  bnFill(ring(r+2,H),'#fff3da',BN.ink,1.2);bnFill(ring(r-7,H),'#c9674e','rgba(90,50,40,.6)');bnFill(ring(r-15,H-6),'#e08a64');bnFill(ring(r-23,H-12),'#b8583f');bnFill(ring(r-30,H-18),'#f3dca0',BN.ink);c.strokeStyle='rgba(176,130,70,.6)';c.lineWidth=2;{const e=mshEl(cx,cy,(r-30)*.62,H-18);c.beginPath();c.ellipse(e.x,e.y,e.rx,e.ry,0,0,7);c.moveTo(e.x-e.rx,e.y);c.lineTo(e.x+e.rx,e.y);c.stroke();}
  // parasols over the back seats
  for(const [a,s,q] of [[-.92,1,'#ee8a34'],[-.52,1,'#ee8a34'],[-.72,1.3,'#f2b84a']]){const x=cx+Math.cos(a*Math.PI)*(r-5),y=cy+Math.sin(a*Math.PI)*(r-5),p=P(x,y,H);bnFill([{x:p.x-5*s,y:p.y+2},{x:p.x+5*s,y:p.y+2},{x:p.x+3.6*s,y:p.y-22*s},{x:p.x-3.6*s,y:p.y-22*s}],'#fff3da',BN.ink);mshCap(x,y,25*s,H+20*s,23*s,q,{few:1});}
  // the gatehouse
  const F=mshHut(gx,gy,gr,62,{wall:'#f8ebcf',stone:'#a89a8c'})(Math.PI*.42),arch=(w,h)=>[F(-w,0),...Array.from({length:11},(_,i)=>{const a=Math.PI-i*Math.PI/10;return F(Math.cos(a)*w,h+Math.sin(a)*w*.95);}),F(w,0)];
  bnFill(arch(17,25),'#c9ae86',BN.ink);bnFill(arch(13,25),'#3a2830',BN.ink);for(let u=-9;u<=9;u+=4.5)bnLine([F(u,0),F(u,25+Math.sqrt(169-u*u)*.95)],'#a8a4b0',1.7);for(let h=7;h<32;h+=8)bnLine([F(-12.5,h),F(12.5,h)],'#8a8694',1.5);
  for(const u of [-22,22]){const p=F(u,30);c.fillStyle=BN.beamD;c.fillRect(p.x-1.8,p.y,3.6,10);tbDisc(p.x,p.y,4,2,'#5b5560',BN.ink);}
  mshCap(gx,gy,44,60,48,red);
  {const s=P(gx+4,gy+40,86);for(const d of [-1,1]){bnLine([{x:s.x-d*15,y:s.y+13},{x:s.x+d*15,y:s.y-15}],BN.ink,4.8);bnLine([{x:s.x-d*15,y:s.y+13},{x:s.x+d*15,y:s.y-15}],'#eef2fa',2.9);bnLine([{x:s.x-d*13,y:s.y+5},{x:s.x-d*6.5,y:s.y+11}],BN.gold,2.6);}tbDisc(s.x,s.y,8,8,BN.gold,BN.ink);tbDisc(s.x,s.y,5.2,5.2,'#8a2430');}
  mshTiny(cx+r-2,cy+r*.7,.9,'#ee8a34');}
function mshArenaLive(b){const G=mshArG(b),c=ctx,t=now;for(const a of MSH_ARF){const p=TB_P(G.cx+Math.cos(a*Math.PI)*(G.r-1),G.cy+Math.sin(a*Math.PI)*(G.r-1),G.H),w=Math.sin(t*3+a*9)*3;bnLine([p,{x:p.x,y:p.y-34}],BN.beamD,2);c.fillStyle='#d8413c';c.beginPath();c.moveTo(p.x,p.y-34);c.quadraticCurveTo(p.x+9,p.y-34+w,p.x+18,p.y-30+w);c.lineTo(p.x+18,p.y-22+w);c.quadraticCurveTo(p.x+9,p.y-24-w,p.x,p.y-22);c.closePath();c.fill();}
  const F=mshOn(G.gx,G.gy,G.gr)(Math.PI*.42);for(const u of [-22,22]){const p=F(u,31),f=Math.sin(t*14+u)*1.5;tbDisc(p.x,p.y-5,3.4,6+f,'#ffb040');tbDisc(p.x,p.y-3,1.6,3,'#fff0b0');}}
const mshArenaL=b=>{const G=mshArG(b),F=mshOn(G.gx,G.gy,G.gr)(Math.PI*.42);return mshPts([[F(-22,34)],[F(22,34)],[F(0,14),1]]);};

/* ---- the Keep Tower: a tall violet watchtower ---- */
function mshKeep(b){const G=hvKeepGeo(b),{X0,X1,Y1,bx0,bx1,by0,byF,H}=G,x=(bx0+bx1)/2,y=(by0+byF)/2,c=ctx,P=TB_P,v='#8558c4';mshGround(x,y,62);
  const C=mshHut(x,y,42,112,{wall:'#efe4ee',stone:'#a79cb4'}),A=C(Math.PI*.5);for(const k of [52,56])bnLine(cbRing(x,y,42.6,k,-Math.PI/4,Math.PI*.75,18),k===52?'#b49cc8':'#d8c8e4',3.6);
  bnDoor(A,0,13,26,'#6a4a8e',{two:1,frame:'#d8c8e4',iron:BN.gold});tbLantern(A(20,40));for(const a of [.27,.06])bnWin(C(Math.PI*a),0,5.4,20,34,{});for(const a of [.5,.27,.06])bnWin(C(Math.PI*a),0,5.4,68,82,{});
  for(const a of [.385,.165]){const S=C(Math.PI*a);bnFill([S(-6,96),S(6,96),S(6,34),S(0,26),S(-6,34)],v,BN.ink);const m=S(0,66);bnFill([{x:m.x,y:m.y-9},{x:m.x+5,y:m.y},{x:m.x,y:m.y+9},{x:m.x-5,y:m.y}],BN.gold,'#a87428');}
  const t=mshCap(x,y,64,110,60,v,{dot:'#f4e2ff'}),top=P(x,y,H+4);bnLine([{x:top.x,y:t.y+2},{x:top.x,y:top.y-54}],BN.ink,3);bnLine([{x:top.x,y:t.y+2},{x:top.x,y:top.y-54}],'#8a7a90',1.6);tbDisc(top.x,top.y-55,2.8,2.8,BN.gold,BN.ink);mshTiny(X1-20,Y1-40,1,v);mshTiny(X1-34,Y1-28,.7,'#b48ae8');bnBush(X0+14,Y1-30,.8,4);}
const mshKeepL=b=>{const G=hvKeepGeo(b),C=mshOn((G.bx0+G.bx1)/2,(G.by0+G.byF)/2,42);return mshPts([[C(Math.PI*.5)(0,16),1],[C(Math.PI*.5)(0,76)],[C(Math.PI*.27)(0,76)],[C(Math.PI*.06)(0,28)]]);};

/* ---- the Stylist: a pink cap with a frill, a show window with a gown ---- */
function mshStylist(b){const G=hvStyGeo(b),{X1,Y0,Y1,bx0,bx1,by0,byF}=G,P=TB_P,c=ctx,x=bx0+94,y=byF-34,pink='#ee7eaa',white='#ffffff';mshGround(x,y,50);mshGround(bx0+30,byF-34,34);
  const L=mshHut(bx0+28,byF-36,26,44,{wall:'#fff2f6',stone:'#d8b0c0'});bnWin(L(Math.PI*.42),0,7,17,28,{fl:3,frame:white,sh:'#8ed0c0'});mshCap(bx0+28,byF-36,41,42,40,'#b79ae8',{few:1,dot:'#fff0fa'});
  const C=mshHut(x,y,40,56,{wall:'#fff2f6',stone:'#d8b0c0'});
  // the show window, wide and round: a gown and a hat
  {const S=C(Math.PI*.44),a=[];for(let i=0;i<=16;i++){const q=i/16*Math.PI*2;a.push(S(Math.cos(q)*17,29+Math.sin(q)*17));}bnFill(a,'#d6f0f8',BN.ink,6);bnFill(a,'#d6f0f8',white,3.6);const m=S(-5,15);c.fillStyle='#a86ad0';c.beginPath();c.moveTo(m.x-7.5,m.y);c.quadraticCurveTo(m.x-3,m.y-10,m.x-2.6,m.y-15);c.lineTo(m.x+2.6,m.y-15);c.quadraticCurveTo(m.x+3,m.y-10,m.x+7.5,m.y);c.closePath();c.fill();c.fillStyle='#ffe07a';c.fillRect(m.x-3,m.y-12.5,6,1.6);tbDisc(m.x,m.y-18.4,2.7,2.9,'#f4e0cc');const k=S(8,28);bnLine([{x:k.x,y:k.y+9},k],'#a07850',1.5);tbDisc(k.x,k.y,6.4,2.3,'#ffd66a','#a87428');tbDisc(k.x,k.y-2.6,3.5,3.2,'#ffd66a','#a87428');bnLine([S(-11,39),S(-7,42)],white,2.4);bnFlowers(S,-15,15,12,5);}
  bnDoor(C(Math.PI*.1),0,10.5,24,'#e0709c',{frame:white,iron:'#ffe07a'});
  const t=mshCap(x,y,64,54,58,pink,{dot:'#ffffff',sh:'bell',gill:'#fff2f6'});{const e=mshEl(x,y,64,54);for(let i=0;i<=15;i++){const a=Math.PI*i/15;tbDisc(e.x+Math.cos(a)*e.rx*.985,e.y+Math.sin(a)*e.ry*.92+2.4,5.2,4.4,i%2?'#ffd2e2':white,'rgba(150,70,100,.6)');}}
  // a ribbon on top, the sign of scissors, the mirror (its glint is live)
  {const p={x:t.x,y:t.y-3};for(const d of [-1,1]){c.beginPath();c.moveTo(p.x,p.y);c.bezierCurveTo(p.x+d*7,p.y-10,p.x+d*17,p.y-9,p.x+d*15,p.y);c.bezierCurveTo(p.x+d*17,p.y+8,p.x+d*7,p.y+7,p.x,p.y);c.fillStyle='#d84a80';c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.1;c.stroke();}tbDisc(p.x,p.y,4,4,'#ff9cc0',BN.ink);}
  {const p=C(Math.PI*.27)(0,46),s={x:p.x+3,y:p.y+14};bnLine([p,{x:s.x,y:s.y-9}],'#5b5560',1.6);tbDisc(s.x,s.y,9.5,9.5,'#ee7aa4',BN.ink);tbDisc(s.x,s.y,7.2,7.2,white);bnLine([{x:s.x-3.6,y:s.y-4.6},{x:s.x+3.4,y:s.y+2.6}],'#6a5a70',1.7);bnLine([{x:s.x+3.6,y:s.y-4.6},{x:s.x-3.4,y:s.y+2.6}],'#6a5a70',1.7);for(const d of [-4,4]){c.strokeStyle='#ee5a8c';c.lineWidth=1.4;c.beginPath();c.arc(s.x+d,s.y+4,1.8,0,7);c.stroke();}}
  {const p=P(bx1+10,byF+14);bnLine([{x:p.x-6,y:p.y+3},{x:p.x,y:p.y-6},{x:p.x+6,y:p.y+3}],BN.beam,2.6);tbDisc(p.x,p.y-24,9.4,18.4,BN.gold,BN.ink);const g=c.createLinearGradient(p.x-7,p.y-40,p.x+7,p.y-8);g.addColorStop(0,'#f4fbff');g.addColorStop(.5,'#a8d8ee');g.addColorStop(1,'#eefaff');tbDisc(p.x,p.y-24,7,15.6,g);}
  bnBush(bx0+6,byF+16,.7,12);mshTiny(bx1+2,by0+26,.8,pink);}
const mshStylistL=b=>{const G=hvStyGeo(b),C=mshOn(G.bx0+94,G.byF-34,40);return mshPts([[C(Math.PI*.44)(0,29)],[C(Math.PI*.1)(0,14),1],[mshOn(G.bx0+28,G.byF-36,26)(Math.PI*.42)(0,23)]]);};

/* ---- the Sigil Spire: one tall slender stalk under a wizard's hat of a cap, little rooms growing out of its side ---- */
const mshSpS=(cx,cy)=>a=>(u,h)=>{const r=43-17*Math.sqrt(Math.max(0,h-14)/122);return mshOn(cx,cy,r)(a)(u,h);}; // the stalk narrows upwards
function mshSpRoom(x,y,r,h,hh,col){const c=ctx,e=mshEl(x,y,r,h);c.beginPath();c.moveTo(e.x-e.rx,e.y);c.bezierCurveTo(e.x-e.rx*.8,e.y+r*.9,e.x-r*.15,e.y+r,e.x,e.y+r*1.35);c.bezierCurveTo(e.x+r*.15,e.y+r,e.x+e.rx*.8,e.y+r*.9,e.x+e.rx,e.y);c.closePath();c.fillStyle='#b9a6dc';c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.2;c.stroke();
  cbCyl(x,y,r,h,h+hh,cbRound(x,y,r,'#f3eafc'),null,BN.ink);bnLine(cbRing(x,y,r+.6,h+1,-Math.PI/4,Math.PI*.75,10),BN.gold,2.4);bnWin((u,k)=>mshOn(x,y,r)(Math.PI*.25)(u,k+h),0,4,hh*.3,hh*.3+7,{cool:1,frame:BN.gold});mshCap(x,y,r*1.62,h+hh-1,r*1.9,col,{few:1,sh:'cone',dot:'#a8f4ff',hi:'#ecfeff',gill:'#e0cff4'});}
function mshSpire(b){const G=spTwGeo(b),{cx,cy}=G,P=TB_P,c=ctx,v='#7a4cc8',on=mshSpS(cx,cy);mshGround(cx,cy,66);
  cbCyl(cx,cy,64,0,7,cbRound(cx,cy,64,'#a79eba'),'#c6bdd8',BN.ink);cbCyl(cx,cy,54,7,14,cbRound(cx,cy,54,'#b2a9c6'),'#d4cbe4',BN.ink);
  // the stalk
  {const lo=mshEl(cx,cy,45,14),hi=mshEl(cx,cy,26,138);c.beginPath();c.moveTo(hi.x-hi.rx,hi.y);c.bezierCurveTo(hi.x-hi.rx-1,hi.y+50,lo.x-lo.rx*.72,lo.y-42,lo.x-lo.rx,lo.y);c.ellipse(lo.x,lo.y,lo.rx,lo.ry,0,Math.PI,0,true);c.bezierCurveTo(lo.x+lo.rx*.72,lo.y-42,hi.x+hi.rx+1,hi.y+50,hi.x+hi.rx,hi.y);c.closePath();c.fillStyle=cbRound(cx,cy,40,'#f3eafc');c.fill();
    const g=c.createLinearGradient(0,hi.y,0,hi.y+40);g.addColorStop(0,'rgba(60,30,100,.42)');g.addColorStop(1,'rgba(60,30,100,0)');c.fillStyle=g;c.fill();c.strokeStyle=BN.ink;c.lineWidth=1.3;c.stroke();}
  // a vine of light winds up it
  for(const [h0,h1] of [[50,72],[92,112]]){const q=[];for(let i=0;i<=12;i++){const t=i/12;q.push(on(Math.PI*(.72-.94*t))(0,h0+(h1-h0)*t));}bnLine(q,'#6a9a58',3);bnLine(q,'#9ad07a',1.2);for(let i=1;i<12;i+=2){const p=q[i];tbDisc(p.x+2,p.y+3,3.2,2.2,'#7ab860');tbDisc(p.x,p.y-2.4,2.3,2.3,i%4===1?'#a8f4ff':'#ffd0f0','rgba(90,63,90,.6)');}}
  // the door under a gold arch, lanterns, windows up the stalk
  bnDoor((u,h)=>on(Math.PI*.36)(u,h+14),0,12,19,'#6a3fb8',{two:1,frame:BN.gold,iron:BN.gold});for(const u of [-20,20])tbLantern(on(Math.PI*.36)(u,42));for(const [a,h] of [[.27,78],[.1,54]])bnWin(on(Math.PI*a),0,4.8,h,h+9,{cool:1,frame:BN.gold});
  // the rooms growing out of its side
  mshSpRoom(cx-26,cy+30,14,56,20,'#9a62dc');mshSpRoom(cx+34,cy-16,13,74,19,'#5f7ae0');
  // the cap, gold beads along the brim
  mshCap(cx,cy,66,134,78,v,{sh:'cone',dot:'#a8f4ff',hi:'#ecfeff',gill:'#e0cff4'});{const e=mshEl(cx,cy,66,134);for(let i=0;i<=14;i++){const a=Math.PI*i/14;tbDisc(e.x+Math.cos(a)*e.rx*.985,e.y+Math.sin(a)*e.ry*.92+1.6,3,3,BN.gold,'#8a6a24');}}
  // four gold claws hold the crystal's place
  {const a=P(cx,cy,211);for(const d of [-1,1]){const z={x:a.x+d*9,y:a.y-15};c.beginPath();c.moveTo(a.x+d*2,a.y+3);c.quadraticCurveTo(a.x+d*16,a.y-3,z.x,z.y);c.lineCap='round';c.strokeStyle='#8a6a24';c.lineWidth=4.6;c.stroke();c.strokeStyle=BN.gold;c.lineWidth=2.8;c.stroke();c.lineCap='butt';}tbDisc(a.x,a.y+2,8,4,BN.gold,'#8a6a24');}
  mshTiny(cx+50,cy+40,1,'#5f7ae0');mshTiny(cx+38,cy+54,.7,'#9a62dc');}
const mshSpireL=b=>{const G=spTwGeo(b),on=mshSpS(G.cx,G.cy);return mshPts([[on(Math.PI*.36)(-20,42)],[on(Math.PI*.36)(20,42)],[on(Math.PI*.36)(0,24),1],[TB_P(G.cx,G.cy,G.top+30)],[on(Math.PI*.27)(0,83)],[on(Math.PI*.1)(0,59)],[TB_P(G.cx-26,G.cy+30,66)],[TB_P(G.cx+34,G.cy-16,83)]]);};

/* ---- the Festival Tent: a cap striped like candy ---- */
function mshTent(b){const G=hvTentGeo(b),{cx,cy,r,H,RH}=G,P=TB_P;mshGround(cx,cy,r);const C=mshHut(cx,cy,r*.74,H+4,{wall:'#fff6e0',stone:'#e8b0c4'}),A=C(Math.PI*.5);bnFill([A(-10,0),A(-10,24),A(0,33),A(10,24),A(10,0)],'#6a3a58',BN.ink);bnFill([A(-10,0),A(-10,26),A(-2,31),A(-15,4)],'#ff9cc0',BN.ink);bnFill([A(10,0),A(10,26),A(2,31),A(15,4)],'#ff9cc0',BN.ink);bnWin(C(Math.PI*.14),0,6,15,25,{fl:4});
  mshCap(cx,cy,r+10,H+2,RH-2,'#f0709c',{stripe:'#fff4dc',sh:'tent'});{const e=mshEl(cx,cy,r+10,H+2);for(let i=0;i<=13;i++){const a=Math.PI*i/13;tbDisc(e.x+Math.cos(a)*e.rx*.985,e.y+Math.sin(a)*e.ry*.92+2,4.4,4.4,['#ffd45a','#7ad0f0','#8edc7a'][i%3],BN.ink);}}
  const p=P(cx,cy,H+RH);bnLine([{x:p.x,y:p.y+2},{x:p.x,y:p.y-26}],BN.beam,2.4);tbDisc(p.x,p.y-27,3,3,BN.gold,BN.ink);hvTentTable(b);}
const mshTentL=b=>{const G=hvTentGeo(b),C=mshOn(G.cx,G.cy,G.r*.74);return mshPts([[C(Math.PI*.5)(0,14),1],[C(Math.PI*.14)(0,20)]]);};

/* ---- which building is drawn how: body, what moves (if other than before), lights at night, its sign [x, y in map pixels, height] ---- */
const MSH={shop:[mshStore,,mshStoreL,b=>[b.x*TILE+128,b.y*TILE+56,38]],smith:[mshSmith,mshSmithLive,mshSmithL,b=>{const G=mshSmG(b);return[G.x+8,G.y,40];}],job:[mshGuild,,mshGuildL,b=>{const G=tbGuildGeo(b);return[G.Xc,G.by0+46,42];}],heal:[mshChapel,mshChapelLive,mshChapelL,b=>{const G=mshChG(b);return[G.xc+6,G.yc-6,36];}],
  storage:[mshWare,mshWareLive,mshWareL,b=>{const G=tbWareGeo(b);return[G.xc,G.by0+38,62];}],warp:[mshWay,,mshWayL,b=>{const G=tbWayGeo(b);return[(G.sx0+G.sx1)/2+12,(G.sy0+G.syF)/2-8,42];}],arena:[mshArena,mshArenaLive,mshArenaL,b=>{const G=mshArG(b);return[G.gx+4,G.gy,40];}],keep:[mshKeep,,mshKeepL,b=>{const G=hvKeepGeo(b);return[(G.bx0+G.bx1)/2,(G.by0+G.byF)/2,92];}],
  stylist:[mshStylist,,mshStylistL,b=>{const G=hvStyGeo(b);return[G.bx0+94,G.byF-34,42];}],spire:[mshSpire,,mshSpireL,b=>{const G=spTwGeo(b);return[G.cx,G.cy,115];}],festival:[mshTent,,mshTentL,b=>{const G=hvTentGeo(b);return[G.cx,G.cy,30];}]};
for(const k in MSH){const T=TOWN_BLD[k],[body,live,lights,sign]=MSH[k];if(!T)continue;T.body=body;if(live)T.live=live;if(lights)T.lights=lights;
  if(sign)T.signAt=b=>{const [x,y,h]=sign(b);return[{name:b.name,x:x/TILE,w:0,y:y/TILE,h:0},h];};}
/* the next buildings, made ready before they come into view: a building used to be painted at the moment it first showed, a
   small hitch while walking. Now, when nothing else is going on, one at a time, nearest first */
const BNW={t:0,last:0};
const BNW_T=()=>zoneId==='town'?TOWN_BLD:zoneId==='capital'&&typeof CAP_BLD!=='undefined'?CAP_BLD:null,bnwBody=(T,b)=>{const t=T[b.kind]||(b.npc&&T[b.npc.role]);return t&&t.body?t:null;};
function bnWarm(){if(document.hidden||typeof Z==='undefined'||!Z||!Z.buildings||!P||!BNW_T()||BLD_CACHE.zone!==zoneId||window.__bldLive)return false;
  if(BLD_CACHE.map.size!==BNW.last){BNW.last=BLD_CACHE.map.size;return false;} // still filling: wait for a quiet moment
  let best=null,bd=1e9;for(const b of Z.buildings){if(b.side||BLD_CACHE.map.has(b.x+','+b.y)||!bldBox(b)||!bnwBody(BNW_T(),b))continue;const p=proj((b.x+b.w/2)*TILE,(b.y+b.h/2)*TILE),dx=Math.max(0,camX-p.x,p.x-camX-VW),dy=Math.max(0,camY-p.y,p.y-camY-VH),d=dx+dy;if(d<bd&&d<700){bd=d;best=b;}}
  if(!best)return false;const main=ctx,c=bnWarm.c||(bnWarm.c=document.createElement('canvas'));c.width=c.height=1;ctx=c.getContext('2d');try{const T=bnwBody(BNW_T(),best);bldCacheBlit(best,()=>T.body(best));}catch(e){}finally{ctx=main;}BNW.last=BLD_CACHE.map.size;return true;}
setInterval(()=>{if(typeof requestIdleCallback==='function')requestIdleCallback(d=>{if(d.timeRemaining()>4)bnWarm();},{timeout:900});else bnWarm();},350);
