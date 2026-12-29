"use strict";
/* ================= the monsters of the Ashen Dunes and Mossdeep Caverns B2 drawn anew (owner request) =================
   Dune Scarab, Dust Wraith, Cactoid, Dune Jackal, Mirage Wisp; Stone Crab, Gloomcap and Crystal Mite, with the helpers of
   js/mobnew.js to js/mobnew7.js. Few strokes, one path per part. Looks only. */

// crystals in two paths, the stone and its lit side: [x, y, angle, length, half width]
function mfGems(l,R,lw=.95){const P=l.map(([x,y,a,h,w])=>{const c=Math.cos(a),s=Math.sin(a),f=(u,q)=>[x+c*u-s*q,y+s*u+c*q];return [f(0,-w*.8),f(h*.72,-w),f(h,0),f(h*.72,w),f(0,w*.8),f(h*.7,w*.1),f(0,0)];});
  ctx.beginPath();for(const p of P){ctx.moveTo(...p[0]);for(const i of [1,2,3,4])ctx.lineTo(...p[i]);ctx.closePath();}ctx.strokeStyle=R[5];ctx.lineWidth=lw*2;ctx.stroke();ctx.fillStyle=R[3];ctx.fill();
  ctx.beginPath();for(const p of P){ctx.moveTo(...p[0]);for(const i of [1,2,5,6])ctx.lineTo(...p[i]);ctx.closePath();}ctx.fillStyle=R[1];ctx.fill();}

/* ---- Dune Scarab: lapis and gold, with a small sun between its horns ---- */
MFN.scarab=v=>mfBug(v,{S:mfR('#2f7fc0'),H:mfR('#2c5a92'),L:mfR('#e0a83c'),eye:'#ffcf4a',rx:15,ry:13.6,legW:2.1,
  deco(v,at,S,bx,y0,RX){const G=mfR('#ffcf55');for(const e of [.3]){const P=[];for(let i=-6;i<=6;i++){const q=mfAt({th:0,sn:0,cs:1},i*.26,e,RX*.99,13.4,bx,y0);P.push([q[0],q[1]]);}haL(P,S[5],3.4);haL(P,G[2],2);}
    for(const [a,e,r] of [[1.2,.75,2.1],[-1.2,.75,2.1],[2.2,.85,1.8],[-2.2,.85,1.8]]){const q=at(a,e);if(q[2]>.1){mfDot(q[0],q[1],r*Math.max(.5,q[2])+.7,r*.8+.7,S[5]);mfDot(q[0],q[1],r*Math.max(.5,q[2]),r*.8,G[2]);}}mfGlint(bx-RX*.42,y0-9.4,3.6,1.6,-.55,.6);},
  head(v,x,y){const G=mfR('#ffcf55'),s=v.sn,z=Math.max(.45,Math.abs(v.cs));mfShape([[x-2.4,y-5],[x-8*z-1+s*3,y-6,x-6.4*z+s*5,y-14],[x-4.6*z+s*3,y-9,x+s,y-8.4],[x+4.6*z+s*3,y-9,x+6.4*z+s*5,y-14],[x+8*z+1+s*3,y-6,x+2.4,y-5]],G,[x-6,y-13,x+6,y-5],.95);mfBall(x+s*4.4,y-12.4,2.9,2.9,mfR(v.al?'#ff7a3a':'#ffa53c'),.9);}});

