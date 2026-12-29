"use strict";
/* ================= the monsters of Frostpeak Pass and the Crystal Steppe drawn anew (owner request) =========
   Rime Stalker, Frost Wisp, Snowhulk, Ice Imp, Glacier Beetle; Shardling, Prism Moth, Geode Tortoise, Glassfang Lynx,
   with the helpers of js/mobnew.js to js/mobnew13.js. Few strokes, one path per part. Looks only. */

// Rime Stalker: a pale blue wolf, a thick white ruff, icicles along its back and frost on the tail
MFN.rimestalker=v=>{const C=mfR('#9cc0e0'),D=mfR('#6a8ebc'),M=mfR('#f6faff'),I=mfR('#c8f2ff');mfHound(v,{C,D,M,iris:'#38c8f0',paw:M,
  ear:k=>{mfShape([[-3.2,1.6],[-3,-4.6,-.8,-9],[2.4,-6.4,3,1.6]],C,[-3,-8,3,1],1);if(!v.bk){haPath([[-1.7,.8],[-1.5,-3,-.6,-5.8],[1.4,-3.4,1.6,.8]]);ctx.fillStyle=D[3];ctx.fill();}},
  tail:(x,y,s,z,w)=>{const X=x-s*9+w*2*z,Y=y-5+w*(1-z);mfShape([[x+s*2,y+3],[x-s*5,y+5.6,X-3,Y+3],[X-4.4,Y-3,X-s*2,Y-6.4],[X+4.6,Y-3,X+3,Y+1.6],[x-s*2,y-1,x+s*2,y-1.6]],C,[X,Y-4,x,y+3],1);haPath([[X-3.6,Y],[X-3.8,Y-3.6,X-s*2,Y-6],[X+3.8,Y-3.6,X+3.4,Y-.4],[X+1.2,Y+1.6],[X,Y-.6],[X-1.6,Y+1.8]]);ctx.fillStyle=M[1];ctx.fill();},
  back:(bx,by,RX,s,z)=>mfGems([-.62,-.24,.16,.52].map((u,i)=>[bx+u*RX,by-5.2+Math.abs(u)*2.2,-1.57+u*.4-s*.3,i%3?7:5.4,2]),I,.9),
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],10.6],[C[2],8.6]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);const X=x+s*2;mfShape([[X-7,y-3],[X-8.4,y+2,X-5,y+4.6],[X-3,y+3.4],[X-1.6,y+7],[X+1,y+4.4],[X+3.6,y+6.4],[X+5,y+3.4],[X+8,y+2,X+7,y-3]],M,[X-5,y-3,X+5,y+6],.95);},
  mark:(x,y,s,z)=>{const u=s*2.6;mfGems([[x+u,y-1.6,-1.57,5,1.7]],I,.7);}});};

