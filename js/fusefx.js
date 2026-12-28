"use strict";
/* ================= the Sigil Forge shows the fusion (v2.3.662, owner request: an effect when sigils are combined) =================
   Before, the ring was drawn at the hero, behind the forge's own window, so nobody saw it. Now it plays over the window:
   the three sigils rise, circle faster and faster into the middle, meet in a flash, and the new sigil comes out with its
   name and bonus. A Radiant one charges longer, then bursts in gold with turning rays and falling sparks.
   A tap skips to the result, the next tap closes it; it closes by itself too. The fusion is already done and saved when
   this starts, so closing the game half way loses nothing. Looks and sound only: odds, cost and results are untouched. */
const FZX={el:null,run:null};
const fzxCss=document.createElement('style');fzxCss.textContent=`
#fuseFx{position:fixed;inset:0;z-index:205;background:radial-gradient(circle at 50% 44%,rgba(40,18,70,.86),rgba(8,5,16,.94) 70%);opacity:0;transition:opacity .16s;touch-action:manipulation;cursor:pointer;overflow:hidden}
#fuseFx.on{opacity:1}#fuseFx canvas{position:absolute;inset:0;width:100%;height:100%}
#fuseFx .fzr{position:absolute;left:16px;right:16px;top:calc(44% + 92px);text-align:center;opacity:0;transform:translateY(10px);transition:opacity .22s,transform .22s;color:#f3e6ff;text-shadow:0 2px 4px #000}
#fuseFx.show .fzr{opacity:1;transform:none}
#fuseFx .fzt{font:900 13px/1.6 var(--ui);letter-spacing:.06em;color:#d9b8ff}#fuseFx .fzn{font:900 23px/1.45 var(--ui)}#fuseFx .fzd{font:700 14px/1.6 var(--ui);color:#cfe8c8}
#fuseFx.rad .fzt,#fuseFx.rad .fzn{color:#ffdf7a}#fuseFx .fzs{position:absolute;left:0;right:0;bottom:calc(24px + env(safe-area-inset-bottom));text-align:center;font:600 13px/1.6 var(--ui);color:rgba(255,255,255,.6)}`;
document.head.appendChild(fzxCss);
// one sigil drawn big and sharp; a soft round glow, drawn once and reused
function fzxPic(id){const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');g.scale(6,6);try{drawItemIcon(g,id);}catch(e){}return c;}
function fzxGlow(col){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);
  r.addColorStop(0,rgba(col,1));r.addColorStop(.35,rgba(col,.45));r.addColorStop(1,rgba(col,0));g.fillStyle=r;g.fillRect(0,0,128,128);return c;}
function fzxSndIn(rad,len){fgSnd(t=>{for(let i=0;i<3;i++)tone({type:'sine',f:523*[1,1.25,1.5][i],dur:.45,vol:.12,t:t+i*.09});
  tone({type:'triangle',f:130,f2:rad?1040:780,slide:len,dur:len+.12,a:len,vol:.2,lp:2200,t:t+.1});ws2Noise(t+.1,len+.1,'bandpass',400,3600,.3,{q:1.4,swell:.9});});}
function fzxSndOut(rad){fgSnd(t=>{tone({f:120,f2:42,dur:.4,vol:.4,t});noise({ft:'highpass',f:3000,dur:.3,vol:.14,t});
  (rad?[784,988,1175,1568,1976]:[659,988,1319]).forEach((f,i)=>{const d=t+.04+i*(rad?.1:.08),l=rad?1.7:1.1;tone({type:'sine',f,dur:l,vol:.17,t:d});tone({type:'triangle',f:f*2,dur:l*.6,vol:.05,t:d});});});}
