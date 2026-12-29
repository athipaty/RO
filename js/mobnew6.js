"use strict";
/* ================= the monsters of the Old Orchard and Thornmere Wilds drawn anew (owner request) =================
   Apple Sprite, Orchard Bee, Barkhound, Cider Toad; Thornrat, Mire Bloom, Bramble Lupe and Thornstone Golem, with the helpers of
   js/mobnew.js to js/mobnew5.js. Few strokes, one path per part. Looks only. */

// thorns in one path: [x, y, angle, length, half width]
function mfSpikes(l,R,lw=.9){ctx.beginPath();for(const [x,y,a,h,w] of l){const c=Math.cos(a),s=Math.sin(a);ctx.moveTo(x-s*w,y+c*w);ctx.lineTo(x+c*h,y+s*h);ctx.lineTo(x+s*w,y-c*w);}ctx.strokeStyle=R[5];ctx.lineWidth=lw*2;ctx.stroke();ctx.fillStyle=R[1];ctx.fill();}
// a lean hound: O gives colours, ears, tail and what grows on the back
function mfHound(v,O){const {C,D,M,iris,ear,tail,back,neck,mark}=O,s=v.sn,z=Math.abs(v.cs),RX=8.8+Math.abs(s)*4.8,run=v.go?Math.sin(v.w):0,bx=-s*4.4,by=-16.4-(v.go?Math.abs(run)*1.5:-v.br*.3);mfShadow(RX+3.4,5.2,bx*.4);
  const legs=()=>mfFour(v,.55,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*RX*.76,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph):0,l=v.go?Math.max(0,Math.cos(ph))*3:0,X=x+q*4.6*s,y=-1.4+c*2.6-l;for(const [k,w] of [[C[5],5],[c<-.2?D[2]:C[2],3.5]])haL([[x,by+3],[x+q*2.4*s-s*1,by+9-l*.4],[X,y-.8]],k,w);mfBall(X+s,y,3.1,1.9,O.paw||C,.85);}),
    body=()=>{mfBall(bx,by,RX,7.2,C,1.05);haL([[bx-RX*.62,by+4.2],[bx,by+7,bx+RX*.62,by+4.2]],M[3],2.2);back(bx,by,RX,s,z);},
    tl=()=>{const q=mfAt(v,Math.PI,.2,RX,6.4,bx,by);tail(q[0],q[1],s,z,Math.sin(v.t*2.618*(v.go?2:1)+v.ph));},
    head=()=>{const hx=bx+s*(RX+1.8),hy=by-8+v.cs*1.8+(v.al?2.4:run*.6);neck(bx+s*(RX-3.2),by-3+v.cs*2.2,s,z);for(const k of s>0?[1,-1]:[-1,1]){ctx.save();ctx.translate(hx+k*5.2*Math.max(.4,z)-s*2.2,hy-4);ctx.rotate(k*.3*z-s*.24-(v.al?s*.4:0));ear(k);ctx.restore();}
      mfShape([[hx-7.8,hy-1],[hx-7.6,hy-7,hx,hy-7.2],[hx+7.6,hy-7,hx+7.8,hy-1],[hx+8,hy+4,hx+3.4,hy+5.8],[hx,hy+7,hx-3.4,hy+5.8],[hx-8,hy+4,hx-7.8,hy-1]],C,[hx-6,hy-6,hx+6,hy+5],1);if(v.bk)return;mark(hx,hy,s,z);
      mfEyes(v,hx,hy-.4,7.6,6.4,{az:.62,el:.12,w:2,h:2.4,iris,brow:1});
      const q=mfAt(v,0,-.4,9.4,7.4,hx,hy),c=Math.max(.7,v.cs);mfBall(q[0],q[1]+.4,4*c+Math.abs(s)*1.2,2.9,M,.9);if(v.al){mfShape([[q[0]-2.8*c,q[1]+1.8],[q[0]+2.8*c,q[1]+1.8],[q[0]+2*c,q[1]+5,q[0],q[1]+5],[q[0]-2*c,q[1]+5,q[0]-2.8*c,q[1]+1.8]],mfR('#a02c40'),[q[0],q[1]+2,q[0],q[1]+5],.85);mfSpikes([-1,1].map(k=>[q[0]+k*1.9*c,q[1]+2,1.57,2.2,.7]),mfR('#fff6e0'),.4);}else haL([[q[0]-2.2*c,q[1]+1.4],[q[0],q[1]+2.7,q[0]+2.2*c,q[1]+1.4]],C[5],.9);
      mfShape([[q[0]+s*1.4-1.9*c,q[1]-2],[q[0]+s*1.4+1.9*c,q[1]-2],[q[0]+s*1.4,q[1]+.5]],mfR('#3a2c34'),[q[0]-2,q[1]-2,q[0]+2,q[1]+1],.7);};
  if(v.bk){head();legs();body();tl();}else{tl();legs();body();head();}}

