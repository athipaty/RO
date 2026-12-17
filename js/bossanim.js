"use strict";
/* ================= bosses: bigger small ones, their own attack moves, and death scenes (v2.3.497, owner request: "1 2 3") =================
   1. The bosses that looked no bigger than a normal monster (the Hopper Chieftain, Greymane Alpha, the Scarab Queen, the
      Mire Matriarch, Old Hornback, Old Woolhorn, the Marsh Hag, the Reef Matriarch...) are drawn bigger. Only the picture:
      the hit box, the reach and every number stay as they were.
   2. Each kind of boss attacks in its own way instead of every one doing the same smash:
        cast   the robed ghosts and witches (Mother of Mists, the Hollow King, the Barrow Queen, the Pale Regent, Astrael,
               Queen Orchidra, the Gloomcap King, the Marsh Hag): rise and lean back gathering power, then thrust their
               hands out and a bolt of their own colour flies at you and bursts
        sweep  the trees (Old Gnarlroot, the Gnarled Elder): twist back, then swing their branches across in a wide arc
        slash  the Mire Matriarch (a mantis): two quick scything cuts, one from each side
        sting  the Dune Tyrant (a scorpion): rears back and drives its tail in; a green splash of venom
        spit   the Thornmother: rears back and spits a thorn that bursts into spikes where it lands
        lash   the Kraken Matron: rises up and slams its tentacles down; a splash of water
        pulse  the Reef Matriarch (a jellyfish): draws in, then bursts out in a pulse with a lightning arc to you
        bite   the Tide Leviathan now lunges and bites (it used to smash)
      The rest keep their move (the golems and giants smash, the beasts leap, bite and gore, the birds dive).
      The blow lands when the game says it does; this only draws the move.
   3. When a boss falls it does not just vanish: golems and giants stagger, slump and crumble into rocks; ghosts rise and
      fade away into wisps; trees topple over with a thud and a fall of leaves; beasts and bugs keel over; sea beasts sink
      under; each with its own sound. */
// ---------------- 1. sizes ----------------
{const S={hopperchief:1.95,lupealpha:1.8,scarabqueen:1.8,mirematriarch:2.1,hornback:1.95,woolhorn:1.8,marshhag:2.2,reefmatriarch:1.9,krakenmatron:1.7,
  thornmother:1.75,gloomking:1.6,orchidra:1.75,fallenpaladin:1.6,antlerking:1.6,barrowqueen:1.55,mistmother:1.6,frostmatron:1.55,dunetyrant:1.55,grandscarecrow:1.55};
 if(typeof BM_EXTRA!=='undefined')for(const id in S)BM_EXTRA[id]=Object.assign(BM_EXTRA[id]||{},{k:S[id]});}

// ---------------- 2. attack moves ----------------
const BA_KINDS={cast:.5,sweep:.55,slash:.3,sting:.5,spit:.45,lash:.52,pulse:.45};
Object.assign(B3_HIT,BA_KINDS);
Object.assign(B3_ATK,{mistmother:'cast',hollowking:'cast',barrowqueen:'cast',paleregent:'cast',astrael:'cast',orchidra:'cast',gloomking:'cast',marshhag:'cast',
  gnarlroot:'sweep',gnarledelder:'sweep',mirematriarch:'slash',dunetyrant:'sting',thornmother:'spit',krakenmatron:'lash',reefmatriarch:'pulse',leviathan:'bite'});
