// (v2.3.504) Shadow Lance: prettier spikes out of the ground, and a life ribbon that homes on the hero where they stand now.
// Replaces FXK.hxThorns and FXK.hxDrain (js/hexweaverfx.js, js/hexweaver2.js). Looks only: no numbers change.
(function(){
if(typeof FXK==='undefined')return;
const SL_ease=k=>1-Math.pow(1-k,3), SL_back=k=>{const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
// one curved, tapered shadow spike from (bx,by): width w at the base, height h, leaning by lean (px at the tip)
function slSpike(bx,by,w,h,lean,al,lit){if(h<2)return;const tx=bx+lean,ty=by-h;
  const g=ctx.createLinearGradient(bx,by,tx,ty);g.addColorStop(0,`rgba(16,6,26,${al})`);g.addColorStop(.55,`rgba(58,28,96,${al})`);g.addColorStop(1,`rgba(170,120,240,${al})`);
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(bx-w,by);
  ctx.quadraticCurveTo(bx-w*.35+lean*.25,by-h*.55,tx,ty);
  ctx.quadraticCurveTo(bx+w*.45+lean*.3,by-h*.5,bx+w,by);
  ctx.quadraticCurveTo(bx,by+w*.35,bx-w,by);ctx.fill();
  // a thin lit edge up one side, and a facet line down the middle
  ctx.lineCap='round';ctx.strokeStyle=`rgba(225,195,255,${.85*al*lit})`;ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(bx+w*.7,by-1);ctx.quadraticCurveTo(bx+w*.45+lean*.3,by-h*.5,tx,ty);ctx.stroke();
  ctx.strokeStyle=`rgba(120,80,190,${.5*al})`;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(bx,by-1);ctx.quadraticCurveTo(bx+lean*.3,by-h*.5,tx,ty);ctx.stroke();
  // the glowing tip
  const tg=ctx.createRadialGradient(tx,ty,0,tx,ty,4.5);tg.addColorStop(0,`rgba(245,225,255,${.75*al})`);tg.addColorStop(1,'rgba(190,130,255,0)');ctx.fillStyle=tg;ctx.beginPath();ctx.arc(tx,ty,4.5,0,7);ctx.fill();}

FXK.hxThorns=(f,a)=>{const r=seeded((f.seed||241)+11),al=a<.1?a/.1:a>.75?Math.max(0,(1-a)/.25):1,x=f.x,y=f.y;
  if(typeof hx2Dark==='function')hx2Dark(x,y-16,150,al);
  // the dark pool the spikes rise from
  const pr=Math.min(1,a*5);const pg=ctx.createRadialGradient(x,y,2,x,y,58*pr+1);pg.addColorStop(0,`rgba(20,6,34,${.75*al})`);pg.addColorStop(.7,`rgba(60,24,100,${.35*al})`);pg.addColorStop(1,'rgba(60,24,100,0)');
  ctx.fillStyle=pg;ctx.beginPath();ctx.ellipse(x,y,58*pr+1,(58*pr+1)*.42,0,0,7);ctx.fill();
  // slender glowing cracks that run out and fade (curved, tapered: no straight boxy lines)
  if(!window.LITE){ctx.shadowColor='#b070ff';ctx.shadowBlur=8;}ctx.lineCap='round';
  for(let i=0;i<7;i++){const an=i/7*6.283+r()*.5,L=Math.min(1,a*4)*(44+r()*30),bend=(r()-.5)*.9,mx=x+Math.cos(an+bend*.5)*L*.55,my=y+Math.sin(an+bend*.5)*L*.55*.42,ex=x+Math.cos(an+bend)*L,ey=y+Math.sin(an+bend)*L*.42;
    for(const [w,c] of [[2.6,'rgba(150,80,230,'],[1,'rgba(240,215,255,']]){ctx.strokeStyle=c+(.8*al)+')';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(mx,my,ex,ey);ctx.stroke();}}
  ctx.shadowBlur=0;
  // the spikes: a ring that rises one after another, leaning out, drawn back to front
  const n=window.LITE?5:7,sp=[];
  for(let i=0;i<n;i++){const an=i/n*6.283+r()*.35,d=14+r()*16,big=r();sp.push({an,bx:x+Math.cos(an)*d,by:y+Math.sin(an)*d*.42,w:5+big*3.6,h:30+big*30,lean:Math.cos(an)*(8+big*10),dl:.02+i*.018});}
  sp.push({an:1.571,bx:x+1,by:y+2,w:9,h:88,lean:3,dl:0,main:1}); // the tall one in the middle
  sp.sort((p,q)=>p.by-q.by);
  for(const s of sp){const k=Math.max(0,Math.min(1,(a-s.dl)/.16)),down=a>.62?Math.max(0,1-(a-.62)/.3):1,h=s.h*SL_back(k)*down;if(k<=0||h<2)continue;
    if(!window.LITE&&s.main){ctx.shadowColor='#a060f0';ctx.shadowBlur=14;}
    slSpike(s.bx,s.by,s.w*(.75+.25*down),h,s.lean*SL_ease(k),Math.min(1,al*1.2),Math.cos(s.an)>-.3?1:.45);ctx.shadowBlur=0;}
  // as they sink: little shards and violet wisps drift up
  if(a>.6){const q=(a-.6)/.4;for(let i=0;i<fxN(12);i++){const an=r()*6.283,d=r()*34,px=x+Math.cos(an)*d,py=y+Math.sin(an)*d*.42-q*(30+r()*40);
    ctx.fillStyle=`rgba(${i%3?'190,150,255':'245,230,255'},${.8*(1-q)})`;ctx.beginPath();ctx.ellipse(px,py,1.6,3.2,an,0,7);ctx.fill();}}
  // the black burst and the ring when they break the ground
  if(a<.55){const q=a/.55;for(let i=0;i<fxN(8);i++){const an=r()*6.283,d=10+q*52*(.6+r()*.4);ctx.fillStyle=`rgba(25,10,35,${.4*(1-q)})`;ctx.beginPath();ctx.arc(x+Math.cos(an)*d,y-8+Math.sin(an)*d*.45-q*18,7+q*12,0,7);ctx.fill();}
    if(typeof hx2Shock==='function')hx2Shock(x,y,q,100,'#c08cff',5);}
  if(a<.1){const q=a/.1;ctx.fillStyle=`rgba(230,200,255,${.7*(1-q)})`;ctx.beginPath();ctx.ellipse(x,y-16,18+q*50,(18+q*50)*.7,0,0,7);ctx.fill();}};

// the stolen life flies home: it starts at the struck monster and, every frame, steers for the hero where they are now
FXK.hxDrain=(f,a)=>{const q=fxAt(f,Number.isFinite(f.tx)?f.tx:f.x+60,Number.isFinite(f.ty)?f.ty:f.y),sx=q.x,sy=q.y-(f.h||14)*.7,hx=f.o===P&&P&&Number.isFinite(P.x)?P.x:f.x,hy=f.o===P&&P&&Number.isFinite(P.y)?P.y:f.y,ex=hx,ey=hy-28,col=f.col||'#e070b0';
  const dx=ex-sx,dy=ey-sy,L=Math.hypot(dx,dy)||1,arc=Math.min(46,L*.35);
  // a curve from the monster up and over to the hero; its far end is the hero's chest this frame
  const cx=(sx+ex)/2-dy/L*arc*.25,cy=(sy+ey)/2-arc;const pt=s=>{const u=1-s;return{x:u*u*sx+2*u*s*cx+s*s*ex,y:u*u*sy+2*u*s*cy+s*s*ey};};
  const head=SL_ease(Math.min(1,a*1.7)),tail=Math.max(0,Math.min(1,(a-.3)*1.6));
  if(head>tail){ctx.lineCap='round';ctx.lineJoin='round';
    for(const [w,c] of [[9,'rgba(130,20,80,.3)'],[4.2,'rgba(220,70,150,.8)'],[1.6,'rgba(255,225,245,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();
      for(let i=0;i<=18;i++){const s=tail+(head-tail)*i/18,p=pt(s),wv=Math.sin(s*10+a*14)*4*(1-s)*(1-s);i?ctx.lineTo(p.x+wv,p.y):ctx.moveTo(p.x+wv,p.y);}ctx.stroke();}
    // the bright head of the ribbon, and a few motes that trail it
    const hp=pt(head),hg=ctx.createRadialGradient(hp.x,hp.y,0,hp.x,hp.y,9);hg.addColorStop(0,'rgba(255,235,250,.95)');hg.addColorStop(1,'rgba(230,90,170,0)');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(hp.x,hp.y,9,0,7);ctx.fill();
    const rn=seeded(f.seed||243);for(let i=0;i<fxN(6);i++){const s=Math.max(tail,head-.06-i*.05),p=pt(s);ctx.fillStyle=rgba(col,.7*(1-i/6));ctx.beginPath();ctx.arc(p.x+(rn()-.5)*8,p.y+(rn()-.5)*8,1.8,0,7);ctx.fill();}}
  // the hero glows as it arrives
  if(a>.5){const k=(a-.5)/.5;const g=ctx.createRadialGradient(ex,ey+8,2,ex,ey+8,40);g.addColorStop(0,`rgba(240,140,200,${.55*(1-k)})`);g.addColorStop(1,'rgba(200,80,160,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(ex,ey+8,40,46,0,0,7);ctx.fill();
    ctx.strokeStyle=rgba(col,.7*(1-k));ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(hx,hy-12,12+k*18,(12+k*18)*.6,0,0,7);ctx.stroke();}};
// (v2.3.505) Life Drain: the stream of life pours into the hero where they stand now, not where they stood when it hit
{const _vr=FXK.vcRibbon;if(_vr)FXK.vcRibbon=(f,a)=>{if(f.hero&&P&&Number.isFinite(P.x)&&Number.isFinite(P.y)){f.tx=P.x;f.ty=P.y;}return _vr(f,a);};}
})();
