"use strict";
/* ================= the rest of the Warden family's skill sounds, remade (v2.3.496, owner request: "finish warden job family sound first") =================
   After the Warden, Ravager and Runeguard (wardensnd2.js, ravagersnd.js, runeguardsnd.js), the last jobs of the family
   get the same treatment, through the same mixing chain:
   - Bulwark: Shield Charge (pounding run, then a shield bash that rings), Iron Body (armour plates clanking on, a
     stomp), War Cry (a real roar with war drums).
   - Aegislord: Titan Slam, Fortress (stone walls grinding up, locking, a warm golden chord), Aegis Nova (a holy burst).
   - Warbringer: Cataclysm (the ground tearing open and erupting), Execution (rising dread, then the killing slash),
     Ruinbreaker (a crushing smash).
   - Runelord: World Rune and Elemental Avatar (these two are shared with the Forgehand's jobs, so they change there too).
   The old sounds of these skills are kept quiet while the skill fires, so old and new never stack. Still only tones and
   noise, composed for Sigilheart, and they follow the Sound effects switch and volume like every other sound. */
// a big shockwave for the heaviest skills: impact, a long sub drop, the ground rumbling, a puff of air outward
function wd3Boom(t,k,o){o=o||{};ws2Impact(t,1.25*k,{f:o.f||100,f2:26,grit:o.grit||7,ring:o.ring});ws2Thump(t,52,20,o.sub||1,.95*k);rg3Rumble(t+.03,o.rum||1.1,.42*k);ws2Whoosh(t+.02,.55,1400,260,.3*k,-.5,.5,.8);}
// footsteps of a heavy charge: thuds with a little armour jingle, alternating sides
function wd3Steps(t,n,gap,k){for(let i=0;i<n;i++){const d=t+i*gap,s=i%2?.35:-.35;ws2Thump(d,110,50,.12,.5*k*(.7+i/n*.4));ws2Noise(d,.06,'lowpass',700,null,.2*k,{pan:s});ws2Ring(d+.01,2300+Math.random()*500,.08,.02*k,s);}}

