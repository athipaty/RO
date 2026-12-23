"use strict";
/* ================= robed ghosts and walking trees in 3D (v2.3.488, user request: "continue the boss") =================
   The robed and hooded bosses and the old walking trees get a round 3D body of their own. A robe, a trunk, a head
   or a hood is turned like a pot on a wheel: rings of points stacked up and joined into little faces, lit from the
   top left, the faces turned away left out and the outline drawn where the body turns away from you. Sleeves, roots
   and branches are round tubes, leaves and orbs are shaded balls, and everything is drawn back to front so it turns
   as it walks. The HP bar, see-through, attack timing and size are the other 3D bosses' (js/boss3d.js).
     Mother of Mists      a pale bride of mist in a long veil, floating, her hem fading into mist
     The Hollow King      a dark hooded king with a gold crown over the hood and a staff with a soul light
     The Barrow Queen     a grey gown and black crown, a skull on her staff, grave lights round her
     The Pale Regent      a white robe and a purple cape, a crown of ice, a staff with a frost orb
     Astrael              a lilac robe, six great feather wings and a gold halo
     Old Gnarlroot        a bare old tree walking on its roots, vines round its trunk, glowing eyes
     Gnarled Elder        an apple tree walking on its roots, a full green crown of leaves and red apples
   All original artwork, drawn in code. */
