"use strict";
/* ================= the monsters of Tidewater Isle and Ashfall Barrens drawn anew (owner request) =========
   Shore Crab, Sea Gull, Kelpling, Tide Pool Slime; Ash Crawler, Cinder Lizard, Ember Husker, Ash Wraith, with the helpers
   of js/mobnew.js to js/mobnew12.js. Few strokes, one path per part. Looks only. */

// Shore Crab: a smooth coral shell with a starfish riding on it, one claw bigger than the other
MFN.tidecrab=v=>{const C=mfR('#f2665a'),B=mfR('#ffd9b8'),T=mfR('#ffc04a'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w*2):0,by=-9.6-(v.go?Math.abs(st)*.8:-v.br*.3),W=12.4+z*2;ctx.scale(.9,.9);mfShadow(W+4,5.4);
  const legs=()=>{for(const [c,w] of [[C[5],2.9],[C[2],1.5]]){ctx.beginPath();for(const k of [-1,1])for(let i=0;i<3;i++){const l=v.go?Math.max(0,Math.sin(v.w*2+i*2.1+(k>0?3.14:0)))*2.2:0,x=k*(W*.7+i*.4),e=k*(W+6.4-i*4.6);ctx.moveTo(x,by+2+i*1.4);ctx.lineTo(k*(W+4.4-i*2.9),by-.6+i*3-l);ctx.lineTo(e,-1.8+i*1.5-l);}ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}},
    claw=k=>{const a=v.th+k*.95,x=Math.sin(a)*(W+2)+s*1.5,c=Math.cos(a),r=k>0?6.2:4.6,o=v.al?.75+.2*Math.sin(v.t*13):.28+v.br*.08,y=by+.6+Math.max(0,c)*Math.abs(s)*4.6+c*1.4-(v.al?6*(1-Math.abs(s)*Math.max(0,c)):0);for(const [q,w] of [[C[5],4.4],[C[2],2.9]])haL([[Math.sin(a)*W*.66,by+2],[x,y+2]],q,w);
      const d=x<0?-1:1;ctx.save();ctx.translate(x,y);ctx.scale(d,1);ctx.rotate(-.8);mfShape([[-r*.8,r*.3],[-r*.9,-r*.9,r*.3,-r],[r*1.3,-r*.9,r*1.6,-o*r*.5-.4],[r*.8,-r*.3,r*.4,0],[r*.9,o*r*.4,r*1.4,o*r*.6],[r,r*1.05,0,r*.9],[-r*.7,r*.8,-r*.8,r*.3]],C,[-r,-r,r,r],1.05);mfGlint(-r*.2,-r*.5,r*.32,r*.18,-.4,.5);ctx.restore();},
    star=()=>{const q=mfAt(v,-1.25,.72,W*.8,9.8,0,by-1);if(q[2]<.1&&!v.bk)return;const P=[];for(let i=0;i<10;i++){const a=i*.6283-1.57+.2,r=i%2?2:4.4;P.push([q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r*.8]);}mfShape(P,T,[q[0]-3,q[1]-3,q[0]+3,q[1]+3],.9);mfDot(q[0],q[1],.8,.7,T[4]);},
    shell=()=>{mfShape([[-W,by-1],[-W*.96,by-10,0,by-10.4],[W*.96,by-10,W,by-1],[W*.86,by+5.6,0,by+6],[-W*.86,by+5.6,-W,by-1]],C,[-W*.7,by-9,W*.6,by+5],1.1);mfGlint(-W*.45,by-6.6,3.2,1.4,-.4,.5);for(const [a,e] of [[.5,.9],[1.7,.6],[-1.8,.55],[2.8,.7],[-2.7,.9]]){const q=mfAt(v,a,e,W*.86,9.4,0,by-1);if(q[2]>.05&&(v.bk||q[1]<by-4))mfDot(q[0],q[1],1.3,1,B[1]);}star();},
    face=()=>{const q=s*2.4;mfShape([[-W*.72+q,by+1.8],[q,by-.6,W*.72+q,by+1.8],[W*.6+q,by+5.6,q,by+5.9],[-W*.6+q,by+5.6,-W*.72+q,by+1.8]],B,[-5,by,5,by+6],.7);for(const k of [-1,1]){const e=mfAt(v,k*.42,.5,10,6,0,by-2);haL([[e[0],by-3],[e[0],e[1]-2]],C[5],3.6);haL([[e[0],by-3],[e[0],e[1]-2]],C[2],2.2);}
      mfEyes(v,0,by-6.6,10,3,{az:.42,el:.1,w:2.5,h:2.9,iris:'#2f9ac0'});mfCheeks(v,0,by+1.6,10,4,'rgba(255,240,200,.55)',.9,0);mfMouth(v,0,by+2.8,9.6,3,-.2);};
  legs();const K=[-1,1].sort((a,b)=>Math.cos(v.th+a*.95)-Math.cos(v.th+b*.95));if(v.bk){claw(K[0]);claw(K[1]);shell();}else{shell();face();claw(K[0]);claw(K[1]);}};

