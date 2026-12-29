"use strict";
/* ================= the monsters of Old Aurel Ruins and Eaglecrest Crags drawn anew (owner request) =================
   Relic Rat, Ivy Creeper, Stone Sentry, Relic Mimic; Cragling, Cliff Goat, Crag Kestrel, Storm Wisp, with the helpers of
   js/mobnew.js to js/mobnew8.js. Few strokes, one path per part. Looks only. */

/* ---- Relic Rat: a thief of the ruins with an old gold coin strapped to its back ---- */
MFN.relicrat=v=>{const C=mfR('#8d8790'),B=mfR('#ece2d8'),P2=mfR('#ffa8a4'),G=mfR('#ffc83c'),K=mfR('#7a4a30'),s=v.sn,z=Math.abs(v.cs),RX=10.2+Math.abs(s)*2.8,bx=-s*3.6,by=-9.8-(v.go?Math.abs(Math.sin(v.w*2))*1.1:-v.br*.3);ctx.scale(1.12,1.12);mfShadow(RX+3,4.8,bx*.4);
  const tail=()=>{const q=mfAt(v,Math.PI,-.3,RX,7,bx,by),w=Math.sin(v.t*2.618+v.ph)*2,L=[[q[0]+s*2,q[1]+1],[q[0]-s*8+w*z,q[1]+5-v.cs*3,q[0]-s*11+w*z+z*4,q[1]-5-v.cs*3],[q[0]-s*12.6+w*z+z*5,q[1]-9-v.cs*3,q[0]-s*9+w*z+z*3,q[1]-11-v.cs*3]];haL(L,P2[5],3.4);haL(L,P2[2],2);},
    feet=()=>mfFour(v,.62,(az,i)=>{const a=v.th+az,ph=v.w*2+i*Math.PI,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,q=v.go?Math.sin(ph)*2.2*s:0;mfBall(bx+Math.sin(a)*RX*.7+q+s,-1.6+Math.cos(a)*2-l,3,1.8,P2,.85);}),
    coin=()=>{const c=bx-s*2.4,y=by-9.6-v.cs*.8,r=6.2,w=r*(.42+.58*z);mfBall(c,y,w,r,G,1.05);ctx.beginPath();ctx.ellipse(c,y,w*.68,r*.68,0,0,7);ctx.strokeStyle=G[4];ctx.lineWidth=1;ctx.stroke();mfShape([[c,y-3],[c+w*.36,y],[c,y+3],[c-w*.36,y]],mfR('#fff0a0'),[c-2,y-2,c+2,y+2],.6);const t=(v.t*.4167+v.ph)%1;if(t<.25){const k=2.6*Math.sin(t*4*Math.PI);haL([[c+w*.5-k,y-4],[c+w*.5+k,y-4]],'#fff',1);haL([[c+w*.5,y-4-k],[c+w*.5,y-4+k]],'#fff',1);}},
    body=()=>{if(!v.bk)coin();mfBall(bx,by,RX,7.9,C,1.05);const l=[[bx-s*4-6.6*z,by+5.4],[bx-s*5.4-3.4*z,by-3,bx-s*3-2*z,by-7.4]],r=[[bx-s*4+6.6*z,by+5.4],[bx-s*5.4+3.4*z,by-3,bx-s*3+2*z,by-7.4]];for(const q of [l,r])haL(q,K[3],1.9);if(v.bk)coin();},
    head=()=>{const hx=bx+s*(RX+.4),hy=by-2.8+v.cs*2.6;const ear=k=>{const x=hx+k*6.6*Math.max(.36,z)-s*3,y=hy-6;mfBall(x,y,4.5,4.9,C,1,k*.35*z);if(!v.bk)mfDot(x+s*.4,y+.5,2.9,3.3,P2[2],k*.35*z);if(k<0)mfDot(x-3.2,y+2.8,1.3,1.3,G[2]);};ear(-v.f);ear(v.f);
      const n=s*3.4;mfShape([[hx-7.8,hy-1],[hx-7.4,hy-7.2,hx,hy-7.2],[hx+7.4,hy-7.2,hx+7.8,hy-1],[hx+7.4+n*.6,hy+3.4,hx+2.6+n,hy+5.6],[hx+n,hy+6.6,hx-2.6+n,hy+5.6],[hx-7.4+n*.6,hy+3.4,hx-7.8,hy-1]],C,[hx-6,hy-6,hx+6,hy+5],1.05);if(v.bk)return;
      const q=mfAt(v,0,-.4,8.6,6.4,hx,hy),c=Math.max(.6,v.cs);mfDot(q[0]+s*.4,q[1]+.7,4*c,2.5,B[2]);mfWhisk(q[0]+s,q[1]+.4,5.4,c,C[5]);mfShape([[q[0]+s-1.4*c,q[1]+2.2],[q[0]+s+1.4*c,q[1]+2.2],[q[0]+s+1.1*c,q[1]+4.6],[q[0]+s-1.1*c,q[1]+4.6]],B,[0,q[1],0,q[1]+5],.7);
      mfBall(q[0]+s*1.6,q[1]-1.3,1.9*c+.2,1.4,P2,.7);mfEyes(v,hx,hy-.4,7.8,6.4,{az:.62,el:.12,w:2,h:2.5,iris:'#e8a020',brow:1});};
  if(v.bk){head();feet();body();tail();}else{tail();feet();body();head();}};

