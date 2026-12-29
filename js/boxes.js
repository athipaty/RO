"use strict";
/* ================= Gear Box and Sigil Box (v2.3.436, user request) =================
   Gear Box   a random piece of gear from the whole game, any level and any class (one you cannot wear yet can be kept,
              traded or sold); about 1 in 10 is a rare piece that no shop sells (boss relics, rare drops), and some come
              (v2.3.512) not refined any more: instead most come with one or two extra sigil slots
   Sigil Box  a random monster sigil from the whole game; about 1 in 20 is a boss sigil
   Where they come from: the Relic Mimic, the one monster that looks like a box (8% / 5%), and the Relic Rat that hoards coins
   beside it (2% / 1%; since v2.3.437, before any
   monster had 0.4% / 0.25%), mini-bosses (15% / 10%), region
   bosses (30% / 20%), world bosses (50% / 35%), and the daily gift (day 2: a Gear Box, day 5: a Sigil Box).
   tools/export-world.js runs the top of this file too, so the game server drops them. */
ITEMS.gearbox={name:'Gear Box',type:'use',price:600,col:'#e8b04a',g:'▣',box:'gear',desc:'Open it for a random piece of gear of any level. About 1 in 10 is rare, and most come with extra sigil slots.'};
ITEMS.sigilbox={name:'Sigil Box',type:'use',price:800,col:'#b48cff',g:'✦',box:'sigil',desc:'Open it for a random monster sigil. About 1 in 20 is a boss sigil.'};
// (v2.3.676, owner request) founding a guild needs a Guild Stone, crafted at the Smithy from 5 shards that bosses carry
// (js/guildfound.js). The stone keeps the id of the v2.3.674 Guild Seal, so a seal somebody already has is a stone now. noAsk: no quest or bounty asks for one
ITEMS.guildseal={name:'Guild Stone',type:'etc',price:2000,col:'#e8b04a',g:'✪',noAsk:true,desc:'A carved stone that a guild is founded on. Crafted at the Smithy from 5 Guild Stone Shards. It can be traded or sold on the Market Board.'};
ITEMS.guildshard={name:'Guild Stone Shard',type:'etc',price:300,col:'#c8a878',g:'◆',noAsk:true,desc:'A piece of a guild stone, carried by bosses. Five of them make a Guild Stone at the Smithy. It can be traded or sold on the Market Board.'};
// (v2.3.762, owner OK) Sigil Tongs take Radiant and boss sigils out of gear; Smith Garrow smelts them from shards bosses carry (js/sigiltongs.js)
ITEMS.sigiltongs={name:'Sigil Tongs',type:'etc',price:5000,col:'#c4ccd8',g:'✦',noAsk:true,noShop:true,desc:'Dorn uses these up to lift a Radiant or boss sigil out of gear. Smelted by Smith Garrow in Aurelmark. It can be traded or sold on the Market Board; shops do not buy it.'};
// (v2.3.784, user request) noShop: no shop buys the tongs or their shards, so they are never sold by accident; players still trade them
ITEMS.tongshard={name:'Tongs Shard',type:'etc',price:500,col:'#a8b2c2',g:'◆',noAsk:true,noShop:true,desc:'A broken jaw of old Sigil Tongs, carried by bosses. Smith Garrow in Aurelmark smelts three into Sigil Tongs. It can be traded or sold on the Market Board; shops do not buy it.'};
const TONG_DROP={boss:.15,world:1};
const SHARD_DROP={mini:.12,boss:.35,world:1};
const BOX_DROP={mimic:[.08,.05],rat:[.02,.01],mini:[.15,.10],boss:[.30,.20],world:[.50,.35]};
// (v2.3.437, user request) of the ordinary monsters only the ones that look like a box drop them: the Relic Mimic
const BOX_MIMIC=new Set(['relicmimic']);
// and the Relic Rat, which hoards coins in the same ruins (more of them about, so a smaller chance)
const BOX_RAT=new Set(['relicrat']);
for(const id in MOBS){const m=MOBS[id];if(!m||!Array.isArray(m.drops)||m._box)continue;m._box=1;
  const r=m.world?BOX_DROP.world:m.boss?(m.mini?BOX_DROP.mini:BOX_DROP.boss):BOX_MIMIC.has(id)?BOX_DROP.mimic:BOX_RAT.has(id)?BOX_DROP.rat:null;if(r)m.drops.push(['gearbox',r[0]],['sigilbox',r[1]]);
  if(m.world||m.boss)m.drops.push(['guildshard',m.world?SHARD_DROP.world:m.mini?SHARD_DROP.mini:SHARD_DROP.boss],['tongshard',m.world?TONG_DROP.world:TONG_DROP.boss]);}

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
  // (v2.3.512, user request) plain, never refined; what players hope for is extra sigil slots, so a box piece never has
  // fewer than usual and often has more: the usual count 35%, one more 45%, two more 20% (at most 3, as js/slotvar.js)
  giveItem(id,1);const e=P.inv.filter(o=>o.id===id&&o.uid!==undefined).pop(),base=(ITEMS[id].slots|0),q=Math.random(),max=typeof ROLL_SLOTS!=='undefined'?ROLL_SLOTS:3,
    n=Math.min(max,q<.35?base:q<.8?base+1:base+2);if(e){delete e.r;e.s=Array(n).fill(null);}
  return {id,rare:!!isRare,slots:n,base};}
