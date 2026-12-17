"use strict";
/* ================= Aegis Lord and Warbringer (the Warden's masters): their own look and sound (v2.3.245) =================
   Aegis Lord
   - Titan Slam: a giant bronze shield crashes down onto the ground at the hero, a ring of stone slabs heaves up out
     of the earth around them one after another and crumbles, under a golden shock ring and dust.
   - Fortress: golden battlements rise from the ground in a ring around the hero, a gleam runs along them, and they
     sink away again leaving a glowing ward line.
   Warbringer
   - Cataclysm: a glowing fissure tears across the target area, splits into branches, spits up rocks and magma, and
     the ground bursts.
   - Execution: a huge spectral axe rises over the monster, hangs for a breath, and chops straight down; against a
     monster under 30% HP it is bigger and red, and the blow leaves a burning X.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ================= Aegis Lord =================
const alShield=(x,y,s,al)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;if(!window.LITE){ctx.shadowColor='#ffd76a';ctx.shadowBlur=12;}
  ctx.fillStyle='#b8873a';ctx.strokeStyle='#5a3a10';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(18,-18);ctx.lineTo(16,6);ctx.quadraticCurveTo(10,20,0,28);ctx.quadraticCurveTo(-10,20,-16,6);ctx.lineTo(-18,-18);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.strokeStyle='#ffe08a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(0,20);ctx.moveTo(-11,-6);ctx.lineTo(11,-6);ctx.stroke();ctx.fillStyle='#ffe08a';ctx.beginPath();ctx.arc(0,-6,3.5,0,7);ctx.fill();ctx.restore();};
FXK.alSlam=(f,a)=>{const R=120,fall=.22,rnd2=seeded(f.seed||467);
  if(a<fall){const k=a/fall;alShield(f.x,f.y-30-(1-k*k)*110,1.4,.4+k*.6);ctx.fillStyle=rgba('#000000',.25*k);ctx.beginPath();ctx.ellipse(f.x,f.y,30*k,12*k,0,0,7);ctx.fill();return;}
  const k=(a-fall)/(1-fall),al=k>.7?(1-k)/.3:1;
  if(k<.35)alShield(f.x,f.y-30+k*6,1.4,1-k/.35);
  if(k<.25){ctx.fillStyle=rgba('#fff2c0',.85*(1-k/.25));ctx.beginPath();ctx.ellipse(f.x,f.y,30+k*160,(30+k*160)*.42,0,0,7);ctx.fill();}
  const rr=R*Math.min(1,k*2.2);ctx.strokeStyle=rgba('#ffd76a',.9*(1-k));ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,rr,rr*.42,0,0,7);ctx.stroke();
  const n=fxN(14);for(let i=0;i<n;i++){const an=i/n*6.283,st=i/n*.25,q=Math.max(0,Math.min(1,(k-st)/.45));if(q<=0)continue;
    const d=R*.85,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42,up=Math.sin(Math.min(1,q*1.6)*Math.PI*.5)*(q>.6?1-(q-.6)/.4:1),h=(26+(i%3)*8)*up,w=10;
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.cos(an)*.35);ctx.fillStyle=rgba('#8a7458',al);ctx.strokeStyle=rgba('#4a3a28',al);ctx.lineWidth=1.2;
    /* (v2.3.499, user request: no boxy slabs) a slender pointed shard of rock, leaning out, lit down one edge */
    {const ww=w*.62,tx=Math.cos(an)*h*.22,lean=(i%2?.12:-.1)*h;ctx.beginPath();ctx.moveTo(-ww,0);ctx.quadraticCurveTo(-ww*.7+lean*.3,-h*.55,tx+lean*.2,-h-2);ctx.quadraticCurveTo(ww*.45+lean*.3,-h*.5,ww,0);ctx.quadraticCurveTo(0,ww*.35,-ww,0);ctx.closePath();ctx.fill();ctx.stroke();
     ctx.strokeStyle=rgba('#d8c09a',al*.85);ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-ww*.55,-1);ctx.quadraticCurveTo(-ww*.45+lean*.3,-h*.5,tx+lean*.2,-h-1);ctx.stroke();}ctx.restore();
    if(q>.6){const c=(q-.6)/.4;for(let j=0;j<3;j++){ctx.fillStyle=rgba('#8a7458',1-c);ctx.beginPath();ctx.arc(x+(rnd2()-.5)*16,y-h*.5-c*10+c*c*30*rnd2(),1.6,0,7);ctx.fill();}}}
  if(!window.LITE)for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,d=R*(.3+k*.9),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-k*10;ctx.fillStyle=rgba('#c8b088',.3*(1-k));ctx.beginPath();ctx.arc(x,y,8+k*12,0,7);ctx.fill();}};
