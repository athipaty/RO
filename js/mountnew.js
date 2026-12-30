"use strict";
/* ================= the mounts drawn anew (v2.3.801, owner request) =================
   The four steeds in the manner of the new monsters, bosses and heroes: a smooth body in one piece, a thin outline in a dark
   tone of its own colour, soft shading and a face that can be read. Only the drawing is new: js/mount3d.js still moves them
   (heading, stride, saddle, seat, the rider's legs, dust), and asks MTN[kind] for the legs, tail, wings, body and head.
   Speed, price, size and the seat are the same. window.MOUNT_OLDART shows the drawing before.
     G = {pt(a,b,h): forward, to the side, up -> screen, add(depth,fn), up, topAt(a), sideD(b), nearB, mv, ph, ph0, gal, H, v} */
const MTN={};
// one smooth piece through rounds [x, y, r]: one outline, one light from the back to the belly
function mtTube(l,R,lw=1,st){const c=ctx;let t=1e9,b=-1e9;for(const [,y,r] of l){t=Math.min(t,y-r);b=Math.max(b,y+r);}
  // the outline is the same shape a little bigger, filled: far lighter than drawing a line round every round
  for(const e of lw?[lw,0]:[0]){c.beginPath();for(let i=0;i<l.length;i++){const [x,y,r]=l[i],q=r+e;c.moveTo(x+q,y);c.arc(x,y,q,0,7);if(!i)continue;const [x0,y0,r0]=l[i-1],d=Math.hypot(x-x0,y-y0);if(d<.5)continue;
      const nx=-(y-y0)/d,ny=(x-x0)/d,p=r0+e;c.moveTo(x0-nx*p,y0-ny*p);c.lineTo(x-nx*q,y-ny*q);c.lineTo(x+nx*q,y+ny*q);c.lineTo(x0+nx*p,y0+ny*p);c.closePath();}
    if(e)c.fillStyle=R[5];else if(HA.flat)c.fillStyle=R[2];else{const g=c.createLinearGradient(0,t,0,b);for(const [u,i] of st||[[0,1],[.36,2],[.7,2],[1,3]])g.addColorStop(u,R[i]);c.fillStyle=g;}c.fill();}}
// a brush of hair or a tail along points [x, y, half width], its sides drawn as curves
function mtBrush(l,R,lw=1,st){const n=l.length,A=[],B=[];for(let i=0;i<n;i++){const p=l[Math.max(0,i-1)],q=l[Math.min(n-1,i+1)],d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/d*l[i][2],ny=(q[0]-p[0])/d*l[i][2];A.push([l[i][0]+nx,l[i][1]+ny]);B.push([l[i][0]-nx,l[i][1]-ny]);}
  const P=[A[0]],go=S=>{for(let i=1;i<n-1;i++)P.push([S[i][0],S[i][1],(S[i][0]+S[i+1][0])/2,(S[i][1]+S[i+1][1])/2]);P.push(S[n-1]);};go(A);P.push(B[n-1]);go(B.reverse());
  let t=1e9,b=-1e9;for(const q of A.concat(B)){t=Math.min(t,q[1]);b=Math.max(b,q[1]);}mfShape(P,R,[0,t,0,b],lw,st);}
const mtP=(G,l)=>l.map(([a,b,h,r])=>{const o=G.pt(a,b,h);return [o.x,o.y,r*1.12];});
// which way it looks, for the features on the head (as drawMobNew, js/mobnew.js)
function mtV(th,p,mv,key){const T=Math.atan2(Math.cos(th)-Math.sin(th),Math.cos(th)+Math.sin(th)),s=T<0?-1:1,A=Math.abs(T),a=A<1.95?s*A*.62:s*(Math.PI-(Math.PI-A)*.6);
  return {th:a,sn:Math.sin(a),cs:Math.cos(a),bk:Math.cos(a)<0,f:Math.sin(a)<0?-1:1,go:mv,al:false,t:now,ph:(String(key).length*1.7)%6.28};}
