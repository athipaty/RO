"use strict";
/* ================= The Pale Regent, The Hollow King, The Barrow Queen, Kraken Matron and Tide Leviathan drawn anew =================
   Fourth set (owner request), with the tools of js/wyrmart.js (bossKit) and js/bossart3.js (bossKit2).
     The Pale Regent   white and gold, a porcelain mask, a tall crown of ice, a moon on his staff
     The Hollow King   nobody under the hood but two violet flames; a cracked gold crown, black plate, a torn cape
     The Barrow Queen  a ghost in a grey gown that turns to green mist, long dark hair, a black crown, a lantern of souls
     Kraken Matron     a great violet octopus with pearls and a coral crown; the front arms rise and lash
     Tide Leviathan    a sea serpent, teal over cream, coral fins and horns, its coils breaking the water
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */
// tools for figures in long robes; G is a bossKit, K its bossKit2
function bossKit3(G,K){const {c,Z,OL,fr,sd,pt,trace,edge}=G,{on,panel,seen,band,puff}=K;
  // a gown: rings [a,h,r] from the waist down, a colour ramp, the dark inside, a trim for the hem
  const gown=(l,stops,under,trim,o)=>{const N=18,S1=l.map(([a,h,r],i)=>{const t=i/(l.length-1),q=[];for(let j=0;j<N;j++){const an=j/N*6.2832,fold=i>1?(j%2?.93:1.05):1,w=t*t*Math.sin(now*2.2+j*1.1)*.8;q.push(pt(a+Math.cos(an)*r*fold+w,Math.sin(an)*r*fold,h+(i===l.length-1?(j%2?o.jag:-o.jag*.8)+w:0)));}return q;}),fc=[],m=l.length-1;
    for(let i=0;i<m;i++)for(let j=0;j<N;j++){const k=(j+1)%N,a=(j+.5)/N*6.2832;fc.push({q:[S1[i][j],S1[i][k],S1[i+1][k],S1[i+1][j]],f:Math.cos(a)*fr+Math.sin(a)*sd,i,j});}
    const path=L=>{c.beginPath();for(const f of L){c.moveTo(f.q[0].x,f.q[0].y);for(let i=1;i<4;i++)c.lineTo(f.q[i].x,f.q[i].y);c.closePath();}};
    if(!o.soft){path(fc);edge(3);}const t0=pt(l[0][0],0,l[0][1]).y,t1=pt(l[m][0],0,l[m][1]).y+l[m][2]*Z*.45,g=c.createLinearGradient(0,t0,0,t1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));
    if(under){path(fc.filter(f=>f.f<0&&f.i===m-1));c.fillStyle=under;c.fill();}const vis=fc.filter(f=>f.f>=-.08);path(vis);c.fillStyle=g;c.fill();c.strokeStyle=g;c.lineWidth=.6;c.stroke();
    for(const f of vis){const a=(f.j+.5)/N*6.2832,sx=(Math.cos(a)*(G.cs-G.sn)-Math.sin(a)*(G.cs+G.sn))/1.4142,k=(f.j%2?.09:0)+Math.max(0,sx)*.24;if(k<.03)continue;trace(f.q);c.fillStyle=`rgba(${o.dark},${k.toFixed(2)})`;c.fill();}
    if(trim){const hem=S1[m].map((v,j)=>({v,f:Math.cos(j/N*6.2832)*fr+Math.sin(j/N*6.2832)*sd})).filter(q=>q.f>-.1).sort((A,B)=>A.v.x-B.v.x).map(q=>q.v);trace(hem,1);edge.line(3.8);trace(hem,1);c.strokeStyle=trim[1];c.lineWidth=2;c.stroke();trace(hem.map(v=>({x:v.x,y:v.y-.8})),1);c.strokeStyle=trim[2];c.lineWidth=.7;c.stroke();}};
  // a crown: a band and n points, lo and hi their heights; the far points first, then inside(), then the near ones
  const crown=(a,b,h,R,n,lo,hi,T,gem,inside,miss)=>{const pts=front=>{for(let i=0;i<n;i++){if(i===miss)continue;const t=(i+.5)/n*6.2832+(n%2?.0:Math.PI/n),d=Math.cos(t)*fr+Math.sin(t)*sd;if((d>=0)!==front)continue;const w=Math.PI/n*.92,L=i%2?lo:hi,q=[on(t-w,h+2.6,R*1.05,a,b),on(t,h+2.6+L,R*1.22,a,b),on(t+w,h+2.6,R*1.05,a,b)];trace(q);c.fillStyle=front?T[1]:T[0];c.fill();edge(1.3);if(front){trace([q[0],q[1],{x:(q[0].x*2+q[2].x)/3,y:(q[0].y*2+q[2].y)/3}]);c.fillStyle=T[2];c.fill();}if(gem)puff(q[1],1.2,gem,.8);}};
    pts(false);if(inside)inside(pt(a,b,h+3));band(h+1.4,R,3.6,T,a,b);pts(true);if(gem&&seen(0)){const g=on(0,h+1.4,R+.3,a,b);c.beginPath();c.ellipse(g.x,g.y,2.1,1.9,0,0,7);c.fillStyle=gem;c.fill();edge(1);puff({x:g.x-.6,y:g.y-.6},.6,'#fff');}};
  // a cape from the shoulders to the ground
  const cape=(a0,h0,w0,a1,h1,w1,T,trim,tear)=>{const top=[],bot=[],n=8,w=i=>Math.sin(now*1.9+i*.9)*1.2;for(let i=0;i<=n;i++){const k=i/n*2-1;top.push(pt(a0+Math.abs(k)*3,k*w0,h0));bot.push(pt(a1-w(i)-(1-k*k)*4,k*w1+w(i+2)*.5,h1+(i%2?0:tear)));}
    trace([...top,...bot.slice().reverse()]);edge(3);c.fillStyle=fr<.1?T[1]:T[0];c.fill();if(fr<.35){for(let i=1;i<n;i+=2){trace([top[i],bot[i],bot[i+1],top[i+1]]);c.globalAlpha=B3.ga*(i%4===1?.75:.5);c.fillStyle=i%4===1?T[0]:T[2];c.fill();}c.globalAlpha=B3.ga;}
    if(trim){trace(bot,1);edge.line(4.6);trace(bot,1);c.strokeStyle=trim;c.lineWidth=2.8;c.stroke();}};
  const pool=(r,T)=>{const o=pt(0,0,0),R=r*Z;for(const [k,col] of [[1,T[0]],[.93,T[1]],[.7,T[2]]]){c.fillStyle=col;c.beginPath();c.ellipse(o.x,o.y,R*k,R*k*.5,0,0,7);c.fill();if(k===1)edge(2);}
    c.lineWidth=1.3;for(let i=0;i<3;i++){const t=(now*.3+i/3)%1;c.globalAlpha=B3.ga*(1-t)*.8;c.strokeStyle='#e8fbff';c.beginPath();c.ellipse(o.x,o.y,R*(.35+t*.58),R*(.35+t*.58)*.5,0,i*2+.4,i*2+2.6);c.stroke();}c.globalAlpha=B3.ga;};
  // white water where something breaks the surface
  const foam=(a,b,r)=>{const o=pt(a,b,0);c.strokeStyle='#e8fbff';c.lineWidth=2.4;c.beginPath();c.ellipse(o.x,o.y,r*Z,r*Z*.5,0,-.3,3.44);c.stroke();for(let i=0;i<5;i++){const t=.1+i*.72+Math.sin(now*2+i)*.1;puff({x:o.x+Math.cos(t)*r*Z*1.03,y:o.y+Math.sin(t)*r*Z*.52},1.7+i%2*.7,'#ffffff');}};
  const drop=(o,s,col)=>{c.beginPath();c.moveTo(o.x,o.y-s*2);c.quadraticCurveTo(o.x+s*1.5,o.y+s*.4,o.x,o.y+s);c.quadraticCurveTo(o.x-s*1.5,o.y+s*.4,o.x,o.y-s*2);c.fillStyle=col;c.fill();};
  return {gown,crown,cape,pool,foam,drop};}