// Sea Gull: a plump white gull, grey wings dipped in black, a cheeky look
MFN.seagull=v=>{const C=mfR('#fbfaf4'),G=mfR('#a9b8cc'),K=mfR('#3c4458'),Y=mfR('#ffb52c'),s=v.sn,z=Math.abs(v.cs),w=v.t*(v.go?10.472:7.854)+v.ph,fl=Math.sin(w),fy=-22-Math.sin(w-.8)*1.5;mfShadow(9.5);
  const wing=k=>{ctx.save();ctx.translate(k*6.4*Math.max(.3,z)-s*1.4,fy-2);ctx.scale(k*(k*s>0?.45+.55*z:.66+.34*z),1);ctx.rotate(-.2-fl*.5);
      mfShape([[-2,-3],[6,-8,13,-6.6],[21,-5.4,26,.4],[20,1.4,16,2.4],[13,5,9,5],[5.6,7.4,2.4,6],[-1,4,-2,-3]],G,[0,-6,14,7],1.05);haPath([[16.6,-5.6],[22,-4.4,25.4,.2],[20,1.2,16.4,2],[17.6,-1.6,16.6,-5.6]]);ctx.fillStyle=K[3];ctx.fill();mfDot(21,-1.6,1.2,.8,'#fff');haL([[1.6,4.8],[8,4.6,14.6,2]],'#ffffff',1.3);ctx.restore();},
    tail=()=>{const x=-s*6.8,y=fy+6-v.cs*1.8,e=-s*5;mfShape([[x-2.6,y-3],[x-3.8+e,y+5.4],[x+e,y+6.8,x+3.8+e,y+5.4],[x+2.6,y-3]],C,[x-3,y-2,x+3,y+6],1);},
    body=()=>{for(const k of [-1,1]){const x=k*3*Math.max(.5,z)-s*1.6,y=fy+8.4+Math.sin(w-1.4+k)*.5;haL([[x,y-2],[x,y+1.4]],Y[4],1.6);mfShape([[x-2.4,y+3],[x,y+.4],[x+2.4,y+3],[x,y+3.7]],Y,[x-2,y,x+2,y+3],.8);}
      mfShape([[-8,fy-2],[-9.4,fy+5,-3.4,fy+8],[0,fy+9.6,3.4,fy+8],[9.4,fy+5,8,fy-2],[5,fy-7,0,fy-7],[-5,fy-7,-8,fy-2]],C,[-6,fy-6,7,fy+8],1.1);if(v.bk)haL([[-4.6,fy-1],[0,fy+5,4.6,fy-1]],G[2],1.5);},
    head=()=>{const hx=s*4.6,hy=fy-9+v.cs*.8;mfBall(hx,hy,8.8,8,C,1.1);mfLeaf(hx-s*2.4,hy-6.6,-1.57-s*.8-.25,4.6,1.4,C,.9);mfLeaf(hx-s*2.6,hy-6.4,-1.57-s*1.1+.3*z+.2,3.8,1.3,C,.9);if(v.bk)return;const c=Math.max(.55,v.cs),q=mfAt(v,0,-.32,8.4,7.2,hx,hy),n=s*4.6;
      mfCheeks(v,hx,hy+.4,8.8,7,'rgba(255,150,150,.6)',.95,-.24);mfEyes(v,hx,hy-.2,8.6,7,{az:.54,el:.06,w:2.1,h:2.8,iris:'#e8a020',brow:1});
      if(v.al)mfShape([[q[0]-1.8*c,q[1]+.8],[q[0]+1.8*c+n*.2,q[1]+.8],[q[0]+n*.9,q[1]+5]],mfR('#e07a20'),[q[0],q[1],q[0],q[1]+5],.85);mfShape([[q[0]-2.4*c,q[1]-1.8],[q[0]+2.4*c,q[1]-1.8],[q[0]+2*c+n,q[1]+.4,q[0]+n*1.15,q[1]+3.6],[q[0]+n*.4-1.4*c,q[1]+2.6,q[0]-2.4*c,q[1]-1.8]],Y,[q[0]-2,q[1]-1,q[0]+2,q[1]+3],.95);mfDot(q[0]+n*.86,q[1]+1.8,.9,.8,'#e8443a');};
  const n=v.f>0?-1:1;if(v.bk){head();body();tail();wing(-1);wing(1);}else{tail();wing(n);body();wing(-n);head();}};

