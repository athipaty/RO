"use strict";
/* ================= the Warden drawn anew (v2.3.776, owner request: "try one character, a beautiful one", then "finish the Warden") =================
   Same place, poses and steps as drawHuman2 (js/hero2.js). Every shape has its own light and a thin outline in a dark tone of
   its own colour; the outfit says swordsman (breastplate, great shield-side shoulder, sword tabard, scabbard, gauntlets).
     hair     12 styles in HA_HAIR: cap and fringe in front, back mass behind, a rear outline; hats get a flatter cap
     poses    standing, walking, fighting, casting, sitting (one leg stretched), riding (the mount puts the legs on)
     dyes     every colour is a field of FIT3.warden (n0-n5 navy, m steel, a gold, b leather, d trousers), so the wardrobe dyes it
     light    slow devices and the others in a crowd get the same shapes in flat colours (haFlat)
   window.HERO_OLDART shows the drawing before. Looks only. */
const HA={ramp:new Map(),flat:false,thin:false,pal:new WeakMap()};
// flat colours: a struggling device, or a hero of a big crowd (js/hero3d.js did not turn its light on)
const haFlat=()=>window.__h3All===false||(typeof slowDevice==='function'&&slowDevice())||(typeof H3V!=='undefined'&&!H3V.c&&ctx===CTX_MAIN);
function haHex(h){const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255];}
function haMix(a,b,k){const key=a+b+k;let r=HA.ramp.get(key);if(!r){const p=haHex(a),q=haHex(b);if(HA.ramp.size>1500)HA.ramp.clear();HA.ramp.set(key,r='#'+p.map((v,i)=>Math.round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join(''));}return r;}
// [glint, lit, itself, shade, deep, line] of one colour
function haRamp(h){let r=HA.ramp.get(h);if(!r){r=[haMix(h,'#fff8e4',.62),haMix(h,'#fff2d8',.26),h,haMix(h,'#1c1440',.3),haMix(h,'#150e34',.55),haMix(h,'#120a20',.8)];HA.ramp.set(h,r);}return r;}
const HA_C={navy:['#a9c6ff','#4f7fdc','#2d56ad','#1d3a80','#142756','#0d1836'],steel:['#ffffff','#e6eef8','#b9c6da','#8593b0','#5b6788','#28304a'],gold:['#fff8cf','#ffdf7c','#f0b93c','#c07f22','#85511a','#4a2a10'],
  lea:['#e0a878','#a8693e','#7c4a2b','#573020','#3a1f18','#22120f'],dark:['#8a93b4','#525b7c','#363d58','#262b42','#191c2e','#10121f'],red:['#ffc0a8','#f0604a','#cf3434','#93202e','#5f1424','#350b16']};
{const F=typeof FIT3!=='undefined'&&FIT3.warden;if(F)for(const [k,c] of [['navy','n'],['steel','m'],['gold','a'],['lea','b'],['dark','d']])HA_C[k].forEach((v,i)=>{F[c+i]=v;});}
function haPal(){const K=typeof OUTFITS!=='undefined'&&OUTFITS.warden&&OUTFITS.warden.warden;if(!K||!K.n0)return HA_C;let p=HA.pal.get(K);if(!p){const g=c=>[0,1,2,3,4,5].map(i=>i===5&&K!==FIT3.warden?haMix(haMix(K[c+4],K[c+3],.5),'#140e22',.72):K[c+i]);HA.pal.set(K,p={navy:g('n'),steel:g('m'),gold:g('a'),lea:g('b'),dark:g('d')});}return p;}
function haPath(p){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++){const q=p[i];q.length===6?ctx.bezierCurveTo(...q):q.length===4?ctx.quadraticCurveTo(...q):ctx.lineTo(q[0],q[1]);}}
// a lit shape: g = [x0,y0,x1,y1] from the light to the shade
function ha(p,R,g,lw=.7,stops){haPath(p);ctx.closePath();if(HA.flat){ctx.fillStyle=typeof (stops&&stops[0][1])==='string'?stops[0][1]:R[stops===HA_M?1:stops&&stops[0][1]>2?3:2];ctx.fill();if(lw){ctx.strokeStyle=R[5];ctx.lineWidth=lw;ctx.stroke();}return;}if(typeof H3V!=='undefined')H3V.n++;const G=ctx.createLinearGradient(...g);(stops||[[0,1],[.3,2],[.68,2],[1,3]]).forEach(([u,i])=>G.addColorStop(u,typeof i==='string'?i:R[i]));ctx.fillStyle=G;ctx.fill();if(lw){ctx.strokeStyle=R[5];ctx.lineWidth=lw;ctx.stroke();}}
// thin: the finest lines are left out in a crowd, and while the game is struggling to keep up
function haL(p,col,w){if(w<.76&&(HA.flat||HA.thin||BS.level>0))return;haPath(p);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();}
const HA_SMALL=new Set(['ribbon','sprout','lupeears','imphorns','rimehalo','rc_starfall_h']); // head gear too small to hide the crown: the hair keeps its own shape under it
const HA_M=[[0,0],[.22,1],[.5,2],[.8,3],[1,4]]; // polished metal
// the outline of a mop of hair: tips and notches joined by curved locks (b: how much a lock bends)
function haLocks(P,b){const o=[P[0]];for(let i=1;i<P.length;i++){const a=P[i-1],q=P[i],dx=q[0]-a[0],dy=q[1]-a[1],k=(q[2]===undefined?b:q[2]);o.push([(a[0]+q[0])/2-dy*k,(a[1]+q[1])/2+dx*k,q[0],q[1]]);}return o;}
function haHair(hx,hy,s,H,bk,t,walk){const w=Math.sin(t*2.6)*.35+(walk?Math.sin(walk*12)*.5:0),X=(u,v)=>[hx+u*s-(v<-10?w*.6:0)*s,hy+v];
  const map=L=>L.map(([u,v,b])=>b===undefined?X(u,v):[...X(u,v),b*s]);
  return {X,map};}
const HA_CAP=[[-13,5.8],[-13.8,-.6,.14],[-16.6,-1.4],[-13.4,-5.4],[-16.4,-8.8],[-11.6,-10.2],[-12.6,-14.6],[-5.4,-13.8],[-4.6,-18.2],[1.8,-14.6],[5.8,-17],[8,-12.2],[12,-11.8],[12.4,-6.6,.2],[13.2,-1.4,.05],[12.8,4.6,.1]],
  HA_FRINGE=[[11.4,-2.4],[10.6,-.2],[6.2,-6],[2.7,1.4],[-.4,-5.8],[-5,-.8],[-6.6,-4.6],[-9.6,2.6],[-10.4,-1.4],[-13,5.8]];
const HA_DOME=[[-13,5.4],[-13.5,-3,-.1],[-9.4,-11.4,-.16],[0,-15.1,-.14],[9.4,-11.2,-.14],[13.2,-3,-.16],[12.8,4.2,-.08]], // a smooth head of hair
  HA_FLATCAP=[[-13,5.4],[-13.2,-3,-.1],[-9,-10.4,-.16],[0,-13,-.14],[9,-10.2,-.14],[12.9,-3,-.16],[12.6,4.2,-.08]]; // the same, under a hat
