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
     Rimeheart Colossus  a cluster of tall jagged ice shards with a red heart beating behind clear ice in its chest,
                         a small head crowned with icicles, arms ending in ice spikes, snow falling round it
     Ashen Warlord       an armoured knight in a torn red cape, horned helmet with a glowing visor slit, spiked
                         pauldrons, a two-handed greatsword lifted overhead and brought down for the attack
     Ignarok             a huge hunched lava beast: a cracked black crust glowing from inside, a low head with a jaw
                         dripping fire, a crown and mane of flames, massive knuckle arms
     Bramble Warden      a tangle of thorny vines twisting round a dark core, root legs, a hollow face with green
                         eyes, a crown of thorns, roses, and two long thorn whips for arms
     Harvest Matron      a woven straw woman in a long swaying skirt and apron, a kerchief, button eyes and a
                         stitched smile, a sickle in one hand and a basket of apples and wheat in the other
     Glen Keeper         a mossy standing stone with a glowing spiral rune, a deer skull with antlers for a face,
                         root legs, branch arms, fireflies circling
   The HP bar, see-through, attack timing, sounds and size stay the other 3D bosses' (js/boss3d.js, js/giant3d.js).
   All original artwork, drawn in code. G2_ON=false brings back the block giants. Loaded after js/giant3d.js. */
let G2_ON=true;
const G2_TURN=new Map(); // (v2.3.579) turning on the spot, it steps round on its feet
function drawGolem2(p,B,O){const OL=B.OL||'#1a1410',c=ctx,x=p.x,y=p.y,th=m3Heading(O.key,p);let mv=!!p.moving;
  {const T=G2_TURN.get(O.key)||{a:th,t:now,w:0},dt=Math.max(.001,Math.min(.1,now-T.t));let da=th-T.a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
   T.w+=(da/dt-T.w)*(1-Math.exp(-dt*6));T.a=th;T.t=now;if(G2_TURN.size>200)G2_TURN.clear();G2_TURN.set(O.key,T);if(!mv&&!window.B3_TURNOLD&&Math.abs(T.w)>.45)mv=true;} // B3_TURNOLD=true: the old way, for a comparison
  const cs=Math.cos(th),sn=Math.sin(th),Z=B.Z||1.32;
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
  // a bending tube through 3D points (a vine, a root, an antler, a whip), w0 thick at the start to w1 at the end
  function tube(P,w0,w1,col,o){o=o||{};const mid=P[Math.floor((P.length-1)/2)];add(pt(...mid).d+(o.dz||0),()=>{const S=P.map(q=>pt(...q)),n=S.length,W=i=>(w0+(w1-w0)*i/Math.max(1,n-2))*Z;
    for(const pass of [0,1]){c.strokeStyle=pass?col:OL;for(let i=0;i<n-1;i++){c.lineWidth=pass?W(i):W(i)+2.2;c.beginPath();c.moveTo(S[i].x,S[i].y);c.lineTo(S[i+1].x,S[i+1].y);c.stroke();}}
    if(o.hi){c.strokeStyle=o.hi;for(let i=0;i<n-1;i++){const w=W(i);c.lineWidth=Math.max(.6,w*.3);c.beginPath();c.moveTo(S[i].x-w*.18,S[i].y-w*.18);c.lineTo(S[i+1].x-w*.18,S[i+1].y-w*.18);c.stroke();}}
    if(o.after)try{o.after(S);}catch(e){}});}
  // a round drum wider at one end than the other (a skirt, a bodice)
  function cone2(base,r0,top,r1,col,o){o=o||{};add(pt(base[0],base[1],(base[2]+top[2])/2).d+(o.dz||0),()=>{const b=pt(...base),t=pt(...top),R0=r0*Z,R1=r1*Z;
    const g=c.createLinearGradient(b.x-R0,0,b.x+R0,0);g.addColorStop(0,g3Tone(col,.22));g.addColorStop(.45,col);g.addColorStop(1,g3Tone(col,-.45));
    c.fillStyle=g;c.beginPath();c.moveTo(t.x-R1,t.y);c.lineTo(b.x-R0,b.y);c.ellipse(b.x,b.y,R0,R0*.5,0,Math.PI,0,true);c.lineTo(t.x+R1,t.y);c.ellipse(t.x,t.y,R1,R1*.5,0,0,Math.PI,true);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
    if(o.after)try{o.after(b,t,R0,R1);}catch(e){}});}
  const G={add,pt,box,seg,cube,ball,cyl,tube,cone2,c,OL,mv,ph,u,raise,slam,angry,sideD,frontD,Z,L:B.L,B};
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

Object.assign(BOSS3D.rimeheart,{pace:4,shadow:18,Z:1.38,g2:G=>{const {pt,seg,cube,add,c,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1.2:Math.sin(now*1.5)*.3,hip=15+bob,R=Math.max(-.3,raise),lean=slam*2.5-Math.max(0,raise)*1.5,ice='#a8dcf4',pale='#e0f6ff',deep='#5e9ccc';
  // thick ice-pillar legs
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.8:0,fa=s*4.5,dk=sideD(b)<0,col=dk?deep:ice,dz=dk?-6:0;
    seg([0,b*6,hip],[fa,b*7,3+lift],7,6,col,{dz});cube([fa+1.5,b*7,1.6+lift],5,4.4,1.6,deep,{dz});
    add(pt(fa+5,b*7,2+lift).d+dz+.5,()=>g3Spike(G,[fa+5,b*7,2+lift],[fa+8.5,b*7,1.2+lift],1.4,pale));}
  // the body: tall shards of ice leaning out from the hips, a sharp tip on each
  for(const [a,b,h0,h1,w,t] of [[-5,-3,2,30,5,5],[-4,4,2,28,5,4.5],[-1,-7,-1,22,7,6],[-1,7,-1,23,7,6],[0,0,-1,21,12,9],[3,-4.5,0,16,5,4],[3,4.5,0,17,5,4]]){
    const p0=[lean*.2+a,b,hip+h0],p1=[lean+a*1.1-1,b*1.3,hip+h1],dir=g3Nrm(g3Sub(p1,p0));
    seg(p0,p1,w,t,a>=0?ice:'#8cc4e4',{face:q=>{c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=.8;const e=g3On(q,.2,.15),f=g3On(q,.35,.85);c.beginPath();c.moveTo(e.x,e.y);c.lineTo(f.x,f.y);c.stroke();}});
    add(pt(...p1).d+.4,()=>g3Spike(G,p1,g3Add(p1,g3Mul(dir,w*.9)),w*.42,pale));}
  // the heart, beating red behind a window of clear ice
  const hc=[lean+6.5,0,hip+12];
  if(frontD>-.25)add(pt(...hc).d+6,()=>{const o=pt(...hc),bt=Math.pow(Math.max(0,Math.sin(now*3.4)),8),k=Math.max(.4,Math.min(1,frontD*1.2+.4)),s=(3.2+bt*.9)*G.Z;
    B3.glow(c,o,18+bt*8,'rgba(255,90,130,.9)',.55+bt*.35);
    c.fillStyle='#e8284e';c.strokeStyle='#5a0a1e';c.lineWidth=1.2;c.beginPath();c.moveTo(o.x,o.y+s*1.1);c.bezierCurveTo(o.x-s*1.6*k,o.y+s*.1,o.x-s*1.1*k,o.y-s*1.2,o.x,o.y-s*.45);c.bezierCurveTo(o.x+s*1.1*k,o.y-s*1.2,o.x+s*1.6*k,o.y+s*.1,o.x,o.y+s*1.1);c.fill();c.stroke();
    c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(o.x-s*.5*k,o.y-s*.35,s*.3*k,s*.2,-.5,0,7);c.fill();
    c.fillStyle='rgba(200,240,255,.28)';c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1;c.beginPath();c.moveTo(o.x,o.y-s*2.1);c.lineTo(o.x+s*1.9*k,o.y-s*.1);c.lineTo(o.x,o.y+s*2);c.lineTo(o.x-s*1.9*k,o.y-s*.1);c.closePath();c.fill();c.stroke();});
  // a small head sunk between the shards, crowned with icicles
  const hd=[lean+1.5,0,hip+24];cube(hd,3.6,4,3.4,'#c0e6f8',{dz:1,face:(q,n0)=>{if(n0[0]>.5)g3Eyes(c,q,'#ffffff','rgba(120,220,255,.95)',.9);}});
  add(pt(hd[0],0,hd[2]+4).d+1.5,()=>{for(const [a,b,l] of [[-2,-4,3.5],[-2,4,3.5],[-1,-2.6,5],[-1,2.6,5],[0,0,7]])g3Spike(G,[hd[0]+a,b,hd[2]+3.2],[hd[0]+a-1,b*1.3,hd[2]+3.2+l],1.5,pale);});
  // arms of ice ending in long spikes
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*3.5:Math.sin(now*1.3+b)*.5,dk=sideD(b)<0,col=dk?deep:ice,dz=dk?-8:7;
    const sh=[lean*.6,b*12,hip+18],el=[lean+3+sw*.5,b*(15-R*2),hip+9+R*16],hn=[lean+6+sw+slam*6,b*(14-R*5-slam*2),hip-1+R*32-slam*8];
    cube(sh,4.2,4,4,'#c0e6f8',{dz:dz-1});add(pt(...sh).d+dz-.5,()=>g3Spike(G,[sh[0],sh[1],sh[2]+3],[sh[0]-2,sh[1]*1.25,sh[2]+10],2.2,pale));
    seg(sh,el,5,5,col,{dz});seg(el,hn,5.4,5.4,col,{dz:dz+.3});
    const dn=g3Nrm([.25+Math.max(0,R)*.75,0,-1+Math.max(0,R)*2]),tip=g3Add(hn,g3Mul(dn,12));seg(hn,g3Add(hn,g3Mul(dn,5)),6.5,6.5,pale,{dz:dz+.6});
    add(pt(...tip).d+dz+.7,()=>g3Spike(G,g3Add(hn,g3Mul(dn,4)),tip,3.4,'#f0faff'));}
  g3Motes(G,[lean,0,hip+32],8,'rgba(240,250,255,.9)',1.1,-30,16,.3);
  if(slam>.3)g3Motes(G,[lean+14,0,1],8,'rgba(220,245,255,.85)',1.5,10,14,1.2);}});

