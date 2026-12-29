"use strict";
/* ================= the Cinder Wyrm and Hrimfang drawn anew (owner: "the carts are pretty, the bosses are not") =================
   It was the ridden drake's body in dark colours. Now it has a body of its own, drawn like the special carts: one clean
   outline round each part, three flat tones of light, bright colours. A long curved neck, a horned head with a lit maw,
   half-raised wings, a scaled hull with molten cracks and a tail that ends in a blade.
   drawBoss3d (js/boss3d.js) still does the turning, the attack's timing and the fading; it calls BOSS3D.cinderwyrm.own.
   Hrimfang is its cold sister on the same body: ice crystals for spikes, branching horns, an icicle beard, a breath of frost.
   Same size, same place, same numbers: looks only. Original artwork, drawn in code. */
const WYRM_PAL={cinderwyrm:{OL:'#2a0808',sk:['#6e1218','#b8281f','#ea5a34'],far:['#4c0c14','#7c1a1a','#a03224'],bel:['#c8691e','#ffb63e','#ffe28a'],
  wing:['#ffa040','#e2501f','#7e141c'],bone:['#5c1016','#a8281e','#f07a40'],horn:['#a8865a','#f0dcae','#fff8e2'],claw:'#fff0cc',crack:'255,150,40',core:'#fff2a0',eye:'#ffe95a',glow:'255,120,30',
  ln:'rgba(70,8,14,.58)',streak:'rgba(255,226,140,.34)',mouth:'#7a1408',smoke:'#e8d8d0',ring:'rgba(120,80,40,.6)',shade:'rgba(20,4,4,.3)',fire:['#ff4a14','#ff9a24','#ffe070','#fff8d8']},
 hrimfang:{ice:true,OL:'#0c2244',sk:['#4b86ba','#a2d2ef','#eefaff'],far:['#33648f','#6f9fc6','#a6d0ea'],bel:['#4a9ad2','#8fdcfa','#dcf8ff'],
  wing:['#7fe0ff','#2f7fd4','#1c2f7c'],bone:['#3f74a8','#9ccbe8','#f0fbff'],horn:['#3f9fe0','#8fe4ff','#f0fdff'],claw:'#eefbff',crack:'60,170,255',core:'#e8ffff',eye:'#a4ffff',glow:'110,210,255',
  ln:'rgba(10,44,90,.55)',streak:'rgba(255,255,255,.42)',mouth:'#123a70',smoke:'#f0faff',ring:'rgba(60,130,190,.6)',shade:'rgba(6,20,44,.28)',fire:['#3f9cf0','#86d6ff','#cdf3ff','#ffffff']}};
