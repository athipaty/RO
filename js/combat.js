"use strict";
/* ================= combat ================= */
function floatT(x,y,txt,col,size=15){texts.push({x:x+rnd(-6,6),y,txt,col,size,t0:now,dur:.9,vx:rnd(-28,28)});}
/* damage YOU take (v1.49.1): its own look so it never mixes up with the damage you deal. Yours: white, warm white
   for big hits, gold for crits. Taken: a minus sign, rose red, and deep crimson and bigger for a critical hit. */
const HURT_COL='#ff5a78',HURT_CRIT='#ff1f4a';
function hurtNum(x,y,d,crit){floatT(x,y,'-'+fmt(d),crit?HURT_CRIT:HURT_COL,crit?22:16);}
// keep the log short, but never remove the chat tabs at its top
function trimLog(el,max){while(el.children.length>max){const f=el.firstElementChild&&el.firstElementChild.id==='logTabs'?el.children[1]:el.firstElementChild;if(!f)break;f.remove();}}
function addLog(msg,cls='l-sys'){const el=$('#log');const d=document.createElement('div');d.className=cls;d.textContent=msg;el.appendChild(d);trimLog(el,60);el.scrollTop=el.scrollHeight;}
/* (v2.1.2) a target still in the fight: a monster here, or a player's stand-in in a duel / the arena / a guild war.
   Skills with follow-up hits (Twin Fang's second stab, poison ticks, Thousand Cuts...) checked mobs.includes(t), which a
   player never passes, so in player fights only their first hit landed. */
function liveFoe(t){return !!t&&!t.dead&&(mobs.includes(t)||(!!t.pvp&&typeof pvpEnts==='function'&&pvpEnts().includes(t)));}
function aoe(x,y,r,fn){for(const m of mobs)if(!m.dead&&Math.hypot(m.x-x,m.y-y)<=r+m.d.size)fn(m);}
function shoot(from,to,kind,col,onHit,hostile){shots.push({x:from.x,y:from.y-10,to,kind,col,onHit,spd:kind==='arrow'?620:440,hostile});}
function dealPhys(m,mult,o={}){
  if(m.dead)return;const crit=Math.random()*100<mobCritChance(m.d,S.crit+(o.critPlus||0));
  if(!o.sure&&!crit&&!(S.truestrike&&Math.random()*100<S.truestrike)){const hc=clamp(80+S.hit-m.d.flee-(ailOn('blind')?45:0),5,100);if(Math.random()*100>hc){floatT(m.x,m.y-m.d.size-8,'Miss','#aab4c4',13);sfx('miss');if(zoneHost())sendHit(m,0,0);else provoke(m);return;}}
  const em=elemMult(o.el,m.d.el);let dmg=S.atk*mult*rnd(.9,1.1);dmg=crit?dmg*(1.5+(S.critdmg||0)/100):dmg-m.d.def*.6*(1-(S.pierce||0)/100);dmg*=em*(typeof sizeRaceMult==='function'?sizeRaceMult(m,'phys'):1);
  if(em!==1)elemHint(m,em);if(o.ail&&Math.random()<o.ail[1])ailMob(m,o.ail[0],o.ail[2]);
  hurtMob(m,em===0?0:Math.max(1,Math.round(dmg)),crit,'phys');}
function dealMag(m,mult,el,ail){
  if(m.dead)return;const em=elemMult(el,m.d.el);let dmg=(S.matk*mult*rnd(.92,1.08)-m.d.def*.3)*em*(typeof sizeRaceMult==='function'?sizeRaceMult(m,'mag'):1);
  if(em!==1)elemHint(m,em);if(ail&&Math.random()<ail[1])ailMob(m,ail[0],ail[2]);
  hurtMob(m,em===0?0:Math.max(1,Math.round(dmg)),false,'mag');}
function provoke(m){if(!m.dead){m.state='chase';m.aggroed=true;}}
/* (v2.3.800, owner request) a hit makes a monster stumble for .22 s, so a fast bow nailed even the biggest boss to the spot.
   High bosses (Lv 50+) and world bosses now keep walking through hits; stuns, freezes and slows still work. Same rule in the server's sim.js. */
function mobSteady(m){const d=m&&m.d;return !!d&&!!(m.world||d.world||(d.boss&&d.lv>=50));}
function knock(m,src){const dx=m.x-src.x,dy=m.y-src.y,sx=(dx-dy)*ISO,sy=(dx+dy)*ISO/2,n=Math.hypot(sx,sy)||1;
  m.kbX=sx/n;m.kbY=sy/n;m.kbT=now;if(!mobSteady(m))m.stunUntil=now+.22;fx.push({k:'spark',x:m.x,y:m.y-m.d.size*.9,t0:now,dur:.22,r:rnd(0,6)});}
function hurtMob(m,dmg,crit,kind){m.hitF=now;m.myDmg=(m.myDmg||0)+dmg;const client=!!zoneHost();knock(m,P);
  if(client){const left=m.hp-dmg;m.hp=Math.max(1,left);sendHit(m,dmg,0);
    // our hits finished it: stop swinging now instead of waiting for the server to say so
    if(left<=0&&!m.dying){m.dying=now;killFx(m);if(P.target===m){P.target=null;P.queued=null;}}}else{m.hp-=dmg;provoke(m);showHit(m,dmg);}
  if(crit){sfx('crit');hitStop(.09);shakeUntil=now+.2;fx.push({k:'critburst',x:m.x,y:m.y-m.d.size,t0:now,dur:.35});
    texts.push({x:m.x,y:m.y-m.d.size-12,txt:fmt(dmg),col:'#fff2c0',size:26,t0:now,dur:1,burst:1,vx:(Math.random()<.5?-1:1)*rnd(40,95),vy:rnd(105,175)});} // each crit flies off its own way (v1.35.2)
  // a hit that takes a bigger share of the monster's health shows a bigger, warmer number (v1.20.4)
  else{sfx(kind==='mag'?'zap':hitSound());const sh=m.d&&m.d.hp?dmg/m.d.hp:0;floatT(m.x,m.y-m.d.size-8,fmt(dmg),sh>.25?'#ffe6a0':'#ffffff',15+Math.min(9,Math.round(sh*36)));}
  if(!client&&m.hp<=0){hitStop(.05);killMob(m);}}
// the moment your hits finish a monster: flash, ring and shards, a tiny freeze and a shake for big ones
function killFx(m){m.burstT=now;fx.push({k:'killburst',x:m.x,y:m.y,s:m.d.size,col:m.d.col||'#d8e0a0',t0:now,dur:.6});hitStop(m.d.boss?.12:.05);if(m.d.boss||m.d.size>=24)shakeUntil=Math.max(shakeUntil,now+(m.d.boss?.35:.15));}
function hitSound(){const w=P.eq.weapon&&ITEMS[P.eq.weapon.id];const t=w&&w.wt;return t==='sword'||t==='axe'?'hitBlade':t==='bow'?'hitArrow':'hitBlunt';}
function killMob(m){
  m.dead=true;m.dying=0;m.hp=0;m.respawnAt=now+(m.d.respawn||rnd(20,30)); // (v2.3.379) 20-30 s (was 9-15 s): over-levelled heroes cleared a field faster than it filled back up
  if(P.target===m){P.target=null;P.queued=null;}
  fx.push({k:'poof',x:m.x,y:m.y,col:m.d.col,t0:now,dur:.45});if(!(now-(m.burstT||-9)<3)&&(m.myDmg||0)>0)killFx(m);
  const mine=(m.myDmg||0)>0;m.myDmg=0;if(!mine)return; // in a shared world you are rewarded for monsters you hit
  sfx('kill');
  const sh=partyExpShare(m.d.exp,m.d.jexp);gainExp(sh.e,sh.j);
  questKill(m.d.id);
  if(m.d.boss)announce('boss',m.d.id);
  if(!serverSim())for(const [id,ch] of m.d.drops)if(Math.random()<ch)dropLoot(m,id);
  if(!serverSim()&&Math.random()<(m.d.sigChance||SIG_CHANCE)){dropLoot(m,m.d.id+'_sig',{rare:true});addLog(`A ${m.d.name} Sigil dropped! Pick it up.`,'l-rare');sfx('rare');announce('sig',m.d.id);fx.push({k:'beam',x:m.x,y:m.y,t0:now,dur:1.6});}
  if(m.d.boss&&!m.d.world){const r=(m.d.respawn||180)/60;addLog(`The ${m.d.name} has been defeated! It will rise again in ${Math.round(r*2)/2} minutes.`,'l-rare');}
  // monsters drop items, not gold (sell the loot instead); bosses still drop a gold pouch
  if(!serverSim()&&m.d.boss)dropLoot(m,null,{gold:Math.round(m.d.lv*rnd(1.5,3)*8)});
}
function dropLoot(m,id,o={}){
  let x=m.x,y=m.y;for(let k=0;k<6;k++){const a=rnd(0,7),r=rnd(14,36),tx=m.x+Math.cos(a)*r,ty=m.y+Math.sin(a)*r;if(canStand(tx,ty,4)){x=tx;y=ty;break;}}
  const rar=id?rarityOf(id):0;if(rar>=2&&!o.rare)announce('drop',id);
  loot.push({id,gold:o.gold||0,rare:!!o.rare||rar>=2,boss:!!(m&&m.d&&m.d.boss),x,y,fx:m.x,fy:m.y,t0:now+loot.length%6*.04,exp:now+120,uid:++lootId});}
