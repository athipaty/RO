"use strict";
/* ================= the monsters of Goldleaf Downs and Bramblewind Hills drawn anew (owner request) =================
   Fluffwool, Burrowmole, Bumblewing, Thistlehog; Briarling, Gale Moth, Hedge Boar and Windsprite, with the helpers and the
   frame of js/mobnew.js (read that first). Few strokes and one path per cloud or tuft: pretty must not mean slower. Looks only. */

// a cloud of balls round an oval, one path: wool, a bush
function mfCloud(x,y,rx,ry,n,r,R,lw=2.1,rot=0){ctx.beginPath();for(let i=0;i<n;i++){const a=i/n*MF.TAU+rot,X=x+Math.cos(a)*rx,Y=y+Math.sin(a)*ry,q=r*(i%2?.9:1.04);ctx.moveTo(X+q,Y);ctx.arc(X,Y,q,0,7);}ctx.strokeStyle=R[5];ctx.lineWidth=lw;ctx.stroke();const g=ctx.createRadialGradient(x-rx*.4,y-ry*.8,1,x,y,rx+r);g.addColorStop(0,R[0]);g.addColorStop(.35,R[1]);g.addColorStop(.7,R[2]);g.addColorStop(1,R[3]);ctx.fillStyle=g;ctx.fill();ctx.beginPath();ctx.ellipse(x,y,rx+1,ry+1,0,0,7);ctx.fill();}
// several short arcs in one stroke: [x, y, r, from, to]
function mfArcs(l,col,w){ctx.beginPath();for(const [x,y,r,a,b] of l){ctx.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.arc(x,y,r,a,b);}ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}
// a five-petal flower: one path for the petals
function mfFlower(x,y,r,col,line,mid='#ffd24a',z=1){ctx.beginPath();for(let i=0;i<5;i++){const a=i*1.257-1.57,X=x+Math.cos(a)*r*.62*z,Y=y+Math.sin(a)*r*.6;ctx.moveTo(X+r*.46*z,Y);ctx.ellipse(X,Y,r*.46*z,r*.46,0,0,7);}ctx.strokeStyle=line;ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle=col;ctx.fill();mfDot(x,y,r*.32*z,r*.32,mid);}
// four legs, far ones first: draw(az, pair)
const mfFour=(v,a,draw)=>{for(const l of [[a,0],[-a,1],[Math.PI-a,1],[Math.PI+a,0]].sort((p,q)=>Math.cos(v.th+p[0])-Math.cos(v.th+q[0])))draw(...l);};

/* ---- Fluffwool: a sleepy lamb that is mostly fluff ---- */
MFN.fluffwool=v=>{const W=mfR('#fbf3e2'),F=mfR('#4c4458'),s=v.sn,z=Math.abs(v.cs),RX=9.6+Math.abs(s)*2.2,bx=-s*3.6,by=-13.6-(v.go?Math.abs(Math.sin(v.w))*1.6:-v.br*.35);mfShadow(RX+4,5,bx*.4);
  mfFour(v,.6,(az,i)=>{const a=v.th+az,x=bx+Math.sin(a)*RX*.7,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph):0,l=v.go?Math.max(0,Math.cos(ph))*2.2:0,X=x+q*2.8*s,y=-1.2+Math.cos(a)*2.4-l;for(const [c,w] of [[F[5],4.8],[F[2],3.3]])haL([[x,by+6],[X,y]],c,w);});
  const wool=()=>{mfCloud(bx,by,RX,6.8,9,5.2,W);mfArcs([[bx-6,by-3,2.8,.4,4],[bx+1.4,by-6,3,.4,4],[bx+6.4,by-.6,2.6,.4,4],[bx-1.6,by+2.6,2.8,.4,4]],W[3],1.1);if(v.bk){const w=v.go?Math.sin(v.w*2)*1.4:v.br*.5;mfBall(bx-s*5+w,by+3.6,3.6,3.4,W,.9);}},
    head=()=>{const hx=bx+s*(RX+2),hy=by-3.6+v.cs*3.4+(v.al?1:v.br*.3);
      for(const k of [-1,1]){const x=hx+k*7.2*Math.max(.3,z)-s*2.6,e=v.al?-.2:.55+Math.sin(v.t*2.618+v.ph)*.06;mfBall(x,hy+1.4,4.4,2.2,F,.9,k*e);if(!v.bk)mfDot(x,hy+1.7,2.6,1.1,'#d98a96',k*e);}
      mfShape([[hx-5.8,hy-4.6],[hx,hy-8,hx+5.8,hy-4.6],[hx+7,hy+3,hx+3.8+s,hy+6.2],[hx+s*1.6,hy+8.2,hx-3.8+s,hy+6.2],[hx-7,hy+3,hx-5.8,hy-4.6]],F,[hx-5,hy-6,hx+5,hy+7],1);
      if(!v.bk){mfCheeks(v,hx,hy+.6,6.6,6.4,'rgba(255,150,160,.5)',.95,-.3);mfEyes(v,hx,hy+.6,6.6,6.2,{az:.58,w:2,h:2.5,el:.04,iris:'#7ab8e8'});
        if(!v.al)for(const k of [-1,1]){const q=mfAt(v,k*.58,.32,6.6,6.2,hx,hy+.6);if(Math.cos(v.th+k*.58)>.12)haL([[q[0]-2.4,q[1]-.4],[q[0],q[1]-1.2,q[0]+2.4,q[1]-.2]],F[3],2.2);} // heavy lids
        const q=mfAt(v,0,-.6,6,6.8,hx,hy),c=Math.max(.6,v.cs);mfShape([[q[0]-1.5*c,q[1]-1],[q[0]+1.5*c,q[1]-1],[q[0],q[1]+.7]],mfR('#f09aa8'),[q[0],q[1]-1,q[0],q[1]+1],.6);haL([[q[0]-1.5,q[1]+2],[q[0],q[1]+2.8,q[0]+1.5,q[1]+2]],F[5],.85);}
      mfCloud(hx-s*1.2,hy-(v.bk?4.4:6.6),3.4,1.5,5,2.6,W,1.9);};
  if(v.bk){head();wool();}else{wool();head();}};

