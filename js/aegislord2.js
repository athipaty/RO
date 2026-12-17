"use strict";
/* ================= the Aegis Lord's skills look heavier (v2.3.342, user request; the damage is unchanged) =================
   Each keeps its own effect (js/wardenmasterfx.js, js/masterskills3.js) and gains weight around it:
   - Titan Slam: a gold sun sigil gathers under the hero as the shield falls; on impact the screen flashes gold, the
     ground caves into a crater split by glowing gold cracks, light bursts up out of the crack ends, rocks fly, three
     shockwaves roll out, and the screen shakes harder under a deeper boom.
   - Fortress: a golden shield dome rises over the battlements, a sun sigil turns on the ground, a pillar of light
     climbs, a great crest shield shines over the hero and gold motes rise. While it lasts (60 s): a golden ward ring
     with little battlements turning at the feet, a warm glow behind the hero and motes drifting up.
   - Aegis Nova: light draws into the hero, then a sun bursts out with long rays, a holy shield flares overhead, rings
     sweep out, and a pillar of light strikes down on every monster in reach.
   Original drawings and sounds, made for Sigilheart. No canvas filters (they stall the frame). */
function al2Shake(t){if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+t);}
function al2Flash(col,al){if(typeof ts2Flash==='function')ts2Flash(col,al);}
// a gold sun sigil on the ground: two rings, a turning star of rays and a ring of dots
function al2Sun(x,y,R,rot,al){ctx.save();ctx.globalAlpha=al;ctx.strokeStyle='#ffd76a';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x,y,R,R*.42,0,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,y,R*.72,R*.72*.42,0,0,7);ctx.stroke();
  ctx.fillStyle='rgba(255,226,140,.8)';ctx.beginPath();for(let i=0;i<24;i++){const a=rot+i*Math.PI/12,r=i%2?R*.28:R*.66;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.42);}ctx.closePath();ctx.globalAlpha=al*.45;ctx.fill();ctx.globalAlpha=al;ctx.stroke();
  ctx.fillStyle='#fff2c0';for(let i=0;i<16;i++){const a=-rot+i/16*6.283;ctx.beginPath();ctx.arc(x+Math.cos(a)*R*.86,y+Math.sin(a)*R*.86*.42,1.6,0,7);ctx.fill();}ctx.restore();}
// a soft gold glow that fades to nothing at its edge (filled as a circle, so no hard corners show)
function al2Glow(x,y,R,al,c){const g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,rgba(c||'#ffe9a0',al));g.addColorStop(1,rgba(c||'#ffe9a0',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,7);ctx.fill();}
function al2Ring(x,y,q,R,col,w){if(q<0||q>1)return;ctx.strokeStyle=rgba(col,1-q);ctx.lineWidth=(w||5)*(1-q)+1;ctx.beginPath();ctx.ellipse(x,y,10+q*R,(10+q*R)*.42,0,0,7);ctx.stroke();}

// ---------------- Titan Slam ----------------
FXK.al2Gather=(f,a)=>{const al=a<.7?a/.7:1;al2Sun(f.x,f.y,40+a*60,now*2,al*.9);
  for(let i=0;i<10;i++){const an=i/10*6.283+now,d=150*(1-a);ctx.strokeStyle=rgba('#ffe08a',al*.7);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42);ctx.lineTo(f.x+Math.cos(an)*(d+24),f.y+Math.sin(an)*(d+24)*.42);ctx.stroke();}};
