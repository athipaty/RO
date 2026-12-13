"use strict";
/* ================= Forgehand and Runesmith skills look heavier (v2.3.345, user request; the damage is unchanged) =================
   Each keeps its own effect (js/heavyfx.js, js/forgefx.js, js/runeguardfx.js, js/runesmithfx.js) and gains weight:
   Forgehand
   - Hew: the blow lands in a burst of forge heat: a molten glow, a fountain of sparks, a hot shock ring and a jolt.
   - Wide Chop: a second, molten arc trails the axe, a glowing ring is seared into the ground, sparks spray outward
     and a shockwave rolls on.
   - Anvil Drop: where the anvil lands the screen flashes orange, the ground caves with glowing cracks, molten metal
     splashes, a tall fountain of sparks goes up, two shockwaves roll out and the shake is harder.
   - Forge Fire: a column of fire climbs round the hero over an anvil sigil, sparks burst out. While it lasts (40 s):
     heat glows behind the hero, sparks rise and a ring of coals glows at the feet.
   Runesmith
   - Rune Cleave: a rune burns into the ground under the foe and flares over it, then bursts in fire with sparks and a
     ring of flame.
   - Ember Wave: each pulse rolls a wall of flame out over a lava glow, throwing sparks, with a jolt.
   - Hammer Quake: a giant spectral hammer falls onto a rune circle; the ground splits in molten cracks, slabs and rocks
     fly and three shockwaves roll out.
   - Elemental Avatar: pillars of fire, frost and wind burst up round the hero in a flash. While it lasts (45 s): three
     orbs of fire, frost and wind circle the hero with trails over a faint three-colour aura.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function fg2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function fg2Stop(ms){if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+ms);}
function fg2Flash(col,al){if(typeof ts2Flash==='function')ts2Flash(col,al);}
function fg2Glow(x,y,R,al,c){const g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,rgba(c,al));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();}
function fg2Ring(x,y,q,R,col,w){if(q<0||q>1)return;ctx.strokeStyle=rgba(col,1-q);ctx.lineWidth=(w||5)*(1-q)+1;ctx.beginPath();ctx.ellipse(x,y,10+q*R,(10+q*R)*.42,0,0,7);ctx.stroke();}
// a fountain of sparks: streaks thrown up and falling under gravity
function fg2Sparks(x,y,t,n,seed,up,spread,al){const r=seeded(seed);ctx.lineCap='round';
  for(let i=0;i<n;i++){const vx=(r()-.5)*spread,vy=-(up*(.6+r()*.6)),tt=t*(.8+r()*.4),px=x+vx*tt,py=y+vy*tt+260*tt*tt,qx=px-vx*.03,qy=py-(vy+520*tt)*.03;if(tt>1.1)continue;
    ctx.strokeStyle=rgba(i%3?'#ffb040':'#fff0b0',al*(1-tt/1.1));ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(qx,qy);ctx.lineTo(px,py);ctx.stroke();}ctx.lineCap='butt';}
function fg2Cracks(x,y,R,k,seed,al,glow){const r=seeded(seed);ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<9;i++){const an=i/9*6.283+r()*.5,L=R*Math.min(1,k)*(.55+r()*.45),pts=[[x,y]];for(let s=1;s<=4;s++){const b=an+(r()-.5)*.5;pts.push([x+Math.cos(b)*L*s/4,y+Math.sin(b)*L*s/4*.42]);}
    for(const [w,c] of [[4.5,rgba('#2a0f06',.85*al)],[1.8,rgba(glow||'#ffa030',al*(.6+.4*Math.sin(now*14+i)))]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}}
  ctx.lineCap='butt';ctx.lineJoin='miter';}
function fg2Flame(x,y,h,w,ph,c1,c2,al){ctx.fillStyle=rgba(c1,al);ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w*.8,y-h*.55,x+Math.sin(ph)*w*.7,y-h);ctx.quadraticCurveTo(x+w*.8,y-h*.55,x+w,y);ctx.fill();
  ctx.fillStyle=rgba(c2,al);ctx.beginPath();ctx.moveTo(x-w*.45,y);ctx.quadraticCurveTo(x-w*.35,y-h*.4,x+Math.sin(ph+1)*w*.35,y-h*.62);ctx.quadraticCurveTo(x+w*.35,y-h*.4,x+w*.45,y);ctx.fill();}
// a ring sigil of runes on the ground
const FG2_RUNES='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ';
function fg2Sigil(x,y,R,rot,al,col){ctx.save();ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,R,R*.42,0,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,y,R*.72,R*.72*.42,0,0,7);ctx.stroke();
  ctx.beginPath();for(let i=0;i<=6;i++){const a=rot+i*Math.PI*2/6*2;const px=x+Math.cos(a)*R*.72,py=y+Math.sin(a)*R*.72*.42;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();
  ctx.fillStyle=col;ctx.font='700 10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';for(let i=0;i<12;i++){const a=-rot*.7+i/12*6.283;ctx.fillText(FG2_RUNES[i],x+Math.cos(a)*R*.86,y+Math.sin(a)*R*.86*.42);}ctx.restore();}

// ---------------- Hew ----------------
FXK.fg2Hew=(f,a)=>{const h=f.h||14,al=a<.5?1:(1-a)/.5;fg2Glow(f.x,f.y-h*.5,60,.55*al,'#ff8a2a');fg2Sparks(f.x,f.y-h*.4,a,fxN(18),f.seed||901,220,200,1);fg2Ring(f.x,f.y,a/.6,110,'#ff9a3a',7);};
if(typeof hvImpact==='function'){const _hv=hvImpact;hvImpact=function(kind,t){const r=_hv.apply(this,arguments);if(kind==='hew'&&t&&P){
  fxF({k:'fg2Hew',x:t.x,y:t.y,h:fxSz(t),dur:.8,t0:now+.1});setTimeout(()=>{fg2Shake(.2);fg2Stop(50);},100);
  fxSnd(t0=>{tone({f:60,f2:28,dur:.4,vol:.5,t:t0+.1});anvilClang(t0+.1,420,.08,.4);});}return r;};}

// ---------------- Wide Chop ----------------
FXK.fg2Arc=(f,a)=>{const R=f.r||88,cy=f.y-6,al=a<.7?1:(1-a)/.3,head=-1.57+a*6.6-.3;
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.42);ctx.strokeStyle=rgba('#ff6a1a',.55*al);ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,R*.95,0,7);ctx.stroke();ctx.strokeStyle=rgba('#ffd08a',.6*al);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R*.95,0,7);ctx.stroke();ctx.restore();
  if(a<.75){ctx.lineCap='round';for(const [w,c,o] of [[16,'#e0400a',.5],[6,'#ffb040',.85]]){ctx.strokeStyle=rgba(c,o*al);ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(f.x,cy,R*1.1,R*1.1*.42,0,head-1.8,head);ctx.stroke();}ctx.lineCap='butt';
    // sparks flung off the edge of the swing
    const r=seeded(f.seed||911);for(let i=0;i<10;i++){const an=head-r()*1.6,d=R*1.1+r()*40*a,x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.42-r()*10;ctx.fillStyle=rgba(i%2?'#ffd060':'#ff8a2a',al);ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill();}}
  fg2Ring(f.x,f.y,(a-.3)/.6,170,'#ff9a3a',8);};
if(typeof fgWideChop==='function'){const _wc=fgWideChop;fgWideChop=function(){const r=_wc.apply(this,arguments);if(!P)return r;fxF({k:'fg2Arc',x:P.x,y:P.y,o:P,r:88,dur:.9});setTimeout(()=>fg2Shake(.18),250);
  fxSnd(t0=>{noise({ft:'bandpass',f:900,f2:2400,dur:.35,vol:.2,q:1.2,t:t0});tone({f:70,f2:35,dur:.3,vol:.4,t:t0+.3});});return r;};}

// ---------------- Anvil Drop ----------------
FXK.fg2Anvil=(f,a)=>{const al=a<.6?1:(1-a)/.4,r=seeded(f.seed||921);
  if(a<.08)fg2Flash('#ffb060',.3*(1-a/.08));
  ctx.fillStyle=rgba('#2a1408',.5*al);ctx.beginPath();ctx.ellipse(f.x,f.y,52,22,0,0,7);ctx.fill();fg2Glow(f.x,f.y,100,.5*al,'#ff7a1a');fg2Cracks(f.x,f.y,130,a*4,(f.seed||921)+1,al);
  // molten metal splashing out
  for(let i=0;i<fxN(12);i++){const an=r()*6.283,v=70+r()*80,t=a,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(150*t-240*t*t);if(t>.7)continue;ctx.fillStyle=rgba(i%2?'#ff7a1a':'#ffd060',1-t/.7);ctx.beginPath();ctx.ellipse(px,py,3.5,2.6,an,0,7);ctx.fill();}
  fg2Sparks(f.x,f.y-6,a,fxN(26),(f.seed||921)+2,330,260,1);
  fg2Ring(f.x,f.y,a/.5,190,'#ffb060',10);fg2Ring(f.x,f.y,(a-.12)/.6,220,'#8a6a50',7);};
if(typeof fgAnvilDrop==='function'){const _ad=fgAnvilDrop;fgAnvilDrop=function(x,y){const r=_ad.apply(this,arguments);if(x==null)return r;
  fxF({k:'fg2Anvil',x,y,dur:1.2,t0:now+.25});setTimeout(()=>{fg2Shake(.45);fg2Stop(70);},250);
  fxSnd(t0=>{tone({f:42,f2:20,dur:.8,vol:.6,t:t0+.25});noise({ft:'lowpass',f:700,f2:80,dur:.8,vol:.45,t:t0+.25});});return r;};}

// ---------------- Forge Fire ----------------
FXK.fg2Forge=(f,a)=>{const al=a<.12?a/.12:a>.65?(1-a)/.35:1;fg2Sigil(f.x,f.y,70,now*.9,.85*al,'#ffa040');fg2Glow(f.x,f.y-6,80,.28*al,'#ff7a1a');
  /* (v2.3.349) only the flames at the hero's sides rise tall; those over the body stay low and see-through, so the hero stays in view */
  for(let i=0;i<12;i++){const an=i/12*6.283,fr=Math.abs(Math.cos(an))<.8,x=f.x+Math.cos(an)*38,y=f.y+Math.sin(an)*13,h=(fr?12+((i*17)%6):34+((i*17)%14))*Math.sin(Math.min(1,a*2.5)*Math.PI*.5)*(1-a*.4);fg2Flame(x,y,h,fr?7:8,now*9+i,'#e0400a','#ffd06a',(fr?.55:.8)*al);}
  fg2Sparks(f.x,f.y-6,(a*1.6)%1,fxN(14),f.seed||931,240,160,al);fg2Ring(f.x,f.y,a/.5,150,'#ffb060',8);};
