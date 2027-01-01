"use strict";
/* ================= how a companion looks: grown shapes, things it wears, its own way to sleep (v2.3.825, owner request: pet ideas 3, 5, 7) =================
   Everything is drawn inside the pet's own drawing (MFN, js/mobnew*.js), in its own space, so it turns, hops and breathes with it.
   A pet body w with w.orn={st,ac,shut} is drawn live (js/posebook.js and js/slowmobs.js let it through):
     st  0, 1 (from Lv 5), 2 (Lv 10): what grows on it; ac: what it wears (PET_ACC); shut: its eyes are closed.
   PLK_HEAD gives each kind's head: [x, y, half its width, how far up its top is, how far down its neck is]. Looks only. */
const PLK_Q=(v,RX,k=0)=>-v.sn*4.6+v.sn*(RX+k),PLK_RUN=v=>v.go?Math.sin(v.w):0;
const PLK_HOUND=v=>{const RX=8.8+Math.abs(v.sn)*4.8,r=PLK_RUN(v),by=-16.4-(v.go?Math.abs(r)*1.5:-v.br*.3);return {h:[-v.sn*4.4+v.sn*(RX+1.8),by-8+v.cs*1.8+(v.al?2.4:r*.6),7.8,7.4,6.6],b:[-v.sn*4.4,by,RX,7]};};
const PLK_BUG=(rx,ry)=>v=>{const s=v.sn,y=-5.4+(v.go?Math.abs(Math.sin(v.w*2))*-.8:v.br*.25),RX=rx*(.84+.16*Math.abs(s)),bx=-s*3.4;return {h:[bx+s*(RX+1),y-1.6+v.cs*4.4,7.4,6.8,5],b:[bx,y,RX,ry],hid:1};};
const PLK_FLY=v=>-23-Math.sin(v.t*(v.go?12:9)+v.ph-.8)*2;
const PLK_HEAD={
  sproutling:()=>({h:[0,-10,10.6,10.4,6.4],b:[0,-10,12,12]}),
  hopper:v=>({h:[v.sn*5,-20.5+(v.go?-Math.cos(v.w)*1.2:v.br*.5)+(v.bk?1.5:0),10,7.4,8],b:[-v.sn*4.6,-9.4,10,8]}),
  mossbug:PLK_BUG(14.5,13),scarab:PLK_BUG(15,13.6),
  thornling:()=>({h:[0,-14,11.4,10,8.6],b:[0,-14,12,11.4]}),
  greylupe:v=>{const RX=9.6+Math.abs(v.sn)*4.4,by=-14.4-(v.go?Math.abs(Math.sin(v.w))*1.4:-v.br*.3);return {h:[PLK_Q(v,RX,1.4),by-6.4+v.cs*1.8+(v.al?1.6:PLK_RUN(v)*.6),8,7.6,6.4],b:[-v.sn*4.6,by,RX,7.8]};},
  mushcap:v=>({h:[0,-7.6,9.2,0,4],top:[0,-32+v.br*.25,11],b:[0,-15.6,20,16]}),
  cavebat:v=>({h:[v.sn*3,PLK_FLY(v)-5.6+v.cs*.8,7.6,7,6],b:[-v.sn*1.6,PLK_FLY(v)+1.6,6,6.6]}),
  frostwisp:v=>{const y=-20+Math.sin(v.t*2.618+v.ph)*2;return {h:[0,y-1,10.4,10,7.6],b:[0,y,12,11]};},
  prismmoth:v=>{const y=-27+Math.sin(v.t*2.618+v.ph)*2.4;return {h:[-v.sn*1.5+v.sn*4.4,y-6.4+v.cs*.8,6.8,6.4,5.4],b:[-v.sn*1.5,y+2,12,8]};},
  glasslynx:PLK_HOUND,magmahound:PLK_HOUND,
  gloamstag:v=>{const RX=9+Math.abs(v.sn)*4,by=-20-(v.go?Math.abs(Math.sin(v.w))*1.8:-v.br*.3);return {h:[PLK_Q(v,RX,2.8),by-13+v.cs*1.6+(v.al?3:v.br*.3),6.8,6.4,9],b:[-v.sn*4.6,by,RX,7.6]};},
  frostbeak:v=>{const by=-14-(v.go?Math.abs(PLK_RUN(v))*1.4:-v.br*.35);return {h:[v.sn*1.6,by-11,9,7,7],b:[0,by,10,10]};},
  starshard:v=>{const y=-21+Math.sin(v.t*2.618+v.ph)*1.8;return {h:[0,y+1,9.4,10.4,7.4],b:[0,y,11,13]};},
};

