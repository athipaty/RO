"use strict";
/* ================= counters instead of limits (v2.3.60, user request) =================
   Player fights no longer cap anyone's stats (js/duel.js): "Damage taken", FLEE and double attack count in full, as
   against monsters. A build that gets too strong is answered by a counter another player can build, so the fight is
   decided by who brought the right answer, not by a wall nobody can pass:
     Pierce        ignore part of the target's "Damage taken −%" (and of a monster's DEF)   vs damage-cut tanks
     Wound         your hits cut a player's healing for 4 s                                   vs healers
     Silence       chance on hit to silence a player for 1.5 s (5 s immunity after)           vs instant casters
     True Strike   chance a hit cannot miss (monsters too)                                     vs high FLEE
     Steady cast   chance a hit does not interrupt your spell (monsters too)                   casters vs fast attackers
     Reflect       thorns (js/sigfx.js) now also hurts a player who hits you in melee         vs very fast attackers
   They come from sigils (js/sigils3.js) and from one passive of each first job (below, inherited by every calling).
   Every counter keeps growing past its knee, more slowly, and never reaches 100% (js/world.js, softCap).
   Stun, freeze, silence and Hushfield still stop a spell: Steady cast only shrugs off plain hits.
   The safety rules stay (js/duel.js): one hit takes at most 30% of your HP (40% crit), one attacker 50% in 1.2 s.
   The attacker's counters ride in its presence (xpc, xwn, xsl, xth) like its FLEE ("fl"). */

// ---- what I tell other players, and what I read from them ----
function pvpCounterOut(){if(!S)return {};const o={},r=v=>Math.round(v*10)/10;
  if(S.pierce)o.xpc=r(S.pierce);if(S.wound)o.xwn=r(S.wound);if(S.silence)o.xsl=r(S.silence);
  const th=typeof SFX!=='undefined'&&SFX.thorns;if(th)o.xth=r(th);return o;}
function pvpCounterIn(o,s){o.cPierce=clamp(fin(s.xpc),0,95);o.cWound=clamp(fin(s.xwn),0,95);o.cSil=clamp(fin(s.xsl),0,60);o.cThorns=clamp(fin(s.xth),0,60);}

// ---- hits I take from a player: their Wound and Silence (Pierce is read in pvpTaken itself) ----
const PVPW={until:0,pct:0},PVPSIL={immune:0},PVP_WOUND_T=4,PVP_SIL_T=1.5,PVP_SIL_IMMUNE=5;
{const _ptPC=pvpTaken;pvpTaken=function(raw,o){const d=_ptPC.apply(this,arguments);
  try{if(P&&!P.dead&&o){
    const w=fin(o.cWound);if(w>0){if(PVPW.until<now){PVPW.pct=0;floatT(P.x,P.y-52,'Wounded!','#e07a7a',12);}PVPW.pct=Math.max(PVPW.pct,w);PVPW.until=now+PVP_WOUND_T;}
    const sl=fin(o.cSil);if(sl>0&&now>=PVPSIL.immune){const res=(typeof SFX!=='undefined'&&SFX.ailres)||0;
      if(Math.random()*100<sl*(1-res/100)){if(!P.ail)P.ail={};P.ail.silence=Math.max(P.ail.silence||0,now+PVP_SIL_T);PVPSIL.immune=now+PVP_SIL_T+PVP_SIL_IMMUNE;
        P.casting=null;floatT(P.x,P.y-56,'Silenced!','#c58cff',14);}}}}catch(e){}
  return d;};}
const pvpWounded=()=>PVPW.until>now&&PVPW.pct>0&&typeof pvpActive==='function'&&pvpActive();
{const _hpPC=healP;healP=function(n){if(pvpWounded())n*=1-PVPW.pct/100;return _hpPC.apply(this,[n,...[].slice.call(arguments,1)]);};}

// ---- my melee hits on a player with Reflect: part comes back to me (never below 1 HP, at most 10% of my HP a hit) ----
{const _hmPC=hurtMob;hurtMob=function(m,dmg,crit,kind){const r=_hmPC.apply(this,arguments);
  try{if(m&&m.pvp&&P&&!P.dead&&S&&kind!=='mag'&&S.range<100&&dmg>0&&typeof pvpOther==='function'&&typeof pvpActive==='function'&&pvpActive()){
    const o=pvpOther(m),th=o?fin(o.cThorns):0;
    if(th>0){const back=Math.min(Math.round(dmg*th/100),Math.round(S.maxhp*.1));if(back>0){P.hp=Math.max(1,P.hp-back);P.hurtT=now;floatT(P.x,P.y-30,'−'+fmt(back),'#ffb070',13);}}}}catch(e){}
  return r;};}