/* ---- Ivy Creeper: ivy that has taken over a broken urn ---- */
function mfIvy(l,R){const one=([x,y,a,r],k)=>{const c=Math.cos(a)*r,s=Math.sin(a)*r,f=(u,w)=>[x+u*c*k-w*s*k,y+u*s*k+w*c*k],p=[f(-.1,0),f(-.5,.62),f(.12,.78),f(.36,.42),f(1,0),f(.36,-.42),f(.12,-.78),f(-.5,-.62)];ctx.moveTo(...p[0]);for(let i=1;i<8;i++)ctx.lineTo(...p[i]);ctx.closePath();};
  ctx.beginPath();for(const q of l)one(q,1);ctx.strokeStyle=R[5];ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=R[2];ctx.fill();ctx.beginPath();for(const [x,y,a,r] of l){ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7);}ctx.strokeStyle=R[0];ctx.lineWidth=.8;ctx.stroke();}
MFN.ivycreeper=v=>{const U=mfR('#c9b79c'),G=mfR('#58a844'),L=mfR('#7cc858'),F=mfR('#ff9ccc'),s=v.sn,st=v.go?Math.sin(v.w*2):0,sw=v.br;mfShadow(13);
  // runners it walks on
  const run=b=>{const l=[];for(const [az,r] of [[1,17],[-1,17],[2.2,16],[-2.2,16]]){const a=v.th+az,x=Math.sin(a),c=Math.cos(a);if((c<0)!==b)continue;const u=v.go?Math.max(0,Math.sin(v.w*2+az*2))*2.4:0,X=x*r,Y=-1+c*3-u,p=[[x*6,-7],[x*(r-3),-9-u,X,Y]];haL(p,G[5],3.6);haL(p,G[3],2.1);l.push([X,Y,x<0?2.7:.44,4.6]);}if(l.length)mfIvy(l,L);};run(true);
  ctx.translate(0,-Math.abs(st));ctx.rotate(st*.05);
  mfShape([[-6.4,-1.4],[-11.4,-4,-11.6,-9.4],[-11.4,-14,-7.6,-16.6],[7.6,-16.6],[11.4,-14,11.6,-9.4],[11.4,-4,6.4,-1.4],[0,.4,-6.4,-1.4]],U,[-9,-15,9,-1],1.1);
  haL([[-11.2,-11.4],[0,-8.4,11.2,-11.4]],U[4],1);haL([[-10.8,-6.4],[0,-3,10.8,-6.4]],U[4],1);{const P=[];for(let i=0;i<14;i++){const a=v.th+i*.449;if(Math.cos(a)<.12)continue;P.push([Math.sin(a)*10.6,-8.6+Math.cos(a)*2.4-(i%2?2.2:0)]);}ctx.beginPath();for(const [x,y] of P){ctx.moveTo(x-1.1,y+1.1);ctx.lineTo(x+1.1,y+1.1);ctx.lineTo(x,y-1.3);ctx.closePath();}ctx.fillStyle='#b8573c';ctx.fill();}
  {const q=mfAt(v,-1.1,.05,11.4,8,0,-9);if(q[2]>.2)haL([[q[0]-1,q[1]-6],[q[0]+1.6,q[1]-2.6],[q[0]-.6,q[1]],[q[0]+1,q[1]+3]],U[5],1);}
  // the crown of ivy, leaves behind and round the brow
  const y=-22+sw*.4,leaf=(b,l=[])=>{for(let i=0;i<10;i++){const a=v.th+i*.628+.3,x=Math.sin(a),c=Math.cos(a);if((c<-.05)!==b)continue;const e=i%2;l.push([x*(10.6+e),y+(e?-7:-2)+(c>0?(e?-1.6:1.6)*c-3.4*c:0),Math.atan2(e?-.7:.35,x||.01),5.6]);}mfIvy(l,b?G:L);};leaf(true);
  mfCloud(0,y,8,5.6,9,4.4,G,2.2);leaf(false);
  if(!v.bk){const q=mfAt(v,0,-.1,6,5,0,y+1.6),c=Math.max(.62,v.cs);mfBall(q[0]*.7,y+2.2,8.2*c+.6,6.8,mfR('#dff0b0'),.95);mfCheeks(v,0,y+2,8.4,6.6,'rgba(255,120,120,.5)',.8,-.3);mfEyes(v,0,y+1.4,8.4,6.4,{az:.46,w:2.2,h:2.9,iris:'#b03a8a'});mfMouth(v,0,y+1.8,8.2,6.6,-.5);}
  mfIvy([[-4,y-8.4,-2.3+sw*.05,5],[4.6,y-8.2,-.8+sw*.05,5]],L);mfFlower(-s*2.4,y-9.8,5.2,F[1],F[5]);run(false);};