// Frost Wisp: a drop of cold air with a snowflake on its chest, three ice chips circling it
MFN.frostwisp=v=>{const C=mfR('#a8e2fa'),I=mfR('#d8f6ff'),s=v.sn,z=Math.abs(v.cs),fy=-20+Math.sin(v.t*2.618+v.ph)*2,sw=Math.sin(v.t*2.618+v.ph)*1.3,l=-s*(v.go?4:1.4);mfShadow(9.5);
  {const q=ctx.createRadialGradient(0,fy,6,0,fy,22);q.addColorStop(0,v.al?'rgba(150,170,255,.5)':'rgba(200,245,255,.5)');q.addColorStop(1,'rgba(190,240,255,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,fy,22,0,7);ctx.fill();}
  const ring=b=>{const L=[];for(let i=0;i<3;i++){const a=v.t*1.309*(v.al?2:1)+i*2.094,x=Math.cos(a),y=Math.sin(a);if((y<0)===b)L.push([x*15.6,fy+4+y*4.6+3.4,-1.57+x*.3,7,2.1]);}if(L.length)mfGems(L,I,.9);};ring(true);
  mfShape([[-10.8,fy+1],[-10.8,fy-7,-4,fy-12],[-1,fy-15,sw+l,fy-21],[1.4,fy-15,4,fy-12],[10.8,fy-7,10.8,fy+1],[10.6,fy+10.6,0,fy+10.8],[-10.6,fy+10.6,-10.8,fy+1]],C,[-7,fy-12,8,fy+9],1.1,[[0,0],[.4,1],[.74,2],[1,3]]);mfGlint(-5.6,fy-6,2,3.6,.5,.85);
  if(!v.bk){const q=mfAt(v,0,-.6,8.8,8,0,fy+.4),c=Math.max(.5,v.cs);ctx.beginPath();for(let i=0;i<3;i++){const a=i*1.047+.52,x=Math.cos(a)*3.2*c,y=Math.sin(a)*3;ctx.moveTo(q[0]-x,q[1]+1.6-y);ctx.lineTo(q[0]+x,q[1]+1.6+y);}ctx.lineCap='round';ctx.strokeStyle='#ffffff';ctx.lineWidth=1.3;ctx.stroke();mfCheeks(v,0,fy-1,10.4,8,'rgba(255,150,190,.5)',.92,-.2);mfEyes(v,0,fy-1.6,10.4,8,{iris:'#3a86e0',w:2.3,h:3.1});mfMouth(v,0,fy-1,10.4,8,-.3);}
  ring(false);};

// Snowhulk: a big snowman in a striped bobble hat and a red scarf, twig arms, carrot nose
MFN.snowhulk=v=>{const W=mfR('#eef5fc'),H=mfR('#4f86d8'),R=mfR('#e8484e'),T=mfR('#8a5a3c'),O=mfR('#ff9a3a'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,sq=v.go?Math.abs(st)*.035:v.br*.012,hx=s*2.4,hy=-34.4;ctx.scale(.88*(1-sq*.4),.88*(1+sq));mfShadow(17,6.6);ctx.rotate(st*.05);
  const arm=k=>{const a=v.th+k*1.4,x=Math.sin(a),y=-22+Math.cos(a)*1.4,d=x<0?-1:1,L=9+Math.abs(x)*3,up=(v.al?-8:-2.6)+(v.go?st*k*2:v.br*.8),X=x*12+d*L*.6,Y=y+up;for(const [c,w] of [[T[5],3.8],[T[2],2.3]]){ctx.beginPath();ctx.moveTo(x*9.4,y);ctx.lineTo(X,Y);ctx.moveTo(X-d*2.6,Y+1.4-up*.1);ctx.lineTo(X+d*.6,Y-4);ctx.moveTo(X-d*1,Y);ctx.lineTo(X+d*3.2,Y+1.4);ctx.lineCap='round';ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}},
    body=()=>{mfBall(0,-10.4,14.8,11.2,W,1.15);mfBall(s*.8,-23.6,10.6,8.8,W,1.1);haL([[-7,-17.2],[s*.8,-14.6,7.4,-17.2]],W[3],1.4);if(v.bk)return;const c=Math.max(.5,v.cs);for(const [y,r] of [[-22,10],[-17,10],[-10,14]]){const x=Math.sin(v.th)*r*.86;mfDot(x,y+v.cs*1.6,1.7*c+.2,1.6,'#3a3448');mfDot(x-.4,y+v.cs*1.6-.5,.5,.4,'#8a84a0');}},
    scarf=()=>{haL([[hx-7.4,-28.2],[hx-s,-25.6,hx+7.4,-28.2]],R[5],6);haL([[hx-7.2,-28.4],[hx-s,-25.8,hx+7.2,-28.4]],R[2],4.2);const q=mfAt(v,.8,0,7.4,2,hx,-27),w=Math.sin(v.t*2.618+v.ph)*.8-(v.go?s*2:0);if(!v.bk){mfShape([[q[0]-2.4,q[1]],[q[0]+2.4,q[1]],[q[0]+3+w,q[1]+9],[q[0]-2.4+w,q[1]+9.6]],R,[q[0]-2,q[1],q[0]+2,q[1]+9],1);haL([[q[0]-2.2+w*.7,q[1]+6.6],[q[0]+2.6+w*.7,q[1]+6.2]],'#fff2e4',1.5);}},
    head=()=>{mfBall(hx,hy,9.4,8.2,W,1.1);if(!v.bk){mfCheeks(v,hx,hy+1.4,9,7,'rgba(255,140,150,.5)',.9,-.2);mfEyes(v,hx,hy+.6,9,7,{az:.5,el:.06,w:2,h:2.6,iris:'#3a7ae0',brow:1});const q=mfAt(v,0,-.18,9,7.4,hx,hy+.8),n=s*6.4,c=Math.max(.5,v.cs);mfMouth(v,hx,hy+1.6,9,7.2,-.62,'#3a3448');{const X=q[0],Y=q[1]-.4,tx=X+n,ty=Y+1.6+c*1.8,d=Math.hypot(tx-X,ty-Y),px=-(ty-Y)/d*2.1,py=(tx-X)/d*2.1;mfShape([[X+px,Y+py],[X-(tx-X)/d*2.2,Y-(ty-Y)/d*2.2,X-px,Y-py],[tx,ty]],O,[X-2,Y-2,X+2,Y+3],.95);}}
      const y=hy-3.4,tx=hx-s*3.4+st;mfShape([[hx-8.6,y],[hx-8.6,y-7.4,tx-2.6,y-11.4],[tx,y-12.6,tx+2.6,y-11.4],[hx+8.6,y-7.4,hx+8.6,y],[hx,y+2,hx-8.6,y]],H,[hx-6,y-10,hx+6,y],1.1);haL([[hx-7.4,y-5.8],[hx,y-4,hx+7.4,y-5.8]],'#f4f8ff',2.4);haL([[hx-8.8,y],[hx,y+2,hx+8.8,y]],W[5],5.4);haL([[hx-8.6,y-.1],[hx,y+1.9,hx+8.6,y-.1]],W[1],3.6);mfBall(tx,y-13,3.2,3,W,1);},
    K=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.4)-Math.cos(v.th+b*1.4));
  if(v.bk){for(const k of K)if(Math.cos(v.th+k*1.4)<0)arm(k);head();body();scarf();head();for(const k of K)if(Math.cos(v.th+k*1.4)>=0)arm(k);}else{arm(K[0]);body();scarf();head();arm(K[1]);}};

// Ice Imp: a cheeky blue imp, clear ice horns and wings of thin ice
MFN.iceimp=v=>{const C=mfR('#5aa0e4'),B=mfR('#d8f2ff'),I=mfR('#c4f0ff'),D=mfR('#3a6ab4'),s=v.sn,z=Math.abs(v.cs),fl=Math.sin(v.t*(v.go?15.7:7.854)+v.ph),bob=v.go?Math.abs(Math.sin(v.w))*2:v.br*.9,by=-15.6-bob,hx=s*2.4,hy=by-10.6+v.cs*.6;mfShadow(9.5);
  const wing=k=>{const r=z*k,x=-s*3+r*4,u=r*13.5-s*(1-z)*(9.4+k*1.6),up=-11-fl*3;if(Math.abs(u)<1)return;const g=ctx.globalAlpha;ctx.globalAlpha=g*.92;mfShape([[x,by-3],[x+u*.5,by+up*.8-2],[x+u,by+up-4],[x+u*.94,by+up*.5],[x+u*1.2,by-1+fl],[x+u*.8,by-1.8],[x+u*.7,by+3],[x+u*.4,by+.6],[x,by+1]],I,[x,by+up,x,by+3],1.05);ctx.globalAlpha=g;ctx.beginPath();for(const [a,b] of [[1,up-3.4],[1.12,-1.4+fl],[.68,2]]){ctx.moveTo(x+u*.12,by-2);ctx.lineTo(x+u*a*.86,by+b*.86);}ctx.strokeStyle=I[3];ctx.lineWidth=.9;ctx.stroke();},
    tail=()=>{const w=Math.sin(v.t*2.618+v.ph)*1.6,X=-s*12+w*z+z*7*v.f,T=by+1+w*.4;for(const [c,l] of [[C[5],3.4],[C[2],2]])haL([[-s*3,by+5],[-s*8+z*5*v.f,by+10,X,T]],c,l);mfGems([[X,T+1.6,-1.57,6.4,2.4]],I,.9);},
    legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.4,x=Math.sin(a)*3.8,y=-3.4-bob*.8+Math.cos(a)*.8,q=v.go?Math.sin(v.w+k*1.57)*1.6*s:0;for(const [c,l] of [[C[5],4.4],[C[3],2.9]])haL([[x,by+5],[x+q,y]],c,l);mfBall(x+q+s*1.2,y+.6,2.9,1.8,D,.9);}},
    body=()=>{mfBall(0,by+1,6.6,7,C,1.05);if(!v.bk){const q=mfAt(v,0,-.1,4,4,0,by+2),c=Math.max(.5,v.cs);mfDot(q[0],q[1],4.2*c,4.8,B[2]);}},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),up=v.al?-6:v.go?Math.sin(v.w+k)*1.4:2.4,X=x*9.4+s*2.6,Y0=by+up+Math.cos(a)*1.2;for(const [c,l] of [[C[5],4],[C[2],2.6]])haL([[x*5.4,by-2.4],[x*9,by+1,X,Y0]],c,l);mfBall(X,Y0,2.3,2.1,D,.85);},
    head=()=>{for(const k of [-1,1]){const x=hx+k*5.4*Math.max(.45,z)-s*2;mfLeaf(x+k*1.4,hy+.6,k>0?-.42:Math.PI+.42,8*Math.max(.6,z),2.5,C,1);}mfGems([-1,1].map(k=>[hx+k*4.8*Math.max(.45,z)-s*2,hy-4,-1.57+k*.36*z-s*.3,9.6,2.1]),I,1);
      mfBall(hx,hy,8.6,7.8,C,1.1);mfSpikes([-.5,0,.5].map(d=>[hx-s*1.6+d*4*Math.max(.5,z),hy-6.4,-1.57+d*.6-s*.4,3.8,1.6]),D,.8);if(v.bk)return;mfGlint(hx-3.6,hy-4.2,2,1.1,-.5,.5);mfCheeks(v,hx,hy+.4,8,6.6,'rgba(255,190,220,.6)',.92,-.3);mfEyes(v,hx,hy+.2,8.2,6.8,{az:.5,el:.02,w:2.2,h:2.8,iris:'#ffe04a',brow:1});
      const q=mfAt(v,0,-.62,8,6.8,hx,hy+.4),c=Math.max(.6,v.cs);if(v.al)mfMouth(v,hx,hy+.4,8,6.8,-.6,'#1c2a54',1);else haL([[q[0]-2.8*c,q[1]-.6],[q[0],q[1]+1.6,q[0]+2.8*c,q[1]-.6]],C[5],1.1);mfSpikes([-1,1].map(k=>[q[0]+k*1.8*c,q[1]-.1,1.57,2.1,.8]),mfR('#ffffff'),.45);},
    K=v.f>0?[-1,1]:[1,-1],A=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  if(v.bk){head();legs();arm(A[0]);body();arm(A[1]);tail();wing(-1);wing(1);}else{tail();wing(K[0]);wing(K[1]);legs();arm(A[0]);body();head();arm(A[1]);}};

