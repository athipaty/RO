"use strict";
/* ================= the ranger family (Ranger, Sharpshooter, Falconer, Deadeye, Skywarden) with more effect (v2.3.353, user request; the damage is unchanged) =================
   Each skill keeps its own effect and gains more around it:
   - arrows that land kick up dust, throw splinters and leave shafts stuck in the ground; big volleys darken the
     ground with their shadow first and shake the screen as they land;
   - the falcon's strikes burst in feathers and claw marks with a wind ring; its dives leave a dusty crater;
   - the sharp shots pierce on through the foe in a line of light; the gold headshot and the horizon shot flare;
   - Hawk Eye, Eagle's Call and Sky Dominion each get a look while they last (a turning sight ring at the feet,
     feathers circling, a ring of wind).
   The hits are found as their own effect appears (the shots keep their hit handlers from load time), so the extra
   lands at the same moment. Original drawings and sounds, made for Sigilheart. No canvas filters. */
function rg2Stuck(x,y,ang,al,col){const dx=Math.cos(ang),dy=Math.sin(ang);ctx.lineCap='round';ctx.strokeStyle=rgba('#6a4a2a',al);ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dx*14,y-dy*14);ctx.stroke();
  ctx.fillStyle=rgba(col||'#e8e0d0',al);ctx.beginPath();ctx.moveTo(x-dx*14,y-dy*14);ctx.lineTo(x-dx*18-dy*3,y-dy*18+dx*3);ctx.lineTo(x-dx*11,y-dy*11);ctx.lineTo(x-dx*18+dy*3,y-dy*18-dx*3);ctx.closePath();ctx.fill();}
function rg2Dust(x,y,k,n,seed,R,al,col){const r=seeded(seed);for(let i=0;i<n;i++){const an=r()*6.283,d=R*(.3+r()*.7)*k;ctx.fillStyle=rgba(col||'#c8b088',.4*(1-k)*al);ctx.beginPath();ctx.arc(x+Math.cos(an)*d,y+Math.sin(an)*d*.42-k*10,5+k*10*(.6+r()*.6),0,7);ctx.fill();}}
function rg2Splinters(x,y,k,n,seed,v,al){const r=seeded(seed);for(let i=0;i<n;i++){const an=-Math.PI/2+(r()-.5)*2.8,s=v*(.5+r()*.6),px=x+Math.cos(an)*s*k,py=y+Math.sin(an)*s*k+120*k*k;
  ctx.save();ctx.translate(px,py);ctx.rotate(an+k*9*(i%2?1:-1));ctx.fillStyle=rgba(i%3?'#a87a48':'#e8d8a8',al*(1-k));ctx.fillRect(-3,-.8,6,1.6);ctx.restore();}}