function pickUp(l){const i=loot.indexOf(l);if(i<0)return;
  if(!l.gold&&carryWeight()+itemWeight(l.id)>maxWeight()){l.tooHeavy=true;floatT(P.x,P.y-40,'Too heavy!','#ff9a6a',13);addLog(`You are carrying too much to pick up ${ITEMS[l.id].name}.`,'l-bad');return;}
  loot.splice(i,1);
  if(l.gold){const g=typeof sfxGold==='function'?sfxGold(l.gold):l.gold;P.gold+=g;sfx('coin');floatT(P.x,P.y-40,`+${fmt(g)} gold`,'#ffcf5a',13);} // sfxGold: Gold % sigils (js/sigfx.js)
  else{giveItem(l.id,1,true);if(l.rare)sfx('rare');}}
function lootAt(sc){let best=null,bd=1e9;const pad=touchPick?26:15;for(const l of loot){const q=proj(l.x,l.y),d=Math.hypot(q.x-sc.x,q.y-6-sc.y);if(d<pad&&d<bd){bd=d;best=l;}}return best;}
function goLoot(l){P.target=null;P.queued=null;P.npcGoal=null;P.lootGoal=l;if(dist(P,l)<30){pickUp(l);P.lootGoal=null;}else pathTo(l.x,l.y,true);}
function dropText(d){const pc=c=>{const v=c*100;return(v>=10||v===Math.round(v)?Math.round(v):v.toFixed(1))+'%';};
  return [...d.drops.map(([id,c])=>`${ITEMS[id].name} ${pc(c)}`),`Sigil ${pc(d.sigChance||SIG_CHANCE)}`].join(' · ');}
function hurtPlayer(dmg,src){
  if(P.dead)return;if(S&&S.dmgred)dmg=Math.max(1,Math.round(dmg*(1-S.dmgred/100)));if(typeof manaShield==='function')dmg=manaShield(dmg);P.hp-=dmg;P.sitting=false;P.hurtT=now;interruptCast();if(P.ail&&P.ail.sleep)delete P.ail.sleep;fx.push({k:'spark',x:P.x,y:P.y-24,t0:now,dur:.22,r:rnd(0,6),col:'#ff8a7a'});sfx('hurt');hurtNum(P.x,P.y-30,dmg,false);
  if(P.hp<=0){P.hp=0;die(src);}
}
/* (v2.3.424, user request: bosses still easy alone) a high FLEE dodged almost every blow (FLEE 505 against a Lv 95 boss's
   HIT 202: 5%, the floor), so no boss could hurt a dodge build however much HP it had. A boss's blows still land at
   least BOSS_TOUGH.hitFloor of the time (js/bosstough.js): FLEE keeps paying off against everything else, and down to
   that line against bosses. (v2.3.787, owner request) World bosses follow it too. */
function mobHitChance(d){const B=typeof BOSS_TOUGH!=='undefined'&&BOSS_TOUGH.hitFloor,fl=B&&d&&d.boss?((d.lv|0)<BOSS_TOUGH.minLv?B.low:d.mini?B.mini:B.boss):5;
  return clamp(85+d.hit-S.flee,fl,95);}
// (v2.3.427) your critical chance against a monster: bosses resist it and cap it (BOSS_TOUGH.critRes/critCap); (v2.3.788, owner request) world bosses too
function mobCritChance(d,c){const B=typeof BOSS_TOUGH!=='undefined'&&BOSS_TOUGH.critRes;if(!B||!d||!d.boss)return c;
  const k=(d.lv|0)<BOSS_TOUGH.minLv?'low':d.mini?'mini':'boss';return Math.max(0,Math.min(BOSS_TOUGH.critCap[k],c-B[k]));}
function mobAttack(m){
  if(Math.random()*100<softCap(1+S.luk*.1,10,25)){floatT(P.x,P.y-30,'Lucky!','#7fe08a',14);fx.push({k:'ring',x:P.x,y:P.y,r:26,col:'#9ff0a8',t0:now,dur:.3});return;}
  const hc=mobHitChance(m.d);
  if(Math.random()*100>hc){floatT(P.x,P.y-30,'Dodge','#9fd3ff',13);return;}
  hurtPlayer(Math.max(1,Math.round(m.d.atk*rnd(.85,1.1)-S.def*.6)),m.d.name);
  if(m.d.ail)tryAilment(m.d.ail);
}
let HEAL_FLAT=0;
function healP(n){if(HEAL_FLAT)n*=HP_K;n=Math.max(1,Math.round(n*(1+((S&&S.heal)||0)/100)));P.hp=Math.min(S.maxhp,P.hp+n);floatT(P.x,P.y-30,'+'+fmt(n),'#7fd38a',16);fx.push({k:'heal',x:P.x,y:P.y,t0:now,dur:.6});sfx('heal');}
function buff(id,name,dur,b){P.buffs[id]={name,until:now+dur,b};fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#f0e0a0',t0:now,dur:.5});addLog(`${name} is active for ${dur}s.`,'l-good');S=computeStats();}

const EXPLOG=[];
function gainExp(e,j){
  if(P.lv>=99)P.exp=0;
  if(isRested()){e=Math.round(e*(1+REST_BONUS));j=Math.round(j*(1+REST_BONUS));}
  if(typeof blessLeft==='function'&&blessLeft()>0){e=Math.round(e*(1+DG_BLESS));j=Math.round(j*(1+DG_BLESS));} // (v2.0.21) the daily gift's Blessing
  {const eb=typeof eventExpBonus==='function'?eventExpBonus():0;if(eb){e=Math.round(e*(1+eb));j=Math.round(j*(1+eb));}}
  // no floating +EXP / +Job over the hero after a kill since v1.21.5: the status box bars show it, and fights stay clearer
  if(e>0&&P.lv<99){EXPLOG.push({t:Date.now(),e});while(EXPLOG.length>500)EXPLOG.shift();}
  P.exp+=e;
  const jm=jobMax(P.cls);if(P.jl<jm)P.jexp+=j;
  let lvUp=false,jUp=false;
  let mile=0;
  while(P.lv<99&&P.exp>=expNeed(P.lv)){P.exp-=expNeed(P.lv);P.lv++;P.statPts+=Math.floor(P.lv/5)+3;lvUp=true;if(P.lv%5===0)mile=P.lv;}
  while(P.jl<jm&&P.jexp>=jexpNeed(P.jl)){P.jexp-=jexpNeed(P.jl);P.jl++;P.skillPts++;jUp=true;}
  if(P.jl>=jm)P.jexp=0;
  if(P.lv>=99)P.exp=0; // the base level cap: nothing more to fill
  if(lvUp){sfx('levelup');fx.push({k:'lvpillar',o:P,x:P.x,y:P.y,t0:now,dur:2.6});if(mile)announce('lv',mile);S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;fx.push({k:'lvl',x:P.x,y:P.y,t0:now,dur:1.6,txt:'LEVEL UP'});addLog(`Base level ${P.lv}! You have ${P.statPts} stat points to spend.`,'l-lvl'); /* (v1.66.1) no keys on a phone */save();}
  if(jUp){if(!lvUp)sfx('jobup');fx.push({k:'lvl',x:P.x,y:P.y-18,t0:now,dur:1.6,txt:'JOB UP',col:'#62bf86'});addLog(`Job level ${P.jl}! You have ${P.skillPts} skill points.`,'l-lvl');
    if(P.cls==='novice'&&P.jl>=10)addLog('You can now choose a calling. Talk to Guildmaster Corvin in Hearthvale.','l-rare');
    if(TRIALS[P.cls]&&P.jl===JOB2_LV&&!P.trial)addLog('You are ready for an advanced calling. Talk to Guildmaster Corvin in Hearthvale to begin your trial.','l-rare');refreshPanel();}
  if(lvUp)refreshPanel();
}
function die(src){
  P.deadT=now;P.dead=true;P.casting=null;P.ail={};P.target=null;P.path=[];P.queued=null;
  // v1.45.4 dying ends every skill and potion buff (yours and ones from party members); Well rested stays
  if(P.buffs&&Object.keys(P.buffs).length){P.buffs={};S=computeStats();addLog('Your buffs wore off when you fell.','l-bad');}
  const loss=P.lv>1?Math.floor(expNeed(P.lv)*.01):0;P.exp=Math.max(0,P.exp-loss);
  $('#deathMsg').textContent=`Struck down by ${src}.`+(loss?` You lost ${fmt(loss)} experience.`:'');
  $('#death').hidden=false;sfx('death');addLog(`You were defeated by ${src}.`,'l-bad');
}

/* ================= items ================= */
function invFind(id){return P.inv.find(e=>e.id===id&&e.n!==undefined);}
function giveItem(id,n=1,announce){
  const it=ITEMS[id];
  if(it.type==='weapon'||it.type==='armor'||it.type==='accessory'||it.type==='head'||it.type==='face'||it.type==='mouth'||it.type==='shoes'){for(let i=0;i<n;i++)P.inv.push({id,uid:uid++,s:Array(it.slots).fill(null)});}
  else{const e=invFind(id);if(e)e.n+=n;else P.inv.push({id,n});}
  if(announce){sfx('pickup');}if(announce)addLog(`You got ${it.name}${n>1?' ×'+n:''}.`,'l-loot');
  refreshPanel();rebuildHotbar();
}
function takeItem(id,n=1){const e=invFind(id);if(!e||e.n<n)return false;e.n-=n;if(e.n<=0)P.inv.splice(P.inv.indexOf(e),1);return true;}
function canEquip(it){
  if(P.lv<it.lv)return `Requires base level ${it.lv}.`;
  if(it.type==='weapon'&&!CLASSES[P.cls].weapons.includes(it.wt))return `A ${CLASSES[P.cls].name} cannot use ${it.wt}s.`;
  return null;
}
function useInv(i,want){
  const e=P.inv[i];if(!e||P.dead)return;const it=ITEMS[e.id];
  if(it.type==='use')return useItem(e.id);
  if(it.noShop)return showItemCard(e.id);if(it.type==='etc'){addLog(`${it.name} sells for ${sellValue(e.id)} gold at the General Store.`);return;}
  if(it.type==='sigil'){openSocket(e.id);return;} // js/socket.js: pick the gear, then OK
  const why=canEquip(it);if(why){addLog(why,'l-bad');return;}
  // (v1.53.0) two accessory slots: a new accessory fills an empty one (the first, then the second)
  // (v1.60.4) the same accessory can be worn twice, and with both slots full you pick which one to swap (want: 'accessory' or 'acc2')
  let slot=it.type;
  if(slot==='accessory'){const a=P.eq.accessory,b=P.eq.acc2;
    if(want==='accessory'||want==='acc2')slot=want;else if(a&&!b)slot='acc2';}
  const old=P.eq[slot];
  P.inv.splice(i,1);P.eq[slot]=e;if(old)P.inv.push(old);
  addLog(`Equipped ${it.name}.`);S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);refreshPanel();save();
}
function unequip(slot){const e=P.eq[slot];if(!e)return;P.eq[slot]=null;P.inv.push(e);S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);refreshPanel();}
function useItem(id){
  if(P.dead)return;const it=ITEMS[id];
  if(!invFind(id)){addLog(`You have no ${it.name}.`,'l-bad');return;}
  const grp=potGroup(it);if((P.cd[grp]||0)>now)return;
  if(typeof useTravelItem==='function'&&useTravelItem(id))return;
  if(it.cure){if(!Object.keys(P.ail||{}).some(ailOn)){addLog('You have no ailments to cure.');return;}cureAll();}
  else if(it.heal){if(P.hp>=S.maxhp)return;HEAL_FLAT++;try{healP(it.heal);}finally{HEAL_FLAT--;}}
  else if(it.sp){if(P.sp>=S.maxsp)return;P.sp=Math.min(S.maxsp,P.sp+it.sp);floatT(P.x,P.y-30,'+'+it.sp+' SP','#7ab0f0',15);}
  else if(it.home){zoneGo('town',()=>{if(!invFind(id))return;takeItem(id);enterZone('town');addLog('The scroll carries you home.');save();});return;}
  else if(it.tele){if(Z.D.safe){addLog('Drift Leaves only work outside town.','l-bad');return;}
    const i=Z.spawnTiles[Math.floor(Math.random()*Z.spawnTiles.length)];P.x=(i%Z.w+.5)*TILE;P.y=(((i/Z.w)|0)+.5)*TILE;P.path=[];P.target=null;fx.push({k:'ring',x:P.x,y:P.y,r:30,col:'#7fd36a',t0:now,dur:.5});}
  takeItem(id);P.cd[grp]=now+potCd(it);P.cdLen=P.cdLen||{};P.cdLen[grp]=potCd(it);refreshPanel();
}
/* #14 potion cooldowns tuned for melee: HP, SP and cure tonics each have their own timer, so a fighter can
   drink HP and SP back to back. Close-range fighters drink HP tonics fastest; AGI shortens it further. */
