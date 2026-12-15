"use strict";
/* ================= monster looks, second pass (v2.3.430, user request) =================
   After the full redraw (js/mobart.js) a lineup of every monster showed seven still reading as flat strips, faint
   boxes or a plain dome with no creature in it. Each is drawn again here, bigger and with a face and a shape of its own:
     Marsh Leech     a fat ringed leech rearing up, a round sucker mouth ringed with teeth, wet olive stripes
     Bog Mussel      an upright black-blue shell that opens and shuts, orange flesh, eyes on stalks, weed and barnacles
     Cinderling      a lump of living coal: glowing cracks, ember eyes, a flame tuft and sparks
     Lost Miner      a ghostly miner: helmet lamp with a beam, a beard of mist, a pickaxe, a tail that fades
     Ash Wraith      a hooded wraith of ash: tattered hem lit by embers, burning eyes, claws, falling ash
     Grotto Eel      an eel rising from a ripple: a fin along its back, glowing spots, an open jaw
     Astral Serpent  a coiled serpent of night sky: stars inside its body, a blue rim, horns, orbiting stars
   Picture only: the same monsters, sizes, hit boxes and stats. */

// a tube along points [x,y,r]: an outline, the lit body and a shine along the top
function m3Tube(pts,col,edge,shine){for(const [x,y,r] of pts){ctx.fillStyle=edge;maE(x,y,r+Math.max(.7,r*.14),r+Math.max(.7,r*.14));ctx.fill();}
  for(const [x,y,r] of pts){const g=ctx.createRadialGradient(x+LX*r*.35,y-r*.45,r*.1,x,y,r*1.05);g.addColorStop(0,maS(col,45));g.addColorStop(.55,col);g.addColorStop(1,maS(col,-55));ctx.fillStyle=g;maE(x,y,r,r);ctx.fill();}
  if(shine)for(const [x,y,r] of pts){ctx.fillStyle=maC('#ffffff',shine);maE(x+LX*r*.25,y-r*.55,r*.35,r*.16);ctx.fill();}}
// points along a curve fn(u)->[x,y], radius rf(u)
const m3Pts=(n,fn,rf)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n,[x,y]=fn(u);o.push([x,y,rf(u)]);}return o;};
const m3Glow=(x,y,r,col,a)=>maGlow(x,y,r,col,a);

maLook('marshleech',1.4,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,rear=(angry?.75:.35)+Math.sin(t*(mv?5:2)+ph)*.15,S=s*1.5;
  maGround(S*1.1);ctx.fillStyle='rgba(190,210,170,.28)';maE(-S*.5,1,S*.9,S*.09);ctx.fill(); // slime trail
  // body: lies along the ground at the back, the front rears up
  const pts=m3Pts(22,u=>{const x=-S*.95+u*S*1.5,lift=u>.55?Math.pow((u-.55)/.45,1.6)*rear*S*.9:0;return [x+(u>.55?-lift*.25:0),-S*.22-lift+Math.sin(u*9+t*3)*S*.015];},u=>S*(.13+Math.sin(Math.min(1,u*1.15)*Math.PI)*.15));
  m3Tube(pts,'#5a2a30','#1e0a0e',.22);
  // rings and olive stripes
  ctx.lineWidth=Math.max(.6,S*.025);for(let i=2;i<pts.length-1;i+=2){const [x,y,r]=pts[i];ctx.strokeStyle='rgba(20,4,6,.5)';ctx.beginPath();ctx.ellipse(x,y,r*.28,r*.95,0,-1.5,1.5);ctx.stroke();}
  ctx.strokeStyle='rgba(160,170,80,.75)';ctx.lineWidth=S*.05;ctx.beginPath();pts.forEach(([x,y,r],i)=>{const yy=y-r*.42;i?ctx.lineTo(x,yy):ctx.moveTo(x,yy);});ctx.stroke();
  // the sucker mouth at the raised end: a ring of teeth
  const [hx,hy,hr]=pts[pts.length-1];ctx.fillStyle='#2a0a10';maE(hx+hr*.3,hy,hr*.75,hr*.9);ctx.fill();ctx.fillStyle='#8a1a2a';maE(hx+hr*.3,hy,hr*.48,hr*.6);ctx.fill();
  ctx.fillStyle='#f4ecd8';for(let k=0;k<8;k++){const a=k*Math.PI/4+t*.5;ctx.beginPath();ctx.moveTo(hx+hr*.3+Math.cos(a)*hr*.7,hy+Math.sin(a)*hr*.85);ctx.lineTo(hx+hr*.3+Math.cos(a)*hr*.42,hy+Math.sin(a)*hr*.52);ctx.lineTo(hx+hr*.3+Math.cos(a+.25)*hr*.7,hy+Math.sin(a+.25)*hr*.85);ctx.fill();}
  // small eye spots on top of the head
  ctx.fillStyle=angry?'#ff5a3a':'#ffd060';for(const k of [-.35,.2]){maE(hx-hr*.5,hy-hr*.75+k*hr,hr*.13,hr*.13);ctx.fill();}
  maShine(hx-hr*.4,hy-hr*.6,hr*.4,.4);});

