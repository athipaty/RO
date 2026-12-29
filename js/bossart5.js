"use strict";
/* ================= Hopper Chieftain, Old Hornback, Old Woolhorn and Greymane Alpha drawn anew =================
   Fifth set (owner request): the first beasts a new player meets, with the tools of js/wyrmart.js, bossart3.js and bossart4.js.
     Hopper Chieftain  a big hare with a cape of leaves, a gold crown, war paint and tall ears
     Old Hornback      a white mountain ram: a cloud of wool, great ivory curls, a beard, a red collar with gold studs
     Old Woolhorn      its golden cousin: honey wool with flowers in it, copper curls, a garland
     Greymane Alpha    a blue-grey wolf with a great silver mane, a bushy tail and a scar over one eye
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */
function bossKit4(G,K,C){const {c,Z,OL,fr,sd,mv,ph,E,str,rear,pt,dep,add,trace,edge,flow,tube,spike}=G,{puff}=K;
  // a pointed lock of fur or a leaf from b0 to t0 (both [a,b,h]); w its half width, vein its middle line
  const lock=(b0,t0,w,T,vein,ow)=>{const a=pt(...b0),t=pt(...t0),dx=t.x-a.x,dy=t.y-a.y,l=Math.hypot(dx,dy);if(l<2)return;const nx=-dy/l*w*Z,ny=dx/l*w*Z,m={x:a.x+dx*.42,y:a.y+dy*.42};
    c.beginPath();c.moveTo(a.x+nx*.5,a.y+ny*.5);c.quadraticCurveTo(m.x+nx*1.7,m.y+ny*1.7,t.x,t.y);c.quadraticCurveTo(m.x-nx*1.7,m.y-ny*1.7,a.x-nx*.5,a.y-ny*.5);c.closePath();edge(ow||2.2);c.fillStyle=T[1];c.fill();
    const s=nx*-.5+ny*-1>0?1:-1;c.beginPath();c.moveTo(a.x+nx*.4*s,a.y+ny*.4*s);c.quadraticCurveTo(m.x+nx*1.5*s,m.y+ny*1.5*s,t.x,t.y);c.quadraticCurveTo(m.x+nx*.3*s,m.y+ny*.3*s,a.x+nx*.4*s,a.y+ny*.4*s);c.closePath();c.fillStyle=T[2];c.fill();
    if(vein){c.strokeStyle=T[0];c.lineWidth=1.1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+dx*.8,a.y+dy*.8);c.stroke();}};
  // how far foot o has swung and how high it is lifted
  const step=(o,L,H)=>{if(!mv)return [0,0];const v=((ph+o)/6.2832%1+1)%1;if(v<.62)return [L*(1-2*v/.62),0];const w=(v-.62)/.38;return [L*(2*E(w)-1),Math.sin(w*Math.PI)*H];};
  // a leg: o {a,b,w,up,o,hind,r:[hip,knee,ankle],T,far,foot,hoof,toe}
  const leg=o=>{const [f,lf]=step(o.o,o.L||5.6,o.H||4.6),b=o.b,bb=b*(o.w+(o.out||1)),T=b*sd>=-.3||fr>1.2||fr<-1.2?o.T:o.far,x=o.a+f+(o.hind?-1:1)-str*(o.hind?1.4:-2.4),[r0,r1,r2]=o.r;
    add(dep(o.a,b*o.w)+(o.hind?0:.6)+(o.z||0),()=>{const k=o.up;if(o.hind)tube(flow([[o.a,b*(o.w-1),k,r0],[o.a+2.4+f*.4,bb,k*.62+lf*.5,r1],[x-3.4,bb,k*.36+lf,r2+.3],[x-1.4,bb,3+lf,r2]],4),T,1.3);else tube(flow([[o.a,b*(o.w-1),k,r0],[o.a-1+f*.4,bb,k*.56+lf*.5,r1],[x-.6,bb,k*.26+lf,r2],[x,bb,3+lf,r2]],4),T,1.3);
      if(o.hoof){const q=[[-2.6,4.2],[2.6,4.2],[4,.4],[-2.8,.4]].map(v=>v);const h=pt(x+.4,bb,3.4+lf),g=pt(x+1,bb,.6+lf),R=(r2+.5)*Z;c.beginPath();c.moveTo(h.x-R,h.y);c.lineTo(h.x+R,h.y);c.lineTo(g.x+R*1.24,g.y);c.quadraticCurveTo(g.x,g.y+R*.7,g.x-R*1.24,g.y);c.closePath();edge(2.4);c.fillStyle=o.hoof[1];c.fill();c.strokeStyle=o.hoof[0];c.lineWidth=1.2;c.beginPath();c.moveTo(h.x+R*.2*fr,h.y+.6);c.lineTo(g.x+R*.2*fr,g.y+R*.3);c.stroke();}
      else{tube([[x-1,bb,2.5+lf,r2+.5],[x+2.6,bb,2+lf,r2+.5]],o.foot,1.3);if(fr>-.4){c.strokeStyle=OL;c.lineWidth=1.3;for(const s of [-1,1]){const u=pt(x+5.6,bb+s*1.3,3+lf),v=pt(x+6,bb+s*1.4,.9+lf);c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke();}}}});};
  // an eye that glares: v its place, nose the point it slants to, k how much it faces the camera
  const eye=(v,nose,R,k,col,lid)=>{if(k<.14)return;const s=nose.x>=v.x?1:-1,X=R*Z*Math.max(.5,Math.min(1,k*1.15)),Y=R*Z*1.04;c.beginPath();c.ellipse(v.x,v.y,X,Y,0,0,7);c.fillStyle='#fffaf0';c.fill();edge(1.9);
    c.fillStyle=col[1];c.beginPath();c.ellipse(v.x+s*X*.12,v.y+Y*.12,X*.74,Y*.8,0,0,7);c.fill();c.fillStyle=col[0];c.beginPath();c.ellipse(v.x+s*X*.12,v.y+Y*.42,X*.52,Y*.42,0,0,7);c.fill();c.fillStyle='#1a0c10';c.beginPath();c.ellipse(v.x+s*X*.14,v.y+Y*.1,X*.3,Y*.52,0,0,7);c.fill();puff({x:v.x-X*.24,y:v.y-Y*.12},Math.max(.7,X*.22),'#fff');
    c.beginPath();c.moveTo(v.x-s*X*1.4,v.y-Y*1.3);c.quadraticCurveTo(v.x-s*X*.2,v.y-Y*1.9,v.x+s*X*1.36,v.y-Y*.16);c.quadraticCurveTo(v.x,v.y-Y*.62,v.x-s*X*1.4,v.y-Y*1.3);c.closePath();c.fillStyle=lid;c.fill();edge(1.4);};
  // a cloud of wool: balls [a,b,h,r,nx up-left lightness]
  const wool=(l,T,ln,after,top)=>{const q=l.map(v=>{const o=pt(v[0],v[1],v[2]);o.r=v[3]*Z;o.k=top?-o.y:dep(v[0],v[1])+v[2]*.9;o.v=v;return o;}).sort((A,B)=>A.k-B.k);c.beginPath();for(const o of q){c.moveTo(o.x+o.r+1.7*G.lw,o.y);c.arc(o.x,o.y,o.r+1.7*G.lw,0,6.2832);}c.fillStyle=OL;c.fill();
    const m=q.reduce((s,o)=>[s[0]+o.x/q.length,s[1]+o.y/q.length],[0,0]);for(const o of q){const e=((m[0]-o.x)*.5+(m[1]-o.y))/(15*Z);puff(o,o.r+.2,e<-.42?T[0]:e>.34?T[2]:T[1]);c.strokeStyle=ln;c.lineWidth=1.3;c.beginPath();c.arc(o.x,o.y,o.r*.96,-.5,2.3);c.moveTo(o.x-o.r*.12+Math.cos(2.6)*o.r*.42,o.y+Math.sin(2.6)*o.r*.42);c.arc(o.x-o.r*.12,o.y,o.r*.42,2.6,6.6);c.stroke();if(e>-.42){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.5;c.beginPath();c.arc(o.x,o.y,o.r*.7,3.6,4.7);c.stroke();}if(after)after(o);}};
  const flower=(o,r,col,mid)=>{c.beginPath();for(let i=0;i<5;i++){const a=i*1.2566+.3,X=o.x+Math.cos(a)*r*.8,Y=o.y+Math.sin(a)*r*.8;c.moveTo(X+r*.62,Y);c.arc(X,Y,r*.62,0,6.2832);}edge(1.1);c.fillStyle=col;c.fill();puff(o,r*.5,mid);};
  const shade=(l,w,col)=>{const q=[];for(let i=0;i<22;i++){const t=i/22*6.2832;q.push(pt(Math.cos(t)*l,Math.sin(t)*w,0));}trace(q);c.fillStyle=col;c.fill();};
  // a head: points in its own frame, tipped forward by pit
  const frame=(hd,pit)=>{const cp=Math.cos(pit),sp=Math.sin(pit),B=(a,b,h)=>[hd[0]+a*cp+h*sp,hd[1]+b,hd[2]-a*sp+h*cp];return {B,BP:(a,b,h)=>pt(...B(a,b,h)),T:(l,T,w,n)=>tube(flow(l.map(v=>[...B(v[0],v[1],v[2]),v[3]]),n||4),T,w),vis:(na,nb)=>(na*fr+nb*sd)/1.4142};};
  // dust that jumps up when the blow lands
  const dust=(a,k,col)=>{if(k<.1)return;for(let i=0;i<9;i++){const t=i/9*6.283,o=pt(a+Math.cos(t)*(7+k*9),Math.sin(t)*(8+k*11),2+k*4*(i%3));c.globalAlpha=B3.ga*k*.85;puff(o,(2+i%3)*Z,col);}c.globalAlpha=B3.ga;};
  return {lock,step,leg,eye,wool,flower,shade,frame,dust};}

