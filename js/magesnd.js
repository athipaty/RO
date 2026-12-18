"use strict";
/* ================= the mage (Arcanist family) skill sounds, remade (v2.3.502, owner request: "improve all mage skill sound") =================
   Every Arcanist, Stormcaller, Hexweaver, Chronomancer, Tempest Sage, Voidcaller and Timeweaver skill gets new sounds,
   built the same way as the Warden family's (wardensnd2.js) through the same mixing chain:
   - while a spell is being cast, a charge-up in its element (crackling fire, an icy shimmer, a buzz of lightning, dark
     whispers, the tick of time, the rumble of stone, a holy chime) instead of the one plain cast sound for everything;
   - when it is let go, its own release (a roaring fireball, a crystal shatter, thunder...);
   - and where a bolt lands later (Ember Bolt, Glacial Lance, Shadow Lance, Thunder Lance, Life Drain), its own impact.
   The old sounds of these skills are kept quiet while they fire (hits, crits and the like still sound), so old and new
   never stack. Still only tones and noise, composed for Sigilheart, following the Sound effects switch and volume. */
// ---------------- element building blocks ----------------
// fire: a roar of low noise that swells, with crackles popping in it
function mgFire(t,dur,vol,o){o=o||{};ws2Noise(t,dur,'lowpass',o.f0||300,o.f1||1400,vol,{swell:o.swell||.35,pan:o.pan||0});ws2Noise(t,dur*.9,'bandpass',900,600,vol*.45,{swell:.4,q:.7,pan:o.pan||0});mgCrackle(t+dur*.1,dur*.85,vol*.7,o.n||8);}
function mgCrackle(t,dur,vol,n){for(let i=0;i<n;i++){const d=t+Math.random()*dur;ws2Noise(d,.012+Math.random()*.02,'bandpass',1400+Math.random()*2600,null,vol*(.4+Math.random()*.6),{q:1.8,pan:Math.random()*1.2-.6});}}
// ice: a burst of hiss and many small glassy pings scattering
function mgIce(t,vol,n){ws2Noise(t,.25,'highpass',4200,null,vol*.45);ws2Noise(t,.1,'bandpass',2600,null,vol*.4,{q:2});rg3Chimes(t,n||10,.22,vol*.08,2600,6200);ws2Click(t,vol*.2);}
// thunder: a sharp crack, a zap, then the rumble rolling away
function mgThunder(t,k,pan){ws2Noise(t,.05,'highpass',1800,null,.7*k,{pan:pan||0});ws2Click(t,.6*k);rg3Zap(t,.12,.3*k,pan||0);ws2Thump(t,90,30,.5,.6*k);
  ws2Noise(t+.03,1.1*k+.3,'lowpass',700,80,.42*k,{swell:.06,pan:(pan||0)*.5});for(let i=0;i<3;i++)ws2Noise(t+.15+i*.18+Math.random()*.1,.25,'lowpass',400,120,.18*k,{pan:Math.random()-.5});}
// dark magic: a low hollow swell with a whisper fluttering over it
function mgDark(t,dur,vol,o){o=o||{};ws2Noise(t,dur,'lowpass',160,520,vol,{swell:o.swell||.6});ws2Pad(t,o.ch||[73,110],dur,vol*.16,dur*.4,'sawtooth');rs2Tear(t+dur*.15,dur*.7,3600,1800,vol*.35,-.5,.5);}
// time: a clock's tick (a click with a small bright ring)
function mgTick(t,vol,pan){ws2Click(t,vol*.3);ws2Ring(t,2400+Math.random()*200,.06,vol*.08,pan||0);}

// ---------------- the charge-up while casting ----------------
const MG_EL={emberbolt:'fire',cinderfall:'fire',meteor:'fire',emberwall:'fire',frostnova:'ice',glaciallance:'ice',arcstorm:'storm',chainlightning:'storm',thunderlance:'storm',tempest:'storm',
  shadowlance:'dark',hushfield:'dark',soulsiphon:'dark',frailty:'dark',lifedrain:'dark',voidrift:'dark',eventhorizon:'dark',haste:'time',stasis:'time',timestop:'time',stoneward:'earth',starfall:'holy'};