/* ---- Burrowmole: a velvet mole half out of its mound, with great pink spades for hands ---- */
MFN.burrowmole=v=>{const M=mfR('#6e5a72'),D=mfR('#8a5c38'),P2=mfR('#f6aab0'),N=mfR('#ff7f9c'),C=mfR('#fff4dc'),s=v.sn,dig=v.go?Math.sin(v.w*2):0,up=v.go?Math.abs(dig)*1.6:v.br*.6;mfShadow(17,5.6);
  // the mound behind, the mole, the mound in front of it
  mfShape([[-16,-1],[-14,-6.6,-8,-8],[0,-10.6,8,-8],[14,-6.6,16,-1],[0,3,-16,-1]],D,[-10,-9,10,1],1);
  const by=-12-up;const hand=k=>{const a=v.th+k*1.02,x=Math.sin(a),z=Math.cos(a),r=dig*k*3,X=x*11+s*1.5,Y=-7.6+z*3.4-(v.al?4.6:0)-Math.max(0,r)*1.2;ctx.save();ctx.translate(X,Y);ctx.rotate(x*.5+r*.08);
      for(const d of [-2.9,-1,1,2.9])mfShape([[d-1.3,1],[d+1.3,1],[d*1.3,7.6-Math.abs(d)*.4]],C,[d-1,1,d+1,5],.75);mfBall(0,0,4.6,3.7,P2,.95);ctx.restore();};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.02)<-.05)hand(k);
  for(const k of [-1,1]){const a=v.th+k*1.3;mfBall(Math.sin(a)*8.6,by-8.6+Math.cos(a),2.6,2.4,M,.95);}
  mfShape([[-11.6,-3],[-13.4,by-1,-9.6,by-6.6],[-5.6,by-11.6,0,by-11.6],[5.6,by-11.6,9.6,by-6.6],[13.4,by-1,11.6,-3],[0,1,-11.6,-3]],M,[-8,by-10,9,-2],1.05);mfGlint(-4.4,by-8.4,3.2,1.8,-.6,.35);
  if(!v.bk){const b=mfAt(v,0,-.5,9,9,0,by),c=Math.max(.5,v.cs);mfDot(b[0]*.9,-6.4,6*c,3.6,M[1]);
    mfEyes(v,0,by-3.6,9.6,8,{az:.56,el:.16,w:1.8,h:2.3,iris:'#5a3a6a'});const q=mfAt(v,0,-.06,12.4,8,0,by-1.6),n=Math.sin(v.t*7.854)*.3;
    const nx=q[0]*.86,ny=q[1]+3,e=Math.max(.7,c);mfBall(nx,ny+.8,5*e,3.6,mfR('#b7a2b6'),.9);ctx.beginPath();for(let i=0;i<5;i++){const a=-2.6+i*.52,r=3+n;ctx.moveTo(nx+s,ny-.4);ctx.lineTo(nx+s+Math.cos(a)*r*e,ny-.4+Math.sin(a)*r);}ctx.strokeStyle=N[5];ctx.lineWidth=2.5;ctx.stroke();ctx.strokeStyle=N[1];ctx.lineWidth=1.4;ctx.stroke();mfBall(nx+s,ny,2.2*e,1.7,N,.8);
    haL([[nx-1.6,ny+3],[nx,ny+(v.al?2.2:3.9),nx+1.6,ny+3]],M[5],1);}
  else mfArcs([[-4,by-4,2.6,.5,2.6],[3,by-7,2.6,.5,2.6],[2,by+1,2.6,.5,2.6]],M[3],1.1);
  mfShape([[-17.4,.6],[-15.4,-5,-11,-4.4],[-8,-7.4,-4,-4.6],[0,-6.6,4,-4.4],[8,-7.4,11,-4.4],[15.4,-5,17.4,.6],[10,4.6,0,4.4],[-10,4.6,-17.4,.6]],D,[-10,-6,10,4],1.05);
  for(const [x,y,r] of [[-10,-.6,1.7],[3,1.6,1.9],[11.6,.2,1.4],[-3.4,-1.6,1.2]])mfBall(x,y,r,r*.8,mfR(r>1.8?'#b9a48c':'#6e452a'),.7);
  if(v.go)for(let i=0;i<3;i++){const u=(v.c*2+i/3)%1,a=v.th+Math.PI+(i-1)*.7;mfDot(Math.sin(a)*(9+u*9),-6-Math.sin(u*3.14)*9,1.5-u*.6,1.4-u*.6,D[3]);}
  for(const k of [-1,1])if(Math.cos(v.th+k*1.02)>=-.05)hand(k);};

