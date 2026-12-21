"use strict";
/* ================= golems that look like themselves (v2.3.573, user request: "a few golem bosses look similar, make them
   totally different") =================
   The stone giants were all one blocky man in different colours. Each now has a body of its own:
     Geode Colossus      a round boulder cracked open on a glowing violet geode, crystals growing from its back,
                         short stumpy legs and crystal-cluster fists
     Canyon Tyrant       low and wide like a crab: a shell of banded canyon rock in three layers, four short legs,
                         its head tucked under the front, and two huge arms it walks on, knuckles down
     Ash Colossus        a walking furnace: a tall brick-and-ash body, a glowing furnace mouth for a face, a chimney
                         pouring smoke, long thin arms ending in shovel blades
     Rustbound Foreman   a riveted boiler tank on thin pipe legs with piston knees, a pressure gauge, a smokestack,
                         a lamp on a stalk for a head, a crane arm with a hook and a three-claw grabber
   The HP bar, see-through, attack timing, sounds and size stay the other 3D bosses' (js/boss3d.js, js/giant3d.js).
   All original artwork, drawn in code. G2_ON=false brings back the block giants. Loaded after js/giant3d.js. */
let G2_ON=true;
function drawGolem2(p,B,O){const OL=B.OL||'#1a1410',c=ctx,x=p.x,y=p.y,mv=!!p.moving,th=m3Heading(O.key,p),cs=Math.cos(th),sn=Math.sin(th),Z=B.Z||1.32;
  const toW=n=>[n[0]*cs-n[1]*sn,n[0]*sn+n[1]*cs,n[2]];
  const pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return{x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy+h*.5};};
  const sideD=b=>pt(0,b,0).d-pt(0,0,0).d,frontD=pt(1,0,0).d-pt(0,0,0).d; // frontD>0: it faces you
  const cm=B3.cur,ba=cm&&cm._b3atk!=null?now-cm._b3atk:9,u=ba<B3_ATK_DUR?ba/B3_ATK_DUR:1;
  const raise=u<.42?Math.sin(Math.min(1,u/.36)*Math.PI/2):u<.55?1-(u-.42)/.13*1.25:Math.max(0,-.25*(1-(u-.55)/.45)),slam=u>=.42&&u<1?Math.max(0,1-Math.abs(u-.55)/.25):0;
  const angry=!!(cm&&cm.aggroed),ph=mv?now*(B.pace||4.2):0;
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0),w=B.shadow||17;c.fillStyle='rgba(0,0,0,.26)';c.beginPath();c.ellipse(g.x,g.y,w*Z*1.1,w*Z*.5,0,0,7);c.fill();}
  const items=[];const add=(d,fn)=>items.push({d,fn});
  function box(cen,A,Bv,C,col,o){o=o||{};const corners=[];for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])corners.push(g3Add(cen,g3Add(g3Mul(A,i),g3Add(g3Mul(Bv,j),g3Mul(C,k)))));
    const F=[[A,[4,5,7,6]],[g3Mul(A,-1),[0,2,3,1]],[Bv,[2,6,7,3]],[g3Mul(Bv,-1),[0,1,5,4]],[C,[1,3,7,5]],[g3Mul(C,-1),[0,4,6,2]]];
    add(pt(...cen).d+(o.dz||0),()=>{const sc=corners.map(q=>pt(...q));
      for(const [n0,idx] of F){const n=g3Nrm(toW(n0));if(n[0]+n[1]+n[2]*.75<=.02)continue;
        const lum=n[2]*.42-(n[0]-n[1])*.2+(o.lit||0);c.fillStyle=g3Tone(col,Math.max(-.6,Math.min(.6,lum)));
        c.beginPath();idx.forEach((ii,t)=>t?c.lineTo(sc[ii].x,sc[ii].y):c.moveTo(sc[ii].x,sc[ii].y));c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();
        if(o.face)try{o.face(idx.map(ii=>sc[ii]),n0,n);}catch(e){}}});
    return corners;}
  function seg(p0,p1,w,t,col,o){const U=g3Mul(g3Sub(p1,p0),.5),cen=g3Add(p0,U),side=[0,1,0];let V=g3Sub(side,g3Mul(U,g3Dot(side,U)/g3Dot(U,U)));V=g3Mul(g3Nrm(V),w/2);
    const Wv=g3Mul(g3Nrm(g3Cross(U,V)),t/2);return box(cen,U,V,Wv,col,o);}
  const cube=(cen,ha,hb,hh,col,o)=>box(cen,[ha,0,0],[0,hb,0],[0,0,hh],col,o);
  // a round lump, lit from the top left (sy squashes it, rx stretches it sideways)
  function ball(cen,r,col,o){o=o||{};add(pt(...cen).d+(o.dz||0),()=>{const q=pt(...cen),R=r*Z,ry=R*(o.sy||1);
    const g=c.createRadialGradient(q.x-R*.35,q.y-ry*.4,R*.1,q.x,q.y,R*1.05);g.addColorStop(0,o.light||g3Tone(col,.35));g.addColorStop(.55,col);g.addColorStop(1,o.dark||g3Tone(col,-.45));
    c.fillStyle=g;c.beginPath();c.ellipse(q.x,q.y,R,ry,0,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=o.lw||1.3;c.stroke();if(o.after)try{o.after(q,R,ry);}catch(e){}});}
  // an upright round drum (a tank, a chimney, a pipe stub): base centre, radius, height
  function cyl(base,r,h,col,o){o=o||{};const top=[base[0],base[1],base[2]+h];add(pt(base[0],base[1],base[2]+h/2).d+(o.dz||0),()=>{const b=pt(...base),t=pt(...top),R=r*Z,ry=R*.5;
    const g=c.createLinearGradient(b.x-R,0,b.x+R,0);g.addColorStop(0,g3Tone(col,.22));g.addColorStop(.45,col);g.addColorStop(1,g3Tone(col,-.48));
    c.fillStyle=g;c.beginPath();c.moveTo(t.x-R,t.y);c.lineTo(b.x-R,b.y);c.ellipse(b.x,b.y,R,ry,0,Math.PI,0,true);c.lineTo(t.x+R,t.y);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
    if(!o.noTop){c.fillStyle=o.top||g3Tone(col,.28);c.beginPath();c.ellipse(t.x,t.y,R,ry,0,0,7);c.fill();c.stroke();}
    if(o.after)try{o.after(b,t,R,ry);}catch(e){}});}
  const G={add,pt,box,seg,cube,ball,cyl,c,OL,mv,ph,u,raise,slam,angry,sideD,frontD,Z,L:B.L,B};
  try{B.g2(G);}catch(e){}
  items.sort((A,Bb)=>A.d-Bb.d);for(const it of items){try{it.fn();}catch(e){}}
  c.restore();return 1;}
