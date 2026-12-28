"use strict";
/* ================= Grand Scarecrow, Bramble Warden, Mother of Mists and Marsh Hag drawn anew =================
   Sixth set (owner request), with the tools of js/wyrmart.js and js/bossart3.js to bossart5.js.
     Grand Scarecrow  a glowing pumpkin head under a crooked hat, a patched purple coat, a scythe, a crow on its shoulder
     Bramble Warden   a giant of plaited vines with roses on its shoulders and a pale wooden mask under a crown of thorns
     Mother of Mists  a veiled lady who carries a little light, her gown turning to mist, small mist children round her
     Marsh Hag        a bent old witch under a lily pad hat with a frog on it, a jar of marsh light on her staff
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */
function bossKit5(p,C,O,Zs){const G=bossKit(p,C,O,Zs),K=bossKit2(G),R=bossKit3(G,K),M=bossKit4(G,K,C),{c,Z,OL,fr,sd,pt,edge,trace,raise,slam}=G,{puff}=K,tn=Math.max(-1,Math.min(1,(G.cs-G.sn)/1.4142));
  // between rest, wind-up and blow
  const mix=(A,B,D)=>A.map((v,i)=>v+(B[i]-v)*raise+(D[i]-v)*slam);
  // a spot on a round face of radius r (screen) round o: b to the side, v down
  const face=(o,r)=>(b,v)=>{const a=tn*1.08+b;return {x:o.x+Math.sin(a)*r*.94,y:o.y+v*r,w:Math.cos(a)};};
  const line=(l,w,col)=>{trace(l,1);edge.line(w+2.4);trace(l,1);c.strokeStyle=col;c.lineWidth=w;c.stroke();};
  const rose=(o,r,T)=>{for(let i=0;i<5;i++){const a=i*1.2566-.4;puff({x:o.x+Math.cos(a)*r*.52,y:o.y+Math.sin(a)*r*.48},r*.62,T[1],2);}for(let i=0;i<5;i++){const a=i*1.2566-.4;puff({x:o.x+Math.cos(a)*r*.52,y:o.y+Math.sin(a)*r*.48},r*.6,i<2?T[0]:T[1]);}puff({x:o.x-r*.1,y:o.y-r*.14},r*.62,T[2]);puff({x:o.x+r*.04,y:o.y},r*.44,T[1]);c.strokeStyle=T[0];c.lineWidth=1.3;c.beginPath();c.arc(o.x,o.y-r*.04,r*.26,.4,5);c.stroke();};
  const poly=(q,col,w)=>{trace(q);if(w)edge(w);c.fillStyle=col;c.fill();};
  return {...G,...K,...R,...M,G,K,tn,mix,face,line,rose,poly,lit:Math.max(raise,slam),back:fr<=0,nr:sd>=0?1:-1};}