/* ---- Hopper Chieftain ---- */
const BK_HOP={OL:'#2c1608',fur:['#9a5826','#d58c46','#f7c285'],far:['#6e3e1c','#a2632f','#c98e54'],cream:['#dcbc8e','#fff0d4','#ffffff'],leaf:['#2a7a34','#58b83c','#b8ee70'],leaf2:['#1f6a3a','#3a9a44','#8ad860'],gold:['#a8681c','#f0bc48','#fff3b8'],pink:'#ff9ea8',paint:'#e8283a',glow:'255,220,120'};
function drawHopper(p,O){const C=BK_HOP,G=bossKit(p,C,O,1.02),K=bossKit2(G),{crown}=bossKit3(G,K),{lock,step,eye,shade,frame,dust}=bossKit4(G,K,C),{c,Z,OL,fr,sd,mv,ph,idle,br,rear,str,pt,dep,add,trace,edge,glow,flow,tube,done}=G,{puff}=K;
  const hop=mv?Math.max(0,Math.sin(ph))*5.4:0,H=hop+(mv?0:br*.4)-rear*2.4,nr=sd>=0?1:-1,back=fr<=0;
  c.save();c.lineJoin='round';c.lineCap='round';shade(18-hop*.6,12-hop*.4,'rgba(30,14,4,.3)');
  // hind legs: a round haunch on a long foot; the front paws reach out in the hop
  for(const b of [-1,1]){const T=b*nr>0||Math.abs(sd)<.4?C.fur:C.far,f=mv?Math.sin(ph-.6)*4:0;add(dep(-6,b*9)+(b*nr>0?5:-2),()=>{tube([[-11-f,b*9.4,2.8+hop*.8,3],[-4-f*.6,b*9.8,2.6+hop*.7,3.2],[2.6-f*.4,b*10,2.4+hop*.7,2.8]],C.cream,1.4);tube([[-7,b*7.2,11.6+H,8.2],[-5.6,b*8.2,9.4+H,6.8]],T,1.5);
      if(b*nr>0&&Math.abs(sd)>.5){c.strokeStyle=C.paint;c.lineWidth=2;for(const k of [0,3]){const v=pt(-7+k,b*14.6,14.4+H-k*.3),w=pt(-6.4+k,b*15.4,8.6+H-k*.3);c.beginPath();c.moveTo(v.x,v.y);c.lineTo(w.x,w.y);c.stroke();}}});
    const g=mv?Math.sin(ph+.9)*4.4:0,l=mv?Math.max(0,Math.cos(ph+.9))*4:0;add(dep(8,b*5)+(b*nr>0?3:-1.5),()=>{tube(flow([[6.4,b*5,15+H,4.6],[8,b*6,9+H*.8+l,3.5],[9+g+str*3,b*6,3.4+l+rear*4,2.9]],4),T,1.4);tube([[9+g+str*3,b*6,2.6+l+rear*4,3.1],[11.6+g+str*3,b*6,2.2+l+rear*4,2.9]],C.cream,1.3);});}
  // body, cream chest, tail
  const M=[[-9,0,13+H,10],[-3,0,14.6+H,10.8+br*.2],[4,0,17+H,9.6],[8.6,0,20.6+H,7.4]];
  add(dep(-17,0)+(back?6:-6),()=>{const o=pt(-18.4,0,15+H);puff(o,6.4*Z,C.cream[0],2.6);puff({x:o.x-.8,y:o.y-1},5.2*Z,C.cream[1]);puff({x:o.x-2,y:o.y-2.4},2.6*Z,'#fff');});
  add(dep(-1,0),()=>{tube(flow(M,4),C.fur,1.6);if(fr>.1){for(const [b,l] of [[-3.4,8],[3.4,8],[0,11]])lock([10.6,b,20+H],[13,b*1.1,20+H-l],3.4,C.cream,0,1.6);}});
  // the cape of leaves: rows laid like tiles from the tail to the neck, a gold cord at the throat
  add(dep(-2,0)+7.5,()=>{const rows=[[-13,11.6,8.4,5,1.15],[-8,12.6,9,5,1.3],[-2.6,13,9,5,1.35],[2.8,12.4,8.4,5,1.3]];rows.forEach(([a,r,L,n,w],i)=>{const l=[];for(let j=0;j<n;j++){const t=((j+(i%2?.5:0))/(n-1)*2-1)*w;if(Math.abs(t)>w+.1)continue;l.push(t);}l.sort((A,B)=>Math.sin(A)*sd-Math.sin(B)*sd);for(const t of l){const cy=14.4+H+(a+13)*.22,s=Math.sin(t),k=Math.cos(t),wv=Math.sin(now*1.7+t*3+i)*.6;if(s*sd+k*.9<-.35)continue;lock([a+3,s*(r-1.6),cy+k*(r-1.2)],[a-L,s*(r+3),cy+k*(r+1)-2.4+wv-Math.abs(s)*2.4],3.7,(i+Math.round(t*2))%2?C.leaf:C.leaf2,1,2);}});});
  // ---- the head ----
  const hd=[13.4+str*5-rear*2,0,32+H+idle*.3+rear*1.6-str*4],F=frame(hd,str*.4-rear*.2),{B,BP,T,vis}=F,ew=Math.sin(now*1.6)*.8;
  add(dep(12,0)+(back?-9:11),()=>{
    const ear=b=>{const tw=b>0&&Math.sin(now*.9)>.93?2:0,l=[[-1.6,b*4,6,3.2],[-3.4-rear*3,b*5.4,14,4],[-5.4-rear*7+str*2,b*(7.2+ew*.3)+tw,23,3.4],[-8-rear*10+str*3,b*8.6+tw*2,30.6-rear*3,1.2]];T(l,C.fur,1.5);if(!back)tube(flow(l.slice(0,3).map(v=>[...B(v[0]+1.5,v[1],v[2]+.6),v[3]*.5]),4),['#e87a88',C.pink,'#ffc8cc'],.1);if(b<0){const o=BP(-4.6-rear*4,b*8.6,15);c.strokeStyle=C.gold[1];c.beginPath();c.arc(o.x,o.y,2.5,0,7);edge.line(3.4);c.strokeStyle=C.gold[1];c.lineWidth=1.8;c.stroke();}};
    const cr=()=>{const q=B(1.4,0,7);crown(q[0],q[1],q[2],5.2,6,4.2,7.4,C.gold,C.paint);};
    if(back){cr();T([[4,0,-1.6,6.4],[0,0,0,9.2]],C.fur,1.6);ear(-nr);ear(nr);return;}
    ear(-nr);ear(nr);
    tube([[...B(-1,0,0),9.2],[...B(1.4,0,-.4),9]],C.fur,1.6);
    for(const b of [-1,1])if(vis(.4,b*.9)>.1)for(const k of [0,1])lock(B(1,b*8,-2-k*2.4),B(-1.6,b*12.4,-3.6-k*3.4),1.9,C.fur,0,1.6);
    // muzzle: two cream cheeks, a nose, buck teeth
    const near=[-nr,nr];tube([[...B(6.6,0,-4.4),4.6],[...B(8,0,-4),4.2]],C.cream,1.2);for(const b of near){const o=BP(8.8,b*2.5,-3.6);puff(o,3.7*Z,C.cream[1],1.2);}for(const b of near)puff(BP(8.9,b*2.4,-3.6),3.5*Z,C.cream[1]);
    const t=BP(10.6,0,-7);if(vis(1,0)>.2){c.fillStyle='#fff';c.beginPath();c.roundRect(t.x-2.1,t.y-1,4.2,4.4*Z,1);edge.line(1.8);c.fill();c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.moveTo(t.x,t.y);c.lineTo(t.x,t.y+4);c.stroke();}
    const n=BP(12.2,0,-1.8);trace([{x:n.x-2.6,y:n.y-1.5},{x:n.x+2.6,y:n.y-1.5},{x:n.x,y:n.y+2}]);edge(2);c.fillStyle='#ff6f86';c.fill();
    for(const b of near){const k=vis(.72,b*.69),v=BP(6.4,b*5.4,1.4);eye(v,n,3.1,k,['#ff7a1c','#ffc23a'],C.fur[0]);if(k>.2){c.strokeStyle=C.paint;c.lineWidth=2;for(const q of [0,2.6]){const o=BP(5.2,b*(6.7+q*.1),-3.2-q),w=BP(2.4,b*(8.6+q*.1),-2.4-q);c.beginPath();c.moveTo(o.x,o.y);c.lineTo(w.x,w.y);c.stroke();}}
      if(k>0){c.strokeStyle='rgba(60,30,10,.75)';c.lineWidth=1;for(const q of [0,1]){const o=BP(9,b*4.4,-3.4-q),w=BP(8,b*13,-2-q*4);c.beginPath();c.moveTo(o.x,o.y);c.lineTo(w.x,w.y);c.stroke();}}}
    cr();});
  add(95,()=>{if(str>.1)dust(6,str,'#d8c098');for(let i=0;i<4;i++){const t=(now*.16+i*.27)%1,v=pt(-16+i*8,(i%2?1:-1)*(17+Math.sin(t*5)*3),40-t*38);c.save();c.translate(v.x,v.y);c.rotate(t*7+i);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.9;c.fillStyle=C.leaf[i%2+1];c.beginPath();c.ellipse(0,0,3,1.4,0,0,7);c.fill();c.restore();}});
  done();c.restore();return 0;}

