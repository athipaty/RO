"use strict";
/* ================= the bird bosses in 3D (v2.3.457, user request: "go next boss") =================
   The four-legged mount bodies cannot fly, so the two great birds get a 3D body of their own, drawn the same way
   (points in the bird's own space, turned to where it faces, set on the iso ground, back to front):
     Skyclaw the Roc        a huge brown eagle with a white head and ruff, a hooked golden beak, fingered wingtips
                            and a white tail; it climbs, then dives on you talons first, raking the air
     Voltaris the Tempest   a storm roc of deep blue with a crest of gold lightning, red eyes, wings that crackle
                            with sparks; it rears back on its wings and calls a bolt down on you
   It hovers above its shadow on slow, heavy wingbeats, turns to face you like the other bosses, and the HP bar,
   see-through, attack timing and scale are the other 3D bosses' (js/boss3d.js). All original artwork, drawn in code. */
function drawBird3d(p,B,O){const L=B.L,OL=B.OL,c=ctx,x=p.x,y=p.y,mv=!!p.moving,key=O.key,th=m3Heading(key,p),cs=Math.cos(th),sn=Math.sin(th);
  const Z=1.12,pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return{x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy};};
  const sideD=b=>pt(0,b,0).d-pt(0,0,0).d,nearB=sideD(1)>=0?1:-1;
  const cm=B3.cur,ba=cm&&cm._b3atk!=null?now-cm._b3atk:9,atk=ba<B3_ATK_DUR?Math.sin(Math.min(1,ba/B3_ATK_DUR)*Math.PI):0;
  // the wingbeat: slow and heavy hovering, quicker as it flies on; the body rises a little on each downstroke
  const fs=mv?4.2:2.9,fp=now*fs+(cm&&cm.ph||0),fl=Math.sin(fp),phi=.5+fl*.55-atk*.45,fold=.84+.16*Math.max(0,-Math.cos(fp));
  const AL=30+Math.sin(fp-1.2)*2.2,up=AL;
  c.save();c.lineJoin='round';c.lineCap='round';
  // its shadow on the ground, smaller and fainter the higher it flies, with the wings' shade either side
  {const g=pt(2,0,0),s=1-(AL-28)*.02;c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(g.x,g.y,22*s*Z,9*s*Z,0,0,7);c.fill();
    c.fillStyle='rgba(0,0,0,.1)';const sp=36*Math.max(.35,Math.cos(phi))*fold;for(const b of [-1,1]){const w=pt(-1,b*sp,0);c.beginPath();c.ellipse(w.x,w.y,13*Z,5*Z,0,0,7);c.fill();}}
  const items=[];const add=(d,fn)=>items.push({d,fn});
  const poly=(pts,fill,stroke,lw)=>{const o=pts.map(q=>pt(q[0],q[1],q[2]));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1.2;c.stroke();}return o;};
  // rounds drawn as one smooth piece: one outline round them all, one light from above (balls with a colour of their own shine alone)
  const group=list=>{const ps=list.map(s=>({s,o:pt(s[0],s[1],s[2])}));c.fillStyle=OL;c.beginPath();for(const q of ps){const r=q.s[3]*Z+1.1;c.moveTo(q.o.x+r,q.o.y);c.arc(q.o.x,q.o.y,r,0,7);}c.fill();
    ps.sort((A,B)=>A.o.d-B.o.d);const pl=ps.filter(q=>!q.s[4]);if(pl.length){let t=1e9,b=-1e9;for(const q of pl){const r=q.s[3]*Z;t=Math.min(t,q.o.y-r);b=Math.max(b,q.o.y+r);}
      const g=c.createLinearGradient(0,t,0,b);g.addColorStop(0,L.light);g.addColorStop(.42,L.body);g.addColorStop(1,L.dark);c.fillStyle=g;c.beginPath();for(const q of pl){c.moveTo(q.o.x+q.s[3]*Z,q.o.y);c.arc(q.o.x,q.o.y,q.s[3]*Z,0,7);}c.fill();}
    for(const q of ps)if(q.s[4]){const r=q.s[3]*Z,o=q.o,g=c.createRadialGradient(o.x-r*.35,o.y-r*.45,r*.1,o.x,o.y,r*1.05);g.addColorStop(0,q.s[6]||'#fff');g.addColorStop(.55,q.s[4]);g.addColorStop(1,q.s[5]||q.s[4]);c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();}};
  // a feather: a long leaf from its root to its tip, outlined, with its shaft down the middle
  const feather=(r0,r1,w,col,shaft)=>{const a=pt(...r0),b=pt(...r1),dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*w*Z/2,ny=dx/l*w*Z/2,mx=a.x+dx*.55,my=a.y+dy*.55;
    c.beginPath();c.moveTo(a.x+nx*.6,a.y+ny*.6);c.quadraticCurveTo(mx+nx*1.3,my+ny*1.3,b.x,b.y);c.quadraticCurveTo(mx-nx*1.3,my-ny*1.3,a.x-nx*.6,a.y-ny*.6);c.closePath();
    c.fillStyle=col;c.fill();c.strokeStyle=OL;c.lineWidth=1;c.stroke();if(shaft){c.strokeStyle=shaft;c.lineWidth=.6;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(mx,my);c.stroke();}};

  // ---- the head: low and forward, eyes under a heavy brow, a hooked beak that gapes as it strikes ----
  const nod=Math.sin(fp-.6)*.8,hu=AL+9.5+nod-(mv?1.5:0)-atk*2.5,H={neck:[14,AL+7],head:[18.5,0,hu],mouth:[25,0,hu-2.5]};
  const headD=pt(18.5,0,hu).d,front=headD>pt(0,0,AL).d+4;

  // ---- wings: a bony arm along the leading edge, coverts, long secondaries, and five fingered primaries at the tip ----
  // (r: out along the wing from the shoulder, a: forward/back) placed on a wing tilted up/down by the beat
  const LE=[[0,4],[11,7.5],[21,6.5],[30,3],[36,-.5]],PRI=[[40,-4],[38.6,-8.5],[36,-12.5],[32.6,-15.5],[28.6,-17]],SEC=[[24,-17],[18,-16.5],[12,-15.5],[6,-13.5],[1,-10]];
  const tips={};
  const wing=b=>{const sh=[5,b*6,AL+5],dk=sideD(b)<0;
    const W=(r,a)=>{const rr=r<11?r:11+(r-11)*fold,ph=phi+(Math.sin(fp-1)*.28+atk*.15)*(rr/38);return [sh[0]+a+(r>11?-(1-fold)*12*(r-11)/29:0),b*(6+rr*Math.cos(ph)),sh[2]+rr*Math.sin(ph)];};
    tips[b]=W(40,-4);
    add(pt(0,b*9,AL).d+(dk?-.6:.6),()=>{const cols=dk?L.wingDk:L.wing;
      // primaries first, fanned like fingers, then the wing over their roots
      for(let i=PRI.length-1;i>=0;i--){const t=PRI[i];feather(W(22+i*.6,1-i*2.2),W(t[0],t[1]),4.4-i*.25,cols[2],cols[3]);}
      const ed=[...LE.map(q=>W(...q)),W(30,-6),...SEC.map(q=>W(...q))].map(q=>pt(...q));
      // the trailing edge scalloped between the secondaries' tips
      c.beginPath();c.moveTo(ed[0].x,ed[0].y);for(let i=1;i<=LE.length;i++)c.lineTo(ed[i].x,ed[i].y);
      for(let i=LE.length+1;i<ed.length;i++){const p0=ed[i-1],p1=ed[i],mx=(p0.x+p1.x)/2,my=(p0.y+p1.y)/2;c.quadraticCurveTo(mx+(p1.y-p0.y)*.18,my-(p1.x-p0.x)*.18,p1.x,p1.y);}c.closePath();
      const g=c.createLinearGradient(ed[1].x,ed[1].y,ed[ed.length-3].x,ed[ed.length-3].y);g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);c.fillStyle=g;c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();
      // the secondaries' edges, and a band of lighter coverts along the arm
      c.strokeStyle=cols[3];c.lineWidth=.7;for(let i=0;i<SEC.length;i++){const s=SEC[i],a=pt(...W(s[0]+1.5,-5)),z=pt(...W(s[0],s[1]+.8));c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}
      const cv=[...LE.slice(0,4).map(q=>W(q[0],q[1]-.6)),...LE.slice(0,4).reverse().map(q=>W(q[0],q[1]-5.5))].map(q=>pt(...q));
      c.beginPath();cv.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.fillStyle=L.covert;c.globalAlpha=B3.ga*.85;c.fill();c.globalAlpha=B3.ga;
      c.strokeStyle=cols[3];c.lineWidth=.6;for(let i=1;i<4;i++){const a=pt(...W(LE[i][0]-2,LE[i][1]-1)),z=pt(...W(LE[i][0]-4,LE[i][1]-5.5));c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}
      // the arm itself, a firm line along the front
      const arm=LE.slice(0,4).map(q=>pt(...W(...q)));c.strokeStyle=OL;c.lineWidth=3.2;c.beginPath();arm.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();c.strokeStyle=cols[0];c.lineWidth=1.6;c.stroke();});};
  wing(-1);wing(1);

  // ---- tail: a fan of long feathers, spread wider as it brakes to strike ----
  {const spread=.55+atk*.5+(mv?0:.1),sw=Math.sin(fp*.5)*.08,n=L.tailN||7;
    add(pt(-12,0,AL).d-.3,()=>{for(let i=0;i<n;i++){const t=i/(n-1)-.5,ang=t*spread+sw,len=(L.tailLen||17)-Math.abs(t)*4;
      const r0=[-10,t*3,AL+.5],r1=[-10-Math.cos(ang)*len,Math.sin(ang)*len*1.3,AL-1.5-Math.abs(t)*1.5+(mv?3:0)];feather(r0,r1,4.6,i%2?L.tail[0]:L.tail[1],L.tail[2]);
      if(L.tailTip){const e=pt(...r1);B3.glow(c,e,3.2,L.tailTip,.75+Math.sin(now*4+i)*.25);}}});}

  // ---- talons: feathered legs hanging under it, toes curled; thrust forward and open as it strikes ----
  for(const b of [-1,1]){add(pt(3,b*3.4,AL-8).d+(sideD(b)<0?-.2:.2),()=>{const fw=atk*9,lo=atk*3,f0=[3.5,b*3.4,AL-5],f1=[5+fw*.6,b*3.8,AL-11+lo],f2=[6.5+fw,b*4,AL-16+lo*2];
      group([[f0[0],f0[1],f0[2]+.6,3,L.leg[0],L.leg[1],L.leg[2]],[(f0[0]+f1[0])/2,b*3.6,(f0[2]+f1[2])/2,2.1,L.leg[0],L.leg[1],L.leg[2]]]);
      const sh=[f1,f2].map(q=>pt(...q));c.strokeStyle=OL;c.lineWidth=3.6;c.beginPath();c.moveTo(sh[0].x,sh[0].y);c.lineTo(sh[1].x,sh[1].y);c.stroke();c.strokeStyle=L.foot;c.lineWidth=2.2;c.stroke();
      const op=.35+atk*1.1+(mv?0:Math.sin(now*1.3+b)*.05);
      for(const [da,db,dh] of [[1,0,0],[.75,.6,0],[.75,-.6,0],[-1,0,.2]]){const t1=[f2[0]+da*3.6*(.6+op*.4),f2[1]+db*3,f2[2]-1.5+op*1.2],t2=[f2[0]+da*(4.6+op*2),f2[1]+db*3.8,f2[2]-3.6+op*2.8+(da<0?1.5:0)];
        const q=[f2,t1,t2].map(v=>pt(...v));c.strokeStyle=OL;c.lineWidth=2.6;c.beginPath();c.moveTo(q[0].x,q[0].y);c.lineTo(q[1].x,q[1].y);c.stroke();c.strokeStyle=L.foot;c.lineWidth=1.4;c.stroke();
        c.strokeStyle='#14100a';c.lineWidth=1.3;c.beginPath();c.moveTo(q[1].x,q[1].y);c.quadraticCurveTo(q[2].x+(q[2].x-q[1].x)*.3,q[1].y+(q[2].y-q[1].y)*.2,q[2].x,q[2].y);c.stroke();}});}

  // ---- body: a deep chest, a strong back, the neck rising into the head ----
  add(pt(0,0,AL).d,()=>{group([[-11,0,AL+.5,5.6],[-5,0,AL+1.4,7.8],[1,0,AL+1.8,8.6],[7,0,AL+2.6,7.8],[11,0,AL+4.4,6.2],[14,0,AL+6.8,5.2,L.neck[0],L.neck[1],L.neck[2]]]);
    // the light along the back, and rows of feathers drawn into the plumage
    const bk=[[-9,0,AL+6],[-3,0,AL+9],[3,0,AL+9.8],[9,0,AL+9]].map(q=>pt(...q));c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=3.4;c.beginPath();bk.forEach((o,i)=>i?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y));c.stroke();
    c.strokeStyle=L.scale;c.lineWidth=.7;for(let i=0;i<5;i++)for(let j=-1;j<=1;j++){const a=-8+i*4.2,o=pt(a,j*4.6*nearB,AL+5.8-Math.abs(j)*2.4);c.beginPath();c.arc(o.x,o.y,2.1,.35,2.8);c.stroke();}
    if(L.chest){const ch=[[12.5,nearB*2,AL+1],[8,nearB*5.8,AL-1.5],[2,nearB*6.2,AL-3.5],[-3,nearB*4,AL-3.8],[4,0,AL-6],[10,0,AL-2]];poly(ch,L.chest,null);}});
  // the head and beak
  const drawHead=()=>{group([[17.6,0,hu-.4,5.6,L.head[0],L.head[1],L.head[2]],[20.4,0,hu-.6,4.2,L.head[0],L.head[1],L.head[2]]]);
    const gape=.4+atk*3.4+(L.gape?L.gape(cm):0);
    // lower mandible, then the hooked upper one over it
    poly([[20.6,1.5,hu-1.6],[25,0,hu-3.2-gape],[20.6,-1.5,hu-1.6]],L.beakDk,OL,1);
    if(gape>1.2){const m=[[21.4,0,hu-1.6],[24.6,0,hu-2.4],[24,0,hu-2.6-gape*.8]].map(q=>pt(...q));c.fillStyle=L.mouth||'#5a1010';c.beginPath();m.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();c.fill();}
    poly([[20.2,2,hu+1.6],[24,.9,hu+1],[27.2,0,hu-1.2],[27,0,hu-3.4],[25.6,0,hu-2.4],[22,1.4,hu-1.4],[22,-1.4,hu-1.4],[24,-.9,hu+1],[20.2,-2,hu+1.6]],L.beak,OL,1.1);
    {const a=pt(22,0,hu+.8),z=pt(26.6,0,hu-1.4);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=.8;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();}
    {const n=pt(22.2,nearB*1.2,hu+.6);c.fillStyle=OL;c.beginPath();c.ellipse(n.x,n.y,.8,.5,0,0,7);c.fill();}
    // fierce eyes under a jutting brow
    for(const b of [3.3,-3.3]){const o=pt(19.6,b,hu+1.4);if(o.d<headD-.8)continue;c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y,1.7,1.4,0,0,7);c.fill();c.fillStyle='#0c0804';c.beginPath();c.arc(o.x+.2,o.y,.75,0,7);c.fill();
      const b0=pt(17.6,b*1.05,hu+3.4),b1=pt(21.6,b*1.05,hu+2.2);c.strokeStyle=OL;c.lineWidth=1.8;c.beginPath();c.moveTo(b0.x,b0.y);c.lineTo(b1.x,b1.y);c.stroke();
      if(L.eyeGlow)B3.glow(c,o,4.5,L.eyeGlow,.75);}};
  add(front?headD:pt(H.neck[0],0,H.neck[1]).d+.1,drawHead);
  if(B.deco)try{B.deco({add,pt,c,up,H,headD,front,sideD,group,poly,feather,OL,L,mv,fp,fl,phi,atk,tips,nearB});}catch(e){}
  items.sort((A,B)=>A.d-B.d);for(const it of items){try{it.fn();}catch(e){}}
  c.restore();return 1;}

