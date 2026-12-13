"use strict";
/* ================= the support family (Cleric, Templar, Oracle, Dawnknight, Starseer) with more effect (v2.3.352, user request; the numbers are unchanged) =================
   Each skill keeps its own effect and gains more light around it, drawn to feel real: shafts of light come down
   from the sky and fade at the top, light pools on the ground and lights the dust, healing motes rise and drift,
   feathers fall and turn, and hits land with a flash, a shockwave and a short jolt.
   Cleric: Smite, Mend, Blessing, Holy Strike, Purify, Haven. Templar: Crusade, Holy Aegis, Judgment.
   Oracle: Sanctuary, Radiance, Divine Grace. Dawnknight: Dawnbreaker, Solar Judgment, Last Breath.
   Starseer: Starfall, Resurgence, Constellation, Revive.
   While they last: Holy Aegis (gold shield sigils turn at the feet), Sanctuary (a soft circle of light with rising
   motes) and Constellation (small stars linked by lines circle the hero).
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). Helpers come from
   js/forge2.js, js/shadeheavy.js and js/shadefamily2.js. */
/* a shaft of light from the sky: it fades in from the top; with soft set (a shaft on the hero) it thins out over the
   body so the hero still shows through, and pools on the ground */
function sp2Shaft(x,y,w,H,al,col,soft){const g=ctx.createLinearGradient(x,y-H,x,y);g.addColorStop(0,rgba(col,0));g.addColorStop(.45,rgba(col,.45*al));
  if(soft){g.addColorStop(.72,rgba(col,.3*al));g.addColorStop(1,rgba(col,.12*al));}else g.addColorStop(1,rgba('#ffffff',.75*al));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w*.6,y-H);ctx.lineTo(x+w*.6,y-H);ctx.lineTo(x+w,y);ctx.lineTo(x-w,y);ctx.closePath();ctx.fill();
  ctx.fillStyle=rgba('#ffffff',.25*al);ctx.beginPath();ctx.ellipse(x,y,w*1.3,w*.5,0,0,7);ctx.fill();}