/* ---- Stone Sentry: a carved guard, moss on its shoulder, light behind the visor ---- */
MFN.stonesentry=v=>{const C=mfR('#c3beb4'),D=mfR('#979289'),M=mfR('#7fb84a'),E=v.al?'#ffb04a':'#7dfbe4',s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-17-(v.go?Math.abs(st)*1.1:-v.br*.25),W=9.6+z*1.6;mfShadow(14,6);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*4.8+s*k*st*2,y=-2.6+Math.cos(a)*1.2-l;haL([[Math.sin(a)*4.4,by+7],[x,y-1]],D[5],7.6);haL([[Math.sin(a)*4.4,by+7],[x,y-1]],D[2],5.6);mfShape([[x-4.4,y+2.4],[x-4+s,y-2,x+s,y-2.2],[x+4+s,y-2,x+4.4+s,y+2.4]],C,[x-4,y-2,x+4,y+2],1);}
  const spear=k=>{const a=v.th+k*1.25,c=Math.cos(a),x=Math.sin(a)*(W+5)+s*2,y=by+1+c*2.4,t=v.al?.18*(s||.4):0;ctx.save();ctx.translate(x,y);ctx.rotate(t+k*.05*z);haL([[0,15],[0,-19]],D[5],3.6);haL([[0,15],[0,-19]],D[1],1.9);mfShape([[-1.8,-17.6],[-4,-21.4],[0,-30],[4,-21.4],[1.8,-17.6]],C,[-3,-28,3,-18],1);ctx.beginPath();ctx.moveTo(0,-28.6);ctx.lineTo(3,-21.4);ctx.lineTo(0,-18.4);ctx.closePath();ctx.fillStyle=C[3];ctx.fill();ctx.restore();haL([[Math.sin(a)*(W-1),by-5],[x,y]],D[5],6.4);haL([[Math.sin(a)*(W-1),by-5],[x,y]],D[2],4.6);mfBall(x,y,3.4,3.2,C,1);pad(a,0);},
    shield=k=>{const a=v.th+k*1.05,c=Math.cos(a),x=Math.sin(a)*(W+3.4)+s*2.4,y=by+2+c*2.4-(v.al?1.6:0),q=.45+.55*Math.abs(Math.cos(v.th+k*.35)),b=c<-.1;pad(a,1);mfShape([[x-7.4*q,y-8.4],[x,y-11,x+7.4*q,y-8.4],[x+8*q,y+3,x,y+10.6],[x-8*q,y+3,x-7.4*q,y-8.4]],b?D:C,[x-6,y-8,x+6,y+8],1.1);if(b)return;
      ctx.beginPath();ctx.moveTo(x-5.4*q,y-6.6);ctx.quadraticCurveTo(x,y-8.6,x+5.4*q,y-6.6);ctx.quadraticCurveTo(x+5.8*q,y+2,x,y+7.8);ctx.quadraticCurveTo(x-5.8*q,y+2,x-5.4*q,y-6.6);for(let i=0;i<8;i++){const g=i*.785;ctx.moveTo(x+Math.cos(g)*3.2*q,y-1+Math.sin(g)*3.2);ctx.lineTo(x+Math.cos(g)*4.7*q,y-1+Math.sin(g)*4.7);}ctx.strokeStyle=C[4];ctx.lineWidth=1.1;ctx.stroke();mfBall(x,y-1,2.5*q,2.5,mfR(E),.9);},
    pad=(a,m)=>{const x=Math.sin(a)*(W+.4),y=by-6.6+Math.cos(a);mfBall(x,y,5,4.4,C,1.05);if(m)mfCloud(x,y-3,2.6,.5,5,1.7,M,1.6);};
  const A=[[1,spear],[-1,shield]].sort((p,q)=>Math.cos(v.th+p[0]*1.2)-Math.cos(v.th+q[0]*1.2)),far=k=>Math.cos(v.th+k*1.15)<.1;for(const [k,f] of A)if(far(k))f(k);
  mfShape([[-W,by-7],[0,by-11,W,by-7],[W*.98,by+2,W*.7,by+7.6],[0,by+10,-W*.7,by+7.6],[-W*.98,by+2,-W,by-7]],C,[-W*.7,by-8,W*.8,by+7],1.1);haL([[-W*.74,by+4.8],[0,by+7.4,W*.74,by+4.8]],D[4],2.6);haL([[-W*.74,by+4.8],[0,by+7.4,W*.74,by+4.8]],D[1],1.2);{const q=mfAt(v,-.7,0,W,8,0,by);if(q[2]>.2)haL([[q[0]-2,q[1]-4],[q[0]+1,q[1]-1],[q[0]-1,q[1]+2]],C[4],1.1);}
  // the helm: a dome, a ridge over it, a slit with light in it
  const hx=s*3,hy=by-15.4+v.cs*.8;mfShape([[hx-9,hy+5.6],[hx-9.8,hy-9.4,hx,hy-10],[hx+9.8,hy-9.4,hx+9,hy+5.6],[hx+5,hy+8.4,hx,hy+8.4],[hx-5,hy+8.4,hx-9,hy+5.6]],C,[hx-7,hy-8,hx+7,hy+7],1.1);
  {if(z<.8){const p=[[hx-s*9.4,hy-1.6],[hx-s*9,hy-13.6,hx+s*1,hy-13],[hx+s*6.4,hy-12,hx+s*7.4,hy-6],[hx+s*2,hy-9.4,hx-s*2,hy-8.6],[hx-s*7,hy-7,hx-s*9.4,hy-1.6]];mfShape(p,D,[hx-6,hy-12,hx+6,hy-4],1);}else mfShape([[hx-2.2,hy-(v.bk?-3:4)],[hx-3,hy-13.4,hx,hy-14],[hx+3,hy-13.4,hx+2.2,hy-(v.bk?-3:4)]],D,[hx-2,hy-13,hx+2,hy-4],1);}
  if(!v.bk){const q=mfAt(v,0,-.06,8.6,7,hx,hy),c=Math.max(.5,v.cs),x=q[0]*.45+hx*.55;mfShape([[x-7*c,q[1]-2.6],[x,q[1]-1.4,x+7*c,q[1]-2.6],[x+7*c,q[1]+2],[x+1.5*c,q[1]+2.6],[x+1.2*c,q[1]+7],[x-1.2*c,q[1]+7],[x-1.5*c,q[1]+2.6],[x-7*c,q[1]+2]],mfR('#3a3f48'),[x,q[1]-3,x,q[1]+6],.9);
    const shut=!v.al&&(v.t+v.ph*7)%3.7<.13;for(const k of [-1,1]){const e=mfAt(v,k*.42,-.02,8.4,7,hx,hy),w=2.1*Math.min(1,.4+Math.cos(v.th+k*.42)*.65);if(Math.cos(v.th+k*.42)<.1)continue;if(shut){haL([[e[0]-w,e[1]+.4],[e[0]+w,e[1]+.4]],E,1);continue;}mfDot(e[0],e[1]+.2,w+.5,2.3,E);mfDot(e[0]-.3,e[1]-.4,w*.45,.9,'#ffffff');}}
  {const q=mfAt(v,2,1,8,9,hx,hy);mfCloud(q[0],q[1]-.6,2.6,.7,5,1.8,M,1.6);}for(const [k,f] of A)if(!far(k))f(k);};