// Glacier Beetle: a dark blue beetle carrying a shell of packed ice, tall icicles on top
MFN.glacierbeetle=v=>mfBug(v,{S:mfR('#b4def4'),H:mfR('#5a7eb0'),L:mfR('#3c5480'),rx:14,ry:12.4,legW:2.5,eye:'#ffd23a',
  deco(v,at,S){const I=mfR('#e2f8ff'),L=[[2.6,.72,8.4],[-2.6,.72,8.4],[3.14,.42,6.4],[1.4,.62,8],[-1.4,.62,8],[2,1.2,11],[-1.4,1.25,10.4],[.3,.95,8]].map(([a,e,h])=>[...at(a,e),h,Math.sin(v.th+a)]).filter(q=>q[2]>.02).sort((a,b)=>a[1]-b[1]);if(L.length)mfGems(L.map(q=>[q[0],q[1]+2,-1.57+q[4]*.4,q[3],2.3]),I,.95);
    for(const a of [-1.9,-.9,.9,1.9,3.1]){const q=at(a,.16);if(q[2]>.15)mfDot(q[0],q[1],1.7*q[2]+.4,1.1,'#ffffff');}},
  head(v,x,y){if(v.bk)return;const N=mfR('#d8f4ff');mfGems([-1,1].filter(k=>Math.cos(v.th+k*.7)>-.1).map(k=>{const q=mfAt(v,k*.7,.45,7,6.2,x,y);return [q[0],q[1]+1,-1.57+k*.5*v.cs+v.sn*.5,5.6,1.7];}),N,.8);}});