// a jagged hole drawn round a point on screen (the geode's opening, a furnace mouth)
function g2Jag(c,o,rx,ry,n,seed,fill,OL){const r=seeded(seed||3);c.beginPath();for(let i=0;i<n;i++){const a=i/n*6.283,k=.72+r()*.4;const px=o.x+Math.cos(a)*rx*k,py=o.y+Math.sin(a)*ry*k;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();
  c.fillStyle=fill;c.fill();if(OL){c.strokeStyle=OL;c.lineWidth=1.3;c.stroke();}}

Object.assign(BOSS3D.geodecolossus,{pace:4.6,shadow:18,g2:G=>{const {pt,seg,cube,ball,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1.6:Math.sin(now*1.6)*.3,cz=21+bob-slam*2,cx=slam*2;
  // short stumpy legs
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.6:0,fa=s*4,dk=sideD(b)<0,col=dk?'#2e2440':'#463a58';
    seg([0,b*7,cz-8],[fa,b*7.6,3+lift],7.5,7.5,col,{dz:dk?-6:0});cube([fa+1.5,b*7.6,1.6+lift],5,4.2,1.6,'#2a2238',{dz:dk?-6:0});}
  // the boulder
  ball([cx,0,cz],15,'#4e4262',{dark:'#241c30',light:'#7a6c8c',lw:1.5,after:(q,R)=>{
    // rough rock: darker flat patches and cracks over the shell
    const r=seeded(9);c.strokeStyle='rgba(20,12,30,.55)';c.lineWidth=1.1;for(let i=0;i<6;i++){const a=r()*6.28,d=r()*.75*R,x0=q.x+Math.cos(a)*d,y0=q.y+Math.sin(a)*d;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+(r()-.5)*R*.5,y0+(r()-.5)*R*.4);c.lineTo(x0+(r()-.5)*R*.6,y0+(r()-.2)*R*.5);c.stroke();}
    c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.ellipse(q.x-R*.35,q.y-R*.45,R*.4,R*.22,-.4,0,7);c.fill();}});
  // the geode opening on its front, crystals inside, two eyes in the dark
  const fo=[cx+13.2,0,cz+1.5];
  if(frontD>-.2)add(pt(...fo).d+2,()=>{const o=pt(...fo),k=Math.max(.35,Math.min(1,frontD*1.25+.35)),rx=9*G.Z*k,ry=10.5*G.Z,p=.75+.25*Math.sin(now*2.2);
    g2Jag(c,o,rx+2.2,ry+2.2,16,5,'#2a1e3a',OL);g2Jag(c,o,rx,ry,14,7,'#140a20');B3.glow(c,o,14*p,'rgba(170,110,255,.95)',.75);
    for(let i=0;i<11;i++){const a=i/11*6.283+.3,d=.55+.2*((i*7)%3)/2,bx=o.x+Math.cos(a)*rx*d,by=o.y+Math.sin(a)*ry*d,tx=o.x+Math.cos(a)*rx*.12,ty=o.y+Math.sin(a)*ry*.12,w=2.2*G.Z*(.7+((i*5)%3)*.15);
      const dx=tx-bx,dy=ty-by,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;c.beginPath();c.moveTo(bx+nx,by+ny);c.lineTo(bx+dx*.75+nx*.6,by+dy*.75+ny*.6);c.lineTo(bx+dx,by+dy);c.lineTo(bx+dx*.75-nx*.6,by+dy*.75-ny*.6);c.lineTo(bx-nx,by-ny);c.closePath();
      c.fillStyle=i%2?'#b48cff':'#8a5ad8';c.fill();c.strokeStyle='#2a1440';c.lineWidth=.7;c.stroke();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(bx,by);c.lineTo(bx+dx*.75+nx*.5,by+dy*.75+ny*.5);c.lineTo(bx+dx,by+dy);c.closePath();c.fill();}
    for(const s of [-1,1]){const e={x:o.x+s*rx*.32,y:o.y-ry*.42};B3.glow(c,e,6,'rgba(230,200,255,.95)',.9*p);c.fillStyle='#f6eaff';c.beginPath();c.ellipse(e.x,e.y,1.8,1.2,0,0,7);c.fill();}});
  // crystals growing from its back and shoulders
  add(pt(cx-6,0,cz+12).d-1,()=>{for(const [a,b,h,l,w] of [[-4,0,11,15,2.8],[-7,-5,8,11,2.2],[-6,5,9,12,2.3],[-10,-1,4,9,1.9],[-2,-9,7,8,1.7],[-1,9,7,9,1.8]])
    g3Spike(G,[cx+a,b,cz+h],[cx+a-4,b*1.35,cz+h+l],w,'#a07ae8','rgba(240,220,255,.6)');});
  // stubby arms with crystal-cluster fists
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*3:Math.sin(now*1.4+b)*.5,R=Math.max(-.3,raise),dk=sideD(b)<0,col=dk?'#2e2440':'#463a58',dz=dk?-8:6;
    const sh=[cx+2,b*13.5,cz+3],hd=[cx+6+sw+R*1+slam*6,b*(16-R*6-slam*3),cz-8+R*30-slam*10];seg(sh,hd,6,6,col,{dz});
    ball(hd,4.6,'#8a5ad8',{dz:dz+1,light:'#d8c0ff',dark:'#3a1c68'});
    add(pt(...hd).d+dz+1.5,()=>{for(const [da,db,dh] of [[1,0,3],[0,1.5,2],[1.5,-1.5,1.5]])g3Spike(G,[hd[0]+da,hd[1]+db,hd[2]+dh-1],[hd[0]+da+1,hd[1]+db*1.6,hd[2]+dh+3.5],1.1,'#c8a8ff','rgba(255,255,255,.55)');});}
  if(slam>.3)g3Motes(G,[cx+14,0,1],8,'rgba(200,170,255,.8)',1.4,10,14,1.2);
  add(9e3,()=>{const t=now%2.4;if(t<.3){const o=pt(cx-8,0,cz+27);c.globalAlpha=B3.ga*(1-t/.3);c.fillStyle='#ffffff';c.beginPath();c.arc(o.x,o.y,2.2,0,7);c.fill();c.globalAlpha=B3.ga;}});}});