/* ---- Relic Mimic: a treasure chest with an appetite ---- */
MFN.relicmimic=v=>{const W0=mfR('#a8683a'),Wd=mfR('#8a5030'),G=mfR('#ffc840'),T='#fff6e2',s=v.sn,c=v.cs,hop=v.go?Math.abs(Math.sin(v.w)):0,W=13.4,D=8.6,H=12.6,o=v.al?.5+.16*Math.sin(v.t*7.854):v.go?.12+.24*hop:.13+.05*v.br;mfShadow(16-hop*2,6.4);
  for(const [l,d] of [[-9,-5],[9,-5],[-9,6],[9,6]])mfBall(l*c+d*s,-1.2+(d*c-l*s)*.34-hop*3,3,2.1,G,.9);
  ctx.translate(0,-1.6-hop*5);const P=(l,d,h)=>[l*c+d*s,-h+(d*c-l*s)*.36],face=(p,R,k,lw=1.05)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fillStyle=R[k];ctx.fill();ctx.strokeStyle=R[5];ctx.lineWidth=lw;ctx.stroke();},
    side=s>0?-1:1,fr=c>=0?1:-1,strip=(p,col)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fillStyle=col;ctx.fill();};
  // the box: inside, the side you see, then the front (or the back), with gold at the corners
  face([P(-W,-D,H),P(W,-D,H),P(W,D,H),P(-W,D,H)],mfR('#5c1a2c'),3);
  const teeth=(l,up)=>{ctx.beginPath();for(const [a,b,t] of l){ctx.moveTo(...a);ctx.lineTo(...t);ctx.lineTo(...b);}ctx.strokeStyle='#5a2a20';ctx.lineWidth=1.2;ctx.stroke();ctx.fillStyle=T;ctx.fill();},
    R=(d,h)=>{const x=d+D,y=h-H;return [-D+x*Math.cos(o)-y*Math.sin(o),H+x*Math.sin(o)+y*Math.cos(o)];}; // the lid swings on its back edge
  const base=()=>{if(Math.abs(s)>.06){const l=side*W;face([P(l,-D,0),P(l,D,0),P(l,D,H),P(l,-D,H)],Wd,3);strip([P(l,-D,0),P(l,D,0),P(l,D,2.4),P(l,-D,2.4)],G[3]);}
      const d=fr*D;if(Math.abs(c)>.06){face([P(-W,d,0),P(W,d,0),P(W,d,H),P(-W,d,H)],W0,2);ctx.beginPath();for(const h of [4.4,8.4]){ctx.moveTo(...P(-W+2,d,h));ctx.lineTo(...P(W-2,d,h));}ctx.strokeStyle=W0[4];ctx.lineWidth=.9;ctx.stroke();for(const k of [-1,1])strip([P(k*W,d,0),P(k*(W-3),d,0),P(k*(W-3),d,H),P(k*W,d,H)],G[2]);}},
    lid=()=>{const A=[0,.5,1.05,1.57,2.09,2.64,Math.PI].map(a=>R(Math.cos(a)*D,H+Math.sin(a)*7)),L=side*W;
      if(c>0){const m=[R(D,H),R(-D,H)].map(q=>q);face([P(-W,...m[0]),P(W,...m[0]),P(W,...m[1]),P(-W,...m[1])],mfR('#5c1a2c'),2);}
      const Q=[];for(let i=0;i<6;i++){const a=A[i],b=A[i+1];Q.push([a,b,i]);}if(c>=0)Q.reverse();
      if(Math.abs(s)>.06){ctx.beginPath();A.forEach((q,i)=>i?ctx.lineTo(...P(L,...q)):ctx.moveTo(...P(L,...q)));ctx.closePath();ctx.fillStyle=Wd[3];ctx.fill();ctx.strokeStyle=Wd[5];ctx.lineWidth=1.05;ctx.stroke();}
      for(const [a,b,i] of Q){const p=[P(-W,...a),P(W,...a),P(W,...b),P(-W,...b)],n=(p[1][0]-p[0][0])*(p[2][1]-p[1][1])-(p[1][1]-p[0][1])*(p[2][0]-p[1][0]);if(n>0.01)continue;face(p,W0,i<2?2:i<4?1:3,.9);for(const k of [-1,1])strip([P(k*W,...a),P(k*(W-3),...a),P(k*(W-3),...b),P(k*W,...b)],i<4?G[1]:G[3]);}};
  if(v.bk){lid();base();const q=P(0,-D,H*.55);mfBall(q[0],q[1],2.2,2.2,G,.8);return;}
  base();{const l=[];for(const u of [-.72,-.36,0,.36,.72])l.push([P(W*u-1.9,D,H),P(W*u+1.9,D,H),P(W*u,D-.6,H+3)]);teeth(l);}
  // the tongue lolls over the lip
  {const w=Math.sin(v.t*2.618+v.ph)*1.6,a=P(3,2,H),b=P(4,D,H+.6),e=P(5,D+1,4.6-(v.al?1.6:0)),q=[[a[0],a[1]],[b[0],b[1]-2,b[0]+w*.3,b[1]+1],[e[0]+w*.4,(b[1]+e[1])/2,e[0]+w,e[1]]];haL(q,'#7a1c4a',6);haL(q,'#f0609a',4.2);haL(q,'#c23c78',.9);}
  lid();{const l=[],m=R(D,H);for(const u of [-.84,-.54,-.18,.18,.54,.84]){const k=R(D-.4,H-3.4);l.push([P(W*u-1.9,...m),P(W*u+1.9,...m),P(W*u,...k)]);}teeth(l);}
  // eyes on the lid, a gold lock for a nose
  const e=R(D*.9,H+3.8),X=P(0,...e),r=Math.hypot(e[0],5.4);mfEyes(v,0,X[1]-e[0]*.36*c+r*.16*c-.6,r,8,{az:Math.atan2(5.4,Math.max(3,e[0])),el:.02,w:2.9,h:3.5,iris:'#a03ad0'});{const m=P(0,...R(D+.4,H+.6));mfShape([[m[0]-2.2*c,m[1]-2],[m[0]+2.2*c,m[1]-2],[m[0]+2*c,m[1]+2],[m[0],m[1]+3.2],[m[0]-2*c,m[1]+2]],G,[m[0]-2,m[1]-2,m[0]+2,m[1]+3],.8);mfDot(m[0],m[1]+.2,.8*c,1,'#4a2010');}};

