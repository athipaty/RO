"use strict";
/* ================= the rest of the Shade family with more effect (v2.3.351, user request; the damage is unchanged) =================
   Each skill keeps its own effect (js/nightbladefx.js, js/venomancerfx.js, js/wildstalkerfx.js, js/phantomfx.js,
   js/shademasterfx.js) and gains more around it (helpers from js/forge2.js and js/shadeheavy.js):
   Nightblade
   - Mortal Cut: a huge crimson slash with a dark core rips through, a red flash, a crit star and red shards.
   - Killing Intent: a crimson pillar and shockwave. While it lasts: a red glow and a pulsing red ring, with red
     streaks rising off the hero.
   - Fan of Blades: twelve blades fly out in a ring with trails, a shockwave rolls after them.
   - Shadow Double: a dark ripple and violet smoke where the double peels off.
   Venomancer
   - Toxic Fang: two big green fangs snap shut, venom splashes and a puddle bubbles.
   - Miasma: a thick ring of green fog rolls out and the ground stays stained under the cloud.
   - Venom Coat: a green splash over the hero. While it lasts: venom drips off the hero and a green ring glints.
   - Plague Burst: a green flash, geysers of green fire, flying shards and two shockwaves.
   - Mirage: mirror shards burst. While it lasts: two faint copies of the hero sway at the sides.
   Soulreaper
   - Death Mark: a crimson sigil burns on the ground under the target with a red light pillar and drifting ash.
   - Reaper's Harvest: a dark red ground ring cracks open, a red flash and shockwaves, with a jolt.
   - Eclipse Veil: a dark flash and corona rays. While it lasts: a dark halo with a burning corona turns behind the
     hero, who is a little see-through.
   Plaguelord
   - Death Bloom: petals and spores burst out of the wound with a lime glow and a ring.
   - Pestilence: green geysers bubble up over the cursed ground the whole time, under a glowing rim.
   - Blight Nova: a green flash, a black scorch, a ring of tall thorns and two shockwaves, with a hit-stop.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
const sf2Wrap=(name,fn)=>{const o=window[name];if(typeof o!=='function')return;window[name]=function(){const r=o.apply(this,arguments);try{if(r!==false)fn.apply(this,arguments);}catch(e){}return r;};};
function sf2Puff(x,y,s,col,al){ctx.fillStyle=rgba(col,al);ctx.beginPath();ctx.arc(x,y,s,0,7);ctx.fill();}
function sf2Slash(x,y,L,ang,k,c1,c2,w){const dx=Math.cos(ang)*L,dy=Math.sin(ang)*L,x0=x-dx,y0=y-dy,x1=x0+2*dx*k,y1=y0+2*dy*k;ctx.lineCap='round';
  ctx.strokeStyle=c1;ctx.lineWidth=w*2.4;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();ctx.strokeStyle=c2;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}

// ================= Nightblade =================
FXK.sf2Mortal=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.15),al=a<.3?1:(1-a)/.7;
  sf2Slash(f.x,cy,70,-.55,k,rgba('#7a0a20',.7*al),rgba('#ff5a7a',al),5);sf2Slash(f.x,cy,70,-.55,k,'rgba(0,0,0,0)',rgba('#ffffff',al),1.6);
  if(a<.15)return;const q=(a-.15)/.85;if(q<.07)fg2Flash('#ff3a5a',.2*(1-q/.07));
  fg2Glow(f.x,cy,64,.6*(1-q),'#ff3a5a');sh2Star(f.x,cy,34*(1-q*.6),1-q,'#ffe0e6');sh2Burst(f.x,cy,q,fxN(14),f.seed||1301,'#ff5a7a',110,1);
  fg2Ring(f.x,f.y,q/.5,130,'#ff5a7a',8);};
sf2Wrap('nbMortalCut',t=>{if(!t)return;fxF({k:'sf2Mortal',x:t.x,y:t.y,h:fxSz(t),dur:.9});fg2Shake(.22);fg2Stop(50);});

FXK.sf2Intent=(f,a)=>{const al=a<.1?a/.1:(1-a);const w=22*(1-a*.5);const g=ctx.createLinearGradient(f.x,f.y-200,f.x,f.y);g.addColorStop(0,rgba('#ff3a5a',0));g.addColorStop(1,rgba('#ff3a5a',.55*al));
  ctx.fillStyle=g;ctx.fillRect(f.x-w,f.y-200,w*2,200);fg2Glow(f.x,f.y-24,60,.45*al,'#ff3a5a');
  fg2Ring(f.x,f.y,a/.5,140,'#ff5a7a',8);fg2Ring(f.x,f.y,(a-.12)/.55,170,'#2a0810',6);};
sf2Wrap('nbKillingIntent',()=>{fxF({k:'sf2Intent',x:P.x,y:P.y,o:P,dur:1.1});fg2Shake(.15);});

FXK.sf2Fan=(f,a)=>{const n=12,R=150;for(let i=0;i<n;i++){const an=i/n*6.283,d=R*Math.min(1,a/.55),al=a<.55?1:(1-a)/.45,x=f.x+Math.cos(an)*d,y=f.y-14+Math.sin(an)*d*.5;
    ctx.strokeStyle=rgba('#ff7a8a',.5*al);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*d*.4,f.y-14+Math.sin(an)*d*.2);ctx.lineTo(x,y);ctx.stroke();
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(Math.sin(an)*.5,Math.cos(an)));ctx.fillStyle=rgba('#f0e8f0',al);ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-4,-3);ctx.lineTo(-4,3);ctx.closePath();ctx.fill();
    ctx.fillStyle=rgba('#5a1a2a',al);ctx.fillRect(-9,-1.6,5,3.2);ctx.restore();}
  fg2Ring(f.x,f.y,(a-.1)/.6,170,'#ff5a7a',8);};
sf2Wrap('nbFanOfBlades',()=>{fxF({k:'sf2Fan',x:P.x,y:P.y,dur:.8});fg2Shake(.15);});

FXK.sf2Ripple=(f,a)=>{const al=1-a;fg2Ring(f.x,f.y,a/.6,90,'#8890c8',7);fg2Ring(f.x,f.y,(a-.15)/.6,110,'#2a2040',5);
  for(let i=0;i<8;i++){const an=i*.785,d=14+a*40;sf2Puff(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.4-a*16,7+a*9,i%2?'#4a3a68':'#2a2040',.45*al);}};
sf2Wrap('nbShadowDouble',()=>{fxF({k:'sf2Ripple',x:P.x,y:P.y,dur:1});});

// ================= Venomancer =================
FXK.sf2Fang=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,k=Math.min(1,a/.16),al=a<.4?1:(1-a)/.6;
  for(const s of [-1,1]){const yy=cy+s*(34*(1-k)+4);ctx.fillStyle=rgba('#e8ffd0',al);ctx.strokeStyle=rgba('#3a7a1a',al);ctx.lineWidth=1.5;
    for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(f.x+i*11-5,yy);ctx.lineTo(f.x+i*11+5,yy);ctx.lineTo(f.x+i*11,yy-s*(i%2?10:15));ctx.closePath();ctx.fill();ctx.stroke();}}
  if(a>.16){const q=(a-.16)/.84;fg2Glow(f.x,cy,50,.55*(1-q),'#9be35a');sh2Burst(f.x,cy,q,fxN(10),f.seed||1311,'#9be35a',80,1);
    const pu=Math.min(1,q/.3);ctx.fillStyle=rgba('#3a7a2a',.4*pu*al);ctx.beginPath();ctx.ellipse(f.x,f.y+2,40*pu,14*pu,0,0,7);ctx.fill();fg2Ring(f.x,f.y,q/.5,100,'#9be35a',6);}};
sf2Wrap('wsToxicFang',t=>{if(!t)return;fxF({k:'sf2Fang',x:t.x,y:t.y,h:fxSz(t),dur:.9});fg2Shake(.1);});

FXK.sf2Miasma=(f,a)=>{const R=f.r||100,al=a<.08?a/.08:a>.85?(1-a)/.15:1,r=seeded(f.seed||1321);
  ctx.fillStyle=rgba('#2a4a1a',.35*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*1.05,R*.45,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#9be35a',.35*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,R*1.05,R*.45,0,0,7);ctx.stroke();
  const roll=Math.min(1,a/.15);for(let i=0;i<fxN(16);i++){const an=i/16*6.283+now*.2,d=R*(.35+.65*roll)+r()*10;sf2Puff(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.45-8,14+r()*8+4*Math.sin(now*2+i),i%2?'#6a9a3a':'#4a7a2a',.3*al);}
  if(a<.2)fg2Ring(f.x,f.y,a/.2,R*1.3,'#9be35a',8);};
sf2Wrap('vmMiasma',(x,y)=>{if(x==null)return;fxF({k:'sf2Miasma',x,y,r:100,dur:4.2});});

FXK.sf2Coat=(f,a)=>{const al=1-a;fg2Glow(f.x,f.y-24,46,.5*al,'#9be35a');
  for(let i=0;i<fxN(14);i++){const an=-Math.PI/2+(i/13-.5)*2.6,v=90,t=a,px=f.x+Math.cos(an)*v*t*.7,py=f.y-40+Math.sin(an)*v*t+200*t*t;if(py>f.y+4)continue;ctx.fillStyle=rgba(i%2?'#9be35a':'#d0ff8a',al);ctx.beginPath();ctx.ellipse(px,py,3,4.5,0,0,7);ctx.fill();}
  fg2Ring(f.x,f.y,a/.5,110,'#9be35a',7);};
sf2Wrap('vmVenomCoat',()=>{fxF({k:'sf2Coat',x:P.x,y:P.y,o:P,dur:1});});

FXK.sf2Burst=(f,a)=>{const h=f.h||14,R=f.r||80,al=a<.6?1:(1-a)/.4;if(a<.06)fg2Flash('#b8ff5a',.22*(1-a/.06));
  fg2Glow(f.x,f.y-h*.6,R*1.1,.55*(1-a),'#b8ff5a');
  const r=seeded(f.seed||1331);for(let i=0;i<6;i++){const an=r()*6.283,d=R*(.2+r()*.6),gx=f.x+Math.cos(an)*d,gy=f.y+Math.sin(an)*d*.42;fg2Flame(gx,gy,(60+r()*40)*Math.sin(Math.min(1,a*1.6)*Math.PI),9,now*10+i,'#4aa02a','#e8ffb0',.85*al);}
  sh2Burst(f.x,f.y-h*.6,a,fxN(16),(f.seed||1331)+1,'#b8ff5a',130,1);fg2Ring(f.x,f.y,a/.5,R*1.8,'#b8ff5a',9);fg2Ring(f.x,f.y,(a-.1)/.55,R*2.1,'#2a4a1a',7);};
sf2Wrap('vmPlagueBurst',t=>{if(!t)return;fxF({k:'sf2Burst',x:t.x,y:t.y,h:fxSz(t),r:80,dur:1.1});fg2Shake(.3);fg2Stop(45);});

FXK.sf2Mirror=(f,a)=>{const al=1-a,r=seeded(f.seed||1341);fg2Glow(f.x,f.y-24,50,.4*al,'#a8c8ff');
  for(let i=0;i<fxN(14);i++){const an=r()*6.283,d=a*(50+r()*50),x=f.x+Math.cos(an)*d,y=f.y-24+Math.sin(an)*d*.7;ctx.save();ctx.translate(x,y);ctx.rotate(an+a*6);ctx.fillStyle=rgba(i%2?'#e0e8ff':'#a8c8ff',al);ctx.fillRect(-4,-2.5,8,5);ctx.fillStyle=rgba('#ffffff',al);ctx.fillRect(-4,-2.5,8,1.2);ctx.restore();}
  fg2Ring(f.x,f.y,a/.5,100,'#a8c8ff',6);};
sf2Wrap('phMirage',()=>{fxF({k:'sf2Mirror',x:P.x,y:P.y,o:P,dur:.9});});

// ================= Soulreaper =================
FXK.sf2Mark=(f,a)=>{const h=f.h||14,al=a<.1?a/.1:a>.7?(1-a)/.3:1;fg2Sigil(f.x,f.y,48,now*1.5,.9*al,'#ff2a4a');fg2Glow(f.x,f.y,56,.35*al,'#ff2a4a');
  const w=14*al;const g=ctx.createLinearGradient(f.x,f.y-180,f.x,f.y);g.addColorStop(0,rgba('#ff2a4a',0));g.addColorStop(1,rgba('#ff6a7a',.5*al));ctx.fillStyle=g;ctx.fillRect(f.x-w,f.y-180,w*2,180);
  for(let i=0;i<8;i++){const t=(a*1.5+i/8)%1;sf2Puff(f.x+Math.sin(i*2.3)*26,f.y-h-t*50,1.8,i%2?'#3a2a2a':'#ff5a6a',(1-t)*al);}};
sf2Wrap('srDeathMark',t=>{if(!t)return;fxF({k:'sf2Mark',x:t.x,y:t.y,h:fxSz(t),dur:1.3});fg2Shake(.12);});

FXK.sf2Harvest=(f,a)=>{const al=a<.7?1:(1-a)/.3;if(a<.06)fg2Flash('#ff2a4a',.2*(1-a/.06));
  ctx.fillStyle=rgba('#2a0810',.45*al);ctx.beginPath();ctx.ellipse(f.x,f.y,130,55,0,0,7);ctx.fill();
  fg2Cracks(f.x,f.y,120,Math.min(3,a*6),f.seed||1351,al,'#ff3a4a');fg2Glow(f.x,f.y-10,90,.4*(1-a),'#ff2a4a');
  fg2Ring(f.x,f.y,a/.45,160,'#ff2a4a',10);fg2Ring(f.x,f.y,(a-.12)/.5,190,'#1a0808',7);};
sf2Wrap('srReapersHarvest',()=>{fxF({k:'sf2Harvest',x:P.x,y:P.y,dur:1.3});fg2Shake(.3);fg2Stop(50);});

FXK.sf2Eclipse=(f,a)=>{const al=1-a;if(a<.08)fg2Flash('#1a0a20',.3*(1-a/.08));const cy=f.y-30;
  for(let i=0;i<16;i++){const an=i/16*6.283+a,l=(60+(i%2)*40)*Math.min(1,a*4);ctx.strokeStyle=rgba(i%2?'#ff6a3a':'#ffd0a0',.8*al);ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*26,cy+Math.sin(an)*26);ctx.lineTo(f.x+Math.cos(an)*(26+l),cy+Math.sin(an)*(26+l));ctx.stroke();}
  fg2Ring(f.x,f.y,a/.5,130,'#c070ff',8);};
sf2Wrap('srEclipseVeil',()=>{fxF({k:'sf2Eclipse',x:P.x,y:P.y,o:P,dur:1.1});fg2Shake(.15);});

// ================= Plaguelord =================
FXK.sf2Bloom=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,al=1-a,r=seeded(f.seed||1361);fg2Glow(f.x,cy,60,.55*al,'#b8ff5a');
  for(let i=0;i<fxN(12);i++){const an=r()*6.283,d=a*(60+r()*60),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.7+40*a*a;ctx.save();ctx.translate(x,y);ctx.rotate(an+a*5);ctx.fillStyle=rgba(i%2?'#b8ff5a':'#6a3a7a',al);ctx.beginPath();ctx.ellipse(0,0,6,3,0,0,7);ctx.fill();ctx.restore();}
  for(let i=0;i<fxN(10);i++){const an=r()*6.283,d=a*(30+r()*40);sf2Puff(f.x+Math.cos(an)*d,cy+Math.sin(an)*d*.6-a*20,2+a*4,'#d8ff9a',.6*al);}
  fg2Ring(f.x,f.y,a/.5,110,'#b8ff5a',7);};
sf2Wrap('plDeathBloom',t=>{if(!t)return;fxF({k:'sf2Bloom',x:t.x,y:t.y,h:fxSz(t),dur:1.1,t0:now+.2});});

FXK.sf2Plague=(f,a)=>{const R=f.r||140,T=f.dur||6,al=a<.05?a/.05:a>.9?(1-a)/.1:1;
  ctx.strokeStyle=rgba('#b8ff5a',(.45+.2*Math.sin(now*4))*al);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke();
  for(let i=0;i<5;i++){const ph=(a*T*.7+i*.37)%1,s=seeded((f.seed||1371)+i*13+Math.floor(a*T*.7+i*.37)),an=s()*6.283,d=s()*R*.8,gx=f.x+Math.cos(an)*d,gy=f.y+Math.sin(an)*d*.42;
    if(ph<.5){const k=ph/.5;fg2Glow(gx,gy-10,22,.4*(1-k)*al,'#b8ff5a');fg2Flame(gx,gy,40*Math.sin(k*Math.PI),6,now*10+i,'#4aa02a','#e8ffb0',.75*al);}}};
sf2Wrap('plPestilence',(x,y)=>{if(x==null)return;fxF({k:'sf2Plague',x,y,r:140,dur:6});});

FXK.sf2Nova=(f,a)=>{const al=a<.7?1:(1-a)/.3;if(a<.06)fg2Flash('#b8ff5a',.22*(1-a/.06));
  ctx.fillStyle=rgba('#141a0a',.55*al);ctx.beginPath();ctx.ellipse(f.x,f.y,120*Math.min(1,a*4),50*Math.min(1,a*4),0,0,7);ctx.fill();
  const g=Math.min(1,Math.max(0,(a-.1)/.25));for(let i=0;i<16;i++){const an=i/16*6.283,x=f.x+Math.cos(an)*125,y=f.y+Math.sin(an)*52,h=(34+(i%3)*12)*g*(a>.6?(1-a)/.4:1);
    ctx.fillStyle=rgba(i%2?'#3a5a1a':'#24301a',al);ctx.beginPath();ctx.moveTo(x-6,y);ctx.lineTo(x+Math.sin(i)*4,y-h);ctx.lineTo(x+6,y);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba('#b8ff5a',.8*al);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(i)*4,y-h);ctx.stroke();}
  fg2Glow(f.x,f.y-10,90,.4*(1-a),'#b8ff5a');fg2Ring(f.x,f.y,a/.45,170,'#b8ff5a',10);fg2Ring(f.x,f.y,(a-.12)/.5,200,'#24301a',7);};
sf2Wrap('plBlightNova',()=>{fxF({k:'sf2Nova',x:P.x,y:P.y,dur:1.3});fg2Shake(.35);fg2Stop(50);});

// ================= while the buffs last =================
{const _dp=drawPlayer;drawPlayer=function(p){const B=p===P&&P&&!P.dead&&P.buffs;if(!B)return _dp.apply(this,arguments);
  const lv=id=>{const b=B[id];return b&&b.until>now?Math.min(1,(b.until-now)/1.5):0;};const ki=lv('killingintent'),vc=lv('venomcoat'),mi=lv('mirage'),ev=lv('eclipseveil');
  if(!ki&&!vc&&!mi&&!ev)return _dp.apply(this,arguments);const args=arguments;
  try{if(ki){fg2Glow(P.x,P.y-24,40,.35*ki*(.7+.3*Math.sin(now*6)),'#ff3a5a');}
    if(ev){const cy=P.y-30;fg2Glow(P.x,cy,46,.3*ev,'#ff8a3a');ctx.strokeStyle=rgba('#3a1a4a',.8*ev);ctx.lineWidth=3;ctx.beginPath();ctx.arc(P.x,cy,26,0,7);ctx.stroke();
      for(let i=0;i<12;i++){const an=i/12*6.283+now*.6,l=8+4*Math.sin(now*5+i);ctx.strokeStyle=rgba('#ffb070',.8*ev);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P.x+Math.cos(an)*27,cy+Math.sin(an)*27);ctx.lineTo(P.x+Math.cos(an)*(27+l),cy+Math.sin(an)*(27+l));ctx.stroke();}}
    if(mi)for(const s of [-1,1]){ctx.save();ctx.globalAlpha*=.28*mi;ctx.translate(s*(16+3*Math.sin(now*2.2+s)),0);try{_dp.apply(this,args);}finally{ctx.restore();}}}catch(e){}
  let r;if(ev){ctx.save();ctx.globalAlpha*=1-.3*ev;try{r=_dp.apply(this,arguments);}finally{ctx.restore();}}else r=_dp.apply(this,arguments);
  try{if(ki){ctx.strokeStyle=rgba('#ff5a7a',(.55+.35*Math.sin(now*6))*ki);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(P.x,P.y,24+2*Math.sin(now*6),10,0,0,7);ctx.stroke();
      for(let i=0;i<4;i++){const t=(now*1.3+i/4)%1;ctx.strokeStyle=rgba('#ff3a5a',.8*(1-t)*ki);ctx.lineWidth=1.6;const x=P.x+Math.sin(i*2.4)*15;ctx.beginPath();ctx.moveTo(x,P.y-8-t*50);ctx.lineTo(x,P.y-18-t*50);ctx.stroke();}}
    if(vc){ctx.strokeStyle=rgba('#9be35a',(.5+.3*Math.sin(now*4))*vc);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(P.x,P.y,22,9,0,0,7);ctx.stroke();
      for(let i=0;i<3;i++){const t=(now*1.1+i/3)%1,x=P.x+[-12,10,2][i];ctx.fillStyle=rgba('#9be35a',(1-t*.5)*vc);ctx.beginPath();ctx.ellipse(x,P.y-22+t*22,1.8+t,2.6+t,0,0,7);ctx.fill();}}}catch(e){}
  return r;};}
