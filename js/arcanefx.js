"use strict";
/* ================= the Arcanist's spells, each with its own look and sound (v2.3.220, user request) =================
   - Ember Bolt: the bolt flies as a flickering fireball with a flame tail and sparks; where it lands, flame tongues
     burst up, embers rain down and a scorch ring spreads, with smoke.
   - Frost Nova: a frost disc spreads over the ground, ice crystals spring up in a ring, cold mist rolls out and the
     crystals shatter into glittering shards.
   - Arc Storm: (v2.3.322, no cloud) seven bolts drop out of the sky with flashes and scorch marks, arcs crackle
     along the ground, then one big bolt strikes the middle.
   - Mana Shield: hexagon panels knit into a blue bubble, runes circle it and a ripple runs over it as it locks.
   Every sound is built from plain tones and noise, composed for Sigilheart; they replace the shared chime for these
   spells and follow the Sound effects switch and volume. Lite mode draws fewer bits. */
const arSnd=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;try{fn(AU.ctx.currentTime);}catch(e){}};

// ---------- Ember Bolt ----------
function ebDraw(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-s.y:0,n=Math.hypot(tx,ty)||1,ux=tx/n,uy=ty/n,tt=performance.now()/1000;
  // flame tail: a fading run of blobs behind the ball, wavering
  for(let i=8;i>=1;i--){const d=i*4.2,w=Math.sin(tt*30+i)*1.6,x=-ux*d-uy*w,y=-uy*d+ux*w,r=7-i*.6;ctx.fillStyle=rgba(i<3?'#ffd060':i<6?'#ff8a3a':'#c83a1a',.75-i*.07);ctx.beginPath();ctx.arc(x,y,Math.max(1,r),0,7);ctx.fill();}
  if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=16;}
  const g=ctx.createRadialGradient(0,0,1,0,0,9);g.addColorStop(0,'#fffbe0');g.addColorStop(.45,'#ffb040');g.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,9+Math.sin(tt*40),0,7);ctx.fill();ctx.shadowBlur=0;
  // a few sparks thrown off
  for(let i=0;i<(window.LITE?2:4);i++){const p=(tt*3+i*.25)%1,sx=-ux*p*22+Math.sin(i*7+tt*9)*6*p,sy=-uy*p*22+Math.cos(i*5+tt*7)*6*p-p*6;ctx.fillStyle=rgba('#ffe080',1-p);ctx.fillRect(sx-1,sy-1,2,2);}}
FXK.ebBurst=(f,a)=>{const h=f.h||14,cy=f.y-h*.6,rnd2=seeded(f.seed||61),n=fxN(9);
  for(let i=0;i<n;i++){const an=-1.57+(rnd2()-.5)*2.4,len=(32+rnd2()*34)*Math.sin(Math.PI*Math.min(1,a*1.4)),w=6+rnd2()*5,x=f.x+Math.cos(an)*8,y=cy;
    const tx=x+Math.cos(an)*len+Math.sin(a*20+i)*3,ty=y+Math.sin(an)*len;ctx.fillStyle=rgba(i%3?'#ff8a3a':'#ffd060',.85*(1-a));
    ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo((x+tx)/2-w*.8,(y+ty)/2,tx,ty);ctx.quadraticCurveTo((x+tx)/2+w*.8,(y+ty)/2,x+w,y);ctx.closePath();ctx.fill();}
  if(a<.3){const fl=1-a/.3;ctx.fillStyle=rgba('#fff4c0',.9*fl);ctx.beginPath();ctx.arc(f.x,cy,14+a*80,0,7);ctx.fill();}};
FXK.ebEmbers=(f,a)=>{const rnd2=seeded(f.seed||63),cy=f.y-(f.h||14)*.6;
  for(let i=0;i<fxN(14);i++){const an=rnd2()*6.28,sp=30+rnd2()*45,x=f.x+Math.cos(an)*sp*a,y=cy+Math.sin(an)*sp*a*.6-40*a+80*a*a,al=1-a;
    ctx.fillStyle=rgba(i%2?'#ffb040':'#ffe080',al);ctx.beginPath();ctx.arc(x,y,1.6+rnd2()*1.4,0,7);ctx.fill();}};