function sp2Plus(x,y,s,col,al){ctx.fillStyle=rgba(col,al);ctx.fillRect(x-s*.3,y-s,s*.6,s*2);ctx.fillRect(x-s,y-s*.3,s*2,s*.6);}
function sp2Feather(x,y,rot,s,al){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=rgba('#fffdf4',al);ctx.beginPath();ctx.ellipse(0,0,s*.35,s,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#d8c8a0',al);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(0,s*1.2);ctx.stroke();ctx.restore();}
function sp2Feathers(x,y,a,n,seed,R,al){const r=seeded(seed);for(let i=0;i<n;i++){const ox=(r()-.5)*R*2,st=r()*.3,q=Math.max(0,a-st),fy=y-120+q*150+r()*20,sw=Math.sin(q*6+i)*12;if(q<=0)continue;sp2Feather(x+ox+sw,fy,Math.sin(q*5+i)*.8,5,al*Math.min(1,q*5));}}
function sp2Motes(x,y,a,n,seed,R,H,col,al,plus){const r=seeded(seed);for(let i=0;i<n;i++){const ox=(r()-.5)*R*2,oy=(r()-.5)*R*.6,st=r()*.4,q=(a-st)/(1-st);if(q<=0||q>=1)continue;const px=x+ox+Math.sin(q*5+i)*6,py=y+oy-q*H;
  if(plus)sp2Plus(px,py,3.2,col,al*(1-q));else{fg2Glow(px,py,6,.6*al*(1-q),col);ctx.fillStyle=rgba('#ffffff',al*(1-q));ctx.beginPath();ctx.arc(px,py,1.4,0,7);ctx.fill();}}}
function sp2Fissures(x,y,R,k,seed,al){const r=seeded(seed);ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<7;i++){let an=i/7*6.283+r()*.4,px=x,py=y;const pts=[[px,py]];for(let j=0;j<4;j++){an+=(r()-.5)*.6;const d=R/4*k;px+=Math.cos(an)*d;py+=Math.sin(an)*d*.42;pts.push([px,py]);}
    for(const [w,c,aa] of [[6,'#ffb84a',.35],[2.4,'#fff2b0',.95]]){ctx.strokeStyle=rgba(c,aa*al);ctx.lineWidth=w;ctx.beginPath();pts.forEach(([qx,qy],j)=>j?ctx.lineTo(qx,qy):ctx.moveTo(qx,qy));ctx.stroke();}}}
function sp2Hit(t,s,st){fg2Shake(s);if(st)fg2Stop(st);}
const sp2W=(name,fn)=>{if(typeof sf2Wrap==='function')sf2Wrap(name,fn);};

// ================= Cleric =================
FXK.sp2Smite=(f,a)=>{const h=f.h||14,hit=.15,al=a<.5?1:(1-a)/.5;sp2Shaft(f.x,f.y,26*(a<hit?a/hit:1)*(1-a*.5),260,al,'#fff2b0');if(a<hit)return;const k=(a-hit)/(1-hit);
  if(k<.07)fg2Flash('#fff6d0',.2*(1-k/.07));fg2Glow(f.x,f.y-h*.6,70,.55*(1-k),'#ffe68a');fg2Sigil(f.x,f.y,44,k*2,.8*(1-k),'#ffd84a');
  fg2Sparks(f.x,f.y-h*.6,k,fxN(14),f.seed||1401,240,160,1);fg2Ring(f.x,f.y,k/.5,120,'#fff2b0',8);};
sp2W('clSmite',t=>{if(!t)return;fxF({k:'sp2Smite',x:t.x,y:t.y,h:fxSz(t),dur:.9});setTimeout(()=>sp2Hit(t,.15,35),130);});

FXK.sp2Mend=(f,a)=>{const al=a<.15?a/.15:(1-a);sp2Shaft(f.x,f.y,20,180,.8*al,'#c8ffd8',true);fg2Glow(f.x,f.y,50,.3*al,'#9fffc0');
  sp2Motes(f.x,f.y,a,fxN(14),f.seed||1411,26,80,'#9fffc0',1,true);sp2Motes(f.x,f.y,a,fxN(10),(f.seed||1411)+1,30,70,'#fff6c0',1);fg2Ring(f.x,f.y,a/.6,90,'#9fffc0',6);};
sp2W('clMend',()=>{fxF({k:'sp2Mend',x:P.x,y:P.y,o:P,dur:1.4});});

FXK.sp2Bless=(f,a)=>{const al=a<.12?a/.12:(1-a);fg2Glow(f.x,f.y,60,.35*al,'#ffe68a'); /* the base effect already brings its own column of light */
  for(let i=0;i<3;i++){const q=Math.max(0,Math.min(1,(a-i*.12)/.6)),y=f.y-q*(50+i*20);ctx.strokeStyle=rgba('#ffd84a',.9*al*(1-q*.5));ctx.lineWidth=2.2;ctx.beginPath();ctx.ellipse(f.x,y,24-i*4,(24-i*4)*.32,0,0,7);ctx.stroke();}
  sp2Feathers(f.x,f.y,a,fxN(7),f.seed||1421,40,al);sp2Motes(f.x,f.y,a,fxN(10),(f.seed||1421)+2,30,90,'#ffe68a',1);};
sp2W('clBlessing',()=>{fxF({k:'sp2Bless',x:P.x,y:P.y,o:P,dur:1.6});});

FXK.sp2Holy=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,hit=.3;if(a<hit)return;const k=(a-hit)/(1-hit);if(k<.07)fg2Flash('#fff6d0',.2*(1-k/.07));
  if(typeof cb2Rays==='function')cb2Rays(f.x,cy,130*Math.min(1,k*4),.8*(1-k),k,'#ffe68a');fg2Glow(f.x,cy,70,.55*(1-k),'#ffe68a');
  sp2Plus(f.x,cy,26*(1-k*.4),'#fffbe0',1-k);sh2Burst(f.x,cy,k,fxN(12),f.seed||1431,'#ffe68a',100,1);fg2Ring(f.x,f.y,k/.5,130,'#ffd84a',8);};