/* ---- Dust Wraith: a ghost of blown sand on a whirl of dust ---- */
MFN.wraith=v=>{const C=mfR('#b49ccc'),D=mfR('#75608e'),B=mfR('#f0d694'),s=v.sn,z=Math.abs(v.cs),fy=-25+Math.sin(v.t*2.618+v.ph)*2,lean=-s*(v.go?5:2),sp=v.t*5.236;mfShadow(9.5);
  // the whirl: three rings, thinning to the ground
  for(const [y,r] of [[-3,3.4],[-7.6,5.4],[-12.6,7.6]]){const x=lean*(1+y/16)*.9+Math.sin(sp+y)*1.1;mfBall(x,y,r,r*.42+.8,y<-10?C:D,.95);mfArcs([[x,y-.6,r*.62,sp%6.28,sp%6.28+1.7]],C[0],1);}
  const arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),X=x*(v.al?15:12)+s*3,Y=fy+(v.al?-1:7)+Math.cos(a)*1.4+Math.sin(v.t*2.618+k)*1;mfShape([[x*6,fy-1],[(x*6+X)/2,fy-3.6,X,Y-2.4],[X+x*3.4,Y-1.4],[X+x*1.6,Y+.4],[X+x*3,Y+2.4],[X,Y+2.4],[(x*6+X)/2,Y+4.4,x*5,fy+6]],C,[x*5,fy-2,X,Y+3],.95);};const N=v.f>0?[-1,1]:[1,-1];for(const k of N)if(Math.cos(v.th+k*1.35)<.1)arm(k);
  // one body of sand, blown to rags at the hem and streaming off the head
  {const w=Math.sin(v.t*5.236+v.ph)*1.4,k=s>0?-1:1;mfShape([[-8,fy-1],[-10.4,fy+5,-9+lean*.4,fy+11],[-5.8+lean*.4,fy+8.6],[-3+lean*.5,fy+13],[lean*.5,fy+9.4],[3+lean*.5,fy+13],[5.8+lean*.4,fy+8.6],[9+lean*.4,fy+11],[10.4,fy+5,8,fy-1]],D,[-7,fy-1,8,fy+11],1.05);
    const P=[[-10.4,fy-4],[-10.6,fy+3.6,0,fy+4.4],[10.6,fy+3.6,10.4,fy-4],[10.4,fy-11,5.4,fy-13.6],[7.6,fy-17+w*.4,12.4,fy-18.4+w],[4,fy-21,-1.4,fy-16.6],[-2,fy-20.6,1.6,fy-24-w*.6],[-6.6,fy-22,-7,fy-14],[-10.6,fy-11,-10.4,fy-4]];mfShape(P.map(p=>p.map((q,i)=>i%2?q:q*k)),C,[-8,fy-15,8,fy+3],1.1);
    // bands of sand turning round it
    const l=(y,r,u)=>{const x=Math.sin(sp*.5+u)*2;return [[-r,y],[x,y+3.4,r,y]];};haL(l(fy+1.2,9,0),B[2],1.8);if(v.bk){haL(l(fy-4.6,10,2),B[2],1.6);haL(l(fy-10,8.6,4),B[2],1.5);}else haL(l(fy-12.4,8,4),B[2],1.5);}
  // two embers for eyes, slanted when it hunts, and a small dark mouth
  if(!v.bk){for(const k of [-1,1]){const e=mfAt(v,k*.5,.04,9.4,7.4,0,fy-5),c=Math.cos(v.th+k*.5);if(c<.1)continue;const w=2.7*Math.min(1,.4+c*.65);ctx.save();ctx.translate(e[0],e[1]);ctx.rotate(k*(v.al?.55:.25));mfDot(0,0,w+1.1,v.al?3.4:4.3,D[5]);mfDot(0,0,w,v.al?2.4:3.3,MF.white?'#fff':'#ff9a30');mfDot(0,.5,w*.55,v.al?1.3:1.9,'#fff0b0');ctx.restore();}
    const m=mfAt(v,0,-.46,9.4,7.4,0,fy-5);if(m[2]>.15)mfDot(m[0],m[1],1.7*Math.max(.5,v.cs),v.al?2.3:1.5,D[5]);}
  for(const k of N)if(Math.cos(v.th+k*1.35)>=.1)arm(k);for(let i=0;i<3;i++){const a=sp*.5+i*2.1;mfDot(Math.cos(a)*14,fy+8+Math.sin(a)*3-i*7,1.2,1,B[1]);}};