// the bridle: a strap over the nose and a gold ring at the cheek
function mtBridle(v,x,y,w,h){const s=v.sn;if(v.bk)return;const r=[x+(v.f<0?1:-1)*w*.96,y-h*.2];v.ring=r;haL([[x-w,y-h*.3],[x+s*w*.4,y+h,x+w,y-h*.3]],'#6a3f22',1.2);mfDot(r[0],r[1],1.2,1.2,'#f2c64c');}
// the reins hang from the rider's hands to the ring at the cheek, along the neck and never across the eyes
function mtReins(G,sa,top,bob){const v=G.v,H=G.H;if(v.bk){for(const b of [-1,1]){const a=G.pt(sa+8,b*2.6,top+8),e=G.pt(H.neck[0]+4,b*5,H.neck[1]+3);haL([[a.x,a.y],[(a.x+e.x)/2,(a.y+e.y)/2+3,e.x,e.y]],'#6a3f22',1.1);}return;}
  if(!v.ring)return;const a=G.pt(sa+8,G.nearB*2.6,top+8+bob*.4),[x,y]=v.ring,d=Math.hypot(x-a.x,y-a.y);haL([[a.x,a.y],[a.x*.45+x*.55,Math.max(a.y,y)+d*.16,x,y]],'#6a3f22',1.2);}
// a leg through its joints; the far ones in the darker tone
function mtLeg(o,w,R,lw=.95){mtTube(o.map((q,i)=>[q.x,q.y,w[i]*1.12]),R,lw,[[0,2],[.5,2],[1,3]]);}