// Kelpling: a sea-green bulb on two feet, long kelp for hair, a pink shell clip and a string of bubbles
MFN.kelpling=v=>{const G=mfR('#4fb07a'),D=mfR('#2c7a58'),B=mfR('#d8c04a'),P=mfR('#ff9ab4'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-13-(v.go?Math.abs(st)*1.6:-v.br*.4),sw=Math.sin(v.t*2.618+v.ph);mfShadow(10.5);
  const feet=()=>{for(const k of [-1,1]){const a=v.th+k*1.4,l=v.go?Math.max(0,k*st)*2.6:0,x=Math.sin(a)*4.6+s*k*st*2;haL([[x*.9,by+6],[x,-2-l]],D[5],3.2);mfBall(x+s*1.4,-1.7+Math.cos(a)*.8-l,3.4,2.1,D,.9);}},
    frond=(x,y,a,l,w)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a+sw*.07);mfShape([[-w*.6,1],[-w*1.5,-l*.3,-w*.2,-l*.5],[-w*1.2,-l*.76,0,-l],[w*1.4,-l*.8,w*.5,-l*.54],[w*1.6,-l*.26,w*.6,1]],D,[-w,-l,w,0],.95);haL([[0,0],[w*.4,-l*.4,0,-l*.86]],G[1],.9);ctx.restore();},
    hair=b=>{for(const [a,r,l] of [[2.4,-.5,15],[-2.4,.5,15],[3.14,0,18],[.9,.7,13],[-.9,-.7,13],[0,-.1,14]]){const q=Math.cos(v.th+a);if((q<0)!==b)continue;const X=Math.sin(v.th+a);frond(X*4.6,by-9.4+q*1.2,X*.66-s*(v.go?.22:0),l,2.9);}},
    arm=k=>{const a=v.th+k*1.4,x=Math.sin(a),y=by+1+Math.cos(a)*1.2;ctx.save();ctx.translate(x*8.6,y);ctx.rotate((x<0?1:-1)*(v.al?2.2:.72+.1*sw+(v.go?st*k*.3:0)));mfShape([[-1.7,-1],[-2.6,4,-.8,8.4],[1.6,8.8,2,4.4],[2,1,1.7,-1]],D,[-2,0,2,8],.95);ctx.restore();},
    body=()=>{mfShape([[-9.8,by+1],[-10.4,by-10.6,0,by-11.2],[10.4,by-10.6,9.8,by+1],[8.6,by+8,0,by+8.4],[-8.6,by+8,-9.8,by+1]],G,[-7,by-9,7,by+7],1.1);mfGlint(-5,by-6.4,2.4,1.5,-.6,.5);
      if(v.bk)return;const q=mfAt(v,0,-.62,8.6,8,0,by);mfDot(q[0],by+5,5.6*Math.max(.55,v.cs),2.6,G[1]);mfCheeks(v,0,by-1,9.6,7.4,'rgba(255,150,150,.55)',.92,-.24);mfEyes(v,0,by-1.4,9.6,7.4,{iris:'#e8a83a',w:2.4,h:3.2});mfMouth(v,0,by-1,9.6,7.4,-.42);},
    clip=()=>{const q=mfAt(v,.95,.62,9.6,10.4,0,by);if(q[2]<.05)return;const c=Math.max(.6,q[2]);mfShape([[q[0]-1*c,q[1]+2.4],[q[0]-4.2*c,q[1]-1,q[0]-2.4*c,q[1]-2.6],[q[0],q[1]-4.6,q[0]+2.4*c,q[1]-2.6],[q[0]+4.2*c,q[1]-1,q[0]+1*c,q[1]+2.4]],P,[q[0]-2,q[1]-3,q[0]+2,q[1]+2],.9);ctx.beginPath();for(const d of [-1.3,0,1.3]){ctx.moveTo(q[0]+d*.3,q[1]+1.6);ctx.lineTo(q[0]+d*c,q[1]-2.2);}ctx.strokeStyle=P[4];ctx.lineWidth=.7;ctx.stroke();},
    beads=()=>{for(const [a,r] of [[-1.5,1.9],[-.95,2.2],[2.2,2]]){const q=mfAt(v,a,.78,9.4,10.6,0,by);if(q[2]>.1)mfBall(q[0],q[1],r,r,B,.85);}},
    K=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.4)-Math.cos(v.th+b*1.4));
  feet();if(v.bk){hair(false);arm(K[0]);body();beads();clip();arm(K[1]);hair(true);}else{hair(true);arm(K[0]);body();hair(false);beads();clip();arm(K[1]);}};

