"use strict";
/* ================= Templar (Cleric's second job): its own skills get their own look and sound (v2.3.233) =================
   (Crusader Strike and Judgment are shared with the Ascetic, so they look and sound the same there.)
   - Crusader Strike: a golden arc of light swings down onto the monster; a glowing cross is stamped on the ground
     under it, a short shaft of light rises and golden shards fly.
   - Holy Aegis: a great shield of light with a cross on it forms in front of the hero, then breaks into four plates
     that circle the hero and settle, while golden motes rise.
   - Judgment: a sunburst of light wedges sweeps out around the hero, and a spear of light drops from the sky onto
     every monster it reaches, each landing with a cross flash.
   Sounds are built from plain tones and noise, composed for Sigilheart, and follow the Sound effects switch and volume. */

function tpCrossPath(x,y,s){const a=s*.28;ctx.beginPath();ctx.moveTo(x-a,y-s);ctx.lineTo(x+a,y-s);ctx.lineTo(x+a,y-a);ctx.lineTo(x+s*.8,y-a);ctx.lineTo(x+s*.8,y+a);ctx.lineTo(x+a,y+a);ctx.lineTo(x+a,y+s*1.2);
  ctx.lineTo(x-a,y+s*1.2);ctx.lineTo(x-a,y+a);ctx.lineTo(x-s*.8,y+a);ctx.lineTo(x-s*.8,y-a);ctx.lineTo(x-a,y-a);ctx.closePath();}

