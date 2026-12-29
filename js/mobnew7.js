"use strict";
/* ================= the monsters of Pinewatch Ridge and Mossdeep Caverns B1 drawn anew (owner request) =================
   Pinecone Sprite, Timber Boar, Hollow Owl, Ridge Bruin; Glowworm, Cave Bat and Shriekcap, with the helpers of js/mobnew.js to
   js/mobnew6.js. Few strokes, one path per part. Looks only. */

/* ---- Pinecone Sprite: a pinecone with a tuft of needles ---- */
MFN.pinesprite=v=>{const C=mfR('#94603e'),E=mfR('#d09a68'),N=mfR('#3f9a5c'),T=mfR('#7a4e30'),s=v.sn,st=v.go?Math.sin(v.w*2):0;mfShadow(11);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0;mfBall(Math.sin(a)*4.4+s*1.4,-1.7+Math.cos(a)-l,3.5,2.1,T,.9);}
  ctx.translate(0,-Math.abs(st)*1.4);ctx.rotate(st*.06);
  const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a),y=-12+Math.cos(a),X=x*14.6,Y=y-(v.al?6:1.6+v.br+st*k);for(const [c,w] of [[T[5],3],[T[2],1.6]])haL([[x*8.4,y],[X,Y]],c,w);mfSpikes([-.6,0,.6].map(d=>[X,Y,Math.atan2(-2,x*7||.1)+d,4,.9]),N,.7);};for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  
  mfShape([[-11.6,-9],[-11.4,-16,-6.4,-22],[-3.4,-26,0,-28.6],[3.4,-26,6.4,-22],[11.4,-16,11.6,-9],[10.4,-2.4,0,-2],[-10.4,-2.4,-11.6,-9]],C,[-8,-22,8,-3],1.05);
  // rows of scales, dark below and lit at the lip, turning with it; none over the face
  {const l=[];[[-23.4,4,0],[-19.4,7.6,.3],[-14.6,10,0],[-9.4,10.8,.3],[-4.8,8.6,0]].forEach(([y,r,o])=>{for(let i=0;i<7;i++){const az=(i+o*1.67)*.898,a=v.th+az,c=Math.cos(a),n=Math.min(az,6.283-az);if(c<.16||(n<1.1&&y<-6&&y>-19))continue;l.push([Math.sin(a)*r,y+c*1.2,4.2*(.35+c*.65)]);}});
    ctx.beginPath();for(const [x,y,w] of l){ctx.moveTo(x-w,y-1.4);ctx.quadraticCurveTo(x-w*.9,y+2.2,x,y+2.6);ctx.quadraticCurveTo(x+w*.9,y+2.2,x+w,y-1.4);ctx.quadraticCurveTo(x,y-3.4,x-w,y-1.4);}ctx.fillStyle=E[2];ctx.fill();ctx.strokeStyle=C[4];ctx.lineWidth=1.1;ctx.stroke();}
  // its bit of twig, with needles to one side
  haL([[0,-27],[.4,-30,3,-32.4]],T[5],3.6);haL([[0,-27],[.4,-30,3,-32.4]],T[2],2);mfSpikes([-.5,0,.5,1].map(d=>[1.6,-30,.1+d*.75+v.br*.05+st*.08,8.4-Math.abs(d-.25)*2,1]),N,.8);
  mfCheeks(v,0,-13.4,9.8,9,'rgba(255,130,90,.55)');mfEyes(v,0,-13.4,9.8,9,{az:.44,w:2.2,h:2.9,iris:'#5a9a34'});mfMouth(v,0,-13.4,9.6,9,-.36);for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);};

