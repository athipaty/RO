"use strict";
/* ================= the monsters of Amberfield Hollow and Hollowbrook Glen drawn anew (owner request) =================
   Sheafling, Field Vole, Amber Beetle, Harvest Wisp; Moss Newt, Brook Otter, Pebble Crab and Glen Pixie, with the helpers of
   js/mobnew.js, mobnew3.js (tufts) and mobnew4.js (long bodies). Few strokes, one path per part. Looks only. */

// ears of wheat, all in two paths: [x, y, angle, length of stalk]
function mfWheat(l,R,k=1){ctx.beginPath();for(const [x,y,a,h] of l){const c=Math.cos(a),s=Math.sin(a);ctx.moveTo(x,y);ctx.lineTo(x+c*h,y+s*h);}ctx.strokeStyle=R[5];ctx.lineWidth=2.6*k;ctx.stroke();ctx.strokeStyle=R[2];ctx.lineWidth=1.3*k;ctx.stroke();
  ctx.beginPath();for(const [x,y,a,h] of l){const c=Math.cos(a),s=Math.sin(a);for(let i=0;i<3;i++)for(const q of [-1,1]){const u=h+i*2.5*k,X=x+c*u-s*q*1.35*k,Y=y+s*u+c*q*1.35*k,e=a+q*.5;ctx.moveTo(X+Math.cos(e)*2.2*k,Y+Math.sin(e)*2.2*k);ctx.ellipse(X,Y,2.2*k,1.25*k,e,0,7);}const X=x+c*(h+8*k),Y=y+s*(h+8*k);ctx.moveTo(X+c*2.3*k,Y+s*2.3*k);ctx.ellipse(X,Y,2.3*k,1.2*k,a,0,7);}
  ctx.strokeStyle=R[5];ctx.lineWidth=1.7*k;ctx.stroke();ctx.fillStyle=R[1];ctx.fill();}
// whiskers on both sides of a snout, one path
function mfWhisk(x,y,l,z,col){ctx.beginPath();for(const k of [-1,1])for(const d of [-.28,.12]){ctx.moveTo(x+k*2.6*z,y);ctx.lineTo(x+k*(2.6*z+l*Math.max(.45,z)),y+d*l);}ctx.strokeStyle=col;ctx.lineWidth=.75;ctx.stroke();}

/* ---- Sheafling: a sheaf of wheat out for a walk ---- */
MFN.sheafling=v=>{const G=mfR('#ffcf5c'),B=mfR('#c0683a'),st=v.go?Math.sin(v.w*2):0,s=v.sn,w=v.br*.05+st*.06;mfShadow(12);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0;mfBall(Math.sin(a)*4.6+s,-1.8+Math.cos(a)-l,3.7,2.3,mfR('#b07a3a'),.9);}
  ctx.translate(0,-Math.abs(st)*1.1);ctx.rotate(w*.6);
  mfWheat([[-3,-24,-2.42+w,6],[-1.6,-25,-1.98+w*.7,8],[0,-26,-1.57+w,10],[1.6,-25,-1.16+w*.7,8],[3,-24,-.72+w,6]],G);
  const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a);mfWheat([[x*7.4,-12.6+Math.cos(a),Math.atan2(v.al?-7:-1.5+v.br,x*8||.1),2.4]],G,.72);};for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  // stalks above and below the band, one shape pinched at the waist
  mfShape([[-9.4,-3.4],[-8.6,-8,-7.4,-9.4],[-11.4,-16,-8.6,-23.6],[-6.4,-26.4],[-4,-24.2],[-1.6,-27.6],[1,-24.6],[3.8,-27.2],[6,-24.2],[8.6,-23.6],[11.4,-16,7.4,-9.4],[8.6,-8,9.4,-3.4],[6,-1.2],[3.4,-2.8],[0,-.8],[-3.4,-2.8],[-6,-1.2]],G,[-8,-22,9,-3],1.05);
  ctx.beginPath();for(const az of [-1.3,-.5,.3,1.1,1.9,2.7,-2.1,-2.9]){const x=Math.sin(v.th+az);if(Math.cos(v.th+az)<.2)continue;ctx.moveTo(x*7,-24);ctx.lineTo(x*8.6,-20);ctx.moveTo(x*6.6,-7.4);ctx.lineTo(x*7.6,-3.6);}ctx.strokeStyle=G[3];ctx.lineWidth=1.1;ctx.stroke();
  haL([[-7.6,-9],[0,-6.4,7.6,-9]],B[5],3.8);haL([[-7.6,-9],[0,-6.4,7.6,-9]],B[1],2.3);{const q=mfAt(v,.9,0,7.6,3,0,-8);if(q[2]>.1)mfBall(q[0],q[1]+.6,1.9,1.8,B,.8);}
  mfCheeks(v,0,-15.8,8.8,7.2,'rgba(240,110,90,.55)');mfEyes(v,0,-15.8,8.8,7.2,{az:.48,w:2.1,h:2.9,iris:'#8a4a1c'});mfMouth(v,0,-15.8,8.6,7.2,-.4);
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);};