function r3Frame(p,B,O){const c=ctx,x=p.x,y=p.y,mv=!!p.moving,th=m3Heading(O.key,p)+(O.yaw||0),cs=Math.cos(th),sn=Math.sin(th),Z=B.Z||1.32,OL=B.OL||'#1a1410';
  const toW=n=>[n[0]*cs-n[1]*sn,n[0]*sn+n[1]*cs,n[2]];
  const pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return{x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy+h*.5};};
  const vis=n=>{const w=g3Nrm(toW(n));return w[0]+w[1]+w[2]*.75;};
  const lum=n=>{const w=g3Nrm(toW(n));return w[2]*.42-(w[0]-w[1])*.2;};
  const items=[];const add=(d,fn)=>items.push({d,fn});
  const cm=B3.cur,ba=cm&&cm._b3atk!=null?now-cm._b3atk:9,u=ba<B3_ATK_DUR?ba/B3_ATK_DUR:1;
  const raise=u<.42?Math.sin(Math.min(1,u/.36)*Math.PI/2):u<.55?1-(u-.42)/.13*1.25:Math.max(0,-.25*(1-(u-.55)/.45)),slam=u>=.42&&u<1?Math.max(0,1-Math.abs(u-.55)/.25):0;
  const angry=!!(cm&&cm.aggroed);
  const G={c,x,y,mv,Z,OL,pt,toW,vis,lum,add,items,u,raise,slam,angry,ph:mv?now*4.4:0,lite:!!B.plain};
  // a body turned on a wheel: rings [{h,r,ox,oy,rx,ry,dh(a,j)}] from the bottom up
  G.lathe=(rings,o)=>{o=o||{};const N=B.plain&&!o.full?Math.max(8,Math.round((o.N||16)*.75)):o.N||16,P=[]; // (v2.3.594) an ordinary monster: fewer facets
    for(const R of rings){const row=[];for(let j=0;j<N;j++){const a=(j-(o.rot?.5:0))/N*Math.PI*2,w=o.wob?o.wob(a,j,R):1;row.push([(R.ox||0)+Math.cos(a)*R.r*w*(R.rx||1),(R.oy||0)+Math.sin(a)*R.r*w*(R.ry||1),R.h+(R.dh?R.dh(a,j):0)]);}P.push(row);}
    const r0=rings[0],rN=rings[rings.length-1],cen=[((r0.ox||0)+(rN.ox||0))/2,((r0.oy||0)+(rN.oy||0))/2,(r0.h+rN.h)/2];
    add(pt(...cen).d+(o.dz||0),()=>{const S=P.map(r=>r.map(q=>pt(...q))),V=[],Q=[];
      for(let i=0;i<P.length-1;i++){V[i]=[];for(let j=0;j<N;j++){const j2=(j+1)%N,a=P[i][j],b=P[i][j2],cc=P[i+1][j2],d=P[i+1][j];
        if(o.skip&&o.skip(i,j)){V[i][j]=false;continue;}
        const n=g3Cross(g3Sub(cc,a),g3Sub(d,b)),v=vis(n);V[i][j]=v>0;if(v<=0)continue;
        Q.push({i,j,d:(S[i][j].d+S[i][j2].d+S[i+1][j2].d+S[i+1][j].d)/4,l:lum(n)});}}
      Q.sort((A,Bq)=>A.d-Bq.d);c.save();c.globalAlpha=B3.ga*(o.alpha||1);
      for(const q of Q){const {i,j}=q,j2=(j+1)%N,col=(o.col&&o.col(i,j))||rings[i].col||o.base;
        c.fillStyle=g3Tone(col,Math.max(-.6,Math.min(.6,q.l+(o.lit||0)+(o.shade?o.shade(i,j):0))));c.strokeStyle=c.fillStyle;c.lineWidth=.7;
        c.beginPath();c.moveTo(S[i][j].x,S[i][j].y);c.lineTo(S[i][j2].x,S[i][j2].y);c.lineTo(S[i+1][j2].x,S[i+1][j2].y);c.lineTo(S[i+1][j].x,S[i+1][j].y);c.closePath();c.fill();c.stroke();}
      // the outline: where a face we see meets one turned away, and the open top and bottom
      c.strokeStyle=o.ol||OL;c.lineWidth=1.1;c.beginPath();const L=P.length-1,seg=(A,Bq)=>{c.moveTo(A.x,A.y);c.lineTo(Bq.x,Bq.y);};
      for(let i=0;i<L;i++)for(let j=0;j<N;j++){if(!V[i][j])continue;const j2=(j+1)%N,jm=(j-1+N)%N;
        if(!V[i][jm])seg(S[i][j],S[i+1][j]);if(!V[i][j2])seg(S[i][j2],S[i+1][j2]);
        if((i===0&&!o.noBottom)||(i>0&&!V[i-1][j]&&!o.inner))seg(S[i][j],S[i][j2]);if((i===L-1&&!o.noTop)||(i<L-1&&!V[i+1][j]&&!o.inner))seg(S[i+1][j],S[i+1][j2]);}
      c.stroke();if(o.after)try{o.after(S,P,V);}catch(e){}c.restore();});
    return P;};
  // a round tube (a sleeve, a root, a branch) from p0 to p1, w0 wide at the start and w1 at the end
  G.tube=(p0,p1,w0,w1,col,o)=>{o=o||{};
    // (v2.3.594) a thin limb of an ordinary monster: two strokes, no shading (a crawler has forty legs)
    if(G.lite&&w0<1.2&&w1<1.2&&!o.full){add((pt(...p0).d+pt(...p1).d)/2+(o.dz||0),()=>{const a=pt(...p0),b=pt(...p1),w=(w0+w1)/2*Z;c.save();c.globalAlpha=B3.ga*(o.alpha||1);c.lineCap='round';
      if(o.ol!==false){c.strokeStyle=o.olc||OL;c.lineWidth=w+(o.lw||1)*1.4;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.restore();});return;}
    add((pt(...p0).d+pt(...p1).d)/2+(o.dz||0),()=>{const a=pt(...p0),b=pt(...p1),dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,r0=w0*Z/2,r1=w1*Z/2,an=Math.atan2(ny,nx);
    c.save();c.globalAlpha=B3.ga*(o.alpha||1);c.beginPath();c.moveTo(a.x+nx*r0,a.y+ny*r0);c.lineTo(b.x+nx*r1,b.y+ny*r1);c.arc(b.x,b.y,r1,an,an-Math.PI,true);c.lineTo(a.x-nx*r0,a.y-ny*r0);c.arc(a.x,a.y,r0,an-Math.PI,an-2*Math.PI,true);c.closePath();
    const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,r=Math.max(r0,r1),up=(nx+ny)<0,g=c.createLinearGradient(mx+nx*r,my+ny*r,mx-nx*r,my-ny*r);
    g.addColorStop(0,g3Tone(col,up?.22:-.32));g.addColorStop(.5,col);g.addColorStop(1,g3Tone(col,up?-.32:.22));c.fillStyle=g;c.fill();if(o.ol!==false){c.strokeStyle=o.olc||OL;c.lineWidth=o.lw||1;c.stroke();}c.restore();});};
  // a shaded ball (a hand, a leaf cluster, an apple, an orb)
  G.ball=(cen,r,col,o)=>{o=o||{};add(pt(...cen).d+(o.dz||0),()=>{const q=pt(...cen),R=r*Z;c.save();c.globalAlpha=B3.ga*(o.alpha||1);
    const g=c.createRadialGradient(q.x-R*.35,q.y-R*.4,R*.1,q.x,q.y,R);g.addColorStop(0,g3Tone(col,.3));g.addColorStop(1,g3Tone(col,-.3));c.fillStyle=g;c.beginPath();c.arc(q.x,q.y,R,0,7);c.fill();
    if(o.ol!==false){c.strokeStyle=o.olc||OL;c.lineWidth=o.lw||1;c.stroke();}if(o.glow)B3.glow(c,q,R*2.6,o.glow,.8);c.restore();});};
  // something drawn on the body's surface at a local point, only while that side faces you (n: the way it faces)
  G.on=(at,n,fn,dz)=>{const v=vis(n);if(v<=.05)return;add(pt(...at).d+(dz||.4),()=>{try{fn(pt(...at),Math.min(1,v*1.4));}catch(e){}});};
  // a crown round a head: a band of points, the back half behind the head and the front half before it
  G.crown=(cen,r,h,col,gem,o)=>{o=o||{};const N=12,ring=[];for(let j=0;j<N;j++){const a=j/N*Math.PI*2;ring.push({a,b:[cen[0]+Math.cos(a)*r,cen[1]+Math.sin(a)*r,cen[2]],n:[Math.cos(a),Math.sin(a),0]});}
    for(const front of [false,true])add(pt(...cen).d+(front?3:-3),()=>{c.save();c.globalAlpha=B3.ga;for(let j=0;j<N;j++){const A=ring[j],Bq=ring[(j+1)%N],v=vis([Math.cos(A.a+Math.PI/N),Math.sin(A.a+Math.PI/N),0]);if((v>0)!==front)continue;
      const pa=pt(...A.b),pb=pt(...Bq.b),ta=pt(A.b[0],A.b[1],A.b[2]+h*.45),tb=pt(Bq.b[0],Bq.b[1],Bq.b[2]+h*.45),sp=j%2===0?pt(A.b[0]*1.02,A.b[1]*1.02,A.b[2]+h*(o.tall&&j%4===0?1.5:1)):null;
      c.fillStyle=front?col:g3Tone(col,-.35);c.strokeStyle=OL;c.lineWidth=.9;c.beginPath();c.moveTo(pa.x,pa.y);c.lineTo(pb.x,pb.y);c.lineTo(tb.x,tb.y);c.lineTo(ta.x,ta.y);c.closePath();c.fill();c.stroke();
      if(sp){c.beginPath();c.moveTo(ta.x-1.4*Z,ta.y);c.lineTo(sp.x,sp.y);c.lineTo(ta.x+1.4*Z,ta.y);c.closePath();c.fill();c.stroke();}
      if(front&&gem&&j===0){const g=pt(A.b[0]+.3,A.b[1],A.b[2]+h*.3);c.fillStyle=gem;c.beginPath();c.arc(g.x,g.y,1.2*Z,0,7);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(g.x-.4,g.y-.4,.45,0,7);c.fill();}}c.restore();});};
  G.flush=()=>{items.sort((A,Bq)=>A.d-Bq.d);for(const it of items){try{it.fn();}catch(e){}}};
  return G;}