function rg2Feather(x,y,rot,s,al,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=rgba(col||'#8a6a4a',al);ctx.beginPath();ctx.ellipse(0,0,s*.35,s,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#f0e0c8',al*.8);ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(0,s*1.2);ctx.stroke();ctx.restore();}
function rg2FeatherBurst(x,y,k,n,seed,v,al){const r=seeded(seed);for(let i=0;i<n;i++){const an=r()*6.283,s=v*(.5+r()*.6),px=x+Math.cos(an)*s*Math.min(1,k*1.6),py=y+Math.sin(an)*s*.6*Math.min(1,k*1.6)+40*k*k;
  rg2Feather(px+Math.sin(k*8+i)*5,py,Math.sin(k*6+i)*1.2,5,al*(1-k),i%3?'#8a6a4a':'#f0e8d8');}}
function rg2Claws(x,y,k,al,s){ctx.lineCap='round';for(let i=-1;i<=1;i++){const q=Math.min(1,k*4);ctx.strokeStyle=rgba('#fff4e0',al*(1-k));ctx.lineWidth=3*(s||1);ctx.beginPath();
  ctx.moveTo(x-18*(s||1)+i*9,y-20*(s||1));ctx.lineTo(x-18*(s||1)+i*9+36*(s||1)*q,y-20*(s||1)+34*(s||1)*q);ctx.stroke();}}
function rg2Wind(x,y,R,k,al,col){for(let i=0;i<3;i++){const r=R*(.4+i*.25)*(.6+k*.5),a0=k*5+i*2;ctx.strokeStyle=rgba(col||'#e8f4ff',.6*al*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,r,r*.42,0,a0,a0+2.2);ctx.stroke();}}

// ---------------- arrows landing (Arrow Rain, Volley, Arrow Storm) ----------------
FXK.rg2Rain=(f,a)=>{const R=f.r||110,T=f.dur||1.6,land=(f.land||.4)/T,al=a<.85?1:(1-a)/.15;
  // the volley's shadow on the ground before it lands
  if(a<land){const q=a/land;ctx.fillStyle=rgba('#1a1408',.13*q);ctx.beginPath();ctx.ellipse(f.x,f.y,R*(1.3-q*.3),R*.45*(1.3-q*.3),0,0,7);ctx.fill();return;}
  const k=(a-land)/(1-land),r=seeded(f.seed||1901);
  rg2Dust(f.x,f.y,Math.min(1,k*1.5),fxN(f.big?16:10),(f.seed||1901)+1,R,al);
  for(let i=0;i<fxN(f.big?22:14);i++){const an=r()*6.283,d=Math.sqrt(r())*R,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42,st=r()*.25;if(k<st)continue;
    rg2Stuck(x,y,Math.PI/2+(r()-.5)*.6-.35*(f.dir||1),al,f.col);if(k-st<.15)rg2Splinters(x,y,(k-st)/.15,3,i+7,30,1);}
  fg2Ring(f.x,f.y,k/.4,R*1.3,'#e8d8a8',f.big?9:6);};
const rg2Rain=(x,y,R,land,big,col)=>{fxF({k:'rg2Rain',x,y,r:R,land,big,col,dir:P&&x<P.x?-1:1,dur:land+1.4});setTimeout(()=>{fg2Shake(big?.3:.15);},land*1000);
  fxSnd(t0=>{for(let i=0;i<(big?10:6);i++)noise({ft:'bandpass',f:900+((i*37)%5)*200,dur:.05,vol:.12,q:3,t:t0+land+i*.04});tone({f:70,f2:40,dur:.25,vol:big?.35:.2,t:t0+land});});};
sf2Wrap('rgArrowRain',(x,y)=>{if(x==null)return;rg2Rain(x,y,110,.45,false);});
sf2Wrap('spVolley',(x,y)=>{if(x==null)return;rg2Rain(x,y,100,.4,false,'#c8f08a');});
sf2Wrap('deArrowStorm',(x,y)=>{if(x==null)return;fxF({k:'rg2Storm',x,y,r:170,dur:1.6});rg2Rain(x,y,170,.5,true,'#fff0b0');});
FXK.rg2Storm=(f,a)=>{const R=f.r||170,al=a<.15?a/.15:a>.6?(1-a)/.4:1;  for(let i=0;i<10;i++){const t=(a*3+i/10)%1,x=f.x-R+((i*53)%10)/10*R*2+t*60,y=f.y-160+t*150;ctx.strokeStyle=rgba('#e8e0c8',.5*al*(1-t));ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-14,y-24);ctx.stroke();}};

// ---------------- Hawk Eye ----------------
FXK.rg2Hawk=(f,a)=>{const al=a<.15?a/.15:(1-a);rg2Wind(f.x,f.y,90,a,1);fg2Glow(f.x,f.y-30,50,.35*al,'#ffe08a');
  const R=60-a*30;ctx.strokeStyle=rgba('#ffd870',.9*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke();
  for(let i=0;i<4;i++){const an=i*1.571+a*2;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*R*.75,f.y+Math.sin(an)*R*.75*.42);ctx.lineTo(f.x+Math.cos(an)*R*1.2,f.y+Math.sin(an)*R*1.2*.42);ctx.stroke();}};
sf2Wrap('rgHawkEye',()=>{fxF({k:'rg2Hawk',x:P.x,y:P.y,o:P,dur:1.3});});

// ---------------- Eagle's Call / Sky Dominion ----------------
FXK.rg2Call=(f,a)=>{const al=a<.12?a/.12:(1-a);rg2Wind(f.x,f.y-10,110,a,1);fg2Glow(f.x,f.y-30,60,.3*al,'#fff2d8');
  rg2FeatherBurst(f.x,f.y-50,a,fxN(14),f.seed||1911,90,1);fg2Ring(f.x,f.y,a/.5,130,'#f0e0c0',7);};
sf2Wrap('wsEagleCall',()=>{fxF({k:'rg2Call',x:P.x,y:P.y,o:P,dur:1.4});fg2Shake(.1);});
FXK.rg2Dom=(f,a)=>{const al=a<.12?a/.12:(1-a);for(let i=0;i<5;i++)rg2Wind(f.x,f.y-i*14,70+i*12,(a+i*.1)%1,al,'#d8eeff');fg2Glow(f.x,f.y-40,70,.16*al,'#a8d8ff');
  rg2FeatherBurst(f.x,f.y-40,a,fxN(12),f.seed||1921,110,1);fg2Ring(f.x,f.y,a/.5,150,'#a8d8ff',8);};
sf2Wrap('swSkyDominion',()=>{fxF({k:'rg2Dom',x:P.x,y:P.y,o:P,dur:1.5});fg2Shake(.15);});

// ---------------- the falcon's strikes ----------------
FXK.rg2Talon=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,al=a<.6?1:(1-a)/.4;fg2Glow(f.x,cy,40,.45*(1-a),'#fff2d8');rg2Claws(f.x,cy,a,1,f.s||1);
  rg2FeatherBurst(f.x,cy,a,fxN(10),f.seed||1931,70*(f.s||1),1);rg2Dust(f.x,f.y,a,fxN(6),(f.seed||1931)+1,40*(f.s||1),al);fg2Ring(f.x,f.y,a/.5,90*(f.s||1),'#f0e0c0',7);};
