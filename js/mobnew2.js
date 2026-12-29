"use strict";
/* ================= the monsters of Whispering Woods drawn anew (owner request) =================
   Thornling, Grey Lupe, Mushcap, Barkling and Webspinner, with the helpers and the frame of js/mobnew.js (read that first).
   These woods bite back, so the faces are sterner than round the town. Looks only. */

/* ---- Thornling: a knot of bramble with two eyes in the dark of it ---- */
MFN.thornling=v=>{const B=mfR('#3f7a34'),V=mfR('#74b04a'),T=mfR('#f0dfb0'),R=mfR('#e0344a'),K=mfR('#2a4426'),air=v.go?Math.abs(Math.sin(v.w)):0,sq=v.go?(.5-air)*.12:v.br*.02,cy=-14;mfShadow(12.5-air*2);
  for(const k of [-1,1]){const a=v.th+k*1.35,l=v.go?Math.max(0,Math.sin(v.w+(k>0?0:Math.PI)))*2:0;mfLeg(Math.sin(a)*4,-5,Math.sin(a)*6.4,-3.6-l,Math.sin(a)*7+v.sn,-.9+Math.cos(a)-l,2.4,mfR('#7a5a34'));}
  ctx.translate(0,-air*5);ctx.scale(1+sq,1-sq);
  const thorn=(x,y,a,l)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a);mfShape([[0,-2.2],[l*.5,-1.4,l,.8],[l*.5,1.4,0,2.2]],T,[0,-2,0,2],.85);ctx.restore();};
  for(let i=0;i<11;i++){const a=i/11*MF.TAU+v.th*.5+.2;thorn(Math.cos(a)*10.6,cy+Math.sin(a)*10.2,a+.18,5.6+(i%3)*1.1);}
  mfBall(0,cy,12.2,11.6,B,1.05);ctx.save();ctx.beginPath();ctx.ellipse(0,cy,12.2,11.6,0,0,7);ctx.clip();
  // vines wound round it: great circles that turn with it
  for(const [t,o] of [[.5,.2],[-.62,1.5],[.12,2.7]]){const P=[];for(let i=0;i<=24;i++){const u=i/24*MF.TAU,az=u,el=Math.sin(u+o)*t*1.6,q=mfAt(v,az,el,12,11.2,0,cy);if(Math.cos(v.th+az)>-.12)P.push(q);else if(P.length)P.push(null);}
    let S1=[];const seg=[];for(const q of P){if(q)S1.push([q[0],q[1]]);else if(S1.length){seg.push(S1);S1=[];}}if(S1.length)seg.push(S1);if(seg.length>1&&!P.includes(null)===false)seg.unshift(seg.pop());for(const g of seg)if(g.length>1)for(const [c,l] of [[V[5],4.4],[V[2],3],[V[1],.9]])haL(g,c,l);}ctx.restore();
  for(const [a,e,s] of [[1.25,.55,3],[-1.2,.5,3],[2.2,-.1,3],[-2.3,.1,3],[3.1,.6,3.4],[.1,1.15,3.4]]){const q=mfAt(v,a,e,11.6,11,0,cy);if(q[2]>.1)thorn(q[0],q[1],Math.atan2(q[1]-cy-2,q[0])||-1.57,s+1.4);}
  for(const [a,e] of [[1.7,.25],[1.95,.05],[-1.6,.75],[-2.7,-.2],[2.9,.1]]){const q=mfAt(v,a,e,11.8,11.2,0,cy);if(q[2]>.1){mfBall(q[0],q[1],2,2,R,.8);mfDot(q[0]-.6,q[1]-.7,.5,.4,'#fff');}}
  const lw=v.br*.08;mfLeaf(-1,cy-11,-2.2+lw,7,2.5,V);mfLeaf(-1,cy-11,-1+lw,8.4,2.8,V);
  if(!v.bk){const q=mfAt(v,0,.02,8.6,8,0,cy),z=Math.max(.62,v.cs);mfShape([[q[0]-7.8*z,q[1]-1],[q[0]-6.4*z,q[1]-6.6,q[0]-1,q[1]-4.4],[q[0]+6*z,q[1]-7,q[0]+7.8*z,q[1]-1],[q[0]+7*z,q[1]+5.4,q[0],q[1]+4.6],[q[0]-7*z,q[1]+5.4,q[0]-7.8*z,q[1]-1]],K,[q[0],q[1]-6,q[0],q[1]+5],.9,[[0,4],[1,3]]);
    mfEyes(v,0,cy,9.4,8.6,{az:.42,el:.02,w:2,h:2.5,iris:'#ffc42e',brow:1});}};