/* ---- Cragling: a chunk of the cliff with sky-blue crystal grown through it ---- */
MFN.cragling=v=>{const G=mfR('#8f9ab8'),D=mfR('#6c7696'),K=mfR('#8fe0ff'),s=v.sn,st=v.go?Math.sin(v.w*2):0;mfShadow(13);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.6:0;mfBall(Math.sin(a)*5.6+s,-2.4+Math.cos(a)*1.2-l,4.4,2.9,D,1);}
  ctx.translate(0,-Math.abs(st)*1.1+v.br*.2);ctx.rotate(st*.045);
  const arm=k=>{const a=v.th+k*1.45,x=Math.sin(a),c=Math.cos(a),b=v.go?Math.sin(v.w*2+(k>0?0:Math.PI))*2:v.br*.5,X=x*14.6+s*(v.al?3:b),Y=-8+c*2.2-(v.al?4.6:0)-b*.4;mfBall(x*11,-14+c,3.4,3.2,D,.95);mfShape([[X-4.8,Y+1],[X-3.6,Y-4],[X+1.4,Y-5],[X+4.8,Y-1.6],[X+4,Y+3.6],[X-1.6,Y+4.6]],G,[X-4,Y-4,X+4,Y+4],1.05);if(c>-.2)mfGems([[X+x*2,Y-3.4,-1.57+x*.6,4.6,1.4]],K,.75);};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.45)<-.05)arm(k);
  {const x=-s*3.6,y=-24+(v.bk?3:0);mfGems([[x-6,y+3,-2.15,8,2],[x+6,y+3,-1,8,2],[x-2.6,y,-1.8,11.6,2.5],[x+2.8,y,-1.3,13.6,2.7]],K,1);}
  mfShape([[-10.6,-5.4],[-12.4,-13],[-9.6,-20.6],[-3,-24.6],[5.4,-24],[11,-19],[12.2,-11],[9.4,-4.4],[2,-2],[-6,-2.4]],G,[-9,-22,10,-3],1.1);
  ctx.beginPath();ctx.moveTo(-9.6,-20.6);ctx.lineTo(-3,-24.6);ctx.lineTo(5.4,-24);ctx.lineTo(2.4,-19.4);ctx.lineTo(-5.4,-17.6);ctx.closePath();ctx.fillStyle=G[1];ctx.fill();ctx.beginPath();ctx.moveTo(11,-19);ctx.lineTo(12.2,-11);ctx.lineTo(9.4,-4.4);ctx.lineTo(7.4,-10.4);ctx.closePath();ctx.fillStyle=G[3];ctx.fill();
  {const l=[];for(const [a,e] of [[1.35,.1],[-1.5,-.1],[2.7,.1],[-2.5,.35]]){const q=mfAt(v,a,e,11.4,10,0,-13);if(q[2]>.25)l.push([q[0],q[1]+2,-1.57+Math.sin(v.th+a)*.8,5,1.7]);}if(l.length)mfGems(l,K,.8);}
  mfEyes(v,0,-11.4,10.8,9.4,{az:.46,w:2.4,h:3,iris:'#38b4f0',brow:1});mfMouth(v,0,-11.4,10.6,9,-.44);
  for(const k of [-1,1])if(Math.cos(v.th+k*1.45)>=-.05)arm(k);};

