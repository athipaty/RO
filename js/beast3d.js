"use strict";
/* ================= the last flat bosses in 3D: bugs, plants, sea beasts (v2.3.490, user request: "continue the boss") =================
   Built from the same round parts as the robed ghosts and walking trees (js/robe3d.js): bodies turned on a wheel or
   squashed into eggs, tubes for legs, tails and tentacles, flat petals and wings, all drawn back to front so they turn
   as they move. The HP bar, see-through, attack timing and size are the other 3D bosses' (js/boss3d.js).
     Scarab Queen      a jewelled blue beetle with a gold seam and horn, a little crown, glassy wings that buzz
     Mire Matriarch    a green mantis standing tall, her folded blades raised and struck down at you
     Dune Tyrant       a sand scorpion, pincers open, its tail curled over its back, a green-lit sting that strikes
     Thornmother       a man-eating flower, pink petals round a snapping green head, thorny vines for arms
     Orchidra          an orchid lady on stalk legs, a skirt of petals and a great orchid hat
     Gloom King        a mushroom king: a pale stem with a stern face under a purple spotted cap, crown, cape and staff
     Marsh Hag         a hunched hooded hag with a long nose, a toad on her hood and a lantern on her staff
     Kraken Matron     a purple octopus in a pool, eight curling arms, the front two raised to slam
     Leviathan         a sea serpent rising out of the water in coils, a coral crown, jaws that snap down
     Reef Matriarch    a great glowing jellyfish with a coral crown and long trailing tentacles
   All original artwork, drawn in code. */
// an egg shape: centre, half-sizes along its length (a), across (b) and up (h)
function r3Ell(G,cen,ax,ay,az,col,o){o=o||{};const rings=[],n=o.n||(G.lite?5:6);for(let k=0;k<=n;k++){const f=Math.PI*(1-k/n);rings.push({h:cen[2]+Math.cos(f)*az,r:Math.max(.02,Math.sin(f)),rx:ax,ry:ay,ox:cen[0],oy:cen[1]});}
  return G.lathe(rings,{N:o.N||14,base:col,...o});}
// a smooth bendy tube through points (a tail, a tentacle, a neck), w0 wide at the start and w1 at the end
function r3Chain(G,pts,w0,w1,col,o){o=o||{};const {c,pt,Z}=G,n=pts.length-1,ch=o.chunk||n;
  for(let s=0;s<n;s+=ch){const e=Math.min(n,s+ch),mid=pts[Math.floor((s+e)/2)];
    G.add(pt(...mid).d+(o.dz||0),()=>{const P=pts.map(q=>pt(...q)),W=i=>(w0+(w1-w0)*i/n)*Z;c.save();c.globalAlpha=B3.ga*(o.alpha||1);c.lineCap='round';c.lineJoin='round';
      for(const pass of [0,1,2])for(let i=s;i<e;i++){const a=P[i],b=P[i+1],w=W(i);c.lineWidth=pass===0?w+2.2:pass===1?w:Math.max(.6,w*.28);c.strokeStyle=pass===0?(o.olc||G.OL):pass===1?col:g3Tone(col,.3);c.beginPath();
        if(pass===2){c.moveTo(a.x-w*.16,a.y-w*.24);c.lineTo(b.x-w*.16,b.y-w*.24);}else{c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();}
      if(o.dots)for(let i=s;i<e;i+=2){const a=P[i],w=W(i);c.fillStyle=o.dots;c.beginPath();c.arc(a.x+w*.12,a.y+w*.25,Math.max(.6,w*.16),0,7);c.fill();}
      c.restore();});}}
// a flat shape in space (a petal, a wing, a leaf, a fin): fill and outline, shaded by which way it faces
function r3Poly(G,pts,col,o){o=o||{};const {c,pt}=G,d=pts.reduce((s,q)=>s+pt(...q).d,0)/pts.length;
  G.add(d+(o.dz||0),()=>{const P=pts.map(q=>pt(...q));let l=0;if(pts.length>2){const n=g3Cross(g3Sub(pts[1],pts[0]),g3Sub(pts[pts.length-1],pts[0]));l=Math.max(-.35,Math.min(.35,G.lum(G.vis(n)<0?g3Mul(n,-1):n)));}
    c.save();c.globalAlpha=B3.ga*(o.alpha||1);c.beginPath();if(o.smooth){c.moveTo((P[0].x+P[1].x)/2,(P[0].y+P[1].y)/2);for(let i=1;i<=P.length;i++){const a=P[i%P.length],b=P[(i+1)%P.length];c.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);}}
    else P.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.fillStyle=g3Tone(col,l+(o.lit||0));c.fill();if(o.ol!==false){c.strokeStyle=o.olc||G.OL;c.lineWidth=o.lw||1;c.stroke();}
    if(o.vein){c.strokeStyle=o.vein;c.lineWidth=.7;c.beginPath();c.moveTo(P[0].x,P[0].y);const m=P[Math.floor(P.length/2)];c.lineTo(m.x,m.y);c.stroke();}c.restore();});}
// a petal or leaf from base b along u (sideways v), L long and W wide
function r3Petal(G,b,u,v,L,W,col,o){const at=(s,t)=>g3Add(b,g3Add(g3Mul(u,L*s),g3Mul(v,W*t)));r3Poly(G,[at(0,0),at(.25,.42),at(.65,.5),at(1,0),at(.65,-.5),at(.25,-.42)],col,{smooth:true,...o});}
// a leg from the hip to the foot, the knee bent up and out
function r3Leg(G,hip,foot,knee,w,col,o){G.tube(hip,knee,w,w*.82,col,o);G.tube(knee,foot,w*.82,w*.45,col,{...(o||{}),dz:((o&&o.dz)||0)+.1});}