/* ---- Bumblewing: a fat fuzzy bumblebee ---- */
MFN.bumblewing=v=>{const Y=mfR('#ffcb3c'),K=mfR('#4a3a48'),W=mfR('#e4f6ff'),s=v.sn,z=Math.abs(v.cs),fy=-23+Math.sin(v.t*5.236+v.ph)*1.8,RX=9.4+Math.abs(s)*2.6,bx=-s*2.6,beat=Math.sin(v.t*36);mfShadow(8.5);
  const wing=k=>{const x=bx-s*1.4+k*3.6*z,g=ctx.globalAlpha;ctx.save();ctx.translate(x,fy-7);ctx.rotate(k*(.72+beat*.2)*Math.max(.35,z)-s*(.34+k*.16));ctx.globalAlpha=g*.86;mfShape([[-1.4,1],[-7,-7,-5.4,-14],[0,-20,5.4,-14],[7,-7,1.4,1]],W,[-4,-14,5,0],.95,[[0,0],[.5,1],[1,2]]);haL([[0,0],[-.6,-7,-2,-12]],W[3],.8);ctx.globalAlpha=g;ctx.restore();},
    legs=()=>{ctx.beginPath();for(const x of [-4.4,0,4.4]){ctx.moveTo(bx+x,fy+6);ctx.quadraticCurveTo(bx+x*1.1,fy+10,bx+x*1.1-s*2,fy+11.4);}ctx.strokeStyle=K[5];ctx.lineWidth=1.9;ctx.stroke();for(const k of [-1,1])mfBall(bx+k*4.8-s*2,fy+10.6,2.3,2.2,mfR('#ff9a34'),.8);},
    sting=()=>{if(Math.abs(s)<.4)return;const q=mfAt(v,Math.PI,-.1,RX,7,bx,fy);mfShape([[q[0]-2.2*z,q[1]-2.2],[q[0]-s*5.6,q[1]+1.6-v.cs*2],[q[0]+2.2*z,q[1]+2.2]],K,[q[0]-2,q[1]-2,q[0]+2,q[1]+2],.8);},
    body=()=>{mfBall(bx,fy,RX,8.6,Y,1.1);ctx.save();ctx.beginPath();ctx.ellipse(bx,fy,RX-.5,8.1,0,0,7);ctx.clip();
      // two dark bands: rings across the length, bulging towards you
      for(const u of [-.12,-.66]){const x=bx+s*RX*u,b=RX*Math.sqrt(1-u*u);haL([[x-z*b*.02-2,fy-10-(v.cs*u*7)],[x+s*(v.bk?-3:3),fy-v.cs*u*7,x-2,fy+10-(v.cs*u*7)]],K[2],z>.8?0.01:4.4);if(z>.8)haL([[bx-RX,fy-u*7*Math.sign(v.cs)-2],[bx,fy-u*7*Math.sign(v.cs)+(v.bk?-4:1.6),bx+RX,fy-u*7*Math.sign(v.cs)-2]],K[2],3.8);}ctx.restore();mfGlint(bx-3.8,fy-5,2.8,1.6,-.5,.6);},
    head=()=>{const hx=bx+s*(RX+.6),hy=fy-1.4+v.cs*2.4;for(const k of [-1,1]){const x=hx+k*2.6*Math.max(.4,z)+s*1.4,e=[x+k*3*Math.max(.3,z)+s*3.6,hy-12.4+Math.sin(v.t*5.236+k)*.6];haL([[x,hy-5],[x,hy-10,...e]],K[5],1.5);mfDot(e[0],e[1],1.7,1.7,K[3]);}
      mfBall(hx,hy,7.4,6.8,v.bk?K:mfR('#ffdf86'),1);if(v.bk)return;ctx.save();ctx.beginPath();ctx.ellipse(hx,hy,7,6.4,0,0,7);ctx.clip();mfDot(hx-s*3.4,hy-6.6,7.8,4,K[2]);ctx.restore();mfCheeks(v,hx,hy,7,6.2,'rgba(255,130,110,.6)',.95,-.34);mfEyes(v,hx,hy+.6,7,6,{az:.56,el:.04,w:2.2,h:2.8,iris:'#a8642a'});mfMouth(v,hx,hy,6.8,6.4,-.52);};
  const N=v.f>0?[-1,1]:[1,-1];if(v.bk){head();legs();body();sting();wing(-1);wing(1);}else{sting();wing(N[0]);legs();body();wing(N[1]);head();
    // a soft ruff between head and body
    }
  if(v.go)for(let i=0;i<2;i++){const u=(v.t*.8+i*.5)%1;mfDot(bx-s*8+(i?3:-2),fy+8+u*11,1.1*(1-u*.5),1.1*(1-u*.5),Y[1]);}};

