"use strict";
/* ================= skills that shape player fights (v2.2.1, roadmap #94, user request) =================
   Counters for duels, the arena, open-field brawls and guild war, so fights are more than trading stuns:
     Windveil      (Cleric line)      a circle of wind for 6-10 s: ranged physical hits from outside melee reach miss
                                      everyone standing in it, players and monsters alike. Spells still land.
     Stone Ward    (Arcanist line)    a small ring of standing stones for 11-20 s: it blocks the next 3-7 melee hits on
                                      each hero standing on it (players and monsters). Spells and arrows still land.
     Hushfield     (Hexweaver, Voidcaller) a field of silence for 9-15 s. In player fights, other heroes inside cannot
                                      start a skill with a cast time or place a ground skill, and their ground skills
                                      inside fade away. Monsters inside are slowed. Not in town.
     Aegis Prayer  (Cleric line, advanced callings) a barrier on you and party members near you: it soaks whole hits
                                      until it has taken 12-30% of your max HP or 3-7 hits, for 60 s.
     Rally Call    (guild leader and officers, in Emberkeep during the war, once every 3 minutes) every guild member in
                                      the keep gets a "Go" button for 12 s that takes them to the leader's side.
   Purify (Cleric, js/skillgrant.js) now also stops stuns, freezes and slows from players, and clears slows.
   How it travels: the wards are ground zones (js/ground.js), so they already reach other players in the presence
   update and older games just don't draw them. Each player's own game decides whether a hit on them is blocked, from
   where the attacker stands (melee reach is 120 px) and the hit's type: hits now say "t": "p" (physical) or "g"
   (spell); the game server passes it on. Nothing else new is sent. */
const WB={melee:120,used:new Map(),kind:null,rallyAt:-999,rallyShown:new Map()};
const WB_KINDS={hit:1,ah:1,gh:1,fa:1};
const WB_R={windveil:70,stoneward:40,hushfield:90};
const wardHits=l=>2+Math.ceil(l/2);
const aegisHits=l=>2+Math.ceil(l/2),aegisPct=l=>10+l*2;
const RALLY_CD=180,RALLY_LIFE=12;

Object.assign(SKILLS,{
  windveil:{name:'Windveil',max:10,col:'#bfefff',g:'≋',sp:l=>20+l,cd:10,kind:'ground',range:220,radius:WB_R.windveil,
    desc:l=>`Raise a circle of wind for ${(6+l*.4).toFixed(1)}s: arrows and other ranged physical hits from outside melee reach miss everyone inside, from players and monsters. Spells still land.`},
  stoneward:{name:'Stone Ward',max:10,col:'#c9b48a',g:'▣',sp:l=>20+l*2,cd:6,kind:'ground',range:200,radius:WB_R.stoneward,
    desc:l=>`Raise a ring of standing stones for ${10+l}s: it blocks the next ${wardHits(l)} melee hits on each hero standing on it, from players and monsters. Up to 2 wards at once.`},
  hushfield:{name:'Hushfield',max:10,col:'#9a6ad0',g:'∅',sp:l=>40,cd:30,kind:'ground',range:200,radius:WB_R.hushfield,
    desc:l=>`Lay a field of silence for ${(8+l*.7).toFixed(1)}s. In player fights, other heroes inside cannot start skills with a cast time or place ground skills, and their ground skills inside fade. Monsters inside are slowed.`},
  aegisprayer:{name:'Aegis Prayer',max:10,col:'#ffe7a0',g:'⛨',sp:l=>30+l,cd:12,kind:'self',
    desc:l=>`For 60s a barrier soaks whole hits until it has taken ${aegisPct(l)}% of your max HP or ${aegisHits(l)} hits.`,
    run:l=>aegisOn(l)},
});
Object.assign(CAST,{stoneward:.6,hushfield:.8,aegisprayer:.5});
Object.assign(SKILL_REQ,{windveil:{haven:1},stoneward:{emberwall:1},hushfield:{hexofsloth:3},aegisprayer:{windveil:3}});
// who learns them
{const fam=(c,b)=>c===b||baseOf(c)===b,tier=c=>(CLASSES[c]&&CLASSES[c].tier)||1;
  const give=(id,ok)=>{for(const c in CLASSES)if(ok(c)&&!CLASSES[c].skills.includes(id))CLASSES[c].skills.push(id);};
  give('windveil',c=>fam(c,'cleric'));give('aegisprayer',c=>fam(c,'cleric')&&tier(c)>=2);
  give('stoneward',c=>fam(c,'arcanist'));// the Hexweaver and its master (masters carry their advanced calling's skills, Hex of Sloth among them)
  give('hushfield',c=>c==='hexweaver'||(tier(c)>=3&&CLASSES[c].skills.includes('hexofsloth')));}