/* ---- Timber Boar: a heavy boar with a crest of bristles ---- */
MFN.timberboar=v=>{const C=mfR('#8a5a46'),D=mfR('#5e3c34'),H=mfR('#4c3436'),P2=mfR('#e79a8c'),I=mfR('#fff2d4'),s=v.sn,z=Math.abs(v.cs),RX=11.4+Math.abs(s)*4.4,bx=-s*3.8,by=-14.4-(v.go?Math.abs(Math.sin(v.w))*1.3:-v.br*.35);mfShadow(RX+3,5.6,bx*.4);
  const legs=()=>mfFour(v,.6,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*RX*.72,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph)*3.6*s:0,l=v.go?Math.max(0,Math.cos(ph))*2.6:0,y=-1+c*2.4-l;for(const [k,w] of [[C[5],6],[c<-.2?D[2]:C[2],4.5]])haL([[x,by+4],[x+q,y-1.6]],k,w);mfShape([[x+q-2.4,y-2.6],[x+q+2.4,y-2.6],[x+q+2.8,y+1],[x+q-2.8,y+1]],H,[x+q-2,y-2,x+q+2,y+1],.8);}),
    body=()=>{mfBall(bx,by,RX,9.2,C,1.1);const l=[];for(const u of [-.8,-.5,-.2,.1,.4]){l.push([bx+s*RX*u,by-9*Math.sqrt(1-u*u*.7)+2+v.cs*u*3.6,-1.57-s*(.62-u*.4),(v.al?9:7)-Math.abs(u-.1)*3,2]);}if(z>.5)for(const k of [-1,1])l.push([bx+k*4*z,by-7.4,-1.57+k*.5*z-s*.4,5.6,1.7]);mfSpikes(l,H,.95);},
    tail=()=>{const q=mfAt(v,Math.PI,.1,RX,8,bx,by),w=Math.sin(v.t*5.236+v.ph)*1.4;haL([[q[0]+s,q[1]],[q[0]-s*4,q[1]-1,q[0]-s*5+w,q[1]+5]],C[5],2.4);mfBall(q[0]-s*5+w,q[1]+6,1.9,2.6,H,.8);},
    head=()=>{const hx=bx+s*(RX+.4),hy=by-1.4+v.cs*2.6+(v.al?1.6:0);for(const k of [-1,1])mfShape([[hx+k*3.2*Math.max(.5,z)-s*3,hy-6],[hx+k*9*Math.max(.35,z)-s*4,hy-12.6],[hx+k*8.2*Math.max(.4,z)-s*2.4,hy-4]],C,[hx-6,hy-12,hx+6,hy-4],1);
      mfBall(hx,hy,8.8,8.2,C,1.1);mfSpikes([-.5,0,.5].map(d=>[hx-s*2+d*5*Math.max(.4,z),hy-6.6,-1.57+d*.7-s*.5,5.6,1.7]),H,.9);if(v.bk)return;
      const q=mfAt(v,0,-.34,9.4,7.4,hx,hy),c=Math.max(.62,v.cs),X=q[0]+s*2.6,Y=q[1]+1;mfBall((q[0]+X)/2,Y-.2,5.4*c+Math.abs(s)*2,4,D,1);
      for(const k of [-1,1])mfShape([[X+k*3.2*c-s*1.6,Y+2.4],[X+k*7.4*c-s*1.4,Y+2.4,X+k*7*c-s*.6,Y-4.4],[X+k*4.6*c-s*1.2,Y-1,X+k*2.2*c-s*1.6,Y+.4]],I,[X-4,Y-4,X+4,Y+3],.9);
      mfBall(X+s,Y-.4,3.4*c+.3,2.7,P2,.95);mfDot(X+s*1.4-1.2*c,Y-.3,.65,.95,H[5]);mfDot(X+s*1.4+1.2*c,Y-.3,.65,.95,H[5]);mfEyes(v,hx,hy-1.4,8.6,7.6,{az:.62,el:.16,w:1.9,h:2.2,iris:'#ff9a2e',brow:1});};
  if(v.bk){head();legs();body();tail();}else{tail();legs();body();head();}};

