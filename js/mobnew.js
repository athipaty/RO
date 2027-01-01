"use strict";
/* ================= the monsters of the first maps drawn anew (owner request) =================
   Greenmoss Meadow, Windwhistle Heights and Willowmere Farms: 13 ordinary monsters in the manner of the new heroes and
   bosses. Round shaded shapes, a thin outline in a dark tone of their own colour, a face that can be read, a shadow that
   fits. They turn with their heading: a feature sits on a ball at an angle (mfAt), so eyes, spots and moss slide round it;
   heading towards you or sideways the face stays in view, heading away you see the back.
   Drawn inside drawMob3d (js/mob3d.js), so the pose book, the far pictures and the resting on slow phones work as before.
   Same size, speed and numbers: looks only. window.MOB_OLDART shows the drawing before. */
const MF={white:false,TAU:Math.PI*2,rig:new Set(['hopper','ridgeram'])},MFN={};
const MF_W=(w=>[w[0],w[0],w[0],w[1],w[3],w[4]])(haRamp('#ffffff')); // the flash of a hit: white with a soft outline
const mfR=h=>MF.white?MF_W:haRamp(h);
const MF_ST=[[0,1],[.34,2],[.68,2],[1,3]];
function mfBall(x,y,rx,ry,R,lw=1,rot=0){ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot);ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,7);const g=ctx.createRadialGradient(-rx*.4,-ry*.5,0,-rx*.1,-ry*.12,Math.max(rx,ry)*1.18);g.addColorStop(0,R[1]);g.addColorStop(.5,R[2]);g.addColorStop(.86,R[3]);g.addColorStop(1,R[3]);ctx.fillStyle=g;ctx.fill();if(lw){ctx.strokeStyle=R[5];ctx.lineWidth=lw;ctx.stroke();}ctx.restore();}
function mfShape(p,R,box,lw=1,st){ha(p,R,box,lw,st||MF_ST);}
function mfDot(x,y,rx,ry,col,rot=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,7);ctx.fillStyle=col;ctx.fill();}
function mfGlint(x,y,rx,ry,rot=-.6,a=.6){const g=ctx.globalAlpha;ctx.globalAlpha=g*a;mfDot(x,y,rx,ry,'#ffffff',rot);ctx.globalAlpha=g;}
function mfShadow(rx,ry,x=0){mfDot(x,.4,rx,ry||rx*.34,'rgba(14,24,18,.3)');}
function mfLeaf(x,y,a,l,w,R,lw=.9){ctx.save();ctx.translate(x,y);ctx.rotate(a);mfShape([[0,0],[l*.28,-w,l*.72,-w*.8,l,0],[l*.72,w*.8,l*.28,w,0,0]],R,[0,-w,0,w],lw);haL([[l*.08,0],[l*.8,0]],R[3],.7);ctx.restore();}
// a point on a ball: az from the nose (towards its right hand), el up from the middle; [x, y, how much it faces you]
function mfAt(v,az,el,rx,ry,x=0,y=0){const a=v.th+az;return [x+rx*Math.cos(el)*Math.sin(a),y-ry*Math.sin(el)+ry*.2*Math.cos(el)*Math.cos(a),Math.cos(a)*Math.cos(el)+Math.sin(el)*.45];}
function mfEyes(v,x,y,rx,ry,E={}){if(v.bk)return;const {az=.46,el=.05,w=2.3,h=3.2,iris='#e08a2a',line='#1c1420',brow}=E,shut=MF.shut||!v.al&&(v.t+v.ph*7)%3.7<.13;
  for(const k of [-1,1]){const q=mfAt(v,k*az,el,rx,ry,x,y),z=Math.cos(v.th+k*az);if(z<.1)continue;const W=w*Math.min(1,.38+z*.68);
    if(shut){haL([[q[0]-W,q[1]],[q[0],q[1]+1.5,q[0]+W,q[1]]],line,1.1);continue;}
    mfDot(q[0],q[1],W+.55,h+.55,line);mfDot(q[0]+v.sn*.5,q[1]+h*.24,W*.72,h*.6,v.al?'#ff8a2a':iris);mfDot(q[0]+v.sn*.6,q[1]+h*.12,W*.4,h*.42,line);mfDot(q[0]-W*.28,q[1]-h*.42,W*.36,h*.27,'#fff');mfDot(q[0]+W*.38,q[1]+h*.46,W*.2,h*.14,'#fff');
    if(v.al||brow){const b=v.al?1:.35;haL([[q[0]+k*(W+1.2),q[1]-h-.4-b*1.1],[q[0]-k*(W+.5),q[1]-h*.55+b*.5-.6]],line,1.7);}}}
function mfMouth(v,x,y,rx,ry,el=-.32,line='#2a141c',o=0){if(v.bk)return;const q=mfAt(v,0,el,rx,ry,x,y),w=1.9*Math.max(.55,v.cs);if(v.al||o){ctx.beginPath();ctx.ellipse(q[0],q[1]+.3,w,1.7,0,0,7);ctx.fillStyle='#5c1824';ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=.8;ctx.stroke();mfDot(q[0],q[1]+1.2,w*.6,.6,'#f0707c');}else haL([[q[0]-w,q[1]-.4],[q[0],q[1]+1.5,q[0]+w,q[1]-.4]],line,1);}
function mfCheeks(v,x,y,rx,ry,col,az=.92,el=-.22){if(v.bk)return;for(const k of [-1,1]){const q=mfAt(v,k*az,el,rx,ry,x,y),z=Math.cos(v.th+k*az);if(z>.12)mfDot(q[0],q[1],1.9*Math.min(1,z+.35),1.15,col);}}
// a leg from the hip to the foot with a knee; a small foot
function mfLeg(hx,hy,kx,ky,fx,fy,w,R){for(const [c,l] of [[R[5],w+1.5],[R[2],w]]){haPath([[hx,hy],[kx,ky],[fx,fy]]);ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke();}}
// what every one needs: heading, step, breath
function drawMobNew(m,o,p){const f=MFN[m.d.id],pb=m._m3==='pb:gen',tp=performance.now()/1000,dt=Math.min(.1,Math.max(0,tp-(m._mfT??tp)));m._mfT=tp;
  let a=m._mfA??p.head,d=p.head-a;while(d>Math.PI)d-=MF.TAU;while(d<-Math.PI)d+=MF.TAU;a+=d*(pb?1:1-Math.exp(-dt*12));m._mfA=a;
  const T=Math.atan2(Math.cos(a)-Math.sin(a),Math.cos(a)+Math.sin(a)),s=T<0?-1:1,A=Math.abs(T),th=A<1.95?s*A*.56:s*(Math.PI-(Math.PI-A)*.6),go=!!p.moving,rig=MF.rig.has(m.d.id);
  if(go&&!pb)m._mfC=(m._mfC||0)+dt*(rig?Math.max(1.1,Math.min(2.6,Math.hypot(m._m3vx||0,m._m3vy||0)/32)):1/1.02);
  const v={th,sn:Math.sin(th),cs:Math.cos(th),bk:Math.cos(th)<0,f:Math.sin(th)<0?-1:1,go,al:!!m.aggroed||m.state==='chase',c:go?(pb?(rig?now%1:now/1.02):m._mfC||0):0,t:now,ph:(m.ph||0)%6.28},u=Math.max(.8,(m.d.size||14)/14),c=ctx;
  v.w=v.c*MF.TAU;v.br=Math.sin(v.t*2.618+v.ph); // two and a half breaths in the pose book's 2.4 s
  const own=Object.prototype.hasOwnProperty.call(c,'stroke')?c.stroke:null,fl=HA.flat;if(own)delete c.stroke; // these outlines are thin already
  HA.flat=false;MF.white=!!o.flash;c.save();try{c.translate(o.x,o.y);c.scale(u,u);c.lineJoin='round';c.lineCap='round';f(v,m);}finally{c.restore();HA.flat=fl;MF.white=false;if(own)c.stroke=own;}return true;}

