"use strict";
/* ================= the monsters of Emberkeep 1F, Cinder Crypt and Thornveil Jungle drawn anew (owner request) =========
   Bone Archer, Grave Hound, Ember Imp, Ash Golem; Vine Viper, Howler Ape, Bloomtrap, Jade Toad, with the helpers of
   js/mobnew.js to js/mobnew10.js. Few strokes, one path per part. Looks only. */

// Bone Archer: a small skeleton in a plum hood with red feathers, bow in hand
MFN.bonearcher=v=>{const B=mfR('#efe6cc'),H=mfR('#6a4a84'),W=mfR('#b0703c'),F=mfR('#e8504a'),Q=mfR('#8a5a3a'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-13.6-(v.go?Math.abs(st)*1.2:-v.br*.3),hx=s*1.8,hy=by-13.2+v.cs*.6;mfShadow(11.5);
  for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*3.6,f=x*1.2+s*k*st*3,y=-1.6+Math.cos(a)*1.2-l;for(const [c,w] of [[B[5],4.2],[B[1],2.6]])haL([[x,by+7],[f,y-.6]],c,w);mfBall(f+s*1.2,y,3,1.8,B,.9);}
  const quiver=()=>{const x=-s*5-(v.bk?1:4)*z,y=by-1;ctx.save();ctx.translate(x,y);ctx.rotate(-s*.35-z*.3);mfShape([[-2.6,-6],[2.6,-6],[2.2,7],[-2.2,7]],Q,[-3,0,3,0],.95);mfSpikes([[-1.5,-6,-1.75,6,1.5],[1.4,-6,-1.4,6,1.5],[0,-6,-1.57,7.4,1.5]],F,.75);ctx.restore();},
    arm=k=>{const a=v.th+k*1.3,x=Math.sin(a),c=Math.cos(a),bow=k>0,X=x*8.6+s*(bow?4:1.4)+(v.go?-k*st*2*s:0),Y=by+(bow?-.6:v.al?-1:3.4)+c*1.6;for(const [q,w] of [[B[5],3.8],[B[1],2.3]])haL([[x*5,by-5],[x*8.6,by-1,X,Y]],q,w);
      if(bow){const d=x*.6+s||.6,e=d<0?-1:1;ctx.save();ctx.translate(X,Y);ctx.scale(e,1);ctx.rotate(.08);haL([[-2.2,-11.6],[-2.2,11.6]],'#f4efdc',.8);for(const [q,w] of [[W[5],4],[W[2],2.5]])haL([[-2.2,-12],[5.6,-6,0,0],[5.6,6,-2.2,12]],q,w);if(v.al){haL([[-5,0],[7,0]],Q[4],1.4);mfSpikes([[7,0,0,3.4,1.7]],B,.7);}ctx.restore();}
      mfBall(X,Y,2.4,2.2,B,.9);},
    body=()=>{mfBall(0,by+6.6,4.6,2.8,B,.95);mfShape([[-5.4,by-7],[0,by-9,5.4,by-7],[6.4,by-1,4,by+4.4],[0,by+6,-4,by+4.4],[-6.4,by-1,-5.4,by-7]],B,[-5,by-7,5,by+4],1);ctx.beginPath();for(let i=0;i<3;i++){const y=by-3.6+i*2.8,w=4.4-i*.5;ctx.moveTo(-w,y);ctx.quadraticCurveTo(s*2,y+1.8,w,y);}ctx.strokeStyle=B[4];ctx.lineWidth=1.1;ctx.stroke();
      if(!v.bk)haL([[s*1.4,by-7],[s*1.8,by+3.4]],B[4],1);mfShape([[-6.8,by-9.4],[6.8,by-9.4],[7.6,by-4.4],[3,by-5.4],[s*2,by-2.8],[-3,by-5.4],[-7.6,by-4.4]],H,[-6,by-9,6,by-3],1);},
    head=()=>{mfShape([[hx-8.8,hy+5],[hx-10.6,hy-9,hx-s*2,hy-11.4],[hx-s*6,hy-15,hx-s*8-(z>.8?0:0),hy-13],[hx+10.8,hy-9.6,hx+8.8,hy+5],[hx,hy+9,hx-8.8,hy+5]],H,[hx-7,hy-10,hx+7,hy+6],1.1);
      if(v.bk){haL([[hx,hy-9],[hx-s*2,hy-2,hx,hy+5]],H[4],1);return;}
      const q=mfAt(v,0,0,3.4,3,hx,hy),X=q[0],Y=q[1]+.4;mfDot(X,Y,7.4,7.4,H[5]);mfBall(X,Y,6.8,6.6,B,.9);mfShape([[X-3.6,Y+4.4],[X+3.6,Y+4.4],[X+3,Y+8.4],[X-3,Y+8.4]],B,[X-3,Y+4,X+3,Y+8],.9);
      const eye=(k)=>{const x=X+k*2.9*Math.max(.7,z)+s*1.4;mfDot(x,Y-.2,2.2,2.6,'#2a2036');const sh=!v.al&&(v.t+v.ph*7)%3.7<.13;if(!sh){mfDot(x+s*.5,Y,1.25,1.5,v.al?'#ff6a4a':'#58d8ff');mfDot(x+s*.5-.4,Y-.6,.5,.5,'#fff');}};eye(-1);eye(1);
      haPath([[X+s*1.4-.9,Y+3.4],[X+s*1.4,Y+2],[X+s*1.4+.9,Y+3.4]]);ctx.fillStyle=B[5];ctx.fill();ctx.beginPath();for(const d of [-1.6,0,1.6]){ctx.moveTo(X+d+s,Y+5.2);ctx.lineTo(X+d+s,Y+7);}ctx.strokeStyle=B[4];ctx.lineWidth=.9;ctx.stroke();},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.3)-Math.cos(v.th+b*1.3));
  if(!v.bk)quiver();if(v.bk){for(const k of N)if(Math.cos(v.th+k*1.3)<0)arm(k);body();head();for(const k of N)if(Math.cos(v.th+k*1.3)>=0)arm(k);quiver();}else{arm(N[0]);body();head();arm(N[1]);}};