Object.assign(BOSS3D.warlord,{pace:4.4,shadow:15,Z:1.38,g2:G=>{const {pt,seg,box,cube,ball,tube,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1:Math.sin(now*1.5)*.25,hip=14+bob,R=Math.max(-.3,raise),lean=slam*2.5,steel='#4e4c56',dark='#26242c',trim='#a8864a';
  // armoured legs: greaves, knee cops, sabatons
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.6:0,fa=s*4.5,dk=sideD(b)<0,col=dk?dark:steel,dz=dk?-5:0;
    const kn=[fa*.5+2,b*5,hip*.5+lift*.5];seg([0,b*4.6,hip],kn,5,5,col,{dz});seg(kn,[fa,b*5,2.2+lift],4.4,4.4,col,{dz});ball(kn,2.5,trim,{dz:dz+.5});cube([fa+1.2,b*5,1.3+lift],4,2.8,1.3,dark,{dz});}
  // the torn cape behind
  {const sway=mv?Math.sin(ph*2)*1.2+2:Math.sin(now*1.2)*.6;add(pt(lean*.4-6,0,hip+8).d-2,()=>{const L=pt(lean*.4-3,-8.5,hip+19),Rr=pt(lean*.4-3,8.5,hip+19),r=seeded(4),bot=[];
    for(let i=0;i<=8;i++){const bb=-11+i*22/8;bot.push(pt(lean*.4-7-sway-Math.abs(bb)*.12,bb,1.5+(i%2?3.8:0)+r()*2));}
    const g=c.createLinearGradient(0,L.y,0,bot[4].y);g.addColorStop(0,'#9a2020');g.addColorStop(1,'#3a0a0a');c.fillStyle=g;c.beginPath();c.moveTo(L.x,L.y);for(const q of bot)c.lineTo(q.x,q.y);c.lineTo(Rr.x,Rr.y);c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
    c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=1;for(const k of [.25,.5,.75]){const a=pt(lean*.4-3,-8.5+17*k,hip+19),e=bot[Math.round(k*8)];c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}});}
  // plate skirt, breastplate with a gold ridge and sun mark
  cube([lean*.3,0,hip+1],4.6,6.6,2.2,dark,{face:q=>{c.strokeStyle=trim;c.lineWidth=1;const a=g3On(q,0,.15),e=g3On(q,1,.15);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}});
  cube([lean*.5,0,hip+9],4.4,7,6.6,steel,{face:(q,n0)=>{if(n0[0]>.5){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.4;const a=g3On(q,.5,.05),e=g3On(q,.5,.95);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();
    const o=g3On(q,.5,.62);c.fillStyle=trim;c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();for(let i=0;i<16;i++){const a2=i/16*6.283,rr=i%2?2:3.4;c.lineTo(o.x+Math.cos(a2)*rr,o.y+Math.sin(a2)*rr);}c.closePath();c.fill();c.stroke();}}});
  // spiked pauldrons
  for(const b of [-1,1]){const dk=sideD(b)<0,dz=dk?-6:4,pc=[lean*.5,b*8.6,hip+15];ball(pc,5,steel,{sy:.72,dz,after:(q,Rr,ry)=>{c.strokeStyle=trim;c.lineWidth=1.3;c.beginPath();c.ellipse(q.x,q.y+ry*.2,Rr*.92,ry*.7,0,.2,Math.PI-.2);c.stroke();}});
    add(pt(...pc).d+dz+.5,()=>{for(const [a,h] of [[-2,0],[1,.5],[4,0]])g3Spike(G,[pc[0]+a,pc[1]*1.05,pc[2]+2.5+h],[pc[0]+a-1,pc[1]*1.3,pc[2]+8+h],1.6,'#8a8894');});}
  // horned helmet with a glowing visor slit
  const hx=lean*.5+1,hz=hip+20;cube([hx,0,hz],3.8,3.6,3.8,dark,{dz:1,face:(q,n0)=>{if(n0[0]>.5){c.save();c.strokeStyle='#ffb040';c.shadowColor='#ff7a20';c.shadowBlur=window.LITE?0:8;c.lineWidth=1.6;
    let a=g3On(q,.15,.62),e=g3On(q,.85,.62);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);a=g3On(q,.5,.62);e=g3On(q,.5,.2);c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();c.restore();}}});
  for(const b of [-1,1])tube([[hx,b*3.3,hz+2],[hx,b*6,hz+3.4],[hx-1.4,b*7.8,hz+6.4],[hx-3,b*8.2,hz+10.5]],2.6,.6,'#d8ccb0',{dz:sideD(b)<0?-1:2,hi:'rgba(255,255,255,.4)'});
  // both hands on a greatsword: held up in front, lifted overhead, then brought down
  const ang=.3-R*1.35+slam*1.35,dir=[Math.sin(ang),0,Math.cos(ang)],perp=[Math.cos(ang),0,-Math.sin(ang)],hc=[lean+7-R*3+slam*4,0,hip+8+R*16-slam*2];
  for(const b of [-1,1]){const dk=sideD(b)<0,col=dk?dark:steel,dz=dk?-6:5,sh=[lean*.5,b*8.4,hip+13],el=[lean+4-R*1,b*(9.5-R),hip+7+R*12],hn=g3Add(hc,g3Add(g3Mul(dir,b*1.4),[0,b*1.4,0]));
    seg(sh,el,4.2,4.2,col,{dz});seg(el,hn,3.8,3.8,col,{dz:dz+.3});ball(hn,2.3,dark,{dz:dz+.6});}
  seg(g3Sub(hc,g3Mul(dir,3)),g3Add(hc,g3Mul(dir,3)),1.5,1.5,'#3a2414',{dz:1});ball(g3Sub(hc,g3Mul(dir,3.8)),1.6,trim,{dz:1});
  box(g3Add(hc,g3Mul(dir,3.4)),g3Mul(dir,.8),[0,5,0],g3Mul(perp,.8),trim,{dz:1.2});
  const bt=g3Add(hc,g3Mul(dir,29));seg(g3Add(hc,g3Mul(dir,4)),bt,3,1,'#c8ccd8',{dz:1.3,lit:.15,face:q=>{c.strokeStyle='rgba(60,60,80,.5)';c.lineWidth=.8;const a=g3On(q,.05,.5),e=g3On(q,.85,.5);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}});
  add(pt(...bt).d+1.4,()=>g3Spike(G,bt,g3Add(bt,g3Mul(dir,4)),2,'#e0e4ee'));
  g3Motes(G,[lean-7,0,hip+3],5,'#ff8a30',.7,16,8,.4);
  if(slam>.3)g3Motes(G,[lean+24,0,1],8,'rgba(255,180,90,.85)',1.4,9,12,1.2);}});

