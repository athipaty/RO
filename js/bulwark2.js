"use strict";
/* ================= Bulwark's skills look heavier (v2.3.341, user request; the damage is unchanged) =================
   Each keeps its own effect (js/shieldfx.js, js/bulwarkfx.js) and gains weight around it:
   - Shield Charge: while charging the hero's feet tear up the ground, throwing stone chips, under a steel-blue aura;
     on impact the screen flashes, the ground caves into a cracked crater, rocks and dust are thrown forward, a great
     shield-shaped shockwave rolls on, and stars spin over a stunned foe.
   - Iron Body: steel shards fly in from all round and lock onto the hero under a silver dome of light with a hex
     pattern; the stomp cracks the ground in a ring and blows dust out; while it lasts, a steel sheen sweeps over the
     hero now and then and a faint steel ring shines at the feet.
   - War Cry: a red pulse at the edges of the screen, red-gold flames rise round the hero, the roar cracks the ground
     and blows a heavy shockwave out, and a red line flicks from each monster it turns back to the hero.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function bw2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function bw2Flash(col,al){if(typeof ts2Flash==='function')ts2Flash(col,al);}
function bw2Cracks(x,y,R,k,seed,col,w){const r=seeded(seed);ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.lineCap='round';
  for(let i=0;i<8;i++){const an=i/8*6.283+r()*.4;let px=x,py=y;ctx.beginPath();ctx.moveTo(px,py);const L=R*Math.min(1,k)*(.7+r()*.5);
    for(let s=1;s<=4;s++){px=x+Math.cos(an+(r()-.5)*.5)*L*s/4;py=y+Math.sin(an+(r()-.5)*.5)*L*s/4*.42;ctx.lineTo(px,py);}ctx.stroke();}}

// ---------------- Shield Charge ----------------
// while charging: the ground torn up at the feet, chips flying, a steel-blue aura
{const _df=drawFx;drawFx=function(){const r=_df.apply(this,arguments);try{if(P&&typeof scOn==='function'&&scOn()){const p=proj(P.x,P.y),tr=SCFX.trail,a=tr[tr.length-1],b=tr[Math.max(0,tr.length-4)];
    if(a&&b){const dx=a.x-b.x,dy=a.y-b.y,n=Math.hypot(dx,dy)||1,ux=dx/n,uy=dy/n;
      // the furrow behind
      ctx.strokeStyle='rgba(70,55,40,.45)';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(tr[0].x,tr[0].y);for(const q of tr)ctx.lineTo(q.x,q.y);ctx.stroke();
      // chips thrown up behind the feet
      const rr=seeded(Math.floor(now*30));for(let i=0;i<6;i++){const t=(now*5+i/6)%1,x=p.x-ux*(6+t*30)+(rr()-.5)*14,y=p.y-t*18+t*t*22;ctx.fillStyle=i%2?'#7a6a52':'#b8a888';ctx.fillRect(x-1.8,y-1.8,3.6,3.6);}
      // the aura
      const g=ctx.createRadialGradient(p.x,p.y-20,4,p.x,p.y-20,40);g.addColorStop(0,'rgba(170,200,255,.35)');g.addColorStop(1,'rgba(120,160,240,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p.x,p.y-20,34,40,0,0,7);ctx.fill();}}}catch(e){}return r;};}
FXK.bw2Crater=(f,a)=>{const al=a<.7?1:(1-a)/.3,r=seeded(f.seed||701);
  if(a<.15)bw2Flash('#eef4ff',.3*(1-a/.15));
  ctx.fillStyle=`rgba(40,32,24,${.55*al})`;ctx.beginPath();ctx.ellipse(f.x,f.y,34,14,0,0,7);ctx.fill();
  bw2Cracks(f.x,f.y,90,a*4,(f.seed||701)+1,`rgba(50,40,30,${.8*al})`,2.4);bw2Cracks(f.x,f.y,80,a*4,(f.seed||701)+1,`rgba(170,200,255,${.6*al*(1-a)})`,1);
  // rocks and dust thrown forward
  const ang=Math.atan2(f.uy||0,f.ux||1);for(let i=0;i<fxN(14);i++){const an=ang+(r()-.5)*2,sp=50+r()*90,t=Math.min(1,a/.8),x=f.x+Math.cos(an)*sp*t,y=f.y-6+Math.sin(an)*sp*t*.5-(70+r()*60)*t+120*t*t;if(y>f.y+8)continue;
    ctx.fillStyle=i%3?'#6a5a44':'#a8987a';ctx.fillRect(x-2.6,y-2.6,5.2,5.2);}
  for(let i=0;i<fxN(10);i++){const an=ang+(r()-.5)*2.6,d=14+a*90*(.5+r()*.5),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.45-a*14;ctx.fillStyle=`rgba(200,185,155,${.45*(1-a)})`;ctx.beginPath();ctx.arc(x,y,7+a*14,0,7);ctx.fill();}
  // a great shield-shaped shockwave rolling on
  if(a<.6&&typeof scShield==='function'){const q=a/.6;ctx.save();ctx.translate(f.x+(f.ux||1)*q*60,f.y-24);ctx.scale(1+q*2.4,1+q*2.4);scShield(30,38);ctx.lineWidth=3/(1+q*2.4);ctx.strokeStyle=`rgba(220,235,255,${1-q})`;ctx.stroke();ctx.restore();}};
FXK.bw2Stars=(f,a)=>{const h=f.h||14,al=a<.8?1:(1-a)/.2,cy=f.y-h*2-10;for(let i=0;i<4;i++){const an=now*5+i*1.571,x=f.x+Math.cos(an)*14,y=cy+Math.sin(an)*5;
  ctx.fillStyle=`rgba(255,230,120,${al})`;ctx.beginPath();for(let k=0;k<10;k++){const rr=k%2?2:5,b=k*.628-1.571;ctx.lineTo(x+Math.cos(b)*rr,y+Math.sin(b)*rr);}ctx.closePath();ctx.fill();}};
{const _imp=scImpact;scImpact=function(l,t){const r=_imp.apply(this,arguments);if(!t)return r;const p=proj(P.x,P.y),q=proj(t.x,t.y);let ux=q.x-p.x,uy=q.y-p.y;const n=Math.hypot(ux,uy)||1;
  fxF({k:'bw2Crater',x:t.x,y:t.y,ux:ux/n,uy:uy/n,dur:1.2,seed:(Math.random()*1e6)|0});fxF({k:'bw2Stars',x:t.x,y:t.y,h:fxSz(t),dur:1.6,t0:now+.1});bw2Shake(.32);
  fxSnd(t0=>{tone({f:55,f2:25,dur:.7,vol:.7,t:t0});noise({ft:'lowpass',f:1200,f2:120,dur:.8,vol:.55,t:t0});if(typeof anvilClang==='function')anvilClang(t0,180,.3,1.4);
    for(let i=0;i<6;i++)noise({ft:'bandpass',f:500+((i*3)%4)*250,dur:.06,vol:.18,q:2,t:t0+.15+i*.07});});return r;};}

// ---------------- Iron Body ----------------
{const _pl=FXK.buPlates;FXK.buPlates=(f,a)=>{const al=a<.1?a/.1:a>.75?(1-a)/.25:1,cy=f.y-26,r=seeded(f.seed||711);
  // steel shards flying in from all round
  if(a<.5){const k=a/.5;for(let i=0;i<fxN(14);i++){const an=r()*6.283,d=(1-k)*(90+r()*50),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.6,s=3+r()*3;
    ctx.save();ctx.translate(x,y);ctx.rotate(an+k*6);ctx.fillStyle=`rgba(200,210,225,${k})`;ctx.strokeStyle=`rgba(60,66,76,${k})`;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-s,-s*.5);ctx.lineTo(s,-s*.3);ctx.lineTo(s*.2,s);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
    ctx.strokeStyle=`rgba(220,230,245,${.5*k})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an)*14,y+Math.sin(an)*8);ctx.stroke();}}
  // a silver dome of light with a hex pattern
  const R=40;const g=ctx.createLinearGradient(0,cy-R*1.2,0,f.y);g.addColorStop(0,`rgba(230,238,250,${.28*al})`);g.addColorStop(1,`rgba(170,185,210,${.18*al})`);ctx.fillStyle=g;
  ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*1.4,0,Math.PI,0);ctx.ellipse(f.x,f.y,R,R*.42,0,0,Math.PI);ctx.fill();
  ctx.strokeStyle=`rgba(235,242,255,${.7*al})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*1.4,0,Math.PI,0);ctx.stroke();
  ctx.strokeStyle=`rgba(220,232,250,${.35*al})`;ctx.lineWidth=1;for(let row=0;row<4;row++)for(let c=-3;c<=3;c++){const hx=f.x+c*12+(row%2)*6,hy=f.y-10-row*13;if(Math.hypot((hx-f.x)/R,(f.y-hy)/(R*1.4))>.92)continue;
    ctx.beginPath();for(let k=0;k<6;k++){const b=k*1.047;ctx.lineTo(hx+Math.cos(b)*5.5,hy+Math.sin(b)*4.5);}ctx.closePath();ctx.stroke();}
  _pl(f,a);};}
{const _st=FXK.buStomp;FXK.buStomp=(f,a)=>{bw2Cracks(f.x,f.y,80,a*3,(f.seed||191)+3,`rgba(60,60,70,${.8*(1-a)})`,2.2);
  for(let i=0;i<fxN(12);i++){const an=i/12*6.283,d=20+a*80;ctx.fillStyle=`rgba(190,185,175,${.4*(1-a)})`;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-a*8,6+a*10,0,7);ctx.fill();}
  ctx.strokeStyle=`rgba(230,238,255,${1-a})`;ctx.lineWidth=6*(1-a)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,20+a*110,(20+a*110)*.42,0,0,7);ctx.stroke();
  if(a<.15)bw2Flash('#eef2ff',.2*(1-a/.15));_st(f,a);};}
{const _ib=buIronBody;buIronBody=function(){const r=_ib.apply(this,arguments);setTimeout(()=>bw2Shake(.22),620);
  fxSnd(t0=>{for(let i=0;i<8;i++)noise({ft:'bandpass',f:4000-i*200,dur:.04,vol:.1,q:4,t:t0+.05+i*.06});tone({f:48,f2:24,dur:.6,vol:.6,t:t0+.62});noise({ft:'lowpass',f:900,f2:100,dur:.6,vol:.4,t:t0+.62});});return r;};}
// while it lasts: a steel sheen now and then, a faint steel ring at the feet
{const _dp=drawPlayer;drawPlayer=function(p){const r=_dp.apply(this,arguments);try{if(p===P&&!P.dead&&P.buffs&&P.buffs.ironbody&&P.buffs.ironbody.until>now){
    ctx.strokeStyle=`rgba(210,222,240,${.35+.15*Math.sin(now*3)})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(P.x,P.y,20,8,0,0,7);ctx.stroke();
    const ph=(now%2.6)/2.6;if(ph<.25){const s=ph/.25,x=P.x-16+s*32;const g=ctx.createLinearGradient(x-6,0,x+6,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=g;ctx.fillRect(x-6,P.y-48,12,46);}}}catch(e){}return r;};}

// ---------------- War Cry ----------------
{const _ro=FXK.buRoar;FXK.buRoar=(f,a)=>{const al=a<.1?a/.1:a>.7?(1-a)/.3:1;
  // a red pulse at the edges of the screen
  if(a<.4){const q=a/.4;ctx.save();const d=typeof DPR!=='undefined'?DPR:1;ctx.setTransform(d,0,0,d,0,0);const W=typeof VW!=='undefined'?VW:innerWidth,H=typeof VH!=='undefined'?VH:innerHeight;
    const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'rgba(200,30,10,0)');g.addColorStop(1,`rgba(200,30,10,${.35*(1-q)})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.restore();}
  // red-gold flames rising round the hero
  for(let i=0;i<fxN(10);i++){const an=i/10*6.283,x=f.x+Math.cos(an)*18,y=f.y+Math.sin(an)*7,ph=(a*2.2+i*.13)%1,h=(26+((i*7)%10))*(1-ph*.4)*al;
    ctx.fillStyle=i%2?`rgba(255,90,40,${.7*al})`:`rgba(255,200,80,${.75*al})`;ctx.beginPath();ctx.moveTo(x-4,y);ctx.quadraticCurveTo(x-3,y-h*.6,x+Math.sin(now*9+i)*3,y-h);ctx.quadraticCurveTo(x+3,y-h*.6,x+4,y);ctx.fill();}
  // the roar cracks the ground and blows a heavy shockwave out
  bw2Cracks(f.x,f.y,110,a*3,(f.seed||193)+5,`rgba(60,30,20,${.75*al})`,2.4);
  for(const [d0,w] of [[0,9],[.12,5]]){const k=(a-d0)/.6;if(k<0||k>1)continue;ctx.strokeStyle=`rgba(255,${120+Math.round(80*k)},60,${1-k})`;ctx.lineWidth=w*(1-k)+1;ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*190,(20+k*190)*.42,0,0,7);ctx.stroke();}
  _ro(f,a);};}
FXK.bw2Aggro=(f,a)=>{if(!P)return;const q=fxAt(f,P.x,P.y),al=a<.2?a/.2:1-(a-.2)/.8,x0=f.x,y0=f.y-(f.h||14),x1=q.x,y1=q.y-26;
  ctx.strokeStyle=`rgba(255,60,40,${.8*al})`;ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.lineDashOffset=now*60;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.setLineDash([]);};
{const _wc=buWarCry;buWarCry=function(){const r=_wc.apply(this,arguments);if(!P)return r;bw2Shake(.3);
  if(typeof mobs!=='undefined')for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<=160)fxF({k:'bw2Aggro',x:m.x,y:m.y,h:fxSz(m),dur:.8,t0:now+.12});
  fxSnd(t0=>{tone({f:45,f2:28,dur:.8,vol:.6,t:t0+.1});noise({ft:'lowpass',f:700,f2:90,dur:.9,vol:.45,t:t0+.1});tone({f:70,f2:40,dur:.3,vol:.5,t:t0+.4});});return r;};}