const HA_F={split:[[11.6,-1.6],[10.2,1.2],[7.6,-4.4],[4.6,-.6],[3.2,-6.6],[-1.2,-.4],[-4,-5],[-7.8,.8],[-9.8,-2.6],[-13,5.4]],
  blunt:[[11.8,-1.4],[8.8,-.9,.05],[8,-3],[5.2,-.3,.05],[4.3,-2.8],[1,-.2,.05],[.1,-2.8],[-3.4,-.3,.05],[-4.3,-2.8],[-7.4,0,.05],[-8.4,-2.4],[-10.6,2.8],[-13,5.4]],
  side:[[11.8,-1],[11,2.6],[8,-2.8],[5.2,.2],[2.2,-4.6],[-2.2,-.8],[-5.6,-5.2],[-9.4,1.2],[-10.6,-1.6],[-13,5.4]],
  crop:[[11.6,-2.4],[9.6,-2],[8,-5],[5.2,-1.8],[3,-5.6],[-.4,-2],[-2.8,-5.6],[-6,-1.8],[-8.2,-4.8],[-10.2,.8],[-13,4.4]],
  sweep:[[13.6,2.2,-.1],[11.6,7.6],[9.8,1.2,.12],[7.4,1.6],[4.6,-2,.06],[1,-.6],[-2.6,-4.6,.06],[-6.6,-5.8,.05],[-9.4,1],[-10.4,-1.6],[-13,5.4]],
  curl:[[11.6,-1.6,-.4],[7.6,-1.8,-.62],[3.4,-2.4,-.62],[-.8,-2.4,-.62],[-5,-2,-.62],[-9.2,-.6,-.62],[-13,5,-.4]],
  bare:[[11.8,-2.4],[10.6,-5.4,.1],[4,-8,.1],[-4,-8,.05],[-10,-5,.1],[-11.2,-.4,.1],[-13,4]]};
const HA_CURLS=[[-13,5,0],[-14.8,-.8,-.5],[-14.4,-6.4,-.5],[-11.4,-11.4,-.5],[-6.4,-14.8,-.5],[-.4,-16.2,-.5],[5.6,-15,-.5],[10.8,-11.6,-.5],[14,-6.4,-.5],[14.4,-.8,-.5],[12.8,4.4,-.4]],
  HA_CREST=[[-10.2,-4.4],[-15.4,-6.4],[-11.2,-9.4],[-13.8,-14.6],[-7.6,-13.6],[-7.4,-20.2],[-2.4,-15.8],[1.4,-22],[3.6,-15.4],[8.8,-18.6],[7.6,-12],[8.2,-8.6,-.1]];
// the masses behind the head, seen from the front (tips at the bottom), and the outline seen from behind, going down the front side
const HA_B={spiky:[[-9,-8],[-15.2,-1.5],[-13.6,0],[-16.2,6.2],[-12.6,5.4],[-12.8,11],[-8.4,8.4],[-6,11.6],[0,6],[8,9],[9,5.2],[12.8,6.6],[12.4,-4]],
  long:[[-10,-8],[-14.6,4,-.08],[-15.4,17,-.05],[-12.6,14.6],[-11.4,20.6],[-7,16.6],[-3.4,21],[0,16.8],[4,20.6],[7,16.4],[11,19.8],[12.4,14.2],[15,16.4],[14.2,3,-.05],[10,-8]],
  bob:[[-10,-8],[-15.6,3,-.16],[-13.4,11.6,-.2],[-8,9.6],[0,10.4,-.1],[8,9.6],[13.2,11.4],[15.2,3,-.2],[10,-8]],
  nape:[[-10,-6],[-13.4,3,-.08],[-11.4,8.8],[-8,7],[-5,9.8],[0,6],[8,7],[12.6,2],[10,-6]],
  curl:[[-10,-8],[-15.4,2.4,-.4],[-15.2,8.2,-.55],[-10.8,11.8,-.55],[-5.4,12,-.55],[0,11.4,-.55],[5.6,12,-.55],[11,11.4,-.55],[15,7.6,-.55],[15,1.8,-.55],[10,-8,-.3]],
  wavy:[[-10,-8],[-15.4,1.6,-.24],[-13.8,7,.24],[-17,13.2,-.3],[-13.6,17.4,.2],[-14,22.4,.2],[-8.6,18.6],[-4.6,22.6],[0,18],[5,22.2],[8.6,18.2],[13.4,21.6],[13.2,16.6,.2],[16.6,12.4,-.3],[13.8,6.6,.24],[15,1.4,-.2],[10,-8]]};
const HA_R={sweep:[[13.4,5,-.1],[12.6,12.6],[8.6,10.4],[5,12.4],[1,10.2],[-3,11.4],[-6.6,9],[-10,9.4],[-12.4,5]],
  spiky:[[15.8,2.4],[12.6,3.6],[13.4,8.8],[9,7.4],[8.4,12.6],[4.4,9.6],[1.4,14.2],[-1.8,9.8],[-5.6,13.2],[-7.6,8.4],[-12.4,10],[-12,4.4],[-16,4.2]],
  nape:[[12,5.6,-.1],[10.2,10.4],[6.6,9.6],[3.8,12.6],[.4,10.8],[-3.4,12.8],[-6.4,9.8],[-10.2,10.4],[-12.4,5.6]],
  bob:[[14.6,5,-.1],[13,12.2,-.16],[6.6,11.4],[0,13,-.06],[-6.6,11.6],[-13,12.2],[-14.8,5,-.16]],
  long:[[14,6,-.04],[14.4,19,-.03],[11,17.6],[8.8,23],[4.6,19.8],[.4,24],[-3.6,19.8],[-8,23],[-10.6,17.8],[-14.4,19.4],[-14.2,6,-.03]],
  curl:[[14.6,3.8,-.5],[12.6,9.2,-.55],[7.6,12.4,-.55],[2,13.4,-.55],[-3.8,13.2,-.55],[-9.2,11.4,-.55],[-13.4,7.4,-.55],[-15,1.6,-.5]],
  wavy:[[14.8,4,-.2],[13.2,9.4,.24],[16.2,15.6,-.3],[12.8,21.4,.1],[8.6,18.8],[5,24],[.6,19.8],[-4.4,24],[-8,19],[-12.8,21.8],[-16.2,15.6,.1],[-13.4,9.4,-.3],[-14.8,4,.2]]};
/* cap: the crown; fr: the fringe; bk: the mass behind; rear: the outline from behind; lock: locks beside the face down to that
   height; x: what else (tail, twin, braid, bun, crest); round: curls (small rings of light in place of strands) */
const HA_HAIR=[{cap:HA_CAP,fr:HA_FRINGE,bk:'spiky',rear:'spiky'},{cap:HA_DOME,fr:HA_F.split,bk:'long',rear:'long',lock:13},{cap:HA_DOME,fr:HA_F.side,bk:'nape',rear:'nape',x:'tail'},{cap:HA_DOME,fr:HA_F.blunt,bk:'nape',rear:'nape',x:'twin',lock:7.4},
  {cap:HA_DOME,fr:HA_F.blunt,bk:'bob',rear:'bob',lock:10},{cap:HA_CURLS,fr:HA_F.curl,bk:'curl',rear:'curl',round:1},{cap:HA_DOME,fr:HA_F.side,bk:'nape',rear:'nape',x:'braid'},{cap:HA_DOME,fr:HA_F.crop,bk:'nape',rear:'nape'},
  {cap:HA_DOME,fr:HA_F.split,bk:'nape',rear:'nape',x:'bun'},{cap:HA_FLATCAP,fr:HA_F.bare,rear:'nape',x:'crest',shaved:1},{cap:HA_DOME,fr:HA_F.sweep,bk:'nape',rear:'sweep'},{cap:HA_DOME,fr:HA_F.split,bk:'wavy',rear:'wavy',lock:14,wave:1}];