Object.assign(BOSS3D.canyontyrant,{pace:5,shadow:22,g2:G=>{const {pt,seg,cube,ball,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph*2))*.8:Math.sin(now*1.5)*.3,base=13+bob-slam*1.5,lean=slam*2-raise*1.5;
  // four short legs at the corners, opposite corners together
  for(const [a,b,o] of [[-8,-1,0],[-8,1,Math.PI],[5,-1,Math.PI],[5,1,0]]){const s=mv?Math.sin(ph+o):0,lift=mv?Math.max(0,Math.cos(ph+o))*2.2:0,fa=a+s*3,bb=b*11,dk=sideD(b)<0;
    seg([a,bb,base],[fa+1,b*12.5,2+lift],6,6,dk?'#6a3018':'#94482a',{dz:dk?-8:0});cube([fa+1.5,b*12.5,1.4+lift],3.6,3.4,1.4,'#5a2814',{dz:dk?-8:0});}
  // the shell: three layers of banded canyon rock, each a little smaller
  const bands=['#a85030','#d0844e','#b8603a','#e0a070'];
  cube([lean*.3,0,base+3],13,14.5,3.4,bands[0],{face:(q,n0)=>{if(Math.abs(n0[2])<.5){g3Crack(c,q,[[0,.5],[.4,.55],[.7,.45],[1,.5]],'rgba(255,220,180,.35)',1.2);}}});
  cube([lean*.4-1,0,base+8.6],10.8,12,2.6,bands[1]);
  cube([lean*.5-2,0,base+13],8.4,9.2,2.2,bands[2]);
  cube([lean*.6-3,0,base+16.6],5.6,6,1.6,bands[3]);
  // a jagged crown of stone along the top
  add(pt(lean*.6-3,0,base+18).d+1,()=>{for(const [a,b,l] of [[-5,-4,5],[-3,0,7],[-5,4,5.5],[0,-2.5,4],[0,2.5,4.5]])g3Spike(G,[lean*.6-3+a,b,base+17.8],[lean*.6-4+a,b*1.15,base+17.8+l],1.6,'#c87048','rgba(255,220,180,.35)');});
  // the head tucked under the front edge, a jaw that drops open for the attack
  const hx=lean+15,hz=base+1,jaw=Math.max(0,raise)*2.4+slam*1.2+(G.angry&&!mv?.6+Math.sin(now*3)*.4:0);
  cube([hx,0,hz],3.6,6,3,'#9a4a2a',{face:(q,n0)=>{if(n0[0]>.5)g3Eyes(c,q,'#fff0a0','rgba(255,160,60,.95)',.9);}});
  cube([hx+.6,0,hz-3.4-jaw],3.2,5.4,1.2,'#7a3820',{face:(q,n0)=>{if(n0[2]>.5||n0[0]>.5){c.fillStyle='#f0e0c0';for(const s of [.2,.4,.6,.8]){const o=g3On(q,s,.85);c.beginPath();c.moveTo(o.x-1,o.y);c.lineTo(o.x+1,o.y);c.lineTo(o.x,o.y-2);c.closePath();c.fill();}}}});
  // two huge arms it walks on, knuckles down; for the attack both fists go up and crash down in front
  for(const b of [-1,1]){const o=b>0?Math.PI*.5:Math.PI*1.5,s=mv?Math.sin(ph+o):0,lift=mv?Math.max(0,Math.cos(ph+o))*3:0,R=Math.max(-.2,raise),dk=sideD(b)<0,col=dk?'#6a3018':'#a85434',dz=dk?-9:7;
    const sh=[lean+8,b*14,base+5],el=[lean+12+s*2,b*(19-R*4),base-1+R*20],fs=[lean+16+s*5+R*-2+slam*8,b*(17-R*7-slam*2),2.6+lift+R*34-slam*0];
    cube(sh,4.6,4.4,4.2,'#b8603a',{dz:dz-1});seg(sh,el,7,7,col,{dz});seg(el,fs,7.6,7.4,col,{dz:dz+.5});
    cube(fs,4.8,4.8,4,'#7a3a22',{dz:dz+1,face:(q,n0)=>{if(n0[2]>.5)g3Crack(c,q,[[.1,.3],[.5,.4],[.9,.3]],'rgba(255,220,180,.3)',1);}});}
  if(mv||slam>.2)g3Motes(G,[lean+16,0,1],7,'rgba(200,150,100,.8)',2.2,9,14,.9);}});

