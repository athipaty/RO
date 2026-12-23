"use strict";
/* ================= refining and awakening, full screen (v2.3.663, owner request: "effects as pretty as the sigil fusion") =================
   Same stage as js/fusefx.js, one scene each:
   - Refine: the piece lies on a glowing anvil, a big hammer comes down three times (sparks, more heat each time), a risky
     one holds its breath, then it bursts gold with its new +N, or cracks and drops shards. The timing, the sounds, the
     result and what other heroes see all still come from js/refineshow.js; this only draws your own show bigger.
   - Awaken: the piece floats up inside a turning rune circle, light streams into it while the circle runs through the
     three colours, and it opens in the colour of what it woke with: Faint, Bright or Radiant (rays and falling stars).
   A tap skips to the result, the next tap closes. Results are decided and saved before anything is drawn: looks only. */
const GFX={run:null};
{const st=document.createElement('style');st.textContent=fzxCss.textContent.replaceAll('#fuseFx','#gearFx')+`
#gearFx.refine{background:radial-gradient(circle at 50% 42%,rgba(60,26,8,.8),rgba(10,6,8,.93) 72%)}#gearFx.awake{background:radial-gradient(circle at 50% 42%,#1a2150,#070612 72%)}
#gearFx.awake.on{transition:none} /* the window behind already shows the answer: cover it at once */
#gearFx .fzr{top:calc(42% + 144px*var(--k,1))}#gearFx .fzt{color:var(--q)}#gearFx .fzn{color:var(--q);font-size:calc(12px + 11px*var(--k,1))}#gearFx .fzs{bottom:calc(4px + 20px*var(--k,1) + env(safe-area-inset-bottom))}#gearFx .fzp{font:900 calc(18px + 34px*var(--k,1))/1.15 var(--ui);color:var(--q);-webkit-text-stroke:1.5px rgba(0,0,0,.35)}
#gearFx .fzc{position:absolute;left:0;right:0;top:calc(42% - 218px*var(--k,1));text-align:center;font:900 17px/1.6 var(--ui);text-shadow:0 2px 4px #000;transition:opacity .15s}#gearFx.show .fzc{opacity:0}`;document.head.appendChild(st);}
const gfTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function gfEnd(){const r=GFX.run;if(!r)return;GFX.run=null;cancelAnimationFrame(r.raf);clearTimeout(r.tm);clearTimeout(r.tm2);r.el.classList.remove('on');r.el.style.pointerEvents='none';setTimeout(()=>r.el.remove(),180);}
// the stage: the dark cover, the canvas, the words; scene(g,t,W,H,cx,cy) draws a frame, tap(shown) answers a tap
function gfStage(kind,top,scene,tap){gfEnd();const el=document.createElement('div');el.id='gearFx';el.className=kind;el.setAttribute('role','status');
  el.innerHTML=`<canvas></canvas><div class="fzc">${top}</div><div class="fzr"></div><div class="fzs">${gfTh()?'แตะเพื่อข้าม':'Tap to skip'}</div>`;document.body.appendChild(el);
  const cv=el.querySelector('canvas'),g=cv.getContext('2d'),dp=Math.min(window.LITE?1.5:2,window.devicePixelRatio||1);cv.width=Math.round(innerWidth*dp);cv.height=Math.round(innerHeight*dp);
  const r=GFX.run={el,kind,out:false,t0:performance.now(),tOut:0};
  r.show=(col,html)=>{if(r.out)return;r.out=true;r.tOut=performance.now();el.style.setProperty('--q',col);el.querySelector('.fzr').innerHTML=html;el.querySelector('.fzs').textContent=gfTh()?'แตะเพื่อปิด':'Tap to close';el.classList.add('show');};
  const W=innerWidth,H=innerHeight,K=Math.min(1,H/640);el.style.setProperty('--k',K); // a phone on its side: everything smaller
  const loop=()=>{if(GFX.run!==r)return;g.setTransform(dp,0,0,dp,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.translate(W/2,H*.42);g.scale(K,K);g.translate(-W/2,-H*.42);
    try{scene(g,r,W,H,W/2,H*.42);}catch(e){gfEnd();return;}if(GFX.run===r)r.raf=requestAnimationFrame(loop);};
  el.addEventListener('click',ev=>{ev.stopPropagation();if(GFX.run===r&&(!r.out||performance.now()-r.tOut>250))tap(r);});
  for(const k of ['pointerdown','pointerup','touchstart','touchend'])el.addEventListener(k,ev=>ev.stopPropagation(),{passive:true});
  void el.offsetWidth;el.classList.add('on');r.raf=requestAnimationFrame(loop);return r;}
// ---- brushes ----
const gfBlob=(g,im,x,y,s,a)=>{if(a<=0||s<=0)return;g.globalAlpha=Math.min(1,a);g.drawImage(im,x-s,y-s,s*2,s*2);};
const gfStar=(g,x,y,s,a)=>{if(a<=0)return;g.globalAlpha=Math.min(1,a);g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill();};
function gfRays(g,x,y,u,col,l,a,n){g.save();g.translate(x,y);for(const [c,sp,k,w] of [[col,.35,1,.12],['#ffffff',-.25,.72,.06]]){const gr=g.createRadialGradient(0,0,20,0,0,l*k);gr.addColorStop(0,rgba(c,1));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;g.globalAlpha=a;
  for(let i=0;i<n;i++){const an=i*6.283/n+u*sp;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(an-w)*l*k,Math.sin(an-w)*l*k);g.lineTo(Math.cos(an+w)*l*k,Math.sin(an+w)*l*k);g.fill();}}g.restore();}
