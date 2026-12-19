"use strict";
/* Frost Nova's blink, cleaned up (v2.3.520, user request: "too many, not nice").
   The old ice dash (js/frostdash.js) drew a run of frost patches with spikes, three afterimages, an ice shell,
   flying shards, a spike ring and mist all at once. Now it is three simple parts:
   - where you leave: a small burst of six snow sparks
   - on the way: one smooth, tapered streak of frost light at body height, a few snowflakes drifting down from it
   - where you land: a crisp ring and a six-armed snowflake that flashes open and fades
   The sound stays the same. Looks only. Original drawing, made for Sigilheart. */
(function(){
if(typeof fdStart!=='function')return;
const _fs=fdStart;
fdStart=function(x0,y0,x1,y1,dur){const seed=(Math.random()*1e6)|0;FD.j=null; /* no afterimages */
  fx.push({k:'fd2Puff',x:x0,y:y0,t0:now,dur:.45,seed});
  fx.push({k:'fd2Streak',x:x0,y:y0,x1,y1,t0:now,dur:dur+.5,go:dur,seed});
  fx.push({k:'fd2Land',x:x1,y:y1,t0:now+dur,dur:.7,seed});
  // keep the old sound: run the original with drawing switched off
  const pushed=fx.length;try{_fs.call(this,x0,y0,x1,y1,dur);}catch(e){}
  for(let i=fx.length-1;i>=pushed;i--)if(/^fd(Shell|Shatter|Frost|Land)$/.test(fx[i].k))fx.splice(i,1);FD.j=null;};
const snow=(x,y,r,al,rot)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.globalAlpha=al;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.3;ctx.lineCap='round';ctx.beginPath();
  for(let i=0;i<6;i++){const a=i*Math.PI/3,cx=Math.cos(a),cy=Math.sin(a);ctx.moveTo(0,0);ctx.lineTo(cx*r,cy*r);
    const b=r*.55,s=r*.28;ctx.moveTo(cx*b,cy*b);ctx.lineTo(cx*b+Math.cos(a+.8)*s,cy*b+Math.sin(a+.8)*s);ctx.moveTo(cx*b,cy*b);ctx.lineTo(cx*b+Math.cos(a-.8)*s,cy*b+Math.sin(a-.8)*s);}
  ctx.stroke();ctx.restore();};
FXK.fd2Puff=(f,a)=>{const r=seeded(f.seed),cy=f.y-20;ctx.save();
  if(a<.3){const k=a/.3;const g=ctx.createRadialGradient(f.x,cy,0,f.x,cy,22);g.addColorStop(0,`rgba(230,248,255,${.8*(1-k)})`);g.addColorStop(1,'rgba(160,220,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(f.x,cy,22,0,7);ctx.fill();}
  for(let i=0;i<6;i++){const an=i/6*6.28+r()*.5,d=6+a*26,x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d*.6+a*a*10,s=2.6*(1-a)+.4;
    ctx.globalAlpha=1-a;ctx.fillStyle=i%2?'#ffffff':'#bfe8ff';ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.55,y);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.55,y);ctx.closePath();ctx.fill();}
  ctx.restore();};
FXK.fd2Streak=(f,a)=>{const age=a*f.dur,go=f.go||.18,e=typeof fxAt==='function'?fxAt(f,f.x1,f.y1):{x:f.x1,y:f.y1};
  const head=Math.min(1,age/go),tail=Math.max(0,Math.min(1,(age-go*.4)/.45));if(head<=tail)return;
  const sx=f.x,sy=f.y-18,ex=e.x,ey=e.y-18,dx=ex-sx,dy=ey-sy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,P2=t=>({x:sx+dx*t,y:sy+dy*t});
  const al=age<go?1:Math.max(0,1-(age-go)/(f.dur-go));
  // a tapered blade of frost light: widest at the head, a point at the tail
  const shape=(w)=>{const h=P2(head),t=P2(tail),m=P2(tail+(head-tail)*.75);ctx.beginPath();ctx.moveTo(t.x,t.y);
    ctx.quadraticCurveTo(m.x+nx*w,m.y+ny*w*.7,h.x+nx*w*.55,h.y+ny*w*.4);ctx.arc(h.x,h.y,w*.6,Math.atan2(ny,nx),Math.atan2(ny,nx)+Math.PI*(dx>=0?-1:1),dx<0);
    ctx.quadraticCurveTo(m.x-nx*w,m.y-ny*w*.7,t.x,t.y);ctx.fill();};
  ctx.save();ctx.globalAlpha=al*.35;ctx.fillStyle='#7cc8f0';shape(11);
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=al*.55;ctx.fillStyle='#bfe8ff';shape(6.5);ctx.globalAlpha=al*.9;ctx.fillStyle='#ffffff';shape(2.6);ctx.restore();
  // a few snowflakes shed from the streak, drifting down
  const r=seeded(f.seed+3);for(let i=0;i<fxN(5);i++){const t=tail+(head-tail)*r(),born=t*go,lt=Math.max(0,age-born),p=P2(t);if(lt<=0)continue;
    const fall=lt*22,k=Math.min(1,lt/.7);snow(p.x+(r()-.5)*10,p.y+fall+(r()-.5)*8,3.2,al*(1-k)*.9,lt*2+i);}};
FXK.fd2Land=(f,a)=>{ctx.save();const R=10+a*30,up=a<.2?a/.2:1-(a-.2)/.8;
  ctx.globalAlpha=(1-a)*.85;ctx.strokeStyle='#8fd0f0';ctx.lineWidth=2.4*(1-a)+.6;ctx.beginPath();ctx.ellipse(f.x,f.y,R,R*.42,0,0,7);ctx.stroke();
  ctx.globalAlpha=(1-a)*.3;ctx.fillStyle='#e8f8ff';ctx.beginPath();ctx.ellipse(f.x,f.y,R*.75,R*.32,0,0,7);ctx.fill();ctx.restore();
  // a flat snowflake opens on the ground under you
  ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.42);snow(0,0,8+up*12,Math.max(0,up)*.85,a*.6);ctx.restore();
  // and a small one sparkles at your chest
  if(a<.45){const k=a/.45;snow(f.x,f.y-22,4+k*5,(1-k),k*1.5);}};

