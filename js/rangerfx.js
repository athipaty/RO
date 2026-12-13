"use strict";
/* ================= the Ranger's skills, each with its own look and sound (v2.3.221, user request) =================
   - Twin Shot: a drawn bow flashes in front of the hero twice; both arrows fly with green wind trails, and each one
     lands with a pierce spark and a puff of feathers.
   - Arrow Rain: a volley streaks up from the hero, a target ring marks the ground, then arrows rain down with
     streaks, stick in the ground at angles and kick up dust.
   - Hawk Eye: a hawk circles over the hero and dives into them, a golden eye opens above the head and focus rings
     close in on the hero.
   Sounds are built from plain tones and noise, composed for Sigilheart; they replace the shared chime for these
   skills and follow the Sound effects switch and volume. Lite mode draws fewer bits. */
const rgSnd=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;try{fn(AU.ctx.currentTime);}catch(e){}};
// a bowstring release: a short low pluck, a buzz of string and a breath of air
function rgTwang(t,v){tone({type:'triangle',f:210,f2:120,dur:.12,vol:.3*v,t});tone({type:'sawtooth',f:105,dur:.06,vol:.05*v,lp:1200,t});noise({ft:'bandpass',f:2200,f2:700,dur:.1,vol:.25*v,q:2,t});}

// ---------- Twin Shot ----------
function rgArrow(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0,an=Math.atan2((tx+ty)/2,tx-ty);ctx.rotate(an);ctx.lineCap='round';
  // wind trail
  for(const [w,c,o,l] of [[6,'#9fe08a',.25,34],[3,'#d8ffc8',.55,24]]){const g=ctx.createLinearGradient(-l,0,0,0);g.addColorStop(0,rgba(c,0));g.addColorStop(1,rgba(c,o));ctx.strokeStyle=g;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(-l,0);ctx.lineTo(-4,0);ctx.stroke();}
  ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-13,0);ctx.lineTo(7,0);ctx.stroke();
  ctx.fillStyle='#e8f4e0';ctx.beginPath();ctx.moveTo(-13,0);ctx.lineTo(-17,-3.5);ctx.lineTo(-11,0);ctx.lineTo(-17,3.5);ctx.closePath();ctx.fill();
  if(!window.LITE){ctx.shadowColor='#9fe08a';ctx.shadowBlur=8;}ctx.fillStyle='#d8ffc8';ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(5,-3.5);ctx.lineTo(6,0);ctx.lineTo(5,3.5);ctx.closePath();ctx.fill();ctx.shadowBlur=0;}
FXK.rgBow=(f,a)=>{const al=a<.6?1:(1-a)/.4,dir=f.dir||1,x=f.x+dir*14,y=f.y-18,pull=a<.35?a/.35:0;ctx.save();ctx.translate(x,y);ctx.scale(dir,1);
  if(!window.LITE){ctx.shadowColor='#9fe08a';ctx.shadowBlur=10;}ctx.strokeStyle=rgba('#c8f0b0',.95*al);ctx.lineWidth=2.6;ctx.lineCap='round';ctx.beginPath();ctx.arc(-8,0,16,-1.1,1.1);ctx.stroke();ctx.shadowBlur=0;
  const sx=-8+Math.cos(1.1)*16,sy=Math.sin(1.1)*16,px=-8-pull*10;ctx.strokeStyle=rgba('#ffffff',.85*al);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx,-sy);ctx.lineTo(px,0);ctx.lineTo(sx,sy);ctx.stroke();
  if(a>=.35){const fl=Math.max(0,1-(a-.35)/.2);if(fl>0){ctx.fillStyle=rgba('#e8ffe0',.8*fl);ctx.beginPath();ctx.arc(10,0,5+8*(1-fl),0,7);ctx.fill();}}ctx.restore();};