if(typeof fgForgeFire==='function'){const _ff=fgForgeFire;fgForgeFire=function(){const r=_ff.apply(this,arguments);if(!P)return r;fxF({k:'fg2Forge',x:P.x,y:P.y,o:P,dur:1.5});fg2Shake(.2);
  fxSnd(t0=>{noise({ft:'lowpass',f:600,f2:2000,dur:.8,vol:.35,t:t0});tone({f:55,f2:40,dur:.6,vol:.4,t:t0});});return r;};}

// ---------------- Rune Cleave ----------------
FXK.rs2Rune=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,burst=.25,al=a<.7?1:(1-a)/.3;
  fg2Sigil(f.x,f.y,46,now*2,.9*al,'#ff8a3a');
  if(a<burst){const q=a/burst;ctx.save();ctx.globalAlpha=q;ctx.fillStyle='#ffd08a';ctx.font='700 34px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ᚱ',f.x,cy-30-q*6);ctx.restore();fg2Glow(f.x,cy-30,30,.6*q,'#ff8a2a');return;}
  const k=(a-burst)/(1-burst);fg2Glow(f.x,cy,80,.6*(1-k),'#ff6a1a');
  for(let i=0;i<10;i++){const an=i/10*6.283,d=20+k*50,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42;fg2Flame(x,y,(34+(i%3)*8)*(1-k),6,now*10+i,'#e0400a','#ffd06a',.85*(1-k));}
  fg2Sparks(f.x,cy,k,fxN(16),f.seed||941,200,220,1);fg2Ring(f.x,f.y,k/.6,90,'#ff7a2a',8);};