const gfHoop=(g,x,y,r,w,a)=>{if(a<=0)return;g.globalAlpha=a;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();};
const gfBits=(n,seed)=>{const q=seeded(seed);return Array.from({length:Math.round(n*(window.LITE?.5:1))},()=>({a:q()*6.283,v:q(),o:q(),s:q()}));};
function gfAnvil(g,x,y,heat){g.save();g.translate(x,y);g.lineJoin='round';g.lineWidth=3;g.strokeStyle='#120c10';const b=g.createLinearGradient(0,0,0,92);b.addColorStop(0,'#6b7080');b.addColorStop(1,'#2a2c38');g.fillStyle=b;
  g.beginPath();g.moveTo(-88,0);g.lineTo(66,0);g.quadraticCurveTo(104,2,124,18);g.quadraticCurveTo(80,30,52,32);g.quadraticCurveTo(30,42,34,62);g.lineTo(62,78);g.lineTo(62,92);g.lineTo(-62,92);g.lineTo(-62,78);g.lineTo(-34,62);g.quadraticCurveTo(-30,42,-54,34);g.lineTo(-88,30);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.28)';g.fillRect(-84,3,148,4);g.globalCompositeOperation='lighter';const h=g.createRadialGradient(0,0,4,0,0,92);h.addColorStop(0,rgba('#ff8a30',.75*heat));h.addColorStop(1,rgba('#ff5a10',0));g.fillStyle=h;g.beginPath();g.ellipse(0,6,92,20,0,0,7);g.fill();g.restore();}
function gfHammer(g,px,py,an){g.save();g.translate(px,py);g.rotate(an);g.lineJoin='round';g.lineWidth=3;g.strokeStyle='#120c10';
  g.fillStyle='#8a5a32';g.beginPath();g.roundRect(-112,-6,134,12,5);g.fill();g.stroke();g.fillStyle='#5a3418';g.fillRect(-6,-4,24,8);
  const m=g.createLinearGradient(-138,0,-98,0);m.addColorStop(0,'#e2e6ee');m.addColorStop(.5,'#a0a8b8');m.addColorStop(1,'#5c6474');g.fillStyle=m;g.beginPath();g.roundRect(-138,-32,40,64,6);g.fill();g.stroke();
  g.fillStyle='#e8c25a';g.fillRect(-137,-7,38,14);g.strokeRect(-137,-7,38,14);g.restore();}