/* ---- Apple Sprite: a cheeky windfall apple ---- */
MFN.applesprite=v=>{const A=mfR('#f0443c'),L=mfR('#6cc24a'),T=mfR('#8a5a34'),s=v.sn,st=v.go?Math.sin(v.w*2):0,sq=v.go?-Math.abs(st)*.05:v.br*.025;mfShadow(11.5);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0,x=Math.sin(a)*4.4;haL([[x*.9,-6],[x+s,-2-l]],T[5],3);mfBall(x+s*1.6,-1.6+Math.cos(a)-l,3.2,2,T,.9);}
  ctx.translate(0,-Math.abs(st)*1.6);ctx.rotate(st*.05);ctx.scale(1+sq,1-sq);
  const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a);mfLeaf(x*10.6,-13+Math.cos(a),Math.atan2(v.al?-8:-2.4-v.br*2-st*k*2,x*8||.1),7.4,2.5,L);};for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  haL([[0,-22],[-.6,-26,1.6,-29.4]],T[5],3.4);haL([[0,-22],[-.6,-26,1.6,-29.4]],T[2],1.9);
  mfShape([[0,-22.6],[3.4,-26,8.4,-24.6],[13.6,-22.6,12.4,-14.6],[11.4,-6.4,5.4,-3.8],[2.6,-2.8,0,-4.2],[-2.6,-2.8,-5.4,-3.8],[-11.4,-6.4,-12.4,-14.6],[-13.6,-22.6,-8.4,-24.6],[-3.4,-26,0,-22.6]],A,[-9,-23,9,-4],1.05);
  mfDot(0,-22.2,3.4,1.2,A[4]);mfDot(-5,-21.6,3,1.5,'rgba(255,214,120,.55)',-.35);mfGlint(-8,-17.6,1.8,3.6,.35,.7);{const l=[];for(const [a,e] of [[1.5,.1],[-1.6,-.2],[2.1,.35],[-2.3,.3],[2.7,-.3],[-2.8,-.1],[3.1,.4]]){const q=mfAt(v,a,e,11,9,0,-13.4);if(q[2]>.15)l.push([q[0],q[1],.5,0,6.28]);}if(l.length)mfArcs(l,'#ffd88a',1);}
  mfLeaf(.4,-25.4,-.42+v.br*.08+(v.go?st*.1:0),10,3.4,L);
  mfCheeks(v,0,-13.4,11.4,9.6,'rgba(255,190,130,.6)');mfEyes(v,0,-13.4,11.4,9.6,{az:.42,w:2.3,h:3.1,iris:'#7a3a1c'});mfMouth(v,0,-13.4,11,9.6,-.36,'#4a1018');
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);};