function alTitanSlam(){if(!P)return false;fxF({k:'alSlam',x:P.x,y:P.y,o:P,dur:1.15});
  if(typeof shakeUntil!=='undefined')setTimeout(()=>{shakeUntil=Math.max(shakeUntil,now+.35);},250);
  fxSnd(t0=>{noise({ft:'bandpass',f:400,f2:1600,dur:.25,vol:.35,q:1,t:t0});const h=t0+.25;tone({f:70,f2:30,dur:.5,vol:.6,t:h});noise({ft:'lowpass',f:1200,f2:200,dur:.5,vol:.5,t:h});
    anvilClang(h,330,.12,.5);for(let i=0;i<8;i++)noise({ft:'bandpass',f:500+((i*3)%4)*200,dur:.09,vol:.3,q:2,t:h+.1+i*.06});noise({ft:'lowpass',f:2500,dur:.4,vol:.18,t:h+.55});});return true;}

FXK.alFort=(f,a)=>{const R=60,rise=Math.min(1,a/.3),sink=a>.72?(a-.72)/.28:0,H=38*rise*(1-sink),n=12,ws=[];
  for(let i=0;i<n;i++){const an=i/n*6.283,z=Math.sin(an);ws.push({an,z,x:f.x+Math.cos(an)*R,y:f.y+z*R*.42});}ws.sort((p,q)=>p.z-q.z);
  ctx.strokeStyle=rgba('#ffd76a',.5+.4*sink);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R+6,(R+6)*.42,0,0,7);ctx.stroke();
  for(const w of ws){const front=w.z>0,st=(w.an/6.283)*.15,h=H*Math.min(1,Math.max(0,(a-st)/.25)),W=17,al=front?.5:.8;if(h<1)continue;
    ctx.fillStyle=rgba(front?'#d8b060':'#a8884a',al);ctx.strokeStyle=rgba('#5a4018',al);ctx.lineWidth=1.2;
    ctx.fillRect(w.x-W/2,w.y-h,W,h);ctx.strokeRect(w.x-W/2,w.y-h,W,h);ctx.fillRect(w.x-W/2,w.y-h-6,5,6);ctx.fillRect(w.x+W/2-5,w.y-h-6,5,6);
    const sh=(a*2.2-w.an/6.283)%1;if(sh>0&&sh<.15&&rise>=1){ctx.fillStyle=rgba('#fffbe0',.9*(1-sh/.15));ctx.fillRect(w.x-W/2,w.y-h-5,W,h+5);}ctx.globalAlpha=1;}
  if(sink>0){ctx.fillStyle=rgba('#ffe8a0',.25*(1-sink));ctx.beginPath();ctx.ellipse(f.x,f.y,R+6,(R+6)*.42,0,0,7);ctx.fill();}};
function alFortress(){if(!P)return false;fxF({k:'alFort',x:P.x,y:P.y,o:P,dur:1.7});
  fxSnd(t0=>{noise({ft:'lowpass',f:300,f2:900,dur:.5,vol:.7,t:t0});tone({type:'sawtooth',f:45,f2:60,dur:.5,vol:.12,lp:200,t:t0});
    const c=t0+.5;anvilClang(c,220,.14,.7);tone({f:90,f2:50,dur:.2,vol:.5,t:c});
    [262,330,392,523].forEach((f,i)=>tone({type:'triangle',f,dur:.9,vol:.1,t:c+.1+i*.04,send:true}));noise({ft:'lowpass',f:500,dur:.4,vol:.3,t:t0+1.25});});return true;}