FXK.ebScorch=(f,a)=>{const r=10+a*42,al=1-a;ctx.strokeStyle=rgba('#ff7a2a',.8*al);ctx.lineWidth=3*al+1;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r*.46,0,0,7);ctx.stroke();
  ctx.fillStyle=rgba('#2a1408',.35*Math.min(1,a*4)*al);ctx.beginPath();ctx.ellipse(f.x,f.y,18,8,0,0,7);ctx.fill();
  if(!window.LITE)for(let i=0;i<4;i++){const t2=Math.max(0,a-.15-i*.08);if(!t2)continue;ctx.fillStyle=rgba('#6a5a52',.35*(1-t2));ctx.beginPath();ctx.arc(f.x-14+i*9,f.y-14-t2*40,5+t2*12,0,7);ctx.fill();}};
function ebImpact(t){if(!t)return;const h=fxSz(t),o={x:t.x,y:t.y,h};fxF({...o,k:'ebBurst',dur:.55});fxF({...o,k:'ebEmbers',dur:.8});fxF({...o,k:'ebScorch',dur:.9});fxF({...o,k:'flare',col:'#ff8a3a',r:50,dur:.3});
  arSnd(t0=>{tone({f:110,f2:40,dur:.25,vol:.55,t:t0});noise({ft:'lowpass',f:2200,f2:300,dur:.35,vol:.45,t:t0});for(let i=0;i<6;i++)noise({ft:'bandpass',f:2500+i*400,dur:.025,vol:.18,q:2,t:t0+.05+i*.04+Math.random()*.03});});}

// ---------- Frost Nova ----------
FXK.fnDisc=(f,a)=>{const R=(f.r||110)*Math.min(1,a*2.4),al=a<.7?1:(1-a)/.3;const g=ctx.createRadialGradient(f.x,f.y,R*.2,f.x,f.y,R);g.addColorStop(0,rgba('#e8f8ff',.35*al));g.addColorStop(.8,rgba('#8fd0f0',.25*al));g.addColorStop(1,rgba('#8fd0f0',0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.46,0,0,7);ctx.fill();
  // frost lines branching out like a snowflake laid on the ground
  ctx.strokeStyle=rgba('#ffffff',.7*al);ctx.lineWidth=1.4;ctx.beginPath();for(let i=0;i<6;i++){const an=i*1.047+.3,ex=Math.cos(an)*R,ey=Math.sin(an)*R*.46;ctx.moveTo(f.x,f.y);ctx.lineTo(f.x+ex,f.y+ey);
    for(const k of [.45,.7]){const bx=f.x+ex*k,by=f.y+ey*k,bl=R*.16;for(const s of [-.6,.6]){ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(an+s)*bl,by+Math.sin(an+s)*bl*.46);}}}ctx.stroke();};
FXK.fnCrystals=(f,a)=>{const R=f.r||110,n=fxN(14),grow=Math.min(1,a/.3),shat=a>.6?(a-.6)/.4:0,rnd2=seeded(f.seed||67);ctx.lineJoin='round';
  for(let i=0;i<n;i++){const an=i/n*6.283+rnd2()*.2,d=R*(.7+rnd2()*.25),x=f.x+Math.cos(an)*d*Math.min(1,a*2.4),y=f.y+Math.sin(an)*d*.46*Math.min(1,a*2.4),hgt=(16+rnd2()*16)*grow,w=4+rnd2()*3,tilt=Math.cos(an)*.35;
    if(!shat){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.fillStyle=rgba('#bfe6ff',.85);ctx.strokeStyle=rgba('#ffffff',.95);ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w*.6,-hgt*.8);ctx.lineTo(0,-hgt);ctx.lineTo(w*.6,-hgt*.8);ctx.lineTo(w,0);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle=rgba('#ffffff',.6);ctx.beginPath();ctx.moveTo(-w*.3,-2);ctx.lineTo(-w*.2,-hgt*.7);ctx.lineTo(w*.1,-hgt*.75);ctx.closePath();ctx.fill();ctx.restore();}
    else for(let k=0;k<3;k++){const sa=an+(k-1)*.8,sd=shat*(20+k*8),sx=x+Math.cos(sa)*sd,sy=y-hgt*.5+Math.sin(sa)*sd*.5+shat*shat*30;
      ctx.fillStyle=rgba(k%2?'#ffffff':'#bfe6ff',1-shat);ctx.beginPath();ctx.moveTo(sx,sy-3);ctx.lineTo(sx+2.4,sy+1.6);ctx.lineTo(sx-2.4,sy+1.6);ctx.closePath();ctx.fill();}}};