/* ---------------- bugs ---------------- */
// (v2.3.594) a little cartoon face: eyes that blink, a mouth, brows when cross (mushrooms, blobs)
function b3dFace(G,B,at,fr){const {c}=G,bd=G.angry;G.on(at,[1,0,.45],(o,v)=>{const zz=G.Z*fr,blink=((now*.37+B.len)%3.2)<.12,ex=1.25*zz*v;
      for(const s of [-1,1]){const e={x:o.x+s*ex,y:o.y-.5*zz};c.fillStyle='#fff';c.strokeStyle=G.OL;c.lineWidth=.8;c.beginPath();c.ellipse(e.x,e.y,.75*zz*Math.max(.5,v),blink?.15*zz:.9*zz,0,0,7);c.fill();c.stroke();
        if(!blink){c.fillStyle='#1a120c';c.beginPath();c.arc(e.x+.15*zz*v,e.y+.1*zz,.42*zz,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(e.x,e.y-.15*zz,.14*zz,0,7);c.fill();}
        if(bd||B.sad){c.strokeStyle=G.OL;c.lineWidth=.9;c.beginPath();c.moveTo(e.x-s*.8*zz*v,e.y-(B.sad?1.1:1.5)*zz);c.lineTo(e.x+s*.6*zz*v,e.y-(B.sad?1.5:1.1)*zz);c.stroke();}}
      const my=o.y+1.1*zz;c.strokeStyle=G.OL;c.lineWidth=.9;if(B.shriek||slam>.3){const op=B.shriek?.5+slam*.9:slam*.8;c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(o.x,my+.2*zz,.55*zz*v,(.3+op)*zz,0,0,7);c.fill();c.stroke();}
      else{c.beginPath();if(B.sad)c.arc(o.x,my+.6*zz,.6*zz*v,3.6,5.8);else c.arc(o.x,my-.3*zz,.6*zz*v,.5,2.6);c.stroke();}
      if(B.blush){c.fillStyle='rgba(255,120,140,.45)';for(const s of [-1,1]){c.beginPath();c.ellipse(o.x+s*2.1*zz*v,o.y+.6*zz,.6*zz*v,.35*zz,0,0,7);c.fill();}}},1.2);}
function drawBug3d(p,B,O){const G=r3Frame(p,B,O),{c,pt,add,mv,raise,slam,ph}=G,L=B.L,K=B.kind;
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.fillStyle='rgba(0,0,0,.24)';c.beginPath();c.ellipse(g.x,g.y,(B.len||16)*G.Z*(K==='bird'||K==='crystal'?.55:1.15),(B.len||16)*G.Z*(K==='bird'||K==='crystal'?.28:.55),0,0,7);c.fill();}
  const bob=mv?Math.abs(Math.sin(ph*2))*.5:Math.sin(now*1.6)*.2,R=Math.max(0,raise);
  // walking legs: three (or four) pairs stepping in a ripple
  (B.legs||[]).forEach(([lx,ly,hh,reach,fw,kh],i)=>{for(const b of [-1,1]){const off=(i+(b>0?0:1))%2?Math.PI:0,s=mv?Math.sin(ph*1.4+off):0,lift=mv?Math.max(0,Math.cos(ph*1.4+off))*1.8:0;
    const hip=[lx,b*ly,hh+bob],foot=[lx+fw+s*2.6,b*(ly+reach),lift*.6],knee=[(lx+foot[0])/2+.5,b*(ly+reach*.55),kh+lift];
    r3Leg(G,hip,foot,knee,B.legW||1.8,L.leg||L.body,{dz:G.vis([0,b,0])>0?.5:-2.5,...(B.legLw?{lw:B.legLw,olc:g3Tone(L.leg||L.body,-.5)}:{})});}});
  if(K==='beetle'){const lunge=slam*3-R*1.5,z=(B.z||8)+bob,SH=B.sh||6.2; // (v2.3.590) B.z, B.sh: a lower, flatter ordinary beetle
    // glassy wings lifted off the back, buzzing
    const buzz=(mv||R>.1||slam>.1)?Math.sin(now*60)*.15:0,open=.25+R*.5+(mv?.25:0);
    if(!B.plain||R>.1||slam>.1)for(const b of [-1,1]){const root=[1+lunge,b*2.2,z+5.4],u=g3Nrm([-1,b*(.35+open+buzz),.35+open*.3]),v=g3Nrm(g3Cross(u,[0,0,1]));r3Petal(G,root,u,v,17,7,'#d8ecff',{alpha:.45,olc:'rgba(60,90,120,.7)',lw:.8,dz:-1.5,vein:'rgba(90,120,160,.6)'});}
    r3Ell(G,[-4+lunge,0,z],11.5,8.6,SH,L.body,{N:16,col:(i,j)=>(j===0||j===8)&&i>=3?L.trim:null,noBottom:true});
    r3Ell(G,[6.5+lunge,0,z-.3],5.4,6.8,4.8,L.dark||L.body,{N:14});
    const hc=[11+lunge,0,z-1];r3Ell(G,hc,3.2,4.2,3,L.dark||L.body,{N:12,dz:.3});
    // a horn and two eyes, a little crown
    if(B.horn!==false)r3Chain(G,[[hc[0]+2,0,hc[2]+1],[hc[0]+5,0,hc[2]+3.4],[hc[0]+6,0,hc[2]+6.4],[hc[0]+5.2,0,hc[2]+8]].map(q=>B.plain?[hc[0]+(q[0]-hc[0])*.6,0,hc[2]+(q[2]-hc[2])*.55]:q),2.2*(B.plain?.7:1),.6,L.trim,{dz:.6});
    for(const b of [-1,1])G.on([hc[0]+2.2,b*3,hc[2]+.6],[.6,b,0],o=>{c.fillStyle='#ffe070';c.beginPath();c.arc(o.x,o.y,.9*G.Z,0,7);c.fill();B3.glow(c,o,3*G.Z,'rgba(255,220,100,.8)',.6);},.6);
    if(!B.plain)G.crown([6.5+lunge,0,z+4.2],2.6,2.6,'#e8c040','#3a8aff'); // (v2.3.590) B.plain: an ordinary beetle (js/mob3d.js)
    if(B.motes)g3Motes(G,[0,0,z+6],6,B.motes,.7,16,14,.4);}
  else if(K==='mantis'){const z=9+bob,lean=slam*2-R*1.2;
    // folded leaf wings along her back, then the long body
    for(const b of [-1,1])r3Petal(G,[1,b*1.2,z+3.6],g3Nrm([-1,b*.12,.08]),[0,b,0],15,5,'#9ad870',{alpha:.6,dz:-.8,olc:'rgba(40,80,30,.8)',lw:.8,vein:'rgba(60,110,40,.7)'});
    r3Ell(G,[-6,0,z],9.5,4.2,3.6,L.body,{N:14,col:(i,j)=>i===3&&j%2?L.dark:null});
    r3Chain(G,[[1,0,z+1],[3+lean*.4,0,z+5],[5+lean,0,z+11]],3.6,2.8,L.body,{dz:.2});
    const hc=[6+lean*1.4,0,z+13.4];r3Ell(G,hc,2.4,3.4,2.2,L.body,{N:12,dz:.4});
    for(const b of [-1,1]){G.ball([hc[0]+1,b*2.8,hc[2]+.6],1.35,'#e8e050',{dz:.8,lw:.8});
      r3Chain(G,[[hc[0]+.6,b*1,hc[2]+2],[hc[0]+2,b*3,hc[2]+6],[hc[0]+5,b*5,hc[2]+8+Math.sin(now*2+b)*.6]],.6,.3,L.dark,{dz:.2});}
    // the blades: folded in front of her chest, lifted high, then snapped down and out
    for(const b of [-1,1]){const dz=G.vis([0,b,0])>0?1.2:-1,sh=[4+lean,b*1.8,z+8.5],el=[7+lean+R*.5+slam*5,b*3.4,z+12+R*6-slam*4],hd=[8+lean+R*1.5+slam*10,b*(2.8-slam),z+5+R*12-slam*3];
      G.tube(sh,el,2.2,1.9,L.body,{dz});G.tube(el,hd,1.9,1.1,L.body,{dz:dz+.1});
      const dir=g3Nrm(g3Sub(hd,el));for(let k=1;k<=3;k++){const a=g3Add(el,g3Mul(g3Sub(hd,el),k/4)),t=g3Add(a,g3Mul(g3Nrm(g3Cross(dir,[0,b,0])),1.6));G.tube(a,t,.6,.2,'#e0f0a0',{dz:dz+.2,lw:.6});}}
    if(B.motes)g3Motes(G,[0,0,z],6,B.motes,.8,12,16,.3);}
  else if(K==='scorpion'){const z=5.5+bob;
    r3Ell(G,[-4,0,z],7.4,5.6,3,L.body,{N:14,col:(i,j)=>i===3&&(j%3===0)?L.dark:null});
    r3Ell(G,[4,0,z+.3],6,6,3.4,L.dark||L.body,{N:14});
    for(const b of [-1,1])G.on([8.8,b*1.4,z+2.6],[.4,b*.3,1],o=>{c.fillStyle='#1a0c04';c.beginPath();c.arc(o.x,o.y,.7*G.Z,0,7);c.fill();c.fillStyle='#ffe0a0';c.beginPath();c.arc(o.x-.3,o.y-.3,.25*G.Z,0,7);c.fill();},.6);
    // pincers held out front, snapping open as it lifts them
    const op=.4+R*.6+Math.max(0,Math.sin(now*3))*.15;for(const b of [-1,1]){const dz=G.vis([0,b,0])>0?1:-1,sh=[7.5,b*4,z],el=[11+slam*2,b*(9-R),z+1+R*3],cl=[16+slam*5,b*(7-R*1.5-slam*2),z+1.5+R*4];
      G.tube(sh,el,2.4,2.2,L.body,{dz});G.tube(el,cl,2.2,2.6,L.body,{dz:dz+.1});
      r3Ell(G,g3Add(cl,[2.2,0,0]),3.2,2,1.8,L.claw||L.body,{N:10,dz:dz+.2,n:4});
      const tipA=g3Add(cl,[6,b*op*1.6,.6]),tipB=g3Add(cl,[5.6,-b*op*1.2,-.2]);G.tube(g3Add(cl,[3.5,b*.6,.2]),tipA,1.6,.4,L.claw||L.body,{dz:dz+.3,lw:.8});G.tube(g3Add(cl,[3.5,-b*.6,-.1]),tipB,1.2,.3,L.claw||L.body,{dz:dz+.3,lw:.8});}
    // the tail: five segments curled up over the back, the sting thrust forward when it strikes
    const T=[],sw=Math.sin(now*1.8)*.6,tr=8+R*1.5,tcx=-9.5+slam*5,tcz=z+tr-1,end=Math.PI*(1.22-R*.1+slam*.35);for(let i=0;i<=8;i++){const f=end*i/8;T.push([tcx-tr*Math.sin(f)*(1-slam*.2),sw*i/8,tcz-tr*Math.cos(f)]);}
    r3Chain(G,T,3.4,2,L.body,{dz:-.5,chunk:3,dots:L.dark});
    const tip=T[T.length-1],sd=g3Nrm(g3Sub(tip,T[T.length-2]));const st=g3Add(tip,g3Mul(sd,3.2));G.tube(tip,st,1.8,.3,L.sting||'#5aff6a',{dz:.2,lw:.8});
    if(!B.plain)add(pt(...st).d+.3,()=>{const o=pt(...st);B3.glow(c,o,(5+slam*6)*G.Z,'rgba(120,255,110,.9)',.8);});
    if(!B.plain&&(mv||slam>.2))g3Motes(G,[0,0,1],5,'rgba(220,190,130,.7)',2,8,12,.9);}
  else if(K==='spider'){const z=(B.z||6.5)+bob,ab=B.ab||1,lunge=slam*2.5-R*1; // (v2.3.591) an ordinary spider: small head, big round back
    const ac=[-5.5*ab+lunge*.3,0,z+1.6*ab];r3Ell(G,ac,6.6*ab,5.6*ab,5*ab,L.body,{N:16,col:(i,j)=>B.band&&i===4&&j%2?L.trim:null});
    r3Ell(G,[2.6+lunge,0,z],4,3.4,2.4,L.dark||L.body,{N:14,dz:.2});
    // spinnerets at the back, two little feelers and the fangs in front
    G.ball([ac[0]-6.2*ab,0,ac[2]-1.2*ab],.9,L.dark||L.body,{dz:-.4,lw:.6});
    for(const b of [-1,1]){const tw=Math.sin(now*3+b)*.5+(mv?Math.sin(ph*2.8+b)*.6:0);G.tube([5.6+lunge,b*1.2,z-.2],[8.2+lunge+tw*.4,b*2,z-1.4+tw],.8,.5,L.leg||L.body,{dz:.4,lw:.7});
      G.tube([6.2+lunge,b*.6,z-.8],[6.8+lunge+slam*1.4,b*.5,z-2.6-slam],.9,.25,B.fang||'#2a1418',{dz:.5,lw:.6});}
    // eight eyes in two rows, shining
    G.on([6.4+lunge,0,z+1],[1,0,.5],(o,v)=>{const zz=G.Z;c.fillStyle=B.eye||'#e83a3a';for(const [dx,dy,r] of [[-1,-.5,.55],[1,-.5,.55],[-.35,-.7,.4],[.35,-.7,.4],[-1.7,.1,.35],[1.7,.1,.35],[-.6,.3,.3],[.6,.3,.3]]){c.beginPath();c.arc(o.x+dx*zz*v,o.y+dy*zz,r*zz,0,7);c.fill();}
      c.fillStyle='rgba(255,255,255,.85)';for(const s of [-1,1]){c.beginPath();c.arc(o.x+(s-.15)*zz*v,o.y-.7*zz,.18*zz,0,7);c.fill();}},.5);
    if(B.mark)G.on([ac[0]+1,0,ac[2]+5*ab],[0,0,1],o=>{const zz=G.Z;c.fillStyle=B.mark;c.beginPath();c.moveTo(o.x-1.2*zz,o.y-1.8*zz);c.lineTo(o.x+1.2*zz,o.y-1.8*zz);c.lineTo(o.x,o.y);c.lineTo(o.x+1.2*zz,o.y+1.8*zz);c.lineTo(o.x-1.2*zz,o.y+1.8*zz);c.lineTo(o.x,o.y);c.closePath();c.fill();},.3);}
  else if(K==='crab'){const z=(B.z||5)+bob*.6,W=B.w||1; // (v2.3.591) a crab: a wide flat shell, eyes on stalks, two claws
    r3Ell(G,[0,0,z],6.4*W,9*W,3.4*W,L.body,{N:16,col:(i,j)=>B.band&&i===3&&j%3===0?L.trim:null});
    // the rim of the shell, a little row of points at the front
    for(const b of [-1,0,1])G.tube([5.6*W,b*3.6*W,z+.4],[6.8*W,b*4.2*W,z+.8],.9,.2,L.dark||L.body,{dz:.3,lw:.6});
    for(const b of [-1,1]){const pk=Math.sin(now*1.7+b*1.3)*.4;G.tube([5*W,b*2*W,z+1.6],[6*W,b*2.4*W,z+4.2+pk],.6,.5,L.dark||L.body,{dz:.5,lw:.6});
      G.on([6*W,b*2.4*W,z+4.6+pk],[1,b*.3,.2],o=>{c.fillStyle='#120a08';c.beginPath();c.arc(o.x,o.y,.95*G.Z,0,7);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(o.x-.3*G.Z,o.y-.35*G.Z,.3*G.Z,0,7);c.fill();},.7);}
    // the claws held up in front, snapping now and then and when it pinches
    const snap=Math.max(0,Math.sin(now*2.3))**6,op=.25+R*.7+snap*.5;
    for(const b of [-1,1]){const big=B.bigClaw&&b>0?1.25:1,dz=G.vis([0,b,0])>0?1:-1,sh=[4.6*W,b*5*W,z],el=[8*W+slam*2,b*(7.6*W-R),z+1.8+R*3],cl=[10.6*W+slam*4,b*(4.4*W-slam*1.5),z+2.6+R*4];
      G.tube(sh,el,1.8,1.7,L.body,{dz});G.tube(el,cl,1.7,2.2*big,L.body,{dz:dz+.1});
      r3Ell(G,g3Add(cl,[1.4,0,0]),2.6*big,1.9*big,1.8*big,L.claw||L.body,{N:10,dz:dz+.2,n:4});
      const tA=g3Add(cl,[4.6*big,b*op*.8,.9+op*1.2]),tB=g3Add(cl,[4.2*big,-b*.3,-.4-op*.6]);G.tube(g3Add(cl,[2.8*big,0,.5]),tA,1.4*big,.35,L.claw||L.body,{dz:dz+.3,lw:.7});G.tube(g3Add(cl,[2.8*big,0,-.2]),tB,1.1*big,.3,L.tip||L.dark||L.body,{dz:dz+.3,lw:.7});}
    G.on([6.6*W,0,z-.6],[1,0,-.2],o=>{c.strokeStyle='rgba(30,10,10,.7)';c.lineWidth=.8;c.beginPath();c.moveTo(o.x-1*G.Z,o.y);c.quadraticCurveTo(o.x,o.y+.6*G.Z,o.x+1*G.Z,o.y);c.stroke();
      if(B.bubbles&&!mv){const t=(now*.8)%1;c.fillStyle='rgba(235,250,255,.8)';for(let k=0;k<3;k++){const tt=(t+k/3)%1;c.beginPath();c.arc(o.x+(k-1)*1.2*G.Z,o.y-tt*5*G.Z,(.35+tt*.5)*G.Z,0,7);c.fill();}}},.6);}
  else if(K==='worm'){const n=B.segs||8,sp=B.sp||3.2,r0=B.r||2.6,inch=!!B.inch,sw=mv&&!inch?1:0,S=[]; // (v2.3.592) a long crawler: segments that wave, or a caterpillar's hump rolling down its back
    for(let i=0;i<n;i++){const f=i/(n-1),taper=B.tail?1-Math.max(0,f-.6)*.9:1-Math.max(0,f-.75)*1.2,r=r0*(i===0?1.05:taper);
      const wave=Math.sin(ph*1.1-i*.75),hump=inch&&mv?Math.max(0,Math.sin(ph*.9-i*.9))**2*r0*.5:0,rear=i<3?R*(3-i)/3:0,lunge=i<3?slam*(3-i)/3:0;
      S.push({a:(n-1)*sp*.45-i*sp*(inch&&mv?1-hump/(r0*6):1)+lunge*4,b:wave*sw*1.4*f+Math.sin(now*.8-i*.6)*.3,z:r*.95+hump+rear*7+bob*.5,r});}
    // little legs under every segment, stepping in a wave from head to tail
    if(B.legW)for(let i=1;i<n;i++){const q=S[i];for(const b of [-1,1]){const st=mv?Math.sin(ph*3-i*.9+(b>0?0:Math.PI)):0,lf=mv?Math.max(0,Math.cos(ph*3-i*.9+(b>0?0:Math.PI)))*.8:0;
      const hip=[q.a,q.b+b*q.r*.6,q.z-q.r*.4],foot=[q.a+st*1.2,q.b+b*(q.r+2.4),0],knee=[q.a+st*.6,q.b+b*(q.r+1.6),q.z*.55+lf];
      G.tube(hip,knee,B.legW,B.legW*.8,L.leg||L.dark,{dz:G.vis([0,b,0])>0?.3:-2,lw:.5,olc:g3Tone(L.leg||L.dark,-.5)});G.tube(knee,foot,B.legW*.8,B.legW*.5,L.leg||L.dark,{dz:G.vis([0,b,0])>0?.35:-2,lw:.5,olc:g3Tone(L.leg||L.dark,-.5)});}}
    S.forEach((q,i)=>{r3Ell(G,[q.a,q.b,q.z],sp*(inch?.85:.72),q.r,q.r*.9,i===0?(L.head||L.dark):i%2?L.body:(L.alt||L.body),{N:i&&n>8?8:12,n:i&&n>8?4:undefined,full:!(i&&n>8),dz:.05*(n-i),col:B.stripe?(ii,j)=>ii===3&&(j===3||j===9)?L.trim:null:null});
      if(B.spikes&&i>0&&i<n-1&&(!G.lite||i%2))for(const b of [-1,1])G.tube([q.a,q.b+b*q.r*.7,q.z+q.r*.3],[q.a-.6,q.b+b*(q.r+1.4),q.z+q.r*.8],.8,.2,L.trim,{dz:.4,lw:.5});});
    if(inch)for(let i=1;i<n;i++){const q=S[i],tk=mv?Math.max(0,Math.sin(ph*.9-i*.9)):0;for(const b of [-1,1])G.ball([q.a,q.b+b*q.r*.62,Math.max(.6,q.z-q.r*.8+tk*.8)],.75,L.dark,{dz:G.vis([0,b,0])>0?.2:-2,lw:.5});}
    // the head: eyes, feelers, little jaws
    const h=S[0];for(const b of [-1,1]){G.on([h.a+sp*.6,h.b+b*h.r*.5,h.z+h.r*.35],[1,b*.5,.3],o=>{c.fillStyle=B.eye||'#120a06';c.beginPath();c.arc(o.x,o.y,.6*G.Z,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(o.x-.2*G.Z,o.y-.25*G.Z,.2*G.Z,0,7);c.fill();},.6);
      const tw=Math.sin(now*2.4+b*1.7)*.6,al=B.feel||3.4,a0=[h.a+sp*.5,h.b+b*h.r*.35,h.z+h.r*.7];
      r3Chain(G,[a0,[a0[0]+al*.4,a0[1]+b*al*.3,a0[2]+al*.6+tw*.3],[a0[0]+al*.9,a0[1]+b*al*.6,a0[2]+al*.75+tw]],.55,.35,L.leg||L.dark,{dz:.5});
      if(B.knob)G.ball([a0[0]+al*.9,a0[1]+b*al*.6,a0[2]+al*.75+tw],.6,B.knob,{dz:.6,lw:.4});}
    G.ball([h.a+sp*.85+slam*.6,h.b,h.z-h.r*.4],.7,L.dark,{dz:.7,lw:.5});
    const t=S[n-1];if(B.glow)add(pt(t.a,t.b,t.z).d+.5,()=>{const o=pt(t.a,t.b,t.z);B3.glow(c,o,(7+Math.sin(now*2.2)*1.6)*G.Z,B.glow,1);});
    if(B.smoke)g3Motes(G,[S[n>>1].a,0,4],6,B.smoke,1.5,10,14,.6);}
  else if(K==='shroom'){const st=B.stem||{r:3.2,h:6.5},cp=B.cap||{r:7,h:4,shape:'dome'},bd=G.angry; // (v2.3.593) a walking mushroom: it waddles on two little feet, its cap jiggling
    const sp=ph*1.6,wob=mv?Math.sin(sp)*.8:Math.sin(now*1.1)*.15,bump=mv?Math.abs(Math.cos(sp))*.7:0,sq=1-slam*.28+R*.12,lean=-R*1.6+slam*2.2,z0=1.5+bump;
    for(const b of [-1,1]){const f=mv?sp+(b>0?0:Math.PI):0,fw=mv?Math.sin(f)*1.8:0,lf=mv?Math.max(0,Math.cos(f))*1.1:0;
      r3Ell(G,[fw+.5,b*st.r*.5,.9+lf],2.1,1.5,1.1,L.foot||L.stem,{N:10,dz:G.vis([0,b,0])>0?.2:-1.5});}
    const face=(at,fr)=>b3dFace(G,B,at,fr);
    let topZ;
    if(B.puff){const ctr=[lean*.3,wob,z0+4.3*sq],rr=B.puff;r3Ell(G,ctr,rr,rr,rr*.92*sq,L.cap,{N:16,col:(i,j)=>i>=2&&(j*5+i*3)%7===0?L.spot:null});
      face([ctr[0]+rr*.92,ctr[1],ctr[2]-.6],1);topZ=ctr[2]+rr*.9*sq;
      if(L.dot)for(let k=0;k<12;k++){const a=k*2.4+.3,el=-.3+((k*.618)%1)*1.4,n=[Math.cos(a)*Math.cos(el),Math.sin(a)*Math.cos(el),Math.sin(el)];
        G.on([ctr[0]+n[0]*rr,ctr[1]+n[1]*rr,ctr[2]+n[2]*rr*.92*sq],n,(o,v)=>{c.fillStyle=L.dot;c.beginPath();c.ellipse(o.x,o.y,(.6+(k%3)*.2)*G.Z*Math.max(.45,v),(.5+(k%3)*.15)*G.Z,0,0,7);c.fill();},.7);}
      G.tube([ctr[0]-.4,ctr[1],topZ-.4],[ctr[0]-.6,ctr[1],topZ+1.4],.9,.6,L.stem,{dz:.5,lw:.6});}
    else{const sh=st.h*sq;G.lathe([{h:z0,r:st.r,oy:wob*.4},{h:z0+sh*.5,r:st.r*.93,ox:lean*.45,oy:wob*.75},{h:z0+sh,r:st.r*.8,ox:lean,oy:wob}],{N:14,base:L.stem,col:B.rings?(i,j)=>i===0&&j%2?g3Tone(L.stem,-.12):null:null});
      face([lean*.6+st.r*.92,wob*.8,z0+sh*.5],1);
      const zt=z0+sh,jig=1+bump*.1+slam*-.15,R0=cp.r,H=cp.h*jig,sh2=cp.shape;
      const rs=sh2==='cone'?[[-.06,.55],[0,1],[.3,.7],[.62,.36],[.88,.12],[1,.01]]:sh2==='flat'?[[-.25,.55],[-.05,1],[.45,.94],[.85,.55],[.97,.2],[1,.01]]:[[-.2,.55],[0,1],[.45,.9],[.8,.58],[.95,.25],[1,.01]];
      G.lathe(rs.map(([h,r],i)=>({h:zt+h*H,r:R0*r,ox:lean,oy:wob,...(i===0?{col:L.gill||g3Tone(L.stem,-.1)}:{})})),{N:18,base:L.cap,dz:.6,col:L.spot?(i,j)=>i>=1&&(j*5+i*3)%7===0?L.spot:null:null});
      topZ=zt+H;
      if(L.dot)for(let k=0;k<11;k++){const f=.2+((k*.618)%1)*.62,a=k*2.4+.3,seg=rs.findIndex(q=>q[0]>=f),A=rs[Math.max(1,seg)-1],Bq=rs[Math.max(1,seg)],u=(f-A[0])/((Bq[0]-A[0])||1),rr=R0*(A[1]+(Bq[1]-A[1])*u),n=[Math.cos(a),Math.sin(a),.6+f];
        G.on([lean+Math.cos(a)*rr,wob+Math.sin(a)*rr,zt+f*H],n,(o,v)=>{c.fillStyle=L.dot;c.beginPath();c.ellipse(o.x,o.y,(.75+(k%3)*.25)*G.Z*Math.max(.45,v),(.55+(k%3)*.2)*G.Z,0,0,7);c.fill();},.7);}
      if(B.drip)for(let k=0;k<4;k++){const a=k*1.57+.5,t=(now*.5+k*.27)%1;G.add(pt(Math.cos(a)*R0*.9+lean,Math.sin(a)*R0*.9+wob,zt).d+.7,()=>{const o=pt(Math.cos(a)*R0*.92+lean,Math.sin(a)*R0*.92+wob,zt-.4-t*(zt-.2));c.save();c.globalAlpha=B3.ga*(1-t)*.9;c.fillStyle=B.drip;c.beginPath();c.arc(o.x,o.y,.55*G.Z,0,7);c.fill();c.restore();});}}
    if(B.spore)g3Motes(G,[lean,0,topZ],slam>.2?10:4,B.spore,.8+slam,8,10+slam*10,.25);}
  else if(K==='blob'){const Rr=B.r||4.6,Hh=B.h||8.4,sh=B.form||'ball'; // (v2.3.594) a blob: it hops with a squash and a stretch, oozes, or rolls
    let hz=0,sy=1+Math.sin(now*2.1+B.len)*.04,fw=0;
    if(mv&&B.move==='hop'){const u=(ph*.5/6.283)%1;if(u<.68){const a=u/.68;hz=Math.sin(a*Math.PI)*5.5;sy=1+.16*Math.abs(Math.cos(a*Math.PI))-.04;}else{const b=(u-.68)/.32;sy=1-.28*Math.sin(b*Math.PI);}}
    if(mv&&B.move==='ooze'){sy=1+Math.sin(ph*1.3)*.07;fw=Math.sin(ph*1.3)*.6;}
    sy=sy+R*.22-slam*.3;const sx=1/Math.sqrt(Math.max(.5,sy)),lunge=slam*3.5-R*1+fw;
    if(hz>0)G.add(-8e3,()=>{const g=pt(lunge,0,0);c.save();c.globalAlpha=B3.ga*.18;c.fillStyle='#000';c.beginPath();c.ellipse(g.x,g.y,Rr*G.Z*(1.1-hz*.05),Rr*G.Z*(.5-hz*.025),0,0,7);c.fill();c.restore();});
    const P=sh==='drop'?[[0,.02],[.05,.52],[.16,.84],[.3,.99],[.44,.97],[.58,.78],[.74,.5],[.9,.2],[1,.01]]:sh==='dome'?[[0,.9],[.1,1],[.35,.93],[.6,.74],[.82,.45],[.95,.18],[1,.01]]:[[0,.02],[.05,.45],[.15,.78],[.3,.95],[.5,1],[.7,.92],[.85,.72],[.95,.42],[1,.02]];
    const roll=B.move==='roll'?(mv?ph*.55:0):0;
    if(B.coal)for(const b of [-1,1])r3Ell(G,[lunge+.6+(mv?Math.sin(ph+(b>0?0:Math.PI))*.8:0),b*Rr*.45,hz+.5],1.4,1.1,.9,L.foot||'#1a120e',{N:8,dz:G.vis([0,b,0])>0?-.2:-1.5});
    G.lathe(P.map(([h,r])=>({h:hz+h*Hh*sy,r:Rr*r*sx,ox:lunge})),{N:B.coal?8:18,base:L.body,alpha:B.alpha||1,dz:0,col:L.spot?(i,j)=>i>=2&&(j*5+i*3+Math.floor(roll*3))%7===0?L.spot:null:null,
      wob:B.move==='ooze'?(a,j,Rg)=>1+.05*Math.sin(a*3+now*3)*(Rg.h<Hh*.4?1:.3):null});
    const top=hz+Hh*sy;
    if(B.gloss)G.on([lunge+Rr*.35,-Rr*.45,hz+Hh*sy*.68],[.4,-.6,.7],o=>{c.save();c.globalAlpha=B3.ga*.75;c.fillStyle='#fff';c.beginPath();c.ellipse(o.x,o.y,1.4*G.Z,.7*G.Z,-.6,0,7);c.fill();c.beginPath();c.arc(o.x+1.6*G.Z,o.y+.9*G.Z,.35*G.Z,0,7);c.fill();c.restore();},.8);
    if(B.thorns){const cz=hz+Hh*sy*.5;for(let k=0;k<22;k++){const el=Math.asin(-1+2*((k+.5)/22)),az=k*2.4,n0=[Math.cos(el)*Math.cos(az),Math.cos(el)*Math.sin(az),Math.sin(el)],
        n=[n0[0]*Math.cos(roll)+n0[2]*Math.sin(roll),n0[1],-n0[0]*Math.sin(roll)+n0[2]*Math.cos(roll)],b0=[lunge+n[0]*Rr*sx*.95,n[1]*Rr*sx*.95,cz+n[2]*Hh*sy*.48];
        if(k%5===2)G.ball(g3Add(b0,g3Mul(n,.6)),.75,'#d02a2a',{dz:.3,lw:.5});else G.tube(b0,g3Add(b0,g3Mul(n,1.9)),.9,.15,k%3?L.trim:L.body,{dz:.2,lw:.5});}
      const rot=n0=>[n0[0]*Math.cos(roll)+n0[2]*Math.sin(roll),n0[1],-n0[0]*Math.sin(roll)+n0[2]*Math.cos(roll)],sp=n=>[lunge+n[0]*Rr*sx*1.02,n[1]*Rr*sx*1.02,cz+n[2]*Hh*sy*.51];
      for(const [t0,t1] of [[.4,.2],[1.6,-.5],[2.6,.9]]){const pts=[];for(let i=0;i<=14;i++){const a=i/14*6.283,q=[Math.cos(a),Math.sin(a)*Math.cos(t1),Math.sin(a)*Math.sin(t1)],qq=[q[0]*Math.cos(t0)-q[1]*Math.sin(t0),q[0]*Math.sin(t0)+q[1]*Math.cos(t0),q[2]];pts.push(rot(qq));}
        for(let i=0;i<14;i++){const n=pts[i];if(G.vis(n)<-.05)continue;G.tube(sp(n),sp(pts[i+1]),1,1,L.trim,{dz:.1,lw:.5});}}
      for(const [az,el] of [[.6,.6],[2.4,.3],[4,.7],[5.2,-.1]]){const n=rot([Math.cos(el)*Math.cos(az),Math.cos(el)*Math.sin(az),Math.sin(el)]);if(G.vis(n)<0)continue;const u=g3Nrm(g3Add(n,[0,0,.3])),v=g3Nrm(g3Cross(u,[0,0,1]));r3Petal(G,sp(n),u,v,3,1.6,L.leaf,{dz:.3,vein:'rgba(20,60,10,.6)'});}
      G.on([lunge+Rr*sx*.9,0,cz],[1,0,.2],(o,v)=>{c.fillStyle='#120c06';c.beginPath();c.ellipse(o.x,o.y,2.4*G.Z*Math.max(.4,v),1.7*G.Z,0,0,7);c.fill();for(const s of [-1,1]){c.fillStyle=G.angry?'#ff6a3a':'#f0d060';c.beginPath();c.ellipse(o.x+s*.9*G.Z*v,o.y-.2*G.Z,.45*G.Z,.55*G.Z,0,0,7);c.fill();}},1);}
    else if(B.coal){const heat=.65+.35*Math.sin(now*(G.angry?7:2.5)+B.len),cz=hz+Hh*sy*.5;
      // glowing cracks in the coal, all round
      for(const [az,el,seg] of [[.7,.25,[[0,0],[.5,.35],[.2,.7],[.7,1]]],[2.2,-.1,[[0,0],[.4,-.3],[.9,-.1],[1.2,-.5]]],[3.4,.3,[[0,0],[-.4,.4],[0,.8]]],[4.6,-.2,[[0,0],[.5,.2],[.3,.6],[.8,.8]]],[5.6,.35,[[0,0],[.3,-.4],[.8,-.3]]]]){
        const n=[Math.cos(el)*Math.cos(az),Math.cos(el)*Math.sin(az),Math.sin(el)];G.on([lunge+n[0]*Rr*sx*.98,n[1]*Rr*sx*.98,cz+n[2]*Hh*sy*.48],n,(o,v)=>{if(v<.1)return;c.save();c.lineCap='round';c.lineJoin='round';
          for(const [w,col] of [[1.6,`rgba(255,120,30,${.35*heat})`],[.7,`rgba(255,${190+heat*50|0},90,${.6+heat*.4})`]]){c.strokeStyle=col;c.lineWidth=w*G.Z;c.beginPath();seg.forEach(([x,y],i)=>{const X=o.x+x*2.2*G.Z*v,Y=o.y+y*2.2*G.Z;i?c.lineTo(X,Y):c.moveTo(X,Y);});c.stroke();}c.restore();},.5);}
      // a face: two glowing eyes and a small smile (a frown when angry)
      G.on([lunge+Rr*sx*.95,0,hz+Hh*sy*(B.faceH||.5)],[1,0,.35],(o,v)=>{const zz=G.Z*(B.fr||1),blink=((now*.37+B.len)%3.4)<.1;for(const s2 of [-1,1]){const e={x:o.x+s2*1.4*zz*v,y:o.y-.4*zz};
          c.fillStyle=`rgba(255,140,40,${.3*heat})`;c.beginPath();c.arc(e.x,e.y,1.3*zz,0,7);c.fill();c.fillStyle='#ffe8a0';c.beginPath();c.ellipse(e.x,e.y,.75*zz*Math.max(.5,v),blink?.15*zz:.8*zz,0,0,7);c.fill();
          if(!blink){c.fillStyle='#e04a10';c.beginPath();c.arc(e.x+.1*zz*v,e.y+.05*zz,.38*zz,0,7);c.fill();}
          if(G.angry){c.strokeStyle='#ffb050';c.lineWidth=.6*zz;c.beginPath();c.moveTo(e.x-s2*.9*zz*v,e.y-1.4*zz);c.lineTo(e.x+s2*.6*zz*v,e.y-1*zz);c.stroke();}}
        c.strokeStyle=`rgba(255,170,70,${.7+heat*.3})`;c.lineWidth=.55*zz;c.beginPath();if(G.angry)c.arc(o.x,o.y+1.7*zz,.7*zz*v,3.7,5.7);else c.arc(o.x,o.y+.6*zz,.75*zz*v,.5,2.6);c.stroke();},1.2);
      // the flame on top: three tongues flickering, taller when it attacks
      const ft=[lunge-.2,0,top-.6],fh=1+slam*.8+R*.3;G.on(ft,[0,0,1],o=>{c.save();const zz=G.Z;
        for(const [dx,h,w,col] of [[-1.3,4.4,1.2,'#ff5a1a'],[1.3,4.8,1.2,'#ffa030'],[0,6.4,1.5,'#ff7a22'],[0,4.2,.85,'#ffe28a']]){const fl=Math.sin(now*9+dx*3+B.len)*.5,hh=(h+fl)*fh*zz,x=o.x+dx*zz,y=o.y;
          c.fillStyle=col;c.beginPath();c.moveTo(x-w*zz,y);c.quadraticCurveTo(x-w*.9*zz,y-hh*.55,x+fl*.6*zz,y-hh);c.quadraticCurveTo(x+w*.9*zz,y-hh*.55,x+w*zz,y);c.closePath();c.fill();}
        // embers drifting up
        for(let k=0;k<4;k++){const u=(now*.6+k/4+B.len*.1)%1;c.fillStyle=`rgba(255,${180+k*15},80,${.9*(1-u)})`;c.beginPath();c.arc(o.x+Math.sin(u*6+k*2)*3*zz,o.y-(5+u*12)*zz,(.45-u*.25)*zz,0,7);c.fill();}c.restore();},.9);}
    else b3dFace(G,B,[lunge+Rr*sx*(sh==='drop'?.9:sh==='dome'?.82:.95),0,hz+Hh*sy*(B.faceH||.42)],B.fr||1);
    if(B.sprout){const sw=Math.sin(now*2+B.len)*.25+(mv&&B.move==='hop'?(sy-1)*-2:0),b0=[lunge-.3,0,top-.3],tip=[lunge-.3+sw,0,top+2.4];G.tube(b0,tip,.6,.45,L.leaf2||L.leaf,{dz:.6,lw:.5});
      for(const b of [-1,1]){const u=g3Nrm([b*.2+sw*.2,b,.55-sw*b*.15]),v=g3Nrm(g3Cross(u,[0,0,1]));r3Petal(G,tip,u,v,5.4,2.8,L.leaf,{dz:.7,vein:'rgba(30,80,20,.6)'});}}
    if(B.twig){const b0=[lunge-.4,0,top-.4],t1=[lunge-1.2,0,top+3.6];G.tube(b0,t1,.6,.3,'#4a3018',{dz:.6,lw:.5});G.tube(g3Add(b0,[-.5,0,2]),g3Add(b0,[.4,.4,3]),.35,.2,'#4a3018',{dz:.65,lw:.4});}
    if(B.specks)for(let k=0;k<6;k++){const a=k*1.1+.4;G.on([lunge+Math.cos(a)*Rr*.8,Math.sin(a)*Rr*.8,hz+Hh*.35],[Math.cos(a),Math.sin(a),.5],o=>{c.fillStyle=L.spot2||'#3a2412';c.beginPath();c.arc(o.x,o.y,.4*G.Z,0,7);c.fill();},.5);}
    if(B.drips&&mv&&B.move==='ooze')G.add(-8e3,()=>{for(let k=0;k<4;k++){const t=((now*.7+k/4)%1),g=pt(lunge-Rr*.6-t*9,Math.sin(k*2.1)*Rr*.4,0);c.save();c.globalAlpha=B3.ga*(1-t)*.35;c.fillStyle=L.body;c.beginPath();c.ellipse(g.x,g.y,1.4*G.Z,.6*G.Z,0,0,7);c.fill();c.restore();}});}
  else if(K==='cactus'){const sp=ph*1.5,wob=mv?Math.sin(sp)*.7:Math.sin(now*1)*.12,bump=mv?Math.abs(Math.cos(sp))*.5:0,lean=-R*1.4+slam*2.4,H=(B.h||15)*(1-slam*.15+R*.08),Rr=B.r||3.6,z0=1+bump; // (v2.3.595) a walking cactus
    for(const b of [-1,1]){const f=mv?sp+(b>0?0:Math.PI):0;r3Ell(G,[(mv?Math.sin(f)*1.6:0)+.3,b*Rr*.5,.6+(mv?Math.max(0,Math.cos(f))*.9:0)],1.8,1.2,.8,'#8a6a3a',{N:8,dz:G.vis([0,b,0])>0?.2:-1.5});}
    G.lathe([[0,.92],[.08,1],[.6,1],[.82,.92],[.95,.62],[1,.05]].map(([h,r])=>({h:z0+h*H,r:Rr*r,ox:lean*h,oy:wob*h})),{N:16,base:L.body,col:(i,j)=>j%2?L.dark:null});
    // arms bent up, waving when it walks; spines; a flower on top
    for(const [b,hz,len] of [[1,.45,4.6],[-1,.6,3.6]]){const sw=mv?Math.sin(sp+b)*.6:Math.sin(now*1.3+b)*.2,a0=[lean*hz,wob*hz+b*Rr*.8,z0+H*hz],el=[a0[0]+.3,a0[1]+b*3.2,a0[2]-.4+sw*.3],tp=[el[0]+.2-slam*1.5,el[1]+b*.4,el[2]+len+R*1.5+sw];
      G.tube(a0,el,2.4,2.2,L.body,{dz:G.vis([0,b,0])>0?.3:-1});G.tube(el,tp,2.2,1.8,L.body,{dz:G.vis([0,b,0])>0?.35:-1});G.ball(tp,1.05,L.body,{dz:G.vis([0,b,0])>0?.4:-1,lw:.7});}
    for(let k=0;k<14;k++){const a=k*2.4,h=.12+((k*.618)%1)*.75,n=[Math.cos(a),Math.sin(a),.1];G.on([lean*h+n[0]*Rr,wob*h+n[1]*Rr,z0+H*h],n,o=>{c.strokeStyle='rgba(250,245,215,.85)';c.lineWidth=.6;c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o.x+1.2*G.Z*n[0],o.y-1*G.Z);c.moveTo(o.x,o.y);c.lineTo(o.x-1.1*G.Z,o.y-.6*G.Z);c.stroke();},.4);}
    b3dFace(G,B,[lean*.55+Rr*.95,wob*.55,z0+H*.6],1);
    if(B.flower){const t=[lean,wob,z0+H+.3];for(let k=0;k<5;k++){const a=k*1.257+now*.2,u=g3Nrm([Math.cos(a),Math.sin(a),.7]),v=g3Nrm(g3Cross(u,[0,0,1]));r3Petal(G,t,u,v,3,2,B.flower,{dz:.8,olc:'#a84a7a',lw:.6,vein:'rgba(255,255,255,.5)'});}G.ball(g3Add(t,[0,0,.5]),.7,'#ffd040',{dz:.9,lw:.5});}}
  else if(K==='snowman'){const gl=mv?Math.sin(ph*1.2):0,tilt=mv?.5:0,sw=Math.sin(now*1.4)*.25+gl*.5,lean=-R*2+slam*3.5+tilt,sq=1-slam*.12+R*.06; // (v2.3.595) a snowman sliding along, wobbling
    const r1=B.r||6.4,r2=r1*.74,r3=r1*.56,z1=r1*.9,z2=z1+r1*.78+r2*.8,z3=z2+r2*.78+r3*.82;
    if(mv)G.add(-8e3,()=>{c.save();for(let k=0;k<5;k++){const t=((now*.8+k/5)%1),g=pt(-r1-t*12,Math.sin(k*1.7)*r1*.5,0);c.globalAlpha=B3.ga*(1-t)*.5;c.fillStyle='#f4faff';c.beginPath();c.ellipse(g.x,g.y,1.6*G.Z,.7*G.Z,0,0,7);c.fill();}c.restore();});
    r3Ell(G,[0,0,z1*sq],r1,r1,r1*.92*sq,L.body,{N:16,col:(i,j)=>i===1&&j%4===0?L.dark:null});
    r3Ell(G,[lean*.4,sw*.4,z2*sq],r2,r2,r2*.95,L.body,{N:16});
    for(const h of [.35,0,-.35])G.on([lean*.4+r2*.97,sw*.4,z2*sq+h*r2*1.3],[1,0,h*.4],o=>{c.fillStyle='#1a1a24';c.beginPath();c.arc(o.x,o.y,.7*G.Z,0,7);c.fill();},.5);
    const hc=[lean,sw,z3*sq];r3Ell(G,hc,r3,r3,r3*.95,L.body,{N:16,dz:.3});
    // the scarf, coal eyes and a carrot nose, a knitted hat with a bobble
    G.lathe([{h:hc[2]-r3*.95,r:r2*.72,ox:hc[0]*.8,oy:sw*.8},{h:hc[2]-r3*.6,r:r3*.95,ox:hc[0],oy:sw}],{N:14,base:L.scarf,dz:.4,col:(i,j)=>j%3===0?'#f4f0e8':null});
    G.tube([hc[0]+r3*.6,hc[1]+r3*.6,hc[2]-r3*.8],[hc[0]+r3*.7-gl*.6,hc[1]+r3*.95,hc[2]-r3*1.7],1.9,1.6,L.scarf,{dz:.6,lw:.7});
    for(const b of [-1,1])G.on([hc[0]+r3*.9,hc[1]+b*r3*.38,hc[2]+r3*.2],[1,b*.4,.2],(o,v)=>{c.fillStyle='#14141c';c.beginPath();c.arc(o.x,o.y,.75*G.Z,0,7);c.fill();if(G.angry){c.strokeStyle='#14141c';c.lineWidth=.9;c.beginPath();c.moveTo(o.x-b*1*G.Z*v,o.y-1.6*G.Z);c.lineTo(o.x+b*.6*G.Z*v,o.y-1*G.Z);c.stroke();}},.6);
    G.tube([hc[0]+r3*.92,hc[1],hc[2]-r3*.05],[hc[0]+r3*.92+3.6,hc[1],hc[2]-r3*.2],1.4,.25,'#f08a2a',{dz:.8,lw:.6});
    G.on([hc[0]+r3*.9,hc[1],hc[2]-r3*.45],[1,0,-.2],(o,v)=>{c.fillStyle='#14141c';for(let k=-2;k<=2;k++){c.beginPath();c.arc(o.x+k*.8*G.Z*v,o.y+Math.abs(k)*-.25*G.Z+(slam>.3?.5:0),.3*G.Z,0,7);c.fill();}},.6);
    const hb=hc[2]+r3*.55;G.lathe([{h:hb-.3,r:r3*1.02,ox:hc[0],oy:sw},{h:hb+1.2,r:r3*1.0,ox:hc[0],oy:sw},{h:hb+3.2,r:r3*.8,ox:hc[0]-.4,oy:sw},{h:hb+4.6,r:r3*.4,ox:hc[0]-.8,oy:sw},{h:hb+5,r:.05,ox:hc[0]-.9,oy:sw}],{N:14,base:L.hat,dz:.7,col:(i,j)=>i===0?'#f4f0e8':i===2&&j%2?'#f4f0e8':null});
    G.ball([hc[0]-.9,sw,hb+5.4],1.2,'#f8f6f0',{dz:.8,lw:.6});
    // twig arms: up and shaking when angry, swung down to smack
    for(const b of [-1,1]){const shake=G.angry?Math.sin(now*9+b)*.6:0,a0=[lean*.4,sw*.4+b*r2*.9,z2*sq+1],tp=[a0[0]+1+slam*4,a0[1]+b*5.4,a0[2]+3+R*4-slam*5+shake+(mv?Math.sin(ph*1.2+b)*.8:0)],mid=[(a0[0]+tp[0])/2,(a0[1]+tp[1])/2,(a0[2]+tp[2])/2+.4];
      const dz=G.vis([0,b,0])>0?.5:-1.5;G.tube(a0,tp,.9,.5,'#5a3a1e',{dz,lw:.6});G.tube(mid,g3Add(mid,[.6,b*1.6,2]),.5,.3,'#5a3a1e',{dz,lw:.5});G.tube(tp,g3Add(tp,[.4,b*1.4,1.4]),.45,.25,'#5a3a1e',{dz,lw:.5});G.tube(tp,g3Add(tp,[.8,b*1.6,-.6]),.45,.25,'#5a3a1e',{dz,lw:.5});}
    if(slam>.2)g3Motes(G,[3,0,1],8,'rgba(240,250,255,.9)',1,6,14,.8);}
  else if(K==='frog'){const hopU=mv?(ph*.45/6.283)%1:0,air=mv&&hopU<.55?Math.sin(hopU/.55*Math.PI):0,ext=mv&&hopU<.55?Math.sin(Math.min(1,hopU/.3)*Math.PI/2)*(1-hopU/.55):0; // (v2.3.595) a frog: a squat crouch, then a hop with the back legs kicked out
    const Rr=B.r||6,z=Rr*.55+air*6+bob*.4,pitch=air*.25-slam*.2,thr=Math.sin(now*3.4)*.25,lunge=slam*3.5;
    for(const b of [-1,1]){const dz=G.vis([0,b,0])>0?.4:-2,hip=[-Rr*.55+lunge,b*Rr*.55,z-1],
        knee=ext>0.05?[-Rr*1.1-ext*3+lunge,b*Rr*.85,z-1-ext*2]:[-Rr*.2+lunge,b*Rr*1.05,z+.4],foot=ext>0.05?[-Rr*1.6-ext*5+lunge,b*Rr*.7,Math.max(.3,z-2-ext*4)]:[-Rr*.9+lunge,b*Rr*1.1,.4];
      G.tube(hip,knee,3,2.2,L.body,{dz});G.tube(knee,foot,2,1.4,L.body,{dz:dz+.1});r3Ell(G,g3Add(foot,[-.6,0,-.1]),2,1.3,.5,L.dark,{N:8,dz:dz+.15});
      const sh=[Rr*.45+lunge,b*Rr*.4,z-1.4],fh=[Rr*.8+lunge+air*2,b*Rr*.62,Math.max(.4,z-Rr*.55-1-air*1.5)];G.tube(sh,fh,1.5,1.1,L.body,{dz:dz+.1});r3Ell(G,g3Add(fh,[.4,0,-.1]),1.2,.9,.4,L.dark,{N:8,dz:dz+.2});}
    r3Ell(G,[lunge,0,z],Rr*1.05,Rr*.85,Rr*.55,L.body,{N:16,col:(i,j)=>i>=3&&(j*5+i*3)%7===0?L.dark:null});
    r3Ell(G,[Rr*.45+lunge,0,z-Rr*.32+thr*.6],Rr*.5,Rr*.6,Rr*.26+thr,L.belly,{N:12,dz:-.2});
    for(const b of [-1,1]){const e=[Rr*.55+lunge,b*Rr*.42,z+Rr*.45+pitch*2];G.ball(e,1.7,L.body,{dz:.5,lw:.7});
      G.on(g3Add(e,[.9,b*.4,.6]),[1,b*.5,.5],(o,v)=>{c.fillStyle='#f4d040';c.beginPath();c.arc(o.x,o.y,1.15*G.Z,0,7);c.fill();c.fillStyle='#120c04';c.beginPath();c.ellipse(o.x,o.y,.75*G.Z*Math.max(.5,v),.35*G.Z,0,0,7);c.fill();},.6);}
    G.on([Rr*1.02+lunge,0,z+.2],[1,0,.1],(o,v)=>{c.strokeStyle=G.OL;c.lineWidth=1;c.beginPath();c.moveTo(o.x-3*G.Z*v,o.y-.4*G.Z);c.quadraticCurveTo(o.x,o.y+.9*G.Z,o.x+3*G.Z*v,o.y-.4*G.Z);c.stroke();},.8);
    if(B.pad){const pc=[-Rr*.25+lunge,0,z+Rr*.5];r3Ell(G,pc,4.4,4.4,.4,'#2e7a2a',{N:12,dz:.7,n:3,full:true});G.ball(g3Add(pc,[0,0,.7]),.8,'#f8e8f0',{dz:.8,lw:.5});}
    if(slam>.4)g3Motes(G,[Rr*1.4,0,z],5,'rgba(220,120,160,.8)',.7,3,8,1);}
  else if(K==='rodent'){const Rr=B.r||4.6,Ln=B.bl||1.35,Hz=B.bh||.8,sc=ph*2.3,bounce=mv?Math.abs(Math.sin(sc))*.7:Math.sin(now*3)*.08,st=mv?Math.sin(sc)*.05:0; // (v2.3.598) a vole, a rat, an otter, a hedgehog: a round body, the head blended in, tiny scurrying paws
    const lunge=slam*3-R*.8,z=(B.mole?Rr*Hz*.75+1.2+bounce*.4:Rr*Hz*.95+.6+bounce)+R*1.2,bx=-1+lunge,hl=Rr*Ln;
    /* (v2.3.618) a mole (B.mole): it sits low in a mound of fresh dirt with clods around, digs with two big pale
       paws in front (they paddle while it moves and scoop when it strikes), has a pink star nose, tiny eyes, no ears */
    if(B.mole){const dirt=L.dirt||'#5a3e2a',dl=L.dirt2||'#7a563a';r3Ell(G,[bx-.4,0,0],hl*1.75,Rr*1.55,3.6,dirt,{N:18,dz:-4,lit:-.45,col:(i)=>i>=5?dl:null});
      for(let k=0;k<6;k++){const a=k*1.05+.4,r0=hl*1.85+(k%2)*1.6;G.ball([bx+Math.cos(a)*r0,Math.sin(a)*Rr*1.7,.6],.6+(k%3)*.25,k%2?dl:dirt,{dz:-3.5,lw:.4});}}
    // four little paws stepping fast under the body
    if(!B.mole)for(const [fx,ph0] of [[hl*.55,0],[-hl*.55,Math.PI]])for(const b of [-1,1]){const f=sc+ph0+(b>0?0:Math.PI),sx=mv?Math.sin(f)*1.3:0,lf=mv?Math.max(0,Math.cos(f))*.7:0;
      r3Ell(G,[bx+fx+sx,b*Rr*.55,.55+lf],1.3,.95,.6,L.paw||L.dark,{N:8,dz:G.vis([0,b,0])>0?-.2:-2.5});}
    // the tail first, trailing behind and swaying
    if(!B.mole){const P=[],tl=B.tl||16,sw=mv?Math.sin(sc*.5):Math.sin(now*1.2)*.5;for(let i=0;i<=7;i++){const t=i/7;P.push([bx-hl*.92-t*tl,Math.sin(t*2.2+now*1.8)*t*2.4+sw*t*1.6,z-Rr*Hz*.35-t*(z-1.2)*.9+(B.tailUp?t*t*6:0)]);}
      r3Chain(G,P,B.tw||1.2,B.tw2||.45,L.tail||L.body,{dz:-1});}
    r3Ell(G,[bx,0,z],hl*(1+st),Rr,Rr*Hz*(1-st),L.body,{N:B.mole?18:14,n:B.mole?9:undefined,lit:B.mole?-.4:undefined,col:(i,j)=>i<=1?L.belly:L.qbase&&i>=3?L.qbase:null});
    // the head: no neck, pushed into the front of the body; a pointed snout with a pink nose
    const hc=[bx+hl*.78+R*.4,0,z+Rr*Hz*.1+R*1.4],hr=B.hr||3.4;r3Ell(G,hc,hr,hr*.9,hr*.85,L.body,{N:12,dz:.3});
    const sn=g3Add(hc,[hr*.85,0,-hr*.25]);r3Ell(G,sn,hr*.62,hr*.5,hr*.45,L.light||L.body,{N:10,dz:.5});
    const nose=g3Add(sn,[hr*.55,0,.15+Math.sin(now*7)*.08]);G.ball(nose,hr*.2,L.nose||'#e8909a',{dz:.7,lw:.5});
    if(B.mole)G.on(nose,[1,0,0],(o,v)=>{c.fillStyle=L.nose||'#f08aa0';const n=8,rr=hr*.42*G.Z,wig=Math.sin(now*9)*.15;for(let k=0;k<n;k++){const a=k/n*6.283+wig;c.beginPath();c.ellipse(o.x+Math.cos(a)*rr*.55*Math.max(.35,v),o.y+Math.sin(a)*rr*.55,rr*.32*Math.max(.4,v),rr*.2,a,0,7);c.fill();}},.75);
    if(B.mole)for(const b of [-1,1]){const sw=mv?Math.sin(sc*1.3+(b>0?0:Math.PI))*1.1:Math.sin(now*1.6+b)*.2,dig=slam*2.2,
        pc=g3Add(hc,[-hr*.15+sw*.5+dig,b*hr*1.05,-hr*.55-Math.abs(sw)*.3]),dz=G.vis([0,b,0])>0?.6:-.6;
      r3Ell(G,pc,hr*.62,hr*.3,hr*.55,L.paw||'#f0c8c0',{N:10,dz});
      for(const k of [-1.5,-.5,.5,1.5])G.tube(g3Add(pc,[hr*.45,0,k*hr*.2]),g3Add(pc,[hr*1.25,b*hr*.12,k*hr*.27-hr*.18]),.6,.18,L.claw||'#f8f4ec',{dz:dz+.1,lw:.45});}
    // round ears with pink inside
    if(!B.mole)for(const b of [-1,1]){const e=g3Add(hc,[-hr*.25,b*hr*.62,hr*.72]);r3Ell(G,e,hr*.2,hr*.45,hr*.48,L.body,{N:10,dz:G.vis([0,b,0])>0?.4:-.4,n:4});
      G.on(g3Add(e,[hr*.18,b*.05,0]),[1,b*.35,.1],(o,v)=>{c.fillStyle=L.ear||'#e8a8a8';c.beginPath();c.ellipse(o.x,o.y,hr*.28*G.Z*Math.max(.35,v),hr*.32*G.Z,0,0,7);c.fill();},.5);}
    // beady eyes with a glint, whiskers
    for(const b of [-1,1]){G.on(g3Add(hc,[hr*.55,b*hr*.55,hr*.25]),[.6,b,.25],(o,v)=>{c.fillStyle=B.eye||'#0e0a08';c.beginPath();c.ellipse(o.x,o.y,.62*G.Z*(B.eyeS||1)*Math.max(.5,v),.66*G.Z*(B.eyeS||1),0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(o.x-.2*G.Z,o.y-.22*G.Z,.2*G.Z,0,7);c.fill();},.6);
      G.on(g3Add(sn,[hr*.3,b*hr*.3,0]),[.5,b,0],(o,v)=>{c.strokeStyle='rgba(250,245,235,.75)';c.lineWidth=.45;for(const d of [-.8,0,.8]){c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o.x+b*(3.4+Math.abs(d))*G.Z*(.4+.6*v)*(G.vis([0,1,0])>0?1:-1)*.6,o.y+d*1.1*G.Z);c.stroke();}},.6);}
    if(B.quills){const n=B.quills;for(let k=0;k<n;k++){const el=.15+((k*.618)%1)*1.15,az=Math.PI*(.35+((k*.382)%1)*1.3),nx=Math.cos(el)*Math.cos(az)*-1,ny=Math.cos(el)*Math.sin(az)*(k%2?1:-1),nz=Math.sin(el),b0=[bx+nx*hl*.92,ny*Rr*.92,z+nz*Rr*Hz*.92];
      G.tube(b0,[b0[0]-1.8+nx*.9,b0[1]+ny*1.2,b0[2]+nz*1.6],.5,.15,k%3?L.quill:L.quill2||L.quill,{dz:.2,ol:false});}}
    if(B.spines)for(let k=0;k<B.spines;k++){const a=bx-hl*.6+k*(hl*1.2/(B.spines-1));G.tube([a,0,z+Rr*Hz*.85],[a-1.6,0,z+Rr*Hz*.85+2.6],.8,.2,L.dark,{dz:.3,lw:.45});}
    if(B.glint)G.on([bx,0,z+Rr*Hz],[0,0,1],o=>{B3.glow(c,o,2*G.Z,'rgba(255,220,90,.9)',.8);},.4);}
  else if(K==='bird'){const r=(B.r||4)*1.2,lunge=slam*4-R*1.2,act=(mv||R>.1||slam>.1)?1:.6,t=now*(B.bat?10:B.slow?4.2:6.5)*act+B.len, // (v2.3.599) a bird or a bat in the air: a round body, two wings beating (a bird glides between beats), a tail fan
      glide=B.bat?1:.3+.7*Math.max(0,Math.sin(now*.7+B.len)),th=.32+Math.sin(t)*.6*glide,th2=.26+Math.sin(t-.7)*.75*glide,
      z=(B.fly||15)+Math.sin(now*2.1+B.len)*.8-Math.sin(t)*.5*glide-slam*4,bx=lunge,ws=B.ws||16,ch=(B.wc||r*1.25)*1.55;
    const A=(a,b)=>g3Add(a,b),M=(a,s)=>g3Mul(a,s),lerp=(a,b,s)=>A(a,M(g3Sub(b,a),s)),OLW={lw:.8};
    // the wings: an arm then a hand, each beating a little after the other
    for(const b of [-1,1]){const S=[bx+r*.3,b*r*.5,z+r*.3],d1=[0,b*Math.cos(th),Math.sin(th)],d2=g3Nrm([-.28,b*Math.cos(th2),Math.sin(th2)]),E=A(S,M(d1,ws*.42)),dz=G.vis([0,b,0])>0?.2:-1.2;
      if(B.bat){const Ef=A(E,[ch*.25,0,0]),F=[A(Ef,A(M(d2,ws*.6),[ch*.3,0,0])),A(Ef,A(M(d2,ws*.5),[-ch*.5,0,0])),A(Ef,A(M(d2,ws*.32),[-ch*1.05,0,0]))],H=[bx-r*1.05,b*r*.45,z-r*.1];
        const P=[S,Ef,F[0],lerp(lerp(F[0],F[1],.5),Ef,.28),F[1],lerp(lerp(F[1],F[2],.5),Ef,.28),F[2],lerp(lerp(F[2],H,.5),Ef,.25),H];
        r3Poly(G,P,L.wing,{dz,lw:.75,lit:-.28});G.tube(S,Ef,.55,.45,L.bone,{dz:dz+.1,ol:false});for(const f of F)G.tube(Ef,f,.42,.15,L.bone,{dz:dz+.1,ol:false});continue;}
      const Sf=A(S,[ch*.4,0,0]),Sb=A(S,[-ch*.85,0,0]),Ef=A(E,[ch*.3,0,0]),Eb=A(E,[-ch*.7,0,0]),T=A(E,M(d2,ws*.58)),nt=B.notch||.22;
      r3Poly(G,[Sf,Ef,Eb,Sb],L.wing,{dz,...OLW,lit:-.22});
      const P=[Ef,T];for(let k=1;k<5;k++)P.push(A(lerp(T,Eb,k/5),k%2?[-ch*nt,0,0]:[0,0,0]));P.push(Eb);r3Poly(G,P,L.tip||L.wing,{dz:dz+.05,...OLW,lit:-.22});
      if(L.bar)G.tube(lerp(Sf,Sb,.45),lerp(Ef,Eb,.45),.5,.4,L.bar,{dz:dz+.1,ol:false});}
    // the tail fan (a forked one for a tern)
    if(!B.bat){const tb=[bx-r*1.15,0,z+r*.1],tl=B.tl||r*1.4;for(const k of B.fork?[-1,1]:[-1,0,1]){const u=g3Nrm([-1,k*(B.fork?.32:.22),-.05+Math.sin(t*.5)*.03]);r3Petal(G,tb,u,g3Nrm(g3Cross(u,[0,0,1])),tl*(B.fork?1.25:1),r*(B.fork?.4:.6),L.tail||L.wing,{dz:-.4,lw:.7});}}
    // feet tucked under (raking forward when it strikes)
    for(const b of [-1,1]){const h=[bx-r*.1,b*r*.3,z-r*.65];G.tube(h,A(h,[-r*.4+slam*3,0,-r*.45-slam*1.5]),.45,.3,L.leg||'#e0b040',{dz:-.3,lw:.5});}
    r3Ell(G,[bx,0,z],r*1.35,r*.85,r*.8,L.body,{N:12,col:(i,j)=>i<=1?L.belly||null:null});
    // the head; a beak (hooked on a hunter), a cap or a bald head
    const hr=(B.hr?B.hr*1.2:r*.62),hc=[bx+r*1.25+R*.5,0,z+r*.5+R*.6];r3Ell(G,hc,hr,hr*.95,hr*.92,L.head||L.body,{N:10,dz:.3,col:L.cap?(i)=>i>=3?L.cap:null:null});
    if(B.ruff)r3Ell(G,A(hc,[-hr*.8,0,-hr*.4]),hr*.7,hr*1.1,hr*.75,L.ruff,{N:10,dz:.1});
    if(B.bat){for(const b of [-1,1]){const u=g3Nrm([-.2,b*.4,1]);r3Petal(G,A(hc,[-hr*.1,b*hr*.45,hr*.55]),u,g3Nrm(g3Cross(u,[1,0,0])),hr*1.5,hr*.95,L.body,{dz:.4,lw:.7});}
      G.on(A(hc,[hr*.9,0,-hr*.25]),[1,0,0],(o,v)=>{c.fillStyle='#f0ece0';for(const s of [-1,1]){c.beginPath();c.moveTo(o.x+s*.5*G.Z*v,o.y);c.lineTo(o.x+s*.3*G.Z*v,o.y+1.1*G.Z);c.lineTo(o.x+s*.1*G.Z*v,o.y);c.fill();}},.7);}
    else if(B.owl){for(const b of [-1,1]){const u=g3Nrm([-.1,b*.35,1]);r3Petal(G,A(hc,[0,b*hr*.5,hr*.7]),u,g3Nrm(g3Cross(u,[1,0,0])),hr*.8,hr*.4,L.body,{dz:.4,lw:.6});}}
    else{const b0=A(hc,[hr*.82,0,-hr*.12]),bl=B.bk||hr*.95;G.tube(b0,A(b0,[bl*.75,0,0]),hr*.36,hr*.2,L.beak,{dz:.5,lw:.55});G.tube(A(b0,[bl*.7,0,0]),A(b0,[bl,0,B.hook?-hr*.4:-hr*.08]),hr*.2,.1,L.beak,{dz:.55,lw:.5});}
    // eyes: an owl's big round face, a bat's glowing dots, a bird's bright bead
    if(B.owl)G.on(A(hc,[hr*.82,0,0]),[1,0,.15],(o,v)=>{const zz=G.Z*hr/3,blink=((now*.31+B.len)%4)<.15;for(const s of [-1,1]){const e={x:o.x+s*1.35*zz*v,y:o.y};c.fillStyle=L.face||'#e8d4b0';c.beginPath();c.ellipse(e.x,e.y,1.6*zz*Math.max(.4,v),1.6*zz,0,0,7);c.fill();
        c.fillStyle=B.eye||'#f0a020';c.strokeStyle=G.OL;c.lineWidth=.7;c.beginPath();c.ellipse(e.x,e.y,.95*zz*Math.max(.4,v),blink?.15*zz:.95*zz,0,0,7);c.fill();c.stroke();if(!blink){c.fillStyle='#120a04';c.beginPath();c.arc(e.x,e.y,.5*zz,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(e.x-.2*zz,e.y-.25*zz,.18*zz,0,7);c.fill();}}
        c.fillStyle=L.beak||'#4a3a2a';c.beginPath();c.moveTo(o.x-.35*zz,o.y+.7*zz);c.lineTo(o.x+.35*zz,o.y+.7*zz);c.lineTo(o.x,o.y+1.6*zz);c.fill();},.6);
    else for(const b of [-1,1])G.on(A(hc,[hr*.45,b*hr*.6,hr*.22]),[.5,b,.2],(o,v)=>{const e=.5*G.Z*(B.eyeR||1);if(B.bat){B3.glow(c,o,e*2.2,B.eye||'rgba(255,200,80,.9)',.7);}c.fillStyle=B.bat?(B.eye||'#ffcf40'):(B.eye||'#120a04');c.beginPath();c.ellipse(o.x,o.y,e*Math.max(.5,v),e,0,0,7);c.fill();if(!B.bat){c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(o.x-e*.3,o.y-e*.35,e*.35,0,7);c.fill();}},.6);
    if(B.embers)G.on([bx,0,z+r*.8],[0,0,1],o=>{for(let k=0;k<3;k++){const a=(now*.8+k*.33)%1;c.fillStyle=`rgba(255,${150+k*30},60,${.8*(1-a)})`;c.beginPath();c.arc(o.x+Math.sin(k*2.1+now)*4*G.Z,o.y+a*14*G.Z,.6*G.Z,0,7);c.fill();}},.2);
    if(B.spark&&Math.sin(now*3.3)>.6)G.on([bx-r*.4,0,z+r*.6],[0,0,1],o=>{c.strokeStyle='rgba(200,230,255,.95)';c.lineWidth=.9;c.beginPath();let x=o.x-6*G.Z,y=o.y-2*G.Z;c.moveTo(x,y);for(let k=0;k<4;k++){x+=3*G.Z;y+=(k%2?-2.5:2.5)*G.Z;c.lineTo(x,y);}c.stroke();},.5);}
  else if(K==='sprite'){const Rr=B.r||4.4,Hh=B.h||8.5,lg=B.lg||3.6,sc=ph*1.9,bob=mv?Math.abs(Math.sin(sc))*.8:Math.sin(now*2.4)*.15,lunge=slam*2.5-R*.6; // (v2.3.600) a walking vegetable: a round body on little stick legs, twig arms swinging, a cartoon face, its own top
    const z=lg+Hh*.5+bob+R*1.2,bx=lunge,A=(a,b)=>g3Add(a,b),stk=L.stick||'#6a4a2a';
    // stick legs stepping and little feet
    for(const b of [-1,1]){const f=sc+(b>0?0:Math.PI),sx=mv?Math.sin(f)*2:0,lf=mv?Math.max(0,Math.cos(f))*1.1:0,hip=[bx,b*Rr*.35,z-Hh*.42],ft=[bx+sx+.4,b*Rr*.42,.5+lf],dz=G.vis([0,b,0])>0?-.3:-2.5;
      G.tube(hip,ft,.75,.6,stk,{dz,lw:.6});r3Ell(G,A(ft,[.6,0,0]),1.2,.8,.55,L.foot||stk,{N:8,dz});}
    // twig arms swinging (raised when it gets cross)
    for(const b of [-1,1]){const f=sc+(b>0?Math.PI:0),sw=mv?Math.sin(f)*1.6:Math.sin(now*1.5+b)*.4,up=R*3+slam*2,sh=[bx,b*Rr*.9,z],hd=[bx+sw+slam*2.5,b*(Rr+2.6),z-2.4+up],dz=G.vis([0,b,0])>0?.3:-2.2;
      G.tube(sh,hd,.6,.4,stk,{dz,lw:.55});for(const d of [-1,1])G.tube(hd,A(hd,[.9,b*.5,d*.8+.4]),.35,.2,stk,{dz,lw:.45});}
    const fm=B.form;
    r3Ell(G,[bx,0,z],Rr,Rr*(B.wy||1),Hh*.5,L.body,{N:12,col:(i,j)=>fm==='turnip'?(i>=3?L.top:null):fm==='sheaf'&&i===3?L.tie:B.stripe?(j%2?L.alt:null):B.scale?((i+j)%2?L.alt:null):null});
    if(fm==='turnip'){const t=[bx,0,z-Hh*.5];G.tube(t,A(t,[-.6,0,-1.8]),1,.2,L.body,{dz:-.5,lw:.6});}
    if(B.bark)for(let k=0;k<10;k++){const a=k*.63,e=-.6+(k%4)*.35;const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.on([bx+n[0]*Rr,n[1]*Rr,z+n[2]*Hh*.5],n,(o,v)=>{c.strokeStyle=L.alt;c.lineWidth=.8;c.beginPath();c.arc(o.x,o.y,1.1*G.Z,.3,2.8);c.stroke();},.2);}
    // its top
    const top=[bx,0,z+Hh*.5],T=B.top,sway=Math.sin(now*2+B.len)*.15+(mv?Math.sin(sc)*.1:0);
    if(T==='leaves')for(let k=0;k<5;k++){const a=k*1.257+.3,u=g3Nrm([Math.cos(a)*.45+sway,Math.sin(a)*.45,1]);r3Petal(G,A(top,[0,0,-.4]),u,g3Nrm(g3Cross(u,[Math.cos(a+1.57),Math.sin(a+1.57),0])),6.5,2.6,k%2?L.leaf:L.leaf2||L.leaf,{dz:.2,lw:.6,vein:'rgba(30,70,20,.6)'});}
    if(T==='wheat')for(let k=0;k<9;k++){const a=k*.7,sp=.25+(k%3)*.18,e=A(top,[Math.cos(a)*sp*7+sway*4,Math.sin(a)*sp*7,6-sp*3]);G.tube(A(top,[0,0,-.5]),e,.4,.3,L.body,{dz:.1,ol:false});G.tube(A(e,[0,0,-.6]),A(e,[sway,0,2.2]),.95,.35,L.ear||L.body,{dz:.2,lw:.45,olc:L.alt});}
    if(T==='cattail'){const e=A(top,[sway*3,0,3]);G.tube(A(top,[0,0,-.3]),e,.45,.4,L.alt,{dz:.1,lw:.5});r3Ell(G,A(e,[0,0,2]),1.3,1.3,2.6,L.cat||'#6a3a1e',{N:8,dz:.2});G.tube(A(e,[0,0,4.4]),A(e,[0,0,5.6]),.3,.15,L.alt,{dz:.3,ol:false});}
    if(T==='stem'){G.tube(A(top,[0,0,-.6]),A(top,[.4,0,1.8]),.5,.4,'#5a3a1a',{dz:.2,lw:.5});const u=g3Nrm([.8,.5,.5]);r3Petal(G,A(top,[.3,0,1.2]),u,g3Nrm(g3Cross(u,[0,0,1])),4,1.8,L.leaf,{dz:.3,lw:.6,vein:'rgba(30,70,20,.6)'});}
    if(T==='crown'){for(const [dx,dy,dz2,r] of [[0,0,3.4,3],[-1.6,1.8,2,2.4],[1.4,-1.8,2.2,2.3],[1.2,1.6,1.4,2],[-1.6,-1.4,1.6,2.1],[-.4,0,5.2,2]])r3Ell(G,A(top,[dx+sway*2,dy,dz2]),r,r,r*.85,(dx+dy)>0?L.leaf:L.leaf2||L.leaf,{N:10,dz:.3});for(const b of [-1,1])G.ball(A(top,[1.6,b*1.2,4]),.5,'#d04030',{dz:.5,lw:.4});}
    if(T==='tuft')for(let k=0;k<6;k++){const a=k*1.05;G.tube(A(top,[0,0,-.4]),A(top,[Math.cos(a)*1.4+sway*2,Math.sin(a)*1.4,2.6]),.45,.1,L.leaf,{dz:.2,lw:.4});}
    if(T==='buds')for(let k=0;k<6;k++){const a=k*1.05;G.ball(A(top,[Math.cos(a)*2,Math.sin(a)*2,-.2+(k%2)*.6]),.9,k%3?L.bud:L.bud2||L.bud,{dz:.3,lw:.5});}
    if(T==='bush'){for(let k=0;k<14;k++){const a=k*.9,e=-.5+((k*.37)%1)*1.4,n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)],b0=[bx+n[0]*Rr*.85,n[1]*Rr*.85,z+n[2]*Hh*.42];r3Petal(G,b0,n,g3Nrm(g3Cross(n,[0,0,1])),3.4,1.6,k%2?L.leaf:L.leaf2,{dz:.1,lw:.5});}
      for(const [a,e] of [[.4,.9],[-.6,.7],[2.4,.8]]){const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.on([bx+n[0]*(Rr+.6),n[1]*(Rr+.6),z+n[2]*(Hh*.5+.6)],n,o=>{c.fillStyle=L.flower;for(let i=0;i<5;i++){const t=i*1.257;c.beginPath();c.arc(o.x+Math.cos(t)*.9*G.Z,o.y+Math.sin(t)*.9*G.Z,.65*G.Z,0,7);c.fill();}c.fillStyle='#ffd040';c.beginPath();c.arc(o.x,o.y,.45*G.Z,0,7);c.fill();},.5);}
      for(const [a,e] of [[1.2,-.3],[-1.4,-.1],[3,.2]]){const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.ball([bx+n[0]*(Rr+.3),n[1]*(Rr+.3),z+n[2]*Hh*.5],.8,L.berry||'#2a1a3a',{dz:.4,lw:.4});}}
    b3dFace(G,B,[bx+Rr*.92,0,z+Hh*(B.faceH||.05)],B.fr||.85);}
  else if(K==='golem'){const Rr=B.r||5,Hh=B.h||9,lg=B.lg||2.6,sc=ph*1.35,stomp=mv?Math.abs(Math.sin(sc)):0,bob=mv?-stomp*.5+.3:Math.sin(now*1.4)*.15,sy=mv?Math.sin(sc)*.45:0,lunge=slam*2-R*.5; // (v2.3.602) a small stone golem: a boulder body on stubby legs, heavy fists swinging, eyes glowing in a sunk head
    const A=(a,b)=>g3Add(a,b),bx=lunge,z0=lg+bob,zc=z0+Hh*.5,NN=B.N||(B.smooth?12:8),nn=B.nr||(B.smooth?6:4),rk=L.rock||L.body,armW=B.aw||1.9;
    for(const b of [-1,1]){const f=sc+(b>0?0:Math.PI),fx=mv?Math.sin(f)*2.4:0,lf=mv?Math.max(0,Math.cos(f))*1.3:0,hip=[bx,b*Rr*.45+sy,z0+.6],ft=[bx+fx+.3,b*Rr*.5,.9+lf],dz=G.vis([0,b,0])>0?-.3:-2.5;
      r3Ell(G,[(hip[0]+ft[0])/2,(hip[1]+ft[1])/2,(hip[2]+ft[2])/2+.3],armW*1.2,armW*1.15,Math.max(1.4,(hip[2]-ft[2])*.55),L.limb||rk,{N:NN,n:nn,dz});r3Ell(G,A(ft,[.6,0,-.1]),armW*1.45,armW*1.15,1,L.limb||rk,{N:NN,n:nn,dz:dz+.05});}
    r3Ell(G,[bx,sy,zc],Rr*.95,Rr,Hh*.5,L.body,{N:NN,n:nn,col:B.band?(i)=>i%2?L.alt:null:B.spots?(i,j)=>(i*3+j)%5===0?L.alt:null:null});
    const hr=B.hr||Rr*.45,hc=[bx+Rr*.4+R*.4+(B.hunch?Rr*.3:0),sy,z0+Hh+hr*.05-(B.hunch?hr*.95:0)];r3Ell(G,hc,hr*.95,hr,hr*.85,L.head||L.body,{N:NN,n:nn,dz:.3});
    G.on(A(hc,[hr*.85,0,.1]),[1,0,.1],(o,v)=>{const zz=G.Z*hr/2.4;for(const s of B.oneEye?[0]:[-1,1]){const e={x:o.x+s*.9*zz*v,y:o.y};if(L.eye){B3.glow(c,e,1.6*zz,L.glow||L.eye,.55);}c.fillStyle=L.eye||'#1a1410';c.beginPath();c.ellipse(e.x,e.y,.55*zz*Math.max(.5,v),B.round?.55*zz:.3*zz,0,0,7);c.fill();}},.6);
    for(const b of [-1,1]){const f=sc+(b>0?Math.PI:0),sw=mv?Math.sin(f)*2.2:Math.sin(now*1.1+b)*.3,up=R*Hh*.7+slam*Hh*.5,sh=[bx,b*(Rr+.2)+sy,z0+Hh*.8],el=A(sh,[sw*.4,b*.9,-Hh*.3+up*.4]),fs=A(el,[sw*.8+slam*3,b*.3,-Hh*.25+up*.8]),dz=G.vis([0,b,0])>0?.3:-2.2;
      r3Ell(G,sh,armW*1.25,armW*1.25,armW*1.15,L.limb||rk,{N:NN,n:nn,dz});if(B.shoulderShards)for(const [d,l] of [[-.6,3.6],[.4,4.6],[1.2,2.8]])G.tube(A(sh,[d,0,armW*.6]),A(sh,[d-.8,b*2.2,armW+l]),1,.08,d>0?L.crys2||L.crys:L.crys,{dz:dz+.15,lw:.6});r3Ell(G,el,armW*1.1,armW*1.1,armW*1.25,L.limb||rk,{N:NN,n:nn,dz:dz-.05});if(B.blade)G.tube(A(fs,[0,0,armW*.6]),A(fs,[1.6+slam*2.5,b*.2,-armW*2.6+up*.3]),armW*1.15,.1,L.fist||L.limb||rk,{dz:dz+.1,lw:.7});else r3Ell(G,fs,armW*1.55,armW*1.45,armW*1.4,L.fist||L.limb||rk,{N:NN,n:nn,dz:dz+.1});}
    const front=(fn,dz)=>G.on([bx+Rr*.8,sy,zc+Hh*.05],[1,0,0],fn,dz||.4);
    if(L.core)front((o,v)=>{const r=1.5*G.Z*(B.coreR||1);B3.glow(c,o,r*2.4,L.glow||L.core,.6);c.fillStyle=L.core;c.strokeStyle=G.OL;c.lineWidth=.8;c.beginPath();for(let k=0;k<6;k++){const a=k*1.047;c[k?'lineTo':'moveTo'](o.x+Math.cos(a)*r*Math.max(.4,v),o.y+Math.sin(a)*r);}c.closePath();c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(o.x-r*.25,o.y-r*.3,r*.3,0,7);c.fill();});
    if(L.crack){const pul=.6+.4*Math.sin(now*3);for(const [a,e] of [[.3,.2],[-.5,-.2],[1.4,.4],[-1.5,0],[2.6,-.3]]){const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.on([bx+n[0]*Rr*.82,sy+n[1]*Rr,zc+n[2]*Hh*.5],n,(o,v)=>{c.strokeStyle=L.crack;c.globalAlpha=pul;c.lineWidth=.8;c.beginPath();c.moveTo(o.x-2*G.Z*v,o.y-1.6*G.Z);c.lineTo(o.x-.3*G.Z,o.y-.2*G.Z);c.lineTo(o.x+.6*G.Z*v,o.y+.4*G.Z);c.lineTo(o.x+.2*G.Z,o.y+1.8*G.Z);c.stroke();c.globalAlpha=1;},.2);}}
    if(L.moss)for(const [a,e,s] of [[0,1.2,1],[2.2,.9,.8],[-2,.8,.9],[.9,.6,.6]]){const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];r3Ell(G,[bx+n[0]*Rr*.75,sy+n[1]*Rr*.9,zc+n[2]*Hh*.48],2.2*s,2.2*s,.8,L.moss,{N:8,n:3,dz:.2});}
    if(L.moss)for(const b of [-1,1])r3Ell(G,[bx,b*(Rr+.4)+sy,z0+Hh*.82+armW*1.1],armW*1.1,armW*1.1,.5,L.moss,{N:8,n:3,dz:.4});
    if(L.crys)for(let k=0;k<(B.crys||5);k++){const a=Math.PI+(k-(B.crys||5)/2+.5)*.45,e=.55+(k%2)*.3,n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)],b0=[bx+n[0]*Rr*.7,sy+n[1]*Rr*.85,zc+n[2]*Hh*.45],tip=A(b0,[n[0]*2-.6,n[1]*2,3.2+(k%2)*1.6]);
      G.tube(b0,tip,1.1,.1,k%2?L.crys:L.crys2||L.crys,{dz:-.2,lw:.6});}
    if(L.barn)for(let k=0;k<9;k++){const a=k*1.9,e=-.4+((k*.43)%1)*1.2,n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.ball([bx+n[0]*Rr*.84,sy+n[1]*Rr*1.02,zc+n[2]*Hh*.51],.55+(k%3)*.2,L.barn,{dz:.2,lw:.5});}
    if(L.vine)for(let k=0;k<3;k++){const P=[];for(let i=0;i<=6;i++){const a=i*.9+k*2.1,h=-.7+i*.25;P.push([bx+Math.cos(a)*Rr*.86,sy+Math.sin(a)*Rr*1.04,zc+h*Hh*.5]);}r3Chain(G,P,.5,.4,L.vine,{dz:.15});G.on(P[3],[1,0,0],o=>{c.fillStyle=L.thorn||'#c83a30';c.beginPath();c.arc(o.x,o.y,.6*G.Z,0,7);c.fill();},.3);}
    // (v2.3.604) the three dark golems told apart: fire on an ash heap's head, glassy shine on obsidian, craters and circling stars on a meteor
    if(B.flame)G.on(A(hc,[-hr*.2,0,hr*.7]),[0,0,1],o=>{const zz=G.Z;for(let k=0;k<5;k++){const f=now*7+k*1.7,h=(3.6+Math.sin(f)*.9+(k===2?1.6:0))*zz,w=(1.1+(k%2)*.4)*zz,x=o.x+(k-2)*1.15*zz;
      const g=c.createLinearGradient(x,o.y,x,o.y-h);g.addColorStop(0,'rgba(255,90,20,.95)');g.addColorStop(.6,'rgba(255,190,60,.9)');g.addColorStop(1,'rgba(255,240,170,.2)');c.fillStyle=g;c.beginPath();c.moveTo(x-w,o.y);c.quadraticCurveTo(x-w*.6,o.y-h*.6,x+Math.sin(f)*.6*zz,o.y-h);c.quadraticCurveTo(x+w*.6,o.y-h*.6,x+w,o.y);c.closePath();c.fill();}
      B3.glow(c,{x:o.x,y:o.y-2*zz},6*zz,'rgba(255,140,40,.6)',.5);},.5);
    if(B.sparks)G.on([bx,sy,zc+Hh*.5],[0,0,1],o=>{for(let k=0;k<5;k++){const a=(now*.6+k*.2)%1;c.fillStyle=`rgba(255,${140+k*20},60,${.9*(1-a)})`;c.beginPath();c.arc(o.x+Math.sin(k*2.3+now*1.5)*Rr*.8*G.Z,o.y-a*18*G.Z,.55*G.Z,0,7);c.fill();}},.2);
    if(B.gloss)for(const [a,e] of [[.5,.5],[-.6,.3],[1.8,.6],[-2,.4]]){const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.on([bx+n[0]*Rr*.95,sy+n[1]*Rr,zc+n[2]*Hh*.5],n,(o,v)=>{c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=.9;c.beginPath();c.moveTo(o.x-1.6*G.Z*v,o.y+1.4*G.Z);c.lineTo(o.x+.8*G.Z*v,o.y-1.8*G.Z);c.stroke();c.lineWidth=.5;c.beginPath();c.moveTo(o.x,o.y+1.6*G.Z);c.lineTo(o.x+1.6*G.Z*v,o.y-.4*G.Z);c.stroke();},.25);}
    if(B.craters)for(const [a,e,r] of [[.2,.3,1.6],[-.9,-.1,1.2],[1.1,-.3,1],[2.3,.4,1.4],[-2.2,.2,1.3],[3.1,-.2,1.1],[.6,.9,1.1]]){const n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.on([bx+n[0]*Rr*.95,sy+n[1]*Rr,zc+n[2]*Hh*.5],n,(o,v)=>{const R2=r*G.Z;
      c.fillStyle=L.molten?`rgba(255,${120+Math.sin(now*3+a)*40|0},40,.95)`:'rgba(0,0,0,.35)';c.beginPath();c.ellipse(o.x,o.y,R2*Math.max(.3,v),R2*.85,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=.6;c.beginPath();c.ellipse(o.x,o.y-.15*G.Z,R2*1.15*Math.max(.3,v),R2,0,3.3,6.1);c.stroke();c.strokeStyle=G.OL;c.lineWidth=.6;c.beginPath();c.ellipse(o.x,o.y,R2*Math.max(.3,v),R2*.85,0,0,7);c.stroke();},.2);}
    if(B.orbit)for(let k=0;k<3;k++){const a=now*1.6+k*2.094,p0=[bx+Math.cos(a)*(Rr+3),sy+Math.sin(a)*(Rr+3),zc+Hh*.2+Math.sin(a*2)*1.2];G.add(pt(...p0).d,()=>{const o=pt(...p0);B3.glow(c,o,2.6*G.Z,'rgba(255,230,140,.9)',.8);c.fillStyle='#fff6d0';c.beginPath();for(let i=0;i<8;i++){const t=i*.785,rr=(i%2?.35:1.1)*G.Z;c.lineTo(o.x+Math.cos(t)*rr,o.y+Math.sin(t)*rr);}c.closePath();c.fill();});}
    if(B.smoke)G.on(A(hc,[0,0,hr]),[0,0,1],o=>{for(let k=0;k<3;k++){const a=(now*.5+k*.33)%1;c.fillStyle=`rgba(${B.smoke},${.4*(1-a)})`;c.beginPath();c.arc(o.x+Math.sin(k*2+now)*2*G.Z,o.y-a*10*G.Z,(1+a*2)*G.Z,0,7);c.fill();}},.2);}
  else if(K==='knight'){const Rr=B.r||3,Hh=B.h||6,lg=B.lg||6,st=B.statue?.45:1,sc=ph*1.7*st,bob=mv?Math.abs(Math.sin(sc))*.5*st:Math.sin(now*1.6)*.1,lunge=slam*2-R*.5,hun=B.hunch||0; // (v2.3.605) a small knight: slim legs that stride, an armoured chest, a helm with a visor, a weapon in the right hand
    const A=(a,b)=>g3Add(a,b),M=(a,s)=>g3Mul(a,s),bx=lunge,z0=lg+bob,zc=z0+Hh*.5,ar=L.armor,dk=L.dark||ar,rnd=B.round?1.3:1;
    // a cape hanging from the shoulders (torn for the dead one)
    if(L.cape){const sw=Math.sin(now*2)*.4+(mv?.9:0),T0=[bx-Rr*.55+hun*.4,-Rr*.85,z0+Hh*.95],T1=[bx-Rr*.55+hun*.4,Rr*.85,z0+Hh*.95],bot=[];for(let k=0;k<=6;k++){const t=k/6;bot.push([bx-Rr*.95-sw*1.6,Rr*1.15-t*Rr*2.3,1.3+(B.torn&&k%2?2.4:0)+Math.sin(now*3+k)*.3]);}
      r3Poly(G,[T0,T1,...bot],L.cape,{dz:-1.6,lw:.7});}
    // legs
    for(const b of [-1,1]){const f=sc+(b>0?0:Math.PI),fx=mv?Math.sin(f)*2.4*st:0,lf=mv?Math.max(0,Math.cos(f))*1.2*st:0,hip=[bx,b*Rr*.42,z0+.5],ft=[bx+fx,b*Rr*.48,.7+lf],kn=[(hip[0]+ft[0])/2+.9,b*Rr*.48,(hip[2]+ft[2])/2+lf*.3],dz=G.vis([0,b,0])>0?-.3:-2.5;
      r3Leg(G,hip,ft,kn,1.7,ar,{dz,lw:.7});r3Ell(G,A(ft,[.5,0,-.1]),1.35,.9,.7,dk,{N:10,dz:dz+.05});}
    // the chest (round and swollen on the drowned one), a belt
    const ch=[bx+hun*.7,0,zc];r3Ell(G,ch,Rr*.75*rnd,Rr*rnd,Hh*.5,ar,{N:12,col:(i)=>i===1?L.belt||dk:null});
    const front=(fn,dz,zf)=>G.on([ch[0]+Rr*.72*rnd,0,zc+Hh*(zf||0)],[1,0,.1],fn,dz||.4);
    // the helm
    const hc=[bx+hun*1.6+R*.4,0,z0+Hh+1.7-hun*.7];r3Ell(G,hc,1.9,1.75,2.1,L.helm||ar,{N:10,dz:.3});
    G.on(A(hc,[1.75,0,.15]),[1,0,.1],(o,v)=>{const zz=G.Z;c.fillStyle='#0c0c12';c.fillRect(o.x-1.5*zz*v,o.y-.45*zz,3*zz*v,.9*zz);for(const s of [-1,1]){const e={x:o.x+s*.75*zz*v,y:o.y};if(L.glow)B3.glow(c,e,1.8*zz,L.glow,.7);c.fillStyle=L.eye||'#e0e0e0';c.beginPath();c.ellipse(e.x,e.y,.38*zz*Math.max(.5,v),.3*zz,0,0,7);c.fill();}},.6);
    // arms: a weapon in the right hand, a shield on the left
    for(const b of [-1,1]){const sw=mv?Math.sin(sc+(b>0?Math.PI:0))*1.6*st:Math.sin(now*1.2+b)*.2,up=R*3+slam*2,sh=[bx+hun*.7,b*(Rr*rnd+.3),z0+Hh*.85],el=A(sh,[sw*.4,b*.5,-2.6+up*.4]),hd=A(el,[sw*.6+1.3+slam*2,-b*.2,-2.2+up]),dz=G.vis([0,b,0])>0?.4:-2.2;
      r3Ell(G,sh,1.4,1.4,1.25,L.pad||ar,{N:10,dz:dz+.05});G.tube(sh,el,1.05,.95,ar,{dz,lw:.6});G.tube(el,hd,.95,.85,ar,{dz,lw:.6});G.ball(hd,B.fist||.95,L.fist||dk,{dz:dz+.1,lw:.6});if(B.emberHands)G.on(hd,[0,0,1],o=>{B3.glow(c,o,(2.4+Math.sin(now*5+b)*.4)*G.Z,'rgba(255,120,30,.85)',.8);for(let k=0;k<2;k++){const a=(now*.8+k*.5+b*.25)%1;c.fillStyle=`rgba(255,${150+k*40},60,${1-a})`;c.beginPath();c.arc(o.x+Math.sin(k*3+now*2)*G.Z,o.y-a*6*G.Z,.45*G.Z,0,7);c.fill();}},.8);
      if(b>0&&B.weapon){const W=B.weapon,len=W.len||9;let dir;
        if(W.drag)dir=g3Nrm([-1+slam*2.4+R*.5,.15,-.42+R*1.9+slam*.2]);else if(W.pole)dir=g3Nrm([.22+slam*1.5,.06,1-slam*1.25+R*.2]);else dir=g3Nrm([.6+slam*.9,.06,.85-slam*1.4+R*.3]);
        const wz=dz+.3;
        if(W.club){const base=A(hd,M(dir,-1.2)),tip=A(hd,M(dir,len));G.tube(base,tip,.6,1.3,W.club,{dz:wz,lw:.6});r3Ell(G,tip,2,2,2.4,W.club,{N:10,dz:wz+.05});for(const q of [[.9,.9,.6],[-.8,.7,1.4],[.2,-1,1.8]])G.ball(A(tip,q),.4,W.knob||'#2a1a10',{dz:wz+.1,lw:.3});}
        else if(W.pole){const base=A(hd,M(dir,-3.5)),tip=A(hd,M(dir,len));G.tube(base,tip,.38,.34,W.pole,{dz:wz,lw:.5});
          if(W.prongs){const side=g3Nrm(g3Cross(dir,[0,0,1])),bar0=A(tip,M(side,-1.1)),bar1=A(tip,M(side,1.1));G.tube(bar0,bar1,.35,.35,W.blade,{dz:wz+.05,lw:.5});for(const s of [-1,0,1]){const p0=A(tip,M(side,s*1.1));G.tube(p0,A(p0,M(dir,s?1.8:2.4)),.4,.08,W.blade,{dz:wz+.1,lw:.5});}}
          else G.tube(tip,A(tip,M(dir,2.4)),.75,.05,W.blade,{dz:wz+.1,lw:.5});}
        else{const g0=A(hd,M(dir,.7)),side=g3Nrm(g3Cross(dir,[0,0,1]));G.ball(A(hd,M(dir,-.9)),.45,dk,{dz:wz,lw:.4});G.tube(A(g0,M(side,-1.4)),A(g0,M(side,1.4)),.45,.45,W.guard||dk,{dz:wz+.05,lw:.5});G.tube(g0,A(hd,M(dir,len)),W.w||.85,.12,W.blade,{dz:wz+.1,lw:.55});}}
      if(b<0&&L.shield){const sc0=A(hd,[.5,-.7,.7]);r3Ell(G,sc0,2.7,.45,2.7,L.shield,{N:12,dz:dz+.2});G.ball(A(sc0,[0,-.5,0]),.7,L.boss||dk,{dz:dz+.3,lw:.5});}}
    // ---- each one's own look ----
    if(L.core)front((o,v)=>{const r=1.3*G.Z,p=.75+.25*Math.sin(now*2.5);B3.glow(c,o,r*3,L.coreGlow||L.core,.7*p);c.fillStyle=L.core;c.strokeStyle=G.OL;c.lineWidth=.7;c.beginPath();c.arc(o.x,o.y,r*Math.max(.5,v),0,7);c.fill();c.stroke();},.4,.1);
    if(B.planks)for(const zf of [-.25,.05,.35])front((o,v)=>{c.strokeStyle='rgba(40,26,14,.75)';c.lineWidth=.8;c.beginPath();c.moveTo(o.x-2.4*G.Z*v,o.y);c.lineTo(o.x+2.4*G.Z*v,o.y+.3*G.Z);c.stroke();},.3,zf);
    if(B.shrooms)for(const [dx,dy,dz2,r] of [[-1.4,-1.2,Hh*.95,1],[-1.8,.8,Hh*.8,.8],[-.6,1.6,Hh+.2,.7]]){const q=[bx+hun*.7+dx,dy,z0+dz2];G.tube(q,A(q,[0,0,.9]),.35,.3,'#e8dcc0',{dz:.3,lw:.4});r3Ell(G,A(q,[0,0,1.1]),r,r,r*.5,'#c84a3a',{N:8,nr:3,dz:.35});}
    if(B.statue){for(const [p0,s] of [[A(hc,[-.4,0,1.9]),1],[[bx,-(Rr+.3),z0+Hh*.85+1.2],.8],[[bx-Rr*.4,Rr*.5,zc+Hh*.45],1.1]])r3Ell(G,p0,1.3*s,1.3*s,.45,L.moss,{N:8,nr:3,dz:.5});
      front((o,v)=>{c.strokeStyle='rgba(40,36,30,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(o.x-1.2*G.Z*v,o.y-2.4*G.Z);c.lineTo(o.x-.2*G.Z,o.y-.8*G.Z);c.lineTo(o.x-.9*G.Z*v,o.y+.4*G.Z);c.lineTo(o.x+.3*G.Z,o.y+2*G.Z);c.moveTo(o.x-.2*G.Z,o.y-.8*G.Z);c.lineTo(o.x+1.3*G.Z*v,o.y-1.3*G.Z);c.stroke();},.3);}
    if(B.ribs)front((o,v)=>{c.fillStyle='#120e16';c.beginPath();c.ellipse(o.x,o.y,1.9*G.Z*Math.max(.4,v),2.4*G.Z,0,0,7);c.fill();c.strokeStyle=L.rib||'#e8e0cc';c.lineWidth=.9;if(L.rib){B3.glow(c,o,3*G.Z,'rgba(255,120,30,.5)',.6);}for(let k=0;k<4;k++){const yy=o.y-1.6*G.Z+k*1.05*G.Z;c.beginPath();c.ellipse(o.x,yy,1.5*G.Z*Math.max(.4,v),.45*G.Z,0,.2,2.95);c.stroke();}c.beginPath();c.moveTo(o.x,o.y-2.2*G.Z);c.lineTo(o.x,o.y+2.2*G.Z);c.stroke();},.3,.1);
    if(B.ghost)G.on(A(hc,[0,0,1.9]),[0,0,1],o=>{const zz=G.Z;for(let k=0;k<4;k++){const f=now*6+k*1.9,h=(3+Math.sin(f)*.8+(k===1?1.2:0))*zz,w=.9*zz,x=o.x+(k-1.5)*1*zz,g=c.createLinearGradient(x,o.y,x,o.y-h);g.addColorStop(0,'rgba(90,150,255,.95)');g.addColorStop(1,'rgba(200,230,255,.1)');c.fillStyle=g;c.beginPath();c.moveTo(x-w,o.y);c.quadraticCurveTo(x,o.y-h*.5,x+Math.sin(f)*.5*zz,o.y-h);c.quadraticCurveTo(x+w*.4,o.y-h*.5,x+w,o.y);c.closePath();c.fill();}},.5);
    if(B.sea){for(let k=0;k<7;k++){const a=k*.9+.4,P=[];for(let i=0;i<=4;i++){const t=i/4;P.push([ch[0]+Math.cos(a)*Rr*.75*rnd*1.02,Math.sin(a)*Rr*rnd*1.02,zc-Hh*.05-t*(4.5+(k%3)*1.2)]);P[i][0]+=Math.sin(now*2+k+t*3)*t*.7;}r3Chain(G,P,.8,.3,k%2?L.weed:L.weed2||L.weed,{dz:.2});}
      for(let k=0;k<8;k++){const a=k*1.7,e=-.3+((k*.37)%1)*1.1,n=[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)];G.ball([ch[0]+n[0]*Rr*.75*rnd,n[1]*Rr*rnd,zc+n[2]*Hh*.5],.4+(k%3)*.15,L.barn,{dz:.2,lw:.4});}
      const ls=[bx+hun*.7,-(Rr*rnd+.3),z0+Hh*.85+1];for(const [dx,dy,dz2] of [[0,0,2.4],[.6,-.6,1.8],[-.5,.4,2]]){const t=A(ls,[dx,dy,dz2]);G.tube(ls,t,.45,.25,L.coral,{dz:.4,lw:.45});G.tube(t,A(t,[.4,dy*.6,.9]),.25,.12,L.coral,{dz:.45,lw:.4});}
      const rs=[bx+hun*.7,Rr*rnd+.3,z0+Hh*.85+1.4];r3Ell(G,rs,1.2,1,.6,L.crab,{N:10,dz:.5});for(const s of [-1,1]){G.ball(A(rs,[1.1,s*.9,.2+Math.sin(now*5+s)*.15]),.5,L.crab,{dz:.6,lw:.4});G.on(A(rs,[.6,s*.35,.7]),[1,0,0],o=>{c.fillStyle='#120a08';c.beginPath();c.arc(o.x,o.y,.3*G.Z,0,7);c.fill();},.7);}
      G.on([ch[0],0,1],[0,0,1],o=>{for(let k=0;k<3;k++){const a=(now*.9+k*.33)%1;c.fillStyle=`rgba(140,210,255,${.8*(1-a)})`;c.beginPath();c.ellipse(o.x+(k-1)*3*G.Z,o.y-(6-a*6)*G.Z,.35*G.Z,.55*G.Z,0,0,7);c.fill();}},.1);}}
  else if(K==='turtle'){const SR=B.sr||9,SL=B.sl||1.3,SH=B.sh||6.2,sc=ph*1.6,lunge=slam*1.5-R*.5,bob=mv?Math.abs(Math.sin(sc))*.35:Math.sin(now*1.4)*.08,
      z=(B.z||3.2)+bob,bx=lunge,A=(a,b)=>g3Add(a,b),skin=L.skin||'#6a7458',dk=L.dark||'#3a4230'; // (v2.3.619) a snapping turtle: a domed plated shell (reeds and a cattail can grow from it), four stubby clawed legs plodding, a spiked tail, a hooked beak on a neck that shoots out to snap
    const hl=SR*SL;
    // stubby legs, diagonal pairs stepping together, with pale claws
    for(const [fx,b,p0] of [[hl*.62,1,0],[hl*.62,-1,Math.PI],[-hl*.6,1,Math.PI],[-hl*.6,-1,0]]){const f=sc+p0,sw=mv?Math.sin(f)*1.6:0,lf=mv?Math.max(0,Math.cos(f))*.9:0,
        hip=[bx+fx*.92,b*SR*.66,z+1.6],ft=[bx+fx+sw+(fx>0?.5:-.3),b*SR*.8,.7+lf],dz=G.vis([0,b,0])>0?-.4:-3;
      G.tube(hip,ft,2.9,2.5,skin,{dz,lw:.7});r3Ell(G,A(ft,[.5,0,-.1]),2.4,2,.9,skin,{N:8,dz});
      for(const k of [-1,0,1])G.tube(A(ft,[1.6,k*.8,-.1]),A(ft,[2.5,k*1,-.4]),.4,.12,L.claw||'#e0d8b8',{dz:dz+.1,lw:.35});}
    // the tail with a row of little spikes
    {const P=[];for(let i=0;i<=5;i++){const t=i/5;P.push([bx-hl*.95-t*6,Math.sin(now*1.6+t*2)*t*1.4,z+.6-t*.6]);}r3Chain(G,P,1.6,.3,skin,{dz:-1.5});
      for(let i=1;i<4;i++){const q=P[i];G.tube(q,A(q,[-.4,0,1.1]),.5,.1,dk,{dz:-1.4,lw:.35});}}
    // neck and head: a slow sway, then shooting forward to snap with the jaw open
    const st=Math.max(slam,R*.6),hc=[bx+hl+2.6+st*4.5,Math.sin(now*.9)*.6,z+1.6+Math.sin(now*1.8)*.2-st*.4],hr=B.hr||2.6;
    G.tube([bx+hl*.6,0,z+1.4],A(hc,[-hr*.6,0,-.2]),2.1,1.8,skin,{dz:.1,lw:.7});
    r3Ell(G,hc,hr*1.25,hr,hr*.85,skin,{N:12,dz:.3});
    {const jaw=slam>.05||R>.3?.5+Math.max(slam,R)*.6:Math.max(0,Math.sin(now*.8))*.12,j0=A(hc,[hr*.3,0,-hr*.45]);
      G.tube(j0,A(j0,[hr*1.05,0,-jaw*hr*.9]),hr*.55,hr*.25,dk,{dz:.35,lw:.5});
      if(jaw>.25)G.on(A(hc,[hr*1.1,0,-hr*.55]),[1,0,0],o=>{c.fillStyle='#8a3a3a';c.beginPath();c.ellipse(o.x,o.y,.7*G.Z,jaw*1.1*G.Z,0,0,7);c.fill();},.38);
      const b0=A(hc,[hr*1.0,0,hr*.05]);G.tube(b0,A(b0,[hr*.55,0,-hr*.25]),hr*.42,hr*.18,L.beak||'#3a3a2a',{dz:.5,lw:.5});G.tube(A(b0,[hr*.5,0,-hr*.2]),A(b0,[hr*.7,0,-hr*.6]),hr*.2,.08,L.beak||'#3a3a2a',{dz:.55,lw:.45});}
    for(const b of [-1,1])G.on(A(hc,[hr*.55,b*hr*.62,hr*.35]),[.5,b,.3],(o,v)=>{const e=.55*G.Z;c.fillStyle=B.eye||'#e0c030';c.beginPath();c.ellipse(o.x,o.y,e*Math.max(.45,v),e,0,0,7);c.fill();c.fillStyle='#14100a';c.fillRect(o.x-e*.85*Math.max(.45,v),o.y-e*.14,e*1.7*Math.max(.45,v),e*.28);},.6);
    // the shell: a pale rim, then the dome with plates (a ridge of knobs along the keel)
    r3Ell(G,[bx,0,z+1.7],hl*1.06,SR*1.06,1.3,L.rim||'#c8b888',{N:16,dz:.2,lit:-.2});
    r3Ell(G,[bx,0,z+1.8],hl,SR,SH,L.shell||'#4a7a5a',{N:16,n:7,noBottom:true,dz:.3,lit:-.35,col:(i,j)=>i===1?L.shell3||'#3a6448':i>=2&&i<=5&&(j+(i%2))%2===0?L.shell2||'#5a8a64':null});
    for(const k of [-1,0,1]){const kx=bx+k*hl*.42,kz=z+1.8+SH*Math.sqrt(Math.max(0,1-(k*.42)*(k*.42)));G.ball([kx,0,kz+.2],1.15,L.knob||'#5a8a64',{dz:.4,lw:.5});}
    // reeds and a cattail growing from the shell, swaying
    if(B.reeds)for(let k=0;k<B.reeds;k++){const ax=bx+(k-(B.reeds-1)/2)*hl*.38,ay=((k*.618)%1-.5)*SR*.7,base=[ax,ay,z+1.8+SH*.85],hgt=10+(k%3)*2.5,sw=Math.sin(now*1.3+k*1.7)*1.4+(mv?Math.sin(sc)*.8:0),tip=[ax+sw,ay+sw*.3,base[2]+hgt];
      G.tube(base,tip,.8,.35,k%2?L.reed||'#a8b060':L.reed2||'#c8c880',{dz:.5,lw:.4});
      if(k===Math.floor(B.reeds/2)){const ct=A(tip,[sw*.1,0,-2.2]);G.tube(A(ct,[0,0,-2]),A(ct,[0,0,2]),1.3,1.3,L.cattail||'#7a4a24',{dz:.6,lw:.45});G.tube(A(ct,[0,0,1.6]),A(ct,[sw*.05,0,3.4]),.2,.1,L.reed||'#a8b060',{dz:.6,ol:false});}}}
  else if(K==='griffin'){const sc=ph*1.5,act=(mv||R>.1||slam>.1)?1:.5,t=now*(slam>.1||R>.2?7:2.2)+B.len,lunge=slam*2.6-R*.8, // (v2.3.623) a griffin: a lion's hind half, a white-feathered eagle's chest, head and taloned forelegs, big raised feathered wings, a tufted lion's tail
      bl=B.bl||7,br=B.br||3.3,LH=B.lh||7,bob=mv?Math.abs(Math.sin(sc))*.45:Math.sin(now*1.5)*.15,z=LH+br*.55+bob,bx=lunge,A=(a,b)=>g3Add(a,b),M=(a,s)=>g3Mul(a,s),lerp=(a,b,k)=>A(a,M(g3Sub(b,a),k)),
      body=L.body||'#c8a060',dk=L.dark||'#8a6a3a',ch=L.chest||'#f4f0e8',ch2=L.chest2||'#dcd6c8',talon=L.talon||'#2a1a08',scale=L.leg||'#f0b83a';
    // the wings: raised high behind the shoulders, a tan covert panel and long dark-tipped flight feathers; spread and beating when it attacks
    const atk=Math.max(slam,R),th=.92-atk*.5+Math.sin(t)*(.12+atk*.35),th2=th+.42+Math.sin(t-.7)*(.08+atk*.25),ws=B.ws||20;
    for(const b of [-1,1]){const dz=G.vis([0,b,0])>0?.25:-1.8,S=[bx+1.6,b*br*.7,z+br*.65],d1=g3Nrm([-.55,b*Math.cos(th)*.8,Math.sin(th)]),E=A(S,M(d1,ws*.4)),
        d2=g3Nrm([-1.05,b*Math.cos(th2)*.6,Math.sin(th2)]),T=A(E,M(d2,ws*.55)),H=[bx-4.6,b*br*.55,z+br*.7],back=g3Nrm([-.8,b*.55,-.45]);
      // a fan of feathers rooted along the leading edge (shoulder, elbow, tip), all lying back in the wing's plane: long dark flight feathers, then two rows of shorter coverts on top
      const lead=g3Nrm(g3Sub(T,S)),tr0=[-1,b*.35,-.45],dt=tr0[0]*lead[0]+tr0[1]*lead[1]+tr0[2]*lead[2],tr=g3Nrm(g3Sub(tr0,M(lead,dt))),edge=u=>u<.45?lerp(S,E,u/.45):lerp(E,T,(u-.45)/.55);
      {const tips=[];for(let k=0;k<=6;k++){const u=.1+k/6*.9,d=g3Nrm(A(tr,M(lead,u*u*1.1)));tips.push(A(edge(u),M(d,ws*(.26+u*.2)*.82)));}
        r3Poly(G,[S,lerp(S,E,.5),E,lerp(E,T,.5),T,...tips.reverse(),H],L.wingIn||dk,{dz:dz-.55,lw:.5,lit:-.25});}
      for(let k=0;k<14;k++){const u=.1+k/13*.9,d=g3Nrm(A(tr,M(lead,u*u*1.1))),fl=ws*(.26+u*.2);r3Petal(G,edge(u),d,lead,fl,2.6,k%2?dk:(L.feather||'#6a4a22'),{dz:dz-.1,lw:.45,lit:-.2});}
      for(let k=0;k<11;k++){const u=.08+k/10*.8,d=g3Nrm(A(tr,M(lead,u*u*.8))),fl=ws*(.17+u*.08);r3Petal(G,edge(u),d,lead,fl,2.8,k%2?(L.wing2||'#b08a50'):(L.wing||body),{dz:dz-.05,lw:.45,lit:-.15});}
      for(let k=0;k<7;k++){const u=.06+k/6*.62,d=g3Nrm(A(tr,M(lead,u*.5))),fl=ws*.12;r3Petal(G,edge(u),d,lead,fl,3,k%2?(L.wing3||'#d8b878'):(L.wing||body),{dz:dz-.02,lw:.4,lit:-.1});}
      G.tube(S,E,1.1,.75,L.wing||body,{dz:dz+.02,lw:.5});G.tube(E,lerp(E,T,.4),.75,.35,L.wing||body,{dz:dz+.02,lw:.45});}
    // the legs: diagonal pairs stepping together; lion's hind legs with a hock, eagle's forelegs with scaly shins and talons
    for(const [fx,b,p0] of [[-5.4,1,0],[-5.4,-1,Math.PI],[4.2,1,Math.PI],[4.2,-1,0]]){const f=sc+p0,sw=mv?Math.sin(f)*2.4:0,lf=mv?Math.max(0,Math.cos(f))*1.3:0,dz=G.vis([0,b,0])>0?-.3:-2.4;
      if(fx<0){const hip=[bx+fx,b*br*.6,z],kn=[bx+fx+1.4+sw*.4,b*br*.72,z*.55],hk=[bx+fx-1.1+sw*.7,b*br*.75,2.6+lf],pw=[bx+fx-.4+sw,b*br*.78,.8+lf];
r3Ell(G,[hip[0]+.6,hip[1]*1.05,hip[2]-.6],3,1.4,3,body,{N:12,dz:dz+.08,lit:-.1});G.tube(hip,hk,2.2,1.2,body,{dz,lw:.55});G.tube(hk,pw,1.2,1,body,{dz:dz+.05,lw:.5});
        r3Ell(G,A(pw,[.6,0,-.1]),1.6,1.2,.8,L.paw||'#b08a50',{N:8,dz:dz+.15});}
      else{const near=G.vis([0,b,0])>0,claw=near?atk:0,sh=[bx+fx,b*br*.55,z-.6],kn=[bx+fx+.4+sw*.4+claw*2.5,b*br*.72,z*.42+claw*2.5],ft=[bx+fx+.8+sw+claw*4.5,b*br*.78,.6+lf+claw*3.5];
        G.tube(sh,kn,2.4,1.5,ch,{dz,lw:.55});G.tube(kn,ft,.75,.6,scale,{dz:dz+.08,lw:.5});
        for(const k of [-1,0,1])G.tube(ft,A(ft,[1.5,k*.75,-.3-claw*.3]),.45,.12,talon,{dz:dz+.12,lw:.35});G.tube(ft,A(ft,[-1,0,-.35]),.4,.12,talon,{dz:dz+.12,lw:.35});}}
    // the lion's tail: hanging down, then curling up to a dark tuft
    {const P=[];for(let i=0;i<=8;i++){const u=i/8;P.push([bx-bl-.2-u*7,Math.sin(now*1.6-u*2.4)*u*2.2,z+.4-u*5.2+u*u*3.4+Math.sin(now*1.2-u*2)*u*.7]);}
      r3Chain(G,P,.75,.5,body,{dz:-.5});G.ball(P[8],1.35,L.tuft||'#5a3a1a',{dz:-.4,lw:.45});G.ball(A(P[8],[-.8,0,.6]),.9,L.tuft||'#5a3a1a',{dz:-.38,lw:.4});}
    // the body: the lion's hind half, then the white feathered chest, with a fringe of brown feathers where they meet
    r3Ell(G,[bx-3,0,z],6.2,br,br*.92,body,{N:18,n:7,col:(i)=>i<=1?(L.belly||'#e8d0a0'):null});
    for(const b of [-1,1])for(let k=0;k<4;k++){const dz=G.vis([0,b,0])>0?.08:-.3;r3Petal(G,[bx+.6-k*.15,b*br*.92,z+1.6-k*1.15],g3Nrm([-1,b*.2,-.35]),[0,0,1],3.2,1.2,k%2?dk:(L.wing2||'#b08a50'),{dz,lw:.45,lit:-.15});}
    r3Ell(G,[bx+2.8,0,z+.9],4.3,br*1.06,br*1.2,ch,{N:14,dz:.1,col:(i,j)=>i>=1&&i<=4&&(i+j)%3===0?ch2:null});
    for(const b of [-1,1])for(const [dx,dz2] of [[1.6,1.8],[3.2,2],[2.4,.6],[4,.8],[1.6,-.6],[3.2,-.5],[2.4,-1.7]]){const q=[bx+2.8+dx-1.6,b*br*1.0*Math.sqrt(Math.max(.15,1-((dx-1.6)/4.3)**2-(dz2/(br*1.2))**2)),z+.9+dz2];
      G.on(q,[.25,b,0],(o,v)=>{if(v<.25)return;const r=.75*G.Z;c.strokeStyle=L.chestLine||'rgba(150,140,120,.8)';c.lineWidth=.5*G.Z;c.beginPath();c.arc(o.x,o.y-r*.4,r,.35,Math.PI-.35);c.stroke();},.15);}
    // the neck and the eagle's head: a hooked yellow beak, a fierce yellow eye under a dark brow, grey feather tufts behind
    const nod=Math.sin(now*1.3)*.25,hc=[bx+bl+.6+slam*2.2+R*.6,0,z+6.6-slam*2.6+nod],hr=B.hr||2.3;
    r3Chain(G,[[bx+4.2,0,z+1.6],[bx+5.4,0,z+3.6],[hc[0]-1.6,0,hc[2]-1.4],[hc[0]-.6,0,hc[2]-.3]],2.6,2,ch,{dz:.2});
    r3Ell(G,hc,hr*1.15,hr*.92,hr*.95,ch,{N:12,dz:.3});
    for(const b of [-1,1])r3Petal(G,A(hc,[-hr*.5,b*hr*.6,hr*.35]),g3Nrm([-1,b*.35,.2]),[0,0,1],2.6,1,L.tufts||'#b8b8b8',{dz:.28,lw:.4});
    {const b0=A(hc,[hr*.85,0,-hr*.05]),open=atk>.3?atk*.6:0;r3Ell(G,A(b0,[.6,0,.1]),1.6,1.1,1,scale,{N:8,dz:.4});
      G.tube(A(b0,[.6,0,.2]),A(b0,[2.2,0,-.1]),.8,.45,scale,{dz:.42,lw:.45});G.tube(A(b0,[2.2,0,-.1]),A(b0,[2.5,0,-1.1]),.42,.12,scale,{dz:.44,lw:.4});
      G.tube(A(b0,[.6,0,-.5-open]),A(b0,[1.8,0,-.8-open]),.5,.25,L.beak2||'#d89a28',{dz:.41,lw:.4});}
    for(const b of [-1,1])G.on(A(hc,[hr*.55,b*hr*.66,hr*.25]),[.55,b,.2],(o,v)=>{const e=.5*G.Z,w=Math.max(.45,v);c.fillStyle=L.eye||'#f8c040';c.beginPath();c.ellipse(o.x,o.y,e*w,e,0,0,7);c.fill();c.fillStyle='#120a04';c.beginPath();c.arc(o.x,o.y,e*.45,0,7);c.fill();
      c.strokeStyle=L.brow||'#3a2a1a';c.lineWidth=.8*G.Z;c.beginPath();c.moveTo(o.x-e*1.3*w,o.y-e*1.25);c.lineTo(o.x+e*1.2*w,o.y-e*.75);c.stroke();},.6);}
  else if(K==='slug'){const sl=B.sl||9,sr=B.sr||4.6,sh=B.sh||4.2,wv=mv?Math.sin(ph*1.4):Math.sin(now*1.2)*.2,st=1+wv*.06,lunge=slam*3-R*.8,bx=lunge,A=(a,b)=>g3Add(a,b),
      heat=.7+.3*Math.sin(now*(G.angry?6:2)+B.len); // (v2.3.627) a lava slug: a low molten body glowing from inside, black crust plates on its back, eye stalks that sway, a trail of cooling lava
    // the lava trail behind it, cooling as it goes
    G.add(-8e3,()=>{c.save();for(let k=0;k<6;k++){const u=k/6,g=pt(bx-sl*.9-u*14,Math.sin(u*4+now*.5)*.8,0);c.globalAlpha=B3.ga*(1-u)*.55;c.fillStyle=B.leech?'rgba(220,235,200,.8)':k<2?(L.trail||'#ffb030'):k<4?'#e0601a':'#6a2a10';c.beginPath();c.ellipse(g.x,g.y,(3.4-u*1.6)*G.Z,(1.5-u*.6)*G.Z,0,0,7);c.fill();}c.restore();});
    // a warm glow on the ground
    if(!B.leech)G.add(-7e3,()=>{const g=pt(bx,0,0),r=sl*1.4*G.Z,gr=c.createRadialGradient(g.x,g.y,0,g.x,g.y,r);gr.addColorStop(0,`rgba(255,150,40,${.28*heat})`);gr.addColorStop(1,'rgba(255,150,40,0)');c.save();c.fillStyle=gr;c.beginPath();c.ellipse(g.x,g.y,r,r*.5,0,0,7);c.fill();c.restore();});
    // the skirt (foot) and the body
    r3Ell(G,[bx,0,.5],sl*1.08*st,sr*1.1,.7,L.foot||'#f08a2a',{N:16,dz:-.1,lit:-.1});
    r3Ell(G,[bx,0,.8],sl*st,sr,sh,L.body||'#ffc040',{N:16,n:7,noBottom:true,lit:-.1,col:(i,j)=>i<=1?(L.belly||'#ffd870'):i===2&&j%2?(L.alt||'#ffb030'):null});
    // black crust plates over the back, cracking apart a little as it moves
    if(!B.leech)for(let i=0;i<7;i++)for(let j=-2;j<=2;j++){const u=(i-3)/3.4+(j%2?.07:0),v=j/2.5;if(u*u+v*v>1.05)continue;const e=Math.sqrt(Math.max(0,1-u*u*.85-v*v*.85)),x=bx+u*sl*.78*st,y=v*sr*.82,z=.8+sh*e*.98+.1;
      const n=g3Nrm([u*.6,v*1.1,1]);G.on([x,y,z],n,(o,vv)=>{if(vv<.05)return;const r=(1.35+((i*7+j*3)%3)*.15)*G.Z,sq=.55+vv*.45;c.fillStyle=L.crust||'#2a1e1c';c.strokeStyle=`rgba(255,${150+heat*60|0},60,${.55+heat*.4})`;c.lineWidth=.5*G.Z;c.beginPath();
        for(let k=0;k<6;k++){const a=k/6*6.283+.3;c.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r*sq);}c.closePath();c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(o.x-r*.3,o.y-r*.3*sq,r*.35,0,7);c.fill();},.3);}
    // bubbles of lava rising from the back and popping
    if(!B.leech)for(let k=0;k<3;k++){const u=(now*.5+k/3+B.len*.1)%1,x=bx+(k-1)*sl*.4,z=.8+sh*.9+u*3;if(u<.85)G.ball([x,(k-1)*.6,z],.4+u*.5,L.bubble||'#ffb030',{dz:.4,lw:.35});}
    // the head: two eye stalks that sway, two short feelers below
    if(B.leech){// segment rings and a pale stripe down each side, then the head rising to a round toothed sucker that pulses (and lunges when it bites)
      for(let i=1;i<8;i++){const u=-1+i/4,x=bx+u*sl*st*.95,e=Math.sqrt(Math.max(0,1-u*u));if(e<.2)continue;const ring=[];for(let k=0;k<=12;k++){const a=k/12*Math.PI;ring.push([x,-Math.cos(a)*sr*e*1.01,.8+Math.sin(a)*sh*e*1.01]);}
        for(let k=0;k<12;k++){const m=[(ring[k][0]+ring[k+1][0])/2,(ring[k][1]+ring[k+1][1])/2,(ring[k][2]+ring[k+1][2])/2],n=g3Nrm([0,m[1],m[2]-.8]);if(G.vis(n)<0)continue;G.tube(ring[k],ring[k+1],.18,.18,L.ring||'#2a0a10',{dz:.05,ol:false});}}
      for(const b of [-1,1]){const P=[];for(let i=0;i<=10;i++){const u=-.95+i/10*1.9,e=Math.sqrt(Math.max(0,1-u*u));P.push([bx+u*sl*st*.95,b*sr*e*.72,.8+sh*e*.72]);}for(let i=0;i<10;i++){if(G.vis([0,b,.7])<0)break;G.tube(P[i],P[i+1],.35,.35,L.stripe||'#a8b060',{dz:.08,ol:false});}}
      const bite=Math.max(slam,R*.5),neck=[bx+sl*.7*st,0,2.2],hd=[bx+sl*1.0*st+1.6+bite*2.5,0,4.4+bite*1.2+Math.sin(now*1.6)*.3];
      G.tube(neck,hd,sr*1.5,sr*1.05,L.body,{dz:.15,lw:.55});r3Ell(G,hd,sr*.5,sr*.62,sr*.62,L.body,{N:10,dz:.2});const pr=1+.12*Math.sin(now*4);
      G.on(g3Add(hd,[sr*.42,0,0]),[1,0,.3],(o,v)=>{const r=1.6*G.Z*pr;c.fillStyle=L.mouth||'#c8203a';c.beginPath();c.ellipse(o.x,o.y,r*Math.max(.35,v),r,0,0,7);c.fill();c.strokeStyle='#3a0812';c.lineWidth=.5*G.Z;c.stroke();
        c.fillStyle='#fff6e0';for(let k=0;k<8;k++){const a=k/8*6.283;c.beginPath();c.arc(o.x+Math.cos(a)*r*.7*Math.max(.35,v),o.y+Math.sin(a)*r*.7,.25*G.Z,0,7);c.fill();}c.fillStyle='#4a0610';c.beginPath();c.arc(o.x,o.y,r*.35*Math.max(.35,v),0,7);c.fill();},.4);
      // a wet shine on the back
      for(const u of [-.4,.2])G.on([bx+u*sl,-.6,.8+sh*.95],[0,-.2,1],o=>{c.save();c.globalAlpha=B3.ga*.45;c.fillStyle='#fff';c.beginPath();c.ellipse(o.x,o.y,1.6*G.Z,.6*G.Z,-.2,0,7);c.fill();c.restore();},.3);}
    else{const hx=bx+sl*.92*st,hz=1.8+slam*.6;r3Ell(G,[hx,0,hz],2.3,2.2,1.9,L.body||'#ffc040',{N:12,dz:.2,lit:-.1});
    for(const b of [-1,1]){const sw=Math.sin(now*2.2+b*1.3)*.6+R*b*.4,tip=[hx+2.2+sw*.4,b*1.5,hz+6.8+(G.angry?.4:0)-slam*.8];G.tube([hx+.6,b*.9,hz+1.2],tip,.75,.5,L.stalk||'#f07a2a',{dz:.3,lw:.45});
      G.ball(tip,.85,L.eyeball||'#ffe8a0',{dz:.35,lw:.4});G.on(g3Add(tip,[.55,0,0]),[1,0,0],o=>{c.fillStyle='#1a0e08';c.beginPath();c.arc(o.x,o.y,.42*G.Z,0,7);c.fill();},.4);
      G.tube([hx+1.6,b*1,hz-.6],[hx+3,b*1.6,hz-1.2],.45,.2,L.stalk||'#f07a2a',{dz:.25,lw:.4});}}}
  else if(K==='mussel'){const H=B.h||11,W=B.w||3.6,D=B.d||2.6,hop=mv?Math.abs(Math.sin(ph*1.3))*1.4:0,lean=mv?Math.sin(ph*1.3)*.08:0,gape=.25+Math.max(slam,R*.6)*1.1+Math.max(0,Math.sin(now*.9+B.len))*.15,
      z0=1+hop,bx=slam*2-R*.5,A=(a,b)=>g3Add(a,b); // (v2.3.629) a bog mussel: two long dark shells standing upright on an orange foot, opening to breathe (wide when it snaps), eye stalks peeking out, bubbles
    // the foot it hops on
    r3Ell(G,[bx,0,.5+hop*.3],W*.9,D*1.3,.7,L.foot||'#e07a3a',{N:12,dz:-.2,lit:-.1});
    // the soft inside showing between the shells
    r3Ell(G,[bx,0,z0+H*.45],W*.75,D*.6,H*.42,L.flesh||'#f0a070',{N:10,dz:-.05});
    // the two shells, hinged at the bottom, each a long half-egg with growth ridges
    for(const b of [-1,1]){const tilt=b*gape*.35+lean,cy=b*(D*.55+gape*1.2),dz=G.vis([0,b,0])>0?.1:-.6;
      const cen=[bx+Math.sin(lean)*H*.5,cy,z0+H*.58];G.tube([bx,cy*.6,z0+.2],[cen[0],cy,cen[2]-H*.2],W*.25,W*.95,L.shell||'#28304e',{dz:dz-.01,lw:.5});r3Ell(G,cen,W,D*.75,H*.44,L.shell||'#28304e',{N:14,n:8,dz,lit:-.2,col:(i,j)=>i%2&&j%3===0?(L.shell2||'#323c60'):null});
      G.on([cen[0],cy+b*D*.72,cen[2]],[0,b,0],(o,v)=>{if(v<.15)return;c.save();c.strokeStyle=L.ridge||'#6a7aa8';c.lineWidth=.45*G.Z;const hw=W*G.Z*.8*Math.max(.3,v),hh=H*.4*G.Z;
        for(let k=0;k<4;k++){const f=.35+k*.2;c.beginPath();c.ellipse(o.x,o.y+hh*(1-f)*.9,hw*f,hh*f,0,Math.PI*1.08,Math.PI*1.92);c.stroke();}
        c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(o.x-hw*.35,o.y-hh*.45,hw*.22,hh*.28,-.3,0,7);c.fill();c.restore();},.1);}
    // eye stalks out of the top, swaying, and bubbles drifting up
    for(const b of [-1,1]){const sw=Math.sin(now*1.8+b)*.6,base=[bx+.4,b*.6,z0+H*.9],tip=[bx+1.2+sw*.3,b*1.8,z0+H+2.8+gape*.6];G.tube(base,tip,.5,.35,L.stalk||'#d06a3a',{dz:.3,lw:.4});
      G.ball(tip,.9,'#f4f8f0',{dz:.35,lw:.4});G.on(g3Add(tip,[.6,0,0]),[1,0,0],o=>{c.fillStyle=L.eye||'#3a8a4a';c.beginPath();c.arc(o.x,o.y,.5*G.Z,0,7);c.fill();c.fillStyle='#0a1a0a';c.beginPath();c.arc(o.x,o.y,.25*G.Z,0,7);c.fill();},.4);}
    G.on([bx,0,z0+H],[0,0,1],o=>{for(let k=0;k<3;k++){const u=(now*.45+k/3+B.len*.1)%1;c.strokeStyle=`rgba(230,245,255,${.8*(1-u)})`;c.lineWidth=.35*G.Z;c.beginPath();c.arc(o.x+(k-1)*3*G.Z+Math.sin(u*6+k)*G.Z,o.y-u*12*G.Z,(.5+u*.6)*G.Z,0,7);c.stroke();}},.2);}
  else if(K==='eel'){const n=10,Hh=B.h||16,r0=B.r||1.9,str=Math.max(slam,R*.6),A=(a,b)=>g3Add(a,b); // (v2.3.630) a grotto eel: rising out of a dark pool in an S-curve that sways, glowing spots down its side, a fin along its back, a toothy red mouth that lunges
    // the pool with ripples
    G.add(-8e3,()=>{const g=pt(0,0,0);c.save();c.fillStyle=L.pool||'#1e3a44';c.beginPath();c.ellipse(g.x,g.y,6.5*G.Z,3*G.Z,0,0,7);c.fill();c.strokeStyle='rgba(160,220,240,.5)';c.lineWidth=.4*G.Z;
      for(let k=0;k<2;k++){const u=(now*.5+k/2)%1;c.globalAlpha=B3.ga*(1-u);c.beginPath();c.ellipse(g.x,g.y,(2+u*4.5)*G.Z,(1+u*2)*G.Z,0,0,7);c.stroke();}c.restore();});
    const P=[];for(let i=0;i<=n;i++){const u=i/n,sw=Math.sin(now*1.6-u*2.6+B.len)*(1.2+u*1.6)+(mv?Math.sin(ph*1.3-u*3)*u*1.2:0);
      P.push([Math.sin(u*Math.PI*1.1)*-2.6*(1-u*.4)+u*u*(2.2+str*5),sw*.7,u*Hh*(1-str*.18)]);}
    r3Chain(G,P,r0*2.4,r0*1.7,L.body||'#1e4a6a',{dz:0,col:L.belly});
    // a fin running up its back
    {const F=[];for(let i=2;i<n;i++)F.push(A(P[i],[-r0*.8,0,0]));for(let i=n-1;i>=2;i--)F.push(A(P[i],[-r0*.8-1.3-Math.sin(i+now*3)*.25,0,.3]));r3Poly(G,F,L.fin||'#3a8ab0',{dz:-.05,alpha:.85,lw:.35,lit:0,smooth:true});}
    // glowing spots down both sides
    for(let i=1;i<n;i++)for(const b of [-1,1]){const q=P[i];G.on(A(q,[.2,b*r0*1.25,0]),[0,b,0],(o,v)=>{if(v<.1)return;const g=.6+.4*Math.sin(now*3+i*.8);c.fillStyle=`rgba(150,230,255,${.25*g})`;c.beginPath();c.arc(o.x,o.y,1*G.Z,0,7);c.fill();c.fillStyle=L.spot||'#c8f4ff';c.beginPath();c.arc(o.x,o.y,.38*G.Z,0,7);c.fill();},.2);}
    // the head: a blunt snout, yellow eyes, a red mouth opening to bite
    const h=P[n],hd=A(h,[1.6,0,-.2]),gape=.2+str*.9;r3Ell(G,hd,3,r0*.82,r0*.72,L.body||'#1e4a6a',{N:12,dz:.2});
    G.on(A(hd,[2.9,0,-.3]),[1,0,0],(o,v)=>{c.fillStyle='#c8203a';c.beginPath();c.ellipse(o.x,o.y,.9*G.Z*Math.max(.4,v),gape*1.4*G.Z,0,0,7);c.fill();if(gape>.4){c.fillStyle='#fff';for(const k of [-1,0,1]){c.beginPath();c.moveTo(o.x+k*.4*G.Z,o.y-gape*1.3*G.Z);c.lineTo(o.x+k*.4*G.Z+.15*G.Z,o.y-gape*.7*G.Z);c.lineTo(o.x+k*.4*G.Z+.3*G.Z,o.y-gape*1.3*G.Z);c.fill();}}},.35);
    for(const b of [-1,1])G.on(A(hd,[1,b*r0*.6,.55]),[.4,b,.3],(o,v)=>{if(v<.05)return;c.fillStyle=L.eye||'#f0d040';c.beginPath();c.arc(o.x,o.y,.5*G.Z,0,7);c.fill();c.fillStyle='#0a0a0a';c.beginPath();c.arc(o.x,o.y,.24*G.Z,0,7);c.fill();},.4);}
  else if(K==='clam'){const W=B.w||6,D=W*.82,hop=mv?Math.abs(Math.sin(ph*1.2))*1.4:0,gap=.35+Math.max(slam,R*.7)*1.6+Math.max(0,Math.sin(now*1.1+B.len))*.25,A=(a,b)=>g3Add(a,b),
      bx=slam*1.5-R*.5,z0=hop; // (v2.3.631) a pearl clam: two domed pastel shells with fan ridges, lifting open to breathe (wide when it snaps), a pink scalloped lip and a pearl inside, a sprig of weed on top
    const lo=[bx,0,z0+1.5],up=[bx-W*.32-gap*.35,0,z0+2.2+gap*1.6],ALo=1.5,AUp=2.1;
    r3Ell(G,lo,W,D,ALo,L.shell2||'#d8eeea',{N:14,n:6,lit:-.3});
    // the pink inside with a ring of little white teeth, and the pearl
    r3Ell(G,[bx+.3,0,z0+1.8+gap*.6],W*.86,D*.84,.35+gap*.7,L.inside||'#d8508a',{N:14,n:5,dz:.05,lit:0});
    for(let k=0;k<12;k++){const a=k/12*6.283;G.ball([bx+.3+Math.cos(a)*W*.8,Math.sin(a)*D*.78,z0+1.9+gap*.35],.42,L.tooth||'#fff0f4',{dz:.08,lw:.3});}
    G.ball([bx+W*.25,0,z0+2.2+gap*.8],1.2,L.pearl||'#fbf6ff',{dz:.1,lw:.4});
    // the lid, with fan ridges running from the hinge at the back, and a few barnacles
    r3Ell(G,up,W,D,AUp,L.shell||'#e8dcf2',{N:14,n:6,dz:1.5,lit:-.18});
    const surf=(x,y)=>{const e=1-((x-up[0])/W)**2-(y/D)**2;return [x,y,up[2]+AUp*Math.sqrt(Math.max(0,e))+.05];};
    for(let k=0;k<9;k++){const a=-1.25+k/8*2.5,hx=up[0]-W*.92;let prev=null;for(let f=0;f<=1.001;f+=.2){const x=hx+(Math.cos(a)*W*1.85)*f*.98,y=Math.sin(a)*D*1.05*f,q=surf(x,y);if(prev&&G.vis(g3Nrm([x-up[0],y,(q[2]-up[2])*2]))>-.1)G.tube(prev,q,.16,.16,L.rib||'#b8a8d0',{dz:1.6,ol:false});prev=q;}}
    for(const [x,y] of [[-.2,.3],[.1,-.35],[.35,.1]]){const q=surf(up[0]+x*W,y*D);G.ball(q,.42,L.dot||'#bcb4cc',{dz:1.7,lw:.3});}
    {const b0=surf(up[0]-W*.1,D*.1),sw=Math.sin(now*1.5)*.5;G.tube(b0,A(b0,[sw,.3,2.6]),.3,.12,L.weed||'#3a8a5a',{dz:1.8,lw:.3});G.tube(A(b0,[0,0,1]),A(b0,[1+sw,-.6,2]),.22,.1,L.weed||'#3a8a5a',{dz:1.8,lw:.3});}}
  else if(K==='chest'){const W=B.w||4.2,Dw=B.d||6,Hh=B.h||5,step=ph*1.6,hop=mv?Math.abs(Math.sin(step))*.8:0,lz=2.3+hop,top=lz+Hh,bx=slam*2.2-R*.6,
      ang=.16+Math.max(slam,R*.8)*.7+Math.max(0,Math.sin(now*1.3+B.len))*.1,A=(a,b)=>g3Add(a,b); // (v2.3.633) a relic mimic: a wooden treasure chest on stubby legs, the lid snapping open on its hinge, rows of teeth, a long purple tongue, an eye in the lock
    const face=(P,n,col,o)=>{if(G.vis(n)<=0)return;r3Poly(G,P,col,{lw:.55,lit:-.2,...(o||{})});};
    // stubby legs, walking
    for(const [fx,b,p0] of [[W*.6,1,0],[W*.6,-1,Math.PI],[-W*.6,1,Math.PI],[-W*.6,-1,0]]){const f=step+p0,sw=mv?Math.sin(f)*1:0,lf=mv?Math.max(0,Math.cos(f))*.6:0;G.tube([bx+fx,b*Dw*.7,lz+.3],[bx+fx+sw,b*Dw*.75,.5+lf],1,.8,L.leg||'#3a2418',{dz:G.vis([0,b,0])>0?-.3:-2,lw:.45});}
    // the box: sides, front, back, then the dark inside where the lid lifts
    const c8=(x,y,z)=>[bx+x,y,z];
    face([c8(W,-Dw,lz),c8(W,Dw,lz),c8(W,Dw,top),c8(W,-Dw,top)],[1,0,0],L.wood||'#8a5a2a',{dz:.1});
    face([c8(-W,Dw,lz),c8(-W,-Dw,lz),c8(-W,-Dw,top),c8(-W,Dw,top)],[-1,0,0],L.wood2||'#6a4220');
    for(const b of [-1,1])face([c8(-W,b*Dw,lz),c8(W,b*Dw,lz),c8(W,b*Dw,top),c8(-W,b*Dw,top)],[0,b,0],L.wood2||'#7a4e24',{dz:.05});
    face([c8(-W,-Dw,top),c8(W,-Dw,top),c8(W,Dw,top),c8(-W,Dw,top)],[0,0,1],L.inside||'#3a0e14',{dz:.12,lit:0});
    // plank lines and iron bands on the front and sides
    for(const z of [lz+Hh*.33,lz+Hh*.66])G.on(c8(W,0,z),[1,0,0],o=>{},0),G.tube(c8(W+.02,-Dw,z),c8(W+.02,Dw,z),.12,.12,'rgba(60,30,10,.7)',{dz:.15,ol:false});
    for(const yb of [-.6,.6]){G.tube(c8(W+.05,yb*Dw,lz),c8(W+.05,yb*Dw,top),.45,.45,L.band||'#5a5a62',{dz:.2,lw:.35});for(const b of [-1,1])if(G.vis([0,b,0])>0)G.tube(c8(-W,b*Dw+b*.05,lz+Hh*.15),c8(W,b*Dw+b*.05,lz+Hh*.15),.45,.45,L.band||'#5a5a62',{dz:.2,lw:.35});}
    // lower teeth along the front rim
    for(let k=0;k<7;k++){const y=-Dw*.85+k*Dw*.283;G.on(c8(W-.3,y,top+.05),[1,0,.6],(o,v)=>{if(v<0)return;c.fillStyle=L.tooth||'#fff8e8';c.strokeStyle='#2a1a10';c.lineWidth=.35*G.Z;c.beginPath();c.moveTo(o.x-.6*G.Z,o.y);c.lineTo(o.x,o.y-1.3*G.Z);c.lineTo(o.x+.6*G.Z,o.y);c.closePath();c.fill();c.stroke();},.3);}
    // the tongue, lolling out and waving
    {const P=[];for(let i=0;i<=6;i++){const u=i/6;P.push(c8(W*.2+u*(W*1.3+2+slam*3),Math.sin(now*3+u*3)*u*1.2,top+.3+Math.sin(u*Math.PI)*1.4-u*u*(3.5-slam*2)));}r3Chain(G,P,1.3,.8,L.tongue||'#a83a9a',{dz:.35});}
    // the lid: a curved top hinged at the back edge, rotated open
    const hx=-W,hz=top,rot=(x,z)=>{const dx=x-hx,dz=z-hz;return [hx+dx*Math.cos(ang)-dz*Math.sin(ang),hz+dx*Math.sin(ang)+dz*Math.cos(ang)];},prof=[];
    for(let i=0;i<=6;i++){const t=i/6*Math.PI,x=Math.cos(t)*W,z=top+Math.sin(t)*Hh*.42;prof.push(rot(x,z));}
    for(let i=0;i<6;i++){const [x0,z0]=prof[i],[x1,z1]=prof[i+1],n=g3Nrm([(z1-z0)*-1,0,x1-x0].map((v,k)=>k===0?-(z1-z0):k===2?(x1-x0):0));
      r3Poly(G,[c8(x0,-Dw,z0),c8(x1,-Dw,z1),c8(x1,Dw,z1),c8(x0,Dw,z0)].map(q=>[q[0]-bx+bx,q[1],q[2]]),i%2?(L.wood||'#8a5a2a'):(L.wood3||'#9a6a34'),{dz:.5,lw:.5,lit:-.15});}
    for(const b of [-1,1])if(G.vis([0,b,0])>0)r3Poly(G,prof.map(([x,z])=>c8(x,b*Dw,z)),L.wood2||'#7a4e24',{dz:.55,lw:.5,lit:-.2});
    // bands over the lid, upper teeth on its front edge, and the lock with an eye
    for(const yb of [-.6,.6])for(let i=0;i<6;i++){const [x0,z0]=prof[i],[x1,z1]=prof[i+1];G.tube(c8(x0,yb*Dw,z0+.05),c8(x1,yb*Dw,z1+.05),.45,.45,L.band||'#5a5a62',{dz:.6,lw:.3});}
    const [fx,fz]=prof[0],[fx2,fz2]=rot(W,top-.1);for(let k=0;k<6;k++){const y=-Dw*.75+k*Dw*.3;G.on(c8(fx2,y,fz2),[1,0,-.3],(o,v)=>{c.fillStyle=L.tooth||'#fff8e8';c.strokeStyle='#2a1a10';c.lineWidth=.35*G.Z;c.beginPath();c.moveTo(o.x-.6*G.Z,o.y);c.lineTo(o.x,o.y+1.3*G.Z);c.lineTo(o.x+.6*G.Z,o.y);c.closePath();c.fill();c.stroke();},.62);}
    const lk=rot(W+.1,top+Hh*.15);G.on(c8(lk[0],0,lk[1]),[1,0,0],(o,v)=>{if(v<0)return;const z=G.Z;c.fillStyle=L.gold||'#e8b830';c.strokeStyle='#5a3a10';c.lineWidth=.5*z;c.beginPath();c.arc(o.x,o.y,1.7*z,0,7);c.fill();c.stroke();
      const blink=((now*.3+B.len)%3)<.12;c.fillStyle='#fffbe0';c.beginPath();c.ellipse(o.x,o.y,1*z*Math.max(.4,v),blink?.1*z:1.1*z,0,0,7);c.fill();if(!blink){c.fillStyle='#1a0a04';c.beginPath();c.ellipse(o.x,o.y,.3*z,.9*z,0,0,7);c.fill();}},.7);}
  else if(K==='walrus'){const bl=B.bl||8,br=B.br||6,bh=B.bh||5.6,sc=ph*1.2,hump=mv?Math.abs(Math.sin(sc))*.8:Math.sin(now*1.2)*.15,lunge=slam*3-R*.8,bx=lunge+(mv?Math.sin(sc)*.3:0),z=bh*.78+hump,A=(a,b)=>g3Add(a,b),
      skin=L.body||'#b87a5a'; // (v2.3.634) a tusk walrus: a great blubbery body humping along on front flippers, folds of skin, a whiskered muzzle, long ivory tusks that stab down when it attacks, tail flippers behind
    // tail flippers
    for(const b of [-1,1]){const t=[bx-bl*.92,b*1.2,.8],u=g3Nrm([-1,b*.6,0]),v=g3Nrm([b*.4,-1,0]);r3Petal(G,t,u,v,3.6,2,L.flip||'#8a5a42',{dz:-.6,lw:.5,lit:-.2});}
    // front flippers, planted and pushing
    for(const b of [-1,1]){const sw=mv?Math.sin(sc+(b>0?0:Math.PI))*1:0,sh=[bx+bl*.5,b*br*.8,z*.45],ft=[bx+bl*.6+sw,b*br*1.1,.5],dz=G.vis([0,b,0])>0?.2:-1.6;
      G.tube(sh,ft,2.4,1.8,skin,{dz,lw:.55});r3Petal(G,A(ft,[0,0,-.2]),g3Nrm([1,b*.5,0]),g3Nrm([-b*.5,1,0]),3,1.8,L.flip||'#8a5a42',{dz:dz+.05,lw:.45,lit:-.2});}
    // the body with a paler belly and folds of skin
    r3Ell(G,[bx,0,z],bl,br,bh,skin,{N:16,n:8,lit:-.15,col:(i)=>i<=1?(L.belly||'#c89070'):null});
    for(let k=0;k<4;k++){const x=bx-bl*.5+k*bl*.32,e=Math.sqrt(Math.max(0,1-((x-bx)/bl)**2)),ring=[];for(let q=0;q<=10;q++){const a=q/10*Math.PI;ring.push([x+Math.sin(a*2)*.2,-Math.cos(a)*br*e*1.01,z+Math.sin(a)*bh*e*1.01]);}
      for(let q=0;q<10;q++){const m=g3Mul(g3Add(ring[q],ring[q+1]),.5);if(G.vis(g3Nrm([0,m[1],m[2]-z]))<0)continue;G.tube(ring[q],ring[q+1],.16,.16,L.fold||'#8a5440',{dz:.05,ol:false});}}
    // the head, the whiskered muzzle, the tusks
    const nod=Math.sin(now*1.4)*.25,hc=[bx+bl*.92+slam*1.2,0,z+bh*.5+nod-slam*.8],hr=B.hr||3.4;r3Ell(G,hc,hr*1.05,hr,hr*.92,skin,{N:14,dz:.2,lit:-.12});
    const mz=A(hc,[hr*.85,0,-hr*.35]);for(const b of [-1,1]){r3Ell(G,A(mz,[0,b*hr*.42,0]),hr*.5,hr*.5,hr*.42,L.muzzle||'#e0b090',{N:10,dz:.3});
      G.on(A(mz,[hr*.45,b*hr*.45,0]),[1,b*.4,0],(o,v)=>{if(v<0)return;c.fillStyle='rgba(90,50,30,.75)';for(let k=0;k<6;k++){c.beginPath();c.arc(o.x+((k%3)-1)*.6*G.Z*b,o.y+(Math.floor(k/3)-.5)*.6*G.Z,.16*G.Z,0,7);c.fill();}
        c.strokeStyle='rgba(250,240,220,.85)';c.lineWidth=.22*G.Z;for(const d of [-.4,0,.4]){c.beginPath();c.moveTo(o.x,o.y+d*G.Z);c.lineTo(o.x+b*1.8*G.Z*Math.max(.3,v),o.y+d*1.6*G.Z+.3*G.Z);c.stroke();}},.35);
      const tb=A(mz,[hr*.15,b*hr*.3,-hr*.4]),stab=Math.max(slam,R*.4);G.tube(tb,A(tb,[1+stab*1.5,b*.3,-hr*1.5-stab*1.2]),.85,.32,L.tusk||'#f4ecd8',{dz:.4,lw:.4});
      G.on(A(hc,[hr*.55,b*hr*.6,hr*.35]),[.6,b,.3],(o,v)=>{if(v<.05)return;c.fillStyle='#1a0e08';c.beginPath();c.arc(o.x,o.y,.42*G.Z,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(o.x-.12*G.Z,o.y-.14*G.Z,.13*G.Z,0,7);c.fill();},.32);}}
  else if(K==='plant'){const sw=Math.sin(now*1.8+B.len)*.7+(mv?Math.sin(ph*2)*.5:0),bd=G.angry,H=(B.h||12)*(1+R*.08),lean=slam*3.2-R*.8,A=(a,b)=>g3Add(a,b),sk=bd?Math.abs(Math.sin(now*4+B.len)):.2+.15*Math.sin(now*1.2+B.len); // (v2.3.635) a biting plant on a swaying stem
    // a mound of mud, roots and a rosette of leaves
    r3Ell(G,[0,0,.3],3.6,3.6,.9,L.soil||'#4a3420',{N:12,dz:-1});
    const lf=B.leaves||5;for(let k=0;k<lf;k++){const a=k*6.283/lf+.4,cl=Math.sin(now*2+k)*.08+(bd?.15:0),u=g3Nrm([Math.cos(a),Math.sin(a),.32+cl]),v=g3Nrm(g3Cross(u,[0,0,1]));
      r3Petal(G,[Math.cos(a)*.8,Math.sin(a)*.8,.9],u,v,k%2?5.8:7,3.6,k%2?L.leafD:L.leaf,{dz:G.vis([Math.cos(a),Math.sin(a),0])>0?.2:-.8,olc:L.OLl||'#12280a',lw:.7,lit:-.2,vein:'rgba(20,60,10,.6)'});}
    // the stem: an S curve that sways, with thorns
    const S=[];for(let i=0;i<=6;i++){const u=i/6;S.push([lean*u*u+Math.sin(u*3.1)*.9,sw*u*u,1+u*H]);}
    r3Chain(G,S,1.7,1.25,L.stem,{dz:.1});
    for(let i=1;i<5;i++){const p=S[i],b=i%2?1:-1;G.tube(p,A(p,[.3,b*1.4,.6]),.45,.05,L.thorn||'#2a4a14',{dz:.15,lw:.4});}
    const top=S[6];
    if(B.head==='jaw'){const hc=A(top,[1.4,0,2.4]),gap=1+sk*1.6,r=B.hr||3.6,up=A(hc,[-.2,0,gap*.6]),lo=A(hc,[.2,0,-gap*.6]);
      r3Ell(G,A(hc,[.5,0,0]),r*.78,r*.78,r*.4+gap*.45,'#5a0a14',{N:10,dz:.3}); // the red throat between the jaws
      r3Ell(G,lo,r*.95,r*.9,r*.55,L.jawD||L.head,{N:12,dz:.35,noBottom:false});
      r3Ell(G,up,r,r*.95,r*.72,L.head,{N:12,dz:.6});
      const sp=[[.3,.4,.9],[-.2,-.5,.85],[.6,-.2,.75],[-.5,.3,.7],[.1,.8,.5],[.2,-.85,.45],[-.7,-.6,.4]];
      for(const [x,y,zz] of sp){const n=g3Nrm([x,y,zz]);G.on(A(up,[n[0]*r,n[1]*r*.95,n[2]*r*.72]),n,o=>{c.fillStyle='rgba(255,226,238,.9)';c.beginPath();c.ellipse(o.x,o.y,.8*G.Z,.6*G.Z,0,0,7);c.fill();},.7);}
      for(let k=-4;k<=4;k++){const a=k*.3,cs=Math.cos(a),sn=Math.sin(a);
        G.tube(A(up,[cs*r*.92,sn*r*.88,-.1]),A(up,[cs*r*.92,sn*r*.88,-1.1]),.42,.05,L.tooth||'#f4ecd4',{dz:.65,lw:.35});
        G.tube(A(lo,[cs*r*.88,sn*r*.84,.2]),A(lo,[cs*r*.88,sn*r*.84,1.05]),.38,.05,L.tooth||'#f4ecd4',{dz:.4,lw:.35});}
      for(const b of [-1,1])G.on(A(up,[r*.55,b*r*.55,r*.35]),[.6,b*.6,.5],(o)=>{c.fillStyle=bd?'#ffd040':'#f4e070';c.beginPath();c.arc(o.x,o.y,.6*G.Z,0,7);c.fill();c.fillStyle='#1a0a10';c.beginPath();c.arc(o.x,o.y,.3*G.Z,0,7);c.fill();},.75);
      // nectar dripping from the lower lip
      for(let i=0;i<2;i++){const k=((now*.5+i*.5+B.len*.1)%1),d=A(lo,[r*.7,(i-.5)*1.6,-r*.4-k*4]);const q=pt(...d);G.add(q.d+.7,()=>{c.fillStyle='rgba(230,240,120,.9)';c.beginPath();c.ellipse(q.x,q.y,.4*G.Z,.55*G.Z,0,0,7);c.fill();});}}
    else{const hc=A(top,[.6,0,1]),fwd=g3Nrm([.42,0,.9]),side=[0,1,0],upv=g3Nrm(g3Cross(fwd,side)),pn=B.petals||6,cl=.25+sk*.55;
      for(let k=0;k<pn;k++){const a=k*6.283/pn+.3,rad=g3Add(g3Mul(side,Math.cos(a)),g3Mul(upv,Math.sin(a))),u=g3Nrm(g3Add(g3Mul(rad,1-cl*.6),g3Mul(fwd,cl+.15))),v=g3Nrm(g3Cross(u,fwd));
        r3Petal(G,A(hc,g3Mul(rad,1.2)),u,v,B.pl||6,3.6,k%2?L.petalD:L.petal,{dz:g3Mul(rad,1)[2]>0?-.3:.5,olc:L.OLp||'#7a1a3a',lw:.6,vein:'rgba(255,220,235,.6)'});
        G.on(A(hc,A(g3Mul(rad,1.2),g3Mul(u,(B.pl||6)*.62))),g3Cross(u,v),o=>{c.fillStyle='rgba(255,240,250,.75)';c.beginPath();c.ellipse(o.x,o.y,.6*G.Z,.35*G.Z,0,0,7);c.fill();},.6);}
      r3Ell(G,hc,2.4,2.4,2.4,L.heart||'#5a0a1a',{N:10,dz:.1});
      G.on(A(hc,g3Mul(fwd,2.2)),fwd,(o)=>{const rr=1.9*G.Z,op=.5+sk*.6;c.fillStyle='#2a0410';c.beginPath();c.ellipse(o.x,o.y,rr,rr*op,0,0,7);c.fill();c.fillStyle='#c02840';c.beginPath();c.ellipse(o.x,o.y+rr*.2*op,rr*.6,rr*.35*op,0,0,7);c.fill();
        c.fillStyle='#f6eedc';for(let k=0;k<10;k++){const a=k*.628,x=o.x+Math.cos(a)*rr,y=o.y+Math.sin(a)*rr*op;c.beginPath();c.moveTo(x-.3*G.Z,y);c.lineTo(x+.3*G.Z,y);c.lineTo(o.x+Math.cos(a)*rr*.6,o.y+Math.sin(a)*rr*op*.6);c.fill();}},.7);
      for(let i=0;i<4;i++){const k=((now*.3+i/4+B.len*.1)%1);const q=pt(...A(hc,[Math.sin(now+i*2)*2.5,Math.cos(now*.7+i)*2,3+k*7]));G.add(q.d+1,()=>{c.fillStyle=`rgba(240,232,140,${(.85*(1-k)).toFixed(2)})`;c.beginPath();c.arc(q.x,q.y,.4*G.Z,0,7);c.fill();});}}}
  else if(K==='snake'){const bd=G.angry,sl=mv?ph*1.6:now*.8,st=bd?Math.max(0,Math.sin(now*2.5+B.len))**6:0,strike=Math.max(st,slam),r0=B.r||1.6,A=(a,b)=>g3Add(a,b); // (v2.3.636) a snake slithering in S waves, the front raised to strike
    // the body: lying along the ground in waves, the front third rising in a curve to the head
    const P=[],n=16;for(let i=0;i<=n;i++){const u=i/n,x=-8+u*13,amp=(1-u*.7)*2.8,y=Math.sin(u*9-sl)*amp,rise=u>.62?Math.pow((u-.62)/.38,1.6):0;P.push([x+rise*(2+strike*6)-rise*rise*3*(1-strike),y*(1-rise),r0*.9+rise*(6+R*2-strike*3)]);}
    r3Chain(G,P,r0*.9,r0*1.5,L.body,{dz:0});
    // a pale belly line and dark chevrons, leaves sprouting along the back
    for(let i=2;i<n;i+=2){const a=P[i],b=P[i+1],d=g3Nrm(g3Sub(b,a)),sd=g3Nrm(g3Cross([0,0,1],d)),up=g3Nrm(g3Cross(d,sd));G.on(A(a,g3Mul(up,r0*.95)),up,(o)=>{c.strokeStyle=L.dark;c.lineWidth=.9;const q=pt(...A(a,g3Mul(d,1))),dx=q.x-o.x,dy=q.y-o.y;c.beginPath();c.moveTo(o.x-dy*.6,o.y+dx*.6);c.lineTo(o.x+dx*.5,o.y+dy*.5);c.lineTo(o.x+dy*.6,o.y-dx*.6);c.stroke();},.2);
      if(i%4===2&&i<n-2){const sp=A(a,g3Mul(up,r0*.8)),u=g3Nrm(A(g3Mul(up,1),g3Mul(sd,(i%8?1:-1)*.9))),v=g3Nrm(g3Cross(u,d));r3Petal(G,sp,u,v,2.8,1.6,i%8?L.leaf:L.leafD,{dz:.25,olc:'#12280a',lw:.5,lit:-.1});}}
    // the head: a wedge with yellow eyes and a forked tongue
    const nk=P[n],dir=g3Nrm(g3Sub(P[n],P[n-2])),fw=g3Nrm([1,dir[1]*.5,-.15-strike*.3]),hc=A(nk,g3Mul(fw,1.4));
    r3Ell(G,A(hc,[r0*.3,0,0]),r0*1.8,r0*1.05,r0*.68,L.body,{N:12,dz:.5,lit:.05});G.on(A(hc,[r0*.2,0,r0*.66]),[0,0,1],o=>{c.fillStyle=L.dark;c.beginPath();c.ellipse(o.x,o.y,.9*G.Z,.5*G.Z,0,0,7);c.fill();},.6);
    for(const b of [-1,1])G.on(A(hc,[r0*.5,b*r0*.95,r0*.4]),[.3,b,.4],o=>{c.fillStyle='#f4e040';c.beginPath();c.ellipse(o.x,o.y,.75*G.Z,.55*G.Z,0,0,7);c.fill();c.fillStyle='#14200a';c.fillRect(o.x-.12*G.Z,o.y-.45*G.Z,.24*G.Z,.9*G.Z);},.7);
    if(bd||((now*.7+B.len)%2)<.5){const t0=A(hc,[r0*1.9,0,-.2]),fl=1.2+Math.abs(Math.sin(now*14))*1.2+strike*1.5,t1=A(t0,[fl,0,0]);G.add(pt(...t0).d+.8,()=>{const a=pt(...t0),b=pt(...t1),dx=b.x-a.x,dy=b.y-a.y;c.strokeStyle='#d02838';c.lineWidth=.55*G.Z/2;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(b.x+dx*.35-dy*.3,b.y+dy*.35+dx*.3);c.moveTo(b.x,b.y);c.lineTo(b.x+dx*.35+dy*.3,b.y+dy*.35-dx*.3);c.stroke();});}
    if(strike>.3)for(const b of [-1,1])G.tube(A(hc,[r0*2,b*.5,-.4]),A(hc,[r0*2.1,b*.5,-1.4]),.3,.05,'#f6f0dc',{dz:.6,lw:.3});}
  else if(K==='ivy'){const bd=G.angry,w=Math.sin(now*(mv?6:1.8)+B.len),A=(a,b)=>g3Add(a,b),Rr=B.r||6,H=(B.h||5)*(1+R*.1-slam*.15); // (v2.3.636) a creeping mound of ivy hiding a broken stone and two glowing eyes
    // two vines creeping out on the ground, reaching when angry
    for(const b of [-1,1]){const reach=bd?Math.sin(now*4+b)*2.5:w*1,V=[];for(let i=0;i<=6;i++){const u=i/6;V.push([Rr*.3+u*(4+reach+slam*5),b*(Rr*.6+u*Rr*.9),.5+Math.sin(u*Math.PI)*2.2]);}
      r3Chain(G,V,.6,.35,L.vine,{dz:G.vis([0,b,0])>0?.1:-1});for(let i=1;i<6;i+=1.5){const p=V[Math.floor(i)],u=g3Nrm([.3,b*(i%3?1:-.6),.8]),v=g3Nrm(g3Cross(u,[1,0,0]));r3Petal(G,p,u,v,2.2,1.4,L.leaf,{dz:G.vis([0,b,0])>0?.2:-.9,olc:'#12280a',lw:.5,lit:-.1});}}
    // a broken stone carried in the middle, half hidden
    r3Ell(G,[.4,0,H*.65],Rr*.4,Rr*.36,H*.4,L.stone||'#a8a296',{N:6,n:3,dz:-.2,col:(i,j)=>j%3===0?'#8a8478':null});
    // the leafy mound: rings of overlapping leaves over a dark core
    r3Ell(G,[0,0,H*.35],Rr*.9,Rr*.85,H*.6,L.core||'#1e3e14',{N:10,dz:-.5});
    const lc=[L.leafD,L.leaf,L.leafL||L.leaf,L.leaf];let k=0;
    for(const [ring,cnt,hh,rr] of [[0,10,.15,1],[1,8,.45,.82],[2,6,.75,.55],[3,3,.98,.22]])for(let i=0;i<cnt;i++,k++){const a=i*6.283/cnt+ring*.4+Math.sin(now*2+k)*.04,base=[Math.cos(a)*Rr*rr*.85,Math.sin(a)*Rr*rr*.8,H*hh],out=g3Nrm([Math.cos(a)*(1.5-hh),Math.sin(a)*(1.5-hh),.25+hh*.7]),u=out,v=g3Nrm(g3Cross(u,[Math.cos(a),Math.sin(a),0]));
      if(ring===1&&Math.abs(Math.sin(a))<.45&&Math.cos(a)>0)continue; // a gap at the front for the eyes
      r3Petal(G,base,u,v,4.4-ring*.4,3.6-ring*.3,lc[k%4],{dz:hh*1.2+(G.vis([Math.cos(a),Math.sin(a),0])>0?.3:-.3),olc:'#12300c',lw:.55,lit:-.12,vein:'rgba(190,240,160,.45)'});}
    // the eyes peering out of the leaves
    const glow=.6+.4*Math.sin(now*2+B.len);for(const b of [-1,1])G.on([Rr*.82,b*1.1,H*.55],[1,b*.3,.2],o=>{B3.glow(c,o,2.2*G.Z,`rgba(220,255,120,${(.5*glow).toFixed(2)})`,.7);c.fillStyle=bd?'#ffe040':'#d8f070';c.beginPath();c.ellipse(o.x,o.y,.75*G.Z,(bd?.45:.6)*G.Z,0,0,7);c.fill();c.fillStyle='#10200a';c.beginPath();c.arc(o.x,o.y,.3*G.Z,0,7);c.fill();},1.4);
    // a little white flower on top
    if(B.flower){const t=[-.3,0,H*1.25+.6],s0=[-.3,0,H*1.05];G.tube(s0,t,.25,.2,L.vine,{dz:1.5,lw:.4});for(let i=0;i<5;i++){const a=i*1.257+now*.3,u=g3Nrm([Math.cos(a),Math.sin(a),.5]),v=g3Nrm(g3Cross(u,[0,0,1]));r3Petal(G,t,u,v,1.3,.9,'#f8f4ec',{dz:1.6,olc:'#8a8070',lw:.4});}G.ball(A(t,[0,0,.2]),.4,'#ffc830',{dz:1.7,lw:.3});}}
  else if(K==='drake'){const act=(mv||R>.1||slam>.1)?1:.6,t=now*5.2*act+B.len,lunge=slam*2.5-R*1, // (v2.3.620) a drakeling: a slim dragon gliding on see-through wings, an S-curved neck, swept-back horns, back spikes, a long waving tail; frost puffs from its mouth when it strikes
      z=(B.fly||14)+Math.sin(now*1.9+B.len)*.9-Math.sin(t)*.5,bx=lunge,A=(a,b)=>g3Add(a,b),M=(a,s)=>g3Mul(a,s),bl=B.bl||7,br=B.br||2.6;
    // the wings: bat-like, a bony arm and three fingers with an icy membrane between
    const th=.2+Math.sin(t)*.45,th2=.1+Math.sin(t-.6)*.55,ws=B.ws||15;
    for(const b of [-1,1]){const S=[bx+1,b*br*.6,z+br*.6],d1=[0,b*Math.cos(th),Math.sin(th)],d2=g3Nrm([-.25,b*Math.cos(th2),Math.sin(th2)]),E=A(S,M(d1,ws*.4)),dz=G.vis([0,b,0])>0?.15:-1.4;
      const F=[A(E,A(M(d2,ws*.62),[1,0,0])),A(E,A(M(d2,ws*.55),[-ws*.32,0,0])),A(E,A(M(d2,ws*.36),[-ws*.62,0,0]))],H=[bx-bl*.9,b*br*.4,z];
      const lerp=(a,c2,k)=>A(a,M(g3Sub(c2,a),k));
      r3Poly(G,[S,E,F[0],lerp(lerp(F[0],F[1],.5),E,.25),F[1],lerp(lerp(F[1],F[2],.5),E,.25),F[2],lerp(lerp(F[2],H,.5),E,.2),H],L.wing||'#c8e8ff',{dz,alpha:.8,lw:.7,olc:L.wingE||'rgba(60,110,160,.85)',lit:.05});
      G.tube(S,E,.7,.55,L.bone||L.body,{dz:dz+.1,lw:.5});for(const f of F)G.tube(E,f,.45,.15,L.bone||L.body,{dz:dz+.1,lw:.4});}
    // the long tail, waving, with a dark stripe underneath and an ice crystal at the tip
    {const P=[];for(let i=0;i<=9;i++){const u=i/9;P.push([bx-bl*.8-u*(B.tl||16),Math.sin(now*2.2-u*3)*u*3,z-.4-u*2.4+Math.sin(now*1.7-u*2.5)*u*1.2]);}
      r3Chain(G,P,br*.75,.25,L.body,{dz:-.6});const tip=P[P.length-1];G.on(tip,[0,0,1],o=>{c.fillStyle=L.crystal||'#f0faff';c.beginPath();c.moveTo(o.x-.9*G.Z,o.y);c.lineTo(o.x,o.y-1.3*G.Z);c.lineTo(o.x+.9*G.Z,o.y);c.lineTo(o.x,o.y+1.3*G.Z);c.closePath();c.fill();},-.5);}
    // little legs tucked under
    for(const [fx,b] of [[bl*.45,1],[bl*.45,-1],[-bl*.45,1],[-bl*.45,-1]]){const h=[bx+fx,b*br*.6,z-br*.6],dz=G.vis([0,b,0])>0?-.3:-2;
      G.tube(h,A(h,[-1.2+slam*2,b*.3,-2.4]),.75,.5,L.body,{dz,lw:.5});}
    // the body with a pale plated belly, and a row of spikes on the back
    r3Ell(G,[bx,0,z],bl,br,br*.95,L.body,{N:14,col:(i)=>i<=1?L.belly:null});
    for(let k=0;k<5;k++){const x=bx+bl*.55-k*bl*.3;G.tube([x,0,z+br*.85],[x-.9,0,z+br*.85+1.6-k*.15],.6,.08,L.spike||'#e8f6ff',{dz:.2,lw:.4});}
    // the S-curved neck and the head with a long snout and swept-back horns
    const nb=[bx+bl*.8,0,z+br*.3],hc=[bx+bl+5.5+R*1.5+slam*2,0,z+6.5-slam*1.5+Math.sin(now*1.5)*.3];
    r3Chain(G,[nb,[nb[0]+2.2,0,nb[2]+1.2],[hc[0]-3,0,hc[2]-1.8],[hc[0]-1.2,0,hc[2]-.4]],br*.7,br*.5,L.body,{dz:.15,col:L.belly});
    const hr=B.hr||2.1;r3Ell(G,hc,hr*1.05,hr*.72,hr*.7,L.body,{N:12,dz:.3});
    const sn=A(hc,[hr*1.45,0,-hr*.22]);r3Ell(G,sn,hr*1.2,hr*.48,hr*.4,L.body,{N:10,dz:.35,col:(i)=>i<=1?L.belly:null});
    G.ball(A(sn,[hr*1.1,0,hr*.1]),.3,L.dark||'#1e3a5a',{dz:.45,ol:false});
    for(const b of [-1,1]){G.tube(A(hc,[-hr*.2,b*hr*.45,hr*.6]),A(hc,[-hr*1.9,b*hr*.7,hr*1.4]),.55,.12,L.horn||'#f0f8ff',{dz:.5,lw:.45});
      G.tube(A(hc,[-hr*.5,b*hr*.65,hr*.2]),A(hc,[-hr*1.6,b*hr*1.1,hr*.4]),.4,.1,L.horn||'#f0f8ff',{dz:.4,lw:.4});
      G.on(A(hc,[hr*.5,b*hr*.5,hr*.3]),[.5,b,.25],(o,v)=>{const e=.36*G.Z;c.fillStyle=L.eye||'#0e2a4a';c.beginPath();c.ellipse(o.x,o.y,e*1.2*Math.max(.45,v),e,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(o.x-.2*G.Z,o.y-.2*G.Z,.18*G.Z,0,7);c.fill();},.6);}
    // frost breath when it strikes, and a few snow sparkles around it
    const br2=Math.max(slam,R>.4?R-.4:0);if(br2>.05)G.on(A(sn,[hr*1.2,0,-.2]),[1,0,0],o=>{for(let k=0;k<7;k++){const a=(now*2.2+k/7)%1;c.fillStyle=`rgba(225,245,255,${.85*(1-a)*Math.min(1,br2*2)})`;c.beginPath();c.arc(o.x+a*16*G.Z*(G.vis([1,0,0])>=0?1:-1),o.y+Math.sin(k*2.3)*a*5*G.Z,(.6+a*2.4)*G.Z,0,7);c.fill();}},.8);
    if(B.flakes)G.on([bx,0,z+3],[0,0,1],o=>{for(let k=0;k<4;k++){const a=(now*.5+k*.25)%1,x=o.x+Math.sin(k*2.4+now*.7)*12*G.Z,y=o.y-6*G.Z+a*22*G.Z;c.fillStyle=`rgba(240,250,255,${.9*(1-a)})`;c.save();c.translate(x,y);c.rotate(now+k);c.fillRect(-.9*G.Z,-.2*G.Z,1.8*G.Z,.4*G.Z);c.fillRect(-.2*G.Z,-.9*G.Z,.4*G.Z,1.8*G.Z);c.restore();}},.1);}
  else if(K==='imp'){const lunge=slam*3-R*1,act=(mv||R>.1||slam>.1)?1:.55,t=now*9*act+B.len,fz=(B.fly||7)+Math.sin(now*2.3+B.len)*1-slam*2.5,bx=lunge; // (v2.3.611) an imp: a little round devil hovering on bat wings, a big horned head, thin arms and legs, a tail with a spade tip
    const A=(a,b)=>g3Add(a,b),M=(a,s)=>g3Mul(a,s),lerp=(a,b,s)=>A(a,M(g3Sub(b,a),s)),BC=L.body,BD=L.dark||g3Tone(BC,-.3),r=B.r||2.6,z=fz+r;
    // bat wings from the shoulders, beating fast
    const th=.45+Math.sin(t)*.65,th2=.3+Math.sin(t-.7)*.8,ws=B.ws||11,ch=3.2;
    for(const b of [-1,1]){const S=[bx-r*.35,b*r*.45,z+r*.65],d1=[-.25,b*Math.cos(th),Math.sin(th)],d2=g3Nrm([-.4,b*Math.cos(th2),Math.sin(th2)]),E=A(S,M(d1,ws*.42)),dz=G.vis([0,b,0])>0?-.6:-1.8;
      const Ef=A(E,[ch*.2,0,0]),F=[A(Ef,A(M(d2,ws*.6),[ch*.3,0,0])),A(Ef,A(M(d2,ws*.5),[-ch*.5,0,0])),A(Ef,A(M(d2,ws*.3),[-ch*1,0,0]))],H=[bx-r*1,b*r*.35,z-r*.2];
      r3Poly(G,[S,Ef,F[0],lerp(lerp(F[0],F[1],.5),Ef,.28),F[1],lerp(lerp(F[1],F[2],.5),Ef,.28),F[2],lerp(lerp(F[2],H,.5),Ef,.25),H],L.wing,{dz,lw:.7,lit:-.28});
      G.tube(S,Ef,.4,.32,BD,{dz:dz+.1,ol:false});for(const f of F)G.tube(Ef,f,.3,.1,BD,{dz:dz+.1,ol:false});}
    // the tail: a whip curling behind, a spade (or a flame) at the tip
    {const P=[];for(let i=0;i<=7;i++){const u=i/7;P.push([bx-r*.8-u*5.5,Math.sin(now*3+u*3)*1.6*u,z-r*.6-u*2+Math.sin(u*Math.PI)*2.2+Math.sin(now*4+u*4)*.4*u]);}
      r3Chain(G,P,.5,.25,BC,{dz:-.8});const tp=P[7];
      if(B.tailFlame)G.on(tp,[0,0,1],o=>{const zz=G.Z;B3.glow(c,o,3*zz,L.glow||'rgba(255,140,40,.7)',.8);for(let k=0;k<3;k++){const f=now*8+k*2,h=(2.2+Math.sin(f)*.6)*zz,x=o.x+(k-1)*.6*zz,g=c.createLinearGradient(x,o.y,x,o.y-h);g.addColorStop(0,L.flame||'rgba(255,200,60,.95)');g.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-.6*zz,o.y);c.quadraticCurveTo(x,o.y-h*.6,x+Math.sin(f)*.3*zz,o.y-h);c.quadraticCurveTo(x+.3*zz,o.y-h*.5,x+.6*zz,o.y);c.fill();}},-.4);
      else{const d=g3Nrm(g3Sub(P[7],P[6]));r3Poly(G,[A(tp,[0,0,.9]),A(tp,M(d,1.6)),A(tp,[0,0,-.9]),A(tp,M(d,-.3))],L.spade||BD,{dz:-.7,lw:.5});}}
    // legs dangling (kicking a little in flight), small clawed feet
    for(const b of [-1,1]){const kick=Math.sin(now*5+b)*.5,hip=[bx,b*r*.4,z-r*.75],kn=A(hip,[.9+kick*.3,b*.25,-1.6]),ft=A(kn,[-.4+kick,b*.1,-1.5]),dz=G.vis([0,b,0])>0?.2:-1.6;
      G.tube(hip,kn,.5,.42,BC,{dz,lw:.5});G.tube(kn,ft,.42,.32,BC,{dz,lw:.5});r3Ell(G,A(ft,[.35,0,-.1]),.6,.4,.3,BD,{N:8,dz:dz+.05});}
    // the round little body, a lighter belly
    r3Ell(G,[bx,0,z],r*.95,r*.85,r,BC,{N:12,dz:0});G.on([bx+r*.85,0,z-.2],[1,0,0],(o,v)=>{c.fillStyle=L.belly||g3Tone(BC,.25);c.beginPath();c.ellipse(o.x,o.y,1.3*G.Z*Math.max(.3,v),1.7*G.Z,0,0,7);c.fill();},.2);
    if(L.crack)G.on([bx+r*.85,0,z],[1,0,0],(o,v)=>{const zz=G.Z;c.strokeStyle=L.crack;c.lineWidth=.9;B3.glow(c,o,2.6*zz,L.glow||'rgba(255,140,40,.5)',.4);c.beginPath();c.moveTo(o.x-.9*zz*v,o.y-1.3*zz);c.lineTo(o.x-.1*zz*v,o.y-.3*zz);c.lineTo(o.x-.7*zz*v,o.y+.5*zz);c.lineTo(o.x+.2*zz*v,o.y+1.4*zz);c.moveTo(o.x-.1*zz*v,o.y-.3*zz);c.lineTo(o.x+.9*zz*v,o.y-.8*zz);c.stroke();},.3);
    // the big head with horns, pointy ears, glowing eyes and a wide grin
    const hc=[bx+r*.35+R*.3,0,z+r+1.9],hr=B.hr||2.3;r3Ell(G,hc,hr,hr*1.05,hr*.95,BC,{N:12,dz:.3});
    for(const b of [-1,1]){const base=A(hc,[-.2,b*hr*.55,hr*.7]),P=[base,A(base,[-.3,b*.7,1.3]),A(base,[-1,b*1,2.1]),A(base,[-1.9,b*.8,2.3])];r3Chain(G,P,.6,.12,L.horn||'#2a1a14',{dz:.4});
      const e0=A(hc,[-.3,b*hr*.95,.2]);r3Poly(G,[A(e0,[.5,0,.6]),A(e0,[-.2,b*1.8,.9]),A(e0,[-.6,0,-.4])],BD,{dz:G.vis([0,b,0])>0?.35:.1,lw:.5});}
    G.on(A(hc,[hr*.95,0,.1]),[1,0,.05],(o,v)=>{const zz=G.Z;for(const s2 of [-1,1]){const e={x:o.x+s2*.8*zz*v,y:o.y-.35*zz};B3.glow(c,e,1.5*zz,L.glow||'rgba(255,200,60,.7)',.6);c.fillStyle=L.eye||'#ffe060';c.beginPath();c.ellipse(e.x,e.y,.42*zz*Math.max(.4,v),.32*zz,s2*.35*v,0,7);c.fill();c.fillStyle='#1a0808';c.beginPath();c.ellipse(e.x+.08*zz*v,e.y,.12*zz,.26*zz,0,0,7);c.fill();}
      const gr=.5+(R>.1||slam>.1?.35:0);c.fillStyle='#2a0808';c.beginPath();c.ellipse(o.x,o.y+.75*zz,1*zz*Math.max(.35,v),gr*zz,0,0,Math.PI);c.fill();c.fillStyle='#f4ece0';for(const s2 of [-1,1]){c.beginPath();c.moveTo(o.x+s2*.55*zz*v,o.y+.75*zz);c.lineTo(o.x+s2*.4*zz*v,o.y+1.15*zz);c.lineTo(o.x+s2*.25*zz*v,o.y+.75*zz);c.fill();}},.6);
    // arms: thin, clawed hands; when it casts, the hands come up with a ball of fire (or frost)
    for(const b of [-1,1]){const cast=R>.1||slam>.1,sh=[bx+.2,b*r*.8,z+r*.45],el=A(sh,[cast?1.2:.5,b*.7,cast?.2:-1.2+Math.sin(now*4+b)*.3]),hd=A(el,[cast?1.6:.9,-b*.2,cast?1.1+slam:-.4]),dz=G.vis([0,b,0])>0?.5:-1.6;
      G.tube(sh,el,.45,.38,BC,{dz,lw:.5});G.tube(el,hd,.38,.3,BC,{dz,lw:.5});G.ball(hd,.5,BD,{dz:dz+.05,lw:.4});
      if(cast&&b>0)G.on(A(hd,[.9,-b*.6,.5]),[0,0,1],o=>{const zz=G.Z,p2=.8+.2*Math.sin(now*12);B3.glow(c,o,4*zz*p2,L.glow||'rgba(255,140,40,.8)',.9);c.fillStyle=L.orb||'#ffe080';c.beginPath();c.arc(o.x,o.y,1*zz*p2,0,7);c.fill();},.9);}
    // its own sparks: embers (fire) or snowflakes (ice) drifting off
    if(L.spark)G.on([bx,0,z+r],[0,0,1],o=>{const zz=G.Z;for(let k=0;k<4;k++){const a=(now*.8+k*.25)%1;c.globalAlpha=1-a;c.fillStyle=L.spark;c.beginPath();c.arc(o.x+Math.sin(k*2.3+now)*3*zz,o.y+(2-a*8)*zz,(B.flakes?.5:.4)*zz,0,7);c.fill();}c.globalAlpha=1;},-.2);}
  else if(K==='skel'){const Hh=B.h||6,lg=B.lg||6.5,sc=ph*1.7,mv2=mv?1:0,bob=mv?Math.abs(Math.sin(sc))*.45:Math.sin(now*1.6)*.12,lunge=slam*1.6-R*.4,hun=B.hunch||0; // (v2.3.608) a skeleton: thin bones, a rib cage you can see through, a skull with a jaw and glowing eyes
    const A=(a,b)=>g3Add(a,b),M=(a,s)=>g3Mul(a,s),bx=lunge,z0=lg+bob,BN=L.bone||'#e8e0cc',BD=L.boneD||g3Tone(BN,-.25),bw=B.bw||.7,arm=B.armor;
    // a hooded cloak or cape hanging behind (torn at the hem)
    if(L.cape){const sw=Math.sin(now*2)*.4+(mv?.9:0),T0=[bx-1.1,-1.9,z0+Hh*.98],T1=[bx-1.1,1.9,z0+Hh*.98],bot=[];for(let k=0;k<=6;k++){const t=k/6;bot.push([bx-2.2-sw*1.6,2.4-t*4.8,1.4+(k%2?2.2:0)+Math.sin(now*3+k)*.3]);}r3Poly(G,[T0,T1,...bot],L.cape,{dz:-1.8,lw:.7});}
    // a quiver of arrows on the back
    if(B.quiver){const q0=[bx-1.6,-.6,z0+Hh*.25],q1=[bx-2.4,.4,z0+Hh*1.15];G.tube(q0,q1,.9,1,L.quiver||'#6a4428',{dz:-1.2,lw:.6});for(const k of [-.35,0,.35]){const f=A(q1,[-.2,k,.3]);G.tube(f,A(f,[-.3,k*.6,1.6]),.12,.12,'#d8cfb8',{dz:-1.1,lw:.35});G.ball(A(f,[-.35,k*.7,1.8]),.42,L.fletch||'#b83a2a',{dz:-1,lw:.3});}}
    // legs: thin bones, knee knobs, small feet
    for(const b of [-1,1]){const f=sc+(b>0?0:Math.PI),fx=mv?Math.sin(f)*2.5:0,lf=mv?Math.max(0,Math.cos(f))*1.2:0,hip=[bx,b*(arm?1.15:.85),z0+.2],ft=[bx+fx,b*(arm?1.3:1),.55+lf],kn=[(hip[0]+ft[0])/2+.8,b*(arm?1.3:1),(hip[2]+ft[2])/2+lf*.3],dz=G.vis([0,b,0])>0?-.3:-2.5;
      if(arm){r3Leg(G,hip,ft,kn,1.55,arm,{dz,lw:.6});G.ball(kn,.75,L.armorD||arm,{dz:dz+.1,lw:.5});}else{G.tube(hip,kn,bw,bw*.9,BN,{dz,lw:.55});G.tube(kn,ft,bw*.9,bw*.8,BN,{dz,lw:.55});G.ball(kn,bw*1.35,BN,{dz:dz+.1,lw:.5});}
      r3Ell(G,A(ft,[.55,0,-.1]),1.1,.6,.45,arm?(L.armorD||arm):BN,{N:8,dz:dz+.05});}
    // pelvis and spine
    const pel=[bx+hun*.2,0,z0+.5];r3Ell(G,pel,1,1.35,.7,arm?(L.armorD||arm):BN,{N:10,dz:0});
    const chC=[bx+hun*.6,0,z0+Hh*.62];G.tube(pel,chC,.42,.42,BD,{dz:-.2,lw:.5});
    // the rib cage: dark inside with bone hoops on the front (armour plates on the molten one)
    if(arm){r3Ell(G,chC,2,2.5,Hh*.4,arm,{N:12,dz:0,col:(i)=>i===1?(L.armorD||arm):null});
      if(L.lava)G.on([chC[0]+1.5,0,chC[2]],[1,0,.1],(o,v)=>{c.strokeStyle=L.lava;c.lineWidth=1;B3.glow(c,o,3.2*G.Z,L.glow||'rgba(255,120,30,.6)',.55+.2*Math.sin(now*3));c.beginPath();c.moveTo(o.x-1.1*G.Z*v,o.y-1.8*G.Z);c.lineTo(o.x-.2*G.Z*v,o.y-.4*G.Z);c.lineTo(o.x-.8*G.Z*v,o.y+.6*G.Z);c.lineTo(o.x+.2*G.Z*v,o.y+1.9*G.Z);c.moveTo(o.x-.2*G.Z*v,o.y-.4*G.Z);c.lineTo(o.x+1*G.Z*v,o.y-.9*G.Z);c.stroke();},.4);}
    else{r3Ell(G,chC,1.3,1.75,Hh*.3,'#1a1410',{N:12,dz:-.1,alpha:.75});
      G.on([chC[0]+1.25,0,chC[2]],[1,0,.05],(o,v)=>{const zz=G.Z,vv=Math.max(.35,Math.abs(v));c.strokeStyle=BN;c.lineWidth=1.05*zz*.55;for(let k=0;k<4;k++){const yy=o.y-1.35*zz+k*.85*zz;c.beginPath();c.ellipse(o.x,yy,1.55*zz*vv,.42*zz,0,.15,3);c.stroke();}c.lineWidth=.9;c.beginPath();c.moveTo(o.x,o.y-1.7*zz);c.lineTo(o.x,o.y+1.5*zz);c.stroke();},.3);
      for(const b of [-1,1])G.on([chC[0],b*1.7,chC[2]],[0,b,0],(o,v)=>{c.strokeStyle=BN;c.lineWidth=.9;for(let k=0;k<4;k++){const yy=o.y-1.3*G.Z+k*.85*G.Z;c.beginPath();c.moveTo(o.x-1.2*G.Z*v,yy);c.quadraticCurveTo(o.x,yy+.3*G.Z,o.x+1.2*G.Z*v,yy+.15*G.Z);c.stroke();}},.2);}
    // the skull: a round cranium, deep eye sockets with a glow, a jaw that chatters
    const hc=[bx+hun*1.2+R*.3,0,z0+Hh+1.4-hun*.4],jaw=(mv?Math.abs(Math.sin(now*8))*.25:0)+slam*.5+R*.3;
    if(arm&&L.helm){r3Ell(G,hc,1.65,1.5,1.85,L.helm,{N:10,dz:.3});}else{r3Ell(G,hc,1.55,1.35,1.55,BN,{N:10,dz:.3});r3Ell(G,A(hc,[.75,0,-1.2-jaw]),.95,.95,.45,BD,{N:8,dz:.35});}
    if(L.hood){const H=[];for(let k=0;k<=8;k++){const a=-1.5+k/8*3;H.push([hc[0]-1.6+Math.cos(a)*.6,Math.sin(a)*1.95,hc[2]+Math.cos(a)*1.4+.5]);}r3Poly(G,[...H,[hc[0]-2.2,0,hc[2]-1.8]],L.hood,{dz:-.8,lw:.6});}
    if(L.cap)r3Ell(G,A(hc,[-.1,0,.65]),1.65,1.5,.9,L.cap,{N:10,dz:.4,col:(i)=>i===0?L.capD||L.cap:null});
    G.on(A(hc,[1.5,0,.1]),[1,0,.05],(o,v)=>{const zz=G.Z;if(arm&&L.helm){c.fillStyle='#0c0806';c.fillRect(o.x-1.3*zz*v,o.y-.4*zz,2.6*zz*v,.8*zz);}
      for(const s2 of [-1,1]){const e={x:o.x+s2*.62*zz*v,y:o.y};if(!(arm&&L.helm)){c.fillStyle='#120c08';c.beginPath();c.ellipse(e.x,e.y,.5*zz*Math.max(.45,v),.55*zz,0,0,7);c.fill();}
        if(L.glow)B3.glow(c,e,1.7*zz,L.glow,.65+.25*Math.sin(now*3+s2));c.fillStyle=L.eye||'#ff5a3a';c.beginPath();c.arc(e.x,e.y,.24*zz,0,7);c.fill();}
      if(!(arm&&L.helm)){c.fillStyle='#120c08';c.beginPath();c.moveTo(o.x,o.y+.55*zz);c.lineTo(o.x-.25*zz*v,o.y+1*zz);c.lineTo(o.x+.25*zz*v,o.y+1*zz);c.closePath();c.fill();
        c.strokeStyle='#3a3020';c.lineWidth=.6;c.beginPath();for(let k=-2;k<=2;k++){c.moveTo(o.x+k*.3*zz*v,o.y+1.25*zz);c.lineTo(o.x+k*.3*zz*v,o.y+1.6*zz+jaw*zz);}c.stroke();}},.6);
    // flames on the molten one's head
    if(B.flame)G.on(A(hc,[0,0,1.6]),[0,0,1],o=>{const zz=G.Z;for(let k=0;k<5;k++){const f=now*7+k*1.7,h=(2.6+Math.sin(f)*.8+(k===2?1.4:0))*zz,w=.75*zz,x=o.x+(k-2)*.7*zz,g=c.createLinearGradient(x,o.y,x,o.y-h);g.addColorStop(0,'rgba(255,200,60,.95)');g.addColorStop(.5,'rgba(255,110,20,.85)');g.addColorStop(1,'rgba(200,40,10,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-w,o.y);c.quadraticCurveTo(x,o.y-h*.5,x+Math.sin(f)*.4*zz,o.y-h);c.quadraticCurveTo(x+w*.4,o.y-h*.5,x+w,o.y);c.closePath();c.fill();}},.5);
    // arms: thin bones (armoured on the molten one), shoulder knobs or pads
    const hands=[];for(const b of [-1,1]){const draw=B.bow&&b<0?1:0,sw=mv&&!B.bow?Math.sin(sc+(b>0?Math.PI:0))*1.5:Math.sin(now*1.2+b)*.2,up=R*3+slam*2,sh=[bx+hun*.6,b*(arm?2.5:1.85),z0+Hh*.88];
      let el,hd;if(B.bow){const aim=R*.6+slam*.4;if(b<0){el=A(sh,[1.6,-.5,-.6+aim]);hd=A(el,[1.9,.6,.1+aim*.5]);}else{const pull=(R>.1||slam>.1)?1:0;el=A(sh,[.4+(1-pull)*.9,.6,-.9]);hd=A(el,[.9+(1-pull)*1.4,-.8,.4]);}}
      else{el=A(sh,[sw*.4,b*.4,-2.4+up*.4]);hd=A(el,[sw*.6+1.2+slam*2,-b*.2,-2+up]);}
      const dz=G.vis([0,b,0])>0?.4:-2.2,cA=arm||BN,tw=arm?1.05:bw*.85;
      r3Ell(G,sh,arm?1.5:.7,arm?1.5:.7,arm?1.2:.6,arm?(L.pad||arm):BN,{N:10,dz:dz+.05});G.tube(sh,el,tw,tw*.9,cA,{dz,lw:.55});G.tube(el,hd,tw*.9,tw*.8,cA,{dz,lw:.55});G.ball(hd,arm?.75:.55,arm?(L.armorD||arm):BN,{dz:dz+.1,lw:.5});hands[b>0?1:0]=[hd,dz];}
    // the bow (left hand), with an arrow drawn when it aims
    if(B.bow){const [hd,dz]=hands[0],up=[0,0,1],fw=g3Nrm([1,.05,.12]),P=[];for(let i=0;i<=8;i++){const t=i/8-.5,bend=Math.cos(t*Math.PI)*1.3;P.push(A(A(hd,M(up,t*7.2)),M(fw,bend)));}
      r3Chain(G,P,.42,.32,L.bow||'#6a4428',{dz:dz+.35});const pull=(R>.1||slam>.1)?1:0,nk=A(hd,M(fw,-1.6-pull*1.6));
      G.tube(P[0],nk,.06,.06,'#e8e0cc',{dz:dz+.3,lw:.25});G.tube(nk,P[8],.06,.06,'#e8e0cc',{dz:dz+.3,lw:.25});
      if(pull){const tip=A(hd,M(fw,2));G.tube(nk,tip,.14,.14,'#c8b088',{dz:dz+.45,lw:.3});G.tube(tip,A(tip,M(fw,.9)),.35,.05,'#9aa0ac',{dz:dz+.5,lw:.3});}}
    // a weapon in the right hand
    if(B.weapon){const W=B.weapon,len=W.len||9,[hd,dz]=hands[1],wz=dz+.3;let dir;if(W.pole)dir=g3Nrm([.22+slam*1.5,.06,1-slam*1.25+R*.2]);else dir=g3Nrm([.6+slam*.9,.06,.85-slam*1.4+R*.3]);
      if(W.pole){const base=A(hd,M(dir,-3.5)),tip=A(hd,M(dir,len));G.tube(base,tip,.32,.3,W.pole,{dz:wz,lw:.5});G.tube(tip,A(tip,M(dir,2.6)),.7,.05,W.blade,{dz:wz+.1,lw:.5});if(W.tassel)G.ball(A(tip,M(dir,-.3)),.5,W.tassel,{dz:wz+.1,lw:.3});}
      else{const g0=A(hd,M(dir,.7)),side=g3Nrm(g3Cross(dir,[0,0,1]));G.ball(A(hd,M(dir,-.9)),.45,'#2a1a10',{dz:wz,lw:.4});G.tube(A(g0,M(side,-1.3)),A(g0,M(side,1.3)),.42,.42,W.guard||'#3a2418',{dz:wz+.05,lw:.5});const tip=A(hd,M(dir,len));G.tube(g0,tip,W.w||.8,.12,W.blade,{dz:wz+.1,lw:.55});
        if(W.fire)G.on(A(g0,M(dir,len*.55)),[0,0,1],o=>{B3.glow(c,o,(4+Math.sin(now*6)*.6)*G.Z,'rgba(255,130,30,.75)',.7);for(let k=0;k<3;k++){const a=(now*1.1+k*.33)%1;c.fillStyle=`rgba(255,${170+k*30},60,${1-a})`;c.beginPath();c.arc(o.x+Math.sin(k*2+now*3)*1.4*G.Z,o.y-a*7*G.Z,.45*G.Z,0,7);c.fill();}},.9);}}
    // a tall shield on the left arm
    if(L.shield&&!B.bow){const [hd,dz]=hands[0],sc0=A(hd,[.6,-.6,1.1]);r3Ell(G,sc0,2.2,.4,3.3,L.shield,{N:12,dz:dz+.2});G.on(A(sc0,[0,-.45,0]),[0,-1,0],(o,v)=>{c.strokeStyle=L.shieldT||'#c8b088';c.lineWidth=1.1;c.beginPath();c.moveTo(o.x,o.y-2.6*G.Z);c.lineTo(o.x,o.y+2.6*G.Z);c.moveTo(o.x-1.5*G.Z*Math.abs(v),o.y-.6*G.Z);c.lineTo(o.x+1.5*G.Z*Math.abs(v),o.y-.6*G.Z);c.stroke();},dz+.3);}}
  else if(K==='crystal'){const fz=(B.fly||7)+Math.sin(now*2+B.len)*1.1-slam*2,spin=now*.6,Rr=B.r||3.2,Hh=B.h||10,lunge=slam*2-R*.4; // (v2.3.606) a floating crystal: a six-sided gem turning slowly, a little face, sparkles and small shards circling
    const sc=[lunge,0,fz+Hh*.5];B3.glow&&G.on(sc,[0,0,1],o=>{B3.glow(c,o,Rr*3.2*G.Z,L.glow,.45);},-3);
    G.lathe([{h:fz,r:.05,ox:lunge},{h:fz+Hh*.42,r:Rr,ox:lunge},{h:fz+Hh*.58,r:Rr,ox:lunge},{h:fz+Hh,r:.05,ox:lunge}],{N:6,base:L.body,col:(i,j)=>(j+Math.floor(spin*2))%2?L.alt:null,dz:0});
    b3dFace(G,B,[lunge+Rr*.92,0,fz+Hh*.52],.7);
    for(let k=0;k<3;k++){const a=spin*2+k*2.09,p0=[lunge+Math.cos(a)*(Rr+3),Math.sin(a)*(Rr+3),fz+Hh*.5+Math.sin(a*1.5)*2];G.tube(g3Add(p0,[0,0,-1.1]),g3Add(p0,[0,0,1.1]),.9,.05,L.alt,{dz:0,lw:.5});}
    G.on([lunge,0,fz+Hh+1],[0,0,1],o=>{for(let k=0;k<4;k++){const t=(now*.7+k*.25)%1,x=o.x+Math.sin(k*2.7)*Rr*1.6*G.Z,y=o.y+(t*Hh*1.1-2)*G.Z;c.globalAlpha=Math.sin(t*Math.PI);c.fillStyle='#ffffff';c.beginPath();for(let i=0;i<8;i++){const q=i*.785,rr=(i%2?.25:.9)*G.Z;c.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr);}c.closePath();c.fill();}c.globalAlpha=1;},.6);}
  if(B.deco)try{B.deco(G,B);}catch(e){} // (v2.3.590) an ordinary bug's own touches
  G.flush();c.restore();return 1;}

/* ---------------- plants ---------------- */
function drawThorn3d(p,B,O){const G=r3Frame(p,B,O),{c,pt,add,mv,raise,slam,angry}=G,L=B.L,R=Math.max(0,raise);
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.fillStyle='rgba(0,0,0,.26)';c.beginPath();c.ellipse(g.x,g.y,16*G.Z,7.4*G.Z,0,0,7);c.fill();}
  // a mound of earth and roots
  r3Ell(G,[0,0,0],6,6,2.4,'#5a3e24',{N:12,n:3});for(let k=0;k<5;k++){const a=k*1.26+.3;G.tube([Math.cos(a)*4,Math.sin(a)*4,1.2],[Math.cos(a)*9,Math.sin(a)*9,.2],1.6,.5,'#6a4628',{dz:G.vis([Math.cos(a),Math.sin(a),0])>0?.3:-.5});}
  // the stem bending, the head swaying and lunging down at you to bite
  const sw=Math.sin(now*1.3)*1.2+(mv?1.4:0),lunge=slam*7-R*2,hz=22-slam*5+R*2,head=[2+sw*.5+lunge,Math.sin(now*.9)*.8,hz];
  const stem=[[0,0,1.5],[.6,0,7],[1+sw*.4+lunge*.3,0,13],[head[0]-1.2,head[1],hz-3.6]];r3Chain(G,stem,3.2,2.6,L.stem,{chunk:1});
  for(const [h,s] of [[6,1],[10,-1],[14,1]])G.tube([stem[1][0]+.5,0,h],[stem[1][0]+.5,s*2.4,h+1.4],.8,.2,'#c8d890',{dz:s>0?.5:-.5,lw:.6});
  // big leaves low down, and two thorny vine arms that lash out
  for(const [a,l] of [[.9,11],[2.3,10],[3.8,11],[5.2,10]]){const u=g3Nrm([Math.cos(a),Math.sin(a),.35]),v=g3Nrm(g3Cross(u,[0,0,1]));r3Petal(G,[Math.cos(a)*1.5,Math.sin(a)*1.5,3.5],u,v,l,5,L.leaf,{vein:'rgba(30,70,20,.7)',dz:-.2});}
  for(const b of [-1,1]){const sh=[1,b*1.2,11],t=now*2+b,tip=[4+R*1+slam*12+Math.sin(t)*1.5,b*(10-R*2-slam*4),9+R*12-slam*6+Math.cos(t)*1.5],mid=[3+slam*4,b*7,13+R*5];
    const pts=[];for(let i=0;i<=6;i++){const s=i/6,a=g3Add(g3Mul(sh,(1-s)*(1-s)),g3Add(g3Mul(mid,2*s*(1-s)),g3Mul(tip,s*s)));pts.push(a);}
    r3Chain(G,pts,1.8,.7,L.stem,{dz:G.vis([0,b,0])>0?1:-1.5,chunk:2});for(let i=1;i<6;i++){const a=pts[i];G.tube(a,g3Add(a,[0,b*.6,1.4]),.5,.1,'#d8e0a0',{dz:.2,lw:.5});}}
  // the flower: petals in a ring behind the head facing you, the head with its jaws
  const fd=g3Nrm([1,0,.15-slam*.4]),fu=[0,0,1],fs=g3Nrm(g3Cross(fd,fu));const pet=10,open=1+R*.25;
  for(let k=0;k<pet;k++){const a=k/pet*Math.PI*2+now*.15,u=g3Nrm(g3Add(g3Mul(fs,Math.cos(a)),g3Mul(g3Cross(fs,fd),Math.sin(a)))),uu=g3Nrm(g3Add(u,g3Mul(fd,-.25)));const v=g3Nrm(g3Cross(uu,fd));
    r3Petal(G,g3Add(head,g3Mul(fd,-1.2)),uu,v,8.6*open,4.6,k%2?L.petal:L.petal2||L.petal,{dz:-2.2,vein:'rgba(255,240,250,.7)'});}
  r3Ell(G,head,3.8,4.6,4.6,L.head,{N:14,dz:.2});
  const mo=.35+slam*.9+(angry?.15+Math.max(0,Math.sin(now*6))*.2:0);G.on(g3Add(head,g3Mul(fd,3.9)),fd,(o,v)=>{const w=3.2*G.Z*Math.max(.45,v),h=1.6*G.Z*mo+.5;
    c.fillStyle='#4a0a10';c.beginPath();c.ellipse(o.x,o.y+1.2*G.Z,w,h,0,0,7);c.fill();c.fillStyle='#fff4e0';for(let i=-2;i<=2;i++){const x=o.x+i*w*.36;c.beginPath();c.moveTo(x-.8,o.y+1.2*G.Z-h);c.lineTo(x,o.y+1.2*G.Z-h+1.8);c.lineTo(x+.8,o.y+1.2*G.Z-h);c.fill();c.beginPath();c.moveTo(x-.8,o.y+1.2*G.Z+h);c.lineTo(x,o.y+1.2*G.Z+h-1.6);c.lineTo(x+.8,o.y+1.2*G.Z+h);c.fill();}
    for(const s of [-1,1]){const e={x:o.x+s*1.6*G.Z*v,y:o.y-1.6*G.Z};c.fillStyle='#ffe040';c.beginPath();c.ellipse(e.x,e.y,.9*G.Z,.6*G.Z,0,0,7);c.fill();c.fillStyle='#1a0a04';c.beginPath();c.arc(e.x,e.y,.32*G.Z,0,7);c.fill();
      c.strokeStyle='#1a3a10';c.lineWidth=1.2;c.beginPath();c.moveTo(e.x-s*1.2*G.Z,e.y-1.2*G.Z);c.lineTo(e.x+s*.8*G.Z,e.y-.5*G.Z);c.stroke();}},.6);
  g3Motes(G,[0,0,hz],5,'rgba(255,190,230,.8)',.7,14,14,.3);
  G.flush();c.restore();return 1;}

/* ---------------- sea beasts ---------------- */
function r3Pool(G,r,col){const {c,pt}=G;G.add(-9e3,()=>{const g=pt(0,0,0);c.save();c.globalAlpha=B3.ga*.85;c.fillStyle=col||'#2a7ab0';c.beginPath();c.ellipse(g.x,g.y,r*G.Z*1.15,r*G.Z*.56,0,0,7);c.fill();
  c.strokeStyle='rgba(220,245,255,.65)';c.lineWidth=1.2;for(let k=0;k<2;k++){const t=(now*.6+k*.5)%1;c.globalAlpha=B3.ga*(1-t)*.8;c.beginPath();c.ellipse(g.x,g.y,r*G.Z*(.55+t*.6),r*G.Z*(.27+t*.3),0,0,7);c.stroke();}c.restore();});}
function drawSea3d(p,B,O){const G=r3Frame(p,B,O),{c,pt,add,mv,raise,slam,angry}=G,L=B.L,K=B.kind,R=Math.max(0,raise);
  c.save();c.lineJoin='round';c.lineCap='round';
  if(K==='kraken'){r3Pool(G,17,'#3a6a9a');const z=4+Math.sin(now*1.5)*.5+R*2-slam*1.5;
    // eight arms out round it on the water, the tips curling; the front pair rise up and slam down
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.39,front=Math.cos(a)>.5,pts=[];for(let i=0;i<=8;i++){const t=i/8,w=Math.sin(now*2.2+k*1.3+t*4)*1.6*t,r=4+t*13,up=front?(R*16*t*t-slam*2*t):0,curl=t>.75?(t-.75)*4:0;
        const aa=a+w*.08+(front?-Math.sign(Math.sin(a))*R*.2*t:0);pts.push([Math.cos(aa)*(r-curl*3)+(front?slam*6*t:0),Math.sin(aa)*(r-curl*3),z-2+Math.max(0,1-t*1.2)*2+up+curl*3.2+Math.abs(w)*.3]);}
      r3Chain(G,pts,3.2,.8,k%2?L.body:L.arm||L.body,{chunk:2,dots:L.spot,dz:G.vis([Math.cos(a),Math.sin(a),0])>0?.5:-3});}
    const hc=[-1+slam*2,0,z+9];r3Ell(G,hc,7.4,7.4,10,L.body,{N:16,n:7,col:(i,j)=>(i===4||i===5)&&(j*7)%5===0?L.spot:null});
    for(const b of [-1,1])G.on([hc[0]+6.4,b*2.6,hc[2]-4],[1,b*.4,0],(o,v)=>{c.fillStyle='#ffe040';c.beginPath();c.ellipse(o.x,o.y,1.8*G.Z*Math.max(.4,v),1.5*G.Z,0,0,7);c.fill();c.strokeStyle=G.OL;c.lineWidth=.9;c.stroke();
      c.fillStyle='#1a0a14';c.fillRect(o.x-1.1*G.Z*v,o.y-.25*G.Z,2.2*G.Z*v,.5*G.Z+(angry?0:.3));},.6);
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2;G.tube([hc[0]+Math.cos(a)*3,Math.sin(a)*3,hc[2]+8.6],[hc[0]+Math.cos(a)*3.6,Math.sin(a)*3.6,hc[2]+11],.9,.1,'#e8d0f0',{lw:.6});}}
  else if(K==='serpent'){r3Pool(G,18,'#2a6aa0');const sw=Math.sin(now*1.4),dip=slam,lift=R;
    // two coils out of the water behind, then the neck rising to the head
    const coil=(x0,x1,hgt,y)=>{const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push([x0+(x1-x0)*t,y+Math.sin(t*Math.PI*2+now)*.6,Math.sin(t*Math.PI)*hgt-1.2]);}return pts;};
    r3Chain(G,coil(-19,-11,7+sw*.6,4),4.4,4.6,L.body,{dz:-1});r3Chain(G,coil(-10,-3,9-sw*.6,-3),4.8,5,L.body,{dz:-.5});
    const neck=[];for(let i=0;i<=9;i++){const t=i/9;neck.push([-1+t*(5+dip*9-lift*2)+Math.sin(t*Math.PI)*-2,Math.sin(now*1.1+t*2)*1.2*t,-1+t*(26+lift*4-dip*14)+Math.sin(t*Math.PI)*dip*4]);}
    r3Chain(G,neck,5.6,4,L.body,{dz:.3});
    // a fin along its back
    for(let i=1;i<9;i+=1){const a=neck[i],b=neck[i+1],d=g3Nrm(g3Sub(b,a)),back=g3Nrm(g3Cross(d,[0,1,0]));const s=g3Add(a,g3Mul(back,-2.2));G.tube(s,g3Add(s,g3Add(g3Mul(back,-2.4),g3Mul(d,-1))),1,.2,L.fin,{dz:-.4,lw:.6});}
    const hd=neck[neck.length-1],dir=g3Nrm(g3Sub(hd,neck[neck.length-3])),fwd=g3Nrm([1+dip*.6,0,-.15-dip*.5]),hc=g3Add(hd,g3Mul(fwd,2.5));
    r3Ell(G,hc,5,3.4,2.8,L.body,{N:12,dz:1});const jaw=.25+dip*1.2+(angry?Math.max(0,Math.sin(now*4))*.3:0);
    r3Ell(G,g3Add(hc,[2.2,0,-2.2-jaw*1.6]),3.8,2.6,1.1,L.belly||L.body,{N:10,dz:.9,n:4});
    for(const b of [-1,1])G.on(g3Add(hc,[2,b*2.6,1]),[.3,b,0],o=>{c.fillStyle='#fff060';c.beginPath();c.ellipse(o.x,o.y,1*G.Z,.6*G.Z,0,0,7);c.fill();c.fillStyle='#1a0a04';c.fillRect(o.x-.15*G.Z,o.y-.5*G.Z,.3*G.Z,1*G.Z);},.8);
    G.on(g3Add(hc,[4.6,0,-1.2]),[1,0,0],o=>{c.fillStyle='#fff';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(o.x+i*1.2*G.Z-.6,o.y);c.lineTo(o.x+i*1.2*G.Z,o.y+1.4*G.Z);c.lineTo(o.x+i*1.2*G.Z+.6,o.y);c.fill();}},.95);
    for(const [k,col] of [[-1.6,'#ff7aa0'],[0,'#ffd050'],[1.6,'#7ae0ff']]){const b0=g3Add(hc,[-1,k,2.2]);G.tube(b0,g3Add(b0,[-1.4,k*.6,3.6]),1,.6,col,{dz:1.3,lw:.7});G.tube(g3Add(b0,[-.7,k*.3,1.8]),g3Add(b0,[-.2,k*1.2,3.4]),.7,.3,col,{dz:1.3,lw:.6});}}
  else if(K==='jelly'){const pulse=Math.sin(now*2.2),z=17+Math.sin(now*1.3)*1.4+R*3-slam*2,sq=1+pulse*.06+slam*.25,rr=8.4*(1+pulse*-.04+slam*.12);
    {const g=pt(0,0,0);c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(g.x,g.y,12*G.Z,5.4*G.Z,0,0,7);c.fill();}
    // long tentacles drifting under the bell
    add(pt(0,0,z).d-.5,()=>{c.save();c.lineCap='round';for(let k=0;k<12;k++){const a=k/12*Math.PI*2,r0=rr*.8;const P=[];for(let i=0;i<=8;i++){const t=i/8;P.push(pt(Math.cos(a)*r0*(1-t*.35)+Math.sin(now*1.6+k+t*5)*1.6*t+slam*5*t,Math.sin(a)*r0*(1-t*.35)+Math.cos(now*1.3+k+t*4)*1.2*t,z-1-t*(15+slam*-3)));}
      c.globalAlpha=B3.ga*.75;c.strokeStyle=k%3?'#a8ecff':'#ffb8e8';c.lineWidth=1.4;c.beginPath();P.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();c.fillStyle='#ffffff';for(let i=2;i<=8;i+=3){c.beginPath();c.arc(P[i].x,P[i].y,.6,0,7);c.fill();}}c.restore();});
    const core=[0,0,z+2.2];add(pt(...core).d,()=>{const o=pt(...core);B3.glow(c,o,(10+pulse*2)*G.Z,'rgba(255,150,220,.8)',.7);});
    const rings=[];for(let k=0;k<=6;k++){const f=Math.PI/2*(1-k/6);rings.push({h:z+Math.sin(Math.PI/2-f)*6.4*sq,r:Math.max(.05,Math.cos(Math.PI/2-f))*rr});}rings[0].dh=(a,j)=>j%2?-1.2:0;
    G.lathe(rings,{N:18,base:L.body,alpha:.78,lit:.05});
    G.on([rr*.9,0,z+2.4],[1,0,.3],(o,v)=>{c.fillStyle='#2a5a7a';for(const s of [-1,1]){c.beginPath();c.ellipse(o.x+s*1.8*G.Z*v,o.y,.5*G.Z,.35*G.Z,0,0,7);c.fill();}c.strokeStyle='#2a5a7a';c.lineWidth=.8;c.beginPath();c.arc(o.x,o.y+.6*G.Z,.9*G.Z,.3,2.8);c.stroke();},1.4);
    for(const [a,col,h] of [[-1.2,'#ff7aa0',5],[-.4,'#ffd050',6.4],[.4,'#ff9a50',6],[1.2,'#7ae0ff',5]]){const b0=[Math.cos(a)*2.6-1,Math.sin(a)*3.4,z+6.2*sq];G.tube(b0,g3Add(b0,[0,Math.sin(a)*1.4,h]),1.2,.7,col,{dz:2,lw:.7});G.tube(g3Add(b0,[0,Math.sin(a)*.6,h*.55]),g3Add(b0,[0,Math.sin(a)*2.6,h*.85]),.8,.4,col,{dz:2,lw:.6});}
    g3Motes(G,[0,0,z-6],6,'rgba(200,245,255,.8)',.8,18,14,.3);}
  G.flush();c.restore();return 1;}