/* ---- Orchard Bee: a slim honeybee with an apple blossom behind its feeler ---- */
MFN.orchardbee=v=>{const Y=mfR('#ffb52c'),K=mfR('#5a3a34'),F=mfR('#ffe2a0'),W=mfR('#e8f6ff'),s=v.sn,z=Math.abs(v.cs),fy=-25+Math.sin(v.t*5.236+v.ph)*1.8,bt=Math.sin(v.t*36);mfShadow(8);
  // the tail end hangs down behind, pointed and ringed
  const ax=-s*7.6,ay=fy+5-v.cs*1.4,ab=()=>{ctx.save();ctx.translate(ax,ay);ctx.rotate(s*.62);mfSpikes([[0,9.4,1.57,5,1.5]],K);mfShape([[-6.4,-3],[-7.4,3,-3.6,8],[0,11.6,3.6,8],[7.4,3,6.4,-3],[4,-7,0,-7],[-4,-7,-6.4,-3]],Y,[-5,-5,5,8],1.05);ctx.beginPath();for(const [y,w] of [[-1.4,6.2],[2.8,5.6],[6.6,3.9]]){ctx.moveTo(-w,y-1);ctx.quadraticCurveTo(0,y+2.4,w,y-1);}ctx.strokeStyle=K[2];ctx.lineWidth=2.3;ctx.stroke();mfGlint(-3.2,-1.6,1.2,2.6,.2,.5);ctx.restore();},
    wings=()=>{const g=ctx.globalAlpha,x=-s*2.6,y=fy-4;ctx.beginPath();for(const k of [-1,1])for(const [a,l,w] of [[-.75,17,4.6],[-.1,11,3.4]]){const e=a+bt*.14,q=k*(k*s>0?.6+.4*z:1),c=Math.cos(e)*q,u=Math.sin(e),X=x+c*l,Q=y+u*l,nx=-u*w*(k>0?1:-1),ny=c*w*(k>0?1:-1);ctx.moveTo(x,y);ctx.bezierCurveTo(x+c*l*.4+nx,y+u*l*.4+ny,X+nx,Q+ny,X,Q);ctx.bezierCurveTo(X-nx,Q-ny,x+c*l*.4-nx,y+u*l*.4-ny,x,y);}ctx.globalAlpha=g*.84;ctx.fillStyle=W[1];ctx.fill();ctx.globalAlpha=g;ctx.strokeStyle=W[5];ctx.lineWidth=.95;ctx.stroke();},
    chest=()=>{for(const k of [-1,1])mfBall(-s*1+k*5*Math.max(.4,z),fy+6.8,2.4,2.7,mfR('#ffd23c'),.85);mfCloud(-s*1,fy+1,4.4,3.4,8,3.2,F,1.9);},
    head=()=>{const hx=s*4.6,hy=fy-6+v.cs*.8;for(const k of [-1,1]){const x=hx+k*2.8*Math.max(.4,z)+s,X=x+k*4*Math.max(.3,z)+s*3,q=hy-11+Math.sin(v.t*5.236+k)*.6;haL([[x,hy-5],[x,hy-10,X,q]],K[5],1.5);mfDot(X,q,1.6,1.6,K[3]);}
      mfBall(hx,hy,7.8,6.9,Y,1.05);mfGlint(hx-3.4,hy-4.2,2,1.1,-.5,.5);{const k=s>0?-1:1;mfFlower(hx+k*5,hy-5.4,3.8,'#fff0f4','#a8506c');}if(v.bk)return;const q=mfAt(v,0,-.12,6.6,5.4,hx,hy);mfDot(q[0]*.9+hx*.1,q[1]+1,5.4*Math.max(.6,v.cs),4.2,F[1]);
      mfCheeks(v,hx,hy,7.4,6.2,'rgba(255,120,100,.55)',.95,-.3);mfEyes(v,hx,hy+.2,7.4,6.2,{az:.55,el:.04,w:2.2,h:2.9,iris:'#8a4a24'});mfMouth(v,hx,hy,7.2,6.4,-.5);};
  if(v.bk){head();chest();wings();ab();}else{wings();ab();chest();head();}};

/* ---- Barkhound: a hound the orchard grew ---- */
MFN.barkhound=v=>{const C=mfR('#a06c42'),D=mfR('#6e4830'),M=mfR('#e8c48c'),L=mfR('#74c044'),G=C[4];mfHound(v,{C,D,M,iris:'#ffb42a',paw:D,
  ear:k=>{mfShape([[-2.8,1.6],[-2.6,-4,-1.4,-9.4],[1,-9.8],[2.6,-4,2.8,1.6]],C,[-3,-8,3,1],1);mfLeaf(0,-9,-1.57-k*.5,6,2.2,L,.85);mfLeaf(0,-8.6,-1.57+k*.7,4.6,1.8,L,.8);},
  tail:(x,y,s,z,w)=>{const X=x-s*9+w*2*z+z*1.6,Y=y-9+w*(1-z)*1.6;for(const [c,l] of [[C[5],4.6],[C[2],3]])haL([[x+s*2,y+1],[x-s*7,y+1,X,Y]],c,l);for(const a of [-2.3,-1.4,-.6])mfLeaf(X,Y,a-s*.4+w*.12,6.4,2.2,L,.85);},
  back:(bx,by,RX,s,z)=>{ctx.beginPath();for(const [u,h] of [[-.55,-3],[-.05,-2],[.42,-3.4],[-.3,1.6],[.2,2.2]]){const x=bx+u*RX,y=by+h;ctx.moveTo(x-2.2,y+.6);ctx.quadraticCurveTo(x,y-1.2,x+2.4,y);}ctx.strokeStyle=G;ctx.lineWidth=1;ctx.stroke();mfArcs([[bx+RX*.05,by+1,1.5,0,6.28]],G,.9);
    mfCloud(bx-s*1.4,by-6.4,RX*.44,.8,6,2.3,L,1.7);mfFlower(bx+s*2.6+2,by-8,2.7,'#fff0f4','#a8506c');},
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],10.6],[C[2],8.6]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);if(!v.bk)mfLeaf(x+s*2-3,y+4,.3,7,2.4,L,.85);},
  mark:(x,y,s)=>{ctx.beginPath();ctx.moveTo(x+s*2-1.4,y-6.4);ctx.lineTo(x+s*2.4-1,y-2.8);ctx.moveTo(x+s*2+1.4,y-6.4);ctx.lineTo(x+s*2.4+1.2,y-3.6);ctx.strokeStyle=G;ctx.lineWidth=1;ctx.stroke();}});};