// Shardling: a small amethyst fellow, cut stone body, a crown of crystals and loose stones for hands
MFN.shardling=v=>{const C=mfR('#8468c4'),K=mfR('#d0a4ff'),D=mfR('#5c4694'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-14-(v.go?Math.abs(st)*1.6:-v.br*.4);mfShadow(11.5);
  const crown=b=>{const L=[[3.14,-.2,13],[1.9,.3,11],[-1.9,.3,11],[0,0,14.5],[.9,.5,9],[-.9,.5,9]].filter(([a])=>(Math.cos(v.th+a)<0)===b).map(([a,,h])=>[Math.sin(v.th+a)*6,by-8.6+Math.cos(v.th+a)*1.6,-1.57+Math.sin(v.th+a)*.55,h,2.4]);if(L.length)mfGems(L,K,1);},
    feet=()=>{for(const k of [-1,1]){const a=v.th+k*1.4,l=v.go?Math.max(0,k*st)*2.6:0,x=Math.sin(a)*5+s*k*st*2,y=-2.6+Math.cos(a)-l;mfShape([[x-3.6,y+2],[x-3.2,y-1.6],[x,y-2.8],[x+3.4,y-1.4],[x+3.8,y+2]],D,[x-3,y-2,x+3,y+2],1);}},
    hand=k=>{const a=v.th+k*1.4,x=Math.sin(a)*13.4+s*1.6,y=by+3.4+Math.cos(a)*1.6-(v.al?4.6:0)+Math.sin(v.t*2.618+k)*.9;mfShape([[x-3.4,y+.6],[x-2,y-3],[x+2,y-3.4],[x+3.6,y],[x+1.4,y+3.4],[x-1.8,y+3.2]],C,[x-3,y-3,x+3,y+3],1);haL([[x-1.6,y-1.6],[x+1.4,y-1.9]],C[1],1);},
    body=()=>{mfShape([[-10.4,by-2],[-7.6,by-9],[0,by-11],[7.8,by-8.6],[10.6,by-1],[8.4,by+7],[0,by+10],[-8.4,by+7]],C,[-7,by-9,8,by+8],1.1);haPath([[-7.6,by-9],[0,by-11],[7.8,by-8.6],[2.6,by-6],[-3.4,by-6.2]]);ctx.fillStyle=C[1];ctx.fill();haPath([[10.6,by-1],[8.4,by+7],[4.6,by+4.4],[6.4,by-2]]);ctx.fillStyle=C[3];ctx.fill();
      if(v.bk){ctx.beginPath();ctx.moveTo(-3.4,by-6);ctx.lineTo(-1,by+1);ctx.lineTo(-4,by+7);ctx.moveTo(-1,by+1);ctx.lineTo(5,by+3);ctx.strokeStyle=C[4];ctx.lineWidth=1.1;ctx.stroke();return;}mfCheeks(v,0,by+.6,9.6,7.4,'rgba(255,160,220,.55)',.9,-.24);mfEyes(v,0,by,9.6,7.4,{iris:'#c070ff',w:2.4,h:3.1});mfMouth(v,0,by+.6,9.6,7.4,-.42);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.4)-Math.cos(v.th+b*1.4));feet();crown(!v.bk);if(v.bk)crown(true);hand(N[0]);body();if(!v.bk)crown(false);hand(N[1]);if(v.bk)crown(false);};

