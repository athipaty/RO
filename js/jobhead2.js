"use strict";
/* ================= headpieces for the mages, priests, shadows and smiths (v2.3.660) =================
   The other twenty callings, in the same hand as js/jobhead.js (which has the swordsmen and archers) and behind the
   same switch: nothing shows unless window.JOBHEAD_ON is set. A cosmetic hat the player wears still wins. Looks only.
   x,hy = the head's centre, f = facing, bk = seen from behind, o = the calling's colours. */
const jh2Begin=(w=1.4)=>{ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=w;ctx.lineJoin='round';};
const jh2Glint=(x,y,w,f)=>{ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.ellipse(x,y,w,w*.36,-f*.3,0,7);ctx.fill();};
const jh2Star=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}ctx.closePath();ctx.fill();};
const jh2Glow=(x,y,r,c,a=.5)=>{ctx.save();ctx.globalAlpha*=a*(.75+.25*Math.sin(now*3));ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore();};
// an emblem: star, heart, sun, moon, eye, bolt, coin or rune
function jh2Mark(kind,x,y,c,f){ctx.save();ctx.strokeStyle=JH_OL;ctx.lineWidth=.9;ctx.fillStyle=c;
  if(kind==='star'){jh2Star(x,y,3.6,c);ctx.stroke();}
  else if(kind==='heart'){ctx.beginPath();ctx.moveTo(x,y+2.8);ctx.bezierCurveTo(x-5,y-.5,x-2.6,y-4,x,y-1.2);ctx.bezierCurveTo(x+2.6,y-4,x+5,y-.5,x,y+2.8);jhFS();}
  else if(kind==='sun'){for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(x+Math.cos(a-.2)*2.6,y+Math.sin(a-.2)*2.6);ctx.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5);ctx.lineTo(x+Math.cos(a+.2)*2.6,y+Math.sin(a+.2)*2.6);ctx.fill();}ctx.beginPath();ctx.arc(x,y,2.6,0,7);jhFS();}
  else if(kind==='moon'){ctx.beginPath();ctx.arc(x,y,3.6,.5,Math.PI*1.75);ctx.quadraticCurveTo(x-.5,y-.5,x+3.1,y+1.7);ctx.closePath();jhFS();}
  else if(kind==='eye'){ctx.beginPath();ctx.moveTo(x-4.4,y);ctx.quadraticCurveTo(x,y-4,x+4.4,y);ctx.quadraticCurveTo(x,y+4,x-4.4,y);jhFS();ctx.fillStyle=JH_OL;ctx.beginPath();ctx.ellipse(x,y,1,2,0,0,7);ctx.fill();}
  else if(kind==='bolt'){ctx.beginPath();ctx.moveTo(x+1,y-5);ctx.lineTo(x-2.6,y+.6);ctx.lineTo(x-.2,y+.6);ctx.lineTo(x-1.2,y+5);ctx.lineTo(x+2.8,y-1);ctx.lineTo(x+.4,y-1);ctx.closePath();jhFS();}
  else if(kind==='coin'){ctx.beginPath();ctx.arc(x,y,3.4,0,7);jhFS();ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.stroke();}
  else if(kind==='rune'){ctx.strokeStyle=c;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x-1.5,y+3.5);ctx.lineTo(x-1.5,y-3.5);ctx.lineTo(x+2,y-1.5);ctx.lineTo(x-1.5,y);ctx.lineTo(x+2,y+3.5);ctx.stroke();}
  ctx.restore();}