const WD3_SND={
  // Shield Charge, as you set off: heavy running steps and a rush of air building up
  shieldcharge:t=>{wd3Steps(t,4,.08,1);ws2Whoosh(t,.4,300,1800,.4,-.2,.2,.9);ws2Noise(t,.35,'lowpass',200,600,.18,{swell:.9});},
  // Shield Charge, as it lands: the shield slams in with a ringing clang and the foe is knocked back
  shieldchargeHit:t=>{ws2Impact(t,1.15,{f:120,f2:34,grit:5});ws2Ring(t+.003,740,.5,.06,.1);ws2Ring(t+.003,1110,.35,.035,-.1);ws2Whoosh(t+.03,.3,1500,400,.25,0,.5,.9);},
  // Iron Body: six armour plates clank into place round you (left and right), then a stomp that rings like an anvil
  ironbody:t=>{for(let i=0;i<6;i++){const d=t+i*.1,s=i%2?.5:-.5;ws2Click(d,.4);ws2Ring(d+.003,1300+i*150,.16,.04,s);ws2Thump(d,260,150,.05,.22,'triangle');ws2Noise(d,.05,'bandpass',2200,null,.12,{q:2,pan:s});}
    const h=t+.62;ws2Impact(h,1.1,{f:105,f2:32,grit:5});ws2Ring(h+.004,240,1.1,.07);ws2Ring(h+.004,620,.5,.03,.2);ws2Noise(h+.03,.25,'highpass',4500,null,.08);},
  // War Cry: a big battle roar with the breath of it rushing out, and two war-drum hits under it
  warcry:t=>{rs2Growl(t,.85,118,96,.24,{att:.12,rat:24,f1:640,f2:1300});rs2Growl(t,.85,88,72,.1,{att:.12,rat:31,f1:480,f2:1000,pan:.2});
    ws2Noise(t,.7,'bandpass',600,1500,.3,{swell:.2,q:1});for(const d of [.15,.42]){ws2Thump(t+d,82,40,.35,.75);ws2Noise(t+d,.18,'lowpass',800,180,.3);}ws2Whoosh(t+.12,.55,1200,300,.3,-.6,.6,.8);},
  // Titan Slam: power gathers with a rising rush, then you smash the ground: a huge ringing boom, the ground rumbles on
  // and rocks fall back down
  titanslam:t=>{ws2Noise(t,.26,'bandpass',300,1500,.3,{swell:.95,q:.9});rg3Ignite(t,180,520,.26,.05);const h=t+.25;
    wd3Boom(h,1,{f:95,ring:330,rum:1.2});ws2Grit(h+.3,9,.5,.13,400,1500);for(let i=0;i<5;i++)ws2Thump(h+.35+i*.09+Math.random()*.04,150+Math.random()*60,70,.08,.22,'triangle');},
  // Fortress: stone walls grind up out of the ground round you, lock with a deep clang, and a warm golden chord rises
  fortress:t=>{ws2Noise(t,.52,'lowpass',180,700,.42,{swell:.85});ws2Grit(t+.05,10,.45,.1,300,1100);ws2Thump(t,60,40,.5,.3);const c=t+.5;
    ws2Impact(c,.9,{f:110,f2:36,grit:4});ws2Ring(c+.004,220,1,.065);ws2Pad(c+.15,[262,330,392],1.5,.055,.3);ws2Pad(c+.3,[523,659,784],1.3,.025,.35,'sine');
    for(const [d,f] of [[.75,1568],[.85,2093],[.95,2637]])ws2Ring(t+d,f,.5,.016,(d-.85)*5);ws2Noise(t+1.25,.4,'lowpass',500,200,.18);},
  // Aegis Nova: holy light gathers in a rising shimmer, bursts out in a bright boom with a ringing chord, and smites
  // each foe with a bright ping
  aegisnova:t=>{rg3Ignite(t,500,1600,.2,.07);ws2Noise(t,.2,'highpass',2500,null,.1,{swell:.95});const h=t+.18;
    ws2Impact(h,1.05,{f:120,f2:32,grit:3});ws2Whoosh(h,.5,2400,500,.35,-.6,.6,.7);ws2Pad(h,[523,659,784,1047],1.3,.045,.02,'sine');ws2Ring(h,1047,1,.04);
    for(let i=0;i<5;i++){const d=h+.04+Math.random()*.14;ws2Ring(d,1760+Math.random()*1200,.35,.025,Math.random()*1.4-.7);ws2Click(d,.15);}},
  // Cataclysm: the ground groans and tears open with crackling rock, then erupts in a huge quake, rock and fire
  // bursting up in waves, and rumbles away
  cataclysm:t=>{ws2Noise(t,.3,'lowpass',150,600,.4,{swell:.9});rs2Tear(t+.02,.26,1200,300,.3,-.3,.3);for(let i=0;i<6;i++)ws2Noise(t+.05+i*.04,.03,'highpass',2200,null,.22,{pan:Math.random()-.5});
    const b=t+.29;wd3Boom(b,1.15,{f:85,rum:1.4,sub:1.2,grit:8});for(let i=0;i<5;i++){const d=b+.12+i*.11;ws2Thump(d,90,40,.2,.4);ws2Noise(d,.3,'bandpass',500,180,.22,{q:.8,pan:Math.random()*1.2-.6});ws2Grit(d,3,.06,.1,400,1400);}
    ws2Noise(b+.1,.9,'lowpass',900,250,.18,{swell:.3});},
  // Execution: dread closes in (a low tone rising and a cold hiss), the blade sweeps down and cuts with a sharp ring;
  // on a foe near death a second cross slash and a deep doom boom
  execution:(t,low)=>{const c0=AU.ctx,o=c0.createOscillator(),g=c0.createGain();o.type='triangle';o.frequency.setValueAtTime(110*WS2K,t);o.frequency.exponentialRampToValueAtTime(330*WS2K,t+.55);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.06,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+.58);o.connect(g);g.connect(ws2Bus().inp);o.start(t);o.stop(t+.6);
    ws2Noise(t+.05,.5,'highpass',3500,null,.09,{swell:.9});const c=t+.55;ws2Whoosh(c-.13,.15,600,3600,.6,-.6,.5,1.6);ws2Impact(c,1.1,{f:low?90:125,f2:30,grit:5,ring:low?880:1320});
    if(low){ws2Whoosh(c+.08,.13,700,3400,.5,.6,-.5,1.6);ws2Impact(c+.2,1,{f:110,f2:30,grit:4,ring:990});ws2Thump(c+.22,45,20,1,.9);ws2Noise(c+.22,.9,'lowpass',500,70,.35);ws2Pad(c+.22,[55,82],1,.06,.05,'sawtooth');}},
  // Ruinbreaker: a heavy wind-up, then a crushing smash that rings, the ground cracks and rubble crumbles down
  ruinbreaker:t=>{ws2Whoosh(t,.26,240,1900,.55,-.4,.3,1);ws2Noise(t,.24,'lowpass',200,600,.2,{swell:.9});const b=t+.24;
    wd3Boom(b,1.05,{f:90,ring:260,rum:.9});rs2Tear(b+.02,.2,1100,300,.25);ws2Grit(b+.15,10,.55,.13,350,1300);},
  // World Rune: a great rune is drawn on the ground (a rising glassy shimmer and chimes), then it slams down with a
  // boom and rings out in a chord as the ground shakes
  worldrune:t=>{rg3Ignite(t,300,1200,.5,.06);ws2Noise(t,.5,'lowpass',200,800,.3,{swell:.9});rg3Chimes(t+.1,6,.38,.022,1500,3000);const b=t+.52;
    wd3Boom(b,1,{f:90,ring:294,rum:1});ws2Pad(b+.05,[196,294,392],1.2,.05,.1);ws2Pad(b+.12,[587,784],1,.022,.2,'sine');},
  // Elemental Avatar: the elements swirl in round you (wind, a crackle, a chime), gather, then burst out as you
  // take the avatar form with a bright chord
  elementalavatar:t=>{ws2Whoosh(t,.5,400,1400,.3,-.7,.7,.9);ws2Noise(t,.5,'lowpass',200,700,.25,{swell:.8});rg3Chimes(t+.25,3,.06,.025,1900,2700);
    rg3Zap(t+.5,.16,.14,.3);ws2Whoosh(t+.5,.4,900,2400,.3,.6,-.6,1.4);rg3Ignite(t+.5,400,1300,.4,.05);const h=t+.9;
    ws2Impact(h,1,{f:115,f2:34,grit:3});ws2Pad(h+.03,[392,494,587,784],1.3,.045,.05);ws2Whoosh(h,.5,2000,400,.3,-.5,.5,.8);for(const [d,f] of [[.08,1568],[.16,1976],[.24,2349]])ws2Ring(h+d,f,.5,.02,(d-.16)*5);}};

