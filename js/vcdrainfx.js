/* Life Drain, redrawn (v2.3.519): no more line back to the hero. The monster's life is torn out as three
   crimson soul-wisps that spiral home on their own curved paths, each with a glowing comet tail of embers.
   Each one sinks into the hero with a small pulse, and the last one opens a crimson heart-sigil at the hero's feet. */
(function(){
const VD_N=3,VD_TRAVEL=.55;
function vdEase(q){return q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;}
// where wisp i is at progress q (0..1): an arc that also winds around the straight path
function vdPos(i,q,sx,sy,ex,ey,amp,ph){const e=vdEase(q),dx=ex-sx,dy=ey-sy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,
  bell=Math.sin(Math.PI*q),side=bell*amp*Math.cos(q*7.5+ph);
  return {x:sx+dx*e+nx*side,y:sy+dy*e+ny*side*.6-bell*(30+i*14)};}
function vdWisp(x,y,px,py,al,sz){
  const an=Math.atan2(y-py,x-px);
  // a deep crimson shadow under the glow so it still reads on bright grass
  const d=ctx.createRadialGradient(x,y,0,x,y,sz*2.6);d.addColorStop(0,`rgba(140,0,40,${.55*al})`);d.addColorStop(1,'rgba(90,0,30,0)');ctx.fillStyle=d;ctx.beginPath();ctx.arc(x,y,sz*2.6,0,7);ctx.fill();
  ctx.save();ctx.globalCompositeOperation='lighter';
  const g=ctx.createRadialGradient(x,y,0,x,y,sz*4);g.addColorStop(0,`rgba(255,90,140,${.6*al})`);g.addColorStop(.4,`rgba(200,20,70,${.3*al})`);g.addColorStop(1,'rgba(120,0,40,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,sz*4,0,7);ctx.fill();
  // a slim flickering flame tail, three soft tongues
  ctx.translate(x,y);ctx.rotate(an);
  for(let m=0;m<3;m++){const L=sz*(4.2-m*.9),wv=Math.sin(now*18+m*2)*sz*.5,wd=sz*(.75-m*.18);
    ctx.fillStyle=m===2?`rgba(255,220,235,${.7*al})`:`rgba(240,${40+m*50},${90+m*30},${.45*al})`;
    ctx.beginPath();ctx.moveTo(0,-wd);ctx.quadraticCurveTo(-L*.5,-wd+wv*.5,-L,wv);ctx.quadraticCurveTo(-L*.5,wd+wv*.5,0,wd);ctx.fill();}
  ctx.restore();
  // a hot white-pink core
  ctx.fillStyle=`rgba(255,120,160,${al})`;ctx.beginPath();ctx.arc(x,y,sz*.95,0,7);ctx.fill();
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
      ctx.save();if(j%3===0)ctx.globalCompositeOperation='lighter';ctx.fillStyle=j%3?`rgba(200,20,70,${.7*k})`:`rgba(255,170,200,${.8*k})`;ctx.beginPath();ctx.arc(p.x+jit,p.y+Math.cos(j*1.7+now*16)*1.5,.8+k*3,0,7);ctx.fill();ctx.restore();}
    const p=vdPos(i,q,sx,sy,ex,ey,w.amp,w.ph),pb=vdPos(i,Math.max(0,q-.03),sx,sy,ex,ey,w.amp,w.ph);
    vdWisp(p.x,p.y,pb.x,pb.y,Math.min(1,q*5),5.4+i*.4);
    // two tiny hearts circle each wisp
    for(let m=0;m<2;m++){const an=now*9+m*Math.PI+i;vdHeart(p.x+Math.cos(an)*12,p.y+Math.sin(an)*5.5,2.6,Math.min(1,q*4)*.9,'rgba(255,150,190,A)');}}
  // each wisp sinks into the hero with a pulse
  for(let i=0;i<n;i++){const k=(a-P2[i].st-VD_TRAVEL)/.3;if(k<0||k>1)continue;
    ctx.strokeStyle=`rgba(255,120,170,${.9*(1-k)})`;ctx.lineWidth=3*(1-k)+.5;ctx.beginPath();ctx.arc(ex,ey,6+k*26,0,7);ctx.stroke();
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
})();