sf2Wrap('fcStrike',t=>{if(!t)return;fxF({k:'rg2Talon',x:t.x,y:t.y,h:fxSz(t),dur:.8,t0:now+.16});setTimeout(()=>{fg2Shake(.12);fg2Stop(30);},160);});
FXK.rg2Crater=(f,a)=>{const R=f.r||90,al=a<.7?1:(1-a)/.3,sd=f.seed||1941,r=seeded(sd);
  // cracks run out from the point of impact and a ring of earth is thrown up round it
  {const g=Math.min(1,a*4),rc=seeded(sd+3);ctx.lineCap='round';ctx.lineJoin='round';
    for(let i=0;i<7;i++){const an=i/7*6.283+rc()*.6,L=R*(.35+rc()*.25)*g;let px=f.x+Math.cos(an)*R*.18,py=f.y+Math.sin(an)*R*.08;
      ctx.beginPath();ctx.moveTo(px,py);for(let k=1;k<=3;k++){const b=an+(rc()-.5)*.7;px+=Math.cos(b)*L/3;py+=Math.sin(b)*L/3*.42;ctx.lineTo(px,py);}
      ctx.strokeStyle=rgba('#3a2814',.45*al);ctx.lineWidth=1.8;ctx.stroke();ctx.strokeStyle=rgba('#e8d0a0',.35*al);ctx.lineWidth=.7;ctx.stroke();}}
  ctx.strokeStyle=rgba('#6a4a2a',.45*al);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.5,R*.21,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(12);i++){const an=i/12*6.283+r()*.4,x=f.x+Math.cos(an)*R*.5,y=f.y+Math.sin(an)*R*.21,sz=3+r()*3;ctx.fillStyle=rgba(i%2?'#7a5a3a':'#a8885a',.8*al);
    ctx.beginPath();ctx.moveTo(x-sz,y+1);ctx.lineTo(x-sz*.3,y-sz*1.1);ctx.lineTo(x+sz,y+1);ctx.closePath();ctx.fill();}
  // clods of earth fly up and fall back
  const q=Math.min(1,a*1.6);for(let i=0;i<fxN(10);i++){const an=r()*6.283,v=R*(.5+r()*.6),x=f.x+Math.cos(an)*v*q,y=f.y+Math.sin(an)*v*.42*q-(90+r()*50)*q+150*q*q;
    if(q<1){ctx.fillStyle=rgba(i%2?'#6a4a2a':'#9a7a50',al);ctx.beginPath();ctx.arc(x,y,2+r()*2.5,0,7);ctx.fill();}}
  rg2Dust(f.x,f.y,Math.min(1,a*1.4),fxN(14),sd,R*1.2,1);rg2FeatherBurst(f.x,f.y-20,a,fxN(14),sd+1,R*1.1,1);
  fg2Ring(f.x,f.y,a/.4,R*1.6,'#f0e0c0',10);fg2Ring(f.x,f.y,(a-.1)/.5,R*1.9,'#8a6a4a',6);};