/* ---- Sproutling: a green bulb in a collar of leaves, two seed leaves on top ---- */
MFN.sproutling=v=>{const G=mfR('#86cf52'),L=mfR('#4ca83c'),air=v.go?Math.abs(Math.sin(v.w)):0,sq=v.go?(.5-air)*.16:v.br*.025;mfShadow(12-air*2.5);ctx.translate(0,-air*7);ctx.scale(1+sq,1-sq);
  const ring=b=>{for(let i=0;i<7;i++){const a=v.th+i*MF.TAU/7+.45,s=Math.sin(a),z=Math.cos(a);if((z<0)===b)mfLeaf(s*7,-3.4+z*1.6,Math.atan2(1.5+z*2.6-(b?3.4:0),s*9),8.6-Math.abs(z)*1.6,3,L);}};ring(true);
  mfShape([[-12,-10],[-12.4,-2.6,-6.4,-.6,0,-.6],[6.4,-.6,12.4,-2.6,12,-10],[11.6,-17.4,5.4,-19.6,1.8,-23.6],[0,-25,-1.8,-23.6],[-5.4,-19.6,-11.6,-17.4,-12,-10]],G,[-9,-20,9,0],1);
  for(const az of [-1.5,-.75,0,.75,1.5,3.1]){const z=Math.cos(v.th+az);if(z<.15)continue;const x=Math.sin(v.th+az);haL([[x*1.6,-22.4],[x*10,-18,x*11,-13]],G[3],.8);}
  mfGlint(-5.4,-15.4,2.4,3.8,.5,.5);ring(false);mfCheeks(v,0,-10,11,10,'rgba(240,120,110,.55)');mfEyes(v,0,-10,11,10,{iris:'#6a4a1a'});mfMouth(v,0,-10,11,10);
  const w=Math.sin(v.t*2.618+v.ph)*1.2-(v.go?Math.cos(v.w*2)*1.4:0),X=w,Y=-31;haL([[0,-23.4],[-w*.4,-27,X,Y]],L[5],3.2);haL([[0,-23.4],[-w*.4,-27,X,Y]],L[2],1.7);
  const e=.42+.58*Math.abs(v.cs),up=.42-(v.go?(1-air)*.3:v.br*.06);mfLeaf(X,Y,Math.PI+up,12*e,4.4,L);mfLeaf(X,Y,-up,12*e,4.4,L);};

/* ---- Hopper: a round brown hare with tall ears ---- */
MFN.hopper=v=>{const C=mfR('#cf965c'),B=mfR('#fbeed8'),I=mfR('#f2a59a'),air=v.go?Math.max(0,Math.sin(v.w)):0,st=v.go?Math.cos(v.w):0;mfShadow(11.5-air*3);ctx.translate(0,-air*9);
  const s=v.sn,bx=-s*4.6,hx=s*5,hy=-20.5+(v.go?-st*1.2:v.br*.5)+(v.bk?1.5:0);
  const tail=()=>{const q=mfAt(v,Math.PI,.1,10,8,bx,-9);mfBall(q[0],q[1],3.8,3.6,B,.9);},
    foot=(k,f)=>{const a=v.th+k*(f?.55:1.15),r=f?8:9,z=Math.cos(a),x=bx+Math.sin(a)*r+(f?s*3:0),y=-1.5+z*2.2;if(f){mfBall(x,y+(air?-1+st*1.6:0),2.5,2.1,C,.9);return;}mfBall(x-s*air*4,y+air*2.4,4.7,2.5,C,.95,s*air*.6);mfDot(x-s*air*4+s*2.6,y+air*2.4+.3,1.5,1.4,B[2]);},
    body=()=>{for(const k of [-1,1])if(Math.cos(v.th+k*1.15)<0)foot(k,0);mfBall(bx,-9.4,9.6+Math.abs(s)*1.6,8.6,C);if(!v.bk){const q=mfAt(v,0,-.05,8.4,7,bx,-8.6);mfDot(q[0],q[1],5*Math.max(.5,v.cs),5.4,B[2]);}for(const k of [-1,1])foot(k,1);for(const k of [-1,1])if(Math.cos(v.th+k*1.15)>=0)foot(k,0);},
    head=()=>{for(const k of v.f>0?[-1,1]:[1,-1]){ctx.save();ctx.translate(hx+k*4.2*Math.abs(v.cs)-s*2.6,hy-6);ctx.rotate(k*(.2+(v.al?-.08:.05))*Math.abs(v.cs)-s*(.36+air*.5)+Math.sin(v.t*2.618+v.ph+k)*.04);
        mfShape([[-2.9,1],[-5,-8,-3.4,-17,0,-19.5],[3.4,-17,5,-8,2.9,1]],C,[-4,-14,4,0],1);if(!v.bk)haPath([[-1.2,0],[-2.8,-8,-1.8,-14,0,-16],[1.8,-14,2.8,-8,1.2,0]]),ctx.fillStyle=I[2],ctx.fill();ctx.restore();}
      mfBall(hx,hy,10,8.9,C);mfGlint(hx-4.6,hy-4.8,2.5,1.5,-.6,.35);if(v.bk)return;const q=mfAt(v,0,-.34,8.6,8,hx,hy),z=Math.max(.6,v.cs);
      for(const k of [-1,1])mfDot(q[0]+k*2.2*z,q[1]+.4,2.9*z,2.5,B[2]);mfDot(q[0],q[1]+2.4,1.5*z,1.2,'#fff');haL([[q[0],q[1]-1],[q[0],q[1]+1]],C[5],.7);for(const k of [-1,1])haL([[q[0],q[1]+1],[q[0]+k*1.4*z,q[1]+2.3,q[0]+k*2.8*z,q[1]+1.2]],C[5],.8);
      mfShape([[q[0]-1.7*z,q[1]-2.4],[q[0]+1.7*z,q[1]-2.4],[q[0],q[1]-.5]],I,[q[0],q[1]-3,q[0],q[1]],.7);mfEyes(v,hx,hy,9.6,8.6,{az:.66,iris:'#8a4a1c'});};
  if(v.bk){head();body();tail();}else{tail();body();head();}};