Object.assign(BOSS3D.ignarok,{pace:3.6,shadow:20,Z:1.36,g2:G=>{const {pt,seg,cube,ball,add,c,mv,ph,raise,slam,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1.4:Math.sin(now*1.4)*.4,hip=10+bob,R=Math.max(-.3,raise),lean=slam*3-Math.max(0,raise)*2,crust='#2e1c16',glow=.65+.35*Math.sin(now*2.2)+slam*.4;
  const lava=(q,R0,ry,seed)=>{const r=seeded(seed);c.save();c.strokeStyle=`rgba(255,${120+Math.round(60*Math.min(1,glow))},40,${Math.min(1,glow)})`;c.shadowColor='#ff6a20';c.shadowBlur=window.LITE?0:7;c.lineWidth=1.5;
    for(let i=0;i<7;i++){const a=r()*6.28,d=r()*.6;let x0=q.x+Math.cos(a)*R0*d,y0=q.y+Math.sin(a)*ry*d;c.beginPath();c.moveTo(x0,y0);for(let k=0;k<3;k++){x0+=(r()-.5)*R0*.45;y0+=(r()-.5)*ry*.45;c.lineTo(x0,y0);}c.stroke();}c.restore();};
  const flame=(at,h,w,seed)=>add(pt(...at).d+1.5,()=>{const o=pt(...at),t=now*7+seed,H=h*G.Z*(.85+.15*Math.sin(t*1.3)),W=w*G.Z,tx=o.x+Math.sin(t)*W*.7;
    const g=c.createLinearGradient(0,o.y,0,o.y-H);g.addColorStop(0,'rgba(255,90,20,.95)');g.addColorStop(.55,'rgba(255,170,40,.9)');g.addColorStop(1,'rgba(255,240,150,.15)');
    c.fillStyle=g;c.beginPath();c.moveTo(o.x-W,o.y);c.quadraticCurveTo(o.x-W*.9,o.y-H*.5,tx,o.y-H);c.quadraticCurveTo(o.x+W*.9,o.y-H*.5,o.x+W,o.y);c.closePath();c.fill();
    c.fillStyle='rgba(255,250,200,.85)';c.beginPath();c.moveTo(o.x-W*.4,o.y);c.quadraticCurveTo(o.x-W*.3,o.y-H*.3,(tx+o.x)/2,o.y-H*.5);c.quadraticCurveTo(o.x+W*.3,o.y-H*.3,o.x+W*.4,o.y);c.closePath();c.fill();});
  // short thick legs
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.4:0,fa=s*3.8,dk=sideD(b)<0,col=dk?'#1a0e0a':crust,dz=dk?-6:0;
    seg([-4,b*8,hip+2],[fa-3,b*9,2.6+lift],8,8,col,{dz});cube([fa-1.6,b*9,1.5+lift],5,4.6,1.5,'#1a0e0a',{dz});}
  // the hunched body and the hump, cracked and glowing from inside
  ball([-5+lean*.3,0,hip+19],10,crust,{dark:'#140a06',light:'#4a3024',after:(q,R0,ry)=>lava(q,R0,ry,3)});
  ball([lean*.6+2,0,hip+13],13.5,crust,{sy:.85,dark:'#140a06',light:'#4a3024',after:(q,R0,ry)=>{lava(q,R0,ry,7);B3.glow(c,{x:q.x,y:q.y+ry*.3},R0*.9,'rgba(255,100,30,.5)',.3*glow);}});
  // a low head pushed forward, a jaw dripping fire
  const hx=lean+14,hz=hip+9,jw=Math.max(0,raise)*2.2+slam*1.4+(G.angry&&!mv?.5+.4*Math.sin(now*3):0);
  cube([hx,0,hz],4,5.2,3.8,'#3a241a',{dz:2,face:(q,n0)=>{if(n0[0]>.5)g3Eyes(c,q,'#fff0a0','rgba(255,150,40,.95)',1);else g3Crack(c,q,[[.2,.2],[.5,.5],[.8,.4]],'rgba(255,120,30,.8)',1.1);}});
  add(pt(hx+3.4,0,hz-3).d+2.1,()=>{const o=pt(hx+3.4,0,hz-3-jw*.5);B3.glow(c,o,6+jw*4,'rgba(255,140,40,.95)',.8);});
  cube([hx+.5,0,hz-3.6-jw],3.6,4.8,1.1,'#2a1812',{dz:2.2});
  g3Motes(G,[hx+3,0,hz-4.5-jw],3,'#ffb040',.9,-8,2,.7);
  // a crown of fire on the head and a mane of flames down the back
  for(const [b,h] of [[-3.2,6],[-1.6,8],[0,10],[1.6,8],[3.2,6]])flame([hx-.5,b,hz+3.8],h,1.6,b*2);
  for(const [a,h,k] of [[lean*.3-1,9,1],[lean*.3-5,11,2],[lean*.3-9,9,3],[lean*.3-12,6,4]])flame([a,0,hip+28-Math.max(0,-a-4)*.6],h,2.2,k*5);
  // massive arms it leans on
  for(const b of [-1,1]){const o=b>0?Math.PI*.5:Math.PI*1.5,s=mv?Math.sin(ph+o):0,lift=mv?Math.max(0,Math.cos(ph+o))*2.6:0,dk=sideD(b)<0,col=dk?'#1a0e0a':crust,dz=dk?-9:7;
    const sh=[lean*.6+3,b*12,hip+16],el=[lean+8+s*2,b*(17-R*3),hip+7+R*16],fs=[lean+12+s*4+slam*7,b*(15-R*5-slam*2),3.5+lift+R*32];
    ball(sh,5.5,crust,{dz:dz-1,after:(q,R0,ry)=>lava(q,R0,ry,20+b)});seg(sh,el,7.5,7.5,col,{dz});seg(el,fs,8,8,col,{dz:dz+.4});
    ball(fs,5.6,'#3a241a',{dz:dz+.8,after:(q,R0,ry)=>lava(q,R0,ry,11+b)});}
  g3Motes(G,[hx-2,0,hz+8],8,'#ffb040',.9,22,7,.6);
  if(slam>.3)g3Motes(G,[lean+18,0,1],9,'rgba(255,140,40,.9)',1.6,10,14,1.2);}});