// Prism Moth: a white moth, each wing a sweep of pink, gold and mint
MFN.prismmoth=v=>{const B=mfR('#fbf4ff'),W=mfR('#c8b0f4'),U=mfR('#8ee0d0'),s=v.sn,z=Math.abs(v.cs),fy=-27+Math.sin(v.t*2.618+v.ph)*2.4,bt=Math.sin(v.t*(v.al?13.09:7.854)+v.ph),o=.72+.28*bt,bx=-s*1.5;mfShadow(14,4.8);ctx.scale(1.16,1.16);
  const pr=MF.white?'#fff':ctx.createLinearGradient(3,-14,18,4);if(!MF.white){pr.addColorStop(0,'#ff9ad8');pr.addColorStop(.38,'#ffd88a');pr.addColorStop(.7,'#9af0c0');pr.addColorStop(1,'#8ac8ff');}
  const wing=k=>{const far=v.f*k<0,w=Math.max(.5,z)*o;ctx.save();ctx.translate(bx+k*2.4*z-s*1.6,fy-2);ctx.scale(k*w,1);ctx.rotate(-.1-bt*.16+(z<.6&&far?-.35:0));
      mfShape([[0,2],[8,1,13.6,8],[15,13,11.4,17.4],[9,14.6,7.4,15],[5,12.6,3.4,10],[1.4,7,0,2]],U,[2,2,10,14],1,[[0,0],[.5,1],[1,2]]);
      const P=[[0,1],[2,-9,11,-15],[18,-18.6,23,-14.4],[21.4,-9,22,-4.6],[18,0,16.4,4.4],[8,5.4,0,1]];mfShape(P,W,[2,-12,18,5],1.05);haPath([[2,0],[4,-7.6,11.6,-12.8],[17,-15.8,20.4,-13],[19,-8.6,19.4,-4.8],[16.2,-1,14.8,2.6],[8,3.2,2,0]]);ctx.fillStyle=pr;ctx.fill();
      ctx.beginPath();for(const [x,y] of [[17,-13],[18.6,-5],[13.6,2]]){ctx.moveTo(2.4,-.4);ctx.lineTo(x,y);}ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=.9;ctx.stroke();mfDot(13.6,-7,2.9,2.8,W[5]);mfDot(13.6,-7,1.9,1.8,v.al?'#ff8a4a':'#fff');ctx.restore();},
    body=()=>{const q=mfAt(v,Math.PI,-.4,5.4+Math.abs(s)*3,8,bx,fy+3);mfShape([[bx-4.2,fy-1],[bx-5,fy+7,q[0]-1.8,q[1]+6],[q[0],q[1]+8.2,q[0]+1.8,q[1]+6],[bx+5,fy+7,bx+4.2,fy-1]],B,[bx-4,fy,bx+4,fy+10],1);mfArcs([[bx-s*2,fy+5,4,.4,2.7],[bx-s*3,fy+8.4,3.4,.4,2.7]],W[2],1.1);mfCloud(bx,fy-.4,3.8,2.4,6,3.1,B,1.9);},
    head=()=>{const hx=bx+s*4.4,hy=fy-6.4+v.cs*.8;for(const k of [-1,1]){const X=hx+k*(7.6*Math.max(.35,z))+s*4,Y=hy-11.4+Math.sin(v.t*2.618+k)*.8;haL([[hx+k*2.4,hy-4],[hx+k*3.6*z,hy-10,X,Y]],W[5],1.4);mfGems([[X-s*.4,Y+1.6,-1.57+k*.5*z+s*.4,5,1.8]],mfR(k>0?'#ff9ad8':'#8ac8ff'),.8);}
      mfBall(hx,hy,6.8,6.2,B,1);if(v.bk)return;mfCheeks(v,hx,hy,6.4,5.8,'rgba(250,150,200,.6)',.95,-.3);mfEyes(v,hx,hy,6.4,5.6,{az:.52,el:.06,w:2.2,h:2.9,iris:'#a05ae0'});mfMouth(v,hx,hy,6.2,6,-.5);};
  const N=v.f>0?[-1,1]:[1,-1];if(v.bk){head();body();wing(-1);wing(1);}else{wing(N[0]);if(z>.6)wing(N[1]);body();if(z<=.6)wing(N[1]);head();}
  if(!MF.white)for(let i=0;i<3;i++){const u=(v.t*.4167+i*.333)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot(bx-s*6+(i-1)*7+Math.sin(u*6+i)*1.6,fy+8+u*12,1.1,1.1,['#ff9ad8','#ffd88a','#9af0c0'][i]);ctx.globalAlpha=g;}};

