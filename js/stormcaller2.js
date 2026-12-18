"use strict";
/* ================= Stormcaller's two attack spells, made real (v2.3.335, user request) =================
   Glacial Lance
   - the lance: a long faceted crystal (a light face and a shadowed face, white edges), a frost ring spinning round it,
     a trail of cold mist and glittering ice dust
   - where it lands a glacier erupts: big two-tone crystals burst out of the ground at different angles, a frost patch
     with spiky edges spreads, cold mist rolls out, and after a moment the crystals shatter into falling shards
   Cinderfall
   - the sky darkens over the spot: churning smoke clouds lit red from below
   - twelve burning meteors streak down one after another, molten cores with flaming tails and smoke trails
   - each impact: a white-hot flash, a splash of fire, rocks thrown out, smoke rising, and a crater whose molten rim
     glows and cools; flames lick the burning ground a while after
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */

// ---------------- Glacial Lance ----------------
function sc2Lance(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty),tt=performance.now()/1000;ctx.rotate(an);
  // cold mist and ice dust behind
  for(let i=1;i<=9;i++){const d=10+i*7,w=Math.sin(tt*14+i*1.3)*2.5;ctx.fillStyle=`rgba(225,245,255,${.42-i*.04})`;ctx.beginPath();ctx.arc(-d,w,6-i*.45,0,7);ctx.fill();}
  for(let i=0;i<6;i++){const ph=(tt*3+i/6)%1,x=-10-ph*50,y=Math.sin(i*2.1+tt*9)*7*ph;ctx.fillStyle=`rgba(255,255,255,${1-ph})`;ctx.fillRect(x-1,y-1,2,2);}
  // the crystal
  if(!window.LITE){ctx.shadowColor='#8fd8ff';ctx.shadowBlur=16;}
  ctx.fillStyle='#d8f3ff';ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(4,-6);ctx.lineTo(-20,-3);ctx.lineTo(-26,0);ctx.closePath();ctx.fill();
  ctx.shadowBlur=0;ctx.fillStyle='#6fb8e8';ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(-26,0);ctx.lineTo(-20,3);ctx.lineTo(4,6);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#ffffff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(4,-6);ctx.lineTo(-20,-3);ctx.lineTo(-26,0);ctx.lineTo(-20,3);ctx.lineTo(4,6);ctx.closePath();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(-24,0);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.moveTo(14,-1.5);ctx.lineTo(4,-4.5);ctx.lineTo(-6,-2.5);ctx.closePath();ctx.fill();
  // a frost ring turning round it
  ctx.strokeStyle='rgba(200,240,255,.75)';ctx.lineWidth=1.4;const rp=(tt*4)%1;ctx.beginPath();ctx.ellipse(-4-rp*10,0,3,8*(1-rp*.4),0,0,7);ctx.stroke();}
