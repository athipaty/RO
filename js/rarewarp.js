"use strict";
/* ================= rare travel charms (v2.3.196) =================
   The Waystone Shard and the Kinship Charm are no longer sold (they were in the royal shop). They are rare finds now:
     - any monster from Lv 10 may drop one for the hero who helped defeat it: Waystone Shard 0.4%, Kinship Charm 0.25%
     - bosses: a Waystone Shard 25% of the time, a Kinship Charm 15%
     - the daily gift on day 5 (2 Waystone Shards, now with a Kinship Charm too) and the bounty rewards as before
   Tobin's Waystation travel and the Hearth Scroll are unchanged, so nobody is ever stuck. */
const RARE_WARP=[['waystone',.004,.25],['kinship',.0025,.15]];
if(typeof ROYAL_SHOP!=='undefined')for(const id of ['waystone','kinship'])while(ROYAL_SHOP.includes(id))ROYAL_SHOP.splice(ROYAL_SHOP.indexOf(id),1);
if(typeof SHOP!=='undefined')for(const id of ['waystone','kinship'])while(SHOP.includes(id))SHOP.splice(SHOP.indexOf(id),1);
ITEMS.waystone.desc='Carries you to any region you have visited, dungeon floors too. Rare: monsters drop it now and then.';
ITEMS.kinship.desc='Pulls you to the side of a party member, wherever they are. Rare: monsters drop it now and then.';
{const _killMobR=killMob;
  killMob=function(m){const mine=!m.dead&&(m.myDmg||0)>0;const r=_killMobR.apply(this,arguments);
    try{if(mine&&m.d&&(m.d.lv||0)>=10)for(const [id,p,pb] of RARE_WARP)if(Math.random()<(m.d.boss?pb:p))dropLoot(m,id);}catch(e){}
    return r;};}
if(typeof LOGIN_GIFTS!=='undefined'&&LOGIN_GIFTS[4]){const g=LOGIN_GIFTS[4],_g=g.g;
  g.t=()=>`${dgN(2)} Golden Soup + ${dgN(2)} Waystone Shards + ${dgN(1)} Kinship Charm`;g.g=function(){const r=_g.apply(this,arguments);giveItem('kinship',dgN(1));return r;};}
if(typeof ITEM_TH!=='undefined')for(const id of ['waystone','kinship'])if(ITEM_TH[id]&&!/ของหายาก/.test(ITEM_TH[id]))ITEM_TH[id]+=' ของหายาก: มอนสเตอร์ดรอปเป็นครั้งคราว';
// in Thai the item card text was already translated when the game loaded: put the Thai text (with the Rare note) back
if(typeof LANG!=='undefined'&&LANG==='th'&&typeof ITEM_TH!=='undefined')for(const id of ['waystone','kinship'])if(ITEM_TH[id])ITEMS[id].desc=ITEM_TH[id];