if(typeof rnRuneCleave==='function'){const _rc=rnRuneCleave;rnRuneCleave=function(t){const r=_rc.apply(this,arguments);if(!t)return r;fxF({k:'rs2Rune',x:t.x,y:t.y,h:fxSz(t),dur:1});setTimeout(()=>fg2Shake(.22),200);
  fxSnd(t0=>{tone({f:58,f2:28,dur:.45,vol:.5,t:t0+.2});noise({ft:'lowpass',f:1500,f2:200,dur:.4,vol:.4,t:t0+.2});});return r;};}

// ---------------- Ember Wave ----------------
// one pulse: a wall of flame rolling out over the angles a0..a0+span, out to len, over a lava glow
FXK.rs2Wall=(f,a)=>{const len=f.len||100,span=f.span==null?6.3:f.span,a0=f.a0||0,full=span>=6.2,n=full?18:10,k=Math.min(1,a/.7),d=len*(1-(1-k)*(1-k)),al=a<.7?1:(1-a)/.3;
  if(full)fg2Glow(f.x,f.y,len*1.1,.35*al,'#ff6a1a');
  for(let i=0;i<n;i++){const an=a0+span*(full?i/n:(i+.5)/n),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42*(full?1:2.3);fg2Flame(x,y,(30+((i*7)%14))*(1-a*.5),7,now*11+i,'#d8380a','#ffc050',.85*al);}
  if(full)fg2Ring(f.x,f.y,k,len,'#ff7a2a',6);};