/* ---- the two rams ---- */
const BK_RAM={
 hornback:{OL:'#1c2336',wool:['#aebcd6','#e9eef8','#ffffff'],ln:'rgba(98,120,165,.55)',face:['#3c465e','#65728e','#9aa8c4'],far:['#2e3649','#4b566e','#707e98'],horn:['#94714a','#e4cba0','#fff6de'],band:'rgba(110,74,40,.75)',hoof:['#1c2030','#3a4056'],eye:['#f08a1c','#ffd24a'],glow:'200,225,255',col:['#8a2030','#dc3f4c','#ff9c94'],gold:['#a8681c','#f0bc48','#fff3b8'],shade:'rgba(12,16,32,.3)',old:true},
 woolhorn:{OL:'#3a1c06',wool:['#dd9420','#ffcb42','#fff2a8'],ln:'rgba(176,96,10,.55)',face:['#55301a','#875230','#bc8558'],far:['#40240f','#663c20','#8f6240'],horn:['#8e3a18','#e27a38','#ffcb94'],band:'rgba(110,36,10,.7)',hoof:['#2a160a','#4e2e1a'],eye:['#e02c1c','#ff7a4a'],glow:'255,214,90',gold:['#a8681c','#f0bc48','#fff3b8'],leaf:['#2a7a34','#58b83c','#b8ee70'],shade:'rgba(40,20,4,.3)'}};
