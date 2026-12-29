"use strict";
/* ================= the monsters of Saltspray Coast and Hollowmoor drawn anew (owner request) =========
   Saltwing, Driftwood Golem, Coral Siren, Reef Stalker, Barnacle Brute; Will-o'-Lantern, Barrow Hound, Bog Wight,
   Gallows Raven, with the helpers of js/mobnew.js to js/mobnew14.js. Few strokes, one path per part. Looks only. */

// a bird on the wing: O has C body, W wing, tip, Y beak and feet, iris; head(hx,hy) and tail(x,y,e) add its own marks
function mfBird(v,O){const {C,W,tip,Y,iris,bw=2.4,bl=4.6}=O,s=v.sn,z=Math.abs(v.cs),w=v.t*(v.go?10.472:7.854)+v.ph,fl=Math.sin(w),fy=-23-Math.sin(w-.8)*1.5;mfShadow(9.5);
  const wing=k=>{ctx.save();ctx.translate(k*6.4*Math.max(.3,z)-s*1.4,fy-2);ctx.scale(k*(k*s>0?.45+.55*z:.66+.34*z),1);ctx.rotate(-.2-fl*.5);O.wing();ctx.restore();},
    tail=()=>{const x=-s*6.8,y=fy+6-v.cs*1.8;O.tail(x,y,-s*5);},
    body=()=>{for(const k of [-1,1]){const x=k*3*Math.max(.5,z)-s*1.6,y=fy+8.4+Math.sin(w-1.4+k)*.5;haL([[x,y-2],[x,y+1.4]],Y[4],1.6);mfDot(x,y+2,2.3,1.6,Y[5]);for(const d of [-1,0,1])mfDot(x+d*1.2,y+2.1,.8,1.3,Y[2]);}
      mfShape([[-8,fy-2],[-9.4,fy+5,-3.4,fy+8],[0,fy+9.6,3.4,fy+8],[9.4,fy+5,8,fy-2],[5,fy-7,0,fy-7],[-5,fy-7,-8,fy-2]],C,[-6,fy-6,7,fy+8],1.1);if(O.chest)O.chest(fy,s,z);},
    head=()=>{const hx=s*4.6,hy=fy-9+v.cs*.8;if(O.crest)O.crest(hx,hy,s,z);mfBall(hx,hy,8.8,8,C,1.1);if(O.head)O.head(hx,hy,s,z);if(v.bk)return;const c=Math.max(.55,v.cs),q=mfAt(v,0,-.32,8.4,7.2,hx,hy),n=s*bl;
      mfEyes(v,hx,hy-.2,8.6,7,{az:.54,el:.06,w:2.1,h:2.8,iris,brow:1});if(v.al)mfShape([[q[0]-1.8*c,q[1]+.8],[q[0]+1.8*c+n*.2,q[1]+.8],[q[0]+n*.9,q[1]+5]],mfR('#a03a3a'),[q[0],q[1],q[0],q[1]+5],.85);
      mfShape([[q[0]-bw*c,q[1]-1.8],[q[0]+bw*c,q[1]-1.8],[q[0]+bw*.84*c+n,q[1]+.4,q[0]+n*1.15,q[1]+3.8],[q[0]+n*.4-1.4*c,q[1]+2.6,q[0]-bw*c,q[1]-1.8]],Y,[q[0]-2,q[1]-1,q[0]+2,q[1]+3],.95);};
  const n=v.f>0?-1:1;if(v.bk){head();body();tail();wing(-1);wing(1);}else{tail();wing(n);body();wing(-n);head();}}

// Saltwing: a slim white tern in a black cap, long forked tail, red beak
MFN.saltwing=v=>{const C=mfR('#fbfcfa'),W=mfR('#cfdcea'),K=mfR('#2f3648'),Y=mfR('#f0553c');mfBird(v,{C,W,Y,iris:'#4ab4e0',bl:5.6,bw:2,
  wing:()=>{mfShape([[-2,-2.6],[7,-9,15,-6.4],[23,-4.6,28.6,2],[21,1,16,2],[12,5,8,4.4],[4,6,2,5],[-1,3.6,-2,-2.6]],W,[0,-6,14,6],1.05);haPath([[19,-4.6],[25,-2.6,28,1.8],[22,.6,17.4,1.4],[17.6,-2,19,-4.6]]);ctx.fillStyle=K[3];ctx.fill();haL([[1.6,3.6],[8,3.4,14,1.2]],'#ffffff',1.2);},
  tail:(x,y,e)=>mfShape([[x-2.4,y-3],[x-4.4+e*1.7,y+9],[x+e,y+4],[x+4.4+e*1.7,y+8.4],[x+2.4,y-3]],C,[x-3,y-2,x+3,y+6],1),
  head:(x,y,s,z)=>{haPath([[x-8.5,y-1.6],[x-7.6,y-7.6,x,y-7.7],[x+7.6,y-7.6,x+8.5,y-1.6],v.bk?[x,y+4.6,x-8.5,y-1.6]:[x+s*2,y-5.4,x-8.5,y-1.6]]);ctx.fillStyle=MF.white?'#fff':K[3];ctx.fill();mfGlint(x-3.4,y-5.6,2.2,.9,-.4,.35);if(!v.bk)mfCheeks(v,x,y+.4,8.8,7,'rgba(255,150,150,.6)',.95,-.24);}});};