// (the pose book keeps fliers in loops of 2.0944 s resting and 1.0472 s moving: beats are multiples of 3 and of 6)
/* ---- Hollow Owl: a round tawny owl with a heart for a face ---- */
MFN.hollowowl=v=>{const C=mfR('#b07c50'),D=mfR('#84583c'),B=mfR('#f6dcae'),F=mfR('#fff0d2'),Y=mfR('#ffb52c'),s=v.sn,z=Math.abs(v.cs),w=v.t*(v.go?12:6)+v.ph,fl=Math.sin(w),fy=-23-Math.sin(w-.8)*1.6;mfShadow(10);
  // a wing of three rows of feathers in one shape
  const wing=k=>{ctx.save();ctx.translate(k*7.4*Math.max(.3,z)-s*1.5,fy-2.4);ctx.scale(k*(k*s>0?.45+.55*z:.62+.38*z),1);ctx.rotate(-.1-fl*.46);mfShape([[-2,-3.6],[7,-8.4,16.6,-5.4],[19.4,-3.6,18.4,-.8],[17,.2],[17.4,3,14.6,4.2],[13.2,3.6],[13,7,9.8,7.6],[8.4,6.4],[7,9.4,3.4,8.6],[-1,7,-2,-3.6]],D,[0,-7,12,8],1.05);ctx.beginPath();ctx.moveTo(1,.6);ctx.quadraticCurveTo(7,-2.6,15.6,-1.8);ctx.moveTo(1,4);ctx.quadraticCurveTo(6,1.4,12.6,2);ctx.strokeStyle=B[2];ctx.lineWidth=1.5;ctx.stroke();ctx.restore();},
    tail=()=>{const x=-s*7,y=fy+8-v.cs*1.4;mfShape([[x-3.6,y-3],[x-4.6-s*3,y+5],[x-1.6-s*3,y+4.4],[x-s*3,y+6.4],[x+1.6-s*3,y+4.4],[x+4.6-s*3,y+5],[x+3.6,y-3]],D,[x-4,y-2,x+4,y+5],1);},
    body=()=>{for(const k of [-1,1]){const x=k*3.4*Math.max(.5,z)+s*1.6,y=fy+9.4;mfDot(x,y+.9,2.7,2,Y[5]);for(const d of [-1,0,1])mfDot(x+d*1.3,y+1,.95,1.4,Y[2]);}mfBall(0,fy+1,9.6,9.4,C,1.1);
      if(v.bk){mfArcs([[0,fy+1,2,.3,2.8],[-3.6,fy+4,2,.3,2.8],[3.6,fy+4,2,.3,2.8]],B[3],1.1);return;}const q=mfAt(v,0,-.3,8.6,8,0,fy+1);mfDot(q[0]*.9,q[1]+1,6.4*Math.max(.55,v.cs),5.6,B[2]);const X=q[0]*.9,c=Math.max(.55,v.cs);mfArcs([[X,q[1]-.4,1.4,.3,2.8],[X-2.6*c,q[1]+2.2,1.4,.3,2.8],[X+2.6*c,q[1]+2.2,1.4,.3,2.8]],C[1],1.1);},
    head=()=>{const hx=s*3.4,hy=fy-8+v.cs*.8;for(const k of [-1,1]){const x=hx+k*6*Math.max(.4,z)-s*1.8;mfShape([[x-k*3,hy-5],[x+k*1,hy-9,x+k*3.4,hy-12.6+(v.al?3:0)],[x+k*4,hy-6,x+k*2.4,hy-2]],D,[x-3,hy-11,x+3,hy-3],1);}
      mfBall(hx,hy,10,8.2,C,1.1);if(v.bk){haL([[hx,hy-6],[hx,hy-1]],D[2],2.4);return;}
      // the heart of the face
      const c=Math.max(.58,v.cs),x=hx+s*4.4;mfShape([[x,hy-4],[x+4*c,hy-8,x+8*c,hy-4.4],[x+10*c,hy+1.4,x+5*c,hy+5],[x+2*c,hy+7,x,hy+7],[x-2*c,hy+7,x-5*c,hy+5],[x-10*c,hy+1.4,x-8*c,hy-4.4],[x-4*c,hy-8,x,hy-4]],F,[x-6,hy-5,x+6,hy+6],1);
      mfEyes(v,hx,hy-.2,9.6,7.6,{az:.46,el:.02,w:2.9,h:3.2,iris:'#ff9a24',brow:1});const q=mfAt(v,0,-.24,9.8,7.6,hx,hy);mfShape([[q[0]-1.7*c,q[1]-1.4],[q[0]+1.7*c,q[1]-1.4],[q[0]+1.6*c+s,q[1]+1.4,q[0]+s*1.2,q[1]+3.4],[q[0]-1.6*c+s*.6,q[1]+1.4,q[0]-1.7*c,q[1]-1.4]],Y,[q[0]-2,q[1]-1,q[0]+2,q[1]+3],.85);};
  const n=v.f>0?-1:1;if(v.bk){head();body();tail();wing(-1);wing(1);}else{tail();wing(n);body();wing(-n);head();}};