// a band across the brow
function jh2Band(x,hy,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-14.2,hy-3.4);ctx.quadraticCurveTo(x,hy-9.6,x+14.2,hy-3.4);ctx.lineTo(x+14,hy-.4);ctx.quadraticCurveTo(x,hy-6,x-14,hy-.4);ctx.closePath();jhFS();}
Object.assign(JOB_HEAD,{
  // ---- a tall bent wizard's hat with a wide brim ----
  wizhat(x,hy,f,bk,o){jh2Begin();const sw=Math.sin(now*2)*.8;
    ctx.fillStyle=o.c;ctx.beginPath();ctx.ellipse(x,hy-8.5,19.5,5.2,0,0,7);jhFS();
    ctx.beginPath();ctx.moveTo(x-12,hy-10);ctx.quadraticCurveTo(x-8,hy-24,x-f*1,hy-30);ctx.quadraticCurveTo(x-f*9,hy-32,x-f*14+sw,hy-25);ctx.quadraticCurveTo(x-f*5,hy-27,x-f*3,hy-22);ctx.quadraticCurveTo(x+9,hy-18,x+12,hy-10);ctx.quadraticCurveTo(x,hy-6.5,x-12,hy-10);ctx.closePath();jhFS();
    ctx.fillStyle=o.band;ctx.beginPath();ctx.moveTo(x-11.8,hy-13.5);ctx.quadraticCurveTo(x,hy-10.5,x+11.6,hy-13.5);ctx.lineTo(x+12,hy-10);ctx.quadraticCurveTo(x,hy-6.5,x-12,hy-10);ctx.closePath();jhFS();
    if(o.stars)for(const [dx,dy,r] of [[-5,-18,2],[5,-16,1.5],[1,-23,1.3]])jh2Star(x+f*dx,hy+dy,r,o.stars);
    if(!bk)jh2Mark(o.mark,x+f*4,hy-10.6,o.gem,f);jh2Glint(x-f*7,hy-16,3.6,f);ctx.restore();},
  // ---- a brow band with swept wings and a jewel; crackle: sparks above it ----
  wingband(x,hy,f,bk,o){jh2Begin();
    for(const k of [-1,1]){ctx.fillStyle=o.wing;ctx.beginPath();ctx.moveTo(x+k*11,hy-6);ctx.quadraticCurveTo(x+k*20,hy-13,x+k*23,hy-24);ctx.quadraticCurveTo(x+k*18,hy-19,x+k*16,hy-19);ctx.quadraticCurveTo(x+k*20,hy-14,x+k*15,hy-12);ctx.quadraticCurveTo(x+k*18,hy-9,x+k*13,hy-1);ctx.closePath();jhFS();}
    jh2Band(x,hy,o.c);
    if(!bk){jh2Glow(x+f*1.2,hy-9,6,o.gem,.45);jh2Mark(o.mark,x+f*1.2,hy-9,o.gem,f);}
    if(o.crackle){ctx.strokeStyle=o.crackle;ctx.lineWidth=1.6;for(const k of [-1,0,1]){const t=Math.sin(now*9+k*2)*1.6,px=x+k*9,py=hy-21-(k?0:4);ctx.beginPath();ctx.moveTo(px-3,py+3);ctx.lineTo(px+t,py);ctx.lineTo(px-t,py-2);ctx.lineTo(px+3,py-6);ctx.stroke();}}
    ctx.restore();},
  // ---- a hood round the head, open for the face; mask, skull, snake and fangs as asked ----
  hood(x,hy,f,bk,o){jh2Begin();
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-15.6,hy+9);ctx.quadraticCurveTo(x-19,hy-16,x-f*2,hy-19);if(o.peak)ctx.quadraticCurveTo(x-f*8,hy-24,x-f*15,hy-22);ctx.quadraticCurveTo(x+19,hy-16,x+15.6,hy+9);ctx.quadraticCurveTo(x,hy+13,x-15.6,hy+9);ctx.closePath();
    if(!bk){ctx.moveTo(x+f*1.2+11.6,hy+2.4);ctx.ellipse(x+f*1.2,hy+2.4,11.6,11,0,0,7);}ctx.fill('evenodd');ctx.stroke();
    ctx.strokeStyle=o.trim;ctx.lineWidth=1.6;if(!bk){ctx.beginPath();ctx.ellipse(x+f*1.2,hy+2.4,12.4,11.8,0,Math.PI*.82,Math.PI*2.18);ctx.stroke();}ctx.strokeStyle=JH_OL;ctx.lineWidth=1.4;
    if(o.mask&&!bk){ctx.fillStyle=o.mask;ctx.beginPath();ctx.moveTo(x-10,hy+6.4);ctx.quadraticCurveTo(x+f*2,hy+4.6,x+10,hy+6.4);ctx.quadraticCurveTo(x+f*2,hy+16,x-10,hy+6.4);ctx.closePath();jhFS();}
    if(o.skull&&!bk){const sx=x+f*1.2,sy=hy-11;ctx.fillStyle='#ece5d2';ctx.beginPath();ctx.ellipse(sx,sy,6.4,5.4,0,0,7);jhFS();ctx.beginPath();ctx.roundRect(sx-3.4,sy+3.4,6.8,3.6,1.2);jhFS();
      ctx.fillStyle=JH_OL;for(const k of [-2.6,2.6]){ctx.beginPath();ctx.arc(sx+k,sy+.2,1.9,0,7);ctx.fill();}jh2Glow(sx-2.6,sy+.2,1.3,o.skull,1);jh2Glow(sx+2.6,sy+.2,1.3,o.skull,1);}
    if(o.snake){const s=Math.sin(now*3)*1.2;ctx.strokeStyle=JH_OL;ctx.lineWidth=5.4;ctx.beginPath();ctx.moveTo(x-14,hy-4);ctx.quadraticCurveTo(x,hy-17,x+f*9,hy-13);ctx.quadraticCurveTo(x+f*17,hy-13,x+f*15,hy-21+s);ctx.stroke();
      ctx.strokeStyle=o.snake;ctx.lineWidth=3.2;ctx.stroke();ctx.strokeStyle=JH_OL;ctx.lineWidth=1.2;ctx.fillStyle=o.snake;ctx.beginPath();ctx.ellipse(x+f*16,hy-22+s,3.8,2.8,-f*.3,0,7);jhFS();
      ctx.fillStyle='#ffe040';ctx.beginPath();ctx.arc(x+f*17,hy-23+s,1,0,7);ctx.fill();ctx.strokeStyle='#e0304a';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x+f*19.5,hy-21.5+s);ctx.lineTo(x+f*23,hy-20+s);ctx.stroke();}
    if(o.mark&&!bk)jh2Mark(o.mark,x+f*1.2,hy-12,o.gem,f);
    jh2Glint(x-f*6,hy-13,4.4,f);ctx.restore();},
  // ---- a headband with trailing tails and a half mask ----
  ninja(x,hy,f,bk,o){jh2Begin();const s=Math.sin(now*4)*1.6;
    ctx.fillStyle=o.tail;for(const [a,b] of [[0,0],[5,4]]){ctx.beginPath();ctx.moveTo(x-f*12,hy-5+a*.5);ctx.quadraticCurveTo(x-f*22,hy-8+a+s,x-f*29,hy-2+b+s);ctx.quadraticCurveTo(x-f*21,hy-1+a,x-f*12,hy-1);ctx.closePath();jhFS();}
    jh2Band(x,hy,o.c);
    if(!bk){ctx.fillStyle=o.plate;ctx.beginPath();ctx.roundRect(x+f*1.2-4.6,hy-9.6,9.2,4.6,1.4);jhFS();
      ctx.fillStyle=o.mask;ctx.beginPath();ctx.moveTo(x-11.6,hy+6);ctx.quadraticCurveTo(x+f*2,hy+4.4,x+11.6,hy+6);ctx.quadraticCurveTo(x+f*2,hy+16.5,x-11.6,hy+6);ctx.closePath();jhFS();}
    ctx.restore();},
  // ---- a veil falling to the shoulders under a gold band ----
  veil(x,hy,f,bk,o){jh2Begin();
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-18,hy+15);ctx.quadraticCurveTo(x-18,hy-18,x,hy-18.5);ctx.quadraticCurveTo(x+18,hy-18,x+18,hy+15);ctx.quadraticCurveTo(x+12,hy+13,x+11.6,hy+10);
    if(bk)ctx.quadraticCurveTo(x,hy+17,x-11.6,hy+10);else{ctx.quadraticCurveTo(x+14,hy-9,x+f*1.2,hy-8);ctx.quadraticCurveTo(x-14,hy-9,x-11.6,hy+10);}
    ctx.quadraticCurveTo(x-12,hy+13,x-18,hy+15);ctx.closePath();jhFS();
    jh2Band(x,hy-3.5,o.band);if(!bk){jh2Glow(x+f*1.2,hy-12,5.5,o.gem,.35);jh2Mark(o.mark,x+f*1.2,hy-12,o.gem,f);}
    if(o.orb){const a=now*1.6,ox=x+Math.cos(a)*19,oy=hy-18+Math.sin(a)*4;jh2Glow(ox,oy,5,o.orb,.5);ctx.fillStyle=o.orb;ctx.beginPath();ctx.arc(ox,oy,2.8,0,7);jhFS();}
    jh2Glint(x-f*7,hy-13,4,f);ctx.restore();},
  // ---- a ring of points: sun rays, floating stars, void shards or a crown of coins ----
  diadem(x,hy,f,bk,o){jh2Begin(1.2);
    if(o.rays)for(let i=-3;i<=3;i++){const a=-Math.PI/2+i*.36,l=i%2?22:28;ctx.fillStyle=o.rays;ctx.beginPath();ctx.moveTo(x+Math.cos(a-.11)*13,hy-3+Math.sin(a-.11)*13);ctx.lineTo(x+Math.cos(a)*l,hy-3+Math.sin(a)*l);ctx.lineTo(x+Math.cos(a+.11)*13,hy-3+Math.sin(a+.11)*13);ctx.closePath();jhFS();}
    if(o.float)for(let i=-2;i<=2;i++){const px=x+i*8,py=hy-20+Math.abs(i)*3.4+Math.sin(now*2.4+i)*1.4;jh2Glow(px,py,i?3.6:5,o.float,.45);
      if(o.shard){ctx.fillStyle=o.float;ctx.beginPath();ctx.moveTo(px,py-(i?5:8));ctx.lineTo(px+2.6,py);ctx.lineTo(px,py+(i?4:6));ctx.lineTo(px-2.6,py);ctx.closePath();jhFS();}else{jh2Star(px,py,i?3.4:5,o.float);ctx.stroke();}}
    if(o.points){ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-13.6,hy-5);for(let i=-2;i<=2;i++){ctx.lineTo(x+i*6.2-2,hy-10);ctx.lineTo(x+i*6.2,hy-19+Math.abs(i)*1.6);ctx.lineTo(x+i*6.2+2,hy-10);}ctx.lineTo(x+13.6,hy-5);ctx.quadraticCurveTo(x,hy-11,x-13.6,hy-5);ctx.closePath();jhFS();
      for(let i=-2;i<=2;i++){ctx.fillStyle=o.tip;ctx.beginPath();ctx.arc(x+i*6.2,hy-19.6+Math.abs(i)*1.6,1.9,0,7);jhFS();}}
    jh2Band(x,hy,o.c);if(!bk){jh2Glow(x+f*1.2,hy-8,5,o.gem,.4);jh2Mark(o.mark,x+f*1.2,hy-8.4,o.gem,f);}ctx.restore();},
  // ---- a smith's cap with goggles pushed up; horns and a lit visor for the masters ----
  goggles(x,hy,f,bk,o){jh2Begin();
    if(o.horns)for(const k of [-1,1]){ctx.fillStyle=o.horns;ctx.beginPath();ctx.moveTo(x+k*11,hy-9);ctx.quadraticCurveTo(x+k*22,hy-10,x+k*21,hy-23);ctx.quadraticCurveTo(x+k*17,hy-15,x+k*9,hy-15);ctx.closePath();jhFS();}
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-15,hy-1);ctx.quadraticCurveTo(x-15,hy-18,x,hy-18);ctx.quadraticCurveTo(x+15,hy-18,x+15,hy-1);ctx.quadraticCurveTo(x,hy-7,x-15,hy-1);ctx.closePath();jhFS();
    jh2Band(x,hy-4,o.strap);
    if(!bk)for(const k of [-1,1]){const gx=x+f*1.2+k*5.6,gy=hy-10.4;ctx.fillStyle=o.rim;ctx.beginPath();ctx.arc(gx,gy,4.7,0,7);jhFS();if(o.glow)jh2Glow(gx,gy,5.5,o.glow,.45);ctx.fillStyle=o.glass;ctx.beginPath();ctx.arc(gx,gy,3,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(gx-1,gy-1,.9,0,7);ctx.fill();}
    if(o.mark)jh2Mark(o.mark,x,hy-19.5,o.gem,f);jh2Glint(x-f*7,hy-14,3.6,f);ctx.restore();},
  // ---- a merchant's soft flat cap with a coin badge and a feather ----
  coincap(x,hy,f,bk,o){jh2Begin();const s=Math.sin(now*2.6)*.8;
    ctx.fillStyle=o.feather;ctx.beginPath();ctx.moveTo(x-f*7,hy-13);ctx.quadraticCurveTo(x-f*16,hy-28+s,x-f*27,hy-25+s);ctx.quadraticCurveTo(x-f*17,hy-19,x-f*9,hy-8);ctx.closePath();jhFS();
    ctx.fillStyle=o.c;ctx.beginPath();ctx.moveTo(x-16,hy-5);ctx.quadraticCurveTo(x-20,hy-19,x-f*1,hy-19);ctx.quadraticCurveTo(x+20,hy-19,x+16,hy-5);ctx.quadraticCurveTo(x,hy-10,x-16,hy-5);ctx.closePath();jhFS();
    jh2Band(x,hy-.5,o.band);if(!bk)jh2Mark('coin',x+f*6,hy-7.6,o.gem,f);jh2Glint(x-f*6,hy-14,4.4,f);ctx.restore();}});