// each caster's magic colour
const BA_COL={mistmother:'#9ad8ff',hollowking:'#b07aff',barrowqueen:'#c09aff',paleregent:'#e0d0ff',astrael:'#fff0a0',orchidra:'#ff8ae0',gloomking:'#c890ff',marshhag:'#a8e060',
  gnarlroot:'#b8e070',gnarledelder:'#c8d880',mirematriarch:'#d8ffb0',dunetyrant:'#a8ff60',thornmother:'#8ad04a',krakenmatron:'#7ad0ff',reefmatriarch:'#bff4ff'};
{const _ap=b3AtkPose;b3AtkPose=function(m,x,y){const kind=B3_ATK[m.d.id];if(!BA_KINDS[kind])return _ap.apply(this,arguments);
  const a=m._b3atk!=null?now-m._b3atk:9,u=a/B3_ATK_DUR;if(u<0||u>=1)return null;
  let dx=m.face<0?-1:1,dy=.3;const tg=m._b3tg;if(tg&&Math.hypot(tg.x-m.x,tg.y-m.y)<400){const wx=tg.x-m.x,wy=tg.y-m.y,sx=(wx-wy)*ISO,sy=(wx+wy)*ISO/2,n=Math.hypot(sx,sy)||1;dx=sx/n;dy=sy/n;}
  const e=t=>t<0?0:t>1?1:t,sm=t=>{t=e(t);return t*t*(3-2*t);};let tx=0,ty=0,rot=0,sxk=1,syk=1,pivot=0;
  // wind-up (0 to w), strike (w to s), recover (s to 1)
  const ph=(w,s)=>({up:u<w?sm(u/w):u<s?1-sm((u-w)/(s-w)):0,go:u<w?0:u<s?sm((u-w)/(s-w)):1-sm((u-s)/(1-s))});
  if(kind==='cast'){const {up,go}=ph(.42,.55);ty=-up*12-go*4;tx=dx*(go*10-up*5);rot=dx*(go*.06-up*.08);syk=1+up*.05;}
  else if(kind==='sweep'){const {up,go}=ph(.42,.6);rot=dx*(-up*.16+go*.2);pivot=-dx*6;tx=dx*(go*14-up*6);ty=dy*go*8;}
  else if(kind==='slash'){const c1=u<.12?sm(u/.12):u<.3?1-sm((u-.12)/.18):0,l1=u<.12?0:u<.3?sm((u-.12)/.18):u<.42?1-sm((u-.3)/.12):0,l2=u<.42?0:u<.6?sm((u-.42)/.18):1-sm((u-.6)/.4);
    tx=dx*(l1*26+l2*30-c1*8);ty=dy*(l1*26+l2*30-c1*8);rot=dx*(l1*.14-l2*.12-c1*.06);}
  else if(kind==='sting'){const {up,go}=ph(.42,.52);tx=dx*(go*30-up*10);ty=dy*(go*30-up*10)-up*6;rot=dx*(go*.1-up*.1);}
  else if(kind==='spit'){const {up,go}=ph(.36,.46);tx=dx*(go*14-up*10);ty=dy*(go*14-up*10)-up*8;rot=dx*(go*.12-up*.14);syk=1+up*.08-go*.06;}
  else if(kind==='lash'){const {up,go}=ph(.42,.54);ty=-up*20+go*4;tx=dx*(go*22-up*4);syk=1+up*.12-go*.1;sxk=1-up*.05+go*.1;}
  else if(kind==='pulse'){const draw=u<.38?sm(u/.38):u<.46?1-sm((u-.38)/.08):0,burst=u<.38?0:u<.46?sm((u-.38)/.08):1-sm((u-.46)/.54);sxk=1-draw*.16+burst*.22;syk=1+draw*.18-burst*.16;ty=-draw*6;}
  if(kind==='slash'&&u>=.6&&!(m._ba2>=m._b3atk)){m._ba2=now;baHit(m,tg,kind,2);}
  if(u>=B3_HIT[kind]&&!(m._b3hit>=m._b3atk)){m._b3hit=now;baHit(m,tg,kind,1);}
  return {tx,ty,rot,sxk,syk,pivot,kind,u};};}
