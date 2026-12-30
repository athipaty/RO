"use strict";
/* ================= smooth fights (especially boss fights) =================
   1. Live quality: the game watches how long frames take. When they run slow (fights fill the screen with
      spells, numbers and monsters) it draws at a lower resolution step by step, within about half a second;
      when frames are quick again for a few seconds it steps back up. Steps: full, 80%, 62% (and half the
      weather and ambient specks), 50%. Desktop never goes below 0.75x. Performance mode in Settings still
      caps the top at 1x. This reacts much sooner than the automatic Performance mode in smooth.js, and recovers.
   2. Boss fights: the little hit-freeze on crits and kills is skipped while a boss is fighting you (only the
      boss's own death freezes), and the shake is gentler (render.js).
   3. Limits: at most one hit-freeze every half second, and damage numbers / effects are capped so a big fight
      cannot pile up hundreds of them (oldest go first).
   Read BS.level (0-3) and BS.bossOn; window.__bsForce = level pins a level for tests. */
const BS={nq:0,seenRuns:-1,level:0,deltas:[],lastTs:0,lastChange:0,goodSince:0,bossOn:false,lastStop:0,refresh:16.7,recent:[],upWait:3000,lastUp:0};
const BS_STEPS=[1,.8,.62,.5];
const bsMaxDPR=full=>Math.min(full?2:(window.PWR_DPR||2),window.devicePixelRatio||1); // (v2.3.124) phones draw the world at 1.5x; pictures of names and signs stay full
// (v1.49.2) a pixel budget: a big desktop window on a scaled or 4K screen asked for up to 8 million pixels a frame
// (3840x2160), which is what made desktop feel less smooth than phones. The full-quality step now draws at most
// about 4.2 million (a 1920x1080 window at 1.4x); phones are far below it and keep their full sharpness.
const BS_PIX_MAX=4.2e6;
function bsBase(full){const raw=SETS&&SETS.lite?1:bsMaxDPR(full),w=Math.max(1,cv.clientWidth||innerWidth),h=Math.max(1,cv.clientHeight||innerHeight);
  return Math.max(1,Math.min(raw,Math.sqrt(BS_PIX_MAX/(w*h))));}
function bsDPR(level){const base=bsBase();return Math.max(Math.min(.75,base),+(base*BS_STEPS[level]).toFixed(2));}
// size the canvas for the current level (the drawing code reads DPR every frame)
function bsApply(){const z=typeof viewZoom==='function'?viewZoom():1,base=bsDPR(BS.level),want=base*z; // (v2.3.147) desktop zoom: see render.js resize
  if(Math.abs(DPR-want)>.01||cv.width!==Math.round(cv.clientWidth*base)){DPR=want;VW=cv.clientWidth/z;VH=cv.clientHeight/z;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);}
  // fewer weather and ambient specks from step 2 (sky.js and render.js read window.LITE every frame)
  const lite=!!(SETS&&SETS.lite)||BS.level>=2;if(window.LITE!==lite)window.LITE=lite;}