Object.assign(BOSS3D.bramblewarden,{pace:4,shadow:14,Z:1.7,g2:G=>{const {pt,ball,tube,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const bob=mv?Math.abs(Math.sin(ph))*1.2:Math.sin(now*1.3)*.4,hip=13+bob,R=Math.max(-.3,raise),lean=slam*2.5-Math.max(0,raise)*1.2,vine='#4a6a2a',dv='#2e4418',thorn='#e0d8a8';
  const thorns=(S,len)=>{c.fillStyle=thorn;c.strokeStyle=OL;c.lineWidth=.6;for(let i=1;i<S.length-1;i++){const a=S[i],b=S[i+1],dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,sg=i%2?1:-1,nx=-dy/l*sg,ny=dx/l*sg,L=len*G.Z,ux=dx/l,uy=dy/l;
    c.beginPath();c.moveTo(a.x+nx*L*.35-ux*1.3,a.y+ny*L*.35-uy*1.3);c.lineTo(a.x+nx*L+ux*.9,a.y+ny*L+uy*.9);c.lineTo(a.x+nx*L*.35+ux*1.3,a.y+ny*L*.35+uy*1.3);c.closePath();c.fill();c.stroke();}};
  // legs of twisted roots
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.6:0,fa=s*4.5,dk=sideD(b)<0,dz=dk?-6:0,col=dk?dv:'#5a4a2a';
    for(const k of [-1,0,1])tube([[0,b*5+k*1.2,hip+2],[fa*.5+1+k*.5,b*6+k*1.4,hip*.5+lift*.5],[fa+k*1.5,b*6.5+k*2.2,1.5+lift],[fa+k*3+1.5,b*6.5+k*3.6,.4+lift]],3.2,1.1,col,{dz:dz+k*.1});}
  // a dark core with vines twisting up round it, thorns all along them
  ball([lean*.4,0,hip+10],7.5,'#1e2e10',{sy:1.5,dark:'#0e1608',light:'#2e4418'});
  for(let i=0;i<6;i++){const P=[];for(let k=0;k<=10;k++){const t=k/10,a=i/6*6.283+t*3.4+Math.sin(now*.8+i)*.1,r=6.5+Math.sin(t*Math.PI)*2.5;P.push([lean*t*.8+Math.cos(a)*r,Math.sin(a)*r*1.15,hip-1+t*22]);}
    for(const [a0,a1] of [[0,4],[3,7],[6,10]])tube(P.slice(a0,a1+1),3.2-i%2*.6,3-i%2*.6,i%2?vine:'#5e8434',{hi:'rgba(210,250,150,.25)',after:S=>thorns(S,2.2)});}
  for(const [a,b,h] of [[5.5,-5,hip+14],[3.5,7,hip+20],[6,3,hip+6]])ball([lean*.6+a,b,h],1.9,'#c8283c',{dz:1,light:'#ff7088',dark:'#6a0a1a',lw:.9,after:(q,R0)=>{c.strokeStyle='rgba(80,0,20,.6)';c.lineWidth=.7;c.beginPath();c.arc(q.x,q.y,R0*.5,0,4.5);c.stroke();}});
  // a knot of vines for a head, a hollow face with green eyes, a crown of thorns
  const hc=[lean+1,0,hip+25];ball(hc,5.5,'#2e4418',{dark:'#141e0a',light:'#5a7a34',after:(q,R0,ry)=>{c.strokeStyle='rgba(20,30,10,.7)';c.lineWidth=1.2;const r=seeded(5);
    for(let k=0;k<7;k++){const a=r()*6.28;c.beginPath();c.arc(q.x+Math.cos(a)*R0*.3,q.y+Math.sin(a)*ry*.3,R0*(.5+r()*.4),a,a+1.6);c.stroke();}}});
  if(frontD>-.2)add(pt(hc[0]+5,0,hc[2]).d+2,()=>{const o=pt(hc[0]+5,0,hc[2]),k=Math.max(.35,Math.min(1,frontD*1.2+.35)),p=.7+.3*Math.sin(now*2.6);
    c.fillStyle='#0a1004';c.beginPath();c.ellipse(o.x,o.y+1,4.6*G.Z*k,4*G.Z,0,0,7);c.fill();
    for(const s of [-1,1]){const e={x:o.x+s*1.9*G.Z*k,y:o.y};B3.glow(c,e,7,'rgba(170,255,90,.95)',.9*p);c.fillStyle='#e8ffb0';c.beginPath();c.ellipse(e.x,e.y,1.7,1.1,0,0,7);c.fill();}});
  add(pt(hc[0],0,hc[2]+5).d+1,()=>{for(const [a,b,l] of [[-2,0,4.5],[-1,-3,4],[-1,3,4],[1,-1.5,3.5],[1,1.5,3.5],[0,0,5]])g3Spike(G,[hc[0]+a,b,hc[2]+4],[hc[0]+a-.5,b*1.5,hc[2]+4+l],1.1,thorn);});
  // two long thorn whips: swaying, lifted high, then lashed out in front
  for(const b of [-1,1]){const dk=sideD(b)<0,dz=dk?-8:6,sh=[lean*.6,b*8,hip+19],sw=mv?Math.sin(ph+(b>0?Math.PI:0)):Math.sin(now*1.1+b)*.4;
    const end=[lean+5+sw*3-Math.max(0,R)*6+slam*24,b*(15-R*4-slam*7),2+Math.max(0,R)*40],ctl=[lean+3+sw*2+slam*6,b*(17-R*2),hip+14+R*14+slam*4],P=[];
    for(let k=0;k<=14;k++){const t=k/14,v=1-t,w=Math.sin(t*5-now*4.5)*1.6*t*(1-slam);P.push([v*v*sh[0]+2*v*t*ctl[0]+t*t*end[0]+w*.4,v*v*sh[1]+2*v*t*ctl[1]+t*t*end[1]+w*b,v*v*sh[2]+2*v*t*ctl[2]+t*t*end[2]+w*.5]);}
    tube(P,3.6,1,dk?dv:vine,{dz,hi:'rgba(210,250,150,.25)',after:S=>{thorns(S,2);const e=S[S.length-1];c.fillStyle=thorn;c.strokeStyle=OL;c.lineWidth=.6;c.beginPath();c.arc(e.x,e.y,1.5,0,7);c.fill();c.stroke();}});
    tube(P.slice(0,11).map((q,k)=>[q[0],q[1]+Math.sin(k*1.3)*1.2,q[2]+Math.cos(k*1.3)*1.2]),1.4,.6,'#7a9a4a',{dz:dz+.2});}
  g3Motes(G,[lean,0,hip+16],5,'rgba(170,210,100,.7)',1,12,12,.3);
  if(slam>.3)g3Motes(G,[lean+22,0,1],7,'rgba(140,110,60,.8)',1.6,8,12,1.2);}});