FXK.fnMist=(f,a)=>{if(window.LITE)return;const rnd2=seeded(f.seed||71);for(let i=0;i<10;i++){const an=rnd2()*6.28,d=30+a*(60+rnd2()*40),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.46-6-a*8;
  ctx.fillStyle=rgba('#e8f6ff',.3*Math.sin(Math.PI*a));ctx.beginPath();ctx.arc(x,y,10+a*14,0,7);ctx.fill();}};
FXK.fnGlint=(f,a)=>{const rnd2=seeded(f.seed||73),R=f.r||110;for(let i=0;i<fxN(12);i++){const an=rnd2()*6.28,d=rnd2()*R,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.46-rnd2()*30,ph=(a*3+rnd2())%1,s=3*Math.sin(Math.PI*ph);
  if(s<.3)continue;ctx.strokeStyle=rgba('#ffffff',.9*(1-a*.5));ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x+s,y);ctx.moveTo(x,y-s);ctx.lineTo(x,y+s);ctx.stroke();}};
function fnFx(){if(!P)return false;const o={x:P.x,y:P.y,o:P,r:112};fxF({...o,k:'fnDisc',dur:1.2});fxF({...o,k:'fnCrystals',dur:1.1});fxF({...o,k:'fnMist',dur:1.3});fxF({...o,k:'fnGlint',dur:1.3});
  if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.06);return true;}

// ---------- Arc Storm ----------
FXK.asCloud=(f,a)=>{const al=a<.15?a/.15:a>.75?(1-a)/.25:1,cy=f.y-150,rnd2=seeded(f.seed||79);
  for(let i=0;i<fxN(9);i++){const x=f.x+(rnd2()-.5)*150,y=cy+(rnd2()-.5)*24+Math.sin(a*6+i)*2,r=22+rnd2()*18;ctx.fillStyle=rgba(i%2?'#3a3458':'#4a4470',.55*al);ctx.beginPath();ctx.ellipse(x,y,r*1.4,r*.7,0,0,7);ctx.fill();}
  // the cloud flickers from inside between strikes
  if(Math.sin(a*47)>.6){ctx.fillStyle=rgba('#c8b0ff',.25*al);ctx.beginPath();ctx.ellipse(f.x,cy,80,22,0,0,7);ctx.fill();}};
function asFork(x0,y0,x1,y1,rnd2,depth){const pts=[[x0,y0]],n=9;for(let i=1;i<n;i++){const k=i/n;pts.push([x0+(x1-x0)*k+(rnd2()-.5)*26,y0+(y1-y0)*k+(rnd2()-.5)*6]);}pts.push([x1,y1]);
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  if(depth>0){const b=pts[3+Math.floor(rnd2()*4)];const save=ctx.lineWidth;ctx.lineWidth=save*.55;asFork(b[0],b[1],b[0]+(rnd2()-.5)*60,b[1]+40+rnd2()*30,rnd2,depth-1);ctx.lineWidth=save;}}
/* (v2.3.322, user request: no cloud, stronger lightning) each bolt drops straight out of the sky: a faint leader
   flickers down first, then the main bolt hits thick and white-hot with branches, flashes twice, lights up the whole
   screen for an instant, and leaves a glowing scorch with cracks; the last bolt is a big one in the middle */