function boxOpenSigil(){const all=Object.values(MOBS).filter(m=>m&&ITEMS[m.id+'_sig']&&!m.world),bosses=all.filter(m=>m.boss),plain=all.filter(m=>!m.boss);
  const isBoss=bosses.length&&Math.random()<.05,m=pick(isBoss?bosses:plain);if(!m)return null;giveItem(m.id+'_sig',1);return {id:m.id+'_sig',rare:!!isBoss};}
function boxOpen(id){const it=ITEMS[id];if(!P||P.dead||!invFind(id))return;
  const got=it.box==='gear'?boxOpenGear():boxOpenSigil();if(!got)return;takeItem(id,1);
  const g=ITEMS[got.id],th=boxTh(),nm=g.name+(got.slots!=null?` [${got.slots}]`:''),lvTxt=g.lv?` (Lv ${g.lv})`:'';
  fx.push({k:'ring',x:P.x,y:P.y,r:34,col:it.col,t0:now,dur:.6});floatT(P.x,P.y-50,nm,got.rare?'#ffcf5a':'#ffffff',got.rare?16:13);
  // (v2.3.512) the reveal popup with its own sound (js/boxpop.js); the old short sound only when it cannot show
  const pop=typeof boxPop==='function'&&boxPop(id,got);if(!pop)sfx(got.rare?'rare':'pickup');if(got.rare){fx.push({k:'lvpillar',x:P.x,y:P.y,t0:now,dur:1.2});}
  addLog(th?`เปิด ${it.name}: ได้ ${nm}${lvTxt}${got.rare?' (หายาก!)':''}`:`You open the ${it.name}: ${nm}${lvTxt}${got.rare?' (rare!)':''}.`,got.rare?'l-rare':'l-loot');
  refreshPanel();rebuildHotbar();if(typeof save==='function')save();}
{const _uiBX=useItem;useItem=function(id){const it=ITEMS[id];if(it&&it.box){boxOpen(id);return;}return _uiBX.apply(this,arguments);};}
// the daily gift: a Gear Box on day 2, a Sigil Box on day 5
addEventListener('load',()=>{try{if(typeof LOGIN_GIFTS==='undefined')return;
  for(const [day,box] of [[1,'gearbox'],[4,'sigilbox']]){const G=LOGIN_GIFTS[day];if(!G||G._box)continue;G._box=1;const t0=G.t,g0=G.g;
    G.t=()=>`${typeof t0==='function'?t0():t0} + ${boxTh()?'':'a '}${ITEMS[box].name}`;G.g=function(){const r=g0.apply(this,arguments);giveItem(box,1);return r;};}}catch(e){}});
}

