"use strict";
/* ================= skills that shape player fights (v2.2.1, roadmap #94; merged into main skills in v2.2.2, user request) =================
   Counters for duels, the arena, open-field brawls and guild war, built into skills heroes use every day:
     Haven         (Cleric line)      for its first 6-10 s it also turns away ranged physical hits from outside melee
                                      reach on everyone in it, players and monsters alike. Spells still land.
     Stone Ward    (Arcanist line, replaces Mana Shield) a small ring of standing stones for 11-20 s: it blocks the next
                                      3-7 melee hits on each hero standing on it; placing it also gives you the mana shield.
     Hushfield     (Hexweaver, Voidcaller; replaces Hex of Sloth) a field for 9-15 s: monsters inside are slowed and may be
                                      stunned when it lands. In player fights, for its first 4-7 s other heroes inside
                                      cannot start a skill with a cast time or place a ground skill, and their ground skills
                                      inside fade away. Not in town.
     Holy Aegis, Sanctuary (Templar, Oracle) also raise a holy barrier on you and party members near you: it soaks whole
                                      hits until it has taken 12-30% of your max HP or 3-7 hits, for 60 s.
     Rally Call    (guild leader and officers, in Emberkeep during the war, once every 3 minutes) every guild member in
                                      the keep gets a "Go" button for 12 s that takes them to the leader's side.
   Purify (Cleric, js/skillgrant.js) now also stops stuns, freezes and slows from players, and clears slows.
   How it travels: the wards are ground zones (js/ground.js), so they already reach other players in the presence
   update and older games just don't draw them. Each player's own game decides whether a hit on them is blocked, from
   where the attacker stands (melee reach is 120 px) and the hit's type: hits now say "t": "p" (physical) or "g"
   (spell); the game server passes it on. Nothing else new is sent. A Windveil zone from a v2.2.1 game still works. */
const WB={melee:120,used:new Map(),kind:null,rallyAt:-999,rallyShown:new Map()};
const WB_KINDS={hit:1,ah:1,gh:1,fa:1};
const WB_R={windveil:70,stoneward:40,hushfield:90};
const wardHits=l=>2+Math.ceil(l/2);
const aegisHits=l=>2+Math.ceil(l/2),aegisPct=l=>10+l*2;
const RALLY_CD=180,RALLY_LIFE=12;

/* v2.2.2 (user request): the PvP tools became part of skills heroes use every day, so no tree grew:
     Windveil     -> Haven (Cleric): for its first 6-10 s a Haven also turns away ranged physical hits. Cooldown 12 s -> 20 s.
     Aegis Prayer -> Holy Aegis (Templar) and Sanctuary (Oracle) also put up the barrier, on the party too.
     Stone Ward   -> replaces Mana Shield (Arcanist): placing it also gives you the mana shield for 120 s.
     Hushfield    -> replaces Hex of Sloth (Hexweaver): monsters inside may be stunned when it lands; the silence on
                     players lasts only its first 4-7 s.
   Saved heroes move over on loading (js/pvpward.js wbMigrate): Mana Shield and Hex of Sloth levels go to the skill that
   replaced them; points in Windveil and Aegis Prayer come back to spend. */