/* ---- Grey Lupe: a wolf steed, a dark ruff and a great brush of a tail ---- */
{const C=()=>mfR('#98a4bc'),F=()=>mfR('#76819b'),M=()=>mfR('#4f5a7a'),W=()=>mfR('#f1f3f8');
MTN.greylupe={
  leg(G,o,front,dk,toe){mtLeg(o,front?[3.9,3,2.5,2.3]:[4.9,3.7,2.5,2.3],dk?F():C());mfBall(toe.x,toe.y-.6,3.7,2.3,dk?mfR('#c3c9d6'):W(),.9);},
  tail(G){const w=G.mv?G.ph*1.5:now*2.4,l=[];for(let i=0;i<6;i++){const t=i/5,o=G.pt(-16-t*19,Math.sin(w-i*.7)*t*5,G.up+4+t*3+Math.sin(w-i*.5)*t*2.5);l.push([o.x,o.y,[3,5.6,7,6.6,4.4,.4][i]]);}
    G.add(G.pt(-19,0,G.up).d-.2,()=>{mtBrush(l,M(),1);const a=l[3],b=l[4],e=l[5];mtBrush([[a[0]*.4+b[0]*.6,a[1]*.4+b[1]*.6,4.6],[(b[0]+e[0])/2,(b[1]+e[1])/2,3.2],[e[0],e[1],.3]],W(),.8);});},
  body(G){const s=G.spine();mtTube(mtP(G,s),C(),1);},
  head(G){const v=G.v,H=G.H.head,h=G.pt(H[0],0,H[2]),x=h.x,y=h.y,s=v.sn,z=Math.abs(v.cs),D=M(),K=C(),U=W(),I=mfR('#e6a7ae');
    const neck=()=>{const n=mtP(G,[[12,0,G.up+4.5,9.6],[17,0,G.up+7.5,8.6],[20.5,0,G.up+10.5,7]]),a=n[0],w=Math.sin(now*2.4)*.05;mfSpikes([-1.05,-.5,0,.5,1.05].map((k,i)=>[a[0]+k*7.4,a[1]+5.4-Math.abs(k)*2.4,1.57-k*.42+w*(i%2?1:-1)-s*.12,8.4-Math.abs(k)*2,3.6]),[0,D[2],0,0,0,D[5]],1);mtTube(n,D,1);
      if(!v.bk)mfShape([[a[0]-5.4,a[1]-1],[a[0]-4.4,a[1]+7,a[0]+s*1.4,a[1]+11.4],[a[0]+4.4,a[1]+7,a[0]+5.4,a[1]-1]],U,[0,a[1]-2,0,a[1]+11],.8);},
    face=()=>{for(const k of s>0?[1,-1]:[-1,1]){const f=m3Flick(k);ctx.save();ctx.translate(x+k*5.6*Math.max(.42,z)-s*2.4,y-5);ctx.rotate(k*(.26+f*.35)*z-s*.24);mfShape([[-3.6,2],[-3.4,-6,.4,-12.4],[3.8,-6,3.6,2]],K,[0,-12,0,2],1);if(!v.bk)mfShape([[-1.8,1],[-1.7,-4.6,.3,-8.8],[2,-4.6,1.9,1]],I,[0,-8,0,1],0);ctx.restore();}
      if(!v.bk)mfSpikes([-1,1].flatMap(k=>[[x+k*7.4*Math.max(.7,z),y+2,k>0?.5:Math.PI-.5,5.2,2.6],[x+k*6.4*Math.max(.7,z),y+4.6,k>0?.95:Math.PI-.95,4.6,2.4]]),[0,U[2],0,0,0,K[5]],.9);
      mfShape([[x-8.6,y-1],[x-8.4,y-7.8,x,y-8],[x+8.4,y-7.8,x+8.6,y-1],[x+8.6,y+4.6,x+3.8,y+6.6],[x,y+7.8,x-3.8,y+6.6],[x-8.6,y+4.6,x-8.6,y-1]],v.bk?D:K,[x-6,y-7,x+5,y+6],1);if(v.bk)return;
      const b=mfAt(v,0,.7,8,7.4,x,y),q=mfAt(v,0,-.36,9.8,8,x,y),c=Math.max(.72,v.cs);mfShape([[b[0]-2.2*z,b[1]-2],[b[0]+2.2*z,b[1]-2],[q[0]+1.5,q[1]-2],[q[0]-1.5,q[1]-2]],D,[0,b[1]-2,0,q[1]],0,[[0,2],[1,1]]);
      for(const k of [-1,1]){const e=mfAt(v,k*.6,.5,8.4,7.4,x,y);if(Math.cos(v.th+k*.6)>.2)mfDot(e[0],e[1],2,1,U[2],k*.3);}
      mfEyes(v,x,y-.4,8.4,7,{az:.62,el:.1,w:2.1,h:2.6,iris:'#f4b63c'});mfBall(q[0],q[1]+.4,4.4*c+Math.abs(s)*1.4,3.2,U,.9);mtBridle(v,q[0]-s*2,q[1]-.6,5*c,2.6);
      haL([[q[0]+s-2.2*c,q[1]+1.6],[q[0]+s,q[1]+3,q[0]+s+2.2*c,q[1]+1.6]],K[5],.9);mfShape([[q[0]+s*2-2.1*c,q[1]-2.3],[q[0]+s*2+2.1*c,q[1]-2.3],[q[0]+s*2,q[1]+.6]],mfR('#39303c'),[0,q[1]-2,0,q[1]+1],.7);};
    if(v.bk){face();neck();}else{neck();face();}}};}

