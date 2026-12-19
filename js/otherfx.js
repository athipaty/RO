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
const OFX={cap:null,crit:false,bytes:3800};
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
function ofxLater(ses,fn){if(OFX.cap||now-ses.t0>3)return fn();const before=ses.items.length;let r;try{r=ofxRun(ses,fn);}finally{try{ofxFlush(ses,before);}catch(e){}}return r;}
function ofxFlush(ses,from){const items=ses.items.slice(from);if(!items.length||!NET.room)return;
  ofxPush({i:++NET.scId,k:ses.k,c:1,f:items});}
// keep the skill list small: only the newest entries keep their effects, under a byte budget (the server takes 12 KB a player)
function ofxPush(e){NET.sc=[...(NET.sc||[]),e].slice(-8);ofxTrim();NET.lastSent='';NET.sendT=0;}
function ofxTrim(){let tot=0;for(let i=NET.sc.length-1;i>=0;i--){const e=NET.sc[i];if(!e.f)continue;const b=JSON.stringify(e.f).length;
    if(tot+b>OFX.bytes){NET.sc[i]={...e};delete NET.sc[i].f;}else tot+=b;}}
// sounds the skill plays while recording
// (not the sounds of what the hit caused: a kill, a crit, a rare drop, a coin, a hit; those come with the hits)
const OFX_SND_SKIP=/^(kill|crit|rare|coin|click|loot|level|lvl|hit|zap|pick|drop|gold|quest|ding)/i;
{const _sfxO=sfx;sfx=function(n){const s=OFX.cap;if(s&&typeof n==='string'&&!OFX_SND_SKIP.test(n)&&s.snd.length<6&&!s.snd.includes(n))s.snd.push(n);return _sfxO.apply(this,arguments);};}
// leaping skills (Anvil Drop, Shadow Hop, Hammer Leap, Guardian Swap) draw their effect on landing: record that too
if(typeof mvJump==='function'){const _mj=mvJump;mvJump=function(x,y,o){const ses=OFX.cap;
  if(ses&&o&&typeof o.land==='function'){ses.jump=1;const land=o.land;o={...o,land:function(){return ofxLater(ses,()=>land.apply(this,arguments));}};}
  return _mj.call(this,x,y,o);};}
// every skill, outermost (after every other file has added its look): record its run and put the effects on its sc entry
function ofxWrap(){for(const id of Object.keys(SKILLS)){const sk=SKILLS[id];if(!sk||typeof sk.run!=='function'||sk.__ofx)continue;const run=sk.run;
  sk.run=function(){if(!NET.room||OFX.cap)return run.apply(this,arguments);
    const ses={k:id,t0:now,items:[],snd:[]},i0=NET.scId;let r;
    try{r=ofxRun(ses,run,this,arguments);}
    finally{try{const e=NET.sc&&NET.sc.find(x=>x.i>i0&&x.k===id);
        if(e&&(ses.items.length||ses.snd.length||ses.jump)){const j=NET.sc.indexOf(e);NET.sc[j]={...e,f:ses.items.slice(0,40),...(ses.snd.length?{sn:ses.snd}:{})};ofxTrim();NET.lastSent='';NET.sendT=0;}
        ses.items=[];}catch(err){}}
    return r;};sk.__ofx=1;}}
addEventListener('load',()=>{try{ofxWrap();}catch(e){}});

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
{const _scShowO=scShow;scShow=function(o,e,sk){const mode=ofxMode();if(mode==='off')return;
  if(mode==='full'&&e&&Array.isArray(e.f)){const [x,y]=scPos(o);
    ofxPlay(o,e.f);if(scNear(x,y)&&Array.isArray(e.sn))for(const n of e.sn.slice(0,6))if(typeof n==='string')sfx(n);return;}
  if(e&&e.c)return; // a later part of a skill: nothing more to show in Simple
  return _scShowO.apply(this,arguments);};}

/* ---- damage numbers: crits travel with the hit; the others' numbers look like yours, a little smaller and lighter ---- */
{const _hmO=hurtMob;hurtMob=function(m,dmg,crit){const was=OFX.crit;OFX.crit=!!crit;try{return _hmO.apply(this,arguments);}finally{OFX.crit=was;}};}
{const _shO=sendHit;sendHit=function(m,d,sl,ex){return _shO.call(this,m,d,sl,OFX.crit&&d>0?{...(ex||{}),c:1}:ex);};}
{const _vhO=showHit;showHit=function(m,d){const r=_vhO.apply(this,arguments);try{if(OFX.crit&&NET.vh&&NET.vh.length){const l=NET.vh[NET.vh.length-1];if(l&&l.m===m.idx&&l.d===d)l.c=1;}}catch(e){}return r;};}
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