FXK.asStrike=(f,a)=>{const rnd2=seeded(f.seed||83),big=f.big?1.7:1,top=f.y-300;ctx.lineCap='round';ctx.lineJoin='round';
  // the leader: a thin flicker feeling its way down before the hit
  if(a<.12){const k=a/.12,r3=seeded((f.seed||83)+1);ctx.strokeStyle=rgba('#d8c8ff',.55);ctx.lineWidth=1.2;asFork(f.x+(r3()-.5)*40,top,f.x,top+(f.y-top)*k,r3,0);return;}
  const b=(a-.12)/.88,re=b>.28&&b<.4?.45:1,al=(b<.45?1:(1-b)/.55)*re; // it flickers off and back on, as real lightning does
  if(!window.LITE){ctx.shadowColor='#b89cff';ctx.shadowBlur=26*big;}
  for(const [w,c,o] of [[16*big,'#6a50d0',.35],[8*big,'#a890ff',.6],[3.6*big,'#efe8ff',1],[1.6*big,'#ffffff',1]]){const r3=seeded(f.seed||83);ctx.strokeStyle=rgba(c,o*al);ctx.lineWidth=w;asFork(f.x+(r3()-.5)*40,top,f.x,f.y,r3,window.LITE?1:3);}
  ctx.shadowBlur=0;
  // the flash: the whole screen for an instant, and a white burst where it lands
  if(b<.18){const fl=1-b/.18;ctx.save();ctx.setTransform(typeof DPR!=='undefined'?DPR:1,0,0,typeof DPR!=='undefined'?DPR:1,0,0);ctx.fillStyle=rgba('#e8e0ff',(f.big?.32:.16)*fl);ctx.fillRect(0,0,typeof VW!=='undefined'?VW:innerWidth,typeof VH!=='undefined'?VH:innerHeight);ctx.restore();}
  if(b<.35){const fl=1-b/.35,R=(18+b*70)*big;const g=ctx.createRadialGradient(f.x,f.y-6,0,f.x,f.y-6,R);g.addColorStop(0,rgba('#ffffff',.95*fl));g.addColorStop(.4,rgba('#c8b0ff',.6*fl));g.addColorStop(1,rgba('#8a70e0',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y-6,R,R*.6,0,0,7);ctx.fill();}
  // sparks and bits of ground thrown up
  for(let i=0;i<fxN(14);i++){const an=-rnd2()*3.14,sp=(30+rnd2()*50)*big,x=f.x+Math.cos(an)*sp*b,y=f.y+Math.sin(an)*sp*b*.8+50*b*b;ctx.fillStyle=rgba(i%4?'#efe8ff':'#ffd870',1-b);ctx.fillRect(x-1.4,y-1.4,2.8,2.8);}};
// the scorch left behind: a dark burn with glowing cracks and a little crackle of left-over charge
FXK.asScorch=(f,a)=>{const rnd2=seeded(f.seed||91),big=f.big?1.5:1,al=a<.7?1:(1-a)/.3;
  ctx.fillStyle=rgba('#1a1428',.45*al);ctx.beginPath();ctx.ellipse(f.x,f.y,16*big,7*big,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba('#c8b0ff',.9*al*(1-a*.6));ctx.lineWidth=1.3;ctx.beginPath();
  for(let i=0;i<6;i++){const an=rnd2()*6.28,d=(14+rnd2()*12)*big;let x=f.x,y=f.y;ctx.moveTo(x,y);for(let k=1;k<=3;k++){x=f.x+Math.cos(an+(rnd2()-.5)*.5)*d*k/3;y=f.y+Math.sin(an+(rnd2()-.5)*.5)*d*k/3*.45;ctx.lineTo(x,y);}}ctx.stroke();
  if(Math.sin(a*60+f.seed)>.5&&a<.8){const r3=seeded((f.seed||91)+Math.floor(a*20));ctx.strokeStyle=rgba('#ffffff',.8*al);ctx.lineWidth=1;ctx.beginPath();const an=r3()*6.28;ctx.moveTo(f.x,f.y);
    ctx.lineTo(f.x+Math.cos(an)*8,f.y-6-r3()*6);ctx.lineTo(f.x+Math.cos(an)*14,f.y-2-r3()*8);ctx.stroke();}};
FXK.asArcs=(f,a)=>{const R=f.r||105,al=Math.sin(Math.PI*a),rnd2=seeded((f.seed||89)+Math.floor(a*14));ctx.strokeStyle=rgba('#d8c8ff',.85*al);ctx.lineWidth=1.6;
  for(let i=0;i<fxN(4);i++){const a1=rnd2()*6.28,a2=a1+.6+rnd2()*1.2,r1=R*(.4+rnd2()*.6),r2=R*(.4+rnd2()*.6),x0=f.x+Math.cos(a1)*r1,y0=f.y+Math.sin(a1)*r1*.46,x1=f.x+Math.cos(a2)*r2,y1=f.y+Math.sin(a2)*r2*.46;
    ctx.beginPath();ctx.moveTo(x0,y0);for(let k=1;k<6;k++){const q=k/6;ctx.lineTo(x0+(x1-x0)*q+(rnd2()-.5)*12,y0+(y1-y0)*q+(rnd2()-.5)*8);}ctx.lineTo(x1,y1);ctx.stroke();}
  ctx.strokeStyle=rgba('#c8b0ff',.5*al);ctx.lineWidth=2;ctx.setLineDash([8,8]);ctx.lineDashOffset=a*80;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.46,0,0,7);ctx.stroke();ctx.setLineDash([]);};
function asFx(x,y){if(x==null)return false;fxF({k:'asArcs',x,y,r:105,dur:1.3,t0:now+.1});
  const spots=[[0,0],[-55,-18],[48,22],[20,-34],[-30,30],[62,-8],[-14,40]],T=[.08,.2,.31,.43,.52,.63,.74];
  for(let i=0;i<spots.length;i++){const [dx,dy]=spots[i];fxF({k:'asStrike',x:x+dx,y:y+dy,dur:.36,t0:now+T[i],seed:200+i*7});fxF({k:'asScorch',x:x+dx,y:y+dy,dur:1.8,t0:now+T[i]+.04,seed:300+i*5});
    setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.09);},T[i]*1000+40);}
  // the finale: one big bolt in the middle
  fxF({k:'asStrike',x,y,dur:.5,t0:now+.92,seed:777,big:true});fxF({k:'asScorch',x,y,dur:2.2,t0:now+.96,seed:778,big:true});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.22);},960);
  arSnd(t0=>{T.forEach(d=>{const s=t0+d+.04;noise({ft:'highpass',f:2000,dur:.12,vol:.4,t:s});tone({type:'sawtooth',f:1600,f2:150,dur:.1,vol:.08,lp:6000,t:s});tone({f:80,f2:35,dur:.25,vol:.38,t:s+.01});});
    const s=t0+.96;noise({ft:'highpass',f:1500,dur:.2,vol:.6,t:s});noise({ft:'lowpass',f:900,f2:60,dur:1.8,vol:.6,t:s+.02});tone({f:60,f2:28,dur:1.4,vol:.4,a:.02,t:s});
    tone({type:'sawtooth',f:2000,f2:120,dur:.16,vol:.1,lp:7000,t:s});});return true;}

