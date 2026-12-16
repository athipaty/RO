"use strict";
/* ================= Frost Matron in 3D (v2.3.459, user request) =================
   The mounts walk on four legs and the birds fly; the Frost Matron is a great she-yeti on two, so she gets a 3D body of
   her own, drawn like the others (points in her own space, turned to face you, set on the iso ground, back to front):
   heavy legs with broad flat feet, a hunched shaggy body with a hump of ice crystals, long arms that swing as she walks
   and end in big clawed hands, a small head sunk low between the shoulders with a pale muzzle, glowing ice-blue eyes,
   a fanged mouth and a crown of ice. She raises both arms and smashes them down on you; frost and snow come off her.
   The HP bar, see-through, attack timing and scale are the other 3D bosses' (js/boss3d.js). All original artwork. */
function drawYeti3d(p,B,O){const L=B.L,OL=B.OL,c=ctx,x=p.x,y=p.y,mv=!!p.moving,th=m3Heading(O.key,p),cs=Math.cos(th),sn=Math.sin(th);
  const Z=1.12,pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return{x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy};};
  const sideD=b=>pt(0,b,0).d-pt(0,0,0).d,nearB=sideD(1)>=0?1:-1;
  const cm=B3.cur,ba=cm&&cm._b3atk!=null?now-cm._b3atk:9,u=ba<B3_ATK_DUR?ba/B3_ATK_DUR:1;
  // the smash: both arms swing up over her head, then crash down in front of her
  const raise=u<.42?Math.sin(Math.min(1,u/.36)*Math.PI/2):u<.55?1-(u-.42)/.13*1.25:Math.max(0,-.25*(1-(u-.55)/.45)),slam=u>=.42&&u<1?Math.max(0,1-Math.abs(u-.55)/.25):0;
  const angry=!!(cm&&cm.aggroed),ph=mv?now*6.4:0,br=Math.sin(now*1.8)*.6,bob=mv?Math.abs(Math.sin(ph))*1.6:br*.5;
  const lean=mv?3:1+slam*4-Math.max(0,raise)*2.5,hip=16+bob*.6,top=hip+18+bob;
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(1,0,0);c.fillStyle='rgba(0,0,0,.24)';c.beginPath();c.ellipse(g.x,g.y,17*Z,8*Z,0,0,7);c.fill();}
  const items=[];const add=(d,fn)=>items.push({d,fn});
  const poly=(pts,fill,stroke,lw)=>{const o=pts.map(q=>pt(q[0],q[1],q[2]));c.beginPath();o.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1.2;c.stroke();}return o;};
  const group=list=>{const ps=list.map(s=>({s,o:pt(s[0],s[1],s[2])}));c.fillStyle=OL;c.beginPath();for(const q of ps){const r=q.s[3]*Z+1.1;c.moveTo(q.o.x+r,q.o.y);c.arc(q.o.x,q.o.y,r,0,7);}c.fill();
    ps.sort((A,B)=>A.o.d-B.o.d);const pl=ps.filter(q=>!q.s[4]);if(pl.length){let t=1e9,b=-1e9;for(const q of pl){const r=q.s[3]*Z;t=Math.min(t,q.o.y-r);b=Math.max(b,q.o.y+r);}
      const g=c.createLinearGradient(0,t,0,b);g.addColorStop(0,L.light);g.addColorStop(.45,L.body);g.addColorStop(1,L.dark);c.fillStyle=g;c.beginPath();for(const q of pl){c.moveTo(q.o.x+q.s[3]*Z,q.o.y);c.arc(q.o.x,q.o.y,q.s[3]*Z,0,7);}c.fill();}
    for(const q of ps)if(q.s[4]){const r=q.s[3]*Z,o=q.o,g=c.createRadialGradient(o.x-r*.35,o.y-r*.45,r*.1,o.x,o.y,r*1.05);g.addColorStop(0,q.s[6]||'#fff');g.addColorStop(.55,q.s[4]);g.addColorStop(1,q.s[5]||q.s[4]);c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,r,0,7);c.fill();}};
  // a thick furred limb: one tapered shape, outlined, lit down its front
  const limb=(pts,w0,w1,col)=>{const o=pts.map(q=>pt(...q)),n=o.length-1,W=i=>(w0+(w1-w0)*i/n)*Z/2,Lp=[],Rp=[];
    for(let i=0;i<=n;i++){const a=o[Math.max(0,i-1)],b=o[Math.min(n,i+1)];let dx=b.x-a.x,dy=b.y-a.y;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;Lp.push([o[i].x-dy*W(i),o[i].y+dx*W(i)]);Rp.push([o[i].x+dy*W(i),o[i].y-dx*W(i)]);}
    c.beginPath();c.moveTo(...Lp[0]);for(let i=1;i<=n;i++)c.lineTo(...Lp[i]);const e=o[n],ea=Math.atan2(Lp[n][1]-e.y,Lp[n][0]-e.x);c.arc(e.x,e.y,W(n),ea,ea+Math.PI,true);
    for(let i=n;i>=0;i--)c.lineTo(...Rp[i]);const s0=o[0],sa=Math.atan2(Rp[0][1]-s0.y,Rp[0][0]-s0.x);c.arc(s0.x,s0.y,W(0),sa,sa+Math.PI,true);c.closePath();
    c.fillStyle=col;c.fill();c.strokeStyle=OL;c.lineWidth=1.2;c.stroke();c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=Math.max(1,w1*.3);c.beginPath();o.forEach((q,i)=>{const X=q.x-W(i)*.4,Y=q.y-W(i)*.3;i?c.lineTo(X,Y):c.moveTo(X,Y);});c.stroke();return o;};
  // long fur hanging down along a limb, on both edges, so the arms and legs read as shaggy, not smooth
  const furLimb=(pts,w,len,col)=>{const N=7;for(let k=1;k<=N;k++){const t=k/(N+1)*(pts.length-1),i=Math.min(pts.length-2,Math.floor(t)),f=t-i,A=pts[i],Bq=pts[i+1],q=[A[0]+(Bq[0]-A[0])*f,A[1]+(Bq[1]-A[1])*f,A[2]+(Bq[2]-A[2])*f];
    for(const sd of [-1,1]){const sw=Math.sin(now*2.2+k+sd)*.5+(mv?Math.sin(ph+k)*.7:0),l=len*(.7+((k*5+sd)%3)*.18),r=[q[0]+sd*w*.35,q[1]+sd*w*.25,q[2]],o=[[r[0]-1,r[1],r[2]+1],[r[0]+sw*.5,r[1]*1.02,r[2]-l],[r[0]+1,r[1],r[2]+1]].map(v=>pt(...v));
      c.beginPath();c.moveTo(o[0].x,o[0].y);c.quadraticCurveTo((o[0].x+o[1].x)/2-1.2,(o[0].y+o[1].y)/2,o[1].x,o[1].y);c.quadraticCurveTo((o[2].x+o[1].x)/2+1.2,(o[2].y+o[1].y)/2,o[2].x,o[2].y);c.closePath();
      c.fillStyle=(k+sd)%2?col:L.light;c.fill();c.strokeStyle='rgba(60,90,120,.5)';c.lineWidth=.6;c.stroke();}}};
  // shaggy fur hanging from a ring round the body (only the side facing you is drawn)
  const shag=(a0,h,r,n,len,col,from,to)=>{for(let i=0;i<n;i++){const t=(from??0)+((to??6.283)-(from??0))*i/n,b=Math.sin(t)*r,a=a0+Math.cos(t)*r*.8;if(pt(a,b,h).d<pt(a0,0,h).d-r*.3)continue;
    const sw=Math.sin(now*2+i*1.3)*.6+(mv?Math.sin(ph+i)*.8:0),l=len*(.75+((i*7)%3)*.15),q=[[a-.8,b*1.02-.9,h+.6],[a+sw*.4,b*1.08,h-l],[a+.8,b*1.02+.9,h+.6]].map(v=>pt(...v));
    c.beginPath();c.moveTo(q[0].x,q[0].y);c.quadraticCurveTo((q[0].x+q[1].x)/2-1,(q[0].y+q[1].y)/2,q[1].x,q[1].y);c.quadraticCurveTo((q[2].x+q[1].x)/2+1,(q[2].y+q[1].y)/2,q[2].x,q[2].y);c.closePath();
    c.fillStyle=i%2?col:L.body;c.fill();c.strokeStyle='rgba(60,90,120,.55)';c.lineWidth=.6;c.stroke();}};

  // ---- legs: heavy and bowed, broad flat feet that plant as she strides ----
  for(const b of [-1,1]){const s=mv?Math.sin(ph+(b>0?0:Math.PI)):0,lift=mv?Math.max(0,Math.cos(ph+(b>0?0:Math.PI)))*3.2:0,fa=s*5.5,bb=b*6.2;
    add(pt(0,bb,6).d+(sideD(b)<0?-.3:.3),()=>{const col=sideD(b)<0?L.dark:L.body;limb([[0,bb,hip+1],[2.6+fa*.4,bb*1.08,8+lift*.6],[fa,bb*1.05,2.2+lift]],8.6,6.4,col);
      furLimb([[0,bb,hip+1],[2.6+fa*.4,bb*1.08,8+lift*.6],[fa,bb*1.05,4+lift]],8.6,4.2,col);
      const f=pt(fa+1.6,bb*1.05,lift+.6);c.fillStyle=L.paw;c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.ellipse(f.x,f.y,5.2,2.6,0,0,7);c.fill();c.stroke();
      c.fillStyle=L.claw;for(const d of [-1.8,0,1.8]){const q=pt(fa+5,bb*1.05+d,lift+.4);c.beginPath();c.arc(q.x,q.y,.9,0,7);c.fill();}});}

  // ---- body: a hunched barrel of fur with a hump over the shoulders ----
  const bodyD=pt(0,0,hip+8).d;
  add(bodyD,()=>{group([[-.5,0,hip+2,9.6],[.5,0,hip+8,11.4],[lean*.6,0,hip+14,12.6],[lean*.6-3,0,top-.5,10.4],[lean+2,0,top-3,9.4]]);
    // a pale belly and chest of thicker fur
    poly([[lean+8,nearB*3,top-5],[lean+6,nearB*8,hip+8],[3,nearB*6,hip],[6,0,hip-1],[lean+9,0,top-6]],L.chest,null);
    c.strokeStyle='rgba(120,150,180,.45)';c.lineWidth=.8;for(let i=0;i<6;i++){const a=2+i*1.2,h=hip+3+i*2.4,o=pt(a+lean*.4,nearB*(4+(i%2)*2),h);c.beginPath();c.arc(o.x,o.y,2.2,.3,2.8);c.stroke();}
    // fur hanging from her middle and hips
    shag(0,0,hip+.5,10.2,16,6.4,L.light);shag(lean*.3,0,hip+7,11.6,14,5.4,L.light);shag(lean*.6,0,hip+14,12.6,12,5,L.light,-1.6,1.6);shag(lean*.6-3,0,top+2,10.4,10,4.4,L.light,-1.5,1.5);});

  // ---- arms: long and heavy, swinging as she walks, raised for the smash ----
  const hands={};
  for(const b of [-1,1]){const sw=mv?Math.sin(ph+(b>0?Math.PI:0))*4.5:Math.sin(now*1.6+b)*.8,R=Math.max(-.3,raise),sh=[lean+2,b*11.5,top-4];
    const el=[lean+5+sw*.5+R*1.5,b*(15.5-R*2),top-12+R*16-slam*1],hd=[lean+8+sw+R*1-slam*-6,b*(14-R*4.5-slam*2),hip-2+R*30-slam*8];
    if(angry&&!(u<1)&&!mv){hd[2]+=3+Math.sin(now*3+b)*1.2;el[1]+=b*.8;}
    hands[b]=hd;
    add(pt(el[0],el[1],el[2]).d+(sideD(b)<0?-.5:.5),()=>{const col=sideD(b)<0?L.dark:L.body;limb([sh,el,hd],9,6.6,col);furLimb([sh,el,hd],9,R>.4?3:5.2,col);
      // a big hand: dark leathery palm, three long pale claws
      const H=pt(...hd);c.fillStyle=L.paw;c.strokeStyle=OL;c.lineWidth=1.1;c.beginPath();c.arc(H.x,H.y,4.3*Z,0,7);c.fill();c.stroke();
      const dir=R>.5?1:-1;for(const d of [-2.2,0,2.2]){const r0=pt(hd[0]+2.6,hd[1]+d*.9,hd[2]+dir*-1.5),r1=pt(hd[0]+6.5,hd[1]+d*1.2,hd[2]-dir*6.2);
        c.beginPath();c.moveTo(r0.x-1.5,r0.y);c.quadraticCurveTo((r0.x+r1.x)/2+2,(r0.y+r1.y)/2,r1.x,r1.y);c.lineTo(r0.x+1.5,r0.y);c.closePath();c.fillStyle=L.claw;c.fill();c.strokeStyle=OL;c.lineWidth=.8;c.stroke();}});}

  // ---- head: small, low and forward, sunk between the shoulders ----
  const hu=top-1.5-(mv?1.5:0)+Math.max(0,raise)*2,ha=lean+6.5,H={head:[ha,0,hu],neck:[lean+2,top-3]},headD=pt(ha,0,hu).d;
  const open=1+(angry?1.2+Math.sin(now*4)*.8:0)+slam*3+Math.max(0,raise)*2.5;
  add(headD+(pt(ha,0,hu).d>bodyD+3?0:-2+(headD>bodyD?4:0)),()=>{
    group([[ha,0,hu,6.4],[ha+1,0,hu+2.6,5.4]]);
    // the face: a dark blue-grey mask with a heavy brow, a pale muzzle
    group([[ha+4,0,hu+.2,4.3,L.face,L.faceDk,L.faceLt],[ha+6.4,0,hu-1.8,3.3,L.muzzle,L.muzzleDk,'#ffffff']]);
    // mouth and fangs
    {const m0=pt(ha+8.6,0,hu-3.2),m1=pt(ha+6.8,nearB*2.2,hu-3.6-open*.4),m2=pt(ha+6.8,-nearB*2.2,hu-3.6-open*.4),m3=pt(ha+8,0,hu-3.6-open);
      if(m0.d>headD-2){c.fillStyle='#3a1420';c.beginPath();c.moveTo(m1.x,m1.y);c.quadraticCurveTo(m0.x,m0.y-1,m2.x,m2.y);c.quadraticCurveTo(m3.x,m3.y+1,m1.x,m1.y);c.fill();
        c.fillStyle='#f6f0e2';for(const b of [1.3,-1.3]){const f=pt(ha+8,b,hu-3.1),g=pt(ha+8,b,hu-3.1-1.2-open*.35);c.beginPath();c.moveTo(f.x-.7,f.y);c.lineTo(g.x,g.y);c.lineTo(f.x+.7,f.y);c.closePath();c.fill();}
        const n=pt(ha+8.8,0,hu-1);c.fillStyle='#1a2430';c.beginPath();c.ellipse(n.x,n.y,1.3,.8,0,0,7);c.fill();}}
    // glowing ice-blue eyes under the brow
    for(const b of [2,-2]){const o=pt(ha+6.4,b,hu+1.4);if(o.d<headD-.6)continue;B3.glow(c,o,5,L.eyeGlow,.8+(angry?.2:0));c.fillStyle=L.eye;c.beginPath();c.ellipse(o.x,o.y,1.3,.9,0,0,7);c.fill();
      const b0=pt(ha+4.6,b*1.5,hu+3.6),b1=pt(ha+7.6,b*.7,hu+2.2),b2=pt(ha+3.6,b*2.6,hu+5);c.fillStyle='#ffffff';c.strokeStyle=OL;c.lineWidth=.8;c.beginPath();c.moveTo(b2.x,b2.y);c.quadraticCurveTo(b0.x,b0.y-2,b1.x,b1.y);c.quadraticCurveTo(b0.x,b0.y+.6,b2.x,b2.y);c.closePath();c.fill();c.stroke();}
    // ears in the fur
    for(const b of [-1,1]){if(sideD(b)<-.2)continue;const e=pt(ha-.5,b*5.6,hu+3);c.fillStyle=L.faceDk;c.strokeStyle=OL;c.lineWidth=.9;c.beginPath();c.ellipse(e.x,e.y,1.6,1.2,0,0,7);c.fill();c.stroke();}
    // a mane of fur round the face
    shag(ha,0,hu+5.6,5.6,9,3.6,L.light,-2.2,2.2);});
  if(B.deco)try{B.deco({add,pt,c,up:hip,top,H,headD,bodyD,sideD,group,poly,shag,OL,L,mv,ph,raise,slam,u,hands,lean,nearB});}catch(e){}
  items.sort((A,B)=>A.d-B.d);for(const it of items){try{it.fn();}catch(e){}}
  c.restore();return 1;}