function potGroup(it){return it.heal?'pot_hp':it.sp?'pot_sp':it.cure?'pot_cure':'item';}
function potCd(it){if(it.cure)return 2.5;if(it.sp&&!it.heal)return 1.2;
  if(!it.heal)return .25;const base=it.heal>=150?.8:.5,agi=(typeof S!=='undefined'&&S&&S.agi)||0;
  return +(base*((typeof S!=='undefined'&&S&&S.ranged)?1.6:1)*Math.max(.6,1-agi/200)).toFixed(2);}
// monster materials sell for 2.5x their listed price (they replace the gold monsters used to drop)
// v1.40.6 anything a shop sells (the stores and the smith's ore and stone) sells back for half its price, so buying
// and selling again never makes gold; monster loot no shop sells keeps its higher value
const shopSells=id=>(typeof SHOP!=='undefined'&&SHOP.includes(id))||(typeof ROYAL_SHOP!=='undefined'&&ROYAL_SHOP.includes(id))||id==='emberore'||id==='glintstone';
const sellValue=id=>{const it=ITEMS[id];if(shopSells(id))return Math.floor(it.price/2);return it.type==='etc'?Math.round(it.price*1.5):Math.floor(it.price/2);}; // (v2.3.529, user request) monster loot sells for x1.5 its price (was x2)

/* ================= skills use ================= */
function skillReady(id){return (P.cd[id]||0)<=now;}
function useSkill(id){
  const l=castLv(id);if(!l||P.dead||P.casting)return;const sk=SKILLS[id];if(sk.kind==='passive')return;
  if((sk.kind==='target'||sk.kind==='area')&&(!P.target||P.target.dead)&&typeof followAssist==='function')followAssist();
  /* nothing targeted: a single-target skill goes for the nearest monster, like the Attack button */
  if(sk.kind==='target'&&(!P.target||P.target.dead)&&!Z.D.safe&&skillReady(id))targetNearest(true);
  if(!skillReady(id))return;
  if(P.heavy>1){tooHeavy();return;}
  if(ailHeld()||ailOn('silence')){floatT(P.x,P.y-40,ailOn('silence')?'Silenced':'Cannot act','#c58cff',12);return;}
  const cost=sk.sp(l);
  if(P.sp<cost){floatT(P.x,P.y-30,'Not enough SP','#7ab0f0',13);return;}
  if(sk.kind==='target'||sk.kind==='area'){
    const t=P.target&&!P.target.dead?P.target:null;
    if(sk.kind==='target'&&!t){addLog(`Select a target for ${sk.name} first.`,'l-bad');return;}
    if(t&&dist(P,t)>sk.range+t.d.size){P.queued=id;return;}
    if(sk.kind==='area'){const x=t?t.x:P.x,y=t?t.y:P.y;beginCast(id,l,cost,()=>sk.run(l,x,y));return;}
    P.face=sface(t.x-P.x,t.y-P.y);beginCast(id,l,cost,()=>sk.run(l,t));return;
  }
  beginCast(id,l,cost,()=>sk.run(l));
}
// (v2.3.59, user request) DEX cuts casting by 1% for every 1.2 DEX as before up to 75% (DEX 90), and past that keeps
// cutting more slowly toward 100%; the "Cast time" bonus works the same way (js/world.js). A cast that comes out
// shorter than 0.1 s is instant: no cast bar at all, so a strong enough caster has no casting.
const CAST_INSTANT=.1;
function castCut(){return Math.min(.999,softCap(Math.max(0,S.dex)/1.2,75,100)/100);}
function castTime(id){const c=CAST[id];if(!c)return 0;const t=c*(1-castCut())*(1-(S.cast||0)/100);return t<CAST_INSTANT?0:t;}
function beginCast(id,l,cost,fn){const ct=castTime(id);if(!ct)return castNow(id,l,cost,fn);
  P.casting={id,l,cost,fn,t0:now,dur:ct,tgt:P.target};P.moving=false;P.queued=null;P.sitting=false;P.path=[];sfx('cast');}
function castTick(){const c=P.casting;if(!c)return;
  if(P.moving){P.casting=null;return;} // (v2.3.324, user request) no "Cast cancelled" text: too noisy; the cast bar simply goes
  if(SKILLS[c.id].kind==='target'&&(!c.tgt||c.tgt.dead)){P.casting=null;return;}
  if(now>=c.t0+c.dur){P.casting=null;if(P.sp<c.cost){floatT(P.x,P.y-30,'Not enough SP','#7ab0f0',13);return;}castNow(c.id,c.l,c.cost,c.fn);}}