// Tide Pool Slime: a clear blue dome with a small world in it: a starfish, a shell and an orange fish
MFN.tidepoolslime=v=>{const D=mfR('#5cc4e0'),T=mfR('#ffb04a'),P=mfR('#ff9ab8'),s=v.sn,air=v.go?Math.abs(Math.sin(v.w)):0,sq=v.go?(.45-air)*.26:v.br*.035;ctx.scale(1.02,1.02);mfShadow(15-air*3,5.4);ctx.translate(0,-air*6);ctx.scale(1+sq,1-sq);
  const O=[[-15.4,-5],[-15.4,-20.6,0,-21],[15.4,-20.6,15.4,-5],[15.6,-.6,9.6,-.6],[5,.8,0,-.4],[-5,.8,-9.6,-.6],[-15.6,-.6,-15.4,-5]],g=ctx.globalAlpha;mfShape(O,D,[-9,-19,8,0],1.1,[[0,0],[.3,1],[.66,2],[1,3]]);
  ctx.save();haPath(O);ctx.clip();ctx.globalAlpha=g*.55;mfDot(3,-1.4,12,4.6,'#ffe9b8');ctx.globalAlpha=g;
  // the fish swims round; the starfish and the shell lie where they fell
  {const a=v.t*.6545+v.ph,x=Math.cos(a)*9,y=-13.4+Math.sin(a*2)*1.2,d=-Math.sin(a)<0?-1:1,far=Math.sin(a)<0===!v.bk;ctx.globalAlpha=g*(far?.55:.95);ctx.save();ctx.translate(x,y);ctx.scale(d,1);haPath([[-2.4,0],[-5,-2.2],[-4.4,0],[-5,2.2]]);ctx.fillStyle='#f07a2a';ctx.fill();mfDot(0,0,3,1.9,'#ff9a3c');haL([[-.6,-1.6],[-.6,1.6]],'#fff',.9);mfDot(1.7,-.4,.5,.5,'#40201a');ctx.restore();ctx.globalAlpha=g;}
  for(const [a,k] of [[2.2,0],[-2.3,1]]){const q=Math.sin(v.th+a)*10,c=Math.cos(v.th+a);ctx.globalAlpha=g*(c>-.2?.95:.6);const y=-3.4+c*1.2;if(k)mfShape([[q-1,y+1.8],[q-4,y-1,q-2,y-2.4],[q,y-4,q+2,y-2.4],[q+4,y-1,q+1,y+1.8]],P,[q-2,y-3,q+2,y+2],.8);else{const S=[];for(let i=0;i<10;i++){const e=i*.6283-1.57,r=i%2?1.6:3.8;S.push([q+Math.cos(e)*r,y-.6+Math.sin(e)*r*.85]);}mfShape(S,T,[q-3,y-3,q+3,y+2],.8);}}ctx.globalAlpha=g;ctx.restore();
  ctx.globalAlpha=g*.5;ctx.beginPath();ctx.ellipse(0,-10,12.6,8.6,0,.5,1.7);ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.stroke();ctx.globalAlpha=g;mfGlint(-7.8,-14.6,2.2,3.8,.6,.85);mfDot(-10.4,-8.6,1,1.2,'#fff');
  mfCheeks(v,0,-7.6,13,8.4,'rgba(255,150,190,.6)',.8,-.2);mfEyes(v,0,-8,13,8.4,{az:.4,iris:'#1f78b8',w:2.5,h:3.3});mfMouth(v,0,-7.6,13,8.4,-.36);
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5+v.ph)%1;ctx.globalAlpha=g*(1-u)*.9;ctx.beginPath();ctx.arc((i?6:-5)+Math.sin(u*7)*1.4,-20-u*8,1.3+i*.4,0,7);ctx.strokeStyle='#e8fbff';ctx.lineWidth=.9;ctx.stroke();ctx.globalAlpha=g;}};

