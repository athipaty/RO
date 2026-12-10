"use strict";
/* ================= the Shade's skills, each with its own look and sound (v2.3.224, user request) =================
   - Twin Fang: two lightning-quick violet dagger cuts cross into an X on the foe, each leaving a fading afterimage
     blade and a fang-shaped glint, with sparks.
   - Backstab: a trail of shadow afterimages, then a dark thrust from behind: a violet crit star flashes and dark
     shards burst out of the foe.
   - Smoke Step: thick grey-violet smoke billows up round the hero, shadow wisps curl through it and a few dark
     sparkles drift.
   - Venom Edge: a green dripping cut, venom drops splash out, bubbles rise and a small toxic cloud hangs; every
     poison tick after it pops a few more bubbles.
   Sounds are built from plain tones and noise, composed for Sigilheart; they replace the shared chime for these
   skills and follow the Sound effects switch and volume. Lite mode draws fewer bits. */
const shSnd=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;try{fn(AU.ctx.currentTime);}catch(e){}};
// a quick sharp slice: a thin bright hiss with a ringing edge
function shShink(t,v,f){noise({ft:'bandpass',f:f||5200,f2:(f||5200)*.6,dur:.09,vol:.35*v,q:2.5,t});tone({f:(f||5200)*.5,f2:(f||5200)*.42,dur:.12,vol:.05*v,t});}

// ---------- Twin Fang ----------
FXK.shCut=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,L=30,an=f.ang||.8,k=Math.min(1,a/.25),al=a<.35?1:(1-a)/.65,dx=Math.cos(an)*L,dy=Math.sin(an)*L*.8;ctx.lineCap='round';
  // afterimage blade sliding along the cut
  if(a<.4){const p=-1+k*2,bx=f.x+dx*p,by=cy+dy*p;ctx.save();ctx.translate(bx,by);ctx.rotate(Math.atan2(dy,dx));ctx.fillStyle=rgba('#e8e0ff',.6*(1-a/.4));ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-6,-2.4);ctx.lineTo(-6,2.4);ctx.closePath();ctx.fill();ctx.restore();}
  if(!window.LITE){ctx.shadowColor='#b8a0ff';ctx.shadowBlur=10;}for(const [w,c] of [[6,'#8a70e0'],[2,'#ffffff']]){ctx.strokeStyle=rgba(c,al);ctx.lineWidth=w*(1-a*.5);ctx.beginPath();ctx.moveTo(f.x-dx,cy-dy);ctx.lineTo(f.x-dx+dx*2*k,cy-dy+dy*2*k);ctx.stroke();}ctx.shadowBlur=0;
  // a fang-shaped glint where the cut ends
  if(k>=1&&a<.6){const gx=f.x+dx,gy=cy+dy,s=6*(1-(a-.25)/.35);ctx.fillStyle=rgba('#ffffff',.9);ctx.beginPath();ctx.moveTo(gx,gy-s);ctx.lineTo(gx+s*.3,gy);ctx.lineTo(gx,gy+s*1.6);ctx.lineTo(gx-s*.3,gy);ctx.closePath();ctx.fill();}
  const rnd2=seeded(f.seed||151);for(let i=0;i<fxN(5);i++){const sa=an+1.57*(rnd2()>.5?1:-1)+(rnd2()-.5),d=a*(14+rnd2()*14);ctx.fillStyle=rgba('#d8c8ff',1-a);ctx.fillRect(f.x+Math.cos(sa)*d-1,cy+Math.sin(sa)*d-1,2,2);}};
function shTwinFang(t){if(!t)return false;const h=fxSz(t);fxF({k:'shCut',x:t.x,y:t.y,h,ang:.75,dur:.45});fxF({k:'shCut',x:t.x,y:t.y,h,ang:-.75,dur:.45,t0:now+.14,seed:7});
  shSnd(t0=>{shShink(t0,1,5200);shShink(t0+.14,1,6000);tone({f:180,f2:90,dur:.06,vol:.2,t:t0});tone({f:200,f2:100,dur:.06,vol:.2,t:t0+.14});});return true;}