function interruptCast(){if(P.casting){P.casting=null;floatT(P.x,P.y-44,'Interrupted!','#ff9a6a',13);}}
let heavyMsgT=0;function tooHeavy(){if(now<heavyMsgT)return;heavyMsgT=now+4;floatT(P.x,P.y-40,'Too heavy!','#ff9a6a',13);addLog('You are carrying over 90% of your weight limit and cannot fight. Sell or drop something.','l-bad');}
function castNow(id,l,cost,fn){P.sp-=cost;P.cd[id]=now+SKILLS[id].cd;P.queued=null;P.sitting=false;P.atkT=Math.max(P.atkT,.25);
  /* no skill-name popup when a cast finishes (user request): the effect itself shows the skill */sfx('skill');fn();}

/* ================= party, contracts, auto-hunt ================= */
function partyCount(){return P?partyMatesHere().length:0;}
/* (v2.3.728, user request) the three contracts change every day: picked at random (the same all day for this hero) from
   the ordinary monsters that live somewhere in the world and are closest to your level (the nearest 9, so never far off),
   and not the monster of the contract you finished last. Rewards are worked out exactly as before. */
function contractOffers(){
  const live=new Set();for(const z of Object.values(ZONES))for(const x of z.mobs||[])live.add(x[0]);
  const all=Object.values(MOBS).filter(m=>!m.boss&&!m.world&&live.has(m.id)&&m.id!==P.qLast);
  const near=all.map(m=>({m,d:Math.abs(m.lv-P.lv)})).sort((a,b)=>a.d-b.d||(a.m.id<b.m.id?-1:1)).slice(0,9);
  let h=2166136261;for(const ch of (typeof today==='function'?today():new Date().toISOString().slice(0,10))+'|'+(P.name||'')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}
  const rnd=()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;h^=h>>>16;return (h>>>0)/4294967296;};
  for(let i=near.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[near[i],near[j]]=[near[j],near[i]];}
  return near.slice(0,3).sort((a,b)=>a.m.lv-b.m.lv).map(({m})=>{
    const need=m.lv>=30?8:m.lv>=14?10:12;
    return {mob:m.id,need,exp:Math.round(m.exp*need*.9),jexp:Math.round(m.jexp*need*.7),gold:m.lv*need*8};});
}
function questKill(id){const q=P.quest;if(!q||q.mob!==id)return;q.have=Math.min(q.need,q.have+1);
  if(q.have>=q.need){P.quest=null;P.qLast=id;addLog(`Contract complete: ${q.need} ${MOBS[id].name}. Reward: ${fmt(q.exp)} EXP, ${fmt(q.gold)} gold.`,'l-rare');
    P.gold+=q.gold;sfx('fanfare');fx.push({k:'lvl',x:P.x,y:P.y-30,t0:now,dur:1.6,txt:'CONTRACT DONE',col:'#ffcf5a'});announce('quest',id);gainExp(q.exp,q.jexp);save();}
  refreshPanel();}
// with the Loot switch off (Best), auto-hunt still collects what matters: equipment, sigils (cards), anything with a coloured name, and boss drops
function lootMatters(l){if(!l||l.ghost)return false;if(l.boss||l.rare)return true;
  if(l.id&&typeof rarityOf==='function'&&rarityOf(l.id)>=1)return true; // anything with a coloured name (Uncommon or better)
  const it=l.id&&ITEMS[l.id];
  return !!it&&(it.type==='sigil'||(typeof GEAR!=='undefined'?GEAR.includes(it.type):['weapon','armor','head','accessory','face','mouth','shoes'].includes(it.type)));}
function autoHunt(){
  if(!P.auto||P.dead||Z.D.safe)return;
  const f=P.hp/S.maxhp;
  /* (v1.72.1) any HP tonic you carry, the smallest that covers most of what you are missing (it used to know only Amber
     and Red, which heal too little late on), and
     against a boss from 55% HP, since one boss blow and a slam can take half your HP */
  const vsBoss=!!(P.target&&!P.target.dead&&P.target.d&&P.target.d.boss);
  if(f<(vsBoss?.55:.4)&&(P.cd.pot_hp||0)<=now){const have=['red','orange','crimson','grandtonic','phoenix'].filter(id=>ITEMS[id]&&invFind(id)),miss=S.maxhp-P.hp;
    const pot=have.find(id=>ITEMS[id].heal*HP_K>=miss*.8)||have[have.length-1]||null; // the smallest that covers most of what is missing
    if(pot)useItem(pot);} /* no pause when out of tonics (user request): auto-hunt keeps going until HP runs out */
  /* "Stay here" (P.autoStay, switch on the Auto card): only monsters and loot near the spot where auto-hunt started,
     and walk back there when idle. The spot is set in js/autostay.js. */
  const st=P.autoStay&&typeof AUTOSTAY!=='undefined'&&AUTOSTAY.z===zoneId?AUTOSTAY.at:null,inR=(o,r)=>!st||dist(o,st)<r;
  /* (v2.3.0, user request) drops that just fell count too: auto-hunt waits the moment they need to land instead of
     walking off to the next monster and coming back for them */
  if((!P.target||P.target.dead)&&!P.path.length&&!P.lootGoal){let bl=null,bd=320;for(const l of loot)if(!l.tooHeavy&&!l.dropped&&(P.autoLoot!==false||lootMatters(l))&&inR(l,AUTOSTAY_R)){const d=dist(l,P);if(d<bd){bd=d;bl=l;}}
    if(bl){if(now>bl.t0+.4)goLoot(bl);return;}}
  if((!P.target||P.target.dead)&&!P.path.length){let best=null,bd=650;for(const m of mobs)if(!m.dead&&!m.dying&&inR(m,AUTOSTAY_R+m.d.size)){const d=dist(m,P);if(d<bd){bd=d;best=m;}}if(best){P.target=best;P.queued=null;P.sitting=false;P.holdPos=false;}
    else if(st&&!P.lootGoal&&dist(P,st)>48)pathTo(st.x,st.y,true);}
}
const AUTOSTAY_R=260;

/* ================= zones & entities ================= */
// (v2.3.667, owner request) only the weakest monster appears round the spot where new heroes start (new players died in
// their first seconds to Hoppers and Mossbugs standing there). The server runs the monsters online and has the same
// rule (routes/embervale/sim.js EASY_START): change both together. No monster's numbers change.
const EASY_START={meadow:{x:144,y:400,r:620,mob:'sproutling',near:.6}};
function easyTile(type,zid,z){const E=EASY_START[zid];if(!E)return -1;
  const inR=i=>Math.hypot((i%z.w+.5)*TILE-E.x,(((i/z.w)|0)+.5)*TILE-E.y)<E.r;
  if(!z.easyIn){z.easyIn=z.spawnTiles.filter(inR);z.easyOut=z.spawnTiles.filter(i=>!inR(i));}
  const l=type===E.mob?(Math.random()<E.near?z.easyIn:null):z.easyOut;
  return l&&l.length?l[Math.floor(Math.random()*l.length)]:-1;}
function spawnMob(type,m,lead){
  let i=easyTile(type,Z.id,Z);if(i<0)i=Z.spawnTiles[Math.floor(Math.random()*Z.spawnTiles.length)];
  m=m||{};if(lead)m.lead=lead;
  // an escort appears beside its living leader
  const L=m.lead&&mobs.find(o=>o.d&&o.d.id===m.lead&&!o.dead);
  if(L){const lx=Math.floor(L.x/TILE),ly=Math.floor(L.y/TILE);for(let k=0;k<20;k++){const tx=lx+Math.round(rnd(-2.4,2.4)),ty=ly+Math.round(rnd(-2.4,2.4)),j=ty*Z.w+tx;
    if(tx>0&&ty>0&&tx<Z.w-1&&ty<Z.h-1&&!BLOCK[Z.t[j]]&&Z.reach[j]){i=j;break;}}}
  const d=MOBS[type];const x=(i%Z.w+.5)*TILE,y=(((i/Z.w)|0)+.5)*TILE;
  Object.assign(m,{calls:0,d,x,y,sx:x,sy:y,hp:d.hp,state:'idle',atkT:0,wT:rnd(0,3),tx:null,ty:null,face:1,hitF:-9,dead:false,slowUntil:0,aggroed:false,ph:Math.random()*6,slamT:now+6,slamAt:0,zoneT:now+4,sigT:now+6});
  return m;
}
function enterZone(id,from){
  zoneId=id;Z=getZone(id);P.zone=id;mobs=[];wbMob=null;fx=[];shots=[];loot=[];P.lootGoal=null;hoverLoot=null;
  if(Z.D.mobs)for(const [type,n,lead] of Z.D.mobs)for(let k=0;k<n;k++)mobs.push(spawnMob(type,null,lead));
  mobs.forEach((m,i)=>m.idx=i);NET.srv=null;NET.zt=Date.now();NET.evs=[];NET.hits=[];NET.evSeen.clear();NET.wasClient=false;NET.lastSent='';NET.sendT=0;
  {const b=mobs.find(m=>m.d.boss);if(b)addLog(b.d.id==='warlord'?'The ground smoulders. The Ashen Warlord stirs somewhere in this crypt.':b.d.mini?`${/^The /.test(b.d.name)?'':'The '}${b.d.name} and its pack roam this region.`:`Something stirs on this floor. ${/^The /.test(b.d.name)?'':'The '}${b.d.name} is here.`,'l-rare');}
  let pos=Z.spawn;
  if(from){const pt=Z.portals.find(p=>p.to===from);if(pt)pos=pt.side==='down'?{x:pt.x,y:pt.y-2.4*TILE}:pt.side==='north'?{x:pt.x,y:pt.y+2.6*TILE}:pt.side==='south'?{x:pt.x,y:pt.y-2.6*TILE}:{x:pt.x+(pt.side==='west'?2.6:-2.6)*TILE,y:pt.y};}
  P.casting=null;P.meleeHit=null;P.x=pos.x;P.y=pos.y;P.path=[];P.target=null;P.queued=null;P.npcGoal=null;P.portalLock=now+.6;
  if(!P.visited.includes(id))P.visited.push(id);
  if(from)sfx('portal');musicPlay(Z.D.music||id);
  $('#zName').textContent=Z.D.name;$('#zLv').textContent=Z.D.lvl;
  addLog(`You enter ${Z.D.name} (${Z.D.lvl}).`);showBanner(Z.D.name,Z.D.lvl);
  if(!['shop','job','heal','warp'].includes(panelKind)||!Z.D.safe)closePanel();
}