// Grave Hound: a slate hound with its ribs showing, a pale skull patch and a green ghost-fire tail
MFN.gravehound=v=>{const C=mfR('#76788e'),D=mfR('#4c4e64'),M=mfR('#e6e2d4'),B=mfR('#efe8d2'),G=mfR('#5ee0a0');mfHound(v,{C,D,M,iris:'#5af0a0',paw:D,
  ear:k=>{mfShape([[-3,1.6],[-2.8,-5,-.4,-9.6],[1,-6.4],[2.4,-6],[3,-2,3,1.6]],C,[-3,-8,3,1],1);if(!v.bk){haPath([[-1.6,.8],[-1.2,-3.4,-.2,-6],[1.4,-3,1.6,.8]]);ctx.fillStyle='#b07a90';ctx.fill();}},
  tail:(x,y,s,z,w)=>{const X=x-s*7+w*2*z,Y=y-5+w*(1-z);for(const [c,l] of [[C[5],4.4],[C[2],2.9]])haL([[x+s*2,y+1],[x-s*5,y+1,X,Y]],c,l);mfShape([[X-3,Y+1.4],[X-4.6,Y-4,X-s*2-1,Y-6],[X-s*4+w,Y-9,X-s*4+w,Y-12],[X+4.6,Y-6,X+3,Y+1.4],[X,Y+3.4,X-3,Y+1.4]],G,[X,Y-10,X,Y+3],.95);mfDot(X,Y-1,1.5,2.2,G[0]);},
  back:(bx,by,RX,s,z)=>{ctx.beginPath();for(const u of [-.34,0,.34]){const x=bx+u*RX;ctx.moveTo(x-s,by-5);ctx.quadraticCurveTo(x+s*2.4+(z>.7?u*4:0),by-.6,x-s*.8,by+3.6);}ctx.lineCap='round';ctx.strokeStyle=C[5];ctx.lineWidth=3.2;ctx.stroke();ctx.strokeStyle=B[1];ctx.lineWidth=1.9;ctx.stroke();mfSpikes([-.6,-.2,.2,.58].map(u=>[bx+u*RX,by-6.6+Math.abs(u)*2.4,-1.57+u*.4,3.6,1.7]),B,.8);},
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],10.4],[C[2],8.4]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);if(!v.bk){haL([[x+s*2-4.6*(.5+z*.5),y+3],[x+s*2,y+6,x+s*2+4.6*(.5+z*.5),y+3]],'#a0384a',2.4);mfDot(x+s*3,y+5.8,1.7,1.7,'#ffd24a');}},
  mark:(x,y,s,z)=>{const u=s*2.6;haPath([[x-3.6+u,y-6.2],[x+u,y-7.4,x+3.6+u,y-6.2],[x+5.6+u*.6,y-2,x+3+u,y+2],[x-3+u,y+2],[x-5.6+u*.6,y-2,x-3.6+u,y-6.2]]);ctx.fillStyle=B[1];ctx.fill();haL([[x+u,y-6],[x+u+.8,y-3.8],[x+u-.2,y-2.4]],B[4],.9);}});};