sp2W('clHolyStrike',t=>{if(!t)return;fxF({k:'sp2Holy',x:t.x,y:t.y,h:fxSz(t),dur:1});setTimeout(()=>sp2Hit(t,.2,45),330);});

FXK.sp2Purify=(f,a)=>{const R=f.r||260,al=1-a,r=seeded(f.seed||1441);fg2Glow(f.x,f.y-20,60,.5*al,'#bfffe8');
  // the dark bits drawn out of the hero dissolve
  for(let i=0;i<8;i++){const an=r()*6.283,d=10+a*50;const q=Math.min(1,a*2);ctx.fillStyle=rgba('#3a2a4a',.7*(1-q));ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y-24+Math.sin(an)*d*.6-a*20,3*(1-q)+.5,0,7);ctx.fill();}
  ctx.strokeStyle=rgba('#bfffe8',.8*al);ctx.lineWidth=5*al+1;ctx.beginPath();ctx.ellipse(f.x,f.y,20+a*R,(20+a*R)*.42,0,0,7);ctx.stroke();
  ctx.strokeStyle=rgba('#ffffff',.6*al);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(f.x,f.y,10+a*R*.85,(10+a*R*.85)*.42,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(12);i++){const an=r()*6.283,d=r()*a*R*.8,t=(a*2+r())%1;ctx.strokeStyle=rgba('#e8fff6',.7*al*(1-t));ctx.lineWidth=1;ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-t*20,2+t*3,0,7);ctx.stroke();}};
if(SKILLS.purify){const _r=SKILLS.purify.run;SKILLS.purify.run=function(){const r=_r.apply(this,arguments);try{if(P)fxF({k:'sp2Purify',x:P.x,y:P.y,o:P,r:typeof PURIFY_R!=='undefined'?PURIFY_R:260,dur:1.1});}catch(e){}return r;};}

FXK.sp2Haven=(f,a)=>{const R=f.r||95,al=a<.1?a/.1:(1-a);sp2Shaft(f.x,f.y,34,240,.8*al,'#c8ffd8');fg2Glow(f.x,f.y,R,.3*al,'#9fffc0');
  sp2Feathers(f.x,f.y,a,fxN(6),f.seed||1451,R*.7,al);sp2Motes(f.x,f.y,a,fxN(12),(f.seed||1451)+1,R*.8,70,'#9fffc0',1,true);fg2Ring(f.x,f.y,a/.5,R*1.3,'#9fffc0',7);};
sp2W('gfHaven',(x,y)=>{if(x==null)return;fxF({k:'sp2Haven',x,y,r:95,dur:1.6});});

// ================= Templar =================
FXK.sp2Crusade=(f,a)=>{const h=f.h||14,hit=.12;if(a<hit)return;const k=(a-hit)/(1-hit),al=k<.6?1:(1-k)/.4;if(k<.06)fg2Flash('#fff2c0',.2*(1-k/.06));
  fg2Glow(f.x,f.y-h*.5,70,.55*(1-k),'#ffd84a');sp2Fissures(f.x,f.y,90,Math.min(1,k*5),f.seed||1501,al);
  fg2Sparks(f.x,f.y-6,k,fxN(14),(f.seed||1501)+1,220,200,1);fg2Ring(f.x,f.y,k/.45,140,'#ffd84a',10);fg2Ring(f.x,f.y,(k-.1)/.5,160,'#a87a2a',6);};
sp2W('tpCrusade',t=>{if(!t)return;fxF({k:'sp2Crusade',x:t.x,y:t.y,h:fxSz(t),dur:1});setTimeout(()=>sp2Hit(t,.25,50),120);});