// ground-zone plumbing (js/ground.js): new kinds travel and live like the old ones
GZ_K.push('windveil','stoneward','hushfield','rally');
Object.assign(GZ_LIFE,{windveil:l=>6+l*.4,stoneward:l=>10+l,hushfield:l=>8+l*.7,rally:()=>RALLY_LIFE});
if(typeof GZ_TOWN!=='undefined')GZ_TOWN.push('windveil','stoneward');
{const _pz=placeZone;placeZone=function(k,l,x,y,ang){
  const cap={windveil:1,stoneward:2,hushfield:1,rally:1}[k];
  if(cap){const mine=GZ.filter(z=>z.k===k);while(mine.length>=cap)GZ.splice(GZ.indexOf(mine.shift()),1);}
  // the rally flag is not a skill: placed here, without the skill ring and sound
  if(k==='rally'){GZ.push({k,l:1,x,y,ang:0,t0:now,until:now+RALLY_LIFE,tick:0,hit:new Map()});return;}
  return _pz.apply(this,arguments);};}
// every zone with who placed it (my own carry mine:true)
allZones=function(){const out=GZ.map(z=>({k:z.k,x:z.x,y:z.y,l:z.l,ang:z.ang,until:z.until,mine:true,owner:'me',og:typeof GD!=='undefined'&&GD.g?GD.g.name:null}));
  for(const o of NET.others.values()){if(o.z!==zoneId||!Array.isArray(o.gz))continue;for(const z of o.gz)out.push({...z,owner:o.peer,ownerName:o.n,og:o.guild&&o.guild.n||null});}
  return out;};
const zonesAt=(k,x,y)=>allZones().filter(z=>z.k===k&&z.until>now&&Math.hypot(x-z.x,y-z.y)<=WB_R[k]);

/* ---- blocking hits ---- */
// type: 'p' physical, 'g' spell, undefined = unknown (an older game: counted as physical)
function wardBlock(ax,ay,type){if(!P||P.dead||type==='g')return null;
  const far=Math.hypot(ax-P.x,ay-P.y)>WB.melee;
  if(far)return zonesAt('windveil',P.x,P.y).length?'windveil':null;
  for(const z of zonesAt('stoneward',P.x,P.y)){const key=z.owner+':'+Math.round(z.x)+','+Math.round(z.y)+':'+Math.round(z.until);
    const used=WB.used.get(key)||0;if(used<wardHits(z.l)){WB.used.set(key,used+1);if(WB.used.size>60)WB.used.delete(WB.used.keys().next().value);return 'stoneward';}}
  return null;}
function wardShow(k){floatT(P.x,P.y-58,k==='windveil'?'Deflected!':'Blocked!',SKILLS[k].col,14);
  fx.push({k:'ring',x:P.x,y:P.y,r:k==='windveil'?30:22,col:SKILLS[k].col,t0:now,dur:.3});if(typeof sfx==='function')sfx(k==='windveil'?'miss':'slam');}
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
const hushedHere=()=>!!(P&&wbFighting()&&allZones().some(z=>z.k==='hushfield'&&!z.mine&&z.until>now&&Math.hypot(P.x-z.x,P.y-z.y)<=WB_R.hushfield));
const hushStops=id=>{const sk=SKILLS[id];return !!sk&&(sk.kind==='ground'||(typeof castTime==='function'&&castTime(id)>0));};
const hushSay=()=>floatT(P.x,P.y-44,'Hushed!','#c9a8f0',13);
{const _us=useSkill;useSkill=function(id){if(hushStops(id)&&hushedHere()){hushSay();return;}return _us.apply(this,arguments);};}
{const _as=aimStart;aimStart=function(id){if(hushStops(id)&&hushedHere()){hushSay();return false;}return _as.apply(this,arguments);};}