// Ash Crawler: a beetle under plates of pale ash, embers glowing in the gaps, two blunt horns
MFN.ashcrawler=v=>mfBug(v,{S:mfR('#a89ca0'),H:mfR('#63565e'),L:mfR('#4a3e46'),rx:14,ry:12.6,legW:2.4,eye:'#ffb42a',
  deco(v,at,S,bx,y0){const hot=v.al?'#ffe070':'#ffa03c',F=v.bk?Math.PI:0;ctx.beginPath();for(const e of [.42,.86,1.24]){const p=[-1.3,-.65,0,.65,1.3].map(a=>at(a-v.th+F*0,e));p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]+(i%2?1:-.4)):ctx.moveTo(q[0],q[1]));}ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='#8c3418';ctx.lineWidth=2.6;ctx.stroke();ctx.strokeStyle=hot;ctx.lineWidth=1.2;ctx.stroke();
    mfSpikes([[1.7,.6],[-1.7,.6],[3.14,.9],[2.5,.35],[-2.5,.35]].map(([a,e])=>at(a,e)).filter(q=>q[2]>.02).map(q=>[q[0],q[1]+1,-1.57+(q[0]-bx)*.05,4.6,2.2]),S,.85);},
  head(v,x,y){if(v.bk)return;const N=mfR('#d8ccc4');for(const k of [-1,1]){const q=mfAt(v,k*.7,.3,7,6.2,x,y);if(Math.cos(v.th+k*.7)>-.1)mfShape([[q[0]-1.6,q[1]],[q[0]+k*1.4+v.sn*2,q[1]-4,q[0]+v.sn*3.4+k*.4,q[1]-6.8],[q[0]+1.9,q[1]-3,q[0]+1.6,q[1]]],N,[q[0]-2,q[1]-6,q[0]+2,q[1]],.85);}}});