function sp2Hex(x,y,R,al,col,fill){ctx.beginPath();for(let i=0;i<6;i++){const an=i*1.047+.52;ctx.lineTo(x+Math.cos(an)*R,y+Math.sin(an)*R);}ctx.closePath();if(fill){ctx.fillStyle=rgba(col,fill*al);ctx.fill();}ctx.strokeStyle=rgba(col,al);ctx.stroke();}
FXK.sp2Aegis=(f,a)=>{const cy=f.y-26,form=Math.min(1,a/.3),al=a<.7?1:(1-a)/.3;ctx.lineWidth=1.6;
  for(let i=0;i<7;i++){const an=i*1.047,d=i?22:0,q=Math.min(1,Math.max(0,(form*7-i)/1.5));if(q<=0)continue;const out=a>.7?(a-.7)/.3*30:0;
    sp2Hex(f.x+Math.cos(an)*(d+out),cy+Math.sin(an)*(d+out)*.9,12*q,al*.9,'#ffe68a',.12);}
  fg2Glow(f.x,cy,56,.4*al,'#ffe68a');fg2Ring(f.x,f.y,a/.5,110,'#ffd84a',7);};
sp2W('tpHolyAegis',()=>{fxF({k:'sp2Aegis',x:P.x,y:P.y,o:P,dur:1.5});fg2Shake(.1);});

FXK.sp2Judge=(f,a)=>{const al=a<.7?1:(1-a)/.3;if(a<.06)fg2Flash('#fff6d0',.22*(1-a/.06));const g=Math.min(1,a/.2);
  for(let i=0;i<12;i++){const an=i/12*6.283,x=f.x+Math.cos(an)*100,y=f.y+Math.sin(an)*42,h=(50+(i%3)*14)*g*(a>.6?(1-a)/.4:1);
    const gr=ctx.createLinearGradient(x,y-h,x,y);gr.addColorStop(0,rgba('#ffffff',al));gr.addColorStop(1,rgba('#ffd84a',.6*al));ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x,y-h);ctx.lineTo(x+4,y);ctx.closePath();ctx.fill();fg2Glow(x,y,14,.5*al,'#ffe68a');}
  fg2Glow(f.x,f.y-14,90,.4*(1-a),'#ffe68a');fg2Ring(f.x,f.y,a/.45,150,'#ffd84a',10);fg2Ring(f.x,f.y,(a-.12)/.5,180,'#fff2b0',6);};
sp2W('tpJudgment',()=>{fxF({k:'sp2Judge',x:P.x,y:P.y,dur:1.1});sp2Hit(P,.3,50);});

// ================= Oracle =================
FXK.sp2Sanct=(f,a)=>{const al=a<.12?a/.12:a>.7?(1-a)/.3:1;fg2Sigil(f.x,f.y,80,now*.6,.85*al,'#bfffe8');fg2Glow(f.x,f.y,80,.3*al,'#bfffe8');
  for(let i=0;i<4;i++){const an=i*1.571+.785;sp2Shaft(f.x+Math.cos(an)*80,f.y+Math.sin(an)*34,8,140,.7*al,'#e8fff6');}
  sp2Feathers(f.x,f.y,a,fxN(6),f.seed||1601,50,al);sp2Motes(f.x,f.y,a,fxN(12),(f.seed||1601)+1,60,80,'#bfffe8',1,true);};
sp2W('orSanctuary',()=>{fxF({k:'sp2Sanct',x:P.x,y:P.y,o:P,dur:1.8});});

FXK.sp2Rad=(f,a)=>{const R=f.r||120,al=a<.15?a/.15:a>.7?(1-a)/.3:1,r=seeded(f.seed||1611);if(a>.25&&a<.31)fg2Flash('#fff6d0',.15);
  for(let i=0;i<5;i++){const ox=(r()-.5)*R*1.4,oy=(r()-.5)*R*.5;sp2Shaft(f.x+ox,f.y+oy,10+r()*8,220,al*(.6+.4*Math.sin(now*3+i)),'#fff2b0');}
  fg2Glow(f.x,f.y,R,.35*al,'#ffe68a');sp2Motes(f.x,f.y,a,fxN(16),(f.seed||1611)+1,R*.8,90,'#ffe68a',1);if(a>.25)fg2Ring(f.x,f.y,(a-.25)/.5,R*1.4,'#fff2b0',8);};
sp2W('orRadiance',(x,y)=>{if(x==null)return;fxF({k:'sp2Rad',x,y,r:120,dur:1.4});setTimeout(()=>fg2Shake(.15),300);});