/* ---- Cliff Goat: a shaggy white climber, swept horns, a beard and a mouthful of moss ---- */
MFN.cliffgoat=v=>{const C=mfR('#f3ead8'),D=mfR('#c9b79c'),N=mfR('#a8784c'),H=mfR('#5a4238'),M=mfR('#84c04e'),s=v.sn,z=Math.abs(v.cs),RX=9.6+Math.abs(s)*4,run=v.go?Math.sin(v.w):0,bx=-s*4.4,by=-18.4-(v.go?Math.abs(run)*1.5:-v.br*.3);ctx.scale(.86,.86);mfShadow(RX+3.4,5.4,bx*.4);
  const legs=()=>mfFour(v,.55,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*RX*.74,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph):0,l=v.go?Math.max(0,Math.cos(ph))*3.4:0,X=x+q*4.4*s,y=-1.4+c*2.6-l;for(const [k,w] of [[C[5],5.2],[c<-.2?D[2]:C[2],3.7]])haL([[x,by+3],[x+q*2.2*s-s*.8,by+10-l*.4],[X,y-1.4]],k,w);mfShape([[X-2.5,y-1.8],[X+2.5,y-1.8],[X+2.9,y+1.6],[X-2.9,y+1.6]],H,[X-2,y-1,X+3,y+1],.8);}),
    body=()=>{const w=run*.8,P=[[-RX,by-2],[-RX,by-8,0,by-8.4],[RX,by-8,RX,by-2],[RX+1,by+3,RX*.86,by+8+w],[RX*.6,by+5.4],[RX*.42,by+9.4+w],[RX*.14,by+6],[-RX*.1,by+9.8+w],[-RX*.36,by+6],[-RX*.6,by+9+w],[-RX*.76,by+5.4],[-RX*.94,by+7+w],[-RX-1,by+2,-RX,by-2]].map(p=>p.map((q,i)=>i%2?q:q+bx));mfShape(P,C,[bx-RX*.6,by-7,bx+RX*.7,by+8],1.05);ctx.beginPath();for(const [a,b] of [[-.5,-1],[.1,1],[.55,-2]]){ctx.moveTo(bx+RX*a,by+b);ctx.quadraticCurveTo(bx+RX*a-1.4,by+b+2.4,bx+RX*a+.6,by+b+4.6);}ctx.strokeStyle=D[3];ctx.lineWidth=1.1;ctx.stroke();mfCloud(bx-s*2,by-7.6,3.4,.6,6,1.7,M,1.6);},
    tail=()=>{const q=mfAt(v,Math.PI,.35,RX,7,bx,by),w=Math.sin(v.t*5.236+v.ph)*1.2;mfShape([[q[0]-2.4,q[1]+1],[q[0]-s*3-2+w*z,q[1]-4,q[0]-s*5+w*z,q[1]-6],[q[0]+2+w*z,q[1]-3,q[0]+2.4,q[1]+1.6]],C,[q[0]-2,q[1]-5,q[0]+2,q[1]+1],.95);},
    head=()=>{const hx=bx+s*(RX+2),hy=by-9.6+v.cs*2+(v.al?3:run*.6);{const x=bx+s*(RX-3.4),y=by-2+v.cs*2;for(const [c,w] of [[C[5],11],[C[2],9]])haL([[x,y],[x+s*3.4,hy+3]],c,w);}
      const horn=k=>{const x=hx+k*3.6*Math.max(.35,z)-s*1.6,y=hy-5,X=x+k*5.4*z-s*9,L=[[x,y],[x+k*1.6*z-s*1,y-9.4,X,y-10.6]];haL(L,N[5],5.2);haL(L,N[2],3.6);mfBall(X,y-10.6,1.8,1.8,N,.9);const l=[];for(const u of [.25,.45,.65]){const i=1-u,px=i*i*x+2*i*u*(x+k*1.6*z-s)+u*u*X,py=i*i*y+2*i*u*(y-9.4)+u*u*(y-10.6);l.push([px,py]);}ctx.beginPath();for(const [a,b] of l){ctx.moveTo(a-1.5,b+.9);ctx.lineTo(a+1.5,b-.9);}ctx.strokeStyle=N[4];ctx.lineWidth=1;ctx.stroke();},
        ear=k=>{const x=hx+k*6.6*Math.max(.3,z)-s*3;mfLeaf(x-k*1.4,hy-2.6,k>0?.34:Math.PI-.34,7.4*Math.max(.62,z),2.3,C,.95);};
      horn(-v.f);horn(v.f);ear(-v.f);
      // the long face, then the beard under it
      const n=s*4.6;if(!v.bk)mfShape([[hx+n*1.1-2.8,hy+6],[hx+n*1.1-2,hy+11,hx+n*.9+run*.6,hy+14.6],[hx+n*1.1+2.4,hy+11,hx+n*1.1+2.8,hy+6]],C,[hx+n-2,hy+6,hx+n+2,hy+14],.95);
      mfShape([[hx-6.6,hy-2],[hx-6.4,hy-7.4,hx,hy-7.6],[hx+6.4,hy-7.4,hx+6.6,hy-2],[hx+6+n*.5,hy+3,hx+3.8+n,hy+6.2],[hx+n,hy+9.6,hx-3.8+n,hy+6.2],[hx-6+n*.5,hy+3,hx-6.6,hy-2]],C,[hx-5,hy-6,hx+6,hy+7],1.05);ear(v.f);if(v.bk)return;
      const q=mfAt(v,0,-.7,5.6,7.4,hx+s*1.4,hy),c=Math.max(.6,v.cs);mfDot(q[0]+s*.6,q[1]+.4,3.2*c,2.3,mfR('#f0c8b0')[2]);for(const k of [-1,1])mfDot(q[0]+s*.8+k*1.2*c,q[1]-.4,.65,.55,H[4]);haL([[q[0]+s-1.8*c,q[1]+1.7],[q[0]+s,q[1]+2.7,q[0]+s+1.8*c,q[1]+1.7]],H[4],.9);
      const m=Math.sin(v.t*5.236+v.ph)*.14,mx=q[0]+s*1.4+1.8*c;for(const a of [.25,1])mfLeaf(mx,q[1]+1.9,(v.f>0?a:a-.1)+m,4.6,1.4,M,.75);
      mfEyes(v,hx,hy-1,6.8,6,{az:.68,el:.02,w:2,h:2.5,iris:'#e0a030',brow:1});mfCloud(hx+s*1.6,hy-6.6,2.6*Math.max(.7,z),.5,5,2,C,1.7);};
  if(v.bk){head();legs();body();tail();}else{tail();legs();body();head();}};