// Ember Imp: a round red imp, bat wings, an ember in its belly and a flame on its tail
MFN.emberimp=v=>{const C=mfR('#e8663a'),D=mfR('#a83c30'),H=mfR('#5a3a44'),Y=mfR('#ffc65a'),s=v.sn,z=Math.abs(v.cs),fl=Math.sin(v.t*(v.go?15.7:7.854)+v.ph),bob=v.go?Math.abs(Math.sin(v.w))*2:v.br*.9,by=-15-bob,hx=s*2.4,hy=by-10.6+v.cs*.6;mfShadow(9.5);
  const wing=k=>{const r=z*k,x=-s*3+r*4,u=r*(12.5)-s*(1-z)*(9+k*1.6),up=-10-fl*3.4;if(Math.abs(u)<1)return;mfShape([[x,by-3],[x+u*.4,by+up*.9-2,x+u,by+up-2.6],[x+u*.98,by+up*.5,x+u*1.16,by-1+fl],[x+u*.86,by-4.6,x+u*.66,by+1.6],[x+u*.5,by-1.6,x+u*.24,by+3],[x,by+1,x,by-3]],D,[x,by+up,x,by+3],1.05);ctx.beginPath();for(const [a,b] of [[1.02,-1.6+fl],[.62,.6]]){ctx.moveTo(x+u*.86,by+up-.4);ctx.quadraticCurveTo(x+u*.8,by+up*.4,x+u*a,by+b);}ctx.strokeStyle=D[4];ctx.lineWidth=.9;ctx.stroke();},
    tail=()=>{const w=Math.sin(v.t*2.618+v.ph)*1.6,X=-s*12+w*z+z*7*v.f,T=by+1+w*.4;for(const [c,l] of [[C[5],3.4],[C[2],2]])haL([[-s*3,by+5],[-s*8+z*5*v.f,by+10,X,T]],c,l);mfFlame(X,T,2.9,v.t,0);},
    legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.4,x=Math.sin(a)*3.8,y=-3.4-bob*.8+Math.cos(a)*.8,q=v.go?Math.sin(v.w+k*1.57)*1.6*s:0;for(const [c,l] of [[C[5],4.4],[C[3],2.9]])haL([[x,by+5],[x+q,y]],c,l);mfBall(x+q+s*1.2,y+.6,2.9,1.8,H,.9);}},
    body=()=>{mfBall(0,by+1,6.6,7,C,1.05);if(!v.bk){const q=mfAt(v,0,-.1,4,4,0,by+2),c=Math.max(.5,v.cs);mfDot(q[0],q[1],4.2*c,4.6,Y[1]);mfDot(q[0],q[1]+.6,2.4*c,2.8,'#fff3c0');}},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),up=v.al?-6:v.go?Math.sin(v.w+k)*1.4:2.4,X=x*9.4+s*2.6,Y0=by+up+Math.cos(a)*1.2;for(const [c,l] of [[C[5],4],[C[2],2.6]])haL([[x*5.4,by-2.4],[x*9,by+1,X,Y0]],c,l);mfBall(X,Y0,2.3,2.1,H,.85);},
    head=()=>{for(const k of [-1,1]){const x=hx+k*5.4*Math.max(.45,z)-s*2;mfLeaf(x+k*1.4,hy+.6,k>0?-.42:Math.PI+.42,8*Math.max(.6,z),2.5,C,1);mfShape([[x-2.2,hy-5],[x+k*1.4-2,hy-9.6,x+k*4*Math.max(.4,z)-s*2.4,hy-13.4],[x+k*3.8+1.6,hy-8.6,x+2.2,hy-5]],H,[x,hy-13,x,hy-5],1);}
      mfBall(hx,hy,8.6,7.8,C,1.1);if(v.bk){mfArcs([[hx,hy+1,4,.5,2.6]],C[3],1.2);return;}mfGlint(hx-3.6,hy-4.8,2,1.1,-.5,.45);mfCheeks(v,hx,hy+.4,8,6.6,'rgba(255,214,120,.7)',.92,-.3);mfEyes(v,hx,hy+.2,8.2,6.8,{az:.5,el:.02,w:2.2,h:2.8,iris:'#ffd23a',brow:1});
      const q=mfAt(v,0,-.62,8,6.8,hx,hy+.4),c=Math.max(.6,v.cs);if(v.al)mfMouth(v,hx,hy+.4,8,6.8,-.6,'#4a1418',1);else haL([[q[0]-2.8*c,q[1]-.6],[q[0],q[1]+1.6,q[0]+2.8*c,q[1]-.6]],C[5],1.1);mfSpikes([-1,1].map(k=>[q[0]+k*1.8*c,q[1]-.1,1.57,2.1,.8]),mfR('#fff6e0'),.45);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  if(v.bk){for(const k of N)if(Math.cos(v.th+k*1.35)<0)arm(k);legs();head();body();for(const k of N)if(Math.cos(v.th+k*1.35)>=0)arm(k);wing(-1);wing(1);tail();}else{tail();wing(-1);wing(1);legs();arm(N[0]);body();head();arm(N[1]);}};