// Geode Tortoise: a big mossy-green tortoise, its stone shell split open to show purple crystal
MFN.geodetortoise=v=>{const G=mfR('#93a86a'),R=mfR('#8a7468'),K=mfR('#b06cf0'),B=mfR('#e6dcae'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,W=16+Math.abs(s)*3,bx=-s*3,y0=-8.6-(v.go?Math.abs(st)*.8:-v.br*.25);ctx.scale(.9,.9);mfShadow(W+3,6.6,bx*.4);
  const legs=()=>mfFour(v,.75,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*W*.74,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph)*2.4*s:0,l=v.go?Math.max(0,Math.cos(ph))*2:0,y=-1.8+c*3.2-l;for(const [k,w] of [[G[5],8],[c<-.2?G[3]:G[2],6.2]])haL([[x,y0+2],[x+q,y-.8]],k,w);ctx.beginPath();for(const d of [-1.8,0,1.8]){ctx.moveTo(x+q+d+1,y+1.6);ctx.arc(x+q+d+s*.6,y+1.6,.95,0,7);}ctx.fillStyle=B[1];ctx.fill();}),
    tail=()=>{const q=mfAt(v,Math.PI,0,W,5,bx,y0+2);mfShape([[q[0]-2.2,q[1]-1],[q[0]-s*6,q[1]+3.6],[q[0]+2.2,q[1]+2]],G,[q[0]-2,q[1]-2,q[0]+2,q[1]+3],.95);},
    shell=()=>{mfShape([[bx-W,y0+3],[bx-W*1.02,y0-9,bx-W*.5,y0-14.6],[bx,y0-18.4,bx+W*.5,y0-14.6],[bx+W*1.02,y0-9,bx+W,y0+3],[bx+W*.8,y0+6,bx,y0+6.2],[bx-W*.8,y0+6,bx-W,y0+3]],R,[bx-W*.6,y0-14,bx+W*.6,y0+4],1.15);haL([[bx-W+1,y0+1.4],[bx,y0+4.4,bx+W-1,y0+1.4]],B[3],3);
      ctx.beginPath();for(const u of [-.62,-.2,.24,.64]){ctx.moveTo(bx+u*W*.9,y0-8.4+Math.abs(u)*3);ctx.lineTo(bx+u*W*1.16,y0+2);}ctx.strokeStyle=R[4];ctx.lineWidth=1.2;ctx.stroke();mfGlint(bx-W*.52,y0-9,2.8,1.4,-.7,.35);
      const q=mfAt(v,v.bk?3.14:.2,1.1,W*.5,14.6,bx,y0),X=(q[0]+bx)/2,Y=y0-11.4,P=[[X-W*.52,Y+.6],[X-W*.4,Y-3],[X-W*.14,Y-4.6],[X+W*.2,Y-4.4],[X+W*.46,Y-2.4],[X+W*.5,Y+1.4],[X+W*.28,Y+3],[X+W*.1,Y+4.8],[X-W*.12,Y+3],[X-W*.34,Y+4]];haPath(P);ctx.fillStyle=B[1];ctx.fill();ctx.strokeStyle=R[5];ctx.lineWidth=2;ctx.stroke();haPath(P.map(([a,b])=>[X+(a-X)*.82,Y+(b-Y)*.8]));ctx.fillStyle=K[4];ctx.fill();
      mfGems([[X-W*.28,Y+2,-1.9,6.4,2],[X+W*.3,Y+1.6,-1.2,6.6,2],[X-W*.08,Y+2.8,-1.68,9.4,2.4],[X+W*.12,Y+2.6,-1.42,8.2,2.2]],K,.9);},
    head=()=>{const hx=bx+s*(W+4.4),hy=y0-3.6+v.cs*5+(v.al?-1:0);haL([[bx+s*W*.7,y0+1],[hx-s*2,hy+2]],G[5],8.4);haL([[bx+s*W*.7,y0+1],[hx-s*2,hy+2]],G[3],6.4);mfBall(hx,hy,7.8,7,G,1.1);mfGlint(hx-3.2,hy-4,2,1.1,-.5,.45);if(v.bk)return;const q=mfAt(v,0,-.45,7.2,6.4,hx,hy);mfDot(q[0]*1,q[1]+.6,4.6*Math.max(.55,v.cs),2.3,B[2]);mfCheeks(v,hx,hy,7.4,6,'rgba(255,150,130,.5)',.95,-.2);mfEyes(v,hx,hy-.4,7.4,6.2,{az:.58,el:.1,w:2.1,h:2.6,iris:'#9a5ae8'});mfMouth(v,hx,hy+.2,7.2,6.4,-.46);};
  if(v.bk){head();legs();shell();tail();}else{tail();legs();shell();head();}};