const WB_SWAP={manashield:'stoneward',hexofsloth:'hushfield'},WB_GONE=['windveil','aegisprayer'];
const veilLife=l=>6+l*.4,hushLife=l=>4+l*.3;
Object.assign(SKILLS,{
  stoneward:{name:'Stone Ward',max:10,col:'#c9b48a',g:'▣',sp:l=>30+l,cd:8,kind:'ground',range:200,radius:WB_R.stoneward,
    desc:l=>`(Tap: it rises at your own feet. Drag to place it elsewhere.) Raise a ring of standing stones for ${10+l}s: it blocks the next ${wardHits(l)} melee hits on each hero standing on it, from players and monsters. Up to 2 wards at once. You also get a mana shield for 120s: ${l}% of the damage you take is paid with SP instead of HP.`},
  hushfield:{name:'Hushfield',max:10,col:'#9a6ad0',g:'∅',sp:l=>16+l,cd:10,kind:'ground',range:230,radius:WB_R.hushfield,
    desc:l=>`Lay a field of silence for ${(8+l*.7).toFixed(1)}s. Monsters inside are slowed, and when it lands each has a ${20+l*4}% chance to be stunned for 2s. In player fights, for its first ${hushLife(l).toFixed(1)}s other heroes inside cannot start skills with a cast time or place ground skills, and their ground skills inside fade.`},
});
SKILLS.haven.cd=20;
{const d=SKILLS.haven.desc;SKILLS.haven.desc=function(l){return d.apply(this,arguments)+` For its first ${veilLife(l).toFixed(1)}s, arrows and other ranged physical hits from outside melee reach miss everyone inside. Spells still land.`;};}
Object.assign(CAST,{stoneward:.6,hushfield:.6});
// the new skills take the place of the old ones: in every tree, in what needs them, in the build guides and paths
{const sw=id=>WB_SWAP[id]||id;
  SKILL_REQ.stoneward=SKILL_REQ.manashield||{};SKILL_REQ.hushfield=SKILL_REQ.hexofsloth||{};delete SKILL_REQ.manashield;delete SKILL_REQ.hexofsloth;
  const reqs=[SKILL_REQ,typeof CROSS_REQ!=='undefined'?CROSS_REQ:{}];
  for(const R of reqs){for(const o in WB_SWAP)if(R[o]){R[WB_SWAP[o]]=Object.assign({},R[WB_SWAP[o]]||{},R[o]);delete R[o];}
    for(const id in R){const r=R[id];for(const o in WB_SWAP)if(r&&o in r){r[WB_SWAP[o]]=r[o];delete r[o];}}}
  const fixList=a=>[...new Set(a.map(sw))].filter(id=>!WB_GONE.includes(id));
  for(const c in CLASSES){const k=CLASSES[c];if(Array.isArray(k.skills))k.skills=fixList(k.skills);if(Array.isArray(k.own))k.own=fixList(k.own);}
  for(const T of [typeof JOB2!=='undefined'?JOB2:{},typeof JOB3!=='undefined'?JOB3:{}])for(const id in T)if(Array.isArray(T[id].skills))T[id].skills=fixList(T[id].skills);
  if(typeof BUILD_OF!=='undefined')for(const c in BUILD_OF)if(Array.isArray(BUILD_OF[c]))BUILD_OF[c]=fixList(BUILD_OF[c]);
  if(typeof BUILDS!=='undefined')for(const b of BUILDS)if(Array.isArray(b.skills))b.skills=b.skills.map(s=>Array.isArray(s)?[sw(s[0]),...s.slice(1)]:s);
  if(typeof JOB_PATHS!=='undefined')for(const c in JOB_PATHS){const j=JOB_PATHS[c];if(Array.isArray(j.core))j.core=j.core.map(sw);for(const p of j.paths||[])if(Array.isArray(p.skills))p.skills=p.skills.map(sw);}}
