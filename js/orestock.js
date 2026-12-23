"use strict";
/* ================= ore is worth finding (v1.65.0) =================
   Brannoc used to sell Ember Ore and Glintstone without end, so ore was only ever a little gold and nobody hunted it.
   Now each hero may buy 3 of each a day (4 from v2.0.33 to v2.3.181) from him: enough for the safe refines (+1 to +4) at a steady pace. Serious
   refining (+5 and up) runs on ore from monsters (bosses above all), smelting iron and trade, so drops and
   gathering matter and ore is worth selling. Glintstone can now be smelted too (6 Iron Chunks, like Ember Ore), so armour
   refining does not fall behind weapons. The day turns at local midnight; the count is saved with the hero. */
const ORE_DAILY=3; /* v2.3.182: back to 3 a day each (4 since v2.0.33) at the owner's request */
const oreDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
/* v2.3.194: the 3 a day are per ACCOUNT, not per hero. All six heroes share the Warehouse, so buying on each hero
   and moving it over gave 18 a day. Logged in, the server counts (GET /ore, POST /ore/buy), so a new hero, another
   device or a cleared browser does not reset it. A guest's count is kept on the device, shared by its heroes. */
const ORE_GUEST_KEY='embervale.ore.v1';
const ORE_ACC={user:null,day:null,emberore:0,glintstone:0,got:false,tried:0,loading:false,busy:false};
const oreOnline=()=>typeof ACC!=='undefined'&&!!ACC.token;
function oreFetch(){if(ORE_ACC.loading)return;ORE_ACC.loading=true;const u=ACC.username;
  api('GET','/ore').then(j=>{if(ACC.username!==u)return;Object.assign(ORE_ACC,{user:u,day:oreDay(),got:true,emberore:j.emberore||0,glintstone:j.glintstone||0});
    if(typeof refreshPanel==='function')try{refreshPanel();}catch(e){}}).catch(()=>{}).finally(()=>{ORE_ACC.loading=false;});}
function oreStock(){if(!P)return {};
  if(oreOnline()){
    // until the server answers, count as sold out so nobody buys past the limit
    if(ORE_ACC.user!==ACC.username||ORE_ACC.day!==oreDay())Object.assign(ORE_ACC,{user:ACC.username,day:oreDay(),emberore:ORE_DAILY,glintstone:ORE_DAILY,got:false,tried:0});
    if(!ORE_ACC.got&&Date.now()-ORE_ACC.tried>5000){ORE_ACC.tried=Date.now();oreFetch();}
    return ORE_ACC;}
  let g=null;try{g=JSON.parse(localStorage.getItem(ORE_GUEST_KEY)||'null');}catch(e){}
  if(!g||g.day!==oreDay())g={day:oreDay(),emberore:0,glintstone:0};
  // a hero that already bought some today (before v2.3.194) counts too
  if(P.oreBuy&&P.oreBuy.day===g.day)for(const k of ['emberore','glintstone'])g[k]=Math.max(g[k]||0,P.oreBuy[k]||0);
  return g;}
function oreGuestSave(g){try{localStorage.setItem(ORE_GUEST_KEY,JSON.stringify(g));}catch(e){}}
function oreLeft(id){return Math.max(0,ORE_DAILY-(oreStock()[id]||0));}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('oreNote');
const oreGive=(id)=>{const it=ITEMS[id];P.gold-=it.price;giveItem(id,1);sfx('coin');addLog(`Bought ${it.name} (${oreLeft(id)} left today).`,'l-loot');gotCard({id},1,'buy',it.price);refreshPanel();save();};
const oreNoMore=it=>addLog(`Brannoc: "That is all the ${it.name} I can spare today. Try the monsters that carry it, or smelt your own iron."`,'l-bad');
PANEL_ACTS.buyore=id=>{if(id!=='emberore'&&id!=='glintstone')return;const it=ITEMS[id];
  if(oreLeft(id)<=0){oreNoMore(it);return;}
  if(carryWeight()+itemWeight(id)>maxWeight()){addLog(`You cannot carry ${it.name}: too heavy.`,'l-bad');return;}
  if(P.gold<it.price)return;
  if(!oreOnline()){const g=oreStock();g[id]=(g[id]||0)+1;oreGuestSave(g);oreGive(id);return;}
  if(ORE_ACC.busy)return;ORE_ACC.busy=true;const u=ACC.username;
  api('POST','/ore/buy',{id}).then(j=>{if(ACC.username!==u)return;Object.assign(ORE_ACC,{emberore:j.emberore||0,glintstone:j.glintstone||0});
      if(P.gold<it.price)return;oreGive(id);})
    .catch(e=>{if(e.status===409&&e.body){Object.assign(ORE_ACC,{emberore:e.body.emberore||0,glintstone:e.body.glintstone||0});oreNoMore(it);refreshPanel();}
      else addLog('Brannoc cannot check his stock right now (no connection to the server). Try again in a moment.','l-bad');})
    .finally(()=>{ORE_ACC.busy=false;});};
