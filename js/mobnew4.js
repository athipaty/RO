"use strict";
/* ================= the monsters of Mistfall Vale and Reedwater Marsh drawn anew (owner request) =================
   Mistwisp, Reedfrog, Vale Stag, Lantern Moth; Reedling, Marsh Leech, Fire Newt and Bog Mussel, with the helpers and the frame
   of js/mobnew.js and the tufts of js/mobnew3.js (read those first). Few strokes, one path per part. Looks only. */

// a long body: rounds [u along it (+ is the nose), height, radius] in one outline and one fill, turned with the heading
function mfLong(v,pts,R,lw=1.05){const P=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[i+1];for(let k=0;k<(b?3:1);k++){const t=k/3,q=b?[0,1,2].map(j=>a[j]+(b[j]-a[j])*t):a;P.push([v.sn*q[0],-q[1]+v.cs*q[0]*.36,q[2]]);}}
  let t=0,b=-99;ctx.beginPath();for(const [x,y,r] of P){t=Math.min(t,y-r);b=Math.max(b,y+r);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,7);}ctx.strokeStyle=R[5];ctx.lineWidth=lw*2;ctx.stroke();const g=ctx.createLinearGradient(-3,t,3,b);g.addColorStop(0,R[1]);g.addColorStop(.4,R[2]);g.addColorStop(1,R[3]);ctx.fillStyle=g;ctx.fill();return P;}
// a small flame standing at x, y
function mfFlame(x,y,r,t,lean=0){const w=Math.sin(t*7.854)*r*.18+lean,f=(k,c)=>{ctx.beginPath();ctx.moveTo(x-r*k,y);ctx.bezierCurveTo(x-r*1.1*k,y-r*1.1*k,x+w*.4-r*.2*k,y-r*1.2*k,x+w,y-r*2.5*k);ctx.bezierCurveTo(x+w*.4+r*.6*k,y-r*1.5*k,x+r*1.2*k,y-r*.8*k,x+r*k,y);ctx.quadraticCurveTo(x,y+r*.7*k,x-r*k,y);ctx.fillStyle=MF.white?'#ffffff':c;if(k===1){ctx.strokeStyle='#7a2410';ctx.lineWidth=1.6;ctx.stroke();}ctx.fill();};f(1,'#ff7a24');f(.6,'#ffd84a');}

/* ---- Mistwisp: a drowsy little cloud ---- */
MFN.mistwisp=v=>{const W=mfR('#e2f0fb'),T=mfR('#8fb8dc'),s=v.sn,fy=-23+Math.sin(v.t*2.618+v.ph)*1.8,lean=v.go?-s*4:0;ctx.scale(1.12,1.12);mfShadow(9.5);
  // one tail of mist that thins and curls
  {const w=Math.sin(v.t*2.618+v.ph)*1.6+lean;mfShape([[-6.4,fy+5],[-6,fy+11,-1+w*.5,fy+13],[2+w,fy+15.4,1+w,fy+18],[-.6+w,fy+20.4,-3+w,fy+18.6],[-3.4+w,fy+22.4,1.6+w,fy+21.6],[7+w,fy+19.4,5.4+w,fy+14],[4.6+w*.5,fy+11,7,fy+5]],W,[-5,fy+5,6,fy+20],1,[[0,2],[.5,1],[1,2]]);}
  mfCloud(0,fy,9.4,5.2,9,5.2,W,2,.3);mfArcs([[-7,fy-4.4,3.6,3.4,5.4],[1,fy-7.4,3.8,3.6,5.6]],'#ffffff',1.5);mfArcs([[-7.4,fy+4,3.2,.6,2.4],[6.4,fy+4.4,3.2,.6,2.4]],W[3],1.1);
  mfCheeks(v,0,fy,9.4,7.6,'rgba(250,150,170,.5)');
  if(v.al||v.bk){mfEyes(v,0,fy,9.4,7.6,{iris:'#3f7ac8'});}else for(const k of [-1,1]){const q=mfAt(v,k*.46,.05,9.4,7.6,0,fy),z=Math.cos(v.th+k*.46);if(z>.1)haL([[q[0]-2.6*Math.min(1,z+.3),q[1]],[q[0],q[1]+2.4,q[0]+2.6*Math.min(1,z+.3),q[1]]],'#3a4a6c',1.6);}
  mfMouth(v,0,fy,9.2,7.8,-.36);
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha,x=i?8:-9,y=fy+7+u*13;ctx.globalAlpha=g*(1-u*.7);mfShape([[x,y-3],[x+2.2,y+.4,x,y+1.4],[x-2.2,y+.4,x,y-3]],T,[x-1,y-2,x+1,y+1],.8);ctx.globalAlpha=g;}};