/* ---- Crag Kestrel: a small falcon, slate cap, dark tears and long pointed wings ---- */
MFN.cragkestrel=v=>{const C=mfR('#d8793c'),D=mfR('#5a4048'),S1=mfR('#8298b8'),B=mfR('#fff0d0'),Y=mfR('#ffc02c'),s=v.sn,z=Math.abs(v.cs),w=v.t*(v.go?10.472:7.854)+v.ph,fl=Math.sin(w),fy=-24-Math.sin(w-.8)*1.5;mfShadow(9.5);
  const wing=k=>{ctx.save();ctx.translate(k*6.4*Math.max(.3,z)-s*1.4,fy-3);ctx.scale(k*(k*s>0?.45+.55*z:.66+.34*z),1);ctx.rotate(-.22-fl*.5);
      mfShape([[-2,-3],[6,-7.6,13,-6.4],[20,-5.4,24.4,-.4],[20.4,-.6],[21,2.2],[16.8,1.4],[16.6,4.4],[12.6,3.4],[11.4,6.6],[7.6,5.4],[5.4,8.4],[2,6.8,-2,-3]],D,[0,-6,14,7],1.05);
      haPath([[-1,-2.2],[6,-6.4,13,-5.4],[16,-4.8,18,-3],[13,-1.4,11.4,1],[7,1.4,5.4,4.4],[1,4,-1,-2.2]]);ctx.fillStyle=C[2];ctx.fill();ctx.beginPath();for(const [x,y] of [[4,-1.6],[8.4,-3],[12.6,-3.6],[5,1.6],[9,-.4]]){ctx.moveTo(x+1,y);ctx.ellipse(x,y,1,.75,0,0,7);}ctx.fillStyle=D[3];ctx.fill();ctx.restore();},
    tail=()=>{const x=-s*6.4,y=fy+7-v.cs*1.6,e=-s*6;mfShape([[x-2.8,y-3],[x-3.8+e,y+8],[x+e,y+9.6,x+3.8+e,y+8],[x+2.8,y-3]],S1,[x-3,y-2,x+3,y+8],1);haL([[x-3.4+e,y+6],[x+e,y+7.4,x+3.4+e,y+6]],D[3],1.7);},
    body=()=>{for(const k of [-1,1]){const x=k*3*Math.max(.5,z)+s*1.6,y=fy+8.6;mfDot(x,y+.9,2.5,1.9,Y[5]);for(const d of [-1,0,1])mfDot(x+d*1.2,y+1,.85,1.4,Y[2]);}mfShape([[-7.6,fy-3],[-8.6,fy+4,-3.4,fy+8.6],[0,fy+10.6,3.4,fy+8.6],[8.6,fy+4,7.6,fy-3],[5,fy-7.6,0,fy-7.6],[-5,fy-7.6,-7.6,fy-3]],C,[-6,fy-6,7,fy+8],1.1);
      if(v.bk){ctx.beginPath();for(const [x,y] of [[-3,0],[3,0],[0,3],[0,-2.6]]){ctx.moveTo(x+1,fy+y);ctx.ellipse(x,fy+y,1,.8,0,0,7);}ctx.fillStyle=D[3];ctx.fill();return;}
      const q=mfAt(v,0,-.2,6.4,6,0,fy+1),c=Math.max(.55,v.cs),X=q[0]*.8;mfDot(X,q[1]+.8,5*c,6,B[2]);ctx.beginPath();for(const [x,y] of [[-2,-1.6],[2,-1.6],[0,.8],[-2.2,3],[2.2,3]]){ctx.moveTo(X+x*c+.8,q[1]+y);ctx.ellipse(X+x*c,q[1]+y,.8,1.1,0,0,7);}ctx.fillStyle=C[4];ctx.fill();},
    head=()=>{const hx=s*4.4,hy=fy-9.6+v.cs*.8;mfBall(hx,hy,8.6,7.7,S1,1.1);mfLeaf(hx-s*3,hy-6.4,-1.57-s*.9-.2,5.4,1.7,S1,.95);mfLeaf(hx-s*3.4,hy-5.8,-1.57-s*1.2+.3*z+.2,5,1.6,S1,.95);if(v.bk)return;
      const c=Math.max(.55,v.cs),q=mfAt(v,0,-.3,8.4,7.2,hx,hy);{const x=hx+s*4;haPath([[x-6*c,hy+.6],[x,hy-2.6,x+6*c,hy+.6],[x+6*c,hy+5,x,hy+6.6],[x-6*c,hy+5,x-6*c,hy+.6]]);ctx.fillStyle=B[1];ctx.fill();}
      for(const k of [-1,1]){const e=mfAt(v,k*.52,-.1,8.6,7,hx,hy);if(Math.cos(v.th+k*.52)>.12)haL([[e[0],e[1]],[e[0]+k*.5,e[1]+3.4]],D[3],1.8);}
      mfEyes(v,hx,hy-.4,8.4,7,{az:.52,el:.06,w:2.3,h:2.8,iris:'#ffb020',brow:1});const n=s*3;mfShape([[q[0]-2.1*c,q[1]-1.8],[q[0]+2.1*c,q[1]-1.8],[q[0]+1.8*c+n,q[1]+1,q[0]+n*1.1,q[1]+4],[q[0]-1.6*c+n*.5,q[1]+1.8,q[0]-2.1*c,q[1]-1.8]],Y,[q[0]-2,q[1]-1,q[0]+2,q[1]+3],.9);mfDot(q[0]+n*1.02,q[1]+2.9,.9,1,D[4]);};
  const n=v.f>0?-1:1;if(v.bk){head();body();tail();wing(-1);wing(1);}else{tail();wing(n);body();wing(-n);head();}};

