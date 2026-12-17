"use strict";
/* ================= the Runeguard's skill sounds, remade (v2.3.495, owner request: "improve the skill sound of runeguard too") =================
   Rune Cleave, Hammerquake, Rune Ward and Stormbrand get new sounds built the same way as the Warden's and the
   Ravager's (wardensnd2.js, ravagersnd.js), through the same mixing chain. The Runeguard fights with carved runes,
   so the weapon foley is mixed with rune sounds: a rune lighting up is a rising glassy shimmer, a rune breaking is a
   scatter of bright stone chimes, the ward is stones locking into place round you with a warm hum, and the storm
   brand is a real electric crackle. The old sounds of these skills (in runeguardfx.js and forge2.js) are kept quiet
   while the skill fires, so the old and new never stack. Still only tones and noise, composed for Sigilheart, and they
   follow the Sound effects switch and volume like every other sound. */
// a rune lighting up: a glassy tone that slides up with a fast shimmer on it, and its octave above, softly
function rg3Ignite(t,f0,f1,dur,vol,pan){const c=AU.ctx;for(const [m,k] of [[1,1],[2.01,.4]]){const o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(f0*m*WS2K,t);o.frequency.exponentialRampToValueAtTime(f1*m*WS2K,t+dur*.8);
  const tr=c.createOscillator(),tg=c.createGain();tr.frequency.value=17;tg.gain.value=vol*k*.35;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol*k,t+dur*.7);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  tr.connect(tg);tg.connect(g.gain);o.connect(g);ws2Pan(c,g,pan||0,null,t,dur).connect(ws2Bus().inp);for(const x of [o,tr]){x.start(t);x.stop(t+dur+.03);}}}