// a saved hero moves over (once): levels go to the new skill, points in the removed ones come back
function wbMigrate(){if(!P||!P.skills)return 0;let back=0,moved=0;const sk=P.skills,sw=id=>WB_SWAP[id]||id;
  for(const [o,n] of Object.entries(WB_SWAP))if(sk[o]){const max=SKILLS[n].max,have=sk[n]||0,add=Math.min(sk[o],max-have);sk[n]=have+add;back+=sk[o]-add;moved+=sk[o];delete sk[o];}
  for(const id of WB_GONE)if(sk[id]){back+=sk[id];delete sk[id];}
  if(P.useLv)for(const id of [...Object.keys(WB_SWAP),...WB_GONE])delete P.useLv[id];
  const bar=e=>!e||!e.s?e:WB_GONE.includes(e.s)?null:WB_SWAP[e.s]?{...e,s:WB_SWAP[e.s]}:e,hot=s=>WB_GONE.includes(s)?null:sw(s);
  const fixBar=()=>{if(Array.isArray(P.bar))P.bar=P.bar.map(bar);if(Array.isArray(P.bars))P.bars=P.bars.map(r=>Array.isArray(r)?r.map(bar):r);if(Array.isArray(P.hot))P.hot=P.hot.map(hot);};
  fixBar();
  if(P.loadouts&&Array.isArray(P.loadouts.slots))for(const s of P.loadouts.slots){if(!s)continue;
    if(s.skills){for(const [o,n] of Object.entries(WB_SWAP))if(s.skills[o]){s.skills[n]=Math.min(SKILLS[n].max,(s.skills[n]||0)+s.skills[o]);delete s.skills[o];}for(const id of WB_GONE)delete s.skills[id];}
    if(Array.isArray(s.bar))s.bar=s.bar.map(bar);if(Array.isArray(s.bars))s.bars=s.bars.map(r=>Array.isArray(r)?r.map(bar):r);if(Array.isArray(s.hot))s.hot=s.hot.map(hot);}
  if(back)P.skillPts=(P.skillPts||0)+back;
  if(back||moved){const th=typeof LANG!=='undefined'&&LANG==='th';
    addLog(th?`สกิลสำหรับสู้ผู้เล่นถูกรวมเข้ากับสกิลหลักแล้ว${back?` ได้แต้มสกิลคืน ${back} แต้ม`:''}`:`The player-fight skills joined your main skills (Haven, Holy Aegis, Sanctuary, Stone Ward, Hushfield).${back?` ${back} skill point${back===1?'':'s'} back to spend.`:''}`,'l-rare');
    if(typeof rebuildHotbar==='function')rebuildHotbar();if(typeof save==='function')save(true);}
  return back;}
{const _swW=startWith;startWith=function(){const r=_swW.apply(this,arguments);try{wbMigrate();}catch(e){}return r;};}
// ground-zone plumbing (js/ground.js): new kinds travel and live like the old ones
GZ_K.push('windveil','stoneward','hushfield','rally');
Object.assign(GZ_LIFE,{windveil:l=>6+l*.4,stoneward:l=>10+l,hushfield:l=>8+l*.7,rally:()=>RALLY_LIFE});
if(typeof GZ_TOWN!=='undefined')GZ_TOWN.push('windveil','stoneward');
{const _pz=placeZone;placeZone=function(k,l,x,y,ang){
  const cap={windveil:1,stoneward:2,hushfield:1,rally:1}[k];
  if(cap){const mine=GZ.filter(z=>z.k===k);while(mine.length>=cap)GZ.splice(GZ.indexOf(mine.shift()),1);}
  if(k==='stoneward'&&P&&!P.dead)buff('manashield','Mana Shield',120,{msh:(l||1)*1}); // (v2.3.556, user request) 1% a level, 10% at Lv 10 (was 6%: 60%)
  if(k==='hushfield'){let n=0;for(const m of mobs){if(n>=8)break;if(m.dead||Math.hypot(m.x-x,m.y-y)>WB_R.hushfield)continue;n++;
    slowMob(m,3+l*.5);if(Math.random()<.2+l*.04)ailMob(m,'stun',2);else if(zoneHost())sendHit(m,0,0);else provoke(m);}}
  // the rally flag is not a skill: placed here, without the skill ring and sound
  if(k==='rally'){GZ.push({k,l:1,x,y,ang:0,t0:now,until:now+RALLY_LIFE,tick:0,hit:new Map()});return;}
  return _pz.apply(this,arguments);};}
// every zone with who placed it (my own carry mine:true)
allZones=function(){const out=GZ.map(z=>({k:z.k,x:z.x,y:z.y,l:z.l,ang:z.ang,until:z.until,mine:true,owner:'me',og:typeof GD!=='undefined'&&GD.g?GD.g.name:null}));
  for(const o of NET.others.values()){if(o.z!==zoneId||!Array.isArray(o.gz))continue;for(const z of o.gz)out.push({...z,owner:o.peer,ownerName:o.n,og:o.guild&&o.guild.n||null});}
  return out;};