// a sphere's rings (centre, radius), for heads and hoods
function r3Sphere(cx,cz,r,n,o){o=o||{};const out=[];n=n||6;for(let k=0;k<=n;k++){const f=Math.PI*(1-k/n);out.push({h:cz+Math.cos(f)*r*(o.sh||1),r:Math.max(.05,Math.sin(f)*r),ox:cx,col:o.col});}return out;}

/* ---------------- the robed ghosts ---------------- */
function drawRobe3d(p,B,O){const G=r3Frame(p,B,O),{c,pt,add,mv,raise,slam,angry}=G,L=B.L;
  const base=(B.float!=null?B.float:5)+Math.sin(now*1.6)*1.3+Math.max(0,raise)*2,lean=(mv?1.5:0)+slam*2.5,sw=Math.sin(now*1.3)*.6,trail=mv?2.4:0;
  const R=B.robe||[[0,8.5],[6,7],[13,5.4],[19,5],[23,5.6]],top=base+R[R.length-1][0],N=16;
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.fillStyle=`rgba(0,0,0,${B.float>8?.16:.22})`;c.beginPath();c.ellipse(g.x,g.y,14*G.Z,6.4*G.Z,0,0,7);c.fill();}
  // the robe: wide at the hem, the hem trailing as it glides, ragged at the bottom
  const R2=[R[0],[1.6,R[0][1]+(R[1][1]-R[0][1])*1.6/R[1][0]],...R.slice(1)];const rings=R2.map(([h,r],i)=>{const t=h/R[R.length-1][0];return{h:base+h,r,ox:lean*t-(trail+sw)*(1-t),dh:i===0?(a,j)=>(B.rag?(j%2?2.4:-.6):0)+Math.sin(now*3+j*1.7)*.7:null};});
  const fw=B.frontW||1;
  G.lathe(rings,{N,rot:true,base:L.robe,alpha:B.alpha,col:(i,j)=>(B.trim&&i===0)?L.trim:(B.trim&&B.front&&(j<fw||j>N-fw))?L.trim:(L.bodice&&i>=R2.length-3)?L.bodice:null,shade:(i,j)=>j%2?-.05:.03,noTop:true,
    after:(S,P,V)=>{if(B.hemGlow){c.save();c.strokeStyle=B.hemGlow;c.shadowColor=B.hemGlow;c.shadowBlur=window.LITE?0:6;c.lineWidth=1.2;c.beginPath();const n=S[0].length;for(let j=0;j<n;j++){if(!V[0][j])continue;const a=S[0][j],b=S[0][(j+1)%n];c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);}c.stroke();c.restore();}}});
  if(B.mist)for(let k=0;k<9;k++){const a=k/9*Math.PI*2+now*.4,r=R[0][1]+1.5+Math.sin(now*1.3+k)*1.2;G.ball([Math.cos(a)*r-trail,Math.sin(a)*r,base+.5+Math.sin(now*2+k)*.8],2.4+Math.sin(k*1.7)*.6,'#e8f2fa',{alpha:.45,ol:false});}
  // the cape, from the shoulders down the back
  if(L.cape){const cx=lean-4.6,cw=6.4;add(pt(cx-1,0,top).d-3,()=>{const n=7,T=[],Bt=[];for(let i=0;i<=n;i++){const b=-cw+i*2*cw/n;T.push(pt(cx,b,top-1));Bt.push(pt(cx-3-trail*1.3-Math.sin(now*2.2+i)*.7,b*1.35,base+(i%2?1.5:0)));}
    c.save();c.globalAlpha=B3.ga;c.beginPath();T.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));for(let i=n;i>=0;i--)c.lineTo(Bt[i].x,Bt[i].y);c.closePath();
    const g=c.createLinearGradient(0,T[0].y,0,Bt[0].y);g.addColorStop(0,L.cape);g.addColorStop(1,g3Tone(L.cape,-.45));c.fillStyle=g;c.fill();c.strokeStyle=G.OL;c.lineWidth=1.1;c.stroke();c.restore();});}
  // the head (or a hood with only dark and two eyes inside)
  const hr=B.hr||3.4,hc=[lean+.6,0,top+hr*1.05];G.hc=hc;G.top=top;G.base=base;G.lean=lean;
  if(B.noHead){}else if(B.hood){const H=B.hood;G.lathe([{h:top-1.4,r:6.2,ox:lean-.4},{h:top+1,r:5.4,ox:lean-.6},...r3Sphere(hc[0]-.9,hc[2]+.4,hr*1.4,6,{sh:1.12}).slice(1).map(q=>({...q,ox:q.ox+(q.h>hc[2]+hr?-.8:0)}))],{N:14,base:L.hood||L.robe,dz:.8,alpha:B.alpha,shade:(i,j)=>j%2?-.04:.02});
    G.on([hc[0]+hr*1.15,0,hc[2]-.2],[1,0,.1],(o,v)=>{c.save();c.globalAlpha=B3.ga;c.fillStyle=H.dark||'#0a0612';c.beginPath();c.ellipse(o.x,o.y,hr*G.Z*.95*Math.max(.35,v),hr*G.Z*1.2,0,0,7);c.fill();c.restore();},1.4);}
  else{G.lathe(r3Sphere(hc[0],hc[2],hr,6),{N:12,base:L.skin,dz:.6,alpha:B.alpha});
    if(L.hair)G.lathe(r3Sphere(hc[0]-.7,hc[2]+.5,hr*1.08,6).slice(2),{N:12,base:L.hair,dz:.7,skip:(i,j)=>i<2&&(j<3||j>9),noBottom:true});}
  // the face: two eyes (and a mouth) set on the front of the head
  const E=B.eyes||{};if(!B.noHead)for(const b of [-1,1]){const a=.36*b,ex=hc[0]+Math.cos(a)*hr*(B.hood?1.2:.96),ey=Math.sin(a)*hr*(B.hood?1.1:.96),ez=hc[2]+(E.h||.2);
    G.on([ex,ey,ez],[Math.cos(a),Math.sin(a),0],(o,v)=>{if(E.glow)B3.glow(c,o,(angry?3.6:2.8)*G.Z,E.glow,.8);c.fillStyle=E.col||'#20140a';c.beginPath();c.ellipse(o.x,o.y,(E.r||.9)*G.Z*Math.max(.4,v),(E.ry||E.r||.9)*G.Z,0,0,7);c.fill();},B.hood?1.6:.9);}
  if(B.mouth&&!B.noHead)G.on([hc[0]+hr*.92,0,hc[2]-hr*.42],[1,0,-.2],(o,v)=>{c.strokeStyle=B.mouth;c.lineWidth=.9;c.beginPath();c.moveTo(o.x-1.3*G.Z*v,o.y);c.quadraticCurveTo(o.x,o.y+.6*G.Z,o.x+1.3*G.Z*v,o.y);c.stroke();},.9);
  // the arms: wide sleeves, the hands held before it, raised for the attack and thrust out as it strikes
  const sl=L.sleeve||L.robe,hands={};
  for(const b of [-1,1]){const swing=mv?Math.sin(G.ph+(b>0?0:Math.PI))*1.5:Math.sin(now*1.2+b)*.4,Rr=Math.max(-.2,raise),st=B.staff&&b===(B.staff.hand||1);
    const sh=[lean-.4,b*5.4,top-1.4],el=[lean+1.5+swing*.5-Rr*1+slam*3,b*(7.6+Rr*1.5),top-6+Rr*9-slam*2],hd=st?[lean+4+Rr*.5+slam*5,b*(7.2-slam*1.5),top-6.5+Rr*12-slam*4]:[lean+4.4+swing+Rr*.5+slam*6.5,b*(4-Rr*-2.2-slam*1),top-10+Rr*18-slam*5];
    hands[b]=hd;const dz=G.vis([0,b,0])>0?2:-2;
    G.tube(sh,el,3,3.6,sl,{dz,alpha:B.alpha});G.tube(el,hd,3.6,B.bell||5,sl,{dz:dz+.2,alpha:B.alpha});
    G.ball(g3Add(hd,[.8,0,-.6]),1.2,L.hand||L.skin||'#e8e0d8',{dz:dz+.4,alpha:B.alpha});
    if(raise>.2||slam>.1){const k=Math.max(raise,slam);add(pt(...hd).d+dz+1,()=>{const o=pt(...g3Add(hd,[1.5,0,0]));B3.glow(c,o,(5+k*8)*G.Z,B.castGlow||'rgba(200,180,255,.9)',.9*k);});}}
  G.hands=hands;
  // the staff: upright in the hand, swung forward as it strikes, a light or a skull on top
  if(B.staff){const S=B.staff,b=S.hand||1,hd=hands[b],Rr=Math.max(0,raise),dir=g3Nrm([.15+slam*1.4-Rr*.1,b*.05,1-slam*.6]),len=S.len||26,lo=g3Add(hd,g3Mul(dir,-len*.42)),hi=g3Add(hd,g3Mul(dir,len*.58)),dz=(G.vis([0,b,0])>0?2:-2)+.3;
    G.tube(lo,hi,1.2,1.4,S.col||'#5a4030',{dz,lw:.9});
    if(S.skull){G.ball(g3Add(hi,[0,0,1.6]),1.9,'#e8e2d0',{dz:dz+.2});G.on(g3Add(hi,[1.6,0,1.6]),[1,0,0],o=>{c.fillStyle='#1a1010';for(const s of [-1,1]){c.beginPath();c.arc(o.x+s*.8*G.Z,o.y,.45*G.Z,0,7);c.fill();}if(S.orb)B3.glow(c,o,6*G.Z,S.orb,.7);},dz+.4);}
    else if(S.lantern){const lt=g3Add(hi,[.8,0,-2.2]);G.tube(hi,g3Add(lt,[0,0,1.8]),.5,.5,'#3a3020',{dz:dz+.1,lw:.6});G.add(G.pt(...lt).d+dz+.3,()=>{const o=G.pt(...lt),w=1.6*G.Z,h=2.4*G.Z;B3.glow(c,o,9*G.Z,S.lantern,.85);c.fillStyle='#fff4b0';c.fillRect(o.x-w*.6,o.y-h*.5,w*1.2,h);c.strokeStyle='#2a2010';c.lineWidth=1;c.strokeRect(o.x-w*.6,o.y-h*.5,w*1.2,h);c.beginPath();c.moveTo(o.x-w*.8,o.y-h*.5);c.lineTo(o.x,o.y-h*.85);c.lineTo(o.x+w*.8,o.y-h*.5);c.closePath();c.fillStyle='#3a3020';c.fill();});}
    else{const o0=g3Add(hi,[0,0,1.8]);if(S.prongs)for(const k of [-1,0,1])G.tube(g3Add(hi,[0,k*.8,-.4]),g3Add(hi,[k?-.2:0,k*1.7,k?2.4:3.6]),.7,.6,S.prongCol||'#c8d0e0',{dz:dz-.1,lw:.7});
      G.ball(o0,1.7,S.orbCol||'#b8a0ff',{dz:dz+.2,glow:S.orb||'rgba(180,150,255,.9)',ol:true});}}
  // wings: feathers fanned out behind the shoulders, slowly beating
  if(B.wings){const W=B.wings,fl=Math.sin(now*(W.beat||1.8))*.18;for(const b of [-1,1])for(let i=0;i<(W.n||6);i++){const t=i/((W.n||6)-1),ang=-.35+t*1.5+fl,len=(W.len||16)*(1-.35*Math.abs(t-.35)),root=[lean-3.6,b*2.6,top-2.4-t*1.2],
      tip=[lean-4.8-Math.sin(ang)*len*.32,b*(2.6+Math.cos(ang*.6)*len*.9),top-2+Math.sin(ang)*len*.95];
    add(Math.min(pt(...root).d,pt(...tip).d)-2-(W.front?0:1)+i*.01,()=>{const a=pt(...root),q=pt(...tip),dx=q.x-a.x,dy=q.y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*(W.w||2.6)*G.Z,ny=dx/l*(W.w||2.6)*G.Z;
      c.save();c.globalAlpha=B3.ga*(W.alpha||.95);c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(a.x+dx*.5+nx,a.y+dy*.5+ny,q.x,q.y);c.quadraticCurveTo(a.x+dx*.5-nx*.6,a.y+dy*.5-ny*.6,a.x,a.y);c.closePath();
      const g=c.createLinearGradient(a.x,a.y,q.x,q.y);g.addColorStop(0,W.col||'#f4f0ff');g.addColorStop(1,W.tip||'#c8b8f0');c.fillStyle=g;c.fill();c.strokeStyle=W.ol||'#5a4a7a';c.lineWidth=.9;c.stroke();
      c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+dx*.85,a.y+dy*.85);c.stroke();c.restore();});}}
  if(B.deco)try{B.deco(G);}catch(e){}
  G.flush();c.restore();return 1;}