// ---------- Mana Shield ----------
FXK.msBubble=(f,a)=>{const cx=f.x,cy=f.y-22,Rx=26,Ry=34,knit=Math.min(1,a/.35),al=a<.65?1:(1-a)/.35,lock=a>.35?Math.max(0,1-(a-.35)/.2):0;
  if(!window.LITE){ctx.shadowColor='#7fb8ff';ctx.shadowBlur=10;}
  // hexagon panels flying in to cover the bubble
  for(let row=-2;row<=2;row++)for(let col=-2;col<=2;col++){const u=col*.42+(row&1)*.21,v=row*.36;if(u*u+v*v>1)continue;const k=(Math.abs(row)+Math.abs(col))*.06,p=Math.max(0,Math.min(1,(knit-k)/(1-k*.9)));if(!p)continue;
    const x=cx+u*Rx*(1+(1-p)*1.4),y=cy+v*Ry*(1+(1-p)*1.4),s=7*(1-Math.hypot(u,v)*.35);ctx.fillStyle=rgba('#7fb8ff',.22*al*p);ctx.strokeStyle=rgba('#d8ecff',.85*al*p);ctx.lineWidth=1.1;
    ctx.beginPath();for(let i=0;i<6;i++){const b=i*1.047+.52;ctx.lineTo(x+Math.cos(b)*s,y+Math.sin(b)*s);}ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.shadowBlur=0;ctx.strokeStyle=rgba('#bfe0ff',.8*al*knit);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(cx,cy,Rx+3,Ry+3,0,0,7);ctx.stroke();
  // a ripple running down the bubble as it locks
  if(lock>0){const ry=cy-Ry+(1-lock)*Ry*2;ctx.strokeStyle=rgba('#ffffff',lock);ctx.lineWidth=2.4;const w=Rx*Math.sqrt(Math.max(0,1-((ry-cy)/Ry)**2));ctx.beginPath();ctx.ellipse(cx,ry,w+2,4,0,0,7);ctx.stroke();}};
FXK.msRunes=(f,a)=>{const al=Math.sin(Math.PI*a),G=['ᚠ','ᛉ','ᛟ','ᚱ','ᛞ'];ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  for(let i=0;i<G.length;i++){const an=i*1.257+a*3.4,x=f.x+Math.cos(an)*36,y=f.y-22+Math.sin(an)*14,front=Math.sin(an)>0;ctx.fillStyle=rgba(front?'#e8f4ff':'#7fb8ff',al*(front?1:.5));ctx.fillText(G[i],x,y);}};
function msFx(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'msBubble',dur:1.6});fxF({...o,k:'msRunes',dur:1.6});fxF({...o,k:'ring',col:'#7fb8ff',r:46,dur:.5});return true;}