/* The Nova blast itself, tidied: it stays where you cast it instead of riding along with you after the blink,
   the big puffy mist becomes a thin low frost haze, and there are fewer crystals in the ring. */
if(typeof fnFx==='function'){fnFx=function(){if(!P)return false;const o={x:P.x,y:P.y,r:112};
  fxF({...o,k:'fnDisc',dur:1.1});fxF({...o,k:'fnCrystals',dur:1});fxF({...o,k:'fnMist',dur:1.1});fxF({...o,k:'fnGlint',dur:1.1});return true;};}
FXK.fnCrystals=(f,a)=>{const R=f.r||110,n=fxN(9),grow=Math.min(1,a/.3),shat=a>.6?(a-.6)/.4:0,rnd2=seeded(f.seed||67);ctx.lineJoin='round';
  for(let i=0;i<n;i++){const an=i/n*6.283+rnd2()*.2,d=R*(.7+rnd2()*.25),x=f.x+Math.cos(an)*d*Math.min(1,a*2.4),y=f.y+Math.sin(an)*d*.46*Math.min(1,a*2.4),hgt=(16+rnd2()*16)*grow,w=4+rnd2()*3,tilt=Math.cos(an)*.35;
    if(!shat){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.fillStyle=rgba('#bfe6ff',.85);ctx.strokeStyle=rgba('#ffffff',.95);ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w*.6,-hgt*.8);ctx.lineTo(0,-hgt);ctx.lineTo(w*.6,-hgt*.8);ctx.lineTo(w,0);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle=rgba('#ffffff',.6);ctx.beginPath();ctx.moveTo(-w*.3,-2);ctx.lineTo(-w*.2,-hgt*.7);ctx.lineTo(w*.1,-hgt*.75);ctx.closePath();ctx.fill();ctx.restore();}
    else for(let k=0;k<3;k++){const sa=an+(k-1)*.8,sd=shat*(20+k*8),sx=x+Math.cos(sa)*sd,sy=y-hgt*.5+Math.sin(sa)*sd*.5+shat*shat*30;
      ctx.fillStyle=rgba(k%2?'#ffffff':'#bfe6ff',1-shat);ctx.beginPath();ctx.moveTo(sx,sy-3);ctx.lineTo(sx+2.4,sy+1.6);ctx.lineTo(sx-2.4,sy+1.6);ctx.closePath();ctx.fill();}}};
FXK.fnMist=(f,a)=>{if(window.LITE)return;const R=f.r||110,rnd2=seeded(f.seed||71),al=Math.sin(Math.PI*a);
  for(let i=0;i<5;i++){const an=i/5*6.28+rnd2(),d=R*(.35+a*.5),x=f.x+Math.cos(an)*d,y=f.y+Math.sin(an)*d*.46;
    ctx.fillStyle=`rgba(232,246,255,${.16*al})`;ctx.beginPath();ctx.ellipse(x,y,16+a*10,5+a*3,0,0,7);ctx.fill();}};
})();