maLook('bogmussel',1.25,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,open=Math.max(0,Math.sin(t*(angry?4:1.6)+ph))*(angry?.55:.35),S=s*1.4,hop=mv?Math.abs(Math.sin(t*7+ph))*S*.12:0;
  maGround(S*.9);ctx.save();ctx.translate(0,-hop);
  // the foot
  ctx.fillStyle='#d07a4a';maE(S*.1,-S*.08,S*.45,S*.12);ctx.fill();
  const shell=(dir)=>{ctx.save();ctx.translate(-S*.05,-S*.15);ctx.rotate(dir*open*.5);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(dir*S*.15,-S*.4,dir*S*.05,-S*1.1,-dir*S*.05,-S*1.25);ctx.bezierCurveTo(-dir*S*.45,-S*1.1,-dir*S*.55,-S*.4,0,0);ctx.closePath();
    const g=ctx.createLinearGradient(-S*.5,-S*1.2,S*.4,0);g.addColorStop(0,'#4a5a8a');g.addColorStop(.45,'#1e2440');g.addColorStop(1,'#0a0c18');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#04050c';ctx.lineWidth=S*.04;ctx.stroke();
    ctx.save();ctx.clip();ctx.strokeStyle='rgba(140,160,210,.35)';ctx.lineWidth=S*.025;for(let k=1;k<6;k++){ctx.beginPath();ctx.ellipse(-dir*S*.12,-S*.05,S*.09*k,S*.2*k,dir*.2,Math.PI*1.05,Math.PI*1.95);ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.35)';maE(-dir*S*.25,-S*.85,S*.06,S*.2,dir*.3);ctx.fill();ctx.restore();ctx.restore();};
  // flesh between the halves when open, with eyes on stalks
  if(open>.05){ctx.fillStyle='#e8904a';maE(-S*.05,-S*.75,S*.22*open*2,S*.45);ctx.fill();ctx.fillStyle='#b85a2a';maE(-S*.05,-S*.75,S*.1*open*2,S*.36);ctx.fill();}
  shell(-1);shell(1);
  // eyes on stalks over the top
  for(const k of [-1,1]){const ex=-S*.05+k*S*.18,ey=-S*1.45-Math.sin(t*2+k)*S*.05;ctx.strokeStyle='#c87a4a';ctx.lineWidth=S*.06;ctx.beginPath();ctx.moveTo(-S*.05+k*S*.05,-S*1.15);ctx.quadraticCurveTo(ex,-S*1.3,ex,ey);ctx.stroke();maEye(ex,ey,S*.1,angry?'#d02a2a':'#3a7a3a',t,{seed:k*2});}
  // weed and barnacles
  ctx.strokeStyle='#5a8a3a';ctx.lineWidth=S*.04;for(const [a,b] of [[-.42,-.5],[-.38,-.25]]){ctx.beginPath();ctx.moveTo(S*a,S*b);ctx.quadraticCurveTo(S*(a-.18),S*(b+.1)+Math.sin(t*2)*S*.04,S*(a-.12),S*(b+.3));ctx.stroke();}
  ctx.fillStyle='#d8d0b8';for(const [a,b] of [[.2,-.55],[.28,-.4],[-.3,-.95]]){maE(S*a,S*b,S*.05,S*.04);ctx.fill();ctx.fillStyle='#7a7060';maE(S*a,S*b,S*.02,S*.015);ctx.fill();ctx.fillStyle='#d8d0b8';}
  ctx.restore();});