/* ---- Ridge Bruin: a big mountain bear on its hind legs ---- */
MFN.ridgebruin=v=>{const C=mfR('#9a6640'),D=mfR('#6c452e'),B=mfR('#e2b47e'),I=mfR('#fff2d8'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-17-(v.go?Math.abs(st)*1.2:-v.br*.35),W=12+z*1.2;ctx.scale(.88,.88);mfShadow(W+3.4,6);ctx.translate(st*1.2*z,0);
  for(const k of [-1,1]){const a=v.th+k*1.4,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*7+s*k*st*2;mfBall(x+s*1.6,-3+Math.cos(a)*1.4-l,5.6,3.6,D,1.05);}
  const arm=k=>{const a=v.th+k*1.35,c=Math.cos(a),x=Math.sin(a),sx=x*(W-3),sy=by-6+c,up=v.al,X=x*(W+(up?3.4:1.4))+s*(up?3:1.6)+(v.go?-k*st*3*s:0),Y=up?by-12+c*2-k*1.4:by+5.4+c*2+v.br*.3;for(const [q,w] of [[C[5],9.4],[c<-.3?D[2]:C[2],7.4]])haL([[sx,sy],[(sx+X)/2+x*2.4,(sy+Y)/2+1.4],[X,Y]],q,w);mfBall(X,Y,4.9,4.3,D,1);mfSpikes([-1,0,1].map(d=>[X+d*2.5,Y+(up?-2.6:2.8),up?-1.57+d*.2:1.57-d*.2,3.6,1]),I,.65);},
    body=()=>{mfShape([[-W+2,by-9],[-W*.4,by-15,0,by-14.4],[W*.4,by-15,W-2,by-9],[W+1.6,by-2,W+.4,by+6],[W-1,by+14,0,by+14],[-W+1,by+14,-W-.4,by+6],[-W-1.6,by-2,-W+2,by-9]],C,[-W*.7,by-12,W*.7,by+12],1.1);
      if(v.bk){mfBall(-s*W*.8,by+9,2.9,2.7,B,1);haL([[s*3,by-12],[-s*2,by-4,-s*4,by+4]],D[2],3);}else{const q=mfAt(v,0,-.2,W*.72,9,0,by+3),c=Math.max(.5,v.cs);mfDot(q[0],q[1]+2.4,7*c,6.6,C[1]);haPath([[q[0]-7*c,q[1]-9.4],[q[0],q[1]-1.4,q[0]+7*c,q[1]-9.4],[q[0],q[1]-6,q[0]-7*c,q[1]-9.4]]);ctx.fillStyle=B[1];ctx.fill();}},
    head=()=>{const hx=s*6.4,hy=by-15.4+v.cs*1.4+(v.al?-.6:v.br*.2);for(const k of [-1,1]){const x=hx+k*7.4*Math.max(.42,z)-s*2.4;mfBall(x,hy-6.4,3.7,3.6,C,1);if(!v.bk)mfDot(x+s*.3,hy-6,2,2,B[3]);}
      mfShape([[hx-9,hy-3],[hx-7,hy-8.4,hx,hy-8.4],[hx+7,hy-8.4,hx+9,hy-3],[hx+11.4,hy+1.6],[hx+9,hy+2.4],[hx+9.4,hy+5.6],[hx+5,hy+6.4],[hx,hy+8.6,hx-5,hy+6.4],[hx-9.4,hy+5.6],[hx-9,hy+2.4],[hx-11.4,hy+1.6]],C,[hx-7,hy-7,hx+7,hy+6],1.1);if(v.bk)return;
      const q=mfAt(v,0,-.34,9,7.6,hx,hy),c=Math.max(.68,v.cs);if(v.al)mfShape([[q[0]-3.4*c,q[1]+2],[q[0]+3.4*c,q[1]+2],[q[0]+3*c,q[1]+6.6,q[0],q[1]+6.6],[q[0]-3*c,q[1]+6.6,q[0]-3.4*c,q[1]+2]],mfR('#a02c40'),[q[0],q[1]+2,q[0],q[1]+6],.95);mfBall(q[0]+s*.6,q[1]+.6,4.9*c+Math.abs(s),3.5,B,1);if(v.al)mfSpikes([-1,1].map(k=>[q[0]+k*2.2*c,q[1]+3.4,1.57,2.4,.8]),I,.4);else haL([[q[0]-2.4*c,q[1]+1.8],[q[0],q[1]+3.2,q[0]+2.4*c,q[1]+1.8]],D[5],1);
      mfShape([[q[0]+s*1.6-2.3*c,q[1]-2],[q[0]+s*1.6,q[1]-3.2,q[0]+s*1.6+2.3*c,q[1]-2],[q[0]+s*1.6,q[1]+1]],mfR('#3e2c30'),[q[0]-2,q[1]-3,q[0]+2,q[1]+1],.75);mfEyes(v,hx,hy-.8,8.6,7,{az:.6,el:.12,w:1.9,h:2.3,iris:'#c8782c',brow:1});};
  const N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));if(v.bk){head();arm(N[0]);body();arm(N[1]);}else{if(Math.abs(s)>.3)arm(N[0]);body();if(Math.abs(s)<=.3)arm(N[0]);head();arm(N[1]);}};

