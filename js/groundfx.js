"use strict";
/* ================= the shared family skills: their own look and sound (v2.3.250) =================
   Every job of a family has these, so they look and sound the same on all of them.
   - Thorn Snare (Ranger family): thorny vines burst out of the ground, coil into a ring with a few leaves, then sink
     back out of sight - it is a hidden trap.
   - Ember Wall (Arcanist family): a glowing crack splits the ground along the wall's line and flames leap up all along
     it with a gust of embers.
   - Stone Ward (Arcanist family): standing stones rise out of the ground one after another in a ring, with dust, and a
     band of light joins their tops.
   - Haven (Cleric family): a circle of soft green light blooms on the ground, a leaf-and-ring glyph draws itself in it,
     and petals spiral in.
   - Purify (Cleric family): a ring of clear mint water washes out from the hero, droplets leap up and a shimmer runs
     over them.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

const gfRing=(x,y,r,col,al,w)=>{ctx.strokeStyle=rgba(col,al);ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(x,y,r,r*.45,0,0,7);ctx.stroke();};

// ---- Thorn Snare ----
FXK.gfThorns=(f,a)=>{const R=f.r||30,rnd2=seeded(f.seed||901),up=a<.3?a/.3:a<.6?1:Math.max(0,1-(a-.6)/.4);
  ctx.fillStyle=rgba('#3a2a14',.4*(a<.8?1:(1-a)/.2));ctx.beginPath();ctx.ellipse(f.x,f.y,R*1.2,R*.55,0,0,7);ctx.fill();
  for(let i=0;i<fxN(9);i++){const an=i/9*Math.PI*2+rnd2()*.3,bx=f.x+Math.cos(an)*R*.9,by=f.y+Math.sin(an)*R*.4,hh=(22+rnd2()*16)*up,lean=(rnd2()-.5)*.8+Math.cos(an)*.5;
    if(hh<1)continue;const tx=bx+lean*hh*.6,ty=by-hh;ctx.strokeStyle=rgba('#5a4020',1);ctx.lineWidth=3.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx-lean*8,by-hh*.6,tx,ty);ctx.stroke();
    ctx.strokeStyle=rgba('#8a6a34',1);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx-lean*8,by-hh*.6,tx,ty);ctx.stroke();ctx.lineCap='butt';
    ctx.fillStyle=rgba('#d8c090',1);for(let s=1;s<=3;s++){const q=s/4,x=bx+(tx-bx)*q-lean*4*Math.sin(q*Math.PI),y=by+(ty-by)*q;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(s%2?5:-5),y-2);ctx.lineTo(x,y-3);ctx.closePath();ctx.fill();}
    if(i%3===0){ctx.fillStyle=rgba('#6a9a3a',1);ctx.beginPath();ctx.ellipse(tx,ty,4,2,lean,0,7);ctx.fill();}}
  if(a<.25){gfRing(f.x,f.y,R*(.5+a*3),'#c8a060',.9*(1-a/.25),3);}
  for(let i=0;i<fxN(6);i++){const q=(a-.05)/.6;if(q<0||q>1)continue;const an=rnd2()*6.28,d=R*(.5+q*1.4);ctx.fillStyle=rgba('#7aa040',1-q);ctx.beginPath();ctx.ellipse(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.45-Math.sin(q*Math.PI)*18,3.5,1.6,an+q*5,0,7);ctx.fill();}};
function gfThornSnare(x,y){fxF({k:'gfThorns',x,y,r:30,dur:1.1});
  fxSnd(t0=>{noise({ft:'bandpass',f:2500,f2:1200,dur:.3,vol:(.45)*3.0,q:2,t:t0});for(let i=0;i<4;i++)noise({ft:'bandpass',f:700+i*150,dur:.05,vol:(.4)*3.0,q:4,t:t0+.04+i*.05});
    tone({type:'sawtooth',f:140,f2:110,dur:.25,vol:(.12)*3.0,lp:900,t:t0+.05});tone({type:'square',f:1800,dur:.02,vol:(.14)*3.0,lp:5000,t:t0+.62});tone({type:'square',f:1300,dur:.02,vol:(.12)*3.0,lp:5000,t:t0+.66});});}

// ---- Ember Wall ----
FXK.gfEmbers=(f,a)=>{const ang=f.ang||0,ux=Math.cos(ang),uy=Math.sin(ang),L=62,rnd2=seeded(f.seed||911),crack=Math.min(1,a/.18),al=a<.75?1:(1-a)/.25;
  ctx.strokeStyle=rgba('#ffd080',al);ctx.lineWidth=3;if(!window.LITE){ctx.shadowColor='#ff7a2a';ctx.shadowBlur=10;}ctx.beginPath();
  for(let s=-6;s<=6;s++){const q=s/6*crack,x=f.x+ux*L*q+(s%2?3:-3)*uy,y=f.y+uy*L*q-(s%2?3:-3)*ux*.5;s===-6?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();ctx.shadowBlur=0;
  if(a>.12){const k=(a-.12)/.88,hk=k<.25?k/.25:1;for(let i=0;i<fxN(11);i++){const q=(i/10-.5)*2,x=f.x+ux*L*q,y=f.y+uy*L*q,hh=(30+rnd2()*26)*hk*(1-Math.abs(q)*.35),fl=Math.sin(a*40+i*1.7)*4;
      const g=ctx.createLinearGradient(x,y,x,y-hh);g.addColorStop(0,rgba('#fff0b0',.95*al));g.addColorStop(.4,rgba('#ff9a3a',.85*al));g.addColorStop(1,rgba('#c0300a',0));ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(x-8,y);ctx.quadraticCurveTo(x-6+fl,y-hh*.5,x+fl*1.5,y-hh);ctx.quadraticCurveTo(x+6+fl,y-hh*.5,x+8,y);ctx.closePath();ctx.fill();}}
  for(let i=0;i<fxN(16);i++){const st=.1+rnd2()*.4,q=(a-st)/.5;if(q<0||q>1)continue;const s0=(rnd2()-.5)*2,x=f.x+ux*L*s0+(rnd2()-.5)*20,y=f.y+uy*L*s0-q*70;ctx.fillStyle=rgba(i%2?'#ffd060':'#ff7a2a',1-q);ctx.fillRect(x-1.5,y-1.5,3,3);}};
function gfEmberWall(x,y,ang){fxF({k:'gfEmbers',x,y,ang:ang||0,dur:1.2});
  fxSnd(t0=>{tone({type:'sawtooth',f:90,f2:180,dur:.15,vol:(.12)*0.75,lp:900,t:t0});noise({ft:'highpass',f:2000,dur:.1,vol:(.3)*0.75,t:t0});
    noise({ft:'bandpass',f:400,f2:1800,dur:.6,vol:(.7)*0.75,q:1,t:t0+.1});tone({f:80,f2:50,dur:.4,vol:(.35)*0.75,t:t0+.1});for(let i=0;i<10;i++)noise({ft:'highpass',f:3000,dur:.025,vol:(.22)*0.75,t:t0+.25+((i*7)%10)*.07});});}

// ---- Stone Ward ----
FXK.gfStones=(f,a)=>{const R=f.r||40,n=7,rnd2=seeded(f.seed||921),al=a<.8?1:(1-a)/.2;
  ctx.fillStyle=rgba('#5a4a30',.3*al);ctx.beginPath();ctx.ellipse(f.x,f.y,R*1.15,R*1.15*.45,0,0,7);ctx.fill();
  const tops=[];const order=[...Array(n).keys()].sort((p,q)=>Math.sin(p/n*Math.PI*2)-Math.sin(q/n*Math.PI*2));
  for(const i of order){const an=i/n*Math.PI*2-Math.PI/2,x=f.x+Math.cos(an)*R,y=f.y+Math.sin(an)*R*.45,st=i*.06,k=Math.min(1,Math.max(0,(a-st)/.14)),hh=(24+((i*5)%3)*5)*(k<1?k*(1.15-.15*k):1),w=9;
    if(k<=0)continue;tops.push([x,y-hh]);ctx.fillStyle=rgba('#5e5a60',al);ctx.strokeStyle=rgba('#2e2a30',al);ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x-w*.8,y-hh);ctx.lineTo(x,y-hh-4);ctx.lineTo(x+w*.8,y-hh);ctx.lineTo(x+w,y);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=rgba('#9a96a0',al);ctx.beginPath();ctx.moveTo(x-w*.8,y-hh);ctx.lineTo(x,y-hh-4);ctx.lineTo(x,y);ctx.lineTo(x-w,y);ctx.closePath();ctx.fill();
    ctx.strokeStyle=rgba('#ffd27a',al);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-2,y-hh*.75);ctx.lineTo(x+2,y-hh*.5);ctx.lineTo(x-2,y-hh*.3);ctx.stroke();
    if(k<1||a<st+.3){const q=Math.min(1,(a-st)/.3);ctx.fillStyle=rgba('#c8b48a',.6*(1-q));for(let j=0;j<4;j++)ctx.beginPath(),ctx.ellipse(x+(j-1.5)*7*(1+q),y-2,4+q*5,2+q*2,0,0,7),ctx.fill();}}
  if(a>.45){const k=Math.min(1,(a-.45)/.15);ctx.strokeStyle=rgba('#ffe9b0',.75*al*k);ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(f.x,f.y-26,R,R*.45,0,0,7);ctx.stroke();
    if(a<.7){ctx.fillStyle=rgba('#fff2c8',.35*(1-(a-.45)/.25));ctx.beginPath();ctx.ellipse(f.x,f.y-13,R,R*.45+13,0,0,7);ctx.fill();}}};
function gfStoneWard(x,y){ /* v2.3.329: the ward's own stones rise (js/stoneward2.js); this big burst covered the hero, so only its sound is kept */
  if(typeof FXK!=='undefined'&&FXK.swRise)fxF({k:'swRise',x,y,dur:.7}); // (v2.3.335) a see-through golden light rising as it is raised
  fxSnd(t0=>{for(let i=0;i<7;i++){const s=t0+i*.078;tone({f:90+i*9,f2:50,dur:.14,vol:(.38)*1.7,t:s});noise({ft:'lowpass',f:900,f2:300,dur:.12,vol:(.35)*1.7,t:s});}
    noise({ft:'lowpass',f:400,f2:700,dur:.55,vol:(.3)*1.7,t:t0});[523,659,784].forEach((f,i)=>tone({type:'triangle',f,dur:.8,vol:(.09)*1.7,t:t0+.6+i*.03,send:true}));});}