const zonesAt=(k,x,y)=>allZones().filter(z=>z.k===k&&z.until>now&&Math.hypot(x-z.x,y-z.y)<=WB_R[k]);
// how long a zone has been down (it travels as time left, so this works for other players' zones too)
const zoneAge=z=>GZ_LIFE[z.k](z.l||1)-(z.until-now);
const veilOn=z=>z.k==='haven'&&z.until>now&&zoneAge(z)<veilLife(z.l||1);
const veiledAt=(x,y)=>allZones().some(z=>(z.k==='windveil'&&z.until>now&&Math.hypot(x-z.x,y-z.y)<=WB_R.windveil)||(veilOn(z)&&Math.hypot(x-z.x,y-z.y)<=SKILLS.haven.radius));

/* ---- blocking hits ---- */
// type: 'p' physical, 'g' spell, undefined = unknown (an older game: counted as physical)
function wardBlock(ax,ay,type){if(!P||P.dead||type==='g')return null;
  const far=Math.hypot(ax-P.x,ay-P.y)>WB.melee;
  if(far)return veiledAt(P.x,P.y)?'windveil':null;
  for(const z of zonesAt('stoneward',P.x,P.y)){const key=z.owner+':'+Math.round(z.x)+','+Math.round(z.y)+':'+Math.round(z.until);
    const used=WB.used.get(key)||0;if(used<wardHits(z.l)){WB.used.set(key,used+1);if(WB.used.size>60)WB.used.delete(WB.used.keys().next().value);return 'stoneward';}}
  return null;}
function wardShow(k){const col=k==='windveil'?'#bfefff':SKILLS.stoneward.col;floatT(P.x,P.y-58,k==='windveil'?'Deflected!':'Blocked!',col,14);
  fx.push({k:'ring',x:P.x,y:P.y,r:k==='windveil'?30:22,col,t0:now,dur:.3});if(typeof sfx==='function')sfx(k==='windveil'?'miss':'slam');}
// monsters: melee and ranged attacks (spell bolts are not blocked)
{const _ma=mobAttack;mobAttack=function(m){try{if(m&&P&&!P.dead){const k=wardBlock(m.x,m.y,'p');if(k){wardShow(k);m.atkT=Math.max(m.atkT||0,.6);return;}}}catch(e){}return _ma.apply(this,arguments);};}
// players: my hits say what kind they are
{const _hm=hurtMob;hurtMob=function(m,dmg,crit,kind){if(!m||!m.pvp)return _hm.apply(this,arguments);WB.kind=kind==='mag'?'g':'p';
  try{return _hm.apply(this,arguments);}finally{WB.kind=null;}};}
{const _ds=dlSend;dlSend=function(to,k,extra){if(WB.kind&&WB_KINDS[k])extra={...(extra||{}),t:WB.kind};return _ds.call(this,to,k,extra);};}
// players: hits on me, before the fight code sees them. A blocked hit is dropped for good (its control effect too).
const wbFoe=o=>typeof ccFromFoe==='function'?ccFromFoe(o):true;
{const _dr=duelRecv;duelRecv=function(o,arr,fresh){
  try{if(o&&Array.isArray(arr)&&P&&!P.dead){
    if(o.__srv){const real=Object.getPrototypeOf(o);
      arr=arr.filter(e=>{if(!e||!WB_KINDS[e.k]||e.to!==NET.myId||!wbFoe(real))return true;const k=wardBlock(real.x,real.y,e.t);if(!k)return true;wardShow(k);real.wbLast=now;return false;});}
    else{if(!o.wbBlk)o.wbBlk=new Set();const seen=o.wbSeen||0;let top=seen;
      for(const e of arr){if(!e||typeof e!=='object')continue;const i=fin(e.i);if(i<=seen)continue;top=Math.max(top,i);
        if(fresh||e.to!==NET.myId)continue;
        if(WB_KINDS[e.k]&&wbFoe(o)){const k=wardBlock(o.x,o.y,e.t);if(k){wardShow(k);o.wbBlk.add(i);o.wbLast=now;}}
        else if(e.k==='cc'&&o.wbLast&&now-o.wbLast<.4)o.wbBlk.add(i);}
      o.wbSeen=top;
      if(o.wbBlk.size){arr=arr.filter(e=>!(e&&typeof e==='object'&&o.wbBlk.has(fin(e.i))));if(o.wbBlk.size>30)o.wbBlk=new Set([...o.wbBlk].slice(-15));}}}}
  catch(err){}
  return _dr.call(this,o,arr,fresh);};}
