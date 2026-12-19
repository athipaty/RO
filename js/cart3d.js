"use strict";
/* ================= the pushcart built in 3D, like the mounts (v2.3.518, user request: "improve the cart too, make it look more real like the ride") =================
   The cart is now a small 3D cart instead of a flat drawing in four directions:
   - it trails behind you on its shafts like a real handcart: when you turn it swings round after you along the path
     you walked, and it keeps its own heading (every angle, not four);
   - a plank box with corner posts and iron bands, faces drawn far side first, lit on top, darker on the shaded side;
   - two big spoked wheels on an axle that turn with the ground it covers (backwards when you back up);
   - two shafts run from the front of the box up to your hands, with a cross bar; when you stop, the front settles a
     little lower;
   - the load on top grows with what is in it: empty, a sack, then sacks and a crate, then piled high with a rope over it;
   - it jiggles over the ground as it rolls, leans a little into turns, and the wheels kick up dust; your own cart
     rumbles softly as it rolls;
   - it is drawn behind you, or in front of you when it is nearer the camera.
   Only the look changes. Original artwork, drawn in code. */
const C3={st:new Map(),snd:0};
const C3_L=40,C3_WR=8.5,C3_K=1.38; // tow length (map units), wheel radius and the cart's size // tow length (map units) and wheel radius
function c3State(key,p){let s=C3.st.get(key);
  if(!s){const d=typeof heroDir4==='function'?heroDir4(p):(p.back?(p.face<0?5:7):(p.face<0?3:1)),a=d*Math.PI/4;
    s={x:p.x-Math.cos(a)*C3_L,y:p.y-Math.sin(a)*C3_L,rot:0,th:a,w:0,t:now,lx:p.x,ly:p.y};if(C3.st.size>200)C3.st.clear();C3.st.set(key,s);}
  // the hitch follows the hero; the cart is pulled along at the end of its shafts
  const dt=Math.max(.001,Math.min(.1,now-s.t));s.t=now;
  if(Math.hypot(p.x-s.lx,p.y-s.ly)>200){const a=s.th;s.x=p.x-Math.cos(a)*C3_L;s.y=p.y-Math.sin(a)*C3_L;} // a warp: put it back behind you
  s.lx=p.x;s.ly=p.y;
  let vx=s.x-p.x,vy=s.y-p.y,d=Math.hypot(vx,vy)||1;const nx=p.x+vx/d*C3_L,ny=p.y+vy/d*C3_L,mv=Math.hypot(nx-s.x,ny-s.y);
  // which way it rolled: forward (toward the hero) or back
  const th=Math.atan2(p.y-ny,p.x-nx),fwd=((nx-s.x)*Math.cos(th)+(ny-s.y)*Math.sin(th))>=0?1:-1;
  s.rot+=fwd*mv/(C3_WR*C3_K);let da=th-s.th;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
  s.w+=((da/dt)-s.w)*(1-Math.exp(-dt*6));s.th=th;s.x=nx;s.y=ny;s.v=mv/dt;return s;}
function c3Load(p){if(p===P&&Array.isArray(P.cart)){const n=P.cart.length;return n===0?0:n<8?1:n<30?2:3;}return 2;}
function c3Rumble(v){if(typeof AU==='undefined'||!AU.ctx||!AU.sfx||typeof ws2Noise!=='function')return;if(now<C3.snd)return;C3.snd=now+.32;
  const t=AU.ctx.currentTime,k=Math.min(1,v/160);try{ws2Noise(t,.28,'lowpass',260,140,.05*k);if(Math.random()<.4)ws2Thump(t+Math.random()*.1,180+Math.random()*80,90,.05,.04*k,'triangle');}catch(e){}}