/* ---- Aurel Stag: a cream-white stag, a snowy ruff and golden antlers ---- */
{const C=()=>mfR('#f3e6cb'),F=()=>mfR('#d8c6a4'),W=()=>mfR('#fffaf0'),A=()=>mfR('#efbe45');
MTN.aurelstag={
  leg(G,o,front,dk,toe){const R=dk?F():C();mtLeg(o,front?[3.6,2.5,1.9,1.8]:[4.6,3.1,1.9,1.8],R);const f=o[3];mfShape([[f.x-2.3,f.y-3],[f.x+2.3,f.y-3],[f.x+3+(toe.x-f.x)*.4,f.y+1.2],[f.x-3+(toe.x-f.x)*.4,f.y+1.2]],mfR('#c08a2c'),[0,f.y-3,0,f.y+1],.9);},
  tail(G){const w=G.mv?G.ph*1.5:now*2,a=G.pt(-15,0,G.up+4),b=G.pt(-20,Math.sin(w)*2,G.up+3+Math.sin(w)*1.4),e=G.pt(-22,Math.sin(w)*3,G.up-4);G.add(G.pt(-17,0,G.up).d-.2,()=>mtBrush([[a.x,a.y,2.4],[b.x,b.y,4.6],[e.x,e.y,.4]],W(),.95));},
  body(G){mtTube(mtP(G,G.spine()),C(),1);const w=W();for(const [a,b,h,r] of [[-11,5,2.6,1.5],[-7.5,6.2,-.6,1.2],[-13,4,-1.6,1.1]]){const o=G.pt(a,G.nearB*b,G.up+h);mfDot(o.x,o.y,r*1.3,r,w[0]);}},
  // the antlers stay behind the rider, so they never cover the face
  back(G){const v=G.v,H=G.H.head,h=G.pt(H[0],0,H[2]),z=Math.max(.34,Math.abs(v.cs)),s=v.sn,R=A(),c=ctx;for(const pass of [0,1]){c.beginPath();for(const k of [-1,1]){const X=h.x+k*3*z-s*1.6+k*(1-z)*1.4,Y=h.y-5,q=(u,y)=>[X+k*u*z-s*Math.abs(y)*.26,Y+y];
        const m=(...l)=>{c.moveTo(...l[0]);c.quadraticCurveTo(...l[1],...l[2]);};m(q(0,1),q(9.5,-7),q(6.5,-21));m(q(5.4,-7),q(11,-9),q(12.5,-15.6));m(q(7.6,-13.4),q(12,-16),q(12,-22.4));m(q(2.4,-2.6),q(1.4,-6),q(2.6,-9.4));}
      c.strokeStyle=pass?R[1]:R[5];c.lineWidth=pass?2.3:4.3;c.stroke();}},
  head(G){const v=G.v,H=G.H.head,h=G.pt(H[0],0,H[2]),x=h.x,y=h.y,s=v.sn,z=Math.abs(v.cs),K=C(),U=W(),I=mfR('#eeb3a6');
    const neck=()=>{const n=mtP(G,[[11,0,G.up+4,8],[15,0,G.up+10,6.2],[19.5,0,G.up+16,5.2],[21.5,0,H[2]-3,5]]),a=n[0];mfSpikes([-1,-.35,.35,1].map(k=>[a[0]+k*5.6,a[1]+4.4-Math.abs(k)*2,1.57-k*.4,8.4-Math.abs(k)*2,3.4]),[0,U[2],0,0,0,K[5]],.95);mtTube(n,K,1);
      if(!v.bk)mfShape([[a[0]-5,a[1]-4],[a[0]-4.6,a[1]+6,a[0]+s,a[1]+9.6],[a[0]+4.6,a[1]+6,a[0]+5,a[1]-4],[a[0]+4.4,a[1]-9,n[1][0]+s*1.5,n[1][1]-5],[a[0]-4.4,a[1]-9,a[0]-5,a[1]-4]],U,[0,n[1][1],0,a[1]+9],0);},
    face=()=>{for(const k of s>0?[1,-1]:[-1,1]){const f=m3Flick(k),X=x+k*5*Math.max(.4,z)-s*2.6,a=k>0?-.35-f*.4:Math.PI+.35+f*.4,l=9*Math.max(.62,z);mfLeaf(X,y-3,a,l,3.4,K,.95);if(!v.bk)mfLeaf(X+k*1.4,y-3.1,a,l*.7,1.7,I,0);}
      mfShape([[x-7,y-1.4],[x-6.8,y-7.4,x,y-7.6],[x+6.8,y-7.4,x+7,y-1.4],[x+6.4,y+4.4,x,y+5.6],[x-6.4,y+4.4,x-7,y-1.4]],K,[x-5,y-7,x+4,y+5],1);if(v.bk)return;
      const q=mfAt(v,0,-.44,9.6,8.6,x,y),c=Math.max(.72,v.cs);mfShape([[x-5,y-.4],[q[0]-4.2*c,q[1]-3,q[0]-3.8*c,q[1]],[q[0]-3*c,q[1]+3.4,q[0]+s,q[1]+3.4],[q[0]+3*c,q[1]+3.4,q[0]+3.8*c,q[1]],[q[0]+4.2*c,q[1]-3,x+5,y-.4]],U,[0,y-1,0,q[1]+3],0);haL([[q[0]-4*c,q[1]-1.4],[q[0]-3.4*c,q[1]+3.6,q[0]+s,q[1]+3.6],[q[0]+3.4*c,q[1]+3.6,q[0]+4*c,q[1]-1.4]],K[5],1);
      mfEyes(v,x,y-.8,7,6.4,{az:.72,el:.02,w:2.1,h:2.8,iris:'#6a4a8e'});mtBridle(v,q[0]-s*1.6,q[1]-1.6,4.2*c,2);mfDot(q[0]+s*1.4,q[1]+.7,1.9*c,1.3,'#5a3a34');haL([[q[0]+s*1.2,q[1]+1.8],[q[0]+s*1.2,q[1]+2.6]],K[5],.8);
      const g=mfAt(v,0,.85,6.6,6.6,x,y);mfShape([[g[0],g[1]-2.4],[g[0]+1.7*c,g[1]],[g[0],g[1]+2.6],[g[0]-1.7*c,g[1]]],A(),[0,g[1]-2,0,g[1]+2],.7);};
    if(v.bk){face();neck();}else{neck();face();}}};}