FXK.sp2Grace=(f,a)=>{const al=1-a,cy=f.y-66;sh2Star(f.x,cy,40*Math.min(1,a*5)*(1-a*.5),al,'#e0f0ff');fg2Glow(f.x,cy,60,.5*al,'#a8d8ff');
  for(let i=0;i<3;i++){const an=now*3+i*2.094,x=f.x+Math.cos(an)*30,y=f.y-26+Math.sin(an)*12;sh2Star(x,y,7,al,'#ffffff');fg2Glow(x,y,12,.6*al,'#a8d8ff');}
  sp2Motes(f.x,f.y,a,fxN(10),f.seed||1621,30,80,'#a8d8ff',1);fg2Ring(f.x,f.y,a/.5,110,'#a8d8ff',7);};
sp2W('orDivineGrace',()=>{fxF({k:'sp2Grace',x:P.x,y:P.y,o:P,dur:1.4});});

// ================= Dawnknight =================
FXK.sp2Dawn=(f,a)=>{const R=f.r||130,al=a<.7?1:(1-a)/.3;if(a<.07)fg2Flash('#fff0c0',.25*(1-a/.07));
  const sy=f.y-80-a*40,sr=22*Math.min(1,a*5);fg2Glow(f.x,sy,100,.5*al,'#ffb84a');fg2Glow(f.x,f.y,R,.25*al,'#ffb84a');ctx.fillStyle=rgba('#fff6d0',al);ctx.beginPath();ctx.arc(f.x,sy,sr*(1-a*.5),0,7);ctx.fill();
  if(typeof cb2Rays==='function')cb2Rays(f.x,sy,180*Math.min(1,a*3),.75*al,a*.6,'#ffb84a');
  ctx.strokeStyle=rgba('#fff0c0',.8*al);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x-R*1.1*Math.min(1,a*3),f.y);ctx.lineTo(f.x+R*1.1*Math.min(1,a*3),f.y);ctx.stroke();
  fg2Ring(f.x,f.y,a/.45,R*1.3,'#ffd84a',10);fg2Ring(f.x,f.y,(a-.12)/.5,R*1.5,'#ff8a3a',6);};
sp2W('dkDawnbreaker',()=>{fxF({k:'sp2Dawn',x:P.x,y:P.y,r:130,dur:1.3});sp2Hit(P,.3,50);});

FXK.sp2Solar=(f,a)=>{const h=f.h||14,hit=.15;if(a<hit){const q=a/hit;ctx.strokeStyle=rgba('#fff6d0',1);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(f.x,f.y-280);ctx.lineTo(f.x,f.y-280+(280-h)*q);ctx.stroke();fg2Glow(f.x,f.y-280+(280-h)*q,24,.8,'#ffb84a');return;}
  const k=(a-hit)/(1-hit);if(k<.07)fg2Flash('#fff0c0',.22*(1-k/.07));fg2Glow(f.x,f.y-h*.5,90,.6*(1-k),'#ffb84a');sh2Star(f.x,f.y-h*.5,40*(1-k*.6),1-k,'#fff6d0');
  fg2Sparks(f.x,f.y-h*.5,k,fxN(16),f.seed||1701,260,200,1);fg2Ring(f.x,f.y,k/.45,150,'#ffd84a',10);fg2Ring(f.x,f.y,(k-.1)/.5,170,'#ff8a3a',6);};
sp2W('dkSolarJudgment',t=>{if(!t)return;fxF({k:'sp2Solar',x:t.x,y:t.y,h:fxSz(t),dur:1.1});setTimeout(()=>sp2Hit(t,.28,50),150);});

