"use strict";
/* ================= other players' skills look like the real thing (user request) =================
   Before, another hero's skill showed only its name and a stand-in ring, slash or ball (js/sharefx.js scShow).
   Now, when you use a skill, the effects it draws (the fx entries: shapes, colours, timing, the projectiles it fires and
   the sounds it plays) are recorded and sent with the skill (sc entries), and the others replay exactly those, on you
   and on the monsters you aimed at. Effects that come a moment later (a second strike, an arrow landing) follow as
   small extra entries. Nothing here touches damage: it is only what is drawn and heard.
   Their damage numbers: crits now show as crits (gold and bigger); other players' numbers stay a little smaller and
   lighter than your own so yours still stand out.
   Settings > Other players' effects: Full (the real effects), Simple (the old name + ring) or Off (no effects or
   numbers from others). With more than 8 heroes nearby, Full plays as Simple. */
const OFX={cap:null,crit:false,bytes:4400,mute:0};
// effects that read your own hero directly when drawn (they would show on the watcher instead): never sent
const OFX_SKIP=new Set(['lvl','bw2Aggro','hxDrain','vcRibbon','warn','critburst','killburst']); // (crits and kills are shown from the hits)
const ofxMode=()=>{const m=(typeof SETS!=='undefined'&&SETS.ofx)||'full';if(m!=='full')return m;
  // (only a big crowd plays Simple. It used to also drop to Simple while the battle smoother had stepped down, but a phone
  //  that stalled once (a black flash) could stay there for a long while and lose everyone's effects; the effect cap in
  //  js/battlesmooth.js already keeps a busy screen in check)
  const crowd=typeof PCROWD!=='undefined'&&PCROWD.near>8;return crowd?'simple':'full';};

/* ---- recording what a skill draws ---- */
const r1=v=>Math.round(v*10)/10;
function ofxRef(v){if(v===P)return '§p';if(v&&typeof v==='object'&&Number.isInteger(v.idx)&&mobs[v.idx]===v)return '§m'+v.idx;return undefined;}
function ofxVal(v,d){if(typeof v==='number')return Number.isFinite(v)?r1(v):undefined;if(typeof v==='string')return v.length<=40?v:undefined;if(typeof v==='boolean')return v;
  if(Array.isArray(v)){if(d>1||v.length>24)return undefined;const o=[];for(const x of v){const y=ofxVal(x,d+1);if(y===undefined)return undefined;o.push(y);}return o;}
  if(v&&typeof v==='object'){const r=ofxRef(v);if(r)return r;if(d<1&&Number.isFinite(v.x)&&Number.isFinite(v.y))return {x:r1(v.x),y:r1(v.y)};}
  return undefined;}
// one fx entry as plain data; its start time becomes an offset (T) from now; null when it cannot travel
function ofxSer(f){if(!f||typeof f.k!=='string'||OFX_SKIP.has(f.k))return null;const o={};
  for(const k in f){const v=f[k];if(typeof v==='function')return null;if(k==='t0'){o.T=Math.round(Math.max(-.2,Math.min(3,(v||now)-now))*100)/100;continue;}
    if(k==='o'){const r=ofxRef(v);if(r)o.o=r;continue;}const y=ofxVal(v,0);if(y!==undefined)o[k]=y;}
  if(!Number.isFinite(f.dur))return null;return o;}
function ofxShotSer(s){const to=ofxRef(s.to)||(s.to&&Number.isFinite(s.to.x)?{x:r1(s.to.x),y:r1(s.to.y)}:null);if(!to)return null;
  return {S:1,x:r1(s.x),y:r1(s.y),to,kind:typeof s.kind==='string'?s.kind:'orb',col:typeof s.col==='string'?s.col:'#ffffff'};}
// run fn while recording into session ses; returns what fn returns
function ofxRun(ses,fn,self,args){const prev=OFX.cap,f0=fx,n0=fx.length,s0=shots.length,st=window.setTimeout;OFX.cap=ses;
  window.setTimeout=function(cb,ms,...r){if(typeof cb!=='function'||now-ses.t0>3)return st.call(window,cb,ms,...r);
    return st.call(window,()=>{ofxLater(ses,()=>cb(...r));},ms);};
  try{return fn.apply(self,args||[]);}
  finally{window.setTimeout=st;OFX.cap=prev;
    try{const nf=fx===f0?fx.slice(n0):[];for(const f of nf){const s=ofxSer(f);if(s)ses.items.push(s);}
      for(const s of shots.slice(s0)){if(s.hostile)continue;const z=ofxShotSer(s);if(z)ses.items.push(z);
        const hit=s.onHit;if(typeof hit==='function')s.onHit=function(){return ofxLater(ses,()=>hit.apply(this,arguments));};}}catch(e){}}}