/* ---- shelled crawlers: Mossbug, Scree Beetle, Crop Weevil ---- */
function mfBug(v,O){const {S,H,L,rx=14.5,ry=13,eye='#f0b030',legW=2}=O,s=v.sn,y0=-5.4+(v.go?Math.abs(Math.sin(v.w*2))*-.8:v.br*.25),RX=rx*(.84+.16*Math.abs(s)),bx=-s*3.4,hx=bx+s*(RX+1),hy=y0-1.6+v.cs*4.4;mfShadow(RX+3,5.4,bx*.5);
  const leg=(k,i)=>{const a=v.th+k*1.57-k*i*.56,sa=Math.sin(a),z=Math.cos(a),ph=v.w*2+i*2.1+(k>0?Math.PI:0),u=v.go?Math.max(0,Math.sin(ph))*2.6:0,w=v.go?Math.cos(ph)*2:0;mfLeg(bx+sa*RX*.7,y0+z*2,bx+sa*(RX+2.6),y0-4+z*2.6-u,bx+sa*(RX+4.6)+w*s,-.8+z*4-u,legW,L);};
  for(const b of [true,false])for(const i of [-1,0,1])for(const k of [-1,1])if((Math.cos(v.th+k*1.57-k*i*.56)<0)===b)leg(k,i);
  const head=()=>{for(const k of [-1,1]){const x=hx+k*2.8*Math.abs(v.cs)+s*2,w=Math.sin(v.t*2.618+k+v.ph)*.8;if(!O.snout){haL([[x,hy-4.6],[x+k*2+s*3,hy-10,x+k*4.4*Math.abs(v.cs)+s*6+w,hy-11.6]],H[5],1.6);mfDot(x+k*4.4*Math.abs(v.cs)+s*6+w,hy-11.6,1.5,1.5,H[2]);}}
      mfBall(hx,hy,7.4,6.6,H);if(O.head)O.head(v,hx,hy);mfGlint(hx-3,hy-3.4,1.9,1.1,-.5,.4);mfEyes(v,hx,hy,7,6.2,{az:.62,el:.1,w:2.1,h:2.7,iris:eye});if(!O.snout)mfMouth(v,hx,hy,7,6.4,-.5);};
  if(v.bk)head();
  mfShape([[bx-RX,y0+1],[bx-RX,y0-ry*1.32,bx+RX,y0-ry*1.32,bx+RX,y0+1],[bx+RX*.8,y0+5,bx-RX*.8,y0+5,bx-RX,y0+1]],S,[bx-RX*.7,y0-ry,bx+RX*.6,y0+4],1.05);
  haL([[bx-RX+1,y0+1.2],[bx-RX*.7,y0+4,bx,y0+4],[bx+RX*.7,y0+4,bx+RX-1,y0+1.2]],S[4],1);
  const at=(az,el)=>mfAt(v,az,el,RX*.98,ry*.99,bx,y0);
  {const a=v.bk?Math.PI:0,P=[];for(let i=0;i<=5;i++){const q=at(a,.12+i*.3);P.push([q[0],q[1]]);}haL(P,S[4],1.1);}
  if(O.deco)O.deco(v,at,S,bx,y0,RX);if(!v.bk)head();}
MFN.mossbug=v=>mfBug(v,{S:mfR('#5f8f3c'),H:mfR('#86663e'),L:mfR('#5a4228'),deco(v,at,S,bx,y0){const M=mfR('#8fcf4c'),D=mfR('#5fae3c');
  for(const q of [[0,1.5,6.4],[.9,.95,4.6],[-.9,.95,4.6],[2.3,.95,4.8],[-2.3,.95,4.8],[1.6,.5,3],[-1.6,.5,3],[3.1,.6,3.4]].map(([a,e,r])=>[...at(a,e),r]).filter(q=>q[2]>-.05).sort((a,b)=>b[1]*-1+a[1]))mfBall(q[0],q[1]+1,q[3],q[3]*.72,q[3]>4.7?M:D,.9);
  for(const [a,e,c] of [[.5,1.05,'#ffffff'],[-1.3,.95,'#ffd0e0'],[2.7,1.05,'#ffffff'],[-2.6,.8,'#fff0a0']]){const q=at(a,e);if(q[2]<.05)continue;for(let i=0;i<5;i++){const g=i*1.257-.3;mfDot(q[0]+Math.cos(g)*1.6,q[1]+Math.sin(g)*1.3,1.15,1,c);}mfDot(q[0],q[1],1,.9,'#f0a820');}
  const w=v.br*.12;mfLeaf(bx,y0-14,-1.9+w,8,2.1,M);mfLeaf(bx,y0-14,-1.1+w,6.4,1.9,D);}});
MFN.screebeetle=v=>mfBug(v,{S:mfR('#7d8494'),H:mfR('#4a4f60'),L:mfR('#3c404e'),legW:2.3,eye:'#ffc040',head(v,x,y){if(v.bk)return;const N=mfR('#d8cdb4'),q=mfAt(v,0,.5,7,6.4,x,y),a=v.sn*4.6;mfShape([[q[0]-2.2,q[1]+1],[q[0]-1+a*.4,q[1]-5,q[0]+a+.4,q[1]-9.5],[q[0]+2+a*.5,q[1]-4,q[0]+2.2,q[1]+1]],N,[q[0]-2,q[1]-8,q[0]+3,q[1]],.9);},
  deco(v,at,S){const A=mfR('#a7aebc'),B=mfR('#8b8fa6'),M=mfR('#7fae58');
    for(const q of [[3.14,.35,5.2,A],[2.1,.45,5,B],[-2.1,.45,5,A],[1.05,.5,4.8,A],[-1.05,.5,4.8,B],[2.6,.95,5.4,B],[-.5,1,5,A],[.4,1.45,6,B]].map(([a,e,r,R],i)=>[...at(a,e),r,R,i]).filter(q=>q[2]>.02).sort((a,b)=>b[1]-a[1])){const [x,y,,r,R,i]=q,k=(i%3-1)*.6;ctx.save();ctx.translate(x,y);ctx.rotate(k*.3);mfShape([[-r,r*.35],[-r*.75,-r*.5],[r*.1,-r*.8],[r*.95,-r*.35],[r*.85,r*.45],[-r*.2,r*.7]],R,[-r,-r,r,r],.9,[[0,0],[.4,1],[1,3]]);haL([[-r*.6,-r*.15],[r*.1,-r*.4],[r*.75,-r*.1]],R[0],.8);ctx.restore();}
    const q=at(1.7,.8);if(q[2]>.1){mfBall(q[0],q[1],2.6,1.7,M,.7);}}});