sf2Wrap('fcDive',(x,y)=>{if(x==null)return;fxF({k:'rg2Crater',x,y,r:90,dur:1.2,t0:now+.55});setTimeout(()=>fg2Stop(40),550);});
sf2Wrap('swSkyfall',t=>{if(!t)return;fxF({k:'rg2Crater',x:t.x,y:t.y,r:110,dur:1.3,t0:now+.12});fxF({k:'rg2Talon',x:t.x,y:t.y,h:fxSz(t),s:1.5,dur:.9,t0:now+.12});setTimeout(()=>{fg2Shake(.3);fg2Stop(55);},120);});
FXK.rg2Twister=(f,a)=>{const R=f.r||140,al=a<.15?a/.15:a>.7?(1-a)/.3:1;
  for(let i=0;i<7;i++){const y=f.y-i*16,r=R*(.25+i*.1),a0=now*6+i;ctx.strokeStyle=rgba(i%2?'#f0e8d8':'#c8b8a0',.55*al);ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(f.x,y,r,r*.3,0,a0,a0+3.6);ctx.stroke();}
  const r=seeded(f.seed||1951);for(let i=0;i<fxN(16);i++){const an=now*5+r()*6.283,d=R*(.2+r()*.7),h=r()*100;rg2Feather(f.x+Math.cos(an)*d,f.y-h+Math.sin(an)*d*.3,an,5,al,i%3?'#8a6a4a':'#f0e8d8');}
  for(let i=0;i<4;i++){const t=(a*3+i/4)%1,an=i*1.6;rg2Claws(f.x+Math.cos(an)*R*.5,f.y-20+Math.sin(an)*R*.2,t,al*.8,.8);}
  rg2Dust(f.x,f.y,a,fxN(10),(f.seed||1951)+1,R,al);};
sf2Wrap('swTalonStorm',(x,y)=>{if(x==null)return;fxF({k:'rg2Twister',x,y,r:140,dur:1.4});fg2Shake(.2);});

// ---------------- Thorn Snare ----------------
FXK.rg2Thorns=(f,a)=>{const al=a<.7?1:(1-a)/.3,g=Math.min(1,a/.25),r=seeded(f.seed||1961);
  for(let i=0;i<8;i++){const an=i/8*6.283+r()*.3,x=f.x+Math.cos(an)*26,y=f.y+Math.sin(an)*10,h=(20+r()*14)*g;ctx.strokeStyle=rgba('#4a6a2a',al);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(an)*10,y-h*.6,x+Math.cos(an)*4,y-h);ctx.stroke();
    ctx.fillStyle=rgba('#7aa04a',al);ctx.beginPath();ctx.ellipse(x+Math.cos(an)*6,y-h*.5,4,2,an,0,7);ctx.fill();}
  for(let i=0;i<fxN(8);i++){const an=r()*6.283,q=Math.min(1,a*1.4);rg2Feather(f.x+Math.cos(an)*40*q,f.y-10+Math.sin(an)*20*q-20*q+30*q*q,an+a*4,4,al*(1-q),'#7aa04a');}
  rg2Dust(f.x,f.y,Math.min(1,a*2),5,(f.seed||1961)+1,34,al,'#8a7a5a');fg2Ring(f.x,f.y,a/.5,60,'#7aa04a',6);};
sf2Wrap('gfThornSnare',(x,y)=>{if(x==null)return;fxF({k:'rg2Thorns',x,y,dur:1.3});});

// ---------------- the hits, found as their own effect appears ----------------
FXK.rg2Hit=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,s=f.s||1,al=1-a,an=f.ang!=null?f.ang:(f.dir||1)<0?Math.PI:0;
  // the line of light runs on along the arrow's own path as it shows on screen
  if(f.line){const L=150*s*Math.min(1,a*5);ctx.save();ctx.translate(f.x,cy);ctx.rotate(an);const g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,rgba(f.col||'#fff2c0',.9*al));g.addColorStop(1,rgba(f.col||'#fff2c0',0));
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-4*s);ctx.lineTo(L,0);ctx.lineTo(0,4*s);ctx.closePath();ctx.fill();ctx.restore();}
  fg2Glow(f.x,cy,30*s,.6*al,f.col||'#fff2c0');rg2Splinters(f.x,cy,a,fxN(6),f.seed||1971,50*s,1);rg2Dust(f.x,f.y,a,4,(f.seed||1971)+1,24*s,1);
  if(f.star)sh2Star(f.x,cy,26*s*(1-a*.6),al,'#fffbe0');fg2Ring(f.x,f.y,a/.6,60*s,f.col||'#e8d8a8',5*s);};