/* ---- the three in robes ---- */
const BK_ROYAL={
 paleregent:{OL:'#1c1c3a',float:0,big:1.1,body:['#a8b0d0','#f0f3ff','#ffffff'],sleeve:['#a8b0d0','#e6ebfb','#ffffff'],hand:['#8f9cc4','#dfe8fb','#fff'],gold:['#a8681c','#f0bc48','#fff3b8'],cape:['#262a5c','#3f4a9c','#7486dc'],trim:'#ffffff',stops:['#ffffff','#f1f4ff','#cfd9f6','#8fa4e0','#4a5cb0'],under:'#262a5c',dark:'30,36,100',crown:['#4a90d8','#a4e2ff','#ffffff'],gem:'#ffffff',glow:'140,215,255',fire:['#4aa8f0','#a4e6ff','#ffffff'],shade:'rgba(14,16,44,.3)'},
 hollowking:{OL:'#0e0a1e',float:4,big:1.14,body:['#1c1834','#3c3666','#7d74b4'],sleeve:['#221a40','#463880','#7a68c4'],hand:['#2a2740','#5c587e','#a49fca'],gold:['#8a5418','#e0a838','#ffe88c'],cape:['#1a1034','#432a80','#7450c0'],trim:null,stops:['#3c3666','#352a66','#43307e','#6a44b4','#b07af0'],under:'#120c26',dark:'8,4,28',crown:['#8a5418','#e8b040','#ffeb98'],gem:'#c04af0',glow:'190,110,255',fire:['#8a3cf0','#c88aff','#f8e8ff'],shade:'rgba(8,4,24,.34)'},
 barrowqueen:{OL:'#141a26',float:9,big:1.14,body:['#5c6288','#a9b0d4','#e4e8fa'],sleeve:['#5c6288','#9aa2cc','#dfe4f8'],hand:['#7fa6a4','#cdeade','#f2fff8'],gold:['#4c5674','#a6b4d2','#eef4ff'],cape:null,trim:null,stops:['#b4bbdd','#8f97c4','#66719e','#4f9c8c','#8ff5bc'],under:'#1e3440',dark:'16,24,50',crown:['#0e1020','#2c3050','#6e78a8'],gem:'#5cf0a0',glow:'110,255,170',fire:['#2ac47c','#86f8b4','#f0fff0'],shade:'rgba(6,18,24,.3)'}};