MFN.cropweevil=v=>mfBug(v,{S:mfR('#e0a23c'),H:mfR('#a8662c'),L:mfR('#6a4222'),ry:12,snout:1,eye:'#5a3414',head(v,x,y){const N=mfR('#8a4f24'),q=mfAt(v,0,-.15,6.6,6,x,y),X=q[0]+v.sn*8,Y=q[1]+3+v.cs*3.4;if(v.bk)return;
    const W=mfR('#f2cc58');for(const [c,l] of [[W[5],1.7],[W[3],.9]])haL([[X-5,Y+1.6],[X+6,Y-1.4]],c,l);for(let i=0;i<3;i++)for(const k of [-1,1])mfBall(X+4.6+i*2.3,Y-1.2-i*.6+k*1.2,1.7,1.05,W,.55,-.3+k*.5);
    for(const [c,l] of [[N[5],5],[N[2],3.6]])haL([[q[0],q[1]],[q[0]+v.sn*6,q[1]-1.6,X,Y]],c,l);haL([[q[0]-.6,q[1]-.6],[q[0]+v.sn*5,q[1]-2.4,X-.6,Y-1]],N[1],.9);for(const k of [-1,1]){haL([[(q[0]+X)/2,(q[1]+Y)/2-1],[(q[0]+X)/2+k*3.4,(q[1]+Y)/2-4.4],[(q[0]+X)/2+k*5.4+v.sn*2,(q[1]+Y)/2-3]],N[5],1);mfDot((q[0]+X)/2+k*5.4+v.sn*2,(q[1]+Y)/2-3,1.1,1.1,N[2]);}},
  deco(v,at,S){for(const az of [-2.6,-2,-1.4,-.75,.75,1.4,2,2.6]){const P=[];for(let i=0;i<5;i++){const q=at(az,.08+i*.27);if(q[2]>.08)P.push([q[0],q[1]]);}if(P.length>1)haL(P,S[3],.9);for(let i=0;i<4;i++){const q=at(az+.32,.2+i*.27);if(q[2]>.15)mfDot(q[0],q[1],.7,.7,S[4]);}}const q=at(-v.th-.6,.85);mfGlint(q[0],q[1],4,1.7,-.45,.55);}});

/* ---- Puffcap: a rosy mushroom that puffs its spores ---- */
MFN.puffcap=v=>{const C=mfR('#ec86b0'),W=mfR('#fff0dc'),st=v.go?Math.sin(v.w*2):0,puff=v.go?0:Math.max(0,Math.sin(v.t*2.618+v.ph));mfShadow(12);
  for(const k of [-1,1]){const a=v.th+k*1.57,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0;mfBall(Math.sin(a)*4.6,-1.7+Math.cos(a)*1.2-l,3.7,2.2,W,.9);}
  ctx.translate(0,-Math.abs(st)*1.2);ctx.rotate(st*.05);
  mfShape([[-6.4,-15],[-8.2,-6,-8.2,-1.6,-4,-1.4],[0,-.6,4,-1.4],[8.2,-1.6,8.2,-6,6.4,-15]],W,[-7,-12,8,0],1);mfCheeks(v,0,-7.4,7.2,6.6,'rgba(240,110,130,.5)',.95,-.3);mfEyes(v,0,-7.4,7.2,6.6,{az:.5,w:1.9,h:2.8,iris:'#a03a6a'});mfMouth(v,0,-7.4,7.2,6.4,-.45);
  const sq=puff*.05,rx=15*(1+sq),top=-31+puff*1.6,y0=-13.4;ctx.beginPath();ctx.ellipse(0,y0,rx*.9,3.6,0,0,7);ctx.fillStyle=W[4];ctx.fill();for(let i=0;i<9;i++){const x=(i/8*2-1)*rx*.8;haL([[x*.55,y0-1],[x,y0+2.6-Math.abs(x)*.09]],W[3],.8);}
  mfShape([[-rx,y0-.4],[-rx-1,top+5,-8,top,0,top],[8,top,rx+1,top+5,rx,y0-.4],[rx*.98,y0+2.4,rx*.66,y0+1.4],[rx*.33,y0+3.4,0,y0+1.8],[-rx*.33,y0+3.4,-rx*.66,y0+1.4],[-rx*.98,y0+2.4,-rx,y0-.4]],C,[-10,top,10,y0],1.05);
  ctx.save();haPath([[-rx,y0-.4],[-rx-1,top+5,-8,top,0,top],[8,top,rx+1,top+5,rx,y0-.4],[0,y0+3,-rx,y0-.4]]);ctx.clip();for(const [a,e,r] of [[.1,.42,3.4],[1.15,.3,2.6],[-1,.34,3],[2.2,.42,3.2],[-2.2,.4,2.8],[3.2,.3,3],[.8,.95,2.7],[-.9,1,2.4],[2.7,1,2.6],[-2.6,1.05,2]]){const q=mfAt(v,a,e,rx*.97,16,0,y0);if(q[2]<.02)continue;const z=Math.max(.45,Math.min(1,q[2]+.2));mfDot(q[0]+.3,q[1]+.4,r*z,r*.8,C[3]);mfDot(q[0],q[1],r*z,r*.8,W[1]);}ctx.restore();mfGlint(-7,top+6,3.2,1.8,-.6,.5);
  const f=(v.t*.417+v.ph*.16)%1;for(let i=0;i<5;i++){const u=(f+i*.2)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*.75*Math.sin(u*Math.PI);mfDot(Math.sin(i*2.4+u*3)*8,top-1-u*9,1.7-u*.8,1.7-u*.8,'#fbe48a');ctx.globalAlpha=g;}};

/* ---- Dewdrop: a drop of water that will not fall ---- */
MFN.dewdrop=v=>{const D=mfR('#4fb4ee'),air=v.go?Math.abs(Math.sin(v.w)):0,sq=v.go?(.45-air)*.24:v.br*.04,sway=v.go?-v.sn*4*air:v.br*1.1;mfShadow(11-air*2.5);if(v.go&&air<.3){const g=ctx.globalAlpha;ctx.globalAlpha=g*(.5-air*1.6);ctx.beginPath();ctx.ellipse(0,.4,13+air*10,4.4+air*3,0,0,7);ctx.strokeStyle='#d4f2ff';ctx.lineWidth=1.1;ctx.stroke();ctx.globalAlpha=g;}
  ctx.translate(0,-air*7);ctx.scale(1+sq,1-sq);const P=[[-11.6,-10],[-11.6,-2.6,-6,-.4,0,-.4],[6,-.4,11.6,-2.6,11.6,-10],[11.6,-18,2.6,-22,sway+1,-30],[sway,-31.6,sway-1,-30],[-2.6,-22,-11.6,-18,-11.6,-10]];
  mfShape(P,D,[-6,-26,6,0],1.05,[[0,0],[.3,1],[.62,2],[1,3]]);ctx.save();haPath(P);ctx.clip();const g=ctx.globalAlpha;ctx.globalAlpha=g*.5;mfDot(2.6,-2.6,8.4,4.6,D[0]);ctx.globalAlpha=g*.4;ctx.beginPath();ctx.ellipse(0,-10.5,9.4,8.4,0,.5,2.4);ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();ctx.globalAlpha=g;ctx.restore();
  mfGlint(-5.8,-14.6,2,4.2,.45,.9);mfDot(-6.6,-8.4,1,1.2,'#ffffff');mfCheeks(v,0,-10,10.6,9.4,'rgba(255,150,190,.5)');mfEyes(v,0,-10,10.6,9.4,{iris:'#2a5ad0'});mfMouth(v,0,-10,10.6,9.4);
  for(let i=0;i<3;i++){const a=v.t*1.309+i*2.09+v.ph,x=Math.cos(a)*14.4,y=-16+Math.sin(a)*3.6+i*2.6-3;if(Math.sin(a)>-.4||v.bk)mfBall(x,y,1.7-i*.25,1.9-i*.25,D,.7);}};