maLook('cinderling',1.05,(m,o,s0,t,mv)=>{const s=s0*.78;const ph=m.ph||0,angry=!!m.aggroed,hop=mv?Math.abs(Math.sin(t*6+ph))*s*.25:0,sq=mv?Math.abs(Math.cos(t*6+ph))*.12:Math.sin(t*2+ph)*.03,pulse=.6+.4*Math.sin(t*(angry?9:3)+ph);
  maGround(s*1.1);const by=-s*.85-hop;
  m3Glow(0,by,s*2,'#ff7a2a',.28*pulse);
  // stubby legs
  for(const k of [-.45,.4]){ctx.fillStyle='#1a1416';maE(s*k,-s*.12-hop*.5,s*.22,s*.15);ctx.fill();}
  // the coal body: lumpy, dark, lit by its own heat
  ctx.beginPath();for(let i=0;i<=14;i++){const a=i/14*Math.PI*2,r=s*(.95+((i*7)%5)*.04);const x=Math.cos(a)*r*(1+sq),y=by+Math.sin(a)*r*(1-sq)*.88;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();
  maFillLit(0,by,s,'#3a2e30','#6a5450','#120c0e');ctx.strokeStyle='#0a0606';ctx.lineWidth=s*.06;ctx.stroke();
  ctx.save();ctx.clip();
  // glowing cracks
  const R=seeded(41);ctx.lineCap='round';for(let i=0;i<7;i++){let x=(R()-.5)*s*1.6,y=by+(R()-.5)*s*1.4;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<4;k++){x+=(R()-.5)*s*.5;y+=(R()-.5)*s*.4;ctx.lineTo(x,y);}
    ctx.strokeStyle=maC('#ff8a2a',.35*pulse);ctx.lineWidth=s*.16;ctx.stroke();ctx.strokeStyle=maC('#ffd060',.9*pulse);ctx.lineWidth=s*.05;ctx.stroke();}
  m3Glow(0,by+s*.6,s*.9,'#ff5a1a',.35*pulse);ctx.restore();
  // ember eyes and a glowing mouth
  for(const k of [-.32,.28]){m3Glow(s*k+s*.15,by-s*.15,s*.35,'#ffb040',.6);ctx.fillStyle='#fff0b0';maE(s*k+s*.15,by-s*.15,s*.12,angry?s*.08:s*.14);ctx.fill();ctx.fillStyle='#ff7a1a';maE(s*k+s*.18,by-s*.13,s*.06,s*.07);ctx.fill();}
  ctx.fillStyle=maC('#ffcf5a',.9*pulse);ctx.beginPath();ctx.moveTo(-s*.1,by+s*.22);ctx.quadraticCurveTo(s*.15,by+(angry?s*.48:s*.36),s*.42,by+s*.2);ctx.quadraticCurveTo(s*.15,by+s*.3,-s*.1,by+s*.22);ctx.fill();
  // a flame tuft and rising sparks
  for(const [k,h,c] of [[-.2,1.0,'#ff5a1a'],[.05,1.35,'#ff8a2a'],[.3,.95,'#ffb040'],[.05,.9,'#ffe08a']]){const fl=Math.sin(t*11+k*9)*s*.08;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(s*(k-.18),by-s*.78);ctx.quadraticCurveTo(s*(k-.15),by-s*(.78+h*.55),s*k+fl,by-s*(.78+h*.75));ctx.quadraticCurveTo(s*(k+.15),by-s*(.78+h*.5),s*(k+.18),by-s*.78);ctx.fill();}
  for(let i=0;i<4;i++){const u=(t*.7+i*.25+ph)%1;ctx.fillStyle=maC('#ffc050',1-u);maE(Math.sin(i*2.3+t)*s*.5,by-s*1.2-u*s*1.4,s*.05,s*.05);ctx.fill();}});

maLook('lostminer',.75,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.35+Math.sin(t*1.6+ph)*s*.1,lamp=.6+.4*Math.abs(Math.sin(t*(angry?10:2.4)+ph)),C='#9adcc8';
  // the lamp's beam ahead
  ctx.save();const g0=ctx.createLinearGradient(s*.3,fy-s*1.05,s*2.6,fy-s*.4);g0.addColorStop(0,maC('#fff2b0',.45*lamp));g0.addColorStop(1,maC('#fff2b0',0));ctx.fillStyle=g0;ctx.beginPath();ctx.moveTo(s*.35,fy-s*1.08);ctx.lineTo(s*2.6,fy-s*1.5);ctx.lineTo(s*2.6,fy-s*.2);ctx.closePath();ctx.fill();ctx.restore();
  m3Glow(0,fy-s*.4,s*1.6,C,.25);
  // the body: a ghostly coat that thins into a wisp of a tail
  ctx.beginPath();ctx.moveTo(-s*.55,fy-s*.75);ctx.quadraticCurveTo(-s*.7,fy+s*.1,-s*.35,fy+s*.45);ctx.quadraticCurveTo(-s*.1+Math.sin(t*3)*s*.1,fy+s*.95,-s*.35+Math.sin(t*2.4)*s*.25,fy+s*1.2);
  ctx.quadraticCurveTo(s*.25,fy+s*.7,s*.4,fy+s*.3);ctx.quadraticCurveTo(s*.62,fy-s*.2,s*.5,fy-s*.75);ctx.closePath();
  const g=ctx.createLinearGradient(0,fy-s*.8,0,fy+s*1.2);g.addColorStop(0,maC('#6a8a7a',.95));g.addColorStop(.55,maC(C,.7));g.addColorStop(1,maC(C,0));ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=maC('#2a4a40',.8);ctx.lineWidth=s*.05;ctx.stroke();
  // braces and a belt
  ctx.strokeStyle=maC('#5a3a22',.85);ctx.lineWidth=s*.08;for(const k of [-.25,.2]){ctx.beginPath();ctx.moveTo(s*k,fy-s*.72);ctx.lineTo(s*k*.8,fy+s*.1);ctx.stroke();}ctx.fillStyle=maC('#4a2e1a',.9);ctx.fillRect(-s*.55,fy+s*.05,s*1.05,s*.13);
  // head: pale face, misty beard, hollow glowing eyes
  ctx.fillStyle=maC('#d8f4ea',.95);maE(0,fy-s*1.0,s*.42,s*.4);ctx.fill();ctx.strokeStyle=maC('#2a4a40',.8);ctx.lineWidth=s*.04;ctx.stroke();
  ctx.fillStyle=maC('#e8fff6',.8);ctx.beginPath();ctx.moveTo(-s*.3,fy-s*.9);ctx.quadraticCurveTo(0,fy-s*.15+Math.sin(t*2)*s*.06,s*.32,fy-s*.9);ctx.quadraticCurveTo(0,fy-s*.65,-s*.3,fy-s*.9);ctx.fill();
  for(const k of [-.14,.18]){m3Glow(s*k,fy-s*1.04,s*.22,angry?'#ff6a4a':'#7affd8',.7);ctx.fillStyle=angry?'#ffd0c0':'#e8fff8';maE(s*k,fy-s*1.04,s*.06,s*.08);ctx.fill();}
  // the helmet and its lamp
  ctx.fillStyle='#c8a030';ctx.beginPath();ctx.ellipse(0,fy-s*1.22,s*.48,s*.32,0,Math.PI,0);ctx.fill();ctx.strokeStyle='#5a4010';ctx.lineWidth=s*.05;ctx.stroke();ctx.fillRect(-s*.55,fy-s*1.24,s*1.1,s*.07);
  m3Glow(s*.3,fy-s*1.36,s*.55,'#fff0a0',.8*lamp);ctx.fillStyle='#fffbe0';maE(s*.3,fy-s*1.36,s*.1,s*.1);ctx.fill();
  // the pickaxe in its hand
  ctx.save();ctx.translate(s*.62,fy+s*.05);ctx.rotate(.15+Math.sin(t*2+ph)*(angry?.5:.12));ctx.strokeStyle='#6a4a2a';ctx.lineWidth=s*.08;ctx.beginPath();ctx.moveTo(0,s*.25);ctx.lineTo(0,-s*.8);ctx.stroke();
  ctx.fillStyle='#9aa4b0';ctx.strokeStyle='#3a404a';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(-s*.45,-s*.62);ctx.quadraticCurveTo(0,-s*.95,s*.45,-s*.62);ctx.quadraticCurveTo(0,-s*.8,-s*.45,-s*.62);ctx.fill();ctx.stroke();ctx.restore();
  ctx.fillStyle=maC('#d8f4ea',.9);maE(s*.62,fy+s*.05,s*.12,s*.12);ctx.fill();});