// ---- Haven ----
FXK.gfHaven=(f,a)=>{const R=f.r||95,rnd2=seeded(f.seed||931),bloom=Math.min(1,a/.3),al=a<.75?1:(1-a)/.25;
  const g=ctx.createRadialGradient(f.x,f.y,4,f.x,f.y,R*bloom);g.addColorStop(0,rgba('#e0fff0',.55*al));g.addColorStop(.7,rgba('#9fffc0',.3*al));g.addColorStop(1,rgba('#9fffc0',0));ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(f.x,f.y,R*bloom,R*bloom*.45,0,0,7);ctx.fill();
  gfRing(f.x,f.y,R*bloom,'#c8ffd8',.9*al,3);const draw=Math.min(1,Math.max(0,(a-.15)/.35));
  ctx.strokeStyle=rgba('#9fffc0',.9*al);ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(f.x,f.y,R*.55,R*.55*.45,0,-Math.PI/2,-Math.PI/2+Math.PI*2*draw);ctx.stroke();
  for(let i=0;i<4;i++){const an=i*Math.PI/2+Math.PI/4,k=Math.min(1,Math.max(0,(draw-i*.15)*2));if(k<=0)continue;const x=f.x+Math.cos(an)*R*.55,y=f.y+Math.sin(an)*R*.55*.45;
    ctx.save();ctx.translate(x,y);ctx.scale(1,.55);ctx.rotate(an+Math.PI/2);ctx.fillStyle=rgba('#7ae8a0',al*k);ctx.beginPath();ctx.moveTo(0,-12*k);ctx.quadraticCurveTo(8,0,0,12*k);ctx.quadraticCurveTo(-8,0,0,-12*k);ctx.fill();ctx.restore();}
  for(let i=0;i<fxN(16);i++){const st=rnd2()*.3,q=(a-st)/.6;if(q<0||q>1)continue;const an=rnd2()*6.28+q*3,d=R*(1-q*.85),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.45-Math.sin(q*Math.PI)*16;
    ctx.fillStyle=rgba(i%3?'#e8fff0':'#ffd8e8',(1-q*.6)*al);ctx.beginPath();ctx.ellipse(x,y,4,2,an,0,7);ctx.fill();}};
