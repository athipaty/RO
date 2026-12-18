"use strict";
/* ================= the Shade family skill sounds, remade (v2.3.511, owner request) =================
   Every Shade, Nightblade, Venomancer, Soulreaper and Plaguelord skill gets its own sound, built the same way as the
   Warden and mage ones (wardensnd2.js, magesnd.js) through the same mixing chain: quick blade hisses and steel rings for
   the cuts, a hollow whisper for shadow, wet hisses and bubbles for poison, a cold wail for souls. The old sounds of
   these skills are kept quiet while they fire (hits, crits and the like still sound), so old and new never stack.
   Still only tones and noise, composed for Sigilheart, following the Sound effects switch and volume. */
// ---------------- building blocks ----------------
// a steel blade's ring: a bright hiss and two thin tones that fade
function shShing(t,vol,pan){pan=pan||0;ws2Noise(t,.07,'highpass',5200,null,vol*.45,{pan});ws2Ring(t,3100+Math.random()*300,.3,vol*.1,pan);ws2Ring(t+.005,4650+Math.random()*300,.2,vol*.07,pan);}
// one fast cut through the air, ending on the blade's ring
function shSlice(t,dur,vol,p0,p1){ws2Whoosh(t,dur,500,3400,vol,p0,p1,1.3);shShing(t+dur*.8,vol*.8,p1);}
// a wet bubble popping (a quick rising blip), many of them for a pool of venom
function shBubbles(t,n,spread,vol){for(let i=0;i<n;i++){const d=t+Math.random()*spread,f=260+Math.random()*420;ws2Thump(d,f,f*2.4,.05+Math.random()*.03,vol*(.5+Math.random()*.5),'sine');}}
// a hiss of poison gas
function shHiss(t,dur,vol,o){o=o||{};ws2Noise(t,dur,'highpass',o.f||2600,o.f1||null,vol,{swell:o.swell||.25,pan:o.pan||0,pan2:o.pan2});ws2Noise(t,dur*.8,'bandpass',1100,700,vol*.35,{q:.9,swell:.4});}
// a cold soul's wail: two thin falling voices that waver apart
function shWail(t,dur,vol,f){f=f||560;ws2Thump(t,f,f*.62,dur,vol,'sine');ws2Thump(t+.04,f*1.5,f*.9,dur*.9,vol*.55,'sine');ws2Noise(t,dur,'bandpass',f*2.2,f*1.4,vol*.5,{q:4,swell:.4});}
// the snap of jaws or a shutting trap
function shSnap(t,vol,pan){ws2Click(t,vol*.5);ws2Noise(t,.04,'bandpass',2400,null,vol*.6,{q:2,pan:pan||0});ws2Thump(t,240,90,.08,vol*.5);}