// ---------- sounds that replace the shared chime when each spell goes off ----------
if(typeof WD_SND!=='undefined')Object.assign(WD_SND,{
  // Ember Bolt: a spark and a rising breathy roar as the fireball leaves the hand
  emberbolt:t=>{noise({ft:'bandpass',f:3000,dur:.03,vol:.3,q:2,t});noise({ft:'bandpass',f:300,f2:1400,dur:.35,vol:1.3,q:.9,t});tone({type:'sawtooth',f:90,f2:160,dur:.3,vol:.18,lp:600,t});},
  // Frost Nova: a high icy shimmer, a crackle of freezing, then glassy breaking
  frostnova:t=>{[2093,2637,3136,3520].forEach((f,i)=>tone({f,dur:.5,vol:.05,t:t+i*.03,send:true}));for(let i=0;i<8;i++)noise({ft:'bandpass',f:4000+i*250,dur:.02,vol:.14,q:3,t:t+.05+i*.035});
    noise({ft:'lowpass',f:3000,f2:600,dur:.35,vol:.25,t});tone({f:140,f2:70,dur:.2,vol:.25,t});
    for(let i=0;i<7;i++)tone({type:'triangle',f:3000-i*220+(i%2)*300,dur:.08,vol:.06,t:t+.62+i*.03});noise({f:5000,dur:.2,vol:.12,t:t+.62});},
  // Arc Storm: a crackle of charge as the cloud gathers (the strikes and thunder come from the storm itself)
  arcstorm:t=>{for(let i=0;i<5;i++)noise({ft:'bandpass',f:3000+i*500,dur:.02,vol:.15,q:3,t:t+i*.025});tone({type:'sawtooth',f:200,f2:600,dur:.12,vol:.05,lp:2500,t});},
  // Mana Shield: a rising glassy hum, then a soft bell as it locks
  manashield:t=>{tone({type:'triangle',f:220,f2:440,slide:.35,dur:.4,vol:.14,a:.05,t});tone({f:330,f2:660,slide:.35,dur:.4,vol:.06,a:.05,t});
    [880,1320,1760].forEach((f,i)=>tone({f,dur:.9,vol:.08-i*.02,t:t+.36,send:true}));noise({f:6000,dur:.3,vol:.06,t:t+.36});},
});

// ---------- hooking them in ----------
// Ember Bolt: dress its shot as a fireball and play the burst where it actually lands
if(SKILLS.emberbolt){const _eb=SKILLS.emberbolt.run;SKILLS.emberbolt.run=function(l,t){const n0=shots.length;const r=_eb.apply(this,arguments);
  for(let i=n0;i<shots.length;i++){const s=shots[i];if(s.to===t&&s.kind==='orb'){s.draw=ebDraw;const hit=s.onHit;s.onHit=function(){try{ebImpact(t);}catch(e){}return hit&&hit.apply(this,arguments);};break;}}return r;};}
// Frost Nova and Arc Storm: their plain built-in ring and bolts give way to the new look
for(const [id,ks] of [['frostnova',['nova']],['arcstorm',['bolt','ring']]])if(SKILLS[id]){const _r=SKILLS[id].run;SKILLS[id].run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--)if(ks.includes(fx[i].k)&&!fx[i].seed)fx.splice(i,1);return r;};}