maLook('ashwraith',.8,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*1.25+Math.sin(t*1.8+ph)*s*.1,glow=.6+.4*Math.sin(t*(angry?8:2.5)+ph);
  m3Glow(0,fy,s*1.5,'#ff7a3a',.12*glow);
  // falling ash around it
  for(let i=0;i<6;i++){const u=(t*.4+i/6+ph)%1;ctx.fillStyle=maC(i%2?'#8a8480':'#ffb070',(1-u)*.8);maE(Math.sin(i*2.1+t*.6)*s*.9,fy-s*1.3+u*s*2.6,s*.04,s*.04);ctx.fill();}
  // the robe: a hood falling into a tattered hem
  ctx.beginPath();ctx.moveTo(0,fy-s*1.45);ctx.quadraticCurveTo(s*.72,fy-s*1.3,s*.62,fy-s*.35);ctx.lineTo(s*.72,fy+s*.75);
  for(let k=0;k<6;k++){const x=s*.72-k*s*.27,yy=fy+s*(k%2?.55:.95)+Math.sin(t*4+k)*s*.06;ctx.lineTo(x,yy);}
  ctx.lineTo(-s*.62,fy-s*.35);ctx.quadraticCurveTo(-s*.72,fy-s*1.3,0,fy-s*1.45);ctx.closePath();
  const g=ctx.createLinearGradient(0,fy-s*1.4,0,fy+s*.95);g.addColorStop(0,'#6a6466');g.addColorStop(.6,'#3a3436');g.addColorStop(1,'#2a1a18');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#120c0c';ctx.lineWidth=s*.05;ctx.stroke();
  ctx.save();ctx.clip();g&&maStrands(0,fy,s*.7,s*1.2,'#5a5456',26,s*.18,13);
  // embers glowing along the hem
  const h=ctx.createLinearGradient(0,fy+s*.3,0,fy+s*.95);h.addColorStop(0,maC('#ff6a2a',0));h.addColorStop(1,maC('#ff6a2a',.55*glow));ctx.fillStyle=h;ctx.fillRect(-s,fy+s*.3,s*2,s*.7);ctx.restore();
  // the dark hood opening with burning eyes
  ctx.fillStyle='#0a0606';ctx.beginPath();ctx.ellipse(s*.1,fy-s*.92,s*.34,s*.32,0,0,7);ctx.fill();
  for(const k of [-.04,.24]){m3Glow(s*k,fy-s*.95,s*.25,angry?'#ff3a1a':'#ff8a2a',.85*glow);ctx.fillStyle='#ffe0a0';maE(s*k,fy-s*.95,s*.07,s*.04);ctx.fill();}
  // claws reaching out of the sleeve
  ctx.strokeStyle='#2a2224';ctx.lineWidth=s*.12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s*.45,fy-s*.3);ctx.quadraticCurveTo(s*.85,fy-s*.2,s*1.0,fy-s*.45+Math.sin(t*3)*s*.06);ctx.stroke();
  ctx.strokeStyle='#d8d0c8';ctx.lineWidth=s*.04;for(const a of [-.6,-.2,.2]){ctx.beginPath();ctx.moveTo(s*1.0,fy-s*.45);ctx.lineTo(s*1.0+Math.cos(a)*s*.25,fy-s*.45+Math.sin(a)*s*.25);ctx.stroke();}});

