"use strict";
/* ================= the Forgehand family skill sounds, remade (v2.3.516, user request: "improve the sound of forgehand family skill") =================
   Every Forgehand, Runesmith, Coinbreaker, Forgemaster and Goldlord skill gets its own sound, built like the Warden,
   mage and Shade ones (wardensnd2.js, magesnd.js, shadesnd.js) through the same mixing chain. The forge is in all of
   them: heavy axe swings, anvil clangs that ring on, bellows and roaring fire, steam hissing off hot steel, molten
   metal glugging; the Coinbreaker line adds coins jingling, a rattling cart, reels ticking and a cash bell. Each sound
   lands on the moment its picture hits. The old sounds of these skills are kept quiet while they fire (hits, crits and
   the like still sound), so old and new never stack. Only tones and noise, composed for Sigilheart, following the
   Sound effects switch and volume. Only the sound changes. */
// ---------------- building blocks ----------------
// an anvil (or hammer on steel) clang: a sharp click, a body thump and a bright ring with long, out-of-tune partials
function fgClang(t,vol,f,pan){f=f||1480;ws2Click(t,vol*.55);ws2Thump(t,f*.18,f*.09,.12,vol*.45,'triangle');ws2Noise(t,.05,'bandpass',f*2.2,null,vol*.4,{q:3,pan:pan||0});
  ws2Ring(t,f,.9,vol*.12,pan||0);ws2Ring(t+.003,f*1.41,.6,vol*.06,pan||0);}
// a heavy axe/hammer swing: a deep whoosh that rises
function fgSwing(t,dur,vol,p0,p1){ws2Whoosh(t,dur,220,1500,vol,p0,p1,1);ws2Whoosh(t,dur*.9,600,2600,vol*.35,p0,p1,1.6);}
// the forge's breath: a slow airy swell
function fgBellows(t,dur,vol){ws2Noise(t,dur,'bandpass',300,900,vol,{swell:.6,q:.6});ws2Noise(t,dur,'lowpass',180,420,vol*.6,{swell:.5});}
// steam off hot steel: a hiss that falls away
function fgSteam(t,dur,vol,pan){ws2Noise(t,dur,'highpass',4800,2400,vol,{swell:.08,pan:pan||0});ws2Noise(t,dur*.7,'bandpass',2600,1400,vol*.4,{q:1.2,pan:pan||0});}
// molten metal: low bubbling glugs under a dull roar
function fgMolten(t,dur,vol){ws2Noise(t,dur,'lowpass',240,120,vol*.7,{swell:.2});for(let i=0;i<Math.round(dur*9);i++){const d=t+Math.random()*dur,f=70+Math.random()*90;ws2Thump(d,f,f*1.8,.09,vol*(.35+Math.random()*.4),'sine');}}
// coins: small bright pings scattered (each a short ring), with tiny clicks as they knock together
function fgCoins(t,n,spread,vol,lo,hi){for(let i=0;i<n;i++){const d=t+Math.random()*spread*Math.random(),f=(lo||2600)+Math.random()*((hi||5600)-(lo||2600)),p=Math.random()*1.4-.7;
  ws2Ring(d,f,.12+Math.random()*.18,vol,p);if(i%2)ws2Noise(d,.01,'highpass',5000,null,vol*2.2,{pan:p});}}
// a cash bell: two bright tones and a shimmer
function fgBell(t,vol){ws2Ring(t,2093,.7,vol,-.1);ws2Ring(t+.07,2637,.8,vol*.9,.1);ws2Noise(t,.25,'highpass',7000,null,vol*1.4);}
// the ground breaking: a deep boom, a long rumble and stones knocking
function fgQuake(t,k){ws2Impact(t,k,{f:110,f2:30,grit:6});rg3Rumble(t+.02,.9*k+.3,.4*k);ws2Noise(t,.5,'lowpass',900,120,.35*k,{swell:.03});}