const HA_TIE=['#ff9aa8','#e85070','#c8304e','#8a1c38','#5a1026','#3a0a1a'];
// a bound lock: from (u,v) through (a,b) to its tip (e,g), w wide
function haLockTail(X,H,u,v,a,b,e,g,w){const dx=e-u,dy=g-v,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w,P=[X(u+nx*.45,v+ny*.45),[...X(a+nx*1.25,b+ny*1.25),...X(e,g)],[...X(a-nx*1.15,b-ny*1.15),...X(u-nx*.45,v-ny*.45)]];
  const A=X(a+nx,b+ny),B=X(a-nx,b-ny);ha(P,H,[Math.min(A[0],B[0]),v+X(0,0)[1],Math.max(A[0],B[0]),X(0,g)[1]],.75,[[0,1],[.35,2],[.7,2],[1,4]]);
  haL([X(u,v),[...X(a+nx*.35,b+ny*.35),...X(e*.9+a*.1,g*.9+b*.1)]],H[3],.7);haL([X(u+nx*.2,v+ny*.2),[...X(a+nx*.8,b+ny*.8),...X((a+e)/2+nx*.4,(b+g)/2+ny*.4)]],H[1],.7);}
function haTie(X,u,v,r){const [a,b]=X(u,v);ha([[a-r,b-r*.7],[a+r,b-r*.7],[a+r*1.1,b+r*.7],[a-r*1.1,b+r*.7]],HA_TIE,[a-r,b-r,a+r,b+r],.6);}
function haBraid(X,H,u,v,du,n,r0,t){for(let i=0;i<n;i++){const [a,b]=X(u+du*i+Math.sin(t*2.6+i*.7)*.25*i*.4,v+i*3.7),r=r0-i*.28;ha([[a,b-2.6],[a+r*1.25,b-1.2,a+r*.9,b+1.4],[a+r*.3,b+2.6,a,b+2.9],[a-r*.3,b+2.6,a-r*.9,b+1.4],[a-r*1.25,b-1.2,a,b-2.6]],H,[a-r,b-2,a+r,b+2.6],.7,[[0,1],[.45,2],[1,4]]);haL([[a-r*.55,b-.6],[a,b+.8,a+r*.6,b-.8]],H[3],.55);}
  const [a,b]=X(u+du*n,v+n*3.7-.6);haTie(X,u+du*n,v+n*3.7-1.2,1.6);ha([[a-1.2,b+.2],[a+1.3,b+.2],[a+1.7,b+2.6,a+.2,b+4.6],[a-1.6,b+2.6,a-1.2,b+.2]],H,[a-1,b,a+1,b+4],.65);}
function haHairBack(hx,hy,s,H,t,walk,Y,hat){const {map,X}=haHair(hx,hy,s,H,0,t,walk),w=Math.sin(t*3)*.8+(walk?Math.sin(walk*12-.6)*2:0);
  if(Y.x==='tail')haLockTail(X,H,-10,-5.5,-20.5-w*.5,-2,-16.5-w,17,5);
  if(Y.x==='twin')for(const k of [-1,1])haLockTail(X,H,k*12,-3.6,k*20.6-w*.4,2,k*16.6-w,20,4.4);
  if(Y.bk)ha(haLocks(map(HA_B[Y.bk].map(q=>q[1]>10?[q[0]-w*.12*(q[1]-8)*.5,q[1],...q.slice(2)]:q)),.1),H,[hx-s*14,hy-4,hx+s*4,hy+12],.75,[[0,3],[.6,4],[1,4]]);}
function haShine(X,H,hx,hy,s,Y,rear){
  if(Y.round){for(const [u,v] of rear?[[-9,-6],[-3,-10],[4,-9],[9,-4],[-6,0],[1,-3],[6,3],[-10,5],[-2,5]]:[[-9.6,-7],[-4.4,-10.6],[1.6,-11.4],[7.4,-9],[10.8,-4.6],[-1.4,-6],[-6.4,-4],[4.4,-5.4]]){const [a,b]=X(u,v);ctx.beginPath();ctx.arc(a,b,2.3,Math.PI*.95,Math.PI*1.75);ctx.strokeStyle=H[1];ctx.lineWidth=.9;ctx.stroke();ctx.beginPath();ctx.arc(a,b,2.5,Math.PI*.05,Math.PI*.75);ctx.strokeStyle=H[3];ctx.lineWidth=.8;ctx.stroke();}return;}
  if(rear)ha([X(-11.8,-4),[...X(-6,-10.6),...X(3,-9.6)],X(1.8,-7.6),X(-.4,-8.4),X(-2.6,-5),X(-4.4,-7.4),X(-7.2,-3.4),X(-8.2,-5.6),X(-10.8,-1.6)],H,[hx-s*10,hy-11,hx+s*2,hy-4],0,[[0,H[0]+'dd'],[1,H[1]+'99']]);
  else{ha([X(-11.6,-6.4),[...X(-6,-11.8),...X(2.6,-11.2)],X(1.4,-9.4),X(-.6,-9.9),X(-2.6,-7.6),X(-4,-9.4),X(-6.6,-6.4),X(-7.6,-8),X(-10.6,-4.6)],H,[hx-s*10,hy-12,hx+s*2,hy-6],0,[[0,H[0]+'ee'],[1,H[1]+'aa']]);
    ha([X(5,-10.8),[...X(8,-10),...X(10,-6.6)],X(8.6,-8),X(7.4,-7.8)],H,[hx,hy-11,hx+s*10,hy-6],0,[[0,H[1]],[1,H[2]]]);}}
const haBun=(X,H,hx,hy,s)=>{const [a,b]=X(-1.5,-18);ha([[a-5.8,b+1],[a-6.4,b-5.6,a,b-5.8],[a+6.4,b-5.6,a+5.8,b+1],[a+4.6,b+5,a,b+5],[a-4.6,b+5,a-5.8,b+1]],H,[a-4,b-5,a+4,b+5],.75,[[0,0],[.25,1],[.6,2],[1,4]]);
  haL([[a-4.4,b+2],[a-1,b-3.6,a+3.6,b-3.2]],H[3],.7);haL([[a-2,b+3.6],[a+1.6,b-.6,a+5,b-.4]],H[3],.6);const [p,q]=X(-1.2,-13.6);ha([[p-4.6,q-.9],[p,q+.9,p+4.6,q-1],[p+4.4,q+1],[p,q+2.7,p-4.4,q+1]],HA_TIE,[p-4,q,p+4,q],.6);};