// what the blow looks like where it lands
function baHit(m,tg,kind,n){try{const k=B3_K(m.d),K=k*(typeof BM_SCALE==='function'?BM_SCALE(m.d):1.4),col=BA_COL[m.d.id]||'#ffffff';
  const T=tg||{x:m.x+(m.face<0?-40:40),y:m.y+10},hx=m.x+(T.x-m.x)*.85,hy=m.y+(T.y-m.y)*.85,ang=Math.atan2(T.y-m.y,T.x-m.x);
  const P_=o=>fx.push(Object.assign({t0:now},o));let shake=.1;
  if(kind==='cast'){P_({k:'streak',x0:m.x,y0:m.y-26*K,x:T.x,y:T.y,col,w:9,dur:.32});P_({k:'flare',x:T.x,y:T.y,col,r:46,h:16,dur:.4,t0:now+.12});P_({k:'ring',x:T.x,y:T.y,r:46,col,dur:.45,t0:now+.12});
    for(let i=0;i<2;i++)P_({k:'spark',x:T.x+rnd(-8,8),y:T.y-rnd(4,18),r:rnd(0,6),col,dur:.3,t0:now+.12});}
  else if(kind==='sweep'){P_({k:'crescent',x:hx,y:hy,ang,col,h:22,r:52*K/1.6,w:7,dur:.38});P_({k:'ring',x:hx,y:hy,r:50,col:'#c8b088',dur:.4});
    for(let i=0;i<4;i++)P_({k:'spark',x:hx+rnd(-20,20),y:hy-rnd(0,20),r:rnd(0,6),col:'#a8d070',dur:.35});shake=.16;}
  else if(kind==='slash'){P_({k:'claws',x:hx,y:hy,ang:ang+(n===1?.9:-.9),r:40,col,h:18,dur:.32});P_({k:'spark',x:hx,y:hy-14,r:rnd(0,6),dur:.22});}
  else if(kind==='sting'){P_({k:'flare',x:hx,y:hy,col,r:40,h:10,dur:.4});P_({k:'ring',x:hx,y:hy,r:40,col,dur:.4});for(let i=0;i<4;i++)P_({k:'spark',x:hx+rnd(-10,10),y:hy-rnd(0,12),r:rnd(0,6),col,dur:.3});shake=.14;}
  else if(kind==='spit'){P_({k:'streak',x0:m.x,y0:m.y-18*K,x:T.x,y:T.y,col,w:7,dur:.26});P_({k:'spikes',x:T.x,y:T.y,col,dur:.4,h:14,t0:now+.1});P_({k:'ring',x:T.x,y:T.y,r:40,col,dur:.4,t0:now+.1});}
  else if(kind==='lash'){P_({k:'ring',x:hx,y:hy,r:64*K/1.7,col,dur:.45});P_({k:'crescent',x:hx,y:hy,ang,col:'#bff0ff',h:16,r:44,w:8,dur:.35});
    for(let i=0;i<6;i++)P_({k:'spark',x:hx+rnd(-24,24),y:hy-rnd(0,24),r:rnd(0,6),col:'#bff0ff',dur:.35});shake=.18;}
  else if(kind==='pulse'){P_({k:'ring',x:m.x,y:m.y,r:90*K/1.9,col,dur:.5});P_({k:'ring',x:m.x,y:m.y,r:60*K/1.9,col:'#ffffff',dur:.35});
    P_({k:'chain',x:T.x,y:T.y,pts:[{x:m.x,y:m.y,h:30*K},{x:(m.x+T.x)/2+rnd(-12,12),y:(m.y+T.y)/2,h:22*K},{x:T.x,y:T.y,h:10}],col,dur:.32});}
  if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+shake);}catch(er){}}

// ---------------- 3. death scenes ----------------
const BA_DIE_DUR=2.1;
function baFamily(d){const B=BOSS3D[d.id]||{};if(B.giant)return 'giant';if(B.robe)return 'ghost';if(B.tree)return 'tree';if(B.sea)return B.kind==='jelly'?'jelly':'sea';
  if(B.bird)return 'bird';if(B.yeti)return 'beast';return 'beast';}
{const _km=killMob;killMob=function(m){const was=m&&!m.dead&&m.d&&typeof BOSS3D!=='undefined'&&BOSS3D[m.d.id]&&!window.B3_OFF,x=m&&m.x,y=m&&m.y;const r=_km.apply(this,arguments);
  if(was)try{const fam=baFamily(m.d);fx.push({k:'b3Die',x,y,fam,d:m.d,face:m.face<0?-1:1,pm:{d:m.d,x,y,face:m.face,moving:false,_b3:m._b3,hp:0,_b3tg:null},t0:now,dur:BA_DIE_DUR,seed:(Math.random()*1e4)|0});
    baDieSound(fam,x,y);}catch(e){}
  return r;};}