FXK.sp2Breath=(f,a)=>{const p=f.pow||.6,h=f.h||14,cy=f.y-h*.6,go=.3,al=a<.6?1:(1-a)/.4;
  if(a<go){const q=a/go,x=f.sx+(f.x-f.sx)*q,y=f.sy-20+(cy-f.sy+20)*q;ctx.strokeStyle=rgba('#fff2b0',.8);ctx.lineWidth=4+p*4;ctx.beginPath();ctx.moveTo(f.sx,f.sy-20);ctx.lineTo(x,y);ctx.stroke();fg2Glow(x,y,20+p*14,.8,'#ffd84a');return;}
  const k=(a-go)/(1-go);if(k<.06)fg2Flash('#fff2c0',.25*p*(1-k/.06));fg2Glow(f.x,cy,80+p*60,.6*(1-k),'#ffd84a');sh2Star(f.x,cy,(30+p*30)*(1-k*.6),1-k,'#ffffff');
  if(typeof cb2Rays==='function')cb2Rays(f.x,cy,(120+p*100)*Math.min(1,k*4),.8*(1-k),k,'#ffd84a');fg2Ring(f.x,f.y,k/.5,120+p*80,'#ffd84a',10);fg2Ring(f.x,f.y,(k-.1)/.55,150+p*80,'#fff2b0',6);};
sp2W('dkLastBreath',(t,frac)=>{if(!t||!P)return;const p=Math.max(.3,Math.min(1,frac==null?.6:frac));fxF({k:'sp2Breath',x:t.x,y:t.y,h:fxSz(t),sx:P.x,sy:P.y,pow:p,dur:1.3});setTimeout(()=>sp2Hit(t,.2+p*.2,40+p*30),400);});

// ================= Starseer =================
FXK.sp2Stars=(f,a)=>{const R=f.r||140,al=a<.15?a/.15:a>.7?(1-a)/.3:1,r=seeded(f.seed||1801);ctx.fillStyle=rgba('#0a0a2a',.25*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*1.1,R*.46,0,0,7);ctx.fill();
  const pts=[];for(let i=0;i<6;i++){const an=r()*6.283,d=r()*R*.8;pts.push([f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42]);}
  ctx.strokeStyle=rgba('#c8d8ff',.6*al);ctx.lineWidth=1.2;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  pts.forEach(([x,y],i)=>{fg2Glow(x,y,16,.6*al,'#a8c8ff');sh2Star(x,y,6+2*Math.sin(now*6+i),al,'#ffffff');});
  if(a>.35)fg2Ring(f.x,f.y,(a-.35)/.45,R*1.3,'#c8d8ff',8);};
sp2W('ssStarfall',(x,y)=>{if(x==null)return;fxF({k:'sp2Stars',x,y,r:140,dur:1.6});setTimeout(()=>fg2Shake(.2),450);});

FXK.sp2Spring=(f,a)=>{const al=a<.12?a/.12:(1-a);fg2Glow(f.x,f.y,56,.3*al,'#9fffd0');
  for(let i=0;i<fxN(18);i++){const an=-Math.PI/2+(i/17-.5)*1.4,q=(a*1.6+i/18)%1,v=120,px=f.x+Math.cos(an)*v*q*.6,py=f.y-10+Math.sin(an)*v*q+160*q*q;ctx.fillStyle=rgba(i%2?'#9fffd0':'#e8fff6',.8*al*(1-q));ctx.beginPath();ctx.arc(px,py,2.2,0,7);ctx.fill();}
  sp2Motes(f.x,f.y,a,fxN(10),f.seed||1811,26,80,'#9fffd0',1,true);fg2Ring(f.x,f.y,a/.5,100,'#9fffd0',7);};
sp2W('ssResurgence',()=>{fxF({k:'sp2Spring',x:P.x,y:P.y,o:P,dur:1.4});});

const SP2_STARS=[[0,0],[1.2,.8],[2.3,.4],[3.5,1],[4.6,.6],[5.6,.9]];
function sp2StarMap(x,y,R,rot,al){const pts=SP2_STARS.map(([an,d])=>[x+Math.cos(an+rot)*R*(.6+d*.4),y+Math.sin(an+rot)*R*(.6+d*.4)*.42]);
  ctx.strokeStyle=rgba('#c8d8ff',.55*al);ctx.lineWidth=1;ctx.beginPath();pts.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.closePath();ctx.stroke();
  pts.forEach(([px,py],i)=>{fg2Glow(px,py,8,.6*al,'#a8c8ff');sh2Star(px,py,3.5+Math.sin(now*4+i),al,'#ffffff');});}