/* ---- Pebblet: a small boulder on two feet under a cap of moss ---- */
MFN.pebblet=v=>{const R=mfR('#a9a39a'),M=mfR('#7fbf4a'),st=v.go?Math.sin(v.w*2):0;mfShadow(12);const q0=(k,l)=>{const a=v.th+k*1.57;return [Math.sin(a)*l,Math.cos(a)];};
  const fist=k=>{const [x,z]=q0(k,13.4),b=v.go?Math.sin(v.w*2+(k>0?0:Math.PI))*2:v.br*.6,y=-9.4+z*2-b-(v.al?2.4:0);ctx.save();ctx.translate(x+v.sn*(b+(v.al?3:0)),y);mfShape([[-4,1.2],[-3.4,-3],[.6,-4.2],[4,-1.8],[3.6,2.6],[-.6,4]],R,[-4,-4,4,4],1,[[0,0],[.45,1],[1,3]]);ctx.restore();};
  for(const k of [-1,1]){const [x,z]=q0(k,5.4),l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.6:0;mfBall(x,-2.2+z*1.2-l,4.4,2.8,mfR('#8a847c'),1);}
  ctx.translate(0,-Math.abs(st)*1.1+v.br*.2);ctx.rotate(st*.05);for(const k of [-1,1])if(q0(k,1)[1]<-.05)fist(k);
  const B=[[-10.4,-5.4],[-12,-13.4],[-8.6,-21],[-1,-24.4],[7.4,-22],[12,-14.6],[10.8,-6],[5,-2.4],[-4.6,-2.2]];mfShape(B,R,[-9,-22,10,-2],1.1);ctx.save();haPath(B);ctx.closePath();ctx.clip();ctx.beginPath();ctx.moveTo(-12,-13);ctx.lineTo(-8,-21.6);ctx.lineTo(-1,-25);ctx.lineTo(1,-18.6);ctx.lineTo(-6,-13.6);ctx.closePath();ctx.fillStyle=R[1];ctx.fill();ctx.beginPath();ctx.moveTo(12.4,-15);ctx.lineTo(11,-5);ctx.lineTo(4.6,-2);ctx.lineTo(6.4,-9.4);ctx.closePath();ctx.fillStyle=R[3];ctx.fill();ctx.restore();
  {const q=mfAt(v,1.15,.1,10.6,10,0,-12);if(q[2]>.2)haL([[q[0]-1,q[1]-4],[q[0]+1,q[1]-1],[q[0]-1,q[1]+1],[q[0]+.6,q[1]+4]],R[4],1);const e=mfAt(v,2.6,0,10.6,10,0,-12);if(e[2]>.2)haL([[e[0]-2,e[1]-4],[e[0]+1,e[1]-1],[e[0]-1,e[1]+2]],R[4],1);}
  mfShape([[-9.4,-19],[-9,-25.4,-3,-27.4,.6,-26.8],[6,-27,10.4,-23,10,-18.2],[8.4,-15.4,6.6,-18.4],[5,-14.6,2.8,-18],[.4,-15,-1.6,-18.4],[-4,-16,-5.4,-18.6],[-7.6,-15.4,-9.4,-19]],M,[-6,-26,6,-16],1);mfGlint(-4,-23.6,2.6,1.2,-.3,.35);{const w=v.br*.1;mfLeaf(1.5,-26,-1.15+w,6.8,2.1,M);mfLeaf(1.5,-26,-2.2+w,5,1.8,M);const q=mfAt(v,-.9,1,9,12,0,-14);if(q[2]>.1){for(let i=0;i<5;i++)mfDot(q[0]+Math.cos(i*1.257)*1.5,q[1]+Math.sin(i*1.257)*1.2,1.1,1,'#fff');mfDot(q[0],q[1],.9,.8,'#f0a820');}}
  mfEyes(v,0,-11.4,10.6,9.4,{iris:'#f0b040',brow:1,w:2.1,h:2.7});mfMouth(v,0,-11.4,10.4,9,-.42);for(const k of [-1,1])if(q0(k,1)[1]>=-.05)fist(k);};

/* ---- Gust Wisp: a little wind with a face ---- */
MFN.gustwisp=v=>{const W=mfR('#c4f0e4'),T=mfR('#6cc8b8'),fy=-18+Math.sin(v.t*2.618+v.ph)*2,s=v.sn;mfShadow(8.5);
  const band=(y,rx,ry,w,o,front)=>{const a=v.t*3.927+o,g=ctx.globalAlpha,A=front?[.12,Math.PI-.12]:[Math.PI+.12,MF.TAU-.12];ctx.globalAlpha=g*(front?.95:.5);for(const [c,l] of [[T[4],w+1.3],[front?W[1]:T[1],w]]){ctx.beginPath();ctx.ellipse(-s*Math.max(0,y)*.12,fy+y,rx,ry,Math.sin(a*.5)*.1,...A);ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke();}ctx.globalAlpha=g;};
  band(10,7.6,2.6,1.9,2,false);band(4,14.4,4.4,2.5,0,false);
  const k=-s*5-(v.go?s*3:0),w=Math.sin(v.t*5.236+v.ph)*1.6;mfShape([[-10.4,fy-1],[-10.6,fy-13,10.6,fy-13,10.4,fy-1],[10,fy+7,4,fy+8.6,3+k*.6,fy+12],[k+w+1,fy+16,k+w*1.5-s*3,fy+16.6],[k-3,fy+13,-4+k*.4,fy+9.4],[-9.6,fy+6,-10.4,fy-1]],W,[-7,fy-10,8,fy+12],1,[[0,0],[.4,1],[.7,2],[1,3]]);
  for(const [a,l,b] of [[-1.25,7,.9],[-1.95,11.5,-.35]]){const x=b*4.4-s*1.6,e=a-s*.45+Math.sin(v.t*2.618+b)*.08;ctx.save();ctx.translate(x,fy-7.6);ctx.rotate(e);mfShape([[0,-3.4],[l*.7,-3.4,l,.4],[l*.86,4,l*.62,2.4],[l*.72,.9,l*.5,1],[l*.24,1.6,0,3.4]],W,[0,-3,0,3],.9,[[0,0],[1,2]]);ctx.restore();}
  haL([[-4,fy-6],[4,fy-8.6,6.6,fy-3.4]],W[3],.8);mfGlint(-5,fy-6,2.4,1.5,-.6,.8);mfCheeks(v,0,fy,10,9,'rgba(250,150,150,.45)');mfEyes(v,0,fy-.6,10,9,{iris:'#1f8aa8'});mfMouth(v,0,fy,10,9,-.34);
  band(4,14.4,4.4,2.5,0,true);band(10,7.6,2.6,1.9,2,true);for(let i=0;i<2;i++){const a=v.t*2.618+i*3.14,x=Math.cos(a)*15.4,z=Math.sin(a);mfLeaf(x,fy+2+z*5-i*4,a*1.5,5.6,1.9,mfR(i?'#e8a83c':'#8fcf4c'),.8);}};

