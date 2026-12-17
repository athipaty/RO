"use strict";
/* ================= the Warden's skill sounds, remade (v2.3.493, owner request: "improve the skill sound of warden") =================
   The base Warden job's six skills (Cleave, Whirlwind, Second Wind, Endure, Sundering Blow, First Aid) get new sounds
   built in layers the way weapon foley is made: a swoosh that swells and pans across as the weapon moves (the old ones
   started loud and only faded, so they hissed), then an impact made of a sharp click, a body thump, a sub-bass drop
   and a little grit, sometimes a metal ring. They run through their own small mixing chain: a touch of saturation for
   weight, a compressor so the hit is punchy without clipping, and a short room so they sit in the world. Each use is
   pitched a few percent differently so repeats don't sound copied. Still only tones and noise, composed for
   Sigilheart, and they follow the Sound effects switch and volume like every other sound. */
const WS2={bus:new WeakMap()};
// the mixing chain for these sounds (one per audio context): saturation -> compressor -> out, and a short room beside it
function ws2Bus(){const c=AU.ctx;let B=WS2.bus.get(c);if(B)return B;
  const inp=c.createGain(),sh=c.createWaveShaper(),cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cv[i]=Math.tanh(x*1.8)/Math.tanh(1.8);}sh.curve=cv;sh.oversample='2x';
  const lo=c.createBiquadFilter();lo.type='lowshelf';lo.frequency.value=140;lo.gain.value=3;
  const hi=c.createBiquadFilter();hi.type='highshelf';hi.frequency.value=7000;hi.gain.value=-3;
  const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=8;cp.ratio.value=4;cp.attack.value=.004;cp.release.value=.16;
  const out=c.createGain();out.gain.value=.55;inp.connect(sh);sh.connect(lo);lo.connect(hi);hi.connect(cp);cp.connect(out);out.connect(AU.fx);
  // the room: a short stereo tail of decaying noise
  try{const n=Math.floor(c.sampleRate*.55),ir=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)*(i<c.sampleRate*.008?i/(c.sampleRate*.008):1);}
    const cvn=c.createConvolver();cvn.buffer=ir;const wet=c.createGain();wet.gain.value=.2;inp.connect(cvn);cvn.connect(wet);wet.connect(AU.fx);}catch(e){}
  B={inp};WS2.bus.set(c,B);return B;}
let WS2K=1;// this use's pitch (a few percent up or down)
const ws2Pan=(c,node,p0,p1,t,dur)=>{if(!c.createStereoPanner)return node;const p=c.createStereoPanner();p.pan.setValueAtTime(p0||0,t);if(p1!=null)p.pan.linearRampToValueAtTime(p1,t+dur);node.connect(p);return p;};
// a swoosh: filtered noise that swells and dies away, sweeping in pitch and across from one side to the other
function ws2Whoosh(t,dur,f0,f1,vol,p0,p1,q){const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=q||1.1;
  f.frequency.setValueAtTime(f0*WS2K,t);f.frequency.exponentialRampToValueAtTime(f1*WS2K,t+dur);const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*.58);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);ws2Pan(c,g,p0,p1,t,dur).connect(ws2Bus().inp);s.start(t,Math.random()*.4);s.stop(t+dur+.02);}
// a thump: a sine dropping in pitch, a fast attack and a quick fall
function ws2Thump(t,f0,f1,dur,vol,type){const c=AU.ctx,o=c.createOscillator();o.type=type||'sine';o.frequency.setValueAtTime(f0*WS2K,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1*WS2K),t+dur*.8);
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(ws2Bus().inp);o.start(t);o.stop(t+dur+.03);}
// a noise burst through a filter (a click, a crunch of dirt, a breath)
function ws2Noise(t,dur,ft,f0,f1,vol,o){o=o||{};const c=AU.ctx,s=c.createBufferSource();s.buffer=AU.noise;const f=c.createBiquadFilter();f.type=ft;f.Q.value=o.q||.8;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  const g=c.createGain();if(o.swell){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*o.swell);}else g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);ws2Pan(c,g,o.pan||0,o.pan2,t,dur).connect(ws2Bus().inp);s.start(t,Math.random()*.5);s.stop(t+dur+.02);}
const ws2Click=(t,vol)=>ws2Noise(t,.014,'highpass',2600,null,vol);
// grit: little grains of crunch scattered round the moment of the hit
function ws2Grit(t,n,spread,vol,lo,hi){for(let i=0;i<n;i++){const d=Math.random()*spread,f=(lo||1300)+Math.random()*((hi||4200)-(lo||1300));ws2Noise(t+d,.025+Math.random()*.035,'bandpass',f,null,vol*(1-d/(spread+.01)*.5),{q:2.5,pan:Math.random()*1.2-.6});}}
// a metal ring: a few out-of-tune partials (the way a blade or a plate rings), dying away
function ws2Ring(t,f,dur,vol,pan){const c=AU.ctx;[[1,1],[2.76,.5],[5.4,.28],[8.93,.14]].forEach(([r,k],i)=>{const o=c.createOscillator();o.frequency.value=f*r*WS2K;const g=c.createGain();
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol*k,t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+dur*(1-i*.18));o.connect(g);ws2Pan(c,g,pan||0,null,t,dur).connect(ws2Bus().inp);o.start(t);o.stop(t+dur+.05);});}
// a soft chord: pairs of gently detuned voices, a slow swell and a long fall
function ws2Pad(t,fs,dur,vol,att,type){const c=AU.ctx;for(const f0 of fs)for(const dt of [-4,4]){const o=c.createOscillator();o.type=type||'triangle';o.frequency.value=f0*WS2K;o.detune.value=dt;
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+(att||.2));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(lp);lp.connect(g);ws2Pan(c,g,dt<0?-.25:.25,null,t,dur).connect(ws2Bus().inp);o.start(t);o.stop(t+dur+.05);}}
// the heavy hit every strike shares: click, body, sub drop, dirt, and (if asked) a ring of metal
function ws2Impact(t,k,o){o=o||{};ws2Click(t,.55*k);ws2Thump(t,o.f||150,o.f2||42,.3,.95*k);ws2Thump(t,72,34,.42,.6*k);ws2Thump(t,o.f?o.f*2.2:330,120,.09,.22*k,'triangle');
  ws2Noise(t,.2,'lowpass',1800,220,.42*k);ws2Grit(t+.01,o.grit||4,.07,.22*k);if(o.ring)ws2Ring(t+.005,o.ring,.35,.05*k,o.pan||0);}

