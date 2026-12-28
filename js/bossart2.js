"use strict";
/* ================= Ignarok and Astrael drawn anew (owner: "make them pretty, check every detail") =================
   With the tools of js/wyrmart.js (bossKit): one outline round each part, three flat tones, clear colours.
     Ignarok  the Molten King: a body of living lava held together by slabs of black rock, great gauntlets of stone, curved
              horns, a gold crown that burns, a mane of fire down his back
     Astrael  the Fallen Star: a small bright figure in a gown that turns to night sky at the hem, silver hair, a pair of
              great white wings and a lower pair gone dark, a broken star for a halo
   Same attacks (B3_ATK), same size class, same numbers: looks only. Original artwork, drawn in code. */
const BK_IGN={OL:'#1a0a10',rock:['#231420','#4a3038','#8a6460'],rockF:['#1c1018','#38242c','#604448'],mag:['#c42c10','#ff7a1c','#ffd850'],gold:['#a8641a','#f4b63a','#fff0a0'],horn:['#3a2028','#7a4a44','#ffb060'],glow:'255,120,30',shade:'rgba(20,6,8,.34)'};
function drawMoltenKing(p,O){const C=BK_IGN,G=bossKit(p,C,O,1.3),{c,Z,OL,fr,sd,mv,ph,idle,br,pt,dep,add,trace,edge,glow,flow,tube,spike,raise,slam,done}=G,nr=sd>=0?1:-1;
  const beat=.75+.25*Math.sin(now*2.4)+slam*.3,bob=mv?Math.abs(Math.sin(ph))*1.6:br*.5,ln=slam*7-raise*3,H=16+bob-slam*4; // ln: how far he leans in
  // a slab of rock: uneven outline, a lit upper-left face, a dark lower-right one, and seams of lava
  const rock=(a,b,h,r,seed,T,seams,sy)=>{const o=pt(a,b,h),R=r*Z,q=[],rd=seeded(seed),n=9;for(let i=0;i<n;i++){const an=i/n*6.2832+rd()*.3,k=R*(.9+rd()*.2);q.push({x:o.x+Math.cos(an)*k,y:o.y+Math.sin(an)*k*(sy||.94)});}
    T=T||C.rock;trace(q);c.fillStyle=T[1];c.fill();edge(2.6);const m={x:o.x-R*.06,y:o.y-R*.02};
    c.fillStyle=T[0];trace([q[0],q[1],q[2],q[3],{x:m.x-R*.1,y:m.y+R*.34},{x:m.x+R*.4,y:m.y+R*.1}]);c.fill();c.fillStyle=T[2];trace([q[5],q[6],q[7],{x:m.x+R*.16,y:m.y-R*.42},{x:m.x-R*.42,y:m.y-R*.12}]);c.fill();
    if(seams!==0){const sm=[];for(let s=0;s<(seams||2);s++){const an=rd()*6.28;let X=o.x+Math.cos(an)*R*.72,Y=o.y+Math.sin(an)*R*.66;const l=[{x:X,y:Y}];for(let i=0;i<3;i++){X+=(o.x-X)*.42+(rd()-.5)*R*.6;Y+=(o.y-Y)*.42+(rd()-.5)*R*.6;l.push({x:X,y:Y});}sm.push(l);}
      glow(o,R*.8,.28*beat);for(const [w,col] of [[3,'#ff5a14'],[1.4,'#ffe27a']]){c.strokeStyle=col;c.lineWidth=w;for(const l of sm){trace(l,1);c.stroke();}}}
    return o;};
  // a tongue of flame from a point, three colours, never the same twice
  const flame=(o,h,w,seed)=>{const t=now*6+seed;for(const [k,col] of [[1,'#ff5418'],[.7,'#ffa028'],[.4,'#fff0a0']]){const HH=h*Z*k*(.88+.14*Math.sin(t*1.3)),W=w*Z*k,tx=o.x+Math.sin(t)*W*.55;c.fillStyle=col;c.beginPath();c.moveTo(o.x-W,o.y);c.bezierCurveTo(o.x-W*1.25,o.y-HH*.42,tx-W*.1,o.y-HH*.55,tx,o.y-HH);c.bezierCurveTo(tx+W*.35,o.y-HH*.6,o.x+W*1.25,o.y-HH*.42,o.x+W,o.y);c.quadraticCurveTo(o.x,o.y+W*.7,o.x-W,o.y);c.closePath();c.fill();}};
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(2,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle=C.shade;c.beginPath();c.arc(0,0,27*Z,0,7);c.fill();glow({x:0,y:0},36*Z,.3*beat);c.restore();
    // the ground cracks and glows under him
    c.strokeStyle='rgba(255,120,30,.75)';c.lineWidth=1.5;for(let i=0;i<7;i++){const a=i/7*6.283+.3,q=[pt(Math.cos(a)*9,Math.sin(a)*9,0),pt(Math.cos(a+.16)*16,Math.sin(a+.16)*16,0),pt(Math.cos(a-.05)*(21+i%3*3),Math.sin(a-.05)*(21+i%3*3),0)];trace(q,1);c.stroke();}}
  // legs: short and heavy
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,l=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*4:0,f=s*5.6,T=b===nr||Math.abs(sd)<.35?C.rock:C.rockF;
    add(dep(-3,b*9)-1,()=>{tube(flow([[-3,b*7,H+2,6.4],[-1+f*.5,b*9,H*.55+l*.5,6]],3),C.mag,1.3);rock(-1+f*.55,b*9.4,H*.62+l*.6,6.8,31+b,T,1);rock(f+1.4,b*9.6,4+l,7,41+b,T,1,.72);for(const k of [-1,0,1])spike([f+5.4,b*9.6+k*3.6-1.5,3.4+l],[f+5.4,b*9.6+k*3.6+1.5,3.4+l],[f+10.4,b*9.6+k*4.2,.8+l],C.rock,1.1);});}
  // the mane of fire down his back
  add(dep(-13,0)-1,()=>{for(let i=0;i<4;i++)flame(pt(ln*.3-9-i*1.6,0,H+30-i*7),15-i*2.4,5.4-i*.5,i*3);});
  // the body: living lava, with plates of rock grown over it
  add(dep(0,0),()=>{const o=tube(flow([[-3,0,H+1,10],[-1+ln*.4,0,H+11,11.4],[ln*.8,0,H+22+br*.3,14]],4),C.mag,1.5);const v=o[1];glow(v,24*Z,.5*beat);
    // slow bubbles of light in the lava
    c.fillStyle='rgba(255,246,190,.85)';for(let i=0;i<5;i++){const t=(now*.3+i*.21)%1,q=pt(6+ln*.4,Math.sin(i*2.6)*7,H+t*20);if(fr<-.2)break;c.globalAlpha=B3.ga*Math.sin(t*3.14)*.9;c.beginPath();c.arc(q.x,q.y,1.2+i%3*.5,0,7);c.fill();}c.globalAlpha=B3.ga;});
  add(dep(-9,0)-.5,()=>{rock(ln*.7-7,0,H+27,12.4,7,fr<0?C.rock:C.rockF,3);});
  for(const b of [-1,1]){add(dep(5,b*7)+1,()=>{rock(ln*.8+6,b*6.4,H+24,8.2,11+b,b===nr||Math.abs(sd)<.35?C.rock:C.rockF,2);});
    add(dep(3,b*9)+.5,()=>{rock(ln*.5+2,b*9,H+11,5.4,15+b,b===nr?C.rock:C.rockF,1);rock(ln*.4,b*7.4,H+3.4,5,17+b,b===nr?C.rock:C.rockF,0);});}
  // a belt of gold with a burning gem: he is a king
  add(dep(9,0)+1.4,()=>{if(fr<-.25)return;const q=[];for(let i=-5;i<=5;i++){const t=i/5*1.35;q.push(pt(-1+Math.cos(t)*11.6,Math.sin(t)*11.6,H+5.4-Math.cos(t)*1.2));}trace(q,1);edge.line(6.4);c.strokeStyle=C.gold[1];c.lineWidth=4;trace(q,1);c.stroke();c.strokeStyle=C.gold[2];c.lineWidth=1.1;trace(q.map(v=>({x:v.x,y:v.y-1.2})),1);c.stroke();const g=pt(11,0,H+4.2);c.beginPath();c.arc(g.x,g.y,4.4,0,7);c.fillStyle=C.gold[1];c.fill();edge(1.5);glow(g,10,.8);c.fillStyle='#fff2a8';c.beginPath();c.moveTo(g.x,g.y-3);c.lineTo(g.x+2.4,g.y);c.lineTo(g.x,g.y+3);c.lineTo(g.x-2.4,g.y);c.closePath();c.fill();});

  // ---- arms: lava held in great gauntlets; both go up, then come down together ----
  const mix=(A,B,D)=>A.map((v,i)=>v+(B[i]-v)*raise+(D[i]-v)*slam);
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*5:Math.sin(now*1.3+b)*.7,T=b===nr||Math.abs(sd)<.35?C.rock:C.rockF,sh=[ln*.8,b*17,H+27],el=mix([4+sw*.5,b*24,H+13],[5,b*24,H+37],[16,b*20,H+12]),fs=mix([12+sw,b*21,8+(mv?Math.max(0,sw)*.5:0)],[9,b*13,H+55],[27,b*9,6]),fd=[(el[0]+fs[0])/2,(el[1]+fs[1])/2,(el[2]+fs[2])/2];
    add(dep(6+slam*10,b*19)+(fr>0?3:-3)+raise*8,()=>{tube(flow([[...sh,7],[...el,5.6],[...fd,6]],3),C.mag,1.4);
      // the shoulder: a boulder with spikes and a flame
      const o=rock(sh[0],sh[1],sh[2]+2,10,21+b,T,2);for(const [da,db,l] of [[-5,2,9],[0,4.6,11],[5,2,9]])spike([sh[0]+da+2.6,sh[1]+b*db,sh[2]+8.4],[sh[0]+da-2.6,sh[1]+b*db,sh[2]+8.4],[sh[0]+da*1.4,sh[1]+b*(db+4.4),sh[2]+8+l],C.horn,1.2);
      rock(el[0],el[1],el[2],6.2,25+b,T,0);rock(fd[0],fd[1],fd[2]+1,8,27+b,T,2);
      // a gold band at the wrist, then the fist with glowing knuckles
      const w=pt(...fd.map((v,i)=>v+(fs[i]-v)*.55)),d=pt(...fs),an=Math.atan2(d.y-w.y,d.x-w.x);c.save();c.translate(w.x,w.y);c.rotate(an);c.fillStyle=C.gold[1];c.beginPath();c.ellipse(0,0,3.2,9,0,0,7);c.fill();edge(1.5);c.fillStyle=C.gold[2];c.beginPath();c.ellipse(-.6,-3.6,1.2,3.6,0,0,7);c.fill();c.restore();
      const f=rock(fs[0],fs[1],fs[2],9,29+b,T,0);glow(f,13*Z,.4*beat+raise*.5+slam*.5);for(let i=0;i<4;i++){const k=pt(fs[0]+6.4,fs[1]+(i-1.5)*3.6,fs[2]+1.6);if(fr<-.3)break;c.fillStyle='#ff7a1c';c.beginPath();c.ellipse(k.x,k.y,2.1,2.5,0,0,7);c.fill();edge(1);c.fillStyle='#ffe88a';c.beginPath();c.arc(k.x-.4,k.y-.6,.95,0,7);c.fill();}
      if(raise>.3||slam>.2)flame({x:f.x,y:f.y-4},14*Math.max(raise,slam),6,b*7);});}

  // ---- the head: low between the shoulders, horned and crowned ----
  const ha=ln*1.1+12,hh=H+31+raise*3-slam*3+(mv?Math.sin(ph*2)*.5:idle*.4),hp=(a,b,v)=>[ha+a,b,hh+v],jw=1.4+Math.max(0,idle)*.6+raise*3+slam*2;
  add(dep(14,0)+(fr>0?9:-14),()=>{
    const horn=b=>{const q=flow([[...hp(-1,b*6,3),3.4],[...hp(-1,b*12,5),2.9],[...hp(1,b*16,11),2.1],[...hp(3,b*15,18),.5]],4);tube(q,C.horn,1.3);const e=pt(...hp(3,b*15,18));glow(e,6,.6);for(let i=2;i<9;i+=3){const v=pt(q[i][0],q[i][1],q[i][2]),r=q[i][3]*Z;c.strokeStyle='rgba(26,10,16,.55)';c.lineWidth=1;c.beginPath();c.moveTo(v.x-r*.7,v.y-r*.5);c.lineTo(v.x+r*.5,v.y+r*.7);c.stroke();}};
    const far=sd>=0?-1:1;horn(far);if(Math.abs(sd)<.35||fr<0)horn(-far);
    if(fr<=.1)crown();
    // jaw, mouth of fire, then the skull over it
    tube([[...hp(.5,0,-5-jw),5],[...hp(5,0,-5.4-jw),4.4]],C.rock,1.4);
    if(fr>-.3){const m=[hp(6.4,5,-2),hp(8.6,0,-1.6),hp(6.4,-5,-2),hp(6.6,-3.8,-4.4-jw),hp(8.8,0,-4.8-jw),hp(6.6,3.8,-4.4-jw)].map(v=>pt(...v));trace(m);c.fillStyle='#ff8a1e';c.fill();edge(1.2);const g=pt(...hp(8,0,-3-jw*.5));glow(g,9+jw*2,.8);c.fillStyle='#fff3b0';c.beginPath();c.ellipse(g.x,g.y,3.6,.9+jw*.4,0,0,7);c.fill();
      for(const b of [-3.4,-1.2,1.2,3.4])spike(hp(8-Math.abs(b)*.3,b-1,-1.4),hp(8-Math.abs(b)*.3,b+1,-1.4),hp(8.6-Math.abs(b)*.3,b,-4.2),[OL,'#ffeec0','#fff'],.9);for(const b of [-2.6,2.6])spike(hp(8,b-1.2,-4.4-jw),hp(8,b+1.2,-4.4-jw),hp(8.6,b,-.6-jw),[OL,'#ffeec0','#fff'],.9);}
    tube([[...hp(-1.5,0,1.4),7.4],[...hp(2.4,0,1),7]],C.rock,1.5);
    if(fr>-.35){// the brow and the eyes
      for(const b of [-1,1]){if(dep(5,b*4)<-.5)continue;const e=pt(...hp(8.2,b*3.5,1.2)),i0=pt(...hp(9.4,b*.8,2.4)),o0=pt(...hp(6.4,b*7,5.4)),i1=pt(...hp(9,b*.8,5.2)),o1=pt(...hp(5.6,b*7,8));glow(e,9,.9);trace([pt(...hp(8.8,b*1.2,1.4)),pt(...hp(7.4,b*6,3.4)),pt(...hp(7.4,b*5.4,.4)),pt(...hp(8.6,b*2.4,-.4))]);c.fillStyle='#ffe45a';c.fill();edge(1.2);c.fillStyle='#fffbe0';c.beginPath();c.arc(e.x,e.y,1.1,0,7);c.fill();trace([i0,o0,o1,i1]);c.fillStyle=C.rock[1];c.fill();edge(1.3);c.strokeStyle=C.rock[2];c.lineWidth=1.1;c.beginPath();c.moveTo(i1.x,i1.y+.8);c.lineTo(o1.x,o1.y+.8);c.stroke();}
      const n=pt(...hp(9.6,0,-.2));c.fillStyle=OL;for(const s of [-1,1]){c.beginPath();c.ellipse(n.x+s*1.3,n.y,.7,1,0,0,7);c.fill();}
      const q=[hp(8.8,-1.4,6),hp(9,.4,4.2),hp(8.8,1.6,6.4)].map(v=>pt(...v));c.strokeStyle='#ffb040';c.lineWidth=1.2;trace(q,1);c.stroke();}
    if(Math.abs(sd)>=.35&&fr>=0)horn(-far);
    if(fr>.1)crown();
    // the crown: a gold band, five points, a gem, and fire inside it
    function crown(){const R=6.8,z0=7,ring=(z,k)=>{const q=[];for(let i=0;i<20;i++){const t=i/20*6.2832;q.push(pt(...hp(-.6+Math.cos(t)*R*(k||1),Math.sin(t)*R*(k||1),z)));}return q;},lo=ring(z0),hi=ring(z0+3.4,1.08);
      const pts=(front)=>{for(let i=0;i<8;i++){const t=(i+.5)/8*6.2832,d=Z*(Math.cos(t)*fr+Math.sin(t)*sd);if((d>=0)!==front)continue;const A=t-.36,B=t+.36,a=pt(...hp(-.6+Math.cos(A)*R*1.08,Math.sin(A)*R*1.08,z0+3)),b=pt(...hp(-.6+Math.cos(B)*R*1.08,Math.sin(B)*R*1.08,z0+3)),e=pt(...hp(-.6+Math.cos(t)*R*1.28,Math.sin(t)*R*1.28,z0+(i%2?8.6:11.4)));trace([a,e,b]);c.fillStyle=front?C.gold[1]:C.gold[0];c.fill();edge(1.2);if(front){c.fillStyle=C.gold[2];trace([a,e,{x:(a.x*2+b.x)/3,y:(a.y*2+b.y)/3}]);c.fill();c.fillStyle='#ff5a2a';c.beginPath();c.arc(e.x,e.y,1.25,0,7);c.fill();edge(.8);}}};
      pts(false);const f=pt(...hp(-.6,0,z0+3));glow({x:f.x,y:f.y-8},17,.6);flame({x:f.x-4,y:f.y},13,3.4,1);flame({x:f.x+4,y:f.y},12,3.2,4);flame(f,19,4.8,8);
      const fl=lo.map((v,i)=>[v,hi[i]]).filter((v,i)=>Math.cos(i/20*6.2832)*fr+Math.sin(i/20*6.2832)*sd>=-.12).sort((A,B)=>A[0].x-B[0].x);if(fl.length>2){trace([...fl.map(v=>v[0]),...fl.map(v=>v[1]).reverse()]);c.fillStyle=C.gold[1];c.fill();edge(1.5);c.strokeStyle=C.gold[2];c.lineWidth=1;trace(fl.map(v=>({x:v[1].x,y:v[1].y+1.4})),1);c.stroke();}
      pts(true);if(fr>.2){const g=pt(...hp(6.4,0,z0+1.7));c.fillStyle='#ff3a2a';c.beginPath();c.ellipse(g.x,g.y,2,1.7,0,0,7);c.fill();edge(1);c.fillStyle='#fff';c.beginPath();c.arc(g.x-.6,g.y-.5,.55,0,7);c.fill();}}});
  add(90,()=>{for(let i=0;i<10;i++){const t=(now*.45+i*.31)%1,v=pt(-10+i*2.8,Math.sin(i*2.1)*17,H+14+t*44);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);c.fillStyle=i%2?'#ffd860':'#ff7a24';c.beginPath();c.arc(v.x+Math.sin(now*2+i)*2.4,v.y,1.9-t,0,7);c.fill();}
    if(slam>.25)for(let i=0;i<9;i++){const a=i/9*6.283,q=pt(26+Math.cos(a)*(8+slam*11),Math.sin(a)*(8+slam*15),2+Math.sin(i*2.7)*3+slam*8);c.globalAlpha=B3.ga*slam;c.fillStyle=i%2?'#4a3038':'#ff8a24';c.beginPath();c.arc(q.x,q.y,2.6,0,7);c.fill();edge(1);}c.globalAlpha=B3.ga;});
  done();c.restore();return H;}

