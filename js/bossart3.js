"use strict";
/* ================= Ash Colossus, The Gate Warden and Voltaris drawn anew (owner request) =================
   Third set, with the tools of js/wyrmart.js (bossKit): one outline round each part, three flat tones, clear colours.
     Ash Colossus     a furnace that walks: a round body of ash-grey brick with brass bands, a grate for a mouth, a crater of
                      embers for a crown, bent copper chimneys on its back and fists of stone
     The Gate Warden  a knight who is a castle gate: turrets for shoulders, a lit portcullis in the breastplate, a door for a
                      shield, a red cape and a great axe
     Voltaris         a storm eagle: wide wings from white through blue to lightning yellow, a crest of bolts, clouds at its feet
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */
// more shared tools: G is a bossKit
function bossKit2(G){const {c,Z,OL,fr,sd,pt,trace,edge,glow}=G,tv=Math.atan2(sd,fr),wrap=t=>{while(t>Math.PI)t-=6.2832;while(t<-Math.PI)t+=6.2832;return t;};
  // a round upright body turned on a lathe: rings [a,b,h,r] from the top down; cap = colour of the lid
  const lathe=(l,T,cap,ow)=>{const o=l.map(v=>{const w=pt(v[0],v[1],v[2]);w.r=v[3]*Z;return w;}),A=o[0],B=o[o.length-1],side=(k0,k1)=>{c.beginPath();o.forEach((v,i)=>i?c.lineTo(v.x+v.r*k0,v.y+v.r*.5*Math.sqrt(1-k0*k0)):c.moveTo(v.x+v.r*k0,v.y+v.r*.5*Math.sqrt(1-k0*k0)));for(let i=o.length-1;i>=0;i--){const v=o[i];c.lineTo(v.x+v.r*k1,v.y+v.r*.5*Math.sqrt(1-k1*k1));}c.closePath();};
    c.beginPath();c.moveTo(A.x+A.r,A.y);for(const v of o)c.lineTo(v.x+v.r,v.y);c.ellipse(B.x,B.y,B.r,B.r*.5,0,0,Math.PI);for(let i=o.length-1;i>=0;i--)c.lineTo(o[i].x-o[i].r,o[i].y);c.ellipse(A.x,A.y,A.r,A.r*.5,0,Math.PI,6.2832);c.closePath();edge(ow||2.6);c.fillStyle=T[1];c.fill();
    c.fillStyle=T[0];side(.42,1);c.fill();c.fillStyle=T[2];side(-.86,-.5);c.fill();
    if(cap){c.beginPath();c.ellipse(A.x,A.y,A.r,A.r*.5,0,0,7);c.fillStyle=cap;c.fill();edge(1.2);}return o;};
  // a spot on such a body: angle t from the front, height h, radius r, centre a0,b0
  const on=(t,h,r,a0,b0)=>pt((a0||0)+Math.cos(t)*r,(b0||0)+Math.sin(t)*r,h);
  // a panel wrapped round it, cut off where the body turns away; arch lowers its upper corners. null = out of sight
  const panel=(tc,w,h0,h1,R,a0,b0,arch)=>{const d=wrap(tc-tv),lo=Math.max(-1.46,d-w),hi=Math.min(1.46,d+w);if(hi-lo<w*.24)return null;const q=[],n=7;for(let i=0;i<=n;i++)q.push(on(tv+lo+(hi-lo)*i/n,h0,R(h0),a0,b0));for(let i=n;i>=0;i--){const v=lo+(hi-lo)*i/n,k=(v-d)/w,h=h1-(arch||0)*k*k*k*k;q.push(on(tv+v,h,R(h),a0,b0));}return q;};
  const seen=t=>Math.abs(wrap(t-tv))<1.4;
  // a band round the body
  const band=(h,r,w,T,a0,b0)=>{const q=[];for(let i=0;i<=14;i++)q.push(on(tv-1.571+i/14*3.1416,h,r,a0,b0));trace(q,1);edge.line(w+2);trace(q,1);c.strokeStyle=T[1];c.lineWidth=w;c.stroke();trace(q.slice(8,14).map(v=>({x:v.x,y:v.y-w*.2})),1);c.strokeStyle=T[2];c.lineWidth=w*.34;c.stroke();return q;};
  const flame=(o,h,w,seed,cols)=>{const t=now*6+seed;for(const [k,col] of [[1,cols[0]],[.7,cols[1]],[.4,cols[2]]]){const HH=h*Z*k*(.88+.14*Math.sin(t*1.3)),W=w*Z*k,tx=o.x+Math.sin(t)*W*.55;c.fillStyle=col;c.beginPath();c.moveTo(o.x-W,o.y);c.bezierCurveTo(o.x-W*1.25,o.y-HH*.42,tx-W*.1,o.y-HH*.55,tx,o.y-HH);c.bezierCurveTo(tx+W*.35,o.y-HH*.6,o.x+W*1.25,o.y-HH*.42,o.x+W,o.y);c.quadraticCurveTo(o.x,o.y+W*.7,o.x-W,o.y);c.closePath();c.fill();}};
  // a boulder with a lit and a dark face, and glowing seams
  const rock=(a,b,h,r,seed,T,seams)=>{const o=pt(a,b,h),R=r*Z,q=[],rd=seeded(seed),n=9;for(let i=0;i<n;i++){const an=i/n*6.2832+rd()*.3,k=R*(.92+rd()*.17);q.push({x:o.x+Math.cos(an)*k,y:o.y+Math.sin(an)*k*.94});}
    trace(q);c.fillStyle=T[1];c.fill();edge(2.5);const m={x:o.x-R*.06,y:o.y-R*.02};c.fillStyle=T[0];trace([q[0],q[1],q[2],q[3],{x:m.x-R*.1,y:m.y+R*.34},{x:m.x+R*.4,y:m.y+R*.1}]);c.fill();c.fillStyle=T[2];trace([q[5],q[6],q[7],{x:m.x+R*.16,y:m.y-R*.42},{x:m.x-R*.42,y:m.y-R*.12}]);c.fill();
    for(let s=0;s<(seams||0);s++){const an=rd()*6.28;let X=o.x+Math.cos(an)*R*.72,Y=o.y+Math.sin(an)*R*.66;const l=[{x:X,y:Y}];for(let i=0;i<3;i++){X+=(o.x-X)*.42+(rd()-.5)*R*.6;Y+=(o.y-Y)*.42+(rd()-.5)*R*.6;l.push({x:X,y:Y});}for(const [w,col] of [[3,'#ff6a1c'],[1.3,'#ffe27a']]){c.strokeStyle=col;c.lineWidth=w;trace(l,1);c.stroke();}}return o;};
  const puff=(o,r,col,ol)=>{c.beginPath();c.arc(o.x,o.y,r,0,7);if(ol)edge(ol);c.fillStyle=col;c.fill();};
  return {tv,wrap,lathe,on,panel,seen,band,flame,rock,puff};}
const BK_FIRE=['#ff5418','#ffa028','#fff0a0'];

