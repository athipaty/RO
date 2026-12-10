"use strict";
/* ================= Ravager (Warden's second job): its own skills get their own look and sound (v2.3.226) =================
   - Rending Blow: three ragged tears rip across the foe one after another, red-hot shards fly and a heavy shock
     ring spreads.
   - Frenzy: the hero's eyes burn red, a ragged red aura flickers round them, quick heartbeat rings pulse out and
     steam puffs off their head.
   - Rampage: the hero tears through everything around: four savage slashes flash round them in a blink, a crimson
     whirl ring spreads and each foe hit gets a tear mark.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */
// a tearing rip: a few rough bursts of filtered noise sliding down
function rvRip(t,v){for(let i=0;i<4;i++)noise({ft:'bandpass',f:2400-i*400,f2:700,dur:.05,vol:.3*v,q:1.4,t:t+i*.025});tone({type:'sawtooth',f:160,f2:70,dur:.12,vol:.08*v,lp:900,t});}

// ---------- Rending Blow ----------
FXK.rvTears=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,rnd2=seeded(f.seed||197);ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<3;i++){const st=i*.08,k=Math.min(1,Math.max(0,(a-st)/.14));if(!k)continue;const al=a<.5?1:(1-a)/.5,off=(i-1)*11,x0=f.x-22+off,y0=cy-24,x1=f.x+18+off,y1=cy+22;
    const ex=x0+(x1-x0)*k,ey=y0+(y1-y0)*k,nx=-(y1-y0),ny=(x1-x0),nl=Math.hypot(nx,ny),ux=nx/nl,uy=ny/nl,mx=(x0+ex)/2,my=(y0+ey)/2;
    for(const [w,c] of [[5.5,'#5a0a08'],[3,'#ff5a3a'],[1.2,'#ffe0c0']]){ctx.fillStyle=rgba(c,al);ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx+ux*w,my+uy*w,ex,ey);ctx.quadraticCurveTo(mx-ux*w,my-uy*w,x0,y0);ctx.closePath();ctx.fill();}}
  if(a>.25){const t=(a-.25)/.75;for(let i=0;i<fxN(10);i++){const an=rnd2()*6.28,d=t*(20+rnd2()*30),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.7+t*t*30;ctx.fillStyle=rgba(i%2?'#ff7a4a':'#ffd0a0',1-t);
    ctx.save();ctx.translate(x,y);ctx.rotate(an+t*4);ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(-2,-2);ctx.lineTo(-2,2);ctx.closePath();ctx.fill();ctx.restore();}
    const r=12+t*50;ctx.strokeStyle=rgba('#d0503a',.7*(1-t));ctx.lineWidth=3*(1-t)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();}};
function rvRendingBlow(t){if(!t)return false;fxF({k:'rvTears',x:t.x,y:t.y,h:fxSz(t),dur:.7});setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.1);},160);
  fxSnd(t0=>{for(let i=0;i<3;i++)rvRip(t0+i*.08,1);tone({f:100,f2:35,dur:.3,vol:.65,t:t0+.18});noise({ft:'lowpass',f:1300,f2:200,dur:.25,vol:.4,t:t0+.18});});return true;}

// ---------- Frenzy ----------
FXK.rvAura=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1,cx=f.x,cy=f.y-22,n=18;ctx.fillStyle=rgba('#ff3a1a',.28*al);ctx.strokeStyle=rgba('#ff7a4a',.85*al);ctx.lineWidth=1.6;
  ctx.beginPath();for(let i=0;i<=n;i++){const an=i/n*6.283,flick=Math.sin(a*40+i*2.1)*4+(i%2?6:0),r=24+flick,x=cx+Math.cos(an)*r*.8,y=cy+Math.sin(an)*(r+6)-(Math.sin(an)<0?Math.abs(Math.sin(an))*8:0);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
  ctx.closePath();ctx.fill();ctx.stroke();
  // burning eyes
  if(!window.LITE){ctx.shadowColor='#ff2a0a';ctx.shadowBlur=8;}ctx.fillStyle=rgba('#ff4a2a',al);for(const s of [-1,1]){ctx.beginPath();ctx.ellipse(cx+s*3.5,f.y-36,1.8,1.1,0,0,7);ctx.fill();}ctx.shadowBlur=0;};