// the screen angle from the hero to a point (the map is drawn at a slant: see proj in render.js)
const rg2Ang=e=>{if(!P)return 0;const dx=e.x-P.x,dy=e.y-P.y;return Math.atan2((dx+dy)/2,dx-dy);};
const RG2_ON={
  rgPierce:e=>fxF({k:'rg2Hit',x:e.x,y:e.y,h:e.h,ang:rg2Ang(e),s:.8,dur:.45,t0:e.t0}),
  spBore:e=>{fxF({k:'rg2Hit',x:e.x,y:e.y,h:e.h,ang:rg2Ang(e),s:1.2,line:true,col:'#d8f8a8',dur:.6,t0:e.t0});fg2Shake(.12);},
  spPips:e=>fxF({k:'rg2Hit',x:e.x,y:e.y,h:e.h,ang:rg2Ang(e),s:.7,col:'#c8f08a',dur:.4,t0:e.t0}),
  dePin:e=>{fxF({k:'rg2Hit',x:e.x,y:e.y,h:e.h,ang:rg2Ang(e),s:e.gold?1.6:1,line:true,star:true,col:e.gold?'#ffd84a':'#fff0b0',dur:.7,t0:e.t0});if(e.gold){fg2Stop(50);fg2Flash('#fff0b0',.15);}},
  deFlare:e=>{const p=e.pow||.6;fxF({k:'rg2Hit',x:e.x,y:e.y,h:e.h,ang:rg2Ang(e),s:1+p,line:true,star:true,col:'#ffb84a',dur:.8,t0:e.t0});fg2Shake(.1+p*.2);fg2Stop(30+p*30);}};
{const _uf=updateFx;updateFx=function(){const r=_uf.apply(this,arguments);try{for(const e of fx)if(!e._rg2&&RG2_ON[e.k]){e._rg2=1;RG2_ON[e.k](e);}}catch(e){}return r;};}

// ---------------- while Hawk Eye / Eagle's Call / Sky Dominion last ----------------
{const _dp=drawPlayer;drawPlayer=function(p){const B=p===P&&P&&!P.dead&&P.buffs;if(!B)return _dp.apply(this,arguments);
  const lv=id=>{const b=B[id];return b&&b.until>now?Math.min(1,(b.until-now)/1.5):0;};const he=lv('hawkeye'),ec=lv('eaglecall'),sd=lv('skydominion');
  if(!he&&!ec&&!sd)return _dp.apply(this,arguments);
  try{if(he){const R=24;ctx.strokeStyle=rgba('#ffd870',.55*he);ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(P.x,P.y,R,R*.42,0,0,7);ctx.stroke();
      for(let i=0;i<4;i++){const an=i*1.571+now*.7;ctx.beginPath();ctx.moveTo(P.x+Math.cos(an)*R*.8,P.y+Math.sin(an)*R*.34);ctx.lineTo(P.x+Math.cos(an)*R*1.25,P.y+Math.sin(an)*R*.52);ctx.stroke();}}
    if(sd)for(let i=0;i<2;i++){const r=26+i*6,a0=now*(3+i)+i*3;ctx.strokeStyle=rgba('#d8eeff',.5*sd);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(P.x,P.y-6-i*8,r,r*.38,0,a0,a0+2);ctx.stroke();}}catch(e){}
  const r=_dp.apply(this,arguments);
  try{if(ec)for(let i=0;i<2;i++){const an=now*1.3+i*3.14,s=Math.sin(an);rg2Feather(P.x+Math.cos(an)*24,P.y-30+s*8+Math.sin(now*2+i)*3,an*.5,4.5,.85*ec*(s>0?1:.6),i?'#f0e8d8':'#8a6a4a');}}catch(e){}
  return r;};}
