"use strict";
/* ================= a calmer level up (v2.3.663, owner: "it is too much; just enough, but still good looking") =================
   A level up used to stack eight things: a tall pillar, a rune circle, ribbons, a shock ring, a rain of stars, two
   floating words and a banner with turning rays. Now it is one short moment of about a second and a half: a soft column
   of light behind the hero, one thin ring rolling out, a few small stars drifting up, and a clean label with the level.
   A job level is the same label in green with a small green ring. When both come at once there is one label for both.
   Other heroes levelling up show the same soft light. Changing calling keeps its big pillar. Looks only. */
const LVF={glow:{}};
const lvfGlow=c=>LVF.glow[c]||(LVF.glow[c]=fzxGlow(c));
function lvCalm(f,a){const t=a*f.dur,c=f.col||'#ffcf5a',q=t/1.5;if(q>=1)return;const G=lvfGlow(c),W=lvfGlow('#fff4d0'),k=f.small?.62:1,x=f.x,y=f.y,ga=ctx.globalAlpha;ctx.save();ctx.globalCompositeOperation='lighter';
  const up=Math.min(1,t/.22),al=up*(q<.45?1:Math.max(0,1-(q-.45)/.55)),h=150*k*(.6+.4*up);
  ctx.globalAlpha=ga*.55*al;ctx.drawImage(G,x-30*k,y-h+8,60*k,h);ctx.globalAlpha=ga*.42*al;ctx.drawImage(W,x-13*k,y-h*.94+6,26*k,h*.94);
  ctx.globalAlpha=ga*.6*al;ctx.drawImage(G,x-46*k,y-20*k,92*k,40*k);
  const r=t/.75;if(r<1){const e=1-(1-r)*(1-r),R=(14+54*e)*k;ctx.globalAlpha=ga*(1-r)*.95;ctx.strokeStyle=c;ctx.lineWidth=2.6*(1-r)+.8;ctx.beginPath();ctx.ellipse(x,y,R,R*.48,0,0,7);ctx.stroke();}
  ctx.restore();ctx.save();const n=f.small?5:window.LITE?6:10,s=seeded(47);for(let i=0;i<n;i++){const o=s()*.35,sx=(s()-.5)*62*k,v=52+s()*46,z=2.6+s()*2.6,p=(q-o)/(1-o);if(p<=0||p>=1)continue;
    const px=x+sx+Math.sin(p*4+i)*4,py=y-6-v*k*(1-(1-p)*(1-p)),w=z*(1-p*.4);ctx.globalAlpha=ga*Math.sin(p*3.14);ctx.fillStyle=i%3?'#ffffff':c;ctx.beginPath();ctx.moveTo(px,py-w);ctx.quadraticCurveTo(px,py,px+w,py);ctx.quadraticCurveTo(px,py,px,py+w);ctx.quadraticCurveTo(px,py,px-w,py);ctx.quadraticCurveTo(px,py,px,py-w);ctx.fill();}
  ctx.restore();}
luFx=function(){}; // the rune circle, ribbons, shock ring and star rain (js/heroicfx.js) rest
FXK.lvJob=lvCalm;
levelBurst=function(big,small,job){const el=juiceEl('lvBurst'),th=typeof LANG!=='undefined'&&LANG==='th';el.className=job?'calm job':'calm';
  el.innerHTML=`<span>${th?(job?'เลเวลอาชีพอัป':'เลเวลอัป'):(job?'JOB LEVEL UP':'LEVEL UP')}</span><b>${job?(th?'อาชีพ ':'Job ')+P.jl:'Lv '+P.lv}</b><i class="ln"></i>${!job&&LVF.both?`<em>${th?'เลเวลอาชีพ':'Job level'} ${P.jl}</em>`:''}`;juiceShow(el,1700);};
{const _ge=gainExp;gainExp=function(){const lv=P&&P.lv,jl=P&&P.jl,n0=fx.length;const _lb=levelBurst;let r;
  levelBurst=function(){LVF.both=P.lv>lv&&P.jl>jl;return _lb.apply(this,arguments);};try{r=_ge.apply(this,arguments);}finally{levelBurst=_lb;}
  try{if(P&&(P.lv>lv||P.jl>jl)){fx=fx.filter(f=>!(f.k==='lvl'&&(f.txt==='LEVEL UP'||f.txt==='JOB UP'))); // the label says it once
    if(P.lv<=lv)fx.push({k:'lvJob',o:P,x:P.x,y:P.y,t0:now,dur:1.5,col:'#6fd8a0',small:1});}}catch(e){}return r;};}
{const st=document.createElement('style');st.textContent=`
#lvBurst.calm.on{animation:lvCalmIn 1.7s ease-out forwards}
#lvBurst.calm span,#lvBurst.calm em{margin:0;font:800 14px/1.6 var(--ui);letter-spacing:.05em;color:#fff0c0;text-shadow:0 1px 3px #000,0 0 8px rgba(0,0,0,.7)}#lvBurst.calm em{font-size:12.5px;color:#a8f0c8}
#lvBurst.calm b,body.touchui #lvBurst.calm b{font:900 32px/1.25 var(--ui);letter-spacing:.01em;filter:drop-shadow(0 2px 2px rgba(0,0,0,.75))}
#lvBurst.calm.job b,body.touchui #lvBurst.calm.job b{font-size:24px}
#lvBurst.calm .ln{width:110px;height:2px;margin:3px 0 2px;background:linear-gradient(90deg,transparent,#ffd76a,transparent);animation:lvLn .6s ease-out both}#lvBurst.calm.job .ln{background:linear-gradient(90deg,transparent,#8fe0c0,transparent)}
@keyframes lvLn{from{transform:scaleX(0)}}@keyframes lvCalmIn{0%{opacity:0;transform:translate(-50%,-34%)}14%{opacity:1;transform:translate(-50%,-50%)}76%{opacity:1;transform:translate(-50%,-50%)}100%{opacity:0;transform:translate(-50%,-60%)}}
@media (prefers-reduced-motion:reduce){#lvBurst.calm.on,#lvBurst.calm .ln{animation:none;opacity:1;transform:translate(-50%,-50%)}#lvBurst.calm .ln{transform:none}}`;document.head.appendChild(st);}