/* ================= update ================= */
const keys={};
function update(dt){if(BZONES.length)bossZoneTick();
  netTick(dt);
  if(P&&(zoneId==='crypt'||Z.D.dungeon)){const b=mobs.find(m=>m.d.boss&&!m.d.world&&!m.dead);musicPlay(b&&b.state==='chase'&&dist(b,P)<650?'boss':Z.D.music||zoneId);}
  if(!P||P.dead){if(P&&Z)mobsTick(dt);updateFx();return;}
  S=computeStats();
  for(const k in P.buffs)if(P.buffs[k].until<now){addLog(`${P.buffs[k].name} has worn off.`);delete P.buffs[k];S=computeStats();}
  // regen
  const rm=P.sitting?2.5:1;
  const wp=carryWeight()/maxWeight();P.heavy=wp>=.9?2:wp>=.5?1:0;
  ailTick(dt);const held=ailHeld();
  if(!P.heavy&&!ailOn('poison')){P.hp=Math.min(S.maxhp,P.hp+S.regen*rm*dt);P.sp=Math.min(S.maxsp,P.sp+S.spregen*rm*dt);}
  // keyboard
  let kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0), ky=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0), ks=1;
  // phone joystick: an analogue direction on screen; a light push walks slower
  if(typeof JOY!=='undefined'&&JOY.on){const m=Math.hypot(JOY.x,JOY.y);if(m>.2){kx=JOY.x;ky=JOY.y;ks=clamp((m-.2)/.6,.45,1);}else{kx=ky=0;}}
  /* (v2.3.332, user request) a cast is a commitment: once it starts you stand still until it is done, whatever the stick,
     the keys or a tap say; only an interruption (a hit, a stun...) stops it */
  if(P.casting){kx=ky=0;P.path=[];}
  /* (v2.3.424, user request) a skill is acted out with the feet planted (js/skillact.js): no walking until it is done; a
     walk or chase that was under way waits and goes on after */
  const acting=typeof actHold==='function'&&actHold();if(acting){kx=ky=0;}
  P.moving=false;
  /* (v1.49.6) walking with the stick (or WASD) keeps a target that is within reach, so you can press Attack with the
     other thumb and hit while you move. A target out of reach is dropped as before, so walking away never makes the
     hero run back to it when you let go. */
  let stickWalk=false;
  if((kx||ky)&&!held){if(Math.abs(kx)>.15)P.face=Math.sign(kx);if(Math.abs(ky)>.15)P.back=ky<0;P.lootGoal=null;
    if(!P.sitting){const tk=P.target;P.path=[];P.queued=null;P.npcGoal=null;stickWalk=true;
      if(tk&&(tk.dead||tk.dying||dist(P,tk)-tk.d.size>S.range+24))P.target=null;const wx=(kx+2*ky)/2,wy=(2*ky-kx)/2,n=Math.hypot(wx,wy);moveEnt(P,wx/n*S.speed*ks*dt,wy/n*S.speed*ks*dt,PR);P.moving=true;}}
  if(!held)autoHunt();
  // target behaviour
  const t=P.target;
  if(t&&!t.dead&&!t.dying&&!held){
    const need=P.queued?SKILLS[P.queued].range:S.range;
    const d=dist(P,t)-t.d.size;
    if(stickWalk){ // walking by hand: swing when in reach, never chase
      if(d<=S.range+24&&P.atkT<=0&&!P.casting&&P.heavy<=1&&(S.ranged||typeof lvReach!=='function'||lvReach(P,t))){faceTo(P,t.x-P.x,t.y-P.y);basicAttack(t);P.atkT=S.delay;}}
    else if(d<=need&&(!S.ranged&&!P.queued?(typeof lvReach!=='function'||lvReach(P,t)):clearLine(P.x,P.y,t.x,t.y)||d<60)){
      P.path=[];faceTo(P,t.x-P.x,t.y-P.y);
      if(P.queued){useSkill(P.queued);}
      else if(P.atkT<=0&&!P.casting&&!P.assist){if(P.heavy>1){tooHeavy();P.atkT=1;}else{basicAttack(t);P.atkT=S.delay;}}
    } else if(P.assist){/* following: the leader's walk brings us in range, then the queued skill fires */}
    else if(P.holdPos){P.path=[];faceTo(P,t.x-P.x,t.y-P.y);if(now>(P.reachHintT||0)){P.reachHintT=now+2;floatT(P.x,P.y-44,'Out of reach','#aab4c4',12);}}
    else if(P.casting){/* a spell is charging: stand still and finish it (walking would cancel it); the chase goes on after */}
    else {P.repathT=(P.repathT||0)-dt;if(P.repathT<=0||!P.path.length){pathTo(t.x,t.y,true);P.repathT=.35;}}
  } else if(t&&(t.dead||t.dying)){P.target=null;}
  P.atkT-=dt;
  // follow path
  if(P.casting)P.path=[]; // (v2.3.332) nothing walks you while a spell charges (auto-hunt, a queued chase...)
  if(P.path.length){P._goal=P.path[P.path.length-1];P._goalT=now;} // (v2.3.339) where this walk is headed: a portal only takes you when you meant to go there
  if(P.path.length&&!held&&!acting){const w=P.path[0];const dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy),st=S.speed*dt;
    // (v1.60.2) a blocked step (a bank's corner, a tree) no longer freezes you or drops the walk: after a moment the way
    // is worked out again from where you stand, toward the same place; only if that fails too do you stop
    const ok=d<=st?moveEnt(P,dx,dy,PR):moveEnt(P,dx/d*st,dy/d*st,PR);if(ok&&d<=st)P.path.shift();
    if(ok)P.blockN=0;else if((P.blockN=(P.blockN||0)+1)>(d<=st?1:6)){P.blockN=0;const goal=P.path[P.path.length-1];P.path=[];if(goal&&(P.reTries=(P.reTries||0)+1)<=2)pathTo(goal.x,goal.y,true);}
    if(!P.path.length)P.reTries=0;
    P.moving=true;if(d>2)faceTo(P,dx,dy);}
  if(P.moving)P.walkT+=dt;
  castTick();
  // loot
  loot=loot.filter(l=>now<l.exp);
  if(P.lootGoal){if(!loot.includes(P.lootGoal))P.lootGoal=null;else if(dist(P,P.lootGoal)<30){pickUp(P.lootGoal);P.lootGoal=null;P.path=[];}else if(!P.path.length)P.lootGoal=null;}
  // npc
  if(P.npcGoal){if(dist(P,P.npcGoal)<48){P.path=[];openNpc(P.npcGoal);P.npcGoal=null;}else if(!P.path.length)P.npcGoal=null;}
  // portals
  /* (v2.3.339, user report: "my character suddenly changed map") a portal used to take you whenever you came within
     22px of it, however you got there: a chase after a monster, auto-hunt going for loot, or a monster knocking you back
     could carry you through by accident. Now it does not take you while you chase or fight a monster (unless you steer
     into it with the stick or keys), nor when the walk you are on is headed somewhere else; walking into it with the
     stick or keys, a walk that ends at it (a tap on it, following your party leader) or simply standing on it still do */
  if(now>(P.portalLock||0))for(const pt of Z.portals)if(Math.hypot(P.x-pt.x,P.y-pt.y)<22){
    const g=P._goal&&now-(P._goalT||0)<.4?P._goal:null,fighting=P.target&&!P.target.dead&&!P.target.dying&&!P.assist;
    if(!stickWalk&&(g?Math.hypot(g.x-pt.x,g.y-pt.y)>=44||fighting:fighting))continue;const from=zoneId;zoneGo(pt.to,()=>{enterZone(pt.to,from);save();},true);break;}
  // mobs
  mobsTick(dt);
  // projectiles
  for(let i=shots.length-1;i>=0;i--){const s=shots[i],tg=s.to;
    if(!s.hostile&&tg.dead){shots.splice(i,1);continue;}
    const tx=tg.x,ty=tg.y-10,dx=tx-s.x,dy=ty-s.y,d=Math.hypot(dx,dy),st=s.spd*dt;
    if(d<=st+4){shots.splice(i,1);s.onHit();}else{s.x+=dx/d*st;s.y+=dy/d*st;s.ang=Math.atan2((dx+dy)/2,dx-dy);}}
  meleeImpact();
  updateFx();
}
const BOW_RELEASE=.42; // the arrow leaves this far into the draw animation
function basicAttack(t){
  const c=CLASSES[P.cls];P.swingT=now;P.swingDur=clamp(S.delay*.55,.16,.34);
  if(c.magic){sfx('cast');shoot(P,t,'orb','#b8a0ff',()=>dealMag(t,.85));}
  else if(S.range>100){P.bowT=now;P.bowDur=clamp(S.delay*.8,.3,.6);const rel=P.bowDur*BOW_RELEASE;
    setTimeout(()=>{if(!P||P.dead||t.dead)return;sfx('bow');shoot(P,t,'arrow','#e8dcb0',()=>dealPhys(t,1));},rel*1000);}
  else{P.swingT=now;const dx=t.x-P.x,dy=t.y-P.y,sx=(dx-dy)*ISO,sy=(dx+dy)*ISO/2,n=Math.hypot(sx,sy)||1;P.lgX=sx/n;P.lgY=sy/n;P.lungeT=now;
    if(P.meleeHit)meleeImpact(true);P.meleeHit={t,at:now+P.swingDur*SWING_HIT};}
}
// melee: wind up, strike, follow through; the blow lands when the weapon comes down (SWING_HIT of the swing)
const SWING_HIT=.42;
function meleeImpact(force){const h=P.meleeHit;if(!h||(!force&&now<h.at))return;P.meleeHit=null;const t=h.t;if(!t||t.dead)return;
  fx.push({k:'slash',x:t.x,y:t.y,t0:now,dur:.22,f:P.face});fx.push({k:'impact',x:t.x,y:t.y-(t.d?t.d.size*.8:14),t0:now,dur:.2});hitStop(.03);dealPhys(t,1);}
