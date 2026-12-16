"use strict";
/* (v2.3.66, user request) no "Dropped by ..." in item descriptions (Equip cards, bag, shop). Who drops an item still shows
   where it belongs: the monster cards and the Gear Codex. */
for(const id in ITEMS){const it=ITEMS[id];if(it&&typeof it.desc==='string'&&/Dropped by/.test(it.desc))it.desc=it.desc.replace(/Dropped by [^.]*\.\s*/g,'').trim();}
// boss relics: "Boss relic: dropped only by X, stronger than ..." -> "Boss relic: stronger than ..." (and in Thai)
for(const id in ITEMS){const it=ITEMS[id];if(it&&typeof it.desc==='string'&&/^Boss relic: dropped only by /.test(it.desc))it.desc=it.desc.replace(/^Boss relic: dropped only by [^,]*, /,'Boss relic: ');}
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Boss relic: stronger than any shop piece of its level\.$/,()=>'ของล้ำค่าจากบอส: แข็งแกร่งกว่าของในร้านค้าทุกชิ้นในเลเวลเดียวกัน']);
if(typeof thItemDesc==='function'){const _tid=thItemDesc;thItemDesc=function(id,en){if(en==='Boss relic: stronger than any shop piece of its level.')return 'ของล้ำค่าจากบอส: แข็งแกร่งกว่าของในร้านค้าทุกชิ้นในเลเวลเดียวกัน';return _tid.apply(this,arguments);};}
// (v2.3.461, user request) bosses added in later files (Frost Matron, Geode Colossus ...) kept "dropped only by X" (Thai
// "ดรอปจาก X เท่านั้น") in the Gear Codex, right above the monster card that already says it: tidy every item once all files are in
function ndbTidy(){for(const id in ITEMS){const it=ITEMS[id];if(!it||typeof it.desc!=='string')continue;
  it.desc=it.desc.replace(/Dropped by [^.]*\.\s*/g,'').replace(/^Boss relic: dropped only by [^,]*, /,'Boss relic: ').trim();}}
ndbTidy();addEventListener('load',ndbTidy);
