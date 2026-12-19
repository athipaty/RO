"use strict";
/* ================= the soundtrack, rebuilt (v2.3.522, user request: "improve the song of each map") =================
   Same note format as js/audio.js (eighth-note tokens, chord names per bar), played by a richer band:
   - real instrument voices instead of one chip tone: pluck (lute/harp), flute, bell, reed, brass, or the old chip
   - a soft chord pad (warm, glass or dark), a bass that walks, gallops, pulses or drones, better drums with fills
   - the song changes each time it loops so it never feels like the same 20 seconds:
       pass 1 the tune; pass 2 a harmony voice joins and an arpeggio; pass 3 a lifted variation; pass 4 a quiet
       breakdown on the second instrument, then it starts again
   - a gentle ambience per map, under the music (birds, wind, drips, waves, crickets, lava crackle, chimes...)
   - every map now has a theme of its own (Mirelight Fen and Aurelmark had none, and many maps shared one)
   Every melody here is composed for Sigilheart. Music volume and the music on/off switch work as before. */
(function(){
if(typeof SONGS==='undefined'||typeof musicStep!=='function'||typeof chordNotes!=='function')return;

// ---------- new themes ----------
const NEW={
  capital:{bpm:108,spb:8,chords:'D G A D Bm G A D',drums:{k:[0,4],h:[2,6],s:[4]},
    mel:'D5 . F#5 . A5 . D6 . | B5 . A5 G5 G5 . - - | E5 . F#5 G5 A5 . E5 . | F#5 . . . D5 . - - | B4 . D5 . F#5 . B5 . | A5 . G5 . F#5 . E5 . | C#5 . E5 . A5 . G5 E5 | D5 . . . - - - -'},
  fen:{bpm:78,spb:8,chords:'Am D Am D F G Am Am',
    mel:'A4 . . C5 E5 . D5 . | F#5 . . . E5 . D5 . | C5 . . A4 B4 . C5 . | D5 . . . - - A4 . | F5 . E5 . C5 . A4 . | G4 . B4 . D5 . G5 . | E5 . . D5 C5 . B4 . | A4 . . . - - - -'},
  heights:{bpm:120,spb:8,chords:'G D Em C G D C D',drums:{k:[0,4],h:[2,6]},
    mel:'G5 . D5 . B4 . D5 G5 | F#5 . . . A5 . F#5 . | E5 . G5 . B5 . A5 G5 | E5 . . . C5 . E5 . | D5 . G5 . B5 . G5 . | A5 . F#5 . D5 . F#5 . | E5 . C5 . G5 . E5 . | D5 . . . - - D5 .'},
  farms:{bpm:96,spb:6,chords:'F Bb F C F Bb C F',drums:{k:[0],h:[2,4],s:[3]},
    mel:'C5 . A4 F4 A4 C5 | D5 . . Bb4 . . | A4 C5 F5 E5 . C5 | G4 . . . - - | A4 . C5 F5 . A5 | G5 . F5 D5 . Bb4 | C5 . E5 G5 . E5 | F5 . . . - -'},
  barrens:{bpm:90,spb:8,chords:'Dm Eb Dm C Dm Eb Bb A',drums:{k:[0,3],t:[6],s:[4]},
    mel:'D5 . . Eb5 D5 . A4 . | G4 . Bb4 . Eb5 . D5 . | F5 . E5 . D5 . A4 . | C5 . . . G4 . - - | D5 . F5 . A5 . G5 F5 | Eb5 . . D5 Eb5 . G5 . | F5 . D5 . Bb4 . D5 . | C#5 . . . A4 . - -'},
  grotto:{bpm:72,spb:8,chords:'Em A Em A C D B Em',
    mel:'B4 . . E5 G5 . F#5 . | E5 . C#5 . A4 . . . | B4 . E5 . G5 . B5 . | A5 . . . C#5 . - - | C5 . E5 . G5 . E5 . | F#5 . D5 . A4 . D5 . | D#5 . F#5 . B5 . A5 F#5 | E5 . . . - - - -'},
  barrow:{bpm:66,spb:8,chords:'Cm Ab Fm G Cm Ab Bb G',drums:{k:[0],t:[4]},
    mel:'C5 . . . Eb5 . D5 . | C5 . . Ab4 . . G4 . | F4 . Ab4 . C5 . Eb5 . | D5 . . . B4 . - - | G5 . . F5 Eb5 . D5 . | C5 . Eb5 . Ab5 . G5 . | F5 . D5 . Bb4 . D5 . | B4 . . . G4 . - -'},
  isles:{bpm:112,spb:8,chords:'C Am F G C Am Dm G',drums:{k:[0,3,4],h:[1,2,5,6,7],s:[4]},
    mel:'E5 . G5 E5 . C5 . D5 | E5 . . . A4 . C5 . | F5 . A5 F5 . C5 . A4 | B4 . . . D5 . G5 . | E5 . G5 E5 . C5 . G4 | A4 . C5 . E5 . A5 . | F5 . E5 D5 . A4 . D5 | D5 . B4 . G4 . - -'},
  molten:{bpm:128,spb:8,chords:'Em C D B Em C Am B',drums:{k:[0,2,4,6],h:[1,3,5,7],s:[4]},
    mel:'E5 . . E5 G5 . F#5 E5 | C5 . . . G4 . C5 . | D5 . F#5 . A5 . G5 F#5 | D#5 . . . B4 . - - | E5 . G5 . B5 . A5 G5 | C6 . B5 . G5 . E5 . | A5 . G5 . E5 . C5 . | B4 . D#5 . F#5 . B5 .'},
  bramble:{bpm:116,spb:8,chords:'A D A E A D E A',drums:{k:[0,4],h:[2,6]},
    mel:'E5 . C#5 . A4 . C#5 E5 | F#5 . . . A5 . F#5 . | E5 . C#5 . E5 . A5 . | G#5 . . . E5 . B4 . | C#5 . E5 . A5 . C#6 . | B5 . A5 . F#5 . D5 . | B4 . E5 . G#5 . B5 . | A5 . . . - - - -'},
  amber:{bpm:92,spb:8,chords:'Bb Gm Eb F Bb Gm Cm F',drums:{k:[0],h:[4],s:[4]},
    mel:'D5 . F5 . Bb5 . A5 G5 | G5 . . D5 . . Bb4 . | Eb5 . G5 . Bb5 . G5 . | F5 . . . C5 . - - | D5 . Bb4 . F5 . D5 . | G5 . F5 . D5 . Bb4 . | C5 . Eb5 . G5 . F5 Eb5 | F5 . . . - - - -'},
  marsh:{bpm:84,spb:8,chords:'Gm Eb Gm D Gm Cm D Gm',
    mel:'G4 . Bb4 . D5 . . . | Eb5 . D5 . Bb4 . G4 . | D5 . G5 . F5 . D5 . | F#5 . . . A4 . - - | Bb4 . D5 . G5 . A5 . | G5 . Eb5 . C5 . Eb5 . | D5 . F#5 . A5 . F#5 . | G5 . . . - - - -'},
  orchard:{bpm:100,spb:6,chords:'D A Bm G D G A D',
    mel:'F#5 . . E5 D5 . | C#5 . E5 A5 . . | B5 . A5 F#5 . D5 | G5 . . . - - | F#5 . A5 D6 . A5 | B5 . G5 D5 . B4 | C#5 . E5 A5 . G5 | F#5 . . . - -'},
  canyon:{bpm:100,spb:8,chords:'Em D C B Em D C Em',drums:{k:[0,3,4,7],h:[2,6],s:[4]},
    mel:'E5 . . B4 E5 . G5 . | F#5 . . . D5 . A4 . | G4 . C5 . E5 . G5 E5 | D#5 . . . B4 . - - | E5 . G5 . B5 . A5 G5 | F#5 . A5 . D5 . F#5 . | E5 . G5 . C5 . B4 A4 | B4 . . . E5 . - -'},
  mist:{bpm:76,spb:8,chords:'F G F G Dm C Bb C',
    mel:'C5 . . F5 A5 . G5 . | B4 . D5 . G5 . . . | A5 . G5 F5 C5 . A4 . | B4 . . . D5 . - - | F5 . A5 . D6 . A5 . | G5 . E5 . C5 . G4 . | A4 . D5 . F5 . E5 D5 | E5 . . . G5 . - -'},
  thornmere:{bpm:108,spb:8,chords:'Bm G A F# Bm G Em F#',drums:{k:[0,3],t:[5,6],s:[4]},
    mel:'B4 . D5 . F#5 . E5 D5 | D5 . B4 . G4 . B4 . | C#5 . E5 . A5 . G5 F#5 | A#4 . . . C#5 . F#5 . | B5 . A5 . F#5 . D5 . | G5 . F#5 . D5 . B4 . | E5 . G5 . B5 . A5 G5 | F#5 . . . A#4 . - -'},
  crags:{bpm:124,spb:8,chords:'C G Am Em F C Dm G',drums:{k:[0,4],h:[2,6],s:[2,6]},
    mel:'C5 . G5 . . E5 G5 . | D5 . . B4 G4 . D5 . | E5 . A5 . C6 . A5 . | G5 . . . E5 . B4 . | A4 . C5 F5 . A5 G5 F5 | E5 . G5 . C6 . G5 E5 | F5 . D5 . A4 . F5 . | D5 . . . G5 . - -'},
  glen:{bpm:90,spb:8,chords:'G Em C D G Em Am D',drums:{h:[2,6]},
    mel:'D5 . B4 . G4 . B4 D5 | E5 . . . G5 . E5 . | C5 . E5 . G5 . E5 C5 | D5 . . . A4 . - - | B4 . D5 . G5 . B5 . | A5 . G5 . E5 . B4 . | C5 . E5 . A5 . G5 F#5 | G5 . . . D5 . - -'},
  quarry:{bpm:104,spb:8,chords:'Fm Db Eb C Fm Db Bbm C',drums:{k:[0,4],h:[2,6],s:[4]},
    mel:'F4 . Ab4 . C5 . F5 . | Db5 . . C5 Ab4 . F4 . | Eb5 . . G4 Bb4 . Eb5 . | E5 . . . C5 . G4 . | F5 . Eb5 . C5 . Ab4 . | Db5 . F5 . Ab5 . F5 . | Bb4 . Db5 . F5 . Eb5 Db5 | C5 . . . E5 . G5 .'},
  starfall:{bpm:70,spb:8,chords:'Am F C G Am F Dm E',
    mel:'A5 . . . E5 . . C6 | B5 . A5 . F5 . . . | G5 . . . E5 . C5 . | D5 . . . G5 . B4 . | C5 . E5 . A5 . C6 . | A5 . . . F5 . A5 . | F5 . E5 . D5 . A4 . | G#5 . . . B5 . E5 .'},
  moor:{bpm:84,spb:6,chords:'Dm Bb Gm A Dm Bb Gm A',
    mel:'D5 . . F5 E5 D5 | Bb4 . . D5 . . | G4 . Bb4 D5 . G5 | E5 . . . C#5 . | D5 . F5 A5 . D6 | Bb5 . A5 G5 . F5 | E5 . G5 Bb5 . A5 | A5 . . . - -'},
};
for(const id in NEW){const s=NEW[id];s.lv=1;s.lead='triangle';s.lp=2600;const toks=s.mel.replace(/\|/g,' ').trim().split(/\s+/);s.len=toks.length;s.ch=s.chords.split(' ').map(chordNotes);
  s.notes=toks.map((t,i)=>{const n=noteNum(t);if(n===null)return null;let len=1;while(toks[i+len]==='.')len++;return {n,len};});SONGS[id]=s;}

// ---------- each theme's band: lead, second voice, pad, bass, ambience ----------
const BAND={
  title:['pluck','bell','warm','drone','bells'],town:['pluck','flute','warm','walk','town'],meadow:['pluck','flute','warm','walk','birds'],
  woods:['flute','bell','glass','drone','birds'],dunes:['reed','pluck','dark','oct','wind'],crypt:['reed','bell','dark','pulse','drip'],
  frost:['bell','flute','glass','drone','wind'],boss:['brass','reed','dark','pulse',''],miniboss:['brass','reed','dark','pulse',''],
  worldboss:['brass','reed','dark','pulse','crackle'],arena:['brass','chip','dark','pulse',''],keep:['brass','reed','warm','root','town'],
  caves:['bell','flute','glass','drone','drip'],coast:['pluck','flute','warm','walk','waves'],caldera:['brass','reed','dark','oct','crackle'],
  downs:['flute','pluck','warm','walk','birds'],pines:['flute','bell','glass','root','wind'],ruins:['bell','reed','glass','drone','wind'],
  jungle:['pluck','flute','warm','oct','jungle'],crystal:['bell','flute','glass','drone','bells'],glacier:['bell','flute','glass','drone','wind'],
  dusk:['reed','bell','dark','drone','night'],storm:['brass','reed','dark','pulse','wind'],
  capital:['brass','pluck','warm','walk','town'],fen:['flute','bell','glass','drone','night'],heights:['flute','pluck','warm','walk','wind'],
  farms:['reed','pluck','warm','oct','birds'],barrens:['reed','brass','dark','pulse','wind'],grotto:['bell','flute','glass','drone','drip'],
  barrow:['reed','bell','dark','drone','drip'],isles:['pluck','bell','warm','walk','waves'],molten:['brass','reed','dark','oct','crackle'],
  bramble:['flute','pluck','warm','walk','birds'],amber:['reed','pluck','warm','walk','birds'],marsh:['flute','bell','glass','drone','night'],
  orchard:['pluck','flute','warm','root','birds'],canyon:['pluck','reed','warm','oct','wind'],mist:['bell','flute','glass','drone','brook'],
  thornmere:['reed','flute','dark','oct','night'],crags:['brass','flute','warm','walk','wind'],glen:['flute','pluck','warm','walk','brook'],
  quarry:['reed','chip','dark','oct','clank'],starfall:['bell','flute','glass','drone','bells'],moor:['reed','bell','dark','drone','night'],
};
for(const id in SONGS){const b=BAND[id]||['pluck','bell','warm','root',''];SONGS[id].band={lead:b[0],alt:b[1],pad:b[2],bass:b[3],amb:b[4]};}

// ---------- every map its own theme (dungeon floors share their dungeon's) ----------
const ZM={capital:'capital',fen:'fen',heights:'heights',farms:'farms',barrens:'barrens',grotto1:'grotto',grotto2:'grotto',grotto3:'grotto',
  barrow1:'barrow',barrow2:'barrow',isles:'isles',molten1:'molten',molten2:'molten',molten3:'molten',bramble:'bramble',amber:'amber',
  marsh:'marsh',orchard:'orchard',canyon:'canyon',mist:'mist',thornmere:'thornmere',crags:'crags',glen:'glen',quarry:'quarry',
  starfall:'starfall',moor:'moor',downs:'downs',ridge:'pines',ruins:'ruins',jungle:'jungle',steppe:'crystal',glacier:'glacier',dusk:'dusk',peaks:'storm'};
function applyZones(){if(typeof ZONES==='undefined')return;for(const z in ZM)if(ZONES[z]&&SONGS[ZM[z]])ZONES[z].music=ZM[z];}
applyZones();setTimeout(applyZones,0); // after any later script that sets zone music

// ---------- the band ----------
const ctxOK=()=>AU.ctx&&AU.mus;
// everything the new band plays goes through one trim, so the music sits at about the old loudness
const M3_TRIM=.45;function trim(){const c=AU.ctx;if(!AU.mT||AU.mT.c!==c){const g=c.createGain();g.gain.value=M3_TRIM;g.connect(AU.mus);AU.mT={c,g};}return AU.mT.g;}
function bus(pan){const c=AU.ctx;if(!pan||!c.createStereoPanner)return trim();
  if(!AU.mBus||AU.mBus.c!==c){const mk=v=>{const p=c.createStereoPanner();p.pan.value=v;p.connect(trim());return p;};AU.mBus={c,L:mk(-.38),R:mk(.38),l:mk(-.75),r:mk(.75)};}
  return pan<-.5?AU.mBus.l:pan<0?AU.mBus.L:pan>.5?AU.mBus.r:AU.mBus.R;}
// one played note: oscillators -> lowpass -> envelope -> (panned) music bus, with an optional echo send
function voice(o){const c=AU.ctx,t=o.t,d=Math.max(.04,o.dur),a=o.a||.01,v=Math.max(.0002,o.vol),rel=o.rel||.12;
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);
  if(o.dec)g.gain.setTargetAtTime(v*(o.sus??.5),t+a,o.dec/3);g.gain.setTargetAtTime(.0001,t+d,rel/3);
  let head=g;if(o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.Q.value=o.q||.7;const top=Math.min(12000,o.lp*(o.lpEnv||1));
    f.frequency.setValueAtTime(top,t);if(o.lpEnv&&o.lpEnv!==1)f.frequency.setTargetAtTime(o.lp,t+.005,o.lpT||.08);f.connect(g);head=f;}
  const end=t+d+rel+.08,oscs=[];
  for(const [type,det,mul] of o.osc){const s=c.createOscillator(),fr=o.f*(mul||1);s.type=type;s.frequency.setValueAtTime(fr*(o.bend?o.bend.k:1),t);if(det)s.detune.value=det;
    if(o.bend)s.frequency.exponentialRampToValueAtTime(fr,t+o.bend.t);
    s.connect(head);s.start(t);s.stop(end);oscs.push(s);}
  if(o.vib&&d>.3){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.f*.007,t+Math.min(.5,d*.6));
    l.connect(lg);for(const s of oscs)lg.connect(s.frequency);l.start(t);l.stop(end);}
  g.connect(o.dest||bus(o.pan||0));if(o.send)g.connect(AU.dly);}