function drawRoyal(p,C,O){const G=bossKit(p,C,O,C.big),K=bossKit2(G),{c,Z,OL,fr,sd,mv,ph,idle,br,pt,dep,add,trace,edge,glow,flow,tube,spike,raise,slam,done}=G,{lathe,on,panel,seen,band,flame,puff,tv}=K,{gown,crown,cape}=bossKit3(G,K);
  const RG=C===BK_ROYAL.paleregent,HK=C===BK_ROYAL.hollowking,BQ=!RG&&!HK,F=C.float+(C.float?Math.sin(now*1.5)*1.4+raise*2:br*.3),ln=(mv?1.8:0)+slam*4.6-raise*1.6,tr=mv?4:1,sway=Math.sin(now*1.4),mix=(A,B,D)=>A.map((v,i)=>v+(B[i]-v)*raise+(D[i]-v)*slam),lit=Math.max(raise,slam);
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle=C.shade;c.beginPath();c.arc(0,0,19*Z,0,7);c.fill();glow({x:0,y:0},32*Z,.26+lit*.25);c.restore();}
  if(HK){// violet fire in a ring on the ground
    for(let i=0;i<9;i++){const a=i/9*6.2832+now*.25,A=Math.cos(a)*20,B=Math.sin(a)*20;add(dep(A,B)-2,()=>flame(pt(A,B,0),6+Math.sin(now*3+i*2)*1.6+lit*5,2.3,i*2,C.fire));}}
  if(BQ)for(let i=0;i<8;i++){const a=i/8*6.2832+now*.4,r=13+(i%2)*4,A=Math.cos(a)*r,B=Math.sin(a)*r;add(dep(A,B)-4,()=>{const o=pt(A,B,2+Math.sin(now*1.4+i)*1.2);c.globalAlpha=B3.ga*.5;puff(o,(4+i%3)*Z,'#bff5d6');puff({x:o.x-1.5,y:o.y-2},(2.4+i%3)*Z,'#f0fff6');c.globalAlpha=B3.ga;});}
  // the cape, and the Regent's high collar
  if(C.cape)add(dep(-9,0)-(fr>0?7:-10),()=>{cape(ln-5.5,F+36,8,-11-tr*1.6-raise*3,F+(HK?1:2),HK?15:16.4,C.cape,C.trim,HK?6:2);
    if(RG){for(let i=0;i<6;i++){const k=(i+.5)/6*2-1,v=pt(-11-tr*1.6-(1-k*k)*4,k*15.6,F+3.2);if(fr<.2){c.fillStyle='#30366c';c.beginPath();c.ellipse(v.x,v.y-.4,.8,1.5,0,0,7);c.fill();}}
      if(fr<-.2){const m=pt(-9.5,0,F+19),s=Z*Math.max(.45,-fr/1.414);c.save();c.translate(m.x,m.y);c.scale(s,Z);c.beginPath();c.arc(0,0,6.4,.7,5.6);c.arc(2.6,0,4.7,5.3,1,true);c.closePath();c.fillStyle=C.gold[1];c.fill();edge(1.4);c.restore();}}});
  if(BQ)add(dep(-8,0)-(fr>0?6:-13),()=>{// a long veil you can see through
    c.globalAlpha=B3.ga*.5;const q=[];for(let i=0;i<=6;i++){const k=i/6*2-1;q.push(pt(ln-1-Math.abs(k)*-2,k*7,F+50));}for(let i=6;i>=0;i--){const k=i/6*2-1;q.push(pt(-15-tr*2-(1-k*k)*4-Math.sin(now*1.7+i)*1.4,k*15,F+(i%2?6:1)));}trace(q);c.fillStyle='#4a5484';c.fill();c.globalAlpha=B3.ga;});

  // ---- the gown ----
  const w=BQ?4.4:6.2;add(dep(-1,0),()=>{gown([[ln,F+25,w],[ln*.8,F+21,w+1.8],[ln*.5-tr*.3,F+14,w+4.4],[-tr*1.1,F+7,w+7],[-tr*2.2,F+(BQ?-2:.6),w+(BQ?8.6:9.4)]],C.stops,C.under,BQ?null:C.gold,{jag:BQ?4.6:HK?3.6:1.5,dark:C.dark,soft:false});
    // down the front: the Regent's gold-edged panel, the King's rib plates, the Queen's ribbons
    const R=h=>{const t=(25-(h-F))/25;return w+t*9.4+.4;},ac=h=>ln*(h-F)/25-tr*(1-(h-F)/25)*1.6;
    if(RG){const q=panel(0,.34,F+3,F+24.5,R,0,0);if(q&&seen(0)){const L=[],M=[];for(let h=2.4;h<=24.6;h+=3.7){L.push(on(-.34-.1*(1-h/25),F+h,R(F+h),ac(F+h)));M.push(on(.34+.1*(1-h/25),F+h,R(F+h),ac(F+h)));}trace([...L,...M.reverse()]);c.fillStyle='#3f4a9c';c.fill();edge.line(3.4);c.strokeStyle=C.gold[1];c.lineWidth=1.9;c.stroke();for(const h of [6,12,18]){const v=on(0,F+h,R(F+h),ac(F+h));c.fillStyle=C.gold[1];trace([{x:v.x,y:v.y-3.2},{x:v.x+1.9,y:v.y},{x:v.x,y:v.y+3.2},{x:v.x-1.9,y:v.y}]);c.fill();edge(.9);}}}
    if(HK)for(const s of [-1,1])for(const t of [.5,1.35]){if(!seen(s*t))continue;const q=[on(s*t-.28,F+24,R(F+24),ac(F+24)),on(s*t+.28,F+24,R(F+24),ac(F+24)),on(s*t+.26,F+14,R(F+14)+.6,ac(F+14)),on(s*t,F+9.5,R(F+9.5)+.8,ac(F+9.5)),on(s*t-.26,F+14,R(F+14)+.6,ac(F+14))];trace(q);c.fillStyle=C.body[1];c.fill();edge(1.6);c.strokeStyle=C.gold[1];c.lineWidth=1.3;trace(q.slice(1),1);c.stroke();}
    if(BQ){for(let i=0;i<14;i++){const a=i*2.399,h=1+(i*3.7%9),f=Math.cos(a)*fr+Math.sin(a)*sd;if(f<.3)continue;const v=on(a,F+h,R(F+h)-.6,ac(F+h));c.globalAlpha=B3.ga*(.5+.5*Math.sin(now*2.6+i*1.9));glow(v,4.4,.8);puff(v,1,'#eafff2');}c.globalAlpha=B3.ga;}});
  // ---- the body ----
  add(dep(ln*.5,0)+.6,()=>{if(BQ){tube(flow([[ln,0,F+24,4.4],[ln,0,F+29,4.8],[ln+.2,0,F+33.6,5]],3),C.body,1.3);tube([[ln+.4,0,F+36,2.4],[ln+.7,0,F+39,2.3]],C.hand,1);
      c.strokeStyle='#4a5484';c.lineWidth=1.2;for(const h of [26,28.6,31.2]){const a=on(-.45,F+h,5,ln),b=on(.45,F+h+1.6,5,ln);if(seen(0)){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}}
      band(F+24.4,4.8,2.4,C.gold,ln);if(seen(0)){const v=on(0,F+33.4,5.4,ln);glow(v,8,.8);puff(v,2.5,C.gold[1],1.3);puff(v,1.4,C.gem);}return;}
    lathe([[ln+.4,0,F+38,4],[ln+.4,0,F+36,7.4],[ln+.2,0,F+32,8.4],[ln,0,F+27,7],[ln,0,F+24,6.4]],C.body,null,2.6);
    band(F+24.8,6.8,3.2,C.gold,ln);
    if(seen(0)){const g=on(0,F+24.8,7.4,ln);puff(g,2.7*Z,C.gold[1],1.4);puff(g,1.5*Z,C.gem);
      if(RG){for(const s of [-1,1]){const q=[on(s*.1,F+27,7.4,ln),on(s*.5,F+34.4,8.4,ln)];trace(q,1);edge.line(3);trace(q,1);c.strokeStyle=C.gold[1];c.lineWidth=1.5;c.stroke();}for(const h of [28.6,31.4]){puff(on(0,F+h,8.2,ln),1.3,C.gold[1],.9);}}
      else{// a hollow in the plate with violet fire in it
        const v=on(0,F+31,8.4,ln);glow(v,12*Z,.7);trace([on(0,F+35.6,8,ln),on(.5,F+32,8.6,ln),on(0,F+27.4,7.6,ln),on(-.5,F+32,8.6,ln)]);c.fillStyle='#160c30';c.fill();edge.line(3.2);c.strokeStyle=C.gold[1];c.lineWidth=1.6;c.stroke();flame({x:v.x,y:v.y+4},8,2.5,3,C.fire);}}});
  // ---- shoulders ----
  if(!BQ)for(const b of [-1,1])add(dep(ln,b*10)+(fr>0?3.4:-1)+(b*sd>0?3:0)+raise*2,()=>{const sh=[ln,b*10.4,F+34.6+raise*1.6];if(HK){for(const [q,l,e] of [[3.6,13,8],[0,10,4],[-3,7,1]])spike([sh[0]-2.4,sh[1]+b*q-b*1.4,sh[2]+2],[sh[0]+2.4,sh[1]+b*q+b*1.4,sh[2]+2],[sh[0]-1,sh[1]+b*(q+e*.8),sh[2]+l],C.gold,1.4);tube([[sh[0],sh[1]-b*1.6,sh[2]+1.4,5],[sh[0],sh[1]+b*2.6,sh[2]-1.4,4.6]],C.body,1.4);const v=pt(sh[0],sh[1]+b*2.4,sh[2]-1);puff(v,1.7,C.gem,1.1);}
    else{tube([[sh[0],sh[1]-b*2,sh[2]+1.6,4.4],[sh[0],sh[1]+b*2,sh[2]-.6,4.4]],C.gold,1.4);const v=pt(sh[0],sh[1]+b*1,sh[2]+.4);for(let i=-2;i<=2;i++){const o=pt(sh[0]+i*1.7,sh[1]+b*4.4,sh[2]-4.4-(2-Math.abs(i))*.5),u=pt(sh[0]+i*1.7,sh[1]+b*4,sh[2]-2);c.strokeStyle=C.gold[0];c.lineWidth=1.5;c.beginPath();c.moveTo(u.x,u.y);c.lineTo(o.x,o.y+1.6);c.stroke();}}});

  // ---- the staff: beside, up, then pointed ----
  const s0=mix([-1,21.5,F?1:0],[2,14,F+18],[5,13,F+22]),s1=mix([-1.4,22.5,F+53],[5,11,F+72],[25,5,F+38]),at=k=>s0.map((v,i)=>v+(s1[i]-v)*k),hk=.5-raise*.18-slam*.14,tip=pt(...s1);
  add(dep((s0[0]+s1[0])/2,(s0[1]+s1[1])/2)+3+raise*9+slam*12,()=>{const a=pt(...s0);for(const [q,col] of [[4.8/G.thin*.8,OL],[2.8,HK?'#4a3a5c':RG?C.gold[1]:'#5a4638'],[.9,HK?'#8a78b0':RG?C.gold[2]:'#a08468']]){c.strokeStyle=col;c.lineWidth=q;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(tip.x,tip.y);c.stroke();}puff(a,1.8,C.gold[1],1.1);
    const T=tip,s=Z;if(RG){// a moon that holds a pale star
      glow({x:T.x,y:T.y-9*s},(15+lit*8)*s,.7+lit*.2);c.save();c.translate(T.x,T.y-9*s);c.rotate(-1.571+slam*.5);c.scale(s,s);c.beginPath();c.arc(0,0,9.6,.62,5.66);c.arc(3.4,0,7.4,5.35,.93,true);c.closePath();edge(2.8);c.fillStyle=C.gold[1];c.fill();c.strokeStyle=C.gold[2];c.lineWidth=1.3;c.beginPath();c.arc(.4,0,8.6,2.4,4.6);c.stroke();c.restore();const o={x:T.x,y:T.y-(11+raise*4)*s};puff(o,(4+lit*2)*s,'#7cd4ff',1.5);puff({x:o.x-1.2*s,y:o.y-1.2*s},(2+lit)*s,'#fff');}
    else if(HK){// three claws round a violet fire
      glow({x:T.x,y:T.y-8*s},(14+lit*8)*s,.65+lit*.2);flame({x:T.x,y:T.y-1},14+lit*9,4.6+lit*1.6,5,C.fire);for(const k of [-1,1]){c.beginPath();c.moveTo(T.x+k*1.4*s,T.y+1.6*s);c.quadraticCurveTo(T.x+k*10.4*s,T.y-4*s,T.x+k*5.4*s,T.y-13*s);c.quadraticCurveTo(T.x+k*6*s,T.y-4.6*s,T.x-k*.6*s,T.y-1.6*s);c.closePath();edge(2.4);c.fillStyle=C.gold[1];c.fill();}puff({x:T.x,y:T.y+.6*s},2.7*s,C.gold[1],1.4);puff({x:T.x-.6,y:T.y},1,C.gold[2]);}
    else{// a crook with a lantern of souls
      const sg=fr>=0?-1:1,sw=Math.sin(now*1.7)*1.6;c.beginPath();c.moveTo(T.x,T.y+2);c.bezierCurveTo(T.x-sg*1*s,T.y-13*s,T.x+sg*13*s,T.y-13*s,T.x+sg*10*s,T.y-2*s);edge.line(5);c.strokeStyle='#5a4638';c.lineWidth=2.8;c.stroke();const L={x:T.x+sg*10*s+sw,y:T.y+7*s};c.strokeStyle=OL;c.lineWidth=1.6;c.beginPath();c.moveTo(T.x+sg*10*s,T.y-2*s);c.lineTo(L.x,L.y-6*s);c.stroke();glow(L,(15+lit*8)*s,.8);
      const q=[[-3.2,-4],[3.2,-4],[4.2,4],[-4.2,4]].map(v=>({x:L.x+v[0]*s,y:L.y+v[1]*s}));trace(q);edge(2.6);c.fillStyle='#1c4a40';c.fill();flame({x:L.x,y:L.y+3*s},8+lit*3,2.5,2,C.fire);c.strokeStyle=C.gold[1];c.lineWidth=1.3;trace(q);c.stroke();trace([{x:L.x-4.4*s,y:L.y-4*s},{x:L.x,y:L.y-8*s},{x:L.x+4.4*s,y:L.y-4*s}]);c.fillStyle=C.gold[1];c.fill();edge(1.4);c.fillStyle=C.gold[1];c.fillRect(L.x-4.8*s,L.y+3.6*s,9.6*s,2*s);}});
  // ---- arms ----
  const arm=(b,el,hd)=>{const sh=[ln,b*(BQ?5.4:9.4),F+34],m=el.map((v,i)=>v+(hd[i]-v)*.5);tube(flow([[...sh,BQ?3:4.2],[...el,BQ?3.6:4.8],[...m,BQ?4.4:5.4]],3),C.sleeve,1.3);const v=pt(...m);c.beginPath();c.ellipse(v.x,v.y+1,(BQ?4:5)*Z*.8,(BQ?3:3.6)*Z*.8,0,0,7);c.fillStyle=BQ?'#3a4470':RG?C.gold[1]:'#160c30';c.fill();edge(1.2);tube([[...m,1.9],[...hd,2.2]],C.hand,1.1);const h=pt(...hd);puff(h,2.7*Z*.9,C.hand[1],1.3);};
  add(dep(4,15)+(fr>0?4:-1)+raise*10+slam*13,()=>arm(1,mix([ln-1,15.4,F+25.6],[ln+2,14,F+40],[ln+7,12,F+30]),at(hk)));
  {const hd=mix([ln+9,-13,F+27+sway*.6],[ln+4,-13,F+52],[ln+17,-7,F+32]);add(dep(5,-13)+(fr>0?4:-1)+raise*8+slam*11,()=>{arm(-1,mix([ln+2.4,-13.4,F+25],[ln+2,-14,F+39],[ln+8,-11,F+29]),hd);const h=pt(...hd);glow({x:h.x,y:h.y-7},11+lit*8,.65+lit*.2);flame({x:h.x,y:h.y-3},9+lit*11,3.2+lit*2.4,9,C.fire);});}

  // ---- the head ----
  const hx=ln*1.1+1.4,hz=F+(BQ?44.6:44)+idle*.3-slam*1.4,back=fr<=0,R=(BQ?7.2:6.8)*Z,tn=Math.max(-1,Math.min(1,(G.cs-G.sn)/1.4142));
  if(BQ||RG)add(dep(-6,0)+(back?17:-3.2),()=>{const H=BQ?['#141a34','#2c3664','#5a6cae']:['#9aa6cc','#e2e9fb','#ffffff'];for(const [b,q,l] of [[-5.4,2.9,17],[5.4,2.9,17],[-3.6,3.2,24],[3.6,3.2,24],[-1.6,3.4,30],[1.8,3.3,28],[.1,3.2,22]]){const s=Math.sin(now*1.6+b)*1.2,L=BQ?l:l*.62;tube(flow([[hx-2.6,b*.9,hz+3,q],[hx-6-tr*.4,b*1.15+s*.3,hz-6,q*.96],[hx-7.6-tr*1.2,b*1.4+s-Math.sign(b)*.6,hz-L*.6,q*.74],[hx-6-tr*2,b*1.7+s*1.8,hz-L,.35]],4),H,1);}
    if(back){const o=pt(hx,0,hz);c.beginPath();c.ellipse(o.x,o.y-1,R*1.08,R*1.06,0,0,7);edge(2.2);c.fillStyle=H[1];c.fill();c.strokeStyle=H[2];c.lineWidth=2.6;c.beginPath();c.arc(o.x,o.y,R*.74,-2.5,-1.2);c.stroke();}});
  add(dep(2,0)+(back?6:15)+raise*2,()=>{const o=pt(hx,0,hz),F1=(b,v)=>{const a=tn*1.08+b;return {x:o.x+Math.sin(a)*R*.94,y:o.y+v*R,w:Math.cos(a)};};
    if(HK){// the hood, and nobody in it
      c.beginPath();c.moveTo(o.x-R*1.3,o.y+R*1.15);c.bezierCurveTo(o.x-R*1.55,o.y-R*.7,o.x-R*.7,o.y-R*1.35,o.x-tn*R*.3,o.y-R*1.42);c.bezierCurveTo(o.x+R*.7,o.y-R*1.35,o.x+R*1.55,o.y-R*.7,o.x+R*1.3,o.y+R*1.15);c.quadraticCurveTo(o.x,o.y+R*1.7,o.x-R*1.3,o.y+R*1.15);c.closePath();edge(3);c.fillStyle=C.cape[1];c.fill();c.strokeStyle=C.cape[2];c.lineWidth=2.6;c.beginPath();c.arc(o.x,o.y+R*.1,R*1.16,-2.7,-1.7);c.stroke();
      if(!back){const x=o.x+tn*R*.42,e=1-Math.abs(tn)*.22;c.beginPath();c.moveTo(x-R*.86*e,o.y+R*.1);c.bezierCurveTo(x-R*.86*e,o.y-R*1.05,x+R*.86*e,o.y-R*1.05,x+R*.86*e,o.y+R*.1);c.bezierCurveTo(x+R*.8*e,o.y+R*.95,x+R*.2,o.y+R*1.26,x,o.y+R*1.3);c.bezierCurveTo(x-R*.2,o.y+R*1.26,x-R*.8*e,o.y+R*.95,x-R*.86*e,o.y+R*.1);c.closePath();c.fillStyle='#08040f';c.fill();edge.line(1.3);c.strokeStyle=C.gold[1];c.lineWidth=1.5;c.stroke();
        for(const b of [-.42,.42]){const v=F1(b*.9+tn*.12,.14);if(v.w<.05)continue;const s=b<0?1:-1;glow(v,6,.5);trace([{x:v.x-3*s,y:v.y-2.6},{x:v.x+2.4*s,y:v.y+.2},{x:v.x+1.4*s,y:v.y+2},{x:v.x-2.4*s,y:v.y+1.4}]);c.fillStyle='#d49aff';c.fill();puff({x:v.x-.2*s,y:v.y+.3},1.1,'#fff');flame({x:v.x-2.2*s,y:v.y-1},5,1.3,b*9,C.fire);}}
      crown(hx-.6,0,hz+5.8,6.7,7,6,10,C.crown,C.gem,v=>flame({x:v.x,y:v.y+1},13+lit*6,4.2,6,C.fire),2);return;}
    if(!back){const skin=RG?['#b4bedc','#fbfcff','#fff']:C.hand;
      c.beginPath();if(RG){c.moveTo(o.x-R,o.y-R*.2);c.bezierCurveTo(o.x-R,o.y-R*1.3,o.x+R,o.y-R*1.3,o.x+R,o.y-R*.2);c.bezierCurveTo(o.x+R*.96,o.y+R*.6,o.x+tn*R*.3+R*.3,o.y+R*1.1,o.x+tn*R*.34,o.y+R*1.24);c.bezierCurveTo(o.x+tn*R*.3-R*.3,o.y+R*1.1,o.x-R*.96,o.y+R*.6,o.x-R,o.y-R*.2);c.closePath();}else c.ellipse(o.x,o.y,R,R*.98,0,0,7);edge(2.4);c.fillStyle=skin[1];c.fill();
      if(RG){// a mask: two cold slits, a gold line down the middle, a tear of ice
        c.save();c.clip();c.fillStyle='rgba(120,140,200,.35)';c.beginPath();c.ellipse(o.x+R*1.05,o.y+R*.4,R*.6,R*1.3,.2,0,7);c.fill();c.restore();
        const a=F1(0,-.95),m=F1(0,.36),z=F1(0,1.08);c.strokeStyle=C.gold[1];c.lineWidth=1.5;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(m.x,m.y);c.stroke();c.lineWidth=1.1;c.beginPath();c.moveTo(F1(-.24,.66).x,o.y+R*.66);c.quadraticCurveTo(z.x,o.y+R*.8,F1(.24,.66).x,o.y+R*.66);c.stroke();
        for(const b of [-.46,.46]){const v=F1(b,.02);if(v.w<.1)continue;const s=(b<0?1:-1)*Math.max(.5,v.w)*Z,u=Math.max(1,Z);glow(v,8,.4);trace([{x:v.x-3.6*s,y:v.y-2.4*u},{x:v.x+2.6*s,y:v.y+.4*u},{x:v.x+1.4*s,y:v.y+2.2*u},{x:v.x-2.4*s,y:v.y+1.2*u}]);c.fillStyle='#1c6cd0';c.fill();edge(1.5);puff({x:v.x-.2*s,y:v.y+.2},1.3,'#a8f0ff');const q=F1(b,.5);if(b>0&&q.w>.2){c.fillStyle='#5cc0ff';c.beginPath();c.moveTo(q.x,q.y-2.6);c.lineTo(q.x+1.3,q.y);c.lineTo(q.x,q.y+3);c.lineTo(q.x-1.3,q.y);c.closePath();c.fill();}}}
      else{// a sad gentle ghost
        for(const b of [-.44,.44]){const e=F1(b,.16);if(e.w<.12)continue;const q=2.1*Math.max(.45,e.w)*Z*.86,h=2.9*Z*.86;c.fillStyle='#f4fff8';c.beginPath();c.ellipse(e.x,e.y,q*1.12,h,0,0,7);c.fill();c.fillStyle='#1fa86c';c.beginPath();c.ellipse(e.x+tn*.4,e.y+.3,q*.92,h*.9,0,0,7);c.fill();c.fillStyle='#8cffbe';c.beginPath();c.ellipse(e.x+tn*.4,e.y+h*.34,q*.62,h*.46,0,0,7);c.fill();c.fillStyle='#0a3a2c';c.beginPath();c.ellipse(e.x+tn*.4,e.y,q*.4,h*.5,0,0,7);c.fill();puff({x:e.x-q*.32,y:e.y-h*.42},.95,'#fff');c.strokeStyle=OL;c.lineWidth=1.3/G.thin;c.beginPath();c.moveTo(e.x-q*1.25,e.y-h*.5);c.quadraticCurveTo(e.x,e.y-h*1.3,e.x+q*1.25,e.y-h*.5);c.stroke();glow(e,7,.4);}
        const m=F1(0,.62);if(lit>.3){c.fillStyle='#3a5668';c.beginPath();c.ellipse(m.x,m.y,1.7,2.4,0,0,7);c.fill();}else{c.strokeStyle='#4a6a80';c.lineWidth=1.2;c.beginPath();c.moveTo(m.x-1.5,m.y+.4);c.quadraticCurveTo(m.x,m.y-.4,m.x+1.5,m.y+.4);c.stroke();}}
      // the hair in front: parted in the middle
      const HR=BQ?['#141a34','#2c3664','#5a6cae']:['#9aa6cc','#e2e9fb','#ffffff'],top=F1(0,-1.02);for(const s of [-1,1]){const e=F1(s*1.05,.3),f=F1(s*.62,-.34);c.beginPath();c.moveTo(top.x,top.y);c.bezierCurveTo(o.x+s*R*.6,o.y-R*1.3,o.x+s*R*1.2,o.y-R*.9,o.x+s*R*1.08,o.y+R*.2);if(e.w>-.1)c.lineTo(e.x,e.y);c.quadraticCurveTo(f.x,f.y,top.x,top.y+R*.34);c.closePath();c.fillStyle=HR[1];c.fill();edge(1.4);
        const v=F1(s*1.4,-.1);if(v.w>-.25){const w1=Math.sin(now*1.6+s)*1.1,l=BQ?2.6:1.35;c.beginPath();c.moveTo(v.x-2.5,v.y);c.quadraticCurveTo(v.x-2.6,v.y+R*l*.5,v.x+w1,v.y+R*l);c.quadraticCurveTo(v.x+2.8,v.y+R*l*.5,v.x+2.5,v.y);c.closePath();c.fillStyle=HR[1];c.fill();edge(1.3);c.strokeStyle=HR[2];c.lineWidth=1.1;c.beginPath();c.moveTo(v.x-.6,v.y+1);c.quadraticCurveTo(v.x-.7,v.y+R*l*.5,v.x+w1*.7,v.y+R*l*.8);c.stroke();}}
      c.strokeStyle=HR[2];c.lineWidth=1.8;c.beginPath();c.arc(o.x,o.y+R*.06,R*.88,-2.5,-1.85);c.stroke();}
    if(RG)crown(hx-.6,0,hz+5.6,5.9,8,6.6,12,C.crown,null,v=>glow({x:v.x,y:v.y-5},14,.5));else crown(hx-.4,0,hz+4.4,5.4,8,4.6,8.4,C.crown,C.gem);});
  // souls that circle, and motes that rise
  for(let i=0;i<4;i++){const a=now*.8+i*1.571,A=Math.cos(a)*20,B=Math.sin(a)*20,h=F+24+Math.sin(now*1.3+i*1.7)*9;add(dep(A,B),()=>{const v=pt(A,B,h);glow(v,8,.75);const q=Math.cos(a)*fr>0?1:-1;if(RG){const s=2.7;trace([{x:v.x,y:v.y-s*1.9},{x:v.x+s,y:v.y},{x:v.x,y:v.y+s*1.9},{x:v.x-s,y:v.y}]);c.fillStyle='#a4e2ff';c.fill();edge(1.1);trace([{x:v.x,y:v.y-s*1.9},{x:v.x,y:v.y+s*1.9},{x:v.x-s,y:v.y}]);c.fillStyle='#fff';c.fill();}
    else{flame({x:v.x,y:v.y+2.6},9,3,i*3,C.fire);c.fillStyle=OL;for(const k of [-1,1]){c.beginPath();c.ellipse(v.x+k*1.1,v.y+.4,.6,.9,0,0,7);c.fill();}}});}
  add(95,()=>{for(let i=0;i<8;i++){const t=(now*.34+i*.31)%1,v=pt(-10+i*3,Math.sin(i*2.1)*18,6+t*48);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);puff({x:v.x+Math.sin(now*2+i)*2.4,y:v.y},1.6-t*.7,i%2?C.fire[1]:'#ffffff');}
    if(slam>.2){const v=pt(s1[0]+7,s1[1]-3,s1[2]+3);for(let i=0;i<7;i++){const a=i/7*6.283+now*3,r=(5+slam*11)*Z;flame({x:v.x+Math.cos(a)*r,y:v.y+Math.sin(a)*r*.8+3},7*slam,2.2,i*2,C.fire);}}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}