// ================= Warbringer =================
FXK.wbRift=(f,a)=>{const R=f.r||140,rnd2=seeded(f.seed||479),tear=Math.min(1,a/.25),al=a>.75?(1-a)/.25:1;
  const pts=[];let x=f.x-R,y=f.y+(rnd2()-.5)*20;pts.push([x,y]);for(let i=1;i<=10;i++){x=f.x-R+2*R*i/10;y=f.y+(rnd2()-.5)*R*.35;pts.push([x,y]);}
  const br=[[3,-1],[7,1]].map(([i,s])=>{const b=[pts[i]];let bx=pts[i][0],by=pts[i][1];for(let j=0;j<4;j++){bx+=(rnd2()-.3)*22;by+=s*(10+rnd2()*10);b.push([bx,by]);}return b;});
  const line=(ps,frac,w,col)=>{const m=Math.max(1,Math.floor(frac*(ps.length-1)));ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(ps[0][0],ps[0][1]);for(let i=1;i<=m;i++)ctx.lineTo(ps[i][0],ps[i][1]);ctx.stroke();};
  ctx.lineJoin='round';line(pts,tear,9,rgba('#2a1408',.85*al));if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=12;}line(pts,tear,3.5,rgba('#ffb05a',al));
  if(a>.2){const bk=Math.min(1,(a-.2)/.2);for(const b of br){line(b,bk,6,rgba('#2a1408',.8*al));line(b,bk,2.5,rgba('#ff9a4a',al));}}ctx.shadowBlur=0;ctx.lineJoin='miter';
  if(a>.28){const k=(a-.28)/.72;for(let i=0;i<fxN(14);i++){const p=pts[1+Math.floor(rnd2()*9)],vx=(rnd2()-.5)*80,vy=-(60+rnd2()*90),t=k*1.1,px=p[0]+vx*t,py=p[1]+vy*t+150*t*t;if(py>p[1]+4)continue;
      const lava=i%3===0;ctx.fillStyle=rgba(lava?'#ff8a3a':'#6a5040',al);ctx.save();ctx.translate(px,py);ctx.rotate(k*6+i);ctx.fillRect(-3,-3,lava?5:7,lava?5:6);ctx.restore();}
    if(k<.3){ctx.fillStyle=rgba('#ffcf8a',.6*(1-k/.3));ctx.beginPath();ctx.ellipse(f.x,f.y,R*.6+k*R,(R*.6+k*R)*.42,0,0,7);ctx.fill();}
    const rr=R*(.4+k*.7);ctx.strokeStyle=rgba('#e0703a',.8*(1-k));ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,rr,rr*.42,0,0,7);ctx.stroke();}};
function wbCataclysm(x,y){if(x==null)return false;fxF({k:'wbRift',x,y,r:140,dur:1.3});
  if(typeof shakeUntil!=='undefined')setTimeout(()=>{shakeUntil=Math.max(shakeUntil,now+.4);},280);
  fxSnd(t0=>{tone({type:'sawtooth',f:40,f2:55,dur:.4,vol:.15,lp:250,t:t0});noise({ft:'bandpass',f:300,f2:900,dur:.3,vol:.5,q:1.5,t:t0});for(let i=0;i<6;i++)noise({ft:'highpass',f:2000,dur:.03,vol:.25,t:t0+.05+i*.04});
    const b=t0+.28;tone({f:60,f2:25,dur:.6,vol:.6,t:b});noise({ft:'lowpass',f:1500,f2:200,dur:.7,vol:.55,t:b});for(let i=0;i<9;i++)noise({ft:'bandpass',f:400+((i*7)%5)*180,dur:.07,vol:.25,q:2,t:b+.2+i*.07});
    noise({ft:'bandpass',f:200,f2:600,dur:.5,vol:.2,q:1,t:b+.3});});return true;}

const wbAxeDraw=(x,y,s,rot,col,al)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.globalAlpha=al;if(!window.LITE){ctx.shadowColor=col;ctx.shadowBlur=14;}
  ctx.strokeStyle='#4a3020';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-58);ctx.stroke();
  ctx.fillStyle=rgba(col,.85);ctx.strokeStyle='#ffe0c0';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-2,-52);ctx.quadraticCurveTo(-30,-62,-34,-40);ctx.quadraticCurveTo(-26,-30,-30,-22);ctx.quadraticCurveTo(-14,-30,-2,-30);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#8a8a90';ctx.fillRect(-3,-56,7,28);ctx.restore();};