function fzxEnd(){const r=FZX.run;if(!r)return;fzxReveal();FZX.run=null;cancelAnimationFrame(r.raf);clearTimeout(r.tm);clearTimeout(r.tm2);const el=r.el;el.classList.remove('on');el.style.pointerEvents='none';setTimeout(()=>el.remove(),180);}
// the flash: from here the result shows, and the messages that would have given it away are let out
function fzxReveal(){const r=FZX.run;if(!r||r.out)return;r.out=true;r.tOut=performance.now();r.el.classList.add('show');r.el.querySelector('.fzs').textContent=typeof LANG!=='undefined'&&LANG==='th'?'แตะเพื่อปิด':'Tap to close';for(const a of r.logs)addLog(...a);r.logs=[];fzxSndOut(r.rad);r.tm2=setTimeout(fzxEnd,r.rad?3600:2100);}
function fzxPlay(ins,out,logs){fzxEnd();const it=ITEMS[out],rad=!!it.radiant,still=REDUCED_MOTION.matches,len=still?0:rad?1.75:1.2;
  const el=document.createElement('div');el.id='fuseFx';if(rad)el.className='rad';el.setAttribute('role','status');
  const th=typeof LANG!=='undefined'&&LANG==='th',bonus=it.txt||((sigMob(out)||{}).sig||{}).txt||'';
  el.innerHTML=`<canvas></canvas><div class="fzr"><div class="fzt">${rad?(th?'✦ ซิกิลเรเดียนต์! ✦':'✦ RADIANT SIGIL! ✦'):(th?'ได้ซิกิลใหม่':'New sigil')}</div><div class="fzn">${esc(it.name)}</div><div class="fzd">${esc(bonus)}</div></div><div class="fzs">${th?'แตะเพื่อข้าม':'Tap to skip'}</div>`;
  document.body.appendChild(el);const cv=el.querySelector('canvas'),g=cv.getContext('2d'),dp=Math.min(window.LITE?1.5:2,window.devicePixelRatio||1);
  const size=()=>{cv.width=Math.round(innerWidth*dp);cv.height=Math.round(innerHeight*dp);};size();
  const main=rad?'#ffcf4a':'#a86cff',rnd=seeded(rad?77:41),n=window.LITE?.5:1;
  const r=FZX.run={el,rad,logs,out:false,t0:performance.now(),tOut:0};
  const N=ins.length,TA=Math.PI*2/N,pics=ins.map(fzxPic),res=fzxPic(out),glow=fzxGlow(main),white=fzxGlow('#ffffff');
  const motes=Array.from({length:Math.round(34*n)},()=>({a:rnd()*6.28,d:110+rnd()*130,o:rnd(),s:1.5+rnd()*2.5}));
  const bits=Array.from({length:Math.round((rad?70:36)*n)},()=>({a:rnd()*6.28,v:90+rnd()*(rad?260:190),s:2+rnd()*(rad?4:3),w:rnd()}));
  const star=(x,y,s,a)=>{g.globalAlpha=a;g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill();};
  const blob=(im,x,y,s,a)=>{g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(im,x-s,y-s,s*2,s*2);};
  const draw=()=>{if(FZX.run!==r)return;const tn=performance.now(),t=(tn-r.t0)/1000;if(!r.out&&t>=len)fzxReveal();
    const cx=innerWidth/2,cy=innerHeight*.44;g.setTransform(dp,0,0,dp,0,0);g.globalAlpha=1;g.clearRect(0,0,innerWidth,innerHeight);
    if(!r.out){const k=t/len,pull=Math.max(0,(k-.22)/.78),e=pull*pull*pull,R=104*(1-e)*Math.min(1,.55+k*2.2),spin=pull*pull*(rad?15:10);
      g.globalCompositeOperation='lighter';blob(glow,cx,cy,50+130*k*k,.25+.6*k);
      // sparks drawn in, and the forge's ring closing round them
      g.fillStyle=rad?'#ffe9a8':'#dcc4ff';for(const m of motes){const q=(k*1.7+m.o)%1,d=m.d*(1-q);star(cx+Math.cos(m.a+q*2)*d,cy+Math.sin(m.a+q*2)*d,m.s*2,q*.9);}
      g.strokeStyle=main;for(const [rr,w,dir] of [[128,2,1],[112,1.2,-1]]){g.globalAlpha=.75*Math.min(1,k*4);g.lineWidth=w;g.setLineDash([rr*.38,rr*.143]);g.lineDashOffset=dir*(t*60+spin*20);g.beginPath();g.arc(cx,cy,rr*(1-.55*e),0,7);g.stroke();}g.setLineDash([]);
      const pos=ins.map((_,i)=>{const a=-1.571+i*TA+spin;return[cx+Math.cos(a)*R,cy+Math.sin(a)*R];});
      g.globalAlpha=.35+.5*k;g.lineWidth=2+3*k;g.beginPath();pos.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
      for(let j=4;j>0&&pull>.15;j--)for(let i=0;i<N;i++){const a=-1.571+i*TA+spin-j*.17*(1+pull);blob(glow,cx+Math.cos(a)*R,cy+Math.sin(a)*R,26-j*3,.3*pull);}
      g.globalCompositeOperation='source-over';pos.forEach((p,i)=>{const s=36*Math.min(1,k*6)*(1-.45*e);g.globalAlpha=1;g.drawImage(pics[i],p[0]-s,p[1]-s,s*2,s*2);});
      g.globalCompositeOperation='lighter';pos.forEach(p=>blob(white,p[0],p[1],44,Math.max(0,pull-.45)*1.5));blob(white,cx,cy,90*e,e);
    }else{const u=(tn-r.tOut)/1000,pop=u<.16?.3+u/.16*.95:u<.3?1.25-(u-.16)/.14*.25:1,fade=Math.min(1,u*4);
      g.globalCompositeOperation='lighter';
      if(rad){g.save();g.translate(cx,cy);for(const [c,sp,l,w] of [['#ffcf4a',.35,230,.13],['#fff3c0',-.25,170,.08]]){const gr=g.createRadialGradient(0,0,20,0,0,l);gr.addColorStop(0,rgba(c,1));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;for(let i=0;i<12;i++){const a=i*.5236+u*sp;g.globalAlpha=.42*fade;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-w)*l,Math.sin(a-w)*l);g.lineTo(Math.cos(a+w)*l,Math.sin(a+w)*l);g.fill();}}g.restore();}
      blob(glow,cx,cy,(rad?170:135)+Math.sin(u*4)*8,.8*fade);
      // shock rings and the burst
      g.strokeStyle=main;for(const dl of rad?[0,.12,.26]:[0,.12]){const q=(u-dl)/.6;if(q>0&&q<1){g.globalAlpha=1-q;g.lineWidth=7*(1-q)+1;g.beginPath();g.arc(cx,cy,30+q*(rad?230:170),0,7);g.stroke();}}
      const life=rad?1.5:.9;for(const b of bits){const q=u/life-b.w*.15;if(q<=0||q>=1)continue;const d=b.v*(1-(1-q)*(1-q));g.fillStyle=b.w<.4?'#ffffff':main;star(cx+Math.cos(b.a)*d,cy+Math.sin(b.a)*d+(rad?90:50)*q*q,b.s*2.2*(1-q*.6),1-q);}
      if(rad){g.fillStyle='#ffe9a8';for(const m of motes){const q=(u*.45+m.o)%1;star(cx+Math.cos(m.a)*m.d*.9,cy-150+q*300,m.s*2,Math.sin(q*3.14)*.8*fade);}}
      g.globalCompositeOperation='source-over';g.globalAlpha=1;const s=(rad?66:58)*(still?1:pop),y=cy+(still?0:Math.sin(u*2.4)*3);g.drawImage(res,cx-s,y-s,s*2,s*2);
      if(u<.3&&!still){const q=1-u/.3;g.globalAlpha=q*.22;g.fillStyle=rad?'#ffe9b0':'#d8c0ff';g.fillRect(0,0,innerWidth,innerHeight);blob(white,cx,cy,120+u*500,q);}}
    r.raf=requestAnimationFrame(draw);};
  el.addEventListener('click',ev=>{ev.stopPropagation();if(r.out){if(performance.now()-r.tOut>250)fzxEnd();}else fzxReveal();});
  for(const k of ['pointerdown','pointerup','touchstart','touchend'])el.addEventListener(k,ev=>ev.stopPropagation(),{passive:true});
  if(!still)fzxSndIn(rad,len-.2);void el.offsetWidth;el.classList.add('on');draw();r.tm=setTimeout(fzxReveal,len*1000+400);} // the timer: if frames stop (another app on top), it still ends
{const _fg=PANEL_ACTS.fusego;PANEL_ACTS.fusego=function(){if(window.FUSEFX_OFF)return _fg.apply(this,arguments);
  // what went in and what came out are read from the real fusion, which runs unchanged; only its messages and chime wait
  const ins=AWK.tray.slice(),logs=[],_l=addLog,_s=sfx,_r=fuseResult;let out=null,res;
  addLog=(...a)=>{logs.push(a);};sfx=()=>{};fuseResult=function(){return out=_r.apply(this,arguments);};
  try{res=_fg.apply(this,arguments);}finally{addLog=_l;sfx=_s;fuseResult=_r;}
  let ok=false;if(out)try{fzxPlay(ins,out,logs);ok=true;}catch(e){const r=FZX.run;FZX.run=null;if(r){cancelAnimationFrame(r.raf);clearTimeout(r.tm);clearTimeout(r.tm2);r.el.remove();}}
  if(!ok)for(const a of logs)addLog(...a);return res;};}
