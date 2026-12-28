"use strict";
/* ================= Scarab Queen and Elder Antlerking drawn anew =================
   Eighth set (owner request), with bossKit5 of js/bossart6.js. In the same set: Old Gnarlroot (js/bossart7.js, BK_TREE.gnarlroot)
   and Skyclaw the Roc (js/bossart3.js, BK_SKY).
     Scarab Queen      a jewel beetle in blue and turquoise with gold rims, a gold horn, a crown and a small sun over it
     Elder Antlerking  a great stag with a cream mane, a mantle of moss and flowers, golden antlers with lights in them
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */

/* ---- Scarab Queen ---- */
const BK_SCAR={OL:'#0c1638',sh:['#1c48a8','#2f86ea','#8adcff'],pro:['#127a8c','#22bcb8','#a4fbe8'],leg:['#1a3070','#3458b0','#7ea4ee'],far:['#132352','#264284','#5a7cc0'],gold:['#b07414','#ffc93a','#fff4b4'],belly:['#5a3a10','#a87424','#e0b050'],ruby:'#ff3a5c',glow:'255,214,90'};
function drawScarab(p,O){const C=BK_SCAR,X=bossKit5(p,C,O,.98),{c,Z,OL,fr,sd,mv,ph,idle,br,rear,str,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,puff,lock,eye,shade,frame,dust,line}=X;
  const H=(mv?Math.abs(Math.sin(ph*2))*.8:br*.35)+rear*2,op=Math.max(rear,mv?.12:0),tilt=rear*.22-str*.16;c.save();c.lineJoin='round';c.lineCap='round';shade(23,19,'rgba(10,14,40,.32)');
  // the shell in its own frame: u -1..1 from tail to neck, t round it from the top
  const ca=Math.cos(tilt),sa=Math.sin(tilt),W=(a,b,h)=>[a*ca-(h-10)*sa+str*4-rear*2,b,10+H+a*sa+(h-10)*ca],BW=(a,b,h)=>pt(...W(a,b,h)),L=(l,T,w,n)=>tube(flow(l.map(v=>[...W(v[0],v[1],v[2]),v[3]]),n||4),T,w);
  const sh=(u,t,k)=>{const q=Math.sqrt(Math.max(0,1-u*u))*(k||1);return [-7+20*u,Math.sin(t)*15.6*q,15+Math.cos(t)*14.4*q];},vis=(u,t)=>{const q=Math.sqrt(Math.max(0,1-u*u));return (u*.8*fr+Math.sin(t)*q*sd)/1.4142+Math.cos(t)*q*.6;};
  const seam=(f,n,w,col,ow)=>{let q=[];const draw=()=>{if(q.length>1){if(ow){trace(q,1);edge.line(w+ow);}trace(q,1);c.strokeStyle=col;c.lineWidth=w;c.stroke();}q=[];};for(let i=0;i<=n;i++){const [u,t]=f(i/n);if(vis(u,t)>.02)q.push(BW(...sh(u,t)));else draw();}draw();};
  // ---- six legs with gold bands ----
  for(const [a,da,o] of [[7,8,0],[-2,1,3.14],[-11,-8,1.4]])for(const b of [-1,1]){const w=mv?Math.sin(ph*1.6+o+(b>0?3.14:0)):0,lf=mv?Math.max(0,Math.cos(ph*1.6+o+(b>0?3.14:0)))*4:0,T=b*sd>=-.3||Math.abs(fr)>1.2?C.leg:C.far,k=[a+da*.6+w*1.6,b*18,15+H*.6+lf],f=[a+da*1.4+w*3.6+str*(a>0?4:0),b*24,1.6+lf+(a>0?rear*8:0)];add(dep(a,b*16)-2,()=>{L([[a,b*9,9,3],[a+da*.3,b*13,12,2.7]],T,1.3);tube(flow([[a+da*.3,b*13,12+H,2.5],[...k,2.4],[(k[0]+f[0])/2,b*22.4,(k[2]+f[2])/2,1.9],[...f,1.1]],4),T,1.4);const m=[k[0]*.7+f[0]*.3,b*20,k[2]*.7+f[2]*.3];puff(pt(...m),2.2*Z,C.gold[1],1.4);line([pt(...f),pt(f[0]+2.4,f[1]+b*2.4,f[2]-.8)],1.8,C.gold[1]);});}
  // ---- glassy wings open from under the shell ----
  const wb=op*(1+Math.sin(now*34)*.12);if(op>.06)for(const b of [-1,1])add(dep(-10,b*8)+(back?9:-4),()=>{const a=BW(-1,b*4,24),q=[[-8,18,44],[-22,30,46],[-29,26,30],[-20,12,24]].map(([x,y,h])=>BW(-1+(x+1)*wb,b*(4+(y-4)*wb),24+(h-24)*wb+rear*4));c.beginPath();c.moveTo(a.x,a.y);c.bezierCurveTo(q[0].x,q[0].y,q[1].x,q[1].y,q[2].x,q[2].y);c.quadraticCurveTo(q[3].x,q[3].y,a.x,a.y);c.closePath();c.globalAlpha=B3.ga*.78;c.fillStyle='#ffe9a8';c.fill();c.globalAlpha=B3.ga;edge(1.8);c.strokeStyle='#fffbe4';c.lineWidth=1.2;for(const k of [.35,.7]){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(q[1].x+(q[2].x-q[1].x)*k,q[1].y+(q[2].y-q[1].y)*k);c.stroke();}});
  // ---- the shell ----
  add(dep(-5,0),()=>{L([[-16,0,10,8],[0,0,9,10],[8,0,9,8]],C.belly,1.5);L([[-19,0,14,8.6],[-13,0,15,12.6],[-6,0,15.4,14.8],[2,0,15,13]],C.sh,1.9);
    // turquoise bands with gold edges, dots like little suns
    for(const b of [-1,1]){seam(k=>[-.86+k*1.5,b*(.62+Math.sin(k*3.14)*.16)],16,5,C.pro[1]);seam(k=>[-.84+k*1.46,b*(.62+Math.sin(k*3.14)*.16)],16,1.6,C.pro[2]);seam(k=>[-.9+k*1.6,b*(1.36+Math.sin(k*3.14)*.1)],16,2.6,C.gold[1],2);for(const [u,t,r] of [[-.42,.3,1.8],[.02,.33,2.3],[.42,.3,1.8]])if(vis(u,b*t)>.12)puff(BW(...sh(u,b*t)),r*Z,C.gold[1],1.6);}
    // the seam down the middle opens when she rears
    seam(k=>[-.97+k*1.66,0],16,2.2+op*3,op>.2?'#fff0a0':C.gold[1],2);
    // a shine
    {const a=[];for(let i=0;i<=7;i++){const t=-(tn>=0?1:-1)*(back?-.9:.9);a.push(BW(...sh(-.5+i*.1,t*.98)));}c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;trace(a,1);c.stroke();}});
  // ---- the neck shield, with a sun on it ----
  add(dep(8,0)+(back?-3:5),()=>{L([[8,0,15,12],[12,0,14.4,10.4]],C.pro,1.7);const q=[];for(let i=0;i<=14;i++){const t=-1.5+i/14*3;q.push(BW(5,Math.sin(t)*12.4,15+Math.cos(t)*12.2));}trace(q,1);edge.line(4.4);trace(q,1);c.strokeStyle=C.gold[1];c.lineWidth=2.4;c.stroke();});
  // ---- the head: horn, crown, ruby eyes, the little sun ----
  const h0=W(20,0,14),F=frame([h0[0],0,h0[2]+idle*.3],.1+str*.5-rear*.5),{B,BP,T}=F,nod=Math.sin(now*2)*.6;
  add(dep(18,0)+(back?-8:10)+str*3,()=>{
    const jaws=()=>{for(const b of [-1,1])T([[4,b*3,-4.4,1.8],[8,b*(4.6+rear*2.4),-5.4,1.4],[10.6,b*(2+rear*2),-5.6,.4]],C.gold,1.2);};
    const horn=()=>{T([[5,0,-1,2.8],[10.4,0,-.6,2.4],[15,0,3,1.9],[16.4,0,9,1.3],[14,0,14.4,.3]],C.gold,1.4);};
    const cr=()=>{// one clear shape, always turned to us
      const v=BP(-1.4,0,6.6),w=6.6*Z,h=9.6*Z,P=(x,y)=>({x:v.x+x*w,y:v.y-y*h});c.beginPath();c.moveTo(P(-.86,0).x,P(-.86,0).y);for(const [x,y] of [[-1.2,.84],[-.56,.42],[0,1.12],[.56,.42],[1.2,.84],[.86,0]])c.lineTo(P(x,y).x,P(x,y).y);c.quadraticCurveTo(v.x,v.y+3*Z,P(-.86,0).x,P(-.86,0).y);c.closePath();edge(3);c.fillStyle=C.gold[1];c.fill();trace([P(-.86,0),P(-1.2,.84),P(-.56,.42),P(0,1.12),P(0,.3),P(-.5,.12)]);c.fillStyle=C.gold[2];c.fill();for(const [x,y] of [[-1.2,.86],[0,1.14],[1.2,.86]])puff(P(x,y),1.5*Z,C.ruby,1.3);if(!back){puff(P(0,.24),2*Z,C.ruby,1.3);puff(P(-.08,.32),.7*Z,'#ffd0d8');}},sun=()=>{const v=BP(-4,0,30+nod);glow(v,17+rear*8,.7);for(let i=0;i<8;i++){const a=i*.7854+now*.5;c.beginPath();c.moveTo(v.x+Math.cos(a-.26)*4.4*Z,v.y+Math.sin(a-.26)*4.4*Z);c.lineTo(v.x+Math.cos(a)*7.4*Z,v.y+Math.sin(a)*7.4*Z);c.lineTo(v.x+Math.cos(a+.26)*4.4*Z,v.y+Math.sin(a+.26)*4.4*Z);c.closePath();edge(1.8);c.fillStyle='#ff9a2c';c.fill();}puff(v,4.6*Z,'#ffc93a',1.8);puff({x:v.x-1,y:v.y-1.2},2.6*Z,'#fff6c0');};
    const feel=b=>{const w=Math.sin(now*2.6+b)*1.2,q=flow([[...B(4,b*3.6,4),1],[...B(8,b*9,10),1],[...B(10,b*14+w,14),1]],4).map(v=>pt(v[0],v[1],v[2]));line(q,1.5,C.sh[1]);for(const k of [-.5,0,.5]){const e=q[q.length-1],a=Math.atan2(e.y-q[q.length-3].y,e.x-q[q.length-3].x)+k*1.3;line([e,{x:e.x+Math.cos(a)*3.4*Z,y:e.y+Math.sin(a)*3.4*Z}],1.4,C.gold[1]);}};
    if(back){horn();feel(-nr);feel(nr);T([[0,0,0,6.6],[4,0,-1,5.4]],C.sh,1.5);cr();sun();return;}
    jaws();T([[0,0,0,8.2],[4,0,-1.4,7]],C.sh,1.6);const n=BP(14,0,-3);for(const b of [-nr,nr]){const v=BP(5.4,b*5.6,1.8),k=(.68*fr+b*.73*sd)/1.4142;if(k>.1)glow(v,7,.3+rear*.5,'255,60,90');eye(v,n,3.5,k,['#c4143c','#ff5a78'],C.sh[0]);}
    feel(-nr);feel(nr);cr();horn();sun();});
  add(95,()=>{dust(24,str,'#f2d694');for(let i=0;i<8;i++){const t=(now*.3+i*.31)%1,a=i*2.4+now*.6,v=pt(Math.cos(a)*21,Math.sin(a)*21,5+t*38);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);glow(v,4,.7);puff(v,1.2,i%2?'#fff2a0':'#9af4ff');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}

/* ---- Elder Antlerking ---- */
const BK_STAG={OL:'#26120e',fur:['#7a3a22','#b0603a','#e09a66'],far:['#56281a','#84462a','#b47248'],cream:['#d8bc94','#fff0d6','#ffffff'],hoof:['#2a2030','#5a4a64'],moss:['#2c7a48','#4cb862','#b0f08c'],leaf:['#1f6a4a','#34a86a','#9af0a0'],ant:['#a8742c','#f4cc6a','#fff6cc'],gold:['#a8681c','#ffc93a','#fff3b8'],eye:['#12a89c','#7cf8e4'],lights:'#8affea',glow:'120,255,225',ln:'rgba(20,90,50,.5)'};
const BK_STAGMOSS=[];for(let i=0;i<5;i++)for(let j=-2;j<=2;j++)BK_STAGMOSS.push([-14+i*6+(j%2?2.4:0),j*4.6,40-Math.abs(j)*Math.abs(j)*1.7+i*.7,4.2+((i*3+j+2)%3)*.5]);
function drawAntlerking(p,O){const C=BK_STAG,X=bossKit5(p,C,O,1),{c,Z,OL,fr,sd,mv,ph,idle,br,rear,str,back,nr,tn,pt,dep,add,trace,edge,glow,flow,tube,spike,done,puff,lock,leg,eye,wool,flower,shade,frame,dust}=X;
  const H=(mv?Math.abs(Math.sin(ph))*1.6:br*.4),beat=.7+.3*Math.sin(now*2);c.save();c.lineJoin='round';c.lineCap='round';shade(22,12,'rgba(20,10,8,.32)');
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},30*Z,.24+rear*.3);c.restore();}
  for(const [a,b,o] of [[-13,-1,0],[8,-1,1.571],[-13,1,3.1416],[8,1,4.712]])leg({a,b,w:6,up:26+H,o,hind:a<0,r:a<0?[7.6,4,2.5]:[6.2,3.7,2.5],T:C.fur,far:C.far,hoof:C.hoof,L:7,H:6,z:-3});
  // cream feathers over the hooves
  for(const [a,b] of [[-14,-1],[8.6,-1],[-14,1],[8.6,1]])if(!mv)add(dep(a,b*7)+1.4,()=>{for(const k of [-1,0,1])lock([a+(a<0?-.6:1),b*7+k*1.2,9],[a+(a<0?-.2:1.6)+k*.4,b*7+k*2.6,3.4],1.7,C.cream,0,1.3);});
  add(dep(-20,0)+(back?8:-8),()=>{for(const k of [-1,1,0])lock([-18,k*1.6,34+H],[-25-Math.abs(k),k*4,27+H+Math.sin(now*2.4)*1+(k?0:-3)],3.4,C.cream,0,1.8);});
  // ---- body, a dappled flank, the mantle of moss ----
  add(dep(-3,0),()=>{tube(flow([[-14,0,29+H,9.4],[-6,0,28.6+H,9],[2,0,30+H,10.4+br*.2],[9,0,32+H,10.4]],4),C.fur,1.7);if(Math.abs(sd)>.35)for(const [a,h,r] of [[-14,30,1.7],[-9.6,27.4,1.4],[-10.6,32,1.3],[-4.6,28.6,1.6],[-1,25.6,1.3],[1,30,1.3]]){const v=pt(a,nr*9,h+H);c.beginPath();c.ellipse(v.x,v.y,r*Z,r*Z*.9,0,0,7);c.fillStyle=C.cream[1];c.fill();}});
  add(dep(-2,0)+6,()=>{for(const b of [-nr,nr])for(let i=0;i<5;i++)if(b*sd>-.3||back)lock([-14+i*5.4,b*9,34+H],[-15+i*5.4,b*11.4,25.4+H+(i%2)*2+Math.sin(now*1.6+i)*.5],2.7,i%2?C.leaf:C.moss,1,1.7);wool(BK_STAGMOSS.map(v=>[v[0],v[1],v[2]+H,v[3]]),C.moss,C.ln,o=>{const i=BK_STAGMOSS.findIndex(v=>v[0]===o.v[0]&&v[1]===o.v[1]);if(i%4===1)flower({x:o.x,y:o.y-1},2.8*Z,['#ffffff','#ffb0d4','#fff0a0'][i%3],'#ffb52a');});});
  // ---- the neck and its cream mane ----
  const hd=[21+str*7-rear*3,0,51+H+idle*.4+rear*3-str*17],F=frame(hd,.16+str*.85-rear*.3),{B,BP,T,vis}=F,mid=[(10+hd[0])/2+1,0,(34+hd[2])/2+H*.4-1];
  add(dep(11,0)+(back?-2:9),()=>{const N=flow([[9,0,33+H,9.4],[...mid,7.4],[hd[0]-3,0,hd[2]-2,6]],4);tube(N,C.fur,1.6);const l=[];for(let r=0;r<4;r++)for(let i=0;i<7;i++)l.push([r,(i-3+(r%2?.5:0))*.42]);for(const [r,t] of l){const v=N[Math.min(N.length-1,1+r*2)],ct=Math.cos(t),st=Math.sin(t);if(ct*fr+st*sd<-.2)continue;lock([v[0]+ct*(v[3]-1.4),v[1]+st*(v[3]-1),v[2]+1],[v[0]+ct*(v[3]+3.4),st*(v[3]+3),v[2]-9.4+Math.sin(now*1.7+r+t*3)*.6],3.2,C.cream,0,1.5);}
    if(back)for(let i=0;i<4;i++){const v=N[1+i*2];lock([v[0]-v[3]*.7,0,v[2]+3],[v[0]-v[3]-3.4,Math.sin(now*2+i),v[2]-4],3,C.cream,0,1.6);}
    // a chain with a green stone
    if(fr>.1){const v=pt(18.4,0,27.4+H);for(const k of [-1,1]){const a=pt(12,k*9,37+H);X.line([a,v],2,C.gold[1]);}glow(v,11,.6*beat);puff(v,3.7*Z,C.gold[1],2);puff(v,2.6*Z,'#22c4b4');puff({x:v.x-1,y:v.y-1},1*Z,'#e4fffa');}});
  // ---- the head and the antlers ----
  add(dep(21,0)+(back?-8:19)+str*5,()=>{const tips=[];
    const antler=b=>{const A=(l,w)=>T(l.map(v=>[v[0],b*v[1],v[2],v[3]]),C.ant,w||1.5),sp=1+rear*.1;A([[-2,3,6,3.2],[-7,9*sp,12,3],[-9,16*sp,20,2.6],[-5,21*sp,29,2.1],[0,19*sp,39,.5]]);for(const l of [[[-3.4,5,8,2.3],[4,8,12,1.8],[9,8.6,18.4,.4]],[[-7.4,11*sp,14,2.2],[-4,9.6*sp,21,1.6],[0,7*sp,28,.4]],[[-9,17*sp,21,2.1],[-12,24*sp,24.6,1.6],[-12,30*sp,30,.4]],[[-6,20.4*sp,28,1.8],[-8,26*sp,33,1.3],[-8,29.6*sp,41,.4]]]){A(l,1.4);tips.push(BP(l[2][0],b*l[2][1],l[2][2]));}tips.push(BP(0,b*19*sp,39));
      for(const [a,y,h] of [[-7,10,13],[-9,18,23]]){const v=B(a,b*y,h);for(const k of [-1,1])lock(v,[v[0]+k*2.4,v[1]+b*k*1.4,v[2]-6+k+Math.sin(now*1.6+h)*.5],1.9,C.leaf,1,1.3);}};
    const lights=()=>{for(let i=0;i<tips.length;i++){const v=tips[i],k=.6+.4*Math.sin(now*2.4+i*1.3)+rear*.5;glow(v,(8+rear*7)*Z,.62*k);puff(v,2*Z,C.lights,1.2);puff({x:v.x-.5,y:v.y-.5},.95*Z,'#fff');}};
    const ear=b=>{lock(B(-2,b*4.6,3),B(-4.6-rear*2,b*14,3.6+Math.sin(now*1.3+b)*.6),3,C.fur,0,1.8);if(!back)lock(B(-1.6,b*6,3),B(-3.6-rear*2,b*12,3.4),1.4,C.cream,0,.1);};
    const skull=()=>T([[-3,0,1.4,6.2],[2.4,0,.6,6],[8,0,-2.6,4.4],[13,0,-5,3.6]],C.fur,1.6);
    if(back){skull();ear(-nr);ear(nr);antler(-nr);antler(nr);wool([[-3,-2.4,6,3.2],[-3,2.4,6,3.2],[-5.6,0,4,3.4]].map(v=>[...B(v[0],v[1],v[2]),v[3]]),C.moss,C.ln);lights();return;}
    antler(-nr);ear(-nr);ear(nr);
    for(const b of [-2,2,0])lock(B(5,b,-5),B(3.4+Math.sin(now*1.5)*.6,b*1.2,-14+Math.abs(b)*1.4),2.1,C.cream,0,1.6);
    skull();
    // a cream blaze and muzzle, the nose
    T([[4,0,3.6,2],[8.6,0,.2,2],[13,0,-3.6,2.4]],C.cream,.1);T([[12.4,0,-6,3],[14,0,-5.6,2.9]],C.cream,.9);if(vis(1,0)>-.05){const v=BP(16.4,0,-4.2);c.beginPath();c.ellipse(v.x,v.y,2.7*Z,1.9*Z,0,0,7);edge(1.5);c.fillStyle='#3a2030';c.fill();puff({x:v.x-.9,y:v.y-.8},.8*Z,'#d8b8c8');const a=BP(13.6,-2.6,-8.4),d=BP(13.6,2.6,-8.4),e=BP(16,0,-7);c.strokeStyle=OL;c.lineWidth=1.3;c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(e.x,e.y,d.x,d.y);c.stroke();}
    const n=BP(15,0,-4);for(const b of [-nr,nr]){const v=BP(4.4,b*4.9,2),k=vis(.62,b*.78);if(k>.14)glow(v,8,.4+rear*.5);eye(v,n,2.8,k,C.eye,C.fur[0]);}
    antler(nr);
    // a gold brow plate and a flower wreath
    {const v=BP(3.6,0,7.4),s=Z;if(vis(.8,0)>-.1){trace([{x:v.x,y:v.y-5*s},{x:v.x+3.4*s,y:v.y},{x:v.x,y:v.y+4.6*s},{x:v.x-3.4*s,y:v.y}]);edge(2.2);c.fillStyle=C.gold[1];c.fill();puff({x:v.x,y:v.y},1.8*s,C.lights,1);puff({x:v.x-.5,y:v.y-.6},.7*s,'#fff');}for(const [b,col] of [[-4.6,'#ffb0d4'],[4.6,'#ffffff']])flower(BP(.4,b,6.8),2.5*Z,col,'#ffb52a');}
    lights();});
  add(95,()=>{dust(26,str,'#d8e8c8');for(let i=0;i<8;i++){const t=(now*.24+i*.31)%1,a=i*2.4+now*.4,v=pt(Math.cos(a)*24,Math.sin(a)*20,6+t*62);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);glow(v,6,.7);puff(v,1.3,'#eafff8');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}
BOSS3D.scarabqueen.own=drawScarab;BOSS3D.antlerking.own=drawAntlerking;
Object.assign(B3_TOP,{scarabqueen:68,antlerking:98});
Object.assign(BK_LIT,{scarabqueen:150,antlerking:170});