/* ---- Reedfrog: a round tree frog with orange toes ---- */
MFN.reedfrog=v=>{const G=mfR('#63b84c'),B=mfR('#f4f0c4'),O=mfR('#ff9a4a'),s=v.sn,z=Math.abs(v.cs),air=v.go?Math.max(0,Math.sin(v.w)):0,sq=v.go?(.35-air)*.12:v.br*.02;mfShadow(13-air*3);ctx.translate(0,-air*9);ctx.scale(1+sq,1-sq);
  const foot=(k,f)=>{const a=v.th+k*(f?.62:1.7),x=Math.sin(a)*(f?8.4:11),y=-1.4+Math.cos(a)*(f?2.6:1.8)+air*2;for(const d of [-1,0,1])mfDot(x+d*2.3+s*.8,y+1-Math.abs(d)*.5,1.9,1.5,O[5]);mfBall(x,y-.6,3.2,2,G,.9);for(const d of [-1,0,1])mfDot(x+d*2.3+s*.8,y+1-Math.abs(d)*.5,1.25,.95,O[2]);},
    thigh=k=>{const a=v.th+k*1.75;mfBall(Math.sin(a)*8.8-s*1.5,-5+Math.cos(a)*1.4,4.8,4.2,G,1);};
  for(const k of [-1,1])if(Math.cos(v.th+k*1.75)<0){foot(k,0);thigh(k);}
  mfShape([[-11.6,-7],[-12,-14.6,-6,-16.6],[0,-18.4,6,-16.6],[12,-14.6,11.6,-7],[11,-1.4,0,-1.4],[-11,-1.4,-11.6,-7]],G,[-8,-16,8,0],1.05);
  if(!v.bk){const q=mfAt(v,0,-.35,8,7,0,-8);mfDot(q[0]*.8,-5,7.6*Math.max(.5,v.cs),3.4,B[2]);
    if(!v.al){const p=Math.max(0,Math.sin(v.t*2.618+v.ph));if(p>.2)mfBall(q[0],-4.6,3.4*p*Math.max(.7,v.cs)+1,2.8*p+.6,B,.8);}}
  else haL([[-s*3,-17],[-s*5,-10,-s*4,-3]],G[1],1.6);
  for(const k of [-1,1])if(Math.cos(v.th+k*1.75)>=0){foot(k,0);thigh(k);}for(const k of [-1,1])if(Math.cos(v.th+k*.62)>-.1)foot(k,1);
  // the eyes stand on the head
  for(const k of s>0?[-1,1]:[1,-1]){const x=k*6.2*Math.max(.42,z)+s*3.4,y=-17.6-(k*s<0?.6:0);mfBall(x,y,4.6,4.4,G,1);if(v.bk)continue;const d=v.sn*1.3,sh=!v.al&&(v.t+v.ph*7)%3.7<.13;if(sh){haL([[x-2.6,y],[x,y+1.6,x+2.6,y]],G[5],1.2);continue;}
    mfDot(x+d*.6,y+.2,3.3,3.3,'#1c1420');mfDot(x+d*.6,y+.2,2.7,2.7,v.al?'#ff7a3a':'#ffd23f');mfDot(x+d,y+.4,1.3,2.1,'#1c1420');mfDot(x+d-1,y-1,.9,.8,'#fff');if(v.al)haL([[x+k*3.4,y-4],[x-k*2.6,y-2.2]],'#1c1420',1.8);}
  if(!v.bk){const q=mfAt(v,0,.06,10,6,0,-9.6),w=6*Math.max(.5,v.cs);haL([[q[0]-w,q[1]-.6],[q[0],q[1]+(v.al?1:3.4),q[0]+w,q[1]-.6]],G[5],1.2);mfCheeks(v,0,-10,10.6,6,'rgba(255,150,120,.6)',.86,0);}
  mfLeaf(-s*2,-18.4,-1.9+v.br*.06,8,2.2,mfR('#a8d860'));};

