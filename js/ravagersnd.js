"use strict";
/* ================= the Ravager's skill sounds, remade (v2.3.494, owner request: "improve the skill sound of ravager too") =================
   Rending Blow, Frenzy and Rampage get new sounds built the same way as the Warden's (wardensnd2.js), through the
   same mixing chain, but rougher and angrier to suit a berserker: ragged tearing rips that flutter instead of a
   plain hiss, a growling snarl (a buzzing voice through two mouth-shaped filters), heartbeats that speed up, and
   heavy hits with a wet crunch. The old sounds of these three skills (in ravagerfx.js and ravager2.js) are kept
   quiet while the skill fires, so the old and new never stack. Still only tones and noise, composed for Sigilheart,
   and they follow the Sound effects switch and volume like every other sound. */
// a ragged tear: noise sliding down in pitch whose loudness flutters in little random steps (cloth or flesh ripping)
function rs2Tear(t,dur,f0,f1,vol,p0,p1){const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=1.6;
  f.frequency.setValueAtTime(f0*WS2K,t);f.frequency.exponentialRampToValueAtTime(f1*WS2K,t+dur);const g=c.createGain();g.gain.setValueAtTime(.0001,t);
  const n=Math.max(4,Math.round(dur/.012));for(let i=1;i<=n;i++){const k=i/n;g.gain.setValueAtTime(vol*(1-k*.75)*(.25+Math.random()*.75),t+dur*k*.97);}g.gain.exponentialRampToValueAtTime(.0001,t+dur+.01);
  s.connect(f);f.connect(g);ws2Pan(c,g,p0||0,p1,t,dur).connect(ws2Bus().inp);s.start(t,Math.random()*.4);s.stop(t+dur+.03);}
// a snarl: a buzzing low voice, wobbling in pitch and rattling at ~30 per second, through two mouth-shaped filters
function rs2Growl(t,dur,f0,f1,vol,o){o=o||{};const c=AU.ctx,src=c.createOscillator();src.type='sawtooth';src.frequency.setValueAtTime(f0*WS2K,t);src.frequency.linearRampToValueAtTime(f1*WS2K,t+dur*.7);
  const vib=c.createOscillator(),vg=c.createGain();vib.frequency.value=5.5;vg.gain.value=f0*.04;vib.connect(vg);vg.connect(src.frequency);
  const am=c.createGain();am.gain.value=.55;const rat=c.createOscillator(),rg=c.createGain();rat.type='square';rat.frequency.value=o.rat||29;rg.gain.value=.45;rat.connect(rg);rg.connect(am.gain);
  const out=c.createGain();out.gain.setValueAtTime(.0001,t);out.gain.linearRampToValueAtTime(vol,t+dur*(o.att||.3));out.gain.setValueAtTime(vol,t+dur*.65);out.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.connect(am);for(const [fr,q,k] of [[o.f1||560,4,1],[o.f2||1150,5,.6]]){const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.setValueAtTime(fr*.8,t);bp.frequency.linearRampToValueAtTime(fr,t+dur*.5);bp.Q.value=q;
    const kg=c.createGain();kg.gain.value=k*3;am.connect(bp);bp.connect(kg);kg.connect(out);}
  const lo=c.createBiquadFilter();lo.type='lowpass';lo.frequency.value=320;const lg=c.createGain();lg.gain.value=.5;am.connect(lo);lo.connect(lg);lg.connect(out);
  ws2Pan(c,out,o.pan||0,null,t,dur).connect(ws2Bus().inp);for(const x of [src,vib,rat]){x.start(t);x.stop(t+dur+.05);}
  ws2Noise(t,dur*.9,'bandpass',900,1500,vol*.35,{swell:.35,q:.9,pan:o.pan||0});}
// a wet crunch: a low thump plus a muffled squelch of noise and a short low-mid tear
function rs2Crunch(t,k,pan){ws2Thump(t,95,40,.22,.5*k);ws2Noise(t,.12,'lowpass',900,260,.38*k,{pan});rs2Tear(t+.01,.1,1400,500,.28*k,pan);}