// keep the old sounds quiet while a skill fires: plain tone() and noise() calls are muted, except those made by sfx()
// (hits, crits and the like still sound)
function wd3Quiet(fn,self,args){const T=tone,N=noise,S=sfx;tone=()=>{};noise=()=>{};
  sfx=function(){tone=T;noise=N;try{return S.apply(this,arguments);}finally{tone=()=>{};noise=()=>{};}};
  try{return fn.apply(self,args);}finally{tone=T;noise=N;sfx=S;}}
const wd3Play=(id,a)=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;WS2K=.96+Math.random()*.08;try{WD3_SND[id](AU.ctx.currentTime,a);}catch(e){}finally{WS2K=1;}};
const WD3_FN={ironbody:'buIronBody',warcry:'buWarCry',titanslam:'alTitanSlam',fortress:'alFortress',cataclysm:'wbCataclysm',execution:'wbExecution',worldrune:'fmWorldRune',elementalavatar:'rsAvatar'},WD3_OLD={};
for(const id in WD3_FN){const nm=WD3_FN[id],old=window[nm];if(typeof old!=='function')continue;WD3_OLD[id]=old;
  window[nm]=function(){const r=wd3Quiet(old,this,arguments);if(r)wd3Play(id,id==='execution'?arguments[1]:undefined);return r;};}
// Shield Charge: the run plays when you set off (through the skill sound), the bash when it lands
if(typeof scImpact==='function'){const old=scImpact;WD3_OLD.shieldchargeHit=old;scImpact=function(l,t){const r=wd3Quiet(old,this,arguments);if(t)wd3Play('shieldchargeHit');return r;};}
// Aegis Nova and Ruinbreaker have no look function of their own: their old extra sound is inside the skill itself, so
// that is kept quiet, and the new one plays as the skill sound
for(const id of ['aegisnova','ruinbreaker']){const sk=typeof SKILLS!=='undefined'&&SKILLS[id];if(!sk||!sk.run)continue;const run=sk.run;WD3_OLD[id]=run;sk.run=function(){return wd3Quiet(run,this,arguments);};}
if(typeof WD_SND!=='undefined')for(const id of ['shieldcharge','aegisnova','ruinbreaker']){WD3_OLD[id+'Snd']=WD_SND[id];WD_SND[id]=t=>{WS2K=.96+Math.random()*.08;try{WD3_SND[id](t);}finally{WS2K=1;}};}