FXK.rgPierce=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,rnd2=seeded(f.seed||91),dir=f.dir||1;ctx.lineCap='round';
  for(let i=0;i<fxN(6);i++){const an=(dir>0?0:3.14)+(rnd2()-.5)*1.6,l=8+a*(16+rnd2()*12);ctx.strokeStyle=rgba(i%2?'#ffffff':'#c8f0b0',1-a);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*l*.4,cy+Math.sin(an)*l*.4);ctx.lineTo(f.x+Math.cos(an)*l,cy+Math.sin(an)*l);ctx.stroke();}
  for(let i=0;i<fxN(3);i++){const an=-1.57+(rnd2()-.5)*2.4,d=a*(14+rnd2()*12),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d+a*a*24;ctx.save();ctx.translate(x,y);ctx.rotate(a*5+i);ctx.fillStyle=rgba('#f0f4e8',1-a);ctx.beginPath();ctx.ellipse(0,0,4.5,1.6,0,0,7);ctx.fill();ctx.restore();}};
const RGT={t:null,until:0,any:0};
function rgTwinShot(t){if(!P||!t)return false;const dir=t.x>=P.x?1:-1;fxF({k:'rgBow',x:P.x,y:P.y,o:P,dir,dur:.32});fxF({k:'rgBow',x:P.x,y:P.y,o:P,dir,dur:.32,t0:now+.11});RGT.t=t;RGT.until=now+.6;
  rgSnd(t0=>{rgTwang(t0,1);rgTwang(t0+.11,.9);noise({ft:'bandpass',f:1200,f2:3000,dur:.15,vol:.12,q:3,t:t0+.02});noise({ft:'bandpass',f:1200,f2:3000,dur:.15,vol:.1,q:3,t:t0+.13});});return true;}
{const _shRG=shoot;shoot=function(from,to,kind){const r=_shRG.apply(this,arguments);
  if(from===P&&kind==='arrow'&&((RGT.t&&to===RGT.t&&now<=RGT.until)||now<=RGT.any)){const s=shots[shots.length-1];if(s&&s.to===to){s.draw=rgArrow;RGT.n=(RGT.n||0)+1;const hit=s.onHit,dir=to.x>=s.x?1:-1;
    s.onHit=function(){try{fxF({k:'rgPierce',x:to.x,y:to.y,h:fxSz(to),dir,dur:.4});}catch(e){}return hit&&hit.apply(this,arguments);};}}
  return r;};}

// ---------- Arrow Rain ----------
FXK.rgVolley=(f,a)=>{const rnd2=seeded(f.seed||97);ctx.lineCap='round';for(let i=0;i<fxN(7);i++){const d=a*220+rnd2()*30,x=f.x+(rnd2()-.5)*18+(i-3)*3,y=f.y-24-d;
  ctx.strokeStyle=rgba('#f0f0c0',(1-a)*.9);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x,y+22);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle=rgba('#ffffff',1-a);ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x-2.5,y+1);ctx.lineTo(x+2.5,y+1);ctx.closePath();ctx.fill();}};
FXK.rgMark=(f,a)=>{const R=f.r||110,al=a<.2?a/.2:a>.8?(1-a)/.2:1,sh=1.15-Math.min(1,a/.35)*.15;ctx.strokeStyle=rgba('#d8e070',.8*al);ctx.lineWidth=2;ctx.setLineDash([10,7]);ctx.lineDashOffset=-a*40;
  ctx.beginPath();ctx.ellipse(f.x,f.y,R*sh,R*sh*.46,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.45*sh,R*.45*sh*.46,0,0,7);ctx.stroke();
  ctx.beginPath();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ctx.moveTo(f.x+dx*R*.5,f.y+dy*R*.23);ctx.lineTo(f.x+dx*R*.8,f.y+dy*R*.37);}ctx.stroke();};