/* ---- Ridge Ram: a ball of wool behind two curled horns ---- */
MFN.ridgeram=v=>{const W=mfR('#f6efe2'),F=mfR('#5b5468'),N=mfR('#dcb878'),s=v.sn,RX=13+Math.abs(s)*3,bx=-s*4.6,by=-15.6+(v.go?-Math.abs(Math.sin(v.w))*1.2:v.br*.3);mfShadow(RX+1,5.6,bx*.4);
  const leg=(az,i)=>{const a=v.th+az,x=bx+Math.sin(a)*RX*.66,z=Math.cos(a),q=v.go?Math.sin(v.w+i*Math.PI):0,l=v.go?Math.max(0,Math.cos(v.w+i*Math.PI))*2.4:0,fx=x+q*3*s,y=-1.6+z*2.6-l;for(const [c,w] of [[F[5],5.2],[F[2],3.7]])haL([[x,by+6],[fx,y-1]],c,w);mfShape([[fx-2.5,y-1.6],[fx+2.5,y-1.6],[fx+3,y+1.6],[fx-3,y+1.6]],mfR('#3a3446'),[fx-2,y-1,fx+3,y+1],.8);};
  const L=[[.55,0],[-.55,1],[Math.PI-.55,1],[Math.PI+.55,0]].sort((a,b)=>Math.cos(v.th+a[0])-Math.cos(v.th+b[0]));for(const l of L)leg(...l);
  const wool=()=>{const P=[];for(let i=0;i<10;i++){const a=i/10*MF.TAU;P.push([bx+Math.cos(a)*(RX-3.4),by+Math.sin(a)*6.8,i%2?4.8:5.4]);}ctx.beginPath();for(const [x,y,r] of P){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,7);}ctx.strokeStyle=W[5];ctx.lineWidth=2.1;ctx.stroke();const g=ctx.createRadialGradient(bx-5,by-7,1,bx,by,RX+4);g.addColorStop(0,'#ffffff');g.addColorStop(.5,W[2]);g.addColorStop(1,W[3]);ctx.fillStyle=g;ctx.fill();ctx.beginPath();ctx.ellipse(bx,by,RX-2,7.6,0,0,7);ctx.fill();
      for(const [a,b,r] of [[-7,-3,2.6],[0,-6,2.8],[6.6,-2.4,2.6],[-3,2.4,2.7],[4,4.4,2.4],[-9,3.6,2]]){ctx.beginPath();ctx.arc(bx+a*RX/14,by+b,r,.4,4.2);ctx.strokeStyle=W[3];ctx.lineWidth=1.1;ctx.stroke();}if(v.bk){mfBall(bx-s*4,by+4,3.4,3.2,W,.9);}},
    head=()=>{const hx=bx+s*(RX+1.6),hy=by-3.4+v.cs*4+(v.al?1.4:0),z=Math.abs(v.cs);const ear=k=>mfBall(hx+k*(6.4*z)-s*2.4,hy+1.6,3,1.7,F,.8,k*.5);
      const horn=k=>{const x=hx+k*(6.6+Math.max(0,z-.8)*11)*z-s*2.2,y=hy-2.6,d=k*v.cs>=0?1:-1;ctx.save();ctx.translate(x,y);ctx.scale(d*(.72+.28*z),1);const C=[];for(let i=0;i<=16;i++){const u=i/16,a=-2.3+u*5.2,r=6.4-u*3.2;C.push([1.4+Math.cos(a)*r,.6+Math.sin(a)*r,4.6-u*3]);}
        for(const e of [1.5,0])for(let i=0;i<C.length;i++){const [px,py,r]=C[i];mfDot(px,py,r*.62+e*.62,r*.62+e*.62,e?N[5]:N[i<5?1:i<11?2:3]);}for(const i of [3,5,7,9,11])haL([[1.4+(C[i][0]-1.4)*.66,.6+(C[i][1]-.6)*.66],[1.4+(C[i][0]-1.4)*1.3,.6+(C[i][1]-.6)*1.3]],N[4],.8);ctx.restore();};
      const near=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.57)-Math.cos(v.th+b*1.57));if(z<.98){horn(near[0]);}ear(-1);ear(1);
      mfShape([[hx-5.8,hy-5],[hx+5.8,hy-5],[hx+6.4,hy+2,hx+3.6+s*2,hy+6.4],[hx+s*2.6,hy+8.2,hx-3.6+s*2,hy+6.4],[hx-6.4,hy+2,hx-5.8,hy-5]],F,[hx-5,hy-6,hx+5,hy+7],1);
      const eyes=()=>mfEyes(v,hx,hy,6.4,6,{az:.6,w:1.9,h:2.4,el:-.02,iris:'#f0b840'});if(!v.bk){const q=mfAt(v,0,-.75,5.4,7,hx,hy);for(const k of [-1,1])mfDot(q[0]+k*1.3*Math.max(.5,v.cs),q[1],.7,.5,F[5]);haL([[q[0]-1.6,q[1]+1.9],[q[0],q[1]+2.7,q[0]+1.6,q[1]+1.9]],F[5],.8);}
      for(const [a,b,r] of [[-3.4,-5.2,3],[3.4,-5.2,3],[0,-6.8,3.6]])mfBall(hx+a*Math.max(.7,z),hy+b,r,r*.9,W,.9);if(z<.98)horn(near[1]);else{horn(-1);horn(1);}eyes();};
  if(v.bk){head();wool();}else{wool();head();}};

