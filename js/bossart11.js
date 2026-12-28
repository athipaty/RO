"use strict";
/* ================= Rimeheart Colossus, Reef Matriarch, Geode Colossus and Mire Matriarch drawn anew =================
   Eleventh and last set (owner request), with bossKit5 of js/bossart6.js.
     Rimeheart Colossus  a giant of blue ice under snow; behind ribs of ice beats a red heart that lights its veins
     Reef Matriarch      a great jellyfish with a crown of coral and pearls, frilled arms and beads of light
     Geode Colossus      a dark round stone split open: bands of agate, amethyst and two eyes in the hollow
     Mire Matriarch      a green mantis queen under a lotus, leaf wings, saw-edged scythes, lights along her body
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */

// a crystal on the screen: from o along the angle an, L long, w half its width; T dark, middle, light
function bkGem(X,o,an,L,w,T,ow){const c=X.c,ca=Math.cos(an),sa=Math.sin(an),q=(u,v)=>({x:o.x+ca*u-sa*v,y:o.y+sa*u+ca*v}),A=q(0,-w*.8),B=q(L*.68,-w),D=q(L,0),E=q(L*.68,w),G=q(0,w*.8),M=q(L*.62,-w*.12),N=q(0,-w*.1),up=ca*.5-sa*-.85>0;X.poly([A,B,D,E,G],T[1],ow||2.3);X.poly([A,B,D,M,N],up?T[2]:T[0]);X.poly([M,D,E],up?T[0]:T[2]);}
// snow that lies on top of a round thing and drips down its side
function bkSnow(X,o,R,k){const c=X.c;c.beginPath();c.moveTo(o.x-R*.98,o.y-R*.16*k);c.bezierCurveTo(o.x-R*.96,o.y-R*1.34,o.x+R*.96,o.y-R*1.34,o.x+R*.98,o.y-R*.16*k);const n=5;for(let i=0;i<n;i++){const x0=o.x+R*.98-(i/n)*R*1.96,x1=o.x+R*.98-((i+1)/n)*R*1.96,y=o.y-R*.2*k;c.quadraticCurveTo((x0+x1)/2,y+R*(i%2?.5:.2),x1,y);}c.closePath();X.edge(2.2);c.fillStyle='#ffffff';c.fill();c.fillStyle='#c4dcf6';c.beginPath();c.ellipse(o.x+R*.56,o.y-R*.46,R*.3,R*.26,.7,0,7);c.fill();}

