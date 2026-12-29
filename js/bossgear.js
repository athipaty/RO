"use strict";
/* ================= boss relics: what a boss drops beats what a shop sells (v1.49.0) =================
   Before, bosses dropped only hats and trinkets, and the best weapon or armour for any level was always a shop piece.
   Now every boss from Lv 30 also has a relic, a weapon or armour about 25-40% above the shop piece of its level band
   (often above the next tier too), with bonuses that fit the boss, two sigil slots, a level a little below the boss's,
   and a 10% drop chance. Some weak boss hats and trinkets are lifted too.
   tools/export-world.js runs this file too, so the game server drops the relics. */
const RELICS={
  // id: [boss, item]
  scarabshell:['scarabqueen',{name:"Scarab Queen's Shell",type:'armor',def:52,b:{vit:3,dmgred:4},lv:28,col:'#5ac0a0'}],
  antlerbow:['antlerking',{name:'Antlerhorn Bow',type:'weapon',wt:'bow',atk:112,b:{dex:3,crit:4},lv:30,col:'#c8a070'}],
  oathkeeper:['fallenpaladin',{name:'Oathkeeper',type:'weapon',wt:'sword',atk:150,b:{vit:3,healpct:10},lv:34,col:'#f0e0a0'}],
  gloomstaff:['gloomking',{name:'Gloomcrown Staff',type:'weapon',wt:'wand',atk:16,matk:140,b:{int:3,cast:8},lv:35,col:'#8a6ad8'}],
  warcleaver:['warlord',{name:"Warlord's Cleaver",type:'weapon',wt:'axe',atk:200,b:{str:4,atkpct:5},lv:42,col:'#d86040'}],
  orchidscepter:['orchidra',{name:'Orchid Scepter',type:'weapon',wt:'mace',atk:140,matk:140,b:{int:3,healpct:12},lv:46,col:'#e080c0'}],
  frostshroud:['frostmatron',{name:"Frost Matron's Shroud",type:'armor',def:32,b:{int:6,maxsp:120,cast:6},lv:48,col:'#a8e0ff'}],
  geodebulwark:['geodecolossus',{name:'Geode Bulwark',type:'armor',def:88,b:{vit:4,dmgred:5},lv:58,col:'#b090e0'}],
  mirefang:['mirematriarch',{name:'Mirefang',type:'weapon',wt:'dagger',atk:215,b:{agi:4,crit:6},lv:66,col:'#7ab070'}],
  hrimspire:['hrimfang',{name:'Hrimfang Spire',type:'weapon',wt:'wand',atk:30,matk:285,b:{int:5,matkpct:6},lv:74,col:'#c8f0ff'}],
  hollowblade:['hollowking',{name:"Hollow King's Blade",type:'weapon',wt:'sword',atk:315,b:{str:4,int:4,crit:5},lv:76,col:'#9a8ab8'}],
  krakenmaw:['krakenmatron',{name:'Krakenmaw',type:'weapon',wt:'gun',atk:300,rng:265,b:{dex:5,crit:4},lv:78,col:'#4aa0b8'}],
  wyrmaxe:['cinderwyrm',{name:'Wyrmfire Waraxe',type:'weapon',wt:'axe',atk:450,b:{str:5,atkpct:6},lv:88,col:'#ff7030'}],
  // (v1.87.0) axes are the Forgehand's alone: the two axe bosses also drop a sword just as strong for the Warden family
  warblade:['warlord',{name:"Warlord's Greatblade",type:'weapon',wt:'sword',atk:200,b:{str:4,atkpct:5},lv:42,col:'#d86040'}],
  wyrmblade:['cinderwyrm',{name:'Wyrmfire Greatsword',type:'weapon',wt:'sword',atk:450,b:{str:5,atkpct:6},lv:88,col:'#ff7030'}],
  stormbowv:['voltaris',{name:'Voltaris Stormbow',type:'weapon',wt:'bow',atk:320,b:{dex:5,agi:4,aspd:6},lv:90,col:'#ffe060'}],
  // (v2.3.785, player note, owner OK) maces and daggers had no boss weapon past Lv 66 while swords, axes, bows and wands did
  stormmacev:['voltaris',{name:'Voltaris Stormmace',type:'weapon',wt:'mace',atk:400,matk:240,b:{int:5,healpct:15},lv:88,col:'#ffe060'}],
  stormtalon:['voltaris',{name:'Voltaris Talon',type:'weapon',wt:'dagger',atk:440,b:{agi:5,crit:8},lv:88,col:'#ffe060'}],
  // (v2.3.786, owner OK) the world bosses' own gear, the best of its level: [boss, item, drop chance, marks to forge]
  // (js/hpscale.js makes every item's Max HP three times as much: 250 on the card)
  motherrose:['thornmother',{name:"Thornmother's Rose",type:'accessory',b:{str:2,agi:2,vit:2,int:2,dex:2,luk:2,maxhp:250/3},lv:24,col:'#e86aa8'},.1,5],
  tyrantplate:['dunetyrant',{name:'Dune Tyrant Carapace',type:'armor',def:95,b:{vit:5,dmgred:6},lv:60,col:'#c8924a'},.05,10],
  tyrantrobe:['dunetyrant',{name:'Sandstorm Mantle',type:'armor',def:40,b:{int:7,maxsp:150,cast:8},lv:60,col:'#d8b070'},.05,10],
  rimeblade:['rimeheart',{name:'Rimeheart Greatsword',type:'weapon',wt:'sword',atk:475,b:{str:5,atkpct:6},lv:90,col:'#8fd0f8'},.02,15],
  rimeaxew:['rimeheart',{name:'Rimeheart Waraxe',type:'weapon',wt:'axe',atk:475,b:{str:5,atkpct:6},lv:90,col:'#8fd0f8'},.02,15],
  rimedagger:['rimeheart',{name:'Rimeheart Icefang',type:'weapon',wt:'dagger',atk:465,b:{agi:5,crit:8},lv:90,col:'#8fd0f8'},.02,15],
  rimemace:['rimeheart',{name:'Rimeheart Mace',type:'weapon',wt:'mace',atk:425,matk:255,b:{int:5,healpct:15},lv:90,col:'#8fd0f8'},.02,15],
  rimebow:['rimeheart',{name:'Rimeheart Longbow',type:'weapon',wt:'bow',atk:340,b:{dex:5,agi:4,aspd:6},lv:90,col:'#8fd0f8'},.02,15],
  rimestaff:['rimeheart',{name:'Rimeheart Staff',type:'weapon',wt:'wand',atk:40,matk:400,b:{int:5,matkpct:6},lv:90,col:'#8fd0f8'},.02,15],
  dragonplate:['ignarok',{name:'Ignarok Dragonplate',type:'armor',def:140,b:{vit:5,str:4,hppct:8,dmgred:5},lv:95,col:'#e04a2a'}]};