// Ash Golem: heavy dark stones held together by glowing seams, a furnace in the chest and a fire on its head
MFN.ashgolem=v=>{const C=mfR('#7c6c72'),D=mfR('#54484f'),L=mfR('#ff9a3a'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-19-(v.go?Math.abs(st)*1.2:-v.br*.35),W=13.6+z*1.6,hx=s*4.6,hy=by-14.4+v.cs;ctx.scale(.9,.9);mfShadow(18,7);
  const rock=(x,y,rx,ry,R,p=0)=>{const P=[];for(let i=0;i<7;i++){const a=i*.8976+.3+p,q=i%2?.94:1.06;P.push([x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q]);}mfShape(P,R,[x-rx*.6,y-ry,x+rx*.5,y+ry],1.1);haL([[x-rx*.5,y-ry*.5],[x-rx*.05,y-ry*.72],[x+rx*.42,y-ry*.4]],R[1],1.1);},
    seam=l=>{ctx.beginPath();for(const p of l){ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);}ctx.lineCap='round';ctx.strokeStyle='#8c2c14';ctx.lineWidth=2.6;ctx.stroke();ctx.strokeStyle=v.al?'#ffd24a':L[2];ctx.lineWidth=1.4;ctx.stroke();},
    legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*8+s*k*st*2;rock(x,-4.4+Math.cos(a)*1.6-l,6.4,5,D,k);}},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),c=Math.cos(a),up=v.al?-4:0,X=x*(W+5)+s*2.6+(v.go?-k*st*3*s:0),Y=by+7+c*2+up+v.br*.3;haL([[x*W,by-4],[X,Y]],'#a8381a',4.6);haL([[x*W,by-4],[X,Y]],L[1],2.2);rock(x*(W+1.6),by-6+c,6.4,5.8,c<-.2?D:C,k*.4);rock(X,Y+1.6,7.4,7,C,k);if(c>-.3)seam([[X-2.6,Y+1,X-.4,Y+3,X+2.2,Y+2]]);},
    body=()=>{mfShape([[-W+3,by-11],[W-4,by-11.6],[W+1.4,by-4],[W-.6,by+7],[W*.4,by+12.4],[-W*.4,by+12.4],[-W+.4,by+7],[-W-1.4,by-3]],C,[-W*.7,by-10,W*.6,by+11],1.2);haL([[-W+4,by-8.6],[-2,by-9.4],[W-5,by-8.8]],C[1],1.2);
      if(v.bk){seam([[-8,by-4,-3,by-1,-4,by+5],[4,by-7,7,by-1,3,by+3,5,by+8]]);return;}
      const q=mfAt(v,0,-.05,W*.62,7,0,by+1.4),c=Math.max(.5,v.cs),X=q[0],Y=q[1];seam([[X-5*c,Y-2,X-9*c,Y-6],[X+5*c,Y-2,X+9*c,Y-5],[X-4*c,Y+4,X-7*c,Y+8],[X+4*c,Y+4,X+6*c,Y+9]]);mfShape([[X-5.6*c,Y-3],[X,Y-6.4],[X+5.6*c,Y-3],[X+4.8*c,Y+4],[X,Y+6],[X-4.8*c,Y+4]],mfR('#7a2418'),[X,Y-6,X,Y+6],1);mfDot(X,Y+.4,4*c,4.2,L[2]);mfDot(X,Y+1.4,2.4*c,2.4+v.br*.3,'#ffe88a');},
    head=()=>{mfFlame(hx-s*1.6,hy-5,4.6,v.t,-s*1.4);mfShape([[hx-7,hy-6],[hx+6.4,hy-6.6],[hx+9,hy-.6],[hx+7,hy+6],[hx-6.6,hy+6.4],[hx-9,hy]],C,[hx-6,hy-6,hx+6,hy+6],1.15);haL([[hx-6,hy-4],[hx,hy-4.8],[hx+5.4,hy-4.6]],C[1],1.1);if(v.bk){seam([[hx-3,hy-3,hx,hy,hx-1,hy+4]]);return;}
      mfEyes(v,hx,hy+.4,8,5.6,{az:.5,el:.04,w:2.1,h:2.4,iris:'#ffb42a',brow:1});const q=mfAt(v,0,-.6,8,6,hx,hy),c=Math.max(.6,v.cs);haL([[q[0]-3.4*c,q[1]],[q[0]-1.2*c,q[1]+1.2],[q[0]+1.2*c,q[1]],[q[0]+3.4*c,q[1]+1]],'#8c2c14',2.4);haL([[q[0]-3.4*c,q[1]],[q[0]-1.2*c,q[1]+1.2],[q[0]+1.2*c,q[1]],[q[0]+3.4*c,q[1]+1]],L[1],1.1);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  legs();if(v.bk){head();for(const k of N)if(Math.cos(v.th+k*1.35)<-.05)arm(k);body();for(const k of N)if(Math.cos(v.th+k*1.35)>=-.05)arm(k);}else{arm(N[0]);body();head();arm(N[1]);}
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u)*.9;mfDot(hx+(i?7:-7)+Math.sin(u*6)*2,hy-6-u*11,1.2,1.2,L[1]);ctx.globalAlpha=g;}};