/* ---- Ash Colossus ---- */
const BK_ASH={OL:'#241a1e',brick:['#6a5c60','#a3969a','#d8cfd0'],far:['#54484c','#82767a','#aca2a4'],iron:['#352c34','#5c505a','#94889a'],brass:['#9a5a1c','#e8a63a','#ffe79a'],cop:['#84402a','#cc7446','#ffbe8c'],glow:'255,130,40',shade:'rgba(20,12,12,.32)'};
function drawAshColossus(p,O){const C=BK_ASH,G=bossKit(p,C,O,1.3),{c,Z,OL,fr,sd,mv,ph,idle,br,pt,dep,add,trace,edge,glow,flow,tube,raise,slam,done}=G,{lathe,on,panel,seen,band,flame,rock,puff,tv}=bossKit2(G),nr=sd>=0?1:-1;
  const beat=.75+.25*Math.sin(now*2.6)+slam*.3,ln=slam*6-raise*2.4,H=10+(mv?Math.abs(Math.sin(ph))*1.5:br*.4)-slam*2.6,sq=1+(mv?0:br*.012); // sq: it breathes like a bellows
  const at=h=>ln*Math.max(0,h-H)/32,prof=[[0,12.5],[4,16.6],[11,19],[18,18.6],[25,15.6],[29,12.6],[31,14.4],[34,14.4]],R=h=>{const v=h-H;for(let i=1;i<prof.length;i++)if(v<=prof[i][0]){const a=prof[i-1],b=prof[i];return (a[1]+(b[1]-a[1])*Math.max(0,v-a[0])/(b[0]-a[0]))*sq;}return 14.4*sq;};
  const face=(tc,w,h0,h1,arch)=>panel(tc,w,H+h0,H+h1,h=>R(h)+.2,at(H+(h0+h1)/2),0,arch);
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(1,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle=C.shade;c.beginPath();c.arc(0,0,26*Z,0,7);c.fill();glow({x:0,y:0},34*Z,.24*beat);c.restore();
    for(let i=0;i<9;i++){const a=i/9*6.283+.2,r=20+i%3*3.4,o=pt(Math.cos(a)*r,Math.sin(a)*r,.6);c.fillStyle=i%3?'#8d8286':'#c9bfc0';c.beginPath();c.ellipse(o.x,o.y,(2.2+i%2)*Z*.8,1.2*Z,0,0,7);c.fill();}} // ash that fell round it
  // legs: two short brick pillars with iron shoes
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,l=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*4:0,f=s*5.4;
    add(dep(f*.5,b*9)-2,()=>{lathe([[f*.4,b*8.6,H+4,6.4],[f*.8,b*9,5+l,6.6]],C.brick,null,2.4);lathe([[f+.6,b*9,6+l,7.2],[f+.8,b*9,3+l,8],[f+.8,b*9,l,8.4]],C.iron,C.iron[1],2.4);
      for(const t of [-.55,0,.55]){if(!seen(t))continue;const v=on(t,2.4+l,8.3,f+.8,b*9);puff(v,1.5,C.brass[1],1);}});}
  // two copper chimneys bent up from the back, each with a smoke of its own
  for(const b of [-1,1])add(dep(-15,b*8)-1,()=>{const q=flow([[-12,b*7,H+13,3.6],[-19,b*8.4,H+15,3.6],[-21,b*9,H+22,3.5],[-20.4+ln*.4,b*9.4,H+37,3.3]],4);tube(q,C.cop,1.3);for(const i of [4,9]){const v=q[i];band(v[2],v[3]+.5,2,C.brass,v[0],v[1]);}
    const T=[-20.4+ln*.4,b*9.4,H+37];lathe([[T[0],T[1],T[2]+3.4,4.8],[T[0],T[1],T[2],4.4]],C.brass,'#5a2410',1.8);glow(pt(T[0],T[1],T[2]+3),7,.7*beat);
    for(let i=0;i<4;i++){const t=(now*.42+i/4+b*.13)%1,o=pt(T[0]-t*7,T[1]+Math.sin(i*3+now)*t*3,T[2]+5+t*(17+raise*8));c.globalAlpha=B3.ga*(1-t)*.62;puff(o,(2+t*4.6)*Z*.8,i%2?'#cfc6c8':'#a69a9e');}c.globalAlpha=B3.ga;});

  // ---- the body ----
  add(dep(0,0),()=>{const o=lathe([...prof].reverse().map(([h,r])=>[at(H+h),0,H+h,r*sq]),C.brick,null,3);
    // rows of bricks
    c.strokeStyle='rgba(60,44,50,.5)';c.lineWidth=1;const rows=[4,8.5,13,17.5,22,26.5];rows.forEach((h,i)=>{const q=[];for(let j=0;j<=12;j++)q.push(on(tv-1.5+j/4,H+h,R(H+h),at(H+h)));trace(q,1);c.stroke();if(i<rows.length-1)for(let j=0;j<16;j++){const t=(j+(i%2)*.5)/16*6.2832;if(!seen(t))continue;const a=on(t,H+h,R(H+h),at(H+h)),b=on(t,H+rows[i+1],R(H+rows[i+1]),at(H+rows[i+1]));c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}});
    // some bricks are lit from inside
    for(const [t,i] of [[1.77,1],[-1.77,2],[2.55,3],[-2.55,0],[3.14,2],[1.96,4],[-1.96,4]]){const q=face(t,.17,rows[i]+.5,rows[i+1]-.5);if(q){trace(q);c.fillStyle='#ff8a2c';c.fill();c.fillStyle='#ffe07a';trace(q.map(v=>({x:v.x*.6+(q[3].x+q[11].x)*.2,y:v.y*.6+(q[3].y+q[11].y)*.2})));c.fill();}}
    // the lip of the crater, and the embers in it
    band(H+27.6,R(H+27.6)+.3,3.4,C.brass,at(H+27.6));band(H+3.4,R(H+3.4)+.2,3,C.brass,at(H+3.4));
    const T=pt(at(H+34),0,H+34),r=14.4*Z*sq;c.fillStyle=C.brick[2];c.beginPath();c.ellipse(T.x,T.y,r,r*.5,0,0,7);c.fill();edge(1.6);c.fillStyle='#7a1c0c';c.beginPath();c.ellipse(T.x,T.y+.6,r*.76,r*.37,0,0,7);c.fill();edge(1.3);c.fillStyle='#ff7a1c';c.beginPath();c.ellipse(T.x,T.y+2,r*.68,r*.29,0,0,7);c.fill();c.fillStyle='#ffd65a';c.beginPath();c.ellipse(T.x-1,T.y+2.4,r*.4,r*.16,0,0,7);c.fill();glow({x:T.x,y:T.y-4},r*1.3,.55*beat);
    const up=1+raise*.8+slam*.5;flame({x:T.x-r*.36,y:T.y+2},11*up,4,1,BK_FIRE);flame({x:T.x+r*.38,y:T.y+2},10*up,3.8,4,BK_FIRE);flame({x:T.x,y:T.y+3.4},17*up,5.6,8,BK_FIRE);
    // coals heaped on the front of the lip
    for(let i=-3;i<=3;i++){const v=pt(at(H+34)+Math.cos(tv+i*.36)*11.6,Math.sin(tv+i*.36)*11.6,H+34.6);puff(v,(2.4+(i&1)*.7)*Z*.8,i%2?'#4a3a40':'#6a585e',1.3);puff({x:v.x-.8,y:v.y-.9},.9,'#ffb04a');}
    // the furnace door: a glowing mouth with a grate of fangs
    const R1=h=>h+1,m0=face(0,.72,4.6-slam*1.4,17+raise*1.4,4.4),m1=face(0,.6,6-slam*1.4,15.4+raise*1.4,3.8);if(m0&&m1){trace(m0);c.fillStyle=C.brass[1];c.fill();edge(2.2);c.strokeStyle=C.brass[2];c.lineWidth=1.1;trace(m0.slice(9,15).map(v=>({x:v.x,y:v.y+1.1})),1);c.stroke();
      const g=pt(at(H+10)+R(H+10),0,H+10),gr=c.createLinearGradient(0,g.y-9,0,g.y+9);gr.addColorStop(0,'#c82c0c');gr.addColorStop(.45,'#ff7a1c');gr.addColorStop(1,'#ffe884');trace(m1);c.fillStyle=gr;c.fill();edge(1.5);
      const mid=(m1[3].x+m1[4].x)/2,by=(m1[3].y+m1[4].y)/2;if(Math.abs(tv)<1.2)flame({x:mid,y:by-1},8,3.6,3,['#ff9a2c','#ffd24a','#fff6c4']);
      for(let i=0;i<5;i++){const t=(i-2)*.23;if(!seen(t))continue;const w=.075,A=H+15.6+raise*1.4-(i-2)*(i-2)*.8,B=H+5.6-slam*1.4,rr=h=>R(h)+.5,a0=at(H+10),top=[on(t-w,A,rr(A),a0),on(t+w,A,rr(A),a0),on(t,A-5.2,rr(A-5.2),a0)],bot=[on(t-w,B,rr(B),a0),on(t+w,B,rr(B),a0),on(t,B+4,rr(B+4),a0)];for(const q of [top,bot]){trace(q);c.fillStyle='#fff0c8';c.fill();edge(1.1);}}
      glow(g,17*Z,.34*beat+raise*.25);}
    // the eyes: two slots under heavy brows
    for(const b of [-1,1]){const q=face(b*.42,.24,19,23.4);if(!q)continue;const a0=at(H+21),P=(t,h)=>on(t,H+h,R(H+h)+.7,a0);if(!seen(b*.42))continue;const e=P(b*.42,20.8);glow(e,10,.85);trace([P(b*.14,19.6),P(b*.68,22.6),P(b*.62,19.2),P(b*.3,18.2)]);c.fillStyle='#ffdf52';c.fill();edge(1.4);puff({x:e.x,y:e.y+.3},1.5,'#fffbe0');
      trace([P(b*.06,20),P(b*.76,24),P(b*.74,26.6),P(b*.06,23)]);c.fillStyle=C.iron[1];c.fill();edge(1.5);c.strokeStyle=C.iron[2];c.lineWidth=1.1;const u0=P(b*.1,22.6),u1=P(b*.7,26);c.beginPath();c.moveTo(u0.x,u0.y);c.lineTo(u1.x,u1.y);c.stroke();}});

  // ---- arms: brick and iron, both fists come down together ----
  const mix=(A,B,D)=>A.map((v,i)=>v+(B[i]-v)*raise+(D[i]-v)*slam);
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*5:Math.sin(now*1.3+b)*.7,T=b===nr||Math.abs(sd)<.35?C.brick:C.far,sh=[at(H+22),b*20,H+21],el=mix([3+sw*.5,b*26,H+10],[4,b*25.5,H+32],[15,b*22,H+9]),fs=mix([10+sw,b*24,7],[8,b*14,H+49],[27,b*10,6.4]),fd=el.map((v,i)=>v+(fs[i]-v)*.5);
    add(dep(5+slam*10,b*21)+(fr>0?3:-3)+raise*8,()=>{tube(flow([[...sh,5],[...el,4.6],[...fd,5]],3),C.iron,1.3);
      const o=rock(sh[0],sh[1],sh[2]+1,8.6,51+b,T,1);band(sh[2]+1,8.4,2.6,C.brass,sh[0],sh[1]);puff({x:o.x,y:o.y-1},2.2,C.brass[2],1.2);
      rock(el[0],el[1],el[2],5.6,55+b,C.iron,0);rock(fd[0],fd[1],fd[2]+1,7.6,57+b,T,1);
      const w=pt(...fd.map((v,i)=>v+(fs[i]-v)*.55)),d=pt(...fs),an=Math.atan2(d.y-w.y,d.x-w.x);c.save();c.translate(w.x,w.y);c.rotate(an);c.fillStyle=C.brass[1];c.beginPath();c.ellipse(0,0,3.2,8.8,0,0,7);c.fill();edge(1.5);c.fillStyle=C.brass[2];c.beginPath();c.ellipse(-.6,-3.6,1.2,3.4,0,0,7);c.fill();c.restore();
      const f=rock(fs[0],fs[1],fs[2],9,59+b,T,0);if(raise+slam>.2)glow(f,14*Z,.5*(raise+slam));if(fr>-.3)for(let i=0;i<3;i++){const k=pt(fs[0]+6.6,fs[1]+(i-1)*4.6,fs[2]+1.4);c.beginPath();c.ellipse(k.x,k.y,2.7,3,0,0,7);c.fillStyle=C.iron[1];c.fill();edge(1.2);puff({x:k.x-.6,y:k.y-.9},1,'#ffb04a');}});}
  add(90,()=>{for(let i=0;i<10;i++){const t=(now*.36+i*.31)%1,v=pt(-10+i*2.6,Math.sin(i*2.1)*17,H+26+t*34);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff({x:v.x+Math.sin(now*2+i)*3,y:v.y},i%3?1.7-t*.8:2.2,i%3===0?'#d8cfd0':i%2?'#ffd860':'#ff7a24');}
    if(slam>.25)for(let i=0;i<11;i++){const a=i/11*6.283,q=pt(25+Math.cos(a)*(8+slam*11),Math.sin(a)*(9+slam*16),2+Math.sin(i*2.7)*3+slam*7);c.globalAlpha=B3.ga*slam*(i%2?1:.7);puff(q,i%2?2.4:5.4,i%2?'#ff8a24':'#cfc6c8',i%2?1:0);}c.globalAlpha=B3.ga;});
  done();c.restore();return H;}