// Glintstone smelts from iron, like Ember Ore (js/gathering.js)
if(typeof BREWS!=='undefined'&&!BREWS.some(r=>r[0]==='glintstone'&&r[2].ironchunk))BREWS.push(['glintstone',1,{ironchunk:6},300]);
// Brannoc says so once
{const _ezO=enterZone;enterZone=function(id){const r=_ezO.apply(this,arguments);try{if(id==='town'&&P&&!P.oreNote&&P.lv>=10){ // (v1.66.0) not on a new hero's first second
  P.oreNote=1;
  addLog('Brannoc: "The mines are running low. I can sell each account only a few ores a day now, whichever hero comes. Bring me ore from the monsters, or smelt your own iron."','l-rare');}}catch(e){}return r;};}
if(typeof TH!=='undefined')Object.assign(TH,{'Sold out':'หมดแล้ว',
  'Brannoc cannot check his stock right now (no connection to the server). Try again in a moment.':'แบรนน็อคเช็คของในร้านไม่ได้ตอนนี้ (เชื่อมต่อเซิร์ฟเวอร์ไม่ได้) ลองใหม่อีกครั้ง',
  'Brannoc: "The mines are running low. I can sell each account only a few ores a day now, whichever hero comes. Bring me ore from the monsters, or smelt your own iron."':'แบรนน็อค: "เหมืองเหลือแร่น้อยแล้ว ข้าขายให้ได้แค่ไม่กี่ก้อนต่อวันต่อบัญชี ไม่ว่าตัวละครไหนมา หาแร่จากมอนสเตอร์ หรือหลอมเหล็กเองนะ"'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(\d) of (\d) left today$/,(m,n,k)=>`เหลือ ${n} จาก ${k} ก้อนวันนี้`]);
/* ---- (v1.65.1) Re-smelt at the smithy: 3 of one ore into 2 of the other, 200 gold, as Alchemist Verena does in
   Aurelmark (her lab keeps it too, and the Ember Core stays hers). Everything about refining is now in one place. ---- */
const RESMELT=[['emberore',2,'glintstone',3,200],['glintstone',2,'emberore',3,200]]; // (v1.65.4) Ember Ore first
function resmeltHtml(){const th=typeof LANG!=='undefined'&&LANG==='th';
  return `<h3>${th?'หลอมใหม่':'Re-smelt'}</h3><div class="sub">${th?'หลอมแร่ชนิดหนึ่งเป็นอีกชนิด: 3 ก้อนได้ 2 ก้อน':'Melt one ore down into the other: 3 for 2.'}</div>`+
    RESMELT.map(([out,n,src,k,gold])=>{const have=(invFind(src)||{}).n||0,ok=have>=k&&P.gold>=gold;
      // (v1.65.4) pictures, not words: [ore] ×3 → [ore] ×2, then what you have and the fee
      return `<div class="row rsm"><span class="rsmx" title="${esc(ITEMS[src].name)}">${icon(ITEMS[src])}<b>×${k}</b></span><span class="rsma" aria-hidden="true">➜</span>`+
        `<span class="rsmx" title="${esc(ITEMS[out].name)}">${icon(ITEMS[out])}<b>×${n}</b></span><div class="grow ds rsmd">${th?`มี ${have} · ${gold} ทอง`:`You have ${have} · ${gold} gold`}</div>`+
        `<button class="btn small" data-act="resmelt" data-arg="${out}" ${ok?'':'disabled'}>${th?'หลอม':'Smelt'}</button></div>`;}).join('');}
PANEL_ACTS.resmelt=out=>{const r=RESMELT.find(x=>x[0]===out);if(!r)return;const [,n,src,k,gold]=r;
  if(((invFind(src)||{}).n||0)<k||P.gold<gold){addLog(`You need ${k} ${ITEMS[src].name} and ${gold} gold.`,'l-bad');return;}
  takeItem(src,k);P.gold-=gold;giveItem(out,n);sfx('refineOk');addLog(`Brannoc melts ${k} ${ITEMS[src].name} down into ${n} ${ITEMS[out].name}.`,'l-loot');refreshPanel();save();};
if(typeof TH!=='undefined')Object.assign(TH,{'Re-smelt':'หลอมใหม่'});
(()=>{const st=document.createElement('style');st.textContent=`
#panel .rsm{align-items:center;gap:6px}
#panel .rsmx{position:relative;display:inline-flex;align-items:center;gap:2px}
#panel .rsmx .ico{width:34px;height:34px}
#panel .rsmx b{font:800 14px var(--ui,system-ui);color:#f1e2bd}
#panel .rsma{font-size:18px;color:#ffd77a;margin:0 2px}
#panel .rsmd{font-size:11.5px;text-align:right}`;document.head.appendChild(st);})();