// ---------------- each skill ----------------
const FG_SND={
  // Forgehand
  // Hew: a short heavy swing and a big chop into the foe, the axe's steel ringing after (hit at 0.1 s)
  hew:t=>{fgSwing(t,.12,.55,-.4,.3);ws2Impact(t+.1,1,{f:170,f2:48,grit:4});fgClang(t+.1,.35,1320,.1);},
  // Wide Chop: one long sweep right round you, panning left to right, two chops landing in it and a gust after
  widechop:t=>{ws2Whoosh(t,.34,240,1700,.6,-.85,.85,1);ws2Whoosh(t+.04,.3,700,2600,.22,-.8,.8,1.6);
    ws2Impact(t+.22,.8,{f:160,f2:50,grit:3,pan:-.3});ws2Impact(t+.3,.7,{f:140,f2:44,grit:3,pan:.3});ws2Whoosh(t+.3,.4,1400,300,.25,.5,-.4,.8);},
  // Forge Fire: the bellows breathe in, the blade goes into the fire with a roar, then steam and a hot steel ring
  forgefire:t=>{fgBellows(t,.45,.3);mgFire(t+.25,.7,.42,{f0:250,f1:1800,n:10});ws2Whoosh(t+.25,.3,300,1400,.3,-.3,.3,.9);
    fgSteam(t+.75,.5,.2,.2);fgClang(t+.8,.28,1760,0);ws2Pad(t+.8,[196,294],.8,.05,.1,'sawtooth');},
  // Runesmith
  // Rune Cleave: a swing, the chop with a rune flaring on the blade, then the rune bursting in a ball of fire (0.2 s)
  runecleave:t=>{fgSwing(t,.18,.5,-.3,.3);ws2Impact(t+.2,.9,{f:160,f2:46,grit:3});rg3Ignite(t+.2,500,1500,.22,.06);
    ws2Thump(t+.38,90,32,.4,.55);mgFire(t+.38,.5,.38,{f0:500,f1:2200,swell:.06,n:8});ws2Noise(t+.38,.06,'highpass',2000,null,.4);},
  // Ember Wave: three slams on the ground, each sending a roll of fire crackling away (0, 0.45, 0.9 s)
  emberwave:t=>{for(let k=0;k<3;k++){const d=t+k*.45;ws2Impact(d,.75-k*.05,{f:130,f2:40,grit:3});mgFire(d+.02,.45,.3,{f0:200,f1:900,swell:.1,n:7,pan:(k-1)*.4});
    ws2Whoosh(d+.02,.4,500,180,.25,0,(k-1)*.7,.8);}},
  // Hammer Quake: the hammer comes up, a breath, then it smashes the ground: a boom, the earth cracking, a long rumble
  hammerquake:t=>{ws2Whoosh(t,.22,260,1300,.45,-.2,.2,1);fgQuake(t+.23,1);rs2Tear(t+.26,.35,1400,400,.3,-.6,.6);fgClang(t+.23,.25,980,0);},
  // Elemental Avatar: three ringing strikes on the anvil, the elements swirl in (wind, fire, a chime), then a big
  // bright chord as the avatar wakes
  elementalavatar:t=>{for(let k=0;k<3;k++)fgClang(t+k*.16,.3+k*.05,1180+k*240,(k-1)*.5);ws2Whoosh(t+.4,.5,400,1500,.3,-.7,.7,.9);
    mgFire(t+.45,.45,.2,{n:5});rg3Chimes(t+.6,4,.15,.03,1900,3200);const h=t+.92;ws2Impact(h,.9,{f:115,f2:34,grit:3});
    ws2Pad(h+.03,[196,294,392,494,587],1.4,.045,.06);ws2Whoosh(h,.6,2400,400,.3,-.5,.5,.8);for(const [d,f] of [[.1,1568],[.2,1976],[.3,2349]])ws2Ring(h+d,f,.6,.025,(d-.2)*5);},
  // Coinbreaker
  // Coin Strike: a coin flicked up spinning, the swing, then a heavy golden hit with coins bursting out (0.25 s)
  coinstrike:t=>{ws2Ring(t,3520,.3,.05,-.2);ws2Ring(t+.06,3730,.25,.04,0);fgSwing(t+.08,.17,.5,-.3,.3);
    ws2Impact(t+.25,1,{f:150,f2:42,grit:4});fgClang(t+.25,.3,1660,0);fgCoins(t+.27,12,.5,.03);},
  // Cart Crash: wheels rattling up to speed, a shout of wood and iron as it smashes in, coins flying (0.25 s)
  cartcrash:t=>{ws2Noise(t,.3,'lowpass',180,520,.4,{swell:.9});for(let i=0;i<8;i++)ws2Thump(t+i*.032,140+i*12,70,.05,.25,'triangle');
    const h=t+.25;ws2Impact(h,1.1,{f:120,f2:34,grit:7});rs2Tear(h,.18,2200,700,.35,-.5,.5);ws2Noise(h,.12,'bandpass',900,null,.4,{q:2});
    fgClang(h+.02,.3,1240,-.3);fgClang(h+.06,.22,1580,.4);fgCoins(h+.05,16,.6,.03);ws2Noise(h+.1,.5,'lowpass',500,100,.25);},
  // Jackpot: the reels tick faster and faster, a hush, then the payout: a cash bell, a bright run of notes and coins
  jackpot:t=>{let d=0,g=.11;for(let i=0;i<12;i++){ws2Click(t+d,.16);ws2Ring(t+d,1800+i*90,.05,.025,(i%2?.3:-.3));d+=g;g*=.84;}
    const h=t+.7;ws2Thump(h,180,60,.25,.5);fgBell(h,.06);[1047,1319,1568,2093].forEach((f,i)=>ws2Ring(h+.06+i*.07,f,.5,.035,(i-1.5)*.3));fgCoins(h+.1,22,.8,.028);},
  // Big Deal: a stamp on the deal, a cash bell, coins poured on a table and a confident brassy chord (0.68 s)
  bigdeal:t=>{ws2Thump(t,120,60,.15,.5);ws2Noise(t,.06,'bandpass',800,null,.35,{q:1.5});fgBell(t+.15,.05);fgCoins(t+.2,18,.5,.025,2200,4800);
    const h=t+.68;ws2Thump(h,90,40,.3,.45);ws2Pad(h,[196,247,294,392],1.2,.05,.04,'sawtooth');ws2Ring(h+.1,1568,.6,.03,0);},
  // Forgemaster
  // Molten Core: white-hot metal poured out: a glugging roar, three heavy waves of fire with steam hissing (0, 0.32, 0.64 s)
  moltencore:t=>{fgMolten(t,1.3,.32);for(let k=0;k<3;k++){const d=t+k*.32;ws2Thump(d,80-k*8,30,.45,.55);mgFire(d,.55,.32,{f0:220,f1:1200,swell:.08,n:8,pan:(k-1)*.4});}
    fgSteam(t+.7,.6,.18,0);},
  // Meteor Hammer: a falling whistle, then a huge burning impact, the steel ringing, sparks crackling (0.12 s)
  meteorhammer:t=>{ws2Whoosh(t,.13,2800,700,.4,0,0,2);const h=t+.12;ws2Impact(h,1.25,{f:110,f2:30,grit:7});ws2Thump(h,50,22,.8,.55);
    fgClang(h,.35,1120,0);mgFire(h+.02,.7,.36,{f0:400,f1:1800,swell:.05,n:12});ws2Noise(h,.6,'lowpass',1200,100,.3);},
  // World Rune: a chisel scraping the rune into the ground, the rune lighting, then the earth answering with a boom (0.5 s)
  worldrune:t=>{for(let i=0;i<4;i++)rs2Tear(t+i*.1,.09,2600,1600,.16,(i%2?.3:-.3));rg3Ignite(t+.1,300,900,.4,.06);
    const h=t+.5;fgQuake(h,1);ws2Pad(h+.02,[110,165,220],1.2,.05,.05,'sawtooth');rg3Chimes(h+.1,6,.4,.022,1600,3000);},
  // Goldlord
  // Gold Rain: a heap of coins thrown up (a rising rush and jingle), then they come pouring down, thudding (0.32 s)
  goldrain:t=>{ws2Whoosh(t,.3,400,2400,.35,-.3,.3,1);fgCoins(t,10,.25,.025,3000,6000);const h=t+.32;
    for(let i=0;i<8;i++)ws2Thump(h+i*.09+Math.random()*.04,130,50,.1,.35,'triangle');fgCoins(h,40,1.2,.024,2200,5400);ws2Impact(h,.7,{f:140,f2:44,grit:3});},
  // Royal Haul: a short royal fanfare, then a heavy treasure chest set down with a clink (0.51 s)
  royalhaul:t=>{[[392,0],[523,.12],[659,.24],[784,.36]].forEach(([f,d])=>{ws2Pad(t+d,[f,f*1.5],.5,.04,.02,'sawtooth');});
    const h=t+.51;ws2Thump(h,70,32,.5,.6);ws2Noise(h,.12,'lowpass',700,200,.4);fgClang(h+.03,.22,1400,0);fgCoins(h+.04,14,.4,.026);ws2Pad(h,[196,294,392],1.2,.04,.05);},
  // Fortune Blade: a lucky sparkle, a quick swing, then a crisp golden critical hit that rings out (0.12 s)
  fortuneblade:t=>{rg3Chimes(t,4,.08,.025,3000,5200);fgSwing(t,.12,.45,-.3,.3);const h=t+.12;ws2Impact(h,1.05,{f:170,f2:46,grit:4});
    fgClang(h,.32,2100,0);ws2Ring(h+.05,3136,.6,.03,.2);fgCoins(h+.04,8,.3,.025);}};