function mgCharge(el,t,dur){dur=Math.max(.3,Math.min(1.8,dur));
  if(el==='fire'){ws2Noise(t,dur,'lowpass',200,900,.22,{swell:.9});mgCrackle(t+.1,dur*.9,.14,Math.round(dur*10));}
  else if(el==='ice'){rg3Ignite(t,700,2100,dur,.035);ws2Noise(t,dur,'highpass',5000,null,.08,{swell:.9});rg3Chimes(t+dur*.3,4,dur*.6,.012,2500,4500);}
  else if(el==='storm'){rg3Ignite(t,200,900,dur,.03);for(let d=.05;d<dur;d+=.08+Math.random()*.12)ws2Noise(t+d,.012,'highpass',3500,null,.12*(.4+d/dur),{pan:Math.random()-.5});ws2Noise(t,dur,'bandpass',300,900,.1,{swell:.9,q:1});}
  else if(el==='dark'){ws2Noise(t,dur,'lowpass',120,400,.25,{swell:.9});rs2Tear(t+.05,dur*.9,3000,1600,.08,-.6,.6);ws2Pad(t,[55,58],dur,.03,dur*.6,'sawtooth');}
  else if(el==='time'){const n=Math.max(3,Math.round(dur/.16));for(let i=0;i<n;i++)mgTick(t+i*dur/n,.18,i%2?.3:-.3);rg3Ignite(t,400,800,dur,.02);}
  else if(el==='earth'){ws2Noise(t,dur,'lowpass',90,260,.3,{swell:.8});ws2Grit(t+.05,Math.round(dur*8),dur*.85,.08,300,900);}
  else if(el==='holy'){rg3Ignite(t,520,1560,dur,.035);ws2Pad(t,[523,659],dur,.02,dur*.7,'sine');}}