// Vine Viper: a coiled green snake, a leaf hood behind the head and a flower on its tail
MFN.vineviper=v=>{const G=mfR('#58b848'),B=mfR('#eef2b0'),D=mfR('#2f8a4a'),F=mfR('#ff8ab8'),s=v.sn,z=Math.abs(v.cs),sw=Math.sin(v.t*2.618+v.ph)*1.2,sl=v.go?Math.sin(v.w)*2:0,hx=s*(v.al?11:7)+sw*.6*z,hy=-22+v.cs*1.6+(v.al?2:v.br*.6);mfShadow(14.5,5.6);
  const tail=()=>{const X=-s*17+z*12*v.f+sw,Y=-6-sw;for(const [c,w] of [[G[5],5],[G[2],3.4]])haL([[-s*8,-4],[-s*15+z*7*v.f,-1,X,Y]],c,w);mfFlower(X,Y-1.6,3.6,F[1],F[5]);},
    coil=(y,rx,ry,h,p)=>{mfBall(p,y,rx,ry,G,1.1);ctx.beginPath();for(const u of [-.62,-.2,.24,.64]){const x=p+u*rx,q=y+Math.sqrt(1-u*u)*ry;ctx.moveTo(x-2,q-h);ctx.quadraticCurveTo(x,q-h+3,x+2,q-h);}ctx.strokeStyle=D[2];ctx.lineWidth=1.7;ctx.stroke();},
    neck=()=>{const l=[[-s*2,-9],[-s*7-sw*.4,-15,hx-s*.8,hy+4]];haL(l,G[5],8.6);haL(l,G[2],6.6);if(!v.bk){const m=[[s*1.4,-9.6],[-s*3.6-sw*.4,-15,hx+s*1.2,hy+5]];haL(m,B[2],3*Math.max(.5,v.cs));}},
    hood=()=>{const x=hx-s*3.4,y=hy+1.4;for(const a of [-2.7,-2.15,-1.57,-.99,-.44])mfLeaf(x,y,a-s*.2,(a===-1.57?12:11.4)*(.72+.28*Math.max(z,Math.abs(Math.sin(a)))),3.3,D,1);},
    head=()=>{mfShape([[hx-7.6,hy-.6],[hx-7,hy-6.6,hx,hy-6.8],[hx+7,hy-6.6,hx+7.6,hy-.6],[hx+7+s*2,hy+4.4,hx+s*3+2.6,hy+5.6],[hx+s*3-2.6,hy+5.6],[hx-7+s*2,hy+4.4,hx-7.6,hy-.6]],G,[hx-6,hy-6,hx+6,hy+5],1.1);if(v.bk){mfArcs([[hx,hy-1,3,.5,2.6]],D[2],1.6);return;}
      mfGlint(hx-3.2,hy-4.2,1.9,1,-.5,.5);const q=mfAt(v,0,-.62,8,6,hx,hy),c=Math.max(.6,v.cs);
      if(v.al){mfShape([[q[0]-4*c,q[1]-.4],[q[0]+4*c,q[1]-.4],[q[0]+3*c,q[1]+4.6,q[0],q[1]+4.6],[q[0]-3*c,q[1]+4.6,q[0]-4*c,q[1]-.4]],mfR('#a8304a'),[q[0],q[1],q[0],q[1]+4],.9);mfSpikes([-1,1].map(k=>[q[0]+k*2.6*c,q[1]-.2,1.57,3,.9]),mfR('#fffbe8'),.5);}
      else{haL([[q[0]-3.4*c,q[1]-.6],[q[0],q[1]+1.2,q[0]+3.4*c,q[1]-.6]],G[5],1.1);if((v.t+v.ph*3)%1.8<.5){haL([[q[0],q[1]+.6],[q[0]+s*2,q[1]+3]],'#e8405a',1.2);haL([[q[0]+s*2-1.4,q[1]+4.6],[q[0]+s*2,q[1]+3],[q[0]+s*2+1.4,q[1]+4.6]],'#e8405a',1);}}
      mfEyes(v,hx,hy-.6,7.6,6,{az:.6,el:.14,w:2,h:2.5,iris:'#ffd23a',brow:1});};
  if(!v.bk)tail();if(v.bk){head();hood();neck();}coil(-4.8,13.4,4.8,2.6,sl*s);coil(-9,9.4,4,2.2,-sl*s*.6);if(!v.bk){hood();neck();head();}else tail();};