// Driftwood Golem: washed-up planks and logs tied with rope, a green sea-glass heart, a net over one shoulder, a sprout
MFN.driftgolem=v=>{const C=mfR('#c8a47c'),D=mfR('#94704f'),G=mfR('#52e0a4'),R=mfR('#f0dcae'),L=mfR('#6cba5c'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-19-(v.go?Math.abs(st)*1.2:-v.br*.35),W=11.4+z*2,hx=s*3.4,hy=by-14.8+v.cs;ctx.scale(.86,.86);mfShadow(16.5,6.4);
  const log=(ax,ay,bx,by2,w,R2)=>{haL([[ax,ay],[bx,by2]],R2[5],w+2.2);haL([[ax,ay],[bx,by2]],R2[2],w);haL([[ax-w*.18,ay],[bx-w*.18,by2]],R2[1],w*.26);},
    legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0,x=Math.sin(a)*6.4,f=x*1.1+s*k*st*3,y=-3+Math.cos(a)*1.4-l;log(x,by+9,f,y-1,6.6,D);mfBall(f+s,y+.6,5,2.9,D,1);}},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),c=Math.cos(a),up=v.al?-5:0,X=x*(W+5)+s*2.6+(v.go?-k*st*3*s:0),Y=by+7+c*2+up+v.br*.3;log(x*(W-1),by-6+c,X,Y,6.4,c<-.2?D:C);haL([[X*.55+x*W*.45-3,(Y+by)*.5-1.6],[X*.55+x*W*.45+3,(Y+by)*.5-.4]],R[1],1.7);mfBall(X,Y+1.6,5.2,4.8,D,1.05);mfArcs([[X,Y+1.6,2.6,.4,3]],D[4],1);},
    body=()=>{mfShape([[-W+1,by-10],[-W*.3,by-11.6],[-W*.25,by-10.4],[W*.36,by-12],[W*.4,by-10.4],[W-1,by-10.4],[W+1,by],[W-1.4,by+10],[W*.3,by+11],[W*.24,by+9.6],[-W*.4,by+11.4],[-W+1.4,by+9.4],[-W-1,by]],C,[-W*.7,by-10,W*.6,by+10],1.15);ctx.beginPath();for(const u of [-.34,.36]){ctx.moveTo(u*W,by-10);ctx.lineTo(u*W*1.1,by+9.4);}ctx.strokeStyle=C[4];ctx.lineWidth=1.3;ctx.stroke();for(const y of [-6.4,7]){haL([[-W-.2,by+y],[0,by+y+2,W+.2,by+y]],R[5],3.6);haL([[-W,by+y],[0,by+y+2,W,by+y]],R[2],2);}
      if(v.bk)return;const q=mfAt(v,0,0,W*.6,5,0,by),c=Math.max(.5,v.cs),g=ctx.globalAlpha;ctx.globalAlpha=g*.3;mfDot(q[0],by+.8,7.4*c+1,7.4,G[1]);ctx.globalAlpha=g;mfBall(q[0],by+.8,4.6*c+.4,4.8,v.al?mfR('#ffb03a'):G,1.05);mfDot(q[0]-1.4*c,by-.8,1.2*c,1.1,'#fff');},
    head=()=>{mfLeaf(hx+1,hy-6,-1.9+v.br*.08,7,2.3,L,.9);mfLeaf(hx+1,hy-6,-.9+v.br*.08,5.6,2,L,.9);mfShape([[hx-7.4,hy-5.4],[hx-1,hy-7],[hx,hy-5.8],[hx+6.6,hy-6.6],[hx+8.6,hy],[hx+7,hy+6],[hx-6.6,hy+6.4],[hx-8.6,hy]],C,[hx-6,hy-6,hx+6,hy+6],1.1);if(v.bk){haL([[hx-5,hy-2],[hx+4.6,hy-1]],C[4],1.1);return;}haL([[hx-6.6,hy-3.6],[hx-2,hy-4.4]],C[4],1);mfEyes(v,hx,hy+.4,8,5.8,{az:.5,el:.04,w:2.2,h:2.7,iris:'#2ed09a',brow:1});mfMouth(v,hx,hy+.6,8,6,-.62);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  legs();if(v.bk){head();for(const k of N)if(Math.cos(v.th+k*1.35)<-.05)arm(k);body();for(const k of N)if(Math.cos(v.th+k*1.35)>=-.05)arm(k);}else{arm(N[0]);body();head();arm(N[1]);}};