/* ---- Thistlehog: a hedgehog whose quills end in thistle flowers ---- */
MFN.thistlehog=v=>{const Q=mfR('#8468a8'),F=mfR('#f0d6b4'),T=mfR('#e070d0'),G=mfR('#6fae4a'),s=v.sn,z=Math.abs(v.cs),RX=12+Math.abs(s)*1.6,bx=-s*2.6,by=-10-(v.go?Math.abs(Math.sin(v.w*2))*.8:-v.br*.3),pf=v.al?1.3:1;mfShadow(RX+2,5,bx*.4);
  mfFour(v,.62,(az,i)=>{const a=v.th+az,ph=v.w*2+i*Math.PI,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,q=v.go?Math.sin(ph)*1.6*s:0;mfBall(bx+Math.sin(a)*RX*.66+q+s,-1.6+Math.cos(a)*2-l,3.2,2.1,F,.9);});
  const quills=()=>{const P=[],n=13;for(let i=0;i<=n;i++){const a=Math.PI*(1.06*(i/n)-.03),x=-Math.cos(a),y=-Math.sin(a),r=(i%2?6.2:4.8)*pf;if(i)P.push([bx+-Math.cos(a-.12)*(RX-.6),by-Math.sin(a-.12)*9.6+1]);P.push([bx+x*(RX+r)-s*1.6,by+y*(9.8+r)]);}P.push([bx+RX,by+5],[bx,by+9,bx-RX,by+5]);mfShape(P,Q,[bx-9,by-12,bx+9,by+5],1.05);
      ctx.beginPath();for(const [a,e] of [[1.9,.3],[-1.9,.3],[2.6,.15],[-2.6,.15],[1.4,.8],[-1.4,.8],[3.14,.7],[2.3,.9],[-2.3,.9]]){const q=mfAt(v,a,e,RX*.8,8.6,bx,by);if(q[2]<.05)continue;const dx=q[0]-bx,dy=q[1]-by-2,l=Math.hypot(dx,dy)||1;ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0]+dx/l*3.6-s,q[1]+dy/l*3.6);}ctx.strokeStyle=Q[0];ctx.lineWidth=1.2;ctx.stroke();
      for(const [a,e,r] of [[2.1,.75,3],[-2,.8,3.1],[.9,1.25,2.8],[-2.9,.35,2.8]]){const q=mfAt(v,a,e,RX*1.02,11.4,bx,by);if(q[2]<-.05)continue;mfBall(q[0],q[1]+.6,r*.8,r*.72,G,.85);mfShape([[q[0]-r*.7,q[1]],[q[0]-r*1.15,q[1]-r*1.5],[q[0]-r*.4,q[1]-r*1.15],[q[0],q[1]-r*1.8],[q[0]+r*.4,q[1]-r*1.15],[q[0]+r*1.15,q[1]-r*1.5],[q[0]+r*.7,q[1]]],T,[q[0]-r,q[1]-r*1.6,q[0]+r,q[1]],.85);}},
    head=()=>{const hx=bx+s*(RX-2.6),hy=by+1.4+v.cs*2;for(const k of [-1,1])mfBall(hx+k*5.2*Math.max(.35,z)-s*2.4,hy-5.4,2.6,2.5,F,.9);
      const q=mfAt(v,0,-.16,9,5,hx,hy);mfShape([[hx-7.2,hy-1],[hx-6.6,hy-7,hx,hy-7],[hx+6.6,hy-7,hx+7.2,hy-1],[hx+7+s*3,hy+3.6,q[0]+2,q[1]+2.8],[q[0],q[1]+3.8,q[0]-2,q[1]+2.8],[hx-7+s*3,hy+3.6,hx-7.2,hy-1]],F,[hx-5,hy-6,hx+5,hy+5],1);
      mfCheeks(v,hx,hy,6.6,5.8,'rgba(240,120,120,.5)',.98,-.25);mfEyes(v,hx,hy-.6,6.6,5.6,{az:.6,el:.08,w:1.9,h:2.4,iris:'#6a3a8a'});mfBall(q[0],q[1]-.2+Math.sin(v.t*7.854)*.25,2,1.6,mfR('#4a3444'),.7);if(v.al)mfDot(q[0]-s,q[1]+2.6,1.4,.9,'#7a2034');};
  if(v.bk)quills();else{quills();head();}};