Object.assign(BOSS3D.ashcolossus,{pace:3.8,shadow:17,g2:G=>{const {pt,seg,cube,cyl,ball,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1.1:Math.sin(now*1.6)*.3,hip=11+bob,lean=(mv?1.2:0)+slam*2.5-Math.max(0,raise)*1.2,glow=.7+.3*Math.sin(now*2.4)+slam*.3;
  // short thick legs
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.6:0,fa=s*4.2,dk=sideD(b)<0,col=dk?'#2e2a2a':'#4a4444';
    seg([0,b*6,hip],[fa,b*6.4,2.6+lift],8,8,col,{dz:dk?-5:0});cube([fa+1.4,b*6.4,1.5+lift],5,4.6,1.5,'#262222',{dz:dk?-5:0});}
  // the furnace: a squat base, a tall body of ash bricks, a mouth glowing on the front
  cube([lean*.3,0,hip+2.5],7.5,10,2.8,'#3a3434');
  cube([lean*.6,0,hip+15],7.6,9.6,10.5,'#5e5656',{face:(q,n0)=>{
    // brick courses and glowing seams on every side
    c.strokeStyle='rgba(20,16,16,.45)';c.lineWidth=.8;for(const t of [.2,.4,.6,.8]){const a=g3On(q,0,t),b=g3On(q,1,t);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    for(let r=0;r<4;r++)for(const s of r%2?[.25,.75]:[.5]){const a=g3On(q,s,.2*r+.2),b=g3On(q,s,.2*r+.4);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    if(n0[0]>.5){const m0=g3On(q,.2,.12),m1=g3On(q,.8,.12),m2=g3On(q,.8,.52),m3=g3On(q,.2,.52),top=g3On(q,.5,.68);
      c.beginPath();c.moveTo(m0.x,m0.y);c.lineTo(m1.x,m1.y);c.lineTo(m2.x,m2.y);c.quadraticCurveTo(top.x,top.y,m3.x,m3.y);c.closePath();
      const g=c.createLinearGradient(0,m2.y,0,m0.y);g.addColorStop(0,`rgba(255,210,90,${Math.min(1,glow)})`);g.addColorStop(1,`rgba(255,90,20,${Math.min(1,glow)})`);c.fillStyle=g;c.fill();c.strokeStyle='#1a1210';c.lineWidth=1.4;c.stroke();
      B3.glow(c,g3On(q,.5,.32),16*glow,'rgba(255,130,30,.9)',.7);
      c.strokeStyle='#241c1a';c.lineWidth=1.3;for(const s of [.35,.5,.65]){const a=g3On(q,s,.12),b=g3On(q,s,.5);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
      // two hot coals for eyes above the mouth
      for(const s of [.3,.7]){const o=g3On(q,s,.8);B3.glow(c,o,6,'rgba(255,120,30,.95)',.9*glow);c.fillStyle='#ffe080';c.beginPath();c.ellipse(o.x,o.y,1.7,1.1,0,0,7);c.fill();}}
    else g3Crack(c,q,[[.3,.05],[.4,.4],[.3,.7],[.45,.95]],`rgba(255,120,30,${glow*.8})`,1.3);}});
  // a sloped top and the chimney pouring smoke
  cube([lean*.6-.5,0,hip+26.6],6,8,1.2,'#4a4444');
  cyl([lean*.6-2,0,hip+27.6],3.6,12,'#3e3838',{top:'#1a1414',after:(b,t,R,ry)=>{c.fillStyle='rgba(255,120,30,.55)';c.beginPath();c.ellipse(t.x,t.y,R*.7,ry*.7,0,0,7);c.fill();
    c.strokeStyle='rgba(20,16,16,.5)';c.lineWidth=.8;for(const k of [.3,.6]){const yy=b.y+(t.y-b.y)*k;c.beginPath();c.moveTo(b.x-R,yy);c.lineTo(b.x+R,yy);c.stroke();}}});
  g3Motes(G,[lean*.6-2,0,hip+40],9,'rgba(80,76,76,.6)',4,30,9,.22);g3Motes(G,[lean*.6-2,0,hip+40],5,'#ffb040',.8,22,6,.5);
  // long thin arms down to shovel blades
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*4:Math.sin(now*1.3+b)*.6,R=Math.max(-.3,raise),dk=sideD(b)<0,col=dk?'#2e2a2a':'#4e4848',dz=dk?-7:16;
    const sh=[lean*.6,b*12.6,hip+22],el=[lean+2.5+sw*.4+R*2,b*(16.5-R*2),hip+11+R*16],hd=[lean+5+sw+slam*7,b*(15.5-R*4-slam*3),5+R*36-slam*4];
    ball(sh,4.4,'#5a5454',{dz:dz-1});seg(sh,el,5,5,col,{dz});seg(el,hd,4.6,4.6,col,{dz:dz+.5});ball(el,2.8,'#3a3434',{dz:dz+.6});
    const bl=g3Add(hd,[4,0,-3.5]);box(g3Mul(g3Add(hd,bl),.5),[2.4,0,-2.2],[0,4.4,0],[.6,0,.6],'#2a2424',{dz:dz+1,lit:.1,face:(q,n0)=>{c.strokeStyle='rgba(255,140,40,.5)';c.lineWidth=1;const a=g3On(q,.1,.1),e=g3On(q,.9,.1);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}});}
  g3Motes(G,[lean*.6+7,0,hip+8],5,'#ffb040',.7,14,8,.6);}});

Object.assign(BOSS3D.rustforeman,{pace:5.4,shadow:17,Z:1.7,g2:G=>{const {pt,seg,cube,cyl,ball,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1.2:Math.sin(now*2.2)*.25,hip=16+bob,lean=slam*2,rust='#a8603a',iron='#5a4a40';
  // thin pipe legs, piston knees that puff steam, broad flat feet
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*3:0,fa=s*5,dk=sideD(b)<0,col=dk?'#3a3028':iron,dz=dk?-5:0;
    const kn=[fa*.4+2.5,b*6.5,hip*.52+lift*.5],ft=[fa,b*6.5,2+lift];seg([0,b*5.5,hip],kn,2.6,2.6,col,{dz});seg(kn,ft,2.4,2.4,col,{dz});
    ball(kn,2.4,'#8a7a6a',{dz:dz+.5});cube([fa+1.6,b*6.5,1.2+lift],4.6,3,1.2,'#3a3028',{dz});
    if(mv&&lift>2.6)g3Motes(G,kn,3,'rgba(230,230,230,.6)',1.4,6,4,1.4);}
  // the boiler: a riveted tank with bands, a gauge on the front
  cyl([lean*.3,0,hip-1],9.5,17,rust,{top:'#8a4a2a',after:(b,t,R,ry)=>{c.strokeStyle='#5a2e18';c.lineWidth=2;for(const k of [.18,.82]){const yy=b.y+(t.y-b.y)*k;c.beginPath();c.ellipse(b.x,yy,R,ry,0,0,Math.PI);c.stroke();}
      c.fillStyle='#e0a070';for(const k of [.18,.82])for(let i=1;i<8;i++){const a=i/8*Math.PI,yy=b.y+(t.y-b.y)*k;c.beginPath();c.arc(b.x+Math.cos(a)*R*.98,yy+Math.sin(a)*ry,.9,0,7);c.fill();}
      c.fillStyle='rgba(90,50,20,.35)';for(const [dx,dy,r] of [[-.4,.5,3],[.3,.3,2.2],[.5,.7,2.6]]){c.beginPath();c.ellipse(b.x+dx*R,b.y+(t.y-b.y)*dy,r*1.4,r,0,0,7);c.fill();}}});
  if(frontD>-.3)add(pt(lean*.3+9.5,0,hip+8).d+3,()=>{const o=pt(lean*.3+9.6,0,hip+9),k=Math.max(.4,Math.min(1,frontD*1.2+.4)),r=4.2*G.Z;
    c.fillStyle='#e8e0c8';c.strokeStyle='#3a2414';c.lineWidth=1.4;c.beginPath();c.ellipse(o.x,o.y,r*k,r,0,0,7);c.fill();c.stroke();
    c.strokeStyle='#c0282a';c.lineWidth=1.2;const na=-2.4+Math.sin(now*3)*.25+slam*1.6+(G.angry?.6:0);c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o.x+Math.cos(na)*r*.8*k,o.y+Math.sin(na)*r*.8);c.stroke();
    // the furnace grate under the gauge
    const g=pt(lean*.3+9.4,0,hip+3);const p=.7+.3*Math.sin(now*3.2);B3.glow(c,g,9,`rgba(255,140,40,${p})`,.9);c.fillStyle='#1a0c06';c.fillRect(g.x-4*k*G.Z,g.y-2*G.Z,8*k*G.Z,4*G.Z);
    c.strokeStyle=`rgba(255,160,60,${p})`;c.lineWidth=1;for(const s of [-.5,0,.5]){c.beginPath();c.moveTo(g.x+s*6*k*G.Z,g.y-1.6*G.Z);c.lineTo(g.x+s*6*k*G.Z,g.y+1.6*G.Z);c.stroke();}});
  // a domed lid, a smokestack, a lamp on a stalk for a head
  ball([lean*.3,0,hip+16.5],7.4,'#8a4a2a',{sy:.55,dz:1});
  cyl([lean*.3-4.5,-4,hip+16],2,11,'#3a3028',{top:'#140c08'});g3Motes(G,[lean*.3-4.5,-4,hip+28],7,'rgba(70,64,60,.55)',2.6,22,5,.35);
  seg([lean*.3+2,0,hip+19],[lean*.3+4.5,0,hip+25],1.4,1.4,iron,{dz:2});
  ball([lean*.3+5,0,hip+26.5],2.8,'#c8a040',{dz:3,after:(q,R)=>{const f=pt(lean*.3+7.4,0,hip+26.5);B3.glow(c,f,10,'rgba(255,230,140,.95)',.85);c.fillStyle='#fff6c8';c.beginPath();c.arc(f.x,f.y,1.6,0,7);c.fill();}});
  // arms: a crane arm with a hook on one side, a piston grabber with three claws on the other
  const R=Math.max(-.3,raise);
  {const b=1,dk=sideD(b)<0,dz=dk?-7:6,sh=[lean*.3,b*11,hip+12],sw=mv?Math.sin(ph+Math.PI)*2:0,boom=[lean+9+sw+slam*4,b*(13-R*3),hip+17+R*14-slam*8];
    ball(sh,3.2,iron,{dz:dz-1});seg(sh,boom,2.6,3.4,'#c89040',{dz,face:(q)=>{c.strokeStyle='#5a3a14';c.lineWidth=.7;for(let i=1;i<6;i++){const a=g3On(q,i/6,0),e=g3On(q,(i+.5)/6,1);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}}});
    const hk=[boom[0]+1,boom[1],Math.max(4,boom[2]-10-Math.sin(now*2)*1+slam*4)];
    add(pt(...hk).d+dz+1,()=>{const a=pt(...boom),h=pt(...hk);c.strokeStyle='#2a2420';c.lineWidth=1.2;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(h.x,h.y);c.stroke();
      c.strokeStyle=OL;c.lineWidth=3.6;c.beginPath();c.arc(h.x,h.y+3,3.2,-Math.PI*.5,Math.PI*.9);c.stroke();c.strokeStyle='#8a8a90';c.lineWidth=2;c.stroke();});}
  {const b=-1,dk=sideD(b)<0,dz=dk?-7:6,sh=[lean*.3,b*11,hip+12],sw=mv?Math.sin(ph)*3:Math.sin(now*1.4)*.5,el=[lean+3+sw*.5,b*14,hip+4+R*16],hd=[lean+7+sw+slam*6,b*(13-R*4-slam*2),hip-6+R*30-slam*6];
    ball(sh,3.2,iron,{dz:dz-1});seg(sh,el,3,3,iron,{dz});seg(el,hd,2.2,2.2,'#a8a8b0',{dz:dz+.3,lit:.2});ball(el,2,'#8a7a6a',{dz:dz+.4});
    add(pt(...hd).d+dz+1,()=>{const o=pt(...hd),op=Math.max(0,raise)*.5+(G.angry?.25:0);for(const a of [-1,0,1]){const ang=Math.PI/2+a*(.55+op);c.strokeStyle=OL;c.lineWidth=3;c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o.x+Math.cos(ang)*5*G.Z,o.y+Math.sin(ang)*5*G.Z);c.stroke();c.strokeStyle='#9a9aa2';c.lineWidth=1.6;c.stroke();}
      c.fillStyle='#5a4a40';c.beginPath();c.arc(o.x,o.y,2.4,0,7);c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke();});}}});

{const _dyG=drawYeti3d;drawYeti3d=function(p,B,O){return G2_ON&&B&&B.g2?drawGolem2(p,B,O):_dyG.apply(this,arguments);};}