// Coral Siren: a small mermaid with coral antlers in her long hair, a scaled tunic up to the neck and a singing shell
MFN.coralsiren=v=>{const K=mfR('#ffd8c4'),H=mfR('#ff7f8e'),T=mfR('#7a8cf0'),F=mfR('#7ae0e4'),C=mfR('#ffa24a'),s=v.sn,z=Math.abs(v.cs),sw=Math.sin(v.t*2.618+v.ph),by=-17+sw*1.1-(v.go?1:0),hx=s*1.8,hy=by-10.6+v.cs*.5,l=-s*(v.go?4:1.6);mfShadow(10,3.6);
  {const g=ctx.globalAlpha,u=(v.t*.4167)%1;ctx.globalAlpha=g*.7*(1-u);ctx.beginPath();ctx.ellipse(0,.4,6+u*9,2+u*3,0,0,7);ctx.strokeStyle='#d8f6ff';ctx.lineWidth=1.1;ctx.stroke();ctx.globalAlpha=g;}
  const tail=()=>{const x=l*1.4+sw*.8,y=-3.4;mfShape([[x-1.6,y-1],[x-7,y-3.4,x-9.4,y+1],[x-5,y+2.6,x,y+1.6],[x+5,y+2.6,x+9.4,y+1],[x+7,y-3.4,x+1.6,y-1]],F,[x-6,y-3,x+6,y+3],1);mfShape([[-5.6,by+1],[-7.6+l*.3,by+7,-2.4+l*1.2+sw*.8,-3],[2.4+l*1.2+sw*.8,-3],[7.6+l*.3,by+7,5.6,by+1]],T,[-5,by,5,-3],1.05);mfArcs([[-2+l*.3,by+6,1.8,.3,2.8],[2+l*.3,by+6,1.8,.3,2.8],[l*.6,by+9,1.7,.3,2.8]],T[1],1);},
    hairB=()=>{const w=sw*1.2;mfShape([[hx-9,hy-2],[hx-13+l*.4,hy+8,hx-10+l+w,hy+16.4],[hx-7+l*.8,hy+13],[hx-4+l+w,hy+18],[hx+l*.8,hy+13.6],[hx+4+l+w,hy+17.6],[hx+7+l*.8,hy+12.6],[hx+10+l+w,hy+16],[hx+13+l*.4,hy+8,hx+9,hy-2],...(v.bk?[[hx+8.4,hy-8.4,hx,hy-8.4],[hx-8.4,hy-8.4,hx-9,hy-2]]:[])],H,[hx-9,hy-6,hx+9,hy+16],1.05);if(v.bk)mfGlint(hx-3.6,hy-4.4,2.4,1.2,-.5,.4);},
    body=()=>{mfShape([[-3.2,by-4],[3.2,by-4],[5.4,by-2,6,by+2.4],[0,by+4.6,-6,by+2.4],[-5.4,by-2,-3.2,by-4]],F,[-5,by-4,5,by+4],1);if(!v.bk){const q=mfAt(v,0,0,3.4,2,0,by-1);mfDot(q[0],q[1],1.5*Math.max(.5,v.cs),1.5,'#fff6e0');}haL([[-5.8,by+2],[0,by+4.2,5.8,by+2]],C[2],1.6);},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),sing=k>0,X=x*8.6+s*2+(sing?s*1.4:0),Y=by+(sing?(v.al?-7:-3.4):3)+Math.cos(a)*1.2+sw*.5;for(const [c,w] of [[K[5],4],[K[2],2.6]])haL([[x*4.4,by-2],[x*8,by+1,X,Y]],c,w);mfBall(X,Y,2,1.9,K,.85);if(sing)mfShape([[X-1,Y+.6],[X-4.4,Y-3,X-2.4,Y-4.8],[X,Y-6.4,X+2.4,Y-4.8],[X+4.4,Y-3,X+1,Y+.6]],mfR('#fff0dc'),[X-2,Y-5,X+2,Y],.9);},
    head=()=>{const cor=k=>{const x=hx+k*5*Math.max(.35,z)-s*1.4,y=hy-6;for(const [c,w] of [[C[5],3.7],[C[2],2.1]]){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+k*2.4*z-s,y-7);ctx.moveTo(x+k*.9*z,y-2.6);ctx.lineTo(x+k*4.8*Math.max(.5,z),y-5);ctx.moveTo(x+k*1.4*z-s*.6,y-4.4);ctx.lineTo(x-k*1.6,y-7.4);ctx.lineCap='round';ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}};
      cor(-1);cor(1);if(v.bk)return;mfBall(hx,hy+.6,8.4,7.6,K,1.05);mfCheeks(v,hx,hy+1,8.2,6.8,'rgba(255,110,130,.55)',.92,-.26);mfEyes(v,hx,hy+.8,8.2,6.6,{az:.5,el:.02,w:2.2,h:2.9,iris:'#5a7af0'});
      const q=mfAt(v,0,-.58,8,6.8,hx,hy+.8);if(q[2]>.1)mfDot(q[0],q[1],1.4*Math.max(.6,v.cs),v.al?1.7:1.1+v.br*.35,'#c8405a');
      const p=hx+s*2.6;mfShape([[hx-9,hy+2.4],[hx-10,hy-8,hx,hy-8.6],[hx+10,hy-8,hx+9,hy+2.4],[hx+7.4,hy-1.6,p+3.6,hy-3.4],[p+1,hy-4,p,hy-5],[p-2.4,hy-2.4,p-5,hy-2.4],[hx-7.6,hy-1,hx-9,hy+2.4]],H,[hx-6,hy-8,hx+6,hy],1);mfGlint(hx-4,hy-5.6,2.4,1,-.4,.45);const e=mfAt(v,-.9,.5,8.6,8,hx,hy);if(e[2]>.05)mfFlower(e[0],e[1],2.9,'#fff',H[5]);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  if(v.bk){tail();arm(N[0]);body();arm(N[1]);head();hairB();}else{hairB();tail();arm(N[0]);body();head();arm(N[1]);}
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha,x=s*8+9*(i?1:-1)+Math.sin(u*6)*1.6,y=hy-4-u*12;ctx.globalAlpha=g*Math.sin(u*3.14);mfDot(x,y,1.5,1.2,'#fff');haL([[x+1.2,y],[x+1.2,y-4.4]],'#ffffff',.9);ctx.globalAlpha=g;}};

