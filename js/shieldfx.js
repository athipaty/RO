"use strict";
/* ================= Shield Charge: its own effect (v2.3.214, user request) =================
   While the Warden charges: a glowing steel ward (a kite shield of light) rides in front of the hero, a bow wave of air
   bends ahead of it, wind lines stream behind and dust kicks up along the path.
   On impact: the ward slams into the foe and bursts outward, a cone of shock rings rolls forward, steel sparks spray
   ahead, the ground cracks and the screen gives a short jolt. Lite mode draws fewer bits. */
const SCFX={t:-9,trail:[],col:'#9ec4ff',rim:'#eaf3ff',steel:'#c8d0dc'};
// a kite shield path around (0,0): flat top with rounded shoulders, sides curving down to a point
function scShield(w,h){const hw=w/2,top=-h*.45,bot=h*.55;ctx.beginPath();ctx.moveTo(-hw+3,top);ctx.lineTo(hw-3,top);ctx.quadraticCurveTo(hw,top,hw,top+4);
  ctx.bezierCurveTo(hw,h*.12,hw*.55,h*.38,0,bot);ctx.bezierCurveTo(-hw*.55,h*.38,-hw,h*.12,-hw,top+4);ctx.quadraticCurveTo(-hw,top,-hw+3,top);ctx.closePath();}
function scWard(x,y,w,h,al,glow){ctx.save();ctx.translate(x,y);if(glow&&!window.LITE){ctx.shadowColor=SCFX.col;ctx.shadowBlur=16;}
  scShield(w,h);const g=ctx.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,rgba('#ffffff',.55*al));g.addColorStop(.5,rgba(SCFX.col,.38*al));g.addColorStop(1,rgba('#4a6a9a',.3*al));
  ctx.fillStyle=g;ctx.fill();ctx.lineWidth=2.4;ctx.strokeStyle=rgba(SCFX.rim,.95*al);ctx.stroke();ctx.shadowBlur=0;
  // the emblem: a bar across and a bar down, and an inner rim
  ctx.lineWidth=1.6;ctx.strokeStyle=rgba('#ffffff',.8*al);ctx.beginPath();ctx.moveTo(0,-h*.32);ctx.lineTo(0,h*.36);ctx.moveTo(-w*.3,-h*.08);ctx.lineTo(w*.3,-h*.08);ctx.stroke();
  ctx.save();ctx.scale(.72,.72);scShield(w,h);ctx.lineWidth=1.2;ctx.strokeStyle=rgba(SCFX.col,.7*al);ctx.stroke();ctx.restore();ctx.restore();}
const scOn=()=>now-SCFX.t<1.2&&((typeof MV!=='undefined'&&MV.jump&&MV.jump.kind==='dash')||(typeof LSHOTS!=='undefined'&&LSHOTS.some(s=>s.dash)));

// the charge itself, drawn every frame while it lasts
function scDrawCharge(){
  if(!P||!scOn()){if(SCFX.trail.length&&now-SCFX.trail[SCFX.trail.length-1].t>.5)SCFX.trail.length=0;}
  else{const p=proj(P.x,P.y),last=SCFX.trail[SCFX.trail.length-1];if(!last||Math.hypot(p.x-last.x,p.y-last.y)>3)SCFX.trail.push({x:p.x,y:p.y,t:now});if(SCFX.trail.length>14)SCFX.trail.shift();}
  const tr=SCFX.trail;if(tr.length<2)return;
  // dust along the path, fading with age
  for(let i=0;i<tr.length;i+=window.LITE?2:1){const q=tr[i],age=(now-q.t)/.5;if(age>=1)continue;ctx.fillStyle=rgba('#d8c8a8',.45*(1-age));ctx.beginPath();ctx.ellipse(q.x,q.y-2-age*6,5+age*10,(5+age*10)*.5,0,0,7);ctx.fill();}
  if(!scOn())return;
  const a=tr[tr.length-1],b=tr[Math.max(0,tr.length-4)],dx=a.x-b.x,dy=a.y-b.y,n=Math.hypot(dx,dy)||1,ux=dx/n,uy=dy/n,px=-uy,py=ux,hy=a.y-20;
  // wind lines streaming behind
  ctx.lineCap='round';for(let i=-3;i<=3;i++){if(window.LITE&&i%2)continue;const off=i*7,len=36+((i+5)*13%22),sx=a.x-ux*12+px*off,sy=hy-uy*12+py*off*.6;
    ctx.strokeStyle=rgba(i?SCFX.steel:'#ffffff',.7);ctx.lineWidth=i?2:3;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx-ux*len,sy-uy*len);ctx.stroke();}
  // bow wave: arcs bending ahead of the ward
  const ang=Math.atan2(uy,ux);for(let k=0;k<2;k++){const r=34+k*12+Math.sin(now*30+k)*2;ctx.strokeStyle=rgba(SCFX.rim,.7-k*.25);ctx.lineWidth=3-k*.8;
    ctx.beginPath();ctx.arc(a.x+ux*8,hy+uy*8,r,ang-.8,ang+.8);ctx.stroke();}
  // the ward in front, pulsing a little
  const pul=1+Math.sin(now*24)*.05;scWard(a.x+ux*26,hy+uy*14,30*pul,38*pul,1,true);}
{const _dfSC=drawFx;drawFx=function(){const r=_dfSC.apply(this,arguments);try{scDrawCharge();}catch(e){}return r;};}