// a crackling line of lightning between two points on screen
function b3Bolt(c,a,b,col,w,seg){const n=seg||6,dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,P=[a];for(let i=1;i<n;i++){const t=i/n,o=(Math.random()-.5)*l*.22;P.push({x:a.x+dx*t+nx*o,y:a.y+dy*t+ny*o});}P.push(b);
  for(const [lw,cl] of [[w+2.4,col],[w,'#ffffff']]){c.strokeStyle=cl;c.lineWidth=lw;c.globalAlpha=B3.ga*(lw>w?.45:1);c.beginPath();P.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();}c.globalAlpha=B3.ga;}

Object.assign(BOSS3D,{
  skyclaw:{bird:true,OL:'#1e1208',
    L:{body:'#7a5434',dark:'#3e2614',light:'#b08a60',neck:['#f0e6d4','#b8a688','#ffffff'],head:['#f4ecdc','#bcae94','#ffffff'],beak:'#e8b030',beakDk:'#b88420',eye:'#ffc020',
      wing:['#6a4628','#3a2414','#4a2e18','rgba(30,18,8,.55)'],wingDk:['#4a3020','#26170c','#321e10','rgba(20,10,4,.5)'],covert:'#8a6440',scale:'rgba(40,22,8,.45)',
      tail:['#f2ece0','#e4dccc','rgba(120,100,70,.6)'],leg:['#6a4628','#3a2414','#9a7450'],foot:'#e8b030',chest:'rgba(150,110,70,.35)'},
    deco:({add,pt,c,H,headD,front,OL,fl,tips,atk,up,nearB})=>{const hu=H.head[2];
      // a white ruff of feathers round the neck
      add((front?headD:pt(14,0,up+7).d+.1)-.05,()=>{for(let i=0;i<9;i++){const a=i/9*6.283,b=Math.sin(a)*5.4,h=up+6+Math.cos(a)*4.2,tip=[11,Math.sin(a)*7.2,up+5+Math.cos(a)*5.4];
        const q=[[14.6,b*.9,h+.6],tip,[14.6,b*.9,h-1.2]].map(v=>pt(...v));c.beginPath();q.forEach((v,j)=>j?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();c.fillStyle=i%2?'#e8decc':'#faf4ea';c.fill();c.strokeStyle='rgba(60,44,24,.6)';c.lineWidth=.7;c.stroke();}});
      // wind torn off its wingtips on the downstroke
      if(fl<-.2||atk>.3)add(9e3,()=>{for(const b of [-1,1]){const t=tips[b],o=pt(...t),z=pt(t[0]-14,t[1]*1.05,t[2]+3);c.globalAlpha=B3.ga*Math.min(1,(-fl-.2)*1.6+atk);c.strokeStyle='rgba(235,244,255,.8)';c.lineWidth=1.2;
        for(let i=0;i<3;i++){c.beginPath();c.moveTo(o.x,o.y+i*2);c.quadraticCurveTo((o.x+z.x)/2,(o.y+z.y)/2+i*2-3,z.x,z.y+i*2);c.stroke();}}c.globalAlpha=B3.ga;});
      // an old scar torn across the near side of its face
      add(headD+.1,()=>{const a=pt(18,nearB*4.4,hu+3),z=pt(20.6,nearB*4.6,hu-1.8);if(a.d<headD-1)return;c.strokeStyle='#8a5a40';c.lineWidth=1;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(z.x,z.y);c.stroke();});
}},
  voltaris:{bird:true,OL:'#080e1e',
    L:{body:'#34528e',dark:'#14223e',light:'#7a9ad8',neck:['#3e60a0','#1a2a50','#8aaae0'],head:['#3a5a9a','#18264a','#8aaae0'],beak:'#e8b830',beakDk:'#a8781a',eye:'#ff4030',eyeGlow:'rgba(255,70,40,.9)',
      wing:['#2e4c88','#121c38','#1a2a52','rgba(120,200,255,.5)'],wingDk:['#203866','#0c1428','#142040','rgba(90,160,230,.4)'],covert:'#4a6ab0',scale:'rgba(8,14,30,.5)',
      tail:['#2a4478','#34508a','rgba(110,200,255,.55)'],tailTip:'rgba(110,210,255,.9)',tailLen:21,tailN:7,leg:['#a8b8d8','#6a7a98','#e0e8f8'],foot:'#d8a830',chest:'rgba(168,184,216,.55)',mouth:'#ffe890',
      gape:cm=>{const fa=cm&&cm._b3fire?now-cm._b3fire:9;return fa<.45?3*(1-fa/.45):0;}},
    deco:({add,pt,c,H,headD,front,OL,tips,atk,up,phi})=>{const hu=H.head[2],cm=B3.cur;
      // a crest of golden lightning sweeping back from its brow
      add(headD-.05,()=>{for(let i=0;i<5;i++){const s=(i-2)*.9,fl=Math.sin(now*5+i)*.6,base=[17.4,s*.8,hu+3.6],tip=[8.5-i%2*2+fl,s*2.6,hu+8.5+Math.abs(2-i)*-1.2+fl*.5],kink=[13,s*1.6+.8,hu+7.6];
        const q=[base,kink,[12,s*1.6-.6,hu+6.4],tip,[14.6,s*1.2,hu+5],[16,s,hu+5.6]].map(v=>pt(...v));c.beginPath();q.forEach((v,j)=>j?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));c.closePath();c.fillStyle=i%2?'#ffe040':'#f8c820';c.fill();c.strokeStyle='#5a3a08';c.lineWidth=.8;c.stroke();}
        if(Math.sin(now*7)>.3)B3.glow(c,pt(11,0,hu+8),9,'rgba(255,226,90,.8)',.5);});
      // sparks crackle along the wings and leap between them as it rears to strike
      add(9e3,()=>{const fa=cm&&cm._b3fire?now-cm._b3fire:9,charge=Math.max(atk,fa<.4?1-fa/.4:0);
        for(const b of [-1,1]){const t=tips[b];if(Math.random()<.35+charge*.6){const a=pt(t[0]*.4+3,t[1]*.45,t[2]*.4+up*.6),z=pt(...t);b3Bolt(c,a,z,'rgba(110,200,255,.9)',.8,5);}B3.glow(c,pt(...t),6+charge*8,'rgba(120,210,255,.85)',.4+charge*.6);}
        if(charge>.35){const a=pt(...tips[-1]),z=pt(...tips[1]);b3Bolt(c,a,z,'rgba(150,220,255,.95)',1.1,8);B3.glow(c,pt(2,0,up+16),14+charge*10,'rgba(200,240,255,.9)',charge);}});
      // a storm glow round it, and a ring of wind below it
      add(-1e4,()=>{B3.glow(c,pt(0,0,up),38,'rgba(90,150,255,.28)',.6+Math.sin(now*3)*.2);
        c.strokeStyle='rgba(170,210,255,.35)';c.lineWidth=1;for(let i=0;i<3;i++){const a0=now*2+i*2.1,o=[];for(let j=0;j<8;j++){const a=a0+j*.18;o.push(pt(Math.cos(a)*(20+i*3),Math.sin(a)*(20+i*3),1));}c.beginPath();o.forEach((q,j)=>j?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();}});}}});
Object.assign(B3_TOP,{skyclaw:58,voltaris:58});
// the old flat Skyclaw was drawn twice the size to read as huge; the 3D roc's wings already do that
addEventListener('load',()=>{try{if(BM_EXTRA.skyclaw)BM_EXTRA.skyclaw.k=1.35;}catch(e){}});
Object.assign(B3_ATK,{skyclaw:'dive',voltaris:'storm'});
Object.assign(B3_HIT,{dive:.42,storm:.42});
Object.assign(B3_HITCOL,{skyclaw:'#f0e6d0',voltaris:'#bfe8ff'});