// ---------- Backstab ----------
FXK.shGhosts=(f,a)=>{const n=window.LITE?3:5,al=1-a,q0=typeof fxAt==='function'?fxAt(f,f.x0,f.y0):{x:f.x0,y:f.y0};for(let i=0;i<n;i++){const k=(i+1)/(n+1),x=q0.x+(f.x-q0.x)*k,y=q0.y+(f.y-q0.y)*k,o=al*(.15+.45*k);
  ctx.fillStyle=rgba('#4a3a78',o);ctx.beginPath();ctx.ellipse(x,y-14,7,13,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(x,y-30,6,0,7);ctx.fill();}};
FXK.shThrust=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.2),al=a<.4?1:(1-a)/.6;ctx.lineCap='round';
  if(!window.LITE){ctx.shadowColor='#8a60ff';ctx.shadowBlur=14;}ctx.strokeStyle=rgba('#2a1a48',.8*al);ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(f.x,cy-34);ctx.lineTo(f.x,cy-34+34*k);ctx.stroke();
  ctx.strokeStyle=rgba('#c8b0ff',al);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x,cy-30);ctx.lineTo(f.x,cy-30+30*k);ctx.stroke();ctx.shadowBlur=0;
  if(k>=1){const t=(a-.2)/.8;// crit star
    const s=(12+t*10)*(t<.5?1:(1-t)*2);ctx.fillStyle=rgba('#f0e8ff',1-t);ctx.beginPath();for(let i=0;i<8;i++){const b=i*.785,r=i%2?s*.3:s;ctx.lineTo(f.x+Math.cos(b)*r,cy+Math.sin(b)*r);}ctx.closePath();ctx.fill();
    const rnd2=seeded(f.seed||157);for(let i=0;i<fxN(10);i++){const sa=rnd2()*6.28,d=t*(20+rnd2()*30),x=f.x+Math.cos(sa)*d,y=cy+Math.sin(sa)*d*.8;ctx.fillStyle=rgba(i%2?'#2a1a48':'#8a70e0',1-t);
      ctx.save();ctx.translate(x,y);ctx.rotate(sa);ctx.beginPath();ctx.moveTo(5,0);ctx.lineTo(-3,-2);ctx.lineTo(-3,2);ctx.closePath();ctx.fill();ctx.restore();}}};
function shBackstab(t){if(!t||!P)return false;const h=fxSz(t);fxF({k:'shGhosts',x0:P.x,y0:P.y,x:t.x,y:t.y,dur:.4});fxF({k:'shThrust',x:t.x,y:t.y,h,dur:.6,t0:now+.12});
  shSnd(t0=>{noise({ft:'bandpass',f:500,f2:3000,dur:.14,vol:.35,q:1.5,t:t0});const h2=t0+.12;tone({f:110,f2:40,dur:.2,vol:.55,t:h2});noise({ft:'lowpass',f:1600,f2:300,dur:.12,vol:.35,t:h2});
    shShink(h2,.8,4200);tone({type:'sawtooth',f:300,f2:90,dur:.35,vol:.06,lp:900,t:h2+.03});});return true;}

// ---------- Smoke Step ----------
FXK.shSmoke=(f,a)=>{const rnd2=seeded(f.seed||163),n=fxN(14);for(let i=0;i<n;i++){const an=rnd2()*6.28,sp=10+rnd2()*30,st=rnd2()*.25,k=Math.max(0,(a-st)/(1-st));if(!k)continue;
  const x=f.x+Math.cos(an)*sp*k*1.4,y=f.y-6-k*(20+rnd2()*30)+Math.sin(an)*sp*k*.5,r=8+k*16,al=Math.sin(Math.PI*k)*.55;ctx.fillStyle=rgba(i%3?'#8a8498':'#5a5468',al);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}};
FXK.shWisps=(f,a)=>{const al=Math.sin(Math.PI*a);ctx.lineCap='round';for(let k=0;k<fxN(4);k++){const ph=k*1.57,pts=[];for(let s=0;s<=12;s++){const an=ph+s*.5+a*5,r=12+s*1.6,y=f.y-8-s*3.5-a*10;pts.push([f.x+Math.cos(an)*r,y+Math.sin(an)*r*.3]);}
  ctx.strokeStyle=rgba('#6a5a98',.5*al);ctx.lineWidth=1.8;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();}
  const rnd2=seeded(f.seed||167);for(let i=0;i<fxN(8);i++){const x=f.x+(rnd2()-.5)*60,y=f.y-10-rnd2()*50-a*15,ph=(a*2+rnd2())%1,s=2.4*Math.sin(Math.PI*ph);if(s<.4)continue;
    ctx.fillStyle=rgba('#c8b0ff',al);ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.4,y);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.4,y);ctx.closePath();ctx.fill();}};
function shSmokeStep(){if(!P)return false;const o={x:P.x,y:P.y};fxF({...o,k:'shSmoke',dur:1.2});fxF({...o,k:'shWisps',dur:1});fxF({...o,k:'ring',col:'#8a8498',r:36,dur:.4});
  shSnd(t0=>{noise({ft:'lowpass',f:1800,f2:200,dur:.4,vol:.7,t:t0});noise({ft:'highpass',f:3000,dur:.6,vol:.08,t:t0+.05});tone({f:300,f2:110,dur:.5,vol:.1,t:t0});tone({type:'triangle',f:600,f2:300,dur:.4,vol:.05,t:t0+.08});});return true;}