/* ---- Glowworm: a soft larva with a lamp for a tail ---- */
MFN.glowworm=v=>{const G=mfR('#a4e86c'),D=mfR('#64bc58'),L=mfR(v.al?'#ffc84a':'#f4ff8a'),s=v.sn,z=Math.abs(v.cs),pu=.5+.5*Math.sin(v.t*2.618+v.ph),n=5,P=[];mfShadow(14.5,5);
  for(let i=0;i<n;i++){const u=-13+i*5.6,h=v.go?Math.max(0,Math.sin(v.w-i*.9))*3.4:Math.sin(v.t*2.618+v.ph-i*.8)*.5;P.push([s*u*.98,-5.6-h+v.cs*u*.4,[5,5.6,6,6,5.8][i]]);}
  const seg=i=>{const [x,y,r]=P[i],q=i?G:L;if(!i){const g=ctx.createRadialGradient(x,y,2,x,y,15);g.addColorStop(0,v.al?'rgba(255,200,80,.75)':'rgba(236,255,120,.75)');g.addColorStop(1,'rgba(220,255,100,0)');const a=ctx.globalAlpha;ctx.globalAlpha=a*(.65+.35*pu);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,15,0,7);ctx.fill();ctx.globalAlpha=a;}
      if(i)for(const k of [-1,1])mfDot(x+k*r*.62*z+s*.6,y+r-.3,1.6,1.3,D[4]);mfBall(x,y,r,r*1.02,q,1);if(!i)mfDot(x-.8,y-.8,2.4+pu*.8,2.4+pu*.8,'#ffffe8');else if(i%2)mfDot(x,y-r*.55,1.7,1.1,D[2]);},
    head=()=>{const hx=s*14,hy=-9.6+v.cs*5+(v.go?-Math.max(0,Math.sin(v.w-4.5))*2:v.br*.4);for(const k of [-1,1]){const x=hx+k*3*Math.max(.4,z),X=x+k*3.4*Math.max(.3,z)+s*2.4,Y=hy-11.4+Math.sin(v.t*2.618+k)*.7;haL([[x,hy-4],[x,hy-9,X,Y]],D[5],1.5);mfDot(X,Y,2.3,2.3,D[5]);mfDot(X,Y,1.6,1.6,L[1]);}
      mfBall(hx,hy,8.2,7.4,G,1.05);mfGlint(hx-3.6,hy-4.2,2.1,1.2,-.5,.6);mfCheeks(v,hx,hy,7.8,6.8,'rgba(255,140,120,.6)',.95,-.24);mfEyes(v,hx,hy,7.8,6.8,{az:.5,w:2.2,h:3,iris:'#3f8a4a'});mfMouth(v,hx,hy,7.6,6.8,-.44);};
  if(v.bk){head();for(let i=n-1;i>=0;i--)seg(i);}else{for(let i=0;i<n;i++)seg(i);head();}};