if(typeof rsEmberWave==='function'){const _ew=rsEmberWave;rsEmberWave=function(x,y){const r=_ew.apply(this,arguments);if(x==null)return r;
  for(let k=0;k<3;k++){fxF({k:'rs2Wall',x,y,len:105,dur:.6,t0:now+k*.45});setTimeout(()=>fg2Shake(.12),k*450);}
  fxF({k:'fg2Hew',x,y,h:0,dur:1.4,seed:951});return r;};}
if(typeof rsEmberCone==='function'){const _ec=rsEmberCone;rsEmberCone=function(ox,oy,ux,uy){const r=_ec.apply(this,arguments);
  const a0=Math.atan2(uy,ux)-.95;for(let k=0;k<3;k++){fxF({k:'rs2Wall',x:ox,y:oy,a0,span:1.9,len:200,dur:.6,t0:now+k*.45});setTimeout(()=>fg2Shake(.12),k*450);}return r;};}

// ---------------- Hammer Quake ----------------
function fg2Hammer(x,y,s,al){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.globalAlpha=al;fg2Glow(0,-30,48,.35,'#ff9a3a');
  ctx.strokeStyle='#4a2a14';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,-78);ctx.stroke();
  ctx.fillStyle='#7a7a84';ctx.strokeStyle='#2a1a10';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-26,-14,52,26,4);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffb040';ctx.font='700 14px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('ᚦ',0,-1);ctx.restore();}
FXK.rs2Quake=(f,a)=>{const fall=.18;fg2Sigil(f.x,f.y,110,now*.6,(a<fall?a/fall:a>.7?(1-a)/.3:1)*.85,'#ffb060');
  if(a<fall){const q=a/fall;fg2Hammer(f.x,f.y-(1-q*q)*190,1.5,.5+q*.5);return;}
  const k=(a-fall)/(1-fall),al=k<.6?1:(1-k)/.4;if(k<.08)fg2Flash('#ffc070',.3*(1-k/.08));if(k<.3)fg2Hammer(f.x,f.y+4,1.5,1-k/.3);
  fg2Glow(f.x,f.y,120,.45*al,'#ff7a1a');fg2Cracks(f.x,f.y,150,k*4,(f.seed||961)+1,al);
  const r=seeded(f.seed||961);for(let i=0;i<fxN(14);i++){const an=r()*6.283,v=90+r()*100,t=k,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(190*t-280*t*t);if(t>.75)continue;const s=4+r()*5;
    ctx.fillStyle=rgba(i%3?'#7a6450':'#ff8a3a',al);ctx.fillRect(px-s/2,py-s/2,s,s*.8);}
  fg2Ring(f.x,f.y,k/.45,200,'#ffb060',10);fg2Ring(f.x,f.y,(k-.08)/.5,170,'#ff6a2a',6);fg2Ring(f.x,f.y,(k-.16)/.6,230,'#8a6a50',7);};
if(typeof rnHammerQuake==='function'){const _hq=rnHammerQuake;rnHammerQuake=function(){const r=_hq.apply(this,arguments);if(!P)return r;fxF({k:'rs2Quake',x:P.x,y:P.y,dur:1.3});setTimeout(()=>{fg2Shake(.45);fg2Stop(60);},230);
  fxSnd(t0=>{tone({f:40,f2:20,dur:.9,vol:.6,t:t0+.23});noise({ft:'lowpass',f:900,f2:90,dur:.8,vol:.45,t:t0+.23});});return r;};}