/* ---- Vale Stag: a young stag with mossy antlers ---- */
MFN.valestag=v=>{const C=mfR('#d49c62'),B=mfR('#fff0d6'),D=mfR('#8a5c3c'),A=mfR('#e6cfa0'),M=mfR('#7cc24e'),s=v.sn,z=Math.abs(v.cs),RX=8.6+Math.abs(s)*4,bx=-s*4.6,by=-19-(v.go?Math.abs(Math.sin(v.w))*1.8:-v.br*.3);mfShadow(RX+3.4,5,bx*.4);
  const legs=()=>mfFour(v,.55,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*RX*.7,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph):0,l=v.go?Math.max(0,Math.cos(ph))*3.4:0,X=x+q*4.6*s,y=-1+c*2.6-l,R=c<-.2?D:C;for(const [k,w] of [[C[5],4.9],[R[2],3.4]])haL([[x,by+4],[x+q*2.4*s-s*.8,by+10-l*.4],[X,y-2]],k,w);mfShape([[X-1.9,y-2.4],[X+1.9,y-2.4],[X+2.4,y+1],[X-2.4,y+1]],mfR('#5a4048'),[X-2,y-2,X+2,y+1],.8);}),
    body=()=>{if(v.bk){}mfBall(bx,by,RX,7.4,C,1.05);haPath([[bx-RX*.6,by+4],[bx,by+8.4,bx+RX*.6,by+4],[bx,by+6,bx-RX*.6,by+4]]);ctx.fillStyle=B[2];ctx.fill();for(const [a,e] of [[1.9,.6],[-1.9,.6],[2.6,.75],[-2.6,.75],[1.4,.8],[-1.4,.8]]){const q=mfAt(v,a,e,RX*.92,6.8,bx,by);if(q[2]>.1)mfDot(q[0],q[1],1.2,.95,B[1]);}
      const q=mfAt(v,Math.PI,.35,RX,7,bx,by),w=Math.sin(v.t*5.236)*.8;if(v.bk||z<.8)mfShape([[q[0]-2.6,q[1]+2.4],[q[0]-3.2-s*2,q[1]-3+w,q[0]-s*3,q[1]-4.4+w],[q[0]+3.2-s*2,q[1]-3+w,q[0]+2.6,q[1]+2.4],[q[0],q[1]+4.6,q[0]-2.6,q[1]+2.4]],B,[q[0]-2,q[1]-4,q[0]+2,q[1]+3],.9);},
    head=()=>{const hx=bx+s*(RX+2.6),hy=by-12.4+v.cs*1.6+(v.al?3:v.br*.3);
      for(const [k,w] of [[C[5],10.4],[C[2],8.4]])haL([[bx+s*(RX-4.4),by-1+v.cs*2],[hx-s*2.4,hy+2]],k,w);if(!v.bk)mfShape([[hx-5-s*2,hy+5],[hx-s*2,hy+7.4,hx+5-s*2,hy+5],[hx+4-s*3,hy+10.4],[hx+1-s*3,hy+9.8],[hx-1-s*3,hy+12.6],[hx-2.6-s*3,hy+9.8],[hx-5-s*2.4,hy+10]],B,[hx-4,hy+5,hx+4,hy+12],.9);
      // antlers: one path of branches
      ctx.beginPath();const tips=[];for(const k of [-1,1]){const q=Math.max(.34,z),X=hx+k*3*q-s*1.6,Y=hy-5.6,P=(a,b)=>[X+k*a*q-s*b*.24,Y-b];const L=[[[0,0],[5.4,5],[6,14]],[[4.4,6],[9,8],[10,11.6]],[[5.6,9.6],[3,12],[2.2,15]]];for(const [a,b,c] of L){ctx.moveTo(...P(...a));ctx.quadraticCurveTo(...P(...b),...P(...c));tips.push(P(...c));}}
      ctx.strokeStyle=A[5];ctx.lineWidth=3.5;ctx.stroke();ctx.strokeStyle=A[2];ctx.lineWidth=2.1;ctx.stroke();for(const i of [1,3])mfBall(tips[i][0],tips[i][1]+1.4,2,1.6,M,.8);
      for(const k of [-1,1])mfBall(hx+k*7*Math.max(.3,z)-s*3.2,hy-3.4,3.9,2,C,.9,-k*.45+(v.al?k*.5:0));
      mfShape([[hx-6.6,hy-1.4],[hx-6,hy-7.2,hx,hy-7.2],[hx+6,hy-7.2,hx+6.6,hy-1.4],[hx+6+s,hy+3.4,hx+2.8+s*3,hy+5.4],[hx+s*3,hy+6.8,hx-2.8+s*3,hy+5.4],[hx-6+s,hy+3.4,hx-6.6,hy-1.4]],C,[hx-5,hy-6,hx+5,hy+6],1);if(v.bk)return;
      const q=mfAt(v,0,-.5,7.4,6.4,hx,hy),c=Math.max(.65,v.cs);mfDot(q[0],q[1]+.8,3.4*c,2.4,B[2]);mfShape([[q[0]-1.7*c+s,q[1]-1.2],[q[0]+1.7*c+s,q[1]-1.2],[q[0]+s,q[1]+.9]],mfR('#4a3440'),[q[0]-1,q[1]-1,q[0]+1,q[1]+1],.7);haL([[q[0]-1.4,q[1]+2.2],[q[0],q[1]+(v.al?1.4:3),q[0]+1.4,q[1]+2.2]],C[5],.8);mfEyes(v,hx,hy-.8,6.6,6,{az:.66,el:.06,w:1.9,h:2.6,iris:'#6a4a22'});};
  legs();if(v.bk){head();body();}else{body();head();}};