function bsSet(level){level=Math.max(0,Math.min(3,level));if(level===BS.level)return;BS.level=level;BS.lastChange=performance.now();BS.deltas=[];beforeDraw(bsApply);
} // (v1.60.6) names, signs, buildings and land keep their pictures (made at full quality: picDPR in render.js)
// (v2.3.811, owner's picture: the whole town was blurry) how the last frames went, and what to do about it.
//   With the 60-a-second cap a 90 Hz screen shows frames of 11 and 22 ms in turn: a perfect 60, but the middle one of them is
//   22 ms, so the game took it for a slow phone, went down to the blurriest step and could never come back up. With the cap
//   the average counts instead (the three longest left out: one hiccup says nothing).
function bsPace(deltas,pw){const q=[...deltas].sort((a,b)=>a-b);if(!pw)return q[q.length>>1];const n=Math.max(1,q.length-3);let t=0;for(let i=0;i<n;i++)t+=q[i];return t/n;}
//   The last step (half the sharpness) is only for a phone that is really slow (under about 32 a second), and only while it
//   helps: when the frames are not at least a tenth quicker for it, the game goes back to the sharper step for two minutes.
const BS3={from:0,at:0,no:0};
const bsMayBlur=(ts,pace,R)=>pace>R*1.9&&ts>=BS3.no;
function bsTick(ts){
  // (v2.3.124) with the phone frame cap (battery.js) only the refreshes the game really drew count, and the slow 30 a
  // second while idle is not a slow phone: those gaps are not measured
  const pw=typeof pwrOn==='function'&&pwrOn();if(pw){if(PWR.runs===BS.seenRuns){requestAnimationFrame(bsTick);return;}BS.seenRuns=PWR.runs;}
  // (v2.3.147) only the 30-a-second idle (phones, laptops on battery) is skipped; a plugged-in computer idles at 60
  const slowIdle=pw&&PWR.idle&&(typeof pwrIdleOk!=='function'||pwrIdleOk());
  const gap=BS.lastTs?ts-BS.lastTs:16;BS.lastTs=ts;if(slowIdle)BS.deltas=[];
  if(running&&!document.hidden&&gap<250&&!slowIdle){BS.deltas.push(gap);if(BS.deltas.length>30)BS.deltas.shift();
    // the screen's own frame interval (16.7 ms at 60 Hz, 8.3 ms at 120 Hz): the quickest recent frames
    if(gap>5){BS.recent.push(gap);if(BS.recent.length>180)BS.recent.shift();if(!(++BS.nq%30)||BS.recent.length<30){const q=[...BS.recent].sort((a,b)=>a-b);BS.refresh=q[Math.floor(q.length*.1)]||16.7;}}}
  if(typeof window.__bsForce==='number'){if(BS.level!==window.__bsForce)bsSet(window.__bsForce);}
  else if(running&&BS.deltas.length>=20){
    const med=bsPace(BS.deltas,pw),since=ts-BS.lastChange;
    const R=pw?Math.max(BS.refresh,16.7):BS.refresh; // (v2.3.147) with the 60-a-second cap (js/battery.js) the goal is 60, not the screen's 144
    // missing frames (median a third longer than the screen's frame) for half a second: one step down, at most every 0.6 s.
    // If that happens soon after stepping up, wait longer before the next try (3 s, 6 s, 12 s ... up to 30 s).
    // (v1.49.2) or many scattered missed frames: a quarter of the last 30 took over 1.6 screen frames. A steady 60 with
    // a dropped frame every few beats feels like stutter (common on desktop) but never moved the median.
    const miss=BS.deltas.reduce((n,d)=>n+(d>R*1.6?1:0),0);
    if((med>R*1.35||miss>=8)&&since>600&&BS.level<3&&(BS.level<2||bsMayBlur(ts,med,R))){if(BS.level===2){BS3.from=med;BS3.at=ts;}if(BS.lastUp&&ts-BS.lastUp<2500)BS.upWait=Math.min(30000,BS.upWait*2);bsSet(BS.level+1);BS.goodSince=0;}
    // the blurriest step did not make it quicker: what holds this phone up is not the number of pixels
    else if(BS.level===3&&BS3.at&&since>1500&&BS.deltas.length>=30){if(med>BS3.from*.9){BS3.no=ts+120000;bsSet(2);BS.goodSince=0;}BS3.at=0;}
    // hitting every frame again: after upWait, one step up
    else if((med<R*1.12&&miss<=2&&BS.level>0)||(BS.level===3&&med<R*1.35)){if(!BS.goodSince)BS.goodSince=ts;else if(ts-BS.goodSince>BS.upWait&&since>BS.upWait){bsSet(BS.level-1);BS.lastUp=ts;BS.goodSince=0;}}
    else BS.goodSince=0;
    // a long calm spell: forget the backoff
    if(BS.level===0&&BS.lastUp&&ts-BS.lastUp>60000){BS.upWait=3000;BS.lastUp=0;}}
  // is a boss fighting us right now?
  if(running&&P&&!P.dead&&typeof mobs!=='undefined'){let on=false;for(const m of mobs)if(!m.dead&&m.d.boss&&(m.state==='chase'||P.target===m)&&Math.hypot(m.x-P.x,m.y-P.y)<800){on=true;break;}BS.bossOn=on;}
  else BS.bossOn=false;
  // caps: damage numbers and effects (oldest first)
  const tcap=BS.level>=2?18:30,fcap=BS.level>=2?90:150;
  if(typeof texts!=='undefined'&&texts.length>tcap)texts.splice(0,texts.length-tcap);
  if(typeof fx!=='undefined'&&fx.length>fcap)fx.splice(0,fx.length-fcap);
  requestAnimationFrame(bsTick);}
requestAnimationFrame(bsTick);
// the browser resizing the window resets the canvas: put the current level back afterwards
addEventListener('resize',()=>setTimeout(bsApply,0));
// Settings' Performance mode: keep our own decision on top of it
if(typeof applySets==='function'){const _applySetsBS=applySets;applySets=function(){const r=_applySetsBS.apply(this,arguments);bsApply();return r;};}

/* ---- hit-freeze: rationed, and skipped in boss fights except for the boss's own death ---- */
const _hitStopBS=hitStop;
hitStop=function(sec){const t=performance.now();
  if(BS.bossOn&&sec<.1)return;           // crits and small kills while a boss is on you: no freeze
  if(t-BS.lastStop<500&&sec<.1)return;    // at most one small freeze every half second
  BS.lastStop=t;return _hitStopBS.apply(this,arguments);};
// (v1.49.2) apply the pixel budget from the start, not only after the first change of level
try{bsApply();}catch(e){}setTimeout(()=>{try{bsApply();}catch(e){}},600);