/* ---- parts that grow ---- */
const PLK={
  flower:(x,y,r,c)=>mfFlower(x,y,r,c,'#5a2438'),
  // blossoms on a ball: [turn, height, size]
  blooms:(v,b,L,c)=>{for(const [a,e,r] of L){const q=mfAt(v,a,e,b[2]*.95,b[3]*.95,b[0],b[1]);if(q[2]>.08)PLK.flower(q[0],q[1],r,c);}},
  horns:(v,h,l,c)=>{const z=Math.max(.35,Math.abs(v.cs)),R=mfR(c);for(const k of [-1,1]){const x=h[0]+k*4.4*z-v.sn*1.2,y=h[1]-h[3]+1;mfShape([[x-1.7,y+.6],[x+k*1.2*z-1,y-l*.55,x+k*3.4*z-v.sn*1.6,y-l],[x+k*2.4*z+1,y-l*.4,x+1.7,y+.6]],R,[x-2,y-l,x+2,y],.9);}},
  antlers:(v,h,l,c)=>{const z=Math.max(.35,Math.abs(v.cs)),R=mfR(c);for(const [k2,w] of [[R[5],3.1],[R[1],1.7]])for(const k of [-1,1]){const x=h[0]+k*3*z-v.sn*1.4,y=h[1]-h[3]+1,X=x+k*4.6*z-v.sn*2,Y=y-l;haL([[x,y],[x+k*4.4*z,y-l*.3,X,Y]],k2,w);haL([[x+k*2.6*z,y-l*.42],[x+k*6.8*z-v.sn,y-l*.62]],k2,w);}},
  gems:(v,h,n,l,c,e=.95)=>{const R=mfR(c),L=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,x=h[0]+u*h[2]*.62-v.sn*1.4;L.push([x,h[1]-h[3]*e+Math.abs(u)*1.6,-1.57+u*.5-v.sn*.25,l*(1-Math.abs(u)*.35),l*.25]);}mfGems(L,R,.85);},
  // little things that circle it; drawn twice, the far half before the body
  orbit:(v,b,n,c,back,kind)=>{const g=ctx.globalAlpha;for(let i=0;i<n;i++){const a=v.t*1.5+i*MF.TAU/n,Y=Math.sin(a);if((Y<0)!==back)continue;const x=b[0]+Math.cos(a)*(b[2]+6.4),y=b[1]+4+Y*5+Math.sin(v.t*2+i)*1.4;
      if(kind==='star'){ctx.globalAlpha=g;PLK.star(x,y,3,c);}else if(kind==='gem')mfGems([[x,y+2.6,-1.57+Math.cos(a)*.3,5.6,1.6]],mfR(c),.8);else{ctx.globalAlpha=g*.35;mfDot(x,y,3.2,3.2,c);ctx.globalAlpha=g;mfDot(x,y,1.5,1.5,c);mfDot(x-.4,y-.4,.6,.6,'#fff');}}ctx.globalAlpha=g;},
  star:(x,y,r,c,o='#6a4a10')=>{ctx.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.571,q=i%2?r*.46:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}ctx.closePath();ctx.strokeStyle=o;ctx.lineWidth=1.3;ctx.stroke();ctx.fillStyle=c;ctx.fill();},
  halo:(v,h,c,up=7)=>{const y=h[1]-h[3]-up+Math.sin(v.t*2)*.6,x=h[0]-v.sn*1.4;for(const [k,w] of [['rgba(90,60,10,.75)',3.1],[c,1.8]]){ctx.beginPath();ctx.ellipse(x,y,7.4,2.3,0,0,7);ctx.strokeStyle=k;ctx.lineWidth=w;ctx.stroke();}},
  disc:(v,h,r,c)=>{const x=h[0]+v.sn*4.4,y=h[1]-h[3]-9.4,g=ctx.globalAlpha;ctx.globalAlpha=g*.35;mfDot(x,y,r*1.9,r*1.9,c);ctx.globalAlpha=g;ctx.beginPath();for(let i=0;i<8;i++){const a=i*.785+v.t*.6;ctx.moveTo(x+Math.cos(a)*(r+1),y+Math.sin(a)*(r+1));ctx.lineTo(x+Math.cos(a)*(r+3),y+Math.sin(a)*(r+3));}ctx.lineCap='round';ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.stroke();mfBall(x,y,r,r,mfR(c),.95);},
  spines:(v,b,n,l,c)=>{const L=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1)*1.3-.65:0;L.push([b[0]+u*b[2],b[1]-b[3]*Math.sqrt(1-u*u*.8)+1,-1.57+u*.5-v.sn*.35,l*(1-Math.abs(u)*.4),l*.3]);}mfGems(L,mfR(c),.85);},
  flames:(v,b,n,r)=>{for(let i=0;i<n;i++){const u=n>1?i/(n-1)*1.2-.6:0;mfFlame(b[0]+u*b[2],b[1]-b[3]+1.6+Math.abs(u)*1.8,r*(1-Math.abs(u)*.3),v.t+i*.33,-v.sn*2.4);}},
  // (v2.3.826, owner: these three changed too little seen from the front) behind the head, so it frames the face from every side
  mane:(v,h,rad,n,cols,y=1)=>{const x=h[0]-v.sn*2.6,z=.8+.2*Math.abs(v.cs);cols.forEach((c,i)=>{const P=[],q=rad*(1-i*.2);for(let j=0;j<=n*2;j++){const a=j/(n*2)*MF.TAU-1.571+i*.2,w=(j%2?.83:1+.05*Math.sin(v.t*2.2+j*1.7))*q;P.push([x+Math.cos(a)*w*z,h[1]+y+Math.sin(a)*w*.94]);}mfShape(P,mfR(c),[x-q,h[1]-q,x+q,h[1]+q],i?.6:1.05);});},
  rays:(v,h,n,l,c,a0=-3.5,a1=.36)=>{const x=h[0]-v.sn*2,L=[];for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1),k=i%2?.74:1;L.push([x+Math.cos(a)*h[2]*.7,h[1]+1+Math.sin(a)*h[3]*.7,a,(l+h[2]*.3)*k,l*.25]);}mfGems(L,mfR(c),.9);},
  blaze:(v,h,n,r0)=>{const x=h[0]-v.sn*2.4,L=[];for(let i=0;i<n;i++){const u=i/(n-1)*2-1;L.push([u,r0*(1.1-Math.abs(u)*.34)]);}L.sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]));for(const [u,r] of L)mfFlame(x+u*(h[2]+2.6),h[1]-h[3]*.5*(1-u*u)+Math.abs(u)*5.4,r,v.t+u*.7,u*2.2-v.sn*2);},
  // more tails: fans out behind, tips in another colour
  tails:(v,b,n,l,c,tip)=>{const q=mfAt(v,Math.PI,.2,b[2],b[3],b[0],b[1]),R=mfR(c),T=mfR(tip);for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,a=-1.571+u*.95-v.sn*.75+Math.sin(v.t*2.2+i)*.07,C=Math.cos(a),D=Math.sin(a),f=(d,w)=>[q[0]+C*d-D*w,q[1]+D*d+C*w];
    mfShape([f(0,-2.2),[...f(l*.3,-7),...f(l*.72,-4.8)],[...f(l*.9,-3.4),...f(l,-.6)],[...f(l*.96,3.6),...f(l*.7,4.8)],[...f(l*.3,6.4),...f(0,2.2)]],R,[q[0]-4,q[1]-l,q[0]+4,q[1]],1);mfShape([f(l*.68,-4.3),[...f(l*.9,-3),...f(l,-.6)],[...f(l*.94,3.2),...f(l*.68,4.2)],f(l*.76,1.6),f(l*.64,0),f(l*.76,-1.8)],T,[q[0]-3,q[1]-l,q[0]+3,q[1]-l*.6],.6);}},
  moon:(v,h,c)=>{if(v.bk)return;const q=mfAt(v,0,.62,h[2],h[3],h[0],h[1]);ctx.beginPath();ctx.arc(q[0],q[1],2,.9,5.4);ctx.strokeStyle=c;ctx.lineWidth=1.3;ctx.lineCap='round';ctx.stroke();},
  babies:(v,b,L)=>{const W=mfR('#fbf0da'),C=mfR('#e8503e');for(const [a,e,r] of L){const q=mfAt(v,a,e,b[2]*.8,b[3],b[0],b[1]);if(q[2]<.08)continue;const x=q[0],y=q[1];mfShape([[x-r*.34,y+.8],[x-r*.3,y-r],[x+r*.3,y-r],[x+r*.34,y+.8]],W,[x-1,y-r,x+1,y],.8);mfShape([[x-r,y-r*.8],[x-r*.9,y-r*2.1,x+r*.9,y-r*2.1,x+r,y-r*.8],[x,y-r*.4,x-r,y-r*.8]],C,[x-r,y-r*2,x+r,y-r*.6],.85);mfDot(x-r*.2,y-r*1.35,r*.22,r*.18,W[1]);}},
  tree:(v,b,y)=>{const x=b[0],T=mfR('#8a5a34'),G=mfR('#7ccb4e');haL([[x,y+3],[x+v.br*.3,y-6]],T[5],3.4);haL([[x,y+3],[x+v.br*.3,y-6]],T[2],2);for(const [a,c,r] of [[-3.6,-7,4],[3.6,-7.4,4],[0,-11,4.8]])mfBall(x+a+v.br*.3,y+c,r,r*.88,G,.9);for(const [a,c] of [[-4,-8],[2.6,-5.8],[1,-12.4],[5,-8.6]])PLK.flower(x+a+v.br*.3,y+c,2.3,'#ffb4d4');},
};
// kind: f(v, a, stage, back half?, head free?)
// (the second pass has bk false; things on the back are drawn in the first one unless it walks away: then they lie over the body)
const PLK_GROW={
  sproutling:(v,a,n,bk,hat)=>{if(bk||!hat)return;const x=v.br*1.2-(v.go?Math.cos(v.w*2)*1.4:0),y=-32.4;if(n>1)for(const k of [-1,1])PLK.flower(x+k*6.4,y+2.6,3.4,'#ffe08a');PLK.flower(x,y,n>1?6.6:4.4,n>1?'#ff8ac0':'#ffc4de');},
  hopper:(v,a,n,bk,hat)=>{if(bk)return;if(!v.bk){const q=mfAt(v,0,-.1,a.b[2]*.85,a.b[3],a.b[0]+v.sn*2,a.b[1]-2.4);mfCloud(q[0],q[1],3.4,2,7,2.5,mfR('#fffaf0'),1.5);}if(n>1&&hat)PLK.antlers(v,a.h,10,'#d8a860');},
  mossbug:(v,a,n,bk)=>{if(bk)return;PLK.blooms(v,a.b,n>1?[[.8,.7,3],[-.9,.7,3],[2.4,.8,3],[-2.3,.8,3]]:[[.7,.95,3.2],[-1,.9,3],[2.6,1,3.2]],'#ff9ac8');if(n>1)PLK.tree(v,a.b,a.b[1]-a.b[3]-1);},
  thornling:(v,a,n,bk)=>{if(bk)return;PLK.blooms(v,a.b,n>1?[[.95,.7,3.6],[-1,.75,3.6],[2.1,.6,3.6],[-2.2,.5,3.4],[3.1,.8,3.6],[1.5,-.35,3],[-1.6,-.3,3]]:[[1,.75,3],[-1.1,.7,2.8],[2.6,.7,3],[-2.5,.6,2.8]],n>1?'#ff5a78':'#ffb0c4');},
  greylupe:(v,a,n,bk)=>{if(bk){PLK.tails(v,a.b,n>1?3:2,n>1?21:18,n>1?'#86a8e6':'#8f98aa',n>1?'#f0f8ff':'#eef0f4');PLK.mane(v,a.h,n>1?17.4:14.6,n>1?12:11,n>1?['#8fb6f4','#e2f0ff']:['#e6eaf2','#b4bccb'],2.4);}if(bk!==v.bk)PLK.spines(v,a.b,n>1?5:3,n>1?9:6.4,n>1?'#9fc4ff':'#c6cede');if(!bk)PLK.moon(v,a.h,n>1?'#6fa8ff':'#eef4ff');},
  mushcap:(v,a,n,bk)=>{if(n>1)PLK.orbit(v,[0,-20,16,0],5,'#ffe88a',bk);if(bk)return;PLK.babies(v,a.b,n>1?[[.75,.8,4.4],[-.9,.7,4],[2.5,.8,4.2],[-2.4,.7,4]]:[[.8,.75,3.6],[-2.3,.8,3.6]]);},
  cavebat:(v,a,n,bk,hat)=>{if(n>1)PLK.orbit(v,a.b.map((q,i)=>i===2?13:q),3,'#c890ff',bk);if(!bk&&hat)PLK.horns(v,a.h,n>1?8.6:5.2,n>1?'#ffcf55':'#e8dcc8');},
  scarab:(v,a,n,bk,hat)=>{if(bk!==v.bk)PLK.spines(v,a.b,n>1?5:3,n>1?7.4:5.6,'#ffcf55');if(!bk&&n>1&&hat&&!v.bk)PLK.disc(v,a.h,4,'#ffb43c');},
  frostwisp:(v,a,n,bk,hat)=>{if(n>1)PLK.orbit(v,[a.b[0],a.b[1]+2,11,0],5,'#e8fbff',bk);if(!bk&&hat)PLK.gems(v,a.h,n>1?5:3,n>1?10:7,'#c8f2ff',.72);},
  prismmoth:(v,a,n,bk,hat)=>{if(n>1)PLK.orbit(v,a.b,4,'#8ee0f0',bk,'gem');if(!bk&&hat&&!v.bk)PLK.gems(v,a.h,n>1?3:1,n>1?6:5,'#ffd86a',.8);},
  glasslynx:(v,a,n,bk,hat)=>{if(bk){if(n>1)PLK.rays(v,a.h,11,13,'#7fb8ff',-3.75,.61);PLK.rays(v,a.h,n>1?8:7,n>1?8.6:8,n>1?'#d8f8ff':'#a8e4ff',-3.5,.36);}if(bk!==v.bk)PLK.spines(v,a.b,n>1?5:3,n>1?11:8.4,'#b8f0ff');if(!bk&&n>1&&hat)PLK.gems(v,a.h,3,8,'#8ee8ff',.9);},
  gloamstag:(v,a,n,bk,hat)=>{if(n>1)PLK.orbit(v,a.b,4,'#d8c0ff',bk);if(bk||!hat)return;const z=Math.max(.4,Math.abs(v.cs));for(const [k,x,y] of n>1?[[-1,8,13],[1,8,13],[-1,4,7],[1,4,7],[-1,11,8],[1,11,8]]:[[-1,8,12],[1,8,12]])PLK.flower(a.h[0]+k*x*z-v.sn*3,a.h[1]-a.h[3]-y+2,n>1?3:2.6,n>1?'#ffd0f4':'#e8d8ff');},
  frostbeak:(v,a,n,bk,hat)=>{if(n>1)PLK.orbit(v,a.b,4,'#e8fbff',bk);if(!bk&&hat)PLK.gems(v,a.h,n>1?5:3,n>1?11:8.4,n>1?'#9ff0ff':'#8ce0f8',.85);},
  magmahound:(v,a,n,bk,hat)=>{if(bk){PLK.blaze(v,a.h,n>1?7:5,n>1?6.6:4.6);if(n>1)PLK.mane(v,a.h,12.6,11,['#d8481c','#ffb03a'],2);}if(bk!==v.bk)PLK.flames(v,a.b,n>1?5:3,n>1?5.6:4.4);if(!bk&&hat)PLK.horns(v,a.h,n>1?11:6.4,n>1?'#ffcf7a':'#e8dcc8');},
  starshard:(v,a,n,bk,hat)=>{PLK.orbit(v,[a.b[0],a.b[1]+5,13,0],n>1?5:3,n>1?'#ffe27a':'#fff4c0',bk,'star');if(!bk&&n>1&&hat)PLK.halo(v,a.h,'#ffe27a',8);},
};