const BA_OC={c:null};
FXK.b3Die=(f,a)=>{if(typeof drawBoss3d!=='function')return;const d=f.d,x=f.x,y=f.y,F=f.face,fam=f.fam,K=B3_K(d)*(typeof BM_SCALE==='function'?BM_SCALE(d):1.4);
  const e=t=>t<0?0:t>1?1:t,sm=t=>{t=e(t);return t*t*(3-2*t);},inn=t=>{t=e(t);return t*t;};
  let tx=0,ty=0,rot=0,sxk=1,syk=1,al=1,piv=0;
  if(fam==='giant'){const st=a<.22?Math.sin(a*60)*.03*(1-a/.22):0,s=sm((a-.18)/.4);rot=st+F*s*.32;piv=F*8;ty=s*8;syk=1-s*.22;sxk=1+s*.06;al=1-sm((a-.6)/.35);}
  else if(fam==='ghost'){const s=sm(a/.9);ty=-s*34;sxk=1-s*.35;syk=1+s*.35;al=1-inn(a/.85);}
  else if(fam==='tree'){const s=inn(a/.55);rot=F*s*1.3;piv=0;ty=a>.55?Math.sin(e((a-.55)/.12)*Math.PI)*-3:0;al=1-sm((a-.72)/.26);}
  else if(fam==='sea'){const s=sm(a/.85);ty=s*26;syk=1-s*.5;rot=F*Math.sin(a*9)*.04*(1-a);al=1-sm((a-.35)/.55);}
  else if(fam==='jelly'){const s=a<.3?Math.sin(a/.3*Math.PI*.5):1;sxk=1+s*.25;syk=1-s*.12+(a>.3?-.2*sm((a-.3)/.3):0);al=a<.3?1:1-sm((a-.3)/.3);}
  else{const s=sm(a/.42);rot=F*s*1.15;ty=s*6;syk=1-s*.08;al=1-sm((a-.62)/.35);}
  // the figure, drawn on its own layer so it can fade as one piece
  if(al>.01){const main=ctx,T=main.getTransform(),cs=[[x-110*K,y-150*K],[x+110*K,y-150*K],[x-110*K,y+60*K],[x+110*K,y+60*K]].map(([p,q])=>T.transformPoint(new DOMPoint(p,q)));
    const ox=Math.floor(Math.min(...cs.map(q=>q.x))),oy=Math.floor(Math.min(...cs.map(q=>q.y))),w=Math.ceil(Math.max(...cs.map(q=>q.x)))-ox,h=Math.ceil(Math.max(...cs.map(q=>q.y)))-oy;
    if(w>0&&h>0&&w<4000&&h<4000){const oc=BA_OC.c||(BA_OC.c=document.createElement('canvas'));if(oc.width<w||oc.height<h){oc.width=Math.max(oc.width,w);oc.height=Math.max(oc.height,h);}
      const g=oc.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(T.a,T.b,T.c,T.d,T.e-ox,T.f-oy);g.lineJoin='round';g.lineCap='round';
      const fr=typeof FXR!=='undefined'?FXR.on:0;if(typeof FXR!=='undefined')FXR.on=0;ctx=g;
      try{g.translate(x+piv,y+ty);g.rotate(rot);g.scale(sxk,syk);g.translate(-x-piv,-y);g.translate(x+tx,y);const k0=typeof BM_SCALE==='function'?BM_SCALE(d):1.4;g.scale(k0,k0);g.translate(-x-tx,-y);
        const pm=f.pm;pm.x=x;pm.y=y;pm._b3atk=null;drawBoss3d(pm,{x,y});}catch(er){}finally{ctx=main;if(typeof FXR!=='undefined')FXR.on=fr;}
      main.save();main.setTransform(1,0,0,1,0,0);main.globalAlpha=al;main.drawImage(oc,0,0,w,h,ox,oy,w,h);main.restore();}}
  // what it leaves behind
  const r=seeded(f.seed||1),col=d.col||'#8a8070';
  if(fam==='giant'&&a>.45){const t=(a-.45)/.55;for(let i=0;i<14;i++){const an=r()*6.283,v=(30+r()*50)*K/1.6,sz=(3+r()*5)*K/1.6,px=x+Math.cos(an)*v*t,py=y+Math.sin(an)*v*t*.5-(70*t-120*t*t)*K/1.6-r()*30*K*(1-t);
      ctx.fillStyle=rgba(i%3?col:'#2a2420',Math.min(1,2-2*t));ctx.save();ctx.translate(px,Math.min(py,y+Math.sin(an)*v*t*.5));ctx.rotate(t*4+i);ctx.beginPath();ctx.moveTo(-sz,-sz*.6);ctx.lineTo(sz*.8,-sz);ctx.lineTo(sz,sz*.5);ctx.lineTo(-sz*.4,sz);ctx.closePath();ctx.fill();ctx.restore();}
    baDust(x,y,(a-.45)/.55,60*K/1.6,'#a89a88');}
  if(fam==='ghost'){for(let i=0;i<12;i++){const ph=(a*1.2+r())%1,an=r()*6.283+a*3,rr=(10+r()*24)*K/1.6*(1+ph);ctx.fillStyle=rgba(BA_COL[d.id]||'#d8e0ff',(1-ph)*.8*(1-a*.6));
      ctx.beginPath();ctx.arc(x+Math.cos(an)*rr,y-ph*90*K/1.6-20*K,(1.6+r()*1.8)*(1-ph*.5),0,7);ctx.fill();}}
  if(fam==='tree'){if(a>.5)baDust(x+F*40*K,y,(a-.5)/.5,70*K/1.6,'#9a8a6a');for(let i=0;i<10;i++){const t=(a+r()*.6)%1,lx=x+(r()-.5)*90*K+Math.sin(t*9+i)*8,ly=y-(1-t)*90*K;ctx.fillStyle=rgba(i%2?'#6a9a3a':'#a8b84a',(1-a)*.9);
      ctx.save();ctx.translate(lx,ly);ctx.rotate(t*6+i);ctx.beginPath();ctx.ellipse(0,0,3,1.6,0,0,7);ctx.fill();ctx.restore();}}
  if(fam==='sea'||fam==='jelly'){for(let i=0;i<3;i++){const t=e(a*1.4-i*.2);if(t<=0||t>=1)continue;ctx.strokeStyle=rgba('#d8f4ff',(1-t)*.7);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,(20+t*70)*K/1.6,(10+t*35)*K/1.6,0,0,7);ctx.stroke();}
    for(let i=0;i<10;i++){const t=(a*1.5+r())%1;ctx.strokeStyle=rgba('#e8faff',(1-t)*(1-a));ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x+(r()-.5)*60*K/1.6,y-t*50*K/1.6,1.5+r()*2.5,0,7);ctx.stroke();}}
  if(fam==='beast'||fam==='bird'){if(a>.3)baDust(x+F*20*K,y,(a-.3)/.6,55*K/1.6,'#b0a088');}};