/* ---- Cave Bat: all ears and wings ---- */
MFN.cavebat=v=>{const C=mfR('#8a70ac'),W=mfR('#b48ac8'),E=mfR('#f0a4b8'),s=v.sn,z=Math.abs(v.cs),w=v.t*(v.go?12:9)+v.ph,fl=Math.sin(w),fy=-23-Math.sin(w-.8)*2;mfShadow(8.5);
  const wing=k=>{ctx.save();ctx.translate(k*5*Math.max(.3,z)-s*1.6,fy-1);ctx.scale(k*(k*s>0?.45+.55*z:.62+.38*z),1);ctx.rotate(-fl*.5);
      mfShape([[-1,-3],[4,-9.6],[13,-13,20,-6.4],[20.4,-1,19.4,4.6],[16.4,.4,13,2.4],[12.4,5,11.6,8],[8.6,3.4,5.4,5],[3.6,7,2,8.4],[-1,4,-1,-3]],W,[0,-10,14,6],1.05);ctx.beginPath();ctx.moveTo(4,-9.4);ctx.lineTo(19,3.6);ctx.moveTo(4,-9.4);ctx.lineTo(11.6,6.8);ctx.moveTo(-1,-2.6);ctx.lineTo(4,-9.4);ctx.strokeStyle=C[4];ctx.lineWidth=1.3;ctx.stroke();ctx.restore();},
    body=()=>{for(const k of [-1,1])haL([[k*2.4*Math.max(.4,z)-s*2,fy+6],[k*2.8*Math.max(.4,z)-s*3,fy+10]],C[5],2);mfBall(-s*1.6,fy+1.6,6,6.6,C,1);if(!v.bk)mfDot(s*.6,fy+3.4,3.6*Math.max(.55,v.cs),3.6,W[1]);},
    head=()=>{const hx=s*3,hy=fy-5.6+v.cs*.8;for(const k of s>0?[1,-1]:[-1,1]){ctx.save();ctx.translate(hx+k*5*Math.max(.42,z)-s*1.8,hy-3.6);ctx.rotate(k*.36*z-s*.22+(v.al?-s*.2:Math.sin(v.t*3+k)*.05));mfShape([[-3.6,2],[-5,-6,-.6,-12.4],[4.6,-7,3.8,2]],C,[-4,-9,3,1],1.05);if(!v.bk){haPath([[-1.8,1],[-2.8,-4.6,-.4,-8.8],[2.6,-5,2,1]]);ctx.fillStyle=E[2];ctx.fill();}ctx.restore();}
      mfCloud(hx,hy,4.6,3.8,9,3.6,C,1.95,.17);if(v.bk)return;const q=mfAt(v,0,-.22,7.4,6.2,hx,hy),c=Math.max(.6,v.cs);mfCheeks(v,hx,hy,7.6,6.2,'rgba(255,120,150,.5)',.95,-.3);mfBall(q[0]+s*.6,q[1]-.4,1.9*c,1.3,E,.75);haL([[q[0]-3*c,q[1]+2],[q[0],q[1]+3.6,q[0]+3*c,q[1]+2]],C[5],1);mfSpikes([-1,1].map(k=>[q[0]+k*1.7*c,q[1]+2.7,1.57,2.7,.8]),mfR('#fffaf0'),.45);mfEyes(v,hx,hy,7.6,6.2,{az:.56,el:.12,w:2.2,h:2.7,iris:'#ffcf3c',brow:1});};
  const n=v.f>0?-1:1;if(v.bk){head();body();wing(-1);wing(1);}else{wing(n);body();wing(-n);head();}};