/* ---- things it wears: drawn in the head's space, a head 9 wide ---- */
const PLK_TIE=(v,R,x,y,r,tail)=>{haL([[x-r,y-1.6],[x+v.sn,y+(v.bk?-.4:2),x+r,y-1.6]],R[5],4.6);haL([[x-r+.2,y-1.8],[x+v.sn,y+(v.bk?-.6:1.8),x+r-.2,y-1.8]],R[2],3);if(tail&&!v.bk){const q=mfAt(v,.6,0,r*.9,2,x,y),w=Math.sin(v.t*2.618+v.ph)*.9-(v.go?v.sn*2:0);mfShape([[q[0]-1.9,q[1]],[q[0]+1.9,q[1]],[q[0]+2.4+w,q[1]+7],[q[0]+.4+w,q[1]+6],[q[0]-1.8+w,q[1]+7.4]],R,[q[0]-2,q[1],q[0]+2,q[1]+7],.9);}};
const PET_ACC={
  bow:{n:'Red Bow',th:'โบว์แดง',g:1500,top:1,draw(v,t){const R=mfR('#f0445c'),x=t+3.6*v.cs-v.sn*2.4,y=-.6;for(const k of [-1,1])mfShape([[x,y],[x+k*3,y-4.4,x+k*6.4,y-3.4],[x+k*7,y,x+k*6,y+3],[x+k*3,y+3.2,x,y]],R,[x-5,y-4,x+5,y+3],.95);mfBall(x,y-.2,1.9,1.9,R,.9);}},
  bell:{n:'Bell Collar',th:'ปลอกคอกระดิ่ง',g:1500,neck:1,draw(v){PLK_TIE(v,mfR('#3f8ae0'),0,0,7.4);if(v.bk)return;const G=mfR('#ffcf4a'),x=v.sn*6,y=3.4;mfBall(x,y,2.9,2.9,G,.95);haL([[x-2.2,y+.5],[x+2.2,y+.5]],G[5],.9);mfDot(x,y+1.5,.7,.9,G[5]);}},
  flowers:{n:'Flower Crown',th:'มงกุฎดอกไม้',g:3000,top:1,draw(v,t){const G=mfR('#58a844');haL([[t-7.2,.8],[t,3.2,t+7.2,.8]],G[5],2.6);haL([[t-7.2,.8],[t,3.2,t+7.2,.8]],G[2],1.4);['#ff9ac8','#fff2a8','#b8d8ff','#ffb48a','#e0b8ff','#ffffff','#ff9ac8','#ffe08a'].map((c,i)=>[v.th+i*.785,c]).filter(q=>Math.cos(q[0])>-.15).sort((a,b)=>Math.cos(a[0])-Math.cos(b[0])).forEach(([a,c])=>PLK.flower(t+Math.sin(a)*7.2,.4+Math.cos(a)*1.9,2.9,c));}},
  scarf:{n:'Warm Scarf',th:'ผ้าพันคอ',g:3000,neck:1,draw(v){PLK_TIE(v,mfR('#3fae8a'),0,0,7.8,1);}},
  straw:{n:'Straw Hat',th:'หมวกฟาง',g:5000,top:1,draw(v,t){const S=mfR('#ecc874'),B=mfR('#e0485a');mfBall(t,1,11.4,3.2,S,1);mfShape([[t-6,.4],[t-6.2,-7.4,t,-7.6],[t+6.2,-7.4,t+6,.4],[t,2.4,t-6,.4]],S,[t-5,-7,t+6,1],1);haL([[t-5.9,-.9],[t,1.2,t+5.9,-.9]],B[5],3);haL([[t-5.7,-1],[t,1,t+5.7,-1]],B[2],1.9);}},
  glasses:{n:'Round Glasses',th:'แว่นกลม',g:5000,face:1,draw(v,t,a){if(v.bk)return;const P=[];for(const k of [-1,1]){const q=mfAt(v,k*a.az,.06,a.rx,a.ry,0,0),z=Math.cos(v.th+k*a.az);if(z<.1)continue;const w=3.9*Math.min(1,.4+z*.66);P.push([q[0],q[1]]);ctx.beginPath();ctx.ellipse(q[0],q[1],w,3.9,0,0,7);ctx.fillStyle='rgba(190,235,255,.28)';ctx.fill();ctx.strokeStyle='#3a2a1c';ctx.lineWidth=1.9;ctx.stroke();ctx.strokeStyle='#ffcf55';ctx.lineWidth=.9;ctx.stroke();}if(P.length>1)haL([[P[0][0]+3*v.cs,P[0][1]-.6],[P[1][0]-3*v.cs,P[1][1]-.6]],'#3a2a1c',1.3);}},
  wizard:{n:'Wizard Hat',th:'หมวกพ่อมด',g:12000,top:1,draw(v,t){const C=mfR('#6a4ac0'),w=v.br*.5-v.sn*3;mfBall(t,1,10.6,2.9,C,1);mfShape([[t-6,.4],[t-3.6,-7,t-1+w*.5,-12],[t+w,-15,t+3.4+w,-15.4],[t+2.6+w*.5,-9,t+6,.4],[t,2.4,t-6,.4]],C,[t-5,-12,t+6,1],1);haL([[t-5.7,-.8],[t,1.2,t+5.7,-.8]],'#3a2410',2.8);haL([[t-5.6,-.9],[t,1.1,t+5.6,-.9]],'#ffcf55',1.7);if(!v.bk)PLK.star(t+.6+v.sn*2,-5.4,2.3,'#ffe27a');}},
  crown:{n:'Gold Crown',th:'มงกุฎทอง',g:30000,top:1,draw(v,t){const G=mfR('#ffcf4a'),P=[[t-6.4,1]];for(let i=0;i<=6;i++)P.push([t-6.8+i*2.267,i%2?-3:-7.6]);P.push([t+6.4,1],[t,3.2,t-6.4,1]);mfShape(P,G,[t-6,-7,t+6,2],1.05);for(const i of [-.9,0,.9]){const a=v.th+i,z=Math.cos(a);if(z>.1)mfDot(t+Math.sin(a)*5.4,-.2+z*1.2,1.3*z+.3,1.4,i?'#4ab4ff':'#ff4a6a');}for(const i of [0,2,4,6])mfDot(t-6.8+i*2.267,-8.1,1.1,1.1,G[1]);}},
};
function plkWear(v,a,id){const A=PET_ACC[id],h=a.h;if(!A)return;ctx.save();let k=h[2]/9,t=-v.sn*1.2;
  if(A.top){const T=a.top||[h[0],h[1]-h[3],h[2]];k=Math.max(.78,T[2]/9);ctx.translate(T[0],T[1]+1);}
  else if(A.neck)ctx.translate(h[0]-v.sn*2.4,h[1]+h[4]);else ctx.translate(h[0],h[1]);
  ctx.scale(k,k);A.draw(v,t,{az:.5,rx:h[2]/k,ry:h[2]*.82/k});ctx.restore();}