Object.assign(JOB_HEADS,{
  arcanist:['wizhat',{c:'#3b4a9a',band:'#e8c25a',gem:'#7fd3ff',mark:'star'}],
  stormcaller:['wingband',{c:'#8a94a8',wing:'#d8e4f4',gem:'#ffe040',mark:'bolt'}],
  tempestsage:['wingband',{c:'#e8c25a',wing:'#ffffff',gem:'#7fe8ff',mark:'bolt',crackle:'#ffe860'}],
  hexweaver:['hood',{c:'#4a2a66',trim:'#c060e0',gem:'#ff5ad0',mark:'eye',peak:1}],
  voidcaller:['diadem',{c:'#2a2040',gem:'#40e8d0',mark:'eye',float:'#a070ff',shard:1}],
  cleric:['veil',{c:'#f6f2e8',band:'#e8c25a',gem:'#f06a8a',mark:'heart'}],
  templar:['diadem',{c:'#eef1f6',gem:'#3a7ad8',mark:'sun',points:1,tip:'#3a7ad8'}],
  oracle:['veil',{c:'#b8a4e8',band:'#c8d0e0',gem:'#fff2b0',mark:'moon',orb:'#bfefff'}],
  dawnknight:['diadem',{c:'#f2cf6a',gem:'#e83a3a',mark:'sun',rays:'#ffb830'}],
  starseer:['wizhat',{c:'#1c2456',band:'#c8d0e0',gem:'#ffe070',mark:'moon',stars:'#ffe890'}],
  shade:['hood',{c:'#2c3040',trim:'#a02838',mask:'#1c1f2a'}],
  nightblade:['ninja',{c:'#a81e2a',tail:'#a81e2a',plate:'#b8bec8',mask:'#24202c'}],
  venomancer:['hood',{c:'#2e5a34',trim:'#9ae040',snake:'#7ac838'}],
  soulreaper:['hood',{c:'#241e30',trim:'#e03050',skull:'#ff4060',peak:1}],
  plaguelord:['hood',{c:'#3a4a28',trim:'#c060e0',mask:'#56682f',snake:'#b060d0'}],
  forgehand:['goggles',{c:'#8a5a32',strap:'#4a3020',rim:'#c8a050',glass:'#8ad0e0'}],
  runesmith:['goggles',{c:'#4a5668',strap:'#22303c',rim:'#9ab0c0',glass:'#60f0e0',glow:'#40e8d0',mark:'rune',gem:'#60f0e0'}],
  forgemaster:['goggles',{c:'#3a2a24',strap:'#1c1410',rim:'#e8a040',glass:'#ffb040',glow:'#ff8020',horns:'#c86a20',mark:'rune',gem:'#ffb040'}],
  coinbreaker:['coincap',{c:'#8a2a3a',band:'#e8c25a',gem:'#ffd040',feather:'#f4efe2'}],
  goldlord:['diadem',{c:'#f2cf6a',gem:'#ffd040',mark:'coin',points:1,tip:'#fff2b0'}]});