/* ---- Cactoid: a stout cactus with a flower in its hair ---- */
MFN.cactoid=v=>{const G=mfR('#62b04c'),F=mfR('#ff8ec4'),s=v.sn,st=v.go?Math.sin(v.w*2):0,sq=v.br*.012;mfShadow(12.5);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.2:0;mfBall(Math.sin(a)*5+s*1.4,-1.8+Math.cos(a)-l,4.2,2.4,G,.95);}
  ctx.translate(0,-Math.abs(st)*1);ctx.rotate(st*.045);ctx.scale(1-sq,1+sq);const y=-34;
  // bent arms, hands up
  const arm=k=>{const a=v.th+k*1.5,x=Math.sin(a),c=Math.cos(a),X=x*15,l=[[x*8,-9.4+c*1.4],[X,-7+c*1.4,X,-15+c*1.4-k*1.6-(v.al?3.4:v.br*.6)]];haL(l,G[5],7.6);haL(l,c<-.3?G[3]:G[2],5.7);};for(const k of [-1,1])if(Math.cos(v.th+k*1.5)<-.03)arm(k);
  mfShape([[-9.6,-8],[-10.6,-20,-9,-27],[-7,y,0,y],[7,y,9,-27],[10.6,-20,9.6,-8],[9,-1.6,0,-1.4],[-9,-1.6,-9.6,-8]],G,[-8,y+2,9,-3],1.1);
  // ribs, then spines along them; both turn with it, none over the face
  const R=[];for(let i=0;i<8;i++){const az=i*.785+.393,a=v.th+az;if(Math.cos(a)>.2)R.push([Math.sin(a),Math.cos(a),Math.min(az,6.283-az)<1]);}ctx.beginPath();for(const [x,,f] of R){ctx.moveTo(x*2.4,y+1.4);ctx.quadraticCurveTo(x*9.4,-30,x*10,f?-23.6:-16);if(!f)ctx.quadraticCurveTo(x*10.2,-8,x*8.6,-3);else{ctx.moveTo(x*9.8,-8);ctx.lineTo(x*8.6,-3);}}ctx.strokeStyle=G[3];ctx.lineWidth=1.3;ctx.stroke();
  ctx.beginPath();for(const [x,,f] of R)for(const Y of f?[-27,-5]:[-26,-19,-12,-5]){const X=x*(Y<-24?8.4:9.8);for(const d of [-1,1]){ctx.moveTo(X,Y);ctx.lineTo(X+d*(v.al?2.6:1.9)+x*.8,Y-1.8);}}for(const k of [-1,1])for(const Y of [-24,-16,-8]){const X=k*9.8;ctx.moveTo(X,Y);ctx.lineTo(X+k*(v.al?3.4:2.4),Y-1.4);}ctx.strokeStyle='#fffbe0';ctx.lineWidth=1.1;ctx.stroke();
  mfCheeks(v,0,-16.4,9.6,8,'rgba(255,130,120,.6)',.94,-.2);mfEyes(v,0,-16.4,9.4,8,{az:.46,w:2.1,h:2.9,iris:'#7a4a24'});mfMouth(v,0,-16.4,9.2,8,-.4);for(const k of [-1,1])if(Math.cos(v.th+k*1.5)>=-.03)arm(k);
  mfFlower(-s*2+1.6,y-1,5.6,F[1],F[5]);};

