"use strict";
/* ================= Runesmith (Forgehand's second job): its own skills get their own look and sound (v2.3.235) =================
   (Rune Cleave and Hammer Quake have theirs in js/runeguardfx.js. Elemental Avatar is shared with the Runelord.)
   - Ember Wave: each of its three pulses sends a ring of glowing coals rolling out over the ground, leaving burning
     tracks and glowing cracks; aimed by a drag, the coals roll forward in the fan instead.
   - Elemental Avatar: three orbs of fire, frost and wind circle the hero behind a turning sigil, then plunge into
     the hero in a flash, and wisps of all three rise.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Ember Wave ----------
// coals rolling out from (ox,oy) over the angles a0..a0+span, out to len (world units)
FXK.rsRoll=(f,a)=>{if(f.ox==null){f.ox=f.x;f.oy=f.y;}if(f.a0==null)f.a0=0;if(f.span==null)f.span=6.3;const n=fxN(f.n||14),len=f.len||100,rnd2=seeded(f.seed||317),al=a>.7?(1-a)/.3:1,k=Math.min(1,a/.75),e=1-(1-k)*(1-k);ctx.lineCap='round';
  for(let i=0;i<n;i++){const an=f.a0+f.span*(f.span>=6.2?i/n:(i+.5)/n)+(rnd2()-.5)*.1,d=len*e*(.85+rnd2()*.15),ux=Math.cos(an),uy=Math.sin(an);
    const p0=fxAt(f,f.ox+ux*len*.08,f.oy+uy*len*.08),p=fxAt(f,f.ox+ux*d,f.oy+uy*d);
    const g=ctx.createLinearGradient(p0.x,p0.y,p.x,p.y);g.addColorStop(0,rgba('#3a1a0a',0));g.addColorStop(1,rgba('#ff6a1a',.5*al));ctx.strokeStyle=g;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(p0.x,p0.y);ctx.lineTo(p.x,p.y);ctx.stroke();
    const hop=Math.abs(Math.sin(a*22+i))*4;if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=8;}ctx.fillStyle=rgba(i%3?'#ff9a3a':'#ffd060',al);ctx.beginPath();ctx.arc(p.x,p.y-5-hop,6,0,7);ctx.fill();
    ctx.fillStyle=rgba('#fff0c0',al);ctx.beginPath();ctx.arc(p.x-1.5,p.y-6.5-hop,2.4,0,7);ctx.fill();ctx.shadowBlur=0;}
  if(a<.3&&f.span>=6.2){const q=a/.3,o=fxAt(f,f.ox,f.oy);ctx.fillStyle=rgba('#ffd080',.7*(1-q));ctx.beginPath();ctx.ellipse(o.x,o.y,10+q*40,(10+q*40)*.45,0,0,7);ctx.fill();}};
FXK.rsCracks=(f,a)=>{if(f.ox==null){f.ox=f.x;f.oy=f.y;}if(f.a0==null)f.a0=0;if(f.span==null)f.span=6.3;const rnd2=seeded(f.seed||331),al=a<.15?a/.15:a>.6?(1-a)/.4:1,R=f.r||90,o=fxAt(f,f.ox,f.oy);ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<fxN(7);i++){let an=(f.span>=6.2?i/7*6.283:f.a0+f.span*(i+.5)/7),x=f.ox,y=f.oy;const pts=[o];for(let j=0;j<4;j++){an+=(rnd2()-.5)*.6;const d=R*(.18+rnd2()*.1);x+=Math.cos(an)*d;y+=Math.sin(an)*d;pts.push(fxAt(f,x,y));}
    for(const [w,c] of [[4,'#2a1008'],[1.6,'#ffb050']]){ctx.strokeStyle=rgba(c,al*(c==='#ffb050'?.9:.6));ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();}}};
const rsPulseSnd=(t,k)=>{noise({ft:'lowpass',f:700,f2:200,dur:.3,vol:.45,t});tone({f:85-k*8,f2:40,dur:.25,vol:.4,t});for(let i=0;i<5;i++)noise({ft:'highpass',f:2500+Math.random()*2000,dur:.025,vol:.15,t:t+.05+i*.04+Math.random()*.02});
  noise({ft:'bandpass',f:900,f2:400,dur:.35,vol:.15,q:1,t:t+.05});};
function rsEmberWave(x,y){if(x==null)return false;const o={x,y,ox:x,oy:y};fxF({...o,k:'rsCracks',r:100,span:6.3,dur:1.6});
  for(let k=0;k<3;k++)fxF({...o,k:'rsRoll',a0:k*.3,span:6.3,len:100,n:14,dur:.6,t0:now+k*.45,seed:330+k});
  fxSnd(t0=>{for(let k=0;k<3;k++)rsPulseSnd(t0+k*.45,k);});return true;}
function rsEmberCone(ox,oy,ux,uy){const a0=Math.atan2(uy,ux)-.95,o={x:ox,y:oy,ox,oy};fxF({...o,k:'rsCracks',r:150,a0,span:1.9,dur:1.6});
  for(let k=0;k<3;k++)fxF({...o,k:'rsRoll',a0,span:1.9,len:200,n:12,dur:.6,t0:now+k*.45,seed:340+k});fxSnd(t0=>{for(let k=0;k<3;k++)rsPulseSnd(t0+k*.45,k);});}
// the old rings each pulse leaves (js/forgehand2.js, js/aimshot.js): the coals show the waves now
const rsNoRings=(ms)=>{for(let k=0;k<3;k++)setTimeout(()=>{for(let i=fx.length-1;i>=0;i--){const f=fx[i];if(f.k==='ring'&&!f.seed&&f.col==='#ff7a2a')fx.splice(i,1);}},k*450+ms);};
if(SKILLS.emberwave){const _r=SKILLS.emberwave.run;SKILLS.emberwave.run=function(){const r=_r.apply(this,arguments);rsNoRings(5);return r;};}
// aimed by a drag (js/aimshot.js): remember the direction, and roll the coals in the fan when the cast lands
const RS_CONE={dir:null};
if(typeof coneCast==='function'&&typeof beginCast==='function'){const _c=coneCast;coneCast=function(id,w){
    if(id==='emberwave'&&P&&w){const dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy)||1;RS_CONE.dir={ux:dx/d,uy:dy/d};}try{return _c.apply(this,arguments);}finally{RS_CONE.dir=null;}};
  const _b=beginCast;beginCast=function(id,l,cost,fn){const dir=RS_CONE.dir;if(id==='emberwave'&&dir&&typeof fn==='function'){const fn0=fn;
    fn=function(){const r=fn0.apply(this,arguments);if(P){rsEmberCone(P.x,P.y,dir.ux,dir.uy);rsNoRings(5);}return r;};}return _b.call(this,id,l,cost,fn);};}

// ---------- Elemental Avatar ----------
const RS_EL=[['#ff7a2a','#ffd060'],['#8fd0f0','#ffffff'],['#9be3a0','#e8ffe8']];
FXK.rsSigil=(f,a)=>{const al=a<.2?a/.2:a>.7?(1-a)/.3:1,cy=f.y-24,R=34,rot=a*2;ctx.save();ctx.translate(f.x,cy);ctx.scale(1,.9);ctx.rotate(rot);if(!window.LITE){ctx.shadowColor='#ffd27a';ctx.shadowBlur=10;}
  ctx.strokeStyle=rgba('#ffe0a0',.75*al);ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();ctx.beginPath();for(let i=0;i<3;i++){const an=-1.57+i*2.094;ctx.lineTo(Math.cos(an)*R,Math.sin(an)*R);}ctx.closePath();ctx.stroke();
  for(let i=0;i<3;i++){const an=-1.57+i*2.094,x=Math.cos(an)*R,y=Math.sin(an)*R;ctx.fillStyle=rgba(RS_EL[i][0],.9*al);ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();}ctx.restore();ctx.shadowBlur=0;};
FXK.rsOrbs=(f,a)=>{const plunge=a<.55?0:Math.min(1,(a-.55)/.2),cy=f.y-24;ctx.lineCap='round';
  for(let i=0;i<3;i++){const an=a*9+i*2.094,r=40*(1-plunge),x=f.x+Math.cos(an)*r,y=cy+Math.sin(an)*r*.5-(1-plunge)*6,[c1,c2]=RS_EL[i];
    for(let j=1;j<=5;j++){const b=an-j*.16,tx=f.x+Math.cos(b)*r,ty=cy+Math.sin(b)*r*.5-(1-plunge)*6;ctx.fillStyle=rgba(c1,.5-j*.09);ctx.beginPath();ctx.arc(tx,ty,5-j*.7,0,7);ctx.fill();}
    if(plunge<1){if(!window.LITE){ctx.shadowColor=c1;ctx.shadowBlur=12;}const g=ctx.createRadialGradient(x,y,1,x,y,8);g.addColorStop(0,'#ffffff');g.addColorStop(.5,c2);g.addColorStop(1,rgba(c1,.2));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill();ctx.shadowBlur=0;}}
  if(plunge>=1){const k=(a-.75)/.25;ctx.fillStyle=rgba('#fff6e0',.85*(1-k));ctx.beginPath();ctx.ellipse(f.x,cy,16+k*44,22+k*44,0,0,7);ctx.fill();
    for(let i=0;i<fxN(9);i++){const c=RS_EL[i%3][0],x=f.x+(i-4)*6+Math.sin(k*8+i)*4,y=f.y-10-k*60-(i%3)*8;ctx.fillStyle=rgba(c,.85*(1-k));ctx.beginPath();ctx.arc(x,y,3.2,0,7);ctx.fill();}}};
function rsAvatar(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'rsSigil',dur:1.6});fxF({...o,k:'rsOrbs',dur:1.6});
  fxSnd(t0=>{noise({ft:'lowpass',f:800,f2:300,dur:.4,vol:.35,t:t0});tone({type:'triangle',f:1976,dur:.4,vol:.07,t:t0+.25,send:true});tone({type:'triangle',f:2637,dur:.4,vol:.05,t:t0+.28});
    noise({ft:'bandpass',f:900,f2:2400,dur:.4,vol:.3,q:2,t:t0+.5});const h=t0+.9;tone({f:70,f2:40,dur:.5,vol:.5,t:h});noise({ft:'lowpass',f:2000,f2:300,dur:.5,vol:.35,t:h});
    [392,494,587,784].forEach((f,i)=>tone({f,dur:1,vol:.08,t:h+.05+i*.03,send:true}));});return true;}

fxOwnSound(['emberwave','elementalavatar']);
// Elemental Avatar took over Tempered Edge (js/skilltrim.js), which brought along Tempered Edge's old rune and spikes
if(SKILLS.elementalavatar){const _r=SKILLS.elementalavatar.run;SKILLS.elementalavatar.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--){const f=fx[i];if((f.k==='rune'&&f.col==='#ffd08a')||(f.k==='spikes'&&f.col==='#ff8a3a'))fx.splice(i,1);}return r;};}