const WS2_SND={
  // Cleave: the blade swings across you, then lands with a heavy chop and a little blade ring
  cleave:t=>{ws2Whoosh(t,.2,450,2800,.6,-.55,.5,1.2);ws2Impact(t+.17,1,{ring:1180,grit:4});},
  // Whirlwind: three swings circling round you, left, right, left, rising each time, a low rumble under them,
  // and a gust blowing out at the end
  whirl:t=>{for(let i=0;i<3;i++){const s=i%2?1:-1;ws2Whoosh(t+i*.15,.24,380+i*120,2100+i*450,.55+i*.05,-.8*s,.8*s,1.1);}
    ws2Noise(t,.62,'lowpass',160,420,.3,{swell:.5});ws2Thump(t+.47,120,48,.22,.55);ws2Grit(t+.47,3,.06,.14);ws2Whoosh(t+.42,.5,1600,380,.4,.5,-.6,.9);},
  // Second Wind: a long breath in, two heartbeats, then a warm chord rising with a little shimmer on top
  secondwind:t=>{ws2Noise(t,.62,'bandpass',600,1500,.22,{swell:.7,q:.7,pan:-.2,pan2:.2});
    for(const d of [.5,.92]){ws2Thump(t+d,64,42,.16,.55);ws2Thump(t+d+.16,56,38,.18,.42);}
    ws2Pad(t+.6,[262,330,392],1.5,.06,.3);ws2Pad(t+.95,[523,659],1.1,.035,.25,'sine');for(const [d,f] of [[1.0,1568],[1.12,2093],[1.24,2637]])ws2Ring(t+d,f,.5,.018,(d-1.12)*4);},
  // Endure: a stamp that shakes the ground, stone grinding, armour plates locking on one by one (left, right,
  // left...), then a deep ring and a low steady hum
  endure:t=>{ws2Impact(t,.9,{f:110,f2:36,grit:5});ws2Noise(t+.04,.45,'lowpass',380,160,.28,{swell:.3});ws2Grit(t+.08,6,.3,.12,500,1600);
    for(let i=0;i<5;i++){const d=t+.22+i*.065;ws2Click(d,.35);ws2Ring(d,1650+i*140,.12,.035,i%2?.5:-.5);ws2Thump(d,240,140,.05,.18,'triangle');}
    ws2Ring(t+.58,220,1.1,.06);ws2Pad(t+.58,[110,165,220],1.2,.07,.18);},
  // Sundering Blow: a rising whistle as the blow comes down, then a crushing smash with armour shattering
  // into bright little pieces that scatter both ways
  sunder:t=>{const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(520*WS2K,t);o.frequency.exponentialRampToValueAtTime(1900*WS2K,t+.29);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.22);g.gain.exponentialRampToValueAtTime(.0001,t+.31);o.connect(g);g.connect(ws2Bus().inp);o.start(t);o.stop(t+.35);
    ws2Whoosh(t,.3,600,3400,.5,-.3,.3,1.8);const h=t+.3;ws2Impact(h,1.15,{f:135,f2:34,grit:7});
    for(let i=0;i<9;i++){const d=h+.01+Math.random()*.12;ws2Ring(d,2600+Math.random()*3400,.08+Math.random()*.12,.03,Math.random()*1.6-.8);}
    ws2Noise(h+.01,.32,'highpass',4200,null,.16);},
  // First Aid: two quick rustles of cloth being wrapped, a tug, then a soft warm chime
  firstaid:t=>{ws2Whoosh(t,.17,1900,900,.32,-.35,.1,.9);ws2Whoosh(t+.15,.17,1700,850,.3,.1,.4,.9);ws2Noise(t+.31,.03,'bandpass',900,null,.25,{q:1.5});
    [523,659,784].forEach((f,i)=>ws2Pad(t+.34+i*.08,[f],.6,.05,.01));ws2Ring(t+.58,1047,.7,.03);ws2Pad(t+.58,[392,523],.9,.03,.2,'sine');}};
WS2_SND.hew=t=>{WS2_SND.cleave(t);anvilClang(t+.18,440,.14,.7);};
// they take the place of the old ones; each use is pitched a little differently
const WS2_OLD={};for(const id in WS2_SND){WS2_OLD[id]=WD_SND[id];WD_SND[id]=t=>{WS2K=.96+Math.random()*.08;try{WS2_SND[id](t);}finally{WS2K=1;}};}