// (v2.3.444) the boxes get their own icons: a treasure chest (they used to borrow the tonic bottle).
// Gear Box: an oak chest with gold bands and a gear on the lock; Sigil Box: a violet chest with a glowing rune.
function drawBoxIcon(g,kind){const gear=kind==='gear',OLc='#2a1c14';
  const wood=gear?'#a0602c':'#5b3c9e',woodD=gear?'#6e3c18':'#3a2468',band=gear?'#f2c447':'#d9ccff',bandD=gear?'#b8862a':'#9a88d8';
  g.save();g.lineJoin='round';g.lineCap='round';g.lineWidth=1.5;g.strokeStyle=OLc;
  if(!gear){g.save();g.shadowColor='#c49cff';g.shadowBlur=7;g.fillStyle='rgba(180,140,255,.35)';g.beginPath();g.ellipse(16,18,14,12,0,0,7);g.fill();g.restore();}
  // body
  g.beginPath();g.roundRect(4.5,15,23,13,2.5);g.fillStyle=wood;g.fill();g.stroke();
  g.fillStyle=woodD;g.fillRect(5.5,24.5,21,2.5);
  g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=.8;for(const y of [19,22.5]){g.beginPath();g.moveTo(6,y);g.lineTo(26,y);g.stroke();}
  // lid
  g.strokeStyle=OLc;g.lineWidth=1.5;g.beginPath();g.moveTo(4.5,15.5);g.lineTo(4.5,11);g.bezierCurveTo(5,4.5,27,4.5,27.5,11);g.lineTo(27.5,15.5);g.closePath();g.fillStyle=wood;g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(7,10.5);g.bezierCurveTo(9,6.8,23,6.8,25,10.5);g.lineTo(25,11.6);g.bezierCurveTo(22,8.6,10,8.6,7,11.6);g.closePath();g.fill();
  // metal bands
  for(const x of [8,21.5]){g.beginPath();g.moveTo(x,8.2);g.bezierCurveTo(x,7,x+2.5,6.9,x+2.5,7.6);g.lineTo(x+2.5,28);g.lineTo(x,28);g.closePath();g.fillStyle=band;g.fill();g.lineWidth=1;g.stroke();
    g.fillStyle=bandD;g.fillRect(x+1.6,9,.9,18.5);g.fillStyle='#fff8';g.fillRect(x+.5,9,.7,18);}
  g.beginPath();g.rect(4.5,14.2,23,2.6);g.fillStyle=band;g.fill();g.lineWidth=1;g.stroke();
  // lock plate
  g.lineWidth=1.3;g.beginPath();g.roundRect(12.2,12.2,7.6,9.2,2);g.fillStyle=gear?'#ffe07a':'#efe6ff';g.fill();g.stroke();
  if(gear){g.fillStyle='#8a5a18';g.save();g.translate(16,16.4);for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillRect(-.7,-3.6,1.4,1.6);}g.beginPath();g.arc(0,0,2.5,0,7);g.fill();g.fillStyle='#ffe07a';g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();}
  else{g.save();g.shadowColor='#b48cff';g.shadowBlur=5;g.fillStyle='#8a4cff';g.beginPath();const cx=16,cy=16.6;for(let i=0;i<8;i++){const r=i%2?1.2:3.6,a=i*Math.PI/4-Math.PI/2;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}g.closePath();g.fill();g.restore();
    g.fillStyle='#fff';for(const [x,y,r] of [[3.5,6,1.3],[28.5,5,1],[27,20.5,.9]]){g.beginPath();g.moveTo(x,y-r*2);g.lineTo(x+r*.6,y);g.lineTo(x,y+r*2);g.lineTo(x-r*.6,y);g.closePath();g.fill();g.beginPath();g.moveTo(x-r*2,y);g.lineTo(x,y+r*.6);g.lineTo(x+r*2,y);g.lineTo(x,y-r*.6);g.closePath();g.fill();}}
  // sparkle on gold chest
  if(gear){g.fillStyle='#fff';const x=26.5,y=7,r=1.2;g.beginPath();g.moveTo(x,y-r*2);g.lineTo(x+r*.6,y);g.lineTo(x,y+r*2);g.lineTo(x-r*.6,y);g.closePath();g.fill();g.beginPath();g.moveTo(x-r*2,y);g.lineTo(x,y+r*.6);g.lineTo(x+r*2,y);g.lineTo(x,y-r*.6);g.closePath();g.fill();}
  g.restore();}
addEventListener('load',()=>{try{if(typeof drawItemIcon!=='function')return;const _d=drawItemIcon;
  drawItemIcon=function(g,id){const it=ITEMS[id];if(it&&it.box)return drawBoxIcon(g,it.box);return _d.apply(this,arguments);};
  for(const id of ['gearbox','sigilbox']){if(typeof ICON_CANVAS!=='undefined')delete ICON_CANVAS[id];if(typeof ICON_CACHE!=='undefined')delete ICON_CACHE[id];}}catch(e){}});