// a soft light, one small picture per colour; it fades to clear colour (B3.glow fades to black, which smudged pale ground)
const BK_GL=new Map();function bkGlow(c,o,r,rgb,a){if(!(r>0)||!(a>0)||a<.3&&typeof LD!=='undefined'&&LD.on)return; // the faintest are left out on struggling phones
  let s=BK_GL.get(rgb);if(!s){s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${rgb},1)`);q.addColorStop(.45,`rgba(${rgb},.42)`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);BK_GL.set(rgb,s);}
  c.globalAlpha=B3.ga*Math.min(1,a);c.drawImage(s,o.x-r,o.y-r,r*2,r*2);c.globalAlpha=B3.ga;}
/* the drawing tools shared by the newly drawn bosses (this file and js/bossart2.js): C is the palette, Z the size */
function bossKit(p,C,O,Zs){const c=ctx,x=p.x,y=p.y,key=O.key,k=O.k||1,th=m3Heading(key,p),cs=Math.cos(th),sn=Math.sin(th),Z=Zs||1.12,OL=C.OL,fr=cs+sn,sd=cs-sn; // fr > 0: it comes toward the camera
  let mv=!!p.moving;const LV=M3.live.get(key)||{t:now,a:th,tph:0};{const dt=Math.max(.001,Math.min(.1,now-LV.t));let da=th-LV.a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;const w=Math.abs(da/dt);LV.a=th;LV.t=now;if(!mv&&w>.45){mv=true;LV.tph=(LV.tph||0)+Math.min(2.5,w)*dt*2.2;}M3.live.set(key,LV);}
  const ph=(mountPhase(key,p,'emberdrake')/k+(LV.tph||0))*66/36,cm=B3.cur,ba=cm&&cm._b3atk!=null?now-cm._b3atk:9,fa=cm&&cm._b3fire?now-cm._b3fire:9,u=ba<B3_ATK_DUR?ba/B3_ATK_DUR:-1,E=v=>v<=0?0:v>=1?1:v*v*(3-2*v);
  const rear=u<0?0:u<.34?E(u/.34):1-E((u-.34)/.14),str=u<0?0:u<.34?0:u<.48?E((u-.34)/.14):1-E((u-.48)/.52),idle=Math.sin(now*1.5),br=Math.sin(now*1.9);
  const pt=(a,b,h)=>{a*=Z;b*=Z;h*=Z;const wx=a*cs-b*sn,wy=a*sn+b*cs;return {x:x+(wx-wy)/Math.SQRT2,y:y+(wx+wy)/(2*Math.SQRT2)-h,d:wx+wy};},dep=(a,b)=>Z*(a*fr+b*sd);
  const thin=c.hasOwnProperty('stroke')&&window.M3_OLW>0?window.M3_OLW:1,lw=bkLine(B3.cur),items=[],add=(d,fn)=>items.push([d,fn]); // dark strokes are thinned for the older bosses (js/mob3d.js): ask for more here
  const trace=(q,open)=>{c.beginPath();q.forEach((v,i)=>i?c.lineTo(v.x,v.y):c.moveTo(v.x,v.y));if(!open)c.closePath();},stroke=w=>{c.strokeStyle=OL;c.lineWidth=w/thin;c.stroke();},edge=w=>stroke(w*lw),P3=l=>l.map(v=>pt(v[0],v[1],v[2]));
  const glow=(o,r,a,col)=>bkGlow(c,o,r,col||C.glow,a);
  // a smooth line of rounds through the given points [a,b,h,r]
  const flow=(l,n)=>{const q=[];for(let i=0;i<l.length-1;i++){const p0=l[Math.max(0,i-1)],p1=l[i],p2=l[i+1],p3=l[Math.min(l.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;q.push([0,1,2,3].map(m=>.5*(2*p1[m]+(p2[m]-p0[m])*t+(2*p0[m]-5*p1[m]+4*p2[m]-p3[m])*t2+(3*p1[m]-p0[m]-3*p2[m]+p3[m])*t3)));}}q.push(l[l.length-1]);return q;};
  // few rounds, joined by bands (many overlapping rounds were three times slower to fill); both wind the same way
  const keep=o=>{const k=[o[0]];for(let i=1;i<o.length-1;i++){const a=k[k.length-1],v=o[i];if(Math.hypot(v.x-a.x,v.y-a.y)>a.r*.85||Math.abs(v.r-a.r)>a.r*.4)k.push(v);}k.push(o[o.length-1]);return k;};
  const discs=(o,ox,oy,s,e)=>{c.beginPath();let X=0,Y=0,R=0;o.forEach((v,i)=>{const r=Math.max(.2,v.r*s+(e||0)),a=v.x+v.r*ox,b=v.y+v.r*oy;c.moveTo(a+r,b);c.arc(a,b,r,0,6.2832);
    if(i){const dx=a-X,dy=b-Y,l=Math.hypot(dx,dy);if(l>.4){const nx=-dy/l,ny=dx/l;c.moveTo(X+nx*R,Y+ny*R);c.lineTo(X-nx*R,Y-ny*R);c.lineTo(a-nx*r,b-ny*r);c.lineTo(a+nx*r,b+ny*r);c.closePath();}}X=a;Y=b;R=r;});};
  edge.line=w=>stroke(Math.max(w*lw,w-2*(1-lw))); // under a coloured line of its own: only what sticks out gets thinner
  // one part: outline, shade, body tone, light on the upper left
  const tube=(q,T,ow)=>{const o=keep(q.map(v=>{const w=pt(v[0],v[1],v[2]);w.r=Math.max(.3,v[3])*Z;return w;}));c.fillStyle=OL;discs(o,0,0,1,(ow==null?1.15:ow)*lw);c.fill();c.fillStyle=T[0];discs(o,0,0,1);c.fill();c.fillStyle=T[1];discs(o,-.1,-.15,.84);c.fill();c.fillStyle=T[2];discs(o,-.3,-.4,.42);c.fill();return o;};
  const spike=(b0,b1,tip,T,w)=>{const a=pt(...b0),b=pt(...b1),t=pt(...tip),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    if(Math.hypot(t.x-m.x,t.y-m.y)<2.6)return; // pointing straight at or away from the camera
    if(Math.hypot(a.x-b.x,a.y-b.y)<2.2){const l=Math.hypot(t.x-m.x,t.y-m.y)||1,nx=-(t.y-m.y)/l*1.3,ny=(t.x-m.x)/l*1.3;a.x=m.x+nx;a.y=m.y+ny;b.x=m.x-nx;b.y=m.y-ny;} // seen edge-on it keeps a little width
    trace([a,t,b]);c.fillStyle=T[1];c.fill();edge(w||1.1);c.fillStyle=T[2];trace([a,t,m]);c.fill();};
  const raise=u<0?0:u<.42?Math.sin(Math.min(1,u/.36)*Math.PI/2):u<.55?1-(u-.42)/.13:0,slam=u<.42?0:u<.55?E((u-.42)/.13):1-E((u-.55)/.45); // the smash and the cast: hands up, then down or out
  const done=()=>{items.sort((A,B)=>A[0]-B[0]);for(const it of items)it[1]();};
  return {c,x,y,cs,sn,Z,OL,fr,sd,mv,ph,ba,fa,u,E,rear,str,idle,br,pt,dep,thin,lw,add,trace,edge,P3,glow,flow,keep,discs,tube,spike,raise,slam,done};}
function drawWyrm(p,C,O){const {c,Z,OL,fr,sd,mv,ph,fa,E,rear,str,idle,br,pt,dep,add,trace,edge,glow,flow,keep,discs,tube,spike,done}=bossKit(p,C,O),ice=!!C.ice;
  const up=22+(mv?Math.sin(ph*2)*.7:br*.45)+rear*2;
  c.save();c.lineJoin='round';c.lineCap='round';
  // shadow and the heat it leaves on the ground
  {const q=[];for(let i=0;i<22;i++){const t=i/22*6.2832;q.push(pt(-3+Math.cos(t)*27,Math.sin(t)*14,0));}c.fillStyle=C.shade;trace(q);c.fill();const g=pt(2,0,0);c.save();c.translate(g.x,g.y);c.scale(1,.5);glow({x:0,y:0},36,.2+.05*idle);c.restore();}

  // ---- legs: thigh, shin, foot with three claws ----
  const legs=[[-12,-1,0],[8,-1,1.571],[-12,1,3.1416],[8,1,4.712]];
  for(const [ha,b,o] of legs){const hind=ha<0,near=b*sd>=0,T=near||Math.abs(sd)<.35?C.sk:C.far;let f=0,lf=0;if(mv){const v=((ph+o)/6.2832%1+1)%1;if(v<.62)f=6.2*(1-2*v/.62);else{const w=(v-.62)/.38;f=6.2*(2*E(w)-1);lf=Math.sin(w*Math.PI)*5;}}
    const a0=ha+(hind?2:3)+f-str*(hind?0:-2),bb=b*(hind?11:10.4);
    add(dep(ha,b*9)+(hind?0:1),()=>{if(hind){tube(flow([[a0-3.4,bb,8+lf,3.1],[a0-1.4,bb,3.4+lf,2.9],[a0+2,bb,2.4+lf,3.1]],4),T);tube(flow([[ha,b*7.6,up+1,7.2],[ha+3+f*.4,b*10,up-7+lf*.4,6],[a0-3.6,bb,9.4+lf,3.5]],4),T);}
      else{tube(flow([[a0-1.8,bb,9+lf,3.2],[a0-.8,bb,3.6+lf,2.9],[a0+2,bb,2.4+lf,3.1]],4),T);tube(flow([[ha+1,b*7.2,up+1,6.8],[ha-1+f*.35,b*10,up-6.6+lf*.4,4.8],[a0-2,bb,9.6+lf,3.4]],4),T);}
      for(const s of [-1,0,1])spike([a0+2.6,bb+s*2.2-1.1,3.4+lf],[a0+3.2,bb+s*2.2+1.1,1.2+lf],[a0+7.4,bb+s*3,.7+lf],[OL,C.claw,'#fff'],.9);});}

  // ---- the tail: a long curve that ends in a blade ----
  const tl=[];for(let i=0;i<=7;i++){const t=i/7,w=Math.sin(now*(mv?3.4:1.4)-t*2.6)*t*(mv?6:4.4)+t*t*13;tl.push([-15-t*29+t*t*3,w,up+1-Math.sin(t*2.7)*11+t*t*12,6.4*(1-t)**.9+1.1]);}
  add(dep(-30,0),()=>{const q=flow(tl,4),n=q.length-1;const e=q[n],d=q[n-4],o=pt(e[0],e[1],e[2]),v=pt(d[0],d[1],d[2]),an=Math.atan2(o.y-v.y,o.x-v.x);
    c.save();c.translate(o.x,o.y);c.rotate(an);if(ice){for(const [ro,l,w] of [[-.62,11,2.6],[.62,11,2.6],[0,18,3.2]]){c.save();c.rotate(ro);c.beginPath();c.moveTo(-2,0);c.lineTo(l*.45,-w);c.lineTo(l,0);c.lineTo(l*.45,w);c.closePath();c.fillStyle=C.horn[1];c.fill();edge(1.4);c.fillStyle=C.wing[1];c.beginPath();c.moveTo(-1,.4);c.lineTo(l*.45,w*.8);c.lineTo(l-1,.2);c.closePath();c.fill();c.restore();}c.restore();}
    else{c.beginPath();c.moveTo(-2,0);c.quadraticCurveTo(0,-8.5,6,-9);c.quadraticCurveTo(7,-4.4,17,0);c.quadraticCurveTo(7,4.4,6,9);c.quadraticCurveTo(0,8.5,-2,0);c.closePath();c.fillStyle=C.wing[1];c.fill();edge(1.6);c.fillStyle=C.wing[0];c.beginPath();c.moveTo(0,-.6);c.quadraticCurveTo(2,-6,5,-6.6);c.quadraticCurveTo(6,-3,14,-.4);c.closePath();c.fill();c.restore();}
    tube(q,C.sk);for(let i=2;i<n-1;i+=3){const a=q[i],l=a[3]*.8+1.6;spike([a[0]+1.7,a[1],a[2]+a[3]*.86],[a[0]-1.7,a[1],a[2]+a[3]*.86],[a[0]-3,a[1],a[2]+a[3]+l],C.horn,1);}});

  // ---- the body: belly plates, scales on the near flank, molten cracks ----
  const body=flow([[-15,0,up+.4,8.2],[-9,0,up+.8,9.8],[-1,0,up+.6,10.2],[7,0,up+1.6,11.2+br*.25],[12.5,0,up+3.4,9.6]],4),nb=sd>=0?1:-1;
  const flank=(a,u0)=>{let i=0;while(i<body.length-2&&body[i+1][0]<a)i++;const r=body[i][3];return [a,nb*Math.sin(u0)*r,body[i][2]+Math.cos(u0)*r];};
  add(dep(-2,0),()=>{tube(body,C.sk,1.4);
    if(Math.abs(sd)>.25){for(let r=0;r<3;r++)for(let i=0;i<8;i++){const a=-15+i*4+(r%2?2:0),v=pt(...flank(a,.62+r*.36));c.beginPath();c.arc(v.x,v.y-1,2.9,.15,2.95);c.strokeStyle=C.ln;c.lineWidth=1.05;c.stroke();}
      const bl=[];for(let i=1;i<=7;i++)bl.push(pt(...flank(-16+i*4,i===1||i===7?2.3:2.02)));const bt=[];for(let i=7;i>=1;i--)bt.push(pt(...flank(-16+i*4,2.66)));trace([...bl,...bt.map(v=>v)]);c.fillStyle=C.bel[0];c.fill();trace([...bl.map(v=>({x:v.x,y:v.y+.8})),...bt]);c.fillStyle=C.bel[1];c.fill();
      for(let i=1;i<8;i++){const v=pt(...flank(-16+i*4,2.05)),w=pt(...flank(-17+i*4,2.62));c.strokeStyle=C.bel[0];c.lineWidth=1.2;c.beginPath();c.moveTo(v.x,v.y);c.lineTo(w.x,w.y);c.stroke();}
      trace(bl,1);c.strokeStyle=C.ln;c.lineWidth=1.2;c.stroke();}
    // molten cracks, breathing with it
    if(Math.abs(sd)>.25){const pl=.75+.25*Math.sin(now*2.6)+rear*.3;for(const a of [-9,-3,3]){const q=[[a+3,.3],[a+.4,.72],[a+2,.95],[a-1,1.35],[a+.2,1.6]].map(v=>pt(...flank(v[0],v[1]))),b=[q[1],pt(...flank(a-2.4,.86))];glow(q[1],8,.3*pl);for(const [w,col] of [[2.4,`rgba(${C.glow},.9)`],[1,C.core]]){c.strokeStyle=col;c.lineWidth=w;trace(q,1);c.stroke();c.lineWidth=w*.8;trace(b,1);c.stroke();}}}
    for(let i=0;i<5;i++){const a=-14+i*5.2,f=flank(a,0),l=(4.6+Math.sin(i/4*Math.PI)*2.4)*(ice?1.7:1);if(ice)for(const b of [-1,1])spike([a+2,b*3,f[2]-1.6],[a-2,b*3,f[2]-1.6],[a-3,b*6,f[2]+l*.6],C.horn,1);spike([a+2.5,0,f[2]-.8],[a-2.5,0,f[2]-.8],[a-3.4,0,f[2]+l],C.horn);}});

  // ---- wings: an arm, three fingers and a glowing skin with a scalloped edge ----
  const flap=mv?Math.sin(ph*1.2)*.16:idle*.06,ra=.04+flap+rear*.3-str*.32;
  for(const b of [-1,1]){const R=(a,o,h)=>{const cr=Math.cos(ra),sr=Math.sin(ra);return [a-str*2,b*(5.4+o*cr-h*sr),up+8+o*sr+h*cr];},rt=R(4,0,0),el=R(-1,9,13),wr=R(5,17,27),tp=[R(-10,35,31),R(-26,31,18),R(-31,20,4)],at=[-13,b*5,up+7];
    add(dep(-3,b*15)*.8,()=>{const w=pt(...wr),q=[pt(...rt),pt(...el),w],t=tp.map(v=>pt(...v)),z=pt(...at),mid=(A,B,f)=>({x:(A.x+B.x)/2+(w.x-(A.x+B.x)/2)*f,y:(A.y+B.y)/2+(w.y-(A.y+B.y)/2)*f});
      const skin=()=>{c.beginPath();c.moveTo(q[0].x,q[0].y);c.lineTo(q[1].x,q[1].y);c.lineTo(w.x,w.y);c.quadraticCurveTo((w.x+t[0].x)/2,(w.y+t[0].y)/2-3,t[0].x,t[0].y);let P=t[0];for(const N of [t[1],t[2],z]){const m=mid(P,N,.36);c.quadraticCurveTo(m.x,m.y,N.x,N.y);P=N;}c.closePath();};
      const g=c.createRadialGradient(w.x,w.y,2,w.x,w.y,44);g.addColorStop(0,C.wing[0]);g.addColorStop(.45,C.wing[1]);g.addColorStop(1,C.wing[2]);skin();c.fillStyle=g;c.fill();edge(2.3);
      for(const [A,B] of [[t[0],t[1]],[t[1],t[2]],[t[2],z]]){const m=mid(A,B,.3);c.strokeStyle=C.streak;c.lineWidth=2.6;c.beginPath();c.moveTo(w.x+(m.x-w.x)*.25,w.y+(m.y-w.y)*.25);c.lineTo(w.x+(m.x-w.x)*.78,w.y+(m.y-w.y)*.78);c.stroke();}
      for(const v of t){c.beginPath();c.moveTo(w.x,w.y);c.quadraticCurveTo((w.x+v.x)/2,(w.y+v.y)/2-2.4,v.x,v.y);edge.line(3.4);c.strokeStyle=C.bone[1];c.lineWidth=1.9;c.stroke();c.strokeStyle=C.bone[2];c.lineWidth=.7;c.stroke();}
      if(ice)for(const v of t){trace([{x:v.x-1.8,y:v.y-1},{x:v.x,y:v.y+7.5},{x:v.x+1.8,y:v.y-1}]);c.fillStyle=C.horn[1];c.fill();edge(1);}
      tube(flow([[...rt,4],[...el,2.8],[...wr,2.1]],6),C.bone,1);const cl=pt(wr[0]+4,wr[1],wr[2]+6);trace([{x:w.x-2.1,y:w.y},cl,{x:w.x+2.1,y:w.y+.6}]);c.fillStyle=C.claw;c.fill();edge(1.1);});}

  // ---- the ice wyrm's mane: long tufts of frost round the base of the neck ----
  if(ice)add(dep(13,0)+(fr>0?2:7),()=>{const T=[];for(let i=0;i<13;i++){const t=(i-6)/6*2.5,w=Math.sin(now*1.6+i*1.3)*.8,sn1=Math.sin(t),cs1=Math.cos(t),o=pt(12,sn1*7,up+6+cs1*7),e=pt(6-Math.abs(t)*.8-(i%2)*2.6+(cs1<0?7:0),sn1*(15+(i%2)*3)+w,up+6+cs1*(15+(i%2)*2.4));T.push({o,e,i});}
    T.sort((A,B)=>A.o.d-B.o.d||A.i%2-B.i%2);for(const {o,e,i} of T){const dx=e.x-o.x,dy=e.y-o.y,l=Math.hypot(dx,dy)||1,nx=-dy/l*4.4,ny=dx/l*4.4,mx=o.x+dx*.5,my=o.y+dy*.5;c.beginPath();c.moveTo(o.x+nx,o.y+ny);c.quadraticCurveTo(mx+nx,my+ny,e.x,e.y);c.quadraticCurveTo(mx-nx,my-ny,o.x-nx,o.y-ny);c.closePath();c.fillStyle=i%2?'#cdeafb':'#ffffff';c.fill();edge(1.3);c.strokeStyle='#9fd0ee';c.lineWidth=1;c.beginPath();c.moveTo(o.x,o.y);c.quadraticCurveTo(mx+nx*.3,my+ny*.3,o.x+dx*.8,o.y+dy*.8);c.stroke();}});

  // ---- neck and head: it rears back, then snaps forward ----
  const L3=(A,B,D)=>A+(B-A)*rear+(D-A)*str,hs=Math.sin(now*1.1)*1.2*(1-str),ha=L3(23,14,33),hh=up+L3(24,30,9)+(mv?Math.sin(ph*2+1)*.8:idle*.8),tilt=L3(.3,-.18,.42),cq=Math.cos(tilt),sq=Math.sin(tilt),hp=(f,b,v)=>[ha+f*cq+v*sq,hs+b,hh-f*sq+v*cq];
  const nk=flow([[10,0,up+4,9.4],[17,hs*.1,up+8,7.6],[L3(21,17,24),hs*.4,up+L3(15,18,9),6.2],[ha-3,hs*.9,hh-3.4,5.4],[ha,hs,hh,5.4]],5);
  add(dep(18,0)+(fr>0?6:-6),()=>{tube(nk,C.sk,1.3);
    // plates down the throat: seen from the front and the side, never from behind
    if(fr>-.5){const pl=nk.map((v,i)=>{const n=nk[Math.min(nk.length-1,i+1)],m=nk[Math.max(0,i-1)],dx=n[0]-m[0],dz=n[2]-m[2],l=Math.hypot(dx,dz)||1;const w=pt(v[0]+dz/l*v[3]*.52,v[1],v[2]-dx/l*v[3]*.52);w.r=v[3]*.5*Z;return w;});const pk=keep(pl);c.fillStyle=C.bel[0];discs(pk,0,0,1,1);c.fill();c.fillStyle=C.bel[1];discs(pk,0,0,1);c.fill();c.fillStyle=C.bel[2];discs(pk,-.2,-.1,.45);c.fill();
      c.strokeStyle=C.bel[0];c.lineWidth=1.2;for(let i=2;i<pl.length-3;i+=2){const v=pl[i],w=pl[i+1],an=Math.atan2(w.y-v.y,w.x-v.x)+1.5708;c.beginPath();c.moveTo(v.x-Math.cos(an)*v.r*1.1,v.y-Math.sin(an)*v.r*1.1);c.quadraticCurveTo(v.x+(v.x-w.x)*.6,v.y+(v.y-w.y)*.6,v.x+Math.cos(an)*v.r*1.1,v.y+Math.sin(an)*v.r*1.1);c.stroke();}
      if(rear+str>.05){for(let i=0;i<pl.length;i+=4){const v=pl[i];glow(v,v.r*2.4,.5*Math.min(1,rear+str));}}}
    for(let i=3;i<nk.length-3;i+=4){const v=nk[i],n=nk[i+1],dx=n[0]-v[0],dz=n[2]-v[2],l=Math.hypot(dx,dz)||1,A=dx/l,B=dz/l,r=v[3]*.84,sl=ice?(i%8===3?9.5:6.4):5.4;spike([v[0]-B*r+A*2.1,v[1],v[2]+A*r+B*2.1],[v[0]-B*r-A*2.1,v[1],v[2]+A*r-B*2.1],[v[0]-B*(r+sl)-A*2.4,v[1],v[2]+A*(r+sl)-B*2.4],C.horn);}});
  const open=1.1+Math.max(0,idle)*.5+rear*1.6+(fa<.55?4.4*(1-fa/.55*.6):str*3),hd=dep(ha+4,0)+(fr>0?24:-24);
  add(hd,()=>{
    const horn=b=>{const q=flow([[...hp(-1.5,b*3.2,3.6),2.5],[...hp(-7,b*5.6,6.6),2.1],[...hp(-13.5,b*6.4,8.4),1.5],[...(ice?hp(-22,b*7.4,15.5):hp(-19,b*5.4,13)),.35]],5);if(ice)for(const [j,l] of [[6,7],[10,5.6]]){const v=q[j];spike([v[0]+1.5,v[1],v[2]],[v[0]-1.5,v[1],v[2]],[v[0]-1,v[1]+b*2.4,v[2]+l],C.horn,1);}tube(q,C.horn,1.1);for(let i=2;i<10;i+=3){const v=pt(q[i][0],q[i][1],q[i][2]),r=q[i][3]*Z*.8;c.strokeStyle=C.ring;c.lineWidth=.9;c.beginPath();c.moveTo(v.x-r*.4,v.y-r);c.lineTo(v.x+r*.4,v.y+r);c.stroke();}},
      fan=b=>{const q=[[1,b*4.6,1.6],[-6.6,b*9,4.4],[-4.6,b*7,.8],[-9,b*9,-1.2],[-4.4,b*6.4,-2.6],[-6.4,b*7,-6.6],[1.4,b*4.2,-3.2]].map(v=>pt(...hp(...v)));trace(q);c.fillStyle=C.wing[1];c.fill();edge(1.3);c.strokeStyle=C.wing[0];c.lineWidth=1;for(const i of [1,3,5]){c.beginPath();c.moveTo((q[0].x+q[6].x)/2,(q[0].y+q[6].y)/2);c.lineTo(q[i].x*.85+q[0].x*.15,q[i].y*.85+q[0].y*.15);c.stroke();}};
    const back=b=>dep(-8,b*6)<0;for(const b of [-1,1])if(back(b)){horn(b);fan(b);}
    // the jaw, the lit mouth, then the upper head over them
    const jw=flow([[...hp(1,0,-3.4),3.4],[...hp(6.5,0,-4.4-open*.55),2.7],[...hp(12,0,-4-open),1.9]],4);if(ice)for(const [f,l] of [[3,5],[6.4,7.4],[9.8,5.6]]){const v=hp(f,0,-5.4-open*(f>5?.7:.2));spike([v[0]-1.5,v[1],v[2]],[v[0]+1.5,v[1],v[2]],[v[0]-1,v[1],v[2]-l],C.horn,.9);}tube(jw,C.sk);
    if(open>1.6||fr>-.4){const q=[hp(2,2.4,-2.6),hp(12.6,1.8,-1.4),hp(12.6,-1.8,-1.4),hp(12,-1.4,-3-open),hp(12,1.4,-3-open),hp(3,2.2,-3.6-open*.3)].map(v=>pt(...v));trace(q);c.fillStyle=C.mouth;c.fill();const m=pt(...hp(8,0,-2.6-open*.4));glow(m,6+open*1.6,.55+Math.min(.45,open*.1));c.fillStyle=C.core;c.globalAlpha=B3.ga*Math.min(1,.25+open*.16);c.beginPath();c.ellipse(m.x,m.y,2.4,1+open*.22,0,0,7);c.fill();c.globalAlpha=B3.ga;}
    for(const b of [-1,1])for(const f of [6.4,11.2]){const v=hp(f,b*1.7,-2.9-open*(f>9?.9:.55)),t=hp(f+.2,b*1.9,-.6-open*(f>9?.9:.55));spike([v[0]-.8,v[1],v[2]],[v[0]+.8,v[1],v[2]],t,[OL,C.claw,'#fff'],.7);}
    tube(flow([[...hp(-2.4,0,.6),5.9],[...hp(2.4,0,1.2),6],[...hp(7,0,.6),4.5],[...hp(11,0,.1),3.9],[...hp(13.6,0,0),3.2]],4),C.sk,1.3);
    for(const b of [-1,1])for(const [f,l] of [[12.6,3.4],[9.4,2.2],[6.6,1.8]]){const v=hp(f,b*2.7,-2);if(dep(v[0]-ha,v[1]-hs)<-2)continue;spike([v[0]-.95,v[1],v[2]+.3],[v[0]+.95,v[1],v[2]+.3],[v[0]+.2,v[1],v[2]-l],[OL,C.claw,'#fff'],.8);}
    for(const [f,h] of [[13.4,3],[9.4,3.8]]){const v=hp(f,0,h*.8);spike([v[0]+1.3,v[1],v[2]],[v[0]-1.3,v[1],v[2]],hp(f-1.6,0,h+2.8),C.horn,.9);}
    for(const b of [-1,1])if(!back(b)){fan(b);horn(b);}
    // nostrils, eyes under a heavy brow
    for(const b of [-1,1]){const s=dep(1.2,b*1.5);if(s>0){const n=pt(...hp(15.4,b*1.6,1.3));c.fillStyle=OL;c.beginPath();c.ellipse(n.x,n.y,1.05,.75,0,0,7);c.fill();}
      if(dep(3,b*5)>.6){const e=pt(...hp(4.6,b*4.5,2.6)),w=pt(...hp(7.4,b*3.7,2.2)),z=pt(...hp(1.4,b*5.2,4.6)),an=Math.atan2(w.y-e.y,w.x-e.x);glow(e,8,.75);c.save();c.translate(e.x,e.y);c.rotate(Math.abs(w.x-e.x)<.6?0:an);c.beginPath();c.ellipse(0,0,2.9,2.1,0,0,7);c.fillStyle=C.eye;c.fill();edge(1.2);c.fillStyle='#fffdf0';c.beginPath();c.arc(-.9,-.7,.8,0,7);c.fill();c.restore();c.fillStyle=OL;c.beginPath();c.ellipse(e.x+(w.x-e.x)*.16,e.y,.75,1.8,0,0,7);c.fill();
        const s=pt(...hp(7.6,b*3.3,3.6));c.beginPath();c.moveTo(z.x,z.y-1);c.lineTo(s.x,s.y);edge(2.7);c.strokeStyle=C.sk[2];c.lineWidth=1;c.beginPath();c.moveTo(z.x,z.y-2);c.lineTo(s.x,s.y-1.2);c.stroke();}}
    // smoke curls from the nose; the breath is a long tongue of fire
    const m=pt(...hp(15,0,-2.4-open*.4));if(fa>.55)for(let i=0;i<3;i++){const t=(now*.6+i/3)%1,v=pt(...hp(16+t*7,(i-1)*1.6,2+t*9));c.globalAlpha=B3.ga*(1-t)*.55;c.fillStyle=i===1?C.fire[1]:C.smoke;c.beginPath();c.arc(v.x,v.y,1+t*2.6,0,7);c.fill();}
    else{const t=fa/.55,ln=46*E(Math.min(1,fa/.16)),al=t<.6?1:1-(t-.6)/.4,e=pt(...hp(15+ln,0,-3-ln*.16));glow({x:(m.x+e.x)/2,y:(m.y+e.y)/2},30,.6*al);C.fire.forEach((col,j)=>{c.fillStyle=col;c.globalAlpha=B3.ga*al*(j?.95:.8);const pts=[];for(let i=0;i<14;i++){const f=i/13,fl=Math.sin(now*30+i*.9+j)*f*2.4,r=(1.6+Math.sin(Math.min(1,f*1.06)*2.5)*7.6)*(1-j*.23),X=m.x+(e.x-m.x)*f*(1-j*.08),Y=m.y+(e.y-m.y)*f*(1-j*.08)+fl;pts.push({x:X,y:Y,r:Math.max(.6,r)});}discs(pts,0,0,1);c.fill();});}
    if(ice&&fa<.55)for(let i=0;i<9;i++){const t=(now*1.7+i/9)%1,v=pt(...hp(17+t*44,Math.sin(i*2.4)*t*13,-3-t*7+Math.cos(i*3.1)*t*7));c.globalAlpha=B3.ga*(1-t);c.fillStyle='#fff';c.beginPath();for(let q=0;q<8;q++){const an=q*.785+i,r=q%2?.8:3;c.lineTo(v.x+Math.cos(an)*r,v.y+Math.sin(an)*r);}c.closePath();c.fill();}
    c.globalAlpha=B3.ga;});
  // embers rise off its back; round the ice wyrm snow drifts down
  if(ice)add(90,()=>{for(let i=0;i<9;i++){const t=(now*.26+i*.37)%1,v=pt(-26+i*7,Math.sin(i*1.9)*16,up+34-t*50);c.globalAlpha=B3.ga*Math.sin(t*Math.PI)*.95;c.fillStyle='#fff';c.beginPath();c.arc(v.x+Math.sin(now*1.4+i)*4,v.y,i%3?1:1.6,0,7);c.fill();}c.globalAlpha=B3.ga;});
  else add(90,()=>{for(let i=0;i<8;i++){const t=(now*.42+i*.37)%1,v=pt(-20+i*5,Math.sin(i*1.9)*8,up+8+t*36);c.globalAlpha=B3.ga*Math.sin(t*Math.PI);c.fillStyle=i%2?'#ffd060':'#ff7a24';c.beginPath();c.arc(v.x+Math.sin(now*2+i)*2,v.y,1.7-t*.9,0,7);c.fill();}c.globalAlpha=B3.ga;});
  done();c.restore();return up;}
for(const id in WYRM_PAL){BOSS3D[id].own=(p,o)=>drawWyrm(p,WYRM_PAL[id],o);B3_TOP[id]=72;} // the health bar sits over the taller head