/* ---- Emberdrake: a crimson drake, amber belly plates, wings lit from within ---- */
{const C=()=>mfR('#d9432f'),F=()=>mfR('#a72c26'),Y=()=>mfR('#f8bf62'),B=()=>mfR('#4c2a34'),N=()=>mfR('#f7ead0');
MTN.emberdrake={
  leg(G,o,front,dk,toe){const R=dk?F():C();mtLeg(o,front?[4.6,3.4,2.9,2.8]:[5.6,4.2,2.9,2.8],R);const x=toe.x,y=toe.y-.6,d=Math.sign(toe.x-o[3].x)||1;mfBall(x,y,4,2.5,R,.9);ctx.beginPath();for(const k of [-1.7,.3,2.2]){const X=x+k*1.5+d*.8;ctx.moveTo(X-1.2,y+.3);ctx.lineTo(X+.6,y+3.2);ctx.lineTo(X+1.3,y+.3);}ctx.fillStyle=N()[1];ctx.fill();},
  tail(G){const w=G.mv?G.ph*1.5:now*2,l=[];for(let i=0;i<6;i++){const t=i/5,o=G.pt(-15-t*33,Math.sin(w-i*.84)*t*7,G.up+2-t*8+t*t*7);l.push([o.x,o.y,7.6-t*5.8]);}
    G.add(G.pt(-21,0,G.up).d-.2,()=>{const e=l[5],p=l[4],a=Math.atan2(e[1]-p[1],e[0]-p[0]);const fx=e[0]+Math.cos(a)*2,fl=Math.sin(now*7.9)-Math.cos(a)*3;for(const [k,c] of [[5.6,'#a5341a'],[4.8,'#ff8a2a'],[2.6,'#ffd95a']]){haPath([[fx-k,e[1]],[fx-k,e[1]-k*1.5,fx+fl*k/5,e[1]-k*2.4],[fx+k*1.1,e[1]-k*1.4,fx+k,e[1]],[fx,e[1]+k*1.1,fx-k,e[1]]]);ctx.fillStyle=c;ctx.fill();}mtTube(l,C(),1);mfSpikes([1,1.8,2.6,3.4].map(u=>{const i=u|0,f=u-i;return [0,1,2].map(j=>l[i][j]*(1-f)+l[i+1][j]*f);}).map((q,i)=>[q[0],q[1]-q[2]*.7,-1.57+(q[0]>l[0][0]?.4:-.4),6-i*.6,2.5-i*.2]),B(),.7);});},
  wings(G){const w=G.mv?Math.sin(G.ph*1.5)*.5+.3:Math.sin(now*1.2)*.1;for(const b of [-1,1]){const dk=G.sideD(b)<0;G.add(G.pt(2,b*9,G.up).d+(dk?-.4:.4),()=>{const t=G.topAt(2),[S,E,T1,T2,T3,Q]=[[3,b*7,t-3],[-3,b*(13+w*4),t+15+w*12],[-14,b*(18+w*6),t+14+w*11],[-23,b*(17+w*5),t+9+w*9],[-28,b*(13+w*3),t+1+w*4],[-12,b*7,t-4]].map(q=>G.pt(...q)),R=dk?F():C(),mid=(a,z,k)=>[(a.x+z.x)/2*(1-k)+E.x*k,(a.y+z.y)/2*(1-k)+E.y*k],M=mfR(dk?'#d8702c':'#f5953c');
      mfShape([[S.x,S.y],[E.x,E.y],[T1.x,T1.y],[...mid(T1,T2,.36),T2.x,T2.y],[...mid(T2,T3,.36),T3.x,T3.y],[...mid(T3,Q,.36),Q.x,Q.y]],M,[E.x,E.y,(T3.x+Q.x)/2,(T3.y+Q.y)/2],1,[[0,3],[.45,2],[1,1]]);
      for(const [k,W] of dk&&!M3.icon?[[R[4],2]]:[[R[5],3.2],[R[2],1.6]]){ctx.beginPath();for(const T of [S,T1,T2,T3]){ctx.moveTo(E.x,E.y);ctx.lineTo(T.x,T.y);}ctx.strokeStyle=k;ctx.lineWidth=W;ctx.stroke();}
      if(!dk)mfSpikes([[E.x,E.y,-1.9,5,1.5]],N(),.6);});}},
  body(G){mtTube(mtP(G,G.spine()),C(),1);const P=B(),l=[];for(let i=0;i<2;i++){const a=-16+i*4.4,o=G.pt(a,0,G.topAt(a)-1.5);l.push([o.x,o.y,-1.57+(G.pt(-1,0,0).x>G.pt(0,0,0).x?.35:-.35),6.4,2.6]);}mfSpikes(l,P,.8);},
  head(G){const v=G.v,H=G.H.head,h=G.pt(H[0],0,H[2]),x=h.x,y=h.y,s=v.sn,z=Math.abs(v.cs),K=C(),U=Y(),P=B();
    const neck=()=>{const n=mtP(G,[[13,0,G.up+3,9],[17.5,0,G.up+7,7.6],[21.5,0,G.up+10.5,6.4]]),a=n[0],b=n[1];mtTube(n,K,1);if(v.bk)return;mfShape([[b[0]-4.4,b[1]-3],[a[0]-7,a[1]+2,a[0]-4,a[1]+8],[a[0],a[1]+10.6,a[0]+4,a[1]+8],[a[0]+7,a[1]+2,b[0]+4.4,b[1]-3]],U,[0,b[1],0,a[1]+9],0);ctx.beginPath();for(const u of [.2,.6,1]){const X=b[0]+(a[0]-b[0])*u,Y0=b[1]+(a[1]-b[1])*u+4.6;ctx.moveTo(X-4.4,Y0-1);ctx.quadraticCurveTo(X,Y0+1.4,X+4.4,Y0-1);}ctx.strokeStyle=U[4];ctx.lineWidth=.9;ctx.stroke();},
    face=()=>{for(const k of s>0?[1,-1]:[-1,1]){const X=x+k*5*Math.max(.42,z)-s*2,e=k*5.6*Math.max(.35,z)-s*7;mfShape([[X-2,y-5],[X+e*.3-1.6,y-11,X+e,y-15.6],[X+e*.5+2.6,y-9,X+2.2,y-4.4]],N(),[0,y-15,0,y-4],.95,[[0,1],[.5,2],[1,4]]);
        mfShape([[x+k*6*Math.max(.6,z)-s*2,y-2.4],[x+k*13*Math.max(.55,z)-s*4,y-4.4],[x+k*10.6*Math.max(.55,z)-s*4,y-.2],[x+k*12*Math.max(.55,z)-s*4,y+3],[x+k*6*Math.max(.6,z)-s*2,y+3]],mfR('#f08a3a'),[0,y-4,0,y+3],.95);}
      mfShape([[x-8.4,y-1],[x-8.2,y-7.8,x,y-8],[x+8.2,y-7.8,x+8.4,y-1],[x+8,y+5,x,y+6],[x-8,y+5,x-8.4,y-1]],K,[x-6,y-7,x+5,y+6],1);
      if(v.bk){mfSpikes([[x,y-5,-1.57,6,2.4],[x,y,-1.57,5,2.4]],P,.8);return;}
      const q=mfAt(v,0,-.36,10.6,8.4,x,y),c=Math.max(.74,v.cs),g=mfAt(v,0,.95,8,7.6,x,y);mfSpikes([[g[0],g[1]+1,-1.57,6,2.3]],P,.8);
      mfShape([[q[0]-5.6*c,q[1]-1],[q[0]-5.4*c,q[1]-4.4,q[0],q[1]-4.4],[q[0]+5.4*c,q[1]-4.4,q[0]+5.6*c,q[1]-1],[q[0]+5.2*c,q[1]+4,q[0]+s,q[1]+4],[q[0]-5.2*c,q[1]+4,q[0]-5.6*c,q[1]-1]],K,[0,q[1]-4,0,q[1]+4],1,[[0,1],[.5,2],[1,3]]);
      mfEyes(v,x,y-1.6,8.2,7,{az:.66,el:.14,w:2.2,h:2.7,iris:'#ffc93c',brow:1});mfSpikes([-1,1].map(k=>[q[0]+s+k*3.1*c,q[1]+1.4,1.57,2.6,.9]),N(),.5);haL([[q[0]+s-4.4*c,q[1]+.8],[q[0]+s,q[1]+3,q[0]+s+4.4*c,q[1]+.8]],K[5],1);
      for(const k of [-1,1])mfDot(q[0]+s*1.6+k*1.9*c,q[1]-1.8,.85,.65,K[5]);mtBridle(v,q[0]-s*2.6,q[1]-2.6,5.6*c,1.6);};
    if(v.bk){face();neck();}else{neck();face();}}};}