maLook('grottoeel',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,sw=t*(mv?5:2.2)+ph,S=s*1.2,open=angry?.5+.3*Math.sin(t*8):.15;
  // the pool it rises from
  ctx.fillStyle='rgba(20,60,80,.55)';maE(0,0,S*.95,S*.3);ctx.fill();ctx.strokeStyle='rgba(180,230,240,.55)';ctx.lineWidth=S*.03;for(let k=0;k<2;k++){const u=(t*.6+k*.5)%1;ctx.globalAlpha=1-u;ctx.beginPath();ctx.ellipse(0,0,S*(.4+u*.6),S*(.12+u*.18),0,0,7);ctx.stroke();}ctx.globalAlpha=1;
  const pts=m3Pts(20,u=>[Math.sin(u*Math.PI*1.6+sw)*S*.28*(1-u*.4)+u*S*.35,-u*S*1.9],u=>S*(.2-u*.06));
  // the fin along its back
  ctx.fillStyle='#4a9ab0';ctx.beginPath();pts.forEach(([x,y,r],i)=>{const fx=x-r*1.6,fy=y+Math.sin(i*1.3+t*6)*r*.2;i?ctx.lineTo(fx,fy):ctx.moveTo(x,y);});for(let i=pts.length-1;i>=0;i--)ctx.lineTo(pts[i][0],pts[i][1]);ctx.fill();
  m3Tube(pts,'#2a5a7a','#0a1a2a',.28);
  // a pale belly stripe and glowing spots
  ctx.strokeStyle='rgba(220,236,210,.5)';ctx.lineWidth=S*.06;ctx.beginPath();pts.forEach(([x,y,r],i)=>i?ctx.lineTo(x+r*.45,y):ctx.moveTo(x+r*.45,y));ctx.stroke();
  for(let i=2;i<pts.length-2;i+=3){const [x,y,r]=pts[i];m3Glow(x-r*.3,y,r*.7,'#7af0ff',.55);ctx.fillStyle='#d8ffff';maE(x-r*.3,y,r*.14,r*.14);ctx.fill();}
  // the head with an open jaw
  const [hx,hy,hr]=pts[pts.length-1];ctx.save();ctx.translate(hx,hy);
  ctx.fillStyle='#2a5a7a';ctx.strokeStyle='#0a1a2a';ctx.lineWidth=S*.04;ctx.beginPath();ctx.moveTo(-hr,hr*.2);ctx.quadraticCurveTo(-hr*.6,-hr*1.4,hr*1.9,-hr*.4-open*hr*.6);ctx.lineTo(hr*.3,hr*.1);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#24506a';ctx.beginPath();ctx.moveTo(-hr*.8,hr*.4);ctx.quadraticCurveTo(hr*.5,hr*1.1,hr*1.7,hr*.3+open*hr*.6);ctx.lineTo(hr*.3,hr*.1);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#6a1a2a';ctx.beginPath();ctx.moveTo(hr*.3,hr*.1);ctx.lineTo(hr*1.7,-hr*.35-open*hr*.55);ctx.lineTo(hr*1.6,hr*.25+open*hr*.55);ctx.fill();
  ctx.fillStyle='#f4f0e0';for(let k=0;k<4;k++){const u=.35+k*.18;ctx.beginPath();ctx.moveTo(hr*(.3+u*1.4),-hr*(.0+u*.35+open*u*.55));ctx.lineTo(hr*(.36+u*1.4),-hr*(-.18+u*.3+open*u*.5));ctx.lineTo(hr*(.42+u*1.4),-hr*(.0+u*.35+open*u*.55));ctx.fill();}
  maEye(hr*.25,-hr*.65,hr*.32,angry?'#ff4a2a':'#e0d040',t,{slit:true});ctx.restore();});

