"use strict";
/* ================= taking a sigil out, shown (v2.3.742, owner request: a nice animation for it) =================
   Goes with the fusing effect (js/fusefx.js): the piece lights up, the sigil is lifted out of it on threads of light, the
   threads let go in one soft ring, and the sigil floats free with its name, the empty slot glowing on the piece below.
   About a second, then the result; a tap skips, the next closes it, and it closes by itself. The sigil is already in the bag
   and saved when this starts. Looks and sound only. A bit gentler than fusing on purpose. */
const SOX={run:null};
{const st=document.createElement('style');st.textContent=fzxCss.textContent.replaceAll('#fuseFx','#sigOutFx')+`#sigOutFx .fzd{color:#d6f0cc}#sigOutFx{background:radial-gradient(circle at 50% 44%,rgba(44,24,72,.95),rgba(10,6,20,.97) 70%)}`;document.head.appendChild(st);}
function soxSndIn(len){fgSnd(t=>{tone({type:'sine',f:392,f2:784,slide:len,dur:len+.1,a:len*.6,vol:.13,t});ws2Noise(t,len,'bandpass',500,2600,.16,{q:1.6,swell:.85});});}
function soxSndOut(){fgSnd(t=>{tone({f:300,f2:120,dur:.14,vol:.16,t});[880,1175,1568].forEach((f,i)=>tone({type:'sine',f,dur:.9,vol:.13,t:t+.03+i*.085}));});}
function soxShow(){const r=SOX.run;if(!r||r.out)return;r.out=true;r.tOut=performance.now();r.el.classList.add('show');r.el.querySelector('.fzs').textContent=sgT('Tap to close','แตะเพื่อปิด');soxSndOut();r.tm2=setTimeout(soxEnd,2000);}
function soxEnd(){const r=SOX.run;if(!r)return;SOX.run=null;cancelAnimationFrame(r.raf);clearTimeout(r.tm);clearTimeout(r.tm2);const el=r.el;el.classList.remove('on');el.style.pointerEvents='none';setTimeout(()=>el.remove(),180);}
function soxPlay(gear,sig){soxEnd();const it=ITEMS[sig],still=REDUCED_MOTION.matches,len=still?0:1.05,main=it.radiant?'#ffcf4a':soBoss(sig)?'#ff9a4a':'#a07cff';
  const el=document.createElement('div');el.id='sigOutFx';if(it.radiant)el.className='rad';el.setAttribute('role','status');
  el.innerHTML=`<canvas></canvas><div class="fzr"><div class="fzt">${sgT('Taken out','ถอดสำเร็จ')}</div><div class="fzn">${esc(it.name)}</div><div class="fzd">${sgT('Back in your bag','กลับเข้ากระเป๋าแล้ว')}</div></div><div class="fzs">${sgT('Tap to skip','แตะเพื่อข้าม')}</div>`;
  document.body.appendChild(el);const cv=el.querySelector('canvas'),g=cv.getContext('2d'),dp=Math.min(window.LITE?1.5:2,window.devicePixelRatio||1);
  const size=()=>{const w=Math.round(innerWidth*dp),h=Math.round(innerHeight*dp);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}};
  const r=SOX.run={el,out:false,t0:performance.now(),tOut:0},rnd=seeded(53),n=window.LITE?.5:1;
  const gp=fzxPic(gear),sp=fzxPic(sig),glow=fzxGlow(main),white=fzxGlow('#ffffff');
  const motes=Array.from({length:Math.round(20*n)},()=>({x:(rnd()-.5)*90,o:rnd(),v:70+rnd()*70,s:1.4+rnd()*2})),bits=Array.from({length:Math.round(22*n)},()=>({a:rnd()*6.28,v:60+rnd()*85,s:1.6+rnd()*2.2,w:rnd()}));
  const star=(x,y,s,a)=>{if(a<=0)return;g.globalAlpha=Math.min(1,a);g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill();};
  const blob=(im,x,y,s,a)=>{g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(im,x-s,y-s,s*2,s*2);},ease=x=>x<.5?2*x*x:1-(2-2*x)*(2-2*x)/2;
  const pic=(im,x,y,s,a)=>{g.globalAlpha=a==null?1:a;g.drawImage(im,x-s,y-s,s*2,s*2);};
  const draw=()=>{if(SOX.run!==r)return;const tn=performance.now(),t=(tn-r.t0)/1000;if(!r.out&&t>=len)soxShow();size();
    const cx=innerWidth/2,cy=innerHeight*.44,gy=cy+46,top=cy-52;g.setTransform(dp,0,0,dp,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,innerWidth,innerHeight);
    if(!r.out){const k=t/len,lit=Math.min(1,k/.3),up=ease(Math.max(0,(k-.26)/.74)),sy=gy+(top-gy)*up,sh=(1-up)*lit*1.4*Math.sin(t*70);
      g.globalCompositeOperation='lighter';blob(glow,cx,gy,80+20*lit,.6*lit);blob(white,cx,gy,58,.34*lit);
      g.globalCompositeOperation='source-over';pic(gp,cx+sh,gy,46,Math.min(1,k*8));
      g.globalCompositeOperation='lighter';
      // the slot's ring opens round the sigil, and threads of light hold on while it rises
      g.strokeStyle=main;g.lineWidth=2;g.globalAlpha=.85*lit;g.setLineDash([9,5]);g.lineDashOffset=-t*46;g.beginPath();g.ellipse(cx,gy,24+8*up,(24+8*up)*(1-.55*up),0,0,7);g.stroke();g.setLineDash([]);
      if(up>0){for(let i=0;i<5;i++){const o=i-2,b=Math.sin(t*9+i*1.7)*5*(1-up);g.globalAlpha=(1-.4*up);g.lineWidth=3.4-1.8*up;g.beginPath();g.moveTo(cx+o*11,gy);g.quadraticCurveTo(cx+o*(15-9*up)+b,(gy+sy)/2,cx+o*4,sy+12);g.stroke();}}
      g.fillStyle='#ffffff';for(const m of motes){const q=(k*1.3+m.o)%1;star(cx+m.x*(1-q*.5),gy+14-q*m.v,m.s*2,Math.sin(q*3.14)*lit*.8);}
      blob(glow,cx,sy,34+30*up,.35+.45*up);g.globalCompositeOperation='source-over';pic(sp,cx,sy,20+26*up,lit);
      g.globalCompositeOperation='lighter';blob(white,cx,sy,54,Math.max(0,up-.75)*2.2);
    }else{const u=(tn-r.tOut)/1000,pop=still?1:u<.13?1+u/.13*.2:u<.3?1.2-(u-.13)/.17*.2:1,bob=still?0:Math.sin(u*2.6)*3;
      blob(white,cx,gy,56,.26);pic(gp,cx,gy,46,Math.max(.8,1-u*1.3));
      g.globalCompositeOperation='lighter';g.strokeStyle='#ffffff';g.lineWidth=1.6;g.globalAlpha=.4+.18*Math.sin(u*4);g.setLineDash([6,5]);g.beginPath();g.ellipse(cx,gy,15,15,0,0,7);g.stroke();g.setLineDash([]);
      blob(glow,cx,top+bob,86,.6);
      if(!still){const q=u/.55;if(q<1){g.strokeStyle=main;g.globalAlpha=.85*(1-q);g.lineWidth=4*(1-q)+.8;g.beginPath();g.arc(cx,top,34+q*78,0,7);g.stroke();}
        for(const b of bits){const p=u/.85-b.w*.12;if(p<=0||p>=1)continue;const d=30+b.v*(1-(1-p)*(1-p));g.fillStyle=b.w<.45?'#ffffff':main;star(cx+Math.cos(b.a)*d,top+Math.sin(b.a)*d+26*p*p,b.s*2.2*(1-p*.5),1-p);}
        if(u<.22)blob(white,cx,top,70+u*160,(1-u/.22)*.8);}
      g.globalCompositeOperation='source-over';pic(sp,cx,top+bob,46*pop);}
    r.raf=requestAnimationFrame(draw);};
  el.addEventListener('click',ev=>{ev.stopPropagation();if(r.out){if(performance.now()-r.tOut>250)soxEnd();}else soxShow();});
  for(const k of ['pointerdown','pointerup','touchstart','touchend'])el.addEventListener(k,ev=>ev.stopPropagation(),{passive:true});
  if(!still)soxSndIn(len);void el.offsetWidth;el.classList.add('on');draw();r.tm=setTimeout(soxShow,len*1000+400);}