const haCrest=(map,H,hx,hy,s)=>{ha(haLocks(map(HA_CREST),.16*s),H,[hx-s*7,hy-20,hx+s*7,hy-6],.8,[[0,1],[.36,2],[.7,2],[1,4]]);for(const [a,b] of [[[-5,-9.6],[-6.6,-17]],[[-.6,-9.8],[.8,-18.4]],[[4,-9.6],[7.4,-16]]]){const X=map([a,b]);haL(X,H[3],.7);}};
function haHairFront(hx,hy,s,H,t,walk,face,Y,hat){const {map,X}=haHair(hx,hy,s,H,0,t,walk),C=hat?HA_FLATCAP:Y.cap,HH=Y.shaved?[H[2],H[3],H[3],H[4],H[4],H[5]]:H,b=.17*s;
  // the fringe's shadow on the forehead
  if(!Y.shaved&&!HA.flat){ctx.save();haPath(face);ctx.clip();ctx.translate(s*.5,1.7);haPath(haLocks(map([[-13,-9],[13.4,-9],[12.8,4.2],...Y.fr]),b));ctx.closePath();ctx.fillStyle='rgba(120,44,52,.34)';ctx.fill();ctx.restore();}
  if(Y.x==='bun'&&!hat)haBun(X,H,hx,hy,s);
  const cap=haLocks(map([...C,...Y.fr]),b);ha(cap,HH,[hx-s*7,hy-17,hx+s*6,hy+4],.8,[[0,1],[.36,2],[.72,2],[1,3]]);
  if(!HA.flat){ctx.save();haPath(cap);ctx.clip();
  const G=ctx.createLinearGradient(hx+s*3,hy-6,hx+s*14,hy-2);G.addColorStop(0,HH[3]+'00');G.addColorStop(1,HH[4]+'cc');ctx.fillStyle=G;ctx.fillRect(hx-20,hy-22,40,34);
  if(!Y.round&&!Y.shaved){const F=Y.fr,o=s*.9; // strands run from the parting to the notches of the fringe
    for(let i=2;i<F.length-1;i+=2){const u=F[i][0],v=F[i][1];haL([X(u*.25-.4,-12.6),[...X(u*.95,-9.6),...X(u*1.02,v-.2)]],H[3],.65);}haL([X(-4.4,-11.8),[...X(-11.4,-8),...X(-11.8,0)]],H[3],.65);haL([X(5,-11.2),[...X(11,-7),...X(11.6,-1)]],H[3],.65);}
  haShine(X,HH,hx,hy,s,Y);ctx.restore();}
  if(Y.cap===HA_CAP&&!hat){haL([X(-14.6,-7.8),[...X(-12,-8.8),...X(-9.4,-10.6)]],H[1],.7);haL([X(-4.2,-16.4),[...X(-3.2,-14.8),...X(-3.6,-13)]],H[1],.7);}
  if(Y.x==='crest'&&!hat)haCrest(map,H,hx,hy,s);
  if(Y.lock)for(const k of [1,-1]){const L=Y.lock,z=Y.wave?1.4:0;ha([X(k*11.6,-9),[...X(k*13.4,-4),...X(k*13.4,-.6)],[...X(k*(14.4+z),L*.35),...X(k*(12.6-z*.4),L*.62)],[...X(k*(12.2+z),L*.85),...X(k*(9.6+z*.5),L)],[...X(k*10.6,L*.6),...X(k*10.5,1)],[...X(k*10.8,-4),...X(k*11.6,-9)]],H,[hx-13,hy-3,hx+13,hy+L],.75,[[0,1],[.4,2],[1,3]]);haL([X(k*12,-1.6),[...X(k*12.6,L*.4),...X(k*11,L*.78)]],H[3],.55);}
  if(Y.x==='twin')for(const k of [-1,1])haTie(X,k*12.8,-3.8,1.8);
  if(Y.x==='tail')haTie(X,-12.4,-5,1.9);
  if(Y.x==='braid')haBraid(X,H,-10.6,7.4,.35,4,3.4,t);}
function haHairRear(hx,hy,s,H,t,walk,Y,hat){const {map,X}=haHair(hx,hy,s,H,1,t,walk),w=Math.sin(t*3)*.8+(walk?Math.sin(walk*12-.6)*2:0),HH=Y.shaved?[H[2],H[3],H[3],H[4],H[4],H[5]]:H,C=hat?HA_FLATCAP:Y.cap,b=.17*s;
  if(Y.x==='twin')for(const k of [-1,1])haLockTail(X,H,k*12,-2.6,k*20.6-w*.4,3,k*16.6-w,21,4.4);if(Y.x==='bun'&&!hat)haBun(X,H,hx,hy,s);
  const m=haLocks(map([...C.slice(1,-1),...HA_R[Y.rear].map(q=>q[1]>13?[q[0]-w*.4,q[1],...q.slice(2)]:q),[C[1][0],C[1][1],C===HA_CAP?.17:-.06]]),b);
  ha(m,HH,[hx-s*8,hy-17,hx+s*7,hy+13],.8,[[0,1],[.32,2],[.62,2],[1,4]]);if(HA.flat)ctx.save();else{ctx.save();haPath(m);ctx.clip();}const lo=Y.rear==='long'||Y.rear==='wavy'?9:0;
  if(!HA.flat&&!Y.round&&!Y.shaved)for(const q of [[-1,-13,-12.4,-3,-12,4],[-.4,-13,-8,-1,-7.6,8],[0,-13,-2.6,-1,-1.8,9.6],[.6,-13,4,-1,4.4,9.4],[1,-13,10,-2,9,7.2],[1.6,-13,14,-4,12.6,3.4]])haL([X(q[0],q[1]),[...X(q[2],q[3]+lo*.3),...X(q[4],q[5]+lo)]],H[3],.8);
  if(!HA.flat)haShine(X,HH,hx,hy,s,Y,1);ctx.restore();
  if(Y.x==='crest'&&!hat){ha(haLocks(map([[-7.4,-9],[-7.4,-20.2],[-2.4,-15.8],[1.4,-22],[3.6,-15.4],[7.6,-18.6],[6,-9],[4.6,3],[3.4,9],[1,6.6],[-1.4,10.4],[-3.6,6],[-5.8,7]]),b),H,[hx-s*6,hy-18,hx+s*6,hy+6],.8,[[0,1],[.4,2],[1,4]]);for(const k of [-3,0,3])haL([X(k,-14),X(k*.8,4)],H[3],.7);}
  if(Y.x==='twin'){haL([X(0,-14.6),X(0,11)],H[4],.8);for(const k of [-1,1])haTie(X,k*12.8,-2.8,1.8);}
  if(Y.x==='tail'){haLockTail(X,H,0,-2.6,-2.6-w*.5,9,-1-w,23,5.4);haTie(X,0,-3,2.6);}
  if(Y.x==='braid')haBraid(X,H,0,9,0,4,3.8,t);}
