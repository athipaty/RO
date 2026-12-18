"use strict";
/* ================= Opening a Gear Box or Sigil Box: a reveal popup with its own sound (v2.3.512, user request) =================
   A chest (drawn here: wooden with gold bands and a gear lock for the Gear Box, violet with a rune for the Sigil Box) shows
   big in the middle of the screen and rattles harder and harder, light leaking under its lid, then the lid swings open
   and light pours up out of it. The prize rises out of the chest with light rays turning behind it: its icon, its name (+N when it came refined), its kind and level.
   A rare prize (a rare piece of gear, a boss sigil) gets gold rays, a RARE ribbon, confetti and a bigger fanfare.
   A tap while it rattles skips straight to the prize; after that a tap closes it, and "Open another" opens the next box
   when there are more. The sound: wooden knocks and a rattle that build, a latch click, a rising whoosh, then a bright
   chord with sparkles (a fanfare for a rare prize; the Sigil Box sounds more mystic). Only tones and noise, composed for
   Sigilheart, following the Sound effects switch and volume. The box itself is opened by js/boxes.js as before. */
const BOXPOP={el:null,timer:0,stage:0};
const bpTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const BP_KIND={weapon:['Weapon','อาวุธ'],armor:['Armour','ชุดเกราะ'],head:['Headgear','หมวก'],shoes:['Shoes','รองเท้า'],accessory:['Accessory','เครื่องประดับ'],sigil:['Sigil','ซิจิล']};
function bpStyle(){if(document.getElementById('bpCss'))return;const s=document.createElement('style');s.id='bpCss';s.textContent=`
#boxPop{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 46%,rgba(var(--bpc),.28),rgba(8,6,14,.78) 62%);animation:bpIn .25s ease-out;touch-action:manipulation;-webkit-user-select:none;user-select:none}
#boxPop .bpWrap{position:relative;width:min(300px,82vw);display:flex;flex-direction:column;align-items:center;text-align:center;font-family:inherit}
#boxPop .bpStage{position:relative;width:260px;height:240px;display:flex;align-items:center;justify-content:center}
#boxPop .bpRays{position:absolute;inset:-60px;border-radius:50%;opacity:0;background:repeating-conic-gradient(from 0deg,rgba(var(--bpc),.55) 0deg 7deg,rgba(var(--bpc),0) 7deg 22deg);-webkit-mask:radial-gradient(circle,#000 18%,transparent 68%);mask:radial-gradient(circle,#000 18%,transparent 68%);animation:bpSpin 9s linear infinite}
#boxPop .bpCv{position:absolute;left:0;top:0;width:260px;height:240px}
#boxPop .bpGlow{position:absolute;top:10px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.9),rgba(var(--bpc),.55) 35%,rgba(var(--bpc),0) 70%);opacity:0}
#boxPop .bpChest,#boxPop .bpItem{position:absolute;width:112px;height:112px;image-rendering:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55))}
#boxPop .bpChest{animation:bpShake .9s ease-in both}
#boxPop .bpItem{opacity:0;transform:scale(.2)}
#boxPop .bpFlash{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none}
#boxPop .bpInfo{margin-top:8px;opacity:0;transform:translateY(10px);transition:opacity .35s,transform .35s}
#boxPop .bpName{font-size:20px;font-weight:800;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.6),0 0 14px rgba(var(--bpc),.8);line-height:1.2}
#boxPop .bpSub{margin-top:4px;font-size:13px;color:#d8d0e8}
#boxPop .bpSlots{display:flex;gap:6px;justify-content:center;align-items:center;margin-top:8px;min-height:18px}
#boxPop .bpSlots i{width:13px;height:13px;transform:rotate(45deg) scale(0);border-radius:3px;background:linear-gradient(135deg,#8a9ab8,#4a5470);border:1px solid rgba(255,255,255,.5)}
#boxPop .bpSlots i.x{background:linear-gradient(135deg,#fff2b8,#ffb43a);box-shadow:0 0 10px #ffc850}
#boxPop .bpSlots span{font-size:12px;color:#a89cc0}
#boxPop .bpSlots b{margin-left:4px;font-size:13px;color:#ffd76a;text-shadow:0 0 8px rgba(255,200,80,.9);opacity:0}
#boxPop.open .bpSlots i{animation:bpGem .35s cubic-bezier(.2,1.8,.4,1) forwards}
#boxPop.open .bpSlots b{animation:bpIn .3s ease-out forwards,bpPulse 1s ease-in-out 1s infinite}
@keyframes bpGem{to{transform:rotate(45deg) scale(1)}}
#boxPop .bpRare{display:none;margin:0 auto 6px;padding:3px 14px;border-radius:12px;font-size:12px;font-weight:900;letter-spacing:2px;color:#3a2400;background:linear-gradient(90deg,#ffd76a,#fff2b8,#ffb43a);box-shadow:0 0 14px rgba(255,200,80,.8)}
#boxPop.rare .bpRare{display:inline-block;animation:bpPulse 1s ease-in-out infinite}
#boxPop .bpBtns{display:flex;gap:10px;justify-content:center;margin-top:16px;opacity:0;transition:opacity .3s .15s}
#boxPop .bpBtns button{min-width:96px;padding:9px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.25);font:inherit;font-weight:700;font-size:14px;color:#fff;background:rgba(40,32,60,.9);cursor:pointer}
#boxPop .bpBtns button.bpAgain{background:linear-gradient(180deg,rgba(var(--bpc),.95),rgba(var(--bpc),.6));color:#1a1206}
#boxPop .bpHint{margin-top:10px;font-size:11px;color:#a89cc0;opacity:.8}
#boxPop.open .bpChest{animation:bpPop .35s ease-out forwards}
#boxPop.open .bpRays{animation:bpSpin 9s linear infinite,bpFade .5s ease-out forwards}
#boxPop.open .bpGlow{animation:bpGlow 1.1s ease-out forwards}
#boxPop.open .bpItem{animation:bpRise .6s cubic-bezier(.2,1.6,.4,1) .08s forwards,bpBob 2.4s ease-in-out .7s infinite}
#boxPop.open .bpFlash{animation:bpFlash .45s ease-out}
#boxPop.open .bpInfo{opacity:1;transform:none;transition-delay:.25s}
#boxPop.open .bpBtns{opacity:1}
#boxPop .bpConf{position:absolute;left:50%;top:40%;width:7px;height:12px;border-radius:2px;opacity:0;pointer-events:none}
#boxPop.open .bpConf{animation:bpConf 1.6s ease-out forwards}
@media (min-width:700px) and (min-height:560px){#boxPop .bpWrap{transform:scale(1.3)}}
body.bpOpen :is(#tutCard,#tpHand,#tpRing){visibility:hidden!important}
@keyframes bpIn{from{opacity:0}to{opacity:1}}
@keyframes bpSpin{to{transform:rotate(360deg)}}
@keyframes bpFade{to{opacity:1}}
@keyframes bpShake{0%{transform:rotate(0) scale(.7)}12%{transform:rotate(0) scale(1)}25%{transform:rotate(-4deg)}32%{transform:rotate(4deg)}45%{transform:rotate(-7deg) translateY(-3px)}52%{transform:rotate(7deg)}62%{transform:rotate(-10deg) translateY(-5px)}68%{transform:rotate(10deg)}76%{transform:rotate(-13deg) translateY(-8px)}82%{transform:rotate(13deg)}90%{transform:rotate(-9deg) scale(1.08)}100%{transform:rotate(0) scale(1.15)}}
@keyframes bpPop{0%{transform:scale(1.15);opacity:1}100%{transform:scale(1.9);opacity:0}}
@keyframes bpGlow{0%{opacity:1;transform:scale(.4)}40%{opacity:.95;transform:scale(1.3)}100%{opacity:.55;transform:scale(1)}}
@keyframes bpRise{0%{opacity:0;transform:translateY(30px) scale(.2)}100%{opacity:1;transform:translateY(0) scale(1)}}
@keyframes bpBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes bpFlash{0%{opacity:.75}100%{opacity:0}}
@keyframes bpPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes bpConf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot))}}
`;document.head.appendChild(s);}
// ---- the build-up: three bursts of rattling, each harder, with still pauses between, then the lid pops at BP_OPEN ----
const BP_OPEN=1.5,BP_BURSTS=[[0,.32,.45],[.5,.86,.72],[.98,1.36,1]];
function bpShakeAmp(t){for(const [a,b,k] of BP_BURSTS)if(t>=a&&t<b){const q=(t-a)/(b-a);return k*Math.min(1,q*5)*(q>.85?(1-q)/.15:1);}return 0;}
// ---- the sound: suspense, then surprise ----
function bpSound(kind,rare,extra,ns){try{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx||typeof ws2Thump!=='function')return;const t=AU.ctx.currentTime+.02;WS2K=1;
  // each burst of rattling: wooden knocks that come quicker and louder (the last one a roll), the contents shaking inside
  BP_BURSTS.forEach(([a,b,k],bi)=>{const n=[3,5,10][bi];for(let i=0;i<n;i++){const d=a+(b-a)*(bi<2?i/n:Math.pow(i/n,.8)),v=k*(.35+.4*i/n);
      ws2Thump(t+d,250+bi*30-i*6,110,.08,v*.5,'triangle');ws2Noise(t+d,.06,'bandpass',1700+bi*300,900,v*.32,{q:1.4,pan:i%2?.35:-.35});}
    ws2Noise(t+a,b-a,'bandpass',3000+bi*600,5200,.05+bi*.035,{q:2,swell:.9});});
  // a heartbeat in the pauses, and a riser that climbs under all of it and stops dead just before the lid pops
  for(const d of [.36,.88])ws2Thump(t+d,70,45,.16,.38);
  ws2Noise(t+.2,BP_OPEN-.32,'bandpass',400,4200,.12,{q:3,swell:.98});
  if(typeof tone==='function'){tone({type:'sawtooth',f:110,f2:440,dur:BP_OPEN-.25,vol:.035,lp:1600,t:t+.15});tone({type:'sine',f:220,f2:880,dur:BP_OPEN-.25,vol:.04,t:t+.15});}
  const o=t+BP_OPEN;// a breath of silence, then: the pop
  ws2Ring(o,2600,.12,.08,0);ws2Noise(o,.05,'highpass',3000,null,.45);ws2Thump(o,160,45,.4,.75);ws2Noise(o,.7,'highpass',5000,9000,.14,{swell:.05});
  ws2Whoosh(o,.5,300,5200,.36,-.5,.5,1.2);
  const ch=kind==='sigil'?[440,554,659,880]:[523,659,784,1047];
  if(typeof ws2Pad==='function')ws2Pad(o+.04,ch.slice(0,3),rare?2.4:1.6,rare?.055:.045,.015,kind==='sigil'?'sine':'triangle');
  ch.forEach((f,i)=>ws2Ring(o+.06+i*.06,f*2,1,.06,(i-1.5)*.3));
  if(typeof rg3Chimes==='function')rg3Chimes(o+.08,rare?16:9,rare?1.2:.7,.028,kind==='sigil'?1400:1800,kind==='sigil'?3000:4400);
  // the slot gems pop in one by one: a ting each, and a bright little jingle for every extra slot
  for(let i=0;i<(ns|0);i++){const x=i>=ns-(extra|0);ws2Ring(o+.45+i*.16,(x?1568:1046)*Math.pow(1.122,i),x?.7:.35,x?.08:.045,(i-ns/2)*.2);}
  if(extra){const j=o+.5+ns*.16;[1319,1661,1976,2637].slice(0,2+extra).forEach((f,i)=>ws2Ring(j+i*.07,f,.9,.07,(i-1)*.3));if(typeof rg3Chimes==='function')rg3Chimes(j,6*extra,.5,.03,2400,5000);}
  if(rare){const r=o+.4;[784,988,1175,1568,1976].forEach((f,i)=>ws2Ring(r+i*.09,f,1.2,.07,(i-2)*.25));ws2Thump(r,90,40,.6,.6);
    if(typeof ws2Pad==='function')ws2Pad(r+.4,[392,494,587,784],1.8,.045,.05,'sawtooth');}
}catch(e){}}
// ---- the chest, drawn: it rattles with light leaking under the lid, the lid swings open, light pours out and the prize rises ----
function bpAnim(cv,kind,rare,src){if(!cv||!cv.getContext)return;const g=cv.getContext('2d'),img=new Image();if(src)img.src=src;const t0=performance.now(),el=BOXPOP.el;
  const C=kind==='sigil'?{wood:'#4a2c78',wood2:'#33205a',dark:'#1c1030',band:'#d8ccff',band2:'#8a7ac8',glow:rare?'#ffd76a':'#c8a8ff'}:{wood:'#9a6434',wood2:'#74461f',dark:'#2a170a',band:'#f0c058',band2:'#a8782a',glow:rare?'#ffd76a':'#ffe6a0'};
  const sp=[];for(let i=0;i<(rare?40:24);i++)sp.push({a:Math.random()*6.283,v:60+Math.random()*120,s:1+Math.random()*2.2,d:Math.random()*.3});
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
  const frame=()=>{if(BOXPOP.el!==el)return;const now=performance.now(),t=(now-t0)/1000,op=BOXPOP.openAt?(now-BOXPOP.openAt)/1000:-1;
    g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,260,240);const cx=130,base=200,W=120,BH=58,top=base-BH;
    // the shake before it opens: harder and harder, the lid lifting a little with light leaking out
    const sh=op<0?bpShakeAmp(t):0,wob=op<0?Math.sin(t*40)*sh*.13:0,hop=op<0?Math.max(0,Math.sin(t*20))*sh*7:0;
    let lid=op<0?Math.max(0,Math.sin(t*20))*sh*.2:0;if(op>=0){const k=Math.min(1,op/.28);lid=k<1?k*k*(3-2*k)*2.05:2.05+Math.sin(Math.min(1,(op-.28)/.4)*Math.PI)*.12*(1-Math.min(1,(op-.28)/.4));}
    // the light column and glow once open
    if(op>=0){const k=Math.min(1,op/.3),fade=1-Math.min(.45,op/4);const lg=g.createLinearGradient(0,top-170,0,top);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(1,C.glow);
      g.save();g.globalAlpha=.75*k*fade;g.fillStyle=lg;g.beginPath();g.moveTo(cx-W*.42,top);g.lineTo(cx-W*.7,top-170);g.lineTo(cx+W*.7,top-170);g.lineTo(cx+W*.42,top);g.closePath();g.fill();g.restore();}
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(cx,base+6,W*.62,10,0,0,7);g.fill();
    const sq=op<0&&t>BP_OPEN-.16?Math.sin((t-(BP_OPEN-.16))/.16*Math.PI)*.08:0;g.save();g.translate(cx,base);g.rotate(wob);g.scale(1+sq,1-sq);g.translate(-cx,-base-hop);
    // the lid fallen open behind: its inside, standing up above the back edge
    const cL=Math.cos(Math.min(Math.PI*.98,lid*Math.PI/2)),LH=30;
    if(cL<0){g.save();g.translate(cx,top-2);g.scale(1,-cL);const li=g.createLinearGradient(0,-LH,0,0);li.addColorStop(0,C.wood2);li.addColorStop(1,C.dark);g.fillStyle=li;
      g.beginPath();g.moveTo(-W/2,0);g.lineTo(-W/2,-LH*.45);g.quadraticCurveTo(0,-LH*1.45,W/2,-LH*.45);g.lineTo(W/2,0);g.closePath();g.fill();g.restore();
      g.save();g.translate(cx,top-2);g.strokeStyle=C.band;g.lineWidth=3;g.beginPath();g.moveTo(-W/2,0);g.lineTo(-W/2,-LH*.45*-cL);g.quadraticCurveTo(0,-LH*1.45*-cL,W/2,-LH*.45*-cL);g.lineTo(W/2,0);g.stroke();g.restore();}
    // the open mouth: the dark inside, lit from within
    if(lid>.05){g.fillStyle=C.dark;g.beginPath();g.ellipse(cx,top,W/2-3,9,0,Math.PI,0);g.lineTo(cx+W/2-3,top);g.fill();const ig=g.createRadialGradient(cx,top,2,cx,top,W/2);ig.addColorStop(0,C.glow);ig.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=Math.min(1,lid);g.fillStyle=ig;g.beginPath();g.ellipse(cx,top,W/2-3,9,0,Math.PI,0);g.fill();g.globalAlpha=1;}
    // the body: planks, two metal bands, studs and the lock
    const bg=g.createLinearGradient(0,top,0,base);bg.addColorStop(0,C.wood);bg.addColorStop(1,C.wood2);g.fillStyle=bg;rr(cx-W/2,top,W,BH,6);g.fill();
    g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;for(let i=1;i<3;i++){g.beginPath();g.moveTo(cx-W/2+3,top+BH*i/3);g.lineTo(cx+W/2-3,top+BH*i/3);g.stroke();}
    for(const bx of [-W*.32,W*.32]){g.fillStyle=C.band;g.fillRect(cx+bx-6,top,12,BH);g.fillStyle=C.band2;g.fillRect(cx+bx+3,top,3,BH);g.fillStyle=C.band2;for(const yy of [top+8,top+BH-8]){g.beginPath();g.arc(cx+bx,yy,2,0,7);g.fill();}}
    g.fillStyle=C.band;rr(cx-W/2,base-7,W,7,3);g.fill();
    // the lock plate: a gear for the Gear Box, a rune for the Sigil Box
    g.fillStyle=C.band;rr(cx-13,top-4,26,28,5);g.fill();g.fillStyle=C.band2;
    if(kind==='sigil'){g.save();g.translate(cx,top+10);g.strokeStyle=lid>.05?C.glow:'#6a4ab0';g.lineWidth=2;g.beginPath();g.moveTo(0,-7);g.lineTo(5,0);g.lineTo(0,7);g.lineTo(-5,0);g.closePath();g.moveTo(0,-7);g.lineTo(0,7);g.stroke();g.restore();}
    else{g.save();g.translate(cx,top+10);for(let i=0;i<8;i++){g.rotate(.785);g.fillRect(-1.6,-8,3.2,4);}g.beginPath();g.arc(0,0,5.5,0,7);g.fill();g.fillStyle=C.band;g.beginPath();g.arc(0,0,2.2,0,7);g.fill();g.restore();}
    // the lid: it turns about its back edge, so it squashes to a sliver, then shows its inside as it falls open behind
    const hy=top-2,c=cL;g.save();g.translate(cx,hy);g.scale(1,Math.max(0,c));
    if(c>0){const lgd=g.createLinearGradient(0,-LH,0,0);lgd.addColorStop(0,C.wood);lgd.addColorStop(1,C.wood2);g.fillStyle=lgd;g.beginPath();g.moveTo(-W/2,0);g.lineTo(-W/2,-LH*.45);g.quadraticCurveTo(0,-LH*1.45,W/2,-LH*.45);g.lineTo(W/2,0);g.closePath();g.fill();
      for(const bx of [-W*.32,W*.32]){g.fillStyle=C.band;g.fillRect(bx-6,-LH*(bx<0?1.02:1.02),12,LH*1.02);}g.fillStyle=C.band;g.fillRect(-W/2,-3,W,4);
      if(lid>0&&lid<1){g.globalAlpha=Math.min(1,lid*4);g.fillStyle=C.glow;g.fillRect(-W/2+6,-1,W-12,3);g.globalAlpha=1;}}
    g.restore();g.restore();
    // light leaking from under the lid while it rattles
    if(op<0&&sh>.2){g.save();g.globalAlpha=.6*sh*Math.max(0,Math.sin(t*19));g.fillStyle=C.glow;for(let i=0;i<5;i++){const x=cx-W/2+10+i*(W-20)/4;g.beginPath();g.moveTo(x-3,top-2-hop);g.lineTo(x,top-14-hop-sh*8);g.lineTo(x+3,top-2-hop);g.fill();}g.restore();}
    // the prize rises out of the chest and floats above it
    if(op>=0){const k=Math.min(1,Math.max(0,(op-.08)/.55)),e=1-Math.pow(1-k,3),y=top-8-e*92+Math.sin(op*2.6)*(k>=1?4:0),s=.25+.75*e+(k<1?Math.sin(k*Math.PI)*.15:0);
      if(img.complete&&img.naturalWidth){const S=78*s;g.save();g.shadowColor=C.glow;g.shadowBlur=18;g.drawImage(img,cx-S/2,y-S/2,S,S);g.restore();}
      // sparkles burst out
      for(const p of sp){const q=(op-p.d)/1.1;if(q<=0||q>=1)continue;const x=cx+Math.cos(p.a)*p.v*q,yy=top-30+Math.sin(p.a)*p.v*q*.8+40*q*q;g.globalAlpha=1-q;g.fillStyle=C.glow;g.beginPath();g.moveTo(x,yy-p.s*2.4);g.lineTo(x+p.s*.7,yy);g.lineTo(x,yy+p.s*2.4);g.lineTo(x-p.s*.7,yy);g.closePath();g.fill();}g.globalAlpha=1;}
    requestAnimationFrame(frame);};
  requestAnimationFrame(frame);}