/* ---- Dune Jackal: tall ears, a dark saddle and a stolen scarf ---- */
MFN.dunejackal=v=>{const C=mfR('#e2ae66'),D=mfR('#a87848'),M=mfR('#fff0d2'),K=mfR('#6a4636'),R=mfR('#d8483c');mfHound(v,{C,D,M,iris:'#5ac0b0',paw:K,
  ear:()=>{mfShape([[-3.6,1.6],[-3.8,-7,-.6,-15],[3.6,-7,3.6,1.6]],C,[-3,-12,3,1],1);if(v.bk)mfShape([[-1.9,-9.6],[-1.4,-12.4,-.6,-15],[1.4,-12,2,-9.6]],K,[-1,-14,1,-10],0);else{haPath([[-1.9,.8],[-2.2,-6,-.4,-11],[1.9,-6,1.9,.8]]);ctx.fillStyle=mfR('#f0a08c')[2];ctx.fill();}},
  tail:(x,y,s,z,w)=>{const X=x-s*12+w*2.4*z,Y=y+3-z*7+w*(1-z);for(const [c,l] of [[C[5],6],[C[2],4.4]])haL([[x+s*2,y],[x-s*6,y-3,X,Y]],c,l);mfBall(X,Y+.4,2.9,3.4,K,.95,s*.7);},
  back:(bx,by,RX,s,z)=>{haPath([[bx-RX*.72,by-4.4],[bx-RX*.3,by-8,bx,by-7],[bx+RX*.4,by-7.4,bx+RX*.72,by-4.4],[bx+RX*.3,by-1,bx+RX*.1,by-3.4],[bx-RX*.2,by-.4,bx-RX*.36,by-3],[bx-RX*.6,by-1.6,bx-RX*.72,by-4.4]]);ctx.fillStyle=D[3];ctx.fill();},
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],10],[C[2],8]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);const w=Math.sin(v.t*2.618+v.ph)*.8-(v.go?s*2:0),X=x+s*.6;mfShape([[X-1.6-s*2,y+2],[X-4-s*3+w,y+8.6],[X-.8-s*3+w,y+7.6],[X+1.4-s*3+w,y+9.4],[X+2-s*1.6,y+2]],R,[X-3,y+2,X+2,y+9],.9);mfShape([[X-5.6,y-1.4],[X,y+3,X+5.6,y-1.4],[X+6,y+2.4,X,y+5.4],[X-6,y+2.4,X-5.6,y-1.4]],R,[X-5,y-1,X+5,y+5],.95);},
  mark:(x,y,s)=>{haL([[x+s*2,y-6.6],[x+s*3,y-1.4]],D[2],2.6);for(const k of [-1,1])mfDot(x+k*6*(1-Math.abs(s)*.4)+s*1.4,y+3,2.4,1.6,M[2]);}});};