// ---------------- each skill ----------------
const SH_SND={
  // Shade
  twinfang:t=>{shSlice(t,.12,.42,-.5,.3);shSlice(t+.14,.12,.42,.5,-.3);ws2Thump(t+.24,150,70,.08,.25);},
  backstab:t=>{mgDark(t,.25,.2,{swell:.5});ws2Whoosh(t+.08,.14,300,2200,.35,-.4,.2,1.1);
    ws2Impact(t+.2,.6,{f:190,f2:60,grit:3});shShing(t+.2,.55,.1);ws2Ring(t+.22,1250,.35,.05);},
  smokestep:t=>{ws2Noise(t,.5,'lowpass',900,240,.42,{swell:.15});ws2Whoosh(t,.35,1600,300,.3,.4,-.4,.8);
    rs2Tear(t+.08,.35,4200,2000,.12,-.6,.6);mgDark(t+.12,.45,.12,{swell:.4,ch:[98,147]});},
  venomedge:t=>{shSlice(t,.13,.38,-.4,.4);shHiss(t+.1,.45,.22,{pan:.3});shBubbles(t+.18,5,.4,.16);},
  // Nightblade
  mortalcut:t=>{ws2Whoosh(t,.22,260,4200,.55,-.7,.7,1.4);ws2Impact(t+.2,1,{f:150,f2:46,grit:6});shShing(t+.2,.9,.5);
    ws2Ring(t+.21,880,.7,.05,.3);ws2Ring(t+.23,1320,.5,.035,.4);ws2Thump(t+.22,70,32,.5,.4);},
  killingintent:t=>{for(const d of [0,.24])ws2Thump(t+d,80,44,.2,d?.42:.55);mgDark(t+.05,.8,.24,{swell:.6,ch:[55,82]});
    ws2Noise(t+.3,.5,'bandpass',800,3600,.2,{q:3,swell:.8});ws2Ring(t+.75,1740,.4,.04);},
  fanofblades:t=>{for(let i=0;i<8;i++){const p=-.9+i*.26;ws2Whoosh(t+i*.025,.11,800,3600,.18,p*.3,p,1.6);}
    for(let i=0;i<4;i++)shShing(t+.14+i*.05+Math.random()*.03,.32,Math.random()*1.6-.8);ws2Thump(t+.1,140,60,.12,.28);},
  shadowdouble:t=>{mgDark(t,.6,.2,{swell:.4,ch:[82,123]});ws2Whoosh(t+.05,.3,2200,500,.25,0,-.8,1);ws2Whoosh(t+.05,.3,2200,500,.25,0,.8,1);
    rg3Chimes(t+.12,5,.3,.03,1400,2600);},
  // Venomancer
  toxicfang:t=>{shSnap(t,.6,-.2);shSnap(t+.035,.5,.2);rs2Crunch(t+.06,.6,0);shHiss(t+.1,.5,.24);shBubbles(t+.2,7,.6,.18);},
  miasma:t=>{shHiss(t,1.4,.3,{f:1800,f1:900,swell:.35});ws2Noise(t,1.6,'lowpass',260,140,.3,{swell:.5});shBubbles(t+.2,12,1.3,.15);
    ws2Pad(t+.1,[62,93],1.5,.03,.6,'sawtooth');},
  venomcoat:t=>{ws2Noise(t,.35,'bandpass',600,2400,.36,{q:1.2,swell:.2});shBubbles(t+.08,9,.45,.18);shHiss(t+.15,.4,.14,{f:3400});
    rg3Chimes(t+.2,4,.2,.025,1800,3000);},
  plagueburst:t=>{wd3Boom(t,.8,{f:120,ring:.2,rum:.5,sub:.6,grit:5});shHiss(t+.05,.7,.3,{f:2000,swell:.1});shBubbles(t+.1,12,.6,.22);
    ws2Noise(t+.02,.25,'bandpass',1500,500,.3,{q:1.5});},
  mirage:t=>{rg3Chimes(t,8,.5,.04,2200,5200);ws2Ring(t,2640,.9,.035);ws2Ring(t+.03,3960,.7,.025);ws2Whoosh(t,.5,600,2600,.18,-.5,.5,1);
    // the mirrors shatter
    ws2Noise(t+.75,.35,'highpass',4400,null,.35);rg3Chimes(t+.75,14,.25,.05,2600,6400);ws2Click(t+.75,.3);},
  // Soulreaper
  deathmark:t=>{ws2Noise(t,.35,'highpass',3200,1800,.3,{swell:.1});rs2Crunch(t,.5,0);ws2Ring(t+.05,196,1.4,.09);ws2Ring(t+.05,294,1.1,.05);
    mgDark(t+.1,.9,.2,{swell:.3,ch:[49,73]});},
  reapersharvest:t=>{// the giant scythe: a wind-up, one great sweep all the way round, the souls torn out, the ground breaking
    mgDark(t,.5,.22,{swell:.9,ch:[55,82]});ws2Noise(t,.45,'bandpass',300,900,.25,{q:2,swell:.95});
    ws2Whoosh(t+.42,.55,180,2800,.62,-.9,.9,1.2);ws2Whoosh(t+.6,.4,400,3400,.38,.9,-.6,1.5);shShing(t+.9,.9,-.2);ws2Ring(t+.92,740,.9,.05,-.2);
    shWail(t+.85,1.1,.17,620);shWail(t+1,1,.12,820);
    wd3Boom(t+1.15,1.1,{f:70,ring:.3,rum:1,sub:1,grit:8});ws2Ring(t+1.18,98,1.6,.08);},
  eclipseveil:t=>{ws2Pad(t,[73,110,147],1.6,.05,.5,'sawtooth');ws2Noise(t,1.2,'lowpass',200,900,.25,{swell:.7});
    ws2Ring(t+.55,220,1.4,.08);ws2Ring(t+.56,330,1.2,.05);rg3Chimes(t+.6,6,.5,.03,1500,3200);},
  // Plaguelord
  deathbloom:t=>{for(let i=0;i<4;i++)ws2Thump(t+.2+i*.05,400+i*90,140,.07,.22);ws2Noise(t+.2,.6,'highpass',3600,null,.18,{swell:.2});
    shBubbles(t+.25,6,.4,.14);rg3Chimes(t+.3,5,.35,.03,1200,2400);},
  pestilence:t=>{shHiss(t,1.6,.2,{f:1400,f1:700,swell:.3});for(let i=0;i<7;i++){const d=t+.1+Math.random()*1.5;ws2Noise(d,.3+Math.random()*.3,'bandpass',420+Math.random()*260,null,.12,{q:6,pan:Math.random()*1.6-.8,swell:.5});}
    shBubbles(t+.2,14,1.6,.16);},
  blightnova:t=>{wd3Boom(t,1.1,{f:90,ring:.25,rum:.9,sub:.9,grit:7});for(let i=0;i<5;i++)rs2Crunch(t+.12+i*.04,.45,Math.random()*1.4-.7);
    shHiss(t+.08,.8,.28,{f:2200,swell:.1});shBubbles(t+.15,10,.6,.18);}};

// ---------------- wiring (the same as magesnd.js) ----------------
if(typeof WD_SND!=='undefined')for(const id in SH_SND){WD_SND[id]=tt=>{WS2K=.96+Math.random()*.08;try{SH_SND[id](tt);}catch(e){}finally{WS2K=1;}};}
// the old sounds stay quiet while the skill fires (the new one plays from WD_SND through sfx)
{const _cn=castNow;castNow=function(id){if(!SH_SND[id]||typeof wd3Quiet!=='function')return _cn.apply(this,arguments);return wd3Quiet(_cn,this,arguments);};}