// Howler Ape: a big round ape, tan face and chest, a leaf stuck in its hair, long arms on the ground
MFN.howlerape=v=>{const C=mfR('#a8693c'),D=mfR('#7a4a30'),M=mfR('#f0c896'),L=mfR('#74c044'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-15.6-(v.go?Math.abs(st)*1.6:-v.br*.35),W=11.6+z*1.4,hx=s*7,hy=by-10.4+v.cs*1.8+(v.al?-1:v.br*.2);ctx.scale(.93,.93);mfShadow(16,6);
  const legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*6.4-s*2+s*k*st*2;mfBall(x,-5+Math.cos(a)*1.2-l,5.2,5,D,1.05);mfBall(x+s*1.8,-1.8+Math.cos(a)*1.4-l,4.8,2.5,M,1);}},
    arm=k=>{const a=v.th+k*1.3,x=Math.sin(a),c=Math.cos(a),up=v.al,X=x*(W+5)+s*4+(v.go?-k*st*4*s:0),Y=up?by-12-k*Math.sin(v.t*7.854)*1.5:-4+c*2.4-(v.go?Math.max(0,-k*st)*3:0);for(const [q,w] of [[C[5],8.6],[c<-.3?D[2]:C[2],6.6]])haL([[x*(W-3),by-5+c],[x*(W+5),(by+Y)/2-2,X,Y]],q,w);if(!up)mfSpikes([[X-x*.6-1,Y-6,2.4,3.4,1.6],[X-x*.6+1.6,Y-6.4,.8,3.4,1.6]],C,.6);mfBall(X,Y+.4,4.6,4,D,1.05);if(c>-.3){ctx.beginPath();for(const d of [-1.5,.4,2.1]){ctx.moveTo(X+d,Y+1);ctx.lineTo(X+d,Y+3);}ctx.strokeStyle=D[5];ctx.lineWidth=.9;ctx.stroke();}},
    body=()=>{mfShape([[-W+1,by-7],[-W*.4,by-13,0,by-12],[W*.4,by-13,W-1,by-7],[W+2.6,by+2,W-1,by+8],[0,by+14,-W+1,by+8],[-W-2.6,by+2,-W+1,by-7]],C,[-W*.7,by-10,W*.7,by+10],1.1);if(!v.bk){const q=mfAt(v,0,-.2,W*.6,7,0,by+1),c=Math.max(.45,v.cs);mfDot(q[0],q[1],7.4*c,7,M[2]);mfArcs([[q[0]-3*c,q[1]-2.4,3*c,.5,2.6],[q[0]+3*c,q[1]-2.4,3*c,.5,2.6]],M[3],1.1);}else mfArcs([[-4,by-3,3,.5,2.4],[4,by-5,2.6,.8,2.7],[0,by+3,3,.5,2.6]],C[3],1.6);},
    head=()=>{for(const k of [-1,1]){const x=hx+k*8*Math.max(.35,z)-s*2.6;mfBall(x,hy-.6,3.4,3.6,C,1);if(!v.bk)mfDot(x,hy-.4,1.9,2.1,M[2]);}
      const t=hx-s*1.6;mfShape([[hx-8.8,hy],[hx-9,hy-7.4,t-3.4,hy-8.2],[t-2.8,hy-12.4],[t+.4,hy-9.4],[t+3.4,hy-12],[t+3.6,hy-8],[hx+9,hy-7,hx+8.8,hy],[hx+8.6,hy+7.6,hx,hy+7.8],[hx-8.6,hy+7.6,hx-8.8,hy]],C,[hx-7,hy-8,hx+7,hy+7],1.1);mfLeaf(t-3,hy-8,-2.5,6.6,2.2,L,.9);if(v.bk)return;
      const q=mfAt(v,0,.04,4.4,4,hx,hy),c=Math.max(.72,v.cs),X=q[0],Y=q[1];ctx.beginPath();for(const [x,y,a,b] of [[X-2.8*c,Y-1.4,3.7*c,3.9],[X+2.8*c,Y-1.4,3.7*c,3.9],[X,Y+3,5.8*c,4]]){ctx.moveTo(x+a,y);ctx.ellipse(x,y,a,b,0,0,7);}ctx.fillStyle=M[1];ctx.fill();
      mfEyes(v,hx,hy-.8,7.4,6.2,{az:.42,el:.08,w:2,h:2.4,iris:'#ffb02a',brow:1});mfDot(X+s*.8-1,Y+1.4,.7,.6,M[5]);mfDot(X+s*.8+1,Y+1.4,.7,.6,M[5]);
      if(v.al){mfDot(X,Y+4.6,3*c,2.8,'#5c1824');mfDot(X,Y+6,1.9*c,1.1,'#f0707c');mfSpikes([-1,1].map(k=>[X+k*1.8*c,Y+2.4,1.57,2.1,.8]),mfR('#fffbe8'),.4);}else haL([[X-3.2*c,Y+4],[X,Y+6,X+3.2*c,Y+4]],M[5],1.1);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.3)-Math.cos(v.th+b*1.3));
  legs();if(v.bk){head();for(const k of N)if(Math.cos(v.th+k*1.3)<-.05)arm(k);body();for(const k of N)if(Math.cos(v.th+k*1.3)>=-.05)arm(k);}else{arm(N[0]);body();head();arm(N[1]);}};