/* ---- Kraken Matron ---- */
const BK_KRAK={OL:'#220f3a',body:['#64259a','#a852dc','#e2a2fb'],far:['#4c1c78','#813cae','#b878d8'],pink:'#ffb8dc',coral:['#c43a3a','#ff7c5c','#ffc8a4'],glow:'120,220,255',water:['#1c5a8c','#2f86b8','#4aa8d4']};
function drawKraken(p,O){const C=BK_KRAK,G=bossKit(p,C,O,1.04),K=bossKit2(G),{c,Z,OL,fr,sd,mv,ph,idle,br,pt,dep,add,trace,edge,glow,flow,tube,raise,slam,done}=G,{on,seen,puff,band,tv}=K,{crown,pool,foam,drop}=bossKit3(G,K);
  const ln=slam*5-raise*2.4,sq=1+br*.018,up=raise*4-slam*2,back=fr<=0;
  c.save();c.lineJoin='round';c.lineCap='round';pool(31,C.water);
  for(let i=0;i<8;i++){const t=(i+.5)/8*6.2832,ct=Math.cos(t),st=Math.sin(t),f=i===0||i===7,sg=st>0?1:-1,w=Math.sin(now*1.7+i*1.3),w2=Math.sin(now*1.7+i*1.3-1);
    const base=[[8,5,5],[17,3.6+w*.5,4.4],[24,2.6+w*.8,3.6],[29,8+w2*2,2.8],[27.5,15+w2*2.4,1.9],[23.6,15.6+w2*2,1.1],[23.6,12.4+w2*2,.6]].map(([r,h,q])=>[ct*r,st*r+(mv?w*1.4:0),h,q]);
    let P=base;if(f){const A=[[8,6,7,5.4],[14,12,16,4.9],[14,16,30,4.2],[10,17,43,3.3],[4,15,53,2.4],[6,11,58,1.4],[10,12,57,.6]],B=[[8,6,7,5.4],[17,9,14,5],[27,10,14,4.4],[37,9,7,3.6],[44,7,3,2.8],[50,5,3,1.8],[54,4,6,.7]];P=base.map((v,j)=>v.map((q,k)=>{const a=A[j][k]*(k===1?sg:1),b=B[j][k]*(k===1?sg:1);return q+(a-q)*raise+(b-q)*slam;}));}
    const m=P[3],D=dep(m[0]*.6,m[1]*.6);add(D+(f?raise*4+slam*8+4:0),()=>{const T=D>-4?C.body:C.far,q=flow(P,4),o=tube(q,T,1.3);foam(P[2][0],P[2][1],P[2][3]+1.4);
      // suckers in a row, small towards the tip
      const v=q.map(s=>{const e=pt(s[0],s[1],s[2]);e.r=s[3]*Z;return e;});for(let j=3;j<v.length-2;j+=2){const a=v[j-1],b=v[j+1],l=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/l,ny=(b.x-a.x)/l,s=ny>0?1:-1,e={x:v[j].x+nx*s*v[j].r*.46,y:v[j].y+ny*s*v[j].r*.46};puff(e,Math.max(.7,v[j].r*.34),C.pink,.8);if(v[j].r>2.4)puff(e,v[j].r*.14,'#c0508c');}});}
  // ---- the great head ----
  const A=(a,b,h)=>pt(a+ln*h/30,b,h+up);
  add(dep(0,0)+(fr>0?5:-1),()=>{const M=[[2,0,9,11.6],[1.4,0,17,14.4*sq],[0,0,25,17.2*sq],[-2,0,31,16.6*sq]].map(v=>[v[0]+ln*v[2]/30,v[1],v[2]+up,v[3]]),HR=h=>{const v=(h-29)/18.4;return 17.6*sq*Math.sqrt(Math.max(.05,1-Math.max(0,v)**2))*(h<25?.8+(h-9)/80:1);};
    const ear=b=>{const fl=Math.sin(now*2+b)*1.4,q=[A(-1,b*13,37),A(-3,b*23,45+fl),A(-4,b*28,37+fl),A(-3,b*25,29+fl),A(-1,b*15,26)];c.beginPath();c.moveTo(q[0].x,q[0].y);c.quadraticCurveTo(q[1].x,q[1].y,q[2].x,q[2].y);c.quadraticCurveTo(q[3].x,q[3].y,q[4].x,q[4].y);c.closePath();edge(2.8);c.fillStyle=C.body[1];c.fill();const m=A(-1,b*14,32);c.beginPath();c.moveTo(m.x,m.y-3);c.quadraticCurveTo(q[1].x,q[1].y+5,(q[2].x*3+m.x)/4,q[2].y);c.quadraticCurveTo(q[3].x,q[3].y-3,m.x,m.y+4);c.closePath();c.fillStyle=C.pink;c.fill();};
    ear(-1);ear(1);tube(flow(M,4),C.body,1.7);foam(0,0,12);
    // paler spots over the crown of the head
    for(const [t,h,r] of [[2.2,30,2.8],[2.9,38,3],[-2.4,36,2.6],[-1.8,27,2.2],[1.7,37,2.4],[3.5,27,3],[-1.25,37,2],[1.3,28,1.8]]){if(!seen(t)||Math.abs(K.wrap(t-tv))>1.15)continue;const v=on(t,h+up,HR(h),-1+ln*h/30,0);c.beginPath();c.ellipse(v.x,v.y,r*Z,r*Z*.8,-.3,0,7);c.fillStyle='rgba(255,196,244,.6)';c.fill();}
    if(fr>-.5){// eyes: big, gold, cross
      for(const b of [-1,1]){const t=b*.5;if(!seen(t)||Math.abs(K.wrap(t-tv))>1.28)continue;const v=on(t,26+up,17,ln*.86,0),w=Math.max(.5,Math.cos(K.wrap(t-tv))),X=6*w*Z*.92,Y=5.2*Z*.92,s=b>0?1:-1;glow(v,11,.25);
        c.beginPath();c.ellipse(v.x,v.y,X,Y,0,0,7);c.fillStyle='#fff6d0';c.fill();edge(2);c.fillStyle='#ffc428';c.beginPath();c.ellipse(v.x,v.y+.4,X*.76,Y*.8,0,0,7);c.fill();c.fillStyle='#ff8a1c';c.beginPath();c.ellipse(v.x,v.y+1.4,X*.6,Y*.5,0,0,7);c.fill();c.fillStyle='#2a0f3c';c.beginPath();c.ellipse(v.x,v.y+.4,X*.56,Y*.22,0,0,7);c.fill();puff({x:v.x-X*.34,y:v.y-Y*.4},1.4,'#fff');
        // a heavy lid, painted violet, with lashes
        c.beginPath();c.moveTo(v.x-X*1.22,v.y-Y*(s>0?1:.12));c.quadraticCurveTo(v.x,v.y-Y*1.7,v.x+X*1.22,v.y-Y*(s>0?.12:1));c.quadraticCurveTo(v.x,v.y-Y*.42,v.x-X*1.22,v.y-Y*(s>0?1:.12));c.closePath();c.fillStyle=C.body[0];c.fill();edge(1.5);
        for(let j=0;j<3;j++){const x=v.x-s*X*(1.05-j*.24),y=v.y-Y*(.98+j*.2);c.strokeStyle=OL;c.lineWidth=1.8;c.beginPath();c.moveTo(x,y);c.lineTo(x-s*(3-j*.7),y-2.6);c.stroke();}}
      // blush, and a small beak of a mouth
      for(const b of [-1,1]){const t=b*.86;if(Math.abs(K.wrap(t-tv))<1.2){const v=on(t,20+up,15.8,1+ln*.7,0);c.fillStyle='rgba(255,130,190,.5)';c.beginPath();c.ellipse(v.x,v.y,3,1.9,0,0,7);c.fill();}}
      if(Math.abs(tv)<1.25){const v=on(0,19+up,15.8,1+ln*.6,0),g=raise*2.4+slam*1.6;c.fillStyle='#4a1030';c.beginPath();c.ellipse(v.x,v.y,2.6,1.1+g,0,0,7);c.fill();edge(1.1);trace([{x:v.x-2.4,y:v.y-1-g*.6},{x:v.x+2.4,y:v.y-1-g*.6},{x:v.x,y:v.y+2.2-g*.2}]);c.fillStyle='#ffce5a';c.fill();edge(1);}}
    // pearls over the brow
    {const q=[];for(let i=-7;i<=7;i++){const t=tv+i*.19;q.push([on(t,37.4+up-Math.cos(K.wrap(t))*2,HR(37.4)+1.2,-1.4+ln*1.2,0),i]);}for(const [v,i] of q)puff(v,(i%2?1.5:1.9)*Z*.9,'#fff4fb',1);if(seen(0)&&Math.abs(tv)<1.3){const v=on(0,32+up,17.4,-1+ln*1.1,0);drop(v,3.2,'#7ce4ff');edge(1.1);puff({x:v.x-.8,y:v.y-.6},.8,'#fff');}}
    // a crown of coral
    crown(-2.6+ln*1.4,0,44.4+up,9,7,6.4,11,C.coral,'#fff4fb',v=>{c.beginPath();c.ellipse(v.x,v.y+1,8.4*Z,4.4*Z,0,0,7);c.fillStyle=C.body[1];c.fill();c.fillStyle=C.body[2];c.beginPath();c.ellipse(v.x-2,v.y-.4,4*Z,1.8*Z,0,0,7);c.fill();});});
  add(95,()=>{for(let i=0;i<8;i++){const t=(now*.32+i*.31)%1,v=pt(-12+i*3.4,Math.sin(i*2.1)*22,4+t*40);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.9;c.beginPath();c.arc(v.x,v.y,1.6+i%3*.7,0,7);c.strokeStyle='#dff8ff';c.lineWidth=1.1;c.stroke();puff({x:v.x-.7,y:v.y-.7},.6,'#fff');}
    if(slam>.2)for(let i=0;i<13;i++){const a=i/13*6.283,v=pt(40+Math.cos(a)*(6+slam*9),Math.sin(a)*(8+slam*14),3+Math.abs(Math.sin(i*2.7))*13*slam);c.globalAlpha=B3.ga*slam;drop(v,1.6+i%3*.8,i%2?'#ffffff':'#8edcff');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}

/* ---- Tide Leviathan ---- */
const BK_LEVI={OL:'#0a2440',sk:['#0f6488','#22a6c4','#8cecec'],far:['#0c4c6c','#187c98','#54bcc8'],bel:['#dca25c','#ffe2a4','#fff8dc'],fin:['#c8383c','#ff7a54','#ffc88c'],horn:['#c08430','#ffd46a','#fff6c8'],glow:'120,230,255',water:['#134f86','#2580b4','#48a8d4']};
function drawLeviathan(p,O){const C=BK_LEVI,G=bossKit(p,C,O,1.14),K=bossKit2(G),{c,Z,OL,fr,sd,mv,fa,idle,br,pt,dep,add,trace,edge,glow,flow,tube,spike,done,rear,str}=G,{puff}=K,{pool,foam,drop}=bossKit3(G,K);
  const sw=Math.sin(now*1.3)*1.6,back=fr<0,gp=.8+Math.max(0,idle)*.6+rear*4.4+str*5;
  c.save();c.lineJoin='round';c.lineCap='round';pool(31,C.water);
  // a web of skin between spines: root points and tips, one outline
  const web=(R,T,keep)=>{const n=T.length,r=R.map(v=>pt(...v)),t=T.map(v=>pt(...v)),L=[...t,...r.slice().reverse()];let ar=0;L.forEach((v,i)=>{const u=L[(i+1)%L.length];ar+=v.x*u.y-u.x*v.y;});if(!keep&&Math.abs(ar)<150*Z*Z)return;c.beginPath();c.moveTo(r[0].x,r[0].y);c.lineTo(t[0].x,t[0].y);for(let i=1;i<n;i++){const m={x:(t[i-1].x+t[i].x)/2*.72+(r[i-1].x+r[i].x)/2*.28,y:(t[i-1].y+t[i].y)/2*.72+(r[i-1].y+r[i].y)/2*.28};c.quadraticCurveTo(m.x,m.y,t[i].x,t[i].y);}for(let i=n-1;i>=0;i--)c.lineTo(r[i].x,r[i].y);c.closePath();c.fillStyle=C.fin[1];c.fill();edge(1.6);for(let i=0;i<n;i++){c.strokeStyle=i%2?C.fin[2]:C.fin[0];c.lineWidth=1.3;c.beginPath();c.moveTo(r[i].x,r[i].y);c.lineTo(r[i].x+(t[i].x-r[i].x)*.86,r[i].y+(t[i].y-r[i].y)*.86);c.stroke();}};
  // ---- coils that break the water round it, and the tail ----
  const cir=(t,h,r,R)=>[Math.cos(t)*(R||20),Math.sin(t)*(R||20),h,r];
  for(const [t0,t1,H,r] of [[1.35,2.75,12,6.6],[3.3,4.55,10,5.4]]){const w=Math.sin(now*1.5+t0)*1.2,q=[];for(let i=0;i<=6;i++){const k=i/6;q.push(cir(t0+(t1-t0)*k,Math.sin(k*3.1416)*(H+w)-1,r-k*.8));}const m=q[3];add(dep(m[0],m[1]),()=>{const T=m[0]*fr+m[1]*sd>=0?C.sk:C.far,R=[],P=[];for(let i=1;i<6;i++){R.push([q[i][0],q[i][1],q[i][2]+q[i][3]*.7]);P.push([q[i][0]*1.02,q[i][1]*1.02,q[i][2]+q[i][3]+4.6-(Math.abs(3-i))*1.2]);}web(R,P);tube(flow(q,3),T,1.4);foam(q[0][0],q[0][1],r+1.6);foam(q[6][0],q[6][1],r+.8);});}
  {const w=Math.sin(now*2)*2,q=[cir(5.1,-1,4.4),cir(5.3,7,4),cir(5.55,14+w*.4,3),cir(5.7,20+w,1.8)],e=q[3];add(dep(e[0],e[1]),()=>{const l=Math.hypot(fr,sd)||1,ca=-sd/l,sa=fr/l,f=(s,u)=>[e[0]+ca*s,e[1]+sa*s,e[2]+u];for(const s of [-1,1])web([f(0,-1),f(0,0),f(0,1)],[f(s*13,4+w),f(s*11,9+w),f(s*4.4,8)],1);tube(flow(q,4),e[0]*fr+e[1]*sd>=0?C.sk:C.far,1.3);foam(q[0][0],q[0][1],5.6);});}

  // ---- the neck: a tall S, cream in front ----
  const hd=[14-rear*9+str*17,sw*1.3,43+rear*9-str*19],N=[[-5,0,-1,11],[-9-rear*2,0,12,10.6],[-6-rear*5+str*5,sw*.4,25-str*3,9],[2-rear*8+str*11,sw,37+rear*6-str*12,7.6],[hd[0]-3,hd[1],hd[2],6.8]],q=flow(N,5);
  const fwd=i=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],x=b[0]-a[0],h=b[2]-a[2],l=Math.hypot(x,h)||1;return [h/l,-x/l];}; // which way the belly faces
  const D=dep(2,0);
  const belly=()=>{const l=q.map((v,i)=>{const [a,h]=fwd(i);return [v[0]+a*v[3]*.44,v[1],v[2]+h*v[3]*.44,v[3]*.62];}).slice(2);tube(l,C.bel,.5);c.strokeStyle='rgba(170,100,50,.65)';c.lineWidth=1.2;for(let i=1;i<l.length-1;i+=2){const v=l[i],a=pt(v[0]+v[3]*.7,v[1]-v[3]*.8,v[2]+1),m=pt(v[0]+v[3]*1.05,v[1],v[2]-.8),b=pt(v[0]+v[3]*.7,v[1]+v[3]*.8,v[2]+1);c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(m.x,m.y,b.x,b.y);c.stroke();}};
  const crest=()=>{const R=[],T=[];for(let i=4;i<q.length-1;i+=3){const v=q[i],[a,h]=fwd(i),k=Math.sin((i-2)/(q.length-1)*3.1);R.push([v[0]-a*v[3]*.7,v[1],v[2]-h*v[3]*.7]);T.push([v[0]-a*(v[3]+4+k*7)-2,v[1]+Math.sin(now*2+i)*.6,v[2]-h*(v[3]+4+k*7)+4]);}web(R,T,1);};
  add(D,()=>{if(back)belly();else crest();tube(q,C.sk,1.6);
    // scales on the flanks
    c.strokeStyle='rgba(8,60,90,.5)';c.lineWidth=1.2;for(let i=2;i<q.length-2;i+=2)for(const b of [-1,1]){const v=q[i],[a,h]=fwd(i);if(-a*.3*fr+b*sd<.1&&Math.abs(sd)>.2)continue;for(const k of [.1,-.5]){const o=pt(v[0]+a*v[3]*k,v[1]+b*v[3]*.86,v[2]+h*v[3]*k+(k<0?1.6:0));c.beginPath();c.arc(o.x,o.y,2.1,.2,2.9);c.stroke();}}
    if(back)crest();else belly();foam(-5,0,12.4);});

  // ---- the head ----
  const pit=str*.42-rear*.3,cp=Math.cos(pit),sp=Math.sin(pit),B=(a,b,h)=>[hd[0]+a*cp+h*sp,hd[1]+b,hd[2]-a*sp+h*cp],BP=(a,b,h)=>pt(...B(a,b,h)),T=(l,cols,w)=>tube(flow(l.map(v=>[...B(v[0],v[1],v[2]),v[3]]),4),cols,w);
  add(D+(fr>0?16:-10)+str*6,()=>{const near=sd>=0?1:-1,
    fin=b=>web([[ -1,b*5.6,4],[-2,b*6.2,1.6],[-2,b*6.2,-1],[-1,b*5.6,-3.4]].map(v=>B(...v)),[[-1,b*14,16],[-7,b*19,8.6],[-13,b*18,-.4],[-13,b*12.6,-8]].map(v=>B(v[0],v[1]+Math.sin(now*2.2)*b*.8,v[2]))),
    horn=b=>T([[-2,b*3.8,5,2.5],[-7,b*6,9.4,2.1],[-14,b*7,13,1.4],[-20,b*5.6,19,.4]],C.horn,1.2);
    if(fr>-.2){fin(-1);fin(1);horn(-near);horn(near);}
    const jaw=()=>{T([[0,0,-4-gp*.2,4.8],[7,0,-5.4-gp*.7,3.9],[13.6,0,-4.6-gp*1.25,2.5]],C.bel,1.4);if(gp>1.6&&fr>-.6){T([[4,0,-3.4-gp*.36,3.4],[11,0,-3.6-gp*.7,2]],['#7a1c30','#c43a4c','#ff8a8a'],.4);}
      if(fr>-.6)for(const b of [-1,1])for(const a of [8,11.4])spike(B(a-1,b*(3.2-(a-8)*.25),-3-gp*(.5+a*.05)),B(a+1,b*(3.2-(a-8)*.25),-3-gp*(.5+a*.05)),B(a+.2,b*(3.1-(a-8)*.25),-.6-gp*(.42+a*.04)),[OL,'#fff6dc','#fff'],.9);};
    jaw();T([[-4,0,1,7],[2,0,1.6,7.2],[8,0,0,5.4],[13,0,-1,4.6],[16,0,-1.4,3.8]],C.sk,1.5);
    if(fr>-.6)for(const b of [-1,1])for(const [a,s] of [[9.4,3],[12.6,3.6],[16.4,4.4]]){const w=a<16?4:2.4;spike(B(a-1.1,b*w,-3.2),B(a+1.1,b*w,-3.2),B(a+.2,b*w*.96,-3.2-s),[OL,'#fff6dc','#fff'],1);}
    // a ridge down the snout, nostrils
    if(fr>-.3){for(const [a,h] of [[1,8.4],[5.4,7],[9.4,4.8]])spike(B(a-1.6,0,h-2),B(a+1.6,0,h-2),B(a-2.4,0,h+3.4),C.fin,1.1);for(const b of [-1,1]){const o=BP(17.4,b*2,.8);c.fillStyle=OL;c.beginPath();c.ellipse(o.x,o.y,1.1,.75,0,0,7);c.fill();}}
    for(const b of [-1,1]){if(dep(5,b*6)<-1.5)continue;const P=(a,bb,h)=>BP(a,b*bb,h),e=P(6.4,5.6,3);glow(e,10,.55);trace([P(9.4,4.2,1.8),P(4.4,6.8,5.4),P(3,6.6,2.4),P(6.6,5.8,.8)]);c.fillStyle='#ffe85a';c.fill();edge(1.5);c.fillStyle='#0a2440';c.beginPath();c.ellipse(e.x,e.y,.95,2.1,0,0,7);c.fill();puff({x:e.x-.8,y:e.y-1},.7,'#fff');trace([P(10.6,3.4,2.8),P(3,7.2,7.2),P(2,6.8,8.6),P(9.6,3.2,5)]);c.fillStyle=C.sk[0];c.fill();edge(1.4);
      // long whiskers
      const w0=P(15.4,3.6,-1.6),s1=Math.sin(now*1.8+b)*2,w1=P(20,11,2+s1),w2=P(13,17,-6+s1),w3=P(10,20,-15+s1*1.4);for(const [w,col] of [[3.2,OL],[1.7,C.horn[1]]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(w0.x,w0.y);c.bezierCurveTo(w1.x,w1.y,w2.x,w2.y,w3.x,w3.y);c.stroke();}}
    if(fr<=-.2){horn(near);horn(-near);fin(-1);fin(1);}});
  add(95,()=>{for(let i=0;i<9;i++){const t=(now*.4+i*.31)%1,v=pt(Math.cos(i*2.4)*24,Math.sin(i*2.4)*24,Math.sin(t*3.1416)*13);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);drop(v,1.2+i%3*.5,i%2?'#ffffff':'#9ce4ff');}
    if(str>.15)for(let i=0;i<14;i++){const a=i/14*6.283,k=.6+(i*7%5)/7,v=pt(hd[0]+16+Math.cos(a)*(5+str*13)*k,hd[1]+Math.sin(a)*(5+str*15)*k,Math.max(2,hd[2]-14)+Math.sin(i*2.7)*9);c.globalAlpha=B3.ga*str;drop(v,1.8+i%3*.9,i%2?'#ffffff':'#8edcff');}c.globalAlpha=B3.ga;});
  done();c.restore();return 0;}
for(const id in BK_ROYAL)BOSS3D[id].own=(p,o)=>drawRoyal(p,BK_ROYAL[id],o);
BOSS3D.krakenmatron.own=drawKraken;BOSS3D.leviathan.own=drawLeviathan;
Object.assign(B3_TOP,{paleregent:78,hollowking:80,barrowqueen:80,krakenmatron:70,leviathan:78});
Object.assign(BK_LIT,{paleregent:160,hollowking:150,barrowqueen:140,krakenmatron:150,leviathan:180});