FXK.sp2Map=(f,a)=>{const al=a<.15?a/.15:a>.7?(1-a)/.3:1;fg2Glow(f.x,f.y-20,60,.35*al,'#a8c8ff');sp2StarMap(f.x,f.y,40+a*40,a*2,al);sp2StarMap(f.x,f.y-50,30,-a*2,al*.7);fg2Ring(f.x,f.y,a/.5,120,'#c8d8ff',7);};
sp2W('ssConstellation',()=>{fxF({k:'sp2Map',x:P.x,y:P.y,o:P,dur:1.8});});

FXK.sp2Revive=(f,a)=>{const al=a<.12?a/.12:(1-a);sp2Shaft(f.x,f.y,30,260,al,'#fff0b0',true);fg2Glow(f.x,f.y,80,.3*al,'#ffe08a');
  const op=1-(1-Math.min(1,a/.35))**2;for(const s of [-1,1])for(let i=0;i<6;i++){// six long feathers per wing fanning out from the shoulder
    const an=(-.35-i*.17)*op,L=(26+i*5)*op,bx=f.x+s*10,by=f.y-40,ex=bx+s*Math.cos(an)*L*1.4,ey=by+Math.sin(an)*L;
    ctx.save();ctx.translate((bx+ex)/2,(by+ey)/2);ctx.rotate(Math.atan2(ey-by,ex-bx));ctx.fillStyle=rgba(i%2?'#fffdf0':'#fff2c8',.7*al);ctx.beginPath();ctx.ellipse(0,0,Math.hypot(ex-bx,ey-by)/2,4.5-i*.3,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#e8d098',.6*al);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-Math.hypot(ex-bx,ey-by)/2,0);ctx.lineTo(Math.hypot(ex-bx,ey-by)/2,0);ctx.stroke();ctx.restore();}
  fg2Glow(f.x,f.y-70,26,.6*al,'#fff2b0');ctx.strokeStyle=rgba('#ffe08a',.9*al);ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(f.x,f.y-70,14,4.5,0,0,7);ctx.stroke();
  sp2Feathers(f.x,f.y,a,fxN(8),f.seed||1821,60,al);fg2Ring(f.x,f.y,a/.6,f.r||150,'#fff0b0',8);};
if(SKILLS.revive){const _r=SKILLS.revive.run;SKILLS.revive.run=function(){const r=_r.apply(this,arguments);try{if(P)fxF({k:'sp2Revive',x:P.x,y:P.y,o:P,r:typeof REVIVE_R!=='undefined'?REVIVE_R*.6:150,dur:1.6});}catch(e){}return r;};}

// ================= while the buffs last =================
{const _dp=drawPlayer;drawPlayer=function(p){const B=p===P&&P&&!P.dead&&P.buffs;if(!B)return _dp.apply(this,arguments);
  const lv=id=>{const b=B[id];return b&&b.until>now?Math.min(1,(b.until-now)/1.5):0;};const ha=lv('holyaegis'),sa=lv('sanctuary'),co=lv('constellation');
  if(!ha&&!sa&&!co)return _dp.apply(this,arguments);
  try{if(sa){fg2Glow(P.x,P.y,34,.3*sa,'#bfffe8');ctx.strokeStyle=rgba('#e8fff6',.55*sa);ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(P.x,P.y,28,11,0,0,7);ctx.stroke();}
    if(ha){ctx.lineWidth=1.3;for(let i=0;i<3;i++){const an=now*.8+i*2.094;sp2Hex(P.x+Math.cos(an)*24,P.y+Math.sin(an)*9,5,.75*ha,'#ffe68a',.25);}}
    if(co)sp2StarMap(P.x,P.y,30,now*.5,.8*co);}catch(e){}
  const r=_dp.apply(this,arguments);
  try{if(sa)for(let i=0;i<5;i++){const t=(now*.5+i/5)%1;sp2Plus(P.x+Math.sin(i*2.3+now*.7)*16,P.y-6-t*50,2.2,'#bfffe8',.8*(1-t)*sa);}}catch(e){}
  return r;};}