/* ---- Cider Toad: a wide sleepy toad with an apple on its head ---- */
MFN.cidertoad=v=>{const C=mfR('#d8964a'),B=mfR('#ffeabc'),A=mfR('#ee4a3e'),s=v.sn,z=Math.abs(v.cs),air=v.go?Math.max(0,Math.sin(v.w)):0,sq=v.go?(.35-air)*.12:v.br*.025;mfShadow(14.5-air*3);ctx.translate(0,-air*7);ctx.scale(1+sq,1-sq);
  const foot=(k,f)=>{const a=v.th+k*(f?.7:1.7),x=Math.sin(a)*(f?10:12.4),y=-1.4+Math.cos(a)*(f?2.4:1.6)+air*2;mfBall(x+s,y,f?3.8:4.6,2,C,.95);ctx.beginPath();for(const d of [-1,1]){ctx.moveTo(x+s+d*1.2,y);ctx.lineTo(x+s+d*1.6,y+1.6);}ctx.strokeStyle=C[5];ctx.lineWidth=.8;ctx.stroke();};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.7)<0)foot(k,0);
  mfShape([[-14,-6],[-14.4,-13,-8,-16.4],[0,-19.4,8,-16.4],[14.4,-13,14,-6],[13,-1,0,-1],[-13,-1,-14,-6]],C,[-10,-16,9,0],1.05);
  {const l=[];for(const [a,e,r] of [[1.5,.5,1.6],[-1.5,.5,1.6],[2.2,.25,1.9],[-2.2,.3,1.7],[2.9,.6,1.8],[-2.9,.15,1.5],[1.2,.9,1.3],[-1.2,.95,1.3]]){const q=mfAt(v,a,e,12.4,9,0,-8);if(q[2]>.12)l.push([q[0],q[1],r]);}for(const [x,y,r] of l)mfDot(x,y,r,r*.8,C[3]);for(const [x,y,r] of l)mfDot(x-.3,y-.4,r*.55,r*.4,C[1]);}
  if(!v.bk){const q=mfAt(v,0,-.4,9,6,0,-7.4);mfDot(q[0]*.8,-4.8,9*Math.max(.5,v.cs),3.5,B[2]);const p=v.al?0:Math.max(0,Math.sin(v.t*2.618+v.ph+1));if(p>.25)mfBall(q[0],-4.6,4.6*p*Math.max(.7,v.cs)+1,3*p+.6,B,.8);}
  for(const k of [-1,1])if(Math.cos(v.th+k*1.7)>=0)foot(k,0);for(const k of [-1,1])if(Math.cos(v.th+k*.7)>-.1)foot(k,1);
  for(const k of s>0?[-1,1]:[1,-1]){const x=k*7*Math.max(.42,z)+s*4,y=-15.4;mfBall(x,y,4.4,4,C,1);if(v.bk)continue;const d=s*1;if(!v.al&&(v.t+v.ph*7)%3.7<.2){haL([[x-2.8,y+.4],[x,y+2,x+2.8,y+.4]],C[5],1.2);continue;}
    mfDot(x+d,y+.6,3.2,2.9,'#2a1814');mfDot(x+d,y+.6,2.6,2.3,v.al?'#ff7a3a':'#ffd23f');mfDot(x+d*1.4,y+.7,1.9,1.1,'#2a1814');mfDot(x+d*1.4-.9,y+.1,.7,.6,'#fff');
    // a heavy lid
    ctx.beginPath();ctx.ellipse(x+d*.5,y,3.9,3.6,v.al?k*.45:0,3.2,6.22);ctx.closePath();ctx.fillStyle=C[2];ctx.fill();haL([[x+d*.5-3.7,y-.2-(v.al?-k*1.4:0)],[x+d*.5+3.7,y-.2+(v.al?-k*1.4:0)]],C[5],1.1);}
  if(!v.bk){const q=mfAt(v,0,.06,11,6,0,-9),w=7.4*Math.max(.5,v.cs);haL([[q[0]-w,q[1]-.4],[q[0],q[1]+(v.al?.6:2.4),q[0]+w,q[1]-.4]],C[5],1.2);mfCheeks(v,0,-9.6,12,6,'rgba(255,110,80,.5)',.86,0);}
  // a windfall apple balanced on its head
  {const x=-s*1.5+v.br*.4,y=-21.4;haL([[x,y-3],[x+.4,y-6.4]],mfR('#8a5a34')[5],1.8);mfShape([[x,y-3.4],[x+3,y-5.4,x+4.8,y-2.6],[x+5.6,y+2.4,x+2.2,y+4],[x,y+3.2,x-2.2,y+4],[x-5.6,y+2.4,x-4.8,y-2.6],[x-3,y-5.4,x,y-3.4]],A,[x-4,y-4,x+4,y+4],1);mfGlint(x-2.6,y-1.4,1,1.7,.35,.7);mfLeaf(x+.3,y-4.4,-.5+v.br*.08,5.6,2,mfR('#6cc24a'),.85);}
  {const l=[];for(let i=0;i<3;i++){const u=(v.t*.4167+i/3)%1;l.push([[-11,10,13][i]+Math.sin(u*6+i)*1.6,-19-u*13,1+(1-u)*1.1,0,6.28]);}const g=ctx.globalAlpha;ctx.globalAlpha=g*.7;mfArcs(l,'#fff0b8',1);ctx.globalAlpha=g;}};