// Reef Stalker: a shark that took to walking: blue back, white belly, a tall fin and a tail to match
MFN.reefstalker=v=>{const C=mfR('#4c88bc'),D=mfR('#2f5a88'),M=mfR('#eef6fa'),s=v.sn,z=Math.abs(v.cs),RX=10.6+Math.abs(s)*4.8,run=v.go?Math.sin(v.w):0,bx=-s*4,by=-14-(v.go?Math.abs(run)*1.2:-v.br*.3);mfShadow(RX+4,5.8,bx*.4);
  const legs=()=>mfFour(v,.6,(az,i)=>{const a=v.th+az,c=Math.cos(a),x=bx+Math.sin(a)*RX*.7,ph=v.w+i*Math.PI,q=v.go?Math.sin(ph)*3.6*s:0,l=v.go?Math.max(0,Math.cos(ph))*2.6:0,y=-1.4+c*2.4-l;for(const [k,w] of [[C[5],6.2],[c<-.2?D[2]:C[2],4.6]])haL([[x,by+3],[x+q,y-1]],k,w);mfBall(x+q+s,y+.2,3.6,2,D,.9);}),
    fin=()=>{const x=bx-s*2,y=by-6.6;mfShape([[x-4*Math.max(.35,Math.abs(s))+s,y+2],[x-s*1.4,y-7,x-s*7,y-11],[x-s*4.6,y-4,x+(s<0?3.6:-3.6)*Math.max(.3,Math.abs(s))+1.4,y+1.6]],D,[x-3,y-9,x+3,y+1],1);},
    tail=()=>{const q=mfAt(v,Math.PI,.1,RX,6,bx,by),w=Math.sin(v.t*2.618*(v.go?2:1)+v.ph)*2,X=q[0]-s*7+w*z,Y=q[1]-3+w*(1-z);for(const [k,l] of [[C[5],6],[C[2],4.4]])haL([[q[0]+s*3,q[1]+1],[X,Y]],k,l);const e=s<0?-1:1;mfShape([[X+e*1.6,Y-1.6],[X-e*1,Y-6,X-e*5*Math.max(.4,Math.abs(s)),Y-9.6],[X-e*2.6*Math.max(.5,Math.abs(s)),Y-1],[X-e*3.4*Math.max(.4,Math.abs(s)),Y+5],[X+e*1,Y+3,X+e*1.6,Y+1.4]],D,[X-3,Y-8,X+3,Y+4],1);},
    body=()=>{mfBall(bx,by,RX,8,C,1.1);if(z<.97)haL([[bx-RX*.7,by+4],[bx,by+7.4,bx+RX*.7,by+4]],M[2],3);if(v.bk)return;ctx.beginPath();for(const d of [0,2.6,5.2]){const x=bx+s*(RX*.42)-s*d;ctx.moveTo(x-s,by-3);ctx.quadraticCurveTo(x-s*2.4,by,x-s,by+2.6);}if(Math.abs(s)>.35){ctx.strokeStyle=D[4];ctx.lineWidth=1.2;ctx.stroke();}},
    head=()=>{const hx=bx+s*(RX+1.6),hy=by-3+v.cs*2+(v.al?1.4:run*.4);mfShape([[hx-8.8,hy+1],[hx-9,hy-6,hx-3+s*2,hy-7.8],[hx+s*3,hy-9.4,hx+3+s*2,hy-7.8],[hx+9,hy-6,hx+8.8,hy+1],[hx+8.4,hy+7.6,hx,hy+8],[hx-8.4,hy+7.6,hx-8.8,hy+1]],C,[hx-6,hy-7,hx+6,hy+6],1.1);if(v.bk)return;mfGlint(hx-3.6+s,hy-5,2.4,1.1,-.4,.4);
      const q=mfAt(v,0,-.4,8.4,7,hx,hy),c=Math.max(.6,v.cs),X=q[0]*.6+hx*.4+s*.8,Y=hy+3.4;haPath([[X-6.6*c,Y],[X-5*c,Y-2.4,X,Y-2.2],[X+5*c,Y-2.4,X+6.6*c,Y],[X+5*c,Y+4,X,Y+4.2],[X-5*c,Y+4,X-6.6*c,Y]]);ctx.fillStyle=M[1];ctx.fill();
      if(v.al)mfShape([[X-4.6*c,Y-.4],[X+4.6*c,Y-.4],[X+3.4*c,Y+3.6,X,Y+3.8],[X-3.4*c,Y+3.6,X-4.6*c,Y-.4]],mfR('#a83248'),[X,Y,X,Y+3],.9);else haL([[X-5*c,Y-.4],[X,Y+2.2,X+5*c,Y-.4]],D[5],1.2);
      mfSpikes([-1.5,-.5,.5,1.5].map(k=>[X+k*2.2*c,Y+(v.al?-.4:.9-Math.abs(k)*.5),1.57,2.2,1]),mfR('#ffffff'),.45);mfEyes(v,hx,hy-1.6,8.6,6.6,{az:.7,el:.1,w:2,h:2.4,iris:'#5ae0f0',brow:1});ctx.beginPath();for(const k of [-1,1]){ctx.moveTo(q[0]+k*1.5*c+.5,hy-1.4);ctx.arc(q[0]+k*1.5*c,hy-1.4,.55,0,7);}ctx.fillStyle=D[5];ctx.fill();};
  if(v.bk){head();legs();body();fin();tail();}else{tail();legs();body();fin();head();}};