/* ---- Grey Lupe: a wolf with a thick ruff and a brush of a tail ---- */
MFN.greylupe=v=>{const G=mfR('#8f98aa'),W=mfR('#eef0f4'),D=mfR('#5d6479'),I=mfR('#d99aa0'),s=v.sn,z=Math.abs(v.cs),RX=9.6+Math.abs(s)*4.4,run=v.go?Math.sin(v.w):0,bx=-s*4.6,by=-14.4-(v.go?Math.abs(Math.sin(v.w))*1.4:-v.br*.3);mfShadow(RX+3.4,5.2,bx*.4);
  const leg=(az,i)=>{const a=v.th+az,x=bx+Math.sin(a)*RX*.74,c=Math.cos(a),ph=v.w+i*Math.PI,q=v.go?Math.sin(ph):0,l=v.go?Math.max(0,Math.cos(ph))*3:0,fx=x+q*4.4*s,y=-1.4+c*2.6-l,far=c<-.2,R=far?D:G;for(const [k,w] of [[G[5],5.4],[R[2],3.9]])haL([[x,by+3],[x+q*2.4*s-s*.8,by+7.6-l*.4],[fx,y-.8]],k,w);mfBall(fx+s*.9,y,3.1,1.9,W,.85);},
    tail=()=>{const q=mfAt(v,Math.PI,.15,RX,7,bx,by),e=Math.abs(s),w=Math.sin(v.t*2.618*(v.go?2:1)+v.ph)*1.6,y=v.al?-2.4:0;ctx.save();ctx.translate(q[0],q[1]);ctx.scale(v.f,1);ctx.rotate(-(1-e)*.5+w*.05); // drawn pointing away to the left, turned the other way for the other side
      const X=-10.5*e-1.5,Y=-8.6-z*3+y;mfShape([[2.4,2.6],[-4.6*e-2,5,X-5.6,Y+9],[X-5.2,Y+2,X-1.6,Y-2.6],[X+3,Y+.4,X+5.4+z,Y+3.6],[2+z*2,-4,3.4,-1.4]],G,[X-3,Y,3,3],1);mfShape([[X-1.6,Y-2.6],[X+2,Y-.2,X+4,Y+2],[X+1.6,Y+2.2],[X+.4,Y+4.6],[X-1.8,Y+3.2],[X-4.4,Y+4.6],[X-4.4,Y+.8,X-1.6,Y-2.6]],W,[X-3,Y-1,X+3,Y+5],.75);ctx.restore();},
    body=()=>{mfBall(bx,by,RX,7.8,G);haPath([[bx-RX*.7,by+3.6],[bx,by+9,bx+RX*.7,by+3.6],[bx,by+6,bx-RX*.7,by+3.6]]);ctx.fillStyle=W[3];ctx.fill();for(const u of [-.45,0,.4])haL([[bx+u*RX-1.6,by-5.6+Math.abs(u)*2],[bx+u*RX,by-3.8+Math.abs(u)*2],[bx+u*RX+1.6,by-5.6+Math.abs(u)*2]],G[4],.9);},
    head=()=>{const hx=bx+s*(RX+1.4),hy=by-6.4+v.cs*1.8+(v.al?1.6:run*.6);
      // the ruff: a ragged collar
      {const x=bx+s*(RX-3.4),y=by-2.6+v.cs*2.4,P=[];for(let i=0;i<=14;i++){const a=i/14*MF.TAU+.2,r=i%2?7.6:10.4;P.push([x+Math.cos(a)*r*(.72+.3*z),y+Math.sin(a)*r*.92]);}mfShape(P,v.bk?G:W,[x-6,y-8,x+6,y+8],1,[[0,1],[.5,2],[1,3]]);}
      const ear=k=>{ctx.save();ctx.translate(hx+k*5.4*Math.max(.4,z)-s*2.2,hy-4.6);ctx.rotate(k*.24*z-s*.2-(v.al?s*.25:0));mfShape([[-3.6,1.6],[-2.4,-5.4,.2,-9.4],[3,-5,3.6,1.6]],G,[-3,-8,3,1],1);if(!v.bk){haPath([[-1.8,.8],[-1.2,-3.6,.2,-6.4],[1.6,-3.4,1.8,.8]]);ctx.fillStyle=I[2];ctx.fill();}ctx.restore();};for(const k of s>0?[1,-1]:[-1,1])ear(k);
      mfShape([[hx-8.6,hy-1],[hx-8.4,hy-7.6,hx,hy-7.8],[hx+8.4,hy-7.6,hx+8.6,hy-1],[hx+10,hy+3.4],[hx+6.4,hy+4],[hx+3,hy+7,hx,hy+7],[hx-3,hy+7,hx-6.4,hy+4],[hx-10,hy+3.4]],G,[hx-6,hy-7,hx+7,hy+6],1);if(v.bk)return;
      {const u=s*2.6;ctx.save();haPath([[hx-9,hy+3.4],[hx-8,hy+.6,hx-3+u,hy+1],[hx+u,hy-2.4,hx+3+u,hy+1],[hx+8,hy+.6,hx+9,hy+3.4],[hx+4,hy+7,hx,hy+6.6],[hx-4,hy+7,hx-9,hy+3.4]]);ctx.fillStyle=W[2];ctx.fill();ctx.restore();haL([[hx+u*.6,hy-7],[hx+u,hy-2.6]],D[2],2.2);}
      mfEyes(v,hx,hy,8,7,{az:.62,el:.12,w:1.9,h:2.3,iris:'#ffb52e',brow:1});
      const q=mfAt(v,0,-.38,9.4,8,hx,hy),c=Math.max(.7,v.cs);mfBall(q[0],q[1]+.4,4.2*c+Math.abs(s)*.8,3,W,.9);if(v.al){mfShape([[q[0]-3*c,q[1]+2],[q[0]+3*c,q[1]+2],[q[0]+2*c,q[1]+5.4,q[0],q[1]+5.4],[q[0]-2*c,q[1]+5.4,q[0]-3*c,q[1]+2]],mfR('#a02c40'),[q[0],q[1]+2,q[0],q[1]+5],.85);for(const k of [-1,1])mfShape([[q[0]+k*2.4*c-.7,q[1]+2],[q[0]+k*2.4*c+.7,q[1]+2],[q[0]+k*2.2*c,q[1]+4.4]],W,[0,0,1,1],.5);}else haL([[q[0]-2.4*c,q[1]+1.4],[q[0],q[1]+2.6,q[0]+2.4*c,q[1]+1.4]],D[5],.9);
      mfShape([[q[0]+s*1.4-1.9*c,q[1]-2],[q[0]+s*1.4+1.9*c,q[1]-2],[q[0]+s*1.4,q[1]+.5]],mfR('#3a3444'),[q[0]-2,q[1]-2,q[0]+2,q[1]+1],.7);};
  const L=[[.5,0],[-.5,1],[Math.PI-.5,1],[Math.PI+.5,0]].sort((a,b)=>Math.cos(v.th+a[0])-Math.cos(v.th+b[0]));
  if(v.bk){head();for(const l of L)leg(...l);body();tail();}else{tail();for(const l of L)leg(...l);body();head();}};