FXK.rgRain=(f,a)=>{const R=f.r||110,n=fxN(26),rnd2=seeded(f.seed||101);ctx.lineCap='round';
  for(let i=0;i<n;i++){const st=rnd2()*.45,an=rnd2()*6.28,d=Math.sqrt(rnd2())*R,gx=f.x+Math.cos(an)*d,gy=f.y+Math.sin(an)*d*.46,lean=(rnd2()-.5)*.5,k=(a-st)/.12;if(k<0)continue;
    if(k<1){const y=gy-(1-k)*170,x=gx-lean*(1-k)*60;ctx.strokeStyle=rgba('#f0f0c0',.6);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+lean*60,y-50);ctx.lineTo(x,y);ctx.stroke();
      ctx.strokeStyle='#8a6a3a';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(x+lean*20,y-20);ctx.lineTo(x,y);ctx.stroke();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(x,y+4);ctx.lineTo(x-3,y-2);ctx.lineTo(x+3,y-2);ctx.closePath();ctx.fill();continue;}
    // stuck in the ground, fading near the end
    const al=a<.8?1:(1-a)/.2,since=(a-st-.12);ctx.strokeStyle=rgba('#8a6a3a',al);ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(gx+lean*14,gy-16);ctx.lineTo(gx,gy);ctx.stroke();
    ctx.fillStyle=rgba('#e8f0d8',al);ctx.beginPath();ctx.moveTo(gx+lean*14,gy-16);ctx.lineTo(gx+lean*14-4,gy-22);ctx.lineTo(gx+lean*14+4,gy-22);ctx.closePath();ctx.fill();
    if(since<.15){const p=since/.15;ctx.fillStyle=rgba('#c8b890',.5*(1-p));ctx.beginPath();ctx.ellipse(gx,gy,4+p*9,(4+p*9)*.45,0,0,7);ctx.fill();}}};
function rgArrowRain(x,y){if(x==null||!P)return false;fxF({k:'rgVolley',x:P.x,y:P.y,dur:.35});fxF({k:'rgMark',x,y,r:110,dur:1.4});fxF({k:'rgRain',x,y,r:110,dur:1.4,t0:now+.18});
  rgSnd(t0=>{for(let i=0;i<4;i++)rgTwang(t0+i*.035,.9);noise({ft:'bandpass',f:1500,f2:4200,dur:.3,vol:.12,q:4,t:t0+.05});
    tone({f:2600,f2:1200,slide:.4,dur:.42,vol:.025,t:t0+.18});noise({ft:'bandpass',f:4000,f2:1500,dur:.4,vol:.1,q:5,t:t0+.18});
    for(let i=0;i<12;i++){const s=t0+.26+i*.05+Math.random()*.03;noise({ft:'lowpass',f:900,dur:.05,vol:.45,t:s});tone({f:150+Math.random()*60,f2:70,dur:.05,vol:.25,t:s});}});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);},300);return true;}

// ---------- Hawk Eye ----------
function rgHawk(x,y,an,s,al){ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.scale(s,s);ctx.fillStyle=rgba('#5a3a20',al);ctx.strokeStyle=rgba('#f0d890',al);ctx.lineWidth=1;
  const flap=Math.sin(performance.now()/60)*.35;ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(4,-2);ctx.quadraticCurveTo(-2,-14-flap*10,-12,-16-flap*12);ctx.quadraticCurveTo(-6,-5,-8,-2);ctx.lineTo(-14,-3);ctx.lineTo(-12,0);ctx.lineTo(-14,3);ctx.lineTo(-8,2);
  ctx.quadraticCurveTo(-6,5,-12,16+flap*12);ctx.quadraticCurveTo(-2,14+flap*10,4,2);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=rgba('#ffd870',al);ctx.beginPath();ctx.arc(6,-.5,1.2,0,7);ctx.fill();ctx.restore();}
FXK.rgHawk=(f,a)=>{const cy=f.y-70;if(a<.6){const k=a/.6,an=k*6.283*1.1-1.57,x=f.x+Math.cos(an)*60,y=cy+Math.sin(an)*20-10;rgHawk(x,y,an+1.57,1,Math.min(1,a*6));
    if(!window.LITE)for(let i=1;i<5;i++){const b=an-i*.12;ctx.fillStyle=rgba('#f0d890',.25-i*.05);ctx.beginPath();ctx.arc(f.x+Math.cos(b)*60,cy+Math.sin(b)*20-10,2,0,7);ctx.fill();}return;}
  const k=(a-.6)/.4,sx=f.x+Math.cos(6.283*1.1-1.57)*60,sy=cy+Math.sin(6.283*1.1-1.57)*20-10,x=sx+(f.x-sx)*k,y=sy+(f.y-20-sy)*k;rgHawk(x,y,Math.atan2(f.y-20-sy,f.x-sx),1-k*.5,1-k);
  if(k>.7){const fl=(k-.7)/.3;ctx.fillStyle=rgba('#fff0c0',.8*(1-fl));ctx.beginPath();ctx.arc(f.x,f.y-20,8+fl*20,0,7);ctx.fill();}};