// a control effect that comes alone right after a blocked hit (server-checked hits arrive apart from it)
if(typeof pvpCcApply==='function'){const _pc=pvpCcApply;pvpCcApply=function(a,t,from){
  if(typeof purifyBlocked==='function'&&(purifyBlocked(a)||(a==='slow'&&(P.ailGuard||0)>now))){floatT(P.x,P.y-50,'Protected','#bfffe8',12);return false;}
  return _pc.apply(this,arguments);};}
// Purify also clears slows
if(typeof purifyOn==='function'){const _po=purifyOn;purifyOn=function(){const r=_po.apply(this,arguments);try{if(P){P.slowUntil=0;P.slowK=1;}}catch(e){}return r;};}

/* ---- Hushfield ---- */
const wbFighting=()=>typeof pvpActive==='function'&&pvpActive();
const hushLive=z=>z.k==='hushfield'&&!z.mine&&z.until>now&&zoneAge(z)<hushLife(z.l||1);
const hushedHere=()=>!!(P&&wbFighting()&&allZones().some(z=>hushLive(z)&&Math.hypot(P.x-z.x,P.y-z.y)<=WB_R.hushfield));
const hushStops=id=>{const sk=SKILLS[id];return !!sk&&(sk.kind==='ground'||(typeof CAST!=='undefined'&&!!CAST[id]));};
const hushSay=()=>floatT(P.x,P.y-44,'Hushed!','#c9a8f0',13);
{const _us=useSkill;useSkill=function(id){if(hushStops(id)&&hushedHere()){hushSay();return;}return _us.apply(this,arguments);};}
{const _as=aimStart;aimStart=function(id){if(hushStops(id)&&hushedHere()){hushSay();return false;}return _as.apply(this,arguments);};}

/* ---- every HUD frame: Hushfield fades zones, slows monsters; Rally Call reaches guild members ---- */
{const _gt=groundTick;groundTick=function(){_gt.apply(this,arguments);if(!P)return;
  if(wbFighting()){const hush=allZones().filter(hushLive);
    if(hush.length)GZ=GZ.filter(z=>z.k==='hushfield'||z.k==='rally'||!hush.some(h=>Math.hypot(h.x-z.x,h.y-z.y)<=WB_R.hushfield));}
  for(const z of GZ)if(z.k==='hushfield'&&now>=(z.tick||0)){z.tick=now+1;for(const m of mobs)if(!m.dead&&Math.hypot(m.x-z.x,m.y-z.y)<WB_R.hushfield)slowMob(m,1.2);}
  rallyCheck();};}

/* ---- Rally Call ---- */
const rallyCan=()=>typeof gwFighting==='function'&&gwFighting()&&typeof myGRank==='function'&&['leader','officer'].includes(myGRank());
function rallyCall(){if(!rallyCan()){addLog('Only the guild leader and officers can rally, in Emberkeep during the war.','l-bad');return;}
  const left=Math.ceil(WB.rallyAt+RALLY_CD-now);if(left>0){addLog(`You can rally again in ${left}s.`,'l-bad');return;}
  WB.rallyAt=now;placeZone('rally',1,P.x,P.y,0);NET.lastSent='';NET.sendT=0;
  texts.push({x:P.x,y:P.y-70,txt:'RALLY!',col:'#ffcf5a',size:24,t0:now,dur:1.2});sfx('fanfare');addLog('You rally your guild: members in the keep can come to your side.','l-good');}
function rallyCheck(){if(typeof gwFighting!=='function'||!gwFighting()||!GD.g)return;
  for(const z of allZones()){if(z.k!=='rally'||z.mine||z.og!==GD.g.name||z.until<=now)continue;
    const key=z.owner+':'+Math.round(z.until);if(WB.rallyShown.has(key))continue;WB.rallyShown.set(key,1);if(WB.rallyShown.size>20)WB.rallyShown.delete(WB.rallyShown.keys().next().value);
    if(Math.hypot(P.x-z.x,P.y-z.y)<220)continue;rallyPill(z);}}
