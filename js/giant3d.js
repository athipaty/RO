"use strict";
/* ================= the giant bosses in 3D (v2.3.487, user request: "continue the boss") =================
   The stone, ice, crystal and iron giants get a solid 3D body of their own, built from shaded blocks the way the
   mounts and the Frost Matron are built from points: every block is a box in the giant's own space, turned to face
   you and set on the iso ground, its three visible faces lit from the top left and drawn back to front. They stride
   on heavy legs, swing their arms as they walk, and for the attack raise both fists over their head and smash them
   down in front of them. The HP bar, see-through, attack timing and size are the other 3D bosses' (js/boss3d.js).
     Rimeheart Colossus  blocks of glacier ice, a blue heart glowing in its chest, ice spikes on its shoulders
     Canyon Tyrant       banded red canyon rock, a jagged crown of stone, dust off its feet
     Ash Colossus        cracked grey ash stone with lava glowing through the seams, smoke off its back
     Geode Colossus      dark stone split open on violet crystals, a cluster growing from its back
     Rustbound Foreman   a riveted rust-iron machine with a furnace grate in its chest, a chimney and a lamp
   All original artwork, drawn in code. */
const G3={glowEdge:(c,q,col)=>{c.save();c.strokeStyle=col;c.lineWidth=1.2;c.shadowColor=col;c.shadowBlur=window.LITE?0:6;c.beginPath();c.moveTo(q[0].x,q[0].y);c.lineTo(q[1].x,q[1].y);c.stroke();c.restore();}};
// a colour made lighter (k>0) or darker (k<0)
// (v2.3.594) remembered: the same few colours are shaded hundreds of times a frame
const G3_TONE=new Map();function g3Tone(hex,k){const key=hex+'|'+Math.round(k*50);let v=G3_TONE.get(key);if(v===undefined){if(G3_TONE.size>4000)G3_TONE.clear();v=g3ToneRaw(hex,Math.round(k*50)/50);G3_TONE.set(key,v);}return v;}
function g3ToneRaw(hex,k){const n=parseInt(String(hex).slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;
  if(k>0){r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k;}else{r*=1+k;g*=1+k;b*=1+k;}return `rgb(${r|0},${g|0},${b|0})`;}
const g3Sub=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],g3Add=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],g3Mul=(p,k)=>[p[0]*k,p[1]*k,p[2]*k];
const g3Len=p=>Math.hypot(p[0],p[1],p[2])||1,g3Nrm=p=>g3Mul(p,1/g3Len(p)),g3Dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
const g3Cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];