function mobTargets(){const t=[];if(P&&!P.dead&&!Z.D.safe)t.push(P);
  if(NET.room&&!Z.D.safe)for(const o of NET.others.values())if(o.z===zoneId&&!o.dead&&o.id)t.push(o);return t;}
function callMinions(m,fxOnly){if(!fxOnly)for(const o of mobs)if(o.lead===m.d.id&&o.dead){spawnMob(o.d.id,o);o.state='chase';o.aggroed=true;}
  fx.push({k:'ring',x:m.x,y:m.y,r:90,col:'#ffcf5a',t0:now,dur:.6});floatT(m.x,m.y-m.d.size-30,'Calls its pack!','#ffcf5a',14);
  if(dist(m,P)<700)addLog(`${/^the /i.test(m.d.name)?m.d.name:"The "+m.d.name} calls its pack to its side!`,'l-bad');sfx('rare');}
/* (v1.50.1) boss area strike: a circle is marked on the ground under a player and erupts 1.2 s later. Each game hurts
   its own hero if they are still inside (1.3x the boss's ATK, DEF counts), so step out of the glowing circle. */
const BZONES=[];let bzTold=false;
function bossZone(m,x,y,r){if(!m||!m.d)return;BZONES.push({m,x,y,r,at:now+1.2});fx.push({k:'warn',x,y,r,t0:now,dur:1.2});if(typeof bossCastBar==='function'&&!(m.cast&&now-m.cast.t0<m.cast.dur))bossCastBar(m,'Ground Mark',1.2);
  if(!bzTold&&P&&Math.hypot(P.x-x,P.y-y)<r+PR+40){bzTold=true;addLog(`${m.d.name} marks the ground under you: step out of the glowing circle!`,'l-bad');}}
function bossZoneTick(){for(let i=BZONES.length-1;i>=0;i--){const z=BZONES[i];if(!mobs.includes(z.m)){BZONES.splice(i,1);continue;}if(now<z.at)continue;BZONES.splice(i,1);
  fx.push({k:'ring',x:z.x,y:z.y,r:z.r,col:'#ff6a3a',t0:now,dur:.45});fx.push({k:'critburst',x:z.x,y:z.y-6,t0:now,dur:.35});
  const dz=P?Math.hypot(P.x-z.x,P.y-z.y):1e9;if(dz<700)sfx('slam'); /* (v1.81.0) no camera shake from boss blows: the ring and the burst show the impact */
  if(P&&!P.dead&&Math.hypot(P.x-z.x,P.y-z.y)<z.r+PR)hurtPlayer(Math.max(1,Math.round(z.m.d.atk*1.3*rnd(.9,1.1)-S.def*.6)),z.m.d.name);}}
function slamLand(m){fx.push({k:'ring',x:m.x,y:m.y,r:130,col:'#ff7a3a',t0:now,dur:.4});fx.push({k:'ring',x:m.x,y:m.y,r:90,col:'#ffd0a0',t0:now+.06,dur:.45});sfx('slam'); /* (v1.81.0) no camera shake */
  if(!P.dead&&dist(m,P)<130+PR){hurtPlayer(Math.round(m.d.atk*1.5-S.def*.6),m.d.name);tryAilment(['stun',1,1.5]);}}
/* v1.45.3 monsters walk around trees and rocks: a straight step when the way is clear, otherwise they follow a
   path over the tile grid (a few paths are worked out per frame at most), so a chasing monster or boss no longer
   stops at the first tree between it and you, and one walking home no longer slides along a wall for ever */
const MOBPATH={t:-1,n:0};
function mobClear(x0,y0,x1,y1,r){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/8);for(let k=1;k<=n;k++)if(!canStand(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,r))return false;return true;}
function mobStep(m,tx,ty,s,r){const dx=tx-m.x,dy=ty-m.y,n=Math.hypot(dx,dy)||1;
  if(n<TILE*1.5||mobClear(m.x,m.y,tx,ty,r)){m.mpath=null;return moveEnt(m,dx/n*Math.min(s,n),dy/n*Math.min(s,n),r)?[dx,dy]:null;}
  const key=Math.floor(tx/TILE)+','+Math.floor(ty/TILE);
  if(!m.mpath||(m.mpathKey!==key||!m.mpath.length)&&now>m.mpathT){if(MOBPATH.t!==now){MOBPATH.t=now;MOBPATH.n=0;}
    if(MOBPATH.n<4){MOBPATH.n++;m.mpath=findPath(Math.floor(m.x/TILE),Math.floor(m.y/TILE),Math.floor(tx/TILE),Math.floor(ty/TILE))||[];m.mpathKey=key;m.mpathT=now+.5;}}
  const pth=m.mpath||[];while(pth.length&&Math.hypot(pth[0].x-m.x,pth[0].y-m.y)<5)pth.shift();
  // cut corners: head for the furthest of the next few points that is in clear line
  let wp=pth[0];for(let k=Math.min(3,pth.length-1);k>0;k--)if(mobClear(m.x,m.y,pth[k].x,pth[k].y,r)){pth.splice(0,k);wp=pth[0];break;}
  if(!wp)return moveEnt(m,dx/n*s,dy/n*s,r)?[dx,dy]:null;
  const ex=wp.x-m.x,ey=wp.y-m.y,en=Math.hypot(ex,ey)||1;return moveEnt(m,ex/en*Math.min(s,en),ey/en*Math.min(s,en),r)?[ex,ey]:null;}