function rallyPill(z){let el=document.getElementById('rallyPill');
  if(!el){el=document.createElement('div');el.id='rallyPill';el.setAttribute('role','alert');el.innerHTML='<span></span><button class="btn small" type="button">Go</button>';document.body.appendChild(el);
    el.querySelector('button').addEventListener('click',()=>{const t=el.__z;el.hidden=true;if(t)rallyGo(t);});}
  el.__z=z;el.querySelector('span').innerHTML=`⚑ <b>${esc(z.ownerName||'Your leader')}</b> rallies the guild!`;el.hidden=false;sfx('ping');
  clearTimeout(rallyPill.t);rallyPill.t=setTimeout(()=>{el.hidden=true;},Math.max(1,(z.until-now))*1000);}
function rallyGo(z){if(!gwFighting()||P.dead||z.until<=now){addLog('The rally is over.','l-bad');return;}
  for(let i=0;i<12;i++){const a=Math.random()*Math.PI*2,r=30+Math.random()*40,x=z.x+Math.cos(a)*r,y=z.y+Math.sin(a)*r*.6;
    if(typeof canStand!=='function'||canStand(x,y,8)){P.x=x;P.y=y;break;}}
  P.path=[];P.target=null;P.casting=null;P.sitting=false;fx.push({k:'ring',x:P.x,y:P.y,r:34,col:'#ffcf5a',t0:now,dur:.6});sfx('cast');NET.lastSent='';NET.sendT=0;}
PANEL_ACTS.gwrally=()=>{rallyCall();refreshPanel();};
if(typeof PANELS!=='undefined'&&PANELS.keep){const _pk=PANELS.keep;PANELS.keep=function(){let h=_pk.apply(this,arguments);
  if(rallyCan()){const left=Math.ceil(WB.rallyAt+RALLY_CD-now);
    h+=`<div class="tbtns"><button class="btn small" data-act="gwrally" ${left>0?'disabled':''}>⚑ Rally the guild${left>0?` (${left}s)`:''}</button></div>`;}
  return h;};}

/* ---- Aegis Prayer: a barrier that soaks whole hits ---- */
function aegisOn(l){if(!P||P.dead)return;const mh=Math.max(1,(S&&S.maxhp)||1);
  P.buffs.aegisprayer={name:'Holy Barrier',until:now+60,b:{},pool:Math.round(mh*aegisPct(l)/100),hits:aegisHits(l)};
  fx.push({k:'ring',x:P.x,y:P.y,r:38,col:'#ffe7a0',t0:now,dur:.6});}
// soaks a hit: returns what gets through
function aegisSoak(d){const b=P&&P.buffs&&P.buffs.aegisprayer;if(!b||!(d>0))return d;
  if(!(b.until>now)||!(b.pool>0)||!(b.hits>0)){delete P.buffs.aegisprayer;return d;}
  const a=Math.min(d,b.pool);b.pool-=a;b.hits--;floatT(P.x,P.y-50,'Absorbed','#ffe7a0',12);
  if(b.pool<=0||b.hits<=0){delete P.buffs.aegisprayer;fx.push({k:'ring',x:P.x,y:P.y,r:30,col:'#ffe7a0',t0:now,dur:.4});}
  return d-a;}
// a fully soaked player hit shows no "-0"
{const _hn=hurtNum;hurtNum=function(x,y,d){if(!(d>0))return;return _hn.apply(this,arguments);};}
{const _hp=hurtPlayer;hurtPlayer=function(dmg,src){const r=aegisSoak(dmg);if(r<=0)return;return _hp.call(this,r,src);};}
{const _pt=pvpTaken;pvpTaken=function(){return Math.max(0,Math.round(aegisSoak(_pt.apply(this,arguments))));};}
// Holy Aegis and Sanctuary put the barrier up too, on you and on the party members they reach
for(const id of ['holyaegis','sanctuary']){const sk=SKILLS[id];if(!sk)continue;const run=sk.run,desc=sk.desc;
  sk.run=function(l){aegisOn(l);return run.apply(this,arguments);};
  if(typeof SUP!=='undefined'&&SUP[id]){const ap=SUP[id].apply;SUP[id].apply=function(l){try{aegisOn(clamp(fin(l)|0,1,10));}catch(e){}return ap.apply(this,arguments);};}
  sk.desc=function(l){const th=typeof LANG!=='undefined'&&LANG==='th';return desc.apply(this,arguments)+(th?` และกางเกราะศักดิ์สิทธิ์ 60 วินาที ดูดซับการโจมตีทั้งครั้งจนกว่าจะรับไป ${aegisPct(l)}% ของ HP สูงสุด หรือ ${aegisHits(l)} ครั้ง`:
    ` Also raises a holy barrier for 60s that soaks whole hits until it has taken ${aegisPct(l)}% of max HP or ${aegisHits(l)} hits.`);};}