FXK.rvBeat=(f,a)=>{for(let i=0;i<3;i++){const k=(a-i*.18)/.4;if(k<=0||k>=1)continue;const r=14+k*40;ctx.strokeStyle=rgba('#ff4a2a',(1-k)*.9);ctx.lineWidth=3*(1-k)+.8;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();}
  const rnd2=seeded(f.seed||199);if(!window.LITE)for(let i=0;i<4;i++){const st=.2+i*.12,k=(a-st)/.4;if(k<=0||k>=1)continue;const x=f.x+(rnd2()-.5)*16,y=f.y-44-k*24;ctx.fillStyle=rgba('#e8e0e0',.45*(1-k));ctx.beginPath();ctx.arc(x,y,3+k*6,0,7);ctx.fill();}};
function rvFrenzy(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'rvAura',dur:1.6});fxF({...o,k:'rvBeat',dur:1.2});
  fxSnd(t0=>{[0,.3,.52,.68,.8].forEach((d,i)=>{tone({f:68,f2:45,dur:.1,vol:.45+i*.05,t:t0+d});tone({f:60,f2:42,dur:.1,vol:.3,t:t0+d+.09});});
    tone({type:'sawtooth',f:80,f2:160,slide:1,dur:1,vol:.06,a:.3,lp:800,t:t0});for(const dd of [0,4])tone({type:'sawtooth',f:100+dd,f2:75,dur:.5,vol:.07,lp:900,t:t0+.85});noise({ft:'bandpass',f:600,f2:1200,dur:.45,vol:.25,q:1.2,t:t0+.85});});return true;}

// ---------- Rampage ----------
FXK.rvStorm=(f,a)=>{const R=90,cy=f.y-12;ctx.lineCap='round';for(let i=0;i<4;i++){const st=i*.07,k=Math.min(1,Math.max(0,(a-st)/.12));if(!k)continue;const al=Math.max(0,1-(a-st)/.6),an=i*1.571+.4,ex=Math.cos(an)*R*.75,ey=Math.sin(an)*R*.3;
    const px=-Math.sin(an)*22,py=Math.cos(an)*10;for(const [w,c] of [[10,'#8a1a10'],[4,'#ff7a4a'],[1.4,'#fff0d0']]){ctx.strokeStyle=rgba(c,al);ctx.lineWidth=w;ctx.beginPath();
      ctx.moveTo(f.x+ex*.3-px,cy+ey*.3-py);ctx.quadraticCurveTo(f.x+ex*1.1,cy+ey*1.1,f.x+ex*.3+px*(2*k-1),cy+ey*.3+py*(2*k-1));ctx.stroke();}}
  const r=20+a*70,al=1-a;ctx.strokeStyle=rgba('#ff5a3a',.7*al);ctx.lineWidth=3;ctx.setLineDash([14,8]);ctx.lineDashOffset=-a*120;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();ctx.setLineDash([]);};
function rvRampage(){if(!P)return false;fxF({k:'rvStorm',x:P.x,y:P.y,o:P,dur:.7});if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.12);
  if(typeof mobs!=='undefined')for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<=95)fxF({k:'rvTears',x:m.x,y:m.y,h:fxSz(m),dur:.6,t0:now+.1});
  fxSnd(t0=>{for(let i=0;i<4;i++){noise({ft:'bandpass',f:400,f2:1600,dur:.1,vol:.6,q:1,t:t0+i*.07});tone({f:130,f2:50,dur:.1,vol:.35,t:t0+i*.07+.04});}rvRip(t0+.1,.8);
    for(const d of [0,5])tone({type:'sawtooth',f:110+d,f2:80,dur:.45,vol:.07,lp:900,t:t0+.3});noise({ft:'bandpass',f:500,f2:1100,dur:.4,vol:.22,q:1.2,t:t0+.3});});return true;}

fxOwnSound(['rendingblow','frenzy','rampage']);
if(SKILLS.rendingblow){const _r=SKILLS.rendingblow.run;SKILLS.rendingblow.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if((fx[i].k==='slash'||fx[i].k==='critburst')&&!fx[i].seed)fx.splice(i,1);return r;};}
if(SKILLS.rampage){const _r=SKILLS.rampage.run;SKILLS.rampage.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='ring'&&!fx[i].seed)fx.splice(i,1);return r;};}