/* ---- Turnip Sprite: a turnip that walked out of the field ---- */
MFN.turnipsprite=v=>{const B=mfR('#faf3f0'),U=mfR('#b45fc4'),G=mfR('#58b244'),D=mfR('#e6d2b4'),air=v.go?Math.abs(Math.sin(v.w)):0,sq=v.go?(.45-air)*.12:v.br*.025;mfShadow(9.5-air*2);
  for(const k of [-1,1]){const a=v.th+k*1.57,l=v.go?Math.max(0,Math.sin(v.w+(k>0?0:Math.PI)))*3:0,x=Math.sin(a)*3.8,z=Math.cos(a);mfLeg(x*.8,-7,x,-4-l*.5,x+v.sn*l*.4,-1.4+z-l,1.9,D);mfBall(x+v.sn*1.2,-1.2+z-l,2.7,1.6,D,.8);}
  ctx.translate(0,-3.4-air*5);ctx.scale(1+sq,1-sq);const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a),z=Math.cos(a),w=v.al?-5:v.go?Math.sin(v.w+k)*2.4:v.br*.8;mfLeg(x*8.6,-10+z,x*12,-9+z*1.6+w*.3,x*14.4+v.sn*2,-11.4+z*2+w,1.6,D);};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<0)arm(k);
  const P=[[-10.6,-13],[-10.8,-5.4,-4,-3.4,-1,-1.2],[.6,1.6,1.2,-1.2],[4,-3.4,10.8,-5.4,10.6,-13],[10.4,-21,-10.4,-21,-10.6,-13]];mfShape(P,B,[-8,-18,8,-2],1);ctx.save();haPath(P);ctx.clip();{const g=ctx.createLinearGradient(-6,-20,4,-8.6);g.addColorStop(0,U[1]);g.addColorStop(.45,U[2]);g.addColorStop(.8,U[2]);g.addColorStop(1,MF.white?'rgba(255,255,255,0)':'rgba(180,95,196,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-12,-24);ctx.lineTo(12,-24);ctx.lineTo(12,-12);for(let i=0;i<6;i++)ctx.quadraticCurveTo(10-i*4,-9.6+(i%2)*2.4,8-i*4,-12.4);ctx.lineTo(-12,-13);ctx.closePath();ctx.fill();}haL([[-9.8,-6.8],[0,-3.4,9.8,-6.8]],B[3],.8);haL([[-6,-4.4],[0,-1.8,6,-4.4]],B[3],.7);ctx.restore();haPath(P);ctx.strokeStyle=B[5];ctx.lineWidth=1;ctx.stroke();
  mfGlint(-5.4,-16.6,2.6,1.5,-.5,.6);mfCheeks(v,0,-11,9.8,8,'rgba(245,120,140,.55)');mfEyes(v,0,-11,9.8,8,{iris:'#7a3a9a'});mfMouth(v,0,-11,9.8,8,-.36);
  const w=v.br*.07+(v.go?Math.cos(v.w*2)*.12:0);for(const [a,l,b] of [[-2.75,9.6,3],[-.4,9.6,3],[-2.2,13,3.6],[-.95,13,3.6],[-1.57,15,3.8]])mfLeaf(0,-18.2,a+w-v.sn*.1,l*.94,b,G);for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=0)arm(k);};

/* ---- Mudpuddle: grey-green pond mud with frog eyes, under a lily pad ---- */
MFN.mudpuddle=v=>{const M=mfR('#7f8c72'),L=mfR('#5cb450'),F=mfR('#ff9ab8'),q=v.go?Math.sin(v.w*2)*.06:v.br*.025,s=v.sn,k=v.go?-s*1.8:0;
  mfShape([[-19,.4],[-18,-4.6,18,-4.6,19,.4],[17,5.4,-17,5.4,-19,.4]],mfR('#4f8fa8'),[-14,-4,14,5],.9,[[0,1],[.5,2],[1,3]]);for(const e of [0,.5]){const u=(v.t*.417+e)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u)*.7;ctx.beginPath();ctx.ellipse(0,.6,12+u*6,2.6+u*1.6,0,0,7);ctx.strokeStyle='#dff6ff';ctx.lineWidth=.8;ctx.stroke();ctx.globalAlpha=g;}
  for(const [x,h,a] of [[-14.6,8,-1.85],[-13,6,-1.4],[14,7,-1.3]])mfLeaf(x,.4,a+v.br*.05,h,1.3,L,.7);
  ctx.save();ctx.scale(1+q,1-q);mfShape([[-14.6,-.6],[-16.4,-8,-13+k,-17,-5+k,-17.6],[0+k,-18.2,5+k,-17.6],[13+k,-17,16.4,-8,14.6,-.6],[10,2.6,-10,2.6,-14.6,-.6]],M,[-9,-17,10,1],1.05);
  for(const [a,e,r] of [[1.5,-.1,1.7],[1.9,.35,1.2],[-1.6,.1,1.5],[2.8,.2,1.9],[-2.5,-.1,1.4],[3.4,.6,1.2]]){const p=mfAt(v,a,e,13.4,12,k*.6,-6.6);if(p[2]>.12)mfDot(p[0],p[1],r,r*.8,M[3]);}mfGlint(-7.4+k,-13,3,1.7,-.7,.55);
  {const x=k-s*2,y=-18.4;mfShape([[x-9.4,y+1],[x-9,y-3.4,x+9,y-3.4,x+9.4,y+1],[x+6,y+3.6,x+1.4,y+3.2],[x-.4,y+.6],[x-2.2,y+3.2],[x-7,y+3.4,x-9.4,y+1]],L,[x-7,y-3,x+6,y+3],.95);for(const e of [-1,1])haL([[x-.4,y+.2],[x+e*6,y-.8]],L[3],.7);const fx=x+3.4,fy=y-1.6;for(const a of [-2.6,-.54,-2.1,-1.05,-1.57])mfLeaf(fx,fy,a+v.br*.03,4.8,1.6,F,.7);mfDot(fx,fy-.4,1.2,.9,'#ffd860');}
  if(!v.bk){for(const e of [-1,1]){const z=Math.cos(v.th+e*.62),a=mfAt(v,e*.62,.34,13,11,k,-6.4);if(z<.05)continue;const r=3.3*Math.min(1,.45+z*.62);mfBall(a[0],a[1],r+1.2,4.4,M,.95);mfDot(a[0],a[1]+.2,r,3.2,'#fff3c4');mfDot(a[0]+s*.8,a[1]+.6,r*.62,1.9,v.al?'#d8501c':'#4a6a24');mfDot(a[0]+s*.8,a[1]+.6,r*.4,1.3,'#1c1420');mfDot(a[0]+s*.8-.7,a[1]-.4,.7,.7,'#fff');if(v.al)haL([[a[0]+e*(r+1.4),a[1]-4.6],[a[0]-e*(r+.8),a[1]-1.6]],M[5],1.9);}
    const a=mfAt(v,0,-.1,13,10,k,-6),b=5.4*Math.max(.55,v.cs);if(v.al){ctx.beginPath();ctx.ellipse(a[0],a[1]+.4,b*.8,2.4,0,0,7);ctx.fillStyle='#40202a';ctx.fill();ctx.strokeStyle=M[5];ctx.lineWidth=.9;ctx.stroke();mfDot(a[0],a[1]+1.6,b*.45,.9,'#e0707c');}else haL([[a[0]-b,a[1]-.8],[a[0],a[1]+2,a[0]+b,a[1]-.8]],M[5],1.1);}
  ctx.restore();};