maLook('astralserpent',.95,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,fy=-s*.5+Math.sin(t*1.4+ph)*s*.08,sw=t*(mv?3:1.4)+ph,C='#1a2a6a';
  m3Glow(0,fy-s*.6,s*2.2,'#4a7aff',.2);
  // a coil on the ground rising into a raised neck
  const pts=m3Pts(34,u=>{if(u<.62){const a=u/.62*Math.PI*2.1+sw*.3;return [Math.cos(a)*s*(.95-u*.4),fy+Math.sin(a)*s*.32];}const v=(u-.62)/.38;return [s*(.6+v*.25)+Math.sin(v*3+sw)*s*.12,fy-v*s*1.55];},u=>s*(.24-u*.07));
  // body, stars inside, a blue rim
  m3Tube(pts,C,'#04081a',0);
  ctx.save();ctx.beginPath();for(const [x,y,r] of pts){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,7);}ctx.clip();
  const R=seeded(97);for(let i=0;i<46;i++){const p=pts[Math.floor(R()*pts.length)],x=p[0]+(R()-.5)*p[2]*1.6,y=p[1]+(R()-.5)*p[2]*1.6,tw=.5+.5*Math.sin(t*3+i);ctx.fillStyle=maC(R()<.3?'#a8c8ff':'#ffffff',.5+.5*tw);maE(x,y,s*.025*(1+tw),s*.025*(1+tw));ctx.fill();}
  ctx.fillStyle=maC('#7a4aff',.25);for(let i=0;i<5;i++){const p=pts[i*6+2];maE(p[0],p[1],p[2]*.9,p[2]*.5);ctx.fill();}ctx.restore();
  ctx.strokeStyle=maC('#8ab8ff',.55);ctx.lineWidth=s*.025;ctx.beginPath();pts.forEach(([x,y,r],i)=>i?ctx.lineTo(x,y-r*.85):ctx.moveTo(x,y-r*.85));ctx.stroke();
  // the head: horns, glowing eyes, a forked tongue
  const [hx,hy,hr0]=pts[pts.length-1],hr=hr0*1.7;ctx.save();ctx.translate(hx,hy-hr*.2);
  ctx.strokeStyle='#d8e4ff';ctx.lineWidth=s*.05;for(const k of [-1,1]){ctx.beginPath();ctx.moveTo(-hr*.2,-hr*.6);ctx.quadraticCurveTo(-hr*(.9+k*.2),-hr*1.6,-hr*(.4+k*.5),-hr*2.1);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(-hr*1.1,hr*.3);ctx.quadraticCurveTo(-hr*.9,-hr*1.1,hr*.7,-hr*.5);ctx.quadraticCurveTo(hr*2.0,-hr*.2,hr*1.9,hr*.25);ctx.quadraticCurveTo(hr*.6,hr*.9,-hr*1.1,hr*.3);maFillLit(0,0,hr*1.4,C,'#4a6ad8','#050a20');ctx.strokeStyle='#04081a';ctx.lineWidth=s*.04;ctx.stroke();
  for(const k of [0,.35]){m3Glow(hr*(.5+k),-hr*.35,hr*.55,angry?'#ff5aa0':'#7ad8ff',.8);ctx.fillStyle='#ffffff';maE(hr*(.5+k),-hr*.35,hr*.12,hr*.08);ctx.fill();}
  if(Math.sin(t*3+ph)>.3){ctx.strokeStyle='#ff6aa8';ctx.lineWidth=s*.03;ctx.beginPath();ctx.moveTo(hr*1.9,hr*.1);ctx.lineTo(hr*2.5,hr*.1);ctx.lineTo(hr*2.75,-hr*.1);ctx.moveTo(hr*2.5,hr*.1);ctx.lineTo(hr*2.75,hr*.3);ctx.stroke();}
  ctx.restore();
  // stars orbiting it
  for(let i=0;i<3;i++){const a=t*(.8+i*.2)+i*2.1,x=Math.cos(a)*s*1.4,y=fy-s*.8+Math.sin(a)*s*.45;m3Glow(x,y,s*.25,'#bcd4ff',.5);ctx.fillStyle='#ffffff';ctx.beginPath();for(let k=0;k<8;k++){const q=k*Math.PI/4,r=k%2?s*.03:s*.1;ctx.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r);}ctx.fill();}});

/* ---- batch 2 (v2.3.434): Mudpuddle, Will-o'-Lantern, Moss Newt, Ember Bat ---- */
maLook('mudpuddle',1.2,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,S=s*1.2,sq=mv?Math.abs(Math.sin(t*5+ph))*.14:Math.sin(t*2+ph)*.04,rise=angry?S*.15:0;
  ctx.fillStyle='rgba(60,40,22,.55)';maE(0,0,S*1.15,S*.32);ctx.fill();ctx.fillStyle='rgba(200,180,140,.3)';maE(-S*.3,-S*.04,S*.4,S*.06);ctx.fill();
  const by=-S*.55-rise;ctx.beginPath();ctx.moveTo(-S*.95,0);ctx.quadraticCurveTo(-S*1.0,by-S*.1,-S*.45,by-S*.55*(1-sq));ctx.quadraticCurveTo(0,by-S*.85*(1-sq),S*.5,by-S*.5*(1-sq));ctx.quadraticCurveTo(S*1.0,by,S*.95,0);ctx.closePath();
  maFillLit(0,by,S,'#6a4a2a','#a07a4a','#2a1a0a');ctx.strokeStyle='#1e1206';ctx.lineWidth=S*.05;ctx.stroke();
  ctx.save();ctx.clip();ctx.fillStyle='rgba(255,240,210,.35)';maE(-S*.35,by-S*.45,S*.25,S*.08,-.3);ctx.fill();
  for(let k=0;k<4;k++){const x=-S*.6+k*S*.4,u=(t*.5+k*.3+ph)%1;ctx.fillStyle='#4a321a';maE(x,by-S*.2+u*S*.6,S*.05,S*.09);ctx.fill();}ctx.restore(); // drips
  ctx.strokeStyle='#5a3a1a';ctx.lineWidth=S*.05;ctx.beginPath();ctx.moveTo(S*.35,by-S*.55);ctx.lineTo(S*.55,by-S*.95);ctx.stroke();maLeaf(S*.55,by-S*.95,S*.3,S*.09,-.8,'#6a8a3a'); // a twig and a leaf stuck in it
  for(const k of [-.18,.22]){maEye(S*k+S*.1,by-S*.3,S*.12,angry?'#d04a2a':'#c8a040',t,{seed:k*5});}
  ctx.strokeStyle='#1e1206';ctx.lineWidth=S*.04;ctx.beginPath();ctx.moveTo(-S*.05,by-S*.08);ctx.quadraticCurveTo(S*.15,by+(angry?S*.1:S*.02),S*.35,by-S*.08);ctx.stroke();
  for(let i=0;i<3;i++){const u=(t*.8+i/3+ph)%1;if(u<.85){ctx.strokeStyle=maC('#c8a878',.7*(1-u));ctx.lineWidth=S*.02;maE(-S*.7+i*S*.6,-S*.05-u*S*.05,S*.05+u*S*.06,S*.04+u*S*.04);ctx.stroke();}}});