/* ---- Astrael ---- */
const BK_AST={OL:'#2a2152',skin:['#e0aa9a','#ffdccb','#fff3ea'],cloth:['#a99ad8','#efe8ff','#ffffff'],hair:['#8f8ac8','#d9dcff','#ffffff'],gold:['#b87a20','#ffd257','#fff6c4'],night:['#1c1650','#3a2f8c','#7a6ce0'],glow:'255,226,130',shade:'rgba(12,8,40,.3)'};
function drawFallenStar(p,O){const C=BK_AST,G=bossKit(p,C,O,1.3),{c,Z,OL,fr,sd,mv,ph,idle,pt,dep,add,trace,edge,glow,flow,tube,raise,slam,done}=G,nr=sd>=0?1:-1;
  const F=9+Math.sin(now*1.5)*1.6+raise*3,ln=(mv?2.4:0)+slam*4.6-raise*1.4,tr=mv?4.5:1.2,sway=Math.sin(now*1.4);
  const star=(x,y,r,col,n,a0,ol)=>{c.beginPath();for(let i=0;i<n*2;i++){const a=(a0||-1.5708)+i*Math.PI/n,q=i%2?r*(n===4?.3:.46):r;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();c.fillStyle=col;c.fill();if(ol)edge(ol);};
  c.save();c.lineJoin='round';c.lineCap='round';
  // her shadow, and a ring of small stars turning over the ground
  {const g=pt(0,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);c.fillStyle=C.shade;c.beginPath();c.arc(0,0,17*Z,0,7);c.fill();glow({x:0,y:0},34*Z,.32);c.restore();}
  for(let i=0;i<7;i++){const a=now*.5+i/7*6.2832,A=Math.cos(a)*21,B=Math.sin(a)*21;add(dep(A,B),()=>{const v=pt(A,B,8+Math.sin(now*1.7+i*2)*3);glow(v,7,.5);star(v.x,v.y,i%2?3:4.2,i%2?'#fff6c4':'#ffd257',4,now+i,.9);});}
  add(-70,()=>glow(pt(0,0,F+30),46*Z,.26+raise*.2));

  // ---- wings: long feathers along an arm, then a row of short ones over their roots ----
  const wing=(b,o)=>{const sp=o.lift+sway*.05+raise*.34-slam*.22+(mv?Math.sin(now*3.6)*.09:0),at=(l,q,h)=>{const cr=Math.cos(sp),sr=Math.sin(sp);return [-4-l*o.back+ln*.6,b*(3+l*cr-h*sr),F+o.h+l*sr+h*cr];};
    const arm=[at(0,0,0),at(o.len*.34,0,o.len*.16),at(o.len*.62,0,o.len*.12)],along=t=>{const i=t<.5?0:1,k=(t-i*.5)*2;return arm[i].map((v,j)=>v+(arm[i+1][j]-v)*k);};
    const quill=(t,L,w,ang,cols,flat)=>{const r0=along(t),a=pt(...r0),e=pt(r0[0]-L*.12,r0[1]+b*Math.cos(ang)*L,r0[2]+Math.sin(ang)*L),dx=e.x-a.x,dy=e.y-a.y,l=Math.hypot(dx,dy)||1,W=Math.max(1.3,Math.min(w*Z,l*.26)),nx=-dy/l*W,ny=dx/l*W;
      c.beginPath();c.moveTo(a.x-nx*.35,a.y-ny*.35);c.quadraticCurveTo(a.x+dx*.62-nx*1.1,a.y+dy*.62-ny*1.1,e.x,e.y);c.quadraticCurveTo(a.x+dx*.66+nx*1.1,a.y+dy*.66+ny*1.1,a.x+nx*.35,a.y+ny*.35);c.closePath();if(flat)c.fillStyle=cols[1];else{const g=c.createLinearGradient(a.x,a.y,e.x,e.y);g.addColorStop(0,cols[0]);g.addColorStop(.58,cols[1]);g.addColorStop(1,cols[2]);c.fillStyle=g;}c.fill();edge(1.25);c.strokeStyle=cols[3];c.lineWidth=.8;c.beginPath();c.moveTo(a.x+dx*.2,a.y+dy*.2);c.lineTo(a.x+dx*.82,a.y+dy*.82);c.stroke();};
    for(let i=0;i<o.n;i++){const t=i/(o.n-1);quill(.1+t*.9,o.len*(.52+.5*Math.sin(.35+t*1.3)),3,sp+o.a0+(o.a1-o.a0)*t,o.cols);}
    for(let i=0;i<o.n-1;i++){const t=i/(o.n-2);quill(.06+t*.86,o.len*(.24+.14*t),2.5,sp+o.a0+.12+(o.a1-o.a0)*t,o.cov,1);}
    tube(flow([[...arm[0],2.8],[...arm[1],2.5],[...arm[2],1.5]],4),o.arm,1.1);};
  const W1={len:30,lift:.5,h:27,back:.16,n:7,a0:-1.75,a1:.12,cols:['#ffffff','#f6f0ff','#ffd98a','rgba(150,130,210,.5)'],cov:['#ffffff','#ffffff','#e4dcff','rgba(150,130,210,.4)'],arm:['#b9acdf','#f6f1ff','#ffffff']},
    W2={len:21,lift:-.18,h:22,back:.22,n:5,a0:-1.35,a1:-.1,cols:['#6f60cc','#40339a','#1f1858','rgba(170,160,255,.5)'],cov:['#9a8cf0','#7565d6','#43369c','rgba(210,204,255,.4)'],arm:C.night};
  for(const b of [-1,1]){add(dep(-5,b*13)*.9-2,()=>wing(b,W2));add(dep(-5,b*13)*.9-1.4,()=>wing(b,W1));}
  // ---- the halo: a broken star, turning slowly behind her head ----
  const hx=ln+1,hz=F+41.5+raise*1.4-slam*1.2;
  add(dep(-7,0)+(fr>0?-4.6:14),()=>{const v=pt(hx-6,0,hz+3),R=13*Z,fx=Math.max(.34,Math.abs(fr)/1.4142);c.save();c.translate(v.x,v.y);c.scale(fx,1);glow({x:0,y:0},R*1.7,(fr>0?.6:.22)+raise*.3);const a0=now*.16;
    for(let i=0;i<8;i++){if(i===2)continue;const a=a0+i*.7854,l=i%2?6.5:12.5;c.save();c.rotate(a);c.beginPath();c.moveTo(R-1.6,-3.2);c.lineTo(R+l*Z*.8,0);c.lineTo(R-1.6,3.2);c.closePath();c.fillStyle=C.gold[1];c.fill();edge(1.2);c.fillStyle=C.gold[2];c.beginPath();c.moveTo(R-1,-1.8);c.lineTo(R+l*Z*.7,0);c.lineTo(R-1,-.2);c.closePath();c.fill();c.restore();}
    for(const [w,col] of [[4.8/G.thin,OL],[2.9,C.gold[1]],[1,C.gold[2]]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,R,a0+1.92,a0+7.48);c.stroke();} // the gap is where the piece broke off
    c.save();c.rotate(a0+1.57);c.translate(R+5+idle,0);c.rotate(.5);c.beginPath();c.moveTo(-2.4,-2.4);c.lineTo(6,0);c.lineTo(-2.4,2.6);c.closePath();c.fillStyle=C.gold[1];c.fill();edge(1.2);c.restore();c.restore();});

  // ---- the gown: white at the waist, night sky at the hem ----
  const N=18,rings=[[25,4.6],[21,6.4],[14,9.2],[7,12],[0,14.4]].map(([h,r],i)=>{const t=1-h/25,q=[];for(let j=0;j<N;j++){const a=j/N*6.2832,fold=i>1?(j%2?.93:1.05):1,wv=t*t*Math.sin(now*2.2+j*1.1)*.9;q.push([Math.cos(a)*r*fold+ln*(1-t)-tr*t*t*2.6+wv,Math.sin(a)*r*fold+sway*t*t*1.6,F+h+(i===4?(j%2?3.2:-2.6)+wv:0)]);}return q;});
  add(dep(-1,0),()=>{const S1=rings.map(r=>r.map(v=>pt(...v))),fc=[];for(let i=0;i<4;i++)for(let j=0;j<N;j++){const k=(j+1)%N,a=(j+.5)/N*6.2832;fc.push({q:[S1[i][j],S1[i][k],S1[i+1][k],S1[i+1][j]],f:Math.cos(a)*fr+Math.sin(a)*sd,i,j});}
    c.beginPath();for(const f of fc){c.moveTo(f.q[0].x,f.q[0].y);for(let i=1;i<4;i++)c.lineTo(f.q[i].x,f.q[i].y);c.closePath();}edge(3);
    const t0=pt(ln,0,F+25).y,t1=pt(0,0,F-2).y+7,g=c.createLinearGradient(0,t0,0,t1);g.addColorStop(0,'#ffffff');g.addColorStop(.3,'#efe6ff');g.addColorStop(.52,'#b39cf0');g.addColorStop(.74,'#5b48b8');g.addColorStop(1,'#231b66');
    c.fillStyle='#1c1650';c.beginPath();for(const f of fc)if(f.f<0&&f.i===3){c.moveTo(f.q[0].x,f.q[0].y);for(let i=1;i<4;i++)c.lineTo(f.q[i].x,f.q[i].y);c.closePath();}c.fill();
    c.fillStyle=g;c.beginPath();const vis=fc.filter(f=>f.f>=-.08);for(const f of vis){c.moveTo(f.q[0].x,f.q[0].y);for(let i=1;i<4;i++)c.lineTo(f.q[i].x,f.q[i].y);c.closePath();}c.fill();c.strokeStyle=g;c.lineWidth=.6;c.stroke();
    for(const f of vis){const a=(f.j+.5)/N*6.2832,sx=(Math.cos(a)*(G.cs-G.sn)-Math.sin(a)*(G.cs+G.sn))/1.4142,k=(f.j%2?.1:0)+Math.max(0,sx)*.24;if(k<.03)continue;trace(f.q);c.fillStyle=`rgba(40,26,110,${k.toFixed(2)})`;c.fill();}
    // stars in the night cloth, and a gold hem
    for(let i=0;i<20;i++){const a=i*2.399,f=Math.cos(a)*fr+Math.sin(a)*sd;if(f<.25)continue;const h=1.5+(i*3.7%11),r=14-h*.42,t=1-h/25,v=pt(Math.cos(a)*r+ln*(1-t)-tr*t*t*2.6,Math.sin(a)*r,F+h),tw=.55+.45*Math.sin(now*3+i*1.7);c.globalAlpha=B3.ga*tw;star(v.x,v.y,i%3?1.5:2.7,i%4?'#ffffff':'#ffe48a',4);}c.globalAlpha=B3.ga;
    const hem=S1[4].map((v,j)=>({v,f:Math.cos(j/N*6.2832)*fr+Math.sin(j/N*6.2832)*sd})).filter(q=>q.f>-.1).sort((A,B)=>A.v.x-B.v.x).map(q=>q.v);trace(hem,1);c.strokeStyle=C.gold[1];c.lineWidth=2;c.stroke();trace(hem.map(v=>({x:v.x,y:v.y-.8})),1);c.strokeStyle=C.gold[2];c.lineWidth=.7;c.stroke();});
  // ---- body: a small waist, a gold sash and collar, a star on the breast ----
  add(dep(ln*.5,0)+.6,()=>{tube(flow([[ln,0,F+24,4.5],[ln,0,F+29,5],[ln+.2,0,F+33.5,5.2]],3),C.cloth,1.3);tube([[ln+.4,0,F+36,2.6],[ln+.7,0,F+38.4,2.4]],C.skin,1);
    const band=(h,r,w)=>{const q=[];for(let j=0;j<=16;j++){const a=j/16*6.2832,f=Math.cos(a)*fr+Math.sin(a)*sd;if(f>-.05)q.push(pt(ln+Math.cos(a)*r,Math.sin(a)*r,h));}q.sort((A,B)=>A.x-B.x);trace(q,1);edge.line(w+1.8);c.strokeStyle=C.gold[1];c.lineWidth=w;trace(q,1);c.stroke();c.strokeStyle=C.gold[2];c.lineWidth=.8;trace(q.map(v=>({x:v.x,y:v.y-w*.2})),1);c.stroke();};
    band(F+25,4.9,2.6);band(F+35.6,4,2);if(fr>-.2){const v=pt(ln+5.4,0,F+31);glow(v,8,.7);star(v.x,v.y,4,C.gold[1],4,-1.5708,1.1);star(v.x,v.y,2,'#ffffff',4);}});
  // ---- arms: open at her sides, up to call a star, then thrown forward ----
  const mix=(A,B,D)=>A.map((v,i)=>v+(B[i]-v)*raise+(D[i]-v)*slam),hands=[];
  for(const b of [-1,1]){const sw=Math.sin(now*1.3+b)*.7,sh=[ln,b*5.4,F+33.4],el=mix([ln+1.5,b*10.4,F+26.6+sw*.4],[ln+2,b*10,F+42],[ln+8,b*7.6,F+31]),hd=mix([ln+6.4,b*13.4,F+22.4+sw],[ln+4,b*5,F+57],[ln+17,b*3.4,F+31]);hands.push(hd);
    add(dep(3+slam*8,b*8)+(fr>0?1:-1)+raise*6,()=>{tube(flow([[...sh,2.7],[...el,2],[...hd,1.6]],4),C.skin,1.15);
      // a loose sleeve from the shoulder, and a gold cuff
      const m=el.map((v,i)=>sh[i]+(v-sh[i])*.72);tube([[...sh,3.4],[...m,3.5]],C.cloth,1.2);const w=pt(...hd.map((v,i)=>el[i]+(v-el[i])*.7));c.fillStyle=C.gold[1];c.beginPath();c.ellipse(w.x,w.y,2.7,2.1,0,0,7);c.fill();edge(1.1);const h=pt(...hd);c.fillStyle=C.skin[1];c.beginPath();c.arc(h.x,h.y,2.5,0,7);c.fill();edge(1.1);
      glow(h,7+raise*8,.45+raise*.4);if(raise<.2&&slam<.2)star(h.x,h.y-5.4-sw,2.6,'#fff3b0',4,now*1.4,.8);});}
  // the star she calls: it grows between her raised hands and flies out with them
  if(raise>.12||slam>.12){const k=Math.max(raise,slam);add(60,()=>{const h=hands[0].map((v,i)=>(v+hands[1][i])/2),v=pt(h[0]+slam*5,h[1],h[2]+5*raise-5*slam);glow(v,24*k*Z,.95*k);star(v.x,v.y,9*k*Z,'#ffd257',8,now*2,1.4);star(v.x,v.y,5.8*k*Z,'#fff8d0',4,now*2);});}

  // ---- hair: a long silver fall behind, the head, the fringe ----
  const back=fr<=0,hair=()=>{for(const [b,w,l] of [[-5.4,2.9,17],[5.4,2.9,17],[-3.6,3.2,22],[3.6,3.2,22],[-1.6,3.4,27],[1.8,3.3,25],[.1,3.2,20]]){const s=Math.sin(now*1.6+b)*1.3;tube(flow([[hx-2.6,b*.9,hz+3,w],[hx-6-tr*.5,b*1.15+s*.3,hz-6,w*.96],[hx-7.6-tr*1.4,b*1.4+s-Math.sign(b)*.6,hz-l*.6,w*.74],[hx-6-tr*2.4,b*1.75+s*1.9,hz-l,.35]],4),C.hair,1);}
    if(back){const o=pt(hx,0,hz),R=7.5*Z;c.beginPath();c.moveTo(o.x-R*1.02,o.y+R*.5);c.bezierCurveTo(o.x-R*1.2,o.y-R*.9,o.x-R*.5,o.y-R*1.14,o.x,o.y-R*1.14);c.bezierCurveTo(o.x+R*.5,o.y-R*1.14,o.x+R*1.2,o.y-R*.9,o.x+R*1.02,o.y+R*.5);edge(2.3);c.quadraticCurveTo(o.x,o.y+R*.9,o.x-R*1.02,o.y+R*.5);c.fillStyle=C.hair[1];c.fill();c.strokeStyle=C.hair[2];c.lineWidth=3;c.beginPath();c.arc(o.x,o.y+R*.05,R*.74,-2.5,-1.2);c.stroke();c.strokeStyle='rgba(120,112,190,.7)';c.lineWidth=1;for(const b of [-.7,-.36,0,.36,.7]){c.beginPath();c.moveTo(o.x+b*R*.3,o.y-R*.95);c.quadraticCurveTo(o.x+b*R*1.2,o.y-R*.3,o.x+b*R*1.15,o.y+R*.6);c.stroke();}}};
  add(dep(-6,0)+(back?16:-3.4),hair);
  add(dep(2,0)+(back?4:14)+raise*2,()=>{const o=pt(hx,0,hz),R=7.4*Z;
    c.fillStyle=back?C.hair[1]:C.skin[1];c.beginPath();c.ellipse(o.x,o.y,R,R*.98,0,0,7);c.fill();edge(2.3);
    if(back){c.fillStyle=C.hair[2];c.beginPath();c.ellipse(o.x-R*.3,o.y-R*.42,R*.5,R*.3,-.4,0,7);c.fill();return;}
    // the face looks the way she goes: everything is set by how far she is turned
    const tn=Math.max(-1,Math.min(1,(G.cs-G.sn)/1.4142)),F1=(b,v)=>{const a=tn*1.08+b;return {x:o.x+Math.sin(a)*R*.94,y:o.y+v*R,w:Math.cos(a)};};
    c.save();c.beginPath();c.arc(o.x,o.y,R-.3,0,7);c.clip();c.fillStyle=C.skin[0];c.globalAlpha=B3.ga*.5;c.beginPath();c.ellipse(o.x+R*.2,o.y+R*1.02,R*1.1,R*.34,0,0,7);c.fill();c.globalAlpha=B3.ga;
    for(const b of [-.44,.44]){const e=F1(b,.16);if(e.w<.12)continue;const w=2.15*Math.max(.45,e.w)*Z*.8,h=3.1*Z*.8;c.fillStyle='#ffffff';c.beginPath();c.ellipse(e.x,e.y,w*1.12,h,0,0,7);c.fill();c.fillStyle='#e8961e';c.beginPath();c.ellipse(e.x+tn*.4,e.y+.3,w*.92,h*.9,0,0,7);c.fill();c.fillStyle='#ffd84a';c.beginPath();c.ellipse(e.x+tn*.4,e.y+h*.34,w*.62,h*.46,0,0,7);c.fill();c.fillStyle='#4a2050';c.beginPath();c.ellipse(e.x+tn*.4,e.y,w*.4,h*.5,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(e.x-w*.32,e.y-h*.42,.95,0,7);c.fill();
      c.strokeStyle=OL;c.lineWidth=1.25/G.thin;c.beginPath();c.moveTo(e.x-w*1.25,e.y-h*.62);c.quadraticCurveTo(e.x,e.y-h*1.32,e.x+w*1.25,e.y-h*.62);c.stroke();
      const k=F1(b*1.45,.52);if(k.w>.1){c.fillStyle='rgba(255,140,150,.42)';c.beginPath();c.ellipse(k.x,k.y,2.2*k.w,1.2,0,0,7);c.fill();}}
    {const m=F1(0,.6);c.strokeStyle='#a04a5a';c.lineWidth=1.1;c.beginPath();if(slam>.2||raise>.4){c.fillStyle='#a04a5a';c.ellipse(m.x,m.y,1.5,1.9,0,0,7);c.fill();}else{c.moveTo(m.x-1.4,m.y);c.quadraticCurveTo(m.x,m.y+.9,m.x+1.4,m.y);c.stroke();}}
    c.restore();
    // the fringe: pointed locks from the crown, and one long lock each side
    const L=[[-1.2,.26],[-.66,-.14],[-.1,-.26],[.44,-.16],[.92,-.02],[1.28,.26]].map(v=>({...F1(v[0],v[1])})),top={x:o.x-tn*R*.16,y:o.y-R*1.1};
    c.beginPath();c.moveTo(o.x-R*1.06,o.y+R*.12);c.bezierCurveTo(o.x-R*1.22,o.y-R*.92,o.x-R*.5,o.y-R*1.24,top.x,top.y);c.bezierCurveTo(o.x+R*.5,o.y-R*1.24,o.x+R*1.22,o.y-R*.92,o.x+R*1.06,o.y+R*.12);
    const V=L.filter(v=>v.w>.12).sort((A,B)=>B.x-A.x);let X=o.x+R*1.06;for(const v of V){const mx=(X+v.x)/2;c.lineTo(mx+.2,o.y-R*.46);c.lineTo(v.x,v.y);X=v.x;}c.lineTo((X+o.x-R*1.06)/2,o.y-R*.4);c.closePath();c.fillStyle=C.hair[1];c.fill();edge(1.1);
    c.strokeStyle=C.hair[2];c.lineWidth=2.4;c.beginPath();c.arc(o.x,o.y+R*.05,R*.82,-2.5,-1.35);c.stroke();c.strokeStyle='rgba(120,112,190,.6)';c.lineWidth=.9;for(const v of V){c.beginPath();c.moveTo(top.x+(v.x-top.x)*.35,top.y+R*.3);c.lineTo(top.x+(v.x-top.x)*.86,top.y+(v.y-top.y)*.74);c.stroke();}
    for(const b of [-1.42,1.42]){const v=F1(b,-.1);if(v.w<-.25)continue;const s=Math.sin(now*1.6+b)*1.2,q=[{x:v.x-2.4,y:v.y},{x:v.x-2,y:v.y+R*1.1},{x:v.x+s,y:v.y+R*1.95},{x:v.x+2.2,y:v.y+R*1.1},{x:v.x+2.4,y:v.y}];c.beginPath();c.moveTo(q[0].x,q[0].y);c.quadraticCurveTo(q[1].x,q[1].y,q[2].x,q[2].y);c.quadraticCurveTo(q[3].x,q[3].y,q[4].x,q[4].y);c.closePath();c.fillStyle=C.hair[1];c.fill();edge(1.3);c.strokeStyle=C.hair[2];c.lineWidth=1.1;c.beginPath();c.moveTo(v.x-.7,v.y+1);c.quadraticCurveTo(v.x-.6,v.y+R,v.x+s*.8,v.y+R*1.6);c.stroke();}
    // a thin circlet with a star
    const d=[-.95,-.5,0,.5,.95].map(b=>F1(b,-.7+Math.abs(b)*.1)).filter(v=>v.w>0);if(d.length>2){trace(d,1);edge.line(2.6);trace(d,1);c.strokeStyle=C.gold[1];c.lineWidth=1.5;c.stroke();const v=F1(0,-.72);if(v.w>.2)star(v.x,v.y,3.6,C.gold[1],4,-1.5708,1);}});
  // star dust falls from her
  add(90,()=>{for(let i=0;i<10;i++){const t=(now*.3+i*.37)%1,v=pt(-8+i*2-tr*t*6,Math.sin(i*2.3)*22,F+38-t*42);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.95;star(v.x+Math.sin(now+i)*2,v.y,i%3?1.6:2.6,i%2?'#ffffff':'#ffe27a',4,i);}c.globalAlpha=B3.ga;});
  done();c.restore();return F;}
BOSS3D.ignarok.own=drawMoltenKing;BOSS3D.astrael.own=drawFallenStar;
Object.assign(B3_TOP,{hrimfang:79,ignarok:88,astrael:97}); // the health bar sits over the crown and the halo
// they shine by themselves: at night the darkness opens round them (js/sky.js stamps a soft hole for each light)
const BK_LIT={cinderwyrm:150,hrimfang:150,ignarok:190,astrael:200};
if(typeof nightLights==='function'){const _nl=nightLights;nightLights=function(){const out=_nl.apply(this,arguments);if(!window.B3_OLDART)for(const m of mobs){const r=!m.dead&&BK_LIT[m.d.id];if(!r)continue;const q=scr(m.x,m.y);if(q.x>-r&&q.x<VW+r&&q.y>-r&&q.y<VH+r*1.5)out.push({x:q.x,y:q.y-70,r});}return out;};}
