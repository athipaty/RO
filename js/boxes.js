"use strict";
/* ================= Gear Box and Sigil Box (v2.3.436, user request) =================
   Gear Box   a random piece of gear from the whole game, any level and any class (one you cannot wear yet can be kept,
              traded or sold); about 1 in 10 is a rare piece that no shop sells (boss relics, rare drops), and some come
              refined +1 to +3
   Sigil Box  a random monster sigil from the whole game; about 1 in 20 is a boss sigil
   Where they come from: the Relic Mimic, the one monster that looks like a box (8% / 5%), and the Relic Rat that hoards coins
   beside it (2% / 1%; since v2.3.437, before any
   monster had 0.4% / 0.25%), mini-bosses (15% / 10%), region
   bosses (30% / 20%), world bosses (50% / 35%), and the daily gift (day 2: a Gear Box, day 5: a Sigil Box).
   tools/export-world.js runs the top of this file too, so the game server drops them. */
ITEMS.gearbox={name:'Gear Box',type:'use',price:600,col:'#e8b04a',g:'▣',box:'gear',desc:'Open it for a random piece of gear of any level. About 1 in 10 is rare, and some come refined.'};
ITEMS.sigilbox={name:'Sigil Box',type:'use',price:800,col:'#b48cff',g:'✦',box:'sigil',desc:'Open it for a random monster sigil. About 1 in 20 is a boss sigil.'};
const BOX_DROP={mimic:[.08,.05],rat:[.02,.01],mini:[.15,.10],boss:[.30,.20],world:[.50,.35]};
// (v2.3.437, user request) of the ordinary monsters only the ones that look like a box drop them: the Relic Mimic
const BOX_MIMIC=new Set(['relicmimic']);
// and the Relic Rat, which hoards coins in the same ruins (more of them about, so a smaller chance)
const BOX_RAT=new Set(['relicrat']);
for(const id in MOBS){const m=MOBS[id];if(!m||!Array.isArray(m.drops)||m._box)continue;m._box=1;
  const r=m.world?BOX_DROP.world:m.boss?(m.mini?BOX_DROP.mini:BOX_DROP.boss):BOX_MIMIC.has(id)?BOX_DROP.mimic:BOX_RAT.has(id)?BOX_DROP.rat:null;if(r)m.drops.push(['gearbox',r[0]],['sigilbox',r[1]]);}

if(typeof window!=='undefined'){
const BOX_GEAR=['weapon','armor','head','shoes','accessory'];
const boxTh=()=>typeof LANG!=='undefined'&&LANG==='th';
// gear the game really hands out: every piece in a shop, and the rare ones that drop (not test or quest items)
function boxPools(){const sold=new Set(typeof SHOP!=='undefined'?SHOP:[]),drop=new Set();
  for(const id in MOBS){const m=MOBS[id];for(const d of (m&&m.drops)||[]){const k=Array.isArray(d)?d[0]:d;if(k)drop.add(k);}}
  const ok=id=>{const it=ITEMS[id];return it&&BOX_GEAR.includes(it.type)&&!(typeof LEGENDARY!=='undefined'&&LEGENDARY.has(id));};
  const common=[...sold].filter(ok),rare=[...drop].filter(id=>ok(id)&&!sold.has(id));return {common,rare};}
const pick=a=>a[Math.floor(Math.random()*a.length)];
function boxOpenGear(){const {common,rare}=boxPools(),isRare=rare.length&&Math.random()<.1,id=pick(isRare?rare:common);if(!id)return null;
  const q=Math.random(),r=q<.02?3:q<.07?2:q<.2?1:0;giveItem(id,1);const e=P.inv.filter(o=>o.id===id&&o.uid!==undefined).pop();if(e&&r)e.r=r;
  return {id,rare:!!isRare,r};}
function boxOpenSigil(){const all=Object.values(MOBS).filter(m=>m&&ITEMS[m.id+'_sig']&&!m.world),bosses=all.filter(m=>m.boss),plain=all.filter(m=>!m.boss);
  const isBoss=bosses.length&&Math.random()<.05,m=pick(isBoss?bosses:plain);if(!m)return null;giveItem(m.id+'_sig',1);return {id:m.id+'_sig',rare:!!isBoss};}
function boxOpen(id){const it=ITEMS[id];if(!P||P.dead||!invFind(id))return;
  const got=it.box==='gear'?boxOpenGear():boxOpenSigil();if(!got)return;takeItem(id,1);
  const g=ITEMS[got.id],th=boxTh(),nm=g.name+(got.r?` +${got.r}`:''),lvTxt=g.lv?` (Lv ${g.lv})`:'';
  fx.push({k:'ring',x:P.x,y:P.y,r:34,col:it.col,t0:now,dur:.6});floatT(P.x,P.y-50,nm,got.rare?'#ffcf5a':'#ffffff',got.rare?16:13);
  sfx(got.rare?'rare':'pickup');if(got.rare){fx.push({k:'lvpillar',x:P.x,y:P.y,t0:now,dur:1.2});}
  addLog(th?`เปิด ${it.name}: ได้ ${nm}${lvTxt}${got.rare?' (หายาก!)':''}`:`You open the ${it.name}: ${nm}${lvTxt}${got.rare?' (rare!)':''}.`,got.rare?'l-rare':'l-loot');
  refreshPanel();rebuildHotbar();if(typeof save==='function')save();}
{const _uiBX=useItem;useItem=function(id){const it=ITEMS[id];if(it&&it.box){boxOpen(id);return;}return _uiBX.apply(this,arguments);};}
// the daily gift: a Gear Box on day 2, a Sigil Box on day 5
addEventListener('load',()=>{try{if(typeof LOGIN_GIFTS==='undefined')return;
  for(const [day,box] of [[1,'gearbox'],[4,'sigilbox']]){const G=LOGIN_GIFTS[day];if(!G||G._box)continue;G._box=1;const t0=G.t,g0=G.g;
    G.t=()=>`${typeof t0==='function'?t0():t0} + ${boxTh()?'':'a '}${ITEMS[box].name}`;G.g=function(){const r=g0.apply(this,arguments);giveItem(box,1);return r;};}}catch(e){}});
}