function drawGiant3d(p,B,O){const L=B.L,OL=B.OL||'#1a1410',c=ctx,x=p.x,y=p.y,mv=!!p.moving,th=m3Heading(O.key,p),cs=Math.cos(th),sn=Math.sin(th),Z=B.Z||1.32;
  const toW=n=>[n[0]*cs-n[1]*sn,n[0]*sn+n[1]*cs,n[2]];
  const pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return{x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy+h*.5};};
  const P3=q=>pt(q[0],q[1],q[2]);
  const sideD=b=>pt(0,b,0).d-pt(0,0,0).d,nearB=sideD(1)>=0?1:-1;
  // the attack: both fists go up over the head, then come crashing down in front
  const cm=B3.cur,ba=cm&&cm._b3atk!=null?now-cm._b3atk:9,u=ba<B3_ATK_DUR?ba/B3_ATK_DUR:1;
  const raise=u<.42?Math.sin(Math.min(1,u/.36)*Math.PI/2):u<.55?1-(u-.42)/.13*1.25:Math.max(0,-.25*(1-(u-.55)/.45)),slam=u>=.42&&u<1?Math.max(0,1-Math.abs(u-.55)/.25):0;
  const angry=!!(cm&&cm.aggroed),ph=mv?now*5:0,br=Math.sin(now*1.6)*.5,bob=mv?Math.abs(Math.sin(ph))*1.4:br*.4;
  const S=B._S||(B._S={hip:15,cw:10.5,torso:15,chest:5,head:4,headA:1.6,hd:3.8,hw:4,hh:3.6,cd:6.2,ch:7.4,arm:6.4,fist:4.4,pad:4.2,thigh:7.4,legB:5.6,...(B.S||{})}),hip=(S.hip||15)+bob*.5,cw=S.cw||10.5,lean=(mv?2:0)+slam*3-Math.max(0,raise)*2,chestH=hip+(S.torso||15),top=chestH+(S.chest||5);
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.fillStyle='rgba(0,0,0,.26)';c.beginPath();c.ellipse(g.x,g.y,(cw+7)*Z*1.1,(cw+7)*Z*.5,0,0,7);c.fill();}
  const items=[];const add=(d,fn)=>items.push({d,fn});
  // one solid block: centre, three half-axes (in the giant's space), a colour; o.front(face) draws on its front face
  const VIEW=[1,1,.75];
  function box(cen,A,Bv,C,col,o){o=o||{};const corners=[];for(const i of [-1,1])for(const j of [-1,1])for(const k of [-1,1])corners.push(g3Add(cen,g3Add(g3Mul(A,i),g3Add(g3Mul(Bv,j),g3Mul(C,k)))));
    // faces as corner indices (i*4+j*2+k with -1 -> 0, 1 -> 1)
    const F=[[A,[4,5,7,6]],[g3Mul(A,-1),[0,2,3,1]],[Bv,[2,6,7,3]],[g3Mul(Bv,-1),[0,1,5,4]],[C,[1,3,7,5]],[g3Mul(C,-1),[0,4,6,2]]];
    const cd=pt(...cen).d;
    add(cd+(o.dz||0),()=>{const sc=corners.map(q=>pt(...q));
      for(const [n0,idx] of F){const n=g3Nrm(toW(n0));const vis=n[0]+n[1]+n[2]*VIEW[2];if(vis<=.02)continue;
        const lum=n[2]*.42-(n[0]-n[1])*.2+(o.lit||0);c.fillStyle=g3Tone(col,Math.max(-.6,Math.min(.6,lum)));
        c.beginPath();idx.forEach((ii,t)=>t?c.lineTo(sc[ii].x,sc[ii].y):c.moveTo(sc[ii].x,sc[ii].y));c.closePath();c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();
        if(o.face)try{o.face(idx.map(ii=>sc[ii]),n0,n);}catch(e){}}});
    return corners;}
  // a block running from p0 to p1 (a limb), w wide and t thick
  function seg(p0,p1,w,t,col,o){const U=g3Mul(g3Sub(p1,p0),.5),cen=g3Add(p0,U),side=[0,1,0];let V=g3Sub(side,g3Mul(U,g3Dot(side,U)/g3Dot(U,U)));V=g3Mul(g3Nrm(V),w/2);
    const Wv=g3Mul(g3Nrm(g3Cross(U,V)),t/2);return box(cen,U,V,Wv,col,o);}
  const cube=(cen,ha,hb,hh,col,o)=>box(cen,[ha,0,0],[0,hb,0],[0,0,hh],col,o);

  // ---- legs: two thick blocks and a broad foot, planted in turn as it strides ----
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*3:0,fa=s*5,bb=b*(S.legB||5.6);
    const col=sideD(b)<0?L.dark:L.body,knee=[fa*.45+1.2,bb,hip*.5+lift*.6],ft=[fa,bb,2.6+lift];
    seg([0,bb,hip],knee,S.thigh||7.4,7.4,col,{dz:sideD(b)<0?-3:0});seg(knee,ft,(S.thigh||7.4)*.88,6.6,col,{dz:sideD(b)<0?-3:0});
    cube([fa+1.4,bb,1.4+lift],4.6,3.8,1.4,L.dark,{dz:sideD(b)<0?-3:0});}
  // ---- body: a broad chest block over a narrower waist, leaning in as it smashes ----
  cube([0,0,hip+2.6],4.6,cw*.62,3,L.dark);
  const chest=[lean*.5,0,chestH-2];const chestC=cube(chest,S.cd||6.2,cw,S.ch||7.4,L.body,{face:B.chestFace?(q,n0)=>{if(n0[0]>.5)B.chestFace(c,q,G3.ctx);}:null});
  // ---- head: small and low between the shoulders ----
  const hu=top+(S.head||4)+(mv?-.8:0)+Math.max(0,raise)*1.5,ha=lean*.5+(S.headA||1.6),headC=[ha,0,hu];
  // ---- arms: long, swinging as it walks, raised and smashed down for the attack ----
  const hands={};
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*4.5:Math.sin(now*1.4+b)*.6,R=Math.max(-.3,raise);
    const sh=[lean*.5,b*(cw+3),chestH+3],el=[lean*.5+2+sw*.5+R*2,b*(cw+5-R*2),chestH-6+R*15-slam*2],hd=[lean*.5+5+sw+R*1.5+slam*6,b*(cw+3.5-R*5-slam*3),hip-4+R*29-slam*7];
    if(angry&&!(u<1)&&!mv){hd[2]+=2+Math.sin(now*3+b)*1;}
    hands[b]=hd;const col=sideD(b)<0?L.dark:L.body,dz=sideD(b)<0?-4:4;
    const pad=S.pad||4.2;cube(sh,pad,pad*1.05,pad*.95,L.pad||L.body,{dz:dz-1});seg(sh,el,S.arm||6.4,S.arm||6.4,col,{dz});seg(el,hd,(S.arm||6.4)*1.06,(S.arm||6.4)*1.03,col,{dz:dz+.5});
    cube(hd,S.fist||4.4,S.fist||4.4,S.fist||4.4,L.fist||L.dark,{dz:dz+1});
    // a weapon in the hand: held up and forward, swung back over the head, then brought down in front
    const Wp=B.weapon;if(Wp&&b===(Wp.hand||1)){const R2=Math.max(0,raise),wd=g3Nrm([.4-R2*1.25+slam*1.9,b*.55*(1-R2)*(1-slam),1-slam*1.9+R2*.1]),len=Wp.len||22;
      const base=g3Add(hd,g3Mul(wd,-(Wp.back||3))),grip=g3Add(hd,g3Mul(wd,Wp.grip||4)),tip=g3Add(hd,g3Mul(wd,len)),wz=dz+2;
      seg(base,grip,1.6,1.6,Wp.hilt||'#3a2a1a',{dz:wz});
      if(Wp.kind==='sword'){seg(g3Add(grip,[0,-3.2,0]),g3Add(grip,[0,3.2,0]),1.6,1.8,Wp.guard||'#8a7a5a',{dz:wz+.1});seg(grip,tip,Wp.w||3,.9,Wp.col||'#c8ccd8',{dz:wz+.2,lit:.15,face:Wp.glow?(q)=>{G3.glowEdge(c,q,Wp.glow);}:null});}
      else{seg(grip,tip,1.5,1.5,Wp.hilt||'#4a3220',{dz:wz});const fw=g3Nrm(g3Cross(wd,[0,1,0])),h0=g3Add(tip,g3Mul(wd,-(Wp.hl||6)));
        if(Wp.kind==='axe'){const m0=g3Add(h0,g3Mul(wd,(Wp.hl||6)/2)),bl=g3Add(m0,g3Mul(fw,-(Wp.hw||5)));box(g3Mul(g3Add(m0,bl),.5),g3Mul(g3Sub(bl,m0),.5),g3Mul(wd,(Wp.hl||6)/2),[0,.6,0],Wp.col||'#b04a2a',{dz:wz+.2,lit:.1});}
        else if(Wp.kind==='hammer')cube(tip,3.2,3.6,3.2,Wp.col||'#6a6a70',{dz:wz+.2});
        else if(Wp.kind==='scythe'||Wp.kind==='sickle'){const curve=[];for(let i=0;i<=6;i++){const a=i/6;curve.push(g3Add(tip,g3Add(g3Mul(fw,-(Wp.hw||10)*Math.sin(a*1.6)),g3Mul(wd,-(Wp.hl||5)*a*a))));}
          add(pt(...tip).d+wz,()=>{const o=curve.map(q=>pt(...q));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.strokeStyle=OL;c.lineWidth=4;c.stroke();c.strokeStyle=Wp.col||'#d8dce0';c.lineWidth=2.4;c.stroke();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=.8;c.stroke();});}
        else if(Wp.kind==='fork'){for(const k of [-2.4,0,2.4])seg(g3Add(tip,[0,k,0]),g3Add(tip,g3Add([0,k,0],g3Mul(wd,5))),.9,.9,Wp.col||'#9a9aa0',{dz:wz+.2});seg(g3Add(tip,[0,-2.8,0]),g3Add(tip,[0,2.8,0]),1,1,Wp.col||'#9a9aa0',{dz:wz+.1});}}
      hands.tip=tip;}}
  // a cape from the shoulders, swaying behind it
  if(L.cape){const cx=chest[0]-(S.cd||6.2),sw=(mv?2.5:1)*Math.sin(now*2)+(mv?3:0)+Math.max(0,raise)*-1;
    add(pt(cx-1,0,chestH).d-1.5,()=>{const n=7,top=[],bot=[];for(let i=0;i<=n;i++){const b=-cw*.95+i*cw*1.9/n;top.push(pt(cx,b,chestH+5));bot.push(pt(cx-4-sw-Math.sin(now*2.6+i)*.8,b*1.12,3+(i%2?2.4:0)));}
      c.beginPath();top.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));for(let i=n;i>=0;i--)c.lineTo(bot[i].x,bot[i].y);c.closePath();
      const g=c.createLinearGradient(0,top[0].y,0,bot[0].y);g.addColorStop(0,L.cape);g.addColorStop(1,g3Tone(L.cape,-.45));c.fillStyle=g;c.fill();c.strokeStyle=OL;c.lineWidth=1.1;c.stroke();});}
  G3.ctx={add,pt,P3,box,seg,cube,c,hip,top,chestH,chest,headC,hands,mv,ph,u,raise,slam,angry,lean,L,OL,nearB,sideD,cw,S,Z};
  const headCorners=cube(headC,S.hd||3.8,S.hw||4,S.hh||3.6,L.head||L.body,{face:(q,n0)=>{if(n0[0]>.5&&B.face)B.face(c,q,G3.ctx);}});
  if(B.deco)try{B.deco(G3.ctx);}catch(e){}
  items.sort((A,Bb)=>A.d-Bb.d);for(const it of items){try{it.fn();}catch(e){}}
  c.restore();return 1;}