// Cinder Lizard: a stocky dark-red lizard, swept horns, a row of dark spines and glowing coals on its sides
MFN.cinderlizard=v=>{const C=mfR('#9a4038'),B=mfR('#ffb45a'),D=mfR('#4c2a34'),s=v.sn,z=Math.abs(v.cs),wg=Math.sin(v.go?v.w:v.t*2.618+v.ph),up=v.go?Math.abs(Math.sin(v.w))*.8:-v.br*.2;ctx.scale(1.18,1.18);mfShadow(14,5);
  const tx=-s*18+wg*z*3,ty=-6-v.cs*6+(z<.5?wg*1.2:0),
    tail=()=>{for(const [c,w] of [[C[5],7.4],[C[2],5.4]])haL([[-s*7,-6-v.cs*2.6],[-s*13+wg*1.6*z,-3.2-v.cs*5,tx*.86,ty]],c,w);mfSpikes([[-1.2,4],[0,6],[1.2,4]].map(([a,l])=>[tx*.86,ty,(s?(s<0?0:Math.PI):-1.57)+a*.7-(s<0?.5:-.5)*Math.abs(s),l+2,2]),D,.85);},
    legs=()=>mfFour(v,.7,(az,i)=>{const a=v.th+az,c=Math.cos(a),ph=v.w+i*Math.PI,q=v.go?Math.sin(ph)*2.4:0,l=v.go?Math.max(0,Math.cos(ph))*1.8:0,x=Math.sin(a)*9.8+q*s,y=-1.6+c*3-l;for(const [k,w] of [[C[5],5.2],[c<-.3?C[4]:C[2],3.6]])haL([[Math.sin(a)*5,-6.6],[x,y-3],[x,y]],k,w);mfBall(x+s,y+.4,3.1,1.8,D,.85);}),
    body=()=>{mfLong(v,[[-8,6.4+up,5],[-2,7.8+up,6.6],[5,8.2+up,6.4]],C);for(const [a,e,r] of [[1.9,.2,1.6],[2.5,.36,1.3],[-1.9,.2,1.6],[-2.5,.36,1.3],[2.2,.75,1.1],[-2.2,.75,1.1]]){const q=mfAt(v,a,e,8.8,6,-s*2,-7.8-up);if(q[2]>.05){mfDot(q[0],q[1],r+.8,r*.85+.7,D[4]);mfDot(q[0],q[1],r,r*.85,v.al?'#ffe070':B[2]);}}
      mfSpikes([-8,-4,0,4].map((u,i)=>[s*u,-12-up+v.cs*u*.36-(i===1||i===2?1.6:.4)+1,-1.57-s*.35,5.4-(i%3?0:1),2.1]),D,.85);},
    head=()=>{const hx=s*10.8,hy=-12.4-up+v.cs*3.4;for(const k of s>0?[1,-1]:[-1,1]){const x=hx+k*5*Math.max(.35,z)-s*2.6;mfShape([[x-2,hy-3.4],[x+k*1.6*z-s*2-1.6,hy-8,x+k*3*z-s*6,hy-11],[x+k*3*z-s*2+1.6,hy-7,x+2.2,hy-3]],mfR('#e8d8c0'),[x-2,hy-10,x+2,hy-3],.95);}
      mfBall(hx,hy,8.6,7.2,C,1.08);mfGlint(hx-3.6,hy-4.2,2.2,1.2,-.5,.4);if(v.bk)return;const q=mfAt(v,0,-.5,7.6,6.2,hx,hy),c=Math.max(.55,v.cs);mfDot(q[0]*.98,q[1]+.5,5.2*c,2.7,B[1]);ctx.beginPath();for(const k of [-1,1]){ctx.moveTo(q[0]+k*1.4*c+.5,q[1]-1.6);ctx.arc(q[0]+k*1.4*c+s*.6,q[1]-1.6,.5,0,7);}ctx.fillStyle=C[5];ctx.fill();
      mfEyes(v,hx,hy-.6,8.2,6.4,{az:.6,el:.14,w:2.1,h:2.7,iris:'#ffc22e',brow:1});mfMouth(v,hx,hy+.4,7.8,6.4,-.5);if(!v.al)mfSpikes([-1,1].map(k=>[q[0]+k*2.4*c,q[1]+1.2,1.57,1.8,.6]),mfR('#fff6e0'),.4);};
  if(v.bk){head();legs();body();tail();}else{tail();legs();body();head();}};