// Glassfang Lynx: a pale ice-blue lynx, black-tipped ears, long cheek tufts and two fangs of glass
MFN.glasslynx=v=>{const C=mfR('#b4dcf0'),D=mfR('#7ea8cc'),M=mfR('#fafdff'),I=mfR('#c8f6ff'),N='#33405c';mfHound(v,{C,D,M,iris:'#38d8c0',paw:M,
  ear:k=>{mfShape([[-3.4,1.6],[-2.8,-4,-.8,-7.6],[2.4,-4.4,3.2,1.6]],C,[-3,-7,3,1],1);haL([[-.9,-7],[-1.2,-9.4,-.5,-11]],N,1.8);if(!v.bk){haPath([[-1.8,.8],[-1.4,-2.8,-.6,-4.8],[1.4,-2.8,1.8,.8]]);ctx.fillStyle='#f0a8bc';ctx.fill();}},
  tail:(x,y,s,z,w)=>{const X=x-s*4.4+w*z,Y=y-3.4;for(const [c,l] of [[C[5],7],[C[2],5.2]])haL([[x+s*2,y+1.4],[X,Y]],c,l);mfDot(X-s*.6,Y-.6,2.5,2.3,N);},
  back:(bx,by,RX,s,z)=>{ctx.beginPath();for(const [u,y] of [[-.55,-2],[-.2,-4],[.2,-3],[.5,-1],[-.34,1.4],[.06,.6]]){ctx.moveTo(bx+u*RX+1.7,by+y);ctx.ellipse(bx+u*RX,by+y,1.7,1.1,.3,0,7);}ctx.fillStyle=D[2];ctx.fill();mfGems([-.4,0,.38].map((u,i)=>[bx+u*RX,by-5.6+Math.abs(u)*2,-1.57+u*.4-s*.3,i===1?6.6:5,1.9]),I,.85);},
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],10],[C[2],8]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);if(!v.bk)mfBall(x+s*3,y+2,4.4*(.6+z*.4),3.6,M,.8);const X=x+s*7.4,q=Math.max(.45,z);for(const k of [-1,1])mfShape([[X+k*5*q-s*3,y-9.4],[X+k*12*q-s*4,y-3.6],[X+k*8.6*q-s*3,y-3],[X+k*9*q-s*3.4,y+1.4],[X+k*3*q-s*3,y-1.6]],M,[X-6,y-8,X+6,y],.9);},
  mark:(x,y,s,z)=>{const u=s*2.6;ctx.beginPath();for(const d of [-2,0,2]){ctx.moveTo(x+u+d*Math.max(.5,z),y-6.6+Math.abs(d)*.3);ctx.lineTo(x+u+d*.8*Math.max(.5,z),y-4);}ctx.lineCap='round';ctx.strokeStyle=D[3];ctx.lineWidth=1.2;ctx.stroke();}});
  if(!v.bk){const s=v.sn,RX=8.8+Math.abs(s)*4.8,run=v.go?Math.sin(v.w):0,by=-16.4-(v.go?Math.abs(run)*1.5:-v.br*.3),hx=-s*4.4+s*(RX+1.8),hy=by-8+v.cs*1.8+(v.al?2.4:run*.6),q=mfAt(v,0,-.4,9.4,7.4,hx,hy),c=Math.max(.7,v.cs);mfSpikes([-1,1].map(k=>[q[0]+k*2.3*c,q[1]+1.9,1.57,4.4,1.05]),I,.6);}};
for(const id of ['rimestalker','glasslynx'])MF.rig.add(id);
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{rimestalker:[26,43,7],frostwisp:[21,45,5],snowhulk:[24,50,8],iceimp:[23,44,5],glacierbeetle:[24,30,7],shardling:[19,43,5],prismmoth:[27,62,6],geodetortoise:[24,27,8],glasslynx:[22,46,7]}); // measured