// a soft noise swell (wind, waves, breath)
function swell(o){const c=AU.ctx,t=o.t,s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;const f=c.createBiquadFilter();f.type=o.ft||'bandpass';f.Q.value=o.q||.6;
  f.frequency.setValueAtTime(o.f,t);if(o.f2)f.frequency.linearRampToValueAtTime(o.f2,t+o.dur*.5);if(o.f3)f.frequency.linearRampToValueAtTime(o.f3,t+o.dur);
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.vol,t+(o.a||o.dur*.4));g.gain.linearRampToValueAtTime(.0001,t+o.dur);
  s.connect(f);f.connect(g);g.connect(bus(o.pan||0));s.start(t,Math.random()*.5);s.stop(t+o.dur+.05);}
const hz=n=>440*Math.pow(2,(n-69)/12);
// the instruments
function inst(kind,n,t,dur,vol,pan,s,send){const f=hz(n),o={f,t,dur,vol,pan,send};
  switch(kind){
    case 'pluck':Object.assign(o,{osc:[['triangle',0],['sawtooth',5]],lp:1800,lpEnv:3.2,lpT:.09,a:.004,dec:.35,sus:.28,rel:.22,vol:vol*1.15});break;
    case 'flute':Object.assign(o,{osc:[['sine',0],['triangle',4]],lp:3200,a:.045,dec:.25,sus:.8,rel:.12,vib:true});
      if(dur>.12)swell({t,dur:.09,f:f*2.2,q:2.5,vol:vol*.22,a:.015,pan});break;
    case 'bell':Object.assign(o,{osc:[['sine',0]],a:.003,dec:.7,sus:.18,rel:.6,dur:Math.max(dur,.5),vol:vol*1.1,send:true});
      voice({f,t,dur:.18,vol:vol*.28,pan,osc:[['sine',0,2.76]],a:.002,dec:.15,sus:.1,rel:.15});break;
    case 'reed':Object.assign(o,{osc:[['sawtooth',-5],['square',6]],lp:1350,q:1.2,a:.03,dec:.3,sus:.75,rel:.1,vib:true,vol:vol*.7});break;
    case 'brass':Object.assign(o,{osc:[['sawtooth',-7],['sawtooth',7]],lp:1900,lpEnv:.3,lpT:.06,a:.035,dec:.3,sus:.8,rel:.12,vib:true,vol:vol*.72});break;
    default:Object.assign(o,{osc:[[s&&s.lead||'square',0]],lp:s&&s.lp||2000,a:.012,rel:.06,vol:vol*.9});}
  voice(o);}
