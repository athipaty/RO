"use strict";
/* ================= Gale Shot and Trinity Runes: how they look and sound (v2.3.669) =================
   The skills are in js/newskills669.js. Original drawings and sounds, made for Sigilheart. */
// the arrow in flight: a needle with three strands of wind wound round it
function gsArrow(s){const tx=s.to?s.to.x-s.x:1,ty=s.to?s.to.y-10-s.y:0,q=performance.now()/1000;ctx.rotate(Math.atan2((tx+ty)/2,tx-ty));ctx.lineCap='round';
  const g=ctx.createLinearGradient(-70,0,10,0);g.addColorStop(0,'rgba(150,240,210,0)');g.addColorStop(1,'rgba(190,255,230,.55)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(14,0);ctx.quadraticCurveTo(-18,-14,-70,-3);ctx.lineTo(-70,3);ctx.quadraticCurveTo(-18,14,14,0);ctx.fill();
  for(let j=0;j<(window.LITE?2:3);j++){ctx.strokeStyle=j?'rgba(216,255,240,.85)':'rgba(143,232,200,.85)';ctx.lineWidth=2.2;ctx.beginPath();for(let i=0;i<=12;i++){const u=i/12,X=6-u*56,Y=Math.sin(u*9+q*26+j*2.1)*(3+u*8);i?ctx.lineTo(X,Y):ctx.moveTo(X,Y);}ctx.stroke();}
  ctx.strokeStyle='#5a4028';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-22,0);ctx.lineTo(10,0);ctx.stroke();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(7,-5.5);ctx.lineTo(10,0);ctx.lineTo(7,5.5);ctx.closePath();ctx.fill();}
// where it lands: a star, then gusts and leaves rolling on the way the arrow flew (f.an: that direction on the screen)
FXK.gsGust=(f,k)=>{const h=f.h||14,an=f.an||0,al=1-k,tx=f.x,ty=f.y-h*.6;ctx.lineCap='round';
  if(k<.35){const o=1-k/.35;ctx.fillStyle=rgba('#f4fffa',o);ctx.beginPath();for(let i=0;i<8;i++){const R=i%2?5:24*(1-k),b=i*.785;ctx.lineTo(tx+Math.cos(b)*R,ty+Math.sin(b)*R);}ctx.closePath();ctx.fill();}
  for(let j=0;j<4;j++){const r=16+j*9+k*26,b0=an-1+j*.12;ctx.strokeStyle=rgba(j%2?'#e6fff6':'#8fe8c8',.95*al);ctx.lineWidth=4.2-j*.6;ctx.beginPath();ctx.ellipse(tx+Math.cos(an)*k*40,ty+4+Math.sin(an)*k*40,r,r*.62,0,b0,b0+1.9);ctx.stroke();}
  for(let i=0;i<fxN(8);i++){const b=an+(i-3.5)*.2,d=20+k*(60+i%3*16);ctx.fillStyle=rgba(i%2?'#9be35a':'#d8f8a0',al);ctx.save();ctx.translate(tx+Math.cos(b)*d,ty+6+Math.sin(b)*d*.8-Math.sin(k*3)*8);ctx.rotate(b+k*6);ctx.beginPath();ctx.ellipse(0,0,4.6,2,0,0,7);ctx.fill();ctx.restore();}};
// the three stones: they rise in an arc over the monster (never over the hero), then dive in one by one
const TRI_COL=['#ff8a3a','#8fdcff','#c8a0ff'],TRI_G=['ᚲ','ᛁ','ᛋ'];
FXK.triRunes=(f,a)=>{const T=a*f.dur,h=f.h||14,cy=f.y-h*.6,al=a>.82?(1-a)/.18:Math.min(1,a/.08);
  ctx.strokeStyle=rgba('#ffe6b0',.7*al);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,42,18,0,0,7);ctx.stroke();ctx.strokeStyle=rgba('#ffe6b0',.4*al);ctx.beginPath();for(let i=0;i<4;i++){const b=i*2.094+now;ctx.lineTo(f.x+Math.cos(b)*42,f.y+Math.sin(b)*18);}ctx.stroke();
  for(let i=0;i<3;i++){const q=T-TRI_AT[i],c=TRI_COL[i];
    if(q<0){const n=Math.min(1,Math.max(0,(T-i*.05)/.14)),dv=Math.max(0,1+q/.09);let x=f.x+(i-1)*27,y=cy-h-46-(i===1?11:0)+(1-n)*18;x+=(f.x-x)*dv;y+=(cy-y)*dv;
      ctx.save();ctx.globalAlpha=n;const g=ctx.createRadialGradient(x,y,0,x,y,18);g.addColorStop(0,rgba(c,.75));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,18,0,7);ctx.fill();
      ctx.fillStyle='#4a5068';ctx.strokeStyle='#1a1420';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x-7,y-9);ctx.lineTo(x+6,y-10);ctx.lineTo(x+8,y+7);ctx.lineTo(x-6,y+10);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=c;ctx.font='800 14px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(TRI_G[i],x,y);ctx.restore();}
    else if(q<.42){const k=q/.42,o=1-k;ctx.strokeStyle=rgba(c,o);ctx.lineWidth=5*o+1;ctx.beginPath();ctx.ellipse(f.x,f.y,14+k*46,(14+k*46)*.43,0,0,7);ctx.stroke();
      if(i===0)for(let j=0;j<7;j++){const b=j/7*6.283;fg2Flame(f.x+Math.cos(b)*(10+k*20),f.y+Math.sin(b)*(5+k*9),(34+j%3*9)*(1-k*.7),7,now*10+j,'#e0400a','#ffd06a',.9*o);}
      if(i===1)for(let j=0;j<8;j++){const b=j/8*6.283+.3,d=12+Math.min(1,k*3)*18,X=f.x+Math.cos(b)*d,Y=f.y+Math.sin(b)*d*.43,H=26+j%3*8;ctx.fillStyle=rgba(j%2?'#e8faff':'#9adcf8',.92*o);ctx.strokeStyle=rgba('#4a90c0',.7*o);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X-4.5,Y);ctx.lineTo(X+Math.cos(b)*9,Y-H);ctx.lineTo(X+4.5,Y);ctx.closePath();ctx.fill();ctx.stroke();}
      if(i===2){const r=seeded((f.seed||77)+Math.floor(k*4));for(let j=0;j<3;j++){const p=sc2Path(f.x+(j-1)*12,cy-130,f.x+(j-1)*8,f.y,r,.16);sc2Stroke(p,8,rgba('#9a70f0',.35*o));sc2Stroke(p,j===1?3.6:2,rgba('#f4ecff',o));}}}}};