FXK.al2Slam=(f,a)=>{const r=seeded(f.seed||743),al=a<.65?1:(1-a)/.35,R=150;
  if(a<.1)al2Flash('#fff2c0',.35*(1-a/.1));
  // the crater
  ctx.fillStyle=rgba('#2a1e10',.5*al);ctx.beginPath();ctx.ellipse(f.x,f.y,56,24,0,0,7);ctx.fill();ctx.fillStyle=rgba('#5a4428',.6*al);ctx.beginPath();ctx.ellipse(f.x,f.y-2,40,16,0,0,7);ctx.fill();
  // glowing gold cracks running out from it
  const ends=[];ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<11;i++){const an=i/11*6.283+r()*.4,L=R*(.6+r()*.5)*Math.min(1,a*5);const pts=[[f.x+Math.cos(an)*30,f.y+Math.sin(an)*13]];
    /* (v2.3.499) more, gentler bends so each crack curves instead of zig-zagging, and thinner */
    let b=an;for(let s=1;s<=9;s++){const d=30+(L-30)*s/9;b+=(r()-.5)*.16;pts.push([f.x+Math.cos(b)*d,f.y+Math.sin(b)*d*.42]);}ends.push(pts[pts.length-1]);
    crkPath(pts,4.2,al,'#ffd76a',1,.6+.4*Math.sin(now*12+i));} /* (v2.3.490) tapered crack, js/crackfx.js */
  // light bursting up out of the crack ends
  if(a>.04&&a<.65){const q=(a-.04)/.61,h=110*Math.sin(Math.min(1,q*2)*Math.PI*.5),bl=1-q;
    for(let i=0;i<ends.length;i+=2){const [x,y]=ends[i],w=7+(i%3)*2;const g=ctx.createLinearGradient(0,y,0,y-h);g.addColorStop(0,rgba('#fff6d0',.9*bl));g.addColorStop(1,rgba('#ffd76a',0));
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-w*.6,y);ctx.quadraticCurveTo(x-w*.2,y-h*.55,x,y-h);ctx.quadraticCurveTo(x+w*.2,y-h*.55,x+w*.6,y);ctx.closePath();ctx.fill(); /* (v2.3.499) a slender pointed shaft of light, not a flat-topped block */al2Glow(x,y,18,.6*bl);}}
  // rocks thrown out
  for(let i=0;i<fxN(18);i++){const an=r()*6.283,v=90+r()*120,t=a*1.2,px=f.x+Math.cos(an)*v*t,py=f.y+Math.sin(an)*v*t*.42-(180+r()*120)*t+340*t*t;if(py>f.y+Math.sin(an)*v*t*.42+2)continue;
    const s=3+r()*5;ctx.save();ctx.translate(px,py);ctx.rotate(a*8+i);ctx.fillStyle=rgba(i%4?'#8a7458':'#c8a46a',al);ctx.strokeStyle=rgba('#3a2a18',al);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-s*.6,-s*.1);ctx.lineTo(-s*.1,-s*.55);ctx.lineTo(s*.6,-s*.25);ctx.lineTo(s*.35,s*.4);ctx.lineTo(-s*.35,s*.35);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();} /* (v2.3.499) a jagged chip of rock, not a square */
  // three shockwaves: gold, white, then dust
  al2Ring(f.x,f.y,a/.45,230,'#ffd76a',10);al2Ring(f.x,f.y,(a-.08)/.45,200,'#fff6d0',6);al2Ring(f.x,f.y,(a-.16)/.6,260,'#b8a07a',8);
  for(let i=0;i<fxN(12);i++){const an=i/12*6.283,d=50+a*150,x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-a*14;ctx.fillStyle=rgba('#c8b088',.35*(1-a));ctx.beginPath();ctx.arc(x,y,12+a*18,0,7);ctx.fill();}
  ctx.lineCap='butt';ctx.lineJoin='miter';};
if(typeof alTitanSlam==='function'){const _ts=alTitanSlam;alTitanSlam=function(){const r=_ts.apply(this,arguments);if(!P)return r;const x=P.x,y=P.y;
  fxF({k:'al2Gather',x,y,dur:.27});fxF({k:'al2Slam',x,y,dur:1.35,t0:now+.25});setTimeout(()=>al2Shake(.55),250);
  fxSnd(t0=>{const h=t0+.25;tone({f:42,f2:22,dur:.9,vol:.7,t:h});noise({ft:'lowpass',f:500,f2:60,dur:1,vol:.55,t:h});tone({f:110,f2:55,dur:.25,vol:.4,t:h+.02});
    for(let i=0;i<6;i++)noise({ft:'bandpass',f:300+i*120,dur:.12,vol:.22,q:2,t:h+.3+i*.08});});return r;};}

