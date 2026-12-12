"use strict";
/* ================= Frost Nova's blink becomes an ice dash (v2.3.320, user request) =================
   After Frost Nova the Arcanist blinks away from the nearest monster (movement.js). That short hop now reads as a
   dash on ice:
   - where you stood, an ice shell of you is left behind for a moment, then it shatters into glittering shards
   - frost spreads along the path in a run of patches with tiny spikes, sparkling as it melts away
   - three pale blue afterimages trail behind you as you go
   - you land in a frost ring with ice spikes and a puff of cold mist, with a crisp crackle
   Original drawing and sound, made for Sigilheart. Lite mode draws fewer bits. */
const FD={j:null};
const FD_COL='#8fd0f0';
if(typeof mvJump==='function'){const _mj=mvJump;mvJump=function(x1,y1,o){const x0=P?P.x:0,y0=P?P.y:0,ok=_mj.apply(this,arguments);
  try{if(ok&&o&&o.kind==='blink'&&o.col===FD_COL)fdStart(x0,y0,x1,y1,o.dur||.18);}catch(e){}return ok;};}
function fdStart(x0,y0,x1,y1,dur){const seed=(Math.random()*1e6)|0;FD.j={x0,y0,x1,y1,t0:now,dur};
  fx.push({k:'fdShell',x:x0,y:y0,t0:now,dur:.75,seed});
  fx.push({k:'fdShatter',x:x0,y:y0,t0:now+.55,dur:.55,seed});
  const L=Math.hypot(x1-x0,y1-y0),n=Math.max(3,Math.min(14,Math.round(L/(window.LITE?22:12))));
  for(let i=0;i<=n;i++){const t=i/n;fx.push({k:'fdFrost',x:x0+(x1-x0)*t,y:y0+(y1-y0)*t,t0:now+t*dur,dur:1.5,seed:seed+i,s:.7+.3*Math.sin(i*1.7)});}
  fx.push({k:'fdLand',x:x1,y:y1,t0:now+dur,dur:.9,seed});
  if(typeof arSnd==='function')arSnd(t=>{for(let i=0;i<6;i++)noise({ft:'bandpass',f:5200+i*400,dur:.02,vol:.12,q:4,t:t+i*.02});
    tone({f:2637,f2:3520,dur:.12,vol:.04,t});
    const t2=t+dur;noise({ft:'highpass',f:3000,dur:.18,vol:.2,t:t2});for(let i=0;i<5;i++)tone({f:1760+i*330,dur:.25,vol:.03,t:t2+i*.025,send:true});
    const t3=t+.55;for(let i=0;i<7;i++)noise({ft:'bandpass',f:3500+i*500,dur:.03,vol:.14,q:3,t:t3+i*.03});});}
// the ice shell you leave behind
FXK.fdShell=(f,a)=>{if(typeof iceCrystal==='function'){const age=a*f.dur,left=(1-a)*f.dur;iceCrystal(f.x,f.y,14,f.seed%97,age,left);}
  const al=a<.15?a/.15:1-a;ctx.save();ctx.globalAlpha=al*.55;ctx.fillStyle='#e8f8ff';ctx.beginPath();ctx.ellipse(f.x,f.y-22,8,15,0,0,7);ctx.fill();
  ctx.globalAlpha=al*.9;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(f.x-4,f.y-34);ctx.lineTo(f.x-1,f.y-18);ctx.moveTo(f.x+3,f.y-30);ctx.lineTo(f.x+5,f.y-14);ctx.stroke();ctx.restore();};
// …and its shards flying apart
FXK.fdShatter=(f,a)=>{const r=seeded(f.seed),n=fxN(14);ctx.save();
  for(let i=0;i<n;i++){const an=r()*6.28,sp=24+r()*40,x=f.x+Math.cos(an)*sp*a,y=f.y-20+Math.sin(an)*sp*a*.6-30*a+70*a*a,sz=2.5+r()*3,rot=a*8+i;
    ctx.globalAlpha=1-a;ctx.fillStyle=i%3?'#bfe8ff':'#ffffff';ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();ctx.moveTo(0,-sz);ctx.lineTo(sz*.5,0);ctx.lineTo(0,sz);ctx.lineTo(-sz*.5,0);ctx.closePath();ctx.fill();ctx.restore();}
  if(a<.2){ctx.globalAlpha=(1-a/.2)*.8;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(f.x,f.y-22,10+a*60,0,7);ctx.fill();}ctx.restore();};