function baDust(x,y,t,R,col){if(t<=0||t>=1)return;for(let i=0;i<9;i++){const an=i/9*6.283+.3,d=R*(.3+t*.9);ctx.fillStyle=rgba(col,.4*(1-t));ctx.beginPath();ctx.arc(x+Math.cos(an)*d,y+Math.sin(an)*d*.42-t*10,(6+t*14)*R/60,0,7);ctx.fill();}}
// the sound of it falling (only if it fell where you can hear it)
function baDieSound(fam,x,y){try{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx||typeof ws2Impact!=='function')return;if(P&&Math.hypot(P.x-x,P.y-y)>700)return;const t=AU.ctx.currentTime;WS2K=.95+Math.random()*.1;
  if(fam==='giant'){ws2Impact(t+.05,.8,{f:90,f2:28,grit:5});ws2Thump(t+.5,50,22,.8,.8);rg3Rumble(t+.5,1.2,.4);ws2Grit(t+.95,12,.6,.14,350,1300);for(let i=0;i<6;i++)ws2Thump(t+1+i*.09+Math.random()*.05,160+Math.random()*80,70,.07,.24,'triangle');}
  else if(fam==='ghost'){ws2Pad(t,[392,370,349],1.6,.05,.3,'sine');ws2Noise(t,1.6,'bandpass',1400,500,.16,{swell:.4,q:1.2});const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(620,t);o.frequency.exponentialRampToValueAtTime(180,t+1.5);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(g);g.connect(ws2Bus().inp);o.start(t);o.stop(t+1.7);rg3Chimes(t+.6,5,.8,.02,1800,3200);}
  else if(fam==='tree'){for(let i=0;i<6;i++)ws2Noise(t+i*.13,.12,'bandpass',300+i*40,null,.2,{q:3});ws2Impact(t+1.15,1.1,{f:80,f2:26,grit:6});rg3Rumble(t+1.17,.9,.35);ws2Noise(t+1.2,.8,'highpass',3000,null,.08,{swell:.2});}
  else if(fam==='sea'||fam==='jelly'){ws2Noise(t,1.3,'lowpass',900,180,.35,{swell:.2});for(let i=0;i<8;i++){const d=t+.2+Math.random()*1;ws2Thump(d,500+Math.random()*500,900,.06,.08,'sine');}ws2Thump(t,70,30,.6,.5);}
  else{rs2Growl(t,.9,120,60,.18,{att:.1,rat:22});ws2Impact(t+.5,.9,{f:95,f2:30,grit:4});ws2Noise(t+.55,.6,'lowpass',600,150,.25);}
  }catch(e){}finally{try{WS2K=1;}catch(e){}}}