Object.assign(BOSS3D,{
  scarabqueen:{yeti:true,bug:true,kind:'beetle',OL:'#0c1a24',len:17,legs:[[6,4.4,7.2,7,4,9],[1,5,7.2,8,0,9.4],[-5,5,7.2,7.5,-4,9]],legW:1.9,
    L:{body:'#2a5a8a',dark:'#1e3e60',trim:'#e8c050',leg:'#1a2e44'},motes:'rgba(255,220,110,.8)'},
  mirematriarch:{yeti:true,bug:true,kind:'mantis',OL:'#0e1a0a',len:16,legs:[[0,1.6,9,6,3,14],[-4,1.8,9,7,-5,13.5]],legW:1.2,
    L:{body:'#5a9a3a',dark:'#3a6a24',leg:'#4a8a2e'},motes:'rgba(170,230,120,.7)'},
  dunetyrant:{yeti:true,bug:true,kind:'scorpion',OL:'#2a1608',len:18,legs:[[5,4.4,5.5,6,4,8],[2,5,5.5,7,1.5,8.4],[-1.5,5,5.5,7,-1.5,8.4],[-5,4.6,5.5,6.4,-4.5,8]],legW:1.5,
    L:{body:'#b88a4a',dark:'#8a6230',claw:'#c8964e',leg:'#9a7238',sting:'#5aff6a'}},
  thornmother:{yeti:true,plant:true,OL:'#10200a',L:{stem:'#3f7a2a',leaf:'#4e9a34',head:'#2e6a24',petal:'#e86aa8',petal2:'#f48ac0'}},
  krakenmatron:{yeti:true,sea:true,kind:'kraken',OL:'#1e0a24',L:{body:'#7a3a8a',arm:'#8a46a0',spot:'#c08ad8'}},
  leviathan:{yeti:true,sea:true,kind:'serpent',OL:'#08182a',L:{body:'#2a6aa8',belly:'#8ac8e8',fin:'#5ab8e8'}},
  reefmatriarch:{yeti:true,sea:true,kind:'jelly',OL:'#1a4a6a',L:{body:'#7ad4f0'}},
  orchidra:{yeti:true,robe:true,OL:'#3a1440',float:9,rag:true,hr:2.8,bell:3.6,robe:[[0,7.6],[3,6],[7,3.6],[11,2.8],[14,3.4]],
    L:{robe:'#d86ad8',skin:'#f4eaf8',sleeve:'#4e9a3a',hand:'#6ab84a'},eyes:{col:'#5a2a6a',r:.6},mouth:'#a06aa0',castGlow:'rgba(255,150,240,.9)',
    deco:G=>{const {hc,base,lean,c}=G;
      // stalk legs down to the ground
      for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.6,pts=[];for(let i=0;i<=5;i++){const t=i/5;pts.push([lean*.3+Math.cos(a)*(2+t*7),Math.sin(a)*(2+t*7),base+2-t*(base+1)+Math.sin(t*Math.PI)*3]);}r3Chain(G,pts,1.6,.7,'#3e8a2e',{chunk:2,dz:G.vis([Math.cos(a),Math.sin(a),0])>0?.5:-2});}
      // the orchid hat: big petals fanned up behind the head, a lip petal in front
      for(const [a,l,w,col] of [[-1.1,8,4.4,'#e88ae8'],[-.4,9.4,5,'#f0a8f0'],[.4,9.4,5,'#f0a8f0'],[1.1,8,4.4,'#e88ae8'],[0,7,4,'#d860d8']]){const u=g3Nrm([-.35,Math.sin(a),Math.cos(a)+.2]),v=g3Nrm(g3Cross(u,[1,0,0]));r3Petal(G,[hc[0]-1,0,hc[2]+1.6],u,v,l,w,col,{dz:-1.5,vein:'rgba(255,255,255,.6)'});}
      r3Petal(G,[hc[0]+.8,0,hc[2]+2.2],g3Nrm([.5,0,.6]),[0,1,0],4.4,3.4,'#ffd0f8',{dz:2,vein:'rgba(200,90,200,.7)'});
      g3Motes(G,[0,0,hc[2]],6,'rgba(255,190,250,.8)',.7,16,14,.3);}},
  gloomking:{yeti:true,robe:true,noHead:true,OL:'#1a0e24',float:0,hr:3,bell:3.8,robe:[[0,7.4],[5,7],[10,6.6],[15,6.2]],
    L:{robe:'#d8c8e0',sleeve:'#c8b8d8',hand:'#e0d4e8',cape:'#8a1a3a'},castGlow:'rgba(200,140,255,.95)',
    staff:{hand:1,len:24,col:'#6a4a2a',orb:'rgba(190,120,255,.95)',orbCol:'#d8b0ff'},
    deco:G=>{const {top,lean,c,base,angry}=G;
      // the stern face on the stem
      G.on([lean*.8+7.2,0,base+9],[1,0,0],(o,v)=>{c.strokeStyle='#4a3a5a';c.lineWidth=1.4;for(const s of [-1,1]){c.beginPath();c.moveTo(o.x+s*3.4*G.Z*v,o.y-2.6*G.Z);c.lineTo(o.x+s*.8*G.Z*v,o.y-(angry?1.6:2)*G.Z);c.stroke();c.fillStyle='#2a1a3a';c.beginPath();c.arc(o.x+s*2*G.Z*v,o.y-1.1*G.Z,.6*G.Z,0,7);c.fill();}
        c.beginPath();c.moveTo(o.x-1.6*G.Z*v,o.y+1.8*G.Z);c.quadraticCurveTo(o.x,o.y+1.1*G.Z,o.x+1.6*G.Z*v,o.y+1.8*G.Z);c.stroke();},.8);
      // the cap: a wide purple dome with pale spots, gills underneath
      const cz=top+1.5,cr=13;G.lathe([{h:cz-.4,r:cr*.55,ox:lean},{h:cz,r:cr,ox:lean,col:'#3a1e52'},{h:cz+2.6,r:cr*.96,ox:lean},{h:cz+6,r:cr*.78,ox:lean},{h:cz+8.6,r:cr*.5,ox:lean},{h:cz+9.6,r:cr*.18,ox:lean}],{N:20,base:'#5a2e82',dz:2,
        col:(i,j)=>i>=2&&((j*7+i*3)%9===0)?'#c8a8e8':null});
      G.crown([lean,0,cz+9],3.4,3,'#e8c040','#e03a4a',{tall:true});
      g3Motes(G,[0,0,cz+2],7,'rgba(200,150,255,.7)',1,16,18,.3);}},
  marshhag:{yeti:true,robe:true,OL:'#0e140a',float:0,rag:true,hr:3,bell:4,robe:[[0,8.4],[6,7],[12,5.8],[17,5.6],[20,5.8]],
    L:{robe:'#3e4a2a',hood:'#4a5632',sleeve:'#3a4426',hand:'#8a9a5a'},hood:{dark:'#141a0c'},
    eyes:{col:'#e8ff80',glow:'rgba(200,255,90,.85)',r:.6},castGlow:'rgba(170,255,120,.9)',
    staff:{hand:1,len:28,col:'#5a4024',lantern:'rgba(180,255,140,.9)'},
    deco:G=>{const {hc,c}=G;
      // a long crooked nose out of the hood, and a toad sitting on top of it
      G.on([hc[0]+4.4,0,hc[2]-1],[1,0,0],(o,v)=>{c.fillStyle='#8a9a5a';c.strokeStyle=G.OL;c.lineWidth=.9;c.beginPath();c.moveTo(o.x-.8*G.Z,o.y-1.4*G.Z);c.quadraticCurveTo(o.x+2.4*G.Z*v,o.y,o.x+1.2*G.Z*v,o.y+1.6*G.Z);c.lineTo(o.x-.6*G.Z,o.y+.6*G.Z);c.closePath();c.fill();c.stroke();},2);
      const td=[hc[0]-.6,0,hc[2]+5.2];r3Ell(G,td,2.6,2.2,1.6,'#6a9a3a',{N:10,n:4,dz:1});for(const b of [-1,1])G.ball(g3Add(td,[1.4,b*1.2,1.4]),.7,'#e8e060',{dz:1.3,lw:.6});
      g3Motes(G,[0,0,G.base+1],6,'rgba(120,150,80,.5)',2,12,12,.25);}}});
Object.assign(B3_TOP,{scarabqueen:30,mirematriarch:36,dunetyrant:34,thornmother:44,krakenmatron:36,leviathan:48,reefmatriarch:46,orchidra:44,gloomking:46,marshhag:42});
Object.assign(B3_ATK,{scarabqueen:'gore',mirematriarch:'smash',dunetyrant:'smash',thornmother:'smash',krakenmatron:'smash',leviathan:'smash',reefmatriarch:'smash',orchidra:'smash',gloomking:'smash',marshhag:'smash'});
Object.assign(B3_HITCOL,{scarabqueen:'#ffe080',mirematriarch:'#b8f090',dunetyrant:'#e0c080',thornmother:'#ff9ad0',krakenmatron:'#d0a0ff',leviathan:'#a8e4ff',reefmatriarch:'#c0f4ff',orchidra:'#ffb0f4',gloomking:'#d0a0ff',marshhag:'#c0ff90'});
{const _dy=drawYeti3d;drawYeti3d=function(p,B,O){return B.bug?drawBug3d(p,B,O):B.plant?drawThorn3d(p,B,O):B.sea?drawSea3d(p,B,O):_dy.apply(this,arguments);};}