/* ---- Shriekcap: a tall yellow toadstool that never whispers ---- */
MFN.shriekcap=v=>{const C=mfR('#ffcf3f'),S1=mfR('#fff2d2'),O=mfR('#e8964a'),s=v.sn,hop=v.go?Math.abs(Math.sin(v.w*2)):0,sq=v.go?(.4-hop)*.12:v.br*.02,cry=v.al||Math.sin(v.t*2.618+v.ph)>.86,w=v.br*1.4-(v.go?s*3:0);mfShadow(11.5-hop*2);
  for(const k of [-1,1]){const a=v.th+k*1.5;mfBall(Math.sin(a)*4.6+s*1.4,-1.7+Math.cos(a)-hop*3,3.5,2.1,O,.9);}ctx.translate(0,-hop*4.4);ctx.scale(1+sq,1-sq);
  const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a),X=x*12.4,Y=-9.6+Math.cos(a)-(cry?6.4:-1.6+v.br);for(const [c,q] of [[S1[5],4],[S1[2],2.6]])haL([[x*6,-9.6],[X,Y]],c,q);mfBall(X,Y,2.2,2.1,S1,.85);};for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  mfShape([[-6.4,-18],[-7,-10,-8.4,-5],[-8.4,-1,0,-1],[8.4,-1,8.4,-5],[7,-10,6.4,-18]],S1,[-6,-16,7,-2],1.05);
  {const el=-11;mfCheeks(v,0,el,7.6,7,'rgba(255,130,110,.55)',.98,-.12);mfEyes(v,0,el,7.4,7,{az:.5,el:.14,w:2,h:2.7,iris:'#9a5ac8'});if(!v.bk){const q=mfAt(v,0,-.44,7.4,7,0,el),c=Math.max(.6,v.cs),h=cry?2.7:1.4;mfDot(q[0],q[1]+.3,(cry?2.8:1.8)*c+.8,h+.8,'#4a1828');mfDot(q[0],q[1]+.3+h*.45,(cry?1.9:1.1)*c,h*.45,'#ff7a86');}}
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);
  // the cap, a witch's hat with a nodding tip
  mfDot(0,-17,11,2.6,O[4]);mfShape([[-13.4,-17],[-10,-24,-6,-30],[-3,-36,1+w,-39],[4+w,-40.6,6.4+w,-37.4],[7.4+w,-35,5+w,-35.4],[4.4,-33.6,6.4,-29.6],[10,-23.6,13.4,-17],[13.4,-14.6,9.4,-15.4],[6.6,-14,4,-15.8],[0,-14.4,-4,-15.8],[-6.6,-14,-9.4,-15.4],[-13.4,-14.6,-13.4,-17]],C,[-8,-32,9,-15],1.1);
  ctx.beginPath();for(const az of [-1.2,-.4,.4,1.2,2,2.8,-2,-2.8]){const x=Math.sin(v.th+az);if(Math.cos(v.th+az)<.2)continue;ctx.moveTo(x*11,-18);ctx.quadraticCurveTo(x*7.6,-25,x*3+.6,-31);}ctx.strokeStyle=C[3];ctx.lineWidth=1.2;ctx.stroke();for(const [a,y,r,q] of [[.8,-20.4,9.4,2.1],[-.7,-22.4,8,1.8],[.05,-26.4,5.4,1.7],[2.4,-21,9.2,2.1],[-2.3,-20.6,9.4,1.9],[3.1,-26,5.6,1.7]]){const x=Math.sin(v.th+a),c=Math.cos(v.th+a);if(c>.15)mfDot(x*r,y+c,q*(.4+c*.6),q*.85,O[2]);}mfGlint(-5.4,-26,1.3,3.4,.45,.55);
  if(cry){const g=ctx.globalAlpha,u=(v.t*1.25)%1;ctx.globalAlpha=g*(1-u*.7);mfArcs([[0,-12,15+u*4,-.5,.35],[0,-12,15+u*4,2.8,3.64]],'#fff0a0',1.5);ctx.globalAlpha=g;}};

MF.rig.add('timberboar');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{pinesprite:[23,39,7],timberboar:[24,36,8],hollowowl:[28,49,6],ridgebruin:[24,44,8],glowworm:[26,35,16],cavebat:[29,52,6],shriekcap:[22,51,7]}); // measured: a tight frame is a cheaper copy