/* ---- Rimeheart Colossus ---- */
const BK_RIME={OL:'#12264e',ice:['#3c78c0','#7cc0f0','#d2f2ff'],deep:['#285a9e','#5698d6','#a4d6f8'],far:['#2e5e9e','#64a2da','#b0dcf6'],gem:['#3a90dc','#96e2ff','#f4ffff'],red:['#a00f34','#ff3a5c','#ffb0b8'],glow:'255,80,110',cold:'150,225,255'};
function drawRimeheart(p,O){const C=BK_RIME,X=bossKit5(p,C,O,1.12),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,puff,rock,lock,step,shade,dust,mix,face,poly}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.5:br*.35)-slam*3,ln=slam*6-raise*2.4,hb=(now*(lit>.1?1.9:1.1))%1,beat=Math.max(0,1-hb*4)+.7*Math.max(0,1-Math.abs(hb-.32)*7),far=b=>b*sd<-.3&&Math.abs(fr)<1.2;c.save();c.lineJoin='round';c.lineCap='round';shade(25,23,'rgba(10,28,64,.32)');
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},34*Z,.22+beat*.12+lit*.2,C.cold);c.restore();}
  const vein=(q,w)=>{const a=.55+beat*.45;c.globalAlpha=B3.ga*a;for(const [k,col] of [[3.4,C.red[0]],[2,C.red[1]],[.8,'#ffe0e0']]){c.strokeStyle=col;c.lineWidth=k*(w||1);trace(q,1);c.stroke();}c.globalAlpha=B3.ga;};
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,5.4,4);add(dep(0,b*9)-4,()=>{const T=far(b)?C.far:C.deep;rock(f*.4,b*8.6,14+F+lf*.4,7.4,21+b,T);rock(f+1.4,b*10,5.4+lf,8.2,31+b,far(b)?C.far:C.ice);for(const k of [-1,0,1])bkGem(X,pt(f+7,b*10+k*4,3+lf),fr>-.2?.4+(tn<0?2.34:0)*1:-2,5*Z,1.5*Z,C.gem,1.7);});}
  // ---- shards on its back ----
  add(dep(-12,0)-(fr>0?7:-10),()=>{for(const [b,h,x,w] of [[-15,56,-19,3.6],[15,58,-19,3.6],[-8,68,-20,4],[8,70,-20,4],[0,76,-21,4.6]])lock([ln-6,b*.55,F+38],[ln+x,b*1.35,F+h],w,C.gem,1,2.2);});
  // ---- hips and chest ----
  add(dep(-1,0)-1,()=>rock(ln*.3,0,F+21,10.4,7,C.deep));
  add(dep(-1,0),()=>{const o=pt(ln*.8,0,F+37),R=17.4*Z;rock(ln*.8,0,F+37,17.4,5,C.ice);
    if(!back||Math.abs(tn)>.9){const P=face(o,R),v=P(0,.14),w=Math.max(.42,v.w);if(v.w>.05){
      // the hollow, the heart, the ribs
      glow(v,24*Z*(.8+beat*.25),.55+beat*.25+lit*.2);c.save();c.translate(v.x,v.y);c.scale(w,1);poly([{x:-8*Z,y:-6*Z},{x:-2*Z,y:-10*Z},{x:5*Z,y:-9*Z},{x:9*Z,y:-2*Z},{x:7*Z,y:6*Z},{x:0,y:10.6*Z},{x:-7*Z,y:6*Z}],'#200a34',2.8);
      const k=Z*(1.16+beat*.14+lit*.12);poly([{x:0,y:7.4*k},{x:-6*k,y:.6*k},{x:-5.4*k,y:-4*k},{x:-2.4*k,y:-5.6*k},{x:0,y:-3.2*k},{x:2.4*k,y:-5.6*k},{x:5.4*k,y:-4*k},{x:6*k,y:.6*k}],C.red[1],2);poly([{x:0,y:7.4*k},{x:6*k,y:.6*k},{x:5.4*k,y:-4*k},{x:1.2*k,y:0}],C.red[0]);poly([{x:-5*k,y:-.4*k},{x:-4.6*k,y:-3.4*k},{x:-2.4*k,y:-4.6*k},{x:-1.6*k,y:-1.4*k}],C.red[2]);puff({x:-3.2*k,y:-3*k},.8*k,'#fff');
      for(const s of [-1,1])for(const y of [-3.4,3.6]){c.beginPath();c.moveTo(s*(10-Math.abs(y)*.3)*Z,(y-2)*Z);c.quadraticCurveTo(s*7*Z,(y-1)*Z,s*4.6*Z,(y+1.4)*Z);c.quadraticCurveTo(s*7*Z,(y+1.8)*Z,s*(9.4-Math.abs(y)*.3)*Z,(y+1.6)*Z);c.closePath();edge(1.7);c.fillStyle=C.gem[1];c.fill();}c.restore();
      for(const s of [-1,1]){const l=[P(s*.52,-.2),P(s*.72,-.34),P(s*.8,-.52),P(s*1.02,-.62)].filter(q=>q.w>.02);if(l.length>2)vein(l);}vein([P(0,.66),P(.1,.78),P(-.04,.92)]);}}
    else for(const l of [[[-.4,-.5],[-.1,-.2],[-.3,.2],[0,.5]],[[.5,-.3],[.3,0],[.5,.36]]])vein(l.map(v=>({x:o.x+v[0]*R,y:o.y+v[1]*R})));});
  // ---- arms: boulders of ice ----
  for(const b of [-1,1]){const el=mix([ln+3,b*24,F+28],[ln,b*20,F+50],[ln+13,b*16,F+29]),hd=mix([ln+9,b*22.6,F+13+idle*b*.5],[ln+3,b*9.6,F+70],[ln+28,b*8,F+10]),T=far(b)?C.far:C.ice;
    add(dep(7,b*22)+(fr>0?4:-1)+raise*8+slam*13,()=>{rock(...el,7,41+b,far(b)?C.far:C.deep);const o=rock(...hd,9.6,51+b,T),e=pt(...el);vein([{x:e.x,y:e.y-3*Z},{x:e.x+(o.x-e.x)*.4+1.6,y:e.y+(o.y-e.y)*.4},{x:o.x-1.6,y:o.y-2*Z}]);const an=Math.atan2(o.y-e.y,o.x-e.x);for(const k of [-.62,0,.62])bkGem(X,{x:o.x+Math.cos(an+k)*7.4*Z,y:o.y+Math.sin(an+k)*7.4*Z},an+k*.7,5.4*Z,1.8*Z,C.gem,1.9);});
    add(dep(ln,b*17)+(fr>0?6:2)+(b*sd>0?2:0)+slam*4,()=>{for(const [y,h] of [[25,60],[20,64]])lock([ln,b*17,F+46],[ln-2,b*y,F+h],2.8,C.gem,1,2);const o=rock(ln,b*18,F+43.6,10,61+b,T);bkSnow(X,{x:o.x,y:o.y-1},9.8*Z,1);});}
  // ---- the head ----
  add(dep(ln+3,0)+(back?7:16)+raise*2,()=>{const hx=ln*1.15+4,hz=F+56+idle*.4-slam*2.4,o=pt(hx,0,hz),R=9.4*Z,P=face(o,R);
    for(const [a,L] of [[-2.5,8],[-.64,8],[-2.05,12],[-1.09,12],[-1.571,16]])bkGem(X,{x:o.x+Math.cos(a)*R*.7,y:o.y+Math.sin(a)*R*.7},a,L*Z,2.6*Z,C.gem,2.2);
    rock(hx,0,hz,9.4,72,C.ice);bkSnow(X,{x:o.x,y:o.y-1.6*Z},8.8*Z,.9);if(back)return;
    // a jaw of icicles
    for(const b of [-.66,.66,-.34,.34,0]){const v=P(b,.62);if(v.w>.1)bkGem(X,{x:v.x,y:v.y},1.571+b*-.24,(6.4-Math.abs(b)*3)*Z,2.1*Z,C.gem,2);}
    poly([P(-.94,.02),P(-.3,.2),P(0,.12),P(.3,.2),P(.94,.02),P(.8,.46),P(.2,.54),P(-.2,.54),P(-.8,.46)],'#142a5c',1.6);
    for(const b of [-1,1]){const v=P(b*.5,.3);if(v.w<.1)continue;const s=-b*Math.max(.5,v.w)*Z;glow(v,10+lit*5,.8);poly([{x:v.x-3.2*s,y:v.y-1.9*Z},{x:v.x+2.6*s,y:v.y+.4*Z},{x:v.x-2.2*s,y:v.y+1.6*Z}],C.red[1]);poly([{x:v.x-1.8*s,y:v.y-.8*Z},{x:v.x+1.2*s,y:v.y+.3*Z},{x:v.x-1.3*s,y:v.y+.8*Z}],'#fff0f0');}});
  add(95,()=>{dust(31,slam,'#e6f6ff');if(slam>.15)for(let i=0;i<9;i++){const a=i/9*6.283,ca=Math.cos(a),sa=Math.sin(a),k=4+slam*8,o=pt(ln+30+ca*k,sa*k*1.5,0);bkGem(X,o,-1.571+sa*.5,(9+i%3*5)*slam*Z,2.4*Z,C.gem,2);}for(let i=0;i<10;i++){const t=(now*.2+i*.31)%1,a=i*2.4+t*2,v=pt(Math.cos(a)*27,Math.sin(a)*27,70-t*68);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff(v,1.2+i%3*.5,'#fff');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- Reef Matriarch ---- */
const BK_REEF={OL:'#1c1c56',bell:['#3a62c8','#58b4f0','#b8f4ff'],arm:['#c04a9c','#ff92cc','#ffdcf0'],arm2:['#6a4cc8','#a48cff','#e0d6ff'],coral:['#c83a3a','#ff7a5c','#ffc4a0'],coral2:['#c88418','#ffcc4a','#fff4b8'],bead:'#8affea',eye:['#5a2ab8','#ff9ae0'],glow:'130,240,255'};
function drawReef(p,O){const C=BK_REEF,X=bossKit5(p,C,O,.82),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,puff,lock,eye,shade,mix,face,poly}=X;
  const bob=Math.sin(now*1.6),F=12+bob*2+raise*6-slam*3,ln=(mv?2:0)+slam*3,sq=1+bob*.03-raise*.12+slam*.14,wv=(i,k)=>Math.sin(now*(mv?3:1.7)+i)*k;c.save();c.lineJoin='round';c.lineCap='round';shade(17,17,'rgba(16,20,70,.28)');
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},32*Z,.32+lit*.35);for(let i=0;i<2;i++){const t=(now*.4+i/2)%1;c.globalAlpha=B3.ga*(1-t)*.7;c.strokeStyle='#d4fbff';c.lineWidth=2;c.beginPath();c.arc(0,0,(8+t*20)*Z,0,7);c.stroke();}c.globalAlpha=B3.ga;c.restore();}
  // ---- thin tentacles with beads of light ----
  for(let i=0;i<7;i++){const t=i/7*6.2832+.2,ct=Math.cos(t),st=Math.sin(t),L=i%2?-7:-2;add(dep(ct*13,st*13)-3,()=>{const l=flow([[ct*15,st*15,F+34,1.6],[ct*17+wv(i,1),st*17,F+22,1.4],[ct*(15-slam*3)+wv(i+1,2)-(mv?3:0),st*15,F+9,1.2],[ct*(18+slam*6)+wv(i+2,3)-(mv?6:0),st*(18+slam*6),F+L,.8]],4);tube(l,i%2?C.arm2:C.bell,1.1);for(let j=3;j<l.length;j+=4){const v=pt(l[j][0],l[j][1],l[j][2]);puff(v,1.5*Z,C.bead,1.1);}});}
  // ---- frilled arms down the middle ----
  for(let i=0;i<4;i++){const t=i*1.571+.785,ct=Math.cos(t),st=Math.sin(t);add(dep(ct*6,st*6),()=>{const l=flow([[ct*5+ln,st*5,F+36,4.4],[ct*7+wv(i,1),st*7,F+26,4],[ct*6+wv(i+1,2),st*6,F+14,3.2],[ct*9+wv(i+2,3)-(mv?4:0),st*9,F+3,1]],4),o=l.map(v=>{const q=pt(v[0],v[1],v[2]);q.r=v[3]*Z;return q;}),T=i%2?C.arm2:C.arm;c.beginPath();o.forEach((v,j)=>{for(const s of [-1,1]){const x=v.x+s*v.r*.9;c.moveTo(x+v.r*.7,v.y+(j%2?2:-1));c.arc(x,v.y+(j%2?2:-1),v.r*.7,0,7);}});edge(3);c.fillStyle=T[2];c.fill();tube(l,T,0);});}
  // ---- two long arms that lift and strike ----
  for(const b of [-1,1]){const el=mix([ln+6,b*22,F+30+wv(b,1)],[ln+2,b*24,F+48],[ln+15,b*18,F+34]),m2=mix([ln+12,b*24,F+18],[ln+4,b*26,F+66],[ln+28,b*13,F+26]),hd=mix([ln+13,b*19+wv(b,2),F+7],[ln+7,b*19,F+78],[ln+38,b*8,F+16]);add(dep(8,b*20)+(fr>0?5:-2)+lit*8,()=>{const l=flow([[ln+3,b*13,F+37,3.4],[...el,3.4],[...m2,2.8],[...hd,1.6]],4);tube(l,b*sd<-.3&&Math.abs(fr)<1.2?C.arm2:C.arm,1.4);for(let j=2;j<l.length-1;j+=2){const v=pt(l[j][0],l[j][1],l[j][2]);puff({x:v.x+1,y:v.y+1.2},1*Z,C.arm[2]);}const o=pt(...hd);glow(o,12+lit*10,.6);puff(o,(2.8+lit*1.2)*Z,C.bead,1.7);puff({x:o.x-1,y:o.y-1},.9*Z,'#fff');});}
  // ---- the bell ----
  add(dep(ln,0)+16,()=>{const o=pt(ln,0,F+38),R=23*Z*sq,HH=24*Z/sq,P=face({x:o.x,y:o.y-HH*.3},R*.96),bell=()=>{c.beginPath();c.moveTo(o.x-R,o.y);c.bezierCurveTo(o.x-R*1.06,o.y-HH*.95,o.x-R*.52,o.y-HH*1.24,o.x,o.y-HH*1.24);c.bezierCurveTo(o.x+R*.52,o.y-HH*1.24,o.x+R*1.06,o.y-HH*.95,o.x+R,o.y);const n=9;for(let i=1;i<=n;i++){const t0=Math.PI*(i-.5)/n,t1=Math.PI*i/n,w=wv(i,1.2);c.quadraticCurveTo(o.x+Math.cos(t0)*R*1.1,o.y+Math.sin(t0)*R*.5+5+w,o.x+Math.cos(t1)*R,o.y+Math.sin(t1)*R*.34);}c.closePath();};
    glow({x:o.x,y:o.y-HH*.5},R*1.5,.3+lit*.35);bell();edge(3.4);const g=c.createLinearGradient(0,o.y-HH*1.24,0,o.y+R*.4);g.addColorStop(0,'#c4f8ff');g.addColorStop(.3,'#74d0fa');g.addColorStop(.66,'#6a94f0');g.addColorStop(1,'#a878f0');c.fillStyle=g;c.fill();
    c.save();bell();c.clip();c.fillStyle='rgba(50,50,170,.28)';c.beginPath();c.ellipse(o.x+R*.92,o.y-HH*.3,R*.42,HH*1.1,.2,0,7);c.fill();c.fillStyle='rgba(255,150,220,.55)';c.beginPath();c.ellipse(o.x,o.y+R*.36,R*1.1,R*.24,0,0,7);c.fill();
    // ribs of the bell and its spots
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;for(const k of [-.8,-.46,.46,.8]){c.beginPath();c.moveTo(o.x+k*R*.2,o.y-HH*1.2);c.quadraticCurveTo(o.x+k*R*1.12,o.y-HH*.8,o.x+k*R*1.08,o.y+R*.3);c.stroke();}
    for(const [b,v,r] of [[-1.15,-.2,2.2],[1.15,-.24,2.2],[-.8,-.62,1.8],[.8,-.6,1.8],[2.1,-.1,2.4],[-2.1,-.14,2.4],[2.8,-.4,2.8],[-2.8,.2,2.2],[1.7,.24,1.6],[-1.7,.24,1.6]]){const q=P(b,v);if(q.w<.12)continue;c.fillStyle='rgba(236,255,255,.8)';c.beginPath();c.ellipse(q.x,q.y,r*Z*Math.max(.4,q.w),r*Z,0,0,7);c.fill();}
    c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.ellipse(o.x-R*.52,o.y-HH*.84,R*.2,HH*.09,-.7,0,7);c.fill();c.restore();
    if(!back){const n=P(0,.34);for(const b of [-nr,nr]){const e=P(b*.46,.1);eye(e,n,4.4,e.w,C.eye,C.bell[0]);const q=P(b*.86,.4);if(q.w>.2){c.fillStyle='rgba(255,110,180,.55)';c.beginPath();c.ellipse(q.x,q.y,2.6*Z*q.w,1.6*Z,0,0,7);c.fill();}}const m=P(0,.42);c.beginPath();c.ellipse(m.x,m.y,2.6*Z,(1+lit*2.4)*Z,0,0,7);edge(1.7);c.fillStyle='#6a1a5c';c.fill();}
    // ---- the crown: coral branches and pearls ----
    const top={x:o.x,y:o.y-HH*1.1},br2=(x,h,k,T)=>{const g=(l,w)=>{for(const [e,col] of [[w+3,OL],[w,T[1]]]){c.strokeStyle=col;c.lineWidth=e;for(const q of l){trace(q,1);c.stroke();}}c.strokeStyle=T[2];c.lineWidth=w*.3;for(const q of l){trace(q.map(v=>({x:v.x-w*.2,y:v.y})),1);c.stroke();}},P1=(u,v)=>({x:top.x+(x+u)*Z,y:top.y+(Math.abs(x)*.16-v)*Z});g([[P1(0,-2),P1(k*2,h*.5),P1(k*3,h)],[P1(k*1.6,h*.42),P1(k*1.6-3.4,h*.74)],[P1(k*2.2,h*.56),P1(k*2.2+3.6,h*.86)]],2.7*Z);};
    br2(-9,11,-1,C.coral2);br2(9,11,1,C.coral2);br2(-4.6,15,-.5,C.coral);br2(4.6,15,.5,C.coral);br2(0,19,0,C.coral);
    const q=[];for(let i=0;i<=8;i++){const k=i/8*2-1;q.push({x:top.x+k*12.6*Z,y:top.y+(1.6+(1-k*k)*4)*Z});}trace(q,1);edge.line(6.4);trace(q,1);c.strokeStyle=C.coral2[1];c.lineWidth=4;c.stroke();q.forEach((v,i)=>{const r=(i===4?3:1.7)*Z;puff(v,r,'#fff6fb',1.7);puff({x:v.x+r*.24,y:v.y+r*.26},r*.5,'#ffc8e4');puff({x:v.x-r*.3,y:v.y-r*.34},r*.28,'#fff');});});
  // ---- fish that follow her ----
  for(let i=0;i<4;i++){const a=now*.55+i*1.571,A=Math.cos(a)*31,B=Math.sin(a)*31;add(dep(A,B),()=>{const v=pt(A,B,F+8+i*7+wv(i*2,2)),u=pt(Math.cos(a+.1)*31,Math.sin(a+.1)*31,F+8+i*7),s=u.x>=v.x?1:-1,T=i%2?['#ffb030','#fff0a0']:['#ff6a90','#ffd0dc'];c.save();c.translate(v.x,v.y);c.scale(s*Z,Z);poly([{x:-3,y:0},{x:-7,y:-3},{x:-7,y:3}],T[0],1.8);c.beginPath();c.ellipse(0,0,4.6,3,0,0,7);edge(2);c.fillStyle=T[0];c.fill();c.fillStyle=T[1];c.fillRect(-1,-2.6,1.6,5.2);puff({x:2.4,y:-.7},.8,OL);c.restore();});}
  add(95,()=>{for(let i=0;i<9;i++){const t=(now*.26+i*.31)%1,a=i*2.4,v=pt(Math.cos(a)*22+wv(i,1.5),Math.sin(a)*22,4+t*66),r=(1.3+i%3*.7)*Z;c.globalAlpha=B3.ga*Math.sin(t*Math.PI);c.strokeStyle='#e8ffff';c.lineWidth=1.5;c.beginPath();c.arc(v.x,v.y,r,0,7);c.stroke();puff({x:v.x-r*.3,y:v.y-r*.3},r*.26,'#fff');}
    if(slam>.06){const g=pt(ln+8,0,F+30);for(const k of [1,.7,.42]){c.globalAlpha=B3.ga*slam*.8;c.strokeStyle=k===.7?'#ffb0e4':'#b8fbff';c.lineWidth=3.4*k;c.beginPath();c.ellipse(g.x,g.y,44*k*Z*(1.2-slam*.2),22*k*Z*(1.2-slam*.2),0,0,7);c.stroke();}}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- Geode Colossus ---- */
const BK_GEO={OL:'#1a1230',st:['#38324e','#605a80','#9a94bc'],far:['#2e2942','#4c4768','#7c769c'],am:['#6a28c0','#b06cff','#f0d8ff'],pk:['#b0309c','#ff7ae0','#ffe0f8'],gold:['#a8681c','#ffc84a','#fff4b8'],glow:'200,130,255'};
const BK_GEOCUT=[1,.93,1.04,.96,1.03,.92,1,.95,1.05,.94,1.02,.96];
function drawGeode(p,O){const C=BK_GEO,X=bossKit5(p,C,O,1.1),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,done,puff,rock,step,shade,dust,mix,face,poly}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.6:br*.4)-slam*3.4,ln=slam*6-raise*3,rl=mv?Math.sin(ph)*.05:0,beat=.75+.25*Math.sin(now*2.1),far=b=>b*sd<-.3&&Math.abs(fr)<1.2;c.save();c.lineJoin='round';c.lineCap='round';shade(26,24,'rgba(18,8,40,.34)');
  {const g=pt(8,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},32*Z,.28*beat+lit*.3);c.restore();}
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,5,4),T=far(b)?C.far:C.st;add(dep(0,b*11)-6,()=>{rock(f*.4,b*10.4,11+F*.6+lf*.4,7.4,81+b,T);const o=rock(f+1.6,b*12,5.4+lf,8.8,91+b,T);if(!back)for(const k of [-.5,0,.5])bkGem(X,{x:o.x+(tn*.4+k)*7*Z,y:o.y+4*Z},1.571-k*.9-tn*.5,4.2*Z,1.7*Z,C.am,1.8);});}
  // ---- the ball of stone ----
  add(dep(0,0),()=>{const o=pt(ln*.7,0,F+34),R=23*Z,n=12,rim=k=>{const q=[];for(let i=0;i<n;i++){const a=i/n*6.2832+rl;q.push({x:o.x+Math.cos(a)*R*BK_GEOCUT[i]*k,y:o.y+Math.sin(a)*R*BK_GEOCUT[(i+5)%n]*k*.98});}return q;},q=rim(1);
    // crystals that broke through the crust
    const out=[[-2.0,9,3],[-1.32,14,3.8],[-1.72,17,4.2],[-.86,10,3.2],[-2.5,8,2.8],[-.42,8,2.6]];for(const [a,L,w] of out)bkGem(X,{x:o.x+Math.cos(a)*R*.86,y:o.y+Math.sin(a)*R*.86},a,L*Z,w*Z,Math.abs(a+1.32)<.1||a<-2.4?C.pk:C.am,2.4);
    poly(q,C.st[1],3.4);const m={x:o.x-R*.1,y:o.y-R*.08};poly([q[0],q[1],q[2],q[3],{x:m.x,y:m.y+R*.5},{x:m.x+R*.6,y:m.y+R*.16}],C.st[0]);poly([q[6],q[7],q[8],q[9],{x:m.x+R*.1,y:m.y-R*.5},{x:m.x-R*.48,y:m.y-R*.16}],C.st[2]);poly([q[4],q[5],{x:m.x-R*.5,y:m.y+R*.36}],C.st[0]);
    if(!back){const P=face(o,R),v=P(0,.04),w=Math.max(.5,v.w);
      // the split: bands of agate, one inside the other
      const cut=k=>{const l=[];for(let i=0;i<n;i++){const a=i/n*6.2832+.2,u=BK_GEOCUT[(i*5+2)%n];l.push({x:v.x+Math.cos(a)*R*.78*k*u*w,y:v.y+Math.sin(a)*R*.76*k*u});}return l;};glow(v,R*1.2,.3*beat+lit*.35);
      poly(cut(1),C.gold[1],3);for(const [k,col] of [[.94,'#fff4ea'],[.88,'#ff9ad8'],[.81,'#ffe6fa'],[.75,'#9a54ec'],[.67,'#3a1684'],[.52,'#200a58']])poly(cut(k),col);
      // teeth of amethyst all round, pointing in
      for(let i=0;i<14;i++){const a=i/14*6.2832+.1,L=(i%2?7:4.6)+(i%3);bkGem(X,{x:v.x+Math.cos(a)*R*.68*w,y:v.y+Math.sin(a)*R*.66},Math.atan2(-Math.sin(a),-Math.cos(a)*w),L*Z*(Math.abs(Math.cos(a))>.7?w:1),2.3*Z*Math.max(.7,w),i%5===2?C.pk:C.am,1.7);}
      for(const b of [-1,1]){const e={x:v.x+b*6.2*Z*w,y:v.y-.6*Z},s=-b*Z*Math.max(.6,w);glow(e,13+lit*6,.85*beat);poly([{x:e.x-4.2*s,y:e.y-3.4*Z},{x:e.x+3.4*s,y:e.y-.2*Z},{x:e.x+1.2*s,y:e.y+2.8*Z},{x:e.x-3*s,y:e.y+2*Z}],'#ffe45a',2);poly([{x:e.x-2.4*s,y:e.y-1.6*Z},{x:e.x+1.6*s,y:e.y+.2*Z},{x:e.x-1.4*s,y:e.y+1.2*Z}],'#fffde0');}
      {const t=(now*.5)%1,s=2.6*Math.sin(t*Math.PI)*Z,g={x:v.x-R*.4*w,y:v.y-R*.44};c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.moveTo(g.x-s,g.y);c.lineTo(g.x+s,g.y);c.moveTo(g.x,g.y-s);c.lineTo(g.x,g.y+s);c.stroke();}}
    else{for(const l of [[[-.5,-.4],[-.2,-.1],[-.34,.3],[-.06,.6]],[[.1,-.6],[.24,-.2],[.56,0],[.5,.4]]])for(const [k,col] of [[4,C.am[0]],[2.2,C.am[1]],[.9,'#fff']]){c.strokeStyle=col;c.lineWidth=k;trace(l.map(u=>({x:o.x+u[0]*R,y:o.y+u[1]*R})),1);c.stroke();}for(const [x,y,a,L] of [[.1,.06,-1.2,9],[-.04,.08,-2.2,8],[.06,.12,-.4,7]])bkGem(X,{x:o.x+x*R,y:o.y+y*R},a,L*Z,2.6*Z,C.am,2.2);}});
  // ---- arms ----
  for(const b of [-1,1]){const T=far(b)?C.far:C.st,sh=[ln*.7+1,b*23,F+39],el=mix([ln+4,b*28,F+26],[ln+1,b*25,F+50],[ln+14,b*21,F+28]),hd=mix([ln+10,b*26,F+12+idle*b*.5],[ln+3,b*12,F+71],[ln+29,b*9,F+9]);
    add(dep(8,b*26)+(fr>0?8:-3)+raise*8+slam*13,()=>{rock(...sh,8,101+b,T);rock(...el,7.4,111+b,T);const e=pt(...el),q=pt(...hd),an=Math.atan2(q.y-e.y,q.x-e.x),pr=an-1.571*(q.x>pt(0,0,0).x?1:-1);for(const [k,L] of [[-.5,6],[.1,9]])bkGem(X,{x:e.x+Math.cos(pr+k)*4.4*Z,y:e.y+Math.sin(pr+k)*4.4*Z},pr+k,L*Z,2.2*Z,C.am,2);
      for(const k of [-.7,0,.7])bkGem(X,{x:q.x+Math.cos(an+k)*7*Z,y:q.y+Math.sin(an+k)*7*Z},an+k*.8,6*Z,2.4*Z,k?C.am:C.pk,2);rock(...hd,9.8,121+b,T);});}
  add(95,()=>{dust(32,slam,'#b8a8d8');if(slam>.15)for(let i=0;i<9;i++){const a=i/9*6.283,k=4+slam*9,o=pt(ln+31+Math.cos(a)*k,Math.sin(a)*k*1.5,0);bkGem(X,o,-1.571+Math.sin(a)*.6,(8+i%3*5)*slam*Z,2.5*Z,i%3?C.am:C.pk,2);}for(let i=0;i<8;i++){const t=(now*.2+i*.31)%1,a=i*2.4+now*.2,v=pt(Math.cos(a)*28,Math.sin(a)*28,6+t*56),s=(1.6+i%2)*Math.sin(t*Math.PI);poly([{x:v.x,y:v.y-s*1.8},{x:v.x+s,y:v.y},{x:v.x,y:v.y+s*1.8},{x:v.x-s,y:v.y}],i%2?'#e8c8ff':'#ffb0ec');}});
  done();c.restore();return F;}