// ---------------- Fortress ----------------
FXK.al2Fort=(f,a)=>{const al=a<.15?a/.15:a>.75?(1-a)/.25:1,rise=Math.min(1,a/.35);
  al2Sun(f.x,f.y,78,now*.8,al*.85);al2Glow(f.x,f.y-30,90,.25*al);
  // a pillar of light climbing from the hero
  {const h=220*rise,g=ctx.createLinearGradient(0,f.y,0,f.y-h);g.addColorStop(0,rgba('#fff6d0',.55*al));g.addColorStop(1,rgba('#ffd76a',0));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(f.x-20,f.y);ctx.lineTo(f.x-10,f.y-h);ctx.lineTo(f.x+10,f.y-h);ctx.lineTo(f.x+20,f.y);ctx.closePath();ctx.fill();}
  // the golden shield dome rising over the battlements
  {const Rx=74,H=86*rise;ctx.fillStyle=rgba('#ffe9a0',.14*al);ctx.strokeStyle=rgba('#ffd76a',.75*al);ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(f.x,f.y,Rx,H,0,Math.PI,0);ctx.ellipse(f.x,f.y,Rx,Rx*.42,0,0,Math.PI,false);ctx.closePath();ctx.fill();ctx.beginPath();ctx.ellipse(f.x,f.y,Rx,H,0,Math.PI,0);ctx.stroke();
    ctx.lineWidth=1;ctx.strokeStyle=rgba('#fff2c0',.45*al);for(let i=1;i<5;i++){const k=i/5;ctx.beginPath();ctx.ellipse(f.x,f.y,Rx*Math.cos((k-.5)*Math.PI)*1,H,0,Math.PI,0);ctx.stroke();}
    for(let j=1;j<3;j++){const yy=f.y-H*j/3,rr=Rx*Math.sqrt(1-(j/3)**2);ctx.beginPath();ctx.ellipse(f.x,yy,rr,rr*.3,0,0,7);ctx.stroke();}
    const sh=(a*1.6)%1;if(rise>=1&&sh<.3){const sx=f.x-Rx+sh/.3*Rx*2;const g=ctx.createLinearGradient(sx-14,0,sx+14,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,rgba('#ffffff',.5*al));g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.save();ctx.beginPath();ctx.ellipse(f.x,f.y,Rx,H,0,Math.PI,0);ctx.closePath();ctx.clip();ctx.fillStyle=g;ctx.fillRect(sx-14,f.y-H,28,H);ctx.restore();}}
  // the crest shield over the hero
  if(a>.25&&typeof alShield==='function'){const q=Math.min(1,(a-.25)/.2);alShield(f.x,f.y-100-q*8,1.15,al*q);al2Glow(f.x,f.y-104,40,.35*al*q,'#fff6d0');}
  // gold motes rising
  const r=seeded(f.seed||751);for(let i=0;i<fxN(16);i++){const an=r()*6.283,d=20+r()*60,ph=(a*1.4+r())%1;ctx.fillStyle=rgba(i%2?'#ffe08a':'#ffffff',al*(1-ph));ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,f.y+Math.sin(an)*d*.42-ph*110,1.8+r()*1.4,0,7);ctx.fill();}};
if(typeof alFortress==='function'){const _fo=alFortress;alFortress=function(){const r=_fo.apply(this,arguments);if(!P)return r;
  fxF({k:'al2Fort',x:P.x,y:P.y,o:P,dur:2});setTimeout(()=>al2Shake(.25),500);
  fxSnd(t0=>{tone({f:55,f2:35,dur:.6,vol:.5,t:t0+.5});[392,494,587,784].forEach((f,i)=>tone({type:'sine',f,dur:1.4,vol:.07,t:t0+.7+i*.06,send:true}));});return r;};}