// ---------------- Elemental Avatar ----------------
const RS2_EL=[['#ff6a2a','#ffd06a'],['#6ac8ff','#e8f8ff'],['#7ae0a0','#e8fff0']];
FXK.rs2Avatar=(f,a)=>{const al=a<.12?a/.12:a>.6?(1-a)/.4:1;if(a<.08)fg2Flash('#fff0d8',.25*(1-a/.08));fg2Sigil(f.x,f.y,80,now*1.2,.8*al,'#ffd0a0');
  for(let j=0;j<3;j++){const an=j*2.094+now*.8,x=f.x+Math.cos(an)*44,y=f.y+Math.sin(an)*18,h=150*Math.sin(Math.min(1,a*3)*Math.PI*.5),[c1,c2]=RS2_EL[j];
    const g=ctx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,rgba(c2,.85*al));g.addColorStop(1,rgba(c1,0));ctx.fillStyle=g;ctx.fillRect(x-9,y-h,18,h);fg2Glow(x,y,26,.6*al,c1);}
  fg2Ring(f.x,f.y,a/.5,160,'#ffd0a0',8);};
if(typeof rsAvatar==='function'){const _ra=rsAvatar;rsAvatar=function(){const r=_ra.apply(this,arguments);if(!P)return r;fxF({k:'rs2Avatar',x:P.x,y:P.y,o:P,dur:1.6});fg2Shake(.22);return r;};}

// ---------------- while Forge Fire / Elemental Avatar last ----------------
{const _dp=drawPlayer;drawPlayer=function(p){const me=p===P&&P&&!P.dead&&P.buffs,ff=me&&P.buffs.forgefire&&P.buffs.forgefire.until>now,ea=me&&P.buffs.elementalavatar&&P.buffs.elementalavatar.until>now;
  const fa=ff?Math.min(1,(P.buffs.forgefire.until-now)/1.5):0,ea2=ea?Math.min(1,(P.buffs.elementalavatar.until-now)/1.5):0;
  const orbs=front=>{for(let j=0;j<3;j++){const an=now*2+j*2.094,s=Math.sin(an);if((s>0)!==front)continue;const x=P.x+Math.cos(an)*28,y=P.y-24+s*9,[c1,c2]=RS2_EL[j];
    for(let t=1;t<6;t++){const b=an-t*.16;ctx.fillStyle=rgba(c1,ea2*(.7-t*.11));ctx.beginPath();ctx.arc(P.x+Math.cos(b)*28,P.y-24+Math.sin(b)*9,5.5-t*.8,0,7);ctx.fill();}
    fg2Glow(x,y,18,.85*ea2,c1);ctx.fillStyle=rgba(c1,ea2);ctx.beginPath();ctx.arc(x,y,5.5,0,7);ctx.fill();ctx.fillStyle=rgba(c2,ea2);ctx.beginPath();ctx.arc(x-1,y-1,2.6,0,7);ctx.fill();}};
  if(ff||ea)try{if(ff){fg2Glow(P.x,P.y-24,38,.45*fa,'#ff7a1a');for(let i=0;i<7;i++){const an=Math.PI+i/6*Math.PI;fg2Flame(P.x+Math.cos(an)*17,P.y+Math.sin(an)*6,20+7*Math.sin(now*8+i*1.7),5,now*10+i,'#e0400a','#ffc050',.75*fa);}}if(ea){fg2Glow(P.x-8,P.y-26,26,.18*ea2,'#ff6a2a');fg2Glow(P.x+8,P.y-26,26,.18*ea2,'#6ac8ff');fg2Glow(P.x,P.y-14,26,.15*ea2,'#7ae0a0');orbs(false);}}catch(e){}
  const r=_dp.apply(this,arguments);
  if(ff||ea)try{if(ff){for(let i=0;i<8;i++){const an=now*.5+i*.785;ctx.fillStyle=rgba(i%2?'#ff7a1a':'#ffc050',(.75+.25*Math.sin(now*5+i))*fa);ctx.beginPath();ctx.ellipse(P.x+Math.cos(an)*22,P.y+Math.sin(an)*9,3.6,2.2,0,0,7);ctx.fill();}
      for(let i=0;i<7;i++){const ph=(now*1.1+i/7)%1;ctx.fillStyle=rgba('#ffd060',(1-ph)*fa);ctx.fillRect(P.x+Math.sin(i*2.3+now*2)*14-1,P.y-8-ph*58,2,3);}}
    if(ea)orbs(true);}catch(e){}
  return r;};}
