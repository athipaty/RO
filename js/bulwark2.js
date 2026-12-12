"use strict";
/* ================= Iron Body and War Cry look heavier (v2.3.341, user request; the damage is unchanged) =================
   Shield Charge is left as it was. The other two keep their own effect (js/bulwarkfx.js) and gain weight around it:
   - Iron Body: steel shards fly in from all round and lock onto the hero under a silver dome of light with a hex
     pattern; the stomp cracks the ground in a ring and blows dust out; while it lasts, a steel sheen sweeps over the
     hero now and then, three steel plates orbit the hero and a ring of hex links turns at the feet.
   - War Cry: a red pulse at the edges of the screen, red-gold flames rise round the hero, the roar cracks the ground
     and blows a heavy shockwave out, and a red line flicks from each monster it turns back to the hero.
     While it lasts (30 s): a pulsing red-gold glow and low flames behind the hero, embers rising and a burning ring at the feet.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function bw2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function bw2Flash(col,al){if(typeof ts2Flash==='function')ts2Flash(col,al);}
function bw2Cracks(x,y,R,k,seed,col,w){const r=seeded(seed);ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.lineCap='round';
  for(let i=0;i<8;i++){const an=i/8*6.283+r()*.4;let px=x,py=y;ctx.beginPath();ctx.moveTo(px,py);const L=R*Math.min(1,k)*(.7+r()*.5);
    for(let s=1;s<=4;s++){px=x+Math.cos(an+(r()-.5)*.5)*L*s/4;py=y+Math.sin(an+(r()-.5)*.5)*L*s/4*.42;ctx.lineTo(px,py);}ctx.stroke();}}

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
// while the buffs last (Iron Body 60 s, War Cry 30 s) the hero shows them: drawn behind and in front of the hero
const bw2On=k=>P&&!P.dead&&P.buffs&&P.buffs[k]&&P.buffs[k].until>now;
const bw2Fade=k=>{const b=P.buffs[k],left=b.until-now;return Math.min(1,left/1.5);}; // fades out in the last 1.5 s
function bw2Plate(x,y,s,al,tilt){ctx.save();ctx.translate(x,y);ctx.scale(Math.abs(Math.cos(tilt))*.7+.3,1);ctx.beginPath();for(let i=0;i<6;i++){const an=i*1.047+.52;ctx.lineTo(Math.cos(an)*s,Math.sin(an)*s);}ctx.closePath();
  ctx.fillStyle=`rgba(214,224,240,${.85*al})`;ctx.strokeStyle=`rgba(90,100,120,${al})`;ctx.lineWidth=1;ctx.fill();ctx.stroke();ctx.fillStyle=`rgba(255,255,255,${.7*al})`;ctx.fillRect(-s*.35,-s*.55,s*.3,s*.5);ctx.restore();}
function bw2Buffs(front){const x=P.x,y=P.y;
  if(bw2On('warcry')){const al=bw2Fade('warcry'),pu=.5+.5*Math.sin(now*5);
    if(!front){// a pulsing red-gold glow on the ground and low flames behind the hero
      ctx.save();ctx.translate(x,y);ctx.scale(1,.42);const g=ctx.createRadialGradient(0,0,4,0,0,34);g.addColorStop(0,`rgba(255,120,40,${(.5+.2*pu)*al})`);g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fill();ctx.restore();
      // a red-gold glow behind the body, so the hero stands out lit by rage
      {const g2=ctx.createRadialGradient(x,y-24,4,x,y-24,32);g2.addColorStop(0,`rgba(255,150,60,${(.38+.12*pu)*al})`);g2.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(x,y-24,32,0,7);ctx.fill();}
      for(let i=0;i<7;i++){const an=Math.PI+i/6*Math.PI,fx0=x+Math.cos(an)*19,fy=y+Math.sin(an)*7,h=(26+9*Math.sin(now*7+i*1.9))*al;
        ctx.fillStyle=i%2?`rgba(255,80,30,${.75*al})`:`rgba(255,190,70,${.8*al})`;ctx.beginPath();ctx.moveTo(fx0-4.5,fy);ctx.quadraticCurveTo(fx0-2,fy-h*.6,fx0+Math.sin(now*8+i)*2.5,fy-h);ctx.quadraticCurveTo(fx0+2,fy-h*.6,fx0+4.5,fy);ctx.fill();}}
    else{// embers rising off the hero and a thin burning ring at the feet
      for(let i=0;i<12;i++){const ph=(now*.8+i/12)%1,ex=x+Math.sin(i*2.3+now*1.5)*17*(1-ph*.3),ey=y-4-ph*60;ctx.fillStyle=`rgba(255,${170+((i*40)%85)},70,${(1-ph)*al})`;ctx.beginPath();ctx.arc(ex,ey,2.2+(i%3)*.7,0,7);ctx.fill();}
      ctx.strokeStyle=`rgba(255,110,50,${(.7+.3*pu)*al})`;ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(x,y,22+pu*2,9+pu,0,0,7);ctx.stroke();}}
  if(bw2On('ironbody')){const al=bw2Fade('ironbody');
    // three steel plates orbit the hero at chest height: the back half behind the hero, the front half in front
    for(let i=0;i<3;i++){const an=now*1.6+i*2.094,sn=Math.sin(an);if((sn>0)!==front)continue;bw2Plate(x+Math.cos(an)*25,y-26+sn*7,6.5,al*(front?1:.75),an);}
    if(!front){// a cool silver glow behind the body
      const g=ctx.createRadialGradient(x,y-24,4,x,y-24,32);g.addColorStop(0,`rgba(225,235,255,${.4*al})`);g.addColorStop(1,'rgba(180,200,240,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y-24,32,0,7);ctx.fill();}
    if(front){// a turning ring of hex links at the feet
      for(let i=0;i<12;i++){const an=now*.8+i*.5236;ctx.fillStyle=`rgba(225,235,252,${(.7+.3*Math.sin(now*3+i))*al})`;ctx.strokeStyle=`rgba(90,100,125,${.8*al})`;ctx.lineWidth=.8;ctx.beginPath();const px=x+Math.cos(an)*24,py=y+Math.sin(an)*9.5;for(let j=0;j<6;j++){const b=j*1.047;ctx.lineTo(px+Math.cos(b)*3.2,py+Math.sin(b)*1.9);}ctx.closePath();ctx.fill();ctx.stroke();}
      // a strong steel sheen sweeping over the hero now and then
      const ph=(now%2.2)/2.2;if(ph<.3){const s=ph/.3,sx=x-18+s*36;const g=ctx.createLinearGradient(sx-7,0,sx+7,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,`rgba(240,246,255,${.8*al})`);g.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(sx,y-24,7,24,0,0,7);ctx.fill();}}}}
{const _dp=drawPlayer;drawPlayer=function(p){const me=p===P&&P&&!P.dead;if(me)try{bw2Buffs(false);}catch(e){}const r=_dp.apply(this,arguments);if(me)try{bw2Buffs(true);}catch(e){}return r;};}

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