for(const id in RELICS){const [boss,it,ch,mk]=RELICS[id],m=MOBS[boss];
  ITEMS[id]={...it,price:Math.round(it.lv*it.lv*15/100)*100,slots:2,g:it.type==='weapon'?'W':it.type==='accessory'?'O':'A',boss:true,...(mk?{marks:mk}:{}),
    desc:`Boss relic: dropped only by ${m?m.name.replace(/^The /,'the '):'its boss'}, stronger than any shop piece of its level.`};
  if(typeof LEGENDARY!=='undefined')LEGENDARY.add(id);
  if(m&&m.drops&&!m.drops.some(d=>d[0]===id))m.drops.push([id,ch||.1]);}
// boss hats and trinkets that were weaker than their boss
{const up={frostcap:{def:8,b:{vit:3,maxhp:200,dmgred:3}},turban:{def:4,b:{int:3,maxsp:40}},orchidcharm:{b:{int:5,dex:4,maxsp:100,cast:5}},
  prismheart:{b:{int:4,dex:4,luk:5,crit:6}},krakeneye:{b:{int:6,dex:6,maxsp:150,cast:6}},tempestplume:{def:14,b:{agi:6,dex:6,flee:18,aspd:6}}};
  for(const id in up)if(ITEMS[id])Object.assign(ITEMS[id],up[id]);}
