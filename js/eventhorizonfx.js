// (v2.3.504, owner request) Event Horizon: more effect. A black star hangs over the spot with a glowing orbit ring,
// debris spirals into it, thin jets of light, and at the end it collapses into a flash and a shockwave. Looks only.
(function(){
if(typeof FXK==='undefined'||typeof SKILLS==='undefined'||!SKILLS.eventhorizon)return;
const EH_R=150,EH_H=46; // area radius; how high the star hangs over the ground
FXK.ehStar=(f,a)=>{const x=f.x,y=f.y,R=f.r||EH_R,r=seeded(f.seed||331),lite=!!window.LITE,cy=y-EH_H;
  const grow=Math.min(1,a/.18),col=a>.82?(a-.82)/.18:0,al=a>.9?Math.max(0,(1-a)/.1):1;
  // the ground darkens under it, and a faint ring marks the edge of the pull
  const gg=ctx.createRadialGradient(x,y,4,x,y,R*grow+1);gg.addColorStop(0,`rgba(10,2,20,${.55*al})`);gg.addColorStop(.75,`rgba(40,10,70,${.28*al})`);gg.addColorStop(1,'rgba(40,10,70,0)');
  ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(x,y,R*grow+1,(R*grow+1)*.42,0,0,7);ctx.fill();
  ctx.strokeStyle=`rgba(200,140,255,${.35*al})`;ctx.lineWidth=1.2;ctx.setLineDash([3,7]);ctx.lineDashOffset=-a*60;ctx.beginPath();ctx.ellipse(x,y,R*grow,R*grow*.42,0,0,7);ctx.stroke();ctx.setLineDash([]);
  // debris pulled in on spirals from the edge to the star
  ctx.lineCap='round';const n=lite?10:22;
  for(let i=0;i<n;i++){const seed=r(),ph=(a*1.4+seed)%1,d=R*(1-ph)*grow,an=seed*6.283+ph*5.5,px=x+Math.cos(an)*d,py=y+Math.sin(an)*d*.42-ph*EH_H,
      an2=an-.35,d2=Math.min(R,d+16),qx=x+Math.cos(an2)*d2,qy=y+Math.sin(an2)*d2*.42-Math.max(0,ph-.08)*EH_H,o=Math.sin(Math.PI*ph)*al*(1-col);
    ctx.strokeStyle=i%3?`rgba(190,130,255,${.75*o})`:`rgba(255,240,255,${.9*o})`;ctx.lineWidth=i%4?1.4:2.4;ctx.beginPath();ctx.moveTo(qx,qy);ctx.lineTo(px,py);ctx.stroke();}
  // the star itself: size grows in, holds, then collapses to a point
  const s=22*grow*(col?Math.max(0,1-col*1.15):1)*(1+Math.sin(a*30)*.03);
  if(s>.5){
    // soft violet halo
    const hg=ctx.createRadialGradient(x,cy,s*.8,x,cy,s*3.4);hg.addColorStop(0,`rgba(200,120,255,${.55*al})`);hg.addColorStop(.4,`rgba(120,40,200,${.25*al})`);hg.addColorStop(1,'rgba(80,20,150,0)');
    ctx.fillStyle=hg;ctx.beginPath();ctx.arc(x,cy,s*3.4,0,7);ctx.fill();
    // the tilted glowing orbit band: the back half behind the star, the front half over it
    const band=(from,to)=>{for(const [w,c] of [[7,`rgba(150,60,230,${.35*al})`],[3,`rgba(230,170,255,${.85*al})`],[1.2,`rgba(255,250,255,${al})`]]){ctx.strokeStyle=c;ctx.lineWidth=w*(s/22);ctx.beginPath();ctx.ellipse(x,cy,s*2.3,s*.62,-.22,from,to);ctx.stroke();}};
    if(!lite){ctx.shadowColor='#c080ff';ctx.shadowBlur=12;}band(Math.PI,Math.PI*2);ctx.shadowBlur=0;
    // thin jets of light straight up and down
    if(!lite&&a<.82){const jl=s*4.2*grow;for(const sg of [-1,1]){const jg=ctx.createLinearGradient(x,cy,x,cy+sg*jl);jg.addColorStop(0,`rgba(240,210,255,${.8*al})`);jg.addColorStop(1,'rgba(160,90,255,0)');
      ctx.fillStyle=jg;ctx.beginPath();ctx.moveTo(x-2.2,cy);ctx.quadraticCurveTo(x-.6,cy+sg*jl*.6,x,cy+sg*jl);ctx.quadraticCurveTo(x+.6,cy+sg*jl*.6,x+2.2,cy);ctx.fill();}}
    // the black core with a bright rim of bent light
    ctx.fillStyle='#05010a';ctx.beginPath();ctx.arc(x,cy,s,0,7);ctx.fill();
    ctx.strokeStyle=`rgba(255,235,255,${.95*al})`;ctx.lineWidth=1.6*(s/22)+.4;ctx.beginPath();ctx.arc(x,cy,s,0,7);ctx.stroke();
    ctx.strokeStyle=`rgba(190,120,255,${.6*al})`;ctx.lineWidth=3*(s/22);ctx.beginPath();ctx.arc(x,cy,s+3*(s/22),-.9+a*4,1.6+a*4);ctx.stroke();
    if(!lite){ctx.shadowColor='#c080ff';ctx.shadowBlur=12;}band(0,Math.PI);ctx.shadowBlur=0;}
  // the opening: a quick bright ring as space tears
  if(a<.14){const q=a/.14;ctx.strokeStyle=`rgba(245,225,255,${1-q})`;ctx.lineWidth=4*(1-q)+.5;ctx.beginPath();ctx.arc(x,cy,8+q*46,0,7);ctx.stroke();}
  // the collapse: a white flash and a shockwave rolling out over the ground
  if(col>0){const q=col;if(q<.5){const k=q/.5;const fg=ctx.createRadialGradient(x,cy,0,x,cy,30+k*40);fg.addColorStop(0,`rgba(255,255,255,${.95*(1-k)})`);fg.addColorStop(.4,`rgba(230,180,255,${.6*(1-k)})`);fg.addColorStop(1,'rgba(160,80,255,0)');
      ctx.fillStyle=fg;ctx.beginPath();ctx.arc(x,cy,30+k*40,0,7);ctx.fill();}
    for(const [w,c,sc] of [[6,'rgba(150,70,240,',1],[2,'rgba(250,230,255,',.96]]){ctx.strokeStyle=c+(1-q)+')';ctx.lineWidth=w*(1-q)+.6;ctx.beginPath();ctx.ellipse(x,y,(16+q*R*1.05)*sc,(16+q*R*1.05)*sc*.42,0,0,7);ctx.stroke();}
    for(let i=0;i<(lite?6:12);i++){const an=r()*6.283,d=q*(40+r()*R*.8);ctx.fillStyle=`rgba(235,210,255,${.85*(1-q)})`;ctx.beginPath();ctx.arc(x+Math.cos(an)*d,cy+Math.sin(an)*d*.6+q*EH_H*.6,1.8,0,7);ctx.fill();}}};
const _run=SKILLS.eventhorizon.run;
SKILLS.eventhorizon.run=function(l,x,y){const r=_run.apply(this,arguments);try{if(typeof fxF==='function'&&Number.isFinite(x)&&Number.isFinite(y))fxF({k:'ehStar',x,y,r:EH_R,dur:1.7});}catch(e){}return r;};
})();
