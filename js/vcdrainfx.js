/* Life Drain, redrawn (v2.3.519): no more line back to the hero. The monster's life is torn out as three
   crimson soul-wisps that spiral home on their own curved paths, each with a glowing comet tail of embers.
   Each one sinks into the hero with a small pulse, and the last one opens a crimson heart-sigil at the hero's feet. */
(function(){
const VD_N=3,VD_TRAVEL=.55;
function vdEase(q){return q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;}
// where wisp i is at progress q (0..1): an arc that also winds around the straight path
function vdPos(i,q,sx,sy,ex,ey,amp,ph){const e=vdEase(q),dx=ex-sx,dy=ey-sy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,
  bell=Math.sin(Math.PI*q),side=bell*amp*Math.cos(q*7.5+ph);
  return {x:sx+dx*e+nx*side,y:sy+dy*e+ny*side*.6-bell*(26+i*10)};}
const VD_RED={sh:'140,0,40',gl:'255,90,140',gl2:'200,20,70',t:['240,40,90','240,90,120'],core:'255,120,160'};
const VD_VIO={sh:'70,10,110',gl:'220,130,255',gl2:'150,60,220',t:['190,90,255','230,140,240'],core:'235,170,255'};
function vdWisp(x,y,px,py,al,sz,C){C=C||VD_RED;
  const an=Math.atan2(y-py,x-px);
  // a deep crimson shadow under the glow so it still reads on bright grass
  const d=ctx.createRadialGradient(x,y,0,x,y,sz*2.6);d.addColorStop(0,`rgba(${C.sh},${.55*al})`);d.addColorStop(1,`rgba(${C.sh},0)`);ctx.fillStyle=d;ctx.beginPath();ctx.arc(x,y,sz*2.6,0,7);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';
  const g=ctx.createRadialGradient(x,y,0,x,y,sz*4);g.addColorStop(0,`rgba(${C.gl},${.6*al})`);g.addColorStop(.4,`rgba(${C.gl2},${.3*al})`);g.addColorStop(1,`rgba(${C.sh},0)`);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,sz*4,0,7);ctx.fill();
  // a slim flickering flame tail, three soft tongues
  ctx.translate(x,y);ctx.rotate(an);
  for(let m=0;m<3;m++){const L=sz*(4.2-m*.9),wv=Math.sin(now*18+m*2)*sz*.5,wd=sz*(.75-m*.18);
    ctx.fillStyle=m===2?`rgba(255,228,245,${.7*al})`:`rgba(${C.t[m]},${.45*al})`;
    ctx.beginPath();ctx.moveTo(0,-wd);ctx.quadraticCurveTo(-L*.5,-wd+wv*.5,-L,wv);ctx.quadraticCurveTo(-L*.5,wd+wv*.5,0,wd);ctx.fill();}
  ctx.restore();
  // a hot white-pink core
  ctx.fillStyle=`rgba(${C.core},${al})`;ctx.beginPath();ctx.arc(x,y,sz*.95,0,7);ctx.fill();
  ctx.fillStyle=`rgba(255,240,246,${al})`;ctx.beginPath();ctx.arc(x,y,sz*.55,0,7);ctx.fill();}
function vdHeart(x,y,s,al,col){ctx.fillStyle=col.replace('A',al);ctx.beginPath();ctx.moveTo(x,y+s*.9);
  ctx.bezierCurveTo(x-s*1.4,y-s*.1,x-s*.7,y-s*1.1,x,y-s*.45);ctx.bezierCurveTo(x+s*.7,y-s*1.1,x+s*1.4,y-s*.1,x,y+s*.9);ctx.fill();}
const _old=FXK.vcRibbon;
FXK.vcRibbon=(f,a)=>{
  if(!f.hero||typeof ctx==='undefined')return _old&&_old(f,a);
  if(P&&Number.isFinite(P.x)&&Number.isFinite(P.y)){f.tx=P.x;f.ty=P.y;}
  if(!isFinite(f.tx)||!isFinite(f.ty))return _old&&_old(f,a);
  const h=f.h||14,s=fxAt(f,f.tx,f.ty),sx=f.x,sy=f.y-h*.7,ex=s.x,ey=s.y-26,r=seeded((f.seed||509)+77),n=fxN(VD_N);
  const P2=[];for(let i=0;i<n;i++)P2.push({amp:(14+r()*12)*(i%2?1:-1),ph:r()*6.28,st:.04+i*.11});
  // torn out: a crimson burst on the monster, its life lifting off in sparks
  if(a<.45){const k=a/.45,al=1-k;
    const g=ctx.createRadialGradient(sx,sy,0,sx,sy,h+30);g.addColorStop(0,`rgba(255,90,130,${.5*al})`);g.addColorStop(1,'rgba(120,0,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(sx,sy,h+30,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(255,110,150,${.8*al})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(f.x,f.y,(h+26)*(1-k*.6),(h+26)*(1-k*.6)*.42,0,0,7);ctx.stroke();
    for(let i=0;i<fxN(10);i++){const an=r()*6.28,d=(h+18)*(1-k)+4,x=sx+Math.cos(an+k*3)*d,y=sy+Math.sin(an+k*3)*d*.6-k*14;ctx.fillStyle=`rgba(255,${120+((r()*100)|0)},170,${al})`;ctx.beginPath();ctx.arc(x,y,1.6+r()*1.6,0,7);ctx.fill();}}
  // the wisps on their way, each trailing embers
  for(let i=0;i<n;i++){const w=P2[i],q=(a-w.st)/VD_TRAVEL;if(q<=0||q>=1)continue;
    for(let j=16;j>=1;j--){const qj=q-j*.026;if(qj<=0)continue;const p=vdPos(i,qj,sx,sy,ex,ey,w.amp,w.ph),k=1-j/17,jit=Math.sin(j*2.3+now*20)*1.5;
      ctx.save();if(j%3===0)ctx.globalCompositeOperation='lighter';ctx.fillStyle=j%3?`rgba(200,20,70,${.7*k})`:`rgba(255,170,200,${.8*k})`;ctx.beginPath();ctx.arc(p.x+jit,p.y+Math.cos(j*1.7+now*16)*1.2,.6+k*2.1,0,7);ctx.fill();ctx.restore();}
    const p=vdPos(i,q,sx,sy,ex,ey,w.amp,w.ph),pb=vdPos(i,Math.max(0,q-.03),sx,sy,ex,ey,w.amp,w.ph);
    vdWisp(p.x,p.y,pb.x,pb.y,Math.min(1,q*5),3.6+i*.3);
    // two tiny hearts circle each wisp
    for(let m=0;m<2;m++){const an=now*9+m*Math.PI+i;vdHeart(p.x+Math.cos(an)*9,p.y+Math.sin(an)*4,1.9,Math.min(1,q*4)*.9,'rgba(255,150,190,A)');}}
  // each wisp sinks into the hero with a pulse
  for(let i=0;i<n;i++){const k=(a-P2[i].st-VD_TRAVEL)/.3;if(k<0||k>1)continue;
    ctx.strokeStyle=`rgba(255,120,170,${.9*(1-k)})`;ctx.lineWidth=3*(1-k)+.5;ctx.beginPath();ctx.arc(ex,ey,5+k*18,0,7);ctx.stroke();
    ctx.fillStyle=`rgba(255,220,235,${.8*(1-k)})`;ctx.beginPath();ctx.arc(ex,ey,7*(1-k)+2,0,7);ctx.fill();}
  // the hero blooms crimson: a heart sigil at the feet, a soft glow, motes of life rising
  const t0=P2[0].st+VD_TRAVEL;if(a>t0){const k=Math.min(1,(a-t0)/(1-t0)),al=k<.2?k/.2:1-(k-.2)/.8;
    const g=ctx.createRadialGradient(ex,ey+6,2,ex,ey+6,48);g.addColorStop(0,`rgba(255,120,170,${.55*al})`);g.addColorStop(1,'rgba(200,30,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(ex,ey+6,42,52,0,0,7);ctx.fill();
    const fy=s.y,R=20+k*10;ctx.save();ctx.translate(ex,fy);ctx.scale(1,.42);
    ctx.strokeStyle=`rgba(255,110,160,${.85*al})`;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.stroke();
    ctx.lineWidth=1.2;ctx.setLineDash([4,5]);ctx.lineDashOffset=-now*30;ctx.beginPath();ctx.arc(0,0,R+7,0,7);ctx.stroke();ctx.setLineDash([]);
    for(let m=0;m<4;m++){const an=m*Math.PI/2+now*1.5;vdHeart(Math.cos(an)*(R+7),Math.sin(an)*(R+7),4,al,'rgba(255,140,185,A)');}
    vdHeart(0,0,9+k*3,al*.75,'rgba(235,50,100,A)');ctx.restore();
    for(let m=0;m<fxN(9);m++){const ph=(k*1.3+m/9)%1,x=ex+Math.sin(m*2.4+ph*3)*16,y=fy-ph*62;
      if(m%3)vdHeart(x,y,2.2,al*(1-ph),'rgba(255,170,205,A)');else{ctx.fillStyle=`rgba(255,230,240,${al*(1-ph)})`;ctx.fillRect(x-1.2,y-1.2,2.4,2.4);}}}
};

/* Shadow Lance and Soul Siphon (FXK.hxDrain, js/shadowlancefx.js): the stolen life used to fly home as a ribbon line.
   Now it is two violet soul-wisps with ember trails that wind home to the hero where they stand now. Looks only. */
if(FXK.hxDrain){const _hd=FXK.hxDrain;FXK.hxDrain=(f,a)=>{if(typeof ctx==='undefined'||typeof fxAt!=='function')return _hd(f,a);
  const q=fxAt(f,Number.isFinite(f.tx)?f.tx:f.x+60,Number.isFinite(f.ty)?f.ty:f.y),sx=q.x,sy=q.y-(f.h||14)*.7,
    hx=f.o===P&&P&&Number.isFinite(P.x)?P.x:f.x,hy=f.o===P&&P&&Number.isFinite(P.y)?P.y:f.y,ex=hx,ey=hy-28,
    lav=f.col&&f.col!=='#e070b0',C=lav?{...VD_VIO,core:'245,225,255'}:VD_VIO,r=seeded((f.seed||243)+31),n=lav?1:2,TR=.6;
  for(let i=0;i<n;i++){const st=i*.12,amp=(12+r()*10)*(i%2?1:-1),ph=r()*6.28,qq=(a-st)/TR;
    if(qq>0&&qq<1){
      for(let j=14;j>=1;j--){const qj=qq-j*.028;if(qj<=0)continue;const p=vdPos(i,qj,sx,sy,ex,ey,amp,ph),k=1-j/15;
        ctx.save();if(j%3===0)ctx.globalCompositeOperation='lighter';ctx.fillStyle=j%3?`rgba(${C.gl2},${.7*k})`:`rgba(${C.core},${.8*k})`;
        ctx.beginPath();ctx.arc(p.x+Math.sin(j*2.3+now*20)*1.4,p.y+Math.cos(j*1.7+now*16)*1.4,.6+k*2,0,7);ctx.fill();ctx.restore();}
      const p=vdPos(i,qq,sx,sy,ex,ey,amp,ph),pb=vdPos(i,Math.max(0,qq-.03),sx,sy,ex,ey,amp,ph);vdWisp(p.x,p.y,pb.x,pb.y,Math.min(1,qq*5),lav?2.6:3.3,C);
      // a little four-point star spins beside it
      const an=now*8+i*3,stx=p.x+Math.cos(an)*8,sty=p.y+Math.sin(an)*4;ctx.fillStyle=`rgba(${C.core},${Math.min(1,qq*4)})`;ctx.beginPath();
      for(let m=0;m<8;m++){const rr=m%2?.8:2.5,aa=m*Math.PI/4+now*3;ctx.lineTo(stx+Math.cos(aa)*rr,sty+Math.sin(aa)*rr);}ctx.fill();}
    const k=(a-st-TR)/.3;if(k>=0&&k<=1){ctx.strokeStyle=`rgba(${C.gl},${.9*(1-k)})`;ctx.lineWidth=2.6*(1-k)+.5;ctx.beginPath();ctx.arc(ex,ey,4+k*16,0,7);ctx.stroke();}}
  // the hero glows violet as the life arrives, a ring opening at the feet
  if(a>TR){const k=(a-TR)/(1-TR),al=k<.2?k/.2:1-(k-.2)/.8;const g=ctx.createRadialGradient(ex,ey+8,2,ex,ey+8,40);g.addColorStop(0,`rgba(${C.gl},${.45*al})`);g.addColorStop(1,`rgba(${C.gl2},0)`);
    ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(ex,ey+8,38,44,0,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(${C.gl},${.8*al})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(hx,hy,14+k*16,(14+k*16)*.42,0,0,7);ctx.stroke();
    for(let m=0;m<fxN(6);m++){const ph2=(k*1.2+m/6)%1;ctx.fillStyle=`rgba(${C.core},${al*(1-ph2)})`;ctx.fillRect(ex+Math.sin(m*2.4)*14-1.2,hy-ph2*56-1.2,2.4,2.4);}}};}
})();