/* ---- Storm Wisp: a small thundercloud in a temper ---- */
MFN.stormwisp=v=>{const C=v.al?mfR('#6a68a8'):mfR('#8a9cd4'),L=mfR('#fff0a0'),Z=mfR('#ffe04a'),s=v.sn,fy=-24+Math.sin(v.t*2.618+v.ph)*2,f=(v.t*1.25+v.ph)%1,on=v.al||f<.5;mfShadow(9);
  {const q=ctx.createRadialGradient(0,fy,6,0,fy,22);q.addColorStop(0,v.al?'rgba(255,230,110,.45)':'rgba(170,215,255,.45)');q.addColorStop(1,'rgba(170,210,255,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,fy,22,0,7);ctx.fill();}
  // the bolt it trails, and two small ones
  const bolt=(x,y,k,lean)=>mfShape([[x-2.6*k,y],[x+2.8*k,y],[x+.8*k+lean*.4,y+5*k],[x+3.4*k+lean*.4,y+5*k],[x-2*k+lean,y+14*k],[x-.6*k+lean*.4,y+7.4*k],[x-3.4*k+lean*.3,y+7.4*k]],Z,[x-2,y,x+2,y+12*k],1);const e=-s*(v.go?5:2);bolt(-s*2,fy+7,1.02,e);if(on){bolt(-8.6,fy+8.4,.6,e*.5);bolt(8.4,fy+8.4,.6,e*.5);}
  const p=v.br*.4,B=[[-10.4,2.6,5.4],[-7,-4.4,6.4+p*.4],[0,-8,7.4+p*.5],[7.2,-4.6,6.4+p*.4],[10.6,2.6,5.4],[5,5,5.4],[-5,5,5.4]];ctx.beginPath();for(const [x,y,r] of B){const X=x-s*(y<-3?2.4:0);ctx.moveTo(X+r,fy+y);ctx.arc(X,fy+y,r,0,7);}ctx.strokeStyle=C[5];ctx.lineWidth=2.2;ctx.stroke();const g=ctx.createLinearGradient(-5,fy-15,4,fy+10);g.addColorStop(0,MF.white?'#fff':'#f6faff');g.addColorStop(.34,C[1]);g.addColorStop(.7,C[2]);g.addColorStop(1,C[3]);ctx.fillStyle=g;ctx.fill();ctx.fillRect(-8,fy-6,16,12);
  mfArcs([[-7-s*2.4,fy-4.6,4,2.9,4.5],[-s*2.4,fy-8.4,4.8,3.4,5],[7.2-s*2.4,fy-4.4,4,4.6,6]],MF.white?'#fff':'#ffffff',1.2);if(v.bk){mfArcs([[-4,fy+1,3.4,.2,2.4],[4.4,fy+2,3.4,.8,2.9]],C[3],1.3);return;}
  mfCheeks(v,0,fy,10.4,8.6,'rgba(255,150,170,.6)',.84,-.3);mfEyes(v,0,fy-.4,10,8.4,{az:.46,w:2.4,h:3.2,iris:v.al?'#ffe04a':'#3a78e0',brow:1});mfMouth(v,0,fy,9.8,8.4,-.42);
  // a spark now and then
  if(on){const a=v.t*3.927+v.ph,x=Math.cos(a)*17,y=fy+Math.sin(a)*6;haL([[x-2.4,y-2],[x+.4,y-.6],[x-.6,y+.8],[x+2.4,y+2.2]],L[4],2.4);haL([[x-2.4,y-2],[x+.4,y-.6],[x-.6,y+.8],[x+2.4,y+2.2]],L[1],1.2);}};

MF.rig.add('cliffgoat');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{relicrat:[31,35,8],ivycreeper:[24,44,9],stonesentry:[26,52,9],relicmimic:[19,39,10],cragling:[24,42,7],cliffgoat:[19,46,7],cragkestrel:[33,50,6]}); // measured