addEventListener('load',()=>{if(typeof MFN==='undefined')return;for(const id in PLK_HEAD){const base=MFN[id];if(!base||base._plk)continue;
  const f=function(v,m){const o=m&&m.orn;if(!o||MF.white)return base.apply(this,arguments);const at=PLK_HEAD[id],A=PET_ACC[o.ac],G=o.st&&PLK_GROW[id],free=!(A&&A.top);
    let a=at(v);if(G)G(v,a,o.st,true,free);const behind=A&&a.hid&&v.bk;if(behind)plkWear(v,a,o.ac);
    MF.shut=!!o.shut;try{base.apply(this,arguments);}finally{MF.shut=false;}
    if(G)G(v,a,o.st,false,free);if(A&&!behind)plkWear(v,a,o.ac);};f._plk=1;MFN[id]=f;}});

/* ---- each kind sleeps its own way (the mood 'sleepy', js/petlife.js) ---- */
const PLK_REST={low:['greylupe','glasslynx','magmahound','gloamstag'],loaf:['hopper','frostbeak','mossbug','scarab'],dig:['sproutling','thornling','mushcap'],hang:['cavebat'],land:['frostwisp','prismmoth','starshard']};
const PLK_REST_OF={};for(const k in PLK_REST)for(const id of PLK_REST[k])PLK_REST_OF[id]=k;
function plkOrn(w,shut){const st=(w.lv||1)>=10?2:(w.lv||1)>=5?1:0;return w.orn=st||w.ac||shut?{st,ac:w.ac,shut}:null;}
// draws the body b() lying down; u: how far asleep (0..1)
function plkRest(w,u,b){const s=w.d.size/14,z=Math.max(.8,s),k=PLK_REST_OF[w.d.id],c=ctx,x=w.x,y=w.y,br=Math.sin(now*1.7)*.02*u;c.save();
  const ground=(d,rx)=>{c.beginPath();c.rect(x-60,y-120,120,120+2.4*z);c.clip();c.translate(0,d*z*u);};
  if(k==='low'||k==='dig'){const rx=(k==='low'?17:13)*z;c.fillStyle='rgba(14,24,18,.3)';c.beginPath();c.ellipse(x,y+1,rx,rx*.3,0,0,7);c.fill();c.save();ground(k==='low'?(w.d.id==='gloamstag'?13:9):6);c.translate(x,y);c.scale(1+br,1-br);c.translate(-x,-y);b();c.restore();
    if(k==='dig'){c.globalAlpha*=u;for(const [a,r] of [[-.8,5],[.8,5],[-.4,5.6],[.4,5.6],[0,5]]){c.fillStyle='#5a3c26';c.beginPath();c.ellipse(x+a*rx,y+2.2*z+(1-Math.abs(a))*1.4,r*z,2.9*z,0,0,7);c.fill();}for(const [a,r] of [[-.75,4.2],[.75,4.2],[-.36,4.8],[.38,4.8],[0,4.2]]){c.fillStyle='#8a6240';c.beginPath();c.ellipse(x+a*rx,y+1.6*z+(1-Math.abs(a))*1.4,r*z,2*z,0,0,7);c.fill();}}}
  else if(k==='hang'){const h=47*z;c.globalAlpha*=u;for(const [o,l] of [['#3a2414',5],['#8a5a34',3]]){c.strokeStyle=o;c.lineWidth=l*z*.8;c.lineCap='round';c.beginPath();c.moveTo(x+15*z,y);c.lineTo(x+14*z,y-h);c.moveTo(x+18*z,y-h+1);c.lineTo(x-12*z,y-h-1*z);c.stroke();}
    c.globalAlpha/=Math.max(.01,u);c.translate(x,y-h*.5-5*z);c.rotate(Math.PI*u+Math.sin(now*1.1)*.05*u);c.scale(1-.34*u,1);c.translate(-x,-y+h*.5);c.beginPath();c.rect(x-60,y-120,120,120-6*z);c.clip();b();}
  else if(k==='land'){c.translate(x,y+7*z*u);c.scale(1+.05*u+br,1-.06*u-br);c.translate(-x,-y);b();}
  else{c.translate(x,y);c.scale(1+.06*u+br,1-.1*u-br);c.translate(-x,-y);b();}
  c.restore();}

/* ---- a still picture of a pet as it is now, for its window ---- */
const PLK_PIC=new Map();
function petPicURL(k,lv,ac){if(!MFN[k]||typeof drawMobNew!=='function')return typeof mobPicURL==='function'?mobPicURL(k):'';const st=lv>=10?2:lv>=5?1:0,key=k+st+(ac||'');let u=PLK_PIC.get(key);if(u)return u;
  const c=document.createElement('canvas'),S=116,main=ctx,nw=now;c.width=c.height=S;try{ctx=c.getContext('2d');ctx.setTransform(1.9,0,0,1.9,S/2,S-12);now=1;drawMobNew({d:{...MOBS[k],size:14},ph:0,orn:{st,ac}},{x:0,y:0},{head:.2,moving:false});}catch(e){}finally{ctx=main;now=nw;}
  u=c.toDataURL();PLK_PIC.set(key,u);return u;}