/* ---- Mushcap: an old toadstool under a broad red cap ---- */
MFN.mushcap=v=>{const C=mfR('#d83a34'),W=mfR('#fbf0da'),S=mfR('#e8d6b2'),st=v.go?Math.sin(v.w*2):0,s=v.sn,by=-Math.abs(st)*1.1;mfShadow(14);
  for(const k of [-1,1]){const a=v.th+k*1.57,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0;mfBall(Math.sin(a)*5.4+s,-1.9+Math.cos(a)*1.2-l,4.4,2.6,S,.95);}
  ctx.translate(0,by);ctx.rotate(st*.05);const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a),z=Math.cos(a),w=v.al?-3.4:v.go?Math.sin(v.w*2+k)*1.6:v.br*.6;mfBall(x*10,-8.6+z*1.6+w,2.6,3.6,W,.95,-x*.5);};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  mfShape([[-7.6,-18],[-9,-12,-10.2,-5],[-10.2,-1.4,-5,-1.2],[0,-.4,5,-1.2],[10.2,-1.4,10.2,-5],[9,-12,7.6,-18]],W,[-8,-14,9,0],1.05);for(const x of [-5.6,6.2])haL([[x,-4.6],[x*1.02,-2.4]],W[3],.8);
  mfEyes(v,0,-7.6,9.2,7.4,{az:.46,el:.06,w:1.9,h:2.6,iris:'#b03a2a'});if(!v.bk)for(const k of [-1,1]){const q=mfAt(v,k*.5,.6,9.2,7.4,0,-7.6);if(Math.cos(v.th+k*.5)>.15)mfBall(q[0],q[1]+(v.al?1:.2),2.7,1.2,mfR('#ffffff'),.7,k*(v.al?.5:-.12));}mfMouth(v,0,-7.6,9,7.4,-.42);
  // the ring on the stem, then the cap
  mfShape([[-8.6,-15],[-11,-11.8,-9.2,-11.4],[-6.6,-13,-4.6,-11],[-2.2,-12.8,0,-10.6],[2.2,-12.8,4.6,-11],[6.6,-13,9.2,-11.4],[11,-11.8,8.6,-15]],S,[-8,-15,8,-11],.9,[[0,0],[.5,1],[1,2]]);
  const y=-15.6+v.br*.25,X=20;ctx.beginPath();ctx.ellipse(0,y,X*.93,4.4,0,0,7);ctx.fillStyle=W[4];ctx.fill();for(let i=0;i<13;i++){const u=i/12*2-1;haL([[u*7,y-.6],[u*X*.86,y+3.6-u*u*3]],W[2],.85);}
  const P=[[-X,y],[-X-1.4,y-4.4,-X*.8,y-9],[-X*.42,y-17.4,0,y-17.6],[X*.42,y-17.4,X*.8,y-9],[X+1.4,y-4.4,X,y],[X*.6,y+3.2,0,y+1.4],[-X*.6,y+3.2,-X,y]];mfShape(P,C,[-13,y-16,13,y+2],1.1);
  ctx.save();haPath(P);ctx.clip();for(const [a,e,r] of [[.15,.32,3.2],[.95,.22,2.8],[-.8,.25,3],[1.75,.3,3],[-1.65,.3,2.7],[2.6,.28,3.1],[-2.5,.24,3],[3.3,.3,2.6],[.5,.86,3],[-1.1,.85,2.6],[2.2,.85,2.8],[-2.3,.95,2.4],[.2,1.45,3]]){const q=mfAt(v,a,e,X*.96,17,0,y);if(q[2]<.04)continue;const z=Math.max(.42,Math.min(1,q[2]+.25));mfDot(q[0]+.5,q[1]+.8,r*z,r*.72,C[4]);mfBall(q[0],q[1],r*z,r*.72,W,.6);}ctx.restore();mfGlint(-9.4,y-11.4,4,1.7,-.62,.5);
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);};