const BK_WOOL=(()=>{const l=[];for(let i=0;i<30;i++){const z=1-(i+.5)/30*1.62,t=i*2.39996,r=Math.sqrt(Math.max(0,1-z*z));l.push([-3+Math.cos(t)*r*13.4,Math.sin(t)*r*8.4,21.5+z*8,5.2+(i*7%5)*.34]);}return l;})();
function drawRam(p,C,O){const G=bossKit(p,C,O,1.06),K=bossKit2(G),{lock,leg,eye,wool,flower,shade,frame,dust}=bossKit4(G,K,C),{c,Z,OL,fr,sd,mv,ph,idle,br,rear,str,pt,dep,add,trace,edge,glow,flow,tube,done}=G,{puff}=K;
  const H=(mv?Math.abs(Math.sin(ph))*1.2:br*.35),nr=sd>=0?1:-1,back=fr<=0;c.save();c.lineJoin='round';c.lineCap='round';shade(20,12,C.shade);
  if(!C.old){const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},23*Z,.4);c.restore();}
  for(const [a,b,o] of [[-10,-1,0],[7,-1,1.571],[-10,1,3.1416],[7,1,4.712]])leg({a,b,w:6.4,up:15+H,o,hind:a<0,r:[5.4,3.4,2.5],T:C.face,far:C.far,hoof:C.hoof,L:5,z:-4});
  add(dep(-17,0)+(back?8:-8),()=>{const o=[[-17,0,24+H,3.6],[-19.6,0,21.5+H,3.4]].map(v=>v);wool(o,C.wool,C.ln);});
  add(dep(-2,0),()=>{wool(BK_WOOL.map(v=>[v[0],v[1]*(1+br*.012),v[2]+H,v[3]]),C.wool,C.ln,C.old?null:o=>{const i=BK_WOOL.findIndex(v=>v[0]===o.v[0]);if(i%5===1&&i<22){lock([o.v[0],o.v[1],o.v[2]+4],[o.v[0]-4,o.v[1]*1.2,o.v[2]+6.4],1.6,C.leaf,0,1.3);flower({x:o.x-1,y:o.y-1.4},3*Z,i%2?'#ffffff':'#ff8fb4','#ffb52a');}});});
  // chest, and what it wears round the neck
  const hd=[14.4+str*3.4-rear*1.6,0,27+H+idle*.3+rear*2.4-str*7],F=frame(hd,.12+str*.85-rear*.3),{B,BP,T,vis}=F;
  add(dep(9,0)+(back?-5:4),()=>{wool([[8,-4.6,18,5],[8,4.6,18,5],[9.4,0,15.6,5.2],[9,-3.6,24,5.4],[9,3.6,24,5.4],[10.4,0,21,5.6]].map(v=>[v[0],v[1],v[2]+H,v[3]]),C.wool,C.ln);
    if(fr>-.3){const q=[];for(let i=0;i<=10;i++){const t=-.2+i/10*3.54;q.push([10+Math.sin(t)*5,Math.cos(t)*9.4,22+H-Math.sin(t)*6.4,1.7]);}if(C.old){tube(flow(q,2),C.col,1.3);for(const i of [2,8]){const v=q[i],o=pt(v[0]+1,v[1],v[2]);puff(o,2.1*Z,C.gold[1],1.4);puff({x:o.x-.6,y:o.y-.6},.8,C.gold[2]);}}
      else for(let i=0;i<q.length;i++){const v=q[i];lock(v,[v[0]+1,v[1]*1.24,v[2]-4.4],1.7,C.leaf,0,1.4);if(i%2)flower(pt(v[0]+.8,v[1],v[2]),2.9*Z,i%4===1?'#ff8fb4':'#ffffff','#ffb52a');}}});
  // ---- the head ----
  add(dep(14,0)+(back?-10:15)+str*4,()=>{
    const horn=b=>{const q=[];for(let i=0;i<=11;i++){const t=i/11,an=1.35+t*6.1,R=9.4*(1-t*.56);q.push([-3.2+Math.cos(an)*R,b*(4.6+t*8.6+Math.sin(t*3.1)*1.6),1.6+Math.sin(an)*R,4.3*(1-t)**.75+.8]);}
      const w=flow(q.map(v=>[...B(v[0],v[1],v[2]),v[3]]),2),o=tube(w,C.horn,1.5),s=w.map(v=>{const e=pt(v[0],v[1],v[2]);e.r=v[3]*Z;return e;});c.strokeStyle=C.band;c.lineWidth=1.5;for(let i=2;i<s.length-3;i+=2){const a=s[i-1],e=s[i+1],l=Math.hypot(e.x-a.x,e.y-a.y);if(l<1.2)continue;const nx=-(e.y-a.y)/l*s[i].r*.86,ny=(e.x-a.x)/l*s[i].r*.86,m=s[i],tx=(e.x-a.x)/l*s[i].r*.4,ty=(e.y-a.y)/l*s[i].r*.4;c.beginPath();c.moveTo(m.x+nx,m.y+ny);c.quadraticCurveTo(m.x+tx,m.y+ty,m.x-nx,m.y-ny);c.stroke();}};
    const ear=b=>lock(B(-1,b*5,-.6),B(-2.4,b*13,-5.4),2.5,C.face,0,1.8);
    const cap=()=>wool([[-3,-3,6.4,3.8],[-3,3,6.4,3.8],[.6,0,7.2,4.2],[-4.6,0,8,4.2]].map(v=>[...B(v[0],v[1],v[2]),v[3]]),C.wool,C.ln);
    const skull=()=>T([[-3,0,1,7],[2.6,0,.4,6.6],[8,0,-3,5],[11.6,0,-4.6,4.4]],C.face,1.5);
    if(back){skull();cap();horn(-nr);horn(nr);return;}
    horn(-nr);ear(-nr);ear(nr);
    if(C.old)for(const [b,l] of [[-2.6,9],[2.6,9],[0,13]])lock(B(8.4,b,-7),B(6.4+Math.sin(now*1.5)*.6,b*1.3,-7.6-l),2.3,C.wool,0,1.6);
    skull();
    // paler muzzle, nostrils, a grim mouth
    const n=BP(15.4,0,-4.4);if(vis(1,0)>.05){const m=BP(12.6,0,-5.4);c.fillStyle=C.face[2];c.beginPath();c.ellipse(m.x,m.y,4*Z,3.3*Z,0,0,7);c.fill();for(const b of [-1,1]){const v=BP(14.6,b*1.9,-3.4);c.fillStyle=OL;c.beginPath();c.ellipse(v.x,v.y,1.1,.8,0,0,7);c.fill();}c.strokeStyle=OL;c.lineWidth=1.3;const a=BP(12.6,-3,-8.2),d=BP(12.6,3,-8.2),e=BP(15,0,-6.6);c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(e.x,e.y,d.x,d.y);c.stroke();
      if(!C.old){const o=BP(15.4,0,-6);c.beginPath();c.arc(o.x,o.y+1.4,2.4,0,7);edge.line(3);c.strokeStyle=C.gold[1];c.lineWidth=1.6;c.stroke();}}
    for(const b of [-nr,nr])eye(BP(5.4,b*5.4,2.4),n,2.9,vis(.66,b*.75),C.eye,C.face[0]);
    if(C.old&&vis(.6,.8)>.2){const a=BP(8.8,4.6,1),d=BP(6,5.8,-4);c.strokeStyle='#ffc4b8';c.lineWidth=1.6;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(d.x,d.y);c.stroke();}
    cap();horn(nr);
    // it snorts
    const s=(now*.55)%1;if(s<.5||rear>.2){c.globalAlpha=B3.ga*(rear>.2?.7:(.5-s)*1.3);for(const b of [-1,1]){const v=BP(17+s*9,b*(2.4+s*6),-4+s*3);puff(v,(1.6+s*4)*Z,'#ffffff');}c.globalAlpha=B3.ga;}});
  add(95,()=>{dust(20,str,C.old?'#e8dcc0':'#ffe08a');if(!C.old)for(let i=0;i<7;i++){const t=(now*.3+i*.31)%1,v=pt(-15+i*5,Math.sin(i*2.1)*17,8+t*36);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);glow(v,5,.8*Math.sin(t*Math.PI));puff(v,1.2,'#fffbe0');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}

/* ---- Greymane Alpha ---- */
const BK_WOLF={OL:'#10131f',fur:['#3b4766','#62739c','#9db1d6'],far:['#2a334a','#46537a','#6a7ba2'],mane:['#8fa2c8','#dde6f7','#ffffff'],mane2:['#6d80a8','#b4c3e0','#e6eefb'],sock:['#a3b2cf','#e6edf9','#ffffff'],eye:['#d81c2c','#ff5a48'],glow:'255,70,60',shade:'rgba(8,10,24,.32)'};
function drawAlphaWolf(p,O){const C=BK_WOLF,G=bossKit(p,C,O,1.06),K=bossKit2(G),{lock,leg,eye,shade,frame,dust}=bossKit4(G,K,C),{c,Z,OL,fr,sd,mv,ph,idle,br,rear,str,pt,dep,add,trace,edge,glow,flow,tube,spike,done}=G,{puff}=K;
  const H=(mv?Math.abs(Math.sin(ph))*1.3:br*.35)-rear*2.4,nr=sd>=0?1:-1,back=fr<=0,wind=Math.sin(now*2.2);c.save();c.lineJoin='round';c.lineCap='round';shade(23,12,C.shade);
  for(const [a,b,o] of [[-13,-1,0],[8,-1,3.1416],[-13,1,3.1416],[8,1,0]])leg({a,b,w:6.4,up:20+H,o,hind:a<0,r:a<0?[7.4,4.6,2.7]:[6.4,4,2.9],T:C.fur,far:C.far,foot:C.sock,L:7,H:5,out:1.4});
  // the tail: a great brush, silver at the tip
  add(dep(-26,0)+(back?6:-4),()=>{const w=Math.sin(now*(mv?4:1.6))*(mv?3:2.2),l=[[-18,0,25+H,3.6],[-25,w*.4,24+H,5.4],[-32,w,24+H,7],[-39,w*1.6,28+H,6],[-45,w*2,34+H,2]];
    for(const [a,h,x,y,q] of [[-26,21,-33,13,3],[-26,28,-34,35,3],[-31,19,-40,14,3.4],[-31,30,-40,38,3.4]])lock([a,w*.8,h+H],[x,w*1.3,y+H+wind*.5],q,C.fur,0,1.9);tube(flow(l,4),C.fur,1.5);
    for(const [a,b,h,x,y,q] of [[-37,1.6,33,-44,40,2.4],[-36,-1.6,23,-43,18,2.4],[-34,0,30,-39,37,2.2]])lock([a,w*1.4+b,h+H],[x,w*2+b*1.5,y+H+wind*.8],q,C.mane,0,1.6);
    tube(flow([[-35,w*1.25,26+H,6.6],[-40,w*1.7,29+H,5.8],[-45,w*2,33+H,3.4],[-49,w*2.4,38+H+wind*.6,.5]],4),C.mane,1.4);for(const [a,b,h,x,y] of [[-36,3,28,-30,30],[-36,-3,26,-30,25],[-37,0,31,-30.5,33]])lock([a,w*1.3+b,h+H],[x,w*.9+b*1.3,y+H],2,C.mane,0,.1);});
  // body, a paler belly, fur along the back
  const M=[[-15,0,23+H,8.4],[-7,0,22.6+H,8.4],[1,0,23.4+H,10+br*.2],[8,0,25.4+H,11]];
  add(dep(-3,0),()=>{tube(flow(M,4),C.fur,1.6);if(Math.abs(sd)>.4){for(let i=0;i<5;i++)lock([-12+i*4.4,nr*6.4,16.4+H],[-15.6+i*4.4,nr*7,11.6+H],2.4,C.mane2,0,1.5);c.strokeStyle='#ffc0b8';c.lineWidth=1.7;for(const k of [0,3.4]){const a=pt(-8+k,nr*7.6,27+H),b=pt(-10+k,nr*8.6,20.6+H);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}}
    for(let i=0;i<5;i++){const a=-15+i*4;lock([a+2,0,30+H],[a-4,wind*.5,35.4+H+i*.6],2.2,C.mane2,0,1.6);}});
  // ---- the mane: rings of long locks round the neck, blown back ----
  const rings=[[1,24.6,8,12,9,C.mane2],[6,26.6,8.4,13,10,C.mane],[11,29.4,7.8,11,10,C.mane2],[14.6,31.6,6.4,9,9,C.mane]];if(back)rings.reverse();
  const hd=[20+str*7-rear*4,0,35+H+idle*.3+rear*2-str*7],F=frame(hd,.06+str*.3-rear*.34),{B,BP,T,vis}=F,gp=1+Math.max(0,idle)*.5+rear*4+(str>.5?1:str*6);
  rings.forEach(([a,h,r,L,n,T0],i)=>add(dep(5,0)+(back?-1:6)+i*.05,()=>{const l=[];const s=a/15,A=a+str*5*s-rear*3*s,Hh=h+H+(rear*1.6-str*5)*s;for(let j=0;j<n;j++){const t=(j+(i%2?.5:0))/n*6.2832,bb=Math.sin(t),k=Math.cos(t);l.push([bb*sd+k*.5,bb,k]);}l.sort((X,Y)=>X[0]-Y[0]);
    if(i<3)tube([[A-1,0,Hh,r],[A+2,0,Hh+1,r-.4]],T0,.4);for(const [q,bb,k] of l){if(q<-.75&&!back)continue;const w=Math.sin(now*2.2+bb*3+i)*.8;lock([A,bb*(r-1.6),Hh+k*(r-1.6)],[A-L*.95-1,bb*(r+L*.56),Hh+k*(r+L*.42)+(k<0?-2.4:1.4)+w],3.4,T0,0,1.5);}}));
  // ---- the head ----
  add(dep(20,0)+(back?-14:18)+str*6,()=>{
    const ear=b=>{const tw=b>0?Math.max(0,Math.sin(now*.8)-.9)*8:0,q=[[-2.6,b*4.2,5,3.5],[-3.6-rear*1.4,b*5.6+tw*.4,10,2.5],[-4.6-rear*3,b*6.8+tw,16.4,.4]];T(q,C.fur,1.5);if(!back)lock(B(-1,b*4.6,5.6),B(-3.4-rear*2.6,b*6.4+tw*.8,14),1.5,['#c86a80','#f0a0ae','#ffc4cc'],0,.1);};
    const jaw=()=>{T([[3,0,-4.4-gp*.3,4],[9,0,-5.4-gp*.9,3],[12.4,0,-5.4-gp*1.3,2.3]],C.sock,1.4);if(gp>2&&!back){T([[5,0,-3.6-gp*.4,2.7],[11,0,-4.2-gp*.95,1.7]],['#7a1c30','#e0506a','#ff9aa8'],.3);for(const b of [-1,1])spike(B(10.6,b*1.9,-4.4-gp*1.05),B(12.2,b*1.9,-4.4-gp*1.05),B(11.8,b*1.9,-1.6-gp*.9),[OL,'#fff6dc','#fff'],.9);}};
    if(back){jaw();T([[8,0,-1.6,3.6],[0,0,.6,7.2]],C.fur,1.5);ear(-nr);ear(nr);return;}
    ear(-nr);
    for(const b of [-nr,nr])for(const [h,x,y,z] of [[1,-6,11.6,1],[-2.4,-5,11,-4.6],[-5,-3,8.6,-9.4]])if(vis(.3,b*.95)>-.2)lock(B(0,b*5.4,h),B(x,b*y,z),2.6,C.mane,0,1.8);
    jaw();tube([[...B(-1,0,.6),7.4],[...B(2.4,0,.4),7]],C.fur,1.5);T([[4,0,-1.6,5],[9,0,-2.4,3.9],[13.6,0,-2.6,3]],C.sock,1.4);
    // the dark stripe down the brow and snout
    T([[1,0,5,3],[6.4,0,2.4,2.6],[12,0,.2,1.7]],C.fur,.1);
    for(const b of [-1,1])for(const [a,s] of [[12.6,4.6],[9,2.6]]){if(vis(.6,b*.8)<-.1)continue;spike(B(a-1,b*2.3,-4.6),B(a+1,b*2.3,-4.6),B(a+.2,b*2.3,-4.6-s),[OL,'#fff6dc','#fff'],1);}
    const n=BP(16,0,-1.2);c.beginPath();c.ellipse(n.x,n.y,2.5*Z,1.8*Z,0,0,7);edge(1.4);c.fillStyle='#1c2234';c.fill();puff({x:n.x-.8,y:n.y-.7},.8,'#aebcd8');
    for(const b of [-nr,nr]){const k=vis(.72,b*.69),v=BP(5.4,b*4.6,2.6);if(k>.14&&rear>.1)glow(v,8,rear*.6);eye(v,n,2.7,k,C.eye,C.fur[0]);if(b>0&&k>.2){const a=BP(5.4,4.8,6),d=BP(7,5,-1.6);c.strokeStyle='#ffc8be';c.lineWidth=1.7;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(d.x,d.y);c.stroke();}}
    ear(nr);});
  // the wind that runs with it
  for(let i=0;i<4;i++){const b=(i%2?1:-1)*(17+i*1.6);add(dep(0,b)*1.4,()=>{const t=(now*.42+i*.25)%1,a=20-t*50,q=[];for(let j=0;j<8;j++)q.push([a-j*2.4,b+Math.sin(j*.9+i),10+i*7+Math.sin(j*.7+t*6)*1.5]);const l=flow(q.map(v=>[...v,1]),3).map(v=>pt(v[0],v[1],v[2]));c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.75;c.strokeStyle='#c4f0ff';c.lineWidth=1.5;trace(l,1);c.stroke();c.globalAlpha=B3.ga;});}
  add(95,()=>dust(22,str*.7,'#dfe8f4'));
  done();c.restore();return 0;}
BOSS3D.hopperchief.own=drawHopper;for(const id in BK_RAM)BOSS3D[id].own=(p,o)=>drawRam(p,BK_RAM[id],o);BOSS3D.lupealpha.own=drawAlphaWolf;
Object.assign(B3_TOP,{hopperchief:74,hornback:52,woolhorn:52,lupealpha:66});
Object.assign(BK_LIT,{woolhorn:110});