/* ---- Lantern Moth: a plump moth whose belly is a lamp ---- */
MFN.lanternmoth=v=>{const W=mfR('#a8714e'),E=mfR('#ffb648'),F=mfR('#f0d4a4'),s=v.sn,z=Math.abs(v.cs),fy=-27+Math.sin(v.t*2.618+v.ph)*2,bt=Math.sin(v.t*(v.al?13.09:7.854)+v.ph),o=.74+.26*bt,bx=-s*2,ly=fy+6.4,pu=.5+.5*Math.sin(v.t*2.618+1);mfShadow(11,4);
  {const g=ctx.createRadialGradient(bx,ly,3,bx,ly,21);g.addColorStop(0,v.al?'rgba(255,150,60,.6)':'rgba(255,214,90,.55)');g.addColorStop(1,'rgba(255,200,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,ly,21,0,7);ctx.fill();}
  const wing=k=>{ctx.save();ctx.translate(bx+k*2*z,fy-2);ctx.scale(k*Math.max(.5,z)*o,1);ctx.rotate(-.05-bt*.14);
      mfShape([[0,1],[3,-9,12,-12],[19,-13.6,21,-8],[18.4,-6],[20.6,-2.4],[17,-.6],[17,4,12,6],[5,8,0,1]],W,[3,-11,16,6],1.05,[[0,0],[.35,1],[.7,2],[1,3]]);haL([[4,-4],[11,-8.6,17.6,-7.6]],E[1],1.5);mfDot(12.6,-2.6,3.3,3,W[5]);mfDot(12.6,-2.6,2.3,2.1,E[2]);mfDot(12.6,-2.6,1,1,'#fff6cc');ctx.restore();},
    lamp=()=>{mfBall(bx,ly,7.6,8.2,MF.white?mfR('#ffffff'):v.al?mfR('#ff9a3c'):mfR('#ffd650'),1.05);mfDot(bx-.6,ly+.4,3.8+pu*.8,4.2+pu*.8,'#fff8cc');mfArcs([[bx,ly-5,6.4,.35,2.8],[bx,ly-.6,7,.5,2.64]],mfR('#c8762a')[3],1.3);},
    head=()=>{const hx=bx+s*4.6,hy=fy-5+v.cs*.8;mfCloud(bx+s*1.4,fy-.2,5,1.8,7,3,F,1.9);for(const k of [-1,1]){const X=hx+k*7.6*Math.max(.35,z)+s*4,Y=hy-11.4+Math.sin(v.t*2.618+k)*.8;haL([[hx+k*2.4,hy-4],[hx+k*2.6,hy-10,X,Y]],W[5],1.6);mfDot(X,Y,1.7,1.7,W[5]);mfDot(X,Y,1,1,E[1]);}
      mfBall(hx,hy,7,6.3,F,1);if(v.bk)return;mfCheeks(v,hx,hy,6.6,5.8,'rgba(250,130,100,.5)',.95,-.3);mfEyes(v,hx,hy,6.6,5.8,{az:.52,el:.06,w:2.2,h:2.9,iris:'#d8842a'});mfMouth(v,hx,hy,6.4,6.1,-.5);};
  const N=v.f>0?[-1,1]:[1,-1];if(v.bk)head();wing(N[0]);if(z>.6)wing(N[1]);lamp();if(z<=.6)wing(N[1]);if(!v.bk)head();
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot(bx+(i?4:-3)+Math.sin(u*6)*2,ly+9+u*13,1.3,1.3,E[1]);ctx.globalAlpha=g;}};

/* ---- Reedling: a bundle of reeds with a cattail on its head ---- */
MFN.reedling=v=>{const G=mfR('#b4cf62'),L=mfR('#6fae42'),T=mfR('#96592e'),R=mfR('#c98a4a'),st=v.go?Math.sin(v.w*2):0,s=v.sn,w=v.br*.05+st*.05;mfShadow(10.5);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0;mfBall(Math.sin(a)*4.2+s,-1.7+Math.cos(a)-l,3.4,2.2,L,.9);}
  ctx.translate(0,-Math.abs(st)*1.1);ctx.rotate(w);
  const blade=b=>{for(const [az,l] of [[1.57,1],[-1.57,1],[2.6,.8],[-2.6,.8]]){const a=v.th+az,x=Math.sin(a),c=Math.cos(a);if((c<0)!==b)continue;const up=v.al?-.5:0;mfLeaf(x*6,-10+c,Math.atan2(-6+up*8,x*9||1)+x*w*2,(11-Math.abs(c)*3)*l,2.3,L);}};blade(true);
  const y=-27,p=v.br*.8;haL([[0,y+6],[s*.6,y-4,p-s*1.4,y-8]],L[5],3);haL([[0,y+6],[s*.6,y-4,p-s*1.4,y-8]],L[2],1.6);
  {const X=p-s*1.6;haL([[X,y-17],[X,y-21]],L[5],1.5);mfShape([[X-3,y-9],[X-3.2,y-17.6,X,y-17.8],[X+3.2,y-17.6,X+3,y-9],[X,y-6.4,X-3,y-9]],T,[X-3,y-14,X+3,y-10],1);mfGlint(X-1.1,y-14,.8,2,0,.4);}
  // the stems: a sheaf with a rough top
  mfShape([[-7,-3.6],[-9.4,-14,-6.8,-24],[-5.4,-27],[-3.4,-23.6],[-1,-28],[1.4,-23.8],[4,-27.4],[6.8,-24],[9.4,-14,7,-3.6],[0,-1.2,-7,-3.6]],G,[-7,-20,8,-4],1.05);
  ctx.beginPath();for(const az of [-1.2,-.4,.4,1.2,2,2.8,-2,-2.8]){const x=Math.sin(v.th+az);if(Math.cos(v.th+az)<.2)continue;ctx.moveTo(x*6,-23);ctx.quadraticCurveTo(x*8,-19,x*8,-17.6);ctx.moveTo(x*7.6,-6.6);ctx.lineTo(x*6.6,-3.6);}ctx.strokeStyle=G[3];ctx.lineWidth=1;ctx.stroke();
  haL([[-7.8,-7.2],[0,-4.4,7.8,-7.2]],R[5],3.6);haL([[-7.8,-7.2],[0,-4.4,7.8,-7.2]],R[1],2.1);
  mfCheeks(v,0,-14.6,7.8,7,'rgba(240,120,110,.55)');mfEyes(v,0,-14.6,7.8,7,{az:.5,w:2,h:2.8,iris:'#4a7a2a'});mfMouth(v,0,-14.6,7.6,7,-.4);blade(false);};