// ---------- Crusader Strike ----------
FXK.tpSmash=(f,a)=>{const h=f.h||14,cy=f.y-h*.7,dir=f.dir||1,sw=Math.min(1,a/.3),al=a<.3?1:Math.max(0,1-(a-.3)/.4),R=h+26;ctx.lineCap='round';
  const a0=-2.4,a1=a0+sw*2.2;if(!window.LITE){ctx.shadowColor='#ffd860';ctx.shadowBlur=14;}
  for(const [w,c,o] of [[14,'#ffe27a',.35],[6,'#fff6d0',.9]]){ctx.strokeStyle=rgba(c,o*al);ctx.lineWidth=w;ctx.beginPath();for(let i=0;i<=16;i++){const an=a0+(a1-a0)*i/16;const x=f.x-dir*8+dir*Math.cos(an)*R,y=cy+8+Math.sin(an)*R;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
  ctx.shadowBlur=0;if(a>=.28){const k=(a-.28)/.72,rnd2=seeded(f.seed||307);for(let i=0;i<fxN(9);i++){const an=-1.57+(rnd2()-.5)*2.8,d=k*(20+rnd2()*30),x=f.x+Math.cos(an)*d,y=cy+Math.sin(an)*d+k*k*16;
    ctx.save();ctx.translate(x,y);ctx.rotate(an);ctx.fillStyle=rgba(i%2?'#ffe27a':'#ffffff',1-k);ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(0,-2);ctx.lineTo(-4,0);ctx.lineTo(0,2);ctx.closePath();ctx.fill();ctx.restore();}
    if(k<.25){ctx.fillStyle=rgba('#fffbe8',.9*(1-k/.25));ctx.beginPath();ctx.arc(f.x,cy,10+k*70,0,7);ctx.fill();}}};
FXK.tpStamp=(f,a)=>{const s=(f.h||14)+12,al=a<.15?a/.15:a>.6?(1-a)/.4:1;ctx.save();ctx.translate(f.x,f.y);ctx.scale(1,.45);
  if(!window.LITE){ctx.shadowColor='#ffd860';ctx.shadowBlur=16;}ctx.fillStyle=rgba('#ffe27a',.45*al);ctx.strokeStyle=rgba('#fff6d0',.95*al);ctx.lineWidth=3;tpCrossPath(0,0,s);ctx.fill();ctx.stroke();
  ctx.strokeStyle=rgba('#ffe27a',.6*al);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,s*1.5,0,7);ctx.stroke();ctx.restore();ctx.shadowBlur=0;
  const H=70*Math.min(1,a/.2),w=10*(1-a),g=ctx.createLinearGradient(0,f.y-H,0,f.y);g.addColorStop(0,rgba('#ffffff',0));g.addColorStop(1,rgba('#fff6d0',.8*al));ctx.fillStyle=g;ctx.fillRect(f.x-w,f.y-H,w*2,H);};
function tpCrusade(t){if(!t||!P)return false;const h=fxSz(t),dir=t.x>=P.x?1:-1;fxF({k:'tpSmash',x:t.x,y:t.y,h,dir,dur:.6});fxF({k:'tpStamp',x:t.x,y:t.y,h,dur:1,t0:now+.12});
  if(typeof hitStopUntil!=='undefined')hitStopUntil=Math.max(hitStopUntil,performance.now()+60);
  fxSnd(t0=>{noise({ft:'bandpass',f:600,f2:1800,dur:.14,vol:.35,q:1.5,t:t0});const h2=t0+.1;tone({f:110,f2:50,dur:.22,vol:.5,t:h2});anvilClang(h2,880,.2,.6);
    [659,988,1319].forEach((f,i)=>tone({type:'triangle',f,dur:.7,vol:.06,t:h2+.05+i*.04,send:true}));});return true;}

// ---------- Holy Aegis ----------
function tpKite(x,y,s,al,emb){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(0,-20);ctx.quadraticCurveTo(15,-18,16,-8);ctx.quadraticCurveTo(14,10,0,24);ctx.quadraticCurveTo(-14,10,-16,-8);ctx.quadraticCurveTo(-15,-18,0,-20);ctx.closePath();
  ctx.fillStyle=rgba('#fff0c0',.35*al);ctx.fill();ctx.strokeStyle=rgba('#ffe27a',al);ctx.lineWidth=2.4/s;ctx.stroke();if(emb){ctx.fillStyle=rgba('#fffbe8',.9*al);tpCrossPath(0,0,7);ctx.fill();}ctx.restore();}
FXK.tpAegis=(f,a)=>{const cy=f.y-22,form=Math.min(1,a/.25),split=a<.4?0:Math.min(1,(a-.4)/.3),al=a>.8?(1-a)/.2:1;if(!window.LITE){ctx.shadowColor='#ffd860';ctx.shadowBlur=14;}
  if(!split){tpKite(f.x,cy+4,1.7*form,form,true);ctx.shadowBlur=0;return;}
  for(let i=0;i<4;i++){const an=i*1.5708+split*2.4+a*1.5,r=10+split*26,x=f.x+Math.cos(an)*r,y=cy+Math.sin(an)*r*.42+4;tpKite(x,y,.8,al*(Math.sin(an)>0?1:.6),i===0);}
  ctx.shadowBlur=0;ctx.strokeStyle=rgba('#ffe27a',.5*al*split);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(f.x,f.y,36,15,0,0,7);ctx.stroke();};
function tpHolyAegis(){if(!P)return false;const o={x:P.x,y:P.y,o:P};fxF({...o,k:'tpAegis',dur:1.6});fxF({...o,k:'motes',col:'#ffe27a',col2:'#ffffff',shape:'star',n:12,r:30,dur:1.3,t0:now+.5});
  fxSnd(t0=>{tone({f:196,dur:1.4,vol:.18,t:t0,send:true});tone({f:392,dur:1.2,vol:.06,t:t0});anvilClang(t0,523,.08,1);
    [523,659,784,1047].forEach((f,i)=>tone({type:'triangle',f,dur:1,vol:.06,t:t0+.4+i*.08,send:true}));noise({ft:'highpass',f:5000,dur:.8,vol:.08,t:t0+.4});});return true;}

// ---------- Judgment ----------
FXK.tpBurst=(f,a)=>{const R=f.r||115,n=fxN(12),al=a<.1?a/.1:Math.max(0,1-a),rr=R*Math.min(1,a/.45);
  for(let i=0;i<n;i++){const an=i/n*6.283+a*.8;ctx.fillStyle=rgba(i%2?'#ffd860':'#fff6d0',.55*al);ctx.beginPath();ctx.moveTo(f.x,f.y);
    ctx.lineTo(f.x+Math.cos(an-.11)*rr,f.y+Math.sin(an-.11)*rr*.42);ctx.lineTo(f.x+Math.cos(an+.11)*rr,f.y+Math.sin(an+.11)*rr*.42);ctx.closePath();ctx.fill();}
  ctx.strokeStyle=rgba('#fff6d0',.9*al);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(f.x,f.y,rr,rr*.42,0,0,7);ctx.stroke();
  if(a<.3){ctx.fillStyle=rgba('#fffbe8',.8*(1-a/.3));ctx.beginPath();ctx.ellipse(f.x,f.y-20,14+a*60,24+a*60,0,0,7);ctx.fill();}};
FXK.tpSpear=(f,a)=>{const h=f.h||14,fall=.35,top=f.y-200;ctx.lineCap='round';
  if(a<fall){const k=a/fall,y=top+(f.y-h*.6-top)*k*k;if(!window.LITE){ctx.shadowColor='#ffd860';ctx.shadowBlur=10;}const g=ctx.createLinearGradient(0,y-90,0,y);g.addColorStop(0,rgba('#ffe27a',0));g.addColorStop(1,rgba('#fffbe8',.95));
    ctx.strokeStyle=g;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(f.x,y-90);ctx.lineTo(f.x,y);ctx.stroke();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(f.x,y+12);ctx.lineTo(f.x-7,y-2);ctx.lineTo(f.x+7,y-2);ctx.closePath();ctx.fill();ctx.shadowBlur=0;return;}
  const k=(a-fall)/(1-fall),cy=f.y-h*.6,s=14+k*20;if(!window.LITE){ctx.shadowColor='#ffd860';ctx.shadowBlur=12;}ctx.fillStyle=rgba('#fffbe8',.9*(1-k));tpCrossPath(f.x,cy,s);ctx.fill();ctx.shadowBlur=0;
  ctx.strokeStyle=rgba('#ffe27a',1-k);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(f.x,f.y,8+k*24,(8+k*24)*.42,0,0,7);ctx.stroke();};
function tpJudgment(){if(!P)return false;fxF({k:'tpBurst',x:P.x,y:P.y,o:P,r:115,dur:.8});let n=0;
  for(const m of mobs){if(n>=fxN(8))break;if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>115)continue;fxF({k:'tpSpear',x:m.x,y:m.y,o:m,h:fxSz(m),dur:.9,t0:now+.1+n*.05,seed:700+n});n++;}
  fxSnd(t0=>{[[262,1.2],[330,1],[392,1],[523,.8],[659,.6]].forEach(([f,v],i)=>{tone({type:'triangle',f,dur:.9,vol:.05*v,t:t0+i*.03,send:true});tone({type:'triangle',f:f*1.006,dur:.9,vol:.04*v,t:t0+i*.03});});
    noise({ft:'bandpass',f:2500,f2:6000,dur:.5,vol:.18,q:1,t:t0});const h=t0+.3;tone({f:120,f2:50,dur:.3,vol:.45,t:h});noise({ft:'highpass',f:3000,dur:.15,vol:.3,t:h});anvilClang(h,1175,.1,.5);});return true;}

fxOwnSound(['crusade','holyaegis','judgment']);
const tpNoBase=(id,ks)=>{if(!SKILLS[id])return;const _r=SKILLS[id].run;SKILLS[id].run=function(){const n0=fx.length;const r=_r.apply(this,arguments);for(let i=fx.length-1;i>=n0;i--)if(ks.includes(fx[i].k)&&!fx[i].seed)fx.splice(i,1);return r;};};
tpNoBase('crusade',['slash','pillar']);tpNoBase('judgment',['ring','pillar']);
// Holy Aegis took over Sacred Bulwark (js/skilltrim.js), which brought along Sacred Bulwark's old dome and stars,
// and the holy barrier (js/pvpward.js) adds a ring: the shield plates show all of that now
if(SKILLS.holyaegis){const _r=SKILLS.holyaegis.run;SKILLS.holyaegis.run=function(){const n0=fx.length;const r=_r.apply(this,arguments);
  for(let i=fx.length-1;i>=n0;i--){const f=fx[i];if(f.k==='dome'||(f.k==='motes'&&f.col==='#fff0a0')||(f.k==='ring'&&f.col==='#ffe7a0'))fx.splice(i,1);}return r;};}