function pad(kind,ch,t,dur){const P={warm:{osc:[['sawtooth',-9],['sawtooth',9]],lp:850,vol:.016},glass:{osc:[['sine',0],['triangle',7]],lp:3000,vol:.024},
  dark:{osc:[['sawtooth',-12],['sawtooth',12]],lp:430,vol:.03}}[kind];if(!P)return;
  ch.forEach((n,i)=>voice({f:hz(n+12),t,dur:dur*.98,vol:P.vol,osc:P.osc,lp:P.lp,a:Math.min(.6,dur*.3),rel:.5,pan:i===0?-.3:i===2?.3:0}));}
function bassNote(n,t,dur,vol){voice({f:hz(n),t,dur,vol,osc:[['triangle',0],['sine',0,.5]],lp:650,a:.008,dec:.25,sus:.7,rel:.08});}
function kick(t,v){const c=AU.ctx,o=c.createOscillator(),g=c.createGain();
  o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.14);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.38*v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.22);
  o.connect(g);g.connect(trim());o.start(t);o.stop(t+.25);}
function snare(t,v){noise({dest:trim(),ft:'bandpass',f:1900,dur:.13,vol:.1*v,q:.8,t});voice({f:190,t,dur:.05,vol:.08*v,osc:[['triangle',0]],a:.002,rel:.05});}
function hat(t,v,pan){noise({dest:bus(pan||.4),f:8000,dur:.03,vol:.05*v,t});}
function tom(t,v){const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(85,t+.22);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.26*v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g);g.connect(bus(-.3));o.start(t);o.stop(t+.32);}
function crash(t){noise({dest:trim(),f:5000,dur:1.3,vol:.06,t});}
// a voice a third to a sixth under the tune, always a tone of the chord
function under(n,ch){let best=null,bd=99;for(const c of ch)for(let o=-12;o<=36;o+=12){const v=c+o,gap=n-v;if(gap>=3&&gap<=9){const d=Math.abs(gap-4);if(d<bd){bd=d;best=v;}}}return best;}
// the map's ambience, quiet, under the music
function ambient(kind,i,pos,t,sd,s){const bar=Math.floor(i/s.spb),R=Math.random;
  switch(kind){
    case 'birds':if(R()<.035){const f=2400+R()*1800,pan=R()<.5?-.8:.8,k=2+(R()*3|0);for(let j=0;j<k;j++)voice({f,t:t+j*.075,dur:.05,vol:.012,osc:[['sine',0]],a:.005,rel:.03,pan,bend:{t:.05,k:.8}});}break;
    case 'wind':if(pos===0&&bar%2===0)swell({t,dur:sd*s.spb*2.2,f:380,f2:900,f3:420,q:.7,vol:.03,pan:R()<.5?-.4:.4});break;
    case 'drip':if(R()<.03){const f=1300+R()*1100;voice({f,t,dur:.05,vol:.022,osc:[['sine',0]],a:.002,rel:.06,send:true,pan:R()*1.6-.8,bend:{t:.04,k:.6}});}break;
    case 'waves':if(pos===0&&bar%4===0)swell({t,dur:sd*s.spb*3.6,ft:'lowpass',f:350,f2:1300,f3:300,q:.4,vol:.05,a:sd*s.spb*1.4});break;
    case 'brook':if(pos===0)swell({t,dur:sd*s.spb*1.1,f:2600,q:.5,vol:.009,a:sd*2});if(R()<.05)voice({f:1800+R()*1500,t,dur:.04,vol:.012,osc:[['sine',0]],a:.002,rel:.04,pan:R()*1.4-.7,bend:{t:.03,k:.7}});break;
    case 'night':if(pos%2===0&&R()<.6){const pan=R()<.5?-.7:.7;for(let j=0;j<3;j++)voice({f:4300,t:t+j*.035,dur:.015,vol:.006,osc:[['sine',0]],a:.002,rel:.01,pan});}
      if(R()<.02)for(let j=0;j<2;j++)voice({f:170,t:t+j*.16,dur:.09,vol:.03,osc:[['triangle',0]],lp:600,a:.01,rel:.05,pan:-.5,bend:{t:.08,k:1.3}});break;
    case 'crackle':if(R()<.3)noise({dest:bus(R()<.5?-.6:.6),f:2500+R()*3000,dur:.008+R()*.015,vol:.018+R()*.02,t:t+R()*sd});
      if(pos===0&&bar%4===0)swell({t,dur:sd*s.spb*2,ft:'lowpass',f:120,f2:200,f3:110,q:.5,vol:.05});break;
    case 'bells':if(R()<.045){const ch=s.ch[bar%s.ch.length],n=ch[(R()*3)|0]+36;voice({f:hz(n),t,dur:.5,vol:.012,osc:[['sine',0]],a:.003,dec:.4,sus:.1,rel:.5,send:true,pan:R()*1.6-.8});}break;
    case 'town':if(R()<.02){const pan=R()<.5?-.8:.8;for(let j=0;j<2;j++)voice({f:2800+R()*900,t:t+j*.08,dur:.05,vol:.01,osc:[['sine',0]],a:.004,rel:.03,pan});}
      if(pos===0&&bar%8===0){const n=s.ch[bar%s.ch.length][0]+24;voice({f:hz(n),t,dur:1.4,vol:.014,osc:[['sine',0],['sine',0,2.4]],a:.004,dec:.9,sus:.2,rel:1,send:true,pan:-.6});}break;
    case 'jungle':ambient('birds',i,pos,t,sd,s);if(R()<.04)voice({f:900+R()*300,t,dur:.12,vol:.012,osc:[['triangle',0]],a:.01,rel:.06,pan:.7,bend:{t:.1,k:1.5}});break;
    case 'clank':if(R()<.03){const f=520+R()*300;[1,2.4,4.1].forEach((r,j)=>voice({f:f*r,t,dur:.4-j*.1,vol:.012*(1-j*.25),osc:[['sine',0]],a:.002,dec:.25,sus:.1,rel:.3,send:true,pan:R()<.5?-.7:.7}));}break;}}