/* ---- Briarling: a small bramble bush that woke up ---- */
MFN.briarling=v=>{const G=mfR('#5da046'),L=mfR('#8ac856'),B=mfR('#5a3f7c'),F=mfR('#f6e6c4'),air=v.go?Math.abs(Math.sin(v.w)):0,sq=v.go?(.5-air)*.14:v.br*.022,cy=-13.6;mfShadow(12-air*2.4);
  for(const k of [-1,1]){const a=v.th+k*1.4;mfBall(Math.sin(a)*5+v.sn*1.4,-1.9+Math.cos(a)-air*4,3.6,2.4,mfR('#8a5f3c'),.95);}
  ctx.translate(0,-air*5.4);ctx.scale(1+sq,1-sq);for(const [x,a] of [[-10,-2.5],[10,-.64],[-12,2.9],[12,.24]])mfLeaf(x*.8,cy+(Math.abs(x)>11?3:-4),a+v.br*.05,8.4,2.8,L);
  mfCloud(0,cy,8.6,7.4,9,4.9,G,2.1,v.th*.35);
  mfArcs([[-6,-18,3,3.4,5.6],[1,-21,3,3.4,5.6],[7,-17,2.8,3.6,5.8],[-9,-11,2.6,3,5]],L[1],1.3);
  if(!v.bk){const q=mfAt(v,0,-.1,6.6,5,0,cy),c=Math.max(.66,v.cs);mfShape([[q[0]-7.4*c,q[1]],[q[0]-7.4*c,q[1]-6.4,q[0],q[1]-5.6],[q[0]+7.4*c,q[1]-6.4,q[0]+7.4*c,q[1]],[q[0]+7*c,q[1]+6,q[0],q[1]+6],[q[0]-7*c,q[1]+6,q[0]-7.4*c,q[1]]],F,[q[0]-5,q[1]-5,q[0]+5,q[1]+5],.95);
    mfCheeks(v,0,cy,8.6,7.6,'rgba(240,120,130,.55)',.8,-.3);mfEyes(v,0,cy,8.4,7.6,{az:.42,w:1.9,h:2.7,iris:'#5a8a2a'});mfMouth(v,0,cy,8.4,7.8,-.42);}
  // blackberries, one path of drupelets each
  for(const [a,e] of [[1.35,-.05],[-1.6,.35],[2.6,.2],[-2.5,-.1]]){const q=mfAt(v,a,e,12,10.6,0,cy);if(q[2]<-.02)continue;ctx.beginPath();for(const [x,y] of [[-1.5,-.9],[1.5,-.9],[0,-1.7],[-1.3,1.1],[1.3,1.1],[0,2.4],[0,.2]]){ctx.moveTo(q[0]+x+1.5,q[1]+y);ctx.arc(q[0]+x,q[1]+y,1.5,0,7);}ctx.strokeStyle=B[5];ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=B[2];ctx.fill();mfDot(q[0]-1.2,q[1]-1.2,.7,.6,B[0]);}
  for(const [a,e,r] of [[.75,.95,4.4],[-.9,1.1,3.6],[2.9,.85,4.2]]){const q=mfAt(v,a,e,10,10.6,0,cy);if(q[2]>0)mfFlower(q[0],q[1],r,MF.white?'#ffffff':'#ff9cc0',B[5]);}
  mfLeaf(0,cy-11,-1.9+v.br*.05,7,2.4,L);mfLeaf(0,cy-11,-1.1+v.br*.05,8,2.6,L);};