// ---------------- refine ----------------
function gfRefine(s){const still=REDUCED_MOTION.matches,pic=fzxPic(s.id),grey=document.createElement('canvas');grey.width=grey.height=192;{const q=grey.getContext('2d');q.drawImage(pic,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(60,64,78,.68)';q.fillRect(0,0,192,192);}
  const hot=fzxGlow('#ff8a30'),gold=fzxGlow('#ffcf4a'),cold=fzxGlow('#7f8cab'),white=fzxGlow('#ffffff'),embers=gfBits(26,91),bits=gfBits(s.big?84:48,37),strike=RS_STRIKES.map((_,i)=>gfBits(20+i*8,11+i*7));
  const pc=Math.round(s.chance*100),top=s.chance<1?`<span style="color:${pc>=60?'#bff0a8':pc>=35?'#ffe08a':'#ff9a8a'}">${gfTh()?'โอกาส':'Chance'} ${pc}%</span>`:'';
  const r=gfStage('refine',top,(g,r,W,H,cx,cy)=>{
    if(RSHOW.on!==s){gfEnd();return;}const t=now-s.t0,REV=s.reveal,last=RS_STRIKES.filter(v=>t>=v).pop(),n=RS_STRIKES.filter(v=>t>=v).length,since=last==null?9:t-last,hold=s.hold&&t>=RS_HOLD0?Math.min(1,(t-RS_HOLD0)/Math.max(.1,REV-RS_HOLD0)):0;
    const top=cy+50,heat=Math.min(1,.15+n*.25+hold*.15);
    if(s.done&&!r.out){r.out0=now;const nm=itemName(s.e);s.ok?r.show('#ffdf7a',`<div class="fzp">+${s.next}${s.big?'!!':'!'}</div><div class="fzt">${gfTh()?'ตีบวกสำเร็จ':'Refine succeeded'}</div><div class="fzn">${esc(nm)}</div>`)
      :r.show('#c2cbe0',`<div class="fzp">−1</div><div class="fzt">${gfTh()?'ตีบวกไม่สำเร็จ · ของไม่แตก':'Refine failed · not broken'}</div><div class="fzn">${esc(nm)}</div>`);}
    const post=r.out?now-r.out0:0,jolt=still?0:since<.14?(1-since/.14)*5:0;g.save();g.translate(0,jolt);
    g.globalCompositeOperation='lighter';
    if(!r.out||s.ok){gfBlob(g,hot,cx,cy+20,150+heat*70,.18+heat*.5);g.fillStyle='#ffb060';for(const e of embers){const q=(t*(.25+e.v*.3)+e.o)%1;gfStar(g,cx+Math.cos(e.a)*(60+e.s*110)+Math.sin(t*2+e.a)*10,top+60-q*300,2.5+e.s*3,Math.sin(q*3.14)*(.3+heat*.6));}}
    g.globalCompositeOperation='source-over';g.globalAlpha=1;gfAnvil(g,cx,top,r.out&&!s.ok?.15:heat);
    if(!r.out){
      const shk=still?0:hold*7,x=cx+(Math.random()-.5)*shk,y=cy+(Math.random()-.5)*shk*.6,sq=since<.12&&!still?.9:1;
      g.globalCompositeOperation='lighter';gfBlob(g,hold&&Math.sin(t*(18+hold*40))>.25?cold:gold,x,y,90+hold*46,.2+n*.16+hold*.25);
      g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(pic,x-54,y-54*sq+54*(1-sq),108,108*sq);
      g.globalCompositeOperation='lighter';if(since<.3)gfBlob(g,white,cx,cy-30,60+since*420,.85*(1-since/.3));
      if(last!=null&&since<.75){const B=strike[n-1],q=since;g.lineCap='round';for(const b of B){const an=-3.14*(.04+.92*b.v),v=130+b.s*(150+n*50),px=cx+Math.cos(an)*v*q,py=cy-36+Math.sin(an)*v*q+330*q*q,p0=Math.max(0,q-.035);
        g.globalAlpha=Math.max(0,1-q/.75);g.strokeStyle=b.o<.4?'#ffffff':'#ffc050';g.lineWidth=2.4;g.beginPath();g.moveTo(cx+Math.cos(an)*v*p0,cy-36+Math.sin(an)*v*p0+330*p0*p0);g.lineTo(px,py);g.stroke();}
        g.strokeStyle='#ffd890';gfHoop(g,cx,cy,40+q*200,5*(1-q),.7*(1-q/.75));}
      g.globalCompositeOperation='source-over';g.globalAlpha=1;
      // the hammer: lifted, then down on every beat; it backs away while everyone holds their breath
      const k=n<3?RS_STRIKES[n]:REV+9,up=Math.max(0,Math.min(1,(k-t)/.17)),back=n===3?Math.min(1,Math.max(0,(since-.1)/.35)):0,rec=last!=null&&since<.22?since/.22:1;
      g.globalAlpha=1-back;if(back<1)gfHammer(g,cx+118+back*70,cy-82,1.05*Math.min(up,rec)*(n===3?.5:1));
    }else if(s.ok){const u=post,pop=u<.14?.7+u/.14*.7:u<.3?1.4-(u-.14)/.16*.25:1.15,col='#ffcf4a',y=cy-10*Math.min(1,u*4)+Math.sin(u*2.4)*3;
      g.globalCompositeOperation='lighter';gfRays(g,cx,y,u,col,s.big?300:215,(s.big?.5:.34)*Math.min(1,u*4),s.big?14:10);gfBlob(g,gold,cx,y,s.big?190:150,.8);
      g.strokeStyle=col;for(const d of s.big?[0,.12,.26]:[0,.14]){const q=(u-d)/.6;if(q>0&&q<1)gfHoop(g,cx,y,34+q*(s.big?260:180),8*(1-q)+1,1-q);}
      const life=s.big?1.5:1;for(const b of bits){const q=u/life-b.o*.12;if(q<=0||q>=1)continue;const d=(90+b.v*(s.big?250:170))*(1-(1-q)*(1-q));g.fillStyle=b.s<.4?'#ffffff':'#ffd76a';gfStar(g,cx+Math.cos(b.a)*d,y+Math.sin(b.a)*d+90*q*q,(4+b.s*7)*(1-q*.6),1-q);}
      g.globalCompositeOperation='source-over';g.globalAlpha=1;const h=54*(still?1.15:pop);g.drawImage(pic,cx-h,y-h,h*2,h*2);
      if(u<.3&&!still){g.globalCompositeOperation='lighter';gfBlob(g,white,cx,y,130+u*600,1-u/.3);}
    }else{const u=post,x=cx+(still||u>.3?0:(Math.random()-.5)*12*(1-u/.3)),y=cy+4,k=Math.min(1,u/.25);
      gfBlob(g,cold,cx,cy,120,.35);g.globalAlpha=1;g.drawImage(grey,x-54,y-54,108,108);
      // the crack: drawn over the piece only, then light leaves it
      g.strokeStyle='#0c0d14';g.lineWidth=4;g.lineJoin='round';const cr=[[-10,-50],[5,-26],[-9,-6],[10,14],[-3,34],[7,50]],br=[[[5,-26],[28,-16],[36,-24]],[[10,14],[-20,22],[-32,14]]];
      for(const w of [[4.5,'#0c0d14'],[1.4,'#9fb0d8']]){g.lineWidth=w[0];g.strokeStyle=w[1];for(const L of [cr,...(k>.6?br:[])]){g.beginPath();L.slice(0,Math.max(2,Math.ceil(L.length*k))).forEach((p,i)=>i?g.lineTo(x+p[0],y+p[1]):g.moveTo(x+p[0],y+p[1]));g.stroke();}}
      if(u<1.2)for(const b of bits.slice(0,20)){const v=70+b.v*130,px=x+Math.cos(b.a)*v*u,py=y+Math.sin(b.a)*v*u*.7+260*u*u;g.globalAlpha=Math.max(0,1-u/1.2);g.save();g.translate(px,py);g.rotate(b.a+u*7);g.fillStyle=b.s<.5?'#8f99b2':'#5d667d';g.beginPath();g.moveTo(0,-5-b.s*4);g.lineTo(5,4);g.lineTo(-5,3);g.closePath();g.fill();g.restore();}
      if(u<1.6)for(const b of bits.slice(20,32))gfBlob(g,cold,x+Math.cos(b.a)*30,y-u*60-b.v*30,16+u*26,.28*(1-u/1.6));}
    g.restore();
  },r=>{if(RSHOW.on!==s){gfEnd();return;} // skip: the show's own clock jumps to the answer, or to its end
    if(!s.done){s.struck=RS_STRIKES.length;s.rose=1;s.t0=now-s.reveal;}else{s.t0=now-s.end;gfEnd();}});return r;}
{const _dr=doRefine;doRefine=function(){const was=RSHOW.on,r=_dr.apply(this,arguments);const s=RSHOW.on;if(s&&s!==was&&s.mine&&!window.GEARFX_OFF)try{gfRefine(s);}catch(e){gfEnd();}return r;};
  // while the big one plays, the small one over your own hero rests (other heroes' stay)
  const _rd=rsDraw;rsDraw=function(){const on=RSHOW.on;if(GFX.run&&GFX.run.kind==='refine')RSHOW.on=null;try{return _rd.apply(this,arguments);}finally{RSHOW.on=on;}};}

// ---------------- awaken ----------------
const GF_RUNE=[[[0,-7,0,7],[0,-7,5,-3],[5,-3,0,1]],[[-4,-7,-4,7],[4,-7,4,7],[-4,-2,4,2]],[[0,-7,0,7],[-5,-2,0,-7],[5,-2,0,-7]],[[-4,-7,4,0],[4,0,-4,7]],[[-5,-6,5,6],[5,-6,-5,6]],[[0,-7,5,0],[5,0,0,7],[0,7,-5,0],[-5,0,0,-7]]];
function gfSndWake(len){fgSnd(t=>{[196,294,392].forEach((f,i)=>tone({type:'triangle',f,f2:f*1.5,slide:len,dur:len+.12,a:len,vol:.11,lp:1800,t:t+i*.02}));ws2Noise(t+.05,len+.1,'bandpass',900,5200,.22,{q:1.1,swell:.9});
  for(let i=0;i<6;i++)tone({type:'sine',f:[784,988,1175,1319,1568,1976][i],dur:.3,vol:.05+.008*i,t:t+len*(1-Math.pow(1-i/6,1.6))});});}
function gfSndWoke(q){if(q===2)return fzxSndOut(true);fgSnd(t=>{tone({f:110,f2:46,dur:.3,vol:q?.32:.18,t});(q?[587,880,1175]:[523,659]).forEach((f,i)=>{tone({type:'sine',f,dur:q?1.1:.8,vol:q?.17:.12,t:t+.03+i*.09});if(q)tone({type:'triangle',f:f*2,dur:.6,vol:.04,t:t+.03+i*.09});});});}
function gfAwaken(id,name,roll,pity,logs){const still=REDUCED_MOTION.matches,len=still?0:1.35,q=roll.q,cols=AW_Q.map(x=>x.col),fin=cols[q],rad=q===2,pic=fzxPic(id),glows=cols.map(fzxGlow),white=fzxGlow('#ffffff'),motes=gfBits(40,53),bits=gfBits(rad?84:q?46:22,67),stay=rad?3:q?2:1.6;
  const QN=gfTh()?['จาง','สว่าง','✦ เรเดียนต์! ✦']:['Faint','Bright','✦ RADIANT! ✦'];
  const out=r=>{if(r.out)return;r.show(fin,`<div class="fzt">${QN[q]}</div><div class="fzn">${esc(awStatParts(roll.k).name)} ${esc(awStatParts(roll.k).fmt(roll.v))}</div><div class="fzd">${esc(name)}${pity?' · '+(gfTh()?'รางวัลดวงไม่ดี':'Bad-luck reward'):''}</div>`);for(const a of logs)addLog(...a);logs.length=0;gfSndWoke(q);r.tm2=setTimeout(()=>{if(GFX.run===r)gfEnd();},stay*1000);};
  const r=gfStage('awake','',(g,r,W,H,cx,cy)=>{const T=performance.now(),t=(T-r.t0)/1000;if(!r.out&&t>=len)out(r);const k=len?Math.min(1,t/len):1,u=r.out?(T-r.tOut)/1000:0,e=k*k;
    // which colour the circle shows: it runs through all three, slower and slower, and lands on the answer
    const ci=r.out?q:k>.9?q:Math.floor(9*(1-Math.pow(1-k,1.7)))%3,col=cols[ci],R=122*(r.out?1+Math.min(.12,u*.5):.6+.4*Math.min(1,k*3)),fade=r.out?Math.max(.25,1-u*.6):Math.min(1,k*4),spin=t*.5+e*2.6;
    g.globalCompositeOperation='lighter';gfBlob(g,glows[ci],cx,cy,120+90*e,.3+.4*e);
    if(r.out&&q)gfRays(g,cx,cy,u,fin,rad?300:190,(rad?.5:.28)*Math.min(1,u*4),rad?14:9);
    g.strokeStyle=col;gfHoop(g,cx,cy,R,2.4,fade);gfHoop(g,cx,cy,R-24,1.4,fade*.9);
    // two triangles turning against each other, and the runes between the rings
    g.lineWidth=1.6;for(const d of [1,-1]){g.globalAlpha=fade*.6;g.beginPath();for(let i=0;i<3;i++){const a=d*spin*.8+i*2.094+(d>0?0:1.047);i?g.lineTo(cx+Math.cos(a)*(R-24),cy+Math.sin(a)*(R-24)):g.moveTo(cx+Math.cos(a)*(R-24),cy+Math.sin(a)*(R-24));}g.closePath();g.stroke();}
    g.lineWidth=2;g.lineCap='round';for(let i=0;i<12;i++){const a=i*.5236-spin*.6,lit=r.out||k*12>i;g.save();g.translate(cx+Math.cos(a)*(R-12),cy+Math.sin(a)*(R-12));g.rotate(a+1.571);g.globalAlpha=fade*(lit?1:.22);g.beginPath();for(const [x0,y0,x1,y1] of GF_RUNE[i%6]){g.moveTo(x0,y0);g.lineTo(x1,y1);}g.stroke();g.restore();}
    if(!r.out){g.fillStyle=col;for(const m of motes){const p=(k*1.6+m.o)%1,d=(190+m.v*80)*(1-p);gfStar(g,cx+Math.cos(m.a+p*1.6)*d,cy+Math.sin(m.a+p*1.6)*d,3+m.s*5,p);}
      // threads of light from the lit runes into the piece
      g.strokeStyle=col;g.lineWidth=1.5;for(let i=0;i<12;i++)if(k*12>i){const a=i*.5236-spin*.6;g.globalAlpha=.35*e+.12;g.beginPath();g.moveTo(cx+Math.cos(a)*(R-24),cy+Math.sin(a)*(R-24));g.quadraticCurveTo(cx+Math.cos(a+.7)*50,cy+Math.sin(a+.7)*50,cx,cy);g.stroke();}
      gfBlob(g,white,cx,cy,30+80*e,e*.7);
    }else{for(const d of rad?[0,.12,.26]:q?[0,.12]:[0]){const p=(u-d)/.6;if(p>0&&p<1)gfHoop(g,cx,cy,34+p*(rad?250:170),8*(1-p)+1,1-p);}
      const life=rad?1.5:1;for(const b of bits){const p=u/life-b.o*.12;if(p<=0||p>=1)continue;const d=(80+b.v*(rad?250:150))*(1-(1-p)*(1-p));g.fillStyle=b.s<.4?'#ffffff':fin;gfStar(g,cx+Math.cos(b.a)*d,cy+Math.sin(b.a)*d-(rad?-70:30)*p*p,(4+b.s*7)*(1-p*.6),1-p);}
      if(rad){g.fillStyle='#ffe9a8';for(const m of motes){const p=(u*.42+m.o)%1;gfStar(g,cx+(m.v-.5)*300,cy-190+p*360,3+m.s*5,Math.sin(p*3.14)*.8*Math.min(1,u*3));}}}
    g.globalCompositeOperation='source-over';g.globalAlpha=1;const pop=still||!r.out?1:u<.14?1+u/.14*.35:u<.3?1.35-(u-.14)/.16*.2:1.15,h=50*pop*Math.min(1,.4+k*4),y=cy+(still?0:Math.sin(t*2.6)*4);g.drawImage(pic,cx-h,y-h,h*2,h*2);
    g.globalCompositeOperation='lighter';if(!r.out)gfBlob(g,white,cx,y,52,Math.max(0,k-.55)*1.7);else if(u<.3&&!still)gfBlob(g,white,cx,y,110+u*(rad?700:420),(1-u/.3)*(q?1:.6));
  },r=>{if(!r.out)out(r);else gfEnd();});
  if(!still)gfSndWake(len-.1);r.tm=setTimeout(()=>{if(GFX.run===r)out(r);},len*1000+400);return r;}
{const _aw=PANEL_ACTS.awaken;PANEL_ACTS.awaken=function(){if(window.GEARFX_OFF)return _aw.apply(this,arguments);const was=AWK.pending,logs=[],_l=addLog,_s=sfx;let r;addLog=(...a)=>{logs.push(a);};sfx=()=>{};
  try{r=_aw.apply(this,arguments);}finally{addLog=_l;sfx=_s;}
  const pd=AWK.pending;let ok=false;if(pd&&pd!==was){const f=awList().find(x=>x.e.uid===pd.uid);if(f)try{gfAwaken(f.e.id,itemName(f.e),pd.roll,pd.pity,logs);ok=true;}catch(e){gfEnd();}}
  if(!ok)for(const a of logs)addLog(...a);return r;};}