// Ember Husker: a burnt-out log of a fellow, the fire still in it: glowing ribs, coals for hands, a small flame on top
MFN.emberhusker=v=>{const C=mfR('#6a4a48'),D=mfR('#4a343a'),L=mfR('#ff9a3a'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-19-(v.go?Math.abs(st)*1.3:-v.br*.35),W=9.6+z*1.4,hx=s*2.6,hy=by-15.6+v.cs*.6,hot=v.al?'#ffe58a':L[1];ctx.scale(.87,.87);mfShadow(13,5);
  const legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*5.2,f=x*1.1+s*k*st*3,y=-2+Math.cos(a)*1.4-l;for(const [c,w] of [[D[5],7],[D[2],5.2]])haL([[x,by+9],[f,y-2]],c,w);mfBall(f+s*1.4,y,4.6,2.9,D,1);}},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),c=Math.cos(a),X=x*(W+5.6)+s*2.4+(v.go?-k*st*2.6*s:0),Y=by+6+c*1.8-(v.al?6:0)+v.br*.4;for(const [q,w] of [[C[5],5.6],[C[3],3.9]])haL([[x*W*.9,by-5],[x*(W+4),by+(v.al?-3:0),X,Y]],q,w);mfBall(x*(W+.6),by-6+c*.6,4.8,4.4,C,1);const g=ctx.globalAlpha;ctx.globalAlpha=g*.16;mfDot(X,Y+1.4,7,6.6,L[1]);ctx.globalAlpha=g;mfBall(X,Y+1.4,4.3,4.1,L,1);mfDot(X-.6,Y+.8,1.8,1.6,'#fff0a8');},
    body=()=>{mfShape([[-W+1.4,by-9],[0,by-11.4,W-1.4,by-9],[W+1,by-2,W-1.6,by+7],[W*.5,by+10.6],[2,by+9],[-2.4,by+11],[-W*.6,by+9.4],[-W+1.6,by+7],[-W-1,by-2,-W+1.4,by-9]],C,[-W*.7,by-9,W*.6,by+9],1.15);
      if(v.bk){ctx.beginPath();ctx.moveTo(0,by-8);ctx.lineTo(-1.4,by-2);ctx.lineTo(1,by+2);ctx.lineTo(-.4,by+7);ctx.moveTo(-4.6,by-5);ctx.lineTo(-5.4,by+3);ctx.moveTo(5,by-4);ctx.lineTo(4.4,by+4);ctx.strokeStyle=C[4];ctx.lineWidth=1.4;ctx.lineCap='round';ctx.stroke();return;}
      const q=mfAt(v,0,0,W*.62,6,0,by-1.2),c=Math.max(.5,v.cs),X=q[0],Y=by-.4;mfDot(X,Y,6.4*c,7.6,D[5]);mfDot(X,Y+.6,5*c,6.2,'#c8401c');ctx.beginPath();for(let i=0;i<3;i++){const y=Y-3.6+i*3.6,w=(4.8-Math.abs(i-1)*.7)*c;ctx.moveTo(X-w,y-.8);ctx.quadraticCurveTo(X,y+1.8,X+w,y-.8);}ctx.lineCap='round';ctx.strokeStyle=hot;ctx.lineWidth=2;ctx.stroke();},
    head=()=>{mfFlame(hx-s*1.4,hy-5.6,4.4,v.t,-s*1.4);mfShape([[hx-7.6,hy+4],[hx-9,hy-5,hx-4.6,hy-7.4],[hx-2,hy-6],[hx+.6,hy-8.4],[hx+3,hy-6.4],[hx+9,hy-5.6,hx+7.8,hy+4],[hx+5,hy+7.4,hx,hy+7.4],[hx-5,hy+7.4,hx-7.6,hy+4]],C,[hx-6,hy-7,hx+6,hy+6],1.1);if(v.bk){haL([[hx-2,hy-4],[hx,hy],[hx-1,hy+4]],C[4],1.4);return;}
      mfEyes(v,hx,hy+.4,8,5.8,{az:.5,el:.04,w:2.2,h:2.7,iris:'#ffb42a',brow:1});const q=mfAt(v,0,-.74,8,6.4,hx,hy),c=Math.max(.6,v.cs),m=[[q[0]-2.3*c,q[1]+.6],[q[0],q[1]-.5,q[0]+2.3*c,q[1]+.6]];haL(m,D[5],2.4);haL(m,hot,1);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  legs();if(v.bk){head();for(const k of N)if(Math.cos(v.th+k*1.35)<-.05)arm(k);body();for(const k of N)if(Math.cos(v.th+k*1.35)>=-.05)arm(k);}else{arm(N[0]);body();head();arm(N[1]);}};