function gfHaven(x,y){fxF({k:'gfHaven',x,y,r:95,dur:1.6});
  fxSnd(t0=>{[392,494,587,784].forEach((f,i)=>tone({type:'triangle',f,dur:1.3,vol:(.16-i*.025)*1.6,t:t0+i*.09,send:true}));tone({type:'sine',f:196,dur:1.3,vol:(.3)*1.6,t:t0});
    for(let i=0;i<5;i++)tone({type:'sine',f:[2349,2637,3136,2637,3520][i],dur:.25,vol:(.08)*1.6,t:t0+.35+i*.12,send:true});noise({ft:'bandpass',f:900,f2:2500,dur:.9,vol:(.22)*1.6,q:1,t:t0});});}

// ---- Purify ----
FXK.gfWash=(f,a)=>{const rnd2=seeded(f.seed||941),k=Math.min(1,a/.55),al=a<.6?1:(1-a)/.4;
  ctx.fillStyle=rgba('#bfffe8',.25*(1-k));ctx.beginPath();ctx.ellipse(f.x,f.y,20+k*90,(20+k*90)*.45,0,0,7);ctx.fill();
  gfRing(f.x,f.y,20+k*90,'#e8fff8',.95*(1-k),5*(1-k)+1);gfRing(f.x,f.y,12+k*65,'#9fe8d0',.8*(1-k),3*(1-k)+.5);
  for(let i=0;i<fxN(18);i++){const an=rnd2()*6.28,d=20+rnd2()*60,st=rnd2()*.25,q=(a-st)/.5;if(q<0||q>1)continue;const x=f.x+Math.cos(an)*d*(.4+q*.6),y=f.y+Math.sin(an)*d*.45-Math.sin(q*Math.PI)*(30+rnd2()*30);
    ctx.fillStyle=rgba(i%3?'#d8fff4':'#ffffff',1-q*.7);ctx.beginPath();ctx.ellipse(x,y,2.4,3.6,0,0,7);ctx.fill();}
  if(a>.15){const q=(a-.15)/.85;ctx.strokeStyle=rgba('#ffffff',.6*al*(1-q));ctx.lineWidth=2;for(let i=0;i<5;i++){const x=f.x+(i-2)*12,y=f.y-30-q*40-((i*13)%3)*8;ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.stroke();}}};