/* ---- Gale Moth: a pale moth with a moon on every wing ---- */
MFN.galemoth=v=>{const W=mfR('#dfe9fb'),B=mfR('#fff6e6'),U=mfR('#7f9ee0'),s=v.sn,z=Math.abs(v.cs),fy=-27+Math.sin(v.t*2.618+v.ph)*2.4,bt=Math.sin(v.t*(v.al?13.09:7.854)+v.ph),o=.72+.28*bt,bx=-s*1.5;mfShadow(14,4.8);ctx.scale(1.2,1.2);
  const wing=k=>{const far=v.f*k<0,w=Math.max(.5,z)*o;ctx.save();ctx.translate(bx+k*2.4*z-s*1.6,fy-2);ctx.scale(k*w,1);ctx.rotate(-.1-bt*.16+(z<.6&&far?-.35:0));
      mfShape([[0,2],[7,1,13,7],[16,12,11.6,15.4],[7,16.4,4.6,12],[2,8,0,2]],U,[2,2,10,14],1,[[0,0],[.5,1],[1,2]]);
      mfShape([[0,1],[2,-9,12,-14.6],[19,-17.4,22.6,-13],[23.4,-6,19.4,1.4],[15,6.6,8,5.4],[3,4.6,0,1]],W,[2,-12,18,5],1.05,[[0,0],[.45,1],[.8,2],[1,3]]);
      haL([[20.6,-11],[20.4,-5,17,.4],[13.6,3.6,9,3.2]],U[2],1.9);mfDot(13.4,-6,4.1,4,U[4]);mfDot(13.4,-6,3,2.9,v.al?'#ff8a4a':'#ffd86a');mfDot(13.9,-5.4,1.6,1.7,U[5]);mfDot(12.6,-7,.8,.7,'#fff');ctx.restore();},
    body=()=>{const q=mfAt(v,Math.PI,-.4,5.4+Math.abs(s)*3,8,bx,fy+3);mfShape([[bx-4.4,fy-1],[bx-5.4,fy+7,q[0]-2,q[1]+6],[q[0],q[1]+8.4,q[0]+2,q[1]+6],[bx+5.4,fy+7,bx+4.4,fy-1]],B,[bx-4,fy,bx+4,fy+10],1);mfArcs([[bx-s*2,fy+5,4,.4,2.7],[bx-s*3,fy+8.4,3.4,.4,2.7]],B[3],1.1);mfCloud(bx,fy-.4,3.8,2.4,6,3.2,B,1.9);},
    head=()=>{const hx=bx+s*4.4,hy=fy-6.4+v.cs*.8;for(const k of [-1,1]){const X=hx+k*(8.6*Math.max(.35,z))+s*4,Y=hy-11.4+Math.sin(v.t*2.618+k)*.8;haL([[hx+k*2.4,hy-4],[hx+k*3.6*z,hy-10,X,Y]],U[5],1.3);ctx.beginPath();for(let i=1;i<5;i++){const u=i/4.4,x=hx+k*2.4+(X-hx-k*2.4)*u*u,y=hy-4+(Y-hy+4)*(1-(1-u)**1.6);ctx.moveTo(x-1.8,y-1.6);ctx.lineTo(x,y);ctx.lineTo(x+1.8,y-1.6);}ctx.lineWidth=1;ctx.stroke();}
      mfBall(hx,hy,6.8,6.2,B,1);if(v.bk)return;mfCheeks(v,hx,hy,6.4,5.8,'rgba(250,150,170,.55)',.95,-.3);mfEyes(v,hx,hy,6.4,5.6,{az:.52,el:.06,w:2.2,h:2.9,iris:'#5a7ae0'});mfMouth(v,hx,hy,6.2,6,-.5);};
  const N=v.f>0?[-1,1]:[1,-1];if(v.bk){head();body();wing(-1);wing(1);}else{wing(N[0]);if(z>.6)wing(N[1]);body();if(z<=.6)wing(N[1]);head();}
  // one curl of wind behind it
  {const g=ctx.globalAlpha,u=(v.t*.4167)%1;ctx.globalAlpha=g*.55*Math.sin(u*3.14);const X=-s*(16+u*7)-(z>.8?16:0),Y=fy+12;haL([[X-6,Y+1],[X+1,Y+2.4,X+3.4,Y-1],[X+3.4,Y-4.4,X+.4,Y-3.4],[X-1,Y-2.2,X+.6,Y-1.4]],'#ffffff',1.4);ctx.globalAlpha=g;}};

