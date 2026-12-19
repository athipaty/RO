"use strict";
/* ================= money that keeps up with the hunt (v1.75.0) =================
   Measured with an axe Warden levelling from 10 to 98 (loot sold at the shop, tonics for the HP each fight costs, the
   best gear bought or forged as it comes, refined to +4, a day of dailies and bounties): hunting paid well early, but
   from Lv 70 the tonics cost more than the loot sold for, and one day of quests paid more than many hours of hunting.
     1. (v2.3.197) All monster loot sells for x2 its price (was x2.5, with a Lv 60+ boost); top heroes held millions.
     2. The Grand Tonic (royal shop): 1000 HP (3000 with heroes' 3x HP) for 420 gold, the cheapest healing per HP late on;
        auto-hunt knows it (js/combat.js).
     3. The two price walls are smoothed: the Lv 60 Storm and Lv 90 Sun gear cost about 15% less (the Lv 75 Star gear and
        the forged gear already sit on the curve).
     4. Quest gold follows the curve: dailies, bounties and the weekly goals pay x1.3 gold up to Lv 30 (a new hero is the
        one who is short of gold), x1 at Lv 40 and x0.85 from Lv 50 (EXP unchanged), so late on a day of quests is a bonus
        on top of hunting instead of the whole income. */
// ---- 1. loot sell price (v2.3.197): one rule for every monster material, x2 its price (v2.3.529: x1.5, and js/shopsafe.js pays less past 200 of one kind a day) (was x2.5; the Lv 60+
// boost and the v2.3.193 level taper are gone), so the same rate holds at every level (js/combat.js sellValue).
// ---- 2. the Grand Tonic ----
// (v2.3.205) 1000 -> 1300 HP: late healing was eating the loot of heroes with little HP
ITEMS.grandtonic={name:'Grand Tonic',type:'use',price:420,heal:1300,col:'#c8306a',g:'G',desc:'Restores 1300 HP.'};
if(typeof ROYAL_SHOP!=='undefined'&&!ROYAL_SHOP.includes('grandtonic')){const i=ROYAL_SHOP.indexOf('crimson');ROYAL_SHOP.splice(i<0?ROYAL_SHOP.length:i+1,0,'grandtonic');}
if(typeof TH!=='undefined')Object.assign(TH,{'Grand Tonic':'ยาบำรุงชั้นยอด'});
// ---- 3. the price walls ----
for(const [id,it] of Object.entries(ITEMS)){if(!it||it._econP||!(it.type==='weapon'||it.type==='armor'))continue;
  if(/^storm(blade|axe|dirk|bow|mace|staff|gun|plate|robe)$/.test(id)||/^sun(mace|blade|axe|dirk|bow|staff|gun|plate|robe)$/.test(id)){it._econP=1;it.price=Math.round(it.price*.85/100)*100;}}
// ---- 4. quest gold: more early, less late ----
const ECON_QK=lv=>lv<=30?1.3:lv<40?1.3-(lv-30)*.03:lv<50?1-(lv-40)*.015:.85;
if(typeof dqBuild==='function'){const _dqbE=dqBuild;dqBuild=function(id,x){const r=_dqbE.apply(this,arguments);
  try{const m=x&&x.mob&&MOBS[x.mob];if(r&&r.reward&&r.reward.gold&&m)r.reward.gold=Math.round(r.reward.gold*ECON_QK(m.lv)/10)*10;}catch(e){}return r;};}
if(typeof bReward==='function'){const _brE=bReward;bReward=function(x){const r=_brE.apply(this,arguments);
  try{const m=x&&x.mob&&MOBS[x.mob],lv=m?m.lv:(P?P.lv:1);if(r&&r.gold)r.gold=Math.round(r.gold*ECON_QK(lv)/10)*10;}catch(e){}return r;};}
if(typeof wkReward==='function'){const _wkE=wkReward;wkReward=function(g){const r=_wkE.apply(this,arguments);try{if(r&&r.gold&&P)r.gold=Math.round(r.gold*ECON_QK(P.lv)/10)*10;}catch(e){}return r;};}