/* ---- Mirage Wisp: a shimmer of heat with one calm eye ---- */
MFN.miragewisp=v=>{const G=v.al?mfR('#ffb45a'):mfR('#ffe9a0'),A=mfR('#ffb347'),s=v.sn,fy=-23+Math.sin(v.t*2.618+v.ph)*2,w=Math.sin(v.t*5.236+v.ph)*1.8-(v.go?s*4:s*1.4);mfShadow(9);
  const tear=(x,k)=>[[x-10*k,fy+1],[x-11*k,fy-8*k,x-4.4*k+w*.3,fy-13*k],[x-1*k+w*.6,fy-17*k,x+w*1.3,fy-22*k],[x+2.4*k+w,fy-17*k,x+5*k+w*.3,fy-12.4*k],[x+11*k,fy-7*k,x+10*k,fy+1],[x+9*k,fy+10*k,x,fy+10*k],[x-9*k,fy+10*k,x-10*k,fy+1]],g=ctx.globalAlpha;
  {const q=ctx.createRadialGradient(0,fy,6,0,fy,23);q.addColorStop(0,v.al?'rgba(255,160,70,.5)':'rgba(255,230,140,.5)');q.addColorStop(1,'rgba(255,220,120,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,fy,23,0,7);ctx.fill();}
  // its two pale doubles, sliding apart and back
  const o=9+Math.sin(v.t*2.618+v.ph)*2.6;ctx.globalAlpha=g*.42;for(const k of [-1,1]){haPath(tear(k*o,.8));ctx.fillStyle=G[1];ctx.fill();ctx.strokeStyle=A[3];ctx.lineWidth=.9;ctx.stroke();}ctx.globalAlpha=g;
  mfShape(tear(0,1),G,[-7,fy-12,7,fy+9],1.1,[[0,0],[.45,1],[.75,2],[1,3]]);haL([[-4+w*.5,fy-10],[w*.6,fy-13,1+w,fy-16]],A[1],1.8);mfArcs([[0,fy,8,.7,2.44]],A[2],1.6);
  if(v.bk){mfGlint(-4,fy-4,2.2,3.2,.4,.6);return;}
  const q=mfAt(v,0,.02,8,8,0,fy-.6),c=Math.max(.6,v.cs),shut=!v.al&&(v.t+v.ph*7)%3.7<.15;if(shut)haL([[q[0]-4.6*c,q[1]],[q[0],q[1]+2.8,q[0]+4.6*c,q[1]]],'#4a2a18',1.6);else{mfDot(q[0],q[1],5.3*c,5.6,'#4a2a18');mfDot(q[0],q[1],4.5*c,4.8,'#fffdf2');mfDot(q[0]+s*.8,q[1]+.3,3.2*c,3.7,v.al?'#ff6a2a':'#f0982a');mfDot(q[0]+s*.9,q[1]+.3,1.6*c,2.4,'#3a1c14');mfDot(q[0]-1.3*c,q[1]-1.6,1.2*c,1.2,'#fff');if(v.al)haL([[q[0]-5.4*c,q[1]-5.4],[q[0],q[1]-3,q[0]+5.4*c,q[1]-5.4]],'#4a2a18',2);}
  mfCheeks(v,0,fy,9.4,8.4,'rgba(255,130,90,.55)',.8,-.42);mfMouth(v,0,fy+.6,8.8,8.6,-.86);for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1;ctx.globalAlpha=g*(1-u);mfDot((i?8:-9)+Math.sin(u*6)*2,fy+4-u*22,1.3,1.3,'#fff6c8');}ctx.globalAlpha=g;};

/* ---- Stone Crab: a boulder with claws, and crystals where moss will not grow ---- */
MFN.stonecrab=v=>{const G=mfR('#a29cae'),C=mfR('#7f86b4'),K=mfR('#62dcf4'),M=mfR('#7cba4e'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w*2):0,by=-9.6-(v.go?Math.abs(st)*.8:-v.br*.3),W=13+z*2;ctx.scale(.92,.92);mfShadow(W+4,6);
  const legs=()=>{for(const [c,w] of [[C[5],4.4],[C[2],2.9]]){ctx.beginPath();for(const k of [-1,1])for(let i=0;i<3;i++){const l=v.go?Math.max(0,Math.sin(v.w*2+i*2.1+(k>0?3.14:0)))*2.2:0;ctx.moveTo(k*W*.7,by+2+i);ctx.lineTo(k*(W+3.4-i),by-.6+i*2.2-l);ctx.lineTo(k*(W+4.6-i*2.4),-1.4+i*1.5-l);}ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}},
    claw=k=>{const a=v.th+k*.95,x=Math.sin(a)*(W+5.4)+s*1.5,c=Math.cos(a),r=k>0?6.8:4.6,o=v.al?.8+.2*Math.sin(v.t*13.09):.3+v.br*.08,y=by+2+Math.max(0,c)*Math.abs(s)*3.6+c*1.4-(v.al?4:0);for(const [q,w] of [[C[5],5],[C[2],3.4]])haL([[Math.sin(a)*W*.66,by+2],[x,y+2]],q,w);ctx.save();ctx.translate(x,y);ctx.scale(x<0?-1:1,1);ctx.rotate(-.6);
      mfShape([[-r*.9,r*.2],[-r*.8,-r*.8],[-r*.1,-r*1.1],[r*1,-r*.8],[r*1.5,-o*r*.5-.3],[r*.8,-r*.36],[r*.4,0],[r*.8,o*r*.4],[r*1.35,o*r*.6],[r*.8,r*.86],[-r*.1,r],[-r*.7,r*.7]],C,[-r,-r,r,r],1.05);mfGlint(-r*.2,-r*.6,r*.3,r*.14,-.2,.5);ctx.restore();},
    shell=()=>{const P=v.bk?[]:0;{const q=mfAt(v,2.2,.95,W*.8,13,0,by),X=q[0],Y=q[1]+2;mfGems([[X-2.4,Y,-1.95,8,2],[X+2.8,Y,-1.2,8.6,2.1],[X+.2,Y+.6,-1.57,11.6,2.5]],K);}
      mfShape([[-W,by+2],[-W*1.06,by-4],[-W*.76,by-10.4],[-W*.24,by-13],[W*.3,by-12.2],[W*.82,by-9.4],[W*1.06,by-3],[W,by+2],[W*.6,by+6],[-W*.6,by+6]],G,[-W*.7,by-12,W*.7,by+4],1.1);
      // cut faces of the rock: lit above, a crack or two
      haPath([[-W*.76,by-10.4],[-W*.24,by-13],[W*.3,by-12.2],[W*.1,by-7.6],[-W*.44,by-6.6]]);ctx.fillStyle=G[1];ctx.fill();ctx.beginPath();ctx.moveTo(W*.3,by-12.2);ctx.lineTo(W*.1,by-7.6);ctx.lineTo(W*.5,by-4);ctx.lineTo(W*.42,by-.6);ctx.moveTo(-W*.44,by-6.6);ctx.lineTo(-W*.7,by-2.6);ctx.strokeStyle=G[4];ctx.lineWidth=1.1;ctx.stroke();
      const q=mfAt(v,-1.3,.7,W*.92,12,0,by);if(q[2]>.05)mfCloud(q[0],q[1],2.6,.8,5,1.9,M,1.6);const e=mfAt(v,1.3,.5,W*.92,12,0,by);if(e[2]>.05)mfBall(e[0],e[1],2.2,1.9,mfR('#f0e4d0'),.85);},
    face=()=>{mfShape([[-W*.84+s*2,by+1],[s*3,by-3,W*.84+s*2,by+1],[W*.76+s*2,by+7.4,s*2,by+7.6],[-W*.76+s*2,by+7.4,-W*.84+s*2,by+1]],C,[-6,by-2,6,by+7],1.05);mfEyes(v,0,by+1,10.8,5,{az:.44,el:.2,w:2.3,h:2.7,iris:'#3fc0dc',brow:1});mfMouth(v,0,by+2.4,10.6,4.6,-.5);};
  legs();const N=[-1,1].sort((a,b)=>Math.cos(v.th+a*.95)-Math.cos(v.th+b*.95));if(v.bk){claw(N[0]);claw(N[1]);shell();}else{shell();face();claw(N[0]);claw(N[1]);}};

/* ---- Gloomcap: a brooding toadstool that glows in the dark ---- */
MFN.gloomcap=v=>{const C=mfR('#7a4fc0'),W=mfR('#d9ccf0'),L=mfR('#8af0e0'),s=v.sn,st=v.go?Math.sin(v.w*2):0,pu=.5+.5*Math.sin(v.t*2.618+v.ph),X=17.6,y=-18+v.br*.3;mfShadow(13.5);
  for(const k of [-1,1]){const a=v.th+k*1.5,l=v.go?Math.max(0,Math.sin(v.w*2+(k>0?0:Math.PI)))*2.4:0;mfBall(Math.sin(a)*5+s,-1.9+Math.cos(a)*1.2-l,4.2,2.5,mfR('#9a86c4'),.95);}ctx.translate(0,-Math.abs(st)*1.1);ctx.rotate(st*.05);
  const arm=k=>{const a=v.th+k*1.57,x=Math.sin(a);mfBall(x*9.4,-8+Math.cos(a)*1.4-(v.al?3.4:v.br*.6),2.5,3.4,W,.95,-x*.5);};for(const k of [-1,1])if(Math.cos(v.th+k*1.57)<-.05)arm(k);
  mfShape([[-6.8,-19],[-7.6,-12,-9.4,-5],[-9.4,-1.2,0,-1],[9.4,-1.2,9.4,-5],[7.6,-12,6.8,-19]],W,[-7,-17,8,-1],1.05);mfEyes(v,0,-9,8.6,7.2,{az:.48,el:.08,w:2.1,h:2.7,iris:'#8a5ae0',brow:1});mfMouth(v,0,-9,8.4,7.2,-.46);
  // gills in shade, then a drooping cap with a point
  mfDot(0,y+.6,X*.9,4.6,W[4]);ctx.beginPath();for(let i=0;i<9;i++){const u=i/4-1;ctx.moveTo(u*6,y);ctx.lineTo(u*X*.82,y+4.2-u*u*2.6);}ctx.strokeStyle=W[2];ctx.lineWidth=.9;ctx.stroke();
  const tx=-s*3+Math.sin(v.t*2.618+v.ph)*.6;mfShape([[-X,y+2.6],[-X-2.4,y-3,-X*.7,y-9.4],[-X*.36,y-15.6,-3+tx,y-17.4],[-1+tx,y-19.6,1+tx,y-19.6],[2.4+tx,y-19,3+tx,y-17.4],[X*.36,y-15.6,X*.7,y-9.4],[X+2.4,y-3,X,y+2.6],[X*.86,y+4.4,X*.68,y+1.4],[X*.5,y+3.4,X*.3,y+.6],[0,y+2.6,-X*.3,y+.6],[-X*.5,y+3.4,-X*.68,y+1.4],[-X*.86,y+4.4,-X,y+2.6]],C,[-11,y-16,13,y+2],1.1);
  {const l=[];for(const [a,e,r] of [[.7,.3,2.7],[-.35,.42,2.9],[-1.3,.26,2.6],[1.7,.36,2.8],[2.6,.28,2.6],[-2.3,.4,2.9],[3.4,.62,2.2],[.3,.9,2.4],[-1.5,.88,2.1],[1.9,.95,2.2]]){const q=mfAt(v,a,e,X*.98,17,0,y+.6);if(q[2]>.06)l.push([q[0],q[1],r*Math.max(.42,Math.min(1,q[2]+.2)),r*.74]);}const E=(c,d)=>{ctx.beginPath();for(const [x,Y,a,b] of l){const q=Math.max(.3,a+d);ctx.moveTo(x+q,Y);ctx.ellipse(x,Y,q,b+d,0,0,7);}ctx.fillStyle=c;ctx.fill();};E(C[4],.9);E(L[2],0);const g=ctx.globalAlpha;ctx.globalAlpha=g*(.4+.6*pu);E('#e8fff6',-.9);ctx.globalAlpha=g;}mfGlint(-8.4,y-10.6,3.4,1.5,-.7,.4);
  for(const k of [-1,1])if(Math.cos(v.th+k*1.57)>=-.05)arm(k);for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot((i?13:-14)+Math.sin(u*6)*1.4,y+5+u*9,1.3,1.3,L[1]);ctx.globalAlpha=g;}};