/* ---- Hedge Boar: a boar the hedge grew into ---- */
MFN.hedgeboar=v=>{const C=mfR('#a86c48'),D=mfR('#6c4330'),P2=mfR('#f4a49c'),I=mfR('#fff2d4'),G=mfR('#5fa53e'),s=v.sn,z=Math.abs(v.cs),RX=11.6+Math.abs(s)*3.6,bx=-s*4,by=-13.4-(v.go?Math.abs(Math.sin(v.w))*1.3:-v.br*.35);mfShadow(RX+3,5.6,bx*.4);
  const legs=()=>mfFour(v,.55,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*RX*.7,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph):0,l=v.go?Math.max(0,Math.cos(ph))*2.4:0,X=x+q*3.4*s,y=-1.6+c*2.6-l,R=c<-.2?D:C;for(const [k,w] of [[C[5],6],[R[2],4.4]])haL([[x,by+5],[X,y-1.4]],k,w);mfShape([[X-2.6,y-1.8],[X+2.6,y-1.8],[X+3,y+1.4],[X-3,y+1.4]],mfR('#4a3840'),[X-2,y-1,X+3,y+1],.8);}),
    body=()=>{mfBall(bx,by,RX,9.4,C,1.1);mfArcs([[bx-RX*.4,by+1.6,3,.6,2.5],[bx+RX*.3,by+3,3,.6,2.5]],C[4],1.1);if(v.bk){const q=mfAt(v,Math.PI,.1,RX,8,bx,by),w=Math.sin(v.t*5.236)*1.4;haL([[q[0],q[1]],[q[0]+4+w,q[1]-1,q[0]+3+w,q[1]-4],[q[0]+w,q[1]-6,q[0]+1+w,q[1]-2.6]],C[5],2);}
      // the hedge: a leafy ridge from the neck to the rump, seen along or across
      const L=[];for(let i=0;i<5;i++){const u=i/2-1;L.push([bx-s*u*(RX-2.4),by-7.6-v.cs*u*3.2-(1-u*u)*2.4,3.9-(Math.abs(u)>.9?.7:0)]);}ctx.beginPath();for(const [x,y,r] of L)for(const k of [-1,1]){const X=x+k*2.6*Math.max(.3,z);ctx.moveTo(X+r,y);ctx.arc(X,y,r,0,7);}ctx.strokeStyle=G[5];ctx.lineWidth=2.1;ctx.stroke();ctx.fillStyle=G[2];ctx.fill();mfArcs(L.map(([x,y,r])=>[x-.6,y,r*.62,3.3,5.3]),G[1],1.4);
      for(const i of [0,1,3])mfBall(L[i][0]+1.4,L[i][1]-.6+i%2*1.4,1.7,1.7,mfR('#e8443c'),.75);mfLeaf(L[2][0],L[2][1]-2.6,-1.9+v.br*.05,6.4,2.3,mfR('#8fcf4c'));mfLeaf(L[2][0],L[2][1]-2.6,-1.1+v.br*.05,6.8,2.4,mfR('#8fcf4c'));},
    head=()=>{const hx=bx+s*(RX+1.2),hy=by+.4+v.cs*2.4+(v.al?1.8:0);const ear=k=>{ctx.save();ctx.translate(hx+k*5.8*Math.max(.35,z)-s*2.2,hy-5.4);ctx.rotate(k*.55*z-s*.3);mfShape([[-2.6,1.4],[-2.8,-4,0,-6.4],[2.8,-4,2.6,1.4]],C,[-2,-5,2,1],1);if(!v.bk)mfDot(0,-1.6,1.2,2.2,P2[2]);ctx.restore();};ear(-v.f);ear(v.f);
      mfBall(hx,hy,8.8,8,C,1.05);if(v.bk)return;const q=mfAt(v,0,-.34,10.2,6.6,hx,hy),c=Math.max(.72,v.cs);
      mfEyes(v,hx,hy-1,8.2,7,{az:.72,el:.2,w:1.7,h:2.1,iris:'#ffb52e',brow:1});
      mfBall(q[0]-s*2,q[1]+.2,5.6*c+Math.abs(s),4.4,C,.9);for(const k of [-1,1]){if(z<.4&&k===-v.f)continue;const x=q[0]-s*2.4+k*5*c;mfShape([[x-1.3,q[1]+2.6],[x+1.3,q[1]+2.6],[x+k*2.8+1,q[1]-.6,x+k*1.8,q[1]-3.6],[x+k*.6-.6,q[1]-.4,x-1.3,q[1]+2.6]],I,[x-1,q[1]-3,x+1,q[1]+2],.85);}
      mfBall(q[0]+s*1.2,q[1],3.7*c,3,P2,.95);for(const k of [-1,1])mfDot(q[0]+s*1.4+k*1.3*c,q[1]+.1,.65,1,P2[5]);if(v.al)mfDot(q[0]-s*1.4,q[1]+4.4,2,1.2,'#5c1824');};
  legs();if(v.bk){head();body();}else{body();head();}};

