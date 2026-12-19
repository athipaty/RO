"use strict";
/* ================= the aim of each movement skill has its own look (v2.3.515, user request: "Make each aim direction look nicer too") =================
   Dragging the button of a movement skill (js/movement.js MV_AIMS) draws where you will go, in that skill's style:
     Backstab    a shadow ribbon with violet afterimages sliding along it, crossed daggers where you land
     Smoke Step  puffs of smoke drifting along the way, a swirl of smoke where you land
     Frost Nova  a frosted track with ice crystals on both sides, a turning snowflake where you land
     Hawk Eye    a curved hop arc with feathers riding it, a hunter's ring with chevrons where you land
   The landing mark sits where you will really stop: if a wall, water or a building cuts the move short, the rest of the
   way shows as a faint red dashed line. Drag back onto the button and it all turns red (cancel). Original drawing. */
const AL_COL={backstab:['#b8a8ff','#5a3a9a'],smokestep:['#d8d0e8','#6a6080'],frostnova:['#c8f0ff','#4aa0d0'],hawkeye:['#fff0b0','#7ab040']};
const alA=(hex,al)=>typeof rgba==='function'?rgba(hex,Math.max(0,Math.min(1,al))):hex;
const AL_RED=['#ffb0a0','#c04030'];

function mvAimDraw(id,x0,y0,x1,y1,ex,ey,bad){const [c1,c2]=bad?AL_RED:(AL_COL[id]||['#fff0c0','#a08040']);
  const a=proj(x0,y0),b=proj(x1,y1),e=proj(ex,ey),sx=b.x-a.x,sy=b.y-a.y,len=Math.hypot(sx,sy)||1,ux=sx/len,uy=sy/len,nx=-uy,ny=ux;
  const t=now,P2=(k,h)=>({x:a.x+sx*k,y:a.y+sy*k-(h||0)});
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  // the part a wall cuts off
  if(Math.hypot(e.x-b.x,e.y-b.y)>6){ctx.strokeStyle=alA('#ff8070',.55);ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(e.x,e.y);ctx.stroke();ctx.setLineDash([]);
    ctx.strokeStyle=alA('#ff8070',.8);ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(e.x-5,e.y-5);ctx.lineTo(e.x+5,e.y+5);ctx.moveTo(e.x+5,e.y-5);ctx.lineTo(e.x-5,e.y+5);ctx.stroke();}
  // a soft shadow on the ground under the whole way
  ctx.strokeStyle=alA(c2,.4);ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.strokeStyle=alA(c1,.25);ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();

  if(id==='backstab'){
    // tapering shadow ribbon
    ctx.fillStyle=alA(c2,.85);ctx.beginPath();ctx.moveTo(a.x+nx*4,a.y+ny*4);ctx.lineTo(b.x+nx*13,b.y+ny*13);ctx.lineTo(b.x-nx*13,b.y-ny*13);ctx.lineTo(a.x-nx*3,a.y-ny*3);ctx.closePath();ctx.fill();
    ctx.strokeStyle=alA(c1,1);ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    // afterimages sliding forward
    for(let i=0;i<4;i++){const k=((t*1.6+i/4)%1),p=P2(k),s=6+k*7;ctx.fillStyle=alA(c1,.95*Math.sin(k*Math.PI));
      ctx.beginPath();ctx.moveTo(p.x+ux*s*1.6,p.y+uy*s*1.6);ctx.lineTo(p.x+nx*s*.7,p.y+ny*s*.7);ctx.lineTo(p.x-ux*s*.6,p.y-uy*s*.6);ctx.lineTo(p.x-nx*s*.7,p.y-ny*s*.7);ctx.closePath();ctx.fill();}
    // crossed daggers and a turning crescent ring
    ctx.save();ctx.translate(b.x,b.y);ctx.scale(1.5,1.5);ctx.strokeStyle=alA(c1,.9);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,20,10,0,t*3,t*3+4.2);ctx.stroke();
    ctx.fillStyle=alA(c2,.35);ctx.beginPath();ctx.ellipse(0,0,20,10,0,0,7);ctx.fill();
    for(const s of [-1,1]){ctx.save();ctx.rotate(s*.7);ctx.fillStyle=alA('#ffffff',.95);ctx.beginPath();ctx.moveTo(0,-16);ctx.lineTo(2.6,-3);ctx.lineTo(0,0);ctx.lineTo(-2.6,-3);ctx.closePath();ctx.fill();
      ctx.fillStyle=alA(c1,1);ctx.fillRect(-4,-1,8,2);ctx.fillRect(-1,0,2,5);ctx.restore();}
    ctx.restore();}

  else if(id==='smokestep'){
    // puffs drifting along the way, swelling as they go
    for(let i=0;i<9;i++){const k=((t*.7+i/9)%1),p=P2(k),w=Math.sin(t*3+i*1.7)*6,r=8+k*9,al=Math.sin(k*Math.PI)*.95;
      const g=ctx.createRadialGradient(p.x+nx*w,p.y+ny*w-4,0,p.x+nx*w,p.y+ny*w-4,r);g.addColorStop(0,alA('#ffffff',al));g.addColorStop(.5,alA(c2,al*.8));g.addColorStop(1,alA(c2,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x+nx*w,p.y+ny*w-4,r,0,7);ctx.fill();}
    ctx.strokeStyle=alA(c1,.5);ctx.lineWidth=1.4;ctx.setLineDash([2,7]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.setLineDash([]);
    // a swirl of smoke where you land
    ctx.save();ctx.translate(b.x,b.y);ctx.scale(1.5,1.5);ctx.fillStyle=alA(c2,.3);ctx.beginPath();ctx.ellipse(0,0,22,11,0,0,7);ctx.fill();
    for(let i=0;i<7;i++){const an=t*2+i*Math.PI*2/7,px=Math.cos(an)*18,py=Math.sin(an)*9-4,r=5+Math.sin(t*4+i)*1.5;
      const g=ctx.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,alA(c1,.85));g.addColorStop(1,alA(c1,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill();}
    ctx.fillStyle=alA('#ffffff',.7);ctx.beginPath();ctx.ellipse(0,-4,4,2.4,0,0,7);ctx.fill();ctx.restore();}

  else if(id==='frostnova'){
    // frosted track
    const g=ctx.createLinearGradient(a.x,a.y,b.x,b.y);g.addColorStop(0,alA(c1,.2));g.addColorStop(1,alA(c1,.75));ctx.strokeStyle=g;ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    ctx.strokeStyle=alA('#ffffff',.85);ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    // ice crystals on both sides, rising in turn
    const n=Math.max(3,Math.floor(len/22));for(let i=1;i<=n;i++){const k=i/(n+1),p=P2(k),s=(i%2?1:-1),h=6+((t*2-k*2)%1+1)%1*0;const grow=Math.min(1,Math.max(0,Math.sin((t*2.5-k*3)%(Math.PI*2))*.5+.7));
      const bx=p.x+nx*s*7,by=p.y+ny*s*7,hh=(11+6*(i%3))*grow;ctx.fillStyle=alA(c1,1);ctx.beginPath();ctx.moveTo(bx-4.5,by);ctx.lineTo(bx,by-hh);ctx.lineTo(bx+4.5,by);ctx.closePath();ctx.fill();
      ctx.strokeStyle=alA('#ffffff',.9);ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx,by-hh);ctx.stroke();void h;}
    // a snowflake turning where you land
    ctx.save();ctx.translate(b.x,b.y);ctx.scale(1.5,1.5);ctx.fillStyle=alA(c2,.3);ctx.beginPath();ctx.ellipse(0,0,22,11,0,0,7);ctx.fill();ctx.strokeStyle=alA(c1,.9);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(0,0,22,11,0,0,7);ctx.stroke();
    ctx.scale(1,.55);ctx.rotate(t*.8);ctx.strokeStyle=alA('#ffffff',.95);ctx.lineWidth=2;
    for(let i=0;i<6;i++){ctx.save();ctx.rotate(i*Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-17);ctx.moveTo(0,-10);ctx.lineTo(4,-14);ctx.moveTo(0,-10);ctx.lineTo(-4,-14);ctx.stroke();ctx.restore();}
    ctx.restore();}

  else if(id==='hawkeye'){
    // a hop arc (it is a backflip): drawn over the ground, its shadow under it
    const H=Math.min(46,len*.45),pts=[];for(let i=0;i<=24;i++){const k=i/24;pts.push(P2(k,Math.sin(k*Math.PI)*H));}
    ctx.strokeStyle=alA(c2,.7);ctx.lineWidth=8;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
    ctx.strokeStyle=alA(c1,1);ctx.lineWidth=3.2;ctx.setLineDash([9,5]);ctx.lineDashOffset=-t*30;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.setLineDash([]);
    // feathers riding the arc
    for(let i=0;i<3;i++){const k=((t*.9+i/3)%1),p=P2(k,Math.sin(k*Math.PI)*H),an=Math.atan2(sy-Math.cos(k*Math.PI)*H*Math.PI,sx);
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(an);ctx.scale(1.5,1.5);ctx.globalAlpha=Math.sin(k*Math.PI);ctx.fillStyle=alA('#ffffff',.95);ctx.beginPath();ctx.ellipse(0,0,7,2.6,0,0,7);ctx.fill();
      ctx.strokeStyle=alA(c2,1);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(7,0);ctx.stroke();ctx.restore();}
    // the hunter's ring with chevrons pointing in
    ctx.save();ctx.translate(b.x,b.y);ctx.scale(1.5,1.5);ctx.fillStyle=alA(c2,.25);ctx.beginPath();ctx.ellipse(0,0,22,11,0,0,7);ctx.fill();
    ctx.strokeStyle=alA(c1,.95);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,22,11,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,9,4.5,0,0,7);ctx.stroke();
    const pu=1+Math.sin(t*6)*.12;for(let i=0;i<4;i++){const an=i*Math.PI/2+.785,cx=Math.cos(an)*30*pu,cy=Math.sin(an)*15*pu;
      ctx.save();ctx.translate(cx,cy);ctx.scale(1,.5);ctx.rotate(an+Math.PI);ctx.beginPath();ctx.moveTo(-5,-5);ctx.lineTo(1,0);ctx.lineTo(-5,5);ctx.stroke();ctx.restore();}
    ctx.restore();}
  ctx.restore();}
