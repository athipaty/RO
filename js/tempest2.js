"use strict";
/* ================= Tempest Sage's skills made heavier (v2.3.336, user request) =================
   The same damage; only the look and the sound grow. The effect names stay (tsStrike, tsMeteor, tsStorm, tsClock) so
   everything that already uses them keeps working.
   - Thunder Lance: the javelin crackles with a halo of arcs; where it lands the light dims, then a great split bolt
     falls from high above and re-strikes three times, the screen flashes, the ground is scorched with glowing cracks,
     arcs race out across it and a shockwave of dust rolls away.
   - Meteor: the sky goes dark and red, a huge burning rock tears down with a fire tail and smoke; it hits with a
     screen-wide flash, a fireball that swells and turns to a rising mushroom of smoke, two shockwaves, rocks thrown
     high, and a deep crater whose lava cracks glow on after.
   - Tempest: a black storm mass churns overhead, a wall of wind and debris spins round you, rain slants down, eight
     heavy split bolts hammer the ground with flashes, and the grass is flattened outward.
   - Time Stop: everything near turns pale and still under a glassy dome, dust hangs frozen in the air, and when the
     hands stop a shock ring cracks across it like glass.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
const TS2={};
function ts2Flash(col,al){ctx.save();const d=typeof DPR!=='undefined'?DPR:1;ctx.setTransform(d,0,0,d,0,0);ctx.fillStyle=rgba(col,al);
  ctx.fillRect(0,0,typeof VW!=='undefined'?VW:innerWidth,typeof VH!=='undefined'?VH:innerHeight);ctx.restore();}
function ts2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function ts2Bolt(x0,y0,x1,y1,seed,big){const r=seeded(seed),path=sc2Path(x0,y0,x1,y1,r,.22);ctx.lineCap='round';ctx.lineJoin='round';
  sc2Stroke(path,big?26:16,'rgba(150,130,255,.18)');sc2Stroke(path,big?10:6,'rgba(170,190,255,.8)');sc2Stroke(path,big?3.6:2.2,'#ffffff');
  for(let b=0;b<(big?5:3);b++){const st=path[4+Math.floor(r()*(path.length-12))],an=Math.atan2(y1-y0,x1-x0)+(r()-.5)*2,L=30+r()*60,
    fork=sc2Path(st[0],st[1],st[0]+Math.cos(an)*L,st[1]+Math.sin(an)*L,r,.35);sc2Stroke(fork,big?4:3,'rgba(170,190,255,.55)');sc2Stroke(fork,1.2,'rgba(255,255,255,.9)');}}

// ---------------- Thunder Lance ----------------
function ts2LanceShot(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0,an=Math.atan2(ty,tx),tt=performance.now()/1000;ctx.rotate(an);
  const g=ctx.createRadialGradient(0,0,2,0,0,26);g.addColorStop(0,'rgba(230,220,255,.6)');g.addColorStop(1,'rgba(150,130,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(-4,0,30,14,0,0,7);ctx.fill();
  if(!window.LITE){ctx.shadowColor='#b8a8ff';ctx.shadowBlur=18;}ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(6,-5);ctx.lineTo(-28,-2);ctx.lineTo(-28,2);ctx.lineTo(6,5);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle='#c8b8ff';ctx.lineWidth=1.4;const r=seeded(Math.floor(tt*30));
  for(let j=0;j<4;j++){const p=sc2Path(-30,0,24,0,r,.18);ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(const q of p)ctx.lineTo(q[0],q[1]+(j-1.5)*1.5);ctx.stroke();}
  for(let i=0;i<5;i++){const ph=(tt*4+i/5)%1;ctx.fillStyle=`rgba(230,225,255,${1-ph})`;ctx.fillRect(-20-ph*40,(r()-.5)*16*ph,2,2);}}
FXK.tsStrike=(f,a)=>{const h=f.h||14,T=a*(f.dur||1.2),top=f.y-460,hit=f.y-h*.5,R=seeded(f.seed||7);
  // the light dims round it first
  if(T<.5){const al=T<.12?T/.12:(.5-T)/.38;const g=ctx.createRadialGradient(f.x,f.y-60,0,f.x,f.y-60,300);g.addColorStop(0,`rgba(10,10,30,${.38*al})`);g.addColorStop(.6,`rgba(10,10,30,${.25*al})`);g.addColorStop(1,'rgba(10,10,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-60,300,0,7);ctx.fill();}
  // three strikes from high above, each a new path
  const fl=[[0,.08],[.12,.19],[.25,.34]].findIndex(([s,e])=>T>=s&&T<e);
  if(fl>=0){if(!window.LITE){ctx.shadowColor='#c8b8ff';ctx.shadowBlur=20;}ts2Bolt(f.x+30,top,f.x,hit,(f.seed||7)+fl*31,true);ctx.shadowBlur=0;
    if(fl===0||fl===1)ts2Flash('#eae4ff',fl?.18:.32);
    const g=ctx.createRadialGradient(f.x,hit,2,f.x,hit,70);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(200,190,255,.6)');g.addColorStop(1,'rgba(150,130,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,hit,70,0,7);ctx.fill();}
  // scorch with glowing cracks
  const sa=T<1?1:Math.max(0,(1.6-T)/.6);ctx.fillStyle=`rgba(25,20,30,${.5*sa})`;ctx.beginPath();ctx.ellipse(f.x,f.y,34,14,0,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(200,180,255,${.9*sa*(.7+.3*Math.sin(now*20))})`;ctx.lineWidth=1.6;
  for(let i=0;i<7;i++){const an=i/7*6.283+R()*.4;let x=f.x,y=f.y;ctx.beginPath();ctx.moveTo(x,y);for(let s=1;s<=3;s++){x=f.x+Math.cos(an+(R()-.5)*.5)*14*s;y=f.y+Math.sin(an+(R()-.5)*.5)*6*s;ctx.lineTo(x,y);}ctx.stroke();}
  // arcs racing out over the ground
  if(T<.8){const q=T/.8,r=seeded((f.seed||7)+Math.floor(T*25));ctx.strokeStyle=`rgba(210,200,255,${1-q})`;ctx.lineWidth=1.4;
    for(let i=0;i<fxN(8);i++){const an=r()*6.283,L=30+q*90;const p=sc2Path(f.x,f.y,f.x+Math.cos(an)*L,f.y+Math.sin(an)*L*.42,r,.3);sc2Stroke(p,1.4,`rgba(210,200,255,${1-q})`);}
  // the dust shockwave
    ctx.strokeStyle=`rgba(200,195,220,${.8*(1-q)})`;ctx.lineWidth=5*(1-q)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,20+q*120,(20+q*120)*.42,0,0,7);ctx.stroke();
    for(let i=0;i<fxN(12);i++){const an=i/12*6.283,d=20+q*110;ctx.fillStyle=`rgba(170,165,180,${.35*(1-q)})`;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-q*8,5+q*10,0,7);ctx.fill();}}};
function ts2LanceHit(t){if(!t)return;fxF({k:'tsStrike',x:t.x,y:t.y,h:fxSz(t),dur:1.6,seed:(Math.random()*1e6)|0});ts2Shake(.3);
  fxSnd(t0=>{for(const [d,v] of [[0,.7],[.12,.45],[.25,.35]]){noise({ft:'highpass',f:2200,dur:.1,vol:v,t:t0+d});tone({type:'square',f:1800,f2:180,dur:.1,vol:.07,lp:4000,t:t0+d});}
    tone({f:60,f2:28,dur:1.2,vol:.6,t:t0+.02});noise({ft:'lowpass',f:600,f2:90,dur:1.6,vol:.5,t:t0+.05});noise({ft:'bandpass',f:300,dur:.9,vol:.25,q:1,t:t0+.4});});}
tsLanceHit=ts2LanceHit;
tsLanceShot=ts2LanceShot;

// ---------------- Meteor ----------------
FXK.tsMeteor=(f,a)=>{const D=f.dur||2.6,T=a*D,fallT=.78,R=150,r=seeded(f.seed||499);
  // dark red sky over the area
  const sk=T<.2?T/.2:T>D-.6?(D-T)/.6:1;const g=ctx.createRadialGradient(f.x,f.y-160,20,f.x,f.y-160,320);g.addColorStop(0,`rgba(255,80,20,${.25*sk})`);g.addColorStop(.5,`rgba(60,10,5,${.3*sk})`);g.addColorStop(1,'rgba(20,5,5,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,f.y-160,320,0,7);ctx.fill();
  if(T<fallT){const k=T/fallT,e=k*k,sx=f.x-260,sy=f.y-560,x=sx+(f.x-sx)*e,y=sy+(f.y-24-sy)*e,ux=(f.x-sx),uy=(f.y-24-sy),ul=Math.hypot(ux,uy);
    // the target ring and the shadow
    ctx.strokeStyle=`rgba(255,90,30,${.5+.4*k})`;ctx.lineWidth=2.4;ctx.setLineDash([10,7]);ctx.lineDashOffset=-now*40;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=`rgba(0,0,0,${.15+.4*k})`;ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*60,(20+k*60)*.42,0,0,7);ctx.fill();
    // smoke and fire tail
    for(let i=0;i<fxN(14);i++){const d=i*16;ctx.fillStyle=`rgba(60,50,50,${.4-i*.025})`;ctx.beginPath();ctx.arc(x-ux/ul*d*1.3+(r()-.5)*8,y-uy/ul*d*1.3,18+i*3,0,7);ctx.fill();}
    for(let i=0;i<fxN(12);i++){const d=i*10,s=30-i*2;ctx.fillStyle=i<3?`rgba(255,250,210,${.95-i*.1})`:i<7?`rgba(255,${170-i*12},40,${.85-i*.06})`:`rgba(170,40,10,${.6-i*.04})`;ctx.beginPath();ctx.arc(x-ux/ul*d+(r()-.5)*4,y-uy/ul*d,s,0,7);ctx.fill();}
    // the rock
    if(!window.LITE){ctx.shadowColor='#ff6a1a';ctx.shadowBlur=24;}const rg=ctx.createRadialGradient(x+6,y+6,2,x,y,26);rg.addColorStop(0,'#fff6c0');rg.addColorStop(.35,'#ff9a30');rg.addColorStop(1,'#4a1a0a');ctx.fillStyle=rg;
    ctx.beginPath();for(let i=0;i<10;i++){const b=i*.628,rr=26*(.85+(i%3)*.07);ctx.lineTo(x+Math.cos(b)*rr,y+Math.sin(b)*rr);}ctx.closePath();ctx.fill();ctx.shadowBlur=0;return;}
  const t=T-fallT,q=Math.min(1,t/(D-fallT));
  // screen-wide flash
  if(t<.25)ts2Flash('#fff2d0',.5*(1-t/.25));
  // crater with lava cracks
  const ca=q<.7?1:(1-q)/.3;ctx.fillStyle=`rgba(25,10,5,${.7*ca})`;ctx.beginPath();ctx.ellipse(f.x,f.y,60,25,0,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(255,${Math.round(180-80*q)},40,${ca})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,60,25,0,0,7);ctx.stroke();
  ctx.lineWidth=2;for(let i=0;i<fxN(12);i++){const an=i*.524+r()*.3;let x=f.x+Math.cos(an)*55,y=f.y+Math.sin(an)*23;ctx.beginPath();ctx.moveTo(x,y);
    for(let s=1;s<=3;s++){x=f.x+Math.cos(an+(r()-.5)*.4)*(55+s*28*Math.min(1,t*3));y=f.y+Math.sin(an+(r()-.5)*.4)*(23+s*12*Math.min(1,t*3));ctx.lineTo(x,y);}ctx.stroke();}
  // two shockwaves
  for(const [d0,w] of [[0,7],[.15,4]]){const k=(t-d0)/.6;if(k<0||k>1)continue;const rr=40+k*210;ctx.strokeStyle=`rgba(255,200,120,${.9*(1-k)})`;ctx.lineWidth=w*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,rr,rr*.42,0,0,7);ctx.stroke();}
  // the fireball swelling, then the mushroom of smoke rising
  if(t<.7){const k=t/.7,rr=30+k*90;const fg=ctx.createRadialGradient(f.x,f.y-rr*.4,4,f.x,f.y-rr*.4,rr);fg.addColorStop(0,`rgba(255,250,220,${1-k})`);fg.addColorStop(.4,`rgba(255,150,40,${.9*(1-k)})`);fg.addColorStop(1,'rgba(120,30,10,0)');
    ctx.fillStyle=fg;ctx.beginPath();ctx.ellipse(f.x,f.y-rr*.4,rr,rr*.8,0,0,7);ctx.fill();}
  if(!window.LITE||true){const k=Math.min(1,t/1.6),sa=q<.6?1:(1-q)/.4;
    for(let i=0;i<fxN(10);i++){const y=f.y-20-k*(40+i*14),x=f.x+(r()-.5)*30*(1-k*.5)+Math.sin(now*1.5+i)*4,s=16+i*2+k*14;ctx.fillStyle=`rgba(${70+i*3},${60+i*2},${58+i*2},${.42*sa})`;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();}
    const capY=f.y-60-k*120;for(let i=0;i<fxN(8);i++){const an=i/8*6.283,x=f.x+Math.cos(an)*(30+k*40),y=capY+Math.sin(an)*(12+k*12);ctx.fillStyle=`rgba(80,68,64,${.45*sa})`;ctx.beginPath();ctx.arc(x,y,20+k*16,0,7);ctx.fill();}
    ctx.fillStyle=`rgba(255,120,40,${.25*sa*(1-k)})`;ctx.beginPath();ctx.ellipse(f.x,capY+20,50+k*40,18+k*10,0,0,7);ctx.fill();}
  // rocks thrown high
  for(let i=0;i<fxN(16);i++){const an=r()*6.283,sp=60+r()*110,tt=Math.min(1,t/1.1),x=f.x+Math.cos(an)*sp*tt,y=f.y-10+Math.sin(an)*sp*tt*.5-(180+r()*120)*tt+300*tt*tt;if(y>f.y+10||tt>=1)continue;
    ctx.fillStyle=i%3?'#4a3024':'#ff8a3a';ctx.fillRect(x-3,y-3,6,6);}
  // flames in the crater
  for(let i=0;i<fxN(7);i++){const fx2=f.x+(r()-.5)*90,h=(14+r()*18)*ca*(.7+.3*Math.sin(now*8+i));ctx.fillStyle=`rgba(255,${130+(i*30)%100},40,${.8*ca})`;
    ctx.beginPath();ctx.moveTo(fx2-5,f.y);ctx.quadraticCurveTo(fx2-4,f.y-h*.6,fx2+Math.sin(now*9+i)*3,f.y-h);ctx.quadraticCurveTo(fx2+4,f.y-h*.6,fx2+5,f.y);ctx.fill();}};
function ts2Meteor(x,y){if(x==null)return false;fxF({k:'tsMeteor',x,y,dur:2.6,seed:(Math.random()*1e6)|0});
  setTimeout(()=>ts2Shake(.8),780);
  fxSnd(t0=>{noise({ft:'bandpass',f:2500,f2:300,dur:.78,vol:.5,q:2,t:t0});tone({type:'sawtooth',f:180,f2:50,dur:.78,vol:.08,lp:800,t:t0});
    const b=t0+.78;tone({f:48,f2:18,dur:1.6,vol:.8,t:b});noise({ft:'lowpass',f:2500,f2:100,dur:1.8,vol:.65,t:b});noise({ft:'bandpass',f:900,dur:.25,vol:.4,q:1,t:b});
    tone({f:90,f2:35,dur:.5,vol:.5,t:b+.15});for(let i=0;i<14;i++)noise({ft:'bandpass',f:400+((i*7)%5)*250,dur:.07,vol:.2,q:2,t:b+.3+i*.08});});return true;}
tsMeteor=ts2Meteor;

// ---------------- Tempest ----------------
FXK.tsStorm=(f,a)=>{const D=f.dur||1.9,T=a*D,R=150,al=T<.2?T/.2:T>D-.4?(D-T)/.4:1,r=seeded(f.seed||503),spin=T*6;
  // the black storm mass overhead
  for(let i=0;i<fxN(12);i++){const an=-spin*.25+i*.52,d=40+(i%3)*45,bx=f.x+Math.cos(an)*d,by=f.y-170+Math.sin(an)*d*.3,s=40+(i%4)*10;
    const cg=ctx.createRadialGradient(bx,by,4,bx,by,s);cg.addColorStop(0,`rgba(30,34,48,${.6*al})`);cg.addColorStop(1,'rgba(30,34,48,0)');ctx.fillStyle=cg;ctx.beginPath();ctx.arc(bx,by,s,0,7);ctx.fill();}
  // darkening round the hero
  const dg=ctx.createRadialGradient(f.x,f.y-60,0,f.x,f.y-60,300);dg.addColorStop(0,`rgba(10,15,30,${.32*al})`);dg.addColorStop(.65,`rgba(10,15,30,${.22*al})`);dg.addColorStop(1,'rgba(10,15,30,0)');ctx.fillStyle=dg;ctx.beginPath();ctx.arc(f.x,f.y-60,300,0,7);ctx.fill();
  // slanting rain
  ctx.strokeStyle=`rgba(190,215,240,${.45*al})`;ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<fxN(40);i++){const x=f.x+(r()-.5)*360,ph=(T*2.2+r())%1,y=f.y-220+ph*260;ctx.moveTo(x,y);ctx.lineTo(x-6,y+16);}ctx.stroke();
  // the wind wall and the debris in it
  ctx.lineCap='round';for(let i=0;i<fxN(24);i++){const rr=R*(.3+.7*((i*.37)%1)),a0=spin*(1.5-rr/R*.6)+i*1.3,len=.6+(i%3)*.3;
    ctx.strokeStyle=rgba(i%2?'#bfefff':'#ffffff',(.35+.35*(i%2))*al);ctx.lineWidth=2.5+(i%3);ctx.beginPath();ctx.ellipse(f.x,f.y-16-(i%4)*8,rr,rr*.42,0,a0,a0+len);ctx.stroke();}
  for(let i=0;i<fxN(16);i++){const an=spin*1.4+i*.4,rr=R*(.4+(i%5)*.12),x=f.x+Math.cos(an)*rr,y=f.y-10-(i%6)*10+Math.sin(an)*rr*.42;ctx.fillStyle=i%3?`rgba(110,140,70,${al})`:`rgba(120,100,80,${al})`;
    ctx.save();ctx.translate(x,y);ctx.rotate(an*3);ctx.fillRect(-2.5,-1,5,2);ctx.restore();}
  // grass flattened outward
  ctx.strokeStyle=`rgba(200,230,200,${.3*al})`;ctx.lineWidth=1.2;for(let i=0;i<24;i++){const an=i/24*6.283,d=R*.9;const x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an)*10,y+Math.sin(an)*4);ctx.stroke();}
  // eight heavy bolts
  for(let j=0;j<8;j++){const st=.15+j*.16,k=T-st;if(k<0||k>.32)continue;const rj=seeded((f.seed||9)+j*17),an=rj()*6.283,d=R*(.35+rj()*.6),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42;
    const fl=k<.08?0:k<.16?1:k<.24?-1:2;if(fl>=0){if(!window.LITE){ctx.shadowColor='#9fe0ff';ctx.shadowBlur=16;}ts2Bolt(x+20,f.y-190,x,y,(f.seed||9)+j*13+fl*7,j%3===0);ctx.shadowBlur=0;
      if(fl===0&&j%2===0)ts2Flash('#e0f4ff',.16);}
    const q=k/.32;const g=ctx.createRadialGradient(x,y,1,x,y,40);g.addColorStop(0,`rgba(255,255,255,${1-q})`);g.addColorStop(1,'rgba(160,220,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,40,20,0,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(200,235,255,${1-q})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,8+q*40,(8+q*40)*.42,0,0,7);ctx.stroke();
    ctx.fillStyle=`rgba(30,30,40,${.5*(1-q*.5)})`;ctx.beginPath();ctx.ellipse(x,y,10,4,0,0,7);ctx.fill();}};
function ts2Tempest(){if(!P)return false;const seed=(Math.random()*1e6)|0;fxF({k:'tsStorm',x:P.x,y:P.y,o:P,dur:1.9,seed});
  for(let j=0;j<8;j++)setTimeout(()=>ts2Shake(j%3===0?.16:.08),(.15+j*.16)*1000);
  fxSnd(t0=>{noise({ft:'bandpass',f:500,f2:1400,dur:1.9,vol:.4,q:.7,t:t0});noise({ft:'lowpass',f:300,dur:1.9,vol:.3,t:t0});
    for(let j=0;j<8;j++){const s=t0+.15+j*.16;noise({ft:'highpass',f:2400,dur:.08,vol:j%3?.4:.6,t:s});tone({f:65,f2:30,dur:.5,vol:j%3?.3:.5,t:s});noise({ft:'lowpass',f:700,f2:120,dur:.6,vol:.25,t:s+.04});}});return true;}
tsTempest=ts2Tempest;

// ---------------- Time Stop ----------------
{const _clk=FXK.tsClock;FXK.tsClock=(f,a)=>{const R=f.r||150,al=a<.12?a/.12:a>.78?(1-a)/.22:1,stop=.55,r=seeded(f.seed||601);
  // a pale, glassy dome where time stands still
  const g=ctx.createLinearGradient(0,f.y-R*.9,0,f.y);g.addColorStop(0,`rgba(235,240,255,${.22*al})`);g.addColorStop(1,`rgba(210,220,240,${.32*al})`);ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.9,0,Math.PI,0);ctx.ellipse(f.x,f.y,R,R*.42,0,0,Math.PI);ctx.fill();
  ctx.strokeStyle=`rgba(255,246,200,${.6*al})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.9,0,Math.PI,0);ctx.stroke();
  // dust hanging frozen in the air (it drifts until the hands stop, then hangs still)
  const tt=Math.min(a,stop);ctx.fillStyle=`rgba(255,250,225,${.9*al})`;for(let i=0;i<fxN(26);i++){const an=r()*6.283,d=Math.sqrt(r())*R*.9,x=f.x+Math.cos(an)*d+Math.sin(tt*8+i)*4,y=f.y-r()*R*.7+Math.sin(an)*d*.3-tt*10;ctx.fillRect(x-1.2,y-1.2,2.4,2.4);}
  _clk(f,a);
  // when the hands stop: a shock ring and cracks across the glass
  if(a>=stop){const k=(a-stop)/(1-stop);if(k<.4){const q=k/.4,rr=20+q*R*1.2;ctx.strokeStyle=`rgba(255,250,220,${1-q})`;ctx.lineWidth=5*(1-q)+1;ctx.beginPath();ctx.ellipse(f.x,f.y-10,rr,rr*.6,0,0,7);ctx.stroke();if(q<.3)ts2Flash('#fff8e0',.2*(1-q/.3));}
    ctx.strokeStyle=`rgba(255,255,255,${.75*al})`;ctx.lineWidth=1.2;const rc=seeded((f.seed||601)+5);
    for(let i=0;i<9;i++){const an=Math.PI+rc()*Math.PI,L=R*(.4+rc()*.5)*Math.min(1,k*4);let x=f.x,y=f.y-R*.45;ctx.beginPath();ctx.moveTo(x,y);
      for(let s=1;s<=4;s++){x=f.x+Math.cos(an+(rc()-.5)*.5)*L*s/4;y=f.y-R*.45+Math.sin(an+(rc()-.5)*.5)*L*s/4*.7;ctx.lineTo(x,y);}ctx.stroke();}}};}
if(typeof tsTimeStop==='function'){const _ts=tsTimeStop;tsTimeStop=function(){const r=_ts.apply(this,arguments);setTimeout(()=>ts2Shake(.25),1.8*.55*1000);
  fxSnd(t0=>{const s=t0+1.8*.55;tone({f:2400,f2:1200,dur:.5,vol:.08,t:s});noise({ft:'highpass',f:5000,dur:.3,vol:.25,t:s});tone({f:70,f2:35,dur:.6,vol:.4,t:s});});return r;};}