// Anvil Drop: the anvil can come down after a leap (js/movement.js), so its sound plays when it falls, not on the press
const FG_ANVIL=t=>{ws2Whoosh(t,.25,2600,500,.35,0,0,1.6);const h=t+.25;ws2Impact(h,1.2,{f:100,f2:28,grit:6});fgClang(h,.45,1040,0);fgClang(h+.004,.25,1530,0);
  ws2Thump(h,46,20,.7,.5);ws2Noise(h,.5,'lowpass',800,90,.3);fgSteam(h+.2,.4,.12,0);};
const fgPlay=fn=>{if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;WS2K=.96+Math.random()*.08;try{fn(AU.ctx.currentTime);}catch(e){}finally{WS2K=1;}};

// ---------------- wiring ----------------
// Elemental Avatar and World Rune play when their pictures fire (js/wardensnd3.js), the rest with the skill
const FG_LATE=['elementalavatar','worldrune'];
if(typeof WD_SND!=='undefined')for(const id in FG_SND){if(FG_LATE.includes(id))continue;WD_SND[id]=tt=>{WS2K=.96+Math.random()*.08;try{FG_SND[id](tt);}catch(e){}finally{WS2K=1;}};}
if(typeof WD3_SND!=='undefined')for(const id of FG_LATE)WD3_SND[id]=FG_SND[id];
if(typeof WD_SND!=='undefined')WD_SND.anvildrop=()=>{};
if(typeof fgAnvilDrop==='function'){const _ad=fgAnvilDrop;fgAnvilDrop=function(x){const r=typeof wd3Quiet==='function'?wd3Quiet(_ad,this,arguments):_ad.apply(this,arguments);if(x!=null)fgPlay(FG_ANVIL);return r;};}
// the old sounds stay quiet while the skill fires
{const _cn=castNow;castNow=function(id){if(!(FG_SND[id]||id==='anvildrop')||typeof wd3Quiet!=='function')return _cn.apply(this,arguments);return wd3Quiet(_cn,this,arguments);};}