/* ---- drawing (ground layer) ---- */
{const _dg=drawGround;drawGround=function(){_dg.apply(this,arguments);if(!P)return;
  for(const z of allZones()){const fade=Math.min(1,(z.until-now)/.6);if(fade<=0)continue;
    if(z.k==='windveil')at(z.x,z.y,()=>{const r=WB_R.windveil;ctx.globalAlpha=fade;ctx.fillStyle='rgba(190,240,255,.12)';ctx.strokeStyle=`rgba(200,245,255,${.5+Math.sin(now*4)*.15})`;ctx.lineWidth=2;
        ctx.beginPath();ctx.ellipse(z.x,z.y,r*1.1,r*.55,0,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(235,252,255,.75)';ctx.lineWidth=1.5;
        for(let i=0;i<4;i++){const a=now*2.4+i*1.57;ctx.beginPath();ctx.ellipse(z.x,z.y-10-i*5,r*.8,r*.32,0,a,a+1.1);ctx.stroke();}ctx.globalAlpha=1;});
    else if(z.k==='stoneward')at(z.x,z.y,()=>{if(typeof swDraw==='function'){swDraw(z,fade);return;} /* v2.3.329 js/stoneward2.js */const r=WB_R.stoneward;ctx.globalAlpha=fade;ctx.fillStyle='rgba(201,180,138,.16)';ctx.strokeStyle='rgba(225,205,160,.7)';ctx.lineWidth=2;
        ctx.beginPath();ctx.ellipse(z.x,z.y,r*1.1,r*.55,0,0,7);ctx.fill();ctx.stroke();
        for(let i=0;i<5;i++){const a=i*1.2566+.3,x=z.x+Math.cos(a)*r*1.05,y=z.y+Math.sin(a)*r*.52;ctx.fillStyle='#8a7a5a';ctx.fillRect(x-3,y-11,6,11);ctx.fillStyle='#b8a67e';ctx.fillRect(x-3,y-11,6,3);}ctx.globalAlpha=1;});
    else if(z.k==='hushfield')at(z.x,z.y,()=>{const r=WB_R.hushfield;ctx.globalAlpha=fade;ctx.fillStyle='rgba(70,30,110,.2)';ctx.strokeStyle=`rgba(170,120,230,${.45+Math.sin(now*2)*.15})`;ctx.lineWidth=2;ctx.setLineDash([3,6]);
        ctx.beginPath();ctx.ellipse(z.x,z.y,r*1.1,r*.55,0,0,7);ctx.fill();ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(200,170,240,.65)';
        for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(z.x-8+i*8,z.y-6-((now*12+i*5)%10),1.8,0,7);ctx.fill();}ctx.globalAlpha=1;});
    else if(z.k==='rally'&&(z.mine||(typeof GD!=='undefined'&&GD.g&&z.og===GD.g.name)))at(z.x,z.y,()=>{ctx.globalAlpha=fade;ctx.strokeStyle='#5a4a2a';ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(z.x+14,z.y);ctx.lineTo(z.x+14,z.y-46);ctx.stroke();const w=Math.sin(now*6)*2;ctx.fillStyle='#ffcf5a';
        ctx.beginPath();ctx.moveTo(z.x+14,z.y-46);ctx.lineTo(z.x+36,z.y-41+w);ctx.lineTo(z.x+14,z.y-34);ctx.fill();ctx.globalAlpha=1;});}};}