// Ash Wraith: a grey robe that is still burning along the hem, a deep hood with two ember eyes
MFN.ashwraith=v=>{const C=mfR('#8a8490'),D=mfR('#5e5868'),L=mfR('#ff9038'),s=v.sn,fy=-22+Math.sin(v.t*2.618+v.ph)*1.8,sw=Math.sin(v.t*5.236+v.ph)*1.4,l=-s*(v.go?5:1.6),E=v.al?'#ffe27a':'#ffa638';ctx.scale(1.08,1.08);mfShadow(11.5);
  const arm=k=>{const a=v.th+k*1.2,x=Math.sin(a),c=Math.cos(a),X=x*12.6+s*3,Y=fy+5+c*2-(v.al?7:v.br*.6);mfBall(X+x*1.6,Y+1.4,2.7,2.5,L,.95);mfShape([[x*7,fy-3],[(x*7+X)/2,fy-3,X+x*1.6,Y-3],[X+x*3.4,Y+1.6],[X+x*.6,Y+4.8],[X-x*3,Y+5.4,x*6,fy+5]],D,[x*6,fy-3,X,Y+4],1.05);},F=k=>Math.cos(v.th+k*1.2)<-.02;for(const k of [-1,1])if(F(k))arm(k);
  const b=[[12.4+l*.4,fy+13],[8+l*.8+sw*.5,fy+17.4],[4.6+l*.7,fy+13],[1.6+l+sw,fy+19],[-1.6+l*.7,fy+13],[-5.4+l*.8+sw*.6,fy+17.6],[-8+l*.6,fy+12],[-12.4+l*.4,fy+13.6]];
  mfShape([[8.6,fy-3],[11,fy+6,b[0][0],b[0][1]],...b.slice(1),[-11,fy+6,-8.6,fy-3]],C,[-8,fy-2,9,fy+15],1.1);haL(b,'#a8381a',3);haL(b,L[2],1.6);
  ctx.beginPath();for(const [a,q] of [[-4.4,-6],[4.4,5.4]]){ctx.moveTo(a,fy+2);ctx.quadraticCurveTo(a*1.2,fy+7,q+l*.4,fy+11);}ctx.strokeStyle=C[4];ctx.lineWidth=1.3;ctx.stroke();
  const hx=s*2,hy=fy-8,tx=hx-s*7,ty=hy-14.4;mfShape([[hx-10,hy+4],[hx-11,hy-7,hx-4,hy-9.4],[(hx+tx)/2-2,hy-12,tx,ty],[(hx+tx)/2+4,hy-13,hx+4.4,hy-9],[hx+11,hy-6,hx+10,hy+4],[hx+6,hy+8.6,hx,hy+8.6],[hx-6,hy+8.6,hx-10,hy+4]],C,[hx-8,hy-9,hx+8,hy+7],1.1);
  if(!v.bk){const c=Math.max(.6,v.cs),x=hx+s*3.4;mfBall(x,hy+.6,7.6*c+.4,6.6,mfR('#3a2830'),1);if(!MF.white)mfDot(x,hy+1,6.4*c,5.4,'#2a1a20');const sh=!v.al&&(v.t+v.ph*7)%3.7<.13;
    for(const k of [-1,1]){const e=mfAt(v,k*.44,-.02,8,6.4,hx,hy+.4),q=Math.cos(v.th+k*.44);if(q<.1)continue;const w=2.3*Math.min(1,.4+q*.65);if(sh){haL([[e[0]-w,e[1]],[e[0]+w,e[1]]],E,1.1);continue;}ctx.save();ctx.translate(e[0],e[1]);ctx.rotate(k*(v.al?.5:.16));mfDot(0,0,w,v.al?2.1:3,E);mfDot(0,.2,w*.5,v.al?1.1:1.7,'#fff6d8');ctx.restore();}
    const q=mfAt(v,0,-.62,7.6,6.4,hx,hy+.6);if(q[2]>.1)haL([[q[0]-1.9*c,q[1]],[q[0]-.6*c,q[1]+1],[q[0]+.6*c,q[1]],[q[0]+1.9*c,q[1]+.8]],E,1.1);}
  else haL([[hx,hy-8],[hx+s,hy,hx,hy+6]],C[4],1.3);
  for(const k of [-1,1])if(!F(k))arm(k);for(let i=0;i<3;i++){const u=(v.t*.4167+i*.333)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot([11,-12,-4][i]+Math.sin(u*6+i)*1.8,fy+11-u*24,1.4-u*.5,1.4-u*.5,L[1]);ctx.globalAlpha=g;}};
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{tidecrab:[24,26,6],seagull:[33,46,5],kelpling:[18,45,5],tidepoolslime:[18,39,8],ashcrawler:[24,27,8],cinderlizard:[27,34,8],emberhusker:[23,48,6],ashwraith:[21,52,6]}); // measured