// stone chimes: a scatter of small bright pings, like chips of a rune stone falling
function rg3Chimes(t,n,spread,vol,lo,hi){for(let i=0;i<n;i++){const d=t+Math.random()*spread;ws2Ring(d,(lo||1800)+Math.random()*((hi||3600)-(lo||1800)),.18+Math.random()*.2,vol,Math.random()*1.6-.8);}}
// an electric crackle: a run of very short bright snaps at random moments, plus a buzz that zaps downward
function rg3Zap(t,dur,vol,pan){const c=AU.ctx;let d=0;while(d<dur){ws2Noise(t+d,.008+Math.random()*.012,'highpass',3000+Math.random()*3000,null,vol*(.4+Math.random()*.6),{pan:(pan||0)+Math.random()*.6-.3});d+=.008+Math.random()*.03;}
  const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(1900*WS2K,t);o.frequency.exponentialRampToValueAtTime(140*WS2K,t+dur*.8);const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;
  const am=c.createGain();am.gain.value=.5;const sq=c.createOscillator(),sg=c.createGain();sq.type='square';sq.frequency.value=63;sg.gain.value=.5;sq.connect(sg);sg.connect(am.gain);
  const g=c.createGain();g.gain.setValueAtTime(vol*.3,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(lp);lp.connect(am);am.connect(g);ws2Pan(c,g,pan||0,null,t,dur).connect(ws2Bus().inp);for(const x of [o,sq]){x.start(t);x.stop(t+dur+.03);}}
// a deep rumble of the ground: low noise that swells and dies slowly, with a few stones knocking about in it
function rg3Rumble(t,dur,vol){ws2Noise(t,dur,'lowpass',260,70,vol,{swell:.08});ws2Thump(t,48,24,dur*.8,vol*.9);
  for(let i=0;i<7;i++){const d=t+.05+Math.random()*dur*.55;ws2Thump(d,170+Math.random()*90,70,.07,.2,'triangle');ws2Noise(d,.05,'bandpass',700+Math.random()*600,null,.2,{q:2,pan:Math.random()*1.4-.7});}}

const RG3_SND={
  // Rune Cleave: the rune lights on the blade as you swing, the blow lands hard, and the rune bursts in fire and chips
  runecleave:t=>{rg3Ignite(t,420,1250,.24,.07);ws2Whoosh(t+.02,.2,420,2700,.55,-.55,.45,1.2);const h=t+.2;
    ws2Impact(h,1.1,{f:130,f2:34,grit:5,ring:880});ws2Noise(h+.01,.45,'bandpass',900,300,.32,{q:.7,pan:.15});ws2Whoosh(h+.02,.4,1700,320,.3,.1,.5,.8);rg3Chimes(h+.03,7,.22,.03);},
  // Hammerquake: a heavy wind-up, the hammer drops into the ground with a deep ringing boom, the slabs heave up and
  // the ground rumbles on with stones knocking about, under a low rune hum
  hammerquake:t=>{ws2Whoosh(t,.26,260,1600,.5,-.3,.3,1);ws2Noise(t,.24,'lowpass',200,520,.18,{swell:.9});const h=t+.23;
    ws2Impact(h,1.3,{f:100,f2:28,grit:7});ws2Thump(h,55,22,.9,.95);ws2Ring(h+.005,196,1.3,.07);ws2Ring(h+.005,523,.6,.035,.2);rg3Rumble(h+.03,1.05,.46);
    ws2Grit(h+.18,8,.45,.12,500,1700);ws2Pad(h+.1,[73,110],1.3,.05,.15,'sawtooth');},
  // Rune Ward: five rune stones lock into place round you one by one (circling from left to right), each with a
  // knock and a glassy ping that climbs, then the ward closes with a warm hum and a shimmer on top
  runeward:t=>{for(let i=0;i<5;i++){const d=t+i*.1,pan=Math.cos(i/5*6.283+3.14)*.75;ws2Thump(d,230,120,.06,.3,'triangle');ws2Click(d,.3);ws2Ring(d+.005,880*Math.pow(1.122,i),.4,.04,pan);rg3Ignite(d,600+i*60,900+i*90,.12,.03,pan);}
    const e=t+.52;ws2Thump(e,90,50,.3,.45);ws2Noise(e,.5,'bandpass',500,1200,.14,{swell:.4,q:.8});ws2Pad(e,[147,220,294],1.4,.045,.25);ws2Pad(e+.12,[587,880],1.1,.03,.3,'sine');
    for(const [d,f] of [[.68,1760],[.75,2349],[.82,2960]])ws2Ring(t+d,f,.6,.016,(d-.75)*6);},
  // Stormbrand: a quick strike, a thunderclap snap as the brand burns in, then electricity crackling and fizzing
  // on the foe, with the rune ringing under it
  stormbrand:t=>{ws2Whoosh(t,.13,600,3200,.5,-.5,.4,1.4);const h=t+.08;ws2Impact(h,.75,{f:150,f2:40,grit:3});ws2Noise(h,.04,'highpass',2500,null,.5);
    rg3Zap(h+.01,.42,.26,.1);ws2Noise(h+.02,.5,'highpass',5000,null,.08,{swell:.2});ws2Ring(h+.02,660,.55,.04);rg3Ignite(h+.04,900,1500,.3,.03,.2);}};

// the old sounds of these skills are made by plain tone() and noise() calls inside the skill's look; keep those quiet
// while the skill fires, then play the new one instead
const RG3_FN={runecleave:'rnRuneCleave',hammerquake:'rnHammerQuake',runeward:'rnRuneWard',stormbrand:'rnStormbrand'},RG3_OLD={};
const rg3Play=id=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;WS2K=.96+Math.random()*.08;try{RG3_SND[id](AU.ctx.currentTime);}catch(e){}finally{WS2K=1;}};
for(const id in RG3_FN){const nm=RG3_FN[id],old=window[nm];if(typeof old!=='function')continue;RG3_OLD[id]=old;
  window[nm]=function(){const T=tone,N=noise;let r;tone=()=>{};noise=()=>{};try{r=old.apply(this,arguments);}finally{tone=T;noise=N;}if(r)rg3Play(id);return r;};}
