"use strict";
/* ================= Goldlord skills look heavier (v2.3.348, user request; the damage is unchanged) =================
   Each keeps its own effect (js/forgemasterfx.js) and gains weight around it (helpers from js/forge2.js and
   js/coinbreaker2.js):
   - Gold Rain: a royal vortex of purple and gold opens over the spot and gold bars tumble down with the coins; when
     they land a gold flash, a heavy thud, the ground splits in gold cracks, shockwaves roll out and a glittering
     hoard is left to fade. Without the gold to pay it stays a dull grey drizzle.
   - Royal Haul: a pillar of gold light falls on the hero, a great crown comes down and bursts into coins and rays.
     While it lasts (40 s): a purple and gold royal ring with gems turns at the feet, gold dust rises and a small
     crown floats over the head.
   - Fortune's Blade: a huge gold blade of light sweeps through the target with a purple edge, a gold star cross
     flashes, coins burst out and a shock ring rolls, with a hit-stop and a jolt.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function gl2Bar(x,y,s,rot,al,gold){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);const c1=gold===false?'#a0a6ae':'#ffd84a',c2=gold===false?'#6a7078':'#b07a10',c3=gold===false?'#e0e4ea':'#fff2b0';
  ctx.fillStyle=rgba(c2,al);ctx.beginPath();ctx.moveTo(-9,4);ctx.lineTo(9,4);ctx.lineTo(7,-3);ctx.lineTo(-7,-3);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba(c1,al);ctx.beginPath();ctx.moveTo(-7,-3);ctx.lineTo(7,-3);ctx.lineTo(5,-6);ctx.lineTo(-5,-6);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba(c3,al*.9);ctx.fillRect(-5,-5.5,6,1.2);ctx.restore();}
// (v2.3.566, owner request) Royal Haul shows no crown over the hero any more (on the cast or while it lasts); true brings it back
let GL2_CROWN=false;
function gl2Crown(x,y,s,al,glow){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(glow)fg2Glow(0,-2,22,.45*al,'#ffd84a');
  ctx.fillStyle=rgba('#ffd84a',al);ctx.strokeStyle=rgba('#8a5a08',al);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-12,6);ctx.lineTo(-13,-6);ctx.lineTo(-6,0);ctx.lineTo(0,-10);ctx.lineTo(6,0);ctx.lineTo(13,-6);ctx.lineTo(12,6);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=rgba('#b07a10',al);ctx.fillRect(-12,3,24,3);
  [[-13,-6,'#ff4a6a'],[0,-10,'#c040ff'],[13,-6,'#4ac8ff']].forEach(([gx,gy,c])=>{ctx.fillStyle=rgba(c,al);ctx.beginPath();ctx.arc(gx,gy,2,0,7);ctx.fill();});
  ctx.fillStyle=rgba('#c040ff',al);ctx.beginPath();ctx.arc(0,1,2.2,0,7);ctx.fill();ctx.restore();}

// ---------------- Gold Rain ----------------
FXK.gl2Rain=(f,a)=>{const R=f.r||150,T=f.dur||1.8,land=.32/T,g=f.gold!==false,al=a<.8?1:(1-a)/.2,vy=f.y-210;
  // the royal vortex over the spot
  const vo=a<land?Math.min(1,a/(land*.6)):Math.max(0,1-(a-land)/.25);
  if(vo>0){fg2Glow(f.x,vy,90,.45*vo,g?'#c040ff':'#7a7a88');fg2Glow(f.x,vy,55,.55*vo,g?'#ffd84a':'#c8ccd2');
    for(let i=0;i<3;i++){ctx.strokeStyle=rgba(i%2?(g?'#c070ff':'#9aa0a8'):(g?'#ffd84a':'#d0d4da'),.8*vo);ctx.lineWidth=3-i*.6;ctx.beginPath();
      ctx.ellipse(f.x,vy,(30+i*22)*vo,(30+i*22)*.32*vo,0,now*(3-i)+i,now*(3-i)+i+4.2);ctx.stroke();}}
  // gold bars tumbling down
  const r=seeded(f.seed||1101);for(let i=0;i<fxN(g?10:4);i++){const ox=(r()-.5)*R*1.5,oy=(r()-.5)*R*.6,st=r()*land*.5,q=(a-st)/(land*1.1-st);if(q<0)continue;
    if(q<1){gl2Bar(f.x+ox*q,vy+(f.y+oy-vy)*q*q,1.3,q*8+i,1,g);continue;}const b=(a-land*1.1)/.5;if(b<1)gl2Bar(f.x+ox,f.y+oy,1.3,i*.7,al*(1-b*.3),g);}
  if(a<land)return;const k=(a-land)/(1-land);
  if(g&&k<.06)fg2Flash('#ffe080',.3*(1-k/.06));
  fg2Glow(f.x,f.y,R*1.1,(g?.4:.2)*(1-k),g?'#ffd84a':'#b0b4ba');
  fg2Cracks(f.x,f.y,R,k*3,(f.seed||1101)+3,(1-k)*al,g?'#ffe68a':'#c8ccd2');
  fg2Ring(f.x,f.y,k/.4,R*1.4,g?'#fff2b0':'#c8ccd2',10);if(g)fg2Ring(f.x,f.y,(k-.1)/.5,R*1.7,'#c070ff',7);
  for(let i=0;i<8;i++){const an=i*.785,d=R*(.4+k*.7);ctx.fillStyle=rgba(g?'#e8d0a0':'#b8b0a4',.35*(1-k));ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-k*10,10+k*16,0,7);ctx.fill();}
  // the glittering hoard left behind
  if(g){const r2=seeded((f.seed||1101)+7);for(let i=0;i<fxN(16);i++){const an=r2()*6.283,d=r2()*R*.8,px=f.x+Math.cos(an)*d,py=f.y+Math.sin(an)*d*.42;cb2Coin(px,py,4,i*.9,al);
    const tw=(now*1.3+i*.37)%1;if(tw<.2)cb2Twinkle(px+2,py-3,5*Math.sin(tw/.2*Math.PI),al);}}};
if(typeof glGoldRain==='function'){const _gr=glGoldRain;glGoldRain=function(x,y,paid){const r=_gr.apply(this,arguments);if(x==null||!P)return r;const g=paid!==false;
  fxF({k:'gl2Rain',x,y,r:150,gold:g,dur:1.8});setTimeout(()=>{fg2Shake(g?.35:.12);if(g)fg2Stop(50);},320);
  fxSnd(t0=>{tone({f:g?50:80,f2:24,dur:.5,vol:g?.55:.3,t:t0+.32});if(g)for(let i=0;i<4;i++)tone({type:'square',f:1400+i*230,dur:.05,vol:.05,lp:4000,t:t0+.34+i*.06});});return r;};}

// ---------------- Royal Haul ----------------
FXK.gl2Haul=(f,a)=>{const cy=f.y-70,drop=.3,al=a<.75?1:(1-a)/.25;
  // the pillar of gold light
  // (v2.3.566, owner request) a smaller, softer pillar: narrower, shorter and dimmer than before (26 wide, 260 tall)
  const pw=11*(a<drop?a/drop:1)*(1-Math.max(0,(a-.5)/.5));if(pw>0){const gr=ctx.createLinearGradient(f.x,f.y-140,f.x,f.y);gr.addColorStop(0,rgba('#ffd84a',0));gr.addColorStop(.6,rgba('#fff2b0',.25));gr.addColorStop(1,rgba('#fff6d0',.38));
    ctx.fillStyle=gr;ctx.fillRect(f.x-pw,f.y-140,pw*2,140);}
  // the great crown comes down
  if(a<drop){if(GL2_CROWN)gl2Crown(f.x,cy-140*(1-a/drop)**2,2.2,1,true);return;}
  const k=(a-drop)/(1-drop);if(k<.07)fg2Flash('#ffe8a0',.1*(1-k/.07));
  cb2Rays(f.x,cy,75*Math.min(1,k*4),.45*(1-k),k,'#ffd84a');fg2Glow(f.x,cy,38,.3*(1-k),'#ffd84a');
  if(GL2_CROWN)gl2Crown(f.x,cy-k*20,2.2*(1+k*.4),Math.max(0,1-k*1.6),true);
  cb2Shower(f.x,cy,k,fxN(22),f.seed||1111,300,280,al);
  fg2Ring(f.x,f.y,k/.5,170,'#ffd84a',9);fg2Ring(f.x,f.y,(k-.12)/.55,200,'#c070ff',7);};
if(typeof glRoyalHaul==='function'){const _rh=glRoyalHaul;glRoyalHaul=function(){const r=_rh.apply(this,arguments);if(!P)return r;fxF({k:'gl2Haul',x:P.x,y:P.y,o:P,dur:1.7});
  setTimeout(()=>{fg2Shake(.25);fg2Stop(40);},510);fxSnd(t0=>{tone({f:60,f2:30,dur:.45,vol:.45,t:t0+.5});});return r;};}
// while Royal Haul lasts: a royal ring with gems turns at the feet, gold dust rises and a small crown floats overhead
{const _dp=drawPlayer;drawPlayer=function(p){const B=p===P&&P&&!P.dead&&P.buffs&&P.buffs.royalhaul,on=B&&B.until>now,al=on?Math.min(1,(B.until-now)/1.5):0;
  if(on)try{fg2Glow(P.x,P.y,40,.3*al,'#c040ff');ctx.fillStyle=rgba('#4a1a5a',.45*al);ctx.beginPath();ctx.ellipse(P.x,P.y,30,12,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#ffd84a',.85*al);ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(P.x,P.y,30,12,0,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.strokeStyle=rgba('#fff2b0',.6*al);ctx.beginPath();ctx.ellipse(P.x,P.y,23,9,0,0,7);ctx.stroke();
    const gems=['#ff4a6a','#c040ff','#4ac8ff','#7ae07a','#ffd84a','#c040ff'];for(let i=0;i<6;i++){const an=now*.9+i*1.047,gx=P.x+Math.cos(an)*30,gy=P.y+Math.sin(an)*12;
      ctx.fillStyle=rgba(gems[i],al);ctx.beginPath();ctx.moveTo(gx,gy-3.5);ctx.lineTo(gx+2.5,gy);ctx.lineTo(gx,gy+3.5);ctx.lineTo(gx-2.5,gy);ctx.closePath();ctx.fill();}}catch(e){}
  const r=_dp.apply(this,arguments);
  if(on)try{for(let i=0;i<7;i++){const t=(now*.6+i/7)%1,x=P.x+Math.sin(i*2.3+now)*20,y=P.y-4-t*60;ctx.fillStyle=rgba(i%2?'#ffd84a':'#fff2b0',.85*(1-t)*al);ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.fill();}
    if(GL2_CROWN)gl2Crown(P.x,P.y-72+Math.sin(now*2.4)*3,.8,.95*al,true);}catch(e){}
  return r;};}

// ---------------- Fortune's Blade ----------------
FXK.gl2Blade=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,R=104,sw=Math.min(1,a/.2),al=a<.3?1:Math.max(0,(1-a)/.7)**1.5,a0=-2.6,a1=a0+3*sw;
  ctx.save();ctx.translate(f.x,cy);ctx.scale(1,.55);
  for(let i=0;i<6;i++){const b0=a0+(a1-a0)*i/6,b1=a0+(a1-a0)*(i+1)/6,w=(i+1)/6;// brighter toward the leading edge
    ctx.fillStyle=rgba('#c040ff',.45*al*w);ctx.beginPath();ctx.arc(0,0,R+7,b0,b1+.02);ctx.arc(-8,-6,R*.8,b1+.02,b0,true);ctx.closePath();ctx.fill();
    ctx.fillStyle=rgba(i>3?'#fff6c8':'#ffd84a',.95*al*w);ctx.beginPath();ctx.arc(0,0,R,b0,b1+.02);ctx.arc(-8,-6,R*.84,b1+.02,b0,true);ctx.closePath();ctx.fill();}
  ctx.strokeStyle=rgba('#ffffff',al);ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,R,a1-.9*sw,a1);ctx.stroke();ctx.restore();
  fg2Glow(f.x+Math.cos(a1)*R,cy+Math.sin(a1)*R*.55,30,.6*al,'#fff2b0');
  if(a<.2)return;const k=(a-.2)/.8;if(k<.08)fg2Flash('#fff0a0',.25*(1-k/.08));
  fg2Glow(f.x,cy,80,.55*(1-k),'#ffd84a');
  // the gold star cross
  ctx.save();ctx.translate(f.x,cy);ctx.rotate(.785);for(const s of [1,.5]){const L=(70+k*50)*s*(1-k*.6),w=5*s*(1-k);ctx.fillStyle=rgba(s<1?'#ffffff':'#ffd84a',(1-k));
    ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(0,-w);ctx.lineTo(L,0);ctx.lineTo(0,w);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(0,-L);ctx.lineTo(w,0);ctx.lineTo(0,L);ctx.lineTo(-w,0);ctx.closePath();ctx.fill();}ctx.restore();
  cb2Shower(f.x,cy,k,fxN(16),f.seed||1121,260,280,al);
  fg2Ring(f.x,f.y,k/.5,140,'#ffd84a',9);fg2Ring(f.x,f.y,(k-.1)/.55,160,'#c070ff',6);};
if(typeof glFortuneBlade==='function'){const _fb=glFortuneBlade;glFortuneBlade=function(t){const r=_fb.apply(this,arguments);if(!t)return r;
  fxF({k:'gl2Blade',x:t.x,y:t.y,h:fxSz(t),dur:1});setTimeout(()=>{fg2Shake(.22);fg2Stop(45);},120);
  fxSnd(t0=>{tone({f:70,f2:32,dur:.3,vol:.45,t:t0+.12});});return r;};}