/* ---- Thornrat: a bramble rat with a ridge of thorns ---- */
MFN.thornrat=v=>{const C=mfR('#9c7a8e'),B=mfR('#f2dccb'),P2=mfR('#ff9c9c'),T=mfR('#c8dc6a'),s=v.sn,z=Math.abs(v.cs),RX=10.4+Math.abs(s)*2.6,bx=-s*3.6,by=-9.6-(v.go?Math.abs(Math.sin(v.w*2)):-v.br*.3);ctx.scale(1.1,1.1);mfShadow(RX+3,4.8,bx*.4);
  const tail=()=>{const q=mfAt(v,Math.PI,-.3,RX,7,bx,by),w=Math.sin(v.t*2.618+v.ph)*2,L=[[q[0]+s*2,q[1]+1],[q[0]-s*7+w*z,q[1]+5-v.cs*3,q[0]-s*12+w*z+z*3,q[1]-v.cs*3+w*.4]];haL(L,P2[5],3.6);haL(L,P2[2],2.2);},
    feet=()=>mfFour(v,.62,(az,i)=>{const a=v.th+az,ph=v.w*2+i*Math.PI,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,q=v.go?Math.sin(ph)*2.2*s:0;mfBall(bx+Math.sin(a)*RX*.7+q+s,-1.6+Math.cos(a)*2-l,3,1.8,P2,.85);}),
    thorn=()=>{const l=[];for(const u of [-.85,-.45,-.05,.35])l.push([bx+s*RX*u*.9,by-7*Math.sqrt(1-u*u*.6)+v.cs*u*5+1.4,-1.57-s*(.5-u*.3),6.4-Math.abs(u+.05)*2,1.9]);if(z>.35)for(const k of [-1,1])for(const u of [-.5,0])l.push([bx+k*z*5.4+s*RX*u,by-5+v.cs*u*5,-1.57+k*.55*z-s*.4,4.8,1.6]);mfSpikes(v.bk?l.reverse():l,T,.95);},
    body=()=>{mfBall(bx,by,RX,7.9,C,1.05);thorn();},
    head=()=>{const hx=bx+s*(RX+.4),hy=by-2.8+v.cs*2.6;const ear=k=>{const x=hx+k*6*Math.max(.36,z)-s*3,y=hy-5.8;mfBall(x,y,3.5,4.4,C,1,k*.35*z);if(!v.bk)mfDot(x+s*.4,y+.5,2,2.8,P2[2],k*.35*z);};ear(-v.f);ear(v.f);
      const n=s*3.4;mfShape([[hx-7.8,hy-1],[hx-7.4,hy-7.2,hx,hy-7.2],[hx+7.4,hy-7.2,hx+7.8,hy-1],[hx+7.4+n*.6,hy+3.4,hx+2.6+n,hy+5.6],[hx+n,hy+6.6,hx-2.6+n,hy+5.6],[hx-7.4+n*.6,hy+3.4,hx-7.8,hy-1]],C,[hx-6,hy-6,hx+6,hy+5],1.05);if(v.bk)return;
      const q=mfAt(v,0,-.4,8.6,6.4,hx,hy),c=Math.max(.6,v.cs);mfDot(q[0]+s*.4,q[1]+.7,4*c,2.5,B[2]);mfWhisk(q[0]+s,q[1]+.4,5.4,c,C[5]);mfShape([[q[0]+s-1.5*c,q[1]+2.2],[q[0]+s+1.5*c,q[1]+2.2],[q[0]+s+1.2*c,q[1]+5],[q[0]+s-1.2*c,q[1]+5]],mfR('#ffd890'),[0,q[1],0,q[1]+5],.75);haL([[q[0]+s,q[1]+2.4],[q[0]+s,q[1]+4.8]],C[5],.6);
      mfBall(q[0]+s*1.6,q[1]-1.3,1.9*c+.2,1.4,P2,.7);mfEyes(v,hx,hy-.4,7.8,6.4,{az:.62,el:.12,w:1.9,h:2.3,iris:'#d8343c',brow:1});};
  if(v.bk){head();feet();body();tail();}else{tail();feet();body();head();}};