// an ice crystal: a long six-sided shard, lit on one face
function b3Shard(c,pt,base,tip,w,OL){const a=pt(...base),t=pt(...tip),dx=t.x-a.x,dy=t.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w;
  c.beginPath();c.moveTo(a.x+nx,a.y+ny);c.lineTo(a.x+dx*.78+nx,a.y+dy*.78+ny);c.lineTo(t.x,t.y);c.lineTo(a.x+dx*.78-nx,a.y+dy*.78-ny);c.lineTo(a.x-nx,a.y-ny);c.closePath();
  c.fillStyle='#bfeaff';c.fill();c.strokeStyle=OL;c.lineWidth=.9;c.stroke();c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+dx*.78+nx*.9,a.y+dy*.78+ny*.9);c.lineTo(t.x,t.y);c.lineTo(a.x+dx*.78,a.y+dy*.78);c.closePath();c.fillStyle='rgba(255,255,255,.75)';c.fill();}

Object.assign(BOSS3D,{
  frostmatron:{yeti:true,OL:'#1e3448',
    L:{body:'#e4f0f8',dark:'#9ab4c8',light:'#ffffff',chest:'rgba(255,255,255,.55)',face:'#8aa6be',faceDk:'#56728c',faceLt:'#b8d0e2',muzzle:'#d8e8f2',muzzleDk:'#9ab0c2',
      paw:'#6a86a0',claw:'#eef0e8',eye:'#e8ffff',eyeGlow:'rgba(80,210,255,.9)'},
    deco:({add,pt,c,top,H,headD,bodyD,OL,lean,slam,raise,u,hands,mv})=>{
      // ice crystals grown out of her hump and shoulders
      add(bodyD+.4,()=>{for(const [a,b,h,ta,tb,th] of [[-3,0,top+5,-6,0,top+14],[-1,3,top+4,-2,6,top+12],[-1,-3,top+4,-2,-6,top+12],[-5,2.5,top+1,-10,5,top+7],[-5,-2.5,top+1,-10,-5,top+7],[1,6,top+1,2,11,top+6],[1,-6,top+1,2,-11,top+6]])
        b3Shard(c,pt,[a+lean*.5,b,h],[ta+lean*.5,tb,th],1.7,OL);});
      // a crown of small ice spikes on her head
      add(headD+.3,()=>{const [ha,,hu]=H.head;for(const [b,l] of [[-2.6,3.4],[-1,4.6],[.6,5.2],[2.2,3.8]])b3Shard(c,pt,[ha+.5,b,hu+6.5],[ha-1.5,b*1.3,hu+6.5+l],1,OL);});
      // frosty breath from her mouth, a burst as she smashes
      add(headD+.4,()=>{const [ha,,hu]=H.head;const burst=slam+Math.max(0,raise)*.3;for(let i=0;i<5;i++){const t=(now*.6+i/5)%1,o=pt(ha+9+t*(8+burst*14),Math.sin(i*2.3)*t*2,hu-3+t*3);
        c.globalAlpha=B3.ga*(1-t)*(.45+burst*.4);c.fillStyle='#f2fbff';c.beginPath();c.arc(o.x,o.y,1.4+t*3.6,0,7);c.fill();}c.globalAlpha=B3.ga;});
      // her hands glow with cold as they come down
      if(u<1)add(9e3,()=>{for(const b of [-1,1])B3.glow(c,pt(...hands[b]),6+slam*12,'rgba(150,230,255,.9)',.4+slam*.6);});
      // snow drifting round her
      add(9e3-1,()=>{for(let i=0;i<8;i++){const t=(now*.35+i/8)%1,a=i/8*6.283,o=pt(Math.cos(a)*16,Math.sin(a)*16,top+14-t*(top+14));c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.85;c.fillStyle='#ffffff';c.beginPath();c.arc(o.x+Math.sin(now*1.3+i)*2,o.y,1,0,7);c.fill();}c.globalAlpha=B3.ga;});}}});
Object.assign(B3_TOP,{frostmatron:58});
Object.assign(B3_ATK,{frostmatron:'smash'});
Object.assign(B3_HIT,{smash:.55});
Object.assign(B3_HITCOL,{frostmatron:'#bfeeff'});