/* ---- Marsh Leech: a plump striped leech, all belly and mouth ---- */
MFN.marshleech=v=>{const B=mfR('#8c4a68'),O=mfR('#ffb052'),U=mfR('#f0b8a8'),s=v.sn,z=Math.abs(v.cs),k=v.go?.5+.5*Math.sin(v.w):.5+v.br*.06,L=10.6+k*3.4,hu=2.4*(1-k)*2;ctx.scale(1.35,1.35);mfShadow(L+2,4.8);
  const P=[[-L,2.6,2.4],[-L*.62,4.8+hu*.5,4.5],[-L*.15,6.2+hu,6],[L*.34,7+hu*.4,6.6]],hd=()=>{const hx=s*L*.62,hy=-9.2+v.cs*L*.24+(v.al?-1.6:0);mfBall(hx,hy,8,7.4,B,1.05);mfGlint(hx-3.4,hy-4.4,2.2,1.3,-.5,.55);if(v.bk){mfArcs([[hx,hy+1,5.4,3.7,5.7]],O[2],1.5);return;}
      const q=mfAt(v,0,-.42,7.2,6.6,hx,hy),c=Math.max(.62,v.cs),m=v.al?1.3:1;mfBall(q[0],q[1]+.4,3.7*c*m,2.8*m,U,.9);mfDot(q[0],q[1]+.5,2.6*c*m,1.95*m,MF.white?'#fff':'#5c1428');ctx.beginPath();for(let i=0;i<6;i++){const a=i*1.047+.5,x=q[0]+Math.cos(a)*2.1*c*m,y=q[1]+.5+Math.sin(a)*1.5*m;ctx.moveTo(x+.55,y);ctx.arc(x,y,.55,0,7);}ctx.fillStyle='#fff6e0';ctx.fill();
      mfEyes(v,hx,hy-1.2,7.4,6.6,{az:.56,el:.2,w:1.9,h:2.4,iris:'#ffb52e'});},
    body=()=>{const C=mfLong(v,P,B);
      // rings across and two orange stripes along the back
      ctx.beginPath();for(const i of [2,4,6,8]){const [x,y,r]=C[i];ctx.moveTo(x-s*r*.2-z*r*.9,y+(z>.5?0:-r*.9));ctx.quadraticCurveTo(x+s*r*.4,y+r*.5*(z>.5?1:0),x-s*r*.2+z*r*.9,y+(z>.5?0:r*.9));}ctx.strokeStyle=B[4];ctx.lineWidth=1;ctx.stroke();
      ctx.beginPath();for(const e of [-1,1])C.forEach(([x,y,r],i)=>{const X=x+e*z*r*.42,Y=y-r*(.62+(z<.5?e*.16:0));i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);});ctx.strokeStyle=O[2];ctx.lineWidth=1.5;ctx.stroke();mfGlint(C[5][0]-1.6,C[5][1]-C[5][2]*.4,1.8,1,-.4,.5);};
  if(v.bk){hd();body();}else{body();hd();}};