/* ---- Field Vole: a plump vole with big round ears ---- */
MFN.fieldvole=v=>{const C=mfR('#b98458'),B=mfR('#fff0d6'),P2=mfR('#ffb0ac'),s=v.sn,z=Math.abs(v.cs),RX=9.4+Math.abs(s)*2.2,bx=-s*3.4,by=-9.6-(v.go?Math.abs(Math.sin(v.w*2))*1:-v.br*.3);ctx.scale(1.12,1.12);mfShadow(RX+3,4.8,bx*.4);
  const tail=()=>{const q=mfAt(v,Math.PI,-.3,RX,7,bx,by),w=Math.sin(v.t*2.618+v.ph)*1.6,L=[[q[0]+s*2,q[1]],[q[0]-s*7+w,q[1]+3-v.cs*2,q[0]-s*9+w*1.5+z*2,q[1]-3-v.cs*2],[q[0]-s*11+z*5,q[1]-8,q[0]-s*14+w+z*5,q[1]-6]];haL(L,P2[5],3);haL(L,P2[2],1.7);},
    feet=()=>mfFour(v,.6,(az,i)=>{const a=v.th+az,ph=v.w*2+i*Math.PI,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,q=v.go?Math.sin(ph)*2*s:0;mfBall(bx+Math.sin(a)*RX*.68+q+s,-1.6+Math.cos(a)*2-l,2.9,1.9,P2,.85);}),
    body=()=>{mfBall(bx,by,RX,8.2,C,1.05);if(v.bk)haL([[bx+s*5,by-7],[bx,by-6,bx-s*5,by+1]],C[3],2.2);},
    head=()=>{const hx=bx+s*(RX-1),hy=by-3.8+v.cs*2.4;const ear=k=>{const x=hx+k*6.4*Math.max(.34,z)-s*3,y=hy-6.8;mfBall(x,y,4.6,4.8,C,1);if(!v.bk)mfDot(x+s*.4,y+.5,2.8,3.1,P2[1]);};ear(-v.f);ear(v.f);
      mfBall(hx,hy,8.4,7.6,C,1.05);if(v.bk)return;const q=mfAt(v,0,-.4,7.8,6.6,hx,hy),c=Math.max(.6,v.cs);for(const k of [-1,1])mfDot(q[0]+k*2.2*c,q[1]+.6,3*c,2.5,B[2]);mfWhisk(q[0],q[1]+.4,5,c,C[5]);
      mfDot(q[0],q[1]+2.6,1.3*c,1.3,'#ffffff');mfBall(q[0]+s*.6,q[1]-1.2,1.7*c+.2,1.3,mfR('#ff8a94'),.7);if(v.al)haL([[q[0]-2,q[1]+3],[q[0]+2,q[1]+3]],C[5],1);mfCheeks(v,hx,hy,8,6.8,'rgba(255,120,120,.5)',1,-.25);mfEyes(v,hx,hy-.4,8,6.8,{az:.6,el:.1,w:2.1,h:2.8,iris:'#7a4424'});};
  if(v.bk){head();feet();body();tail();}else{tail();feet();body();head();}
  // the grain it carries along
  if(!v.bk&&!v.al){const q=mfAt(v,0,-.9,7,7,bx+s*(RX-1),by-1);mfWheat([[q[0]-s*2-2,q[1]+1,-.25,1]],mfR('#ffcf5c'),.8);}};