function updateMob(m,dt,T){
  if(m.dead){if(now>=m.respawnAt){spawnMob(m.d.id,m);if(m.d.boss)addLog(`The ${m.d.name} has risen again in ${Z.D.name}!`,'l-rare');}return;}
  if(m.d.calls&&m.calls<2&&m.hp<m.d.hp*(m.calls?.3:.6)){m.calls++;callMinions(m);netEvent('c',m);}
  if(m.ailUntil>now){m.moving=false;return;}
  let tg=null,dp=1e9;for(const t of T){const q=dist(m,t);if(q<dp){dp=q;tg=t;}}
  const d=m.d, slow=m.slowUntil>now?.4:1;
  if(m.slamAt){if(now>=m.slamAt){m.slamAt=0;m.slamT=now+7;netEvent('s',m);slamLand(m);}return;}
  /* (v2.3.316, owner request) a boss never runs home to heal: it keeps after you wherever you go; if you get well away it
     stops where it is (its new home), and after 40 s with nobody fighting it, it is back to full health right there.
     The server does the same for shared monsters (sim.js). */
  const big=d.boss||d.world||m.world;
  if(big&&m.state==='chase')m.calmT=now;
  if(big&&m.state!=='chase'&&m.hp<d.hp&&now-(m.calmT||now)>40)m.hp=d.hp;
  if(big&&m.state==='return'){m.state='idle';m.sx=m.x;m.sy=m.y;}
  if(!tg){if(m.state==='chase'){m.state='idle';m.aggroed=false;if(big){m.sx=m.x;m.sy=m.y;m.calmT=now;}}}
  else if(m.state!=='chase'&&d.aggro&&dp<170)m.state='chase';
  if(m.state==='chase'&&tg){
    if(big&&dp>900){m.state='idle';m.aggroed=false;m.sx=m.x;m.sy=m.y;m.calmT=now;m.moving=false;}
    else if(!big&&(Math.hypot(m.x-m.sx,m.y-m.sy)>520||dp>600)){m.state='return';m.aggroed=false;m.retT=0;}
    else{
      if(d.boss&&now>m.slamT&&dp<160){m.slamAt=now+1.1;fx.push({k:'warn',x:m.x,y:m.y,r:130,t0:now,dur:1.1});if(typeof bossCastBar==='function')bossCastBar(m,'Ground Slam',1.1);netEvent('w',m);return;}
      // (v1.50.1) the boss marks the ground under you (within 420 px); it erupts 1.2 s later (js/combat.js bossZone)
      if(d.boss&&now>(m.zoneT||0)&&dp<420){m.zoneT=now+rnd(7,10);const r=d.world?110:85,zx=Math.round(tg.x),zy=Math.round(tg.y);bossZone(m,zx,zy,r);netEvent('z',m,null,{x:zx,y:zy,r});}
      // (v1.51.3) the boss's own signature skill (js/bosssig.js) every 10-14 s
      if(d.boss&&typeof bossSigCast==='function'&&now>(m.sigT||0)&&dp<BOSS_SIG_RANGE){m.sigT=now+rnd(BOSS_SIG_EVERY[0],BOSS_SIG_EVERY[1]);const sx=Math.round(tg.x),sy=Math.round(tg.y),seed=Math.floor(Math.random()*1e9);bossSigCast(m,sx,sy,seed);netEvent('q',m,null,{x:sx,y:sy,s:seed});}
      const reach=(d.range||0)+d.size+PR+4;
      m.atkT-=dt;
      if(dp<=reach&&(d.range||typeof lvReach!=='function'||lvReach(m,tg))){m.face=sface(tg.x-m.x,tg.y-m.y);m.moving=false;if(m.atkT<=0){m.atkT=d.boss?(d.enrage&&m.hp<d.hp*d.enrage?.9:1.3):(d.atkIv||1.6);m.lunge=now;
          if(tg===P){if(d.range)shoot(m,P,'arrow','#d8d0b8',()=>mobAttack(m),true);else mobAttack(m);}
          else{netEvent('a',m,tg.id);if(d.range)shoot(m,tg,'arrow','#d8d0b8',()=>{},true);}}}
      else if(!(m.stunUntil>now)){const s=d.spd*slow*dt*1.15,st=mobStep(m,tg.x,tg.y,s,Math.min(d.size*.6,11)),v=st||[tg.x-m.x,tg.y-m.y];m.face=sface(v[0],v[1]);m.moving=true;}
    }
  }
  if(m.state==='return'){const dx=m.sx-m.x,dy=m.sy-m.y,n=Math.hypot(dx,dy);if(n<8){m.state='idle';m.hp=d.hp;m.retT=0;m.mpath=null;}else{const s=d.spd*1.6*dt;m.retT=(m.retT||0)+dt;if(!mobStep(m,m.sx,m.sy,s,Math.min(d.size*.6,11))||m.retT>12){m.x=m.sx;m.y=m.sy;m.mpath=null;}m.hp=Math.min(d.hp,m.hp+d.hp*dt*.5);}}
  if(m.state==='idle'){m.moving=false;m.wT-=dt;
    if(m.tx!==null){const dx=m.tx-m.x,dy=m.ty-m.y,n=Math.hypot(dx,dy);if(n<3)m.tx=null;else{const s=d.spd*.45*slow*dt;if(!moveEnt(m,dx/n*Math.min(s,n),dy/n*Math.min(s,n),Math.min(d.size*.6,11)))m.tx=null;m.face=sface(dx,dy);m.moving=true;}}
    if(m.wT<=0){m.wT=rnd(2,5);if(Math.hypot(m.x-m.sx,m.y-m.sy)>150){m.tx=m.sx;m.ty=m.sy;}else{m.tx=m.x+rnd(-80,80);m.ty=m.y+rnd(-80,80);}}}
}
/* ---- shared monsters: one player per region (whoever got there first) runs them, everyone else follows ---- */
function othersHere(){for(const o of NET.others.values())if(o.z===zoneId&&o.id)return true;return false;}
function serverSim(){return !!(NET.srv&&NET.srv.z===zoneId&&now-NET.srv.at<3);}
function zoneHost(){
  if(serverSim())return NET.srv;
  if(!NET.room||!P)return null;let best=null;
  for(const o of NET.others.values())if(o.z===zoneId&&o.id&&o.zt&&!o.hd&&(!best||o.zt<best.zt||(o.zt===best.zt&&o.id<best.id)))best=o;
  if(!best||NET.zt<best.zt||(NET.zt===best.zt&&NET.myId<best.id))return null;
  return best;}
// when each shared hit/event was made (not sent): updates only carry the last few seconds of them
const NET_AGE=new WeakMap(),netStamp=o=>(NET_AGE.set(o,now),o),netFresh=a=>(a||[]).filter(o=>now-(NET_AGE.has(o)?NET_AGE.get(o):now)<4);
function netEvent(k,m,t,extra){if(!NET.room)return;NET.evs=[...NET.evs,netStamp({i:++NET.evId,k,m:m.idx,t:t||null,...(extra||{})})].slice(-24);NET.lastSent='';NET.sendT=0;}
function sendHit(m,d,sl,ex){NET.hits=[...NET.hits,netStamp({i:++NET.hitId,m:m.idx,d,sl,...(ex||{})})].slice(-24);NET.lastSent='';NET.sendT=0;}
// a hit others only need to SEE (we run the monsters, so it is already applied); kept apart from hx so nobody applies it twice
function showHit(m,d){if(!NET.room)return;NET.vh=[...(NET.vh||[]),netStamp({i:++NET.hitId,m:m.idx,d})].slice(-12);NET.lastSent='';NET.sendT=0;}
function slowMob(m,t){if(zoneHost())sendHit(m,0,t);m.slowUntil=now+t;}
// another player's hits: whoever runs the monsters applies the damage; everyone in the region sees the attack
function applyHits(apply){
  for(const o of NET.others.values()){const hx=o.hx||[];
    // first time we hear from them (or they are elsewhere): don't replay old hits
    if(o.hxSeen===undefined&&!apply)o.hxSeen=Math.max(0,...hx.map(h=>fin(h&&h.i)));if(o.hxSeen===undefined)o.hxSeen=0;
    if(o.z!==zoneId){for(const h of hx)o.hxSeen=Math.max(o.hxSeen,fin(h&&h.i));for(const h of o.hv||[])o.hvSeen=Math.max(o.hvSeen||0,fin(h&&h.i));continue;}
    for(const h of hx){if(!h||fin(h.i)<=o.hxSeen)continue;o.hxSeen=fin(h.i);const m=mobs[fin(h.m)|0];if(!m||m.dead)continue;
      const dmg=clamp(Math.round(fin(h.d)),0,99999);
      if(dmg>0)otherHitFx(o,m,dmg,apply,!!h.c,!!h.g);
      if(!apply)continue;
      provoke(m);if(h.sl)m.slowUntil=now+clamp(fin(h.sl),0,6);if(h.sk==='freeze'||h.sk==='stun'){m.ail=h.sk;m.ailUntil=now+clamp(fin(h.st),0,5);}
      if(dmg>0){m.hp-=dmg;m.hitF=now;knock(m,o);if(m.hp<=0)killMob(m);}}
    // hits the region's host already applied: just show them
    const hv=o.hv||[];if(o.hvSeen===undefined)o.hvSeen=Math.max(0,...hv.map(h=>fin(h&&h.i)));
    for(const h of hv){if(!h||fin(h.i)<=o.hvSeen)continue;o.hvSeen=fin(h.i);const m=mobs[fin(h.m)|0],dmg=clamp(Math.round(fin(h.d)),0,99999);if(m&&!m.dead&&dmg>0)otherHitFx(o,m,dmg,false,!!h.c,!!h.g);}}}