Object.assign(BOSS3D.harvestmatron,{pace:3.6,shadow:15,Z:1.38,g2:G=>{const {pt,seg,cyl,ball,tube,cone2,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const straw='#e2b444',dstraw='#a87a20',dress='#7a3a2a',R=Math.max(-.3,raise),sway=mv?Math.sin(ph)*1.6:Math.sin(now*1.2)*.5,hip=15+(mv?Math.abs(Math.sin(ph))*.8:0),lean=slam*2-Math.max(0,raise);
  const weave=(b,t,R0,R1,n)=>{c.save();c.strokeStyle='rgba(90,60,10,.45)';c.lineWidth=.8;for(let i=1;i<n;i++){const k=i/n,x=b.x+(t.x-b.x)*k,y=b.y+(t.y-b.y)*k,r=R0+(R1-R0)*k;c.beginPath();c.ellipse(x,y,r,r*.5,0,.15,Math.PI-.15);c.stroke();}
    for(let j=-3;j<=3;j++){const s=j/3.6,q=Math.sqrt(1-s*s);c.beginPath();c.moveTo(b.x+s*R0,b.y+q*R0*.5);c.lineTo(t.x+s*R1,t.y+q*R1*.5);c.stroke();}c.restore();};
  // the long woven skirt, its hem swinging, a red band and straw fringe at the bottom
  const hem=[sway*.6-.5,0,1.2];cone2(hem,13,[lean*.5,0,hip],6,straw,{after:(b,t,R0,R1)=>{weave(b,t,R0,R1,6);c.strokeStyle=dress;c.lineWidth=2.4*G.Z;c.beginPath();c.ellipse(b.x,b.y-2.2*G.Z,R0*.97,R0*.48,0,.05,Math.PI-.05);c.stroke();
    c.strokeStyle=dstraw;c.lineWidth=1;for(let i=1;i<14;i++){const a=i/14*Math.PI,x=b.x+Math.cos(a)*R0,y=b.y+Math.sin(a)*R0*.5;c.beginPath();c.moveTo(x,y-1);c.lineTo(x+Math.sin(now*3+i)*.6,y+2.4);c.stroke();}}});
  // a white apron on the front
  if(frontD>-.1)add(pt(hem[0]+12,0,6).d+3,()=>{const q=[pt(lean*.5+6,-3.6,hip-1),pt(lean*.5+6,3.6,hip-1),pt(hem[0]+11.6,6,3.4),pt(hem[0]+11.6,-6,3.4)];c.fillStyle='#f0e6c8';c.strokeStyle=OL;c.lineWidth=1;c.beginPath();q.forEach((o,i)=>i?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y));c.closePath();c.fill();c.stroke();
    c.strokeStyle='rgba(160,120,60,.5)';c.lineWidth=.8;const a=g3On(q.map(o=>o),0,0);c.beginPath();c.moveTo((q[2].x*3+q[3].x)/4,(q[2].y*3+q[3].y)/4-3);c.lineTo((q[2].x+q[3].x*3)/4,(q[2].y+q[3].y*3)/4-3);c.stroke();});
  // bodice and sash
  cyl([lean*.5,0,hip-1.4],6.3,2.4,'#b8302a',{noTop:true,dz:.5});
  cone2([lean*.5,0,hip+1],6,[lean*.7,0,hip+10.5],7,dress,{dz:.6,after:(b,t,R0,R1)=>weave(b,t,R0,R1,4)});
  // a straw head under a red kerchief: button eyes, a stitched smile
  const hc=[lean*.7+.5,0,hip+16];
  ball([hc[0]-1.3,0,hc[2]+1.5],5.9,'#b8302a',{dz:-1.5,sy:.92,light:'#e85a4a',dark:'#6a1410',after:(q,R0,ry)=>{c.fillStyle='rgba(255,240,220,.75)';for(const [dx,dy] of [[-.5,-.5],[.1,-.75],[.55,-.35],[-.2,-.1],[.35,.15],[-.6,.2]]){c.beginPath();c.arc(q.x+dx*R0,q.y+dy*ry,.9,0,7);c.fill();}}});
  ball(hc,5.3,straw,{dark:dstraw,light:'#f8dc84',after:(q,R0,ry)=>{c.strokeStyle='rgba(120,80,10,.5)';c.lineWidth=.7;const r=seeded(8);for(let i=0;i<10;i++){const a=r()*6.28,d=r()*.7;c.beginPath();c.moveTo(q.x+Math.cos(a)*R0*d,q.y+Math.sin(a)*ry*d);c.lineTo(q.x+Math.cos(a)*R0*d+(r()-.5)*4,q.y+Math.sin(a)*ry*d+r()*3);c.stroke();}}});
  if(frontD>-.25)add(pt(hc[0]+5.3,0,hc[2]).d+2,()=>{const o=pt(hc[0]+5,0,hc[2]-.5),k=Math.max(.35,Math.min(1,frontD*1.2+.35)),S=G.Z,gl=G.angry?.9:.35;
    for(const s of [-1,1]){const e={x:o.x+s*2*S*k,y:o.y-1*S};if(gl>.5)B3.glow(c,e,5,'rgba(255,170,40,.9)',gl);c.fillStyle='#2a1a10';c.beginPath();c.ellipse(e.x,e.y,1.5*S*k,1.5*S,0,0,7);c.fill();
      c.strokeStyle='#e8d0a0';c.lineWidth=.6;c.beginPath();c.moveTo(e.x-.7*S*k,e.y-.7*S);c.lineTo(e.x+.7*S*k,e.y+.7*S);c.moveTo(e.x+.7*S*k,e.y-.7*S);c.lineTo(e.x-.7*S*k,e.y+.7*S);c.stroke();
      c.fillStyle='rgba(230,110,90,.45)';c.beginPath();c.arc(o.x+s*3*S*k,o.y+1.3*S,1.1*S,0,7);c.fill();}
    c.strokeStyle='#5a2a10';c.lineWidth=.9;c.beginPath();c.arc(o.x,o.y+.4*S,2.6*S*k,.35,Math.PI-.35);c.stroke();
    for(let i=0;i<5;i++){const a=.45+i/4*(Math.PI-.9),x=o.x+Math.cos(a)*2.6*S*k,y=o.y+.4*S+Math.sin(a)*2.6*S;c.beginPath();c.moveTo(x,y-.8);c.lineTo(x,y+.8);c.stroke();}});
  // straw-bundle arms: a sickle on one side, a basket of the harvest on the other
  {const b=1,dk=sideD(b)<0,dz=dk?-6:6,sh=[lean*.7,b*7.4,hip+9],el=[lean+2,b*10,hip+4+R*12],hn=[lean+6+slam*5-R*2,b*(9-R*2-slam*3),hip+3+R*22-slam*6];
    const bands=q=>{c.strokeStyle='#8a2a20';c.lineWidth=1.3;for(const t of [.3,.7]){const a=g3On(q,0,t),e=g3On(q,1,t);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(e.x,e.y);c.stroke();}};
    seg(sh,el,3.2,3.2,straw,{dz,face:bands});seg(el,hn,3,3,straw,{dz:dz+.3,face:bands});ball(hn,2,dstraw,{dz:dz+.5});
    const ang=.4-R*1.6+slam*1.9,dir=[Math.sin(ang),0,Math.cos(ang)],fw=[Math.cos(ang),0,-Math.sin(ang)],top=g3Add(hn,g3Mul(dir,6));
    seg(g3Sub(hn,g3Mul(dir,1.2)),top,1.3,1.3,'#6a4020',{dz:dz+.6});
    const P=[];for(let k=0;k<=8;k++){const th=k/8*Math.PI*.95;P.push(g3Add(top,g3Add(g3Mul(dir,Math.sin(th)*5),g3Mul(fw,5-Math.cos(th)*5))));}
    tube(P,2.2,.4,'#d8dce4',{dz:dz+.8,hi:'rgba(255,255,255,.75)'});}
  {const b=-1,dk=sideD(b)<0,dz=dk?-6:6,sh=[lean*.7,b*7.4,hip+9],el=[lean+1.5,b*10,hip+2.5],hn=[lean+4,b*9.5,hip+1.5+Math.max(0,R)*5];
    seg(sh,el,3.2,3.2,straw,{dz});seg(el,hn,3,3,straw,{dz:dz+.3});ball(hn,2,dstraw,{dz:dz+.5});
    const bs=[hn[0]+1.5,hn[1]-1,hn[2]-7];cyl(bs,4,5,'#9a6a2a',{dz:dz+.4,top:'#4a2e10',after:(b0,t,R0,ry)=>{c.strokeStyle='rgba(60,30,5,.6)';c.lineWidth=.8;for(const k of [.33,.66]){const y=b0.y+(t.y-b0.y)*k;c.beginPath();c.ellipse(b0.x,y,R0,ry,0,0,Math.PI);c.stroke();}
      for(const [dx,dy,col] of [[-.4,-.1,'#d8303a'],[.3,.1,'#c82a30'],[0,-.35,'#e8a030']]){c.fillStyle=col;c.strokeStyle=OL;c.beginPath();c.arc(t.x+dx*R0,t.y+dy*ry*2-1,1.8,0,7);c.fill();c.stroke();}
      c.strokeStyle='#e8c860';c.lineWidth=1;for(const dx of [-.5,-.2,.15]){c.beginPath();c.moveTo(t.x+dx*R0,t.y);c.lineTo(t.x+dx*R0-2,t.y-9);c.stroke();c.fillStyle='#e8c860';c.beginPath();c.ellipse(t.x+dx*R0-2,t.y-10,1,2,-.2,0,7);c.fill();}
      const h=pt(...hn);c.strokeStyle=OL;c.lineWidth=2.4;c.beginPath();c.moveTo(t.x-R0*.8,t.y);c.quadraticCurveTo(h.x,h.y-4,t.x+R0*.8,t.y);c.stroke();c.strokeStyle='#9a6a2a';c.lineWidth=1.2;c.stroke();}});}
  g3Motes(G,[lean,0,hip+4],6,'rgba(240,210,120,.8)',.8,14,12,.35);
  if(slam>.3)g3Motes(G,[lean+16,0,1],7,'rgba(230,200,110,.85)',1.3,9,12,1.2);}});

