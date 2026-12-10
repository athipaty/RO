"use strict";
/* ================= Oracle (Cleric's second job): its own skills get their own look and sound (v2.3.234) =================
   - Sanctuary: a circle of soft green light opens on the ground, six small flames rise around its edge, and healing
     ribbons spiral up around the hero into a gentle bloom.
   - Radiance: a sun disc opens in the sky over the area, turning rings and rays, then a wide cone of light pours
     down onto the ground, which glares white and glints.
   - Divine Grace: a blue star falls onto the hero, a circlet of blue lights spins up around the head and thin wisps
     of light flow into the hero.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Sanctuary ----------
FXK.orCircle=(f,a)=>{const R=f.r||70,open=Math.min(1,a/.25),al=a>.75?(1-a)/.25:1,r=R*open;
  ctx.fillStyle=rgba('#9fffc0',.16*al);ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#d8ffe4',.85*al);ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.42,0,0,7);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(f.x,f.y,r*.8,r*.8*.42,0,0,7);ctx.stroke();
  for(let i=0;i<6;i++){const an=i*1.047+a*.8,x=f.x+Math.cos(an)*r,y=f.y+Math.sin(an)*r*.42,fl=Math.min(1,Math.max(0,(a-.15-i*.04)/.2))*al,hh=(12+Math.sin(a*30+i)*2)*fl;if(fl<=0)continue;
    if(!window.LITE){ctx.shadowColor='#9fffc0';ctx.shadowBlur=10;}ctx.fillStyle=rgba('#e8fff0',.95*fl);ctx.beginPath();ctx.moveTo(x,y-hh);ctx.quadraticCurveTo(x+4,y-hh*.3,x,y);ctx.quadraticCurveTo(x-4,y-hh*.3,x,y-hh);ctx.fill();ctx.shadowBlur=0;
    ctx.fillStyle=rgba('#7fe0a0',.5*fl);ctx.beginPath();ctx.ellipse(x,y,5,2,0,0,7);ctx.fill();}};
FXK.orRibbon=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1;ctx.lineCap='round';
  for(let j=0;j<3;j++){ctx.strokeStyle=rgba(j===1?'#ffffff':'#9fffc0',.75*al);ctx.lineWidth=j===1?1.6:3;ctx.beginPath();
    for(let i=0;i<=24;i++){const q=i/24,h=q*70*Math.min(1,a*1.6),an=q*7+a*6+j*2.09,r=26*(1-q*.6);const x=f.x+Math.cos(an)*r,y=f.y-h+Math.sin(an)*r*.42;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  if(a>.5){const k=(a-.5)/.5;ctx.fillStyle=rgba('#d8ffe4',.6*(1-k));ctx.beginPath();ctx.ellipse(f.x,f.y-30,14+k*26,20+k*30,0,0,7);ctx.fill();}};
function orSanctuary(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'orCircle',r:70,dur:1.6});fxF({...o,k:'orRibbon',dur:1.4,t0:now+.2});
  fxSnd(t0=>{[[262,.5],[330,.4],[392,.4],[523,.3]].forEach(([f,v],i)=>tone({f,dur:1.5,vol:.26*v,t:t0+i*.08,send:true}));
    for(let i=0;i<6;i++)tone({type:'triangle',f:[1568,1760,2093,2349,2637,3136][i],dur:.35,vol:.1,t:t0+.2+i*.07,send:true});noise({ft:'highpass',f:6000,dur:1,vol:.06,t:t0+.2});});return true;}

// ---------- Radiance ----------
FXK.orSun=(f,a)=>{const open=Math.min(1,a/.3),al=a>.75?(1-a)/.25:1,cy=f.y-150,R=40*open;if(!window.LITE){ctx.shadowColor='#fff0a0';ctx.shadowBlur=20;}
  const g=ctx.createRadialGradient(f.x,cy,2,f.x,cy,R);g.addColorStop(0,rgba('#ffffff',al));g.addColorStop(.6,rgba('#fff6c0',.8*al));g.addColorStop(1,rgba('#ffe27a',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,R,0,7);ctx.fill();ctx.shadowBlur=0;
  for(let j=0;j<2;j++){ctx.strokeStyle=rgba('#ffe27a',.8*al);ctx.lineWidth=1.6;ctx.setLineDash([8,6]);ctx.lineDashOffset=(j?-1:1)*a*80;ctx.beginPath();ctx.arc(f.x,cy,R*(1.15+j*.3),0,7);ctx.stroke();}ctx.setLineDash([]);
  for(let i=0;i<12;i++){const an=i*.5236+a,r0=R*1.6,r1=r0+10+(i%2)*8;ctx.strokeStyle=rgba('#fff6c0',.8*al);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*r0,cy+Math.sin(an)*r0);ctx.lineTo(f.x+Math.cos(an)*r1,cy+Math.sin(an)*r1);ctx.stroke();}};
FXK.orPour=(f,a)=>{const R=f.r||120,cy=f.y-150,fill=Math.min(1,a/.2),al=a>.55?Math.max(0,(1-a)/.45):1;
  const g=ctx.createLinearGradient(0,cy,0,f.y);g.addColorStop(0,rgba('#fff6c0',.15*al));g.addColorStop(1,rgba('#fffbe8',.45*al));ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(f.x-30,cy);ctx.lineTo(f.x+30,cy);ctx.lineTo(f.x+R*fill,f.y);ctx.ellipse(f.x,f.y,R*fill,R*fill*.42,0,0,Math.PI);ctx.lineTo(f.x-30,cy);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba('#ffffff',.4*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*fill,R*fill*.42,0,0,7);ctx.fill();ctx.strokeStyle=rgba('#ffe27a',.9*al);ctx.lineWidth=2.5;ctx.stroke();
  const rnd2=seeded(f.seed||311);for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,d=rnd2()*R*.9,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42,tw=Math.max(0,Math.sin(a*14+i*1.7))*al;if(tw<.2)continue;
    ctx.strokeStyle=rgba('#ffffff',tw);ctx.lineWidth=1.4;const s=3+tw*4;ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x+s,y);ctx.moveTo(x,y-s);ctx.lineTo(x,y+s);ctx.stroke();}};
function orRadiance(x,y){if(x==null)return false;fxF({k:'orSun',x,y,dur:1.2});fxF({k:'orPour',x,y,r:120,dur:1,t0:now+.3});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.08);},320);
  fxSnd(t0=>{for(let i=0;i<8;i++)tone({type:'triangle',f:1047*Math.pow(1.122,i),dur:.25,vol:.04,t:t0+i*.035,send:true});
    const h=t0+.3;noise({ft:'bandpass',f:1500,f2:6000,dur:.6,vol:.4,q:.8,t:h});tone({f:98,dur:.8,vol:.3,t:h});noise({ft:'highpass',f:6000,dur:.5,vol:.12,t:h+.1});
    [523,659,784].forEach((f,i)=>tone({f,dur:.9,vol:.07,t:h+i*.02,send:true}));});return true;}

// ---------- Divine Grace ----------
FXK.orStar=(f,a)=>{const top=f.y-180,end=f.y-40,k=Math.min(1,a/.4),y=top+(end-top)*k*k,x=f.x+40*(1-k);
  if(k<1){ctx.lineCap='round';const g=ctx.createLinearGradient(x+30,y-40,x,y);g.addColorStop(0,rgba('#7fd3ff',0));g.addColorStop(1,rgba('#e8f8ff',.9));ctx.strokeStyle=g;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+30,y-40);ctx.lineTo(x,y);ctx.stroke();
    if(!window.LITE){ctx.shadowColor='#7fd3ff';ctx.shadowBlur=14;}ctx.fillStyle='#ffffff';ctx.beginPath();for(let i=0;i<8;i++){const r=i%2?2.5:7,an=i*.785+a*6;ctx.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);}ctx.closePath();ctx.fill();ctx.shadowBlur=0;return;}
  const q=(a-.4)/.6;ctx.fillStyle=rgba('#e8f8ff',.8*(1-q));ctx.beginPath();ctx.arc(f.x,end,8+q*40,0,7);ctx.fill();};
FXK.orCirclet=(f,a)=>{const al=a<.15?a/.15:a>.75?(1-a)/.25:1,cy=f.y-46,R=18+Math.min(1,a/.3)*6,n=8;if(!window.LITE){ctx.shadowColor='#7fd3ff';ctx.shadowBlur=10;}
  ctx.strokeStyle=rgba('#9fdcff',.6*al);ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(f.x,cy,R,R*.35,0,0,7);ctx.stroke();
  for(let i=0;i<n;i++){const an=i/n*6.283+a*7,x=f.x+Math.cos(an)*R,y=cy+Math.sin(an)*R*.35,front=Math.sin(an)>0;ctx.fillStyle=rgba(front?'#ffffff':'#9fdcff',al*(front?1:.6));ctx.beginPath();ctx.arc(x,y,front?3:2.2,0,7);ctx.fill();}
  ctx.shadowBlur=0;ctx.lineCap='round';for(let j=0;j<3;j++){const st=.25+j*.1,k=Math.min(1,Math.max(0,(a-st)/.4));if(k<=0||k>=1)continue;const an=j*2.09+.5,sx=f.x+Math.cos(an)*50,sy=f.y-10+Math.sin(an)*20;
    ctx.strokeStyle=rgba('#bfe8ff',.8*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx+(f.x-sx)*k*.6,sy+(f.y-20-sy)*k*.6);ctx.quadraticCurveTo(sx+(f.x-sx)*.8,sy-20,f.x,f.y-20);ctx.stroke();}};
function orDivineGrace(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'orStar',dur:.7});fxF({...o,k:'orCirclet',dur:1.6,t0:now+.28});
  fxSnd(t0=>{for(let i=0;i<7;i++)tone({type:'triangle',f:3136/Math.pow(1.122,i),dur:.18,vol:.1,t:t0+i*.035,send:true});tone({f:1760,f2:880,dur:.3,vol:.05,t:t0});
    const h=t0+.28;anvilClang(h,1568,.12,1);[587,740,880,1175].forEach((f,i)=>tone({f,dur:1.1,vol:.15,t:h+.05+i*.06,send:true}));});return true;}

fxOwnSound(['sanctuary','radiance','divinegrace']);
if(SKILLS.radiance){const _r=SKILLS.radiance.run;SKILLS.radiance.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if((fx[i].k==='ring'||fx[i].k==='pillar')&&!fx[i].seed)fx.splice(i,1);return r;};}
// Sanctuary also raises the holy barrier (js/pvpward.js), whose ring the light circle covers
if(SKILLS.sanctuary){const _r=SKILLS.sanctuary.run;SKILLS.sanctuary.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(fx[i].k==='ring'&&fx[i].col==='#ffe7a0')fx.splice(i,1);return r;};}