// while Fortress lasts: a golden ward ring at the feet with little battlements turning, a warm glow and drifting motes
{const _dp=drawPlayer;drawPlayer=function(p){const on=p===P&&P&&!P.dead&&P.buffs&&P.buffs.fortress&&P.buffs.fortress.until>now;
  const al=on?Math.min(1,(P.buffs.fortress.until-now)/1.5):0;
  if(on)try{al2Glow(P.x,P.y-24,34,.3*al,'#ffe9a0');for(let i=0;i<8;i++){const an=now*.6+i*.785;if(Math.sin(an)>0)continue;al2Merlon(P.x+Math.cos(an)*26,P.y+Math.sin(an)*10.5,al*.8);}}catch(e){}
  const r=_dp.apply(this,arguments);
  if(on)try{ctx.strokeStyle=rgba('#ffd76a',(.55+.2*Math.sin(now*3))*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(P.x,P.y,26,10.5,0,0,7);ctx.stroke();
    for(let i=0;i<8;i++){const an=now*.6+i*.785;if(Math.sin(an)<=0)continue;al2Merlon(P.x+Math.cos(an)*26,P.y+Math.sin(an)*10.5,al);}
    for(let i=0;i<5;i++){const ph=(now*.5+i/5)%1;ctx.fillStyle=rgba('#ffe08a',(1-ph)*.9*al);ctx.beginPath();ctx.arc(P.x+Math.sin(i*2.5+now)*16,P.y-6-ph*54,1.8,0,7);ctx.fill();}}catch(e){}
  return r;};}
function al2Merlon(x,y,al){ctx.fillStyle=rgba('#e8c060',al);ctx.strokeStyle=rgba('#6a4a18',al);ctx.lineWidth=.9;ctx.fillRect(x-3.5,y-8,7,8);ctx.strokeRect(x-3.5,y-8,7,8);ctx.fillStyle=rgba('#fff2c0',.8*al);ctx.fillRect(x-3.5,y-8,7,1.6);}

// ---------------- Aegis Nova ----------------
FXK.al2Nova=(f,a)=>{const cy=f.y-24;
  if(a<.16){const q=a/.16;// light drawing in
    for(let i=0;i<16;i++){const an=i/16*6.283,d=130*(1-q);ctx.fillStyle=rgba('#fff2c0',q);ctx.beginPath();ctx.arc(f.x+Math.cos(an)*d,cy+Math.sin(an)*d*.6,2.6,0,7);ctx.fill();}al2Glow(f.x,cy,20+q*20,.7*q,'#fff6d0');return;}
  const k=(a-.16)/.84,al=k<.55?1:(1-k)/.45;
  if(k<.1)al2Flash('#fff8e0',.45*(1-k/.1));
  al2Sun(f.x,f.y,150*Math.min(1,k*3),now*1.5,al*.8);al2Glow(f.x,cy,120,.4*al,'#fff2c0');
  // the sun burst: long rays turning slowly
  for(let i=0;i<16;i++){const an=i/16*6.283+k*.5,L=(i%2?150:210)*Math.min(1,k*3.5),w=i%2?.05:.08;
    const g=ctx.createLinearGradient(f.x,cy,f.x+Math.cos(an)*L,cy+Math.sin(an)*L*.6);g.addColorStop(0,rgba('#fffbe8',.85*al));g.addColorStop(1,rgba('#ffd76a',0));
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(f.x,cy);ctx.lineTo(f.x+Math.cos(an-w)*L,cy+Math.sin(an-w)*L*.6);ctx.lineTo(f.x+Math.cos(an+w)*L,cy+Math.sin(an+w)*L*.6);ctx.closePath();ctx.fill();}
  // rings sweeping out over the ground
  al2Ring(f.x,f.y,k/.5,170,'#ffe9a0',10);al2Ring(f.x,f.y,(k-.1)/.5,140,'#ffffff',6);al2Ring(f.x,f.y,(k-.2)/.6,190,'#ffd76a',4);
  // the holy shield flaring over the hero
  if(typeof alShield==='function'){const q=Math.min(1,k*4);alShield(f.x,f.y-92-q*6,1.25+.2*(1-q),al*q);}};
FXK.al2Smite=(f,a)=>{const al=a<.15?a/.15:1-(a-.15)/.85,h=200,w=14*(1-a*.5);
  const g=ctx.createLinearGradient(0,f.y-h,0,f.y);g.addColorStop(0,rgba('#ffd76a',0));g.addColorStop(1,rgba('#fffbe8',.9*al));ctx.fillStyle=g;ctx.fillRect(f.x-w/2,f.y-h,w,h);
  al2Glow(f.x,f.y,30,.7*al,'#fff6d0');al2Ring(f.x,f.y,a,50,'#ffe9a0',4);};
if(typeof SKILLS!=='undefined'&&SKILLS.aegisnova&&SKILLS.aegisnova.run){const _an=SKILLS.aegisnova.run;SKILLS.aegisnova.run=function(){
  try{if(P){const x=P.x,y=P.y;fxF({k:'al2Nova',x,y,o:P,dur:1.25});setTimeout(()=>al2Shake(.4),180);
    if(typeof mobs!=='undefined')for(const m of mobs)if(!m.dead&&Math.hypot(m.x-x,m.y-y)<=140)fxF({k:'al2Smite',x:m.x,y:m.y,dur:.7,t0:now+.2+Math.random()*.12});
    fxSnd(t0=>{[523,659,784,1047].forEach((f,i)=>tone({type:'sine',f,dur:1,vol:.08,t:t0+.18+i*.03,send:true}));tone({f:60,f2:30,dur:.6,vol:.55,t:t0+.18});noise({ft:'lowpass',f:2400,f2:300,dur:.6,vol:.3,t:t0+.18});});}}catch(e){}
  return _an.apply(this,arguments);};}