/* ---- Reed Snapper: a turtle with a reed bed on its back ---- */
MFN.reedsnapper=v=>{const K=mfR('#8fae5c'),S=mfR('#3f8a62'),P2=mfR('#62b07e'),E=mfR('#e2cc92'),T=mfR('#8a5428'),s=v.sn,RX=15+Math.abs(s)*1.6,bx=-s*3.6,y0=-6.4+(v.go?-Math.abs(Math.sin(v.w))*.8:v.br*.25);mfShadow(RX+3,6,bx*.5);
  const leg=(az,i)=>{const a=v.th+az,x=bx+Math.sin(a)*RX*.86,z=Math.cos(a),ph=v.w+i*Math.PI,l=v.go?Math.max(0,Math.cos(ph))*2.4:0,w=v.go?Math.sin(ph)*2:0,y=-2.6+z*3-l;mfBall(x+w*s,y,4.6,3.6,K,1);for(const d of [-1.8,0,1.8])mfDot(x+w*s+d+s*1.2,y+2.8,.8,.8,E[1]);},
    head=()=>{const sn=v.al?2.6:0,hx=bx+s*(RX+4.4+sn),hy=y0-3.4+v.cs*(4.6+sn*.5);for(const [c,w] of [[K[5],9],[K[2],7.4]])haL([[bx+s*(RX-5),y0-1],[hx-s*2,hy+1]],c,w);mfBall(hx,hy,7.2,6.2,K);mfGlint(hx-3,hy-3.2,2,1.1,-.5,.35);if(v.bk)return;const q=mfAt(v,0,-.2,6.6,5.6,hx,hy),z=Math.max(.6,v.cs);
      mfShape([[q[0]-3.8*z,q[1]-1],[q[0],q[1]-3,q[0]+3.8*z,q[1]-1],[q[0]+3*z,q[1]+2,q[0]+s*1.4+.6,q[1]+4.2],[q[0]-3*z,q[1]+2,q[0]-3.8*z,q[1]-1]],E,[q[0]-3,q[1]-2,q[0]+3,q[1]+4],.95);haL([[q[0]-3*z,q[1]+.9],[q[0],q[1]+1.7,q[0]+3*z,q[1]+.9]],E[5],.8);mfEyes(v,hx,hy,6.8,5.8,{az:.78,el:.3,w:1.9,h:2.3,iris:'#f0c030',brow:1});},
    tail=()=>{const q=mfAt(v,Math.PI,-.1,RX,8,bx,y0);mfShape([[q[0]-2.6,q[1]-2],[q[0]+2.6,q[1]-2],[q[0]-s*7,q[1]+3-v.cs*3]],K,[q[0]-3,q[1]-2,q[0]+3,q[1]+3],.95);};
  const L=[[.75,0],[-.75,1],[Math.PI-.75,1],[Math.PI+.75,0]].sort((a,b)=>Math.cos(v.th+a[0])-Math.cos(v.th+b[0]));if(!v.bk)tail();else head();for(const l of L)leg(...l);
  const at=(az,el)=>mfAt(v,az,el,RX*.94,13.4,bx,y0);
  const reeds=b=>{for(const [i,az,el,h,c] of [[0,2.5,1.05,15,0],[1,-2.3,1.1,18,1],[2,1.5,1.2,12,0],[3,-1.2,1.15,13,0],[4,.6,1.3,20,1]]){const q=at(az,el),w=(v.br*.6+(v.go?Math.sin(v.w+i)*1:0))*(h/14),x=q[0]+(i-2)*1.4+w;if((Math.cos(v.th+az)<0)!==b)continue;haL([[q[0],q[1]+1],[q[0]+(i-2)*.4,q[1]-h*.5,x,q[1]-h]],S[5],2.2);haL([[q[0],q[1]+1],[q[0]+(i-2)*.4,q[1]-h*.5,x,q[1]-h]],P2[1],1.1);if(c)mfShape([[x-1.7,q[1]-h+4],[x-1.7,q[1]-h-1.6,x,q[1]-h-2],[x+1.7,q[1]-h-1.6,x+1.7,q[1]-h+4],[x,q[1]-h+5,x-1.7,q[1]-h+4]],T,[x-2,q[1],x+2,q[1]],.85);else mfLeaf(q[0],q[1],-1.57+(i-2)*.28+w*.04,h*.8,1.5,P2,.75);}};reeds(true);
  mfShape([[bx-RX,y0+1],[bx-RX*.96,y0-17.6,bx+RX*.96,y0-17.6,bx+RX,y0+1],[bx+RX*.7,y0+4.4,bx-RX*.7,y0+4.4,bx-RX,y0+1]],S,[bx-RX*.7,y0-13,bx+RX*.6,y0+3],1.05);ctx.save();haPath([[bx-RX,y0+1],[bx-RX*.96,y0-17.6,bx+RX*.96,y0-17.6,bx+RX,y0+1],[bx,y0+6,bx-RX,y0+1]]);ctx.clip();
  for(const [a,e,r] of [[0,.42,4.6],[1.05,.42,4.6],[-1.05,.42,4.6],[2.1,.42,4.6],[-2.1,.42,4.6],[3.14,.42,4.6],[0,1.45,5.4]]){const q=at(a,e);if(q[2]<.05)continue;const z=e>1?1:Math.max(.35,Math.cos(v.th+a)),H=[];for(let i=0;i<6;i++){const g=i*1.047+.52;H.push([q[0]+Math.cos(g)*r*z,q[1]+Math.sin(g)*r*.82]);}mfShape(H,P2,[q[0]-r,q[1]-r,q[0]+r,q[1]+r],.9,[[0,0],[.45,1],[1,3]]);}ctx.restore();
  haL([[bx-RX+.4,y0+.8],[bx-RX*.7,y0+4,bx,y0+4],[bx+RX*.7,y0+4,bx+RX-.4,y0+.8]],E[5],4);haL([[bx-RX+.4,y0+.8],[bx-RX*.7,y0+4,bx,y0+4],[bx+RX*.7,y0+4,bx+RX-.4,y0+.8]],E[2],2.5);for(let i=0;i<7;i++){const u=i/6*2-1;haL([[bx+u*(RX-1.5),y0+3.6-u*u*2.6-1],[bx+u*(RX-1.5),y0+3.6-u*u*2.6+1]],E[4],.7);}
  reeds(false);if(!v.bk)head();else tail();};

// room in the pose book for what reaches further than the old bodies did
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{hopper:[19,59,8],ridgeram:[25,39,9],turnipsprite:[20,46,7],reedsnapper:[27,46,10],mudpuddle:[23,30,8],pebblet:[22,38,8],mossbug:[27,32,9],screebeetle:[26,29,10],cropweevil:[35,23,12],sproutling:[20,50,10],puffcap:[20,46,8],dewdrop:[20,46,9]});
// the pictures in the bestiary and the cards, and the ones that never had a 3D body, get the same drawing
addEventListener('load',()=>{if(typeof MOB_LOOKS==='undefined')return;for(const id in MFN){const old=MOB_LOOKS[id],flat=typeof MOB3D==='undefined'||!MOB3D[id];
  const fn=function(m,o){if(window.MOB_OLDART||!m||!m.d||(!flat&&!m._icon&&!window.MOB3D_OFF))return old&&old.apply(this,arguments);drawMobNew(m,o,{head:m.hd??(m.face<0?1.75:-.18),moving:!!m.moving&&!m._icon});};fn._mr=1;if(old&&old._m3d)fn._m3d=1;MOB_LOOKS[id]=fn;}});