// draw the cart for hero p (the canvas is at the hero's place: p.x, p.y is the hero's feet on screen)
function drawCart3d(p){const key=p===P?'me':(p.name||'?'),s=c3State(key,p),c=ctx,mv=!!p.moving&&s.v>5;
  const H=proj(p.x,p.y),Cs=proj(s.x,s.y),ox=p.x+(Cs.x-H.x),oy=p.y+(Cs.y-H.y),cs=Math.cos(s.th),sn=Math.sin(s.th),I=typeof ISO!=='undefined'?ISO:.78;
  const jig=mv?Math.sin(s.rot*2.3)*.6+Math.sin(s.rot*5.1)*.3:0,roll=mv?Math.max(-.08,Math.min(.08,-s.w*.03)):0,lift=mv?2.5:0;
  // a point on the cart: a along it (+ toward the hero), b across (+ left), h up
  const pt=(a,b,h)=>{a*=C3_K;b*=C3_K;h*=C3_K;const hh=h+jig+roll*b*1.2+(a>4?(a-4)*.12*lift:0),wx=a*cs-b*sn,wy=a*sn+b*cs;return {x:ox+(wx-wy)*I,y:oy+(wx+wy)*I/2-hh,d:wx+wy};};
  const sideD=b=>pt(0,b,0).d-pt(0,0,0).d,OL='#2a1608';
  c.save();c.lineJoin='round';c.lineCap='round';
  // shadow
  {c.fillStyle='rgba(0,0,0,.24)';c.beginPath();for(let i=0;i<20;i++){const t=i/20*6.283,o=pt(-2+Math.cos(t)*17,Math.sin(t)*13,0);i?c.lineTo(o.x,o.y+1):c.moveTo(o.x,o.y+1);}c.closePath();c.fill();}
  const items=[];const add=(d,fn)=>items.push({d,fn});
  const quad=(q,fill,lw)=>{const o=q.map(v=>pt(...v));c.beginPath();o.forEach((v,i)=>i?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=OL;c.lineWidth=lw||1.2;c.stroke();return o;};
  const line=(a,b,col,w)=>{const A=pt(...a),B=pt(...b);c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(B.x,B.y);c.stroke();};
  const ball=(o,r,col,dark,light)=>{const g=c.createRadialGradient(o.x-r*.35,o.y-r*.45,r*.1,o.x,o.y,r*1.05);g.addColorStop(0,light);g.addColorStop(.55,col);g.addColorStop(1,dark);c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke();};
  // ---- box ----
  const A0=-13,A1=9,B=9,Z0=7,Z1=17;
  const faces=[
    {q:[[A0,-B,Z0],[A1,-B,Z0],[A1,-B,Z1],[A0,-B,Z1]],n:[0,-1],col:'#8a5a2c'},
    {q:[[A0,B,Z0],[A1,B,Z0],[A1,B,Z1],[A0,B,Z1]],n:[0,1],col:'#8a5a2c'},
    {q:[[A0,-B,Z0],[A0,B,Z0],[A0,B,Z1],[A0,-B,Z1]],n:[-1,0],col:'#7a4c22'},
    {q:[[A1,-B,Z0],[A1,B,Z0],[A1,B,Z1],[A1,-B,Z1]],n:[1,0],col:'#7a4c22'}];
  // the floor (seen only from above, under the load)
  add(pt(0,0,Z0).d-30,()=>{quad([[A0,-B,Z0],[A1,-B,Z0],[A1,B,Z0],[A0,B,Z0]],'#5a3818');});
  for(const f of faces){const ctr=pt((f.q[0][0]+f.q[2][0])/2,(f.q[0][1]+f.q[2][1])/2,Z0),facing=(pt(f.n[0],f.n[1],0).d-pt(0,0,0).d)>0;
    add(ctr.d+(facing?6:-6),()=>{const o=quad(f.q,facing?f.col:'#4a2c12');
      // planks and posts
      c.strokeStyle=facing?'rgba(50,28,10,.55)':'rgba(30,16,6,.5)';c.lineWidth=1;for(const k of [.34,.67]){const a=pt(...f.q[0].map((v,i)=>v+(f.q[3][i]-f.q[0][i])*k)),b=pt(...f.q[1].map((v,i)=>v+(f.q[2][i]-f.q[1][i])*k));c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
      if(facing){c.strokeStyle='rgba(255,230,180,.18)';c.lineWidth=1.4;c.beginPath();c.moveTo(o[3].x,o[3].y+1);c.lineTo(o[2].x,o[2].y+1);c.stroke();
        // iron band near each end
        for(const k of [.12,.88]){const a=pt(...f.q[0].map((v,i)=>v+(f.q[1][i]-f.q[0][i])*k)),b=pt(...f.q[3].map((v,i)=>v+(f.q[2][i]-f.q[3][i])*k));c.strokeStyle='#3a3a40';c.lineWidth=1.8;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();
          c.fillStyle='#9a9aa4';for(const t of [.25,.75]){c.beginPath();c.arc(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,.8,0,7);c.fill();}}}});}
  // the rim along the top edges
  add(pt(0,0,Z1).d+20,()=>{for(const [a,b] of [[[A0,-B,Z1],[A1,-B,Z1]],[[A0,B,Z1],[A1,B,Z1]],[[A0,-B,Z1],[A0,B,Z1]],[[A1,-B,Z1],[A1,B,Z1]]]){line(a,b,OL,3.2);line(a,b,'#a8743c',1.8);}});
  // ---- the load ----
  const ld=c3Load(p);
  if(ld>0)add(pt(0,0,Z1).d+21,()=>{
    if(ld>=2){const cr=[[-10,-6,Z1-1],[-1,-6,Z1-1],[-1,3,Z1-1],[-10,3,Z1-1]],top=cr.map(v=>[v[0],v[1],v[2]+8]);
      // a crate: top and the two faces that face the camera
      for(const [i,j] of [[0,1],[1,2],[2,3],[3,0]]){const mid=[(cr[i][0]+cr[j][0])/2,(cr[i][1]+cr[j][1])/2],n=[mid[0]+5.5,mid[1]+1.5]; // outward from the crate's middle
        if(pt(mid[0]+n[0]*.1,mid[1]+n[1]*.1,0).d>pt(mid[0],mid[1],0).d)quad([cr[i],cr[j],top[j],top[i]],'#b08048');}
      quad(top,'#c8985a');line(top[0],top[2],'rgba(60,34,14,.6)',1);line(top[1],top[3],'rgba(60,34,14,.6)',1);}
    const sacks=ld===1?[[-3,0,Z1+2,6]]:ld===2?[[4,2,Z1+2,5.8],[3,-5,Z1+1.5,5]]:[[4,3,Z1+2,6],[3,-5,Z1+1.5,5.4],[-5,4,Z1+9,5.6],[-3,-3,Z1+10,5.2],[1,0,Z1+15,4.8]];
    const sorted=sacks.map(q=>({q,o:pt(q[0],q[1],q[2])})).sort((a,b)=>a.o.d-b.o.d);
    for(const {q,o} of sorted){ball(o,q[3],'#c8b080','#8a7448','#f0e4c0');const t=pt(q[0],q[1],q[2]+q[3]*.85);c.fillStyle='#8a7448';c.beginPath();c.ellipse(t.x,t.y,1.8,1,0,0,7);c.fill();}
    if(ld>=3){c.strokeStyle='#6a4a22';c.lineWidth=1.4;for(const b of [-4,4]){const a0=pt(A0+2,b,Z1),m=pt(-2,b*.6,Z1+19),a1=pt(A1-2,b,Z1);c.beginPath();c.moveTo(a0.x,a0.y);c.quadraticCurveTo(m.x,m.y,a1.x,a1.y);c.stroke();}}});
  // ---- wheels: one on each side, spokes turning with the ground ----
  for(const b of [-1,1]){const wb=b*(B+2.5),facing=sideD(b)>0;
    add(pt(-2,wb,0).d+(facing?40:-40),()=>{const R=C3_WR,ax=-2,az=R,rim=[],inn=[];for(let i=0;i<18;i++){const t=i/18*6.283;rim.push(pt(ax+Math.cos(t)*R,wb,az+Math.sin(t)*R));inn.push(pt(ax+Math.cos(t)*R*.78,wb,az+Math.sin(t)*R*.78));}
      const ring=(o)=>{c.beginPath();o.forEach((v,i)=>i?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();};
      // the tyre (iron), the wooden felloe
      ring(rim);c.strokeStyle=OL;c.lineWidth=4.6;c.stroke();c.strokeStyle=facing?'#4a4a52':'#2a2a30';c.lineWidth=2.6;c.stroke();
      ring(inn);c.strokeStyle=facing?'#8a5a2c':'#4a2c12';c.lineWidth=2;c.stroke();
      // spokes
      c.strokeStyle=facing?'#a8743c':'#5a3818';c.lineWidth=1.5;for(let k=0;k<6;k++){const t=-s.rot+k*Math.PI/3,e=pt(ax+Math.cos(t)*R*.78,wb,az+Math.sin(t)*R*.78),h=pt(ax,wb,az);c.beginPath();c.moveTo(h.x,h.y);c.lineTo(e.x,e.y);c.stroke();}
      const h=pt(ax,wb,az);c.fillStyle=facing?'#5a5a64':'#2a2a30';c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.arc(h.x,h.y,2.2,0,7);c.fill();c.stroke();
      if(facing){c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(h.x-.6,h.y-.6,.8,0,7);c.fill();}});}
  // the axle under the box
  add(pt(-2,0,0).d-35,()=>{line([-2,-(B+2.5),C3_WR],[-2,B+2.5,C3_WR],OL,3);line([-2,-(B+2.5),C3_WR],[-2,B+2.5,C3_WR],'#4a4a52',1.6);});
  // ---- shafts to the hero's hands, with a cross bar ----
  const handY=p.y-15,hand=(b)=>({x:p.x+(pt(0,b,0).x-pt(0,0,0).x)*.35,y:handY});
  add(pt(A1,0,Z1).d+(pt(A1+10,0,0).d>pt(0,0,0).d?25:-25),()=>{const ends=[];for(const b of [-6,6]){const a0=pt(A1,b,Z1-3),e=hand(b);ends.push(e);
      c.strokeStyle=OL;c.lineWidth=3.4;c.beginPath();c.moveTo(a0.x,a0.y);c.lineTo(e.x,e.y);c.stroke();c.strokeStyle='#9a6a34';c.lineWidth=2;c.stroke();}
    c.strokeStyle=OL;c.lineWidth=3;c.beginPath();c.moveTo(ends[0].x,ends[0].y);c.lineTo(ends[1].x,ends[1].y);c.stroke();c.strokeStyle='#b8844a';c.lineWidth=1.6;c.stroke();});
  items.sort((a,b)=>a.d-b.d);for(const it of items){try{it.fn();}catch(e){}}
  c.restore();
  // dust from the wheels, and the rumble of your own cart
  if(mv){if(typeof MART!=='undefined'&&MART.dust&&Math.random()<.35){const b=Math.random()<.5?-1:1,w=pt(-2+rnd(-1.5,1.5),b*(B+2.5),0),sx=w.x-p.x,sy=w.y-p.y;/* pt gives screen px around the hero, the dust layer wants a world spot: turn it back so the puff sits under the wheel */MART.dust.push({x:p.x+(sx/I+2*sy/I)/2,y:p.y+(2*sy/I-sx/I)/2,t0:now,r:rnd(2,3.5)});}
    if(p===P)c3Rumble(s.v);}}

// the cart in front of the hero when it is nearer the camera, behind otherwise (js/cart.js asks cartHeading which)
if(typeof drawCart==='function'){
  cartHeading=function(p){const key=p===P?'me':(p.name||'?'),s=C3.st.get(key);if(!s)return 1;return (s.x+s.y)>(p.x+p.y)+2?5:1;};
  drawCart=function(p){try{drawCart3d(p);}catch(e){}};}