/* ---- Mire Bloom: a hungry flower with spotted lips ---- */
MFN.mirebloom=v=>{const H=mfR('#d8559a'),P2=mfR('#ff9cc4'),L=mfR('#5eae48'),s=v.sn,z=Math.abs(v.cs),sw=Math.sin(v.t*2.618+v.ph)*1.6+(v.go?Math.sin(v.w)*2.4:0),hx=sw+s*3.4,hy=-25+(v.go?Math.abs(Math.sin(v.w))*-1.4:v.br*.6),o=v.al?1:.3+.14*v.br;mfShadow(12.5);
  const ring=b=>{for(let i=0;i<6;i++){const a=v.th+i*1.047+.5,c=Math.cos(a),x=Math.sin(a);if((c<0)===b)mfLeaf(x*3,-2.6+c*1.4,Math.atan2(2+c*2.4-(b?5:1.4)+Math.sin(v.t*2.618+i)*.5,x*9),12.4-Math.abs(c)*3,3.6,L);}};ring(true);
  {const l=[[0,-2],[-s*4-sw*.6,-10,hx*.8-s*1.6,hy+5]];haL(l,L[5],5.6);haL(l,L[2],3.9);mfSpikes([[-s*2-sw*.3-1.6,-8,3.5,3,1.1],[-s*1.6+1.4,-12,-.4,3,1.1]],L,.7);}ring(false);
  // petals round the head, one path, then the bulb
  ctx.beginPath();for(let i=0;i<8;i++){const a=i*.785+.39,X=hx-s*2+Math.cos(a)*9.4*(.7+.3*z),Y=hy+Math.sin(a)*8.6;ctx.moveTo(X+4.2,Y);ctx.arc(X,Y,4.2,0,7);}ctx.strokeStyle=P2[5];ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=P2[v.bk?3:2];ctx.fill();
  mfBall(hx,hy,9.6,8.6,H,1.05);for(const [a,e,r] of [[1.1,.7,1.7],[-1.1,.75,1.5],[.1,1,1.6],[2.2,.4,1.8],[-2.2,.3,1.6],[3,.1,1.7],[2.8,.9,1.5]]){const q=mfAt(v,a,e,9,8,hx,hy);if(q[2]>.12)mfDot(q[0],q[1],r*Math.min(1,.4+q[2]*.7),r*.8,P2[0]);}
  if(v.bk){mfDot(hx,hy+4,5,3,L[2]);return;}mfGlint(hx-4.4,hy-5,2,1.2,-.5,.5);
  mfEyes(v,hx,hy-1.4,9.4,7.6,{az:.54,el:.3,w:2.2,h:2.7,iris:'#ffc83c'});
  {const q=mfAt(v,0,-.26,9.4,8,hx,hy),w=6.4*Math.max(.55,v.cs),h=4+o*2.6,X=q[0],Y=q[1]-.4;mfShape([[X-w,Y],[X,Y+2.4,X+w,Y],[X+w*.7,Y+h,X,Y+h],[X-w*.7,Y+h,X-w,Y]],mfR('#8c1c40'),[X,Y,X,Y+h],1);mfDot(X,Y+h-1.1,w*.42,1.1,'#ff8a9c');ctx.beginPath();for(const t of [-.62,-.22,.22,.62]){const x=X+t*w,y=Y+1.2*(1-t*t)+.3;ctx.moveTo(x-1.15,y);ctx.lineTo(x,y+2.4);ctx.lineTo(x+1.15,y);}ctx.fillStyle='#fff6e0';ctx.fill();
    const u=(v.t*.4167+.3)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u*.8);mfDot(X+w*.6,Y+h+1+u*9,1.1,1.6,'#ffe46a');ctx.globalAlpha=g;}
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u)*.8;mfDot(hx+(i?10:-9)+Math.sin(u*6)*2,hy-6-u*10,1.2,1.2,P2[1]);ctx.globalAlpha=g;}};