// a point inside a face (q: its four corners on screen, s,t from 0 to 1 across and up)
function g3On(q,s,t){const a={x:q[0].x+(q[3].x-q[0].x)*s,y:q[0].y+(q[3].y-q[0].y)*s},b={x:q[1].x+(q[2].x-q[1].x)*s,y:q[1].y+(q[2].y-q[1].y)*s};return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};}
// two glowing eyes on the front of the head
function g3Eyes(c,q,col,glow,k){for(const s of [.3,.7]){const o=g3On(q,s,.6);B3.glow(c,o,6*(k||1),glow,.85);c.fillStyle=col;c.beginPath();c.ellipse(o.x,o.y,1.6*(k||1),1.1*(k||1),0,0,7);c.fill();}}
// a glowing crack across a face
function g3Crack(c,q,pts,col,w){c.save();c.strokeStyle=col;c.lineWidth=w||1.4;c.shadowColor=col;c.shadowBlur=window.LITE?0:6;c.beginPath();pts.forEach(([s,t],i)=>{const o=g3On(q,s,t);i?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y);});c.stroke();c.restore();}
// a spike or crystal standing out of the body (base point, tip point, width), lit on one side
function g3Spike({c,pt,OL},base,tip,w,col,lite){const a=pt(...base),t=pt(...tip),dx=t.x-a.x,dy=t.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;
  c.beginPath();c.moveTo(a.x+nx,a.y+ny);c.lineTo(a.x+dx*.8+nx*.8,a.y+dy*.8+ny*.8);c.lineTo(t.x,t.y);c.lineTo(a.x+dx*.8-nx*.8,a.y+dy*.8-ny*.8);c.lineTo(a.x-nx,a.y-ny);c.closePath();
  c.fillStyle=col;c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke();c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+dx*.8+nx*.7,a.y+dy*.8+ny*.7);c.lineTo(t.x,t.y);c.closePath();c.fillStyle=lite||'rgba(255,255,255,.45)';c.fill();}