/* ---------------- the walking trees ---------------- */
function drawTree3d(p,B,O){const G=r3Frame(p,B,O),{c,pt,add,mv,raise,slam,angry,ph}=G,L=B.L,T=B.T||30,R0=B.r0||7.6;
  const step=mv?Math.abs(Math.sin(ph))*1.2:0,lean=(mv?1.4:0)+slam*4-Math.max(0,raise)*1.6,sw=Math.sin(now*.9)*.7;
  c.save();c.lineJoin='round';c.lineCap='round';
  {const g=pt(0,0,0);c.fillStyle='rgba(0,0,0,.26)';c.beginPath();c.ellipse(g.x,g.y,(R0+9)*G.Z*1.05,(R0+9)*G.Z*.5,0,0,7);c.fill();}
  const prof=B.trunk||[[0,1.15],[3,.85],[9,.74],[18,.7],[26,.66],[30,.6]];const rAt=h=>{for(let i=1;i<prof.length;i++)if(h<=prof[i][0]*T/30){const a=prof[i-1],b=prof[i],t=(h-a[0]*T/30)/((b[0]-a[0])*T/30);return R0*(a[1]+(b[1]-a[1])*t);}return R0*prof[prof.length-1][1];};
  const oxAt=h=>(lean+sw)*Math.pow(h/T,1.4)*(B.bend||1);
  const rs=seeded(B.seed||31),bumps=[];for(let k=0;k<4;k++)bumps.push([rs()*6.28,1+Math.floor(rs()*4),.05+rs()*.07]);
  const wob=(a)=>1+bumps.reduce((s,[p0,f,k])=>s+Math.sin(a*f+p0)*k,0);
  const stripes=[];for(let j=0;j<18;j++)stripes.push(rs());
  const rings=prof.map(([h])=>{const hh=h*T/30;return{h:hh+step,r:rAt(hh),ox:oxAt(hh)};});
  // the trunk, gnarled and striped with bark
  G.lathe(rings,{N:18,base:L.bark,wob,col:(i,j)=>stripes[j]<.25?L.barkD:stripes[j]>.8?L.barkL:null,shade:(i,j)=>(i%2?-.03:.02),noTop:!!B.canopy||!!B.crownTop,
    after:(S,P,V)=>{c.save();c.strokeStyle='rgba(20,10,4,.35)';c.lineWidth=.8;c.beginPath();for(let j=0;j<18;j+=2)for(let i=0;i<P.length-1;i++){if(!V[i][j])continue;const a=S[i][j],b=S[i+1][j];c.moveTo(a.x+.3,a.y);c.lineTo(b.x+.3,b.y);}c.stroke();
      if(L.vine){c.strokeStyle=L.vine;c.lineWidth=1.6;c.beginPath();let on=false;for(let t=0;t<=1;t+=.02){const h=T*(.08+t*.62),a=t*Math.PI*4.2+.6,r=rAt(h)*wob(a)+.4,q=[oxAt(h)+Math.cos(a)*r,Math.sin(a)*r,h+step],v=G.vis([Math.cos(a),Math.sin(a),0]),o=pt(...q);
        if(v>0){on?c.lineTo(o.x,o.y):c.moveTo(o.x,o.y);on=true;}else on=false;}c.stroke();c.strokeStyle=g3Tone(L.vine,.3);c.lineWidth=.6;c.stroke();}
      c.restore();}});
  // roots for feet: spread round the base, the front pair stepping in turn as it walks
  const NR=B.roots||6;for(let k=0;k<NR;k++){const a=k/NR*Math.PI*2+.35,leg=Math.cos(a)>.3,side=Math.sin(a)>0?1:-1,s=leg&&mv?Math.sin(ph+(side>0?0:Math.PI)):0,lift=leg&&mv?Math.max(0,Math.cos(ph+(side>0?0:Math.PI)))*2.4:0;
    const r0=rAt(1)*.85,p0=[Math.cos(a)*r0,Math.sin(a)*r0,3.4+step],p1=[Math.cos(a)*(r0+4)+s*1.5,Math.sin(a)*(r0+4),1.6+lift],p2=[Math.cos(a)*(r0+8.5)+s*2.6,Math.sin(a)*(r0+8.5),.3+lift*.6];
    const dz=G.vis([Math.cos(a),Math.sin(a),0])>0?1:-1;G.tube(p0,p1,3.6,2.4,L.bark,{dz});G.tube(p1,p2,2.4,1,L.barkD||L.bark,{dz:dz+.1});}
  // branch arms: hanging at its sides, raised high for the attack and brought crashing down in front
  const ah=T*(B.armH||.66),hands={};for(const b of [-1,1]){const swing=mv?Math.sin(ph+(b>0?Math.PI:0))*2.4:Math.sin(now*1.1+b)*.5,Rr=Math.max(-.25,raise);
    const sh=[oxAt(ah),b*rAt(ah)*.85,ah+step],el=[oxAt(ah)+1+swing*.4+Rr*.5+slam*3,b*(rAt(ah)+5.5-Rr*1),ah-3+Rr*10-slam*2],hd=[oxAt(ah)+3+swing+Rr*1+slam*8,b*(rAt(ah)+6.5-Rr*3-slam*2.5),ah-9+Rr*22-slam*8];
    hands[b]=hd;const dz=G.vis([0,b,0])>0?3:-3;G.tube(sh,el,3.4,2.6,L.bark,{dz});G.tube(el,hd,2.6,1.9,L.bark,{dz:dz+.1});
    const dir=g3Nrm(g3Sub(hd,el));for(const k of [-1,0,1]){const tip=g3Add(hd,g3Add(g3Mul(dir,3.4),[k*.4,k*b*1.6+b*.4,k===0?.6:-.6]));G.tube(hd,tip,1.4,.5,L.barkD||L.bark,{dz:dz+.2,lw:.8});
      if(B.twigLeaf&&k!==0)G.ball(tip,1.1,L.leaf,{dz:dz+.3,lw:.7});}}
  G.hands=hands;
  // the face on the trunk: a heavy brow, eyes in the bark, a knot of a mouth
  const fh=T*(B.faceH||.6),fr=rAt(fh),F=B.face||{};
  for(const b of [-1,1]){const a=.32*b,q=[oxAt(fh)+Math.cos(a)*fr*wob(a)+.2,Math.sin(a)*fr*wob(a),fh+step];G.on(q,[Math.cos(a),Math.sin(a),0],(o,v)=>{c.fillStyle='#120a04';c.beginPath();c.ellipse(o.x,o.y,1.6*G.Z*Math.max(.4,v),1.2*G.Z,0,0,7);c.fill();
      if(F.glow)B3.glow(c,o,(angry?6.5:5)*G.Z,F.glow,.9);c.fillStyle=F.eye||'#ffcf60';c.beginPath();c.ellipse(o.x,o.y,.8*G.Z*Math.max(.4,v),.7*G.Z,0,0,7);c.fill();
      c.strokeStyle='#120a04';c.lineWidth=1.4;c.beginPath();c.moveTo(o.x-b*1.8*G.Z*v,o.y-1.6*G.Z-(angry?.6:0));c.lineTo(o.x+b*1.2*G.Z*v,o.y-1.2*G.Z+(angry?.8:0));c.stroke();});}
  {const q=[oxAt(fh-4.5)+rAt(fh-4.5)*wob(0)+.2,0,fh-4.5+step];G.on(q,[1,0,0],(o,v)=>{c.fillStyle='#140a04';c.beginPath();c.ellipse(o.x,o.y,2*G.Z*Math.max(.4,v),(angry||G.u<1?1.6:1)*G.Z,0,0,7);c.fill();c.strokeStyle=L.barkL||L.bark;c.lineWidth=.8;c.stroke();});}
  G.T=T;G.rAt=rAt;G.oxAt=oxAt;G.step=step;G.wob=wob;
  if(B.deco)try{B.deco(G);}catch(e){}
  G.flush();c.restore();return 1;}