// ---------- one step of the song ----------
AU.cyc=0;AU._pi=null;
{const _mp=musicPlay;musicPlay=function(id){const same=AU.song&&AU.song===SONGS[id];_mp.apply(this,arguments);if(!same){AU.cyc=0;AU._pi=null;}};}
musicStep=function(s,i,t,sd){if(!ctxOK())return;
  if(i===0&&AU._pi!==null&&AU._pi!==0)AU.cyc=(AU.cyc||0)+1;AU._pi=i;
  const B=s.band||{lead:'chip',pad:'warm',bass:'root'},spb=s.spb,pos=i%spb,bar=Math.floor(i/spb),ch=s.ch[bar%s.ch.length],half=spb===6?3:4,
    part=(AU.cyc||0)%4,lastBar=i>=s.len-spb,m=s.notes[i];
  if(s.swing&&pos%2===1)t+=sd*s.swing;
  const lv=s.lv||1,breakdown=part===3;
  // the tune
  if(m){const dur=m.len*sd*.95+.05;
    if(!breakdown){const lift=part===2&&m.n<=76?12:0;inst(B.lead,m.n+lift,t,dur,.15*lv*(lift?.8:1),part===1?-.25:0,s,true);
      if(part===1){const h=under(m.n,ch);if(h)inst(B.alt,h,t,dur,.07*lv,.45,s,false);}
      if(part===2&&lift)inst(B.alt,m.n,t,dur,.05*lv,.5,s,false);}
    else inst(B.alt,m.n,t,dur,.1*lv,0,s,true);}
  // the pad
  if(pos===0)pad(B.pad,ch,t,sd*spb);
  // the bass
  const r=ch[0]-12,last=pos===spb-1;
  switch(breakdown?'drone':B.bass){
    case 'walk':{const pat=spb===6?[r,null,r+7,null,r+12,null]:[r,null,r+7,null,r+12,null,r+7,null];if(pat[pos]!=null)bassNote(pat[pos],t,sd*1.8,.2);break;}
    case 'oct':if(pos%2===0)bassNote(pos%4===0?r:r+12,t,sd*.9,.19);break;
    case 'pulse':bassNote(r,t,sd*.6,pos%2?.12:.2);break;
    case 'drone':if(pos===0)bassNote(r,t,sd*spb*.98,.18);break;
    default:if(pos===0||pos===half)bassNote(r,t,sd*half*.9,.22);}
  // an arpeggio on the second pass and the lifted one (and always where the old theme had one)
  if((s.arp||part===1||part===2||breakdown)&&pos%2===1)inst(breakdown?'bell':'pluck',ch[(pos>>1)%3]+24,t,sd*.9,.032,(pos>>1)%2?-.5:.5,s,true);
  // drums
  if(s.drums){const d=s.drums,full=!breakdown;
    if(i===0&&AU.cyc>0&&part!==3)crash(t);
    if(full&&d.k&&d.k.includes(pos))kick(t,1);
    if(d.h&&d.h.includes(pos))hat(t,pos%2?1:.7,breakdown?-.4:.4);
    if(full&&d.s&&d.s.includes(pos))snare(t,1);
    if(full&&d.t&&d.t.includes(pos))tom(t,1);
    if(full&&lastBar&&pos>=half)snare(t,.5+.5*(pos-half)/(spb-half));}
  // the map's ambience
  if(B.amb)try{ambient(B.amb,i,pos,t,sd,s);}catch(e){}
};
})();