// a part of the skill that runs later (a timer, an arrow landing): recorded and sent as its own small entry
function ofxLater(ses,fn){if(OFX.cap||now-ses.t0>3)return fn();const before=ses.items.length,sb=ses.snd.length;let r;try{r=ofxRun(ses,fn);}finally{try{ofxFlush(ses,before,sb);}catch(e){}}return r;}
function ofxFlush(ses,from,sb){const items=ses.items.slice(from),snd=ses.snd.slice(sb||0);if((!items.length&&!snd.length)||!NET.room)return;
  // (v2.3.546) a fast skill (Hundred Palms: many hits in a moment) used to send one entry per hit, and the newest 8
  // pushed out the first one (with its cast sound) before it went out. While this skill's last entry has not been sent
  // yet, the new part joins it instead
  const L=ses.last,rn=performance.now()/1000;
  if(L&&L.rt>(NET.sentRt||0)&&NET.sc.includes(L.e)){const dt=Math.round(Math.max(0,rn-L.rt)*100)/100; // (kept in time: later parts start later)
    const m={...L.e,f:[...(L.e.f||[]),...items.map(f=>f.S?f:{...f,T:Math.min(3,(+f.T||0)+dt)})].slice(0,40)};
    if(snd.length)m.s=[...(L.e.s||[]),...snd.map(n=>({...n,d:r3(Math.min(3,(+n.d||0)+dt))}))].slice(0,OFX_NOTES);NET.sc[NET.sc.indexOf(L.e)]=m;L.e=m;ofxTrim();NET.lastSent='';NET.sendT=0;return;}
  const e={i:++NET.scId,k:ses.k,c:1,f:items,...(snd.length?{s:snd}:{})};ofxPush(e);ses.last={e,rt:rn};}
// keep the skill list small: only the newest entries keep their effects, under a byte budget (the server takes 12 KB a player)
function ofxPush(e){NET.sc=[...(NET.sc||[]),e].slice(-8);ofxTrim();NET.lastSent='';NET.sendT=0;}
function ofxTrim(){let tot=0;for(let i=NET.sc.length-1;i>=0;i--){const e=NET.sc[i];if(!e.f&&!e.s)continue;const b=JSON.stringify(e.f||0).length+JSON.stringify(e.s||0).length;
    if(tot+b>OFX.bytes){NET.sc[i]={...e};delete NET.sc[i].f;delete NET.sc[i].s;}else tot+=b;}}
// sounds the skill plays while recording: every note (tone/noise) it plays, with its timing, so the others hear exactly it.
// Not the sounds of what the hit caused (a kill, a crit, a rare drop, a coin, a hit): those come with the hits.
// The class's cast sound (sfx 'skill', js/wardensnd.js and friends, some built from their own audio nodes) travels as w:1 and is played by name.
const OFX_SND_SKIP=/^(kill|crit|rare|coin|click|loot|level|lvl|hit|zap|pick|drop|gold|quest|ding|pop|ping)/i,OFX_NOTES=24;
{const _sfxO=sfx;sfx=function(n){const s=OFX.cap;if(!s||typeof n!=='string')return _sfxO.apply(this,arguments);
  const quiet=n==='skill'||OFX_SND_SKIP.test(n);if(n==='skill')s.w=1;if(quiet)OFX.mute++;try{return _sfxO.apply(this,arguments);}finally{if(quiet)OFX.mute--;}};}
const r3=v=>typeof v==='number'?Math.round(v*1000)/1000:v;
function ofxNote(kind,o){const s=OFX.cap;if(!s||OFX.mute||!o||o.dest||s.snd.length>=OFX_NOTES||typeof AU==='undefined'||!AU.ctx)return;
  const c=AU.ctx.currentTime,n={n:kind,d:r3(Math.max(0,Math.min(3,(o.t??c)-c)))};
  for(const k of ['type','f','f2','slide','dur','a','vol','lp','send','ft','q'])if(o[k]!==undefined&&(typeof o[k]!=='number'||Number.isFinite(o[k])))n[k]=r3(o[k]);s.snd.push(n);}
{const _t=tone,_n=noise;tone=function(o){ofxNote(0,o);return _t.apply(this,arguments);};noise=function(o){ofxNote(1,o);return _n.apply(this,arguments);};}
// leaping skills (Anvil Drop, Shadow Hop, Hammer Leap, Guardian Swap) draw their effect on landing: record that too
if(typeof mvJump==='function'){const _mj=mvJump;mvJump=function(x,y,o){const ses=OFX.cap;
  if(ses&&o&&typeof o.land==='function'){ses.jump=1;const land=o.land;o={...o,land:function(){return ofxLater(ses,()=>land.apply(this,arguments));}};}
  return _mj.call(this,x,y,o);};}