// ---- hooked to the skills ----
fxOwnSound(['galeshot','trinityrunes']);
{const _r=SKILLS.galeshot.run;SKILLS.galeshot.run=function(l,t){if(!t||t.dead)return _r.apply(this,arguments);const n0=shots.length,x0=P.x,y0=P.y;
  const land=()=>{const dx=t.x-x0,dy=t.y-y0;fxF({k:'gsGust',x:t.x,y:t.y,h:fxSz(t),an:Math.atan2((dx+dy)/2,dx-dy),dur:.6});
    fxSnd(t0=>{noise({ft:'bandpass',f:500,f2:1800,dur:.35,vol:.4,q:1,t:t0});tone({f:150,f2:55,dur:.16,vol:.4,t:t0});});};
  let r;
  // an aimed shot (js/aimshot.js) lands at once: nothing new flies, so the gust shows straight away
  r=_r.apply(this,arguments);const s=shots[n0];
  if(s&&s.to===t){s.draw=gsArrow;const h=s.onHit;s.onHit=function(){land();return h&&h.apply(this,arguments);};
    fxSnd(t0=>{noise({ft:'bandpass',f:900,f2:3200,dur:.28,vol:.3,q:1.4,t:t0});tone({type:'triangle',f:220,f2:120,dur:.09,vol:.18,t:t0});});}
  else land();return r;};}
{const _r=SKILLS.trinityrunes.run;SKILLS.trinityrunes.run=function(l,t){if(t&&!t.dead){fxF({k:'triRunes',x:t.x,y:t.y,o:t,h:fxSz(t),dur:1.35});
    fxSnd(t0=>{[330,392,494].forEach((f,i)=>tone({type:'triangle',f,dur:.3,vol:.09,t:t0+i*.05,send:true}));
      const [a,b,c]=TRI_AT.map(x=>t0+x);noise({ft:'lowpass',f:1100,f2:200,dur:.3,vol:.42,t:a});tone({f:110,f2:45,dur:.22,vol:.42,t:a});
      noise({ft:'highpass',f:4200,dur:.12,vol:.2,t:b});[1568,2093,2637].forEach((f,i)=>tone({type:'sine',f,dur:.22,vol:.07,t:b+i*.025}));tone({f:180,f2:80,dur:.12,vol:.3,t:b});
      noise({ft:'highpass',f:2200,dur:.12,vol:.34,t:c});tone({type:'square',f:1700,f2:160,dur:.1,vol:.06,lp:4000,t:c});tone({f:70,f2:32,dur:.45,vol:.45,t:c});});}
  return _r.apply(this,arguments);};}
if(typeof AIM_LINE!=='undefined')AIM_LINE.add('galeshot');
if(typeof ACT_OF!=='undefined')Object.assign(ACT_OF,{galeshot:'shoot',trinityrunes:'slam'});
if(typeof SKART!=='undefined')Object.assign(SKART,{
  galeshot(k){k.glow(34,30,24,'#a8ffe0',.6);k.swing(30,34,24,-150,60,8,'#7fe0c0','#ffffff');k.swing(34,32,17,30,220,6,'#7fe0c0','#ffffff');k.at(33,31,45,1.16,()=>k.arrow('#ffffff','#6ad0a0'));},
  trinityrunes(k){k.at(32,19,0,.68,()=>k.rune('M-3 -8L5 0L-3 8','#ff9a3a'));k.at(18,42,-8,.68,()=>k.rune('M0 -9V9M-5 -4L5 4','#8fe0ff'));k.at(46,42,8,.68,()=>k.rune('M4 -9L-4 -1L4 1L-4 9','#d0a8ff'));k.spark(32,36,6,'#fff6d0');}});