// rising motes (smoke, embers, dust, snow): n of them from a spot
function g3Motes({add,pt,c},at,n,col,size,rise,spread,speed){add(9e3,()=>{for(let i=0;i<n;i++){const t=(now*(speed||.5)+i/n)%1,o=pt(at[0]+Math.sin(i*2.3)*spread*t,at[1]+Math.cos(i*1.7)*spread*t,at[2]+t*rise);
  c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.8;c.fillStyle=col;c.beginPath();c.arc(o.x,o.y,size*(.5+t),0,7);c.fill();}c.globalAlpha=B3.ga;});}

// a cone (a pointed hat): a base ring and a tip
function g3Cone({c,pt,OL},base,r,tip,col,band){const o=pt(...base),t=pt(...tip);const rx=r*1.32*1.1,ry=r*1.32*.55;
  c.fillStyle=col;c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.ellipse(o.x,o.y,rx*1.5,ry*1.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.moveTo(o.x-rx,o.y);c.quadraticCurveTo(o.x-rx*.4,o.y-(o.y-t.y)*.5,t.x,t.y);c.quadraticCurveTo(o.x+rx*.5,o.y-(o.y-t.y)*.4,o.x+rx,o.y);c.closePath();c.fill();c.stroke();
  if(band){c.fillStyle=band;c.beginPath();c.ellipse(o.x,o.y-1.2,rx*1.02,ry*.9,0,0,Math.PI);c.lineTo(o.x-rx*1.02,o.y-3);c.ellipse(o.x,o.y-3,rx*.98,ry*.85,0,Math.PI,0,true);c.closePath();c.fill();}}
// glowing seams across a face, the same pattern every frame
function g3Seams(c,q,col,seed){const r=seeded(seed||7);for(let k=0;k<3;k++){const pts=[];let s=r(),t=0;for(let i=0;i<4;i++){pts.push([s,t]);s=Math.max(.05,Math.min(.95,s+(r()-.5)*.5));t+=.25+r()*.1;}g3Crack(c,q,pts,col,1.3);}}
Object.assign(BOSS3D,{
  rimeheart:{yeti:true,giant:true,OL:'#1e3448',S:{hip:16,cw:11.5,torso:15,ch:8,fist:5},
    L:{body:'#9fd4f0',dark:'#6aa8d0',head:'#b8e2f8',fist:'#7ab8e0'},
    chestFace:(c,q)=>{const o=g3On(q,.5,.55),p=.8+.2*Math.sin(now*3);B3.glow(c,o,14*p,'rgba(120,220,255,.95)',.9);
      c.save();c.translate(o.x,o.y);c.scale(p,p);c.fillStyle='#e8fbff';c.strokeStyle='#2a6a9a';c.lineWidth=.8;c.beginPath();c.moveTo(0,3.4);c.bezierCurveTo(-5,0,-3.6,-4,0,-1.8);c.bezierCurveTo(3.6,-4,5,0,0,3.4);c.fill();c.stroke();c.restore();
      g3Crack(c,q,[[.15,.2],[.3,.35],[.28,.5]],'rgba(255,255,255,.7)',1);g3Crack(c,q,[[.85,.8],[.7,.7],[.74,.55]],'rgba(255,255,255,.7)',1);},
    face:(c,q)=>g3Eyes(c,q,'#ffffff','rgba(100,220,255,.95)'),
    deco:G=>{const {add,pt,chestH,cw,lean,top}=G;
      for(const b of [-1,1])add(pt(lean*.5,b*(cw+3),chestH+6).d+3,()=>{for(const [da,db,h,l] of [[0,0,0,9],[-2,1.5,-.5,6],[2,-1.2,-.5,6.5]])g3Spike(G,[lean*.5+da,b*(cw+3)+db,chestH+6+h],[lean*.5+da-1,b*(cw+5)+db*1.6,chestH+6+h+l],1.6,'#cdeeff');});
      add(pt(-4,0,top).d-1,()=>{for(const [b,l] of [[-5,7],[0,9],[5,7],[-2.5,5],[2.5,5]])g3Spike(G,[lean*.5-5,b,top-1],[lean*.5-8,b*1.2,top-1+l],1.5,'#bfe8ff');});
      g3Motes(G,[0,0,top+6],8,'#ffffff',.9,-26,16,.3);}},
  canyontyrant:{yeti:true,giant:true,OL:'#2a120a',S:{hip:15,cw:10.5,torso:14},
    L:{body:'#b8603a',dark:'#7a3a22',head:'#c87048',fist:'#8a4428'},
    chestFace:(c,q)=>{for(const t of [.25,.5,.75])g3Crack(c,q,[[0,t],[.35,t+.04],[.65,t-.03],[1,t+.02]],'rgba(255,220,180,.45)',1.6);},
    face:(c,q)=>g3Eyes(c,q,'#fff0a0','rgba(255,160,60,.9)'),
    deco:G=>{const {add,pt,headC,lean}=G;add(pt(...headC).d+2,()=>{for(const [b,l] of [[-3,4],[-1,6],[1,5.4],[3,4.2]])g3Spike(G,[headC[0],b,headC[2]+3.4],[headC[0]-.5,b*1.1,headC[2]+3.4+l],1.3,'#d07850','rgba(255,220,180,.35)');});
      if(G.mv||G.slam>.2)g3Motes(G,[0,0,1],6,'rgba(200,150,100,.8)',2,8,10,.9);}},
  ashcolossus:{yeti:true,giant:true,OL:'#141010',S:{hip:16,cw:11,torso:15,fist:4.8},
    L:{body:'#5e5858',dark:'#3a3636',head:'#6a6464',fist:'#4a4444'},
    chestFace:(c,q)=>{const p=.7+.3*Math.sin(now*2.4);g3Crack(c,q,[[.5,.95],[.45,.7],[.58,.5],[.42,.3],[.5,.05]],`rgba(255,140,40,${p})`,2);g3Crack(c,q,[[.45,.7],[.2,.6],[.1,.4]],`rgba(255,120,30,${p})`,1.6);g3Crack(c,q,[[.58,.5],[.85,.42]],`rgba(255,120,30,${p})`,1.6);},
    face:(c,q)=>{g3Eyes(c,q,'#ffe080','rgba(255,120,30,.95)');g3Crack(c,q,[[.3,.25],[.5,.3],[.7,.25]],'rgba(255,140,40,.9)',1.4);},
    deco:G=>{const {top,lean}=G;g3Motes(G,[lean*.5-4,0,top],7,'rgba(90,86,86,.55)',3,24,6,.25);g3Motes(G,[lean*.5,0,G.hip+8],6,'#ffb040',.7,20,12,.6);}},
  geodecolossus:{yeti:true,giant:true,OL:'#1a1028',S:{hip:15,cw:11,torso:14},
    L:{body:'#5a4a6a',dark:'#3a2e48',head:'#6a5a7a',fist:'#7a5ab8'},
    chestFace:(c,q)=>{const o=g3On(q,.5,.5);B3.glow(c,o,10,'rgba(190,140,255,.9)',.8);c.fillStyle='#d8c0ff';c.strokeStyle='#3a2058';c.lineWidth=.8;
      c.beginPath();c.moveTo(o.x,o.y-5);c.lineTo(o.x+3.4,o.y);c.lineTo(o.x,o.y+5);c.lineTo(o.x-3.4,o.y);c.closePath();c.fill();c.stroke();
      g3Crack(c,q,[[.2,.15],[.35,.4],[.3,.6]],'rgba(200,160,255,.8)',1.2);},
    face:(c,q)=>g3Eyes(c,q,'#f0e0ff','rgba(180,120,255,.95)'),
    deco:G=>{const {add,pt,chestH,cw,lean,top}=G;
      add(pt(-6,0,top).d-2,()=>{for(const [b,h,l,w] of [[0,0,14,2.6],[-4,-2,10,2],[4,-2,11,2.2],[-7,-5,7,1.6],[6.5,-5,8,1.8]])g3Spike(G,[lean*.5-6,b,top+h],[lean*.5-9,b*1.3,top+h+l],w,'#a07ae8','rgba(240,220,255,.6)');});
      for(const b of [-1,1])add(pt(lean*.5,b*(cw+3),chestH+5).d+3,()=>{g3Spike(G,[lean*.5,b*(cw+3),chestH+6],[lean*.5-1,b*(cw+6),chestH+12],1.4,'#b08aff','rgba(240,220,255,.6)');});
      add(9e3,()=>{const t=now%2.4;if(t<.3){const o=pt(lean*.5-9,0,top+14),cc=G.c;cc.globalAlpha=B3.ga*(1-t/.3);cc.fillStyle='#ffffff';cc.beginPath();cc.arc(o.x,o.y,2.2,0,7);cc.fill();cc.globalAlpha=B3.ga;}});}},
  rustforeman:{yeti:true,giant:true,OL:'#1e1008',S:{hip:14,cw:11,torso:15,ch:8,arm:6},
    L:{body:'#a8603a',dark:'#6e3a20',head:'#c8a040',fist:'#5a4a40'},
    chestFace:(c,q)=>{const p=.7+.3*Math.sin(now*3.2);const g0=g3On(q,.25,.2),g1=g3On(q,.75,.2),g2=g3On(q,.75,.55),g3=g3On(q,.25,.55);
      c.fillStyle='#1a0c06';c.beginPath();c.moveTo(g0.x,g0.y);c.lineTo(g1.x,g1.y);c.lineTo(g2.x,g2.y);c.lineTo(g3.x,g3.y);c.closePath();c.fill();
      const o=g3On(q,.5,.38);B3.glow(c,o,9,`rgba(255,140,40,${p})`,.9);c.strokeStyle='#3a2414';c.lineWidth=1.2;for(const s of [.35,.5,.65]){const a=g3On(q,s,.2),b=g3On(q,s,.55);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
      c.fillStyle='#d8a070';for(const [s,t] of [[.1,.1],[.9,.1],[.1,.9],[.9,.9],[.5,.85]]){const r=g3On(q,s,t);c.beginPath();c.arc(r.x,r.y,.9,0,7);c.fill();}},
    face:(c,q)=>{const a=g3On(q,.2,.5),b=g3On(q,.8,.5);c.strokeStyle='#ffe080';c.lineWidth=2;c.shadowColor='#ffb040';c.shadowBlur=window.LITE?0:6;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.shadowBlur=0;},
    deco:G=>{const {add,pt,cube,top,lean,headC}=G;
      // a chimney on its back puffing smoke, and a lamp on its helmet
      cube([lean*.5-6,-4,top+3],1.6,1.6,4.5,'#4a3a30');g3Motes(G,[lean*.5-6,-4,top+8],7,'rgba(70,64,60,.55)',2.6,22,5,.35);
      add(pt(headC[0]+4,0,headC[2]+2).d+2,()=>{const o=pt(headC[0]+4.2,0,headC[2]+1.5);B3.glow(G.c,o,8,'rgba(255,230,140,.9)',.8);G.c.fillStyle='#fff6c8';G.c.beginPath();G.c.arc(o.x,o.y,1.6,0,7);G.c.fill();});}}});

Object.assign(BOSS3D,{
  warlord:{yeti:true,giant:true,OL:'#0e0a0a',S:{hip:14,cw:9,torso:14,ch:7,arm:5,fist:3.4,pad:4.8,hd:3.4,hw:3.4,hh:3.8,thigh:6,legB:4.6,headA:1.2},
    L:{body:'#34323a',dark:'#1e1c22',head:'#3e3c44',pad:'#46444c',fist:'#26242c',cape:'#8a1c1c'},
    weapon:{kind:'sword',len:27,w:3.6,col:'#3a3a44',glow:'#ff8a30',guard:'#6a4a24',hilt:'#2a1a10'},
    chestFace:(c,q)=>{const p=.6+.4*Math.sin(now*2.2);g3Seams(c,q,`rgba(255,140,50,${p})`,11);},
    face:(c,q)=>{const a=g3On(q,.2,.55),b=g3On(q,.8,.55),m0=g3On(q,.5,.55),m1=g3On(q,.5,.15);c.save();c.strokeStyle='#ff9a40';c.shadowColor='#ff7a20';c.shadowBlur=window.LITE?0:8;c.lineWidth=1.6;
      c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.moveTo(m0.x,m0.y);c.lineTo(m1.x,m1.y);c.stroke();c.restore();},
    deco:G=>{const {add,pt,headC,S}=G;add(pt(...headC).d+3,()=>{for(const b of [-1,1])g3Spike(G,[headC[0],b*(S.hw-.4),headC[2]+2],[headC[0]-1.5,b*(S.hw+4.5),headC[2]+9],1.3,'#d8ccb0','rgba(255,255,255,.5)');});
      g3Motes(G,[G.lean*.5,0,G.hip+6],6,'#ffa040',.7,22,12,.5);}},
  ignarok:{yeti:true,giant:true,OL:'#120806',S:{hip:15,cw:11,torso:15,fist:4.8,pad:5,hd:4,hw:4.2},
    L:{body:'#2e1c16',dark:'#1a0e0a',head:'#3a241a',fist:'#2a1812',pad:'#3a241a'},
    weapon:{kind:'axe',len:27,col:'#c84a22',hw:8,hl:9,hilt:'#3a1a0e'},
    chestFace:(c,q)=>{const p=.65+.35*Math.sin(now*2.6);g3Seams(c,q,`rgba(255,110,30,${p})`,5);const o=g3On(q,.5,.5);B3.glow(c,o,12*p,'rgba(255,120,30,.9)',.7);},
    face:(c,q)=>{g3Eyes(c,q,'#ffe060','rgba(255,80,20,.95)');g3Crack(c,q,[[.25,.2],[.5,.28],[.75,.2]],'rgba(255,130,40,.95)',1.4);},
    deco:G=>{const {add,pt,headC,S,OL,c}=G;add(pt(headC[0]+S.hd,0,headC[2]+S.hh).d+2,()=>b3Crown(c,(a,b,h)=>pt(a,b,h),headC[0]+S.hd*.6,headC[2]+S.hh,S.hw*.95,OL,'#ff3a2a',1.1));
      g3Motes(G,[G.lean*.5,0,G.top],8,'#ff8a30',.8,26,10,.5);g3Motes(G,[0,0,1],5,'rgba(60,40,30,.5)',2.4,16,8,.3);}},
  fallenpaladin:{yeti:true,giant:true,OL:'#14141e',S:{hip:14,cw:8.5,torso:13,ch:6.5,arm:4.6,fist:3,pad:4.6,hd:3.2,hw:3.2,hh:3.6,thigh:5.4,legB:4.2,headA:1.2},
    L:{body:'#8e8ea4',dark:'#5a5a70',head:'#a4a4b6',pad:'#9e9eb4',fist:'#6a6a80',cape:'#4a2a6a'},
    weapon:{kind:'sword',len:25,w:3,col:'#a8b0c4',glow:'#b08aff',guard:'#5a4a7a'},
    chestFace:(c,q)=>{const a=g3On(q,.5,.15),b=g3On(q,.5,.85),l=g3On(q,.2,.6),r=g3On(q,.8,.6);c.strokeStyle='rgba(60,30,90,.8)';c.lineWidth=2.2;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.moveTo(l.x,l.y);c.lineTo(r.x,r.y);c.stroke();
      g3Crack(c,q,[[.7,.1],[.6,.3],[.75,.45]],'rgba(30,20,40,.8)',1.2);},
    face:(c,q)=>{const a=g3On(q,.15,.55),b=g3On(q,.85,.55);c.strokeStyle='#120e1a';c.lineWidth=2.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();g3Eyes(c,q,'#e8d8ff','rgba(170,110,255,.95)',.8);},
    deco:G=>{const {add,pt,headC,c,S}=G;add(pt(...headC).d+4,()=>{const o=pt(headC[0]-.5,0,headC[2]+S.hh+5);c.save();c.strokeStyle='rgba(150,100,230,.85)';c.lineWidth=1.8;c.shadowColor='#8a5ad8';c.shadowBlur=window.LITE?0:6;
        c.beginPath();c.ellipse(o.x,o.y,6,2.2,0,.3,2.6);c.stroke();c.beginPath();c.ellipse(o.x,o.y,6,2.2,0,3.4,5.9);c.stroke();c.restore();});
      g3Motes(G,[0,0,2],6,'rgba(150,110,220,.6)',1.6,18,12,.35);}},
  grandscarecrow:{yeti:true,giant:true,OL:'#1e140a',S:{hip:13,cw:8,torso:12,ch:6.5,arm:3.6,fist:2.6,pad:3.4,hd:4.2,hw:4.2,hh:4.2,thigh:3.2,legB:2.8,head:5},
    L:{body:'#5e3e8e',dark:'#3e2662',head:'#e2cc94',fist:'#d8b860',pad:'#6a4a9a'},
    weapon:{kind:'scythe',len:26,col:'#c8ccd0',hw:11,hl:6,hilt:'#5a3a1e'},
    chestFace:(c,q)=>{for(const [s,t] of [[.3,.3],[.7,.6]]){const o=g3On(q,s,t);c.fillStyle='#c8a060';c.strokeStyle='#3a2410';c.lineWidth=.7;c.fillRect(o.x-2.4,o.y-2,4.8,4);c.strokeRect(o.x-2.4,o.y-2,4.8,4);}},
    face:(c,q)=>{g3Eyes(c,q,'#ffe060','rgba(255,150,30,.95)',.9);const a=g3On(q,.2,.25),b=g3On(q,.8,.25);c.strokeStyle='#3a2410';c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2+2.4,b.x,b.y);c.stroke();
      for(let i=1;i<6;i++){const o=g3On(q,.2+i*.1,.25);c.beginPath();c.moveTo(o.x,o.y-1);c.lineTo(o.x,o.y+2.2);c.stroke();}},
    deco:G=>{const {add,pt,headC,S,hands}=G;add(pt(...headC).d+3,()=>g3Cone(G,[headC[0],0,headC[2]+S.hh],5.2,[headC[0]-4,1.5,headC[2]+S.hh+13],'#6a4a2a','#a8321e'));
      for(const b of [-1,1])add(pt(...hands[b]).d+5,()=>{const h=hands[b];for(let i=0;i<5;i++)g3Spike(G,[h[0],h[1],h[2]],[h[0]+2+Math.sin(i)*2,h[1]+(i-2)*1.4,h[2]-4-i%2*2],.7,'#e8c860','rgba(255,255,255,.3)');});}},
  harvestmatron:{yeti:true,giant:true,OL:'#2a1a06',S:{hip:13,cw:9,torso:14,arm:4.6,fist:3.2,pad:4,hd:3.8,hw:3.8,hh:4,thigh:5,legB:4},
    L:{body:'#e2b444',dark:'#a87a20',head:'#ecc664',fist:'#c89830',pad:'#e8c058'},
    weapon:{kind:'sickle',len:12,col:'#d0d4d8',hw:7,hl:4,hilt:'#6a4420'},
    chestFace:(c,q)=>{c.strokeStyle='rgba(120,80,20,.6)';c.lineWidth=1;for(let i=0;i<6;i++){const a=g3On(q,.1+i*.16,.05),b=g3On(q,.05+i*.16,.95);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
      const a=g3On(q,0,.15),b=g3On(q,1,.15);c.strokeStyle='#c0282a';c.lineWidth=2.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();},
    face:(c,q)=>{g3Eyes(c,q,'#3a2a10','rgba(255,220,120,.6)',.8);for(const s of [.2,.8]){const o=g3On(q,s,.3);c.fillStyle='rgba(230,90,80,.5)';c.beginPath();c.arc(o.x,o.y,1.4,0,7);c.fill();}},
    deco:G=>{const {add,pt,cube,headC,S,hip,cw}=G;cube([0,0,hip-1.5],6.4,cw*.95,4.6,'#d8a030');
      add(pt(...headC).d+3,()=>{for(let i=0;i<9;i++){const b=-5+i*1.25,l=5+Math.sin(i*1.3)*1.6+(i===4?3:0);g3Spike(G,[headC[0]-1,b,headC[2]+S.hh],[headC[0]-2.5,b*1.35,headC[2]+S.hh+l],.9,i%2?'#f2d060':'#e0b040','rgba(255,255,255,.35)');}});
      add(pt(headC[0]+S.hd,0,headC[2]).d+1,()=>{const o=pt(headC[0]+S.hd*.6,-S.hw,headC[2]+S.hh-.5),t=pt(headC[0]-2,-S.hw-4-Math.sin(now*2)*1.2,headC[2]+S.hh-4);G.c.strokeStyle='#c0282a';G.c.lineWidth=1.6;G.c.beginPath();G.c.moveTo(o.x,o.y);G.c.quadraticCurveTo(o.x-6,o.y+2,t.x,t.y);G.c.stroke();});}},
  bramblewarden:{yeti:true,giant:true,OL:'#101a08',S:{hip:14,cw:10,torso:14},
    L:{body:'#3e5c24',dark:'#283e16',head:'#4a6a2a',fist:'#33481e'},
    chestFace:(c,q)=>{for(const [s,t] of [[.25,.3],[.7,.65],[.4,.8],[.8,.2]]){const o=g3On(q,s,t);c.fillStyle='#d83a4a';c.strokeStyle='#5a0a14';c.lineWidth=.6;c.beginPath();c.arc(o.x,o.y,1.8,0,7);c.fill();c.stroke();c.fillStyle='#ff9aa8';c.beginPath();c.arc(o.x-.5,o.y-.5,.6,0,7);c.fill();}},
    face:(c,q)=>g3Eyes(c,q,'#e8ffb0','rgba(160,255,90,.9)'),
    deco:G=>{const {add,pt,chestH,cw,lean,top,hip,headC}=G;const r=seeded(4);const thorns=[];for(let i=0;i<16;i++)thorns.push([lean*.5+(r()-.5)*12,(r()-.5)*2*(cw+2),hip+r()*(top-hip+2)]);
      for(const t of thorns)add(pt(...t).d+.5,()=>{const out=[t[0]+(t[0]>0?2:-2.5),t[1]*1.25,t[2]+1.2];g3Spike(G,t,out,.8,'#8a6a3a','rgba(255,230,180,.3)');});
      add(pt(...headC).d+3,()=>{for(const b of [-2.5,0,2.5])g3Spike(G,[headC[0],b,headC[2]+3.4],[headC[0]-1,b*1.6,headC[2]+8],.9,'#6a4a24');});}},
  glenkeeper:{yeti:true,giant:true,OL:'#141a14',S:{hip:14,cw:10,torso:14},
    L:{body:'#7e847c',dark:'#545a52',head:'#8a9088',fist:'#62685e'},
    chestFace:(c,q)=>{for(const [s,t,r] of [[.2,.8,4],[.75,.25,3],[.55,.7,2.4]]){const o=g3On(q,s,t);c.fillStyle='#5a9a3a';c.beginPath();c.ellipse(o.x,o.y,r*1.3,r,0,0,7);c.fill();c.fillStyle='#7aba4a';c.beginPath();c.ellipse(o.x-.8,o.y-.6,r*.7,r*.5,0,0,7);c.fill();}
      const o=g3On(q,.45,.45);c.strokeStyle='rgba(140,255,160,.7)';c.lineWidth=1.2;c.beginPath();c.arc(o.x,o.y,3,0,6);c.stroke();},
    face:(c,q)=>g3Eyes(c,q,'#e0ffe0','rgba(120,255,150,.9)'),
    deco:G=>{const {add,pt,headC,S,c}=G;add(pt(...headC).d+3,()=>{for(const b of [-1,1]){const o=[headC[0]-.5,b*(S.hw-.5),headC[2]+S.hh],m=[headC[0]-1.5,b*(S.hw+3),headC[2]+S.hh+6],t=[headC[0]-3,b*(S.hw+2),headC[2]+S.hh+11],f=[headC[0]-1,b*(S.hw+7),headC[2]+S.hh+9];
        const A=pt(...o),M=pt(...m),T=pt(...t),F=pt(...f);for(const [w,col] of [[2.8,G.OL],[1.6,'#8a6a40']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(A.x,A.y);c.lineTo(M.x,M.y);c.lineTo(T.x,T.y);c.moveTo(M.x,M.y);c.lineTo(F.x,F.y);c.stroke();}
        c.fillStyle='#6aaa4a';c.beginPath();c.ellipse(T.x,T.y,2,1.2,.5,0,7);c.fill();}});
      g3Motes(G,[0,0,G.top],5,'rgba(160,255,140,.8)',.7,14,14,.3);}}});
Object.assign(B3_TOP,{warlord:50,ignarok:54,fallenpaladin:48,grandscarecrow:52,harvestmatron:52,bramblewarden:48,glenkeeper:50});
Object.assign(B3_ATK,{warlord:'smash',ignarok:'smash',fallenpaladin:'smash',grandscarecrow:'smash',harvestmatron:'smash',bramblewarden:'smash',glenkeeper:'smash'});
Object.assign(B3_HITCOL,{warlord:'#ffa040',ignarok:'#ff7a30',fallenpaladin:'#c8a8ff',grandscarecrow:'#e8c860',harvestmatron:'#ffe08a',bramblewarden:'#a8e070',glenkeeper:'#b0f0a0'});
{const _dy=drawYeti3d;drawYeti3d=function(p,B,O){return B.giant?drawGiant3d(p,B,O):_dy.apply(this,arguments);};}
Object.assign(B3_TOP,{rimeheart:54,canyontyrant:50,ashcolossus:52,geodecolossus:50,rustforeman:52});
Object.assign(B3_ATK,{rimeheart:'smash',canyontyrant:'smash',ashcolossus:'smash',geodecolossus:'smash',rustforeman:'smash'});
Object.assign(B3_HITCOL,{rimeheart:'#bfeeff',canyontyrant:'#e0a070',ashcolossus:'#ffa040',geodecolossus:'#c8a8ff',rustforeman:'#ffb060'});