/* ---- Bramble Lupe: a dark wolf that ran through the thorns ---- */
MFN.bramblelupe=v=>{const C=mfR('#6f6880'),D=mfR('#4a4458'),M=mfR('#d8cfd2'),T=mfR('#7fae4c'),K='#e8384a';mfHound(v,{C,D,M,iris:'#ffd23c',
  ear:()=>{mfShape([[-3.4,1.6],[-2.6,-5.6,.2,-11],[3,-5,3.4,1.6]],C,[-3,-9,3,1],1);if(!v.bk){haPath([[-1.7,.8],[-1.3,-4,.2,-7.6],[1.5,-3.6,1.7,.8]]);ctx.fillStyle=mfR('#b87a90')[2];ctx.fill();}},
  tail:(x,y,s,z,w)=>{ctx.save();ctx.translate(x,y);ctx.scale(v.f,1);const e=Math.abs(s),X=-13*e-1,Y=-3-z*8+w*(.4+z*.8)+(v.al?-4:0);mfShape([[2.4,2.4],[-5*e-3,6,X-2-z*3,Y+7],[X-1,Y+4.4],[X-4-z,Y+3],[X-1.6,Y+1],[X-3,Y-3.4],[X+2+z*2,Y-2.6],[-3,-5.6,3.4,-2]],C,[X-2,Y-2,3,4],1);ctx.restore();},
  back:(bx,by,RX,s,z)=>{const l=[];for(const u of [-.75,-.4,0,.4])l.push([bx+s*RX*u+(z>.7?u*5:0),by-6.4*Math.sqrt(1-u*u*.7)+1.2+v.cs*u*3*Math.abs(s),-1.57-s*.5+u*.4,4.8,1.7]);mfSpikes(l,T,.9);
    // a bramble slung across it, with hips
    const V=[[bx-RX*.7,by-3],[bx-RX*.1,by+4.6,bx+RX*.66,by-2.6]];haL(V,T[5],3);haL(V,T[2],1.6);for(const [u,h] of [[-.36,.2],[.3,.3]]){mfDot(bx+RX*u,by+h,2,2,'#4a1420');mfDot(bx+RX*u,by+h,1.4,1.4,MF.white?'#fff':K);}},
  neck:(x,y,s,z)=>{const P=[];for(let i=0;i<=14;i++){const a=i/14*MF.TAU+.2,r=i%2?6.8:10.4;P.push([x+Math.cos(a)*r*(.72+.26*z),y+Math.sin(a)*r*.94]);}mfShape(P,D,[x-6,y-8,x+6,y+8],1,[[0,1],[.5,2],[1,3]]);if(!v.bk)haL([[x-3-s*2,y+4.4],[x,y+7.4,x+3-s*2,y+4.4]],T[2],1.6);},
  mark:(x,y,s)=>{haL([[x+s*2,y-6.6],[x+s*3,y-1.6]],D[2],2.6);haL([[x-4.6+s,y-5.6],[x-2.4+s,y-3]],M[2],1);}});};