maLook('moorlantern',.8,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,S=s*1.3,fy=-S*1.5+Math.sin(t*1.8+ph)*S*.12,sw=Math.sin(t*1.5+ph)*.15,fl=.75+.25*Math.sin(t*9+ph),G=angry?'#ffa04a':'#7aff9a';
  // ghostly wisps trailing under it
  for(let i=0;i<3;i++){ctx.strokeStyle=maC(G,.35-i*.08);ctx.lineWidth=S*(.12-i*.03);ctx.beginPath();ctx.moveTo(-S*.15+i*S*.15,fy+S*.4);ctx.quadraticCurveTo(-S*.3+Math.sin(t*2+i)*S*.3,fy+S*.9,-S*.1+Math.sin(t*1.5+i)*S*.35,fy+S*1.3);ctx.stroke();}
  ctx.save();ctx.translate(0,fy);ctx.rotate(sw);
  m3Glow(0,0,S*1.4,G,.35*fl);
  // the hook and handle
  ctx.strokeStyle='#2a2a2e';ctx.lineWidth=S*.06;ctx.beginPath();ctx.arc(0,-S*.72,S*.18,Math.PI,0);ctx.stroke();
  // cap, glass, base
  ctx.fillStyle='#3a3a40';ctx.beginPath();ctx.moveTo(-S*.38,-S*.4);ctx.lineTo(0,-S*.68);ctx.lineTo(S*.38,-S*.4);ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=S*.03;ctx.stroke();
  const g=ctx.createRadialGradient(0,0,S*.05,0,0,S*.45);g.addColorStop(0,maC('#ffffff',.95*fl));g.addColorStop(.35,maC(G,.85*fl));g.addColorStop(1,maC(maS(G,-60),.8));ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-S*.32,-S*.4,S*.64,S*.75,S*.08);ctx.fill();
  // the flame's face
  ctx.fillStyle='#0a2a14';for(const k of [-.11,.11]){maE(S*k,-S*.06,S*.05,angry?S*.035:S*.07);ctx.fill();}ctx.beginPath();ctx.ellipse(0,S*.1,S*.08,angry?S*.06:S*.04,0,0,7);ctx.fill();
  ctx.strokeStyle='#2a2a2e';ctx.lineWidth=S*.05;ctx.beginPath();ctx.roundRect(-S*.32,-S*.4,S*.64,S*.75,S*.08);ctx.moveTo(0,-S*.4);ctx.lineTo(0,-S*.28);ctx.moveTo(0,S*.25);ctx.lineTo(0,S*.35);ctx.stroke();
  ctx.fillStyle='#3a3a40';ctx.fillRect(-S*.4,S*.33,S*.8,S*.12);ctx.restore();});

