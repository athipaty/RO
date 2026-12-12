"use strict";
/* ================= Coinbreaker skills look heavier (v2.3.347, user request; the damage is unchanged) =================
   Each keeps its own effect (js/coinbreakerfx.js) and gains weight around it (drawing helpers from js/forge2.js):
   - Coin Strike: as the coin drives in, a gold flash, a giant coin stamped into the ground, gold shards and sparkles
     burst out and a shock ring rolls on. Without the gold to pay it stays a dull grey thud.
   - Cart Crash: skid marks and dust behind the cart, then a crash: planks and crates fly, a spill of coins scatters,
     a big shockwave and a harder shake.
   - Jackpot: gold light glows behind the reels; a top roll bursts in a gold flash, rays of light, a fountain of coins
     and confetti; a good roll a smaller burst; a poor roll a grey puff of smoke.
   - Big Deal: the seal stamps with a gold shockwave and rays. While it lasts (40 s): coins circle the hero over a gold
     ring, with glints now and then.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function cb2Coin(x,y,r,spin,al,gold){const sx=Math.max(.15,Math.abs(Math.cos(spin)));ctx.fillStyle=rgba(gold===false?'#a0a6ae':'#ffd84a',al);ctx.strokeStyle=rgba(gold===false?'#5a6068':'#a07010',al);ctx.lineWidth=1.2;
  ctx.beginPath();ctx.ellipse(x,y,r*sx,r,0,0,7);ctx.fill();ctx.stroke();if(sx>.45){ctx.strokeStyle=rgba(gold===false?'#d0d4da':'#fff2b0',al);ctx.beginPath();ctx.ellipse(x,y,r*sx*.6,r*.6,0,0,7);ctx.stroke();}}
function cb2Twinkle(x,y,s,al){ctx.fillStyle=rgba('#fffbe0',al);ctx.beginPath();for(let k=0;k<8;k++){const r=k%2?s*.25:s,an=k*.785;ctx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);}ctx.closePath();ctx.fill();}
function cb2Rays(x,y,L,al,rot,col){for(let i=0;i<14;i++){const an=i/14*6.283+rot,w=.07,l=L*(i%2?.7:1);const g=ctx.createLinearGradient(x,y,x+Math.cos(an)*l,y+Math.sin(an)*l*.7);g.addColorStop(0,rgba('#fffbe0',.8*al));g.addColorStop(1,rgba(col||'#ffd84a',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an-w)*l,y+Math.sin(an-w)*l*.7);ctx.lineTo(x+Math.cos(an+w)*l,y+Math.sin(an+w)*l*.7);ctx.closePath();ctx.fill();}}
// coins thrown up and falling, spinning, from (x,y)
function cb2Shower(x,y,t,n,seed,up,spread,al,gold){const r=seeded(seed);for(let i=0;i<n;i++){const vx=(r()-.5)*spread,vy=-(up*(.6+r()*.5)),tt=t*(.85+r()*.3),px=x+vx*tt,py=y+vy*tt+300*tt*tt;if(py>y+20)continue;cb2Coin(px,py,4+r()*2,tt*14+i,al,gold);}}

// ---------------- Coin Strike ----------------
FXK.cb2Strike=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,g=f.gold!==false,al=a<.6?1:(1-a)/.4;
  if(g){fg2Glow(f.x,cy,60,.6*(1-a),'#ffd84a');cb2Rays(f.x,cy,90*Math.min(1,a*4),.8*(1-a),a,'#ffd84a');}
  // the giant coin stamped into the ground
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.42);ctx.globalAlpha=al;ctx.strokeStyle=g?'#e8b830':'#8a9098';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.stroke();
  ctx.fillStyle=g?'rgba(255,216,74,.25)':'rgba(140,140,150,.2)';ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.restore();
  const r=seeded(f.seed||1011);for(let i=0;i<fxN(g?14:6);i++){const an=r()*6.283,v=60+r()*70,px=f.x+Math.cos(an)*v*a,py=cy+Math.sin(an)*v*a*.7+50*a*a;ctx.fillStyle=rgba(g?(i%2?'#ffd84a':'#fff2b0'):'#a0a6ae',1-a);
    ctx.save();ctx.translate(px,py);ctx.rotate(an+a*8);ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-3,-3);ctx.lineTo(-2,3);ctx.closePath();ctx.fill();ctx.restore();}
  if(g)for(let i=0;i<5;i++){const an=i*1.257+.4,d=30+a*30;cb2Twinkle(f.x+Math.cos(an)*d,cy+Math.sin(an)*d*.6,6*(1-a),1-a);}
  fg2Ring(f.x,f.y,a/.6,g?120:70,g?'#ffd84a':'#9aa0a8',g?8:4);};
if(typeof cbCoinStrike==='function'){const _cs=cbCoinStrike;cbCoinStrike=function(t,paid){const r=_cs.apply(this,arguments);if(!t||!P)return r;
  fxF({k:'cb2Strike',x:t.x,y:t.y,h:fxSz(t),gold:!!paid,dur:.8,t0:now+.25});setTimeout(()=>{fg2Shake(paid?.2:.08);if(paid)fg2Stop(40);},250);return r;};}

// ---------------- Cart Crash ----------------
FXK.cb2Crash=(f,a)=>{const dir=f.dir||1,hit=.25,al=a<.7?1:(1-a)/.3;
  // skid marks and dust along the cart's path
  ctx.strokeStyle=rgba('#4a3420',.45*al);ctx.lineWidth=3;for(const o of [-8,8]){ctx.beginPath();ctx.moveTo(f.x-dir*130,f.y+6+o*.42);ctx.lineTo(f.x-dir*130+dir*260*Math.min(1,a/.6),f.y+6+o*.42);ctx.stroke();}
  const r=seeded(f.seed||1021);for(let i=0;i<8;i++){const t=(a*1.4+i/8)%1,x=f.x-dir*130+dir*260*Math.min(1,a/.6)-dir*t*60,y=f.y+4-t*14;ctx.fillStyle=rgba('#c8b088',.35*(1-t)*al);ctx.beginPath();ctx.arc(x,y,6+t*12,0,7);ctx.fill();}
  if(a<hit)return;const k=(a-hit)/(1-hit);
  if(k<.08)fg2Glow(f.x,f.y-10,90,.5*(1-k/.08),'#fff0c0');
  // planks and crates flying
  for(let i=0;i<fxN(9);i++){const an=-Math.PI/2+(r()-.5)*2.4,v=110+r()*90,t=k,px=f.x+Math.cos(an)*v*t*.8,py=f.y-10+Math.sin(an)*v*t+260*t*t;if(t>.8)continue;
    ctx.save();ctx.translate(px,py);ctx.rotate(t*9*(i%2?1:-1)+i);ctx.fillStyle=rgba(i%3?'#a87a48':'#7a5430',al);ctx.strokeStyle=rgba('#3a2410',al);ctx.lineWidth=1;
    if(i%3)ctx.fillRect(-9,-2.5,18,5);else{ctx.fillRect(-6,-6,12,12);ctx.strokeRect(-6,-6,12,12);ctx.beginPath();ctx.moveTo(-6,-6);ctx.lineTo(6,6);ctx.stroke();}ctx.restore();}
  cb2Shower(f.x,f.y-10,k,fxN(16),(f.seed||1021)+1,230,260,al);
  fg2Ring(f.x,f.y,k/.5,190,'#ffd84a',9);fg2Ring(f.x,f.y,(k-.1)/.6,220,'#a8906a',7);};
if(typeof cbCartCrash==='function'){const _cc=cbCartCrash;cbCartCrash=function(){const r=_cc.apply(this,arguments);if(!P)return r;const t=P.target&&!P.target.dead?P.target:null,dir=t?(t.x>=P.x?1:-1):(P.face<0?-1:1);
  fxF({k:'cb2Crash',x:P.x,y:P.y,dir,dur:1.2});setTimeout(()=>{fg2Shake(.35);fg2Stop(50);},250);
  fxSnd(t0=>{tone({f:45,f2:22,dur:.5,vol:.5,t:t0+.25});for(let i=0;i<5;i++)noise({ft:'bandpass',f:600+i*200,dur:.07,vol:.25,q:2,t:t0+.3+i*.05});});return r;};}

// ---------------- Jackpot ----------------
FXK.cb2Pot=(f,a)=>{const h=f.h||14,cy=f.y-h*2-34,reveal=.55,q=f.q||'poor',al=a<.1?a/.1:a>.85?(1-a)/.15:1;
  fg2Glow(f.x,cy,60,(q==='poor'?.2:.4)*al,q==='poor'?'#c8c0b0':'#ffd84a');
  if(a<reveal)return;const k=(a-reveal)/(1-reveal);
  if(q==='poor'){for(let i=0;i<6;i++){const an=i*1.05,d=10+k*24;ctx.fillStyle=rgba('#9a948a',.45*(1-k));ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y-h*.6+Math.sin(an)*d*.5-k*14,8+k*8,0,7);ctx.fill();}return;}
  const top=q==='top',sc=top?1:.6;
  if(top&&k<.08&&typeof fg2Flash==='function')fg2Flash('#ffe080',.35*(1-k/.08));
  cb2Rays(f.x,f.y-h*.6,160*sc*Math.min(1,k*4),(1-k)*.9,k*.8,'#ffd84a');fg2Glow(f.x,f.y-h*.6,90*sc,.5*(1-k),'#ffd84a');
  cb2Shower(f.x,f.y-h*.6,k,fxN(top?26:12),f.seed||1031,top?330:240,top?300:200,1);
  if(top){const r=seeded((f.seed||1031)+1),cols=['#ff5a7a','#5ac8ff','#ffd84a','#7ae07a','#c87aff'];for(let i=0;i<fxN(24);i++){const vx=(r()-.5)*260,vy=-(200+r()*140),t=k,px=f.x+vx*t,py=f.y-h+vy*t+260*t*t;
    ctx.save();ctx.translate(px,py);ctx.rotate(t*10+i);ctx.fillStyle=rgba(cols[i%5],1-k);ctx.fillRect(-3,-1.5,6,3);ctx.restore();}}
  fg2Ring(f.x,f.y,k/.6,top?200:120,'#ffd84a',top?10:6);};
if(typeof cbJackpot==='function'){const _jp=cbJackpot;cbJackpot=function(t,q){const r=_jp.apply(this,arguments);if(!t)return r;const qq=q>.85?'top':q>.5?'good':'poor';
  fxF({k:'cb2Pot',x:t.x,y:t.y,h:fxSz(t),q:qq,dur:1.6,t0:now+.15});if(qq!=='poor')setTimeout(()=>fg2Shake(qq==='top'?.35:.15),700);return r;};}

// ---------------- Big Deal ----------------
FXK.cb2Deal=(f,a)=>{const stamp=.45,cy=f.y-62;if(a<stamp)return;const k=(a-stamp)/(1-stamp),al=1-k;
  cb2Rays(f.x,cy,120*Math.min(1,k*4),.85*al,k,'#ffd84a');fg2Glow(f.x,cy,50,.6*al,'#ffd84a');
  ctx.strokeStyle=rgba('#ffd84a',al);ctx.lineWidth=5*al+1;ctx.beginPath();ctx.ellipse(f.x,cy,10+k*70,(10+k*70)*.7,0,0,7);ctx.stroke();
  for(let i=0;i<10;i++){const an=i/10*6.283+k*3,d=20+k*60;cb2Coin(f.x+Math.cos(an)*d,cy+Math.sin(an)*d*.6,5,k*10+i,al);}
  fg2Ring(f.x,f.y,k/.6,150,'#ffd84a',8);};
if(typeof cbBigDeal==='function'){const _bd=cbBigDeal;cbBigDeal=function(){const r=_bd.apply(this,arguments);if(!P)return r;fxF({k:'cb2Deal',x:P.x,y:P.y,o:P,dur:1.5});setTimeout(()=>fg2Shake(.2),680);return r;};}
// while Big Deal lasts: coins circle the hero over a gold ring, with glints now and then
{const _dp=drawPlayer;drawPlayer=function(p){const on=p===P&&P&&!P.dead&&P.buffs&&P.buffs.bigdeal&&P.buffs.bigdeal.until>now,al=on?Math.min(1,(P.buffs.bigdeal.until-now)/1.5):0;
  const coins=front=>{for(let i=0;i<5;i++){const an=now*1.4+i*1.257,s=Math.sin(an);if((s>0)!==front)continue;cb2Coin(P.x+Math.cos(an)*26,P.y-20+s*9,4.6,now*6+i,al*(front?1:.75));}};
  if(on)try{fg2Glow(P.x,P.y-22,32,.25*al,'#ffd84a');coins(false);}catch(e){}
  const r=_dp.apply(this,arguments);
  if(on)try{ctx.strokeStyle=rgba('#ffd84a',(.55+.25*Math.sin(now*3))*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(P.x,P.y,24,10,0,0,7);ctx.stroke();coins(true);
    const ph=(now%1.8)/1.8;if(ph<.25)cb2Twinkle(P.x+Math.sin(Math.floor(now/1.8)*2.7)*12,P.y-30+Math.cos(Math.floor(now/1.8)*1.9)*10,7*Math.sin(ph/.25*Math.PI),al);}catch(e){}
  return r;};}