/* ---- every HUD frame: Hushfield fades zones, slows monsters; Rally Call reaches guild members ---- */
{const _gt=groundTick;groundTick=function(){_gt.apply(this,arguments);if(!P)return;
  if(wbFighting()){const hush=allZones().filter(z=>z.k==='hushfield'&&!z.mine&&z.until>now);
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
  P.buffs.aegisprayer={name:'Aegis Prayer',until:now+60,b:{},pool:Math.round(mh*aegisPct(l)/100),hits:aegisHits(l)};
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
if(typeof SUP!=='undefined'){SUP.aegisprayer={r:260,apply:l=>aegisOn(l)};
  const sk=SKILLS.aegisprayer,run=sk.run,desc=sk.desc;sk.run=(l,...a)=>{run(l,...a);supportCast('aegisprayer',l);};
  sk.desc=l=>desc(l)+` Party members within 260px get it too.`;sk.party=true;}

/* ---- drawing (ground layer) ---- */
{const _dg=drawGround;drawGround=function(){_dg.apply(this,arguments);if(!P)return;
  for(const z of allZones()){const fade=Math.min(1,(z.until-now)/.6);if(fade<=0)continue;
    if(z.k==='windveil')at(z.x,z.y,()=>{const r=WB_R.windveil;ctx.globalAlpha=fade;ctx.fillStyle='rgba(190,240,255,.12)';ctx.strokeStyle=`rgba(200,245,255,${.5+Math.sin(now*4)*.15})`;ctx.lineWidth=2;
        ctx.beginPath();ctx.ellipse(z.x,z.y,r*1.1,r*.55,0,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(235,252,255,.75)';ctx.lineWidth=1.5;
        for(let i=0;i<4;i++){const a=now*2.4+i*1.57;ctx.beginPath();ctx.ellipse(z.x,z.y-10-i*5,r*.8,r*.32,0,a,a+1.1);ctx.stroke();}ctx.globalAlpha=1;});
    else if(z.k==='stoneward')at(z.x,z.y,()=>{const r=WB_R.stoneward;ctx.globalAlpha=fade;ctx.fillStyle='rgba(201,180,138,.16)';ctx.strokeStyle='rgba(225,205,160,.7)';ctx.lineWidth=2;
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
  windveil:['ม่านลม','สร้างวงลม {0} วินาที: ลูกธนูและการโจมตีกายภาพระยะไกลจากนอกระยะประชิดจะพลาดทุกคนที่อยู่ข้างใน ทั้งจากผู้เล่นและมอนสเตอร์ เวทยังโดนอยู่'],
  stoneward:['ศิลาพิทักษ์','สร้างวงหินตั้ง {0} วินาที: กันการโจมตีประชิด {1} ครั้งถัดไปให้ทุกคนที่ยืนบนนั้น ทั้งจากผู้เล่นและมอนสเตอร์ ตั้งได้พร้อมกัน {2} อัน'],
  hushfield:['ทุ่งเงียบงัน','สร้างทุ่งแห่งความเงียบ {0} วินาที ในการต่อสู้ระหว่างผู้เล่น ผู้เล่นอื่นข้างในร่ายสกิลที่ต้องร่ายหรือวางสกิลพื้นไม่ได้ และสกิลพื้นของพวกเขาข้างในจะหายไป มอนสเตอร์ข้างในจะช้าลง'],
  aegisprayer:['บทสวดอีจิส','{0} วินาที: เกราะดูดซับการโจมตีทั้งครั้ง จนกว่าจะรับไป {1}% ของ HP สูงสุด หรือ {2} ครั้ง'],
});
  if(typeof LANG!=='undefined'&&LANG==='th'&&typeof thSkillDesc==='function')for(const id of ['windveil','stoneward','hushfield','aegisprayer']){const sk=SKILLS[id],th=SKILL_TH[id];
    TH[sk.name]=th[0];const d=sk.desc;sk.desc=function(){return thSkillDesc(id,d.apply(this,arguments));};sk.name=th[0];}}
if(typeof TH!=='undefined')Object.assign(TH,{'Deflected!':'ปัดออก!','Blocked!':'กันไว้!','Hushed!':'เงียบงัน!','Absorbed':'ดูดซับ','Protected':'ป้องกัน','Go':'ไป','RALLY!':'รวมพล!',
  '⚑ Rally the guild':'⚑ รวมพลกิลด์','The rally is over.':'การรวมพลจบแล้ว','You rally your guild: members in the keep can come to your side.':'คุณเรียกรวมพลกิลด์: สมาชิกในปราสาทมาหาคุณได้',
  'Only the guild leader and officers can rally, in Emberkeep during the war.':'เฉพาะหัวหน้าและเจ้าหน้าที่กิลด์ ใน Emberkeep ระหว่างสงครามเท่านั้นที่เรียกรวมพลได้'});

/* ---- signature effects (js/fxskills.js): a burst when cast or placed ---- */
if(typeof fxF==='function'&&typeof SKILL_FX!=='undefined'){
  SKILL_FX.aegisprayer=l=>{fxF({k:'dome',x:P.x,y:P.y,o:P,col:'#ffe7a0',r:40,dur:1.4});fxF({k:'motes',x:P.x,y:P.y,o:P,col:'#fff3c8',col2:'#ffd060',shape:'petal',n:12,r:30,dur:1});};
  const sk=SKILLS.aegisprayer,run=sk.run,fxf=SKILL_FX.aegisprayer;sk.run=function(){try{fxf.apply(this,arguments);}catch(e){}return run.apply(this,arguments);};}
if(typeof ZONE_FX!=='undefined'&&typeof fxF==='function')Object.assign(ZONE_FX,{
  windveil:(l,x,y)=>{fxF({k:'motes',x,y,col:'#e6faff',col2:'#9fe0ff',n:18,r:70,dur:1.1});fxF({k:'ring',x,y,col:'#bfefff',r:70,dur:.6});},
  stoneward:(l,x,y)=>{fxF({k:'icicles',x,y,col:'#b8a67e',r:40,n:5,dur:.8});fxF({k:'flare',x,y,col:'#e8d8a8',r:40,dur:.3,h:4});},
  hushfield:(l,x,y)=>{fxF({k:'rune',x,y,col:'#9a6ad0',g:'∅',r:90,dur:1.4});fxF({k:'motes',x,y,col:'#c9a8f0',col2:'#6a3aa0',n:14,r:80,dur:1.2});}});