// Bloomtrap: a tall pink flower with a hungry smile in the middle, rooted in a ring of leaves
MFN.bloomtrap=v=>{const P=mfR('#ff7aa8'),P2=mfR('#ffb0cc'),G=mfR('#5aae48'),Y=mfR('#ffd86a'),s=v.sn,z=Math.abs(v.cs),sw=Math.sin(v.t*2.618+v.ph)*1.5+(v.go?Math.sin(v.w)*2:0),hx=sw+s*4,hy=-28+(v.go?Math.abs(Math.sin(v.w))*-1.2:v.br*.6),q=.66+.34*z;ctx.scale(.92,.92);mfShadow(13.5);
  const ring=b=>{for(let i=0;i<6;i++){const a=v.th+i*1.047+.2,c=Math.cos(a),x=Math.sin(a);if((c<0)===b)mfLeaf(x*3,-2.8+c*1.4,Math.atan2(2+c*2.4-(b?5:1.4)+Math.sin(v.t*2.618+i)*.5,x*9),13-Math.abs(c)*3,3.9,G);}},
    pet=(n,r,l,w,R,o)=>{ctx.beginPath();for(let i=0;i<n;i++){const a=i/n*MF.TAU+o,c=Math.cos(a)*q,e=Math.sin(a),X=u=>hx-s*2+c*u,Yy=u=>hy+e*u,nx=-Math.sin(a)*w*q,ny=Math.cos(a)*w;ctx.moveTo(X(r)-nx*.5,Yy(r)-ny*.5);ctx.bezierCurveTo(X(r+l*.4)-nx*1.2,Yy(r+l*.4)-ny*1.2,X(r+l*.85)-nx,Yy(r+l*.85)-ny,X(r+l),Yy(r+l));ctx.bezierCurveTo(X(r+l*.85)+nx,Yy(r+l*.85)+ny,X(r+l*.4)+nx*1.2,Yy(r+l*.4)+ny*1.2,X(r)+nx*.5,Yy(r)+ny*.5);}ctx.strokeStyle=R[5];ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=R[2];ctx.fill();};
  ring(true);{const l=[[0,-2],[-s*4-sw*.6,-12,hx-s*2,hy+4]];haL(l,G[5],5.8);haL(l,G[2],4);mfLeaf(-1,-11,-2.6,8,2.6,G,.9);mfLeaf(1,-14,-.5,8,2.6,G,.9);}ring(false);
  pet(6,4,12.4,4.6,P,.52);pet(6,4,10,3.6,P2,0);
  if(v.bk){mfBall(hx-s*2,hy,6.4,6.2,G,1);mfSpikes([0,1,2,3,4].map(i=>[hx-s*2+Math.cos(i*1.257+.3)*5,hy+Math.sin(i*1.257+.3)*5,i*1.257+.3,5,2.2]),G,.7);return;}
  mfBall(hx,hy,8.2,7.8,Y,1.05);ctx.beginPath();for(let i=0;i<8;i++){const a=i*.785,x=hx+Math.cos(a)*6.4,y=hy+Math.sin(a)*6.2;ctx.moveTo(x+.8,y);ctx.arc(x,y,.8,0,7);}ctx.fillStyle=Y[3];ctx.fill();
  mfCheeks(v,hx,hy,7.6,6.6,'rgba(255,120,140,.6)',.98,-.1);mfEyes(v,hx,hy-1.2,7.6,6,{az:.5,el:.22,w:2,h:2.5,iris:'#c8407a',brow:1});
  {const m=mfAt(v,0,-.24,7,6,hx,hy),w=5*Math.max(.6,v.cs),h=v.al?6.4:3.8,X=m[0],T=m[1];mfShape([[X-w,T],[X,T+2,X+w,T],[X+w*.7,T+h,X,T+h],[X-w*.7,T+h,X-w,T]],mfR('#8c1c40'),[X,T,X,T+h],.95);mfDot(X,T+h-.9,w*.4,.9,'#ff8a9c');ctx.beginPath();for(const t of [-.56,0,.56]){const x=X+t*w,y=T+1*(1-t*t)+.2;ctx.moveTo(x-1.1,y);ctx.lineTo(x,y+2.1);ctx.lineTo(x+1.1,y);}ctx.fillStyle='#fff6e0';ctx.fill();}
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u)*.85;mfDot(hx+(i?11:-10)+Math.sin(u*6)*2,hy-6-u*11,1.2,1.2,Y[1]);ctx.globalAlpha=g;}};