/* ---- Mire Matriarch ---- */
const BK_MIRE={OL:'#10281c',sk:['#1f8048','#4cc45c','#b8f284'],far:['#1a6640','#3a9e50','#88d070'],belly:['#8aa838','#d8ec78','#fbffc8'],wing:['#1a7a5c','#3cc48c','#b4ffd4'],pet:['#c83a80','#ff8cbc','#ffe0ee'],gold:['#a8681c','#ffcc44','#fff4b0'],blade:['#b8904a','#fff0b8','#ffffff'],eye:'#ffd23a',glow:'190,255,110'};
function drawMire(p,O){const C=BK_MIRE,X=bossKit5(p,C,O,.86),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,puff,lock,shade,frame,dust,mix,poly}=X;
  const H=(mv?Math.abs(Math.sin(ph*2))*.8:br*.4)-slam*2,ln=slam*7-raise*3+(mv?0:Math.sin(now*1.1)*.7),far=b=>b*sd<-.3&&Math.abs(fr)<1.2,beat=.7+.3*Math.sin(now*2.4);c.save();c.lineJoin='round';c.lineCap='round';shade(27,21,'rgba(8,32,20,.3)');
  // ---- four long legs ----
  for(let i=0;i<2;i++)for(const b of [-1,1]){const a=i?-9:1,o=i*1.571+(b>0?3.14:0),w=mv?Math.sin(ph*1.5+o):0,lf=mv?Math.max(0,Math.cos(ph*1.5+o))*5:0,T=far(b)?C.far:C.sk,kn=[a+(i?-6:7)+w*2,b*20,29+lf+H*.5],ft=[a+(i?-13:14)+w*4.6,b*27,1+lf];add(dep(a,b*14)-1,()=>{tube(flow([[a,b*4,21+H,3],[(a+kn[0])/2,b*13,27+H,2.7],[...kn,2]],3),T,1.3);tube([[...kn,2],[(kn[0]+ft[0])/2,b*24.6,14+lf,1.6],[...ft,.9]],T,1.3);puff(pt(...kn),2.6*Z,C.pet[1],1.6);});}
  // ---- the body, with lights in it ----
  const ab=flow([[-2,0,22+H,5.6],[-11,0,23+H,8.6],[-21,0,20+H+idle*.6,8.8],[-31,0,14+H+idle,5.6],[-37,0,10+H+idle*1.4,1.2]],4);
  add(dep(-18,0)-(fr>0?3:-2),()=>{tube(ab,C.sk,1.7);for(const j of [5,8,11,14]){const v=ab[j],q=[];for(let i=-6;i<=6;i++){const t=i*.22;q.push(pt(v[0],Math.sin(t)*v[3]*.98,v[2]+Math.cos(t)*v[3]*.98));}c.strokeStyle='rgba(20,96,56,.6)';c.lineWidth=1.8;trace(q,1);c.stroke();for(const b of [-1,1]){if(b*sd<-.4)continue;const u=pt(v[0]+1.6,b*v[3]*.92,v[2]-1);glow(u,9,.55*beat+lit*.2);puff(u,1.9*Z,'#f4ffb0',1.3);}}});
  // leaf wings: folded, spread for the blow
  for(const b of [-1,1])add(dep(-16,b*6)+(fr>0?1:5)+(b*nr>0?1:0),()=>{const s=Math.max(raise,slam*.8),fl=s>.1?Math.sin(now*26)*2*s:0;lock([-1,b*3,30+H],[-34+s*8,b*(6+s*27),18+H+s*36+fl],5.4,C.pet,1,2.2);lock([0,b*3.4,31+H],[-37+s*12,b*(9+s*24),25+H+s*24+fl],6.6,far(b)?C.far:C.wing,1,2.4);});
  // ---- the long neck and a collar of petals ----
  const nk=flow([[-3,0,22+H,6],[1+ln*.3,0,33+H,4.8],[5+ln*.8,0,43+H,4],[8+ln,0,50+H,3.4]],4);
  add(dep(2,0),()=>{tube(nk,C.sk,1.6);if(!back)for(let i=1;i<nk.length-2;i+=2){const v=nk[i],q=pt(v[0]+v[3]*.7,0,v[2]);c.beginPath();c.ellipse(q.x,q.y,v[3]*.58*Z,1.7*Z,0,0,7);c.fillStyle=C.belly[1];c.fill();}});
  add(dep(6,0)+3,()=>{const l=[];for(let i=0;i<9;i++)l.push(i/9*6.2832);l.sort((A,B)=>Math.cos(A)*fr+Math.sin(A)*sd-Math.cos(B)*fr-Math.sin(B)*sd);for(const t of l)lock([4+ln*.8+Math.cos(t)*2,Math.sin(t)*2,45+H],[4+ln*.8+Math.cos(t)*11,Math.sin(t)*11,39+H+Math.sin(now*1.6+t)*.6],2.9,C.pet,1,1.8);if(!back){const v=pt(9+ln*.8,0,41+H);puff(v,2.6*Z,C.gold[1],1.8);puff({x:v.x-.8,y:v.y-.8},.9*Z,'#fff');}});
  // ---- the scythes ----
  for(const b of [-1,1]){const A=v=>[v[0]+ln,b*v[1],v[2]+H],el=A(mix([12,22,33+idle*b*.6],[3,21,52],[20,14,42])),wr=A(mix([11,25,53+idle*b*.6],[-2,17,76],[34,11,44])),tp=A(mix([29,21,35+idle*b],[17,11,92],[47,5,8])),T=far(b)?C.far:C.sk;add(dep(14,b*16)+(fr>0?7:-3)+raise*4+slam*12,()=>{
      tube(flow([[5+ln*.8,b*4,42+H,3.6],[(5+el[0])/2,b*12,38+H,3],[...el,3]],3),T,1.4);
      const n=6;for(let i=1;i<n;i++){const k=i/n,q=el.map((v,j)=>v+(wr[j]-v)*k),d=tp.map((v,j)=>v-wr[j]),l=Math.hypot(...d)||1;spike([q[0],q[1],q[2]-1.5],[q[0],q[1],q[2]+1.5],[q[0]+d[0]/l*6.4,q[1]+d[1]/l*6.4,q[2]+d[2]/l*6.4],C.blade,1.3);}
      tube(flow([[...el,3.2],el.map((v,i)=>v+(wr[i]-v)*.4).concat(4.6),[...wr,2.8]],3),T,1.5);
      // the blade
      const a=pt(...wr),t=pt(...tp),dx=t.x-a.x,dy=t.y-a.y,L=Math.hypot(dx,dy)||1,e=pt(...el),s=((e.x-a.x)*-dy+(e.y-a.y)*dx)>0?1:-1;c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(dy,dx));c.scale(1,s);if(lit>.05)glow({x:L*.6,y:0},16,lit*.55);const w=3.6*Z;c.beginPath();c.moveTo(-1,-w);c.quadraticCurveTo(L*.6,-w*1.9,L,w*.9);for(let i=0;i<5;i++){const x0=L*(1-i*.18),x1=L*(1-(i+1)*.18);c.lineTo(x1+1,w*(.95-i*.08));c.lineTo(x1,w*(.45));}c.lineTo(-1,w);c.closePath();edge(2.7);c.fillStyle=C.blade[1];c.fill();c.beginPath();c.moveTo(-1,-w);c.quadraticCurveTo(L*.6,-w*1.9,L,w*.9);c.quadraticCurveTo(L*.56,-w*.5,-1,w*.1);c.closePath();c.fillStyle=T[1];c.fill();c.restore();puff(a,3*Z,C.gold[1],1.8);puff({x:a.x-1,y:a.y-1},1*Z,C.gold[2]);});}
  // ---- the head under a lotus ----
  const hd=[11+ln*1.1,0,55+H+idle*.5-slam*3],{B,BP,T,vis}=frame(hd,.12-raise*.3+slam*.2);add(dep(12,0)+(back?-2:14),()=>{
    const ant=()=>{for(const b of [-1,1]){const l=flow([[...B(2,b*2.4,5),1],[...B(5,b*7,14),.9],[...B(3+Math.sin(now*2+b)*1.4,b*13,20),.7],[...B(-3+Math.sin(now*2+b)*2,b*17,21),.5]],4);tube(l,C.sk,1.2);puff(pt(...l[l.length-1]),1.8*Z,C.gold[1],1.4);}},
      lot=()=>{const o=BP(-2,0,6);for(const [n,L,w,T0,k] of [[5,13,3.4,C.pet,1.25],[4,11,3.2,['#d86aa0','#ffc0dc','#ffffff'],.8]])for(let i=0;i<n;i++){const a=(i/(n-1)*2-1)*k,q=B(-2+Math.cos(a*2)*1,Math.sin(a)*L*1.05,6+Math.cos(a)*L);lock(B(-2,Math.sin(a)*2,5),q,w,T0,1,2);}puff({x:o.x,y:o.y-1.4*Z},2.6*Z,C.gold[1],1.8);puff({x:o.x-.8,y:o.y-2.2*Z},.9*Z,C.gold[2]);};
    glow(BP(0,0,6),18,.3*beat+lit*.3);if(back){T([[0,-4,1,4.4],[0,4,1,4.4]],C.sk,1.7);for(const b of [-1,1])puff(BP(0,b*8.4,1.6),4.4*Z,C.eye,2.2);ant();lot();return;}
    ant();T([[6,b0(-1),-6,1.6],[8,b0(-1)*.4,-9,.5]],C.gold,1.2);T([[6,b0(1),-6,1.6],[8,b0(1)*.4,-9,.5]],C.gold,1.2);
    T([[0,-5,2,4.4],[0,5,2,4.4]],C.sk,1.7);T([[1,0,1,5.4],[4.6,0,-3,3.6],[7,0,-6.4,1.8]],C.sk,1.7);T([[1,-4,2.6,3.4],[1,4,2.6,3.4]],C.sk,0);
    for(const b of [-nr,nr]){const v=BP(2.4,b*8,2.4),k=Math.max(.62,.62+vis(.5,b*.86)*.4),s=-b*(sd>=0?1:1);if(b!==nr&&Math.abs(tn)>.82)continue;glow(v,10,.35+lit*.4);c.beginPath();c.ellipse(v.x,v.y,4.7*Z*k,5.8*Z,b*(fr>0?-.3:.3),0,7);edge(2.4);c.fillStyle=C.eye;c.fill();c.save();c.clip();c.fillStyle='#e88a18';c.beginPath();c.ellipse(v.x+1,v.y+4*Z,5*Z,3.4*Z,0,0,7);c.fill();c.restore();const n=BP(9,0,-3),u=(n.x-v.x)*.14;c.fillStyle='#2a1408';c.beginPath();c.ellipse(v.x+u,v.y+.6*Z,1.3*Z*k,2.6*Z,0,0,7);c.fill();puff({x:v.x-1.6*Z*k,y:v.y-2.4*Z},1.2*Z,'#fff');
      const q=n.x>=v.x?1:-1;poly([{x:v.x-q*5.4*Z*k,y:v.y-5.4*Z},{x:v.x+q*4.8*Z*k,y:v.y-1.6*Z},{x:v.x+q*3.6*Z*k,y:v.y-4.6*Z},{x:v.x-q*2*Z*k,y:v.y-7.2*Z}],C.sk[0],1.6);}
    {const m=BP(8,0,-4.6);for(const s of [-1,1]){c.strokeStyle=OL;c.lineWidth=1.6;c.beginPath();c.moveTo(m.x,m.y);c.lineTo(m.x+s*2.4*Z,m.y-1*Z);c.stroke();}}lot();});
  function b0(s){return s*(2.6+raise*1.6);}
  add(95,()=>{dust(32,slam,'#a8c89a');for(let i=0;i<9;i++){const t=(now*.18+i*.31)%1,a=i*2.4+now*.3,v=pt(Math.cos(a)*27,Math.sin(a)*27,6+t*54);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);glow(v,6,.7);puff(v,1.4,'#f4ffb8');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}
BOSS3D.rimeheart.own=drawRimeheart;BOSS3D.reefmatriarch.own=drawReef;BOSS3D.geodecolossus.own=drawGeode;BOSS3D.mirematriarch.own=drawMire;
Object.assign(B3_TOP,{rimeheart:94,reefmatriarch:86,geodecolossus:80,mirematriarch:80});
Object.assign(BK_LIT,{rimeheart:190,reefmatriarch:190,geodecolossus:180,mirematriarch:160});