/* ---- Windsprite: a green breath of wind with a curl on its head ---- */
MFN.windsprite=v=>{const W=mfR('#c9f2a0'),T=mfR('#6fc06a'),s=v.sn,fy=-20+Math.sin(v.t*2.618+v.ph)*2,sp=v.t*(v.al?5.236:2.618),k=-s*3.4-(v.go?s*3:0),w=Math.sin(v.t*2.618+v.ph)*1.4;mfShadow(8.5);
  // the wind it stands on: a small whirl
  const whirl=front=>{const g=ctx.globalAlpha;ctx.globalAlpha=g*(front?.95:.5);ctx.beginPath();for(const [y,r] of [[-3,5],[-7.4,7.6]]){const a=front?.1:Math.PI+.1,X=k*.6*(1+y/12);ctx.moveTo(X+Math.cos(a)*r,y+Math.sin(a)*r*.3);ctx.ellipse(X,y,r,r*.3,0,a,a+2.9);}ctx.strokeStyle=T[4];ctx.lineWidth=3;ctx.stroke();ctx.strokeStyle=front?W[1]:T[1];ctx.lineWidth=1.8;ctx.stroke();ctx.globalAlpha=g;};whirl(false);
  // a leaf, a petal and a flower circle it, under the face when they are in front
  const floats=front=>{for(let i=0;i<3;i++){const a=sp+i*2.09,z=Math.sin(a);if((z>0)!==front)continue;const X=Math.cos(a)*14.4,Y=fy+4+z*7;i===0?mfLeaf(X,Y,a*2,6,2,mfR('#5fae3c'),.8):i===1?mfDot(X,Y,2.2,1.4,MF.white?'#fff':'#ff9cc0',a):mfFlower(X,Y,2.6,'#ffffff',T[4]);}};floats(false);
  // arms: two leaves of air
  for(const q of [-1,1]){const a=v.th+q*1.57,x=Math.sin(a);if(Math.cos(a)<-.3||Math.abs(x)>.3)mfLeaf(x*8,fy+3,(x<0?Math.PI-.3:.3)+(v.al?-x*.9:0)+x*v.br*.12,7.6,2.4,W);}
  // body and the big curl over it, one shape
  mfShape([[-9.6,fy+1],[-10.2,fy-7,-4,fy-9.6],[-.6,fy-11,-1-s*2,fy-15.4],[-1.4-s*2,fy-21,5-s*2+w,fy-21.4],[11.6-s*2+w,fy-20.4,10.4-s*2+w,fy-15],[8.6-s*2+w,fy-11.6,5.6-s*2+w,fy-13.6],[4-s*2+w,fy-15.6,6-s*2+w,fy-16.6],[3.6-s*2+w,fy-18,3.2-s*2,fy-14.4],[3.4,fy-11,6,fy-8.8],[10.6,fy-5,9.6,fy+1],[9,fy+7.6,3+k*.4,fy+9.4],[k*.8,fy+11,k,fy+15.4],[k*.4-3,fy+11,-4,fy+8.6],[-9,fy+6.6,-9.6,fy+1]],W,[-6,fy-14,8,fy+12],1.05,[[0,0],[.4,1],[.72,2],[1,3]]);
  haL([[-6.6,fy+5.6],[0,fy+8.6,6,fy+4.6]],T[2],1);mfGlint(-4.8,fy-4.6,2.4,1.5,-.6,.8);mfCheeks(v,0,fy,9.4,8,'rgba(255,150,150,.5)');mfEyes(v,0,fy-.4,9.4,8.4,{iris:'#2f8f4a',w:2.2,h:3});mfMouth(v,0,fy,9.2,8.4,-.36);whirl(true);
  floats(true);};

for(const id of ['fluffwool','hedgeboar'])MF.rig.add(id);
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{fluffwool:[30,42,12],burrowmole:[30,42,14],thistlehog:[30,40,12],briarling:[28,50,12],hedgeboar:[32,40,12]});