Object.assign(BOSS3D,{
  mistmother:{yeti:true,robe:true,OL:'#3a4a60',alpha:.86,float:7,mist:true,hr:3,bell:5.6,
    robe:[[0,9.4],[5,7.6],[11,5.8],[17,4.4],[21,4.2],[24,4.8]],
    L:{robe:'#dce8f4',skin:'#eef4fa',sleeve:'#d4e2f0',hand:'#f2f6fa'},eyes:{col:'#3a5a80',glow:'rgba(160,210,255,.7)',r:.7},mouth:'#7a90a8',castGlow:'rgba(190,230,255,.95)',
    deco:G=>{const {hc,lean,top}=G;
      // the veil: a thin cloth over the head and down her back
      G.lathe([{h:top-12,r:8,ox:lean-1.6},{h:top-6,r:6.4,ox:lean-1},{h:top,r:5.2,ox:lean-.4},{h:hc[2],r:4,ox:hc[0]-.6},{h:hc[2]+3.4,r:2.6,ox:hc[0]-.4},{h:hc[2]+4.4,r:.3,ox:hc[0]-.4}],
        {N:16,base:'#f4f8ff',alpha:.5,dz:1.2,skip:(i,j)=>i<4&&(j<3||j>13),noBottom:true,ol:'rgba(90,110,140,.6)'});
      add(G.pt(...hc).d+3,()=>{for(let k=-2;k<=2;k++){const o=G.pt(hc[0]+.6,k*1.1,hc[2]+3.6+(k===0?1:0)-Math.abs(k)*.3);G.c.fillStyle='#ffffff';G.c.beginPath();G.c.arc(o.x,o.y,.75*G.Z,0,7);G.c.fill();}});
      g3Motes(G,[0,0,G.base],8,'rgba(230,240,255,.7)',1.4,14,12,.3);}},
  hollowking:{yeti:true,robe:true,OL:'#0c0614',float:4,rag:true,trim:true,front:true,hr:3.4,
    robe:[[0,9],[6,7.4],[13,5.6],[19,5.2],[23,5.8]],
    L:{robe:'#3e2a5c',trim:'#b8963a',hood:'#4a3068',sleeve:'#3a2656',hand:'#2a1a3a'},hood:{dark:'#07030c'},
    eyes:{col:'#f0d8ff',glow:'rgba(190,120,255,.95)',r:.8,ry:.55},castGlow:'rgba(190,120,255,.95)',hemGlow:'rgba(170,110,255,.7)',
    staff:{hand:1,len:30,col:'#2a1a10',orb:'rgba(170,120,255,.95)',orbCol:'#d8c4ff',prongs:true,prongCol:'#b8963a'},
    deco:G=>{const {hc}=G;G.crown([hc[0]-.6,0,hc[2]+3.6],3.6,3,'#d8b048','#9a4aff',{tall:true});
      g3Motes(G,[0,0,G.base+2],7,'rgba(170,120,255,.7)',.9,22,14,.35);}},
  barrowqueen:{yeti:true,robe:true,OL:'#14101c',float:3,rag:true,hr:3.1,bell:4.6,
    robe:[[0,9.6],[4,8.4],[9,6.4],[13,4.4],[17,3.9],[21,4.6]],
    L:{robe:'#9890b0',bodice:'#5a4a6e',skin:'#c8c0d0',sleeve:'#8a82a4',hand:'#d0c8d8',hair:'#2a2230'},
    eyes:{col:'#1a0a10',glow:'rgba(255,90,120,.6)',r:.7},mouth:'#5a3a4a',castGlow:'rgba(200,170,255,.9)',
    staff:{hand:1,len:28,col:'#3a3040',skull:true,orb:'rgba(140,255,170,.8)'},
    deco:G=>{const {hc}=G;G.crown([hc[0]-.4,0,hc[2]+2.6],3.2,2.8,'#2a2430','#5aff8a',{tall:true});
      // grave lights circling her
      for(let k=0;k<3;k++){const a=now*.7+k*2.1,o=[Math.cos(a)*13,Math.sin(a)*13,G.base+12+Math.sin(now*2+k)*2];G.ball(o,1,'#c8ffd8',{glow:'rgba(140,255,170,.85)',ol:false});}}},
  paleregent:{yeti:true,robe:true,OL:'#1a1a28',float:2,trim:true,front:true,frontW:1,hr:3.2,
    robe:[[0,9],[7,7.2],[14,5.8],[20,5.2],[24,5.8]],
    L:{robe:'#e4e2ee',trim:'#c8a040',skin:'#e8e6ee',sleeve:'#d8d6e4',hand:'#f0eef4',cape:'#5a3a84'},
    eyes:{col:'#c01828',glow:'rgba(255,40,60,.75)',r:.7},mouth:'#6a6a80',castGlow:'rgba(150,210,255,.95)',
    staff:{hand:1,len:32,col:'#c8c8d8',orb:'rgba(120,200,255,.95)',orbCol:'#b8e4ff'},
    deco:G=>{const {hc}=G;G.crown([hc[0]-.4,0,hc[2]+2.6],3.3,3.4,'#d8ecff','#5ab8ff',{tall:true});
      for(let k=0;k<4;k++){const a=now*.5+k*1.57,o=[Math.cos(a)*14,Math.sin(a)*14,G.base+8+Math.sin(now*1.6+k)*2];G.ball(o,.8,'#e8f4ff',{glow:'rgba(160,210,255,.8)',ol:false});}}},
  astrael:{yeti:true,robe:true,OL:'#2a2240',float:8,hr:3,bell:4.8,
    robe:[[0,8.4],[7,6.6],[13,5],[18,4.4],[22,5]],
    L:{robe:'#e6e0f6',trim:'#e8c860',skin:'#f4eefa',sleeve:'#ddd6f0',hand:'#faf6ff',hair:'#f6e6a8'},trim:true,
    eyes:{col:'#6a5aa0',glow:'rgba(255,240,160,.6)',r:.7},mouth:'#a89ac0',castGlow:'rgba(255,240,170,.95)',hemGlow:'rgba(255,230,150,.8)',
    wings:{n:6,len:19,w:2.8,col:'#ffffff',tip:'#d8ccf4',ol:'#6a5a90',beat:1.6},
    deco:G=>{const {hc,c,pt}=G;
      // the halo: a ring of gold light over her head
      const ring=[];for(let j=0;j<=24;j++){const a=j/24*Math.PI*2;ring.push([hc[0]-1.2+Math.cos(a)*4.4,Math.sin(a)*4.4,hc[2]+5.4]);}
      for(const front of [false,true])G.add(pt(...hc).d+(front?3.5:-3.5),()=>{c.save();c.strokeStyle='#ffe27a';c.shadowColor='#ffd040';c.shadowBlur=window.LITE?0:8;c.lineWidth=1.8;c.beginPath();let on=false;
        for(let j=0;j<24;j++){const a=(j+.5)/24*Math.PI*2,v=G.vis([Math.cos(a),Math.sin(a),0])>0;const A=pt(...ring[j]),Bq=pt(...ring[j+1]);if(v===front){if(!on)c.moveTo(A.x,A.y);c.lineTo(Bq.x,Bq.y);on=true;}else on=false;}c.stroke();c.restore();});
      g3Motes(G,[0,0,G.base],8,'#fff2b0',.7,26,16,.35);}},
  gnarlroot:{yeti:true,tree:true,OL:'#140c06',T:32,r0:7,seed:29,crownTop:true,armH:.7,faceH:.62,
    L:{bark:'#5a4630',barkD:'#3a2c1c',barkL:'#7a6040',vine:'#4a8a3a',leaf:'#6aa84a'},face:{glow:'rgba(255,170,60,.95)',eye:'#ffd070'},twigLeaf:true,
    deco:G=>{const {T,oxAt,step,rAt}=G;const top=[oxAt(T),0,T+step];
      // bare branches out of the top of the trunk, little leaf tufts on their tips
      for(const [a,l,up] of [[0,8,9],[1.4,9,7],[2.6,7,8],[3.9,8,7],[5.1,9,8]]){const mid=[top[0]+Math.cos(a)*l*.45,Math.sin(a)*l*.45,top[2]+up*.55],tip=[top[0]+Math.cos(a)*l,Math.sin(a)*l,top[2]+up];
        const dz=G.vis([Math.cos(a),Math.sin(a),0])>0?.5:-.5;G.tube([top[0]+Math.cos(a)*rAt(T)*.5,Math.sin(a)*rAt(T)*.5,top[2]-1],mid,2.6,1.8,'#5a4630',{dz});G.tube(mid,tip,1.8,.8,'#4a3a26',{dz});
        G.tube(mid,[mid[0]+Math.cos(a+.9)*3,mid[1]+Math.sin(a+.9)*3,mid[2]+3.2],1,.5,'#4a3a26',{dz,lw:.8});
        G.ball(tip,1.6,'#5a9a3e',{dz:dz+.1,lw:.8});G.ball([tip[0]+.8,tip[1]-.6,tip[2]+.9],1.1,'#78b850',{dz:dz+.2,lw:.7});}
      g3Motes(G,[0,0,T*.6],5,'rgba(150,230,110,.8)',.6,16,12,.3);}},
  gnarledelder:{yeti:true,tree:true,OL:'#140c06',T:26,r0:8,seed:47,canopy:true,armH:.62,faceH:.55,bend:.6,
    trunk:[[0,1.15],[3,.88],[9,.78],[18,.74],[26,.7],[30,.66]],
    L:{bark:'#6a5434',barkD:'#45351f',barkL:'#8e7450',leaf:'#4e9a3a'},face:{eye:'#2a1a0a'},
    deco:G=>{const {T,oxAt,step,c,pt}=G;const cx=oxAt(T)-.5,cz=T+step+7.5,rr=seeded(13);
      // a full round crown of leaves, red apples hanging in it
      const blobs=[[0,0,3,7.5]];for(let k=0;k<9;k++){const a=k/9*Math.PI*2+rr()*.4,e=.2+rr()*.6;blobs.push([Math.cos(a)*7.6*Math.cos(e),Math.sin(a)*7.6*Math.cos(e),Math.sin(e)*5-1.5,4.6+rr()*1.6]);}
      for(const [a,b,h,r] of [[0,0,6.5,5.4],[2,-3,5.5,4.4],[-2,3,5,4.4]])blobs.push([a,b,h,r]);
      const sway=Math.sin(now*.9)*.5;blobs.forEach(([a,b,h,r],k)=>G.ball([cx+a+sway,b,cz+h],r,['#3f8a30','#4e9a3a','#5aa844'][k%3],{lw:1.1}));
      for(let k=0;k<9;k++){const a=rr()*6.28,e=rr()*.9-.2,R=8.6,q=[cx+Math.cos(a)*R*Math.cos(e)+sway,Math.sin(a)*R*Math.cos(e),cz+1+Math.sin(e)*6];G.ball(q,1.25,'#d8282a',{dz:1.5,lw:.7});}
      // a hollow in the trunk low down
      const hq=[oxAt(5)+G.rAt(5)*G.wob(Math.PI*.35)*Math.cos(Math.PI*.35),G.rAt(5)*Math.sin(Math.PI*.35),5+step];G.on(hq,[Math.cos(Math.PI*.35),Math.sin(Math.PI*.35),0],(o,v)=>{c.fillStyle='#1a1008';c.beginPath();c.ellipse(o.x,o.y,1.6*G.Z*v,2.4*G.Z,0,0,7);c.fill();});}}});
Object.assign(B3_TOP,{mistmother:46,hollowking:48,barrowqueen:44,paleregent:46,astrael:50,gnarlroot:52,gnarledelder:56});
Object.assign(B3_ATK,{mistmother:'smash',hollowking:'smash',barrowqueen:'smash',paleregent:'smash',astrael:'smash',gnarlroot:'smash',gnarledelder:'smash'});
Object.assign(B3_HITCOL,{mistmother:'#dcefff',hollowking:'#c8a0ff',barrowqueen:'#b0ffc8',paleregent:'#bfe4ff',astrael:'#fff0a8',gnarlroot:'#b8a070',gnarledelder:'#a8e070'});
{const _dy=drawYeti3d;drawYeti3d=function(p,B,O){return B.robe?drawRobe3d(p,B,O):B.tree?drawTree3d(p,B,O):_dy.apply(this,arguments);};}