// Barnacle Brute: a wet boulder of a creature, barnacles and weed all over, one fist much bigger than the other
MFN.barnaclebrute=v=>{const C=mfR('#7c98a4'),D=mfR('#587280'),B=mfR('#f0e6d4'),G=mfR('#56a878'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,by=-17.4-(v.go?Math.abs(st)*1.2:-v.br*.35),W=13.6+z*1.6,hx=s*4.6,hy=by-10.6+v.cs*1.4;ctx.scale(.84,.84);mfShadow(19,7);
  const barn=l=>{l=l.filter(q=>q);const E=(d,c)=>{ctx.beginPath();for(const [x,y,r] of l){const e=Math.max(.3,r+d);ctx.moveTo(x+e,y);ctx.ellipse(x,y,e,e*.8,0,0,7);}ctx.fillStyle=c;ctx.fill();};E(1,B[5]);E(0,B[2]);E(-1.1,C[5]);},
    weed=(x,y,w)=>mfShape([[x-w,y],[x-w*.6,y-3.4,x,y-3.2],[x+w*.7,y-3.4,x+w,y],[x+w*.8,y+3.6,x+w*.5,y+1],[x+w*.2,y+5.4,x-w*.2,y+1.2],[x-w*.7,y+4,x-w,y]],G,[x,y-3,x,y+3],.9),
    legs=()=>{for(const k of [-1,1]){const a=v.th+k*1.45,l=v.go?Math.max(0,k*st)*3:0;mfBall(Math.sin(a)*7.6+s*k*st*2,-4.4+Math.cos(a)*1.6-l,6.6,5,D,1.1);}},
    arm=k=>{const a=v.th+k*1.35,x=Math.sin(a),c=Math.cos(a),big=k>0,r=big?8.6:6.2,up=v.al?(big?-8:-3):0,X=x*(W+4.4)+s*2.6+(v.go?-k*st*3*s:0),Y=by+6.4+c*2+up+v.br*.3;haL([[x*(W-2),by-4],[X,Y]],C[5],9.6);haL([[x*(W-2),by-4],[X,Y]],c<-.2?D[2]:C[2],7.4);mfBall(X,Y+1.4,r,r*.92,C,1.1);if(big)barn([[X-3.4,Y-2.4,2],[X+1.6,Y-4,1.6],[X+4.4,Y-.6,1.5]]);else mfGlint(X-2,Y-1.4,1.8,1,-.5,.35);},
    body=()=>{mfShape([[-W+1,by-7],[-W*.7,by-13.4,0,by-13.6],[W*.7,by-13.4,W-1,by-7],[W+3,by+2,W-1,by+8],[W*.6,by+12.6,0,by+12.6],[-W*.6,by+12.6,-W+1,by+8],[-W-3,by+2,-W+1,by-7]],C,[-W*.7,by-11,W*.6,by+10],1.15);if(!v.bk){const q=mfAt(v,0,-.3,W*.6,8,0,by+2),c=Math.max(.5,v.cs);mfDot(q[0],q[1]+1.4,7.6*c,6.4,C[1]);}
      barn([[1.5,.1,2.4],[-1.4,-.1,2],[2.2,.5,2.8],[-2.3,.3,2.6],[3.1,.1,2.2],[.95,-.5,1.8],[-.9,-.55,2],[2.8,-.4,1.9]].map(([a,e,r])=>{const q=mfAt(v,a,e,W*.98,12,0,by);return q[2]>.12?[q[0],q[1],r*Math.max(.6,Math.min(1,q[2]+.3))]:null;}));const w=mfAt(v,-1.1,.9,W*.8,12.6,0,by);weed(w[0],w[1],5.4);},
    head=()=>{mfBall(hx,hy,9.4,7.8,C,1.12);const w=mfAt(v,.5,1.2,8,8,hx,hy);weed(w[0],w[1]+.4,4.6);if(v.bk){barn([[hx-3,hy+1,2],[hx+3.6,hy-1,1.6]]);return;}barn([mfAt(v,-1,.45,8.8,7.4,hx,hy)].filter(q=>q[2]>.1).map(q=>[q[0],q[1],1.8]));mfEyes(v,hx,hy+1.2,8.8,6.2,{az:.48,el:.04,w:2.2,h:2.6,iris:'#5ae8f4',brow:1});
      const q=mfAt(v,0,-.62,8.8,6.6,hx,hy+1),c=Math.max(.6,v.cs);haL([[q[0]-3.2*c,q[1]+.2],[q[0],q[1]-1+(v.al?-.8:.8),q[0]+3.2*c,q[1]+.2]],C[5],1.3);mfSpikes([-1,1].map(k=>[q[0]+k*2.2*c,q[1]+.4,-1.57,2.6,.9]),B,.55);},
    N=[-1,1].sort((a,b)=>Math.cos(v.th+a*1.35)-Math.cos(v.th+b*1.35));
  legs();if(v.bk){head();for(const k of N)if(Math.cos(v.th+k*1.35)<-.05)arm(k);body();for(const k of N)if(Math.cos(v.th+k*1.35)>=-.05)arm(k);}else{arm(N[0]);body();head();arm(N[1]);}};

// Will-o'-Lantern: an old iron lantern, the green flame inside it is the face, a wisp of mist under it
MFN.moorlantern=v=>{const K=mfR('#565a70'),G=mfR('#7af0a0'),s=v.sn,z=Math.abs(v.cs),sw=Math.sin(v.t*2.618+v.ph),fy=-23+sw*2,l=-s*(v.go?5:2),E=v.al?'#ff9a4a':'#7af0a0';mfShadow(9.5);
  {const q=ctx.createRadialGradient(0,fy,6,0,fy,25);q.addColorStop(0,v.al?'rgba(255,180,90,.5)':'rgba(140,255,180,.5)');q.addColorStop(1,'rgba(120,240,160,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,fy,25,0,7);ctx.fill();}
  {const g=ctx.globalAlpha;ctx.globalAlpha=g*.8;mfShape([[-5,fy+9],[-5+l*.4,fy+13,l*.8+sw*1.4-1,fy+19.6],[l*.8+3+sw,fy+15,5,fy+9]],G,[-4,fy+9,4,fy+18],.9);ctx.globalAlpha=g;}
  ctx.save();ctx.translate(0,fy);ctx.scale(1.1,1.1);ctx.rotate(sw*.05-s*(v.go?.14:.04));
  mfArcs([[0,-16.4,4,2.6,6.8]],K[5],3.6);mfArcs([[0,-16.4,4,2.6,6.8]],K[1],1.7);
  // the glass with the flame in it
  mfShape([[-8.4,-7],[8.4,-7],[9.4,0,8,7.6],[-8,7.6],[-9.4,0,-8.4,-7]],mfR(v.al?'#ffb45a':'#5ad890'),[-7,-7,7,8],1.1,[[0,1],[.6,2],[1,3]]);if(!MF.white)mfDot(s*1.6,1,6.6,6.4,v.al?'#ffe6a0':'#c8ffd8');
  ctx.beginPath();for(const a of [.785,2.356,-.785,-2.356]){if(Math.cos(v.th+a)<-.1||(!v.bk&&Math.abs(Math.sin(v.th+a))<.5))continue;const x=Math.sin(v.th+a)*8.8;ctx.moveTo(x*.96,-7);ctx.quadraticCurveTo(x*1.08,0,x*.9,7.6);}ctx.lineCap='round';ctx.strokeStyle=K[5];ctx.lineWidth=2.2;ctx.stroke();
  if(!v.bk){mfCheeks(v,0,1,8.4,6.4,'rgba(60,170,110,.4)',.85,-.24);mfEyes(v,0,.4,8.4,6.4,{az:.46,iris:'#1c8a5a',w:2.1,h:2.9});mfMouth(v,0,1,8.4,6.4,-.42,'#17402c');}else mfDot(0,2.4,2.4,3.4+sw*.3,'#ffffff');
  mfShape([[-10.4,-6.4],[-7,-9.6,-3,-13.6],[0,-15,3,-13.6],[7,-9.6,10.4,-6.4],[0,-4.4,-10.4,-6.4]],K,[-7,-13,7,-5],1.1);mfShape([[-9.6,7],[0,8.8,9.6,7],[8.6,10.6],[0,12.4,-8.6,10.6]],K,[-7,7,7,11],1.1);ctx.restore();
  for(let i=0;i<2;i++){const u=(v.t*.4167+i*.5)%1,g=ctx.globalAlpha;ctx.globalAlpha=g*(1-u);mfDot((i?13:-12)+Math.sin(u*6)*1.8,fy+8-u*20,1.4,1.4,E);ctx.globalAlpha=g;}};

// Barrow Hound: a black hound in a bone collar, rib marks in pale blue, ghost light on its tail
MFN.barrowhound=v=>{const C=mfR('#585a74'),D=mfR('#3a3a52'),M=mfR('#8c90aa'),B=mfR('#f0ead8'),G=mfR('#8cd8ff');mfHound(v,{C,D,M,iris:'#7ae0ff',paw:D,
  ear:k=>{mfShape([[-3,1.6],[-3.4,-5,-1.2,-10],[.4,-7],[2,-7.4],[3,-3,3,1.6]],C,[-3,-9,3,1],1);if(!v.bk){haPath([[-1.6,.8],[-1.8,-3.6,-.8,-6.2],[1.2,-3.4,1.6,.8]]);ctx.fillStyle='#8a6a92';ctx.fill();}},
  tail:(x,y,s,z,w)=>{const X=x-s*8+w*2*z,Y=y-4+w*(1-z);for(const [c,l] of [[C[5],4.8],[C[2],3.3]])haL([[x+s*2,y+1],[x-s*5,y+1,X,Y]],c,l);mfShape([[X-3.2,Y+1.4],[X-5,Y-4,X-s*2-1,Y-6.4],[X-s*4+w,Y-9.6,X-s*4+w,Y-13],[X+5,Y-6,X+3.2,Y+1.4],[X,Y+3.6,X-3.2,Y+1.4]],G,[X,Y-11,X,Y+3],.95);mfDot(X,Y-1,1.7,2.4,'#fff');},
  back:(bx,by,RX,s,z)=>{ctx.beginPath();for(const u of [-.36,-.02,.32]){const x=bx+u*RX;ctx.moveTo(x-s,by-4.6);ctx.quadraticCurveTo(x+s*2.4+(z>.7?u*4:0),by-.4,x-s*.8,by+3.4);}ctx.lineCap='round';ctx.strokeStyle=G[2];ctx.lineWidth=1.7;ctx.stroke();mfSpikes([-.6,-.22,.18,.56].map(u=>[bx+u*RX,by-6.4+Math.abs(u)*2.4,-1.57+u*.4-s*.2,4.6,2]),D,.9);},
  neck:(x,y,s,z)=>{for(const [c,w] of [[C[5],10.6],[C[2],8.6]])haL([[x-s*1.4,y+2],[x+s*2.6,y-3]],c,w);if(!v.bk){const X=x+s*2,r=.5+z*.5;mfSpikes([-1,-.35,.35,1].map(k=>[X+k*5*r,y+3.4+(1-k*k)*1.8,1.57-k*.3,4,1.4]),B,.7);haL([[X-5.4*r,y+2.6],[X,y+5.6,X+5.4*r,y+2.6]],'#8a4a4a',2.4);}},
  mark:(x,y,s,z)=>{const u=s*2.6;ctx.beginPath();ctx.arc(x+u,y-4.4,1.9,.9,5.4);ctx.lineCap='round';ctx.strokeStyle=G[1];ctx.lineWidth=1.3;ctx.stroke();}});};

// Bog Wight: a tall mossy cloak, two green eyes far inside the hood, a crooked staff with a marsh light
MFN.bogwight=v=>{const C=mfR('#6f8a62'),D=mfR('#4c6448'),L=mfR('#a0f060'),W=mfR('#8a6242'),M=mfR('#8cc452'),s=v.sn,z=Math.abs(v.cs),st=v.go?Math.sin(v.w):0,fy=-21-(v.go?Math.abs(st)*1.3:-v.br*.4),sw=Math.sin(v.t*2.618+v.ph),E=v.al?'#ffc04a':'#b4ff6a';mfShadow(12.5,4.8);
  const arm=k=>{const a=v.th+k*1.2,x=Math.sin(a),c=Math.cos(a),staff=k>0,e=x<0?-1:1,X=x*12.4+s*3+(staff?e*3.4:0),Y=fy+4.6+c*2-(v.al&&staff?5:v.br*.5);
      if(staff){const T=Y-22;for(const [q,w] of [[W[5],4.2],[W[2],2.6]]){ctx.beginPath();ctx.moveTo(X-s,Y+16);ctx.lineTo(X,Y-4);ctx.lineTo(X-e*1.4,T+4);ctx.quadraticCurveTo(X-e*2,T-3,X+e*3,T-2.4);ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=q;ctx.lineWidth=w;ctx.stroke();}const g=ctx.globalAlpha;ctx.globalAlpha=g*.32;mfDot(X+e*3,T+3.4,6.6,6.6,L[1]);ctx.globalAlpha=g;mfBall(X+e*3,T+3.4,3.1+sw*.2,3.2,L,.95);mfDot(X+e*3-.8,T+2.4,1,.9,'#fff');}
      mfBall(X+x,Y+1,2.6,2.4,mfR('#c8d8a4'),.95);mfShape([[x*7,fy-4],[(x*7+X)/2,fy-4,X+x*1.6,Y-3],[X+x*2.8,Y+2],[X+x*.4,Y+7],[X-x*2,Y+5],[X-x*4.4,Y+7.6,x*6,fy+5]],D,[x*6,fy-3,X,Y+5],1.05);},F=k=>Math.cos(v.th+k*1.2)<-.02;for(const k of [-1,1])if(F(k))arm(k);
  const b=-1.6,l=-s*(v.go?3:0)+st*1.2;mfShape([[-8,fy-4],[-11.6,fy+7,-13+l*.3,b],[-9.6+l,b-2.4],[-7+l,b+2],[-3.4+l,b-1.4],[0+l,b+2.6],[3.6+l,b-1.4],[7+l,b+2],[9.8+l,b-2],[13+l*.3,b],[11.6,fy+7,8,fy-4]],C,[-8,fy-3,9,fy+17],1.12);
  ctx.beginPath();for(const [a,q] of [[-4,-6.4],[4.4,6]]){ctx.moveTo(a,fy+3);ctx.quadraticCurveTo(a*1.3,fy+10,q+l*.5,b-4.6);}ctx.strokeStyle=C[4];ctx.lineWidth=1.3;ctx.stroke();
  for(const [a,e] of [[-.9,-.5],[2.4,-.2],[1.2,-.8]]){const q=mfAt(v,a,e,10.4,12,0,fy+6);if(q[2]>-.1&&Math.cos(v.th+a)>.1)mfShape([[q[0]-3.4,q[1]],[q[0]-2,q[1]-2.6,q[0],q[1]-2.4],[q[0]+2.4,q[1]-2.6,q[0]+3.4,q[1]],[q[0]+2.4,q[1]+3,q[0]+1.2,q[1]+.8],[q[0],q[1]+4,q[0]-1.2,q[1]+.8],[q[0]-2.6,q[1]+2.6,q[0]-3.4,q[1]]],M,[q[0],q[1]-2,q[0],q[1]+3],.85);}
  const hx=s*2,hy=fy-10,tx=hx-s*6;mfShape([[hx-10,hy+5],[hx-11.4,hy-7,hx-4,hy-9.8],[tx-1,hy-13.4],[tx+2,hy-13],[hx+4.4,hy-9.4],[hx+11.4,hy-6,hx+10,hy+5],[hx+6,hy+9.6,hx,hy+9.6],[hx-6,hy+9.6,hx-10,hy+5]],C,[hx-8,hy-9,hx+8,hy+7],1.12);{const q=mfAt(v,-.6,1.15,9,10,hx,hy);mfDot(q[0],q[1],3.4,1.7,M[5]);mfDot(q[0],q[1]-.2,2.6,1.1,M[2]);}
  if(!v.bk){const c=Math.max(.6,v.cs),x=hx+s*3.4;mfBall(x,hy+.8,7.6*c+.4,7,mfR('#26342a'),1);if(!MF.white)mfDot(x,hy+1.2,6.4*c,5.8,'#16241c');const sh=!v.al&&(v.t+v.ph*7)%3.7<.13;
    for(const k of [-1,1]){const e=mfAt(v,k*.44,-.02,8,6.4,hx,hy+.4),q=Math.cos(v.th+k*.44);if(q<.1)continue;const w=2.4*Math.min(1,.4+q*.65);if(sh){haL([[e[0]-w,e[1]],[e[0]+w,e[1]]],E,1.1);continue;}ctx.save();ctx.translate(e[0],e[1]);ctx.rotate(k*(v.al?.5:-.12));mfDot(0,0,w,v.al?2:2.6,E);mfDot(0,.2,w*.5,v.al?1:1.4,'#ffffff');ctx.restore();}}
  else haL([[hx,hy-8],[hx+s,hy,hx,hy+7]],C[4],1.3);for(const k of [-1,1])if(!F(k))arm(k);};

// Gallows Raven: a glossy black raven, a scrap of rope round its neck, purple sheen on the wings
MFN.gallowsraven=v=>{const C=mfR('#4a4a66'),W=mfR('#3c3a58'),Y=mfR('#a8a4b4'),R=mfR('#e0c08a'),V='#8a70d0';mfBird(v,{C,W,Y,iris:'#ff5a4a',bl:6,bw:2.6,
  wing:()=>{mfShape([[-2,-3],[7,-8.4,14,-6.8],[21,-5.4,25.4,-.6],[21.4,-.4],[22.4,3],[17.8,2],[17.8,5.4],[13.4,4],[12.2,7.6],[8,6],[5.6,9],[2,7,-2,-3]],W,[0,-6,14,8],1.05);haL([[2,-2],[9,-5.4,18,-3]],V,1.6);ctx.beginPath();for(const [a,b,c,d] of [[7,.6,8.4,5],[11.6,-.6,13.2,3.4],[16,-1.6,17.8,1.6]]){ctx.moveTo(a,b);ctx.lineTo(c,d);}ctx.strokeStyle=W[5];ctx.lineWidth=1.1;ctx.stroke();},
  tail:(x,y,e)=>mfShape([[x-2.8,y-3],[x-4.8+e,y+6],[x-1.6+e,y+5.4],[x+e,y+8],[x+1.6+e,y+5.4],[x+4.8+e,y+6],[x+2.8,y-3]],W,[x-3,y-2,x+3,y+6],1),
  chest:(y,s,z)=>{haL([[-7.4,y-2.4],[s*1.6,y+2.4,7.4,y-2.4]],R[5],4);haL([[-7.2,y-2.5],[s*1.6,y+2.2,7.2,y-2.5]],R[2],2.4);if(!v.bk){const q=mfAt(v,.75,0,6,1,0,y-.4);haL([[q[0],q[1]],[q[0]+Math.sin(v.t*2.618)*.8,q[1]+6]],R[5],3.2);haL([[q[0],q[1]],[q[0]+Math.sin(v.t*2.618)*.8,q[1]+5.8]],R[2],1.7);}},
  crest:(x,y,s,z)=>mfSpikes([-.7,-.1,.5].map(d=>[x-s*3+d*4*Math.max(.4,z),y-5.6,-1.57-s*.7+d*.6*z,5.6,2]),C,.95),
  head:(x,y)=>mfGlint(x-3.6,y-4.4,2.4,1.1,-.5,.32)});};
MF.rig.add('barrowhound');
if(typeof PB_BOX!=='undefined')Object.assign(PB_BOX,{saltwing:[36,45,5],driftgolem:[23,44,7],coralsiren:[20,51,7],reefstalker:[26,35,8],barnaclebrute:[27,36,8],moorlantern:[24,51,5],barrowhound:[26,44,7],bogwight:[28,53,6],gallowsraven:[33,48,5]}); // measured