function haFace(hx,hy,f,sf,L,H,o){const fem=(L.body|0)===2||(L.body|0)===4,line=haMix(L.skin,'#4a2018',.74),w=11.7;
  const face=[[hx-w,hy-2],[hx-w-.2,hy+6.8,hx-8+f*.8,hy+11.9,hx+f*.9,hy+11.9],[hx+8+f*.8,hy+11.9,hx+w+.2,hy+6.8,hx+w,hy-2],[hx+w,hy-14,hx-w,hy-14,hx-w,hy-2]];
  // the ear behind the cheek
  const ex0=hx-Math.max(-1,Math.min(1,f))*11.2;ctx.beginPath();ctx.ellipse(ex0,hy+3.4,2.4,3.1,f*.2,0,7);ctx.fillStyle=haMix(L.skin,'#c85a48',.22);ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=.7;ctx.stroke();
  haPath(face);ctx.closePath();if(HA.flat)ctx.fillStyle=L.skin;else{const G=ctx.createRadialGradient(hx-sf*3.4,hy-1,2,hx-sf*1,hy+1,15);G.addColorStop(0,haMix(L.skin,'#fff6ea',.5));G.addColorStop(.55,L.skin);G.addColorStop(.86,haMix(L.skin,'#c8845a',.2));G.addColorStop(1,haMix(L.skin,'#9a5a40',.32));ctx.fillStyle=G;}ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=.75;ctx.stroke();
  const cx0=hx+f*2.7,ey=hy+4,blink=HA.eyes?HA.eyes<0:((now+(L.seed||0))%4.2)<.12,turn=Math.abs(f);
  for(const k of [-1,1]){const cx=cx0+k*4.85;if(HA.flat){ctx.fillStyle=fem?'rgba(236,110,96,.2)':'rgba(220,120,90,.1)';ctx.beginPath();ctx.ellipse(cx+k*1.5,hy+7.6,2.1,1.3,0,0,7);ctx.fill();continue;}const G2=ctx.createRadialGradient(cx+k*1.5,hy+7.6,.2,cx+k*1.5,hy+7.6,2.7);G2.addColorStop(0,fem?'rgba(236,110,96,.3)':'rgba(220,120,90,.14)');G2.addColorStop(1,'rgba(236,110,96,0)');ctx.fillStyle=G2;ctx.fillRect(cx-4,hy+4,9,7);}
  const dk=haMix(L.eye,'#120a24',.72),lt=haMix(L.eye,'#fffbe0',.22);
  for(const k of [-1,1]){const near=k!==sf,cx=cx0+k*4.85,W=(near?2.4:2.4-.45*turn)+(fem?.15:0),h=fem?3.2:2.9,o1=k; // o1: the outer corner
    if(o.down||blink||o.shut){ctx.strokeStyle=H[5];ctx.lineWidth=1.05;ctx.beginPath();if(o.down)ctx.arc(cx,ey-1,2.4,.4,Math.PI-.4);else if(o.shut){ctx.moveTo(cx-W,ey+1);ctx.quadraticCurveTo(cx,ey-2.6,cx+W,ey+1);}else{ctx.moveTo(cx-W,ey+.6);ctx.quadraticCurveTo(cx,ey+1.8,cx+W,ey+.6);}ctx.stroke();}
    else{const eye=[[cx-W,ey-1.4],[cx-W,ey+2.6,cx-1.6,ey+h,cx,ey+h],[cx+1.6,ey+h,cx+W,ey+2.6,cx+W,ey-1.4],[cx+W-.2,ey-h-(o1>0?.1:-.35),cx-W+.2,ey-h-(o1>0?-.35:.1),cx-W,ey-1.4]];
      ctx.save();haPath(eye);ctx.closePath();ctx.fillStyle='#fffdf8';ctx.fill();ctx.clip();
      const ix=cx+f*.45,g=ctx.createLinearGradient(0,ey-3.4,0,ey+3.9);g.addColorStop(0,dk);g.addColorStop(.5,L.eye);g.addColorStop(1,lt);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(ix,ey+.2,W*.76,h*.98,0,0,7);ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=.5;ctx.stroke();
      ctx.fillStyle=haMix(L.eye,'#08040e',.9);ctx.beginPath();ctx.ellipse(ix,ey+.2,W*.38,1.55,0,0,7);ctx.fill();
      ctx.fillStyle='rgba(40,20,60,.28)';ctx.fillRect(cx-4,ey-5,8,2.5);
      ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(ix-sf*.6,ey-1,.7,.85,0,0,7);ctx.fill();ctx.restore();
      // the upper lashes: thin inside, full at the outer corner
      const L1=H[5];const q=fem?.7:0;haPath([[cx-o1*(W+.25),ey-1.7],[cx-o1*.5,ey-3.5-q*.4,cx+o1*(W-.1),ey-3.1],[cx+o1*(W+.4+q),ey-2.5-q*.6],[cx+o1*(W+.2),ey-1.9,cx+o1*W,ey-1.2],[cx+o1*(W-.7),ey-2.4,cx-o1*(W+.25),ey-1.7]]);ctx.closePath();ctx.fillStyle=L1;ctx.fill();
      ctx.strokeStyle=line;ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(cx-1.2,ey+h+.1);ctx.lineTo(cx+1.3,ey+h+.1);ctx.stroke();}
    // brows: a tapered stroke, a little determined
    haPath(fem?[[cx-o1*2.3,ey-4.6],[cx+o1*.6,ey-6.2,cx+o1*3,ey-5.6],[cx+o1*.6,ey-5.4,cx-o1*2.2,ey-3.9]]:[[cx-o1*2.6,ey-4.4],[cx+o1*.8,ey-6,cx+o1*3.3,ey-5.5],[cx+o1*3.1,ey-4.9],[cx+o1*.6,ey-4.9,cx-o1*2.5,ey-3.1]]);ctx.closePath();ctx.fillStyle=H[4];ctx.fill();}
  ctx.strokeStyle=haMix(L.skin,'#8a4a34',.5);ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(cx0+f*.9,hy+6.1);ctx.lineTo(cx0+f*1.3,hy+6.8);ctx.lineTo(cx0+f*.5,hy+7);ctx.stroke();
  ctx.strokeStyle=haMix(L.skin,'#5a2418',.8);ctx.lineWidth=.8;ctx.beginPath();if(o.down)ctx.arc(cx0,hy+10,1.4,Math.PI+.4,-.4);else if(o.shout){ctx.moveTo(cx0-1.6+f*.3,hy+9);ctx.lineTo(cx0+1.8+f*.4,hy+8.7);}else{ctx.moveTo(cx0-1.5+f*.3,hy+8.9);ctx.quadraticCurveTo(cx0+f*.6,hy+9.6,cx0+1.7+f*.4,hy+8.5);}ctx.stroke();
  return face;}
function haStar(cx,cy,r,R){const p=[];for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,q=i%2?r*.34:r;p.push([cx+Math.cos(a)*q*(i%4?.86:1.12),cy+Math.sin(a)*q*(i%4?.86:1.12)]);}ha(p,R,[cx-r,cy-r,cx+r,cy+r],.5,[[0,0],[.45,1],[1,3]]);}
// riding: a thigh over the saddle, a greave down the flank, the foot the way the mount faces
function haRideLeg(x,y,f,k,D,M,A){ha([[x+k*1.6,y-4.6],[x+k*8,y-5.4,x+k*10.8,y-1.6],[x+k*9.4,y+1.4],[x+k*4,y+.8,x+k*1.6,y-.6]],D,[x+k*4,y-5,x+k*7,y+1.4],.7);const kx=x+k*9.6,ky=y-1,ax=x+k*10.2,ay=y+8.6;
  ha([[ax-f*2.4,ay-1],[ax-f*2.8,ay+1.6,ax-f*1.4,ay+1.7],[ax+f*3.6,ay+1.7],[ax+f*4.8,ay-.1,ax+f*2.2,ay-1.6]],M,[ax,ay-2,ax,ay+1.7],.7,[[0,0],[.4,2],[1,4]]);
  ha([[kx-2.9,ky],[kx,ky-2.6],[kx+2.9,ky],[ax+2.1,ay-.6],[ax-2.1,ay-.6]],M,[kx-3,ky,kx+3,ky+.8],.7,HA_M);haL([[kx-2.4,ky+1.2],[kx,ky-.6],[kx+2.4,ky+1.2]],A[2],.65);haL([[ax-1.9,ay-1.5],[ax+1.9,ay-1.5]],A[2],.65);}
// sitting: one leg stretched toward the way it faces, the other knee up (js/sitpose.js 'stretch')
function haSitLegs(x,y,f,D,M,A){const leg=(hx,hy,kx,ky,ax,ay,up)=>{const seg=(a,b,c,d,w0,w1,R,st)=>{const l=Math.hypot(c-a,d-b)||1,nx=-(d-b)/l,ny=(c-a)/l,s=ny>0?-1:1;ha([[a+nx*w0*s,b+ny*w0*s],[c+nx*w1*s,d+ny*w1*s],[c-nx*w1*s,d-ny*w1*s],[a-nx*w0*s,b-ny*w0*s]],R,[(a+c)/2+nx*w0*s,(b+d)/2+ny*w0*s,(a+c)/2-nx*w0*s,(b+d)/2-ny*w0*s],.7,st);};
    seg(hx,hy,kx,ky,2.2,2.5,D);
    if(up)ha([[ax-f*2.6,ay-1.6],[ax-f*2.8,ay+1.4,ax-f*1.4,ay+1.5],[ax+f*4.4,ay+1.5],[ax+f*5.4,ay-.4,ax+f*2.2,ay-1.8]],M,[ax,ay-2,ax,ay+1.6],.7,[[0,0],[.4,2],[1,4]]);
    else ha([[ax-f*.6,ay+1.6],[ax+f*3.6,ay+1.9,ax+f*3.8,ay+.2],[ax+f*4.6,ay-5.8],[ax+f*3.6,ay-7,ax+f*2,ay-5.2],[ax+f*.4,ay-2.4]],M,[ax,ay-3,ax+f*4,ay+1],.7,[[0,1],[.5,2],[1,4]]);
    seg(kx,ky,ax,ay,2.9,2.2,M,HA_M);const l=Math.hypot(ax-kx,ay-ky)||1,ux=(ax-kx)/l,uy=(ay-ky)/l;haL([[ax-ux*1.6-uy*2.1,ay-uy*1.6+ux*2.1],[ax-ux*1.6+uy*2.1,ay-uy*1.6-ux*2.1]],A[2],.8);
    ha([[kx,ky-3],[kx+2.9,ky-.4],[kx+1.4,ky+2.4],[kx-1.4,ky+2.4],[kx-2.9,ky-.4]],M,[kx-2.6,ky-2,kx+2.4,ky+2],.65,HA_M);haL([[kx-2,ky-.6],[kx,ky-2],[kx+2,ky-.6]],A[2],.6);};
  leg(x+f*1,y-3.6,x+f*11.4,y-2.6,x+f*18.6,y-1);leg(x-f*2,y-3.6,x+f*6.6,y-10,x+f*8.6,y-1,1);}