/* ---- Meadow Hopper: a great round hare, long soft ears that flop as it bounds ---- */
{const C=()=>mfR('#d9a066'),F=()=>mfR('#b67f4c'),W=()=>mfR('#fdf1dc'),I=()=>mfR('#f2a79c');
MTN.hopper={
  hind(G,b,dk,air){const R=dk?F():C(),fa=-5-air*8,fl=air*4,o=mtP(G,[[-8,b*7,G.up-6,4.6],[-11+air*2,b*7.5,G.up-12+air*3,3.4],[fa,b*7.5,fl+1.5,2.8]]);mtTube(o,R,.95);const f=G.pt(fa+5-air*2,b*7.5,fl+air*1.5+1);mfBall(f.x,f.y,7,3.3,R,.95,Math.atan2(f.y-o[2][1],f.x-o[2][0])*.5);mfDot(f.x+(f.x-o[2][0])*.45,f.y+.6,2.4,1.7,W()[2]);},
  fore(G,b,dk,reach,air){const R=dk?F():C(),fa=11+reach*6,fl=air*6;mtTube(mtP(G,[[9,b*4.5,G.up-5,3.2],[10+reach*3,b*4.6,G.up-12+reach*2,2.5],[fa,b*4.6,fl+1.5,2.3]]),R,.95);const o=G.pt(fa+1.5,b*4.6,fl+.6);mfBall(o.x,o.y,3.3,2.2,W(),.9);},
  tail(G){const o=G.pt(-20,0,G.up+4);G.add(G.pt(-20,0,G.up).d-.2,()=>{const R=W();mfBall(o.x,o.y,6.6,6.2,R,1);mfGlint(o.x-2,o.y-2.4,2,1.4);});},
  body(G){const R=C();mtTube(mtP(G,[[-9,0,G.up,12.4],[0,0,G.up+.6,12.8],[8,0,G.up+1.6,11]]),R,1);const o=G.pt(-9,G.nearB*6,G.up-3);mfBall(o.x,o.y,9.6,9,R,0);haL([[o.x-9.2,o.y+2],[o.x-9.6,o.y-9,o.x,o.y-9],[o.x+9.6,o.y-9,o.x+9.2,o.y+2]],R[4],.9);},
  head(G){const v=G.v,H=G.H.head,h=G.pt(H[0],0,H[2]),x=h.x,y=h.y,s=v.sn,z=Math.abs(v.cs),K=C(),U=W(),P=I(),air=G.mv?Math.max(0,Math.sin(G.ph0)):0,st=G.mv?Math.cos(G.ph0):0;
    const ear=k=>{const X=x+k*5*Math.max(.35,z)-s*3.4,f=G.mv?air*7-st*2:Math.sin(now*1.5+k)*.8+m3Flick(k)*3,e=k*9*Math.max(.42,z)-s*9,l=[[X,y-5.4,3],[X+e*.4,y-9.6-f*.3,4],[X+e*.95,y-7.4-f*.7,4.7],[X+e*1.4,y-.4-f,4.3],[X+e*1.6,y+7-f*1.1,.6]];mtBrush(l,K,1);if(!v.bk)mtBrush(l.slice(1).map((q,i)=>[q[0],q[1]+.6,q[2]*[.42,.52,.45,.2][i]]),P,0);},
    chest=()=>{if(v.bk)return;const n=G.pt(12,0,G.up);mfShape([[n.x-7,n.y-6],[n.x-8.4,n.y+3,n.x-3,n.y+6],[n.x+s,n.y+9.4],[n.x+3,n.y+6],[n.x+8.4,n.y+3,n.x+7,n.y-6]],U,[0,n.y-6,0,n.y+8],.8);};
    if(!v.bk)chest();for(const k of s>0?[-1,1]:[1,-1])ear(k);
    mfBall(x,y,10.8,9.8,K);mfGlint(x-5,y-5.4,2.7,1.6,-.6,.35);if(v.bk)return;const q=mfAt(v,0,-.32,9.4,8.8,x,y),c=Math.max(.62,v.cs);
    for(const k of [-1,1])mfDot(q[0]+k*2.5*c,q[1]+.6,3.3*c,2.9,U[2]);mfDot(q[0],q[1]+2.8,1.7*c,1.3,'#fff');haL([[q[0],q[1]-1],[q[0],q[1]+1.2]],K[5],.8);for(const k of [-1,1])haL([[q[0],q[1]+1.2],[q[0]+k*1.6*c,q[1]+2.7,q[0]+k*3.2*c,q[1]+1.4]],K[5],.9);
    mfShape([[q[0]-1.9*c,q[1]-2.6],[q[0]+1.9*c,q[1]-2.6],[q[0],q[1]-.4]],P,[0,q[1]-3,0,q[1]],.7);mfCheeks(v,x,y+1,10,9,'rgba(240,120,100,.5)');mfEyes(v,x,y,10.4,9.4,{az:.66,w:2.4,h:3.3,iris:'#8a4a1c'});mtBridle(v,q[0],q[1]-1.4,6.4*c,1.4);}};}

// the stable's pictures: the same drawing, without a rider
mountIconURL=function(k){const id=k+':new';if(MOUNT_ICON[id])return MOUNT_ICON[id];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),main=ctx,d=M3.pend,r=M3.rcLast;ctx=g;
  try{g.translate(k==='emberdrake'?70:62,k==='aurelstag'?118:112);const s=k==='aurelstag'?1.36:k==='emberdrake'?1.36:1.62;g.scale(s,s);M3.icon=true;drawMount3d({x:0,y:0,face:1,head:0,moving:false,name:'icon:'+k},k);if(M3.pend)M3.pend.fn();}catch(e){}finally{ctx=main;M3.icon=false;M3.pend=d;M3.rcLast=r;M3.seat=null;M3.legs=false;M3.cur=null;}
  return MOUNT_ICON[id]=c.toDataURL();};