/* ---- Crystal Mite: a little mite carrying a crown of ice-blue crystal ---- */
MFN.crystalmite=v=>{const S=mfR('#6f7ec0'),K=mfR('#7fdcff'),gem=()=>{const y=-13-(v.go?Math.abs(Math.sin(v.w*2))*.8:-v.br*.25),x=-v.sn*4.2,l=[];for(const [d,a,h,w] of [[-7,-2.2,8,2.1],[7,-.94,8,2.1],[-3.6,-1.84,12,2.5],[3.8,-1.3,11.4,2.5],[0,-1.57,15,3]])l.push([x+d*(.72+.28*Math.abs(v.cs)),y+Math.abs(d)*.3,a,h,w]);mfGems(l,K,1);const t=(v.t*.4167+v.ph)%1;if(t<.3){const r=2.6*Math.sin(t/.3*Math.PI);haL([[x-r,y-10],[x+r,y-10]],'#ffffff',1.1);haL([[x,y-10-r],[x,y-10+r]],'#ffffff',1.1);}};
  gem();mfBug(v,{S,H:mfR('#8c9be0'),L:mfR('#56639c'),eye:'#6fe0ff',rx:12.6,ry:9.6,legW:1.8,
  deco(v,at,S,bx,y0,RX){mfGlint(bx-RX*.5,y0-6,2.4,1.2,-.5,.5);const l=[];for(const [a,e] of [[1.3,.5],[-1.3,.5],[2.3,.6],[-2.3,.6]]){const q=at(a,e);if(q[2]>.12)l.push([q[0]-1.2,q[1]+1.4,-1.57+(a>0?.2:-.2),4,1.4]);}if(l.length)mfGems(l,K,.75);}});};

MF.rig.add('dunejackal');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{scarab:[27,31,9],cactoid:[23,47,8],dunejackal:[31,50,10],stonecrab:[32,33,10],gloomcap:[23,43,8],crystalmite:[25,33,10]}); // measured