// ---------- Venom Edge ----------
FXK.shVenomCut=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.2),al=a<.4?1:(1-a)/.6,dx=26,dy=-18;ctx.lineCap='round';
  if(!window.LITE){ctx.shadowColor='#8fd36a';ctx.shadowBlur=10;}for(const [w,c] of [[7,'#3a8a2a'],[3,'#c8ff9a']]){ctx.strokeStyle=rgba(c,al);ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(f.x-dx,cy-dy);ctx.lineTo(f.x-dx+dx*2*k,cy-dy+dy*2*k);ctx.stroke();}ctx.shadowBlur=0;
  // drips running down from the cut
  for(let i=0;i<4;i++){const p=.2+i*.2,x=f.x-dx+dx*2*p,y=cy-dy+dy*2*p,len=Math.max(0,a-.15)*30*(1+i%2*.5);if(len<=0)continue;ctx.strokeStyle=rgba('#7fd35a',al);ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+len);ctx.stroke();
    ctx.fillStyle=rgba('#7fd35a',al);ctx.beginPath();ctx.arc(x,y+len+1.5,2,0,7);ctx.fill();}
  const rnd2=seeded(f.seed||173);for(let i=0;i<fxN(8);i++){const an=-1.57+(rnd2()-.5)*3,d=a*(20+rnd2()*24),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d+a*a*40;ctx.fillStyle=rgba('#8fd36a',1-a);ctx.beginPath();ctx.arc(x,y,2+rnd2()*1.5,0,7);ctx.fill();}};
FXK.shBubbles=(f,a)=>{const rnd2=seeded(f.seed||179),h=f.h||14;for(let i=0;i<fxN(f.n||8);i++){const st=rnd2()*.5,k=(a-st)/.5;if(k<=0||k>=1)continue;const x=f.x+(rnd2()-.5)*30+Math.sin(k*8+i)*3,y=f.y-h*.4-k*(30+rnd2()*20),r=2+rnd2()*3;
  if(k>.9){ctx.strokeStyle=rgba('#c8ff9a',(1-k)*8);ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r*1.8,0,7);ctx.stroke();continue;}
  ctx.fillStyle=rgba('#7fd35a',.35);ctx.strokeStyle=rgba('#c8ff9a',.9);ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.fillRect(x-r*.5,y-r*.5,1.2,1.2);}};
FXK.shCloud=(f,a)=>{if(window.LITE)return;const rnd2=seeded(f.seed||181),al=Math.sin(Math.PI*a)*.35;for(let i=0;i<6;i++){const x=f.x+(rnd2()-.5)*40+Math.sin(a*3+i)*4,y=f.y-(f.h||14)*.5-rnd2()*16-a*6;
  ctx.fillStyle=rgba(i%2?'#5aa040':'#3a7a2a',al);ctx.beginPath();ctx.arc(x,y,9+rnd2()*6+a*6,0,7);ctx.fill();}};
function shVenomEdge(t){if(!t)return false;const h=fxSz(t),o={x:t.x,y:t.y,h};fxF({...o,k:'shVenomCut',dur:.7});fxF({...o,k:'shBubbles',dur:1.1,t0:now+.15});fxF({...o,k:'shCloud',dur:1.2,t0:now+.1});
  shSnd(t0=>{noise({ft:'bandpass',f:1800,f2:900,dur:.12,vol:.4,q:1.5,t:t0});tone({f:160,f2:70,dur:.1,vol:.3,t:t0});
    for(let i=0;i<6;i++){const s=t0+.15+i*.07+Math.random()*.04;tone({f:500+Math.random()*400,f2:1100+Math.random()*500,dur:.05,vol:.07,t:s});}noise({ft:'lowpass',f:700,dur:.4,vol:.08,t:t0+.1});});return true;}
// each poison tick pops a few bubbles with a small bubbling sound
function shVenomTick(t){if(!t||t.dead)return;fxF({k:'shBubbles',x:t.x,y:t.y,h:fxSz(t),n:5,dur:.7});shSnd(t0=>{for(let i=0;i<3;i++)tone({f:600+Math.random()*300,f2:1300,dur:.05,vol:.06,t:t0+i*.06});});}

// ---------- hooking them in ----------
if(typeof WD_SND!=='undefined')Object.assign(WD_SND,{twinfang:()=>{},backstab:()=>{},smokestep:()=>{},venomedge:()=>{}}); // their own sounds play with the effect
if(SKILLS.venomedge){const _r=SKILLS.venomedge.run;SKILLS.venomedge.run=function(l,t){const r=_r.apply(this,arguments);
  for(let k=1;k<=3;k++)setTimeout(()=>{if(t&&!t.dead&&P&&!P.dead)shVenomTick(t);},k*1000+5);return r;};}