/* ---- The Gate Warden ---- */
const BK_GATE={OL:'#15121e',iron:['#2f2e42','#5c5c78','#a4a6c4'],far:['#252436','#454560','#7c7e9c'],stone:['#5c5468','#928aa0','#cdc6d6'],gold:['#a8641a','#f4b63a','#fff0a0'],cape:['#6e0f1e','#b81f2e','#ea5148'],wood:['#5a3018','#94582c','#c88a4c'],steel:['#8088a0','#ccd4e6','#ffffff'],glow:'255,130,40',shade:'rgba(12,8,16,.34)'};
function drawGateWarden(p,O){const C=BK_GATE,G=bossKit(p,C,O,1.22),{c,Z,OL,fr,sd,mv,ph,idle,br,pt,dep,add,trace,edge,glow,flow,tube,raise,slam,done}=G,{lathe,on,panel,seen,band,flame,puff,tv}=bossKit2(G),nr=sd>=0?1:-1;
  const beat=.75+.25*Math.sin(now*2.4)+raise*.25,ln=slam*5-raise*2+(mv?1:0),H=17+(mv?Math.abs(Math.sin(ph))*1.3:br*.4)-slam*2.6,mix=(A,B,D)=>A.map((v,i)=>v+(B[i]-v)*raise+(D[i]-v)*slam),lit=b=>b===nr||Math.abs(sd)<.35?C.iron:C.far;
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(1,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle=C.shade;c.beginPath();c.arc(0,0,24*Z,0,7);c.fill();glow({x:0,y:0},30*Z,.2*beat);c.restore();}
  // legs: greaves with gold knees and pointed shoes
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,l=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*4:0,f=s*5.6,T=lit(b);
    add(Math.min(-.5,dep(f*.4,b*6)-9),()=>{tube([[0,b*5.6,H+2,5.2],[f*.5+1,b*6.6,H*.58+l*.6,4.6]],T,1.3);tube([[f+1,b*6.8,3+l,4],[f+5,b*6.9,2.4+l,3.4],[f+9.4,b*7,1.5+l,1.4]],T,1.3);lathe([[f*.6+.6,b*6.7,H*.56+l*.7,4.7],[f*.9,b*6.8,3+l,5.4]],T,null,2.2);
      const k=pt(f*.55+5,b*6.7,H*.6+l*.6);if(fr>-.3){puff(k,3.2*Z*.8,C.gold[1],1.4);puff({x:k.x-.8,y:k.y-.9},1.1,C.gold[2]);}});}
  // ---- the cape ----
  add(dep(-10,0)-(fr>0?6:-9),()=>{const w=i=>Math.sin(now*1.9+i*.9)*1.2,sw=mv?6:0,top=[],bot=[],n=8;for(let i=0;i<=n;i++){const k=i/n*2-1;top.push(pt(ln-6.6+Math.abs(k)*3.4,k*10.4,H+24.6));bot.push(pt(-13-sw-w(i)-(1-k*k)*4-raise*3-slam*2,k*(16.4+raise*2)+w(i+2)*.6,3.4+(i%2?0:3)+sw*.6));}
    const all=[...top,...bot.slice().reverse()];trace(all);edge(3);c.fillStyle=fr<.1?C.cape[1]:C.cape[0];c.fill();
    if(fr<.35)for(let i=1;i<n;i+=2){trace([top[i],bot[i],bot[i+1],top[Math.min(n,i+1)]]);c.fillStyle=i%4===1?C.cape[0]:C.cape[2];c.globalAlpha=B3.ga*(i%4===1?.75:.5);c.fill();}c.globalAlpha=B3.ga;
    trace(bot,1);edge.line(4.2);c.strokeStyle=C.gold[1];c.lineWidth=2.2;trace(bot,1);c.stroke();
    // the emblem on it: a gold keyhole
    if(fr<-.25){const m=pt(-12.6,0,H+7);const s=Z*Math.max(.45,-fr/1.414);c.save();c.translate(m.x,m.y);c.scale(s,Z);c.beginPath();c.arc(0,0,7,0,7);c.fillStyle=C.gold[1];c.fill();edge(1.6);c.fillStyle=C.cape[0];c.beginPath();c.arc(0,-1.8,2.4,0,7);c.fill();c.beginPath();c.moveTo(-1.2,-1);c.lineTo(1.2,-1);c.lineTo(2.2,4.4);c.lineTo(-2.2,4.4);c.closePath();c.fill();c.restore();}});

  // ---- body: hips, skirt of plates, the gate in the breast ----
  add(dep(0,0),()=>{lathe([[ln*.2,0,H+7,8],[ln*.1,0,H+2,10.4],[0,0,H-4,12]],C.iron,null,2.6);
    c.strokeStyle='rgba(16,14,30,.6)';c.lineWidth=1.3;for(let i=0;i<10;i++){const t=i/10*6.2832+.31;if(!seen(t))continue;const a=on(t,H+6.4,8.4,ln*.2),b=on(t,H-3.8,12,0);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
    band(H-3.6,12,2.2,C.gold,0);
    // a red cloth down the front with a gold hem
    {const q=panel(0,.42,H-9,H+6,h=>12.3-(h-H+4)*.3,0,0);if(q){trace(q);c.fillStyle=C.cape[1];c.fill();edge(1.6);trace(q.slice(0,8),1);c.strokeStyle=C.gold[1];c.lineWidth=2;c.stroke();}}
    const Rr=h=>{const v=h-H;return v<12?8.4+(v-6)*.62:v<18?12.1:12.1-(v-18)*.75;},A=h=>ln*(h-H)/22;
    lathe([[A(H+23),0,H+23,8.4],[A(H+18),0,H+18,12],[A(H+12),0,H+12,12.1],[A(H+6),0,H+6,8.4]],C.iron,C.iron[0],2.8);
    band(H+6.6,8.8,3,C.gold,A(H+6));{const v=on(0,H+6.4,9.4,A(H+6));if(seen(0)){puff(v,3.6*Z*.8,C.gold[1],1.5);puff(v,1.6,'#ff5a2a',.8);}}
    // the arch, the fire behind it and the bars
    const a0=A(H+14),fa=panel(0,.68,H+7.4,H+22.4,h=>Rr(h)+.2,a0,0,7),fb=panel(0,.52,H+8.6,H+20.6,h=>Rr(h)+.3,a0,0,6.4);if(fa&&fb){trace(fa);c.fillStyle=C.stone[1];c.fill();edge(1.9);c.strokeStyle=C.stone[2];c.lineWidth=1.2;trace(fa.slice(9,15).map(v=>({x:v.x,y:v.y+1})),1);c.stroke();
      const g=on(0,H+14,Rr(H+14),a0),gr=c.createLinearGradient(0,g.y-8,0,g.y+7);gr.addColorStop(0,'#c02a0c');gr.addColorStop(.5,'#ff7a1c');gr.addColorStop(1,'#ffe07a');trace(fb);c.fillStyle=gr;c.fill();edge(1.4);glow(g,13*Z,.5*beat);
      const lift=raise*4;for(let i=-1;i<=1;i++){const t=i*.26;if(!seen(t))continue;const B=H+9.6+lift,T=H+20-i*i*1.2,a=on(t,T,Rr(T)+.5,a0),b=on(t,B+1.6,Rr(B)+.5,a0),e=on(t,B-.6,Rr(B)+.5,a0);if(T-B<1)continue;for(const [w,col] of [[2.6,OL],[1.3,'#8a8aa8']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}trace([{x:b.x-1.2,y:b.y},{x:b.x+1.2,y:b.y},e]);c.fillStyle='#c4c6dc';c.fill();}
      for(const h of [11.6,14.6,17.4]){const q=[];for(let j=-4;j<=4;j++){const t=j*.118;if(seen(t))q.push(on(t,H+h+lift*.6,Rr(H+h)+.5,a0));}if(q.length>2&&h+lift*.6<18.4){trace(q,1);c.strokeStyle=OL;c.lineWidth=2.4;c.stroke();c.strokeStyle='#8a8aa8';c.lineWidth=1.1;c.stroke();}}}
    // a ring of keys at the hip
    {const k=on(1.15,H+3,11.4,0);if(seen(1.15)){c.strokeStyle=OL;c.lineWidth=2.8;c.beginPath();c.arc(k.x,k.y+2.4,3,0,7);c.stroke();c.strokeStyle=C.gold[1];c.lineWidth=1.4;c.stroke();for(const s of [-1,1]){c.save();c.translate(k.x+s*1.2,k.y+5.4);c.rotate(-s*.25+idle*.06);c.beginPath();c.rect(-.9,0,1.8,8);c.rect(.6,5,2.4,1.5);c.rect(.6,7.2,1.8,1.3);edge(1.8);c.fillStyle=C.gold[1];c.fill();c.restore();}}}});

  // ---- the helm: a great helm with a lit slit, gold wings and a plume of fire ----
  const ha=ln*1.1+1,hh=H+23+idle*.3-slam*1.4;
  add(dep(ha,0)+(fr>0?7:-3)+4,()=>{const plume=()=>{for(let i=3;i>=0;i--){const t=now*5+i,o=pt(ha-1.4-i*3.2-(mv?i:0),Math.sin(t*.6)*.6*i,hh+14.6+(1.5-Math.abs(i-1))*1.8);flame(o,9.6-i*1.5+raise*4,3.8-i*.4,i*2.3,BK_FIRE);}};
    if(fr>0)plume();
    const horn=b=>{const q=flow([[ha,b*6,hh+6.6,2.5],[ha-1,b*10.6,hh+8.6,2.2],[ha-2,b*12.6,hh+14,1.5],[ha-1,b*12,hh+19.4,.4]],4);tube(q,C.gold,1.2);},far=sd>=0?-1:1;horn(far);if(Math.abs(sd)<.35||fr<0)horn(-far);
    const Rh=h=>{const v=h-hh;return v<9?6.8:6.8-(v-9)*.5;};lathe([[ha,0,hh+15.4,1.6],[ha,0,hh+13.6,4.6],[ha,0,hh+10,6.6],[ha,0,hh+5,6.9],[ha,0,hh-.6,6.2]],C.iron,null,2.6);
    {const q=panel(0,1.12,hh+5,hh+8.2,h=>7,ha,0);if(q){trace(q);c.fillStyle='#0c0812';c.fill();edge(1.3);for(const b of [-1,1]){if(!seen(b*.42))continue;const P=(t,h)=>on(t,hh+h,7.1,ha),e=P(b*.42,6.5);glow(e,8,.95);trace([P(b*.14,6),P(b*.72,8),P(b*.72,6.2),P(b*.3,5.2)]);c.fillStyle='#ffd84a';c.fill();puff(e,1,'#fffbe0');}}}
    for(const [t,w] of [[0,.13]]){const q=panel(t,w,hh-.4,hh+13,h=>Rh(h)+.4,ha,0);if(q){trace(q);c.fillStyle=C.gold[1];c.fill();edge(1.2);}}
    c.fillStyle='#120e1c';for(const b of [-1,1])for(const [t,h] of [[.4,3.2],[.68,3.2],[.4,1.4],[.68,1.4]])if(seen(b*t)){const v=on(b*t,hh+h,6.9,ha);c.beginPath();c.arc(v.x,v.y,.8,0,7);c.fill();}
    band(hh+9.6,6.8,1.8,C.gold,ha);if(Math.abs(sd)>=.35&&fr>=0)horn(-far);if(fr<=0)plume();});

  // ---- shoulders: a turret on each, with a lit window and battlements ----
  const turret=b=>{const a=ln*.8,B=b*15.4,h=H+17.6+raise*2.4-slam*1.5,T=b===nr||Math.abs(sd)<.35?C.stone:['#4a4456','#756e84','#a8a0b4'],R=7;lathe([[a,B,h+9.6,7.4],[a,B,h+7.4,7.4],[a,B,h+6.6,6.2],[a,B,h,6.4],[a,B,h-3.4,3.6]],T,T[0],2.6);
    const mer=front=>{for(let i=0;i<7;i++){const t=(i+.5)/7*6.2832,d=Math.cos(t)*fr+Math.sin(t)*sd;if((d>=0)!==front)continue;const q=[on(t-.24,h+9.4,R+.3,a,B),on(t+.24,h+9.4,R+.3,a,B),on(t+.24,h+13,R+.3,a,B),on(t-.24,h+13,R+.3,a,B)];trace(q);c.fillStyle=front?T[1]:T[0];c.fill();edge(1.4);if(front){c.strokeStyle=T[2];c.lineWidth=1;c.beginPath();c.moveTo(q[2].x,q[2].y+.7);c.lineTo(q[3].x,q[3].y+.7);c.stroke();}}};
    mer(false);const f=pt(a,B,h+9.6);glow({x:f.x,y:f.y-3},9,.7*beat);flame(f,8+raise*4,3,b*5,BK_FIRE);mer(true);
    c.strokeStyle='rgba(40,34,54,.5)';c.lineWidth=1;for(const k of [2.4,4.8]){const q=[];for(let j=0;j<=8;j++)q.push(on(tv-1.4+j*.35,h+k,6.4,a,B));trace(q,1);c.stroke();}
    const w=panel(tv>1.2||tv<-1.2?tv:tv*.6,.3,h+1,h+5.6,()=>6.6,a,B,1.6);if(w){trace(w);c.fillStyle='#ffc04a';c.fill();edge(1.4);}};
  // ---- the axe: beside it at rest, then over its head, then into the ground in front ----
  const ax=mix([1,21.5,3],[2,10,H+22],[9,8,H+4]),at=mix([1,22.5,53],[-13,8,H+58],[37,4,9]),bd=mix([.34,.94,.08],[.75,0,.66],[.32,0,-.95]),L=at.map((v,i)=>v-ax[i]),ll=Math.hypot(...L)||1,U=L.map(v=>v/ll),sp=(s,q)=>pt(at[0]+U[0]*s+bd[0]*q,at[1]+U[1]*s+bd[1]*q,at[2]+U[2]*s+bd[2]*q),grip=k=>ax.map((v,i)=>v+L[i]*k);
  add(dep((ax[0]+at[0])/2,(ax[1]+at[1])/2)+3+raise*14+slam*10,()=>{const a=pt(...ax),z=sp(5,0);for(const [w,col] of [[5.6/G.thin*.8,OL],[3.4,C.wood[1]],[1.1,C.wood[2]]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}puff(a,2.6,C.gold[1],1.4);
    // the back spike, the crescent, its bright edge
    const S=[sp(-2.4,-1),sp(0,-9),sp(2.4,-1)];trace(S);c.fillStyle=C.steel[0];c.fill();edge(1.6);
    const P=[sp(-3.6,1),sp(-10,8.5),sp(-13,12),sp(-8.6,16.4),sp(0,18.4),sp(8.6,16.4),sp(13,12),sp(10,8.5),sp(3.6,1)];const curve=()=>{c.beginPath();c.moveTo(P[0].x,P[0].y);c.quadraticCurveTo(P[1].x,P[1].y,P[2].x,P[2].y);c.quadraticCurveTo(P[3].x,P[3].y,P[4].x,P[4].y);c.quadraticCurveTo(P[5].x,P[5].y,P[6].x,P[6].y);c.quadraticCurveTo(P[7].x,P[7].y,P[8].x,P[8].y);c.closePath();};
    curve();edge(2.8);c.fillStyle=C.steel[0];c.fill();const Q=[sp(-13,12),sp(-8.6,16.4),sp(0,18.4),sp(8.6,16.4),sp(13,12),sp(7,12.6),sp(0,14),sp(-7,12.6)];c.beginPath();c.moveTo(Q[0].x,Q[0].y);c.quadraticCurveTo(Q[1].x,Q[1].y,Q[2].x,Q[2].y);c.quadraticCurveTo(Q[3].x,Q[3].y,Q[4].x,Q[4].y);c.quadraticCurveTo(Q[5].x,Q[5].y,Q[6].x,Q[6].y);c.quadraticCurveTo(Q[7].x,Q[7].y,Q[0].x,Q[0].y);c.closePath();c.fillStyle=C.steel[2];c.fill();
    const k=sp(0,8);glow(k,9,.6*beat+slam*.4);trace([sp(-3,8),sp(0,11),sp(3,8),sp(0,5)]);c.fillStyle='#ff8a2c';c.fill();edge(1.2);trace([sp(-1.4,8),sp(0,9.6),sp(1.4,8),sp(0,6.4)]);c.fillStyle='#fff0a0';c.fill();
    const b0=sp(-3,0),b1=sp(3,0);for(const [w,col] of [[6.4,OL],[4.4,C.gold[1]],[1.3,C.gold[2]]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(b0.x,b0.y);c.lineTo(b1.x,b1.y);c.stroke();}});
  const arm=(b,h1,h2)=>{const sh=[ln*.8,b*14.6,H+17+raise*2],el=h1,T=lit(b);tube(flow([[...sh,4.4],[...el,4]],3),T,1.3);tube([[...el,4.4],[...h2,3.8]],T,1.3);const e=pt(...el);puff(e,2.9*Z*.8,C.gold[1],1.4);const v=pt(...h2);puff(v,4.2*Z*.9,T[1],1.7);puff({x:v.x-1.2,y:v.y-1.4},1.7,T[2]);};
  {const gr=grip(.46-raise*.2-slam*.16),el=mix([-1.5,21,H+8],[2,17,H+31],[12,15,H+11]);add(dep(5,17)+(fr>0?4:-1)+raise*15+slam*11,()=>arm(1,el,gr));add(dep(ln*.8,15.4)+(fr>0?5:-2)+3,()=>turret(1));}
  // ---- the shield: an oak door bound in iron, with a keyhole ----
  {const sw=mv?Math.sin(ph)*2:idle*.4,o=mix([13+sw,-15.5,H+3],[8,-20,H+8],[8,-19,H+2]),hd=[o[0]-2.4,o[1],o[2]],el=mix([4,-20,H+8],[2,-21.5,H+12],[1,-20.5,H+9]),yaw=.16;const q=(b,h,d)=>pt(o[0]+(d||0)+b*yaw,o[1]+b,o[2]+h),W=9.6,shape=d=>[[-W,-13],[0,-16.5],[W,-13],[W,7],[W*.72,12.4],[0,15],[-W*.72,12.4],[-W,7]].map(v=>q(v[0],v[1],d));
    add(dep(4,-18)+(fr>0?2:-6),()=>arm(-1,el,hd));add(dep(ln*.8,-15.4)+(fr>0?3:-2)+3,()=>turret(-1));
    add(dep(o[0]+3,o[1])+(fr>0?8:-10),()=>{const A=shape(0),B=shape(2.6);trace(A);edge(3);c.fillStyle=C.iron[0];c.fill();for(let i=0;i<8;i++){trace([A[i],A[(i+1)%8],B[(i+1)%8],B[i]]);c.fillStyle=C.gold[0];c.fill();}const F=fr>=0?B:A;trace(F);edge(2.6);c.fillStyle=fr>=0?C.gold[1]:C.wood[0];c.fill();if(fr<0){trace([q(-3,2),q(3,2),q(3,-1),q(-3,-1)]);c.fillStyle=C.iron[1];c.fill();edge(1.2);return;}
      const s=(b,h)=>q(b*.83,h*.87-.1,2.7),D=[[-W,-13],[0,-16.5],[W,-13],[W,7],[W*.72,12.4],[0,15],[-W*.72,12.4],[-W,7]].map(v=>s(...v));trace(D);c.fillStyle=C.wood[1];c.fill();edge(1.3);
      c.strokeStyle=C.wood[0];c.lineWidth=1.3;for(const b of [-4.8,0,4.8]){const u=s(b,-15),v=s(b,13);c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke();}c.strokeStyle=C.wood[2];c.lineWidth=1;for(const b of [-7.4,-2.6,2.4,7]){const u=s(b,2),v=s(b,9);c.beginPath();c.moveTo(u.x,u.y);c.lineTo(v.x,v.y);c.stroke();}
      for(const h of [6,-8.6]){trace([s(-W,h-1.7),s(W,h-1.7),s(W,h+1.7),s(-W,h+1.7)]);c.fillStyle=C.iron[1];c.fill();edge(1.2);for(const b of [-7,0,7])puff(s(b,h),1.2,C.iron[2],.7);}
      const e=(r,dy)=>{const l=[];for(let i=0;i<12;i++){const t=i/12*6.2832;l.push(s(Math.cos(t)*r,Math.sin(t)*r+(dy||0)));}trace(l);};e(4.9,-1);c.fillStyle=C.gold[1];c.fill();edge(1.5);glow(s(0,-1),9,.6*beat);e(1.7,.2);c.fillStyle='#ff7a1c';c.fill();trace([s(-.9,0),s(.9,0),s(1.7,-4),s(-1.7,-4)]);c.fill();e(.8,.4);c.fillStyle='#fff0a0';c.fill();});}
  add(95,()=>{for(let i=0;i<8;i++){const t=(now*.42+i*.31)%1,v=pt(-8+i*2.6,Math.sin(i*2.1)*18,H+8+t*42);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff({x:v.x+Math.sin(now*2+i)*2.4,y:v.y},1.8-t,i%2?'#ffd860':'#ff7a24');}
    if(slam>.25)for(let i=0;i<9;i++){const a=i/9*6.283,q=pt(40+Math.cos(a)*(5+slam*9),4+Math.sin(a)*(5+slam*12),1+Math.sin(i*2.7)*3+slam*8);c.globalAlpha=B3.ga*slam;puff(q,i%2?2.8:2.1,i%2?C.stone[1]:'#ff8a24',1);}c.globalAlpha=B3.ga;});
  done();c.restore();return H;}

/* ---- Voltaris ---- */
const BK_SKY={sky:1,OL:'#2a140a',blue:['#7a3e1c','#b8662c','#eaa45c'],far:['#552a14','#8a4a22','#c07c42'],white:['#d8c4a8','#fffaf0','#ffffff'],gold:['#b87a14','#ffcf3a','#fff4b0'],glow:'255,214,120',shade:'rgba(30,16,6,.3)',brow:'#6a3214',ruff:'#f4e4cc',vein:'rgba(180,140,100,.6)',back:['#d88a42','#b8662c'],
  wing:[['#5e2c14','#a4561f','#ffe2a0','rgba(255,220,170,.55)'],['#fff','#e08c34','#fff','rgba(255,240,210,.6)'],['#fff','#ffdc94','#fff','rgba(190,120,50,.6)']],wing2:[['#46200e','#80421a','#e8c484','rgba(240,200,150,.45)'],['#fff','#b86e28','#fff','rgba(250,225,190,.45)'],['#fff','#dcb470','#fff','rgba(160,100,40,.6)']],tail:['#ffffff','#fff6e6','#ffffff','#e2502c','rgba(180,140,100,.6)']};
const BK_ROC={OL:'#0d1440',back:['#86bdff','#5b98ec'],ruff:'#dbe7fb',vein:'rgba(130,158,220,.6)',tail:['#1f3f96','#5a9af0','#3a78dc','#ffd84a','rgba(200,232,255,.6)'],
  wing:[['#1f3f96','#3a78dc','#ffd84a','rgba(200,232,255,.65)'],['#fff','#7fbaff','#fff','rgba(255,255,255,.6)'],['#fff','#eef5ff','#fff','rgba(130,160,220,.6)']],wing2:[['#182f70','#2c5cb0','#e6b83a','rgba(170,205,240,.5)'],['#fff','#5c94dc','#fff','rgba(230,240,255,.45)'],['#fff','#c4d6f4','#fff','rgba(110,140,200,.6)']],blue:['#2348a4','#3f7ce0','#93c8ff'],far:['#1b357c','#2f5eb4','#6fa4e4'],white:['#9db6e4','#f1f6ff','#ffffff'],gold:['#b87a14','#ffcf3a','#fff4b0'],cloud:['#4a4c86','#7c82bc','#c0c8ec'],glow:'120,205,255',shade:'rgba(10,14,40,.3)'};
function drawTempestRoc(p,C,O){const sky=C.sky,G=bossKit(p,C,O,sky?1.06:1.17),{c,Z,OL,fr,sd,mv,ph,idle,pt,dep,add,trace,edge,glow,flow,tube,spike,raise,slam,done}=G,{puff}=bossKit2(G);
  const beatT=now*(mv?5.4:3),flap=Math.sin(beatT),F=15-flap*1.5+raise*3-slam*2,ln=(mv?2:0)+slam*6-raise*2,pit=(mv?.16:0)+slam*.4-raise*.18,cp=Math.cos(pit),sp=Math.sin(pit),charge=Math.max(raise,slam);
  // the whole bird leans round its belly: B turns a place on the body into the world
  const B=(a,b,h)=>[ln+a*cp+(h-14)*sp,b,F+14-a*sp+(h-14)*cp],BP=(a,b,h)=>pt(...B(a,b,h)),T=(l,cols,w)=>tube(flow(l.map(v=>[...B(v[0],v[1],v[2]),v[3]]),4),cols,w);
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle=C.shade;c.beginPath();c.arc(0,0,20*Z,0,7);c.fill();glow({x:0,y:0},32*Z,.26+charge*.3);c.restore();}
  // storm clouds circle under it, with a spark inside now and then
  if(sky)for(let i=0;i<4;i++){const a=now*1.5+i*1.571,r=19+(i%2)*5,h=4+i*3;add(dep(Math.cos(a)*r,Math.sin(a)*r)-3,()=>{const l=[];for(let j=0;j<9;j++){const t=a-j*.16;l.push(pt(Math.cos(t)*r*(1-j*.012),Math.sin(t)*r*(1-j*.012),h+Math.sin(t*2)*1.4));}for(const [w,col] of [[2.6,'rgba(255,255,255,.28)'],[1.1,'rgba(255,255,255,.85)']]){c.strokeStyle=col;c.lineWidth=w;trace(l,1);c.stroke();}});}
  else for(let i=0;i<8;i++){const a=now*.7+i/8*6.2832,r=17+(i%2)*4,A=Math.cos(a)*r,Bb=Math.sin(a)*r,s=(i%3?3.6:4.8)*Z*.9;add(dep(A,Bb)-3,()=>{const o=pt(A,Bb,4+Math.sin(now*1.6+i)*1.4),L=[[-s*.9,.6,s*.62],[s*.9,.6,s*.66],[0,-s*.35,s]];c.fillStyle=OL;c.beginPath();for(const [x,y,q] of L){c.moveTo(o.x+x+q+1.3,o.y+y);c.arc(o.x+x,o.y+y,q+1.3,0,7);}c.fill();const lit=Math.sin(now*3+i*2.4)>.82-charge*.7;c.fillStyle=lit?'#fff2a8':C.cloud[1];c.beginPath();for(const [x,y,q] of L){c.moveTo(o.x+x+q,o.y+y);c.arc(o.x+x,o.y+y,q,0,7);}c.fill();c.fillStyle=lit?'#ffffff':C.cloud[2];c.beginPath();c.arc(o.x-s*.2,o.y-s*.6,s*.46,0,7);c.fill();if(lit)glow(o,s*2.6,.5);});}

  // a feather from a to e: dark at the root, blue, then yellow at the tip
  const quill=(a,e,w,cols,flat,ow)=>{const dx=e.x-a.x,dy=e.y-a.y,l=Math.hypot(dx,dy)||1,W=Math.max(1.4,Math.min(w*Z,l*.3)),nx=-dy/l*W,ny=dx/l*W;c.beginPath();c.moveTo(a.x-nx*.4,a.y-ny*.4);c.quadraticCurveTo(a.x+dx*.6-nx*1.2,a.y+dy*.6-ny*1.2,e.x,e.y);c.quadraticCurveTo(a.x+dx*.68+nx*1.2,a.y+dy*.68+ny*1.2,a.x+nx*.4,a.y+ny*.4);c.closePath();
    if(flat)c.fillStyle=cols[1];else{const g=c.createLinearGradient(a.x,a.y,e.x,e.y);g.addColorStop(0,cols[0]);g.addColorStop(.5,cols[1]);g.addColorStop(.74,cols[1]);g.addColorStop(.8,cols[2]);g.addColorStop(1,cols[2]);c.fillStyle=g;}c.fill();edge(ow||1.35);c.strokeStyle=cols[3];c.lineWidth=.9;c.beginPath();c.moveTo(a.x+dx*.18,a.y+dy*.18);c.lineTo(a.x+dx*.86,a.y+dy*.86);c.stroke();};
  const tips={};
  const wing=b=>{const near=b*sd>=0||Math.abs(sd)<.35,lift=.4+flap*.28+raise*.24-slam*.5,bk=.2+slam*-.5+raise*.2,at=(l,h)=>{const cr=Math.cos(lift),sr=Math.sin(lift);return [ln+3-l*bk,b*(6+l*cr-h*sr),F+21+l*sr+h*cr];},arm=[at(0,0),at(13,6.4),at(24,4.6)],along=t=>{const i=t<.5?0:1,k=(t-i*.5)*2;return arm[i].map((v,j)=>v+(arm[i+1][j]-v)*k);};
    const one=(t,L,w,an,cols,flat)=>{const r=along(t),e=[r[0]-L*.24,r[1]+b*Math.cos(an)*L,r[2]+Math.sin(an)*L];quill(pt(...r),pt(...e),w,cols,flat);return e;};
    const [P1,P2,P3]=near?C.wing:C.wing2;
    const a0=-1.72+flap*.12,a1=.24-flap*.1;for(let i=0;i<9;i++){const t=i/8,e=one(.08+t*.92,31*(.56+.46*Math.sin(.3+t*1.35)),3.5,lift+a0+(a1-a0)*t,P1);if(i===8)tips[b]=e;}
    for(let i=0;i<8;i++){const t=i/7;one(.06+t*.9,31*(.31+.17*t),3,lift+a0+.14+(a1-a0)*t,P2,1);}
    for(let i=0;i<7;i++){const t=i/6;one(.04+t*.9,31*(.15+.09*t),2.5,lift+a0+.24+(a1-a0)*t,P3,1);}
    tube(flow([[...arm[0],3.6],[...arm[1],3.1],[...arm[2],1.8]],4),near?C.blue:C.far,1.2);};
  for(const b of [-1,1])add(dep(-2,b*14)*.9+(fr<0?4:-2.4),()=>wing(b));
  // ---- tail: a fan with lightning-yellow ends ----
  add(dep(-20,0)+(fr<0?2:0),()=>{const L=[];for(let i=0;i<7;i++){const s=i-3;L.push([s,BP(-12,s*1.1,14),BP(-33+Math.abs(s)*2.4,s*6.2+Math.sin(now*2+i)*.5,7+flap*1.6+Math.abs(s)*.8)]);}L.sort((A,Q)=>Math.abs(Q[0])-Math.abs(A[0]));for(const [s,a,e] of L)quill(a,e,3.6,[C.tail[0],C.tail[s%2?1:2],C.tail[3],C.tail[4]]);});
  // ---- legs: feathered trousers and gold talons ----
  for(const b of [-1,1])add(dep(2,b*5)-(fr>0?1:4),()=>{const st=mv?Math.sin(ph+(b>0?0:3.14))*1.4:0,gr=slam*7;T([[0,b*4.6,10,4.8],[1+st,b*5,5.4,3.2]],C.blue,1.3);T([[1+st,b*5,4.4,1.7],[2.4+st+gr*.6,b*5.2,-1.6,1.6]],C.gold,1.1);for(const s of [-1,0,1]){const o=B(2.6+st+gr*.6,b*5.2,-2),q=B(7.4+st+gr,b*5.2+s*3.4,-3.4),z=B(8.6+st+gr*1.2,b*5.2+s*4,-7);tube([[...o,1.6],[...q,1.4]],C.gold,1);spike([q[0],q[1]-.9,q[2]],[q[0],q[1]+.9,q[2]],z,[OL,'#3a3f6a','#aab4e4'],.9);}});
  // ---- body and breast ----
  add(dep(0,0),()=>{T([[-13,0,13,3.6],[-6,0,13.4,8],[2,0,16,10],[7,0,21,8.4]],C.blue,1.5);
    if(fr<=-.35){for(let r=3;r>=0;r--)for(let i=-2;i<=2;i++){const v=i+(r%2?.5:0);if(Math.abs(v)>2)continue;const a=BP(5-r*4.6,v*3.1,27-r*2.4-Math.abs(v)*.8),e=BP(-1.6-r*4.8,v*3.3,24.4-r*2.7-Math.abs(v));quill(a,e,3,['#fff',C.back[r%2],'#fff','rgba(255,244,225,.6)'],1);}}});
  // ---- neck, head, beak, crest ----
  const nod=idle*.5+slam*-2,hd=[13,0,31+nod],hp=(a,b,h)=>[hd[0]+a,b,hd[2]+h];
  add(dep(14,0)+(fr>0?12:-8),()=>{
    const crest=()=>{if(sky){for(const b of [-2,2,-1,1,0]){const w=Math.sin(now*2.4+b)*.8,l=15-Math.abs(b)*2.4+raise*2;quill(BP(...hp(1.4,b*2,5)),BP(...hp(-l,b*3.6+w*.5,9-Math.abs(b)*3.4+w+raise*4)),3.4,['#ffffff','#fff6e6','#e2502c','rgba(190,150,110,.7)'],0,1.8);}return;}// bolts of lightning for a crest
      for(const [b,l,up] of [[-3.8,13,3.4],[3.8,13,3.4],[0,18,10]]){const w=Math.sin(now*4+b)*.7,q=[hp(1.5,b*.7-2,5.4),hp(-l*.42,b*1.2-1.4,up*.62+7),hp(-l*.34,b*1.2,up*.5+3.6),hp(-l,b*1.8,up+5+w),hp(-l*.5,b*1.3+1.4,up*.28+.6),hp(-l*.52,b*1.2+.4,up*.44+3.6),hp(-1,b*.7+2,2)].map(v=>BP(...v));trace(q);edge(2);c.fillStyle=C.gold[1];c.fill();trace([q[0],q[1],q[2],{x:(q[0].x+q[6].x)/2,y:(q[0].y+q[6].y)/2}]);c.fillStyle=C.gold[2];c.fill();}
      glow(BP(...hp(-6,0,10)),13,.35+charge*.5);};
    if(fr>0)crest();
    T([[7,0,20,7.6],[10.4,0,26,5.4],[12.4,0,30+nod*.7,5.2]],C.white,1.4);
    // the ruff: white feathers in rows over the neck and the breast
    if(fr>-.35)for(let r=0;r<4;r++){const h=13.8+r*4.2,R=r<2?7.4+r*.7:8.4-(r-1)*1.3,A0=6+r*1.4;for(let i=-3;i<=3;i++){const t=(i+(r%2?.5:0))*.5,ca=Math.cos(t),sa=Math.sin(t);if(ca*fr+sa*sd<-.1)continue;quill(BP(A0+ca*R,sa*R,h+3.4),BP(A0+ca*(R+1.3)-.6,sa*(R+1.1),h-4.4),3.9,['#fff',r%2?C.ruff:'#ffffff','#fff',C.vein],1,.75);}}T([[...hp(-1.2,0,.6),6.8],[...hp(1.6,0,.4),6.6]],C.white,1.5);
    // a blue cap over the crown
    if(!sky){const l=[];for(let i=0;i<=10;i++){const t=i/10*Math.PI,v=BP(...hp(1.4,Math.cos(t)*6.4,2.4+Math.sin(t)*5));l.push(v);}for(let i=0;i<=6;i++){const t=i/6*Math.PI,v=BP(...hp(-6.6,-Math.cos(t)*4.6,2+Math.sin(t)*3));l.push(v);}if(fr>-.2){trace(l.slice(0,11));c.fillStyle=C.blue[1];c.fill();edge(1.2);c.strokeStyle=C.blue[2];c.lineWidth=1.6;trace(l.slice(6,10).map(v=>({x:v.x,y:v.y+1.6})),1);c.stroke();}else{const o=BP(...hp(-1,0,1.6));c.beginPath();c.ellipse(o.x,o.y-1,6.4*Z,5.6*Z,0,0,7);c.fillStyle=C.blue[1];c.fill();c.fillStyle=C.blue[2];c.beginPath();c.ellipse(o.x-2.4,o.y-4,2.6*Z,1.6*Z,-.4,0,7);c.fill();}}
    // a gold collar with a turquoise
    if(sky&&fr>-.35){const q=[],at=t=>BP(8.6+Math.cos(t)*8.6,Math.sin(t)*8.6,21.4-Math.cos(t)*3.4),tv=Math.atan2(sd,fr);for(let i=0;i<=12;i++){const t=tv-1.3+i/12*2.6;if(Math.abs(t)<1.9)q.push(at(t));}if(q.length>2){trace(q,1);edge.line(5.4);trace(q,1);c.strokeStyle=C.gold[1];c.lineWidth=3.4;c.stroke();c.strokeStyle=C.gold[2];c.lineWidth=1;c.stroke();for(const t of [-.8,.8])if(Math.abs(t-tv)<1.3)puff(at(t),1.6*Z,'#e2502c',1.3);if(Math.abs(tv)<1.4){const v=at(0);puff({x:v.x,y:v.y+2},3.3*Z,C.gold[1],2);puff({x:v.x,y:v.y+2},2.3*Z,'#22c4b4');puff({x:v.x-1,y:v.y+1},.9*Z,'#d8fff8');}}}
    if(fr<=0)crest();
    const gape=raise*3.4+slam*2;if(fr>-.5){T([[...hp(6,0,-3-gape*.5),2.4],[...hp(10,0,-4.4-gape),.8]],C.gold,1.1);if(gape>.6){const o=BP(...hp(8,0,-2.4-gape*.4));puff(o,2.2,'#c8342c');glow(o,7,.7*charge);}
      T([[...hp(5.6,0,-.8),3.7],[...hp(9.6,0,-.8),2.9],[...hp(12.8,0,-2.8),1.7],[...hp(13.2,0,-6),.4]],C.gold,1.3);for(const b of [-1.4,1.4]){const n=BP(...hp(8.6,b,.8));c.fillStyle=OL;c.beginPath();c.ellipse(n.x,n.y,.8,.6,0,0,7);c.fill();}}
    for(const b of [-1,1]){if(dep(4,b*5.4)<-1)continue;const P=(a,bb,h)=>BP(...hp(a,b*bb,h)),e=P(5,4.8,1.4);
      trace([P(7.2,2.2,1),P(2.4,6.8,4),P(2.8,6.6,-.6),P(5.8,4.2,-2)]);c.fillStyle='#ffe65a';c.fill();edge(1.3);puff({x:e.x,y:e.y+.6},1.7,'#d2541a');puff({x:e.x,y:e.y+.6},1.1,'#12183c');puff({x:e.x-.6,y:e.y},.65,'#fff');
      trace([P(8,1.6,2.2),P(1.2,7.4,6.2),P(.4,7.2,7.8),P(7.2,1.6,4)]);c.fillStyle=C.brow||C.blue[0];c.fill();edge(1.3);
      // a yellow bolt on the cheek
      if(!sky)trace([P(3,6.2,-.8),P(.4,6.8,-2),P(1.6,6.6,-2.6),P(-1.6,6.6,-5),P(.6,6.7,-3.4),P(-.2,6.8,-2.6)]);if(!sky){c.fillStyle=C.gold[1];c.fill();}}});
  // ---- lightning: a little along the wings, a great arc over its back as it strikes ----
  if(sky)add(95,()=>{// feathers on the wind, and cuts of air as it dives
    for(let i=0;i<5;i++){const t=(now*.22+i*.21)%1,a=i*2.4+t*4,v=pt(Math.cos(a)*33,Math.sin(a)*33,46-t*42);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);quill({x:v.x-4*Math.cos(t*7+i),y:v.y-3*Math.sin(t*7+i)},{x:v.x+5*Math.cos(t*7+i),y:v.y+4*Math.sin(t*7+i)},1.7,['#fff',i%2?C.back[1]:'#fff6e6','#fff',C.vein],1,1);}c.globalAlpha=B3.ga;
    if(slam>.1)for(const b of [-1,0,1]){const l=[];for(let j=0;j<=8;j++){const t=-1+j/4;l.push(pt(ln+18+slam*8-t*t*7,b*9+t*5,F+12-t*9-slam*4));}c.globalAlpha=B3.ga*slam;for(const [w,col] of [[5,'rgba(255,214,130,.55)'],[2,'#ffffff']]){c.strokeStyle=col;c.lineWidth=w;trace(l,1);c.stroke();}c.globalAlpha=B3.ga;}});
  else add(95,()=>{for(const b of [-1,1]){if(!tips[b])continue;const e=pt(...tips[b]);glow(e,7+charge*10,.35+charge*.6);if(Math.sin(now*9+b*2)>.55-charge*.8){const a=pt(ln+3,b*12,F+27);b3Bolt(c,a,e,'rgba(255,240,150,.95)',1,6);}}
    if(charge>.3){const a=pt(...tips[-1]),z=pt(...tips[1]),m=pt(ln+4,0,F+50);b3Bolt(c,a,m,'rgba(190,232,255,.95)',1.3,8);b3Bolt(c,m,z,'rgba(190,232,255,.95)',1.3,8);glow(m,20*charge,.9*charge);puff(m,4*charge,'#fffbe0');}
    for(let i=0;i<8;i++){const t=(now*.5+i*.31)%1,v=pt(-10+i*3,Math.sin(i*2.1)*20,8+t*44),s=1.5*Math.sin(t*3.14);trace([{x:v.x,y:v.y-s*2},{x:v.x+s*.7,y:v.y},{x:v.x,y:v.y+s*2},{x:v.x-s*.7,y:v.y}]);c.fillStyle=i%2?'#fff2a0':'#bfe6ff';c.fill();}});
  done();c.restore();return F;}
BOSS3D.ashcolossus.own=drawAshColossus;BOSS3D.gatewarden.own=drawGateWarden;BOSS3D.voltaris.own=(p,o)=>drawTempestRoc(p,BK_ROC,o);BOSS3D.skyclaw.own=(p,o)=>drawTempestRoc(p,BK_SKY,o);
Object.assign(B3_TOP,{ashcolossus:84,gatewarden:84,voltaris:80,skyclaw:80});Object.assign(BK_LIT,{ashcolossus:180,gatewarden:150,voltaris:170});