/* ---- Fire Newt: a newt with embers down its back ---- */
MFN.firenewt=v=>{const C=mfR('#ff8a3c'),B=mfR('#ffe28a'),D=mfR('#b8401c'),s=v.sn,z=Math.abs(v.cs),wg=Math.sin(v.go?v.w:v.t*2.618+v.ph),up=v.go?Math.abs(Math.sin(v.w))*.8:-v.br*.2;ctx.scale(1.18,1.18);mfShadow(14,5);
  const tx=-s*17+wg*z*3,ty=-7-v.cs*7+(z<.5?wg*1.4:0),
    tail=()=>{for(const [c,w] of [[C[5],7],[C[2],5]])haL([[-s*7,-6-v.cs*2.6],[-s*13+wg*1.6*z,-3.4-v.cs*5,tx,ty]],c,w);mfFlame(tx,ty,3.7,v.t,-s*1.2-(v.go?s*1.6:0));},
    legs=()=>mfFour(v,.7,(az,i)=>{const a=v.th+az,c=Math.cos(a),ph=v.w+i*Math.PI,q=v.go?Math.sin(ph)*2.4:0,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,x=Math.sin(a)*9.6+q*s,y=-1.6+c*3-l;for(const [k,w] of [[C[5],4.8],[c<-.3?D[1]:C[2],3.2]])haL([[Math.sin(a)*5,-6.4],[x,y-3],[x,y]],k,w);mfBall(x+s,y+.4,2.9,1.7,C,.85);}),
    body=()=>{const L=mfLong(v,[[-8,6.2+up,4.6],[-2,7.4+up,6],[5,8+up,6.2]],C);for(const [a,e,r] of [[1.7,.3,1.4],[2.3,.5,1.2],[-1.7,.3,1.4],[-2.3,.5,1.2],[2.9,.6,1.3]]){const q=mfAt(v,a,e,8.6,5.6,-s*2,-7.4-up);if(q[2]>.05)mfDot(q[0],q[1],r,r*.8,D[3]);}
      // a ridge of small flames
      for(const u of v.bk?[4,-1,-6]:[-6,-1,4])mfFlame(s*u,-11.6-up+v.cs*u*.36-(2-Math.abs(u+1)*.3),2.1,v.t+u*.21,-s*.8);},
    head=()=>{const hx=s*10.6,hy=-11.6-up+v.cs*3.4;mfBall(hx,hy,8.4,6.9,C,1.05);mfGlint(hx-3.6,hy-4,2.2,1.2,-.5,.5);if(v.bk)return;const q=mfAt(v,0,-.5,7.4,6,hx,hy);mfDot(q[0]*.98,q[1]+.5,5*Math.max(.55,v.cs),2.5,B[2]);mfCheeks(v,hx,hy,8,6.2,'rgba(255,70,50,.5)',.95,-.2);mfEyes(v,hx,hy-.4,8,6.2,{az:.6,el:.12,w:2.1,h:2.7,iris:'#e0442a'});mfMouth(v,hx,hy,7.8,6.4,-.44);};
  if(v.bk){head();legs();body();tail();}else{tail();legs();body();head();}};