maLook('mossnewt',1.1,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,S=s*1.1,w=mv?t*9+ph:0,C='#4a8a3a';
  maGround(S*1.1);
  // legs that walk
  for(const [hx,k] of [[-.45,0],[.35,Math.PI]]){for(const side of [-1,1]){const a=Math.sin(w+k+(side>0?Math.PI:0))*.4;maLeg(S*hx,-S*.25,S*hx+Math.sin(a)*S*.12,-S*.12,S*hx+Math.sin(a)*S*.22+S*.05,0,S*.07,side>0?C:maS(C,-25));}}
  // tail
  const tail=m3Pts(10,u=>[-S*.6-u*S*.75,-S*.25-Math.sin(u*Math.PI)*S*.08+Math.sin(u*4+t*3)*S*.05*u],u=>S*(.15-u*.12));m3Tube(tail,C,'#1a3a14',.2);
  // body and head
  maBody(-S*.05,-S*.32,S*.6,S*.22,C,{lite:'#8ac86a'});maBody(S*.62,-S*.4,S*.26,S*.2,C,{lite:'#8ac86a'});
  ctx.fillStyle='#e8c050';maE(S*.0,-S*.18,S*.45,S*.06);ctx.fill(); // a yellow belly line
  ctx.fillStyle='#2a5a22';for(let k=0;k<5;k++){maE(-S*.4+k*S*.2,-S*.34,S*.045,S*.045);ctx.fill();} // spots
  // moss on its back
  for(let k=0;k<6;k++){const x=-S*.45+k*S*.18,h=S*(.08+((k*3)%4)*.03);ctx.fillStyle=k%2?'#6aa84a':'#8ac85a';maE(x,-S*.52-h*.3,S*.09,h);ctx.fill();}
  maLeaf(-S*.1,-S*.55,S*.28,S*.07,-1.2,'#7ab84a');
  maEye(S*.72,-S*.55,S*.1,angry?'#d04a2a':'#e0c040',t,{seed:3});
  ctx.strokeStyle='#1a3a14';ctx.lineWidth=S*.025;ctx.beginPath();ctx.moveTo(S*.62,-S*.33);ctx.quadraticCurveTo(S*.75,-S*.3,S*.86,-S*.36);ctx.stroke();
  if(angry){ctx.strokeStyle='#e86a8a';ctx.lineWidth=S*.03;ctx.beginPath();ctx.moveTo(S*.86,-S*.36);ctx.lineTo(S*1.08,-S*.36+Math.sin(t*20)*S*.04);ctx.stroke();}});

maLook('emberbat',1.0,(m,o,s,t,mv)=>{const ph=m.ph||0,angry=!!m.aggroed,S=s*.9,fy=-S*1.5+Math.sin(t*3+ph)*S*.12,flap=Math.sin(t*(mv||angry?14:7)+ph),glow=.6+.4*Math.sin(t*5+ph);
  m3Glow(0,fy,S*1.6,'#ff6a2a',.25*glow);
  const wing=(dir)=>{ctx.save();ctx.translate(dir*S*.15,fy-S*.1);ctx.scale(dir,1);const lift=flap*.55;ctx.rotate(-lift);
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(S*.55,-S*.45);ctx.lineTo(S*1.25,-S*.25);ctx.quadraticCurveTo(S*1.1,S*.05,S*.95,S*.15);ctx.quadraticCurveTo(S*.85,S*.0,S*.68,S*.22);ctx.quadraticCurveTo(S*.55,S*.05,S*.4,S*.25);ctx.quadraticCurveTo(S*.25,S*.1,0,S*.2);ctx.closePath();
    const g=ctx.createLinearGradient(0,-S*.4,S*1.2,S*.2);g.addColorStop(0,'#5a1a12');g.addColorStop(1,'#2a0a08');ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#120404';ctx.lineWidth=S*.035;ctx.stroke();
    ctx.strokeStyle=maC('#ff8a3a',.75*glow);ctx.lineWidth=S*.03;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(S*.55,-S*.45);ctx.lineTo(S*1.25,-S*.25);ctx.moveTo(S*.55,-S*.45);ctx.lineTo(S*.95,S*.15);ctx.moveTo(S*.55,-S*.45);ctx.lineTo(S*.68,S*.22);ctx.moveTo(S*.55,-S*.45);ctx.lineTo(S*.4,S*.25);ctx.stroke();ctx.restore();};
  wing(-1);
  // body: dark with ember fur, ears, glowing eyes, fangs
  maBody(0,fy,S*.3,S*.38,'#3a1410',{lite:'#8a3a22'});ctx.save();maE(0,fy,S*.3,S*.38);ctx.clip();m3Glow(0,fy+S*.2,S*.4,'#ff6a2a',.5*glow);ctx.restore();
  for(const k of [-1,1]){ctx.fillStyle='#3a1410';ctx.beginPath();ctx.moveTo(S*k*.08,fy-S*.3);ctx.lineTo(S*k*.24,fy-S*.62);ctx.lineTo(S*k*.24,fy-S*.25);ctx.fill();ctx.strokeStyle='#120404';ctx.lineWidth=S*.03;ctx.stroke();}
  for(const k of [-.1,.12]){m3Glow(S*k,fy-S*.12,S*.15,'#ffb040',.8);ctx.fillStyle='#fff0a0';maE(S*k,fy-S*.12,S*.05,S*.04);ctx.fill();}
  ctx.fillStyle='#f4ecd8';for(const k of [-.05,.06]){ctx.beginPath();ctx.moveTo(S*k-S*.02,fy+S*.02);ctx.lineTo(S*k,fy+S*.1);ctx.lineTo(S*k+S*.02,fy+S*.02);ctx.fill();}
  wing(1);
  for(let i=0;i<3;i++){const u=(t*.9+i/3+ph)%1;ctx.fillStyle=maC('#ffb040',1-u);maE(Math.sin(i*2+t)*S*.25,fy+S*.35+u*S*.9,S*.04,S*.04);ctx.fill();}});