Object.assign(BOSS3D.glenkeeper,{pace:3.8,shadow:14,Z:1.6,g2:G=>{const {pt,box,cube,tube,add,c,OL,mv,ph,raise,slam,frontD,sideD}=G;
  const stone='#7e847c',moss='#5a8a34',root='#5a3e24',bone='#ece4cc',R=Math.max(-.3,raise),bob=mv?Math.abs(Math.sin(ph)):Math.sin(now*1.2)*.3,hip=9+bob,lean=slam*2.5-Math.max(0,raise)*1.5;
  const mossFace=(q,n0)=>{c.fillStyle=moss;if(n0[2]>.5){c.beginPath();q.forEach((o,i)=>i?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y));c.closePath();c.fill();c.fillStyle='#7aaa48';const r=seeded(3);for(let i=0;i<6;i++){const o=g3On(q,r(),r());c.beginPath();c.arc(o.x,o.y,1.2,0,7);c.fill();}return;}
    const s=[...q].sort((a,b)=>a.y-b.y),A=s[0],B=s[1],r=seeded(Math.round(n0[0]*3+n0[1]*7+10));for(let i=0;i<=6;i++){const k=i/6,x=A.x+(B.x-A.x)*k,y=A.y+(B.y-A.y)*k;c.beginPath();c.ellipse(x,y+1.2,2+r()*1.4,1.6+r()*2.8,0,0,7);c.fill();}};
  // legs: bundles of roots that step
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*2.4:0,fa=s*4.5,dk=sideD(b)<0,dz=dk?-6:0,col=dk?'#3e2a16':root;
    for(const k of [-1,0,1])tube([[k,b*4.5+k*.8,hip+2],[fa*.5+k*1.2,b*6+k*1.5,hip*.5+lift*.5+1],[fa+k*2,b*6.5+k*2.6,1+lift],[fa+k*3.4+1,b*7+k*3.8,.3+lift]],3,1,col,{dz:dz+k*.1});}
  // the standing stone, a crooked cap stone on top, moss over every top edge, a glowing spiral rune
  cube([lean*.3,0,hip+8],5,7.4,8,stone,{face:(q,n0)=>{mossFace(q,n0);if(n0[0]>.5){c.save();c.strokeStyle='rgba(150,255,120,.9)';c.shadowColor='#7aff60';c.shadowBlur=window.LITE?0:7;c.lineWidth=1.3;c.beginPath();
    for(let i=0;i<=40;i++){const a=i*.36,rr=i/40*.32,o=g3On(q,.5+Math.cos(a)*rr,.45+Math.sin(a)*rr*.8);i?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y);}c.globalAlpha=B3.ga*(.6+.4*Math.sin(now*2));c.stroke();c.restore();}}});
  box([lean*.6+.2,0,hip+21],[4.2,.6,0],[-.5,6.2,0],[0,0,5.2],'#8a9088',{face:mossFace});
  box([lean*.7,0,hip+27.6],[3.8,-.5,0],[.7,5.6,0],[0,0,1.5],'#6a7068',{face:mossFace});
  // a deer skull on the front, eyes glowing green in the sockets
  const fo=[lean*.6+4.8,0,hip+22];
  if(frontD>-.2)add(pt(...fo).d+3,()=>{const o=pt(...fo),k=Math.max(.35,Math.min(1,frontD*1.2+.35)),S=G.Z,p=.7+.3*Math.sin(now*2.2);
    c.fillStyle=bone;c.strokeStyle=OL;c.lineWidth=1.2;c.beginPath();c.moveTo(o.x-4.2*k*S,o.y-2*S);c.quadraticCurveTo(o.x-4.6*k*S,o.y+2.5*S,o.x-1.7*k*S,o.y+9*S);c.quadraticCurveTo(o.x,o.y+10.4*S,o.x+1.7*k*S,o.y+9*S);
    c.quadraticCurveTo(o.x+4.6*k*S,o.y+2.5*S,o.x+4.2*k*S,o.y-2*S);c.quadraticCurveTo(o.x,o.y-5.6*S,o.x-4.2*k*S,o.y-2*S);c.closePath();c.fill();c.stroke();
    c.fillStyle='rgba(120,100,70,.35)';c.beginPath();c.ellipse(o.x,o.y+5*S,1.6*k*S,3*S,0,0,7);c.fill();
    for(const s of [-1,1]){const e={x:o.x+s*2.2*k*S,y:o.y+.8*S};c.fillStyle='#141810';c.beginPath();c.ellipse(e.x,e.y,1.6*k*S,1.9*S,s*.3,0,7);c.fill();B3.glow(c,e,6,'rgba(150,255,110,.95)',.85*p);c.fillStyle='#e0ffc8';c.beginPath();c.arc(e.x,e.y,.9*S,0,7);c.fill();
      c.fillStyle='#2a2418';c.beginPath();c.ellipse(o.x+s*.8*k*S,o.y+8.3*S,.45*k*S,.8*S,0,0,7);c.fill();}
    c.strokeStyle='rgba(60,50,30,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(o.x+1*k*S,o.y-4*S);c.lineTo(o.x+.3*k*S,o.y-2*S);c.lineTo(o.x+1.1*k*S,o.y-.6*S);c.stroke();});
  // antlers, branching up from the skull
  for(const b of [-1,1]){const f0=fo[0],f2=fo[2],dz=sideD(b)<0?-1:2,P=[[f0-.5,b*2.6,f2+3.5],[f0-1.5,b*5,f2+7],[f0-3,b*7.5,f2+11],[f0-3.5,b*8.2,f2+15.5]];
    tube(P,1.9,.8,bone,{dz,hi:'rgba(255,255,255,.5)'});tube([P[1],[f0+1,b*5.6,f2+11]],1.2,.5,bone,{dz:dz+.1});tube([P[2],[f0-1,b*10,f2+14.5]],1.1,.5,bone,{dz:dz+.1});tube([P[3],[f0-5.5,b*7,f2+18]],.9,.4,bone,{dz:dz+.1});}
  // branch arms with twig fingers and leaves
  for(const b of [-1,1]){const dk=sideD(b)<0,dz=dk?-7:6,sw=mv?Math.sin(ph+(b>0?Math.PI:0))*3:Math.sin(now*1.2+b)*.5,sh=[lean*.4,b*7.6,hip+14],el=[lean+3+sw*.4,b*12,hip+8+R*14],hn=[lean+6+sw+slam*6,b*(11-R*3-slam*2),hip-2+R*30-slam*6];
    tube([sh,el,hn],3.6,2,dk?'#3e2a16':root,{dz,hi:'rgba(200,160,110,.3)',after:S=>{for(const [i,s] of [[1,1],[1,-1]]){const o=S[i];c.fillStyle='#6aa040';c.strokeStyle=OL;c.lineWidth=.7;c.beginPath();c.ellipse(o.x+s*3,o.y-2,2.6,1.4,s*.6,0,7);c.fill();c.stroke();}}});
    for(const [da,db,dh] of [[2.5,1,-3],[3,-.5,-2],[1,1.8,-3.5]])tube([hn,[hn[0]+da,hn[1]+b*db,hn[2]+dh*(R>.5?-1:1)]],1.5,.5,root,{dz:dz+.2});}
  add(9e3,()=>{for(let i=0;i<5;i++){const a=now*.7+i*1.26,o=pt(lean+Math.cos(a)*15,Math.sin(a)*15,hip+12+Math.sin(now*1.9+i*2)*6),f=.5+.5*Math.sin(now*4+i*3);B3.glow(c,o,5,'rgba(190,255,120,.95)',f);c.fillStyle='#f0ffc8';c.globalAlpha=B3.ga*f;c.beginPath();c.arc(o.x,o.y,1,0,7);c.fill();c.globalAlpha=B3.ga;}});
  if(slam>.3)g3Motes(G,[lean+16,0,1],7,'rgba(120,150,80,.8)',1.5,9,12,1.2);}});

{const _dyG=drawYeti3d;drawYeti3d=function(p,B,O){return G2_ON&&B&&B.g2?drawGolem2(p,B,O):_dyG.apply(this,arguments);};}