function sc2Crystal(x,y,len,w,ang,al){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.globalAlpha=al;
  ctx.fillStyle='rgba(215,242,255,.92)';ctx.beginPath();ctx.moveTo(0,-len);ctx.lineTo(-w,-len*.78);ctx.lineTo(-w*.8,0);ctx.lineTo(0,0);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(110,180,230,.9)';ctx.beginPath();ctx.moveTo(0,-len);ctx.lineTo(w,-len*.78);ctx.lineTo(w*.8,0);ctx.lineTo(0,0);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-w*.8,0);ctx.lineTo(-w,-len*.78);ctx.lineTo(0,-len);ctx.lineTo(w,-len*.78);ctx.lineTo(w*.8,0);ctx.moveTo(0,-len);ctx.lineTo(0,0);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(-w*.55,-len*.7,w*.25,len*.45);ctx.restore();}
FXK.sc2Glacier=(f,a)=>{const r=seeded(f.seed||311),grow=Math.min(1,a/.14),shat=a>.62?(a-.62)/.38:0,sc=f.big?1.25:1;
  // the frost patch on the ground (stays the whole time, fading at the end)
  const pa=a<.85?1:(1-a)/.15,R=48*sc*Math.min(1,a/.2);ctx.fillStyle=`rgba(225,245,255,${.45*pa})`;ctx.strokeStyle=`rgba(255,255,255,${.7*pa})`;ctx.lineWidth=1.2;ctx.beginPath();
  for(let i=0;i<20;i++){const an=i/20*6.283,rr=R*(i%2?.78:1)*(.9+r()*.2);const x=f.x+Math.cos(an)*rr,y=f.y+Math.sin(an)*rr*.45;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();ctx.stroke();
  // the crystals, back ones first
  const cs=[];for(let i=0;i<fxN(9);i++){const ox=(r()-.5)*56*sc,oy=(r()-.5)*20*sc;cs.push({x:f.x+ox,y:f.y+oy,len:(i<3?62:30+r()*26)*sc,w:(i<3?9:5+r()*3)*sc,ang:ox/70+(r()-.5)*.35});}
  cs.sort((p,q)=>p.y-q.y);
  if(!shat)for(const c of cs)sc2Crystal(c.x,c.y,c.len*(1-Math.pow(1-grow,3)),c.w,c.ang,1);
  else{for(const c of cs){const r2=seeded(Math.round(c.x*13+c.y));for(let k=0;k<4;k++){const an=-1.57+(r2()-.5)*3,sp=20+r2()*40,x=c.x+Math.sin(c.ang)*-c.len*.5+Math.cos(an)*sp*shat,y=c.y-c.len*.5+Math.sin(an)*sp*shat+shat*shat*50,s=2+r2()*3;
      ctx.save();ctx.translate(x,y);ctx.rotate(shat*6+k);ctx.fillStyle=`rgba(225,245,255,${1-shat})`;ctx.strokeStyle=`rgba(255,255,255,${1-shat})`;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,-s*1.4);ctx.lineTo(s,s);ctx.lineTo(-s,s*.6);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}}}
  // the first instant: a white burst
  if(a<.12){const q=a/.12;ctx.fillStyle=`rgba(240,252,255,${.9*(1-q)})`;ctx.beginPath();ctx.ellipse(f.x,f.y-14,20+q*50,(20+q*50)*.6,0,0,7);ctx.fill();}};
FXK.sc2Mist=(f,a)=>{const r=seeded(f.seed||313);for(let i=0;i<fxN(10);i++){const an=r()*6.283,d=(20+r()*50)*Math.sqrt(a),x=f.x+Math.cos(an)*d,y=f.y-4+Math.sin(an)*d*.45-a*10,s=10+a*18+r()*6;
  ctx.fillStyle=`rgba(230,246,255,${.35*(1-a)})`;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();}};
FXK.sc2Shard=(f,a)=>{sc2Crystal(f.x,f.y,26*Math.min(1,a/.1)*(a>.6?1-(a-.6)/.4:1),5,f.ang||0,1);};
function sc2LanceHit(t){if(!t)return;const seed=(Math.random()*1e6)|0;
  fxF({k:'sc2Glacier',x:t.x,y:t.y+2,dur:1.3,seed});fxF({k:'sc2Mist',x:t.x,y:t.y,dur:1.1,seed:seed+1});fxF({k:'flare',x:t.x,y:t.y,h:fxSz(t),col:'#bfe8ff',r:56,dur:.28});
  fxF({k:'ring',x:t.x,y:t.y,r:70,col:'#cfeeff',dur:.45});
  if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.12);
  fxSnd(t0=>{noise({ft:'highpass',f:2500,dur:.18,vol:.5,t:t0});tone({f:140,f2:45,dur:.28,vol:.5,t:t0});
    for(let i=0;i<9;i++)tone({type:'triangle',f:3200-i*240+(i%2)*300,dur:.08,vol:.07,t:t0+.03+i*.025});
    noise({ft:'bandpass',f:6000,f2:2500,dur:.4,vol:.18,q:2,t:t0+.75});for(let i=0;i<6;i++)tone({type:'triangle',f:2600+i*310,dur:.05,vol:.05,t:t0+.78+i*.03});});}