// Jade Toad: a broad, heavy toad with polished jade stones growing out of its back
MFN.jadetoad=v=>{const G=mfR('#46b48c'),B=mfR('#e6f4cc'),J=mfR('#8af0b4'),s=v.sn,z=Math.abs(v.cs),air=v.go?Math.max(0,Math.sin(v.w)):0,sq=v.go?(.35-air)*.1:v.br*.02,by=-10.4;ctx.scale(.95,.95);mfShadow(17-air*3,6.6);ctx.translate(0,-air*8);ctx.scale(1+sq,1-sq);
  const foot=(k,f)=>{const a=v.th+k*(f?.6:1.8),x=Math.sin(a)*(f?9.4:14),y=-1.8+Math.cos(a)*(f?2.8:1.8)+air*2;for(const d of [-1,0,1])mfDot(x+d*2.7+s,y+1.1-Math.abs(d)*.5,2.1,1.6,G[5]);mfBall(x,y-.6,4.2,2.6,G,.95);for(const d of [-1,0,1])mfDot(x+d*2.7+s,y+1.1-Math.abs(d)*.5,1.4,1,B[2]);},
    thigh=k=>{const a=v.th+k*1.8;mfBall(Math.sin(a)*11.4-s*2,-6+Math.cos(a)*1.4,6,5.2,G,1.05);},
    gems=()=>{const l=[];for(const [a,e,h] of [[Math.PI,.5,8.6],[2.3,.78,7],[-2.3,.78,7],[Math.PI,1.12,9.4],[1.6,.92,7],[-1.6,.92,7]]){const q=mfAt(v,a,e,13.6,9,0,by);if(q[2]>(v.bk?.12:-.9))l.push([q[0],q[1]+1,Math.atan2(q[1]-by-7,q[0]*.8),h,3.1]);}if(l.length)mfGems(l,J);};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.8)<0){foot(k,0);thigh(k);}if(!v.bk)gems();
  mfShape([[-14.4,by+3],[-15.4,by-6.4,-7,by-8.8],[0,by-10.6,7,by-8.8],[15.4,by-6.4,14.4,by+3],[13.6,by+9.4,0,by+9.4],[-13.6,by+9.4,-14.4,by+3]],G,[-10,by-8,9,by+9],1.1);
  if(!v.bk){const q=mfAt(v,0,-.35,9,8,0,by+1);mfDot(q[0]*.8,by+5,9.6*Math.max(.5,v.cs),4.2,B[2]);if(!v.al){const p=Math.max(0,Math.sin(v.t*2.618+v.ph));if(p>.2)mfBall(q[0],by+5.4,4.4*p*Math.max(.7,v.cs)+1,3.4*p+.6,B,.85);}mfGlint(-7,by-5.4,2.6,1.3,-.5,.45);}
  else gems();
  for(const k of [-1,1])if(Math.cos(v.th+k*1.8)>=0){foot(k,0);thigh(k);}for(const k of [-1,1])if(Math.cos(v.th+k*.6)>-.1)foot(k,1);
  for(const k of s>0?[-1,1]:[1,-1]){const x=k*8*Math.max(.42,z)+s*4.6,y=by-9.4-(k*s<0?.6:0);mfBall(x,y,5,4.7,G,1.05);if(v.bk)continue;const d=s*1.4,sh=!v.al&&(v.t+v.ph*7)%3.7<.13;if(sh){haL([[x-2.8,y],[x,y+1.6,x+2.8,y]],G[5],1.2);continue;}
    mfDot(x+d*.6,y+.3,3.5,3.4,'#14281f');mfDot(x+d*.6,y+.3,2.9,2.8,v.al?'#ff7a3a':'#ffd23f');mfDot(x+d,y+.5,2.1,1.2,'#14281f');mfDot(x+d-1,y-.9,.9,.8,'#fff');haL([[x-3.4,y-(v.al?2.2-k*1.1:1.6)],[x,y-3,x+3.4,y-(v.al?2.2+k*1.1:1.6)]],G[5],v.al?1.8:1.2);}
  if(!v.bk){const q=mfAt(v,0,.04,12,7,0,by),w=8*Math.max(.5,v.cs);haL([[q[0]-w,q[1]-.4],[q[0],q[1]+(v.al?1.2:4),q[0]+w,q[1]-.4]],G[5],1.3);mfDot(q[0]-1.2+s,q[1]-3.4,.7,.55,G[5]);mfDot(q[0]+1.2+s,q[1]-3.4,.7,.55,G[5]);}};
MF.rig.add('gravehound');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{bonearcher:[25,46,7],gravehound:[27,46,8],emberimp:[22,46,7],ashgolem:[30,51,10],vineviper:[21,39,9],howlerape:[27,43,9],bloomtrap:[21,46,11],jadetoad:[21,39,10]}); // measured