// ---- Steady cast: a plain hit may not interrupt my spell ----
{const _icPC=interruptCast;interruptCast=function(){if(P&&P.casting&&S&&S.steady&&Math.random()*100<S.steady){floatT(P.x,P.y-44,'Steady!','#b8e0ff',12);return;}
  return _icPC.apply(this,arguments);};}

// ---- one passive of each first job also gives a counter (every advanced and master calling inherits it) ----
const PC_PASSIVE={ // skill: [stat, per level, weapon needed, English line, Thai line]
  bladecraft:['pierce',2,['sword','axe'],v=>`With a sword or axe, your attacks ignore ${v}% of the enemy's damage cut.`,v=>`ถือดาบหรือขวาน: การโจมตีของคุณไม่สนใจการลดความเสียหายของศัตรู ${v}%`],
  stoneblood:['thorns',1.5,null,v=>`${v}% of the melee damage you take is sent back to the attacker (monsters and players).`,v=>`ความเสียหายระยะประชิดที่คุณได้รับ ${v}% สะท้อนกลับไปยังผู้โจมตี (ทั้งมอนสเตอร์และผู้เล่น)`],
  manaflow:['steady',3,null,v=>`Getting hit has a ${v}% chance not to interrupt your spell.`,v=>`เมื่อถูกโจมตี มีโอกาส ${v}% ที่การร่ายจะไม่สะดุด`],
  owleye:['truestrike',2,['bow'],v=>`With a bow, ${v}% of your shots can never miss.`,v=>`ใช้ธนู: การยิงของคุณ ${v}% จะไม่พลาดเลย`],
  huntersluck:['wound',2,null,v=>`Players you hit heal ${v}% less for 4 s.`,v=>`ผู้เล่นที่โดนคุณโจมตีจะฟื้นฟูได้น้อยลง ${v}% เป็นเวลา 4 วินาที`],
  faith:['silence',.8,null,v=>`Your attacks have a ${v}% chance to silence a player for 1.5 s.`,v=>`การโจมตีของคุณมีโอกาส ${v}% ทำให้ผู้เล่นใบ้ 1.5 วินาที`],
  shadowsense:['pierce',1.5,null,v=>`Your attacks ignore ${v}% of the enemy's damage cut.`,v=>`การโจมตีของคุณไม่สนใจการลดความเสียหายของศัตรู ${v}%`],
  nimblehands:['wound',2,['dagger'],v=>`With a dagger, players you hit heal ${v}% less for 4 s.`,v=>`ถือมีดสั้น: ผู้เล่นที่โดนคุณโจมตีจะฟื้นฟูได้น้อยลง ${v}% เป็นเวลา 4 วินาที`]};
{const _pbPC=passiveB;passiveB=function(){const b=_pbPC.apply(this,arguments);if(!P||!P.skills)return b;const wt=wieldType();
  for(const id in PC_PASSIVE){const l=P.skills[id]||0,[k,per,need]=PC_PASSIVE[id];if(!l||(need&&!need.includes(wt)))continue;b[k]=(b[k]||0)+l*per;}
  return b;};}
for(const id in PC_PASSIVE){const sk=SKILLS[id];if(!sk||typeof sk.desc!=='function')continue;const d=sk.desc,[,per,,en,th]=PC_PASSIVE[id];
  sk.desc=function(l){const v=+(Math.max(1,l||1)*per).toFixed(1),line=typeof LANG!=='undefined'&&LANG==='th'?th(v):en(v);return d.apply(this,arguments)+' '+line;};}

// ---- the Status window and the gear compare list show them ----
function pvpCounterRows(){if(!S)return '';const row=(n,v)=>`<div><span>${n}</span><span>${v}</span></div>`,sfx=typeof SFX!=='undefined'?SFX:{};let h='';
  if(S.pierce)h+=row('Pierce',`+${S.pierce}%`);if(S.wound)h+=row('Wound',`${S.wound}%`);if(S.silence)h+=row('Silence chance',`${S.silence}%`);
  if(S.truestrike)h+=row('True Strike',`${S.truestrike}%`);if(S.steady)h+=row('Steady cast',`${S.steady}%`);
  if(sfx.thorns)h+=row('Reflect melee damage',`${sfx.thorns}%`);if(sfx.ailres)h+=row('Ailment resist',`${sfx.ailres}%`);return h;}
if(typeof GC_STATS!=='undefined')GC_STATS.push(['pierce','Pierce','เจาะเกราะ','%'],['wound','Wound','บาดแผล','%'],['silence','Silence','ใบ้','%'],
  ['truestrike','True Strike','ไม่พลาด','%'],['steady','Steady cast','ร่ายไม่สะดุด','%']);
if(typeof TH!=='undefined')Object.assign(TH,{'Wounded!':'บาดแผล!','Silenced!':'ใบ้!','Steady!':'ไม่สะดุด!'});