scLance=sc2Lance;scLanceHit=sc2LanceHit; // the lance's flight and landing (wired in js/stormcallerfx.js) now draw these

// ---------------- Cinderfall ----------------
FXK.sc2Sky=(f,a)=>{const al=a<.12?a/.12:a>.75?(1-a)/.25:1,r=seeded(f.seed||317),tt=now;
  // red glow under the clouds, the danger patch on the ground
  const g=ctx.createRadialGradient(f.x,f.y-150,10,f.x,f.y-150,170);g.addColorStop(0,`rgba(255,90,30,${.4*al})`);g.addColorStop(1,'rgba(255,90,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-150,190,80,0,0,7);ctx.fill();
  ctx.fillStyle=`rgba(40,12,6,${.22*al})`;ctx.beginPath();ctx.ellipse(f.x,f.y,140,60,0,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(255,120,50,${.35*al*(.6+.4*Math.sin(tt*6))})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,132,57,0,0,7);ctx.stroke();
  // churning smoke clouds, dark with red undersides
  for(let i=0;i<fxN(14);i++){const bx=f.x+(r()-.5)*250+Math.sin(tt*.8+i)*12,by=f.y-175+(r()-.5)*44+Math.cos(tt*.7+i)*6,s=34+r()*30;
    const cg=ctx.createRadialGradient(bx,by-s*.2,s*.1,bx,by,s);cg.addColorStop(0,`rgba(70,50,48,${.5*al})`);cg.addColorStop(.6,`rgba(55,38,36,${.32*al})`);cg.addColorStop(1,'rgba(50,34,32,0)');
    ctx.fillStyle=cg;ctx.beginPath();ctx.arc(bx,by,s,0,7);ctx.fill();
    const ug=ctx.createRadialGradient(bx,by+s*.45,2,bx,by+s*.45,s*.75);ug.addColorStop(0,`rgba(255,110,40,${.3*al})`);ug.addColorStop(1,'rgba(255,110,40,0)');
    ctx.fillStyle=ug;ctx.beginPath();ctx.ellipse(bx,by+s*.45,s*.75,s*.35,0,0,7);ctx.fill();}};
FXK.sc2Meteor=(f,a)=>{const fall=.42,r=seeded(f.seed||319),sz=f.sz||11;
  if(a<fall){const k=a/fall,k2=k*k,sx=f.x+110*(1-k2),sy=f.y-260*(1-k2);
    // smoke trail
    for(let i=1;i<=8;i++){const q=i*.06;ctx.fillStyle=`rgba(70,55,50,${.32-i*.03})`;ctx.beginPath();ctx.arc(sx+110*q*1.1,sy-260*q*1.1,sz*.7+i*1.6,0,7);ctx.fill();}
    // flaming tail
    for(let i=1;i<=9;i++){const q=i*.035;ctx.fillStyle=i<3?`rgba(255,240,180,${.9-i*.1})`:`rgba(255,${150-i*10},40,${.8-i*.08})`;ctx.beginPath();ctx.arc(sx+110*q+(r()-.5)*3,sy-260*q,sz*(1-i*.08),0,7);ctx.fill();}
    // the rock: dark crust, molten cracks, white-hot front
    if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=16;}
    const g=ctx.createRadialGradient(sx-sz*.3,sy+sz*.3,1,sx,sy,sz);g.addColorStop(0,'#fff4c0');g.addColorStop(.35,'#ff9a30');g.addColorStop(1,'#5a2410');ctx.fillStyle=g;ctx.beginPath();
    for(let i=0;i<8;i++){const b=i*.785,rr=sz*(.85+(i%3)*.08);ctx.lineTo(sx+Math.cos(b)*rr,sy+Math.sin(b)*rr);}ctx.closePath();ctx.fill();ctx.shadowBlur=0;
    // its shadow growing on the ground
    const sr=4+k*sz*1.4;ctx.fillStyle=`rgba(0,0,0,${.3*k})`;ctx.beginPath();ctx.ellipse(f.x,f.y,sr,sr*.42,0,0,7);ctx.fill();return;}
  const t=(a-fall)/(1-fall);
  // the crater: dark, with a molten rim that glows and cools
  const cr=sz*1.9;ctx.fillStyle=`rgba(30,14,8,${.65*(1-t*.6)})`;ctx.beginPath();ctx.ellipse(f.x,f.y,cr,cr*.42,0,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(255,${Math.round(200-120*t)},60,${.9*(1-t)})`;ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(f.x,f.y,cr,cr*.42,0,0,7);ctx.stroke();
  // flames licking the burning ground
  for(let i=0;i<fxN(5);i++){const fx2=f.x+(r()-.5)*cr*1.6,ph=(now*3+i*.37)%1,h=(10+r()*12)*(1-t)*(1-ph*.5);ctx.fillStyle=`rgba(255,${120+((i*40)%100)},40,${.75*(1-t)})`;
    ctx.beginPath();ctx.moveTo(fx2-4,f.y);ctx.quadraticCurveTo(fx2-3,f.y-h*.6,fx2+Math.sin(now*9+i)*2,f.y-h);ctx.quadraticCurveTo(fx2+3,f.y-h*.6,fx2+4,f.y);ctx.fill();}
  // the splash, the thrown rocks and the smoke
  if(t<.3){const q=t/.3;ctx.fillStyle=`rgba(255,250,215,${.95*(1-q)})`;ctx.beginPath();ctx.ellipse(f.x,f.y-6,10+q*sz*5,(10+q*sz*5)*.5,0,0,7);ctx.fill();
    for(let i=0;i<fxN(9);i++){const an=-1.57+(r()-.5)*2.8,len=(18+r()*26)*Math.sin(Math.PI*q),w=4+r()*3;ctx.fillStyle=i%2?`rgba(255,120,40,${1-q})`:`rgba(255,215,110,${1-q})`;
      ctx.beginPath();ctx.moveTo(f.x-w,f.y);ctx.quadraticCurveTo(f.x+Math.cos(an)*len*.5-w,f.y+Math.sin(an)*len*.5,f.x+Math.cos(an)*len,f.y+Math.sin(an)*len);ctx.quadraticCurveTo(f.x+Math.cos(an)*len*.5+w,f.y+Math.sin(an)*len*.5,f.x+w,f.y);ctx.fill();}}
  for(let i=0;i<fxN(6);i++){const an=r()*6.283,sp=24+r()*30,x=f.x+Math.cos(an)*sp*t,y=f.y-(60*t-90*t*t)*(1+r())+Math.sin(an)*sp*t*.4;if(t>.7)break;ctx.fillStyle=i%2?'#3a2014':'#ff8a3a';ctx.fillRect(x-1.8,y-1.8,3.6,3.6);}
  for(let i=0;i<fxN(4);i++){const x=f.x+(r()-.5)*20+Math.sin(now*2+i)*4,y=f.y-8-t*50-i*6,s=6+t*14;ctx.fillStyle=`rgba(80,70,65,${.4*(1-t)})`;ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();}};
function sc2Cinderfall(x,y){if(x==null)return false;const seed=(Math.random()*1e6)|0;fxF({k:'sc2Sky',x,y,dur:2.2,seed});
  const n=fxN(12),hits=[];for(let i=0;i<n;i++){const r=seeded(seed+i*31);const an=r()*6.283,d=i?Math.sqrt(r())*115:0;hits.push([Math.cos(an)*d,Math.sin(an)*d*.5,i===0?16:9+r()*5]);}
  hits.forEach(([dx,dy,sz],i)=>{const t0=now+.12+i*.085;fxF({k:'sc2Meteor',x:x+dx,y:y+dy,sz,dur:1.5,t0,seed:seed+i*7});
    setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+(i===0?.18:.07));},(.12+i*.085+.63)*1000);});
  fxF({k:'motes',x,y,col:'#ffb060',col2:'#ff5a1a',n:18,r:110,dur:1.6,t0:now+.6});
  fxSnd(t0=>{noise({ft:'lowpass',f:220,f2:700,dur:1.8,vol:.35,t:t0});tone({f:55,f2:40,dur:1.6,vol:.18,t:t0});
    for(let i=0;i<n;i++){const s=t0+.12+i*.085;tone({f:1600,f2:350,slide:.6,dur:.6,vol:.022,t:s});const h=s+.63;
      tone({f:75+i*3,f2:30,dur:.3,vol:i?.38:.6,t:h});noise({ft:'lowpass',f:2200,f2:200,dur:.32,vol:i?.3:.5,t:h});noise({ft:'highpass',f:3000,dur:.06,vol:.12,t:h});}});return true;}
scCinderfall=sc2Cinderfall; // js/fxskills.js calls this by name when Cinderfall lands

// ---------------- Chain Lightning (v2.3.335, user request: look stronger; the damage is unchanged) ----------------
/* - from the staff tip a real-looking bolt: a jagged path split again and again (not a smooth zigzag), a wide violet glow,
     a blue body and a white-hot core, with side forks crackling off it
   - each hop strikes three times in a third of a second, every flicker a new path, the way real lightning re-strikes
   - every foe it hits: a white flash and starburst, sparks, a scorch ring, and crackling arcs running over its body */
function sc2Path(x0,y0,x1,y1,r,rough){let pts=[[x0,y0],[x1,y1]];let off=Math.hypot(x1-x0,y1-y0)*rough;
  for(let g=0;g<5;g++){const n=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,o=(r()-.5)*off;
      n.push([(a[0]+b[0])/2-dy/l*o,(a[1]+b[1])/2+dx/l*o]);n.push(b);}pts=n;off*=.52;}return pts;}
function sc2Stroke(pts,w,c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.stroke();}
const SC2_FLICK=[[0,.09],[.13,.21],[.27,.4]];
FXK.sc2Chain=(f,a)=>{const pts=f.pts||[],hop=.07,T=a*f.dur;ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=1;i<pts.length;i++){const k=T-(i-1)*hop;if(k<0)continue;const p0=pts[i-1],p1=pts[i],q0=fxAt(f,p0.x,p0.y),q1=fxAt(f,p1.x,p1.y),x0=q0.x,y0=q0.y-(p0.h||14),x1=q1.x,y1=q1.y-(p1.h||14)*.6;
    const fl=SC2_FLICK.findIndex(([s,e])=>k>=s&&k<e);
    if(fl>=0){const r=seeded((f.seed||1)+i*97+fl*13),path=sc2Path(x0,y0,x1,y1,r,.28),al=fl===2?.8:1;
      ctx.globalAlpha=al;sc2Stroke(path,14,'rgba(150,120,255,.22)');sc2Stroke(path,6,'rgba(140,170,255,.75)');sc2Stroke(path,2.2,'#ffffff');
      for(let b=0;b<3;b++){const st=path[4+Math.floor(r()*(path.length-8))],an=Math.atan2(y1-y0,x1-x0)+(r()-.5)*2.2,L=18+r()*26,fork=sc2Path(st[0],st[1],st[0]+Math.cos(an)*L,st[1]+Math.sin(an)*L,r,.35);
        sc2Stroke(fork,3,'rgba(140,170,255,.6)');sc2Stroke(fork,1.1,'rgba(255,255,255,.9)');}
      // the flash where it bites
      const g=ctx.createRadialGradient(x1,y1,1,x1,y1,34);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,'rgba(190,180,255,.5)');g.addColorStop(1,'rgba(150,120,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x1,y1,34,0,7);ctx.fill();
      ctx.globalAlpha=1;}
    // starburst, sparks and a scorch ring after the first strike
    if(k<.5){const q=k/.5,r=seeded((f.seed||1)+i*31);ctx.strokeStyle=`rgba(255,255,255,${1-q})`;ctx.lineWidth=1.6;
      for(let s=0;s<8;s++){const an=s/8*6.283+r()*.3,d0=6+q*10,d1=14+q*30;ctx.beginPath();ctx.moveTo(x1+Math.cos(an)*d0,y1+Math.sin(an)*d0);ctx.lineTo(x1+Math.cos(an)*d1,y1+Math.sin(an)*d1);ctx.stroke();}
      for(let s=0;s<fxN(10);s++){const an=r()*6.283,sp=20+r()*40,x=x1+Math.cos(an)*sp*q,y=y1+Math.sin(an)*sp*q+q*q*30;ctx.fillStyle=s%2?`rgba(220,210,255,${1-q})`:`rgba(255,255,255,${1-q})`;ctx.fillRect(x-1.2,y-1.2,2.4,2.4);}
      ctx.strokeStyle=`rgba(120,100,220,${.7*(1-q)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q1.x,q1.y,10+q*22,(10+q*22)*.42,0,0,7);ctx.stroke();}
    // crackling arcs over the foe's body
    if(k>.05&&k<.85){const r=seeded((f.seed||1)+i*7+Math.floor(k*20)),h=(p1.h||14);ctx.globalAlpha=1-(k/.85);
      for(let s=0;s<3;s++){const ax=q1.x+(r()-.5)*h*1.2,ay=q1.y-r()*h*1.4,bx=ax+(r()-.5)*h,by=ay+(r()-.5)*h,arc=sc2Path(ax,ay,bx,by,r,.5);sc2Stroke(arc,2.4,'rgba(150,170,255,.7)');sc2Stroke(arc,.9,'#ffffff');}
      ctx.globalAlpha=1;}}
  // the staff tip charges and kicks back
  if(T<.25){const p0=pts[0],q0=fxAt(f,p0.x,p0.y),q=T/.25,x=q0.x,y=q0.y-(p0.h||14);const g=ctx.createRadialGradient(x,y,1,x,y,22);g.addColorStop(0,`rgba(255,255,255,${1-q})`);g.addColorStop(1,'rgba(160,140,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.fill();}};
function sc2ChainLightning(l,t){if(!t||!P)return false;const tip=typeof castTip==='function'?castTip():{x:P.x,y:P.y-42};
  const pts=[{x:tip.x,y:P.y,h:P.y-tip.y},{x:t.x,y:t.y,h:fxSz(t)}];
  mobs.filter(m=>m!==t&&!m.dead&&Math.hypot(m.x-t.x,m.y-t.y)<=120).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y)).slice(0,1+Math.floor(l/3)).forEach(m=>pts.push({x:m.x,y:m.y,h:fxSz(m)}));
  const dur=.9+(pts.length-2)*.07;fxF({k:'sc2Chain',x:t.x,y:t.y,pts,dur,seed:(Math.random()*1e6)|0});
  if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.1);
  fxSnd(t0=>{for(let i=1;i<pts.length;i++){const s=t0+(i-1)*.07;
      for(const [d,v] of [[0,.45],[.13,.3],[.27,.22]]){noise({ft:'highpass',f:1800+i*200,dur:.07,vol:v,t:s+d});tone({type:'sawtooth',f:700+i*150,f2:120,dur:.08,vol:.06,lp:6000,t:s+d});}
      tone({f:70,f2:32,dur:.35,vol:.35,t:s});noise({ft:'lowpass',f:900,f2:120,dur:.6,vol:.25,t:s+.05});}});return true;}
scChainLightning=sc2ChainLightning; // js/fxskills.js calls this by name when Chain Lightning hits