// ---- the popup ----
function boxPopClose(){clearTimeout(BOXPOP.timer);document.body.classList.remove('bpOpen');const el=BOXPOP.el;BOXPOP.el=null;BOXPOP.stage=0;if(el)el.remove();}
function boxPopReveal(){const el=BOXPOP.el;if(!el||BOXPOP.stage!==1)return;BOXPOP.stage=2;BOXPOP.openAt=performance.now();clearTimeout(BOXPOP.timer);el.classList.add('open');}
function boxPop(boxId,got){try{if(typeof document==='undefined'||!got||!ITEMS[got.id])return false;bpStyle();boxPopClose();
  const box=ITEMS[boxId]||{},g=ITEMS[got.id],th=bpTh(),kind=box.box==='sigil'?'sigil':'gear',rare=!!got.rare;
  const col=rare?'255,196,70':kind==='sigil'?'180,140,255':'232,176,74';
  const k=BP_KIND[kind==='sigil'?'sigil':g.type]||['Item','ไอเทม'],left=typeof invFind==='function'&&invFind(boxId)?(P.inv.filter(o=>o.id===boxId).reduce((n,o)=>n+(o.n||o.qty||1),0)):0;
  const icon=id=>{try{return typeof itemIconURL==='function'?itemIconURL(id):'';}catch(e){return '';}};
  const el=document.createElement('div');el.id='boxPop';if(rare)el.classList.add('rare');el.style.setProperty('--bpc',col);
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let conf='';if(rare)for(let i=0;i<26;i++){const an=Math.random()*6.283,d=110+Math.random()*120;conf+=`<i class="bpConf" style="--dx:${Math.round(Math.cos(an)*d)}px;--dy:${Math.round(Math.sin(an)*d+60)}px;--rot:${Math.round(Math.random()*720-360)}deg;background:${['#ffd76a','#ff7a9a','#8ad8ff','#b8ff7a','#fff'][i%5]};animation-delay:${(Math.random()*.15).toFixed(2)}s"></i>`;}
  const sub=`${th?k[1]:k[0]}${g.lv?` · Lv ${g.lv}`:''}`,ns=got.slots|0,extra=got.slots!=null?Math.max(0,ns-(got.base|0)):0;
  // the sigil slots as gems: the usual ones plain, the extra ones gold and glowing, with "+N slots!"
  const slotRow=got.slots==null?'':`<div class="bpSlots">${ns?Array.from({length:ns},(_,i)=>`<i class="${i>=ns-extra?'x':''}" style="animation-delay:${(.45+i*.16).toFixed(2)}s"></i>`).join(''):`<span>${th?'ไม่มีช่องซิจิล':'No sigil slots'}</span>`}${extra?`<b style="animation-delay:${(.5+ns*.16).toFixed(2)}s">${th?`+${extra} ช่อง!`:`+${extra} slot${extra>1?'s':''}!`}</b>`:''}</div>`;
  el.innerHTML=`<div class="bpFlash"></div><div class="bpWrap"><div class="bpStage"><div class="bpRays"></div><div class="bpGlow"></div>${conf}
    <canvas class="bpCv" width="520" height="480"></canvas></div>
    <div class="bpInfo"><div class="bpRare">${th?'หายาก!':'RARE!'}</div><div class="bpName">${esc((got.r?`+${got.r} `:'')+g.name)}</div><div class="bpSub">${esc(sub)}</div>${slotRow}</div>
    <div class="bpBtns"><button class="bpOk">${th?'ตกลง':'OK'}</button>${left?`<button class="bpAgain">${th?`เปิดอีก (${left})`:`Open another (${left})`}</button>`:''}</div>
    <div class="bpHint">${th?'แตะเพื่อเปิด':'Tap to open'}</div></div>`;
  document.body.appendChild(el);document.body.classList.add('bpOpen');BOXPOP.el=el;BOXPOP.stage=1;BOXPOP.openAt=0;bpAnim(el.querySelector('.bpCv'),kind,rare,icon(got.id));
  const hint=el.querySelector('.bpHint');
  el.addEventListener('pointerdown',e=>{e.stopPropagation();if(BOXPOP.stage===1){boxPopReveal();return;}
    const b=e.target.closest&&e.target.closest('button');if(b&&b.classList.contains('bpAgain')){boxPopClose();setTimeout(()=>{try{useItem(boxId);}catch(er){}},30);return;}
    boxPopClose();});
  el.addEventListener('click',e=>e.stopPropagation());
  BOXPOP.timer=setTimeout(()=>{boxPopReveal();if(hint)hint.textContent=th?'แตะที่ใดก็ได้เพื่อปิด':'Tap anywhere to close';},BP_OPEN*1000);
  bpSound(kind,rare,extra,ns);return true;}catch(e){return false;}}
addEventListener('keydown',e=>{if(!BOXPOP.el)return;if(e.key==='Escape'||e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(BOXPOP.stage===1)boxPopReveal();else boxPopClose();}},true);