FXK.wbAxe=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,low=f.low,s=low?1.35:1,col=low?'#ff3a2a':'#ff8a4a',rise=.25,hang=.45,chop=.55,px=f.x-14*s,py=cy-48*s;
  if(a<chop){const ry=a<rise?(1-a/rise)*30:0,wob=a>rise?Math.sin(a*40)*.04:0,back=a>hang?(a-hang)/(chop-hang)*.35:0;wbAxeDraw(px,py+ry,s,-.5+wob+back,col,Math.min(1,a/.12));return;}
  const k=(a-chop)/(1-chop);
  if(k<.2){const q=k/.2,th=-.15-q*2.85;wbAxeDraw(px,py,s,th,col,1);ctx.strokeStyle=rgba('#fff0e0',.8*(1-q*.5));ctx.lineWidth=7;ctx.beginPath();ctx.arc(px,py,50*s,th-1.571,-.15-1.571);ctx.stroke();}
  else{const q=(k-.2)/.8;wbAxeDraw(px,py,s,-3,col,1-q);}
  if(k>.15){const q=(k-.15)/.85;if(q<.3){ctx.fillStyle=rgba('#ffe0c0',.85*(1-q/.3));ctx.beginPath();ctx.arc(f.x,cy,12+q*70*s,0,7);ctx.fill();}
    ctx.strokeStyle=rgba('#3a1a10',.8*(1-q));ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x-6,f.y+2);ctx.lineTo(f.x+4,f.y-4);ctx.lineTo(f.x+16,f.y+3);ctx.moveTo(f.x,f.y);ctx.lineTo(f.x-14,f.y+6);ctx.stroke();
    if(low){const L=18+q*8;if(!window.LITE){ctx.shadowColor='#ff3a2a';ctx.shadowBlur=10;}ctx.strokeStyle=rgba('#ff4a2a',1-q);ctx.lineWidth=5*(1-q)+1.5;ctx.beginPath();ctx.moveTo(f.x-L,cy-L);ctx.lineTo(f.x+L,cy+L);ctx.moveTo(f.x+L,cy-L);ctx.lineTo(f.x-L,cy+L);ctx.stroke();ctx.shadowBlur=0;}}};
function wbExecution(t,low){if(!t)return false;fxF({k:'wbAxe',x:t.x,y:t.y,o:t,h:fxSz(t),low,dur:1});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+(low?.3:.15));if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+(low?90:50));},550);
  fxSnd(t0=>{tone({type:'triangle',f:300,f2:900,dur:.4,vol:.06,t:t0});noise({ft:'bandpass',f:1200,f2:3000,dur:.25,vol:.2,q:3,t:t0+.3});
    const c=t0+.55;noise({ft:'highpass',f:2500,f2:6000,dur:.1,vol:.4,t:c-.06});tone({f:low?70:110,f2:35,dur:.35,vol:.6,t:c});noise({ft:'lowpass',f:1600,dur:.25,vol:.42,t:c});anvilClang(c,low?440:660,.1,.4);
    if(low){tone({f:50,f2:28,dur:.7,vol:.6,t:c+.05});noise({ft:'bandpass',f:300,f2:120,dur:.6,vol:.4,q:1,t:c+.05});}});return true;}

// the base game's ring, sparks, slash and burst (and Lotus Bloom's petals, merged into Fortress) give way to the above
function wmTrim(n0,test){for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&!/^(al|wb)[A-Z]/.test(e.k)&&test(e))fx.splice(i,1);}}
fxOwnSound(['titanslam','fortress','cataclysm','execution']);
if(SKILLS.titanslam){const _r=SKILLS.titanslam.run;SKILLS.titanslam.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);wmTrim(n0,e=>['ring','killburst'].includes(e.k)&&!e.seed);return r;};}
if(SKILLS.fortress){const _r=SKILLS.fortress.run;SKILLS.fortress.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);wmTrim(n0,e=>e.col==='#ffb0d0');return r;};}
if(SKILLS.cataclysm){const _r=SKILLS.cataclysm.run;SKILLS.cataclysm.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);wmTrim(n0,e=>['ring','spark'].includes(e.k)&&!e.seed);return r;};}
if(SKILLS.execution){const _r=SKILLS.execution.run;SKILLS.execution.run=function(l,t){const n0=fx.length;const r=_r.apply(this,arguments);wmTrim(n0,e=>['slash','impact'].includes(e.k)&&!e.seed);return r;};}