// record fn as skill id; put the effects and sounds on the sc entry it sent
function ofxCapture(id,fn,self,args){if(!NET.room||OFX.cap)return fn.apply(self,args);
  const ses={k:id,t0:now,items:[],snd:[]},i0=NET.scId;let r;
  try{r=ofxRun(ses,fn,self,args);}
  finally{try{const e=NET.sc&&NET.sc.find(x=>x.i>i0&&x.k===id&&!x.c);
      if(e&&(ses.items.length||ses.snd.length||ses.jump||ses.w)){const j=NET.sc.indexOf(e);
        NET.sc[j]={...e,f:ses.items.slice(0,40),...(ses.snd.length?{s:ses.snd.slice()}:{}),...(ses.w?{w:1}:{})};ses.last={e:NET.sc[j],rt:performance.now()/1000};ofxTrim();NET.lastSent='';NET.sendT=0;}
      ses.items=[];ses.snd=[];}catch(err){}}
  return r;}
// every skill, outermost (after every other file has added its look)
function ofxWrap(){for(const id of Object.keys(SKILLS)){const sk=SKILLS[id];if(!sk||typeof sk.run!=='function'||sk.__ofx)continue;const run=sk.run;
  sk.run=function(){return ofxCapture(id,run,this,arguments);};sk.__ofx=1;}}
addEventListener('load',()=>{try{ofxWrap();}catch(e){}
  try{if(typeof castNow==='function'){const _cn=castNow;castNow=function(id){return ofxCapture(id,_cn,this,arguments);};}}catch(e){}});

/* ---- playing another hero's recorded effects ---- */
function ofxProxy(o){if(o.__px)return o.__px;const p={get x(){return o.rx!==undefined?o.rx:o.x;},get y(){return o.ry!==undefined?o.ry:o.y;},get face(){return o.face;},
  get cls(){return o.cls;},get name(){return o.n;},get back(){return o.back;},get rx(){return this.x;},get ry(){return this.y;},d:{size:14}};o.__px=p;return p;}
function ofxDeref(v,o){if(typeof v==='string'&&v[0]==='§'){if(v==='§p')return ofxProxy(o);const m=mobs[+v.slice(2)];return m||null;}
  if(Array.isArray(v))return v.map(x=>ofxDeref(x,o));return v;}
function ofxPlay(o,list){for(const it of list||[]){try{if(!it||typeof it!=='object')continue;
    if(it.S){const to=ofxDeref(it.to,o);if(!to)continue;const [x,y]=scPos(o),from=Math.hypot(it.x-x,it.y-y)<60?{x,y}:{x:it.x,y:it.y};
      shoot(from,to,it.kind,it.col,()=>{},true);continue;}
    if(typeof it.k!=='string'||OFX_SKIP.has(it.k))continue;const f={};let bad=false;
    for(const k in it){if(k==='T'){f.t0=now+(+it.T||0);continue;}if(k==='o'){const r=ofxDeref(it.o,o);if(r)f.o=r===ofxProxy(o)?o:r;continue;}
      const v=ofxDeref(it[k],o);if(v===null){bad=true;break;}f[k]=v;}
    if(bad||!Number.isFinite(f.dur)||f.dur>8)continue;if(!('t0' in f))f.t0=now;fx.push(f);}catch(e){}}}
// their sounds, if they are near: the cast sound by name, then each note at its time (a touch softer than your own)
function ofxSounds(e){if(typeof AU==='undefined'||!AU.ctx||!AU.sfx)return;const c=AU.ctx.currentTime;
  if(e.w===1){try{if(typeof WD_SND!=='undefined'&&typeof WD_SND[e.k]==='function')WD_SND[e.k](c);else sfx('skill');}catch(err){}}
  if(Array.isArray(e.s))for(const n of e.s.slice(0,OFX_NOTES)){try{if(!n||typeof n!=='object')continue;const o={t:c+Math.max(0,Math.min(3,+n.d||0))};
      for(const k of ['type','f','f2','slide','dur','a','vol','lp','send','ft','q'])if(n[k]!==undefined)o[k]=n[k];
      if(!(o.dur>0&&o.dur<4)||(o.f!==undefined&&!(o.f>0&&o.f<20000))||(o.f2!==undefined&&!(o.f2>0&&o.f2<20000)))continue;
      if(o.type!==undefined&&!['sine','square','sawtooth','triangle'].includes(o.type))continue;if(o.ft!==undefined&&!['lowpass','highpass','bandpass','notch','lowshelf','highshelf','peaking','allpass'].includes(o.ft))continue;
      o.vol=Math.min(.8,Math.max(0,+o.vol||.3))*.85;(n.n===1?noise:tone)(o);}catch(err){}}
  if(Array.isArray(e.sn))for(const n of e.sn.slice(0,6))if(typeof n==='string')sfx(n);} // (older clients sent sound names)
{const _scShowO=scShow;scShow=function(o,e,sk){const mode=ofxMode();if(mode==='off')return;
  const [x,y]=scPos(o),near=scNear(x,y),has=e&&(e.s||e.w||e.sn);
  if(mode==='full'&&e&&(Array.isArray(e.f)||has)){
    if(Array.isArray(e.f))ofxPlay(o,e.f);
    else if(!e.c){OFX.quiet=1;try{_scShowO.apply(this,arguments);}finally{OFX.quiet=0;}}
    if(near)ofxSounds(e);return;}
  if(e&&e.c)return; // a later part of a skill: nothing more to show in Simple
  return _scShowO.apply(this,arguments);};}