function drawWardenNew(x,y,hair,face,walk,opt){
  const sitting=opt.sit||opt.ride,L=opt.look||{style:0,eye:'#5a3a22',skin:'#f6d6b8',seed:0},H=haRamp(L.hair||hair),f=HW_TURN!==null&&!sitting?HW_TURN:sitting&&typeof D8V!=='undefined'&&D8V?D8V.f:face<0?-1:1,sf=f<0?-1:1,bk=!!opt.back,sd=L.seed||0,bw=BUILD_W[L.body|0]||1,{navy:N,steel:M,gold:A,lea:B,dark:D}=haPal(),ride=!!opt.ride,sit=!!opt.sit&&!ride,Y=HA_HAIR[L.style|0]||HA_HAIR[0],JH=!opt.hat&&window.JOBHEAD_ON&&!window.JOBHEAD_OFF,hat=JH||!!opt.hat&&!HA_SMALL.has(opt.hat);HA.flat=haFlat();
  const G=(WALK2&&WALK_JOB&&walk&&HW_GAIT)||opt.gait||{leg:1,bob:1,arm:1},GC=(walk&&G.crouch?G.crouch*HW_AMP:0)+(HW_ATK?HW_ATK.crouch:0),wk=walk?Math.sin(walk*12):0,bob=walk?(1-Math.abs(wk))*2.2*HW_AMP*G.bob:0,br=walk?0:Math.sin(now*2.2+sd);
  const by=(sit?y-8.6+((opt.sitPose&&opt.sitPose.hip!==undefined?opt.sitPose.hip:6)+.6):ride?y-9.4+(opt.sit?7:0):y-10.6)-bob+GC-br*(sit?.3:.5),hx=x+(typeof D8V!=='undefined'&&D8V&&D8V.side?0:f*.3),hy=by-20.9-Math.sin(now*2.2+sd-.6)*.25,sway=Math.sin(now*3+sd)*1.1+wk*1.5;LAST_HY=hy;
  const TR=walk&&HW_CUR?.25+.75*Math.abs(HW_CUR.x):1,fb=f*TR,blow=walk?3+Math.abs(wk)*2:0;
  const SD=typeof D8V!=='undefined'&&D8V&&D8V.side&&!bk?1:0,LW=SD?.36:1,ab=SD?bw*D8_ARM:bw; // (v2.3.820) from the side (js/dir8.js)
  const sq=fn=>{if(!SD)return fn();ctx.save();ctx.translate(x-sf*.6,0);ctx.scale(.76,1);ctx.translate(-x,0);try{fn();}finally{ctx.restore();}};
  if(!HERO2_HI)shadow(x,y,12);ctx.lineJoin='round';ctx.lineCap='round';
  // ---- the cape: off the shield shoulder, folds, a gold hem, a darker lining ----
  const cape=()=>{const s=-sf,b=bk?0:-fb*(2.6+blow),t=now*(walk?6:2.2),h=i=>Math.sin(t+i*1.5)*(walk?1:.55),e=sit?-5.4:0,q=[x+s*(sit?17.4:15.4)+b+sway,by+7+e+h(0)],r=[x+s*11.6+b+sway*.9,by+5.2+e*.8+h(1)],u=[x+s*8+b+sway*.8,by+8.8+e+h(2)],v=[x+s*4.2+b*.8+sway*.6,by+6.2+e*.8+h(3)],z=[x-s*1+b*.6+sway*.4,by+7.6+e+h(4)];
    const P=[[x-s*3,by-15.4],[x+s*8.6,by-15.4],[x+s*(14.4)+b*.35,by-7,...q],[...r],[...u],[...v],[...z],[x-s*2+b*.3,by-3,x-s*3,by-15.4]];
    if(!HA.flat){ctx.save();ctx.translate(s*1.1,.9);ha(P,N,[x,by-14,x+s*14,by+8],.7,[[0,4],[1,4]]);ctx.restore();}ha(P,N,[x+s*2-sf*2,by-15,x+s*10+b,by+9],.75,[[0,2],[.4,1],[.62,2],[1,3]]);
    ctx.save();haPath(P);ctx.clip();for(const [a,g,c,w] of [[7.2,r,N[3],2],[3.4,v,N[3],2.2],[9.6,u,N[1],1]])haL([[x+s*a*.8,by-13],[x+s*a+b*.4,by-3,g[0]+s*.4,g[1]+2]],c,w);
    haL([q,r,u,v,z],A[4],3.4);haL([q,r,u,v,z],A[2],2.3);haL([q,r,u],A[1],.8);ctx.restore();};
  if(!bk)sq(cape);
  // the scabbard on the belt, behind the shield-side leg
  const sheathD=()=>{const s=-sf;ctx.save();ctx.translate(x+s*7.4,by+.2);ctx.rotate(s*(-.62-wk*.06));ha([[-1.5,-3],[1.5,-3],[1.25,10.6],[0,13],[-1.25,10.6]],N,[-1.6,0,1.6,.4],.7,[[0,1],[.4,2],[1,4]]);
    ha([[-1.8,-3.6],[1.8,-3.6],[1.7,-1],[-1.7,-1]],A,[-1.8,0,1.8,0],.55);ha([[-1.4,8.4],[1.4,8.4],[1.2,10.8],[0,13.2],[-1.2,10.8]],A,[-1.4,0,1.4,0],.55);haL([[-1.3,3.2],[1.3,3.2]],A[2],.8);ctx.restore();};
  if(!bk&&!sit)sq(sheathD);
  if(!bk&&!SD)haHairBack(hx,hy,sf,H,now,walk,Y,hat);
  // ---- legs ----
  const hip=by+1;if(ride){const pant=D[2],boot=M[3];if(typeof M3!=='undefined'&&M3.legs)M3.rc={pant,boot};else for(const k of [-sf,sf])haRideLeg(x,y,sf,k,D,M,A);}
  else if(sit&&typeof D8V!=='undefined'&&D8V&&(D8V.side||D8V.dir))d8SitLegs(x,y,by,sf,'stretch',D,M,A,0);
  else if(sit&&bk){for(const k of [-1,1])ha([[x+k*2,by-1],[x+k*7,by-.6],[x+k*11,by+2.4,x+k*8,y+.6],[x+k*2,y+.8]],D,[x-8,by,x+8,y],.7);}
  else if(!sit)for(const k of (walk&&HW_CUR&&Math.abs(HW_CUR.y)>.3?(wk*f*HW_CUR.y>0?[-1,1]:[1,-1]):bk?[-sf,sf]:[sf,-sf])){
    const s=k*wk*4.8*HW_AMP*G.leg+k*(opt.stance||0)+(HW_ATK?k*HW_ATK.stance*(k*f>0?1:.55):0),lift=walk?Math.max(0,k*f*Math.cos(walk*12))*3.4*HW_AMP*(G.lift||1):0,hv=walk?hwStep(s*f):null,fx=x+k*3.7*LW+(hv?hv[0]:s),fy=y-1.2-lift+(hv?hv[1]:0),FV=HW_CUR?[HW_CUR.x,HW_CUR.y*.85]:[f,0],bend=walk?.8+lift*.75+GC*.7:HW_ATK?.4+GC*.9:0;
    const kx=(x+k*3.5*LW+fx)/2+FV[0]*bend,ky=(hip+fy-2.2)/2+FV[1]*bend-bend*.3-.4;
    ha([[x+k*3.3*LW-2.6,hip-1],[x+k*3.3*LW+2.6,hip-1],[kx+2.5,ky+1],[kx-2.5,ky+1]],D,[x+k*3.3*LW-2.6,hip,x+k*3.3*LW+3,hip+1],.7);
    // greave, foot, knee
    const T=bk?.1:SD?1.4:Math.abs(f),o=sf;ha([[fx-o*2.6,fy-2.4],[fx-o*3.2,fy+1.1,fx-o*1.8,fy+1.2],[fx+o*(1.6+T*2.6),fy+1.2],[fx+o*(3+T*2.6),fy+.9,fx+o*(2.4+T*2),fy-1],[fx+o*(1.8+T*.8),fy-2.8,fx+o*1.6,fy-3]],M,[fx-1,fy-3,fx+1,fy+1.4],.7,[[0,0],[.4,2],[1,4]]);haL([[fx+o*(1.4+T*.8),fy-1.9],[fx+o*(1.2+T*1.4),fy-.4,fx+o*(.8+T*1.4),fy+.9]],M[4],.5);
    ha([[kx-3,ky+.4],[kx+3,ky+.4],[fx+2.5,fy-2],[fx,fy-1.3,fx-2.5,fy-2]],M,[kx-3,ky,kx+3.2,ky+1.4],.7,HA_M);haL([[fx-2.3,fy-2.6],[fx,fy-1.9,fx+2.3,fy-2.6]],A[2],.7);
    if(!bk){ha([[kx+f*.3,ky-2.3],[kx+2.9,ky-.4],[kx+1.4+f*.3,ky+1.9],[kx-1.4+f*.3,ky+1.9],[kx-2.9,ky-.4]],M,[kx-2.6,ky-2,kx+2.4,ky+2],.65,HA_M);haL([[kx-2.2,ky-.6],[kx+f*.3,ky-1.7],[kx+2.2,ky-.6]],A[2],.6);}}
  // ---- arms ----
  const WP=opt.wp&&!sit&&!ride?opt.wp:null,hand=k=>{const h8=(sit||ride)&&typeof D8V!=='undefined'&&D8V&&d8Rest(k,opt,x,y,by,sf,'stretch');if(h8)return h8;if(WP&&WP.o&&k!==WP.k)return d8Hand(WP,x,by,sf);if(opt.hands&&!WP){const h=opt.hands[k===sf?0:1];return [x+f*h[0],by+h[1]];}if(opt.cast)return [x+k*11.5*ab+(SD?sf*5:0),by-17+Math.sin(now*9+k)*1.2];
    const sw=walk?-k*wk*3.8*HW_AMP*G.arm:0,hv=walk?hwStep(sw*f):null;return [x+k*9.9*ab+(hv?hv[0]:sw),by-3+(walk?Math.abs(wk)*-.6:0)+br*.3+(hv?hv[1]:0)];};
  const arm=k=>{const sx=x+k*7.8*ab,sy=by-12,[ax,ay]=hand(k),L0=Math.hypot(ax-sx,ay-sy)||1,ang=Math.atan2(ay-sy,ax-sx);
    ctx.save();ctx.translate(sx,sy);ctx.rotate(ang);const up=k<0?1:-1; // lit from the left
    ha([[-1,-2.7],[L0*.55,-2.2],[L0*.55,2.2],[-1,2.7]],N,[0,2.6*up,0,-2.6*up],.7);
    ha([[L0*.42,-3.1],[L0*.86,-2.1],[L0*.86,2.1],[L0*.42,3.1],[L0*.34,0]],M,[0,3*up,0,-3*up],.7,HA_M);haL([[L0*.47,-2.7],[L0*.41,0],[L0*.47,2.7]],A[2],.75);ctx.restore();
    // a steel gauntlet: a leather palm under plated knuckles
    ctx.beginPath();ctx.arc(ax,ay-.2,2.6,0,7);if(HA.flat)ctx.fillStyle=M[2];else{const g=ctx.createRadialGradient(ax-1,ay-1.4,.2,ax,ay,3);g.addColorStop(0,M[0]);g.addColorStop(.35,M[1]);g.addColorStop(.7,M[3]);g.addColorStop(1,M[4]);ctx.fillStyle=g;}ctx.fill();ctx.strokeStyle=M[5];ctx.lineWidth=.7;ctx.stroke();
    if(!bk){haL([[ax-1.9,ay-.6],[ax,ay+.3,ax+2,ay-.7]],M[4],.5);haL([[ax+sf*.4,ay+.2],[ax+sf*.5,ay+1.9]],M[4],.45);}
    plate(k,sx,sy);};
  // shoulders: one great swept plate over two, and a small one on the sword side
  const plate=(k,sx,sy)=>{const o=k,big=k===-sf;
    const Q=(p,R,st,lw)=>ha(p.map(z=>z.map((v,i)=>i%2?sy+v:sx+o*v)),R,[sx-3.5,sy-6,sx+5,sy+6],lw===undefined?.75:lw,st),q=(p,c,w)=>haL(p.map(z=>z.map((v,i)=>i%2?sy+v:sx+o*v)),c,w);
    if(big){Q([[-2,2],[6.4,2.6,8.2,7.4],[3,8.2,-1.4,5.6]],M,[[0,2],[1,4]]);Q([[-3,0],[6.6,-.6,9.6,4.6],[4,6,-2.6,3.4]],M,[[0,1],[.5,2],[1,4]]);q([[8.6,4.5],[3.6,5.2,-1.8,2.9]],A[2],.8);
      Q([[-4.2,1.2],[-4,-4.4,2.4,-5],[7.4,-5.2,12,-8.6],[11.8,-1.6,8.8,2.6],[3,3.4,-4.2,1.2]],M,HA_M);q([[-3.2,.5],[3,2.4,8.2,1.7],[10.4,-1.6,11.1,-6.2]],A[4],1.7);q([[-3.2,.5],[3,2.4,8.2,1.7],[10.4,-1.6,11.1,-6.2]],A[1],1);q([[-2.6,-1.8],[-.6,-4,4.4,-3.9]],'#ffffff',.8);
      ctx.beginPath();ctx.arc(sx+o*3.8,sy-1.1,1.35,0,7);ctx.fillStyle=A[2];ctx.fill();ctx.strokeStyle=A[5];ctx.lineWidth=.5;ctx.stroke();ctx.beginPath();ctx.arc(sx+o*3.8-.4,sy-1.5,.45,0,7);ctx.fillStyle=A[0];ctx.fill();}
    else{Q([[-2.6,1],[4.6,.6,6.6,5.2],[2,6,-2,3.8]],M,[[0,2],[1,4]]);Q([[-3.4,1.4],[-3,-3.6,2.2,-3.8],[6,-2.8,6.6,2.6],[2,3,-3.4,1.4]],M,HA_M);q([[-2.6,.8],[2,2.1,5.7,1.8]],A[1],.9);q([[-2,-1.4],[-.4,-2.9,2.6,-2.8]],'#ffffff',.6);}};
  const first=!sit&&!ride&&!opt.cast&&!opt.hands?sf:opt.cast&&!opt.hands?-1:-sf;
  // (v2.3.820) the sword in the right fist, arm and all (js/jobswing.js)
  const VA={x,by,bw:ab,walk,wk,skin:M},CA={up:N,lo:M,glove:M},right=n=>{const q=rightArmDraw(VA,WP,CA,hand(WP.k),n);if(n!==2)plate(WP.k,q[0],q[1]);};
  const late=(sit||ride)&&typeof D8V!=='undefined'&&D8V&&D8V.dir>0;if(WP){if(!WP.near)right(0);if(bk||WP.near)arm(-WP.k);}else if(bk){for(const k of [-sf,sf])arm(k);}else if(!late)arm(first);
  // ---- hip plates in two layers that leave the legs free, a tabard with the sworn blade ----
  const wv=sway*.16;if(SD){ctx.save();ctx.translate(x-sf*.6,0);ctx.scale(.76,1);ctx.translate(-x,0);}
  for(const k of [-1,1]){const T1=(d,e,R,st)=>ha([[x+k*2.8,by-.8],[x+k*7.2,by-.8],[x+k*(9.4+d)+wv,by+2.2+e],[x+k*(7.4+d)+wv,by+4.4+e],[x+k*(3.6+d*.4)+wv,by+2.8+e]],R,[x+k*5-3.4,by-1,x+k*5+4,by+4+e],.7,st);
    T1(.7,2,N,[[0,1],[.5,2],[1,4]]);haL([[x+k*9.7+wv,by+3.8],[x+k*7.9+wv,by+5.7],[x+k*4.4+wv,by+4.3]],A[1],.7);T1(0,0,M,HA_M);haL([[x+k*8.9+wv,by+1.8],[x+k*7.2+wv,by+3.6],[x+k*4+wv,by+2.2]],A[2],.6);}
  if(!bk&&!sit){const m=f*1,tb=[[x+m-2.9,by-.6],[x+m+2.9,by-.6],[x+m*1.3+3.2+wv*2,by+6],[x+m*1.3+wv*2.6,by+8.6],[x+m*1.3-3.2+wv*2,by+6]];ha(tb,N,[x+m-3,by,x+m+3,by+8],.7,[[0,1],[.45,2],[1,3]]);
    haL([[x+m*1.3-2.6+wv*2,by+5.5],[x+m*1.3+wv*2.6,by+7.6],[x+m*1.3+2.6+wv*2,by+5.5]],A[1],.8);
    const tx=x+m*1.15+wv,ty=by+3.7;haL([[tx,ty-1.7],[tx+wv*.3,ty+2.2]],A[0],.95);haL([[tx-1.2,ty-.7],[tx+1.2,ty-.7]],A[1],.8);}
  // ---- breastplate ----
  const w=7.5*bw,q=5.4*bw,m=f*(SD?2.6:1.2),chest=[[x-w,by-14.6],[x,by-13,x+w,by-14.6],[x+w+.9,by-8.4,x+q,by-1.2],[x,by+.4,x-q,by-1.2],[x-w-.9,by-8.4,x-w,by-14.6]];
  ha(chest,M,[x-w,by-13,x+w,by-3],.8,[[0,1],[.3,0],[.46,1],[.62,2],[1,4]]);ctx.save();haPath(chest);ctx.clip();
  if(!bk){ha([[x+m,by-14],[x+w+2,by-14],[x+w+2,by+1],[x+m,by+1]],M,[x+m,by-10,x+w+1,by-6],0,[[0,M[3]+'66'],[1,M[4]+'88']]);
    ha([[x-w-1,by-4.4],[x+m,by-6.6+4.6,x+w+1,by-4.4],[x+w+1,by+1],[x-w-1,by+1]],N,[x,by-5,x,by],.5,[[0,2],[1,3]]);haL([[x-w,by-4.7],[x+m,by-2.4,x+w,by-4.7]],A[2],.8);}
  else haL([[x,by-14],[x,by]],M[3],.8);
  if(!HA.flat){const sh=ctx.createRadialGradient(x+f,by-12.6,2,x+f,by-12.6,8.6);sh.addColorStop(0,'rgba(24,18,60,.55)');sh.addColorStop(1,'rgba(24,18,60,0)');ctx.fillStyle=sh;ctx.fillRect(x-12,by-16,24,14);}ctx.restore();
  if(!bk){haL([[x-w*.82,by-12.4],[x-w*.95,by-8.4,x-q*.86,by-4.6]],'#ffffff',.55);haStar(x+m*.8,by-6.6,3.3,A);}
  // belt
  ha([[x-q-.7,by-2],[x,by-.6,x+q+.7,by-2],[x+q+1,by+.3],[x,by+1.7,x-q-1,by+.3]],B,[x-q,by-2,x+q,by+1],.65);
  if(!bk)ha([[x+m-2,by-1.7],[x+m+2,by-1.7],[x+m+1.5,by+1.3],[x+m,by+2.1],[x+m-1.5,by+1.3]],A,[x+m-2,by-2,x+m+2,by+2],.55,[[0,0],[.4,1],[1,3]]);
  else{cape();if(!sit)sheathD();}
  if(SD)ctx.restore();
  if(!bk&&sit)if(typeof D8V!=='undefined'&&D8V&&(D8V.side||D8V.dir))d8SitLegs(x,y,by,sf,'stretch',D,M,A,1);else haSitLegs(x,y,sf,D,M,A);
  if(!bk){if(!WP){if(late)arm(first);arm(-first);}else if(!WP.near)arm(-WP.k);if(WP&&WP.near)right(1);}
  // ---- collar and head ----
  if(!bk){sq(()=>{ha([[x-6.4,by-15.4],[x-6.6,by-11.6,x+m,by-9.6],[x+6.6,by-11.6,x+6.4,by-15.4]],N,[x-6,by-15,x+6,by-10],.7,[[0,2],[1,4]]);haL([[x-5.6,by-13],[x-4,by-11,x+m,by-10.5],[x+4,by-11,x+5.6,by-13]],A[1],.7);});
    const fc=SD?haFaceSide(hx,hy,sf,L,H,{down:typeof HERO_DOWN!=='undefined'&&HERO_DOWN,shout:!!HW_ATK&&HW_ATK.crouch>1.2,shut:!!opt.sit}):haFace(hx,hy,f,sf,L,H,{down:typeof HERO_DOWN!=='undefined'&&HERO_DOWN,shout:!!HW_ATK&&HW_ATK.crouch>1.2,shut:!!opt.sit});if(SD)haHairSide(hx,hy,sf,H,now,walk,fc,Y,hat,L.skin);else haHairFront(hx,hy,sf,H,now,walk,fc,Y,hat);}
  else{if(WP&&WP.near)right(1);haHairRear(hx,hy,sf,H,now,walk,Y,hat);}
  if(WP&&WP.near)right(2);
  const raw=ctx;if(HA.lit)ctx=HA.lit;
  if(!bk&&(opt.fc||opt.mo)&&typeof drawFaceGear==='function')SD?d8Gear(opt.fc,opt.mo,hx,hy,sf):drawFaceGear(opt.fc,opt.mo,hx,hy,sf);
  else if(bk&&(opt.fc||opt.mo)&&typeof h8GearBack==='function')h8GearBack(opt.fc,opt.mo,hx,hy);
  if(JH&&typeof jobHead==='function')jobHead(opt.cls,hx,hy,f,bk);
  if(opt.hat&&!(typeof hat2==='function'&&hat2(opt.hat,hx,hy,Math.abs(f)<.6?sf*.6:f,bk,walk,G,sd)))hero2Hat(opt.hat,hx,hy,sf,bk,walk,G,sd,sit);
  ctx=raw;
  return by;}
{const _dh2=drawHuman2;drawHuman2=function(x,y,body,hair,face,walk,opt={}){if(window.HERO_OLDART||window.FIT3_OFF||opt.cls!=='warden')return _dh2.apply(this,arguments);
  const c=ctx,raw=typeof H3V!=='undefined'&&H3V.c;HA.lit=raw?c:null;if(raw)ctx=raw;ctx.save();try{return drawWardenNew(x,y,hair,face,walk,opt);}finally{ctx.restore();ctx=c;HA.flat=false;}};}

// the hand drawn over the weapon from behind (js/render.js) wears the gauntlet too
function haHand(p){return p.cls==='warden'&&!window.HERO_OLDART&&!window.FIT3_OFF?'#b9c6da':null;}
