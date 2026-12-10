"use strict";
/* ================= Venomancer (Shade's second job): its own skills get their own look and sound (v2.3.238) =================
   - Miasma: a low, rolling fog of sickly green puffs spreads over the area and churns there for the whole four
     seconds; bubbles rise and pop in it, and it darkens with a pulse each time it bites.
   - Venom Coat: thick green venom pours down over the hero from above, runs down them in drips, and a glossy sheen
     sweeps across as it sets.
   - Plague Burst: the monster swells with glowing green veins, then bursts in a splash of venom that sprays
     outward, rings the ground, and leaves splats that fade.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

// ---------- Miasma ----------
FXK.vmCloud=(f,a)=>{const R=f.r||100,T=a*(f.dur||4.2),grow=Math.min(1,a/.08),al=(a>.88?(1-a)/.12:1)*grow,rnd2=seeded(f.seed||419);
  const tick=T%1,pulse=tick<.25?1-tick/.25:0,n=fxN(window.LITE?14:28);
  for(let i=0;i<n;i++){const an=rnd2()*6.28,d=(.2+.8*Math.sqrt(rnd2()))*R*.95*grow,ph=rnd2()*6.28,dr=T*(.3+rnd2()*.4),
      x=f.x+Math.cos(an+dr*.3)*d+Math.sin(T*1.3+ph)*6,y=f.y+Math.sin(an+dr*.3)*d*.45+Math.cos(T*1.1+ph)*3-6,r=(20+rnd2()*18)*(.6+.4*grow);
    ctx.fillStyle=rgba(i%3?'#4a6a20':'#9ad040',(.3+pulse*.16)*al);ctx.beginPath();ctx.ellipse(x,y,r,r*.62,0,0,7);ctx.fill();}
  ctx.strokeStyle=rgba('#b8f070',(.25+pulse*.5)*al);ctx.lineWidth=1.5+pulse*2;ctx.beginPath();ctx.ellipse(f.x,f.y,R*grow,R*.45*grow,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(10);i++){const bx=f.x+(rnd2()-.5)*R*1.4,by=f.y+(rnd2()-.5)*R*.6,sp=.5+rnd2(),ph=(T*sp+rnd2())%1,r=1.5+rnd2()*3;
    if(Math.abs(bx-f.x)/R+Math.abs(by-f.y)/(R*.45)>1.2)continue;const y=by-ph*28;
    if(ph<.85){ctx.strokeStyle=rgba('#d0ff90',.8*al);ctx.lineWidth=1;ctx.beginPath();ctx.arc(bx,y,r,0,7);ctx.stroke();ctx.fillStyle=rgba('#ffffff',.6*al);ctx.fillRect(bx-r*.4,y-r*.5,1.4,1.4);}
    else{const k=(ph-.85)/.15;ctx.strokeStyle=rgba('#d0ff90',(1-k)*al);for(let j=0;j<4;j++){const q=j*1.57+.78;ctx.beginPath();ctx.moveTo(bx+Math.cos(q)*r,y+Math.sin(q)*r);ctx.lineTo(bx+Math.cos(q)*(r+4*k+2),y+Math.sin(q)*(r+4*k+2));ctx.stroke();}}}};
function vmMiasma(x,y){if(x==null)return false;fxF({k:'vmCloud',x,y,r:100,dur:4.2});
  fxSnd(t0=>{noise({ft:'lowpass',f:500,f2:900,dur:1,vol:.35,t:t0});noise({ft:'bandpass',f:2500,dur:.9,vol:.12,q:.8,t:t0+.1});
    for(let k=0;k<4;k++){const s=t0+k;tone({type:'sine',f:90,f2:60,dur:.25,vol:.3,t:s});noise({ft:'lowpass',f:700,dur:.3,vol:.2,t:s});
      for(let i=0;i<5;i++)tone({type:'sine',f:300+((i*37+k*53)%7)*70,f2:600+((i*29+k*11)%5)*120,dur:.05,vol:.12,t:s+.1+i*.13+((i*k)%3)*.03});}});return true;}

// ---------- Venom Coat ----------
FXK.vmCoat=(f,a)=>{const top=f.y-72,rnd2=seeded(f.seed||421),al=a>.8?(1-a)/.2:1;
  if(a<.35){const k=a/.35,len=Math.min(1,k*1.6);ctx.fillStyle=rgba('#7ad040',.85);ctx.beginPath();ctx.moveTo(f.x-6,top-14);ctx.quadraticCurveTo(f.x-3,top+len*30,f.x-5*(1-k),top+len*56);
    ctx.lineTo(f.x+5*(1-k),top+len*56);ctx.quadraticCurveTo(f.x+3,top+len*30,f.x+6,top-14);ctx.closePath();ctx.fill();
    ctx.fillStyle=rgba('#a8f070',.9);ctx.beginPath();ctx.ellipse(f.x,top-16,13,5,0,0,7);ctx.fill();}
  if(a>.2){const k=Math.min(1,(a-.2)/.25);ctx.save();ctx.globalAlpha=al;if(!window.LITE){ctx.shadowColor='#9be35a';ctx.shadowBlur=10;}
    ctx.strokeStyle=rgba('#9be35a',.8);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y-24,15,30*k,0,Math.PI*(1-k),Math.PI*(2+k));ctx.stroke();ctx.restore();ctx.shadowBlur=0;
    for(let i=0;i<fxN(9);i++){const x=f.x+(rnd2()-.5)*30,d0=rnd2()*.4,ph=Math.max(0,Math.min(1,(a-.25-d0*.5)/.45)),y=f.y-50+rnd2()*20+ph*ph*58,r=2+rnd2()*1.8;
      if(ph<=0||ph>=1)continue;ctx.fillStyle=rgba('#8ad84a',al*(1-ph*.3));ctx.beginPath();ctx.moveTo(x,y-r*2.4);ctx.quadraticCurveTo(x+r,y,x,y+r);ctx.quadraticCurveTo(x-r,y,x,y-r*2.4);ctx.fill();}}
  if(a>.55&&a<.85){const k=(a-.55)/.3,y=f.y-58+k*62;ctx.strokeStyle=rgba('#f0ffe0',.9*Math.sin(k*Math.PI));ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(f.x-16,y+5);ctx.lineTo(f.x+16,y-5);ctx.stroke();}
  if(a>.45){const k=(a-.45)/.55;ctx.fillStyle=rgba('#5a9a2a',.35*(1-k));ctx.beginPath();ctx.ellipse(f.x,f.y+2,12+k*18,(12+k*18)*.38,0,0,7);ctx.fill();}};
function vmVenomCoat(){if(!P)return false;fxF({k:'vmCoat',x:P.x,y:P.y,o:P,dur:1.3});
  fxSnd(t0=>{noise({ft:'lowpass',f:400,f2:1200,dur:.45,vol:.8,t:t0});tone({type:'sine',f:180,f2:90,dur:.4,vol:.2,t:t0});
    for(let i=0;i<5;i++)tone({type:'sine',f:520+i*60,f2:260,dur:.07,vol:.14,t:t0+.35+i*.09});
    const s=t0+.72;tone({type:'triangle',f:1975,dur:.4,vol:.1,t:s,send:true});tone({type:'triangle',f:2960,dur:.3,vol:.06,t:s+.05,send:true});noise({ft:'highpass',f:5000,dur:.2,vol:.12,t:s});});return true;}

// ---------- Plague Burst ----------
FXK.vmBurst=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,sw=.3,rnd2=seeded(f.seed||431);
  if(a<sw){const k=a/sw,r=h*.7+k*10+Math.sin(k*40)*1.5;ctx.fillStyle=rgba('#9be35a',.25+k*.3);ctx.beginPath();ctx.arc(f.x,cy,r,0,7);ctx.fill();
    ctx.strokeStyle=rgba('#e0ff90',.5+k*.5);ctx.lineWidth=1.4;for(let i=0;i<6;i++){const an=i*1.047+.3;ctx.beginPath();ctx.moveTo(f.x,cy);
      ctx.lineTo(f.x+Math.cos(an)*r*.5+Math.sin(i)*3,cy+Math.sin(an)*r*.5);ctx.lineTo(f.x+Math.cos(an+.2)*r*k,cy+Math.sin(an+.2)*r*k);ctx.stroke();}return;}
  const k=(a-sw)/(1-sw),R=f.r||80;
  if(k<.2){ctx.fillStyle=rgba('#f0ffc0',.9*(1-k/.2));ctx.beginPath();ctx.arc(f.x,cy,10+k*120,0,7);ctx.fill();}
  ctx.strokeStyle=rgba('#d0ff70',.9*(1-k));ctx.lineWidth=4*(1-k)+1;const rr=Math.min(1,k*2.2)*R;ctx.beginPath();ctx.ellipse(f.x,f.y,rr,rr*.42,0,0,7);ctx.stroke();
  for(let i=0;i<fxN(16);i++){const an=rnd2()*6.28,sp=.5+rnd2()*.6,d=Math.min(1,k*1.8)*R*sp,lift=Math.sin(Math.min(1,k*1.8)*Math.PI)*(14+rnd2()*24),
      x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.42-lift,r=2.5+rnd2()*3.5;
    if(k*1.8<1){ctx.fillStyle=rgba(i%3?'#7ad040':'#d0ff70',1);ctx.beginPath();ctx.ellipse(x,y,r*1.3,r,an,0,7);ctx.fill();}
    else{const q=(k-.556)/.444;ctx.fillStyle=rgba('#5a9a2a',.7*(1-q));ctx.beginPath();ctx.ellipse(x,f.y+Math.sin(an)*d*.42,r*1.8,r*.8,0,0,7);ctx.fill();}}};
function vmPlagueBurst(t){if(!t)return false;fxF({k:'vmBurst',x:t.x,y:t.y,o:t,h:fxSz(t),r:80,dur:1});
  setTimeout(()=>{if(typeof shakeUntil!=='undefined')shakeUntil=Math.max(shakeUntil,now+.15);},300);
  fxSnd(t0=>{tone({type:'sawtooth',f:90,f2:240,dur:.3,vol:.12,lp:900,t:t0});noise({ft:'bandpass',f:600,f2:1400,dur:.3,vol:.15,q:3,t:t0});
    const b=t0+.3;tone({f:110,f2:40,dur:.3,vol:.6,t:b});noise({ft:'lowpass',f:1600,f2:400,dur:.35,vol:.6,t:b});noise({ft:'bandpass',f:2400,dur:.12,vol:.3,q:1,t:b});
    for(let i=0;i<8;i++)noise({ft:'bandpass',f:1200+((i*5)%4)*500,dur:.04,vol:.18,q:2,t:b+.15+i*.05+((i*3)%4)*.012});});return true;}

fxOwnSound(['miasma','venomcoat','plagueburst']);