/* ---- Amber Beetle: a beetle under a dome of clear amber ---- */
MFN.amberbeetle=v=>mfBug(v,{S:mfR('#ffb52e'),H:mfR('#6a4434'),L:mfR('#5a3a30'),eye:'#ffc83c',rx:15,ry:14,legW:2.2,
  deco(v,at,S,bx,y0,RX){const g=ctx.createRadialGradient(bx+3,y0-3,1,bx+3,y0-3,RX*.85);g.addColorStop(0,MF.white?'#ffffff':'rgba(255,250,190,.95)');g.addColorStop(1,'rgba(255,220,110,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(bx+2,y0-4,RX*.8,7.6,0,0,7);ctx.fill();
    {const q=at(.85,.72);if(q[2]>.05)mfLeaf(q[0]-2.4,q[1]+1.4,-.6,6.4,2,mfR('#c98a24'),.7);}for(const [a,e,r] of [[-.9,.75,1.7],[2.2,.6,1.9],[-2.2,.7,2],[1.6,.35,1.3],[-1.6,.3,1.5],[3.1,.5,1.7]]){const q=at(a,e);if(q[2]>.08)mfDot(q[0],q[1],r*Math.max(.5,q[2]),r*.8,S[3]);}
    mfGlint(bx-RX*.42,y0-9.6,4,1.9,-.55,.85);mfGlint(bx-RX*.66,y0-5.4,1.4,1.2,-.5,.7);},
  head(v,x,y){if(v.bk)return;const q=mfAt(v,0,-.5,7,6.4,x,y),o=v.al?1.6:.5+v.br*.2;for(const k of [-1,1])mfShape([[q[0]+k*1,q[1]+.6],[q[0]+k*(4.4+o),q[1]+1.4,q[0]+k*(2+o),q[1]+6],[q[0]+k*(1.8+o*.4),q[1]+3,q[0]+k*.4,q[1]+3]],mfR('#ffd98a'),[q[0]-2,q[1],q[0]+2,q[1]+5],.85);}});

/* ---- Harvest Wisp: the last light of a harvest evening, crowned with wheat ---- */
MFN.harvestwisp=v=>{const G=v.al?mfR('#ff9a3c'):mfR('#ffc23c'),W=mfR('#e8963a'),s=v.sn,fy=-23+Math.sin(v.t*2.618+v.ph)*2,k=-s*4-(v.go?s*3:0),w=Math.sin(v.t*5.236+v.ph)*1.5;mfShadow(9);
  {const g=ctx.createRadialGradient(0,fy,5,0,fy,24);g.addColorStop(0,v.al?'rgba(255,170,70,.6)':'rgba(255,226,130,.6)');g.addColorStop(1,'rgba(255,210,100,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,fy,24,0,7);ctx.fill();}
  const l=[];for(let i=0;i<6;i++){const a=v.t*.436+i*1.047;l.push([Math.cos(a)*8.6,fy-8.4+Math.sin(a)*2.6,Math.atan2(-6,Math.cos(a)*3.6),1.2,Math.sin(a)]);}mfWheat(l.filter(q=>q[4]<0),W,.8);
  mfShape([[-10.8,fy],[-11,fy-10.6,0,fy-11],[11,fy-10.6,10.8,fy],[10,fy+8,3.4+k*.5,fy+10],[k+w+2,fy+12.4,k+w,fy+18],[k-2.4,fy+14.4,-1.4+k*.6,fy+13.4],[-3.8+k*.8-w,fy+14.6,-5+k*.8-w,fy+15.6],[-3.6+k*.4,fy+11,-5.4,fy+9],[-10.4,fy+6.4,-10.8,fy]],G,[-6,fy-9,6,fy+14],1.05,[[0,0],[.45,1],[.75,2],[1,3]]);
  mfDot(-3.6,fy-5,3.4,2.2,'rgba(255,255,236,.6)');mfWheat(l.filter(q=>q[4]>=0),W,.8);
  mfCheeks(v,0,fy+1,10,8.6,'rgba(255,120,90,.5)');mfEyes(v,0,fy+1,10,8.6,{iris:'#c86a1c'});mfMouth(v,0,fy+1,9.8,8.6,-.34);
  for(let i=0;i<3;i++){const u=(v.t*.4167+i/3)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot((i-1)*9+Math.sin(u*6+i)*2,fy+9-u*22,1.2,1.2,'#fff3b0');ctx.globalAlpha=g;}};

/* ---- Moss Newt: a flat-headed newt with a garden on its back ---- */
MFN.mossnewt=v=>{const C=mfR('#62cf92'),O=mfR('#ffb05c'),M=mfR('#9bd44e'),s=v.sn,z=Math.abs(v.cs),wg=Math.sin(v.go?v.w:v.t*2.618+v.ph),up=v.go?Math.abs(Math.sin(v.w))*.8:-v.br*.2;ctx.scale(1.24,1.24);mfShadow(14.5,5);
  const tail=()=>{const x=-s*19+wg*z*4,y=-3.4-v.cs*7;mfShape([[-s*7-3*z,-9-v.cs*2.6],[-s*13+wg*2*z-3*z,-10-v.cs*5,x,y],[-s*13+wg*2*z+3*z,-2.4-v.cs*5,-s*7+3*z,-3.4-v.cs*2.6]],C,[-s*12-2,-9-v.cs*4,-s*12+2,-2],1);haL([[-s*8,-6.6-v.cs*3],[-s*13+wg*2*z,-5.6-v.cs*5,x*.96,y]],M[2],1.4);},
    legs=()=>mfFour(v,.7,(az,i)=>{const a=v.th+az,c=Math.cos(a),ph=v.w+i*Math.PI,q=v.go?Math.sin(ph)*2.4:0,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,x=Math.sin(a)*9.8+q*s,y=-1.6+c*3-l;haL([[Math.sin(a)*5,-6],[x,y-2.6],[x,y]],C[5],4.6);haL([[Math.sin(a)*5,-6],[x,y-2.6],[x,y]],c<-.3?C[3]:C[2],3);mfBall(x+s,y+.4,3,1.6,O,.85);}),
    body=()=>{mfLong(v,[[-8,6+up,4.6],[-2,7+up,5.8],[5,7.4+up,6]],C);const L=[];for(const u of [-7,-2.4,2.4])L.push([s*u-1.6*z,-11.4-up+v.cs*u*.36,3],[s*u+2*z,-12.4-up+v.cs*u*.36,2.8]);ctx.beginPath();for(const [x,y,r] of L){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,7);}ctx.strokeStyle=M[5];ctx.lineWidth=1.9;ctx.stroke();ctx.fillStyle=M[2];ctx.fill();mfArcs(L.map(([x,y,r])=>[x,y,r*.6,3.4,5.2]),M[0],1);
      const y=-14-up;mfLeaf(-s*3,y,-1.95+v.br*.06,7,1.9,mfR('#5fae3c'),.8);mfLeaf(-s*3,y,-1.2+v.br*.06,6,1.8,mfR('#5fae3c'),.8);mfFlower(s*1.6+(z>.7?3:0),y+.6+v.cs*.6,2.7,'#ffffff',M[5]);},
    head=()=>{const hx=s*11,hy=-10.4-up+v.cs*3.4;mfBall(hx,hy,9,6.6,C,1.05);mfGlint(hx-3.8,hy-3.8,2.2,1.2,-.5,.5);if(v.bk)return;const q=mfAt(v,0,-.6,8,6,hx,hy);mfDot(q[0]*.98,q[1]+.4,5.6*Math.max(.55,v.cs),2,O[1]);mfCheeks(v,hx,hy,8.6,5.8,'rgba(255,140,110,.55)',.95,-.2);mfEyes(v,hx,hy-.8,8.6,5.8,{az:.64,el:.2,w:2.1,h:2.6,iris:'#ffc83c'});mfMouth(v,hx,hy,8.4,6,-.42);};
  if(v.bk){head();legs();body();tail();}else{tail();legs();body();head();}};

/* ---- Brook Otter: a sleek otter with a cream bib ---- */
MFN.brookotter=v=>{const C=mfR('#8f6044'),B=mfR('#ffe9c8'),s=v.sn,z=Math.abs(v.cs),run=v.go?Math.sin(v.w):0,up=v.go?Math.max(0,run)*2.6:-v.br*.25;mfShadow(15,5);ctx.scale(1.12,1.12);
  const tail=()=>{const w=Math.sin(v.t*2.618+v.ph)*2,x=-s*21+w*z,y=-2.6-v.cs*8-run*2;mfShape([[-s*8-3.4*z,-10-v.cs*3],[-s*15+w*z-2.6*z,-9-v.cs*6,x,y],[-s*15+w*z+3*z,.4-v.cs*5,-s*8+3.4*z,-3.6-v.cs*3]],C,[-s*13-2,-9-v.cs*4,-s*13+2,-1],1);},
    legs=()=>mfFour(v,.7,(az,i)=>{const a=v.th+az,c=Math.cos(a),front=Math.abs(az)<1.5,ph=v.w+(front?0:1.6),q=v.go?Math.sin(ph)*3.4:0,l=v.go?Math.max(0,Math.cos(ph))*2.2:0,x=Math.sin(a)*9.4+q*s,y=-1.5+c*2.8-l;haL([[Math.sin(a)*7,-7-up],[x,y-1]],C[5],5.4);haL([[Math.sin(a)*7,-7-up],[x,y-1]],c<-.3?C[3]:C[2],3.8);mfBall(x+s*1.2,y+.2,3.1,1.8,C,.85);}),
    body=()=>{mfLong(v,[[-9,7.6+up*.7,5.4],[-2,9+up,6.6],[6,9.4+up*.6,6.4]],C);mfArcs([[-s*4,-12-up,3.4,3.7,5.2]],C[0],1.5);},
    head=()=>{const hx=s*11.4,hy=-15-up*.6+v.cs*3+(v.al?1.4:0);if(!v.bk){const q=[hx-s*2.6,hy+5.4];mfDot(q[0],q[1]+1,5.4*Math.max(.62,z),4,B[2]);}
      for(const k of [-1,1])mfBall(hx+k*7*Math.max(.36,z)-s*2.6,hy-4.6,2.5,2.4,C,.95);mfBall(hx,hy,8.8,7.2,C,1.05);mfGlint(hx-3.4,hy-4.4,2.4,1.2,-.4,.45);if(v.bk)return;
      const q=mfAt(v,0,-.36,8.2,6.2,hx,hy),c=Math.max(.6,v.cs);for(const k of [-1,1])mfDot(q[0]+k*2.4*c,q[1]+.9,3.3*c,2.6,B[2]);mfWhisk(q[0],q[1]+1,5.4,c,C[5]);mfShape([[q[0]+s*.8-2.2*c,q[1]-2.2],[q[0]+s*.8,q[1]-3,q[0]+s*.8+2.2*c,q[1]-2.2],[q[0]+s*.8,q[1]+.6]],mfR('#4a3038'),[q[0]-2,q[1]-2,q[0]+2,q[1]],.7);
      if(v.al)mfDot(q[0],q[1]+3,1.7*c,1.2,'#5c1824');else haL([[q[0]-2.4*c,q[1]+1.6],[q[0]-1.1*c,q[1]+2.8,q[0],q[1]+1.4],[q[0]+1.1*c,q[1]+2.8,q[0]+2.4*c,q[1]+1.6]],C[5],.85);mfEyes(v,hx,hy-.6,8.2,6.4,{az:.62,el:.14,w:1.9,h:2.4,iris:'#4a7ac0'});};
  if(v.bk){head();legs();body();tail();}else{tail();legs();body();head();}};

/* ---- Pebble Crab: a crab with a dry-stone wall on its back ---- */
MFN.pebblecrab=v=>{const C=mfR('#f0825c'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w*2):0,by=-9.4-(v.go?Math.abs(st)*.8:-v.br*.3),W=11.4+z*1.8;ctx.scale(.84,.84);mfShadow(W+4,5.4);
  const legs=()=>{for(const [c,w] of [[C[5],3.5],[C[2],2.1]]){ctx.beginPath();for(const k of [-1,1])for(let i=0;i<3;i++){const l=v.go?Math.max(0,Math.sin(v.w*2+i*2.1+(k>0?3.14:0)))*2.2:0,x=k*(W*.7+i*.4),e=k*(W+4.6-i*2.2);ctx.moveTo(x,by+2+i*1.4);ctx.lineTo(k*(W+3-i),by-1.6+i*2.4-l);ctx.lineTo(e,-1.4+i*1.4-l);}ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}},
    claw=k=>{const a=v.th+k*.95,x=Math.sin(a)*(W+1.6)+s*1.5,c=Math.cos(a),r=k>0?5.4:4.2,o=v.al?.75+.2*Math.sin(v.t*13):.28+v.br*.08,y=by+1.4+Math.max(0,c)*Math.abs(s)*4.6+c*1.4-(v.al?5*(1-Math.abs(s)*Math.max(0,c)):0);for(const [q,w] of [[C[5],4.2],[C[2],2.7]])haL([[Math.sin(a)*W*.66,by+2],[x,y+2]],q,w);
      const d=x<0?-1:1;ctx.save();ctx.translate(x,y);ctx.scale(d,1);ctx.rotate(-.7);mfShape([[-r*.8,r*.3],[-r*.9,-r*.9,r*.3,-r],[r*1.3,-r*.9,r*1.6,-o*r*.5-.4],[r*.8,-r*.3,r*.4,0],[r*.9,o*r*.4,r*1.4,o*r*.6],[r,r*1.05,0,r*.9],[-r*.7,r*.8,-r*.8,r*.3]],C,[-r,-r,r,r],1);ctx.restore();},
    shell=()=>{const O=mfR('#8c98ac');mfShape([[-W,by+1.6],[-W*1.02,by-11.6,0,by-11.8],[W*1.02,by-11.6,W,by+1.6],[W*.7,by+6,0,by+6],[-W*.7,by+6,-W,by+1.6]],O,[-W*.7,by-10,W*.6,by+4],1.05);
      const T=['#b8c2d0','#d8c08a','#9aa8c0','#f0ece0','#a89a90'];[[0,1.45,4.4],[1.1,.75,3.7],[-1.1,.8,3.9],[2.3,.75,3.7],[-2.3,.7,3.6],[3.14,.35,3.4],[.35,.62,3.2]].map(([a,e,r],i)=>[...mfAt(v,a,e,W*.86,11,0,by),r,i]).filter(q=>q[2]>.02&&(v.bk||q[1]<by-3.4)).sort((a,b)=>a[1]-b[1]).forEach(([x,y,,r,i])=>mfBall(x,y+.6,r,r*.8,mfR(T[i%5]),.9));
      const q=mfAt(v,-.5,1.2,W*.8,12.4,0,by);mfLeaf(q[0],q[1],-1.9+v.br*.06,5.4,1.6,mfR('#7cc24e'),.75);mfLeaf(q[0],q[1],-1.1+v.br*.06,4.6,1.5,mfR('#7cc24e'),.75);},
    face=()=>{mfShape([[-W*.86+s*2,by+.4],[s*3,by-3.6,W*.86+s*2,by+.4],[W*.8+s*2,by+6.6,s*2,by+7],[-W*.8+s*2,by+6.6,-W*.86+s*2,by+.4]],C,[-6,by-2,6,by+6],1);for(const k of [-1,1]){const q=mfAt(v,k*.42,.5,9.6,6,0,by-1);haL([[q[0],by],[q[0],q[1]-2.4]],C[5],3.4);haL([[q[0],by],[q[0],q[1]-2.4]],C[2],2);}
      mfEyes(v,0,by-6.4,9.6,3,{az:.42,el:.1,w:2.3,h:2.7,iris:'#3f8ac8'});mfCheeks(v,0,by+2.4,9.6,4,'rgba(255,240,200,.5)',.85,0);mfMouth(v,0,by+3,9.4,3,-.2);};
  legs();const K=[-1,1].sort((a,b)=>Math.cos(v.th+a*.95)-Math.cos(v.th+b*.95));if(v.bk){claw(K[0]);claw(K[1]);shell();}else{shell();face();claw(K[0]);claw(K[1]);}};

/* ---- Glen Pixie: a flower fairy in a gown of petals ---- */
MFN.glenpixie=v=>{const D=mfR('#e77fd0'),D2=mfR('#c35cc0'),H=mfR('#ffcf7a'),C=mfR('#6f86ea'),K=MF.white?mfR('#ffffff'):hbSkin('#ffe2c8'),W=mfR('#d8f0ff'),L=mfR('#8fcf5c'),s=v.sn,f=v.f,fy=-20+Math.sin(v.t*2.618+v.ph)*2,sw=Math.sin(v.t*2.618+v.ph+1)*1.2-(v.go?s*2:0),bt=Math.sin(v.t*31);mfShadow(8.5);
  // four wings, one path, clear enough to see through
  {const g=ctx.globalAlpha,x=-s*2;ctx.beginPath();for(const k of [-1,1])for(const [a,l,w] of [[-.72,16,4.4],[.18,11.4,3.6]]){const e=a+bt*.07,c=Math.cos(e)*k*(k*s>0?.82:1),q=Math.sin(e),X=x+c*l,Y=fy-2+q*l,nx=-q*w,ny=c*w;ctx.moveTo(x,fy-2);ctx.bezierCurveTo(x+c*l*.4+nx,fy-2+q*l*.4+ny,X+nx,Y+ny,X,Y);ctx.bezierCurveTo(X-nx,Y-ny,x+c*l*.4-nx,fy-2+q*l*.4-ny,x,fy-2);}ctx.globalAlpha=g*.82;ctx.fillStyle=W[1];ctx.fill();ctx.globalAlpha=g;ctx.strokeStyle=C[3];ctx.lineWidth=1;ctx.stroke();}
  // little green boots, then the gown up to the chin
  for(const k of [-1,1])mfBall(k*2.6+sw*.7,fy+13.4+k*f*.5,2.1,2.6,L,.9);
  mfShape([[-3.8,fy-4],[-5,fy+3,-9.4+sw,fy+9.6],[-7+sw,fy+12.4],[-4.6+sw,fy+10.4],[-2.4+sw,fy+13.6],[sw,fy+11],[2.4+sw,fy+13.6],[4.6+sw,fy+10.4],[7+sw,fy+12.4],[9.4+sw,fy+9.6],[5,fy+3,3.8,fy-4]],D,[-6,fy-3,8,fy+12],1.05);
  ctx.beginPath();for(const x of [-4.4,0,4.4]){ctx.moveTo(x*.5,fy+2);ctx.quadraticCurveTo(x*.8,fy+6,x+sw,fy+9.6);}ctx.strokeStyle=D2[2];ctx.lineWidth=1.2;ctx.stroke();for(const a of [2.6,.54])mfLeaf(0,fy-3,a,6,2.1,L,.85);
  // arms in leaf sleeves; the wand in the forward hand
  const hx=f*9,hy=fy-(v.al?7:1)+v.br*.4;for(const [x,y] of [[-f*7.4,fy+3.4],[hx,hy]]){haL([[x*.42,fy-1.6],[x,y]],L[5],3.9);haL([[x*.42,fy-1.6],[x,y]],L[2],2.5);mfBall(x,y,1.7,1.7,K,.8);}
  haL([[hx-f*1,hy+3],[hx+f*3.4,hy-7]],mfR('#8a5c3c')[4],1.5);{const X=hx+f*3.8,Y=hy-8,g=ctx.createRadialGradient(X,Y,0,X,Y,6.4);g.addColorStop(0,'rgba(255,255,220,.95)');g.addColorStop(.4,'rgba(230,255,170,.6)');g.addColorStop(1,'rgba(220,255,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,6.4,0,7);ctx.fill();mfFlower(X,Y,2.8,'#ffffff',C[3]);}
  const Y=fy-10.6,x=s*1;
  mfShape([[x-7.4,Y-3],[x-10,Y+4,x-7.6,Y+8.6],[x-4.6,Y+6.4],[x,Y+8.4,x+4.6,Y+6.4],[x+7.6,Y+8.6],[x+10,Y+4,x+7.4,Y-3]],H,[x-7,Y-4,x+7,Y+7],1);
  if(!v.bk){mfBall(x,Y,7.6,7,K,1);for(const k of [-1,1])if(Math.cos(v.th+k*1.5)>-.5)mfShape([[x+k*6.6,Y-.4],[x+k*11.4,Y-2.4],[x+k*7,Y+3]],K,[x,Y-2,x+k*9,Y+2],.85);mfCheeks(v,x,Y+.6,7.2,6.4,'rgba(255,120,130,.55)',.9,-.3);mfEyes(v,x,Y+.4,7.2,6.4,{az:.5,w:2,h:2.8,iris:'#9a5ae0'});mfMouth(v,x,Y+.4,7,6.6,-.48);
    mfShape([[x-7.8,Y+1],[x-8,Y-5,x,Y-7],[x+8,Y-5,x+7.8,Y+1],[x+5,Y-1.4,x+3+s*2,Y-3.6],[x+s*2,Y-.8,x-3+s*2,Y-2.8],[x-5,Y-1,x-7.8,Y+1]],H,[x-5,Y-6,x+6,Y],.95);}
  // the bluebell cap
  mfShape([[x-8.4,Y-2.6],[x-8,Y-10.4,x-1.4,Y-11.6],[x-.4,Y-14.6,x+3.4,Y-14.4],[x+1.8,Y-13,x+2,Y-11.4],[x+8,Y-10,x+8.4,Y-2.6],[x+5.6,Y-4.6],[x+2.8,Y-2.8],[x,Y-4.8],[x-2.8,Y-2.8],[x-5.6,Y-4.6]],C,[x-6,Y-11,x+7,Y-3],1);mfGlint(x-4,Y-8.4,2.2,1.2,-.6,.5);
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot(hx+f*3+Math.sin(u*6+i*2)*3,hy-4+u*13,1.1,1.1,'#fff6c0');ctx.globalAlpha=g;}};

for(const id of ['mossnewt','brookotter'])MF.rig.add(id);
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{sheafling:[28,54,12],fieldvole:[32,34,12],amberbeetle:[32,34,14],mossnewt:[38,36,16],brookotter:[36,36,14],pebblecrab:[32,34,12]});
