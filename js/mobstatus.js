"use strict";
/* ================= monster status you can see (v2.0.26, user request) =================
   When a hero's skill stuns, freezes, slows or weakens a monster, it now shows clearly:
     - a row of round badges above its head (the same look as the hero's own ailment badges) with the seconds left,
       drawn on top of every monster so a crowd never hides them
     - stunned: bigger gold stars and a dizzy spiral circling the head
     - frozen: the ice block, now with a frosty outline and a glint
     - slowed: a cold blue swirl at the feet
     - weakened (Frail curses): a purple shroud and a cracked-shield mark
   Works for monsters the server runs too (it tells us stunned / frozen / slowed). */
const MST={
  stun:{g:'✦',col:'#ffd24a',name:'Stunned'},
  freeze:{g:'❄',col:'#8fd0f0',name:'Frozen'},
  slow:{g:'≋',col:'#6fb8ff',name:'Slowed'},
  frail:{g:'✕',col:'#c58cff',name:'Weakened'}};
// what a monster has now: [[key, seconds left], …]
function mobStatus(m){const out=[];if(!m||m.dead||m.dying)return out;
  if(m.ailUntil>now&&(m.ail==='stun'||m.ail==='freeze'))out.push([m.ail,m.ailUntil-now]);
  if(m.slowUntil>now)out.push(['slow',m.slowUntil-now]);
  if(m.frailUntil>now&&m.frail)out.push(['frail',m.frailUntil-now]);
  return out;}
// the badges: a dark ring, the colour, the sign, and the seconds under it
function mobStatusBadges(m){const st=mobStatus(m);if(!st.length)return;const s=m.d.size,y=m.y-s*2-24;let x=m.x-(st.length-1)*10;
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  for(const [k,left] of st){const c=MST[k],pulse=1+Math.sin(now*8)*.06;
    ctx.fillStyle='rgba(0,0,0,.65)';ctx.beginPath();ctx.arc(x,y,9*pulse,0,7);ctx.fill();
    ctx.fillStyle=c.col;ctx.beginPath();ctx.arc(x,y,7*pulse,0,7);ctx.fill();
    ctx.fillStyle='#1a120a';ctx.font='800 10px "Alegreya Sans",sans-serif';ctx.fillText(c.g,x,y+.5);
    if(left<60){ctx.font='800 8px "Alegreya Sans",sans-serif';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(0,0,0,.8)';const t=left<10?left.toFixed(1):String(Math.ceil(left));
      ctx.strokeText(t,x,y+14);ctx.fillStyle='#fff';ctx.fillText(t,x,y+14);}
    x+=20;}
  ctx.restore();}
// stronger pictures on the monster itself (render.js calls drawMobAil from drawMob)
drawMobAil=function(m,x,s){
  if(m.ailUntil>now&&m.ail==='freeze'){ctx.save();ctx.globalAlpha=.55;const g=ctx.createLinearGradient(x-s,m.y-s*2,x+s,m.y);g.addColorStop(0,'#eaf8ff');g.addColorStop(1,'#8fcaf0');
    ctx.fillStyle=g;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.8;ctx.beginPath();ctx.roundRect(x-s*1.15,m.y-s*2,s*2.3,s*2.1,4);ctx.fill();ctx.globalAlpha=.95;ctx.stroke();
    const gl=(now*.8)%1;ctx.globalAlpha=.6*(1-gl);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(x-s*1.1+gl*s*2.2,m.y-s*2);ctx.lineTo(x-s*.9+gl*s*2.2,m.y-s*2);ctx.lineTo(x-s*1.2+gl*s*2.2,m.y+s*.1);ctx.lineTo(x-s*1.4+gl*s*2.2,m.y+s*.1);ctx.fill();
    ctx.restore();}
  else if(m.ailUntil>now&&m.ail==='stun'){const hy=m.y-s*2.1;ctx.save();
    ctx.strokeStyle='rgba(255,210,74,.8)';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(x,hy,s*.95,s*.3,0,0,7);ctx.stroke();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 14px "Alegreya Sans",sans-serif';
    for(let i=0;i<3;i++){const a=now*4+i*2.1;ctx.lineWidth=2.5;ctx.strokeStyle='#5a3a08';const px=x+Math.cos(a)*s*.95,py=hy+Math.sin(a)*s*.3;ctx.strokeText('✦',px,py);ctx.fillStyle='#ffe066';ctx.fillText('✦',px,py);}
    ctx.restore();}
  if(m.frailUntil>now&&m.frail){ctx.save();ctx.globalAlpha=.22+Math.sin(now*5)*.06;ctx.fillStyle='#8a4ad0';ctx.beginPath();ctx.ellipse(x,m.y-s*.9,s*1.2,s*1.15,0,0,7);ctx.fill();
    ctx.globalAlpha=.7;ctx.strokeStyle='#c58cff';ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x,m.y+1,s*1.1,s*.35,0,0,7);ctx.stroke();ctx.restore();}
  if(m.slowUntil>now){ctx.save();ctx.strokeStyle='rgba(111,184,255,.85)';ctx.lineWidth=1.6;const a=now*3;
    for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(x,m.y+1,s*(.8+i*.35),s*(.25+i*.1),0,a+i*2,a+i*2+3.6);ctx.stroke();}ctx.restore();}};
// the badges go on top of everything else in the world (after the effects, before the names)
{const _dfxMS=drawFx;drawFx=function(){const r=_dfxMS.apply(this,arguments);
  try{if(typeof mobs!=='undefined'&&P)for(const m of mobs){if(m.dead||!(m.ailUntil>now||m.slowUntil>now||m.frailUntil>now))continue;
    if(Math.abs(m.x-P.x)>900||Math.abs(m.y-P.y)>800)continue;at(m.x,m.y,()=>mobStatusBadges(m));}}catch(e){}
  return r;};}