/* ---- Thornstone Golem: mossy fieldstone tied up with brambles ---- */
MFN.thornstonegolem=v=>{const G=mfR('#a3a596'),D=mfR('#7c8078'),M=mfR('#82b84c'),V=mfR('#4f8a3c'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-15.6-(v.go?Math.abs(st)*1.2:-v.br*.3),W=11.4+z*1.8,gl=v.al?'#ffb03a':'#e4ff7a';ctx.scale(.88,.88);mfShadow(W+5,6.4);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,k*st)*3:0;mfBall(Math.sin(a)*6.4+s*k*st*1.4,-3.4+Math.cos(a)*1.4-l,5,3.8,D,1.05);}
  const arm=k=>{const a=v.th+k*1.45,x=Math.sin(a)*(W+3.4),c=Math.cos(a),q=v.go?-k*st*3:0,y=by+3+c*2;mfBall(Math.sin(a)*(W-1),by-5+c,4.6,4.4,D,1.05);const X=x+q*s,Y=y+5-(v.al?4:v.br*.4);mfShape([[X-5.4,Y-1],[X-4.4,Y-5.6],[X+2,Y-6.2],[X+5.4,Y-2],[X+5,Y+3.6],[X+.6,Y+6],[X-4.4,Y+4.4]],G,[X-4,Y-5,X+4,Y+5],1.05);haL([[X-4.6,Y-2],[X,Y+.8,X+4.8,Y-2]],V[2],1.8);mfSpikes([[X-1,Y-.8,-1.8,2.6,1]],M,.6);};
  const N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.45)-Math.cos(v.th+b*1.45));if(Math.cos(v.th+N[0]*1.45)<-.02)arm(N[0]);const both=z>.97;if(v.bk&&both)arm(N[1]);
  // the trunk stone and the head stone, sunk between the shoulders
  mfShape([[-W,by-3],[-W*.7,by-10],[W*.2,by-11.4],[W*.86,by-8],[W,by+2],[W*.66,by+9],[-W*.3,by+10.4],[-W*.86,by+7]],G,[-W*.7,by-9,W*.7,by+8],1.1);ctx.beginPath();ctx.moveTo(-W*.94,by+1);ctx.lineTo(-W*.3,by+3.4);ctx.lineTo(W*.2,by+1.6);ctx.lineTo(W*.96,by+3.6);ctx.moveTo(-W*.3,by+3.4);ctx.lineTo(-W*.2,by+10);ctx.strokeStyle=G[4];ctx.lineWidth=1.1;ctx.stroke();
  {const l=[[-W*.92,by-4],[0,by+9,W*.98,by-1]];haL(l,V[5],3.8);haL(l,V[2],2.3);mfSpikes([[-W*.4,by+1.4,-1.1,3.4,1.2],[W*.1,by+3,-1.7,3.4,1.2],[W*.56,by+1.8,-2,3.4,1.2]],M,.7);for(const u of [-.12,.72]){mfDot(u*W,by+(u>0?1.4:3.6),2.4,2.4,'#4a1420');mfDot(u*W,by+(u>0?1.4:3.6),1.7,1.7,MF.white?'#fff':'#ee3c46');}}
  const hx=s*5,hy=by-10.6+v.cs*1.4+(v.al?1:0);mfShape([[hx-8.6,hy+1],[hx-8.4,hy-6],[hx-1,hy-8.4],[hx+7.8,hy-6.4],[hx+8.6,hy],[hx+6.6,hy+6],[hx,hy+7.4],[hx-6.6,hy+6]],G,[hx-6,hy-7,hx+6,hy+6],1.1);
  mfCloud(hx-2.4,hy-7,4.6,.5,6,2,M,1.8);mfLeaf(hx-1,hy-8.6,-1.1+v.br*.06,6,1.9,V,.8);
  if(!v.bk){ctx.beginPath();for(const k of [-1,1]){const q=mfAt(v,k*.46,0,8,6,hx,hy),c=Math.cos(v.th+k*.46);if(c<.1)continue;const w=1.9*Math.min(1,.4+c*.66);ctx.moveTo(q[0]+w,q[1]);ctx.ellipse(q[0],q[1],w,1.9,0,0,7);}ctx.strokeStyle='#2c3024';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=gl;ctx.fill();
    for(const k of [-1,1]){const q=mfAt(v,k*.46,0,8,6,hx,hy);if(Math.cos(v.th+k*.46)>.1){mfDot(q[0]-.5,q[1]-.5,.7,.7,'#fff');if(v.al)haL([[q[0]+k*3.2,q[1]-4.2],[q[0]-k*2.4,q[1]-1.8]],G[5],1.8);}}
    const q=mfAt(v,0,-.56,7.6,6.2,hx,hy),c=Math.max(.6,v.cs);haL([[q[0]-2.4*c,q[1]],[q[0]-.8*c,q[1]+.9],[q[0]+.8*c,q[1]],[q[0]+2.4*c,q[1]+.7]],G[5],1.1);}
  if(!(v.bk&&both))arm(N[1]);if(Math.cos(v.th+N[0]*1.45)>=-.02)arm(N[0]);};

for(const id of ['barkhound','bramblelupe'])MF.rig.add(id);
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{applesprite:[28,46,12],barkhound:[36,52,14],cidertoad:[30,48,12],thornrat:[36,34,14],mirebloom:[30,52,14],bramblelupe:[38,54,14],thornstonegolem:[32,48,14]});