// the tempest roc's mace and dagger (v2.3.785): one drawing each for the hand and the bag; grip at 0,0, weapon up -y
const bgInk=(g,c,w)=>{g.fillStyle=c;g.fill();g.lineWidth=w||1;g.strokeStyle='#20160f';g.stroke();};
const bgBolt=(g,pts,w)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=w;g.strokeStyle='#fff6a0';g.stroke();};
const bgHalo=(g,x,y,r,col)=>{const h=g.createRadialGradient(x,y,1,x,y,r);h.addColorStop(0,col+'88');h.addColorStop(1,col+'00');g.fillStyle=h;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
function bgHilt(g,y0,y1){g.beginPath();g.roundRect(-1.4,y1,2.8,y0-y1,1);bgInk(g,'#2c3060');g.lineWidth=.8;g.strokeStyle='#e8c25a';for(let y=y1+1.6;y<y0-.6;y+=2.2){g.beginPath();g.moveTo(-1.3,y+.8);g.lineTo(1.3,y-.4);g.stroke();}
  g.beginPath();g.arc(0,y0+1.2,1.9,0,7);bgInk(g,'#e8c25a');}
// three feathers to a side
function bgWing(g,s,x,y,k){for(const [l,a] of [[8.4,-.95],[7,-.45],[5.2,.05]]){g.save();g.translate(s*x,y);g.scale(s*k,k);g.rotate(a);g.beginPath();g.moveTo(0,-1.3);g.quadraticCurveTo(l*.6,-2.4,l,-.2);g.quadraticCurveTo(l*.55,1.7,0,1.3);g.closePath();bgInk(g,a<-.7?'#4a68b8':a<-.2?'#6f93dc':'#ffe08a',.9/k);g.restore();}}
function bgStormMace(g){g.save();g.lineJoin='round';g.lineCap='round';const y=-19;bgHalo(g,0,y,13,'#7ac8ff');bgHilt(g,5,-13);
  for(const s of [-1,1])bgWing(g,s,1.4,-11.2,.92);
  g.beginPath();g.arc(0,y,5.7,0,7);const o=g.createRadialGradient(-1.8,y-2,.6,0,y,6);o.addColorStop(0,'#f2fbff');o.addColorStop(.5,'#8ad0ff');o.addColorStop(1,'#3a78d8');bgInk(g,o,1.1);
  bgBolt(g,[[1.6,y-3.6],[-1.3,y-.2],[1.2,y+.3],[-1,y+3.6]],1.3);
  // the roc's gold claws hold the storm
  for(const s of [-1,1]){g.beginPath();g.moveTo(s*.8,-12.6);g.quadraticCurveTo(s*8.4,-14,s*7.2,y-1);g.quadraticCurveTo(s*6.2,y-5.6,s*2.6,y-7.4);g.quadraticCurveTo(s*4.8,y-3.4,s*4.9,y-.4);g.quadraticCurveTo(s*4.8,-14.8,s*.8,-14.8);g.closePath();bgInk(g,'#f0c850');}
  g.beginPath();g.roundRect(-2.6,-14.6,5.2,3,1.2);bgInk(g,'#f0c850');g.restore();}
function bgStormTalon(g){g.save();g.lineJoin='round';g.lineCap='round';bgHalo(g,1,-11,10,'#7ac8ff');bgHilt(g,4,-2);
  g.beginPath();g.moveTo(-2.5,-3);g.quadraticCurveTo(-5,-13,4.6,-21.5);g.quadraticCurveTo(1.6,-13,2.5,-3);g.closePath();
  const b=g.createLinearGradient(-3,0,3,0);b.addColorStop(0,'#fffbea');b.addColorStop(.5,'#ffe08a');b.addColorStop(1,'#7ab4f0');bgInk(g,b,1.1);
  bgBolt(g,[[1.7,-17],[-.9,-12.2],[.7,-11.4],[-.4,-6]],1);
  for(const s of [-1,1])bgWing(g,s,1.2,-2.6,.6);
  g.beginPath();g.arc(0,-2.6,1.9,0,7);bgInk(g,'#7ac8ff');g.fillStyle='#fff';g.beginPath();g.arc(-.6,-3.2,.6,0,7);g.fill();g.restore();}
if(typeof addEventListener==='function')addEventListener('load',()=>{if(typeof IV==='undefined'||!IV.art)return;
  const icon=(f,k,dx,dy)=>g=>{g.save();g.translate(dx,dy);g.rotate(-Math.PI/4);g.scale(k,k);f(g);g.restore();if(IV.badge)IV.badge(g,'crown','#c8962a');};
  IV.art.stormmacev=icon(bgStormMace,.94,23.4,23.4);IV.art.stormtalon=icon(bgStormTalon,1.12,22.4,22.6);
  for(const k of ['stormmacev','stormtalon']){if(typeof ICON_CACHE!=='undefined')delete ICON_CACHE[k];if(typeof ICON_CANVAS!=='undefined')delete ICON_CANVAS[k];}});
// how the relic weapons look
if(typeof WA!=='undefined'&&typeof waSword==='function'){
  const L={antlerbow:{wood:'#c8a070',grip:'#4a3020',scale:1.1,tip:'#f0e0c0',feather:'#ffffff'},
    stormbowv:{wood:'#ffe060',grip:'#3a3050',scale:1.15,tip:'#ffffff',feather:'#a8d8ff'}};
  for(const id in L)if(typeof WA_BOW!=='undefined')WA_BOW[id]=L[id];
  WA.stormmacev=()=>bgStormMace(ctx);WA.stormtalon=()=>bgStormTalon(ctx);
  WA.oathkeeper=()=>waSword({w:4.8,len:26,guard:8,blade:'#f4f0e4',gcol:'#d8b860',gem:'#60a0ff',grip:'#3a2a52',wrap:'#d8b860',pom:'#d8b860',glow:'#fff0b0'});
  WA.hollowblade=()=>waSword({w:5,len:27,guard:7.5,blade:'#c8c0e0',gcol:'#4a3a6a',gem:'#a060ff',grip:'#1a1428',wrap:'#4a3a6a',pom:'#4a3a6a',glow:'#b8a0ff'});
  WA.warblade=()=>waSword({w:5.4,len:28,guard:9,blade:'#d0d4dc',gcol:'#7a2a18',gem:'#ff6040',grip:'#3a1a10',wrap:'#7a2a18',pom:'#7a2a18',glow:'#ff9070'});
  WA.wyrmblade=()=>waSword({w:5.6,len:29,guard:9,blade:'#ffc8a0',gcol:'#3a1a10',gem:'#ff7030',grip:'#2a1008',wrap:'#ff7030',pom:'#ff7030',glow:'#ffb070'});
  WA.mirefang=()=>waSword({w:3.2,len:18,guard:4.5,blade:'#c8e8c0',gcol:'#4a7a40',gem:'#80ff60',grip:'#2a3a20',wrap:'#4a7a40',pom:'#4a7a40',glow:'#a0ff80'});
  if(typeof waAxe==='function'){WA.warcleaver=()=>waAxe({double:true,head:'#c8ccd4',haft:'#5a2a18',len:25});WA.wyrmaxe=()=>waAxe({double:true,head:'#ffb070',haft:'#3a1a10',len:27});}
  if(typeof waMace==='function')WA.orchidscepter=()=>waMace({head:'#c060a0',flange:'#ffd0f0',gem:'#ff80d0',glow:'#ffc0e8'});
  if(typeof waWand==='function'){WA.gloomstaff=()=>waWand({len:23,shaft:'#4a3a6a',spiral:'rgba(200,160,255,.35)',band:'#8a6ad8',prong:'#6a4aa8',crystal:'#c8a8ff',glow:'#b090ff',star:true});
    WA.hrimspire=()=>waWand({len:25,shaft:'#e0f4ff',spiral:'rgba(255,255,255,.4)',band:'#6aa8d8',prong:'#a8d8f0',crystal:'#e0ffff',glow:'#c8f0ff',star:true});}
  if(typeof GUN_ART!=='undefined'&&typeof gunHeld==='function'){GUN_ART.krakenmaw={len:22,barrel:'#a8d8e0',body:'#1a3a48',stock:'#4aa0b8',band:'#e0c060',glow:'#80e0ff'};WA.krakenmaw=gunHeld('krakenmaw');}}