/* ---- Barkling: a young tree out for a walk ---- */
MFN.barkling=v=>{const B=mfR('#96683e'),D=mfR('#74502e'),L=mfR('#5cb03e'),M=mfR('#8fcc50'),st=v.go?Math.sin(v.w*2):0,s=v.sn,sw=v.br*.04+st*.04;mfShadow(12);
  for(const [az,i] of [[1.9,0],[-1.9,1],[.7,1],[-.7,0]].sort((a,b)=>Math.cos(v.th+a[0])-Math.cos(v.th+b[0]))){const a=v.th+az,x=Math.sin(a),z=Math.cos(a),l=v.go?Math.max(0,Math.sin(v.w*2+i*Math.PI))*2.8:0;mfShape([[x*4-2.6,-7],[x*4+2.6,-7],[x*8+2,-2+z*1.6-l],[x*11.4,.2+z*1.8-l],[x*7-1.4,.6+z*1.6-l]],D,[x*4-2,-6,x*8+2,0],.95);}
  ctx.translate(0,-Math.abs(st)*1);ctx.rotate(sw);const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a),z=Math.cos(a),w=v.al?-6:v.go?Math.sin(v.w*2+k)*2.4:v.br*.9,X=x*16+s*(v.al?3:0),Y=-14+z*2+w;for(const [c,l] of [[B[5],4.4],[B[2],3]])haL([[x*7,-13+z],[x*11.4,-11+z*2+w*.3],[X,Y]],c,l);for(const e of [-.7,.1,.8]){const r=Math.atan2(-4,x||.2)+e*.8;haL([[X,Y],[X+Math.cos(r)*3.6,Y+Math.sin(r)*3.6]],B[5],1.6);}mfLeaf(X+x*1,Y-2.4,Math.atan2(-6,x*5||1)+v.br*.06,6.4,2.4,L,.8);};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  const P=[[-8,-26],[-9,-16,-8.8,-11],[-9.6,-5.4,-7.6,-3.6],[0,-1.4,7.6,-3.6],[9.6,-5.4,8.8,-11],[9,-16,8,-26]];mfShape(P,B,[-8,-20,9,-4],1.05);ctx.save();haPath(P);ctx.closePath();ctx.clip();
  for(const az of [-2.6,-1.9,-1.25,1.25,1.9,2.6,3.14]){const x=Math.sin(v.th+az),z=Math.cos(v.th+az);if(z<.12)continue;haL([[x*8,-25],[x*9,-18,x*8.4,-13],[x*9.4,-8,x*8,-4]],B[3],1);}ctx.restore();
  {const q=mfAt(v,2.5,0,8.8,9,0,-12);if(q[2]>.3){mfBall(q[0],q[1],2.6,3.2,D,.9);ctx.beginPath();ctx.ellipse(q[0],q[1],1.2,1.7,0,0,7);ctx.strokeStyle=D[5];ctx.lineWidth=.7;ctx.stroke();}}
  if(!v.bk){for(const k of [-1,1]){const q=mfAt(v,k*.5,.1,8.6,8,0,-13),z=Math.cos(v.th+k*.5);if(z>.1)mfDot(q[0],q[1],3.4*Math.min(1,.38+z*.68),3.8,D[4]);}mfEyes(v,0,-13,8.6,8,{az:.5,el:.1,w:2,h:2.6,iris:'#8ee04a',brow:1});const q=mfAt(v,0,-.62,8.6,7.6,0,-13),w=3*Math.max(.55,v.cs);if(v.al)mfDot(q[0],q[1],w*.8,2,D[5]);haL([[q[0]-w,q[1]],[q[0]-w*.35,q[1]+1.2],[q[0]+w*.3,q[1]+.2],[q[0]+w,q[1]+.9]],D[5],1.2);}
  // the crown: clumps far to near
  const Q=[[2.2,.2,8,0],[-2.2,.2,8,0],[3.14,.15,7.4,0],[1.1,.1,7.6,1],[-1.1,.1,7.8,1],[0,.05,7,1],[.6,.9,8.2,2],[-1.2,.95,8,2]].map(([a,e,r,c])=>[...mfAt(v,a,e,8.6,10,0,-28),r,c]).sort((a,b)=>a[4]-b[4]||a[2]-b[2]);const cl=(x,y,r,R)=>{const P=[];for(let i=0;i<=9;i++){const a=i/9*MF.TAU,e=a-.349;i?P.push([x+Math.cos(e)*r*1.3,y+Math.sin(e)*r*1.05,x+Math.cos(a)*r,y+Math.sin(a)*r*.82]):P.push([x+r,y]);}mfShape(P,R,[x-r*.7,y-r*.8,x+r*.7,y+r*.8],1);};
  for(const [x,y,z,r,c] of Q){cl(x,y,r*.86,c===0?mfR('#438f34'):L);if(c)haL([[x-r*.4,y-r*.2],[x-r*.1,y-r*.5,x+r*.3,y-r*.3]],L[0],.9);}
  for(const [a,e] of [[.5,.35],[-1.4,.55],[2.4,.5]]){const q=mfAt(v,a,e,13,12,0,-28);if(q[2]>.1)mfBall(q[0],q[1],1.9,1.9,mfR('#e8443c'),.8);}mfLeaf(0,-38,-1.9+sw,6.4,2.4,M);mfLeaf(0,-38,-1.1+sw,7.4,2.6,M);
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);};