// show another player attacking: they swing (or shoot), then the monster flashes with the damage number
function otherHitFx(o,m,dmg,applied,crit,mag){
  const ox=o.rx!==undefined?o.rx:o.x,oy=o.ry!==undefined?o.ry:o.y,dx=m.x-ox,dy=m.y-oy,far=Math.hypot(dx,dy)>m.d.size+PR+60;
  o.swingT=now;o.swingDur=.22;o.atkFace=sface(dx,dy);o.atkFaceT=now;
  const near=dist(m,P)<520;
  const land=()=>{if(m.dead&&!applied)return;m.hitF=now;if(typeof otherDmgText==='function')otherDmgText(m,dmg,crit);else floatT(m.x,m.y-m.d.size-8,fmt(dmg),'#cfe0ff',13);if(near){if(typeof otherHitSound==='function')otherHitSound(o,crit,mag);else sfx('hit');}};
  if(far){const b=baseOf(o.cls),mag=CLASSES[b]&&CLASSES[b].magic;shoot({x:ox,y:oy},m,mag?'orb':'arrow',mag?'#b8a0ff':'#e8dcb0',land,true);if(near)sfx(mag?'cast':'bow');}
  else{const sx=(dx-dy)*ISO,sy=(dx+dy)*ISO/2,n=Math.hypot(sx,sy)||1;o.lgX=sx/n;o.lgY=sy/n;o.lungeT=now;fx.push({k:'slash',x:m.x,y:m.y,t0:now,dur:.2});land();}}
function syncMobs(host,dt){
  const mb=host.mb;if(!mb)return;
  // an older server knows fewer monsters here (new ones are always added at the end of a region's list):
  // sync the ones it knows and keep the rest out of the world until it catches up
  const base=mobs.length-(wbMob?1:0),newer=mb.length>base;
  // a newer server knows more monsters than this game: sync the ones we know and ask for a reload
  if(newer&&!NET.newerSaid){NET.newerSaid=true;addLog('A new version of Sigilheart is out with new monsters. Reload the page when you can to see them.','l-rare');}
  if(!newer&&mb.length<base){for(let i=mb.length;i<base;i++){const m=mobs[i];if(!m.dead){m.dead=true;if(P.target===m)P.target=null;}m.respawnAt=now+1e9;}}
  else if(!newer&&typeof syncWorldBoss==='function')syncWorldBoss(host,mb.length);
  const known=Math.min(mb.length,base);
  for(let i=0;i<mobs.length;i++){const m=mobs[i],st=i<known?mb[i]:wbMob&&m===wbMob&&host.wb&&host.wb.s;if(!Array.isArray(st))continue;
    const f=fin(st[3])|0,dead=!!(f&1),nx=fin(st[0]),ny=fin(st[1]);
    if(dead){if(!m.dead)killMob(m);continue;}
    if(m.dead){m.dead=false;m.dying=0;m.x=nx;m.y=ny;m.hp=m.d.hp;m.myDmg=0;}
    else if(m.dying&&now-m.dying>1.6)m.dying=0; // the server says it lives after all: fight on
    /* (v2.1.1, user request: boss fights felt laggy) a server update can come 0.4-1.2 s late over the internet; a walking
       monster then froze and jumped. Now it keeps walking the way it was going (its speed from the last two updates,
       for at most 0.8 s) and blends into the real spot when the next update arrives. */
    let tx=nx,ty=ny;
    if(m.svAt!==host.at){if(m.svAt!==undefined&&host.at>m.svAt&&Math.hypot(nx-m.svX,ny-m.svY)<200){const g=host.at-m.svAt,cap=Math.max(60,(m.d.spd||80)*1.5);
        let vx=(nx-m.svX)/g,vy=(ny-m.svY)/g;const sp=Math.hypot(vx,vy);if(sp>cap){vx*=cap/sp;vy*=cap/sp;}m.svVx=vx;m.svVy=vy;}else{m.svVx=0;m.svVy=0;}
      m.svX=nx;m.svY=ny;m.svAt=host.at;}
    if((f&2)&&m.svVx!==undefined){const late=Math.min(.8,Math.max(0,now-host.at-.05));if(late>0){tx=nx+m.svVx*late;ty=ny+m.svVy*late;if(blockedT(Math.floor(tx/TILE),Math.floor(ty/TILE))){tx=nx;ty=ny;}}}
    if(Math.hypot(tx-m.x,ty-m.y)>200){m.x=tx;m.y=ty;}else{const k=Math.min(1,dt*10);m.x+=(tx-m.x)*k;m.y+=(ty-m.y)*k;}
    if(typeof eliteSync==='function')eliteSync(m,(f>>7)&7);const hp=clamp(fin(st[2]),0,1000)/1000*m.d.hp;if(now-m.hitF>.6||hp<m.hp)m.hp=Math.max(1,hp);
    m.moving=!!(f&2);m.face=f&4?-1:1;m.state=f&8?'chase':'idle';if(f&16)m.slowUntil=Math.max(m.slowUntil,now+.3);
    if(f&96){m.ail=f&32?'freeze':'stun';m.ailUntil=now+.3;}}
  const evs=host.ev||[];let seen=NET.evSeen.get(host.id);
  if(seen===undefined)seen=Math.max(0,...evs.map(e=>fin(e&&e.i)));
  for(const e of evs){if(!e||fin(e.i)<=seen)continue;seen=fin(e.i);const m=mobs[fin(e.m)|0];if(!m)continue;
    if(e.k==='d'){if(e.t===NET.myId){if(e.w&&fin(e.n)>0){if(e.w===NET.myId)addLog(`Your turn: the party's drop from the ${m.d.name} is yours.`,'l-loot');else{let nm='a party member';for(const o of NET.others.values())if(o.id===e.w){nm=o.n;break;}addLog(`${nm} gets this drop (the party takes turns).`);}}
      serverLoot(m,e);if(e.mvp&&typeof mvpWin==='function')mvpWin(m);}continue;}
    if(m.dead)continue;
    if(e.k==='a'){m.lunge=now;
      if(e.t===NET.myId){if(!P.dead){if(m.d.range)shoot(m,P,'arrow','#d8d0b8',()=>mobAttack(m),true);else mobAttack(m);}}
      else if(m.d.range){for(const o of NET.others.values())if(o.id===e.t){shoot(m,{x:o.rx,y:o.ry},'arrow','#d8d0b8',()=>{},true);break;}}}
    else if(e.k==='w'){fx.push({k:'warn',x:m.x,y:m.y,r:130,t0:now,dur:1.1});if(typeof bossCastBar==='function')bossCastBar(m,'Ground Slam',1.1);}
    else if(e.k==='s')slamLand(m);
    else if(e.k==='z')bossZone(m,fin(e.x),fin(e.y),clamp(fin(e.r)||85,20,200));
    else if(e.k==='q'){if(typeof bossSigCast==='function')bossSigCast(m,fin(e.x),fin(e.y),fin(e.s));}
    else if(e.k==='c')callMinions(m,true);
    else if(typeof mobSkillEvent==='function')mobSkillEvent(m,e);}
  NET.evSeen.set(host.id,seen);}
// loot the server rolled for us when a monster we hit died
function serverLoot(m,e){const l=Array.isArray(e.l)?e.l.slice(0,24):[];
  for(const id of l){if(typeof id!=='string'||!ITEMS[id])continue;
    if(ITEMS[id].type==='sigil'){dropLoot(m,id,{rare:true});addLog(`A ${m.d.name} Sigil dropped! Pick it up.`,'l-rare');sfx('rare');announce('sig',m.d.id);fx.push({k:'beam',x:m.x,y:m.y,t0:now,dur:1.6});}
    else dropLoot(m,id);}
  const g=clamp(Math.round(fin(e.g)),0,100000);if(g&&m.d.boss)dropLoot(m,null,{gold:m.world?g:g*8});}
function mobsTick(dt){const host=zoneHost();
  if(host){NET.wasClient=true;applyHits(false);syncMobs(host,dt);return;}
  if(wbMob&&typeof dropWorldBoss==='function')dropWorldBoss(); // only the server runs world bosses
  if(NET.wasClient){NET.wasClient=false;for(const m of mobs){m.sx=m.x;m.sy=m.y;m.atkT=1;if(m.dead)m.respawnAt=now+rnd(4,9);}}
  applyHits(true);const T=mobTargets();for(const m of mobs)updateMob(m,dt,T);}
// another player levelled up: everyone in the region sees their pillar of light
function otherLevelUp(o,lv){if(!P||o.z!==zoneId)return;fx.push({k:'lvpillar',o,x:o.rx,y:o.ry,t0:now,dur:2.6});
  texts.push({x:o.rx,y:o.ry-60,txt:'LEVEL UP',col:'#ffe27a',size:15,t0:now,dur:1.8,vx:0});if(dist({x:o.rx,y:o.ry},P)<600)sfx('levelup');
  if(!o.bot)addLog(`${o.n} reached base level ${lv}!`,inParty(o.peer)?'l-good':'');} // (v2.3.309) helper bots: the pillar only
function updateFx(){fx=fx.filter(f=>now<f.t0+f.dur);texts=texts.filter(f=>now<f.t0+f.dur);}