/* ---- Bog Mussel: somebody shy at home in a big blue shell ---- */
MFN.bogmussel=v=>{const S1=mfR('#5470b8'),N=mfR('#dfe6ff'),F=mfR('#ffae78'),M=mfR('#6fae4a'),s=v.sn,z=Math.max(.7,Math.abs(v.cs)),g=v.al?1:.55+.12*v.br,hop=v.go?Math.abs(Math.sin(v.w))*2.4:0,W=13.4*(.86+.14*z);mfShadow(14.5);ctx.translate(0,-hop);
  // half a shell: ribs run from the hinge to a wavy rim
  const fan=(cy,ry,dn,R)=>{const n=6,ax=-s*2,ay=dn?cy+ry:cy-ry,P=[[-W,cy]],d=dn?1:-1;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,e=(i+1)/n*2-1;P.push([u*W,cy+3.4-u*u*1.6,e*W,cy+(i===n-1?0:.6*(1-e*e))]);}P.push([W*1.04,cy+d*ry*.62,ax+W*(dn?.4:.24),ay+(dn?-1:.6)],[ax,ay-d*-1.2,ax-W*(dn?.4:.24),ay+(dn?-1:.6)],[-W*1.04,cy+d*ry*.62,-W,cy]);
      mfShape(P,R,[-W*.6,Math.min(cy,ay),W*.6,Math.max(cy,ay)+3],1.1,dn?[[0,2],[1,3]]:0);ctx.beginPath();for(let i=1;i<n;i++){const u=i/n*2-1;ctx.moveTo(u*W*.98,cy+.4);ctx.quadraticCurveTo(u*W*.96,cy+d*ry*.55,ax+u*W*(dn?.34:.16),ay-d*1.4);}ctx.strokeStyle=R[4];ctx.lineWidth=1.1;ctx.stroke();
      if(!dn){ctx.beginPath();for(let i=0;i<n;i++){const u=(i+.5)/n*2-1;ctx.moveTo(u*W*.94,cy-1.4);ctx.quadraticCurveTo(u*W*.9,cy-ry*.4,ax+u*W*.44,cy-ry*.7);}ctx.strokeStyle=R[1];ctx.lineWidth=1.3;ctx.stroke();}};
  mfBall(0,-1.8,6.4,2.4,F,.95);const lo=-8.4,hi=lo-3.4-g*5.4;
  if(v.bk){fan(lo,7,1,S1);fan(lo+.6,16,0,S1);}
  else{// inside: pearl light, then the soft one with the eyes
    mfShape([[-W+.6,lo+.4],[-W+.4,hi,0,hi-3],[W-.4,hi,W-.6,lo+.4],[0,lo+4,-W+.6,lo+.4]],N,[-W,hi,W,lo],1);
    const ey=lo-1.6-g*2.2;mfBall(s*2.6,lo-.4-g,8.6*z,4+g*2.4,F,.95);mfCheeks(v,s*2.6,ey,7.6,4.4,'rgba(255,90,90,.45)',.92,-.4);mfEyes(v,s*2.6,ey,7.4,4.4,{az:.5,el:.12,w:1.9,h:2.4,iris:'#4a5ac0'});if(v.al)mfMouth(v,s*2.6,ey,7.2,4.6,-.6);
    fan(lo,7,1,S1);mfBall(s*2-W*.68,lo+.8,2.5,2.4,mfR('#fffaf0'),.85);mfDot(s*2-W*.68-.8,lo-.1,.8,.7,'#fff');fan(hi,13.4,0,S1);}
  const y=v.bk?lo:hi;mfGlint(-W*.42,y-7.4,2.4,1.2,-.7,.45);
  haL([[W*.34,y-10],[W*.8,y-8,W*.86,y-2],[W*.9,y+3,W*1.12+v.br*.8,y+6]],M[5],2.9);haL([[W*.34,y-10],[W*.8,y-8,W*.86,y-2],[W*.9,y+3,W*1.12+v.br*.8,y+6]],M[2],1.7);mfLeaf(W*.84,y-4,.2+v.br*.06,5,1.5,M,.8); // a strand of weed over its shoulder
  for(const [x,q] of [[-W*.66,y-3.4],[-W*.44,lo+4.4]])mfBall(x,q,1.7,1.4,mfR('#d8d2c0'),.75);
  const u=(v.t*.4167)%1,a=ctx.globalAlpha;ctx.globalAlpha=a*(1-u)*.9;ctx.beginPath();ctx.arc(W*.7,y-5-u*12,1.6+u,0,7);ctx.strokeStyle='#e8f6ff';ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=a;};

for(const id of ['valestag','firenewt'])MF.rig.add(id);
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{reedfrog:[30,46,12],valestag:[32,60,12],reedling:[28,58,12],marshleech:[30,36,14],firenewt:[34,36,14],bogmussel:[28,44,12]});