/* ---- Webspinner: a big spider of the woods ---- */
MFN.webspinner=v=>{const B=mfR('#7d5fa0'),H=mfR('#5b4478'),L=mfR('#4a3a64'),R=mfR('#ee3a50'),W=mfR('#f2e6d4'),s=v.sn,by=-11+(v.go?-Math.abs(Math.sin(v.w*2))*.9:v.br*.35),bx=-s*7.6,ay=by-3.4-v.cs*2.4,hx=s*10,hy=by+2+v.cs*4;mfShadow(17,5.6,-s*2);
  const leg=(k,i)=>{const az=k*(.8+i*.46),a=v.th+az,x=Math.sin(a),z=Math.cos(a),ph=v.w*2+(i%2)*Math.PI+(k>0?Math.PI:0),l=v.go?Math.max(0,Math.sin(ph))*3:0,w=v.go?Math.cos(ph)*2.2*s:0,lift=v.al&&i===0?4:0,X=hx*.45+x*4,Y=hy-.6+z*1.4;
      const K=[X+x*9+k*v.cs*1.5,Y-9.4+z*2-l*.5-lift],F=[X+x*16+w+k*v.cs*2,-1+z*5.4-l-lift];for(const [c,t] of [[L[5],3.2],[L[2],1.9]])haL([[X,Y],K,F],c,t);haL([[X,Y],K],L[1],.8);mfDot(K[0],K[1],1.35,1.35,R[2]);},
    legs=b=>{for(const i of [3,2,1,0])for(const k of [-1,1])if((Math.cos(v.th+k*(.8+i*.46))<0)===b)leg(k,i);},
    ab=()=>{const rx=11.4,ry=10.4;{const q=mfAt(v,Math.PI,-.3,rx,ry,bx,ay);mfBall(q[0],q[1],2.6,2.2,H,.9);}mfBall(bx,ay,rx,ry,B,1.1);ctx.save();ctx.beginPath();ctx.ellipse(bx,ay,rx,ry,0,0,7);ctx.clip();
      for(const [a,e] of [[1.2,.35],[-1.2,.35],[2.1,.2],[-2.1,.2],[1.7,.85],[-1.7,.85]]){const q=mfAt(v,a,e,rx*.96,ry*.96,bx,ay);if(q[2]>.08)mfDot(q[0],q[1],2.5*Math.max(.4,Math.min(1,q[2]+.2)),2,B[1]);}
      {const q=mfAt(v,Math.PI,.72,rx*.94,ry*.94,bx,ay);const p=v.cs>0?[bx-s*3,ay-ry*.68]:q,z=v.cs>0?.62:1;mfShape([[p[0]-3.6,p[1]-4*z],[p[0]+3.6,p[1]-4*z],[p[0]+.7,p[1]],[p[0]+3.6,p[1]+4*z],[p[0]-3.6,p[1]+4*z],[p[0]-.7,p[1]]],R,[p[0]-3,p[1]-4,p[0]+3,p[1]+4],.8);}ctx.restore();mfGlint(bx-4.4,ay-5.2,2.8,1.6,-.6,.4);
      for(let i=0;i<9;i++){const g=-2.9+i*.33,r=i%2?1.6:2.6;haL([[bx+Math.cos(g)*rx,ay+Math.sin(g)*ry],[bx+Math.cos(g)*(rx+r),ay+Math.sin(g)*(ry+r)]],B[5],.8);}},
    head=()=>{mfBall(hx,hy,8,7,H,1.05);mfGlint(hx-3,hy-4,2,1.1,-.5,.4);if(v.bk)return;const a=v.al?1:0;for(const k of [-1,1]){const q=mfAt(v,k*.34,-.62,7.6,6.6,hx,hy),z=Math.max(.6,v.cs);mfShape([[q[0]-1.5*z,q[1]-.4],[q[0]+1.5*z,q[1]-.4],[q[0]+k*(.8-a*.6),q[1]+4.6+a]],W,[q[0]-1,q[1],q[0]+1,q[1]+4],.8);}
      for(const [az,el,r] of [[.26,.72,1.25],[-.26,.72,1.25],[1,.5,1.1],[-1,.5,1.1]]){const q=mfAt(v,az,el,7.6,6.6,hx,hy);if(Math.cos(v.th+az)>.05){mfDot(q[0],q[1],r+.4,r+.4,H[5]);mfDot(q[0],q[1],r,r,R[2]);mfDot(q[0]-.35,q[1]-.4,.4,.4,'#fff');}}
      mfEyes(v,hx,hy+.4,7.6,6.6,{az:.5,el:.08,w:2.1,h:2.5,iris:'#ff4a5c',brow:1});};
  legs(true);if(v.bk){head();legs(false);ab();}else{ab();legs(false);head();}};
MF.rig.add('greylupe');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{thornling:[26,40,12],greylupe:[36,42,12],mushcap:[28,42,12],barkling:[30,56,12],webspinner:[34,40,14]});