{const st=document.createElement('style');st.textContent=`
#rallyPill{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:999px;
  background:linear-gradient(#3a2c10,#24190a);border:2px solid #ffcf5a;color:#fff3d0;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.5)}
#rallyPill[hidden]{display:none}`;document.head.appendChild(st);}

/* ---- Thai ---- */
if(typeof SKILL_TH!=='undefined'){Object.assign(SKILL_TH,{
  stoneward:['ศิลาพิทักษ์','(แตะ: ขึ้นใต้เท้าคุณเอง ลากเพื่อวางที่อื่น) สร้างวงหินตั้ง {0} วินาที: กันการโจมตีประชิด {1} ครั้งถัดไปให้ทุกคนที่ยืนบนนั้น ทั้งจากผู้เล่นและมอนสเตอร์ ตั้งได้พร้อมกัน {2} อัน และคุณได้โล่มานา {3} วินาที: {4}% ของความเสียหายที่ได้รับจ่ายด้วย SP แทน HP'],
  hushfield:['ทุ่งเงียบงัน','สร้างทุ่งแห่งความเงียบ {0} วินาที มอนสเตอร์ข้างในจะช้าลง และตอนที่ลงมีโอกาส {1}% ที่แต่ละตัวจะมึน {2} วินาที ในการต่อสู้ระหว่างผู้เล่น {3} วินาทีแรก ผู้เล่นอื่นข้างในร่ายสกิลที่ต้องร่ายหรือวางสกิลพื้นไม่ได้ และสกิลพื้นของพวกเขาข้างในจะหายไป'],
});
  if(typeof LANG!=='undefined'&&LANG==='th'&&typeof thSkillDesc==='function')for(const id of ['stoneward','hushfield']){const sk=SKILLS[id],th=SKILL_TH[id];
    TH[sk.name]=th[0];const d=sk.desc;sk.desc=function(){return thSkillDesc(id,d.apply(this,arguments));};sk.name=th[0];}}
{const d=SKILLS.haven.desc;SKILLS.haven.desc=function(l){const t=d.apply(this,arguments);if(typeof LANG==='undefined'||LANG!=='th')return t;
  return t.replace(/ For its first [0-9.]+s, arrows[^]*$/,'')+` ${veilLife(l).toFixed(1)} วินาทีแรก ลูกธนูและการโจมตีกายภาพระยะไกลจากนอกระยะประชิดจะพลาดทุกคนข้างใน เวทยังโดนอยู่`;};}
if(typeof TH!=='undefined')Object.assign(TH,{'Deflected!':'ปัดออก!','Blocked!':'กันไว้!','Hushed!':'เงียบงัน!','Holy Barrier':'เกราะศักดิ์สิทธิ์','Absorbed':'ดูดซับ','Protected':'ป้องกัน','Go':'ไป','RALLY!':'รวมพล!',
  '⚑ Rally the guild':'⚑ รวมพลกิลด์','The rally is over.':'การรวมพลจบแล้ว','You rally your guild: members in the keep can come to your side.':'คุณเรียกรวมพลกิลด์: สมาชิกในปราสาทมาหาคุณได้',
  'Only the guild leader and officers can rally, in Emberkeep during the war.':'เฉพาะหัวหน้าและเจ้าหน้าที่กิลด์ ใน Emberkeep ระหว่างสงครามเท่านั้นที่เรียกรวมพลได้'});

/* ---- signature effects (js/fxskills.js): a burst when cast or placed ---- */
if(typeof ZONE_FX!=='undefined'&&typeof fxF==='function')Object.assign(ZONE_FX,{
  stoneward:(l,x,y)=>{fxF({k:'flare',x,y,col:'#e8d8a8',r:40,dur:.3,h:4});fxF({k:'ring',x,y,r:52,col:'#e8d39a',dur:.45});}, /* v2.3.329: the stones rise out of the ground instead (js/stoneward2.js) */
  hushfield:(l,x,y)=>{fxF({k:'rune',x,y,col:'#9a6ad0',g:'∅',r:90,dur:1.4});fxF({k:'motes',x,y,col:'#c9a8f0',col2:'#6a3aa0',n:14,r:80,dur:1.2});}});