// frost along the path
FXK.fdFrost=(f,a)=>{const r=seeded(f.seed),grow=Math.min(1,a/.08),al=a<.6?1:(1-a)/.4,s=f.s||1;ctx.save();
  ctx.globalAlpha=al*.55;ctx.fillStyle='#dff4ff';ctx.beginPath();ctx.ellipse(f.x,f.y,11*s*grow,5*s*grow,0,0,7);ctx.fill();
  ctx.globalAlpha=al*.8;ctx.strokeStyle='#ffffff';ctx.lineWidth=.8;ctx.beginPath();for(let i=0;i<3;i++){const an=r()*6.28,d=(5+r()*6)*s*grow;ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.45);}ctx.stroke();
  // tiny spikes of ice
  ctx.fillStyle='#bfe8ff';ctx.strokeStyle='rgba(60,120,160,.6)';ctx.lineWidth=.6;
  for(let i=0;i<2;i++){const ox=(r()-.5)*14*s,h=(5+r()*6)*s*grow*(a<.7?1:(1-a)/.3);ctx.globalAlpha=al;ctx.beginPath();ctx.moveTo(f.x+ox-2,f.y);ctx.lineTo(f.x+ox+.5,f.y-h);ctx.lineTo(f.x+ox+2.5,f.y);ctx.closePath();ctx.fill();ctx.stroke();}
  // sparkles
  for(let i=0;i<2;i++){const tw=Math.sin(now*9+f.seed+i*2);if(tw<.3)continue;const sx=f.x+(r()-.5)*18,sy=f.y-2-r()*10-a*8;ctx.globalAlpha=al*tw;ctx.strokeStyle='#ffffff';ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(sx-2.5,sy);ctx.lineTo(sx+2.5,sy);ctx.moveTo(sx,sy-2.5);ctx.lineTo(sx,sy+2.5);ctx.stroke();}
  ctx.restore();};
// the landing
FXK.fdLand=(f,a)=>{const r=seeded(f.seed+7);ctx.save();const R=8+a*40;
  ctx.globalAlpha=(1-a)*.9;ctx.strokeStyle=FD_COL;ctx.lineWidth=3*(1-a)+.6;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.45,0,0,7);ctx.stroke();
  ctx.globalAlpha=(1-a)*.4;ctx.fillStyle='#e8f8ff';ctx.beginPath();ctx.ellipse(f.x,f.y,R*.8,R*.36,0,0,7);ctx.fill();
  // a ring of ice spikes bursting up and sinking back
  const n=fxN(8),up=a<.25?a/.25:1-(a-.25)/.75;ctx.fillStyle='#cfeeff';ctx.strokeStyle='rgba(60,120,160,.7)';ctx.lineWidth=.8;
  for(let i=0;i<n;i++){const an=i/n*6.28+r(),d=18+r()*6,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.45,h=(9+r()*8)*up;ctx.globalAlpha=Math.min(1,up*1.5);
    ctx.beginPath();ctx.moveTo(x-3,y);ctx.lineTo(x+Math.cos(an)*3,y-h);ctx.lineTo(x+3,y);ctx.closePath();ctx.fill();ctx.stroke();}
  // cold mist rolling out
  for(let i=0;i<fxN(6);i++){const an=r()*6.28,d=10+a*34,x=f.x+Math.cos(an)*d,y=f.y-4+Math.sin(an)*d*.4-a*6;ctx.globalAlpha=(1-a)*.35;ctx.fillStyle='#f0faff';ctx.beginPath();ctx.arc(x,y,6+a*8,0,7);ctx.fill();}
  ctx.restore();};
// afterimages behind you while you dash (and a moment after)
{const _dpFD=drawPlayer;let inGhost=false;drawPlayer=function(p,wid){const j=FD.j;
  if(p!==P||inGhost||!j||now-j.t0>j.dur+.3||typeof proj!=='function')return _dpFD.apply(this,arguments);
  const k=Math.min(1,(now-j.t0)/j.dur),fade=now-j.t0>j.dur?1-(now-j.t0-j.dur)/.3:1,me=proj(P.x,P.y);inGhost=true;
  try{for(let i=3;i>=1;i--){const t=Math.max(0,k-i*.22);const gx=j.x0+(j.x1-j.x0)*t,gy=j.y0+(j.y1-j.y0)*t;if(Math.hypot(gx-P.x,gy-P.y)<6)continue;
      const g=proj(gx,gy);ctx.save();ctx.translate((g.x-gx)-(me.x-P.x),(g.y-gy)-(me.y-P.y));ctx.globalAlpha=.3*fade*(1-i*.2);
      const gl=ctx.createRadialGradient(gx,gy-22,2,gx,gy-22,26);gl.addColorStop(0,'rgba(190,235,255,.9)');gl.addColorStop(1,'rgba(190,235,255,0)');
      (typeof _drawPlayerAnim==='function'?_drawPlayerAnim:_dpFD).call(this,{...P,x:gx,y:gy,moving:false,casting:null,ail:null,_rel:null,swingT:0,lungeT:0,hurtT:0},wid); /* the plain body only: the later wrappers carry game logic */
      ctx.globalAlpha=.35*fade*(1-i*.2);ctx.fillStyle=gl;ctx.beginPath();ctx.ellipse(gx,gy-22,16,24,0,0,7);ctx.fill(); /* a cold glow over it (canvas filters are too slow on phones) */ctx.restore();}}catch(e){}
  inGhost=false;return _dpFD.apply(this,arguments);};}