// ---------------- the releases (t: the moment the spell goes off) ----------------
const MG_SND={
  // Ember Bolt: a whoosh as the fireball leaves the hand, roaring and crackling (it bursts where it lands: see below)
  emberbolt:t=>{ws2Whoosh(t,.32,260,1500,.45,-.3,.4,1);mgFire(t,.38,.26,{n:6});ws2Thump(t,120,60,.12,.25);},
  // Frost Nova: the cold draws in with a rising shimmer, then bursts out in a ring of shattering ice
  frostnova:t=>{rg3Ignite(t,1400,2800,.5,.04);ws2Noise(t,.5,'highpass',3500,null,.12,{swell:.95});const b=t+.55;
    ws2Whoosh(b,.45,2400,500,.4,-.6,.6,.8);ws2Thump(b,110,45,.3,.5);mgIce(b+.02,.7,14);ws2Noise(b+.05,.6,'highpass',6000,null,.06,{swell:.1});ws2Pad(b+.05,[1047,1319],.9,.02,.05,'sine');},
  // Arc Storm: charge crackles, then the bolts strike one after another (crack, zap, a short rumble each), the last
  // a big one in the middle with a long roll of thunder
  arcstorm:t=>{rg3Zap(t,.18,.14);[.08,.2,.31,.43,.52,.63,.74].forEach((d,i)=>{const s=t+d+.12,p=[0,-.5,.45,.2,-.3,.6,-.1][i];ws2Noise(s,.04,'highpass',2000,null,.38,{pan:p});rg3Zap(s,.08,.18,p);ws2Thump(s,85,35,.25,.32);ws2Noise(s+.02,.3,'lowpass',600,120,.14,{pan:p});});
    mgThunder(t+1.06,1.2,0);},
  // Glacial Lance: a spear of ice flies with a cold whistle (it shatters on the foe: see below)
  glaciallance:t=>{ws2Whoosh(t,.28,900,3800,.42,-.3,.4,1.3);rg3Ignite(t,1800,2800,.25,.03);rg3Chimes(t,3,.1,.02,3000,4500);},
  // Cinderfall: the sky glows and rumbles, a rain of burning embers whistles down and bursts on the ground one by one
  cinderfall:t=>{ws2Noise(t,1.8,'lowpass',180,600,.3,{swell:.3});ws2Thump(t,55,40,1.4,.2);
    for(let i=0;i<12;i++){const s=t+.12+i*.085,h=s+.63,p=Math.random()*1.4-.7;const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime((1500+Math.random()*400)*WS2K,s);o.frequency.exponentialRampToValueAtTime(380*WS2K,h);
      g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(.012,h-.1);g.gain.exponentialRampToValueAtTime(.0001,h);o.connect(g);ws2Pan(c,g,p,null,s,.63).connect(ws2Bus().inp);o.start(s);o.stop(h+.02);
      ws2Thump(h,85+i*3,32,.26,i?.32:.5);ws2Noise(h,.28,'lowpass',1600,200,i?.2:.3,{pan:p});mgCrackle(h+.02,.25,.12,3);}},
  // Haste: a clock ticking faster and faster, a gust as you speed up and a bright little chord
  haste:t=>{let s=t;for(let i=0;i<10;i++){mgTick(s,.25,i%2?.4:-.4);s+=.12*Math.pow(.8,i);}ws2Whoosh(s,.4,400,3200,.45,-.5,.6,1);ws2Pad(s+.25,[1319,1760,2637],.7,.025,.02,'sine');},
  // Chain Lightning: a crack on the first foe, then the arc jumping on to each next one, panning across
  chainlightning:t=>{for(let i=0;i<4;i++){const s=t+i*.07,p=-.5+i*.33,k=1-i*.18;ws2Noise(s,.04,'highpass',1900+i*250,null,.45*k,{pan:p});rg3Zap(s,.1,.22*k,p);ws2Click(s,.35*k);}
    ws2Thump(t,80,32,.35,.4);ws2Noise(t+.05,.6,'lowpass',800,120,.2,{swell:.1});},
  // Shadow Lance: a dark rush leaving the hand with a whisper (it lands with thorns and a draining pull: see below)
  shadowlance:t=>{ws2Whoosh(t,.32,240,1400,.4,-.3,.4,1.1);mgDark(t,.4,.22,{swell:.3,ch:[78,110]});},
  // Hush Field: a low thump, then the sound of the world muffling: a long soft "shhh" and a bell heard through cloth
  hushfield:t=>{ws2Thump(t,70,40,.4,.45);ws2Noise(t+.05,1.2,'bandpass',2600,900,.22,{swell:.15,q:.6});const c=AU.ctx,o=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();
    o.type='triangle';o.frequency.value=392*WS2K;lp.type='lowpass';lp.frequency.setValueAtTime(2200,t+.1);lp.frequency.exponentialRampToValueAtTime(260,t+1.4);g.gain.setValueAtTime(.0001,t+.1);g.gain.linearRampToValueAtTime(.06,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
    o.connect(lp);lp.connect(g);g.connect(ws2Bus().inp);o.start(t+.1);o.stop(t+1.7);ws2Pad(t+.1,[110,104],1.3,.04,.3,'sine');},
  // Soul Siphon: ghostly whispers circle in round you, a low hollow pull, then a cold healing chime as the souls are drunk
  soulsiphon:t=>{mgDark(t,.9,.3,{swell:.5,ch:[55,82]});for(let i=0;i<4;i++){const d=t+.08+i*.15,a=i*1.6;rs2Tear(d,.35,2800+i*300,1300,.12,Math.cos(a)*.8,Math.cos(a+1.4)*.8);}
    ws2Thump(t+.05,90,45,.5,.4);ws2Pad(t+.7,[587,740,880],.9,.03,.08,'sine');ws2Ring(t+.72,1760,.6,.02);},
  // Frailty: two sour, clashing notes as the curse settles, the foe's guard cracking, then a brittle snap
  frailty:t=>{ws2Pad(t,[466,494],.6,.05,.05,'triangle');ws2Pad(t+.12,[349,370],.6,.05,.05,'triangle');ws2Grit(t+.25,9,.3,.2,2200,4200);ws2Thump(t,80,40,.4,.35);ws2Thump(t+.28,160,80,.12,.25,'triangle');
    ws2Click(t+.6,.5);ws2Noise(t+.6,.25,'bandpass',2500,null,.18,{q:2});ws2Ring(t+.61,1900,.25,.03);},
  // Stasis: the foe's clock ticks slower and slower until it stops, held in a glassy ring
  stasis:t=>{let s=t;for(let i=0;i<6;i++){mgTick(s,.32-i*.03,i%2?.3:-.3);s+=.07*Math.pow(1.45,i);}ws2Pad(t+.05,[988,1319,1568,1976],1,.012,.04,'sine');
    ws2Noise(t,.6,'highpass',6000,null,.06,{swell:.4});ws2Thump(s,200,140,.2,.35,'triangle');ws2Ring(s,1319,.9,.035);},
  // Thunder Lance: lightning gathers in your hand with a rising buzz (it strikes the foe three times: see below)
  thunderlance:t=>{rg3Ignite(t,300,1800,.22,.05);rg3Zap(t,.22,.2);ws2Whoosh(t+.05,.2,1200,4000,.3,-.2,.3,1.4);},
  // Meteor: a burning rock roars down out of the sky, lands with a huge blast and rubble raining back down
  meteor:t=>{ws2Noise(t,.8,'bandpass',2600,300,.42,{swell:.85,q:1.6});mgFire(t+.25,.55,.25,{n:6,swell:.8});ws2Thump(t+.3,180,60,.5,.15);const b=t+.78;
    wd3Boom(b,1.2,{f:80,rum:1.5,sub:1.3,grit:8});mgFire(b+.02,.9,.3,{n:12,swell:.08});ws2Grit(b+.3,14,1,.12,400,1500);},
  // Tempest: a howling storm wind round you, lightning crashing down again and again on every side
  tempest:t=>{ws2Noise(t,1.9,'bandpass',500,1300,.3,{swell:.3,q:.6,pan:-.4,pan2:.4});ws2Noise(t,1.9,'lowpass',260,180,.22,{swell:.3});
    for(let j=0;j<8;j++){const s=t+.15+j*.16,p=[-.6,.5,-.2,.7,-.5,.2,.6,-.7][j],k=j%3?.6:.85;ws2Noise(s,.04,'highpass',2200,null,.4*k,{pan:p});rg3Zap(s,.08,.16*k,p);ws2Thump(s,70,30,.4,.4*k);ws2Noise(s+.03,.45,'lowpass',600,110,.16*k,{pan:p});}},
  // Time Stop: the ticking races faster, a deep bell tolls as time stops, and everything hangs in a hollow hum
  timestop:t=>{for(let i=0;i<14;i++)mgTick(t+.98*(1-Math.pow(1-i/14,1.6)),.2+i*.01,i%2?.35:-.35);const s=t+1;
    ws2Whoosh(s-.3,.32,3000,400,.3,.4,-.4,1.2);ws2Thump(s,98,60,.8,.55);ws2Ring(s,98,2,.09);ws2Ring(s,196,1.6,.05);ws2Pad(s+.05,[196,294,392],1.5,.04,.08,'triangle');ws2Noise(s,1.4,'bandpass',800,500,.08,{swell:.05,q:3});},
  // Life Drain: a low pull reaching out (it grips the foe and draws its life back to you: see below)
  lifedrain:t=>{ws2Noise(t,.3,'lowpass',260,1100,.3,{swell:.8});ws2Thump(t,150,100,.25,.18,'sine');},
  // Void Rift: a deep drone as space strains, the air sucked in, then the rift tears open with a snap
  voidrift:t=>{ws2Pad(t,[55,58.5],1.05,.05,.6,'sawtooth');ws2Noise(t,1,'bandpass',2600,300,.3,{swell:.9,q:1.8});ws2Noise(t,1,'lowpass',100,300,.3,{swell:.9});const s=t+1;
    rs2Tear(s,.3,2600,500,.5,-.5,.5);ws2Impact(s,.9,{f:130,f2:30,grit:4});ws2Thump(s,50,20,1,.6);ws2Ring(s+.01,1760,.4,.025);},
  // Event Horizon: a black hole forms: everything is pulled round and in, the sound bending down, then it collapses
  eventhorizon:t=>{const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(520*WS2K,t);o.frequency.exponentialRampToValueAtTime(60*WS2K,t+1.1);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(g);g.connect(ws2Bus().inp);o.start(t);o.stop(t+1.25);
    for(let i=0;i<4;i++)ws2Whoosh(t+i*.22,.4,1600-i*250,300,.3,Math.cos(i*1.6)*.8,Math.cos(i*1.6+1.6)*.8,.9);ws2Thump(t,60,25,1.4,.5);ws2Pad(t,[55,52],1.3,.05,.4,'sawtooth');
    const s=t+1.05;ws2Noise(s-.25,.27,'lowpass',200,2400,.35,{swell:.95});ws2Impact(s,1.1,{f:90,f2:22,grit:5});ws2Thump(s,40,18,1.2,.8);},
  // Starfall: stars streak down one after another, each landing with a soft thump and a chime, climbing up a scale
  starfall:t=>{for(let i=0;i<7;i++){const s=t+.18+i*.083,p=(i%2?.4:-.4)*(1-i/7);ws2Whoosh(s-.16,.17,2800-i*150,1200,.18,p,p*.5,1.5);ws2Thump(s,140,60,.18,.32);ws2Click(s,.25);
      ws2Ring(s+.005,[1568,1760,2093,2349,2637,2093,3136][i],.55,.035,p);}ws2Pad(t+.8,[784,1047],.8,.02,.05,'sine');},
  // Stone Ward: stones grind up out of the ground one after another and settle with a deep knock
  stoneward:t=>{for(let i=0;i<7;i++){const s=t+i*.078,p=Math.cos(i/7*6.283)*.7;ws2Thump(s,100+i*9,50,.16,.42);ws2Noise(s,.14,'lowpass',900,280,.3,{pan:p});ws2Grit(s,2,.06,.1,400,1100);}
    ws2Impact(t+.58,.7,{f:90,f2:30,grit:4});ws2Ring(t+.6,147,.7,.04);},
  // Ember Wall: a line of fire catches with a whoosh and roars up, crackling
  emberwall:t=>{ws2Whoosh(t,.35,300,1600,.45,-.6,.6,.9);mgFire(t+.05,1.1,.32,{n:14,swell:.25});ws2Thump(t+.05,90,45,.3,.35);}};
// where a bolt lands, later than the cast
const MG_HIT={
  // Ember Bolt's burst: a hard pop, a puff of fire roaring out and embers crackling
  ebImpact:()=>{const t=AU.ctx.currentTime;ws2Impact(t,.85,{f:130,f2:40,grit:3});mgFire(t,.55,.3,{n:9,swell:.08});ws2Whoosh(t,.4,1800,400,.25,0,.4,.8);},
  // Glacial Lance shattering: a crunch of ice, a scatter of glassy shards and a cold ring
  sc2LanceHit:()=>{const t=AU.ctx.currentTime;ws2Impact(t,.9,{f:140,f2:45,grit:4,ring:1760});mgIce(t,1.1,14);ws2Thump(t,70,35,.4,.35);},
  // Shadow Lance landing: a dark thud, thorns cracking up, then the drain pulling back toward you
  hxLanceHit:()=>{const t=AU.ctx.currentTime;ws2Impact(t,.85,{f:110,f2:32,grit:5});ws2Grit(t+.02,6,.12,.16,1200,3200);mgDark(t+.12,.7,.25,{swell:.6,ch:[55,82]});ws2Thump(t,55,26,.6,.45);},
  // Thunder Lance striking three times, each a little smaller, with a rolling rumble
  ts2LanceHit:()=>{const t=AU.ctx.currentTime;mgThunder(t,1.3,0);mgThunder(t+.12,.8,-.3);mgThunder(t+.25,.6,.3);ws2Thump(t,48,20,1,.6);},
  // Life Drain gripping: a grab, a long rising pull, two heartbeats and a warm chord as the life reaches you
  vcDrainHit:()=>{const t=AU.ctx.currentTime;ws2Thump(t,130,60,.2,.55);ws2Click(t,.35);ws2Noise(t+.05,.6,'bandpass',220,2200,.3,{swell:.9,q:1.1,pan:.4,pan2:-.2});
    for(const d of [.55,.78])ws2Thump(t+d,64,40,.15,.45);ws2Pad(t+.6,[294,370,440],.9,.035,.15);}};

// ---------------- hooking them in ----------------
if(typeof WD_SND!=='undefined')for(const id in MG_SND){WD_SND[id]=tt=>{WS2K=.96+Math.random()*.08;try{MG_SND[id](tt);}catch(e){}finally{WS2K=1;}};}
// the cast going off: the old sounds inside it are kept quiet; the new release plays as the skill sound
{const _cn=castNow;castNow=function(id){if(!MG_SND[id]||typeof wd3Quiet!=='function')return _cn.apply(this,arguments);return wd3Quiet(_cn,this,arguments);};}
// the cast starting: an element charge-up instead of the one plain cast sound
let MG_CASTING=null;
{const _bc=beginCast;beginCast=function(id){MG_CASTING=MG_EL[id]?id:null;try{return _bc.apply(this,arguments);}finally{MG_CASTING=null;}};}
{const _sfx=sfx;sfx=function(n){if(n==='cast'&&MG_CASTING&&typeof AU!=='undefined'&&AU.ctx&&AU.sfx){const id=MG_CASTING;try{WS2K=.97+Math.random()*.06;mgCharge(MG_EL[id],AU.ctx.currentTime,(P.casting&&P.casting.dur)||castTime(id)||.6);}catch(e){}finally{WS2K=1;}return;}
  return _sfx.apply(this,arguments);};}
// the bolts landing
for(const nm in MG_HIT){const old=window[nm];if(typeof old!=='function')continue;
  window[nm]=function(){const r=typeof wd3Quiet==='function'?wd3Quiet(old,this,arguments):old.apply(this,arguments);
    if(arguments[0]&&typeof AU!=='undefined'&&AU.ctx&&AU.sfx){WS2K=.96+Math.random()*.08;try{MG_HIT[nm]();}catch(e){}finally{WS2K=1;}}return r;};}