FXK.rgEye=(f,a)=>{const k=Math.min(1,Math.max(0,(a-.45)/.2)),al=a<.85?1:(1-a)/.15,x=f.x,y=f.y-62,w=16,h=8*k;if(k<=0)return;if(!window.LITE){ctx.shadowColor='#ffd870';ctx.shadowBlur=12;}
  ctx.strokeStyle=rgba('#ffe8a0',al);ctx.lineWidth=2;ctx.fillStyle=rgba('#3a2a10',.6*al);ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x,y-h*2,x+w,y);ctx.quadraticCurveTo(x,y+h*2,x-w,y);ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;
  ctx.fillStyle=rgba('#ffc840',al);ctx.beginPath();ctx.arc(x,y,Math.min(5.5,h*.8),0,7);ctx.fill();ctx.fillStyle=rgba('#1a1008',al);ctx.beginPath();ctx.ellipse(x,y,1.4,Math.min(4.5,h*.6),0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#ffe8a0',.6*al);ctx.lineWidth=1.2;ctx.beginPath();for(const s of [-1,1]){ctx.moveTo(x+s*(w+3),y);ctx.lineTo(x+s*(w+9),y);}ctx.moveTo(x,y-h-4);ctx.lineTo(x,y-h-9);ctx.stroke();};
FXK.rgFocus=(f,a)=>{for(let i=0;i<3;i++){const k=Math.min(1,Math.max(0,(a-i*.12)/.5));if(k<=0||k>=1)continue;const r=70-k*50;ctx.strokeStyle=rgba('#ffd870',(1-k)*.8);ctx.lineWidth=1.6;
  ctx.beginPath();for(let q=0;q<4;q++){const a0=q*1.571+.3+k;ctx.moveTo(f.x+Math.cos(a0)*r,f.y-20+Math.sin(a0)*r*.6);ctx.ellipse(f.x,f.y-20,r,r*.6,0,a0,a0+.9);}ctx.stroke();}};
function rgHawkEye(){if(!P)return false;RGT.any=now+.05;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'rgHawk',dur:1.3});fxF({...o,k:'rgEye',dur:1.8});fxF({...o,k:'rgFocus',dur:1,t0:now+.75});fxF({...o,k:'halo',col:'#e0c070',dur:1,t0:now+.8});
  rgSnd(t0=>{// a hawk's call, twice: a high gliding screech with a rough edge
    for(const [d,f0] of [[0,2300],[.3,2500]]){tone({type:'sawtooth',f:f0,f2:f0*.62,dur:.26,vol:.12,lp:4200,t:t0+d});tone({f:f0*1.01,f2:f0*.64,dur:.26,vol:.16,t:t0+d});}
    noise({ft:'bandpass',f:900,f2:2400,dur:.35,vol:.45,q:1.5,t:t0+.75});tone({f:1760,dur:.6,vol:.15,t:t0+.95,send:true});tone({f:2637,dur:.5,vol:.09,t:t0+.98,send:true});});return true;}

// ---------- hooking them in ----------
if(typeof WD_SND!=='undefined')Object.assign(WD_SND,{twinshot:()=>{},arrowrain:()=>{},hawkeye:()=>{}}); // their own sounds play with the effect
if(SKILLS.arrowrain){const _ar=SKILLS.arrowrain.run;SKILLS.arrowrain.run=function(){const n0=fx.length;const r=_ar.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='arrowfall'&&!fx[i].seed)fx.splice(i,1);return r;};}