// impact pieces (FXK kinds, drawn around f.x,f.y in screen pixels; f.ux,f.uy the screen direction of the charge)
FXK.scSlam=(f,a)=>{const s=1+a*1.6,al=a<.12?1:1-(a-.12)/.88;scWard(f.x-f.ux*8,f.y-(f.h||16),30*s,38*s,al,a<.4);};
FXK.scWave=(f,a)=>{const ang=Math.atan2(f.uy,f.ux),y=f.y-(f.h||12);ctx.lineCap='round';
  for(let k=0;k<(window.LITE?2:3);k++){const t=a-k*.12;if(t<=0)continue;const r=24+t*130,al=(1-t)*.95;ctx.strokeStyle=rgba(k?SCFX.col:'#ffffff',al);ctx.lineWidth=(7-k*1.5)*(1-t*.6);
    ctx.beginPath();ctx.ellipse(f.x,y,r,r*.6,0,ang-.85,ang+.85);ctx.stroke();}};
FXK.scSparks=(f,a)=>{const rnd2=seeded(f.seed||11),ang=Math.atan2(f.uy,f.ux),y0=f.y-(f.h||16);ctx.lineCap='round';
  for(let i=0;i<fxN(18);i++){const an=ang+(rnd2()-.5)*1.7,sp=90+rnd2()*130,d=sp*a,fall=a*a*40*(.5+rnd2()),x=f.x+Math.cos(an)*d,y=y0+Math.sin(an)*d*.6+fall,tl=8+rnd2()*8;
    ctx.strokeStyle=rgba(i%3?'#fff2c0':'#ffffff',1-a);ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-Math.cos(an)*tl,y-Math.sin(an)*tl*.6-a*4);ctx.stroke();}};
// fired when the charge lands (SKILL_FX.shieldcharge, js/fxskills.js)
function scImpact(l,t){if(!t)return;SCFX.t=-9;const p=proj(P.x,P.y),q=proj(t.x,t.y);let ux=q.x-p.x,uy=q.y-p.y;const n=Math.hypot(ux,uy);
  if(n<2){const tr=SCFX.trail,a=tr[tr.length-1],b=tr[Math.max(0,tr.length-4)];if(a&&b&&a!==b){ux=a.x-b.x;uy=a.y-b.y;}else{ux=1;uy=0;}}
  const m=Math.hypot(ux,uy)||1;ux/=m;uy/=m;const h=fxSz(t)+6;
  fxF({k:'scSlam',x:t.x,y:t.y,ux,uy,h,dur:.5});fxF({k:'scWave',x:t.x,y:t.y,ux,uy,h:h*.6,dur:.5});fxF({k:'scSparks',x:t.x,y:t.y,ux,uy,h,dur:.55});
  fxF({k:'flare',x:t.x,y:t.y,col:'#dfe9ff',r:62,dur:.32,h});fxF({k:'quake',x:t.x,y:t.y,r:60,col:'#5a6478',glow:'#9ec4ff',dust:'#d8c8a8',dur:.6});
  if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.18);}
// mark the start of a charge (a tap charge runs the skill at once and leaps; an aimed charge is a dash shot)
if(typeof SKILLS!=='undefined'&&SKILLS.shieldcharge){const sk=SKILLS.shieldcharge,run=sk.run;sk.run=function(){SCFX.t=now;SCFX.trail.length=0;return run.apply(this,arguments);};}
if(typeof LSHOTS!=='undefined'){const _push=LSHOTS.push;LSHOTS.push=function(...a){for(const s of a)if(s&&s.dash){SCFX.t=now;SCFX.trail.length=0;}return _push.apply(this,a);};}