// the stand-in look stays quiet when the real sound plays
{const _sfxQ=sfx;sfx=function(n){if(OFX.quiet)return;return _sfxQ.apply(this,arguments);};}

/* ---- damage numbers: crits travel with the hit; the others' numbers look like yours, a little smaller and lighter ---- */
{const _hmO=hurtMob;hurtMob=function(m,dmg,crit,kind){const was=OFX.crit,wm=OFX.mag;OFX.crit=!!crit;OFX.mag=kind==='mag';try{return _hmO.apply(this,arguments);}finally{OFX.crit=was;OFX.mag=wm;}};}
{const _shO=sendHit;sendHit=function(m,d,sl,ex){if(d>0&&(OFX.crit||OFX.mag))ex={...(ex||{}),...(OFX.crit?{c:1}:{}),...(OFX.mag?{g:1}:{})};return _shO.call(this,m,d,sl,ex);};}
{const _vhO=showHit;showHit=function(m,d){const r=_vhO.apply(this,arguments);try{if(OFX.crit&&NET.vh&&NET.vh.length){const l=NET.vh[NET.vh.length-1];if(l&&l.m===m.idx&&l.d===d)l.c=1;}if(OFX.mag&&NET.vh&&NET.vh.length){const l=NET.vh[NET.vh.length-1];if(l&&l.m===m.idx&&l.d===d)l.g=1;}}catch(e){}return r;};}
// the sound of another hero's hit, like your own: their weapon's hit, a zap for magic, the crit sound for a crit
function otherHitSound(o,crit,mag){if(ofxMode()==='off')return;if(crit)return sfx('crit');if(mag)return sfx('zap');
  const w=o&&o.wid&&ITEMS[o.wid],t=w&&w.wt;sfx(t==='sword'||t==='axe'?'hitBlade':t==='bow'?'hitArrow':'hitBlunt');}
function otherDmgText(m,dmg,crit){const mode=ofxMode();if(mode==='off')return;const y=m.y-m.d.size;
  if(crit){texts.push({x:m.x,y:y-12,txt:fmt(dmg),col:'#ffe08a',size:21,t0:now,dur:.95,burst:1,vx:(Math.random()<.5?-1:1)*rnd(30,70),vy:rnd(90,140)});
    if(mode==='full')fx.push({k:'critburst',x:m.x,y,t0:now,dur:.3});return;}
  const sh=m.d&&m.d.hp?dmg/m.d.hp:0;floatT(m.x,y-8,fmt(dmg),sh>.25?'#f4e2b8':'#cfe0ff',13+Math.min(6,Math.round(sh*26)));}

/* ---- Settings: Other players' effects ---- */
{const _setsO=PANELS.settings;PANELS.settings=function(){let h=_setsO.apply(this,arguments);
  const th=typeof LANG!=='undefined'&&LANG==='th',cur=(typeof SETS!=='undefined'&&SETS.ofx)||'full';
  const row=`<div class="setrow"><div class="grow"><div class="nm">${th?'เอฟเฟกต์ของผู้เล่นอื่น':"Other players' effects"}</div><div class="ds">${th?'เต็ม: เห็นสกิลจริงและตัวเลขดาเมจของคนอื่น · ง่าย: แค่ชื่อสกิลและวง · ปิด: ไม่แสดง (คนเยอะจะเป็นแบบง่ายเอง)':'Full: their real skill effects and damage numbers · Simple: just the skill name and a ring · Off: none (crowds switch to Simple by themselves)'}</div></div>`+
    seg('setofx',cur,[['full',th?'เต็ม':'Full'],['simple',th?'ง่าย':'Simple'],['off',th?'ปิด':'Off']])+`</div>`;
  const at=h.indexOf('<div class="setrow"><div class="grow"><div class="nm">Weather and seasons');return at<0?h+row:h.slice(0,at)+row+h.slice(at);};}
PANEL_ACTS.setofx=v=>{SETS.ofx=['full','simple','off'].includes(v)?v:'full';saveSets();refreshPanel();};