const RS2_SND={
  // Rending Blow: a fast heavy swing, a chop that lands hard, then three ragged tears ripping across the foe one after
  // another (the three marks you see), with a wet crunch and a short snarl from the hero
  rendingblow:t=>{ws2Whoosh(t,.17,380,2600,.62,-.6,.45,1.3);const h=t+.15;ws2Impact(h,1.2,{f:125,f2:36,grit:5});rs2Crunch(h+.02,1,0);
    for(let i=0;i<3;i++)rs2Tear(h+.03+i*.08,.16,3000-i*300,650,.5,-.5+i*.5,.3+i*.2);
    rs2Growl(t-.02,.36,105,82,.12,{rat:31,f1:520,f2:1100});},
  // Frenzy: a hard breath in, a growl rising into a roar, the heartbeat pounding faster and faster, fire catching
  // round the hero and a final stamp when the rage takes hold
  frenzy:t=>{ws2Noise(t,.35,'bandpass',500,1300,.2,{swell:.8,q:.8});
    [.1,.38,.6,.76,.88,.98].forEach((d,i)=>{const k=.5+i*.07;ws2Thump(t+d,66,40,.15,k);ws2Thump(t+d+.085,58,36,.15,k*.7);});
    rs2Growl(t+.15,1.15,82,150,.2,{att:.65,rat:26,f1:620,f2:1250});rs2Growl(t+.15,1.15,61,112,.08,{att:.65,rat:33,f1:480,f2:980,pan:.2});
    ws2Noise(t+.2,1.05,'lowpass',260,1300,.3,{swell:.6});ws2Whoosh(t+.55,.6,300,1700,.32,-.4,.4,.8);
    const h=t+1.05;ws2Impact(h,1,{f:105,f2:32,grit:6});ws2Noise(h,.55,'lowpass',700,140,.3);},
  // Rampage: four savage slashes whipping round you in a blink (front-left, back-right...), each biting with a short
  // crunch, a battle roar under them, then the tears opening on every foe and a heavy shock at the end
  rampage:t=>{for(let i=0;i<4;i++){const d=t+i*.07,s=i%2?1:-1;ws2Whoosh(d,.13,520+i*140,3000+i*200,.55,-.85*s,.85*s,1.4);ws2Click(d+.09,.4);rs2Crunch(d+.1,.75,.6*s);}
    rs2Growl(t,.75,96,124,.15,{att:.25,rat:28,f1:600,f2:1200});
    for(let i=0;i<5;i++){const d=t+.18+Math.random()*.17;rs2Tear(d,.14+Math.random()*.06,2800+Math.random()*600,600,.32,Math.random()*1.4-.7);}
    const h=t+.34;ws2Impact(h,1.1,{f:115,f2:30,grit:6});ws2Noise(h,.5,'lowpass',600,120,.3);ws2Whoosh(h,.45,1500,350,.3,.5,-.5,.9);}};

// the old sounds of these skills are made by plain tone() and noise() calls inside the skill's look; keep those quiet
// while the skill fires, then play the new one instead
const RS2_FN={rendingblow:'rvRendingBlow',frenzy:'rvFrenzy',rampage:'rvRampage'},RS2_OLD={};
const rs2Play=id=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;WS2K=.96+Math.random()*.08;try{RS2_SND[id](AU.ctx.currentTime);}catch(e){}finally{WS2K=1;}};
for(const id in RS2_FN){const nm=RS2_FN[id],old=window[nm];if(typeof old!=='function')continue;RS2_OLD[id]=old;
  window[nm]=function(){const T=tone,N=noise;let r;tone=()=>{};noise=()=>{};try{r=old.apply(this,arguments);}finally{tone=T;noise=N;}if(r)rs2Play(id);return r;};}
