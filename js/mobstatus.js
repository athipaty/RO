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
  if(m.ailUntil>now&&m.ail==='freeze'){if(m._iceUntil!==m.ailUntil){m._iceUntil=m.ailUntil;m._iceT0=now;m._iceSeed=Math.random()*1000;}
    iceCrystal(x,m.y,s,m._iceSeed,now-m._iceT0,m.ailUntil-now);}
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

/* (v2.3.317, user request) frozen monsters: a cluster of jagged ice crystals instead of a square block. One big faceted
   body round the monster, crystal spikes jutting out at different angles and heights (each a two-tone prism, light on
   the side the light comes from), frost spreading on the ground, a glint sweeping over the ice and sparkles twinkling.
   It grows in over the first 0.25 s and cracks away in the last 0.4 s. The shape is fixed for each freeze (seed). */
function iceCrystal(x,fy,s,seed,age,left){
  const rnd1=k=>{const v=Math.sin(seed*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};
  const grow=Math.min(1,age/.25),gone=left<.4?left/.4:1,k=grow*gone,R=s*1.2,H=s*2.2;if(k<=0)return;
  ctx.save();ctx.lineJoin='round';
  // frost on the ground: a pale patch with a few cracks running out
  ctx.globalAlpha=.6*k;ctx.fillStyle='#dff4ff';ctx.beginPath();ctx.ellipse(x,fy+1,R*1.35,R*.42,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1;ctx.beginPath();
  for(let i=0;i<6;i++){const a=rnd1(i)*Math.PI*2,l=R*(.9+rnd1(i+9)*.6);ctx.moveTo(x+Math.cos(a)*R*.5,fy+1+Math.sin(a)*R*.16);ctx.lineTo(x+Math.cos(a)*l,fy+1+Math.sin(a)*l*.32);}ctx.stroke();
  ctx.translate(x,fy);ctx.scale(1,.35+.65*grow);ctx.translate(-x,-fy);
  const prism=(bx,by,ang,len,wd)=>{ // one pointed crystal from its base, two facets
    const ca=Math.cos(ang),sa=Math.sin(ang),px=-sa,py=ca,tx=bx+ca*len,ty=by+sa*len,mx=bx+ca*len*.72,my=by+sa*len*.72;
    const L=[bx+px*wd,by+py*wd],Rr=[bx-px*wd,by-py*wd],ML=[mx+px*wd*.9,my+py*wd*.9],MR=[mx-px*wd*.9,my-py*wd*.9];
    ctx.globalAlpha=.78*k;ctx.fillStyle='rgba(205,238,255,1)';ctx.beginPath();ctx.moveTo(...L);ctx.lineTo(...ML);ctx.lineTo(tx,ty);ctx.lineTo(bx,by);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(120,190,235,1)';ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(tx,ty);ctx.lineTo(...MR);ctx.lineTo(...Rr);ctx.closePath();ctx.fill();
    ctx.globalAlpha=.95*k;ctx.strokeStyle='#3f86bf';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(...L);ctx.lineTo(...ML);ctx.lineTo(tx,ty);ctx.lineTo(...MR);ctx.lineTo(...Rr);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(tx,ty);ctx.stroke();};
  // spikes behind the body
  for(let i=0;i<3;i++){const side=i===1?0:(i?1:-1),ang=-Math.PI/2+side*(.55+rnd1(i+20)*.35)+(rnd1(i+30)-.5)*.2;prism(x+side*R*.55,fy-H*.25,ang,H*(.55+rnd1(i+40)*.35),R*(.2+rnd1(i+50)*.08));}
  // the main body: a faceted crystal round the monster
  const pts=[];const n=9;for(let i=0;i<n;i++){const t=i/(n-1),a=Math.PI*(1-t);const rx=R*(1+(rnd1(i+60)-.5)*.22),ry=H*(.92+(rnd1(i+70)-.5)*.18);
    pts.push([x+Math.cos(a)*rx,fy-Math.sin(a)*ry*(i===0||i===n-1?.08:1)]);}
  const top=pts.reduce((m,p)=>p[1]<m[1]?p:m,pts[0]);
  ctx.globalAlpha=.36*k;const g=ctx.createLinearGradient(x-R,fy-H,x+R,fy);g.addColorStop(0,'#f2fbff');g.addColorStop(.45,'#a9daf6');g.addColorStop(1,'#6fb3e4');
  ctx.fillStyle=g;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
  // facets: lines from the top down to the base, and a lit face on the left
  ctx.globalAlpha=.2*k;ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(pts[1][0],pts[1][1]);ctx.lineTo(top[0],top[1]);ctx.lineTo(x-R*.15,fy-H*.1);ctx.lineTo(pts[0][0],pts[0][1]);ctx.closePath();ctx.fill();
  ctx.globalAlpha=.6*k;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=.9;ctx.beginPath();
  for(const i of [2,4,6]){ctx.moveTo(pts[i][0],pts[i][1]);ctx.lineTo(x+(pts[i][0]-x)*.25,fy-H*.08);}ctx.stroke();
  ctx.globalAlpha=.95*k;ctx.strokeStyle='#3f86bf';ctx.lineWidth=1.8;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=.9;ctx.stroke();
  // spikes in front, low on the sides
  for(let i=0;i<2;i++){const side=i?1:-1;prism(x+side*R*.85,fy-1,-Math.PI/2+side*(.9+rnd1(i+80)*.35),H*(.35+rnd1(i+90)*.2),R*.17);}
  // a glint sweeping over the ice
  ctx.save();ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.clip();
  const gl=((now+seed)*.7)%1.6-.3;ctx.globalAlpha=.5*k;ctx.fillStyle='#fff';ctx.beginPath();const gx=x-R+gl*R*2;ctx.moveTo(gx,fy-H);ctx.lineTo(gx+R*.22,fy-H);ctx.lineTo(gx-R*.3,fy);ctx.lineTo(gx-R*.52,fy);ctx.fill();ctx.restore();
  // sparkles
  for(let i=0;i<3;i++){const tw=Math.sin(now*4+i*2.1+seed);if(tw<.3)continue;const sx=x+(rnd1(i+100)-.5)*R*1.6,sy=fy-H*(.25+rnd1(i+110)*.65),r=(1.5+tw*2)*k;
    ctx.globalAlpha=tw*k;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(sx-r,sy);ctx.lineTo(sx+r,sy);ctx.moveTo(sx,sy-r);ctx.lineTo(sx,sy+r);ctx.stroke();}
  // cracking away at the end: a few shards flying off
  if(left<.4){const q=1-left/.4;ctx.fillStyle='#cfeeff';for(let i=0;i<6;i++){const a=-Math.PI*(.1+rnd1(i+120)*.8),d=q*R*1.6;ctx.globalAlpha=(1-q)*.9;
    ctx.beginPath();const cx=x+Math.cos(a)*d,cy=fy-H*.5+Math.sin(a)*d+q*q*20;ctx.moveTo(cx,cy-3);ctx.lineTo(cx+2,cy+1);ctx.lineTo(cx-2,cy+2);ctx.fill();}}
  ctx.restore();}