/* ---- Grand Scarecrow ---- */
const BK_CROW={OL:'#1e1026',coat:['#4a2470','#7a40b4','#b07ce4'],stops:['#8a50c8','#7a40b4','#5f3092','#4a2470'],under:'#2a1240',straw:['#c08a2a','#f2c852','#fff0a8'],pump:['#c8480e','#f98526','#ffc05a'],wood:['#5a3820','#8e5e36','#c09060'],steel:['#7f8cae','#d4def4','#ffffff'],patch:['#e2622a','#3fa08a','#e0b030'],glow:'255,170,50'};
function drawScarecrow(p,O){const C=BK_CROW,X=bossKit5(p,C,O,1.16),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,on,seen,band,puff,gown,lock,shade,dust,mix,face,line,poly}=X;
  const hop=mv?Math.abs(Math.sin(ph))*5:0,F=hop+br*.4,ln=(mv?1.6:0)+slam*5-raise*2,sw=mv?0:Math.sin(now*1.2)*.8;
  c.save();c.lineJoin='round';c.lineCap='round';shade(14-hop*.5,14-hop*.5,'rgba(16,6,24,.32)');
  // one wooden post to hop on, straw under the coat
  add(dep(0,0)-14,()=>{tube([[0,0,2+hop,2.6],[ln*.2,0,16+F,2.6]],C.wood,1.3);tube([[1.4,-4.5,6.4+hop,1.5],[1.4,4.5,6.4+hop,1.5]],C.wood,1.1);
    for(let i=0;i<13;i++){const t=i/13*6.2832,s=Math.sin(t)*sd+Math.cos(t)*fr;if(s<-.5)continue;lock([Math.cos(t)*8,Math.sin(t)*8,14+F],[Math.cos(t)*12+Math.sin(now*2+i)*.5,Math.sin(t)*12,4.6+F-(i%3)*1.2],1.9,C.straw,0,1.6);}});
  add(dep(-1,0),()=>{const l=[[ln,F+36,6.2],[ln*.9,F+30,7.6],[ln*.6,F+23,8.4],[ln*.2,F+16,11],[-1,F+9.4,13.4]];gown(l,C.stops,C.under,null,{jag:3,dark:'20,4,40'});
    const R=h=>{const v=h-F;return (v>23?8.4-(v-23)*.12:8.4+(23-v)*.37)+.4;},ac=h=>ln*Math.max(0,(h-F-9)/27);
    // patches sewn on, buttons, a rope for a belt
    for(const [t,h,s,k] of [[.75,15,.27,0],[-.9,18,.24,1],[2.5,17,.27,2],[-2.3,14,.26,0],[-.45,29.4,.26,2]]){if(!seen(t))continue;const q=[on(t-s,F+h+2.8,R(F+h+2.8),ac(F+h)),on(t+s,F+h+2.4,R(F+h+2.4),ac(F+h)),on(t+s*.9,F+h-3,R(F+h-3),ac(F+h)),on(t-s*1.05,F+h-2.6,R(F+h-2.6),ac(F+h))];poly(q,C.patch[k],2.4);c.strokeStyle='#fff3cf';c.lineWidth=1.1;c.setLineDash([2,2]);trace(q);c.stroke();c.setLineDash([]);}
    band(F+23,8.7,2.2,C.straw,ln*.5);if(seen(.2)){const v=on(.2,F+22.6,9.2,ln*.5);for(const k of [-1,1])lock([ln*.5+9,1.6+k*.6,F+22.4],[ln*.5+10,1.6+k*3,F+14.6],1.3,C.straw,0,1.4);puff(v,2,C.straw[1],1.3);}
    if(seen(0))for(const h of [27,31.4]){puff(on(0,F+h,R(F+h)+.2,ac(F+h)),1.7,C.straw[1],1.2);}});
  // a ruff of straw
  add(dep(ln,0)+7,()=>{for(let i=0;i<14;i++){const t=X.tv+3.14+(i%2?1:-1)*Math.ceil(i/2)/14*6.2832;lock([ln+Math.cos(t)*3,Math.sin(t)*3,F+37],[ln+Math.cos(t)*11.4,Math.sin(t)*11.4,F+33+(i%3)],2.1,C.straw,0,1.6);}});
  // ---- the scythe and the arms ----
  const s0=mix([2,17,3],[-3,12,F+22],[3,14,F+18]),s1=mix([3,18,F+52],[-6,9,F+70],[25,6,F+31]),at=k=>s0.map((v,i)=>v+(s1[i]-v)*k),hk=.52-lit*.1;
  add(dep((s0[0]+s1[0])/2,(s0[1]+s1[1])/2)+2+raise*8+slam*14,()=>{const a=pt(...s0),t=pt(...s1);line([a,t],2.8,C.wood[1]);c.strokeStyle=C.wood[2];c.lineWidth=.9;trace([a,t],1);c.stroke();
    // a long curved blade that hangs forward
    const an=Math.atan2(t.y-a.y,t.x-a.x),sg=slam>.25||raise>.5?(tn>=0?1:-1):fr>=0?-1:1;c.save();c.translate(t.x,t.y);c.rotate(an+1.5708);c.scale(sg*Z,Z);if(lit>.05)glow({x:12,y:2},16,lit*.5);c.beginPath();c.moveTo(-3,-1.6);c.quadraticCurveTo(14,-6,25,9);c.quadraticCurveTo(12,1.6,-1.4,4.4);c.closePath();edge(2.8);c.fillStyle=C.steel[1];c.fill();c.beginPath();c.moveTo(-2,2.6);c.quadraticCurveTo(12,.6,23,7.4);c.quadraticCurveTo(12,1.8,-1.4,4.2);c.closePath();c.fillStyle=C.steel[0];c.fill();c.strokeStyle='#fff';c.lineWidth=1.1;c.beginPath();c.moveTo(1,-1.6);c.quadraticCurveTo(12,-3.4,20,4);c.stroke();c.restore();line([{x:t.x-3*Z,y:t.y+2.4},{x:t.x+3*Z,y:t.y+2.4}],2.4,C.straw[1]);});
  const arm=(b,el,hd)=>{const m=el.map((v,i)=>v+(hd[i]-v)*.56);for(let i=0;i<5;i++)lock(m,[hd[0]+(i-2)*.9+1,hd[1]+(i-2)*b*1.1,hd[2]-(i%2)*1.4+1],1.6,C.straw,0,1.6);tube(flow([[ln,b*7,F+34,4.4],[...el,4.6],[...m,5.2]],3),C.coat,1.5);const w=pt(...m);c.beginPath();c.ellipse(w.x,w.y+.6,3.8*Z,2.8*Z,0,0,7);c.fillStyle=C.straw[0];c.fill();edge(1.3);const h=pt(...hd);for(const k of [-1,0,1]){c.strokeStyle=C.straw[2];c.lineWidth=1.4;c.beginPath();c.moveTo(w.x+k*1.6,w.y);c.lineTo(h.x+k*2.4,h.y+2);c.stroke();}};
  add(dep(3,14)+(fr>0?4:-1)+raise*9+slam*14.4,()=>arm(1,mix([ln+1,14,F+28],[ln-1,14,F+41],[ln+7,11,F+31]),at(hk)));
  add(dep(3,-14)+(fr>0?4:-1)+raise*7+slam*11,()=>arm(-1,mix([ln+1,-14.4,F+30+sw],[ln+1,-14,F+41],[ln+8,-10,F+31]),mix([ln+4,-21,F+25+sw],[ln+3,-15,F+52],[ln+18,-6,F+30])));
  // ---- the crow ----
  add(dep(ln+2,-17)+(fr>0?9:-1),()=>{const o=pt(ln+2.4,-17.4,F+37.4+Math.max(0,Math.sin(now*2.6))*.5+lit*7),q=tn>=0?1:-1,fl=lit>.1?Math.sin(now*22)*5:0;c.save();c.translate(o.x,o.y);c.scale(q*Z*.92,Z*.92);
    poly([{x:-4,y:0},{x:-11,y:4},{x:-9.6,y:1}],'#2a2c44',1.8);c.beginPath();c.ellipse(-.6,0,5,3.7,-.35,0,7);c.fillStyle='#2f3250';edge(2);c.fill();puff({x:4,y:-4},3,'#2f3250',2);puff({x:4,y:-4},2.9,'#2f3250');poly([{x:6.4,y:-5},{x:11,y:-3.2},{x:6.4,y:-2.6}],'#ffb52a',1.4);puff({x:5,y:-4.6},1,'#ffef9a');puff({x:5.2,y:-4.6},.45,'#140a18');
    c.beginPath();c.ellipse(-2,-.6-fl*.5,4.4,2.2+Math.abs(fl)*.4,-.4,0,7);c.fillStyle='#4b5180';c.fill();edge(1.1);c.strokeStyle='#ffb52a';c.lineWidth=1.2;for(const k of [-1,1]){c.beginPath();c.moveTo(k,3.4);c.lineTo(k,5.6);c.stroke();}c.restore();});
  // ---- the pumpkin and the hat ----
  add(dep(ln+1,0)+(back?8.5:15)+raise*1,()=>{const o=pt(ln*1.2+1,0,F+45.6+idle*.4-slam*2),R=9.2*Z,P=face(o,R),beat=.8+.2*Math.sin(now*5)*Math.sin(now*3.1);glow(o,R*2.3,.3+lit*.35);
    c.beginPath();c.ellipse(o.x,o.y,R*1.14,R*.95,0,0,7);edge(3);c.fillStyle=C.pump[0];c.fill();for(const k of [-.62,.62,0]){c.beginPath();c.ellipse(o.x+k*R*.92,o.y,R*(k?.44:.5),R*.93,0,0,7);c.fillStyle=k>0?C.pump[0]:C.pump[1];c.fill();c.strokeStyle='rgba(140,40,6,.55)';c.lineWidth=1.2;c.stroke();}c.fillStyle=C.pump[2];c.beginPath();c.ellipse(o.x-R*.62,o.y-R*.3,R*.14,R*.34,.2,0,7);c.fill();
    if(!back){const lt=(q)=>{poly(q,'#5a1604',2);poly(q.map(v=>({x:v.x*.86+q.reduce((s,e)=>s+e.x/q.length,0)*.14,y:v.y*.84+q.reduce((s,e)=>s+e.y/q.length,0)*.16+.4})),`rgb(255,${Math.round(196+40*beat)},${Math.round(70+60*beat)})`);};
      for(const b of [-1,1]){const a=P(b*.7,-.42),m=P(b*.2,.02),e=P(b*.72,.1);if(P(b*.5,0).w<.12)continue;lt([a,m,e]);}
      if(P(0,.2).w>.1)lt([P(-.08,.16),P(.08,.16),P(0,.04)].map((v,i)=>({x:v.x,y:v.y+2})));const top=[-.86,-.56,-.3,0,.3,.56,.86],q=top.map((b,i)=>P(b,i%2?.52:.32)),d=top.slice().reverse().map((b,i)=>P(b*.94,i===0||i===6?.36:i%2?.62:.84));if(P(0,.5).w>-.1)lt([...q,...d]);}
    // the hat
    const h0=pt(ln*1.2-.6,0,F+55.6+idle*.4-slam*2),h={x:0,y:h0.y},W=14.6*Z,bend=(6+Math.sin(now*1.5)*1.2)*Z,hs=tn>=0?-1:1;c.save();c.translate(h0.x,0);c.save();c.scale(hs,1);c.beginPath();c.ellipse(h.x,h.y+1,W,W*.42,0,0,7);edge(3);c.fillStyle=C.coat[0];c.fill();c.beginPath();c.ellipse(h.x-.6,h.y,W*.95,W*.36,0,0,7);c.fillStyle=C.coat[1];c.fill();
    c.beginPath();c.moveTo(h.x-W*.56,h.y+.6);c.quadraticCurveTo(h.x-W*.36+bend*.1,h.y-13*Z,h.x+bend*1.1,h.y-22*Z);c.quadraticCurveTo(h.x+bend*1.8,h.y-23*Z,h.x+bend*2.3,h.y-16*Z);c.quadraticCurveTo(h.x+bend*1.4,h.y-17*Z,h.x+W*.4+bend*.24,h.y-9*Z);c.quadraticCurveTo(h.x+W*.5,h.y-4*Z,h.x+W*.56,h.y+.6);c.quadraticCurveTo(h.x,h.y+W*.32,h.x-W*.56,h.y+.6);c.closePath();edge(3);c.fillStyle=C.coat[1];c.fill();c.save();c.clip();c.fillStyle=C.coat[0];c.beginPath();c.ellipse(h.x+W*.5,h.y-6*Z,W*.34,16*Z,-.1,0,7);c.fill();c.fillStyle=C.coat[2];c.beginPath();c.ellipse(h.x-W*.32,h.y-8*Z,W*.09,7*Z,.22,0,7);c.fill();
    c.strokeStyle=OL;c.lineWidth=7*Z;c.beginPath();c.ellipse(h.x,h.y-3*Z,W*.6,W*.26,0,.1,3.04);c.stroke();c.strokeStyle=C.patch[0];c.lineWidth=4.6*Z;c.stroke();c.restore();c.restore();if(!back){const bx=h.x+Math.sin(tn)*W*.42;c.beginPath();c.roundRect(bx-3.2*Z,h.y+W*.24-6*Z,6.4*Z,5.4*Z,1.2);edge(2);c.fillStyle=C.straw[1];c.fill();c.fillStyle=C.coat[0];c.fillRect(bx-1.4*Z,h.y+W*.24-4.6*Z,2.8*Z,2.6*Z);}c.restore();});
  add(95,()=>{dust(24,slam,'#ffd98a');for(let i=0;i<7;i++){const t=(now*.3+i*.31)%1,a=i*2.4+now*.4,v=pt(Math.cos(a)*17,Math.sin(a)*17,6+t*40);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.9;puff(v,1.4,i%2?'#ffd35a':'#ff9a2c');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- Bramble Warden ---- */
const BK_BRAM={OL:'#12200f',vine:['#245a2c','#46984a','#92d86a'],far:['#1c4524','#34753a','#66a852'],bark:['#4e3420','#80573a','#b98a5c'],mask:['#c8a878','#f6e4bc','#ffffff'],rose:['#a0142e','#ea3350','#ff8f9e'],leaf:['#1e5a34','#36904a','#7ccc62'],thorn:['#5a2a1c','#d88a5a','#ffd8a8'],glow:'255,90,90'};
function drawBramble(p,O){const C=BK_BRAM,X=bossKit5(p,C,O,1.22),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,on,seen,puff,lock,step,shade,frame,dust,mix,face,rose,poly,wrap,tv}=X;
  const F=(mv?Math.abs(Math.sin(ph))*1.6:br*.4)-slam*2,ln=slam*7-raise*2.6+(mv?1:0);c.save();c.lineJoin='round';c.lineCap='round';shade(20,18,'rgba(6,18,6,.32)');
  const twist=(l,n,w)=>{// a lighter vine wound round a limb
    const q=flow(l,5);for(let j=0;j<q.length-5;j+=n){const a=q[j],b=q[j+3],A=pt(a[0],a[1],a[2]),B=pt(b[0],b[1],b[2]),dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,nx=-dy/L*a[3]*Z*.8,ny=dx/L*a[3]*Z*.8;c.strokeStyle=C.vine[0];c.lineWidth=w+1.6;c.beginPath();c.moveTo(A.x+nx,A.y+ny);c.quadraticCurveTo((A.x+B.x)/2,(A.y+B.y)/2,B.x-nx,B.y-ny);c.stroke();c.strokeStyle=C.vine[2];c.lineWidth=w;c.stroke();}};
  for(const [b,o] of [[-1,0],[1,3.1416]]){const [f,lf]=step(o,6,5),T=b*sd>=-.3||Math.abs(fr)>1.2?C.vine:C.far,l=[[0,b*6,18+F,6.6],[1+f*.5,b*8.4,10+lf*.6,5.6],[f,b*9,3.4+lf,6]];add(dep(0,b*8)-3,()=>{for(const s of [-1,0,1])tube([[f+3,b*9+s*3,2.6+lf,2.6],[f+9,b*9+s*4.6,1.4+lf,1.2]],C.bark,1.2);tube(flow(l,4),T,1.5);twist(l,4,1.8);spike([f*.5+4,b*10,11+lf],[f*.5+4,b*10,8+lf],[f*.5+9,b*13,11+lf],C.thorn,1.1);});}
  // a mantle of dark leaves behind
  add(dep(-9,0)-(fr>0?6:-9),()=>{for(let r=2;r>=0;r--)for(let i=0;i<5;i++){const k=(i-2)/2+(r%2?.18:0),w=Math.sin(now*1.6+i+r)*.8;lock([ln-6-r*1.5,k*10,F+42-r*8],[ln-13-r*1.6+w,k*(14+r),F+31-r*9],4.6,(i+r)%2?C.leaf:C.vine,1,2);}});
  // ---- the body, plaited ----
  add(dep(ln*.5,0),()=>{const M=[[0,0,18+F,9.4],[ln*.4,0,25+F,10.4],[ln*.8,0,33+F,13+br*.2],[ln,0,39+F,11]];tube(flow(M,4),C.vine,1.7);
    const R=h=>{const v=h-F;return v<25?9.6+(v-18)*.12:v<33?10.4+(v-25)*.32:13-(v-33)*.3;};for(const dir of [1,-1])for(let s=0;s<3;s++){let q=[];const draw=()=>{if(q.length>2){trace(q,1);edge.line(4.4);trace(q,1);c.strokeStyle=dir>0?C.vine[2]:C.bark[1];c.lineWidth=2.6;c.stroke();}q=[];};for(let i=0;i<=16;i++){const h=17+i*1.5,t=s*2.094+dir*i*.2;if(Math.abs(wrap(t-tv))<1.45)q.push(on(t,h+F,R(h+F)+.3,ln*(h-17)/24));else draw();}draw();}
    for(const [t,h] of [[.8,24],[-.9,29],[2.2,26],[-2.4,23],[3.1,32]]){if(!seen(t))continue;const a=on(t,h+F,12,ln*.5);spike([ln*.5+Math.cos(t)*10,Math.sin(t)*10,h+F+1.6],[ln*.5+Math.cos(t)*10,Math.sin(t)*10,h+F-1.6],[ln*.5+Math.cos(t)*16.4,Math.sin(t)*16.4,h+F+2.4],C.thorn,1.1);}
    if(seen(0)&&Math.abs(tv)<1.2){const v=on(0,30.4+F,13.4,ln*.7);glow(v,15,.4+lit*.5);for(const k of [-1,1])lock([ln*.7+12,0,30+F],[ln*.7+12.6,k*8,26+F],2.4,C.leaf,1,1.5);rose(v,5.2*Z,C.rose);}});
  // ---- arms: great fists of vine ----
  for(const b of [-1,1]){const sh=[ln,b*13,F+38],el=mix([ln+1,b*20,F+27],[ln+1,b*19,F+48],[ln+12,b*15,F+27]),hd=mix([ln+6,b*20.4,F+14+idle*.5*b],[ln+3,b*9,F+64],[ln+24,b*8,F+9]),l=[[...sh,6.6],[...el,5.4],[...hd,7.4]],T=b*nr>=0||Math.abs(sd)<.4?C.vine:C.far;
    add(dep(2,b*17)+(fr>0?3:0)+raise*8+slam*12,()=>{tube(flow(l,4),T,1.6);twist(l,3,2);const h=pt(...hd);for(let i=0;i<3;i++){const a=i*2.1+.6;const u=[hd[0]+Math.cos(a)*3,hd[1]+Math.sin(a)*3,hd[2]+3];spike([u[0],u[1]-1.4,u[2]],[u[0],u[1]+1.4,u[2]],[hd[0]+Math.cos(a)*8.6,hd[1]+Math.sin(a)*8.6,hd[2]+9.6],C.thorn,1.1);}
      c.strokeStyle=C.vine[0];c.lineWidth=1.6;for(const k of [-1,0,1]){c.beginPath();c.arc(h.x+k*3.6*Z,h.y+3*Z,2.6*Z,3.4,6);c.stroke();}
      const m=el.map((v,i)=>v+(hd[i]-v)*.4);spike([m[0],m[1],m[2]+2],[m[0],m[1],m[2]-2],[m[0]-1,m[1]+b*10,m[2]+4],C.thorn,1.2);});
    // shoulders: leaves and a rose
    add(dep(ln,b*13)+(fr>0?6:2)+(b*sd>0?2:0),()=>{const S=[ln,b*13.6,F+41];for(let i=0;i<7;i++){const t=i/7*6.2832+.3;lock(S,[S[0]+Math.cos(t)*9.4,S[1]+Math.sin(t)*9.4,S[2]-3+(i%2)*2],3.2,i%2?C.leaf:C.vine,1,1.7);}spike([S[0]-1.6,S[1],S[2]+3],[S[0]+1.6,S[1],S[2]+3],[S[0],S[1]+b*6,S[2]+13],C.thorn,1.2);rose(pt(S[0]+1,S[1]+b,S[2]+3),6*Z,C.rose);});}
  // ---- the mask and its crown of thorns ----
  add(dep(ln+5,0)+(back?-3:14)+slam*3,()=>{const hd=[ln*1.2+6,0,F+46+idle*.4-slam*3],o=pt(...hd),R=8.2*Z,P=face(o,R);
    const br1=(b,l)=>tube(flow(l.map(v=>[hd[0]+v[0],b*v[1],hd[2]+v[2],v[3]]),4),C.bark,1.4),crown=()=>{for(const b of [-nr,nr]){br1(b,[[-2,3,5,2.6],[-3,8,11,2.1],[-4,11,18,1.5],[-3,10,25,.4]]);br1(b,[[-3,7.6,10,1.7],[-3,13,12,1.2],[-2,17,17,.3]]);br1(b,[[-3.6,10.6,16,1.4],[-6,14,21,.3]]);spike([hd[0]-2,b*5-1.4,hd[2]+8],[hd[0]-2,b*5+1.4,hd[2]+8],[hd[0],b*3,hd[2]+15],C.thorn,1.1);}};
    crown();tube([[hd[0]-2,0,hd[2],7.8],[hd[0],0,hd[2]-1,7.4]],C.vine,1.6);for(let i=0;i<6;i++){const k=(i-2.5)/2.5;lock([hd[0]-3,k*6,hd[2]+4],[hd[0]-9,k*11,hd[2]-3-Math.abs(k)*3],2.8,i%2?C.leaf:C.vine,1,1.6);}
    if(back){rose(pt(hd[0]-6,0,hd[2]+5),4.4*Z,C.rose);return;}
    c.beginPath();c.moveTo(o.x-R*.96,o.y-R*.55);c.quadraticCurveTo(o.x-R*.5,o.y-R*1.2,o.x+tn*R*.2,o.y-R*.94);c.quadraticCurveTo(o.x+R*.5,o.y-R*1.2,o.x+R*.96,o.y-R*.55);c.bezierCurveTo(o.x+R*1.05,o.y+R*.3,o.x+tn*R*.4+R*.4,o.y+R,o.x+tn*R*.44,o.y+R*1.36);c.bezierCurveTo(o.x+tn*R*.4-R*.4,o.y+R,o.x-R*1.05,o.y+R*.3,o.x-R*.96,o.y-R*.55);c.closePath();edge(3);c.fillStyle=C.mask[1];c.fill();c.save();c.clip();c.fillStyle=C.mask[0];c.beginPath();c.ellipse(o.x+R*1.06,o.y+R*.2,R*.5,R*1.3,.15,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(o.x-R*.66,o.y-R*.4,R*.12,R*.34,.2,0,7);c.fill();c.restore();
    c.strokeStyle='rgba(120,84,44,.7)';c.lineWidth=1.3;for(const k of [-.18,.18]){const a=P(k,-.8),b=P(k*.8,-.36);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    for(const b of [-1,1]){const v=P(b*.48,.04);if(v.w<.1)continue;const s=-b*Math.max(.5,v.w)*Z;poly([{x:v.x-4*s,y:v.y-3*Z},{x:v.x+2.8*s,y:v.y+.8*Z},{x:v.x+1.2*s,y:v.y+3*Z},{x:v.x-3*s,y:v.y+1.8*Z}],'#2a1210',1.4);glow(v,6,.4);puff({x:v.x-.2*s,y:v.y+.4},1.8*Z,'#ff5a4a');puff({x:v.x-.2*s,y:v.y+.2},.9*Z,'#ffe0a0');const e=P(b*.6,.5);c.strokeStyle=C.rose[1];c.lineWidth=2;c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x-b*1.6,e.y+3.4*Z);c.stroke();}
    const m=P(0,.78);c.strokeStyle='#6a4426';c.lineWidth=1.6;c.beginPath();c.moveTo(m.x-2.6*Z,m.y+1);c.lineTo(m.x,m.y-.6);c.lineTo(m.x+2.6*Z,m.y+1);c.stroke();});
  add(95,()=>{dust(26,slam,'#a8d890');for(let i=0;i<6;i++){const t=(now*.18+i*.21)%1,v=pt(Math.cos(i*2.4+t*3)*21,Math.sin(i*2.4+t*3)*21,56-t*54);c.save();c.translate(v.x,v.y);c.rotate(t*8+i);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);c.fillStyle=i%2?C.rose[1]:C.rose[2];c.beginPath();c.ellipse(0,0,2.6,1.5,0,0,7);c.fill();c.restore();}});
  done();c.restore();return F;}

/* ---- Mother of Mists ---- */
const BK_MIST={OL:'#25305c',body:['#a9bdec','#e8f0ff','#ffffff'],sleeve:['#9fb4ea','#dce8ff','#ffffff'],skin:['#b8c8ee','#f2f6ff','#ffffff'],veil:['#8fa8e4','#c8d8fa','#ffffff'],stops:['#ffffff','#e6eeff','#b8ccf8','#9fdcf4','#e0fbff'],under:'#6f86c8',gold:['#7f93cc','#e4ecff','#ffffff'],lily:['#e8a0c8','#ffe4f2','#ffffff'],glow:'170,225,255'};
function drawMistmother(p,O){const C=BK_MIST,X=bossKit5(p,C,O,1.12),{c,Z,OL,fr,sd,mv,idle,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,done,on,seen,band,puff,gown,lock,mix,face,poly}=X;
  const F=8+Math.sin(now*1.4)*1.6+raise*3,ln=(mv?2:0)+slam*4.6-raise*1.4,tr=mv?4.4:1.4;c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle='rgba(20,30,80,.22)';c.beginPath();c.arc(0,0,17*Z,0,7);c.fill();glow({x:0,y:0},36*Z,.4+lit*.2);c.restore();}
  // banks of mist at her hem, round her and slowly turning
  for(let i=0;i<12;i++){const a=i/12*6.2832+now*.3,r=14+(i%3)*4,A=Math.cos(a)*r-tr,B=Math.sin(a)*r;add(dep(A,B)-(fr*A+sd*B>0?-3:5),()=>{const o=pt(A,B,3+Math.sin(now*1.3+i)*1.4),q=(4.6+i%4)*Z;c.globalAlpha=B3.ga*.62;puff(o,q,'#d6e8ff');puff({x:o.x-q*.26,y:o.y-q*.3},q*.62,'#ffffff');c.globalAlpha=B3.ga;});}
  // the veil behind her: long, and thin enough to see through
  add(dep(-9,0)-(fr>0?5:-15),()=>{const n=8,w=i=>Math.sin(now*1.6+i*.8)*1.6,q=[],e=[];for(let i=0;i<=n;i++){const k=i/n*2-1;q.push(pt(ln-2.4,k*7.4,F+50-k*k*5));e.push(pt(-15-tr*2.4-(1-k*k)*5-w(i),k*19+w(i+3)*.6,F-3+(i%2?5:0)));}trace([...q,...e.slice().reverse()]);c.globalAlpha=B3.ga*.5;c.fillStyle='#b4c8f6';c.fill();c.globalAlpha=B3.ga*.8;for(let i=1;i<n;i+=2){trace([q[i],e[i],e[i+1],q[i+1]]);c.fillStyle='rgba(255,255,255,.3)';c.fill();}c.globalAlpha=B3.ga;});
  add(dep(-1,0),()=>{gown([[ln,F+25,4.6],[ln*.8,F+20,6.8],[ln*.4,F+13,10],[-tr*.9,F+5,13],[-tr*2,F-3,15.4]],C.stops,C.under,null,{jag:4,dark:'50,70,160'});
    // waves of silver thread, and stars of dew
    for(const h of [4,9.4]){const q=[];for(let i=-8;i<=8;i++){const t=X.tv+i*.18;q.push(on(t,F+h+Math.sin(t*5+now)*1.2,13.6-h*.34,-tr*(1-h/14)));}trace(q,1);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.5;c.stroke();}
    for(let i=0;i<11;i++){const a=i*2.4;if(!seen(a))continue;const v=on(a,F+1+(i*3.7%14),13.6-(i*3.7%14)*.4,-tr*.6);c.globalAlpha=B3.ga*(.5+.5*Math.sin(now*2.4+i*2));glow(v,4,.8);puff(v,1,'#fff');}c.globalAlpha=B3.ga;});
  add(dep(ln*.5,0)+.6,()=>{tube(flow([[ln,0,F+24,4.5],[ln,0,F+29,5],[ln+.2,0,F+33.6,5.2]],3),C.body,1.3);tube([[ln+.4,0,F+36,2.4],[ln+.8,0,F+39,2.3]],C.skin,1);band(F+24.6,5,2.4,C.gold,ln);if(seen(0)){const v=on(0,F+33,5.6,ln);poly([{x:v.x,y:v.y-3.6},{x:v.x+2.4,y:v.y},{x:v.x,y:v.y+4.4},{x:v.x-2.4,y:v.y}],'#5cc4ff',1.6);puff({x:v.x-.6,y:v.y-1},.9,'#fff');}});
  // ---- arms with long open sleeves; she carries a small light ----
  const orb=mix([ln+9.6,0,F+27+idle*.6],[ln+4,0,F+64],[ln+23,0,F+33]);
  for(const b of [-1,1]){const el=mix([ln+3,b*10.4,F+26],[ln+2,b*11,F+42],[ln+9,b*9,F+31]),hd=mix([ln+9,b*4.4,F+24],[ln+4,b*6,F+55],[ln+18,b*4.6,F+31]);add(dep(5,b*8)+(fr>0?2:-1)+raise*7+slam*12,()=>{const m=el.map((v,i)=>v+(hd[i]-v)*.6),w=Math.sin(now*1.8+b)*1.2;
      const a=pt(...el),d=pt(...m),e=pt(m[0]-3,m[1]+b*4,m[2]-13+w-lit*2),g=pt(el[0]-3,el[1]+b*3,el[2]-7);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(d.x,d.y);c.quadraticCurveTo((d.x+e.x)/2+b*2,(d.y+e.y)/2,e.x,e.y);c.quadraticCurveTo(g.x,g.y+4,a.x,a.y);c.closePath();edge(2.6);c.fillStyle=C.sleeve[1];c.fill();c.strokeStyle='#9fdcf4';c.lineWidth=2;c.beginPath();c.moveTo(d.x,d.y);c.quadraticCurveTo((d.x+e.x)/2+b*2,(d.y+e.y)/2,e.x,e.y);c.stroke();
      tube(flow([[ln,b*5.4,F+34,3],[...el,3.2],[...m,2.8]],3),C.sleeve,1.2);tube([[...m,1.8],[...hd,2]],C.skin,1.1);});}
  add(dep(9,0)+(fr>0?8:-6)+raise*9+slam*15,()=>{const v=pt(...orb),r=(4.6+lit*3+Math.sin(now*2.6)*.3)*Z;glow(v,r*(3.4+lit),.85);puff(v,r,'#a8e4ff',1.8);puff({x:v.x-r*.16,y:v.y-r*.2},r*.68,'#ffffff');if(lit<.3&&!back){c.fillStyle=OL;for(const k of [-1,1]){c.beginPath();c.ellipse(v.x+k*r*.3+tn,v.y+r*.05,.8,1.2,0,0,7);c.fill();}c.strokeStyle=OL;c.lineWidth=1;c.beginPath();c.arc(v.x+tn,v.y+r*.3,1.1,.2,2.9);c.stroke();}});
  // ---- the head under its veil ----
  add(dep(1,0)+(back?16:14)+raise*2,()=>{const hx=ln*1.1+1.4,o=pt(hx,0,F+44.6+idle*.3-slam*1.2),R=7*Z,P=face(o,R),w=Math.sin(now*1.5)*1.4;
    const bell=(k,y)=>{c.beginPath();c.moveTo(o.x-R*k,o.y+R*y);c.bezierCurveTo(o.x-R*k*1.06,o.y-R*1.0,o.x-R*.72,o.y-R*1.42,o.x,o.y-R*1.42);c.bezierCurveTo(o.x+R*.72,o.y-R*1.42,o.x+R*k*1.06,o.y-R*1.0,o.x+R*k,o.y+R*y);for(let i=1;i<=6;i++){const a=o.x+R*k-(i/6)*2*R*k;c.quadraticCurveTo(a+R*k/6,o.y+R*(y+.34)+w*(i%2?1:-1)*.5,a,o.y+R*y);}c.closePath();};
    if(back){bell(1.34,1.9);edge(2.8);c.fillStyle=C.veil[1];c.fill();c.strokeStyle='rgba(110,136,210,.5)';c.lineWidth=1.4;for(const k of [-.6,0,.6]){c.beginPath();c.moveTo(o.x+k*R*.6,o.y-R*.7);c.quadraticCurveTo(o.x+k*R*1.1,o.y+R*.6,o.x+k*R*1.4,o.y+R*1.8);c.stroke();}c.strokeStyle='#fff';c.lineWidth=2.4;c.beginPath();c.arc(o.x,o.y-R*.2,R*.94,-2.6,-1.7);c.stroke();}
    else{bell(1.26,.72);edge(2.8);c.fillStyle=C.veil[0];c.fill();
      // silver hair, a calm face, closed-lidded eyes that shine
      c.beginPath();c.ellipse(o.x+tn*1.4,o.y+R*.1,R*.86,R*.92,0,0,7);c.fillStyle=C.skin[1];c.fill();edge(1.5);for(const s of [-1,1]){const t=P(0,-.92),e=P(s*1.1,.5);c.beginPath();c.moveTo(t.x,t.y);c.quadraticCurveTo(o.x+s*R*1.15,o.y-R*.9,o.x+s*R*1.0,o.y+R*.9);c.lineTo(o.x+s*R*.7,o.y+R*1.2);c.quadraticCurveTo(P(s*.86,0).x,P(s*.86,-.1).y,t.x,t.y+R*.4);c.closePath();c.fillStyle='#dfe8ff';c.fill();edge(1.3);}
      for(const b of [-.42,.42]){const e=P(b,.2);if(e.w<.12)continue;const q=2.2*Math.max(.45,e.w)*Z*.9,h=2.7*Z*.86;c.fillStyle='#fff';c.beginPath();c.ellipse(e.x,e.y,q*1.14,h,0,0,7);c.fill();c.fillStyle='#3f8cf0';c.beginPath();c.ellipse(e.x+tn*.4,e.y+.3,q*.9,h*.88,0,0,7);c.fill();c.fillStyle='#a4ecff';c.beginPath();c.ellipse(e.x+tn*.4,e.y+h*.36,q*.62,h*.44,0,0,7);c.fill();c.fillStyle='#16306c';c.beginPath();c.ellipse(e.x+tn*.4,e.y,q*.36,h*.46,0,0,7);c.fill();puff({x:e.x-q*.3,y:e.y-h*.4},.9,'#fff');c.strokeStyle=OL;c.lineWidth=1.5;c.beginPath();c.moveTo(e.x-q*1.3,e.y-h*.4);c.quadraticCurveTo(e.x,e.y-h*1.25,e.x+q*1.3,e.y-h*.4);c.stroke();}
      const m=P(0,.66);c.strokeStyle='#c8608c';c.lineWidth=1;c.beginPath();c.moveTo(m.x-1.4,m.y);c.quadraticCurveTo(m.x,m.y+1.4,m.x+1.4,m.y);c.stroke();
      // the thin edge of the veil over her brow
      c.beginPath();c.moveTo(o.x-R*1.24,o.y+R*.2);c.bezierCurveTo(o.x-R*1.3,o.y-R*1.0,o.x-R*.7,o.y-R*1.42,o.x,o.y-R*1.42);c.bezierCurveTo(o.x+R*.7,o.y-R*1.42,o.x+R*1.3,o.y-R*1.0,o.x+R*1.24,o.y+R*.2);c.quadraticCurveTo(o.x+R*.9,o.y-R*.62,o.x+tn*2,o.y-R*.62);c.quadraticCurveTo(o.x-R*.9,o.y-R*.62,o.x-R*1.24,o.y+R*.2);c.closePath();c.fillStyle=C.veil[1];c.fill();edge(1.6);c.strokeStyle='#fff';c.lineWidth=2.2;c.beginPath();c.arc(o.x,o.y-R*.24,R*.98,-2.6,-1.8);c.stroke();}
    // water lilies in her hair
    for(const [b,s] of [[-.95,3.4],[.95,3.4],[0,4.6]]){const v=back?{x:o.x+b*R*.9,y:o.y-R*(1.05-Math.abs(b)*.3)}:P(b*.9,-.98+Math.abs(b)*.26);for(const k of [-1.15,-.6,0,.6,1.15]){c.save();c.translate(v.x,v.y);c.rotate(k);c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-s*.44*Z,-s*.5*Z,0,-s*1.3*Z);c.quadraticCurveTo(s*.44*Z,-s*.5*Z,0,1);c.closePath();edge(1.8);c.fillStyle=k%1?C.lily[1]:C.lily[2];c.fill();c.restore();}puff({x:v.x,y:v.y},1.5*Z,'#ffd45a',.9);}});
  // her mist children
  for(let i=0;i<4;i++){const a=now*.7+i*1.571,A=Math.cos(a)*22,B=Math.sin(a)*22,h=F+20+Math.sin(now*1.5+i*1.9)*10;add(dep(A,B),()=>{const v=pt(A,B,h),s=(i%2?3:3.7)*Z,w=Math.sin(now*4+i)*1.2;glow(v,s*2.6,.55);c.beginPath();c.moveTo(v.x-s,v.y);c.arc(v.x,v.y,s,Math.PI,0);c.lineTo(v.x+s,v.y+s*1.1);c.quadraticCurveTo(v.x+s*.5,v.y+s*.7+w,v.x+s*.2,v.y+s*1.3);c.quadraticCurveTo(v.x-s*.3,v.y+s*.7-w,v.x-s,v.y+s*1.2);c.closePath();edge(2);c.fillStyle='#f4faff';c.fill();c.fillStyle=OL;for(const k of [-1,1]){c.beginPath();c.ellipse(v.x+k*s*.34,v.y,.8,1.2,0,0,7);c.fill();}c.fillStyle='rgba(255,150,190,.7)';for(const k of [-1,1]){c.beginPath();c.ellipse(v.x+k*s*.62,v.y+s*.36,.9,.6,0,0,7);c.fill();}});}
  add(95,()=>{if(slam>.12)for(let i=0;i<10;i++){const a=i/10*6.283,v=pt(26+Math.cos(a)*(4+slam*13),Math.sin(a)*(4+slam*15),F+20+Math.sin(i*2.7)*10);c.globalAlpha=B3.ga*slam*.7;puff(v,(3+i%3)*Z,i%2?'#ffffff':'#c4e8ff');}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- Marsh Hag ---- */
const BK_HAG={OL:'#1a1424',cloak:['#432c62','#6c4a96','#a585cc'],stops:['#8762b4','#6c4a96','#523876','#3a2856'],under:'#1e1430',skin:['#5c8a34','#9cc850','#d8f08c'],hair:['#8a94a4','#ccd6e0','#ffffff'],pad:['#1f7a48','#3cb862','#a0ec84'],wood:['#4a3422','#7c5a3a','#b48c60'],gold:['#8a5a1c','#e0a838','#ffe88c'],lotus:['#e0589c','#ff9ccb','#ffe4f2'],frog:['#c8781c','#ffb53a','#ffe69a'],leaf:['#1e5a34','#3a9a4c','#8ad06a'],glow:'170,255,90',fire:['#5ad42a','#c0ff6a','#fbffe0']};
function drawMarshhag(p,O){const C=BK_HAG,X=bossKit5(p,C,O,.98),{c,Z,OL,fr,sd,mv,ph,idle,br,raise,slam,lit,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,on,seen,band,flame,puff,gown,lock,eye,shade,frame,mix,line,poly}=X;
  const F=mv?Math.abs(Math.sin(ph))*1.6:br*.3,ln=(mv?1:0)+slam*4-raise*3,rk=mv?Math.sin(ph)*1.2:0;c.save();c.lineJoin='round';c.lineCap='round';shade(17,16,'rgba(8,20,8,.32)');
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},26*Z,.2+lit*.3);c.restore();}
  // bare toes under the cloak
  for(const b of [-1,1])add(dep(9,b*5)-2,()=>tube([[7,b*5,2+(mv?Math.max(0,Math.sin(ph+(b>0?0:3.14)))*2.4:0),2.6],[12,b*5.4,1.6,2.2]],C.skin,1.3));
  // ---- the cloak, bent over, with moss and leaves ----
  add(dep(-2,0),()=>{tube([[ln*.4-4,rk*.4,F+24,9.6],[ln*.7+1,rk*.4,F+25,8]],C.cloak,1.7);gown([[ln*.6-1,F+27,7.6],[ln*.4-1,F+22,10],[-1,F+14,12.4],[-1.4,F+7,14.4],[-2,F+1.4,16]],C.stops,C.under,null,{jag:2.8,dark:'20,8,40'});
    tube([[ln*.5-5,rk*.4,F+25.6,8],[ln*.6-2,rk*.4,F+26.6,7]],C.cloak,.1);
    const R=h=>16.2-(h-F-1.4)*.28,l=[];for(let i=0;i<20;i++){const t=i*2.4,h=F+4+(i*5.3%21);if(seen(t))l.push([t,h,i]);}l.sort((A,B)=>A[1]-B[1]);for(const [t,h,i] of l){const v=[-1.4+Math.cos(t)*(R(h)-1),Math.sin(t)*(R(h)-1),h+2.4],e=[-1.4+Math.cos(t)*(R(h)+3.4),Math.sin(t)*(R(h)+3.4),h-4.6];lock(v,e,2.5,i%3?C.leaf:C.cloak,1,1.5);}
    // little flasks on a cord
    band(F+17.6,12.4,1.7,C.gold,-.6);for(const [t,col] of [[-.55,'#ff6a9c'],[.1,'#6ad0ff'],[.7,'#ffd23a']]){if(!seen(t))continue;const v=on(t,F+14,13.8,-.6);c.beginPath();c.roundRect(v.x-1.2,v.y-4.8,2.4,3.4,.6);edge(1.8);c.fillStyle='#d8c098';c.fill();puff(v,2.9*Z,col,1.7);puff({x:v.x-1,y:v.y-1},.9,'#fff');}});
  // ---- the staff with a jar of marsh light ----
  const s0=mix([7,15,0],[2,13,F+12],[6,13,F+15]),s1=mix([7,16,F+44],[2,9,F+60],[25,5,F+31]),at=k=>s0.map((v,i)=>v+(s1[i]-v)*k);
  add(dep((s0[0]+s1[0])/2,(s0[1]+s1[1])/2)+3+raise*9+slam*13,()=>{const q=flow([[...s0,1.7],[...at(.35).map((v,i)=>v+(i===1?1.4:0)),1.8],[...at(.7).map((v,i)=>v-(i===1?1.4:0)),1.9],[...s1,2.2]],4);tube(q,C.wood,1.3);const t=pt(...s1),sg=fr>=0?-1:1,sw=Math.sin(now*1.8)*1.4;
    const cr=[{x:t.x,y:t.y},{x:t.x-sg*1.6*Z,y:t.y-7*Z},{x:t.x+sg*4*Z,y:t.y-12*Z},{x:t.x+sg*9*Z,y:t.y-9*Z}];c.beginPath();c.moveTo(cr[0].x,cr[0].y);c.bezierCurveTo(cr[1].x,cr[1].y,cr[2].x-sg*2*Z,cr[2].y,cr[3].x,cr[3].y);edge.line(5.4);c.strokeStyle=C.wood[1];c.lineWidth=3.2;c.stroke();
    const L={x:cr[3].x+sw,y:cr[3].y+9*Z},s=Z;c.strokeStyle=OL;c.lineWidth=1.4;c.beginPath();c.moveTo(cr[3].x,cr[3].y);c.lineTo(L.x,L.y-5*s);c.stroke();glow(L,(15+lit*9)*s,.8);c.beginPath();c.roundRect(L.x-4.4*s,L.y-4*s,8.8*s,10*s,3*s);edge(2.6);c.fillStyle='#24522c';c.fill();flame({x:L.x,y:L.y+4.6*s},7+lit*3,2.6,3,C.fire);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.3;c.beginPath();c.moveTo(L.x-2.8*s,L.y-1*s);c.lineTo(L.x-2.8*s,L.y+3*s);c.stroke();c.beginPath();c.roundRect(L.x-3.6*s,L.y-6*s,7.2*s,2.8*s,1);edge.line(2);c.fillStyle=C.gold[1];c.fill();});
  // ---- arms ----
  const arm=(b,el,hd)=>{const m=el.map((v,i)=>v+(hd[i]-v)*.45);tube(flow([[ln+1,b*7.6,F+26,4],[...el,4.6],[...m,5]],3),C.cloak,1.4);const v=pt(...m);c.beginPath();c.ellipse(v.x,v.y+.6,3.7*Z,2.7*Z,0,0,7);c.fillStyle=C.under;c.fill();edge(1.1);tube([[...m,1.7],[...hd,2.2]],C.skin,1.2);const h=pt(...hd);puff(h,2.7*Z,C.skin[1],1.5);};
  add(dep(6,13)+(fr>0?4:-1)+raise*10+slam*14,()=>arm(1,mix([ln+3,13,F+20],[ln+2,13,F+34],[ln+9,11,F+25]),at(.55-raise*.14-slam*.16)));
  {const hd=mix([ln+11,-13,F+22+idle*.6],[ln+4,-13,F+46],[ln+17,-7,F+26]);add(dep(8,-12)+(fr>0?4:-1)+raise*8+slam*12,()=>{arm(-1,mix([ln+4,-13.4,F+19],[ln+2,-14,F+33],[ln+9,-10,F+24]),hd);const h=pt(hd[0],hd[1],hd[2]+3);glow(h,9+lit*10,.6+lit*.2);flame(h,8+lit*9,2.8+lit*2,7,C.fire);});}
  // ---- the head, the lily pad, the frog ----
  const hd=[ln+9,rk*.5,F+31+idle*.4-slam*1.4],{B,BP,T,vis}=frame(hd,.04+slam*.1);
  const hat=()=>{const q=[],m=26;for(let i=0;i<=m;i++){const t=.28+i/m*5.72+2.7,w=1+(i%2?.02:-.02);q.push(BP(-5+Math.cos(t)*12.6*w,Math.sin(t)*13.4*w,9.4+Math.sin(t*3+now)*.4+Math.cos(t)*3.4));}q.push(BP(-5,0,9.8));
    trace(q.map(v=>({x:v.x,y:v.y+2.2})));edge(3);c.fillStyle=C.pad[0];c.fill();trace(q);c.fillStyle=C.pad[1];c.fill();const o=BP(-5,0,9.8);c.strokeStyle=C.pad[2];c.lineWidth=1.5;for(let i=2;i<m;i+=4){c.beginPath();c.moveTo(o.x,o.y);c.lineTo(o.x+(q[i].x-o.x)*.82,o.y+(q[i].y-o.y)*.82);c.stroke();}trace(q);c.strokeStyle='rgba(255,255,255,.0)';c.stroke();
    const f=BP(-8,8,9.6);for(const k of [-1.2,-.7,.7,1.2,-.3,.3,0]){c.save();c.translate(f.x,f.y);c.rotate(k);c.beginPath();c.moveTo(0,2);c.quadraticCurveTo(-3.4*Z,-3*Z,0,-8.6*Z);c.quadraticCurveTo(3.4*Z,-3*Z,0,2);c.closePath();edge(1.8);c.fillStyle=Math.abs(k)>.5?C.lotus[1]:C.lotus[2];c.fill();c.restore();}puff({x:f.x,y:f.y},1.6*Z,'#ffd45a',1);
    // the frog blinks and puffs its throat
    const g=BP(-4,-2.6,13.4+raise*4),s=Z*1.02,bl=Math.sin(now*1.1)>.96,pf=.5+.5*Math.sin(now*3.2);for(const k of [-1,1]){c.beginPath();c.ellipse(g.x+k*4.6*s,g.y+2.2*s,2.6*s,1.8*s,k*.4,0,7);edge(2);c.fillStyle=C.frog[0];c.fill();}c.beginPath();c.ellipse(g.x,g.y,5*s,4.2*s,0,0,7);edge(2.4);c.fillStyle=C.frog[1];c.fill();c.fillStyle=C.frog[2];c.beginPath();c.ellipse(g.x+(back?0:tn*1.2),g.y+(back?-1.4:1.8)*s,(back?2.2:3.2+pf*.5)*s,(back?1.2:1.9+pf*.5)*s,0,0,7);c.fill();
    for(const k of [-1,1]){const e={x:g.x+k*2.7*s+tn*.8,y:g.y-3.9*s};puff(e,2.1*s,C.frog[1],1.8);if(back)continue;if(bl){c.strokeStyle=OL;c.lineWidth=1.3;c.beginPath();c.moveTo(e.x-1.4,e.y);c.lineTo(e.x+1.4,e.y);c.stroke();}else{puff(e,1.5*s,'#fff');puff({x:e.x+tn*.5,y:e.y+.2},.9*s,'#1a1410');}}if(!back){c.strokeStyle=OL;c.lineWidth=1.3;c.beginPath();c.arc(g.x+tn*1.2,g.y-1.6*s,2.7*s,.35,2.8);c.stroke();}};
  add(dep(9,0)+(back?-2:15)+raise*2,()=>{const strands=()=>{for(const b of [-nr,nr])for(const [x,y,h,l] of [[-2,6.4,3,13],[1,6.6,3,10],[-4,5,3,15]]){const w=Math.sin(now*1.5+x+b)*1;tube(flow([[...B(x,b*y,h),2.1],[...B(x-1,b*(y+1.6),h-l*.5),2],[...B(x-1.4+w,b*(y+1)+w*.4,h-l),.4]],3),C.hair,1.2);}};
    if(back){strands();T([[-1,0,0,7.2],[0,0,1,7]],C.hair,1.5);hat();return;}
    strands();
    // pointed ears, a round chin, cheeks
    for(const b of [-nr,nr])if(vis(.2,b)>-.35)lock(B(-.6,b*5.6,.6),B(-4,b*14.6,4.4),2.4,C.skin,0,1.7);
    tube([[...B(-1,0,0),7],[...B(1,0,-.4),6.9]],C.skin,1.6);tube([[...B(5,0,-5.4),2.8],[...B(7,0,-5.8),2.2]],C.skin,1.2);
    const n=BP(15,0,-3.4);for(const b of [-nr,nr])eye(BP(4.6,b*4.5,2),n,2.7,vis(.76,b*.64),['#f0a81c','#ffe85a'],C.skin[0]);
    if(vis(1,0)>-.1){const a=BP(6,-4.4,-3.2),d=BP(6,4.4,-3.2),m=BP(7.6,0,-5.6);c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(m.x,m.y+2.4,d.x,d.y);c.quadraticCurveTo(m.x,m.y-.6,a.x,a.y);c.closePath();c.fillStyle='#4a1a28';c.fill();edge(1.5);const t=BP(7.2,1.8,-4.6);c.fillStyle='#fffbe0';c.fillRect(t.x-1.1,t.y-1.4,2.2,2.6);}
    T([[5.8,0,-.4,1.9],[9.4,0,-.8,1.7],[12,0,-2,1.3],[13,0,-3.2,.8]],C.skin,1.2);const w=BP(10.4,-1.4,1.2);puff(w,.9,'#5c8a34',.7);
    hat();});
  // bubbles and fireflies of the marsh
  add(95,()=>{for(let i=0;i<8;i++){const t=(now*.3+i*.31)%1,v=pt(Math.cos(i*2.4)*18,Math.sin(i*2.4)*18,3+t*38);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.9;if(i%2){glow(v,5,.8*Math.sin(t*Math.PI));puff(v,1.2,'#f4ffc0');}else{c.beginPath();c.arc(v.x,v.y,2+i%3*.6,0,7);c.strokeStyle='#c8ff9a';c.lineWidth=1.2;c.stroke();puff({x:v.x-.8,y:v.y-.8},.6,'#fff');}}c.globalAlpha=B3.ga;
    if(slam>.2){const v=pt(s1[0]+8,s1[1]-3,s1[2]-2);for(let i=0;i<7;i++){const a=i/7*6.283+now*3,r=(4+slam*10)*Z;flame({x:v.x+Math.cos(a)*r,y:v.y+Math.sin(a)*r*.8+3},7*slam,2.1,i*2,C.fire);}}});
  done();c.restore();return F;}
BOSS3D.grandscarecrow.own=drawScarecrow;BOSS3D.bramblewarden.own=drawBramble;BOSS3D.mistmother.own=drawMistmother;BOSS3D.marshhag.own=drawMarshhag;
Object.assign(B3_TOP,{grandscarecrow:88,bramblewarden:92,mistmother:76,marshhag:68});
Object.assign(BK_LIT,{grandscarecrow:170,mistmother:150,marshhag:120});