function gfPurify(){if(!P)return false;fxF({k:'gfWash',x:P.x,y:P.y,o:P,dur:1.1});
  fxSnd(t0=>{noise({ft:'bandpass',f:1200,f2:500,dur:.35,vol:(.55)*2.0,q:1.5,t:t0});noise({ft:'highpass',f:3000,f2:6000,dur:.4,vol:(.25)*2.0,t:t0+.05});
    for(let i=0;i<6;i++)tone({type:'sine',f:900+((i*5)%6)*220,f2:1400+((i*5)%6)*260,dur:.06,vol:(.14)*2.0,t:t0+.08+i*.045});
    tone({type:'triangle',f:1568,dur:.9,vol:(.12)*2.0,t:t0+.15,send:true});tone({type:'triangle',f:2349,dur:.7,vol:(.07)*2.0,t:t0+.17,send:true});});return true;}

// ---- wiring: the base game's placing ring, burst and sound give way to the above ----
fxOwnSound(['thornsnare','emberwall','stoneward','haven','purify']);
const GF_ZONE={thornsnare:(l,x,y)=>gfThornSnare(x,y),emberwall:(l,x,y,ang)=>gfEmberWall(x,y,ang),stoneward:(l,x,y)=>gfStoneWard(x,y),haven:(l,x,y)=>gfHaven(x,y)};
if(typeof ZONE_FX!=='undefined')for(const k in GF_ZONE)ZONE_FX[k]=()=>{};
if(typeof placeZone==='function'){const _pz=placeZone;placeZone=function(k,l,x,y,ang){if(!GF_ZONE[k])return _pz.apply(this,arguments);
  const n0=fx.length,_s=sfx;sfx=function(n){if(n==='cast'||n==='zap')return;return _s.apply(this,arguments);};let r;try{r=_pz.apply(this,arguments);}finally{sfx=_s;}
  for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&!e.seed&&e.k==='ring')fx.splice(i,1);}try{GF_ZONE[k](l,x,y,ang);}catch(e){}return r;};}
if(SKILLS.purify){const _r=SKILLS.purify.run;SKILLS.purify.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--){const e=fx[i];if(e&&e.col==='#bfffe8'&&(e.k==='ring'||e.k==='heal'||e.k==='motes'))fx.splice(i,1);}gfPurify();return r;};}
