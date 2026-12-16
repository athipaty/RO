"use strict";
/* ================= map sets: every map its own craftable gear (v2.3.95, user request) =================
   Five maps to start: Greenmoss Meadow, Whispering Woods, Ashen Dunes, Mossdeep Caverns (B1-B3) and Frostpeak Pass.
   Each has
     - a map material that only its monsters drop (more from its elites and bosses), e.g. Greenmoss Dew
     - three pieces of gear (head, shoes, accessory), each with one sigil slot
     - recipe scrolls for those pieces, dropped by the map's elites and bosses (rarely by its other monsters).
       Use a scroll to learn the recipe for good; scrolls can be traded or sold.
     - a set bonus: wearing 2 pieces of a map's set gives stats, all 3 its own special power.
   Brannoc forges them: Forge → Map Sets (/craft). Gathering spots stay gone (v2.0.33): the materials come from hunting. */
const RCT=()=>typeof LANG!=='undefined'&&LANG==='th';
const rcT=(en,th)=>RCT()?th:en;
const RC_SETS=[
  {id:'meadow',zones:['meadow'],lv:6,mat:['Greenmoss Dew','น้ำค้างกรีนมอส','#8fe07a','💧'],
    pieces:[['h','Breezeleaf Circlet','head',{def:2,b:{agi:2,hit:4}}],['s','Windrunner Boots','shoes',{def:1,b:{agi:1,flee:5}}],['a','Clover Charm','accessory',{b:{luk:2,maxhp:60}}]],
    two:{maxhp:80,flee:4},pow:['Windrunner','วิ่งตามลม','After a kill: +25% move speed for 3s and heal 3% HP.','ฆ่าได้: ความเร็วเดิน +25% นาน 3 วินาที และฟื้น HP 3%']},
  {id:'woods',zones:['woods'],lv:15,mat:['Whisperbark','เปลือกไม้กระซิบ','#a8865a','❧'],
    pieces:[['h','Owlfeather Hood','head',{def:4,b:{dex:2,crit:2}}],['s','Mosstep Boots','shoes',{def:2,b:{vit:2,flee:6}}],['a','Hollowseed Pendant','accessory',{b:{int:2,maxsp:40}}]],
    two:{hit:8,maxsp:30},pow:['Whispering Snare','บ่วงกระซิบ','Every 6s, your next hit roots the monster in place (stunned 1.5s).','ทุก 6 วินาที การโจมตีครั้งถัดไปจะตรึงมอนสเตอร์ไว้ (มึน 1.5 วินาที)']},
  {id:'dunes',zones:['dunes'],lv:26,mat:['Mirage Glass','แก้วภาพลวง','#ffd88a','◈'],
    pieces:[['h','Sunveil Turban','head',{def:6,b:{vit:3,maxhp:150}}],['s','Dunestrider Sandals','shoes',{def:3,b:{agi:3,flee:8}}],['a','Scarab Amulet','accessory',{b:{str:3,def:4}}]],
    two:{def:8,maxhp:150},pow:['Mirage Step','ก้าวภาพลวง','12% chance a hit on you misses and the monster is dazed for 1s.','12% ที่การโจมตีใส่คุณจะพลาด และมอนสเตอร์มึนงง 1 วินาที']},
  {id:'caverns',zones:['deep1','deep2','deep3'],lv:30,mat:['Glowcrystal','ผลึกเรืองแสง','#9fe8ff','✧'],
    pieces:[['h','Glowcap Helm','head',{def:7,b:{int:3,matk:20}}],['s','Crystaltread Boots','shoes',{def:4,b:{dex:3,flee:8}}],['a','Geode Ring','accessory',{b:{str:2,int:2,crit:3}}]],
    two:{atk:15,matk:15},pow:['Crystal Echo','เสียงสะท้อนผลึก','Every 5th skill you cast costs no SP.','ทุกสกิลครั้งที่ 5 ไม่ใช้ SP']},
  {id:'frost',zones:['frost'],lv:48,mat:['Rime Crystal','ผลึกน้ำค้างแข็ง','#cfeeff','❄'],
    pieces:[['h','Rimeguard Helm','head',{def:11,b:{vit:4,maxhp:300}}],['s','Frostwalker Boots','shoes',{def:6,b:{agi:4,flee:12}}],['a','Rimeguard Charm','accessory',{b:{int:3,dmgred:3}}]],
    two:{def:14,maxhp:300},pow:['Rime Shield','โล่น้ำแข็ง','Hit while under 50% HP: a shield soaks up 15% of your Max HP for 8s (every 20s).','โดนตีตอน HP ต่ำกว่า 50%: โล่ดูดซับความเสียหาย 15% ของ HP สูงสุด นาน 8 วินาที (ทุก 20 วินาที)']},
  // (v2.3.138, user request) six more maps, for the levels past Frostpeak
  {id:'crypt',zones:['crypt'],lv:38,mat:['Grave Ash','เถ้าสุสาน','#b8a0e0','⚱'],
    pieces:[['h','Gravewarden Hood','head',{def:9,b:{int:3,maxsp:80}}],['s','Ashwalk Boots','shoes',{def:5,b:{agi:3,flee:10}}],['a','Bone Lantern Charm','accessory',{b:{dex:3,crit:3}}]],
    two:{matk:25,maxsp:60},pow:['Soul Harvest','เก็บเกี่ยววิญญาณ','Every kill gives back 5% of your Max SP.','ทุกการฆ่าได้ SP คืน 5% ของ SP สูงสุด']},
  {id:'fen',zones:['fen'],lv:58,mat:['Mirelight Wisp','ดวงไฟบึง','#8ff0c0','✺'],
    pieces:[['h','Bogwitch Hat','head',{def:13,b:{vit:5,maxhp:700}}],['s','Reedrunner Boots','shoes',{def:7,b:{agi:5,flee:14}}],['a','Wisp Lantern','accessory',{b:{luk:4,crit:5}}]],
    two:{atk:25,flee:8},pow:['Mire Grip','โคลนดูด','Every 5s, your next hit sinks the monster in mud (frozen 1.5s).','ทุก 5 วินาที การโจมตีครั้งถัดไปจะทำให้มอนสเตอร์จมโคลน (แช่แข็ง 1.5 วินาที)']},
  {id:'grotto',zones:['grotto1','grotto2','grotto3'],lv:62,mat:['Abyss Pearl','ไข่มุกห้วงลึก','#9fd8ff','◉'],
    pieces:[['h','Pearlcrest Helm','head',{def:14,b:{int:5,matk:45}}],['s','Tidewalker Boots','shoes',{def:8,b:{dex:5,hit:12}}],['a','Abyss Pearl Pendant','accessory',{b:{vit:4,maxhp:900}}]],
    two:{def:16,maxhp:500},pow:['Tidal Mending','คลื่นเยียวยา','While fighting, heal 2% of your Max HP every 4s.','ขณะต่อสู้ ฟื้น HP 2% ของ HP สูงสุดทุก 4 วินาที']},
  {id:'glacier',zones:['glacier'],lv:68,mat:['Skyshard','เศษฟ้า','#bfe4ff','✶'],
    pieces:[['h','Skyreach Visor','head',{def:15,b:{str:5,atk:30}}],['s','Glacierstep Boots','shoes',{def:9,b:{agi:6,flee:16}}],['a','Skyshard Talisman','accessory',{b:{dex:5,crit:5}}]],
    two:{atk:30,crit:4},pow:['Glacial Edge','คมธารน้ำแข็ง','A critical hit freezes the monster for 1.2s (every 6s at most).','การโจมตีคริติคอลแช่แข็งมอนสเตอร์ 1.2 วินาที (ได้ทุก 6 วินาที)']},
  {id:'caldera',zones:['caldera','molten1','molten2','molten3'],lv:86,mat:['Magma Heart','หัวใจแมกมา','#ff8a4a','♨'],
    pieces:[['h','Magmaforged Helm','head',{def:19,b:{str:6,atk:40}}],['s','Cinderstride Greaves','shoes',{def:11,b:{agi:7,flee:20}}],['a','Magma Heart Amulet','accessory',{b:{int:6,matk:50}}]],
    two:{atk:35,matk:35},pow:['Ember Burst','ระเบิดถ่านไฟ','Every 8s, your next hit bursts into flame and also hits monsters close to it for 80% of that hit.','ทุก 8 วินาที การโจมตีครั้งถัดไปจะระเบิดเป็นไฟ โดนมอนสเตอร์ใกล้ ๆ ด้วย 80% ของการโจมตีนั้น']},
  {id:'starfall',zones:['starfall'],lv:93,mat:['Starmote','ละอองดาว','#e8d8ff','✦'],
    pieces:[['h','Starfall Diadem','head',{def:21,b:{int:7,maxsp:150}}],['s','Comet Boots','shoes',{def:12,b:{agi:8,flee:22}}],['a','Fallen Comet Charm','accessory',{b:{luk:7,crit:6,dmgred:4}}]],
    two:{maxhp:1200,maxsp:120},pow:['Falling Star','ดาวตก','After a kill: +15% ATK and MATK for 5s.','ฆ่าได้: ATK และ MATK +15% นาน 5 วินาที']},
  // (v2.3.139, user request) eight more maps, filling the levels in between
  {id:'heights',zones:['heights'],lv:10,mat:['Gale Feather','ขนนกลมกรด','#cfe8ff','➷'],
    pieces:[['h','Galecrest Cap','head',{def:3,b:{agi:2,flee:4}}],['s','Updraft Boots','shoes',{def:2,b:{agi:2,move:3}}],['a','Ramhorn Charm','accessory',{b:{str:2,maxhp:80}}]],
    two:{flee:6,maxhp:80},pow:['Tailwind','ลมส่ง','You always move 10% faster.','เดินเร็วขึ้น 10% ตลอดเวลา']},
  {id:'orchard',zones:['orchard'],lv:18,mat:['Golden Seed','เมล็ดทอง','#ffd84a','❦'],
    pieces:[['h','Orchardkeeper Hat','head',{def:4,b:{vit:2,maxhp:120}}],['s','Windfall Clogs','shoes',{def:3,b:{vit:2,flee:5}}],['a','Beeswax Locket','accessory',{b:{luk:3,crit:2}}]],
    two:{maxhp:120,regen:2},pow:['Ripe Bounty','ผลผลิตงาม','Every kill has a 12% chance to drop an extra Red Tonic.','ทุกการฆ่ามีโอกาส 12% ดรอปยาแดงเพิ่ม']},
  {id:'ruins',zones:['ruins'],lv:28,mat:['Aurel Relic','วัตถุโบราณออเรล','#e8c87a','⌘'],
    pieces:[['h','Aurel Circlet','head',{def:6,b:{int:3,maxsp:50}}],['s','Ivybound Sandals','shoes',{def:3,b:{dex:3,hit:6}}],['a','Relic Gem Brooch','accessory',{b:{int:2,dex:2,matk:15}}]],
    two:{matk:15,maxsp:40},pow:['Ancient Ward','ผนึกโบราณ','Every 15s, an old ward blocks one hit completely.','ทุก 15 วินาที ผนึกโบราณจะกันการโจมตีได้ 1 ครั้ง']},
  {id:'quarry',zones:['quarry'],lv:42,mat:['Rustvein Ore','แร่สนิมเหล็ก','#d88a5a','⛏'],
    pieces:[['h','Foreman\'s Hardhat','head',{def:10,b:{vit:4,maxhp:300}}],['s','Slagstep Boots','shoes',{def:6,b:{vit:3,def:3}}],['a','Lampwick Charm','accessory',{b:{str:3,atk:15}}]],
    two:{def:12,atk:15},pow:['Bedrock','หินฐาน','Under 30% HP, you take 25% less damage.','เมื่อ HP ต่ำกว่า 30% รับความเสียหายลดลง 25%']},
  {id:'jungle',zones:['jungle'],lv:44,mat:['Thornveil Sap','ยางป่าหนาม','#7ad05a','❀'],
    pieces:[['h','Viperfang Mask','head',{def:9,b:{agi:3,crit:3}}],['s','Vinewalker Boots','shoes',{def:5,b:{agi:4,flee:11}}],['a','Jadewart Totem','accessory',{b:{dex:3,atk:18}}]],
    two:{crit:4,flee:6},pow:['Venom Thorns','หนามพิษ','A monster that hits you takes 30% of that damage back.','มอนสเตอร์ที่ตีคุณจะโดนความเสียหายนั้นคืน 30%']},
  {id:'steppe',zones:['steppe'],lv:54,mat:['Steppe Quartz','ควอตซ์ทุ่งหญ้า','#d8c8ff','◇'],
    pieces:[['h','Prismglass Crown','head',{def:12,b:{int:4,matk:35}}],['s','Quartzstride Boots','shoes',{def:7,b:{agi:4,flee:13}}],['a','Geode Heart','accessory',{b:{int:3,dex:3,maxsp:80}}]],
    two:{matk:25,crit:3},pow:['Refraction','หักเหแสง','A critical hit gives back 2% of your Max SP.','การโจมตีคริติคอลได้ SP คืน 2% ของ SP สูงสุด']},
  {id:'dusk',zones:['dusk'],lv:72,mat:['Duskbloom','ดอกสนธยา','#b88ae8','✿'],
    pieces:[['h','Gloamantler Crown','head',{def:16,b:{str:5,atk:32}}],['s','Shadowsilk Boots','shoes',{def:9,b:{agi:6,flee:17}}],['a','Duskfang Necklace','accessory',{b:{agi:4,crit:5}}]],
    two:{atk:30,flee:8},pow:['Nightbloom','ดอกราตรี','Your hits heal you for 3% of the damage they deal.','การโจมตีฟื้น HP ให้คุณ 3% ของความเสียหายที่ทำ']},
  {id:'peaks',zones:['peaks'],lv:88,mat:['Storm Core','แกนพายุ','#9fc8ff','ϟ'],
    pieces:[['h','Stormcrown Helm','head',{def:20,b:{str:6,atk:40}}],['s','Griffinplume Boots','shoes',{def:11,b:{agi:7,flee:20}}],['a','Thunderstone Ring','accessory',{b:{dex:6,crit:6}}]],
    two:{atk:35,crit:5},pow:['Thunderclap','ฟ้าผ่า','Every 6s, your next hit calls lightning: 60% more damage to that monster and it is stunned for 0.8s.','ทุก 6 วินาที การโจมตีครั้งถัดไปเรียกฟ้าผ่า: ความเสียหายเพิ่ม 60% ใส่มอนสเตอร์นั้นและทำให้มึน 0.8 วินาที']},
  // (v2.3.140, user request) eight more maps
  {id:'downs',zones:['downs'],lv:7,mat:['Goldleaf Clover','โคลเวอร์ใบทอง','#e8d860','☘'],
    pieces:[['h','Shepherd\'s Cap','head',{def:2,b:{vit:1,maxhp:50}}],['s','Woolly Boots','shoes',{def:1,b:{agi:1,flee:3}}],['a','Honeycomb Charm','accessory',{b:{luk:2,hit:3}}]],
    two:{maxhp:50,hit:4},pow:['Gold Rush','ตื่นทอง','Monsters drop 15% more gold.','มอนสเตอร์ดรอปทองเพิ่ม 15%']},
  {id:'farms',zones:['farms'],lv:13,mat:['Harvest Grain','รวงข้าวเก็บเกี่ยว','#e8b860','✾'],
    pieces:[['h','Straw Sunhat','head',{def:3,b:{vit:2,maxhp:90}}],['s','Muddy Wellies','shoes',{def:2,b:{vit:1,def:2}}],['a','Turnip Charm','accessory',{b:{str:2,atk:8}}]],
    two:{maxhp:100,def:3},pow:['Hearty Meal','อิ่มท้อง','Tonics heal 25% more.','ยาฟื้นฟูได้มากขึ้น 25%']},
  {id:'marsh',zones:['marsh'],lv:16,mat:['Reedwater Lotus','บัวบึงกก','#9fe0d0','⚘'],
    pieces:[['h','Reedweave Hood','head',{def:4,b:{int:2,maxsp:30}}],['s','Newtskin Boots','shoes',{def:2,b:{agi:2,flee:6}}],['a','Bog Pearl Ring','accessory',{b:{int:2,matk:12}}]],
    two:{maxsp:40,matk:10},pow:['Reedwater Rally','ฟื้นตัวริมบึง','Under 40% HP, you recover HP three times as fast.','เมื่อ HP ต่ำกว่า 40% ฟื้น HP เร็วขึ้นสามเท่า']},
  {id:'thornmere',zones:['thornmere'],lv:23,mat:['Wildroot','รากป่า','#a8784a','⚵'],
    pieces:[['h','Thornhide Helm','head',{def:5,b:{str:3,atk:12}}],['s','Wildpelt Boots','shoes',{def:3,b:{agi:2,flee:7}}],['a','Thornstone Fetish','accessory',{b:{str:2,crit:3}}]],
    two:{atk:15,crit:2},pow:['Wildroot','รากป่าเถื่อน','Each kill: +5% ATK for 8s, stacking up to 3 times.','ทุกการฆ่า: ATK +5% นาน 8 วินาที ซ้อนได้ 3 ครั้ง']},
  {id:'crags',zones:['crags'],lv:29,mat:['Eyrie Plume','ขนนกรังอินทรี','#d8b890','⩘'],
    pieces:[['h','Cragfeather Helm','head',{def:6,b:{dex:3,hit:8}}],['s','Goatstep Boots','shoes',{def:3,b:{agi:3,flee:8}}],['a','Stormglass Eye','accessory',{b:{dex:3,crit:3}}]],
    two:{hit:10,atk:12},pow:['Sky Hunter','นักล่าแห่งฟ้า','Hits on monsters above 80% HP deal 25% more damage.','โจมตีมอนสเตอร์ที่ HP มากกว่า 80% แรงขึ้น 25%']},
  {id:'canyon',zones:['canyon'],lv:33,mat:['Redrock Ember','ถ่านหินแดง','#e86a3a','▲'],
    pieces:[['h','Redrock Visor','head',{def:7,b:{str:3,atk:18}}],['s','Claybaked Boots','shoes',{def:4,b:{vit:3,maxhp:150}}],['a','Stinger Pendant','accessory',{b:{agi:3,crit:3}}]],
    two:{atk:18,maxhp:120},pow:['Sunset Strike','ตะวันลับฟ้า','Hits on monsters under 30% HP deal 25% more damage.','โจมตีมอนสเตอร์ที่ HP ต่ำกว่า 30% แรงขึ้น 25%']},
  {id:'barrens',zones:['barrens'],lv:47,mat:['Ashen Coal','ถ่านเถ้า','#c87a5a','◍'],
    pieces:[['h','Ashveil Hood','head',{def:10,b:{int:4,matk:30}}],['s','Cinderscale Boots','shoes',{def:6,b:{agi:4,flee:12}}],['a','Ash Pearl Talisman','accessory',{b:{vit:3,dmgred:3}}]],
    two:{matk:20,def:10},pow:['Cinder Aura','รัศมีถ่านไฟ','Every 3s, monsters right next to you take 30% of your ATK as fire damage.','ทุก 3 วินาที มอนสเตอร์ที่อยู่ติดตัวคุณโดนไฟ 30% ของ ATK']},
  {id:'moor',zones:['moor'],lv:76,mat:['Barrow Lantern','ตะเกียงสุสาน','#a8e0c8','☖'],
    pieces:[['h','Wightmoss Cowl','head',{def:17,b:{vit:5,maxhp:800}}],['s','Gallows Boots','shoes',{def:10,b:{agi:6,flee:18}}],['a','Barrowfang Necklace','accessory',{b:{str:5,atk:32}}]],
    two:{maxhp:800,def:15},pow:['Last Stand','ยืนหยัดครั้งสุดท้าย','Once every 90s, a blow that would knock you out leaves you standing with 20% HP.','ทุก 90 วินาที การโจมตีที่จะทำให้คุณล้มจะเหลือ HP ให้ 20% แทน']},
  // (v2.3.141, user request) the last eight maps: now every hunting map has its own set
  {id:'bramble',zones:['bramble'],lv:12,mat:['Windseed Pod','ฝักเมล็ดลม','#c8e09a','❉'],
    pieces:[['h','Bramblethorn Cap','head',{def:3,b:{agi:2,hit:4}}],['s','Hedgerunner Boots','shoes',{def:2,b:{agi:2,flee:5}}],['a','Windseed Charm','accessory',{b:{luk:2,maxsp:25}}]],
    two:{hit:6,flee:4},pow:['Quick Learner','เรียนไว','Kills give 10% more EXP.','การฆ่าได้ EXP เพิ่ม 10%']},
  {id:'mist',zones:['mist'],lv:16,mat:['Mistglass','แก้วหมอก','#c8d8f0','◌'],
    pieces:[['h','Mistveil Hood','head',{def:4,b:{int:2,maxsp:35}}],['s','Dewstep Boots','shoes',{def:2,b:{agi:2,flee:6}}],['a','Lantern Moth Brooch','accessory',{b:{int:2,dex:1,matk:10}}]],
    two:{flee:6,maxsp:30},pow:['Mist Step','ก้าวหมอก','After you are hit: +15 FLEE for 4s.','เมื่อถูกโจมตี: FLEE +15 นาน 4 วินาที']},
  {id:'amber',zones:['amber'],lv:18,mat:['Amber Drop','หยดอำพัน','#f0a840','◖'],
    pieces:[['h','Sheafgold Hat','head',{def:4,b:{vit:2,maxhp:120}}],['s','Harvest Boots','shoes',{def:3,b:{agi:2,flee:5}}],['a','Amber Drop Charm','accessory',{b:{luk:3,crit:2}}]],
    two:{maxhp:100,crit:2},pow:['Golden Harvest','เก็บเกี่ยวทอง','1 kill in 8 drops one more of that monster\'s loot.','ทุก 1 ใน 8 การฆ่า ดรอปของของมอนสเตอร์นั้นเพิ่มอีก 1 ชิ้น']},
  {id:'glen',zones:['glen'],lv:20,mat:['Brookstone','หินลำธาร','#9ad8e8','◒'],
    pieces:[['h','Glenmoss Circlet','head',{def:5,b:{int:3,maxsp:40}}],['s','Otterpelt Boots','shoes',{def:3,b:{agi:2,flee:7}}],['a','Brookstone Pendant','accessory',{b:{vit:2,int:2,maxhp:100}}]],
    two:{maxsp:40,maxhp:80},pow:['Brookside Calm','สงบริมธาร','Out of a fight, SP comes back twice as fast.','เมื่อไม่ได้ต่อสู้ SP ฟื้นเร็วขึ้นสองเท่า']},
  {id:'ridge',zones:['ridge'],lv:26,mat:['Pine Resin','ยางสน','#c8a050','♣'],
    pieces:[['h','Bruinhide Helm','head',{def:6,b:{str:3,maxhp:160}}],['s','Pinewatch Boots','shoes',{def:3,b:{agi:3,flee:8}}],['a','Owlfeather Charm','accessory',{b:{dex:3,hit:6}}]],
    two:{atk:14,maxhp:120},pow:['Bruin Strength','พลังหมีป่า','While above 70% HP, your hits deal 10% more damage.','เมื่อ HP มากกว่า 70% โจมตีแรงขึ้น 10%']},
  {id:'isles',zones:['isles'],lv:50,mat:['Tide Glass','แก้วกระแสน้ำ','#7ad8d0','◬'],
    pieces:[['h','Gullwing Helm','head',{def:11,b:{agi:4,flee:8}}],['s','Kelpweave Sandals','shoes',{def:6,b:{agi:4,flee:12}}],['a','Sea Glass Pendant','accessory',{b:{int:4,maxsp:90}}]],
    two:{maxsp:60,flee:8},pow:['Gull\'s Grace','สง่านางนวล','After a kill, your next skill costs half the SP.','ฆ่าได้: สกิลถัดไปใช้ SP ครึ่งเดียว']},
  {id:'coast',zones:['coast'],lv:60,mat:['Siren Scale','เกล็ดไซเรน','#8ab8ff','≋'],
    pieces:[['h','Siren Crown','head',{def:13,b:{int:5,matk:40}}],['s','Driftwood Boots','shoes',{def:7,b:{vit:4,maxhp:400}}],['a','Siren Pearl Necklace','accessory',{b:{luk:5,crit:5}}]],
    two:{crit:4,matk:25},pow:['Pearl Diver','นักดำไข่มุก','Your critical hits deal 20% more damage.','การโจมตีคริติคอลแรงขึ้น 20%']},
  {id:'barrow',zones:['barrow1','barrow2'],lv:85,mat:['Shade Ember','ถ่านเงา','#9a8ab8','✠'],
    pieces:[['h','Gravesilk Hood','head',{def:19,b:{int:6,matk:50}}],['s','Shadebound Boots','shoes',{def:11,b:{agi:7,flee:20}}],['a','Bonedust Reliquary','accessory',{b:{vit:6,maxhp:1000}}]],
    two:{matk:35,maxhp:600},pow:['Death\'s Door','ประตูมรณะ','The lower your HP, the harder you hit: up to 30% more damage near the end.','ยิ่ง HP น้อย ยิ่งตีแรง: แรงขึ้นสูงสุด 30% เมื่อใกล้หมด']},
];
const RC_PIECE={},RC_ZONE={},RC_RECIPES=[];
// what each piece takes besides its map material (count of the material: RC_MATN, +2 per piece)
const RC_MATN={meadow:8,woods:10,dunes:10,caverns:12,frost:14,crypt:14,fen:16,grotto:16,glacier:18,caldera:20,starfall:22,heights:8,orchard:10,ruins:12,quarry:14,jungle:14,steppe:16,dusk:18,peaks:20,downs:8,farms:9,marsh:10,thornmere:12,crags:12,canyon:13,barrens:15,moor:18,bramble:9,mist:10,amber:10,glen:11,ridge:12,isles:15,coast:16,barrow:20};
const RC_MATS={
  rc_meadow_h:[['tuft',10],['sap',6]],              rc_meadow_s:[['shell',6],['sap',10]],             rc_meadow_a:[['tuft',6],['spore',6],['shell',4]],
  rc_woods_h:[['pelt',8],['thorn',6]],                 rc_woods_s:[['pelt',10],['spore',6]],              rc_woods_a:[['glowsilk',6],['spore',8],['glintstone',2]],
  rc_dunes_h:[['dust',8],['pelt',6]],                  rc_dunes_s:[['carapace',8],['needle',8]],         rc_dunes_a:[['carapace',10],['dust',6],['glintstone',3]],
  rc_caverns_h:[['gloomspore',8],['glowsilk',6]],      rc_caverns_s:[['crabshell',8],['batwing',8],['emberore',3]], rc_caverns_a:[['glintstone',6],['shadeveil',5],['trollhide',4]],
  rc_frost_h:[['fur',10],['shard',8],['emberore',4]],  rc_frost_s:[['fur',8],['fang',10]],               rc_frost_a:[['shard',12],['fang',6],['glintstone',5]],
  // (v2.3.138) the six new sets, from what their monsters drop
  rc_crypt_h:[['bone',12],['core',6]],                  rc_crypt_s:[['bone',10],['emberore',5]],           rc_crypt_a:[['core',8],['bone',6],['glintstone',4]],
  rc_fen_h:[['bogmoss',12],['lurkerscale',8]],          rc_fen_s:[['mantisblade',8],['mirestone',8]],      rc_fen_a:[['wispglow',10],['rotspore',8],['glintstone',5]],
  rc_grotto_h:[['pearlshard',12],['coralbranch',8]],    rc_grotto_s:[['eelskin',12],['seaglass',8]],       rc_grotto_a:[['abyssink',8],['crabclaw',8],['pearlshard',6]],
  rc_glacier_h:[['rimescale',12],['walrustusk',6]],     rc_glacier_s:[['yetifur',12],['penguinfeather',8]],rc_glacier_a:[['rimescale',8],['emberore',6],['glintstone',6]],
  rc_caldera_h:[['magmahide',12],['moltensteel',6]],    rc_caldera_s:[['salascale',10],['basaltplate',8]], rc_caldera_a:[['pyrecore',8],['magmacore',6],['hellflame',4]],
  rc_starfall_h:[['stardust',14],['astralscale',8]],    rc_starfall_s:[['voidhide',12],['stardust',8]],    rc_starfall_a:[['meteorcore',8],['astralscale',6],['glintstone',8]],
  // (v2.3.139)
  rc_heights_h:[['wispbreath',8],['pebble',6]],        rc_heights_s:[['screeshell',8],['pebble',8]],      rc_heights_a:[['ramhorn',6],['wispbreath',6],['screeshell',4]],
  rc_orchard_h:[['barkchip',10],['beeswax',6]],        rc_orchard_s:[['windfall',10],['barkchip',6]],     rc_orchard_a:[['beeswax',8],['cidercap',6],['glintstone',2]],
  rc_ruins_h:[['carvedstone',10],['relicgem',4]],      rc_ruins_s:[['ivyvine',10],['rustycoin',6]],       rc_ruins_a:[['relicgem',6],['dust',6],['glintstone',3]],
  rc_quarry_h:[['quarrystone',12],['rustflake',6]],    rc_quarry_s:[['slagcinder',10],['emberore',4]],    rc_quarry_a:[['minerlamp',8],['rustflake',6],['glintstone',4]],
  rc_jungle_h:[['viperfang',10],['jadewart',6]],       rc_jungle_s:[['apefur',12],['nectar',6]],          rc_jungle_a:[['jadewart',8],['viperfang',6],['glintstone',4]],
  rc_steppe_h:[['prismdust',10],['quartzchip',8]],     rc_steppe_s:[['glassfang',10],['geodeshell',6]],   rc_steppe_a:[['geodeshell',8],['prismdust',6],['glintstone',5]],
  rc_dusk_h:[['gloamantler',10],['shadowsilk',6]],     rc_dusk_s:[['shadowsilk',12],['pantherfang',6]],   rc_dusk_a:[['pantherfang',10],['nightbloom',8],['glintstone',6]],
  rc_peaks_h:[['giantstone',12],['stormcore',6]],      rc_peaks_s:[['griffinplume',10],['stormfeather',8]],rc_peaks_a:[['stormcore',8],['stormfeather',6],['glintstone',8]],
  // (v2.3.140)
  rc_downs_h:[['wooltuft',8],['tuft',6]],              rc_downs_s:[['wooltuft',6],['moleclaw',6]],        rc_downs_a:[['honeycomb',6],['thistlequill',6]],
  rc_farms_h:[['riverreed',8],['turnip',6]],           rc_farms_s:[['mudclump',10],['weevilhusk',4]],     rc_farms_a:[['turnip',8],['weevilhusk',6],['riverreed',4]],
  rc_marsh_h:[['marshreed',10],['newtskin',4]],        rc_marsh_s:[['newtskin',8],['leechling',6]],       rc_marsh_a:[['bogpearl',4],['marshreed',6],['leechling',4]],
  rc_thornmere_h:[['thornhide',10],['thornstone',4]],  rc_thornmere_s:[['wildpelt',10],['bloomspore',6]],rc_thornmere_a:[['thornstone',6],['bloomspore',6],['glintstone',2]],
  rc_crags_h:[['cragfeather',10],['slatechip',6]],     rc_crags_s:[['goatmoss',10],['slatechip',6]],      rc_crags_a:[['stormglass',6],['cragfeather',6],['glintstone',3]],
  rc_canyon_h:[['redclay',10],['canyonquartz',4]],     rc_canyon_s:[['redclay',8],['vulturequill',8]],    rc_canyon_a:[['scorpstinger',8],['canyonquartz',4],['glintstone',3]],
  rc_barrens_h:[['ashbloom',10],['emberhusk',6]],      rc_barrens_s:[['cinderscale',10],['emberhusk',6]], rc_barrens_a:[['ashpearl',6],['ashbloom',6],['glintstone',4]],
  rc_moor_h:[['wightmoss',12],['wispash',8]],          rc_moor_s:[['gallowsfeather',10],['wightmoss',6]], rc_moor_a:[['barrowfang',10],['wispash',6],['glintstone',6]],
  // (v2.3.141)
  rc_bramble_h:[['brambleberry',8],['boarbristle',6]],  rc_bramble_s:[['boarbristle',8],['mothscale',6]],  rc_bramble_a:[['windseed',8],['mothscale',4],['brambleberry',4]],
  rc_mist_h:[['mistdew',10],['lanterndust',4]],         rc_mist_s:[['frogskin',10],['mistdew',6]],        rc_mist_a:[['lanterndust',8],['stagvelvet',4],['glintstone',2]],
  rc_amber_h:[['sheafstraw',10],['harvestglow',4]],     rc_amber_s:[['volewhisker',8],['sheafstraw',6]],  rc_amber_a:[['ambershell',8],['harvestglow',6],['glintstone',2]],
  rc_glen_h:[['glenmoss',10],['fairydust',4]],          rc_glen_s:[['otterpelt',8],['glenmoss',6]],       rc_glen_a:[['brookpebble',10],['fairydust',6],['glintstone',2]],
  rc_ridge_h:[['bearpelt',8],['boartusk',6]],           rc_ridge_s:[['pinecone',10],['boartusk',6]],      rc_ridge_a:[['owlfeather',8],['pinecone',6],['glintstone',3]],
  rc_isles_h:[['gullplume',12],['crabclaw',6]],         rc_isles_s:[['kelpfrond',12],['seaglass',6]],     rc_isles_a:[['seaglass',10],['gullplume',6],['glintstone',5]],
  rc_coast_h:[['pearl',6],['reeffin',10]],              rc_coast_s:[['driftwood',12],['barnacle',8]],     rc_coast_a:[['pearl',8],['saltfeather',8],['glintstone',5]],
  rc_barrow_h:[['gravesilk',12],['shadeessence',6]],    rc_barrow_s:[['shadeessence',8],['bonedust',10]], rc_barrow_a:[['bonedust',12],['gravesilk',6],['glintstone',8]]};
const rcMat=s=>'rcmat_'+s.id,rcPid=(s,p)=>'rc_'+s.id+'_'+p[0],rcScroll=pid=>'rcp_'+pid;
// two everyday drops of the map's monsters go into its recipes too
function rcZoneDrops(s){const c={};for(const z of s.zones)for(const [mid] of ((ZONES[z]&&ZONES[z].mobs)||[])){const m=MOBS[mid];if(!m||m.boss)continue;
  for(const [d] of m.drops||[])if(ITEMS[d]&&ITEMS[d].type==='etc'&&!ITEMS[d].keep&&!/^rcmat_/.test(d))c[d]=(c[d]||0)+1;}
  return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(e=>e[0]).slice(0,2);}
for(const s of RC_SETS){for(const z of s.zones)RC_ZONE[z]=s;
  ITEMS[rcMat(s)]={name:s.mat[0],type:'etc',price:Math.round(20+s.lv*3),col:s.mat[2],g:s.mat[3],w:1,keep:false,rcOld:true,
    desc:rcT(`No longer needed: Map Sets are made from the map's everyday drops now. Sell it at any shop.`,`ไม่ต้องใช้แล้ว: ชุดประจำแผนที่ทำจากของดรอปทั่วไปของแผนที่แทน ขายที่ร้านไหนก็ได้`),
    _desc:rcT(`A material found only in ${[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ')}. Brannoc forges it into that map's set (Forge → Map Sets). Never sold by "Sell all loot".`,`วัตถุดิบ ${s.mat[1]} พบได้เฉพาะใน ${[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ')} ให้บรานน็อคตีเป็นชุดของแผนที่นั้น (ตีเหล็ก → ชุดประจำแผนที่) ไม่ถูกขายด้วย "ขายของดรอปทั้งหมด"`)};
  const drops=rcZoneDrops(s);
  s.pieces.forEach((p,i)=>{const pid=rcPid(s,p),st=p[3];
    ITEMS[pid]={name:p[1],type:p[2],def:st.def||0,b:{...st.b},price:s.lv*250,lv:s.lv,slots:1,col:s.mat[2],g:p[2]==='head'?'^':p[2]==='shoes'?'⌐':'O',craft:true,rcSet:s.id};
    ITEMS[rcScroll(pid)]={name:'Recipe: '+p[1],type:'use',price:s.lv*60,col:'#e8d8a8',g:'📜',rcLearn:pid,desc:rcT(`Use to learn how to forge ${p[1]} (${s.mat[0]} set). Brannoc can then make it any time (Forge → Map Sets).`,`ใช้เพื่อเรียนรู้วิธีตีเหล็ก ${p[1]} (ชุด ${s.mat[1]}) จากนั้นบรานน็อคตีให้ได้ทุกเมื่อ (ตีเหล็ก → ชุดประจำแผนที่)`)};
    // (v2.3.97, user request) every piece has its own recipe, and more of each
    const own=(RC_MATS[pid]||[]).filter(([id])=>ITEMS[id]);const mats={};
    // (v2.3.169, user request) no map material any more: it only filled the bag and could not be sold. The piece takes
    // half as many again of the map's everyday drops instead (the smith's Glintstone stays as it was)
    const more=k=>Math.ceil(k*1.5);
    if(own.length)for(const [id,k] of own)mats[id]=id==='glintstone'?k:more(k);else drops.forEach((d,k)=>mats[d]=more(k?6:9));
    const r=[pid,1,mats,s.lv*(150+i*40)];RC_RECIPES.push(r);RC_PIECE[pid]={set:s,r};});}

/* ---- what you know ---- */
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('rcKnown');
// (v2.3.206, user request) no recipes any more: every piece can be forged from its materials alone
const rcKnown=pid=>true;
{const _uiRC=useItem;useItem=function(id){const it=ITEMS[id];if(!it||!it.rcLearn)return _uiRC.apply(this,arguments);if(!P||P.dead||!invFind(id))return;
  const pid=it.rcLearn,nm=ITEMS[pid].name;
  if(rcKnown(pid)){addLog(rcT(`You already know how to forge ${nm}. Sell or trade the scroll.`,`คุณรู้วิธีตีเหล็ก ${nm} แล้ว ขายหรือแลกเปลี่ยนม้วนนี้ได้`),'l-bad');return;}
  if(!P.rcKnown||typeof P.rcKnown!=='object')P.rcKnown={};P.rcKnown[pid]=1;takeItem(id);sfx('fanfare');
  fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#ffe27a',t0:now,dur:.7});addLog(rcT(`You learned to forge ${nm}! Brannoc can make it now (Forge → Map Sets).`,`คุณเรียนรู้วิธีตีเหล็ก ${nm} แล้ว! ให้บรานน็อคตีได้เลย (ตีเหล็ก → ชุดประจำแผนที่)`),'l-rare');
  if(typeof save==='function')save();if(typeof refreshPanel==='function')refreshPanel();};}

/* ---- drops: the map's material and its recipe scrolls ---- */
{const _kmRC=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena,s=RC_ZONE[zoneId],d=m&&m.d;const r=_kmRC.apply(this,arguments);
  if(mine&&s&&d&&P)try{const boss=!!d.boss,elite=!!d.elite;
    if(false){const all=s.pieces.map(p=>rcPid(s,p)),fresh=all.filter(pid=>!rcKnown(pid)&&!invFind(rcScroll(pid)));
      const pick=(fresh.length?fresh:all)[Math.floor(Math.random()*(fresh.length?fresh:all).length)];dropLoot(m,rcScroll(pick),{rare:true});
      if(typeof floatT==='function')floatT(m.x,m.y-40,rcT('Recipe!','สูตร!'),'#ffe27a',15);}
  }catch(e){}
  return r;};}

/* ---- forging: Forge → Map Sets ---- */
const rcAtSmith=()=>typeof atSmithy==='function'&&atSmithy();
function rcCanMake(r){return typeof canMake==='function'&&canMake(r)&&rcKnown(r[0]);}
function rcMake(pid){const pc=RC_PIECE[pid];if(!pc)return;const r=pc.r,[out,n,mats,gold]=r,it=ITEMS[out];
  if(!rcKnown(pid)){addLog(rcT('You need its recipe scroll first.','ต้องมีม้วนสูตรก่อน'),'l-bad');return;}
  if(!rcAtSmith()){addLog(rcT('Forging needs Brannoc\'s anvil. Visit the Smithy in Hearthvale.','ต้องตีเหล็กที่ทั่งของบรานน็อค ไปที่โรงตีเหล็กใน Hearthvale'),'l-bad');return;}
  if(!rcCanMake(r)){addLog(rcT(`You don't have everything for ${it.name} yet.`,`ยังมีของไม่ครบสำหรับ ${it.name}`),'l-bad');return;}
  const gw=itemWeight(out);if(gw&&carryWeight()+gw>maxWeight()){addLog(rcT('Your bag is too heavy to carry that.','กระเป๋าหนักเกินไป'),'l-bad');return;}
  for(const [id,k] of Object.entries(mats))takeItem(id,k);P.gold-=gold;giveItem(out,n);
  fx.push({k:'ring',x:P.x,y:P.y,r:40,col:pc.set.mat[2],t0:now,dur:.6});sfx('slam');addLog(rcT(`Forged ${it.name}!`,`ตีเหล็ก ${it.name} สำเร็จ!`),'l-rare');
  if(P.ach){P.ach.c=P.ach.c||{};P.ach.c.craft=(P.ach.c.craft||0)+1;}if(typeof achCheck==='function')achCheck();
  if(typeof save==='function')save();refreshPanel();}
const rcWorn=setId=>{if(!P||!P.eq)return 0;let n=0;for(const k in P.eq){const e=P.eq[k];if(e&&ITEMS[e.id]&&ITEMS[e.id].rcSet===setId)n++;}return n;};
const rcTwoTxt=s=>Object.entries(s.two).map(([k,v])=>(typeof statLabel==='function'&&statLabel(k,v))||(typeof bonusLabel==='function'&&bonusLabel(k,v))||`${k.toUpperCase()} +${v}`).join(', ');
function rcSetHtml(s,ro){const worn=rcWorn(s.id),zn=[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ');
  let h=`<h3 class="fsec" style="color:${s.mat[2]}">${esc(s.mat[0].split(' ')[0])} ${rcT('set','ชุด')} <span class="muted">· ${esc(zn)} · Lv ${s.lv}+ · ${rcT('worn','สวมอยู่')} ${worn}/3</span></h3>`+
    (ro?'':(()=>{const r=rcReady(s),pc=Math.round(r.best*100);return `<div class="rcready"><span class="rcbar"><i style="width:${pc}%;background:${s.mat[2]}"></i></span><span>${r.ready?`✅ ${rcT(r.ready>1?`${r.ready} pieces ready to forge`:'1 piece ready to forge',`พร้อมตี ${r.ready} ชิ้น`)}`:pc?rcT(`Closest piece: ${pc}% of the materials`,`ชิ้นที่ใกล้สุด: มีวัตถุดิบ ${pc}%`):rcT('No materials yet','ยังไม่มีวัตถุดิบ')}</span></div>`;})())+
    `<div class="rcbonus"><div><b>2:</b> ${esc(rcTwoTxt(s))}</div><div><b>3: ★ ${esc(rcT(s.pow[0],s.pow[1]))}</b> — ${esc(rcT(s.pow[2],s.pow[3]))}</div></div>`;
  for(const p of s.pieces){const pid=rcPid(s,p),pc=RC_PIECE[pid],[out,n,mats,gold]=pc.r,it=ITEMS[out],known=rcKnown(pid),ok=known&&rcCanMake(pc.r)&&rcAtSmith();
    const need=Object.entries(mats).map(([id,k])=>{const have=haveN(id);const tip=ITEMS[id].name;return `<span class="cmi ${have>=k?'ok':''}" data-item="${id}" title="${esc(tip)}" aria-label="${esc(tip+': '+Math.min(have,k)+' of '+k)}" tabindex="0"><img src="${typeof itemIconURL==='function'?itemIconURL(id):''}" alt=""><b>${Math.min(have,k)}/${k}</b></span>`;}).join('')+`<span class="cm ${P.gold>=gold?'ok':''}">${fmt(gold)} gold</span>`;
    const stats=(typeof itemDesc==='function'?itemDesc({id:out,s:[null]}):'').split(' · '+rcT('Set','ชุด')+' (')[0];
    // (v2.3.472, user request) the slots as boxes, like the shop: forged pieces get 1, a lucky forge 2 or 3
    const slots=`<span class="rcslot" title="${esc(rcT('Sigil slots','ช่องซิจิล'))}">${'<i class="on"></i>'.repeat(it.slots||1)}${'<i></i>'.repeat(Math.max(0,RC_SLOTMAX-(it.slots||1)))}<em>${esc(rcT(`${it.slots||1} slot · lucky forge: 2–3`,`${it.slots||1} ช่อง · ตีโชคดีได้ 2–3`))}</em></span>`;
    h+=`<div class="row craftrow${known?'':' rclock'}">${icon({id:out})}<div class="grow"><div class="nm">${esc(it.name)} <span class="muted">· ${esc((FORGE_TYPES.find(t=>t[0]===it.type)||[0,it.type])[1])}</span></div>`+
      `<div class="ds">${esc(stats.split(' · ').filter(x=>!/^Slots: /.test(x)).join(' · '))}</div>${slots}<div class="cms">${need}</div>`+(known?'':ro?`<div class="ds muted">🔒 ${esc(rcT('Recipe not learned yet','ยังไม่ได้เรียนรู้สูตร'))}</div>`:
        `<div class="ds rcneed">📜 ${esc(rcT(`Buy the recipe from Brannoc, or find its scroll on elites and bosses in ${zn}.`,`ซื้อสูตรจากบรานน็อค หรือหาม้วนสูตรจากอีลีทและบอสใน ${zn}`))}</div>`)+
      `</div>${ro?'':known?`<button class="btn small" data-act="rcmake" data-arg="${pid}" ${ok?'':'disabled'}>${rcT('Forge','ตีเหล็ก')}</button>`:
        `<button class="btn small rcbuy" data-act="rcbuy" data-arg="${pid}" ${rcAtSmith()&&P.gold>=rcRecipePrice(pid)?'':'disabled'}>📜 ${rcT('Buy recipe','ซื้อสูตร')}<br>${fmt(rcRecipePrice(pid))}g</button>`}</div>`;}
  return h;}
{const _pc=PANELS.craft;PANELS.craft=()=>{
  if(CRAFT.tab!=='region'){let h=_pc();return h.replace(/(data-act="crafttab" data-arg="forge">[^<]*<\/button>)/,`$1<button class="btn small" role="tab" aria-selected="false" data-act="crafttab" data-arg="region">${rcT('Map Sets','ชุดประจำแผนที่')}</button>`);}
  let h=`<h2>${rcT('Map Sets','ชุดประจำแผนที่')}</h2><div class="sub">${rcT('Gear from each map, made from what that map\'s monsters drop. No recipe needed: bring the items and Brannoc forges it. Wear the whole set for its special power.','อุปกรณ์จากแต่ละแผนที่ ทำจากของดรอปของมอนสเตอร์ในแผนที่นั้น ไม่ต้องใช้สูตร นำของมาให้บรานน็อคตีได้เลย สวมครบชุดเพื่อรับพลังพิเศษ')} ${rcT('You have','คุณมี')} ${fmt(P.gold)} gold.</div>`;
  h+=`<div class="tabs" role="tablist">`+[['brew',rcT('Brewing','ปรุงยา')],['forge',rcT('Forge','ตีเหล็ก')],['region',rcT('Map Sets','ชุดประจำแผนที่')]].map(([k,l])=>`<button class="btn small ${CRAFT.tab===k?'on':''}" role="tab" aria-selected="${CRAFT.tab===k}" data-act="crafttab" data-arg="${k}">${l}</button>`).join('')+`</div>`;
  if(!rcAtSmith())h+=`<div class="arbox">${rcT('You can look here, but forging needs Brannoc\'s anvil at the Smithy in Hearthvale.','ดูได้จากตรงนี้ แต่การตีเหล็กต้องทำที่ทั่งของบรานน็อคในโรงตีเหล็ก Hearthvale')}</div>`;
  // (v2.3.153, user request) the sets you are closest to forging come first, judged by what is in your bag
  const sorts=[['ready',rcT('Closest to forge','ใกล้ตีได้ที่สุด')],['have',rcT('Only with my items','เฉพาะที่มีของ')],['lv',rcT('By level','ตามเลเวล')],['abil',rcT('By ability','ตามความสามารถ')]];
  h+=`<div class="tabs rcsort" role="group" aria-label="${rcT('Order','เรียง')}">`+sorts.map(([k,l])=>`<button class="btn small ${RCUI.sort===k?'on':''}" aria-pressed="${RCUI.sort===k}" data-act="rcsort" data-arg="${k}">${l}</button>`).join('')+`</div>`;
  let list=RC_SETS.map(s=>({s,r:rcReady(s)}));
  if(RCUI.sort==='have')list=list.filter(x=>x.r.best>0);
  if(RCUI.sort!=='lv')list.sort((a,b)=>b.r.ready-a.r.ready||b.r.best-a.r.best||a.s.lv-b.s.lv);
  // (v2.3.170, user request) by ability: the sets grouped by what their full-set power does, with chips to show one kind
  if(RCUI.sort==='abil'){const cnt=k=>RC_SETS.filter(s=>rcAbil(s)===k).length;
    h+=`<div class="tabs rcabil" role="group" aria-label="${rcT('Ability','ความสามารถ')}">`+[['all','✦',rcT('All','ทั้งหมด')]].concat(RC_ABIL_CATS.map(c=>[c[0],c[1],rcT(c[2],c[3])])).map(([k,ic,l])=>
      `<button class="btn small ${RCUI.abil===k?'on':''}" aria-pressed="${RCUI.abil===k}" data-act="rcabil" data-arg="${k}">${l}${k==='all'?'':` <span class="muted">${cnt(k)}</span>`}</button>`).join('')+`</div>`;
    let out='';for(const c of RC_ABIL_CATS){if(RCUI.abil!=='all'&&RCUI.abil!==c[0])continue;const g=list.filter(x=>rcAbil(x.s)===c[0]);if(!g.length)continue;
      out+=`<div class="rcgrp">${c[1]} ${rcT(c[2],c[3])} <span class="muted">· ${rcT(c[4],c[5])}</span></div>`+g.map(x=>rcSetHtml(x.s)).join('');}
    return h+out;}
  if(!list.length)return h+`<p class="muted">${rcT('Nothing in your bag fits a map set yet. Hunt monsters on a map for their drops, then look again.','ยังไม่มีของในกระเป๋าที่ใช้ทำชุดประจำแผนที่ได้ ไปล่ามอนสเตอร์ในแผนที่ก่อนแล้วกลับมาดูใหม่')}</p>`;
  h+=`<div class="ds rcluck">✨ ${rcT('Lucky forge: 18% of pieces get 2 sigil slots, 5% get 3. A set\'s prism (rare boss drop) adds a slot. Tap a piece to forge it.','ตีโชคดี: 18% ได้ 2 ช่อง, 5% ได้ 3 ช่อง ปริซึมของชุด (ดรอปหายากจากบอส) เพิ่ม 1 ช่อง แตะชิ้นเพื่อตีเหล็ก')}</div>`;
  return h+list.map(x=>rcSetHtml(x.s)).join('');};}
// how close each set is: for each piece, the share of its materials in your bag (gold left out); the set's best piece
const RCUI={sort:'ready',abil:'all'};
// (v2.3.170) what kind of power each set's full bonus is
const RC_ABIL_CATS=[['dmg','⚔','Damage','โจมตี','hit harder','ตีแรงขึ้น'],['def','🛡','Defence','ป้องกัน','take less damage','รับความเสียหายน้อยลง'],
  ['heal','❤','Healing','ฟื้นฟู','get HP back','ฟื้น HP'],['ctrl','❄','Stun & freeze','มึนและแช่แข็ง','stop monsters','หยุดมอนสเตอร์'],
  ['sp','💧','SP','SP','more skills','ใช้สกิลได้มากขึ้น'],['spd','➶','Speed','ความเร็ว','move faster','เดินเร็วขึ้น'],['loot','💰','Loot & EXP','ของ ทอง และ EXP','more drops, gold or EXP','ดรอป ทอง หรือ EXP มากขึ้น']];
const RC_ABIL={caldera:'dmg',starfall:'dmg',peaks:'dmg',thornmere:'dmg',crags:'dmg',canyon:'dmg',barrens:'dmg',ridge:'dmg',coast:'dmg',barrow:'dmg',
  dunes:'def',frost:'def',ruins:'def',quarry:'def',jungle:'def',moor:'def',mist:'def',
  grotto:'heal',dusk:'heal',farms:'heal',marsh:'heal',woods:'ctrl',fen:'ctrl',glacier:'ctrl',
  caverns:'sp',crypt:'sp',steppe:'sp',glen:'sp',isles:'sp',meadow:'spd',heights:'spd',orchard:'loot',downs:'loot',bramble:'loot',amber:'loot'};
const rcAbil=s=>RC_ABIL[s.id]||'dmg';
try{const v=localStorage.getItem('embervale.rcsort');if(v==='ready'||v==='have'||v==='lv'||v==='abil')RCUI.sort=v;const a=localStorage.getItem('embervale.rcabil');if(a&&(a==='all'||RC_ABIL_CATS.some(c=>c[0]===a)))RCUI.abil=a;}catch(e){}
function rcPieceReady(pid){const pc=RC_PIECE[pid];if(!pc)return 0;let have=0,need=0;for(const [id,k] of Object.entries(pc.r[2])){need+=k;have+=Math.min(haveN(id),k);}return need?have/need:0;}
function rcReady(s){let best=0,ready=0;for(const p of s.pieces){const f=rcPieceReady(rcPid(s,p));if(f>best)best=f;if(f>=1)ready++;}return {best,ready};}
PANEL_ACTS.rcabil=k=>{RCUI.abil=k;try{localStorage.setItem('embervale.rcabil',k);}catch(e){}sfx('click');refreshPanel();};
PANEL_ACTS.rcsort=k=>{RCUI.sort=k;try{localStorage.setItem('embervale.rcsort',k);}catch(e){}sfx('click');refreshPanel();if(typeof panel!=='undefined')panel.scrollTop=0;};
{const _ct=PANEL_ACTS.crafttab;PANEL_ACTS.crafttab=k=>{if(k==='region'){CRAFT.tab='region';sfx('click');refreshPanel();return;}return _ct(k);};}
PANEL_ACTS.rcmake=pid=>rcMake(pid);
// (v2.3.142, user request) players missed the scrolls in the Use tab: Brannoc sells each recipe, learned on the spot
const rcRecipePrice=pid=>{const pc=RC_PIECE[pid];return pc?pc.set.lv*300:0;};
function rcLearnNow(pid,how){if(!P.rcKnown||typeof P.rcKnown!=='object')P.rcKnown={};P.rcKnown[pid]=1;sfx('fanfare');
  fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#ffe27a',t0:now,dur:.7});const nm=ITEMS[pid].name;
  addLog(how==='buy'?rcT(`You bought the recipe for ${nm}. Brannoc can forge it now!`,`ซื้อสูตร ${nm} แล้ว บรานน็อคตีให้ได้เลย!`):rcT(`You learned to forge ${nm}! Brannoc can make it now (Forge → Map Sets).`,`คุณเรียนรู้วิธีตีเหล็ก ${nm} แล้ว! ให้บรานน็อคตีได้เลย (ตีเหล็ก → ชุดประจำแผนที่)`),'l-rare');
  if(typeof save==='function')save();if(typeof refreshPanel==='function')refreshPanel();}
function rcBuy(pid){const pc=RC_PIECE[pid];if(!pc||!P||rcKnown(pid))return;const g=rcRecipePrice(pid);
  if(!rcAtSmith()){addLog(rcT('Brannoc sells recipes at the Smithy in Hearthvale.','บรานน็อคขายสูตรที่โรงตีเหล็กใน Hearthvale'),'l-bad');return;}
  if(P.gold<g){addLog(rcT(`You need ${fmt(g)} gold for that recipe.`,`ต้องมี ${fmt(g)} gold สำหรับสูตรนี้`),'l-bad');return;}
  P.gold-=g;rcLearnNow(pid,'buy');}
PANEL_ACTS.rcbuy=pid=>rcBuy(pid);
// a recipe scroll you pick up (or already carry) is learned by itself: no need to find it in the Use tab
// (v2.3.206) old recipe scrolls still in a bag are taken away and paid for at their sell price
setInterval(()=>{try{if(!P||P.dead||!Array.isArray(P.inv))return;let g=0,n=0;for(const e of P.inv.slice()){const it=e&&ITEMS[e.id];
  if(it&&it.rcLearn){const k=e.n||1;g+=(typeof sellValue==='function'?sellValue(e.id):Math.floor(it.price/2))*k;n+=k;takeItem(e.id,k);}}
  if(n){P.gold+=g;addLog(rcT(`Map Sets no longer need recipes: Brannoc bought your ${n} old recipe scroll${n>1?'s':''} for ${fmt(g)} gold.`,`ชุดประจำแผนที่ไม่ต้องใช้สูตรแล้ว บรานน็อครับซื้อม้วนสูตรเก่า ${n} ม้วนของคุณ ${fmt(g)} gold`),'l-rare');
    if(typeof save==='function')save();if(typeof refreshPanel==='function')refreshPanel();}}catch(e){}},1000);
// (v2.3.206, user request) and the ones in storage too: taken out and paid for the same way (saved with the storage)
setInterval(()=>{try{if(!P||P.dead||!Array.isArray(P.storage)||typeof storageApply!=='function'||CS.busy||CS.oldSt)return;
  const old=P.storage.filter(e=>e&&ITEMS[e.id]&&ITEMS[e.id].rcLearn);if(!old.length)return;
  let g=0,n=0;for(const e of old){const k=e.n||1;g+=(typeof sellValue==='function'?sellValue(e.id):Math.floor(ITEMS[e.id].price/2))*k;n+=k;}
  const next=P.storage.filter(e=>!old.includes(e)).map(x=>({...x}));
  storageApply(next,()=>{P.gold+=g;},()=>{P.gold-=g;});
  addLog(rcT(`Map Sets no longer need recipes: Brannoc bought the ${n} old recipe scroll${n>1?'s':''} in your storage for ${fmt(g)} gold.`,`ชุดประจำแผนที่ไม่ต้องใช้สูตรแล้ว บรานน็อครับซื้อม้วนสูตรเก่า ${n} ม้วนในคลังของคุณ ${fmt(g)} gold`),'l-rare');}catch(e){}},1500);

/* ---- the set on the item's card ---- */
{const _idRC=itemDesc;itemDesc=function(e){const d=_idRC.apply(this,arguments),it=e&&ITEMS[e.id],s=it&&it.rcSet&&RC_SETS.find(x=>x.id===it.rcSet);
  return s?`${d} · ${rcT('Set','ชุด')} (${rcWorn(s.id)}/3): 2 → ${rcTwoTxt(s)}; 3 → ★ ${rcT(s.pow[0],s.pow[1])}: ${rcT(s.pow[2],s.pow[3])}`:d;};}

/* ---- set bonuses ---- */
const rcHas=(id,n)=>rcWorn(id)>=n;
{const _pbRC=passiveB;passiveB=function(){const b=_pbRC.apply(this,arguments);try{for(const s of RC_SETS)if(rcHas(s.id,2))for(const k in s.two)b[k]=(b[k]||0)+s.two[k];}catch(e){}return b;};}
const RCS={stride:0,snare:0,casts:0,shield:0,shieldT:0,shieldCd:0};
{const _csRC=computeStats;computeStats=function(){const s=_csRC.apply(this,arguments);try{if(s&&RCS.stride>now&&rcHas('meadow',3))s.speed=Math.round(s.speed*1.25);}catch(e){}return s;};}
// Windrunner
{const _kmW=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp;const r=_kmW.apply(this,arguments);
  if(mine&&P&&!P.dead&&rcHas('meadow',3))try{RCS.stride=now+3;S=computeStats();healP(S.maxhp*.03);}catch(e){}return r;};}
// Whispering Snare
{const _hmW=hurtMob;hurtMob=function(m,dmg){const r=_hmW.apply(this,arguments);
  try{if(P&&!m.pvp&&!m.dead&&dmg>0&&rcHas('woods',3)&&now>=RCS.snare){RCS.snare=now+6;if(typeof ailMob==='function')ailMob(m,'stun',1.5);floatT(m.x,m.y-40,rcT('Snared!','ติดบ่วง!'),'#a8e070',13);}}catch(e){}return r;};}
// Crystal Echo
{const _cnRC=castNow;castNow=function(id,l,cost,fn){if(P&&SKILLS[id]&&rcHas('caverns',3)&&cost>0){RCS.casts++;if(RCS.casts>=5){RCS.casts=0;floatT(P.x,P.y-50,rcT('Echo!','สะท้อน!'),'#9fe8ff',13);return _cnRC.call(this,id,l,0,fn);}}return _cnRC.apply(this,arguments);};}
// Mirage Step and Rime Shield
{const _hpRC=hurtPlayer;hurtPlayer=function(dmg,src){if(!P||P.dead)return _hpRC.apply(this,arguments);const m=typeof SFX_ATK!=='undefined'?SFX_ATK:null;
  if(rcHas('dunes',3)&&Math.random()<.12){floatT(P.x,P.y-44,rcT('Mirage!','ภาพลวง!'),'#ffd88a',14);if(m&&!m.dead&&typeof ailMob==='function')ailMob(m,'stun',1);return;}
  if(RCS.shield>0&&now<RCS.shieldT){const k=typeof HP_K!=='undefined'?HP_K:1,soak=Math.min(RCS.shield,dmg*k);RCS.shield-=soak;dmg=Math.round((dmg*k-soak)/k);
    if(dmg<=0){floatT(P.x,P.y-44,rcT('Shield','โล่'),'#cfeeff',12);return;}}
  const r=_hpRC.call(this,dmg,src);
  try{if(!P.dead&&rcHas('frost',3)&&P.hp<S.maxhp*.5&&now>=RCS.shieldCd){RCS.shieldCd=now+20;RCS.shield=S.maxhp*.15;RCS.shieldT=now+8;
    fx.push({k:'ring',x:P.x,y:P.y,r:30,col:'#cfeeff',t0:now,dur:.6});floatT(P.x,P.y-50,rcT('Rime Shield!','โล่น้ำแข็ง!'),'#cfeeff',14);}}catch(e){}
  return r;};}

// (v2.3.138) the powers of the six new sets
Object.assign(RCS,{star:0,mire:0,glace:0,ember:0,burning:false,tide:0});
{const _csRC2=computeStats;computeStats=function(){const s=_csRC2.apply(this,arguments);
  try{if(s&&RCS.star>now&&rcHas('starfall',3)){s.atk=Math.round(s.atk*1.15);if(s.matk)s.matk=Math.round(s.matk*1.15);}}catch(e){}return s;};}
// Soul Harvest, Falling Star
{const _kmR2=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp;const r=_kmR2.apply(this,arguments);
  if(mine&&P&&!P.dead)try{
    if(rcHas('crypt',3)&&S&&S.maxsp){P.sp=Math.min(S.maxsp,P.sp+S.maxsp*.05);floatT(P.x,P.y-46,rcT('+SP','+SP'),'#b8a0e0',12);}
    if(rcHas('starfall',3)){const was=RCS.star>now;RCS.star=now+5;S=computeStats();if(!was)floatT(P.x,P.y-52,rcT('Falling Star!','ดาวตก!'),'#e8d8ff',14);}
  }catch(e){}return r;};}
// Mire Grip, Glacial Edge, Ember Burst
{const _hmR2=hurtMob;hurtMob=function(m,dmg,crit,kind){const r=_hmR2.apply(this,arguments);
  try{if(P&&m&&!m.pvp&&!m.arena&&dmg>0&&!RCS.burning&&!RCS.thorns){
    if(!m.dead&&rcHas('fen',3)&&now>=RCS.mire){RCS.mire=now+5;if(typeof ailMob==='function')ailMob(m,'freeze',1.5);floatT(m.x,m.y-40,rcT('Mired!','จมโคลน!'),'#8ff0c0',13);}
    if(!m.dead&&crit&&rcHas('glacier',3)&&now>=RCS.glace){RCS.glace=now+6;if(typeof ailMob==='function')ailMob(m,'freeze',1.2);floatT(m.x,m.y-40,rcT('Frozen!','แช่แข็ง!'),'#bfe4ff',13);}
    if(rcHas('caldera',3)&&now>=RCS.ember&&typeof mobs!=='undefined'){RCS.ember=now+8;const hit=Math.max(1,Math.round(dmg*.8));
      fx.push({k:'ring',x:m.x,y:m.y,r:70,col:'#ff8a4a',t0:now,dur:.45});floatT(m.x,m.y-46,rcT('Ember Burst!','ระเบิดถ่านไฟ!'),'#ff8a4a',14);
      RCS.burning=true;try{for(const o of mobs)if(o!==m&&!o.dead&&!o.pvp&&Math.hypot(o.x-m.x,o.y-m.y)<=70)hurtMob(o,hit,false,kind);}finally{RCS.burning=false;}}
  }}catch(e){RCS.burning=false;}return r;};}
// Tidal Mending: while a fight is on (a live target, or hit in the last 5s)
setInterval(()=>{try{if(!P||P.dead||!S||!rcHas('grotto',3)||P.hp>=S.maxhp)return;const fighting=(P.target&&!P.target.dead&&!P.target.pvp)||(P.hurtT&&now-P.hurtT<5);
  if(fighting){healP(S.maxhp*.02);floatT(P.x,P.y-40,rcT('Tide','คลื่น'),'#9fd8ff',11);}}catch(e){}},4000);

// (v2.3.139) the powers of the eight newest sets
Object.assign(RCS,{ward:0,thunder:0,thorns:false});
// Tailwind
{const _csRC3=computeStats;computeStats=function(){const s=_csRC3.apply(this,arguments);try{if(s&&rcHas('heights',3))s.speed=Math.round(s.speed*1.1);}catch(e){}return s;};}
// Ripe Bounty
{const _kmR3=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena;const r=_kmR3.apply(this,arguments);
  if(mine&&P&&!P.dead&&rcHas('orchard',3)&&Math.random()<.12)try{dropLoot(m,'red');floatT(m.x,m.y-34,rcT('Bounty!','ผลผลิต!'),'#ffd84a',12);}catch(e){}return r;};}
// Refraction, Nightbloom, Thunderclap
{const _hmR3=hurtMob;hurtMob=function(m,dmg,crit,kind){
  let extra=0;try{if(P&&m&&!m.pvp&&!m.arena&&dmg>0&&!RCS.burning&&!RCS.thorns&&rcHas('peaks',3)&&now>=RCS.thunder&&!m.dead){RCS.thunder=now+6;extra=Math.round(dmg*.6);
    fx.push({k:'ring',x:m.x,y:m.y,r:34,col:'#9fc8ff',t0:now,dur:.35});floatT(m.x,m.y-48,rcT('Thunderclap!','ฟ้าผ่า!'),'#9fc8ff',14);}}catch(e){}
  const r=_hmR3.call(this,m,dmg+extra,crit,kind);
  try{if(P&&!P.dead&&m&&!m.pvp&&!m.arena&&dmg>0&&!RCS.thorns){
    if(extra&&!m.dead&&typeof ailMob==='function')ailMob(m,'stun',.8);
    if(crit&&rcHas('steppe',3)&&S&&S.maxsp)P.sp=Math.min(S.maxsp,P.sp+S.maxsp*.02);
    if(rcHas('dusk',3)&&S)healP(Math.min((dmg+extra)*.03,S.maxhp*.05));
  }}catch(e){}return r;};}
// Ancient Ward, Bedrock, Venom Thorns
{const _hpRC3=hurtPlayer;hurtPlayer=function(dmg,src){if(!P||P.dead||!S)return _hpRC3.apply(this,arguments);
  if(rcHas('ruins',3)&&now>=RCS.ward){RCS.ward=now+15;floatT(P.x,P.y-46,rcT('Warded!','ผนึก!'),'#e8c87a',14);fx.push({k:'ring',x:P.x,y:P.y,r:28,col:'#e8c87a',t0:now,dur:.5});return;}
  if(rcHas('quarry',3)&&P.hp<S.maxhp*.3)dmg=Math.max(1,Math.round(dmg*.75));
  const m=typeof SFX_ATK!=='undefined'?SFX_ATK:null,r=_hpRC3.call(this,dmg,src);
  try{if(rcHas('jungle',3)&&m&&!m.dead&&!m.pvp&&m.d&&dmg>0){RCS.thorns=true;try{hurtMob(m,Math.max(1,Math.round(dmg*(typeof HP_K!=='undefined'?HP_K:1)*.3)),false,'thorns');}finally{RCS.thorns=false;}}}catch(e){RCS.thorns=false;}
  return r;};}

// (v2.3.140) the powers of the next eight sets
Object.assign(RCS,{root:0,rootT:0,stand:0,pot:false});
// Gold Rush
if(typeof sfxGold==='function'){const _sgRC=sfxGold;sfxGold=function(g){const r=_sgRC.apply(this,arguments);try{if(rcHas('downs',3))return Math.round(r*1.15);}catch(e){}return r;};}
// Hearty Meal: a tonic's healing grows by a quarter
{const _uiRC4=useItem;useItem=function(id){const it=ITEMS[id];if(!P||!it||it.type!=='use'||!rcHas('farms',3))return _uiRC4.apply(this,arguments);
  const h0=P.hp,s0=P.sp,r=_uiRC4.apply(this,arguments);
  try{if(S&&!P.dead){if(P.hp>h0)P.hp=Math.min(S.maxhp,P.hp+Math.round((P.hp-h0)*.25));if(P.sp>s0)P.sp=Math.min(S.maxsp,P.sp+Math.round((P.sp-s0)*.25));}}catch(e){}return r;};}
// Reedwater Rally: twice more of the usual recovery each second while under 40% HP
setInterval(()=>{try{if(!P||P.dead||!S||!running||!rcHas('marsh',3)||P.hp>=S.maxhp*.4)return;P.hp=Math.min(S.maxhp,P.hp+(S.regen||0)*2);}catch(e){}},1000);
// Wildroot (stacks), Sky Hunter, Sunset Strike
{const _csRC4=computeStats;computeStats=function(){const s=_csRC4.apply(this,arguments);try{if(s&&RCS.rootT>now&&RCS.root>0&&rcHas('thornmere',3))s.atk=Math.round(s.atk*(1+.05*RCS.root));}catch(e){}return s;};}
{const _kmR4=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena;const r=_kmR4.apply(this,arguments);
  if(mine&&P&&!P.dead&&rcHas('thornmere',3))try{RCS.root=RCS.rootT>now?Math.min(3,RCS.root+1):1;RCS.rootT=now+8;S=computeStats();floatT(P.x,P.y-50,rcT(`Wildroot ×${RCS.root}`,`รากป่า ×${RCS.root}`),'#a8784a',12);}catch(e){}return r;};}
{const _hmR4=hurtMob;hurtMob=function(m,dmg,crit,kind){
  try{if(P&&m&&!m.pvp&&!m.arena&&dmg>0&&!m.dead&&!RCS.burning&&!RCS.thorns&&m.maxhp>0){const f=m.hp/m.maxhp;
    if((f>.8&&rcHas('crags',3))||(f<.3&&rcHas('canyon',3)))dmg=Math.round(dmg*1.25);}}catch(e){}
  return _hmR4.call(this,m,dmg,crit,kind);};}
// Cinder Aura
setInterval(()=>{try{if(!P||P.dead||!S||!running||!rcHas('barrens',3)||typeof mobs==='undefined'||(Z&&Z.D&&Z.D.town))return;let hit=false;
  for(const o of mobs)if(!o.dead&&!o.pvp&&o.hp>0&&Math.hypot(o.x-P.x,o.y-P.y)<=60){RCS.burning=true;try{hurtMob(o,Math.max(1,Math.round(S.atk*.3)),false,'fire');}finally{RCS.burning=false;}hit=true;}
  if(hit)fx.push({k:'ring',x:P.x,y:P.y,r:60,col:'#ff8a4a',t0:now,dur:.4});}catch(e){RCS.burning=false;}},3000);
// Last Stand: not in player fights, where falling to 1 HP has its own rules
{const _dieRC=die;die=function(src){try{if(P&&S&&rcHas('moor',3)&&now>=RCS.stand&&!(typeof pvpActive==='function'&&pvpActive())){RCS.stand=now+90;P.dead=false;P.hp=Math.round(S.maxhp*.2);
  fx.push({k:'ring',x:P.x,y:P.y,r:46,col:'#a8e0c8',t0:now,dur:.8});floatT(P.x,P.y-56,rcT('Last Stand!','ยืนหยัด!'),'#a8e0c8',16);addLog(rcT('Last Stand! The barrow lantern keeps you on your feet.','ยืนหยัด! ตะเกียงสุสานทำให้คุณยังยืนอยู่ได้'),'l-good');return;}}catch(e){}
  return _dieRC.apply(this,arguments);};}

// (v2.3.141) the powers of the last eight sets
Object.assign(RCS,{inKill:false,mist:0,gull:false});
// Quick Learner (EXP from kills), Golden Harvest, Gull's Grace
{const _geRC=gainExp;gainExp=function(e,j){try{if(RCS.inKill&&rcHas('bramble',3)){e=Math.round((e||0)*1.1);if(j)j=Math.round(j*1.1);}}catch(err){}return _geRC.call(this,e,j,...[].slice.call(arguments,2));};}
{const _kmR5=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena;RCS.inKill=!!mine;let r;try{r=_kmR5.apply(this,arguments);}finally{RCS.inKill=false;}
  if(mine&&P&&!P.dead)try{
    if(rcHas('amber',3)&&Math.random()<.125&&m.d&&Array.isArray(m.d.drops)){const ds=m.d.drops.map(d=>d[0]).filter(id=>ITEMS[id]&&ITEMS[id].type==='etc');
      if(ds.length){dropLoot(m,ds[Math.floor(Math.random()*ds.length)]);floatT(m.x,m.y-34,rcT('Harvest!','เก็บเกี่ยว!'),'#f0a840',12);}}
    if(rcHas('isles',3)&&!RCS.gull){RCS.gull=true;floatT(P.x,P.y-50,rcT("Gull's Grace","สง่านางนวล"),'#7ad8d0',12);}
  }catch(e){}return r;};}
{const _cnRC5=castNow;castNow=function(id,l,cost,fn){if(P&&RCS.gull&&cost>0&&rcHas('isles',3)){RCS.gull=false;cost=Math.round(cost/2);}return _cnRC5.call(this,id,l,cost,fn);};}
// Mist Step
{const _hpRC5=hurtPlayer;hurtPlayer=function(dmg,src){const r=_hpRC5.apply(this,arguments);try{if(P&&!P.dead&&rcHas('mist',3)){const was=RCS.mist>now;RCS.mist=now+4;if(!was)S=computeStats();}}catch(e){}return r;};}
{const _csRC5=computeStats;computeStats=function(){const s=_csRC5.apply(this,arguments);try{if(s&&RCS.mist>now&&rcHas('mist',3))s.flee=(s.flee||0)+15;}catch(e){}return s;};}
setInterval(()=>{try{if(RCS.mist&&RCS.mist<=now&&P&&S){RCS.mist=0;S=computeStats();}}catch(e){}},500);
// Brookside Calm: out of a fight (no live target, not hit for 5s), one more helping of SP regen each second
setInterval(()=>{try{if(!P||P.dead||!S||!running||!rcHas('glen',3)||P.sp>=S.maxsp)return;if((P.target&&!P.target.dead)||(P.hurtT&&now-P.hurtT<5))return;P.sp=Math.min(S.maxsp,P.sp+(S.spregen||0));}catch(e){}},1000);
// Bruin Strength, Pearl Diver, Death's Door
{const _hmR5=hurtMob;hurtMob=function(m,dmg,crit,kind){
  try{if(P&&S&&m&&!m.pvp&&!m.arena&&dmg>0&&!m.dead&&!RCS.burning&&!RCS.thorns&&S.maxhp>0){const f=P.hp/S.maxhp;let k=1;
    if(rcHas('ridge',3)&&f>.7)k*=1.1;if(crit&&rcHas('coast',3))k*=1.2;if(rcHas('barrow',3))k*=1+.3*clamp((1-f)/.9,0,1);
    if(k!==1)dmg=Math.round(dmg*k);}}catch(e){}
  return _hmR5.call(this,m,dmg,crit,kind);};}

{const st=document.createElement('style');st.textContent='#panel .rcready{display:flex;align-items:center;gap:8px;font-size:12px;color:#e8dcc0;margin:2px 0 4px}#panel .rcbar{flex:0 0 80px;height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}#panel .rcbar i{display:block;height:100%}#panel .rcsort{flex-wrap:wrap;margin:4px 0 6px}#panel .rcabil{flex-wrap:wrap;gap:5px;margin:0 0 8px}#panel .rcabil .btn{font-size:12px;padding:4px 9px}#panel .rcgrp{margin:12px 0 2px;padding:5px 10px;border-radius:8px;background:rgba(255,226,122,.1);border-left:3px solid #ffe27a;font-weight:700;color:#ffe9a8}#panel .rcbuy{line-height:1.15;min-width:84px;background:linear-gradient(#5a4a1a,#3a2e10);color:#ffe9a8}#panel .rcneed{color:#ffd88a}.rcbonus{font-size:13px;margin:2px 0 6px;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.05)}.rclock .nm{opacity:.75}.rclock .ico{filter:grayscale(1) brightness(.7)}';document.head.appendChild(st);}

/* (v2.3.95) boss cards (v2.3.86) rewrote their sigils' text after the Thai pass ran: put those back in Thai too */
if(RCT()&&typeof thItemDesc==='function')for(const id in ITEMS){const it=ITEMS[id];if(typeof it.desc==='string'&&it.desc&&!/[\u0E00-\u0E7F]/.test(it.desc)){it.descEn=it.desc;it.desc=thItemDesc(id,it.desc);}}

/* ---- (v2.3.96, user request) easier to find ---- */
PANEL_ACTS.rcopen=()=>{CRAFT.tab='region';openPanel('craft');};
// 1) a Map Sets button in Brannoc's window, next to "Forge gear"
{const _rpRC=refreshPanel;refreshPanel=function(){const r=_rpRC.apply(this,arguments);
  try{const f=panel.querySelector('[data-act="openforge"]');if(f&&!panel.querySelector('[data-act="rcopen"]')){const b=document.createElement('button');b.className='btn small';b.dataset.act='rcopen';
    b.textContent=rcT('📜 Map Sets: gear from each map','📜 ชุดประจำแผนที่: อุปกรณ์จากแต่ละแผนที่');f.insertAdjacentElement('afterend',b);}}catch(e){}return r;};}
// 2) a one-time tip the first time you pick up a map material or a recipe scroll
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('rcTip');
{const _giRC=giveItem;giveItem=function(id){const r=_giRC.apply(this,arguments);
  try{if(P&&!P.rcTip&&/^rcp_/.test(id)){P.rcTip=1;const s=RC_SETS.find(x=>id==='rcmat_'+x.id||id.startsWith('rcp_rc_'+x.id+'_'));
    addLog(rcT(`★ New: ${ITEMS[id].name} is for a Map Set! Take it to Brannoc at the Smithy → "📜 Map Sets": he sells the recipes and forges the pieces (or type /craft to look). The Library has the full list too.`,
      `★ ใหม่: ${ITEMS[id].name} ใช้ทำชุดประจำแผนที่! นำไปให้บรานน็อคที่โรงตีเหล็ก → "📜 ชุดประจำแผนที่": เขาขายสูตรและตีชิ้นส่วนให้ (หรือพิมพ์ /craft เพื่อดู) ห้องสมุดก็มีรายการทั้งหมด`),'l-rare');
    floatT(P.x,P.y-60,rcT('Map Set recipe!','สูตรชุดประจำแผนที่!'),s?s.mat[2]:'#ffe27a',15);
    if(typeof save==='function')save();}}catch(e){}return r;};}
// 3) a Map Sets page in the Library, next to the Sigil Codex and Equipment
{const _lib=PANELS.library;PANELS.library=()=>{
  const say=`<div class="say">${rcT('"Each land hides its own craft: a dew, a bark, a crystal. Hunt there, bring what you find to Brannoc, and he can forge you a whole set." — Oren','"แต่ละดินแดนซ่อนงานฝีมือของตัวเอง: น้ำค้าง เปลือกไม้ ผลึก ล่าที่นั่น นำของที่ได้ไปให้บรานน็อค แล้วเขาจะตีให้ได้ทั้งชุด" — โอเรน')}</div>`;
  const tab=`<button class="btn small ${CODEX.tab==='rcsets'?'on':''}" role="tab" aria-selected="${CODEX.tab==='rcsets'}" data-act="cxtab" data-arg="rcsets">${rcT('Map Sets','ชุดประจำแผนที่')}</button>`;
  if(CODEX.tab!=='rcsets')return _lib().replace(/(data-act="cxtab" data-arg="gear">[^<]*<\/button>)/,'$1'+tab);
  CODEX.tab='beast';let h=_lib();CODEX.tab='rcsets';
  h=h.replace(/<div class="say">[\s\S]*?<\/div>/,say).replace(/(<div class="tabs cxtabs"[\s\S]*?data-arg="gear">[^<]*<\/button>)[\s\S]*$/,'$1'+tab+'</div>').replace(/aria-selected="true"([^>]*data-arg="beast")/,'aria-selected="false"$1').replace(/class="btn small on"([^>]*data-arg="beast")/,'class="btn small"$1');
  return h+`<div class="sub">${rcT('Every map set: what each piece needs and the set powers. No recipe needed: Brannoc forges the pieces at the Smithy.','ชุดประจำแผนที่ทั้งหมด: แต่ละชิ้นใช้อะไร และพลังของชุด ไม่ต้องใช้สูตร บรานน็อคตีให้ที่โรงตีเหล็ก')}</div>`+
    rcLibList()+`<div class="tbtns" style="margin:8px 0"><button class="btn small" data-act="rcopen">${rcT('Open Forge → Map Sets','เปิด ตีเหล็ก → ชุดประจำแผนที่')}</button></div>`;};}
// (v2.3.187, user request) the Library's Map Sets page sorts by level or by ability too, like Forge → Map Sets
// (the ability chips are shared with the forge page)
RCUI.lib='lv';try{if(localStorage.getItem('embervale.rclibsort')==='abil')RCUI.lib='abil';}catch(e){}
PANEL_ACTS.rclibsort=k=>{RCUI.lib=k==='abil'?'abil':'lv';try{localStorage.setItem('embervale.rclibsort',RCUI.lib);}catch(e){}sfx('click');refreshPanel();};
function rcLibList(){const sorts=[['lv',rcT('By level','ตามเลเวล')],['abil',rcT('By ability','ตามความสามารถ')]];
  let h=`<div class="tabs rcsort" role="group" aria-label="${rcT('Order','เรียง')}">`+sorts.map(([k,l])=>`<button class="btn small ${RCUI.lib===k?'on':''}" aria-pressed="${RCUI.lib===k}" data-act="rclibsort" data-arg="${k}">${l}</button>`).join('')+`</div>`;
  const list=RC_SETS.slice().sort((a,b)=>a.lv-b.lv);
  if(RCUI.lib!=='abil')return h+list.map(s=>rcSetHtml(s,true)).join('');
  const cnt=k=>RC_SETS.filter(s=>rcAbil(s)===k).length;
  h+=`<div class="tabs rcabil" role="group" aria-label="${rcT('Ability','ความสามารถ')}">`+[['all',rcT('All','ทั้งหมด')]].concat(RC_ABIL_CATS.map(c=>[c[0],rcT(c[2],c[3])])).map(([k,l])=>
    `<button class="btn small ${RCUI.abil===k?'on':''}" aria-pressed="${RCUI.abil===k}" data-act="rcabil" data-arg="${k}">${l}${k==='all'?'':` <span class="muted">${cnt(k)}</span>`}</button>`).join('')+`</div>`;
  for(const c of RC_ABIL_CATS){if(RCUI.abil!=='all'&&RCUI.abil!==c[0])continue;const g=list.filter(s=>rcAbil(s)===c[0]);if(!g.length)continue;
    h+=`<div class="rcgrp">${c[1]} ${rcT(c[2],c[3])} <span class="muted">· ${rcT(c[4],c[5])}</span></div>`+g.map(s=>rcSetHtml(s,true)).join('');}
  return h;}
{const _cxt=PANEL_ACTS.cxtab;PANEL_ACTS.cxtab=v=>{if(v==='rcsets'){CODEX.tab='rcsets';saveCodex();sfx('click');refreshPanel();panel.scrollTop=0;return;}return _cxt(v);};}

/* ---- (v2.3.97, user request) every map-set piece, material and scroll gets its own picture ---- */
{const OLr='#241810';
const glow=(g,col,r=15)=>{const gr=g.createRadialGradient(16,16,2,16,16,r);gr.addColorStop(0,col+'88');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,32,32);};
const F=(g,f,st=true)=>{g.fillStyle=f;g.fill();if(st){g.strokeStyle=OLr;g.lineWidth=1.4;g.stroke();}};
const shine=(g,x,y,r=1.6)=>{g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(x,y,r,0,7);g.fill();};
const spark=(g,x,y,s,col='#fff')=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.3,y-s*.3);g.lineTo(x+s,y);g.lineTo(x+s*.3,y+s*.3);g.lineTo(x,y+s);g.lineTo(x-s*.3,y+s*.3);g.lineTo(x-s,y);g.lineTo(x-s*.3,y-s*.3);g.closePath();g.fill();};
const leaf=(g,x,y,a,l,col)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.5,-l*.35,l,0);g.quadraticCurveTo(l*.5,l*.35,0,0);F(g,col);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=.8;g.beginPath();g.moveTo(1,0);g.lineTo(l*.85,0);g.stroke();g.restore();};
const gem=(g,x,y,r,col)=>{g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.85,y);g.lineTo(x,y+r);g.lineTo(x-r*.85,y);g.closePath();F(g,col);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.4,y-r*.1);g.lineTo(x-r*.4,y-r*.1);g.fill();};
const boot=(g,col,sole,cuff)=>{g.beginPath();g.moveTo(10,5);g.lineTo(19,5);g.lineTo(19,18);g.quadraticCurveTo(27,19,28,24);g.lineTo(28,27);g.lineTo(8,27);g.lineTo(8,18);g.quadraticCurveTo(9,10,10,5);g.closePath();F(g,col);
  g.beginPath();g.roundRect(7.5,25,21,3.5,1.5);F(g,sole);g.beginPath();g.roundRect(9,4,11,4,1.5);F(g,cuff);g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.roundRect(11,9,2,9,1);g.fill();};
const chain=(g,col='#d8c27a')=>{g.strokeStyle=col;g.lineWidth=1.3;g.beginPath();g.moveTo(7,3);g.quadraticCurveTo(16,15,25,3);g.stroke();};
const ART={
  // ---------- Greenmoss: fresh green, leaves and wind ----------
  rc_meadow_h:g=>{glow(g,'#8fe07a');g.beginPath();g.ellipse(16,19,11,5,0,0,7);g.strokeStyle=OLr;g.lineWidth=3.6;g.stroke();g.strokeStyle='#c9a24a';g.lineWidth=2;g.stroke();
    for(const [x,a] of [[7,-2.3],[11,-1.9],[16,-1.57],[21,-1.25],[25,-.85]])leaf(g,x,16,a,9,x===16?'#a6f07a':'#6cc456');gem(g,16,21,3,'#7fffd0');spark(g,26,7,2.4,'#eaffd8');},
  rc_meadow_s:g=>{glow(g,'#8fe07a');boot(g,'#7cc860','#4e7a34','#e8d8a0');for(const [y,l] of [[10,9],[14,11],[18,8]]){g.beginPath();g.moveTo(8,y);g.quadraticCurveTo(2,y-3,8-l*.6,y-5);g.quadraticCurveTo(4,y+1,8,y+2);F(g,'#f4fff0');}
    g.strokeStyle='rgba(220,255,220,.8)';g.lineWidth=1.1;for(const y of [12,20])g.beginPath(),g.moveTo(30,y),g.lineTo(24,y),g.stroke();},
  rc_meadow_a:g=>{glow(g,'#8fe07a');chain(g);for(let k=0;k<4;k++){const a=k*Math.PI/2+.785;g.beginPath();g.arc(16+Math.cos(a)*5,19+Math.sin(a)*5,5,0,7);F(g,k%2?'#5cbf4a':'#74d85c');}
    g.beginPath();g.moveTo(16,19);g.quadraticCurveTo(18,26,21,29);g.strokeStyle='#3e7a2c';g.lineWidth=1.8;g.stroke();g.beginPath();g.arc(16,19,2,0,7);F(g,'#ffe27a');spark(g,25,10,2.2,'#ffffe0');},
  // ---------- Whisperwood: owl feathers, moss, old bark ----------
  rc_woods_h:g=>{glow(g,'#c8a26a');g.beginPath();g.moveTo(16,4);g.quadraticCurveTo(28,6,27,22);g.lineTo(23,27);g.lineTo(9,27);g.lineTo(5,22);g.quadraticCurveTo(4,6,16,4);F(g,'#7a5a38');
    g.beginPath();g.ellipse(16,19,7,6.5,0,0,7);F(g,'#2a1e14');for(const x of [12.5,19.5]){g.beginPath();g.arc(x,18,2.2,0,7);F(g,'#ffd84a',false);g.fillStyle='#1a1008';g.beginPath();g.arc(x,18,1,0,7);g.fill();}
    for(const [x,a] of [[8,-.6],[24,.6]]){g.save();g.translate(x,7);g.rotate(a);g.beginPath();g.ellipse(0,-3,2.4,6,0,0,7);F(g,'#e8dcc0');g.restore();}},
  rc_woods_s:g=>{glow(g,'#9ad070');boot(g,'#6a5236','#3a2a1a','#7cb850');for(const [x,y,r] of [[11,6,3],[16,5.5,3.4],[20,7,2.6],[25,22,2.6],[22,24,2]]){g.beginPath();g.arc(x,y,r,0,7);F(g,'#8ad060',false);}
    g.fillStyle='#b8f08a';for(const [x,y] of [[13,5],[17,4.5],[25,21]])g.beginPath(),g.arc(x,y,.9,0,7),g.fill();},
  rc_woods_a:g=>{glow(g,'#b0e070');chain(g,'#a8865a');g.beginPath();g.ellipse(16,20,6.5,8.5,0,0,7);F(g,'#8a6440');g.beginPath();g.ellipse(16,20,3.6,5,0,0,7);F(g,'#2a1c10');
    g.beginPath();g.moveTo(16,22);g.quadraticCurveTo(13,17,16,14);g.quadraticCurveTo(19,17,16,22);F(g,'#a6f07a',false);shine(g,13,15,1.2);spark(g,25,12,2.2,'#e8ffc8');},
  // ---------- Mirage: sun-bleached cloth, gold, shimmering glass ----------
  rc_dunes_h:g=>{glow(g,'#ffd88a');g.beginPath();g.ellipse(16,17,12,9,0,Math.PI,0);g.lineTo(28,20);g.quadraticCurveTo(16,25,4,20);g.closePath();F(g,'#f4ead0');
    g.strokeStyle='rgba(180,150,100,.6)';g.lineWidth=1;for(const y of [12,15,18]){g.beginPath();g.moveTo(5,y+2);g.quadraticCurveTo(16,y-3,27,y+2);g.stroke();}
    gem(g,16,14,4.2,'#ff6a5a');g.beginPath();g.moveTo(24,20);g.quadraticCurveTo(30,25,26,30);g.lineTo(23,28);g.quadraticCurveTo(25,25,22,21);F(g,'#e8dcc0');},
  rc_dunes_s:g=>{glow(g,'#ffd88a');
    g.beginPath();g.moveTo(5,24);g.quadraticCurveTo(5,20,10,20);g.lineTo(25,21);g.quadraticCurveTo(30,22,29,25);g.quadraticCurveTo(28,28,24,28);g.lineTo(9,28);g.quadraticCurveTo(5,28,5,24);g.closePath();F(g,'#a87a3e');
    g.beginPath();g.moveTo(6,22.5);g.lineTo(28,23.5);g.strokeStyle='#e8c88a';g.lineWidth=1.2;g.stroke();
    const strap=(path)=>{g.strokeStyle=OLr;g.lineWidth=4;g.beginPath();path();g.stroke();g.strokeStyle='#e8b85a';g.lineWidth=2.4;g.beginPath();path();g.stroke();};
    strap(()=>{g.moveTo(9,21);g.quadraticCurveTo(10,10,16,7);});strap(()=>{g.moveTo(22,21);g.quadraticCurveTo(21,13,16,7);});strap(()=>{g.moveTo(11,15);g.quadraticCurveTo(16,19,21,15);});
    strap(()=>{g.moveTo(8,13);g.quadraticCurveTo(14,11,20,12);});
    gem(g,16,8,3.2,'#ff6a5a');g.beginPath();g.arc(16,16.6,1.8,0,7);F(g,'#ffd84a');spark(g,26,10,2.4,'#fff4c8');
    g.fillStyle='rgba(255,230,160,.5)';for(const x of [4,12,22])g.fillRect(x,29.5,6,1.3);},
  rc_dunes_a:g=>{glow(g,'#ffd88a');chain(g,'#e8c25a');g.beginPath();g.ellipse(16,20,6,7.5,0,0,7);F(g,'#2e8a8a');g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;g.beginPath();g.moveTo(16,13);g.lineTo(16,27);g.stroke();
    for(const s of [-1,1]){g.beginPath();g.moveTo(16+s*5,17);g.quadraticCurveTo(16+s*13,12,16+s*12,22);g.quadraticCurveTo(16+s*9,20,16+s*5,22);F(g,'#ffd84a');}g.beginPath();g.arc(16,12.5,2.6,0,7);F(g,'#2e8a8a');shine(g,14,17,1.4);},
  // ---------- Glowdeep: dark stone, glowing crystal and mushrooms ----------
  rc_caverns_h:g=>{glow(g,'#9fe8ff');g.beginPath();g.moveTo(5,20);g.quadraticCurveTo(5,6,16,5);g.quadraticCurveTo(27,6,27,20);g.closePath();F(g,'#3a4a6a');
    for(const [x,y,r] of [[11,11,2.4],[19,9,2],[22,15,2.2],[14,16,1.6]]){g.beginPath();g.arc(x,y,r,0,7);F(g,'#9fe8ff',false);}
    g.beginPath();g.roundRect(4,19,24,5,2);F(g,'#5a6a8a');g.beginPath();g.roundRect(10,23,12,6,2);F(g,'#2a3448');g.fillStyle='#9fe8ff';g.fillRect(12,25,8,1.6);spark(g,26,6,2.4,'#dff8ff');},
  rc_caverns_s:g=>{glow(g,'#9fe8ff');boot(g,'#44567a','#232c40','#7aa0c8');for(const [x,y,h] of [[22,20,7],[25,21,5],[13,14,6]]){g.beginPath();g.moveTo(x-2,y+2);g.lineTo(x,y-h);g.lineTo(x+2,y+2);g.closePath();F(g,'#a8f0ff');}
    spark(g,6,8,2.4,'#dff8ff');},
  rc_caverns_a:g=>{glow(g,'#c8a0ff');g.beginPath();g.ellipse(16,21,9,7,0,0,7);g.strokeStyle=OLr;g.lineWidth=4.4;g.stroke();g.strokeStyle='#8a8a9a';g.lineWidth=2.8;g.stroke();
    g.beginPath();g.arc(16,12,7,0,7);F(g,'#5a4a3a');g.beginPath();g.arc(16,12,5,0,7);F(g,'#2a1a3a',false);
    for(let k=0;k<6;k++){const a=k*1.047;g.beginPath();g.moveTo(16,12);g.lineTo(16+Math.cos(a)*4.6,12+Math.sin(a)*4.6);g.lineTo(16+Math.cos(a+.5)*4.6,12+Math.sin(a+.5)*4.6);g.closePath();g.fillStyle=k%2?'#c8a0ff':'#9fe8ff';g.fill();}shine(g,14,10,1.2);},
  // ---------- Rimeguard: steel, ice, frost spikes ----------
  rc_frost_h:g=>{glow(g,'#cfeeff');g.beginPath();g.moveTo(6,24);g.quadraticCurveTo(5,8,16,6);g.quadraticCurveTo(27,8,26,24);g.closePath();F(g,'#a8b8cc');
    for(const s of [-1,1]){g.beginPath();g.moveTo(16+s*8,10);g.lineTo(16+s*14,2);g.lineTo(16+s*10,13);g.closePath();F(g,'#dff6ff');}
    g.beginPath();g.moveTo(16,4);g.lineTo(18,9);g.lineTo(14,9);g.closePath();F(g,'#dff6ff');g.fillStyle='#1a2030';g.fillRect(9,15,14,3);g.fillRect(14.5,15,3,8);gem(g,16,11,2.4,'#7fd8ff');},
  rc_frost_s:g=>{glow(g,'#cfeeff');boot(g,'#8aa0b8','#4a5a70','#f4f8ff');for(const x of [10,15,20,25]){g.beginPath();g.moveTo(x-1.6,28.5);g.lineTo(x,31.5);g.lineTo(x+1.6,28.5);F(g,'#dff6ff');}
    for(const [x,y] of [[12,4],[16,3.5],[19,4.5]]){g.beginPath();g.arc(x,y,2.2,0,7);F(g,'#ffffff',false);}spark(g,25,12,2.6,'#ffffff');},
  rc_frost_a:g=>{glow(g,'#cfeeff');chain(g,'#c8d8e8');g.save();g.translate(16,19);g.strokeStyle=OLr;g.lineWidth=3.6;g.lineCap='round';
    const arms=()=>{for(let k=0;k<6;k++){g.save();g.rotate(k*1.047);g.beginPath();g.moveTo(0,0);g.lineTo(0,-9);g.moveTo(0,-5.5);g.lineTo(-2.6,-8);g.moveTo(0,-5.5);g.lineTo(2.6,-8);g.stroke();g.restore();}};
    arms();g.strokeStyle='#dff6ff';g.lineWidth=1.8;arms();g.beginPath();g.arc(0,0,2.6,0,7);F(g,'#7fd8ff');g.restore();},
};
// materials
ART.rcmat_meadow=g=>{glow(g,'#8fe07a');leaf(g,5,26,-.6,22,'#62b84a');g.beginPath();g.moveTo(19,8);g.quadraticCurveTo(25,16,22,20);g.quadraticCurveTo(19,24,16,20);g.quadraticCurveTo(13,16,19,8);F(g,'rgba(170,240,255,.85)');shine(g,18,16,1.4);};
ART.rcmat_woods=g=>{glow(g,'#c8a26a');g.beginPath();g.moveTo(8,5);g.lineTo(24,7);g.lineTo(26,27);g.lineTo(6,25);g.closePath();F(g,'#8a6440');g.strokeStyle='#5a3e24';g.lineWidth=1.2;
  for(const x of [11,16,21]){g.beginPath();g.moveTo(x,7);g.quadraticCurveTo(x+2,16,x,25);g.stroke();}g.beginPath();g.arc(14,15,2.6,0,7);F(g,'#5a3e24',false);for(const [x,y] of [[22,10],[10,21]])spark(g,x,y,2,'#e8ffd0');};
ART.rcmat_dunes=g=>{glow(g,'#ffd88a');g.beginPath();g.moveTo(16,3);g.lineTo(25,12);g.lineTo(21,28);g.lineTo(9,26);g.lineTo(7,11);g.closePath();F(g,'rgba(255,220,150,.7)');
  const gr=g.createLinearGradient(7,3,25,28);gr.addColorStop(0,'rgba(255,120,200,.45)');gr.addColorStop(.5,'rgba(120,230,255,.45)');gr.addColorStop(1,'rgba(255,240,120,.45)');g.fillStyle=gr;g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.moveTo(16,5);g.lineTo(20,12);g.lineTo(12,12);g.fill();spark(g,25,24,2.2,'#fff');};
ART.rcmat_caverns=g=>{glow(g,'#9fe8ff',16);g.beginPath();g.ellipse(16,27,11,3,0,0,7);F(g,'#3a3a4a');for(const [x,h,w,c] of [[10,14,3.4,'#7fd0f0'],[16,22,4.4,'#9fe8ff'],[22,15,3.6,'#c8a0ff']]){g.beginPath();g.moveTo(x-w,27);g.lineTo(x-w,27-h*.75);g.lineTo(x,27-h);g.lineTo(x+w,27-h*.75);g.lineTo(x+w,27);g.closePath();F(g,c);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x-w+1,27-h*.7,1.4,h*.6);}};
ART.rcmat_frost=g=>{glow(g,'#cfeeff',16);for(const [x,y,r,a] of [[16,15,10,0],[9,22,6,-.5],[23,22,6,.5]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-r);g.lineTo(r*.45,0);g.lineTo(0,r*.7);g.lineTo(-r*.45,0);g.closePath();F(g,'#dff6ff');g.fillStyle='rgba(120,200,255,.55)';g.beginPath();g.moveTo(0,-r);g.lineTo(r*.45,0);g.lineTo(0,r*.7);g.closePath();g.fill();g.restore();}spark(g,26,7,2.4,'#fff');};
// (v2.3.138) the six new sets
{const helm=(g,col,trim)=>{g.beginPath();g.moveTo(6,25);g.quadraticCurveTo(5,7,16,5);g.quadraticCurveTo(27,7,26,25);g.closePath();F(g,col);g.beginPath();g.roundRect(5,22,22,4,1.6);F(g,trim);};
 const amul=(g,col,chainCol)=>{chain(g,chainCol);g.beginPath();g.arc(16,20,7.5,0,7);F(g,col);};
 Object.assign(ART,{
  // Cinder Crypt: violet ash, bone, grave-lamps
  rc_crypt_h:g=>{glow(g,'#b8a0e0');g.beginPath();g.moveTo(16,3);g.quadraticCurveTo(29,9,27,28);g.lineTo(5,28);g.quadraticCurveTo(3,9,16,3);F(g,'#4a3a62');
    g.beginPath();g.ellipse(16,19,7,7.5,0,0,7);F(g,'#120c1a');for(const x of [13,19]){g.beginPath();g.arc(x,18,1.6,0,7);F(g,'#c8a8ff',false);}
    g.beginPath();g.moveTo(16,3);g.lineTo(18,8);g.lineTo(14,8);g.closePath();F(g,'#e8dcc8');spark(g,25,7,2.2,'#e8d8ff');},
  rc_crypt_s:g=>{glow(g,'#b8a0e0');boot(g,'#5a4a6e','#2a2034','#cfc4b4');g.fillStyle='rgba(200,190,220,.55)';for(const [x,y,r] of [[6,27,2.2],[10,29,1.6],[29,27,1.8],[25,30,1.4]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rc_crypt_a:g=>{glow(g,'#b8a0e0');chain(g,'#cfc4b4');g.beginPath();g.roundRect(11,12,10,14,2);F(g,'#e8dcc8');g.beginPath();g.roundRect(13,14.5,6,9,1.5);F(g,'#3a2a52');
    g.beginPath();g.moveTo(16,16);g.quadraticCurveTo(19,19,16,22.5);g.quadraticCurveTo(13,19,16,16);F(g,'#c8a8ff',false);g.beginPath();g.roundRect(12,10,8,3,1);F(g,'#9a8c7a');},
  // Mirelight Fen: green wisps, reeds, bog-witch cloth
  rc_fen_h:g=>{glow(g,'#8ff0c0');g.beginPath();g.moveTo(3,24);g.quadraticCurveTo(16,19,29,24);g.quadraticCurveTo(16,29,3,24);F(g,'#3e5a3a');
    g.beginPath();g.moveTo(9,23);g.quadraticCurveTo(14,10,22,3);g.quadraticCurveTo(21,13,24,23);g.closePath();F(g,'#4e7048');g.beginPath();g.roundRect(9,20,15,3,1);F(g,'#a8865a');
    g.beginPath();g.arc(22,4,2.4,0,7);F(g,'#b8ffd8',false);spark(g,8,9,2.4,'#c8ffe0');},
  rc_fen_s:g=>{glow(g,'#8ff0c0');boot(g,'#5a7a48','#2e3e26','#c8b070');g.strokeStyle='#a8c870';g.lineWidth=1.4;for(const x of [4,7]){g.beginPath();g.moveTo(x,28);g.quadraticCurveTo(x-1,18,x+1,9);g.stroke();}
    g.beginPath();g.arc(26,9,2.2,0,7);F(g,'#b8ffd8',false);},
  rc_fen_a:g=>{glow(g,'#8ff0c0',16);chain(g,'#8a7a5a');g.beginPath();g.roundRect(10,11,12,16,3);F(g,'#5a4a30');g.beginPath();g.roundRect(12,13,8,12,2);F(g,'rgba(150,255,200,.55)');
    g.beginPath();g.arc(16,19,3.2,0,7);F(g,'#e8fff0',false);shine(g,14.5,17.5,1);g.beginPath();g.roundRect(11,9,10,3,1);F(g,'#3a3020');},
  // Sunken Grotto: pearl, shell, deep sea blue
  rc_grotto_h:g=>{glow(g,'#9fd8ff');helm(g,'#3a6a92','#e8dcc8');for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(16+k*4.2,8+Math.abs(k)*2.4);g.lineTo(16+k*5.2,2+Math.abs(k)*3.2);g.lineTo(16+k*3.2,9+Math.abs(k)*2.4);F(g,'#f0e8dc');}
    g.beginPath();g.arc(16,15,3.6,0,7);F(g,'#f4f8ff');shine(g,14.8,13.8,1.2);},
  rc_grotto_s:g=>{glow(g,'#9fd8ff');boot(g,'#4a7aa0','#223a52','#e8dcc8');g.strokeStyle='rgba(200,240,255,.85)';g.lineWidth=1.3;for(const y of [12,17]){g.beginPath();g.moveTo(10,y);g.quadraticCurveTo(12.5,y-2,15,y);g.quadraticCurveTo(17.5,y+2,19,y);g.stroke();}},
  rc_grotto_a:g=>{glow(g,'#9fd8ff',16);chain(g,'#d8c27a');g.beginPath();g.moveTo(8,22);g.quadraticCurveTo(16,6,24,22);g.quadraticCurveTo(16,27,8,22);F(g,'#e8b8c8');
    g.strokeStyle='rgba(120,60,80,.35)';g.lineWidth=.9;for(const x of [11,14,18,21]){g.beginPath();g.moveTo(16,12);g.lineTo(x,23);g.stroke();}g.beginPath();g.arc(16,20,4,0,7);F(g,'#f4f8ff');shine(g,14.6,18.6,1.3);},
  // Skyreach Glacier: blue-white crystal, sky
  rc_glacier_h:g=>{glow(g,'#bfe4ff');helm(g,'#7a9ac0','#dff2ff');g.fillStyle='#16203a';g.beginPath();g.roundRect(8,13,16,4.4,2);g.fill();g.fillStyle='rgba(160,220,255,.9)';g.beginPath();g.roundRect(9,14,14,2.4,1.2);g.fill();
    gem(g,16,8,3.6,'#dff6ff');spark(g,26,5,2.4,'#ffffff');},
  rc_glacier_s:g=>{glow(g,'#bfe4ff');boot(g,'#6a8ab0','#33465e','#e8f6ff');for(const [x,y] of [[13,12],[16,17]])gem(g,x,y,2.6,'#dff6ff');for(const x of [11,18,25]){g.beginPath();g.moveTo(x-1.4,28.5);g.lineTo(x,31.5);g.lineTo(x+1.4,28.5);F(g,'#ffffff');}},
  rc_glacier_a:g=>{glow(g,'#bfe4ff',16);chain(g,'#c8d8e8');g.beginPath();g.moveTo(16,8);g.lineTo(23,17);g.lineTo(19,29);g.lineTo(13,29);g.lineTo(9,17);g.closePath();F(g,'#cfeaff');
    g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.moveTo(16,8);g.lineTo(19,17);g.lineTo(13,17);g.closePath();g.fill();spark(g,24,11,2.2,'#ffffff');},
  // Cinderpeak Caldera: black iron and magma
  rc_caldera_h:g=>{glow(g,'#ff8a4a',16);helm(g,'#3a2a26','#ff8a4a');for(const s of [-1,1]){g.beginPath();g.moveTo(16+s*7,9);g.quadraticCurveTo(16+s*15,6,16+s*13,0);g.quadraticCurveTo(16+s*11,7,16+s*5,11);F(g,'#5a3e30');}
    g.strokeStyle='#ffb04a';g.lineWidth=1.4;g.beginPath();g.moveTo(11,12);g.lineTo(14,17);g.lineTo(12,21);g.moveTo(21,12);g.lineTo(18,18);g.stroke();},
  rc_caldera_s:g=>{glow(g,'#ff8a4a',16);boot(g,'#3e2e2a','#1a1210','#ff8a4a');g.strokeStyle='#ffb04a';g.lineWidth=1.3;g.beginPath();g.moveTo(12,9);g.lineTo(15,15);g.lineTo(13,20);g.lineTo(17,24);g.stroke();
    for(const [x,y] of [[25,10],[28,15]]){g.beginPath();g.moveTo(x,y-3);g.quadraticCurveTo(x+2.6,y,x,y+2.4);g.quadraticCurveTo(x-2.6,y,x,y-3);F(g,'#ffb04a',false);}},
  rc_caldera_a:g=>{glow(g,'#ff8a4a',16);amul(g,'#3a2a26','#a8885a');g.beginPath();g.moveTo(16,13);g.quadraticCurveTo(22,19,19,24);g.quadraticCurveTo(16,27,13,24);g.quadraticCurveTo(10,19,16,13);F(g,'#ff6a2a',false);
    g.beginPath();g.moveTo(16,17);g.quadraticCurveTo(19,21,16,24);g.quadraticCurveTo(13,21,16,17);F(g,'#ffe08a',false);},
  // Starfall Expanse: night sky, gold, starlight
  rc_starfall_h:g=>{glow(g,'#e8d8ff',16);g.beginPath();g.ellipse(16,20,11,4.6,0,0,7);g.strokeStyle=OLr;g.lineWidth=3.6;g.stroke();g.strokeStyle='#e8c860';g.lineWidth=2;g.stroke();
    for(const [x,y,s] of [[16,9,5],[9,14,3],[23,14,3]])spark(g,x,y,s,'#fff4c0');gem(g,16,20,2.6,'#b8a0ff');},
  rc_starfall_s:g=>{glow(g,'#e8d8ff',16);boot(g,'#3a3a6e','#1e1e3a','#e8c860');for(const [x,y,s] of [[13,12,2.4],[16,18,1.8]])spark(g,x,y,s,'#fff4c0');
    g.strokeStyle='rgba(232,216,255,.85)';g.lineWidth=1.3;for(const y of [10,15,20]){g.beginPath();g.moveTo(31,y-3);g.lineTo(24,y);g.stroke();}},
  rc_starfall_a:g=>{glow(g,'#e8d8ff',16);chain(g,'#e8c860');g.beginPath();g.arc(16,20,7.5,0,7);F(g,'#24245a');spark(g,16,20,6,'#fff4c0');
    g.strokeStyle='rgba(255,244,192,.8)';g.lineWidth=1.4;g.beginPath();g.moveTo(25,10);g.lineTo(20,15);g.stroke();},
  // the materials
  rcmat_crypt:g=>{glow(g,'#b8a0e0');g.beginPath();g.moveTo(9,14);g.lineTo(23,14);g.lineTo(21,27);g.lineTo(11,27);g.closePath();F(g,'#6a5a82');g.beginPath();g.roundRect(8,11,16,4,1.5);F(g,'#8a7aa2');
    g.fillStyle='rgba(220,210,240,.75)';for(const [x,y,r] of [[13,8,2.4],[17,6,2],[20,9,1.6]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rcmat_fen:g=>{glow(g,'#8ff0c0',16);g.beginPath();g.moveTo(16,4);g.quadraticCurveTo(25,14,22,21);g.quadraticCurveTo(19,27,16,27);g.quadraticCurveTo(13,27,10,21);g.quadraticCurveTo(7,14,16,4);F(g,'rgba(140,255,190,.75)',false);
    g.beginPath();g.arc(16,19,4,0,7);F(g,'#eafff2',false);spark(g,24,8,2,'#eafff2');},
  rcmat_grotto:g=>{glow(g,'#9fd8ff',16);g.beginPath();g.ellipse(16,24,11,4,0,0,7);F(g,'#c89aa8');g.beginPath();g.arc(16,17,7,0,7);F(g,'#f4f8ff');g.fillStyle='rgba(160,200,255,.45)';g.beginPath();g.arc(18,19,4.6,0,7);g.fill();shine(g,13.5,14,1.8);},
  rcmat_glacier:g=>{glow(g,'#bfe4ff',16);for(const [x,y,r,a] of [[14,16,10,-.3],[22,20,6,.4]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-r);g.lineTo(r*.5,-r*.2);g.lineTo(r*.3,r*.8);g.lineTo(-r*.3,r*.8);g.lineTo(-r*.5,-r*.2);g.closePath();F(g,'#dff2ff');g.restore();}spark(g,25,7,2.4,'#ffffff');},
  rcmat_caldera:g=>{glow(g,'#ff8a4a',16);g.beginPath();g.moveTo(8,12);g.lineTo(16,6);g.lineTo(25,11);g.lineTo(26,22);g.lineTo(16,28);g.lineTo(7,22);g.closePath();F(g,'#2e2220');
    g.strokeStyle='#ff8a4a';g.lineWidth=1.6;g.beginPath();g.moveTo(10,14);g.lineTo(15,18);g.lineTo(14,24);g.moveTo(15,18);g.lineTo(22,15);g.moveTo(19,21);g.lineTo(23,24);g.stroke();g.beginPath();g.arc(15,18,2.4,0,7);F(g,'#ffe08a',false);},
  rcmat_starfall:g=>{glow(g,'#e8d8ff',16);for(const [x,y,s] of [[15,15,7],[24,22,3.4],[8,24,2.6],[24,7,2.2]])spark(g,x,y,s,x===15?'#fff4c0':'#e8d8ff');},
 });}
// (v2.3.139) eight more sets
{const helm=(g,col,trim)=>{g.beginPath();g.moveTo(6,25);g.quadraticCurveTo(5,7,16,5);g.quadraticCurveTo(27,7,26,25);g.closePath();F(g,col);g.beginPath();g.roundRect(5,22,22,4,1.6);F(g,trim);};
 const feather=(g,x,y,a,l,col)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,-l*.22,l,0);g.quadraticCurveTo(l*.35,l*.22,0,0);F(g,col);
   g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;g.beginPath();g.moveTo(0,0);g.lineTo(l,0);g.stroke();g.restore();};
 const bolt2=(g,x,y,s,c)=>{g.beginPath();g.moveTo(x+1*s,y-9*s);g.lineTo(x-4*s,y+1*s);g.lineTo(x,y+1*s);g.lineTo(x-2*s,y+9*s);g.lineTo(x+5*s,y-2*s);g.lineTo(x+1*s,y-2*s);g.closePath();F(g,c);};
 Object.assign(ART,{
  // Windwhistle Heights: sky blue, feathers, ram horn
  rc_heights_h:g=>{glow(g,'#cfe8ff');g.beginPath();g.ellipse(16,20,11,7,0,Math.PI,0);g.lineTo(27,22);g.lineTo(5,22);g.closePath();F(g,'#7aa8d8');g.beginPath();g.roundRect(4,20,24,4,2);F(g,'#e8dcc0');
    feather(g,18,14,-1.1,13,'#f4faff');feather(g,20,15,-.7,10,'#bfe0ff');},
  rc_heights_s:g=>{glow(g,'#cfe8ff');boot(g,'#6a90c0','#34486a','#e8dcc0');feather(g,8,10,-2.6,9,'#f4faff');feather(g,8,15,-2.9,8,'#dff0ff');g.strokeStyle='rgba(230,245,255,.85)';g.lineWidth=1.2;for(const y of [8,13])g.beginPath(),g.moveTo(31,y),g.lineTo(25,y),g.stroke();},
  rc_heights_a:g=>{glow(g,'#cfe8ff');chain(g,'#c8b890');g.beginPath();g.arc(16,20,7,0,7);g.strokeStyle=OLr;g.lineWidth=5;g.stroke();g.strokeStyle='#d8c8a0';g.lineWidth=3.2;g.stroke();
    g.beginPath();g.arc(16,20,3,0,7);F(g,'#8ac8ff');shine(g,15,19,1);},
  // Old Orchard: apples, honey, straw
  rc_orchard_h:g=>{glow(g,'#ffd84a');g.beginPath();g.ellipse(16,22,13,4.4,0,0,7);F(g,'#e8c870');g.beginPath();g.moveTo(9,22);g.quadraticCurveTo(9,9,16,9);g.quadraticCurveTo(23,9,23,22);F(g,'#d8b058');
    g.beginPath();g.roundRect(9,17,14,3,1);F(g,'#c84a3a');g.beginPath();g.arc(23,16,3,0,7);F(g,'#e8483a');leaf(g,23,13,-1,4,'#5cbf4a');},
  rc_orchard_s:g=>{glow(g,'#ffd84a');g.beginPath();g.moveTo(5,24);g.quadraticCurveTo(5,14,14,14);g.lineTo(22,15);g.quadraticCurveTo(29,17,29,24);g.quadraticCurveTo(28,28,22,28);g.lineTo(10,28);g.quadraticCurveTo(5,28,5,24);g.closePath();F(g,'#c89050');
    g.beginPath();g.roundRect(5,25,24,3.4,1.5);F(g,'#7a5030');g.beginPath();g.arc(19,19,3,0,7);F(g,'#e8483a');leaf(g,19,16,-1,4,'#5cbf4a');},
  rc_orchard_a:g=>{glow(g,'#ffd84a');chain(g);g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(16+Math.cos(a)*8,20+Math.sin(a)*8);}g.closePath();F(g,'#ffc83a');
    g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(16+Math.cos(a)*4.4,20+Math.sin(a)*4.4);}g.closePath();F(g,'#e89a2a');shine(g,13,17,1.2);},
  // Old Aurel Ruins: carved stone, gold, ivy
  rc_ruins_h:g=>{glow(g,'#e8c87a');g.beginPath();g.ellipse(16,19,11,5,0,0,7);g.strokeStyle=OLr;g.lineWidth=3.6;g.stroke();g.strokeStyle='#e8c87a';g.lineWidth=2;g.stroke();
    g.beginPath();g.moveTo(16,8);g.lineTo(20,14);g.lineTo(16,17);g.lineTo(12,14);g.closePath();F(g,'#e8c87a');gem(g,16,13,2.4,'#5ad0c0');leaf(g,6,20,2.6,5,'#5cae4a');leaf(g,26,20,.5,5,'#5cae4a');},
  rc_ruins_s:g=>{glow(g,'#e8c87a');g.beginPath();g.moveTo(6,24);g.quadraticCurveTo(6,21,10,21);g.lineTo(25,22);g.quadraticCurveTo(29,23,28,26);g.lineTo(27,28);g.lineTo(8,28);g.quadraticCurveTo(6,28,6,24);g.closePath();F(g,'#b8a07a');
    g.strokeStyle='#4e8a3a';g.lineWidth=2;g.beginPath();g.moveTo(11,21);g.quadraticCurveTo(14,10,12,4);g.moveTo(20,22);g.quadraticCurveTo(17,12,21,5);g.stroke();leaf(g,12,10,-2.4,5,'#5cae4a');leaf(g,19,12,-.6,5,'#5cae4a');},
  rc_ruins_a:g=>{glow(g,'#e8c87a');g.beginPath();g.arc(16,16,9,0,7);F(g,'#c8a050');g.beginPath();g.arc(16,16,6.4,0,7);F(g,'#8a6a3a');gem(g,16,16,4,'#5ad0c0');
    g.fillStyle='#e8c87a';for(let k=0;k<4;k++){const a=k*Math.PI/2;g.beginPath();g.arc(16+Math.cos(a)*7.8,16+Math.sin(a)*7.8,1.4,0,7);g.fill();}},
  // Rustvein Quarry: rust, iron, a miner's lamp
  rc_quarry_h:g=>{glow(g,'#d88a5a');helm(g,'#e8b030','#8a5a30');g.beginPath();g.roundRect(13,9,6,6,1.5);F(g,'#6a6a6a');g.beginPath();g.arc(16,12,2.2,0,7);F(g,'#fff4b0',false);
    g.fillStyle='rgba(255,240,170,.35)';g.beginPath();g.moveTo(16,12);g.lineTo(5,2);g.lineTo(27,2);g.closePath();g.fill();},
  rc_quarry_s:g=>{glow(g,'#d88a5a');boot(g,'#8a5a3a','#3a2a20','#b0b0b0');g.fillStyle='#b8b8c0';for(const [x,y] of [[12,10],[16,14],[12,18]])g.beginPath(),g.arc(x,y,1.4,0,7),g.fill();g.beginPath();g.roundRect(18,22,10,4,1);F(g,'#9a9aa8');},
  rc_quarry_a:g=>{glow(g,'#ffb04a',16);chain(g,'#8a8a8a');g.beginPath();g.roundRect(11,12,10,15,2);F(g,'#6a6a72');g.beginPath();g.roundRect(12.5,14.5,7,9,1.5);F(g,'#ffe08a');
    g.beginPath();g.moveTo(16,16);g.quadraticCurveTo(18.6,19,16,22);g.quadraticCurveTo(13.4,19,16,16);F(g,'#ff8a2a',false);g.beginPath();g.roundRect(12,10,8,3,1);F(g,'#4a4a50');},
  // Thornveil Jungle: jade, vines, viper
  rc_jungle_h:g=>{glow(g,'#7ad05a');g.beginPath();g.moveTo(5,10);g.quadraticCurveTo(16,2,27,10);g.lineTo(25,24);g.quadraticCurveTo(16,30,7,24);g.closePath();F(g,'#3e8a4a');
    for(const x of [11,21]){g.beginPath();g.ellipse(x,15,3.2,2,0,0,7);F(g,'#ffe04a');g.fillStyle='#1a1008';g.fillRect(x-.6,13.4,1.2,3.2);}
    for(const x of [12,20]){g.beginPath();g.moveTo(x-1.4,22);g.lineTo(x,27);g.lineTo(x+1.4,22);F(g,'#f4f0e0');}},
  rc_jungle_s:g=>{glow(g,'#7ad05a');boot(g,'#5a7a3a','#2a3a1a','#a8865a');g.strokeStyle='#3e8a2a';g.lineWidth=2;g.beginPath();g.moveTo(9,26);g.quadraticCurveTo(22,20,11,14);g.quadraticCurveTo(4,9,17,5);g.stroke();
    leaf(g,14,17,-.4,5,'#7ad05a');leaf(g,10,10,-2.6,5,'#7ad05a');},
  rc_jungle_a:g=>{glow(g,'#7ad05a');chain(g,'#8a6a3a');g.beginPath();g.roundRect(11,11,10,17,3);F(g,'#4aa860');g.fillStyle='#2a6a3a';g.fillRect(13,15,6,2);g.fillRect(13,20,6,2);
    for(const x of [13.5,18.5]){g.beginPath();g.arc(x,13.6,1.2,0,7);F(g,'#ffe04a',false);}shine(g,13,24,1);},
  // Crystal Steppe: lilac quartz and prisms
  rc_steppe_h:g=>{glow(g,'#d8c8ff',16);g.beginPath();g.moveTo(5,24);g.lineTo(7,14);g.lineTo(11,19);g.lineTo(16,6);g.lineTo(21,19);g.lineTo(25,14);g.lineTo(27,24);g.closePath();F(g,'#b8a8e8');
    g.beginPath();g.roundRect(5,22,22,4,1.6);F(g,'#e8e0ff');gem(g,16,14,3,'#ff9ae0');gem(g,8,19,1.8,'#9ae8ff');gem(g,24,19,1.8,'#9ae8ff');},
  rc_steppe_s:g=>{glow(g,'#d8c8ff',16);boot(g,'#8a7ac0','#3e3460','#e8e0ff');for(const [x,y,c] of [[12,11,'#ff9ae0'],[16,16,'#9ae8ff'],[12,20,'#fff4a0']])gem(g,x,y,2.4,c);},
  rc_steppe_a:g=>{glow(g,'#d8c8ff',16);chain(g,'#c8c0e8');g.beginPath();g.arc(16,20,8,0,7);F(g,'#6a5a8a');for(const [x,y,h,c] of [[13,23,9,'#d8c8ff'],[16,24,12,'#ff9ae0'],[19,23,8,'#9ae8ff']]){g.beginPath();g.moveTo(x-1.8,y);g.lineTo(x-1.8,y-h*.7);g.lineTo(x,y-h);g.lineTo(x+1.8,y-h*.7);g.lineTo(x+1.8,y);g.closePath();F(g,c);}},
  // Duskwood: violet night, antlers, silk
  rc_dusk_h:g=>{glow(g,'#b88ae8',16);g.beginPath();g.ellipse(16,21,10,4.4,0,0,7);F(g,'#3a2a52');g.strokeStyle=OLr;g.lineWidth=3.4;
    const ant=()=>{for(const s of [-1,1]){g.beginPath();g.moveTo(16+s*5,19);g.quadraticCurveTo(16+s*12,12,16+s*10,3);g.moveTo(16+s*9,11);g.lineTo(16+s*14,8);g.moveTo(16+s*7,15);g.lineTo(16+s*12,14);g.stroke();}};
    ant();g.strokeStyle='#d8c8b0';g.lineWidth=1.8;ant();gem(g,16,21,2.6,'#c88aff');},
  rc_dusk_s:g=>{glow(g,'#b88ae8',16);boot(g,'#2e2444','#140e20','#8a6ac0');g.strokeStyle='rgba(200,170,255,.7)';g.lineWidth=1.3;for(const y of [11,16]){g.beginPath();g.moveTo(10,y);g.quadraticCurveTo(14,y+2,19,y-1);g.stroke();}spark(g,26,10,2.2,'#e8d8ff');},
  rc_dusk_a:g=>{glow(g,'#b88ae8',16);chain(g,'#8a7aa8');for(const [x,a] of [[11,.5],[16,0],[21,-.5]]){g.save();g.translate(x,15);g.rotate(a);g.beginPath();g.moveTo(-2,0);g.quadraticCurveTo(-1.6,8,0,12);g.quadraticCurveTo(1.6,8,2,0);g.closePath();F(g,'#f4ecdc');g.restore();}
    g.beginPath();g.arc(16,14,2.6,0,7);F(g,'#c88aff');},
  // Stormcrown Peaks: storm blue, lightning, griffin plume
  rc_peaks_h:g=>{glow(g,'#9fc8ff',16);helm(g,'#4a5a7a','#c8d8f0');feather(g,16,8,-1.57,8,'#f4f8ff');bolt2(g,10,15,.7,'#fff06a');bolt2(g,22,15,.7,'#fff06a');},
  rc_peaks_s:g=>{glow(g,'#9fc8ff',16);boot(g,'#4a5a7a','#222a3a','#e8d8a0');feather(g,8,9,-2.7,10,'#f4f8ff');feather(g,8,14,-2.95,8,'#d8e8ff');bolt2(g,24,10,.55,'#fff06a');},
  rc_peaks_a:g=>{glow(g,'#9fc8ff',16);g.beginPath();g.arc(16,16,9,0,7);g.strokeStyle=OLr;g.lineWidth=5;g.stroke();g.strokeStyle='#a8b8d0';g.lineWidth=3.2;g.stroke();
    g.beginPath();g.arc(16,7.5,4,0,7);F(g,'#5a6a8a');bolt2(g,16,7.5,.42,'#fff06a');},
  // the materials
  rcmat_heights:g=>{glow(g,'#cfe8ff');feather(g,7,26,-.9,24,'#f4faff');feather(g,11,27,-.6,16,'#bfe0ff');},
  rcmat_orchard:g=>{glow(g,'#ffd84a');g.beginPath();g.ellipse(16,18,6.5,9,0,0,7);F(g,'#ffd84a');g.beginPath();g.ellipse(16,18,3,6,0,0,7);F(g,'#e8a82a',false);leaf(g,16,9,-1.2,7,'#5cbf4a');shine(g,13.5,14,1.4);},
  rcmat_ruins:g=>{glow(g,'#e8c87a');g.beginPath();g.roundRect(7,8,18,18,2);F(g,'#b8a07a');g.strokeStyle='#6a5030';g.lineWidth=1.3;g.beginPath();g.arc(16,17,5,0,7);g.moveTo(16,10);g.lineTo(16,24);g.moveTo(9,17);g.lineTo(23,17);g.stroke();gem(g,16,17,2.4,'#5ad0c0');},
  rcmat_quarry:g=>{glow(g,'#d88a5a');g.beginPath();g.moveTo(7,14);g.lineTo(15,6);g.lineTo(25,10);g.lineTo(27,21);g.lineTo(17,28);g.lineTo(6,23);g.closePath();F(g,'#7a6a62');
    g.fillStyle='#d88a5a';for(const [x,y,r] of [[12,15,2.4],[19,12,1.8],[20,21,2.6],[11,22,1.4]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rcmat_jungle:g=>{glow(g,'#7ad05a');leaf(g,5,27,-.9,22,'#4aa84a');g.beginPath();g.moveTo(20,10);g.quadraticCurveTo(26,18,23,22);g.quadraticCurveTo(20,26,17,22);g.quadraticCurveTo(14,18,20,10);F(g,'rgba(190,255,120,.85)');shine(g,19,17,1.3);},
  rcmat_steppe:g=>{glow(g,'#d8c8ff',16);for(const [x,y,h,c] of [[11,27,14,'#d8c8ff'],[17,27,20,'#ff9ae0'],[23,27,12,'#9ae8ff']]){g.beginPath();g.moveTo(x-3,y);g.lineTo(x-3,y-h*.7);g.lineTo(x,y-h);g.lineTo(x+3,y-h*.7);g.lineTo(x+3,y);g.closePath();F(g,c);}},
  rcmat_dusk:g=>{glow(g,'#b88ae8',16);for(let k=0;k<5;k++){const a=k*Math.PI*2/5-1.57;g.beginPath();g.ellipse(16+Math.cos(a)*5.5,16+Math.sin(a)*5.5,4.4,2.8,a,0,7);F(g,'#b88ae8');}g.beginPath();g.arc(16,16,3,0,7);F(g,'#ffe08a');},
  rcmat_peaks:g=>{glow(g,'#9fc8ff',16);g.beginPath();g.arc(16,16,9,0,7);F(g,'#3a4a6a');g.fillStyle='rgba(160,200,255,.35)';g.beginPath();g.arc(16,16,6.5,0,7);g.fill();bolt2(g,16,16,.85,'#fff06a');},
 });}
// (v2.3.140) eight more sets
{const helm=(g,col,trim)=>{g.beginPath();g.moveTo(6,25);g.quadraticCurveTo(5,7,16,5);g.quadraticCurveTo(27,7,26,25);g.closePath();F(g,col);g.beginPath();g.roundRect(5,22,22,4,1.6);F(g,trim);};
 const hood=(g,col,inner)=>{g.beginPath();g.moveTo(16,3);g.quadraticCurveTo(29,9,27,28);g.lineTo(5,28);g.quadraticCurveTo(3,9,16,3);F(g,col);g.beginPath();g.ellipse(16,19,7,7.5,0,0,7);F(g,inner);};
 const brim=(g,col,crown,band)=>{g.beginPath();g.ellipse(16,22,13,4.4,0,0,7);F(g,col);g.beginPath();g.moveTo(9,22);g.quadraticCurveTo(9,9,16,9);g.quadraticCurveTo(23,9,23,22);F(g,crown);g.beginPath();g.roundRect(9,17,14,3,1);F(g,band);};
 const clover=(g,x,y,r,col)=>{for(let k=0;k<4;k++){const a=k*Math.PI/2+.785;g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,r,0,7);F(g,col);}};
 const feather=(g,x,y,a,l,col)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,-l*.22,l,0);g.quadraticCurveTo(l*.35,l*.22,0,0);F(g,col);g.restore();};
 const lamp=(g,x,y,col)=>{g.beginPath();g.roundRect(x-5,y-7,10,14,2);F(g,'#4a4a52');g.beginPath();g.roundRect(x-3.4,y-5,6.8,10,1.5);F(g,col);g.beginPath();g.roundRect(x-4,y-9,8,3,1);F(g,'#2e2e34');};
 Object.assign(ART,{
  // Goldleaf Downs: wool, honey, gold clover
  rc_downs_h:g=>{glow(g,'#e8d860');g.beginPath();g.ellipse(16,18,10,8,0,Math.PI,0);g.lineTo(26,21);g.lineTo(6,21);g.closePath();F(g,'#8a9a5a');g.beginPath();g.ellipse(21,22,8,3,0,0,7);F(g,'#6a7a4a');
    g.beginPath();g.arc(16,9,3,0,7);F(g,'#f4f0e0');clover(g,11,15,1.8,'#e8d860');},
  rc_downs_s:g=>{glow(g,'#e8d860');boot(g,'#a8805a','#5a4028','#f4f0e0');g.fillStyle='#f8f4ea';for(const [x,y,r] of [[11,6,3],[15,5,3.4],[19,6.4,2.8]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rc_downs_a:g=>{glow(g,'#e8d860');chain(g);g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(16+Math.cos(a)*8,20+Math.sin(a)*8);}g.closePath();F(g,'#f0b830');
    for(const [x,y] of [[13,18],[19,18],[16,23]]){g.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;g.lineTo(x+Math.cos(a)*2.4,y+Math.sin(a)*2.4);}g.closePath();F(g,'#c88a1a',false);}},
  // Willowmere Farms: straw, mud, turnips
  rc_farms_h:g=>{glow(g,'#e8b860');brim(g,'#e8c870','#d8b058','#5a8ac8');g.strokeStyle='rgba(140,100,40,.55)';g.lineWidth=.9;for(const x of [11,14,18,21]){g.beginPath();g.moveTo(x,11);g.lineTo(x+1,20);g.stroke();}},
  rc_farms_s:g=>{glow(g,'#e8b860');boot(g,'#4a7a3a','#2a3a20','#3a5a2a');g.fillStyle='#7a5a3a';for(const [x,y,r] of [[10,26,3],[16,27,2.4],[24,26,2.8],[11,20,2]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rc_farms_a:g=>{glow(g,'#e8b860');chain(g,'#a8865a');g.beginPath();g.moveTo(16,29);g.quadraticCurveTo(8,24,9,18);g.quadraticCurveTo(10,12,16,12);g.quadraticCurveTo(22,12,23,18);g.quadraticCurveTo(24,24,16,29);F(g,'#f4ece0');
    g.beginPath();g.ellipse(16,14,6,2.6,0,0,7);F(g,'#b858a8',false);leaf(g,15,12,-2,6,'#5cbf4a');leaf(g,17,12,-1.1,6,'#4aa83a');},
  // Reedwater Marsh: reeds, lotus, teal
  rc_marsh_h:g=>{glow(g,'#9fe0d0');hood(g,'#5a8a6a','#12201a');g.strokeStyle='rgba(200,230,170,.6)';g.lineWidth=1;for(const x of [9,13,19,23]){g.beginPath();g.moveTo(x,7);g.lineTo(x-1,27);g.stroke();}
    for(const x of [13,19]){g.beginPath();g.arc(x,18,1.4,0,7);F(g,'#9fe0d0',false);}},
  rc_marsh_s:g=>{glow(g,'#9fe0d0');boot(g,'#6a9a5a','#2e4a2a','#c8e0a8');g.fillStyle='#3a5a2a';for(const [x,y] of [[12,11],[15,15],[11,18],[16,20]])g.beginPath(),g.arc(x,y,1.3,0,7),g.fill();},
  rc_marsh_a:g=>{glow(g,'#9fe0d0');g.beginPath();g.arc(16,17,9,0,7);g.strokeStyle=OLr;g.lineWidth=5;g.stroke();g.strokeStyle='#c8b890';g.lineWidth=3.2;g.stroke();
    g.beginPath();g.arc(16,8.5,4.4,0,7);F(g,'#e8f4ec');g.fillStyle='rgba(160,220,200,.6)';g.beginPath();g.arc(17,9.5,2.6,0,7);g.fill();shine(g,14.6,7,1.2);},
  // Thornmere Wilds: thorns, wild pelt, roots
  rc_thornmere_h:g=>{glow(g,'#a8784a');helm(g,'#6a4a30','#8a6a40');g.fillStyle='#e8dcc0';for(const [x,y,a] of [[9,10,-.8],[16,5,0],[23,10,.8],[12,7,-.4],[20,7,.4]]){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-1.6,2);g.lineTo(0,-4);g.lineTo(1.6,2);g.closePath();F(g,'#e8dcc0');g.restore();}},
  rc_thornmere_s:g=>{glow(g,'#a8784a');boot(g,'#8a6a4a','#3a2a1a','#c8a878');g.strokeStyle='#5a3a20';g.lineWidth=1;for(const y of [10,14,18]){g.beginPath();g.moveTo(10,y);g.lineTo(19,y-1);g.stroke();}},
  rc_thornmere_a:g=>{glow(g,'#a8784a');chain(g,'#8a6a3a');g.beginPath();g.moveTo(16,10);g.lineTo(22,18);g.lineTo(16,29);g.lineTo(10,18);g.closePath();F(g,'#6a6a5a');
    g.strokeStyle='#a8f070';g.lineWidth=1.4;g.beginPath();g.moveTo(16,13);g.lineTo(16,25);g.moveTo(13,18);g.lineTo(19,18);g.stroke();},
  // Eaglecrest Crags: slate, eagle feathers, stormglass
  rc_crags_h:g=>{glow(g,'#d8b890');helm(g,'#7a7a82','#a8a8b0');feather(g,8,8,-.9,11,'#8a5a30');feather(g,24,8,-2.24,11,'#8a5a30');feather(g,16,5,-1.57,8,'#f4ece0');},
  rc_crags_s:g=>{glow(g,'#d8b890');boot(g,'#6a6a72','#33333a','#a87a4a');g.fillStyle='#c8c0b0';g.beginPath();g.moveTo(8,28);g.lineTo(12,24);g.lineTo(16,28);g.lineTo(20,24);g.lineTo(24,28);g.closePath();g.fill();},
  rc_crags_a:g=>{glow(g,'#9fd0ff',16);chain(g,'#a8a8b0');g.beginPath();g.ellipse(16,20,8,6,0,0,7);F(g,'#e8e0d0');g.beginPath();g.arc(16,20,4.2,0,7);F(g,'#5ab0e8');g.fillStyle='#14100c';g.beginPath();g.arc(16,20,1.8,0,7);g.fill();shine(g,14.4,18.4,1.1);},
  // Redrock Canyon: red clay, sun, scorpion
  rc_canyon_h:g=>{glow(g,'#e86a3a');helm(g,'#b85a3a','#e8a860');g.fillStyle='#1a1210';g.beginPath();g.roundRect(8,13,16,4,2);g.fill();g.fillStyle='#ffb050';g.beginPath();g.roundRect(9,14,14,2,1);g.fill();},
  rc_canyon_s:g=>{glow(g,'#e86a3a');boot(g,'#a86a4a','#5a3020','#d8a070');g.fillStyle='#c86a3a';for(const [x,y,r] of [[11,12,2.4],[15,18,2],[25,25,2]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rc_canyon_a:g=>{glow(g,'#e86a3a');chain(g,'#a8885a');g.strokeStyle=OLr;g.lineWidth=4;const tail=()=>{g.beginPath();g.moveTo(16,28);g.quadraticCurveTo(8,24,10,16);g.quadraticCurveTo(12,10,18,11);g.stroke();};tail();
    g.strokeStyle='#c8583a';g.lineWidth=2.6;tail();g.beginPath();g.moveTo(18,8);g.lineTo(22,12);g.lineTo(17,13);g.closePath();F(g,'#f4e0c0');},
  // Ashfall Barrens: ash grey, embers, ash pearl
  rc_barrens_h:g=>{glow(g,'#c87a5a');hood(g,'#5a5a5a','#1a1414');for(const x of [13,19]){g.beginPath();g.arc(x,18,1.6,0,7);F(g,'#ff8a4a',false);}g.fillStyle='rgba(255,160,90,.85)';for(const [x,y] of [[7,8],[25,6],[26,14]])g.beginPath(),g.arc(x,y,1,0,7),g.fill();},
  rc_barrens_s:g=>{glow(g,'#c87a5a');boot(g,'#4a4040','#1e1a1a','#c87a5a');g.fillStyle='#8a6a5a';for(const [x,y] of [[11,10],[15,13],[11,16],[15,19]]){g.beginPath();g.arc(x,y,1.8,0,Math.PI);g.fill();}},
  rc_barrens_a:g=>{glow(g,'#c87a5a');chain(g,'#8a8080');g.beginPath();g.arc(16,20,7.5,0,7);F(g,'#3a3434');g.beginPath();g.arc(16,20,4.4,0,7);F(g,'#d8c8c0');g.fillStyle='rgba(255,140,80,.55)';g.beginPath();g.arc(17,21,2.4,0,7);g.fill();shine(g,14.6,18.4,1.2);},
  // Hollowmoor: barrow green-grey, lanterns, gallows
  rc_moor_h:g=>{glow(g,'#a8e0c8',16);hood(g,'#3e4a42','#0e1410');g.fillStyle='#6a8a5a';for(const [x,y,r] of [[8,12,2.4],[24,12,2.4],[12,6,2],[20,6,2]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();for(const x of [13,19]){g.beginPath();g.arc(x,18,1.6,0,7);F(g,'#a8e0c8',false);}},
  rc_moor_s:g=>{glow(g,'#a8e0c8',16);boot(g,'#3a3a3a','#141414','#8a8a7a');g.strokeStyle='#8a7a5a';g.lineWidth=1.4;g.beginPath();g.moveTo(9,9);g.lineTo(20,9);g.moveTo(9,13);g.lineTo(20,13);g.stroke();g.fillStyle='rgba(168,224,200,.6)';g.beginPath();g.arc(26,10,2.4,0,7);g.fill();},
  rc_moor_a:g=>{glow(g,'#a8e0c8',16);chain(g,'#8a8a7a');for(const [x,a] of [[12,.35],[20,-.35]]){g.save();g.translate(x,13);g.rotate(a);g.beginPath();g.moveTo(-2.2,0);g.quadraticCurveTo(-1.6,9,0,14);g.quadraticCurveTo(1.6,9,2.2,0);g.closePath();F(g,'#e8e4d4');g.restore();}
    g.beginPath();g.arc(16,15,3,0,7);F(g,'#a8e0c8');},
  // the materials
  rcmat_downs:g=>{glow(g,'#e8d860');clover(g,16,15,4.2,'#e8d860');g.strokeStyle='#8a7a2a';g.lineWidth=1.8;g.beginPath();g.moveTo(16,17);g.quadraticCurveTo(18,24,21,29);g.stroke();},
  rcmat_farms:g=>{glow(g,'#e8b860');g.strokeStyle='#a8803a';g.lineWidth=1.6;g.beginPath();g.moveTo(16,29);g.lineTo(16,8);g.stroke();for(let k=0;k<5;k++)for(const s of [-1,1]){g.beginPath();g.ellipse(16+s*3,10+k*3.4,2.2,1.4,s*.6,0,7);F(g,'#f0c860');}},
  rcmat_marsh:g=>{glow(g,'#9fe0d0');g.beginPath();g.ellipse(16,24,11,3.4,0,0,7);F(g,'#4a8a6a');for(let k=0;k<6;k++){const a=-Math.PI+k*Math.PI/5;g.beginPath();g.ellipse(16+Math.cos(a)*5,20+Math.sin(a)*5,4.6,2.4,a,0,7);F(g,'#f4d8e8');}g.beginPath();g.arc(16,20,2.4,0,7);F(g,'#ffe08a');},
  rcmat_thornmere:g=>{glow(g,'#a8784a');g.strokeStyle=OLr;g.lineWidth=4.6;const r=()=>{g.beginPath();g.moveTo(16,4);g.quadraticCurveTo(18,14,13,20);g.quadraticCurveTo(9,25,6,29);g.moveTo(15,16);g.quadraticCurveTo(22,20,26,28);g.moveTo(14,22);g.lineTo(17,29);g.stroke();};r();g.strokeStyle='#a8784a';g.lineWidth=2.6;r();},
  rcmat_crags:g=>{glow(g,'#d8b890');feather(g,6,27,-.85,25,'#8a5a30');feather(g,10,28,-.7,16,'#f4ece0');},
  rcmat_canyon:g=>{glow(g,'#e86a3a');g.beginPath();g.moveTo(5,27);g.lineTo(13,9);g.lineTo(18,17);g.lineTo(22,11);g.lineTo(28,27);g.closePath();F(g,'#c8583a');g.beginPath();g.arc(16,23,3.4,0,7);F(g,'#ffb050',false);},
  rcmat_barrens:g=>{glow(g,'#c87a5a');g.beginPath();g.moveTo(8,13);g.lineTo(16,7);g.lineTo(25,12);g.lineTo(25,22);g.lineTo(16,27);g.lineTo(7,22);g.closePath();F(g,'#2e2a2a');g.fillStyle='#ff8a4a';for(const [x,y,r] of [[13,15,2],[19,19,2.4],[15,22,1.4]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();},
  rcmat_moor:g=>{glow(g,'#a8e0c8',16);lamp(g,16,18,'#a8e0c8');g.beginPath();g.arc(16,18,2.4,0,7);F(g,'#eafff4',false);g.strokeStyle='#4a4a52';g.lineWidth=1.4;g.beginPath();g.arc(16,7,3,Math.PI,0);g.stroke();},
 });}
// (v2.3.141) pictures for the last eight sets
{const helm=(g,col,trim)=>{g.beginPath();g.moveTo(6,25);g.quadraticCurveTo(5,7,16,5);g.quadraticCurveTo(27,7,26,25);g.closePath();F(g,col);g.beginPath();g.roundRect(5,22,22,4,1.6);F(g,trim);};
 const hood=(g,col,inner)=>{g.beginPath();g.moveTo(16,3);g.quadraticCurveTo(29,9,27,28);g.lineTo(5,28);g.quadraticCurveTo(3,9,16,3);F(g,col);g.beginPath();g.ellipse(16,19,7,7.5,0,0,7);F(g,inner);};
 const brim=(g,col,crown,band)=>{g.beginPath();g.ellipse(16,22,13,4.4,0,0,7);F(g,col);g.beginPath();g.moveTo(9,22);g.quadraticCurveTo(9,9,16,9);g.quadraticCurveTo(23,9,23,22);F(g,crown);g.beginPath();g.roundRect(9,17,14,3,1);F(g,band);};
 const feather=(g,x,y,a,l,col)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.35,-l*.22,l,0);g.quadraticCurveTo(l*.35,l*.22,0,0);F(g,col);g.restore();};
 const pend=(g,col,r)=>{g.beginPath();g.arc(16,20,r||6.5,0,7);F(g,col);};
 Object.assign(ART,{
  // Bramblewind Hills: brambles, berries, wind
  rc_bramble_h:g=>{glow(g,'#c8e09a');brim(g,'#6a8a3a','#7a9a48','#3a5a20');g.fillStyle='#8a2a5a';for(const [x,y] of [[12,13],[15,11],[19,12],[21,15]])g.beginPath(),g.arc(x,y,1.8,0,7),g.fill();leaf(g,17,10,-1.2,7,'#5cbf4a');},
  rc_bramble_s:g=>{glow(g,'#c8e09a');boot(g,'#7a8a4a','#3a4220','#c8e09a');g.strokeStyle='rgba(230,250,210,.8)';g.lineWidth=1.2;for(const y of [9,14,19]){g.beginPath();g.moveTo(22,y);g.quadraticCurveTo(26,y-2,29,y);g.stroke();}},
  rc_bramble_a:g=>{glow(g,'#c8e09a');chain(g,'#8a9a5a');g.beginPath();g.ellipse(16,20,4.4,7,0,0,7);F(g,'#a8c070');g.strokeStyle='#eaffd0';g.lineWidth=1;for(const a of [-.6,0,.6]){g.beginPath();g.moveTo(16,13);g.lineTo(16+Math.sin(a)*10,13-Math.cos(a)*7);g.stroke();}},
  // Mistfall Vale: pale mist, moths, lanterns
  rc_mist_h:g=>{glow(g,'#c8d8f0');hood(g,'#9aa8c8','#2a3040');g.fillStyle='rgba(230,240,255,.6)';for(const [x,y,r] of [[8,26,3],[14,27,2.6],[22,26,3.2]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();for(const x of [13,19]){g.beginPath();g.arc(x,18,1.4,0,7);F(g,'#e8f0ff',false);}},
  rc_mist_s:g=>{glow(g,'#c8d8f0');boot(g,'#8a98b8','#3a4258','#dce8ff');g.fillStyle='#bfe0ff';for(const [x,y] of [[11,11],[16,15],[12,19]]){g.beginPath();g.moveTo(x,y-2.4);g.quadraticCurveTo(x+1.8,y+.6,x,y+1.4);g.quadraticCurveTo(x-1.8,y+.6,x,y-2.4);g.fill();}},
  rc_mist_a:g=>{glow(g,'#ffe0a0');for(const s of [-1,1]){g.beginPath();g.ellipse(16+s*5.4,17,5,6.4,s*.5,0,7);F(g,'#d8d0e8');g.beginPath();g.ellipse(16+s*4.4,23,3,3.6,-s*.4,0,7);F(g,'#c0b8d8');}
    g.beginPath();g.ellipse(16,19,1.8,6,0,0,7);F(g,'#5a4a6a');g.beginPath();g.arc(16,16,1.8,0,7);F(g,'#ffe0a0',false);},
  // Amberfield Hollow: straw, amber, harvest gold
  rc_amber_h:g=>{glow(g,'#f0a840');brim(g,'#e8c060','#f0d070','#c86a2a');g.strokeStyle='rgba(160,110,30,.6)';g.lineWidth=.9;for(let x=8;x<=24;x+=3){g.beginPath();g.moveTo(x,20);g.lineTo(x+1.4,24);g.stroke();}g.beginPath();g.arc(20,18.5,1.6,0,7);F(g,'#ffb040',false);},
  rc_amber_s:g=>{glow(g,'#f0a840');boot(g,'#a8783a','#4a3218','#f0c060');g.strokeStyle='#e8c060';g.lineWidth=1.3;for(const x of [11,14,17]){g.beginPath();g.moveTo(x,8);g.lineTo(x-1,14);g.stroke();}},
  rc_amber_a:g=>{glow(g,'#f0a840');chain(g,'#c89a4a');g.beginPath();g.moveTo(16,10);g.quadraticCurveTo(24,18,21,24);g.quadraticCurveTo(16,30,11,24);g.quadraticCurveTo(8,18,16,10);F(g,'#f0a030');g.fillStyle='rgba(90,50,10,.55)';g.beginPath();g.ellipse(16,22,2.4,1.4,.4,0,7);g.fill();shine(g,13.6,17,1.4);},
  // Hollowbrook Glen: moss, brook water, otters, fairies
  rc_glen_h:g=>{glow(g,'#9ad8e8');g.beginPath();g.ellipse(16,20,11,4.6,0,0,7);g.strokeStyle=OLr;g.lineWidth=5;g.stroke();g.strokeStyle='#6a9a4a';g.lineWidth=3.2;g.stroke();
    for(const x of [7,12,20,25])leaf(g,x,19,-1.57+(x-16)*.06,6,'#7ac85a');g.beginPath();g.arc(16,15,3,0,7);F(g,'#9ad8e8');shine(g,15,14,1);},
  rc_glen_s:g=>{glow(g,'#9ad8e8');boot(g,'#8a6a4a','#3a2818','#5a8a4a');g.strokeStyle='rgba(154,216,232,.85)';g.lineWidth=1.4;for(const y of [25,28]){g.beginPath();g.moveTo(5,y);g.quadraticCurveTo(10,y-2,15,y);g.quadraticCurveTo(20,y+2,27,y);g.stroke();}},
  rc_glen_a:g=>{glow(g,'#9ad8e8');chain(g,'#9ab0a0');pend(g,'#6a8a9a',7);g.beginPath();g.arc(16,20,4.6,0,7);F(g,'#9ad8e8');g.fillStyle='#fff6c0';for(const [x,y] of [[13,17],[19,21],[15,23]])g.beginPath(),g.arc(x,y,.9,0,7),g.fill();shine(g,14,17.6,1.2);},
  // Pinewatch Ridge: bear hide, pine, owls
  rc_ridge_h:g=>{glow(g,'#c8a050');helm(g,'#6a4a2a','#3a5a2a');for(const s of [-1,1]){g.beginPath();g.arc(16+s*8,8,3.4,0,7);F(g,'#5a3a1e');}g.fillStyle='#1a1008';g.beginPath();g.roundRect(9,14,14,3.4,1.6);g.fill();},
  rc_ridge_s:g=>{glow(g,'#c8a050');boot(g,'#5a6a3a','#2a3218','#8a6a3a');g.fillStyle='#2a5a2a';for(const [x,y] of [[13,8],[13,14]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y+5);g.lineTo(x-4,y+5);g.closePath();g.fill();}},
  rc_ridge_a:g=>{glow(g,'#c8a050');chain(g,'#a88a5a');feather(g,16,13,1.57,15,'#a8885a');feather(g,13,14,1.9,11,'#e8dcc0');feather(g,19,14,1.24,11,'#e8dcc0');g.beginPath();g.arc(16,13,2.2,0,7);F(g,'#c8a050');},
  // Tidewater Isle: gulls, kelp, sea glass
  rc_isles_h:g=>{glow(g,'#7ad8d0');helm(g,'#e8ecf0','#7ad8d0');for(const s of [-1,1]){g.save();g.translate(16+s*9,15);g.scale(s,1);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(5,-6,9,-10);g.quadraticCurveTo(6,-3,3,3);g.closePath();F(g,'#f8faff');g.restore();}g.fillStyle='#1a2a30';g.beginPath();g.roundRect(10,14,12,3,1.4);g.fill();},
  rc_isles_s:g=>{glow(g,'#7ad8d0');g.beginPath();g.ellipse(16,25,10,4,0,0,7);F(g,'#c8a878');g.strokeStyle=OLr;g.lineWidth=3.4;const w=()=>{g.beginPath();g.moveTo(10,24);g.quadraticCurveTo(13,12,16,8);g.moveTo(22,24);g.quadraticCurveTo(19,12,16,8);g.stroke();};w();g.strokeStyle='#4a8a5a';g.lineWidth=2;w();},
  rc_isles_a:g=>{glow(g,'#7ad8d0');chain(g,'#b8c8c8');g.beginPath();g.moveTo(12,13);g.lineTo(20,12);g.lineTo(23,19);g.lineTo(18,27);g.lineTo(10,23);g.closePath();F(g,'#7ad8d0');g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(13,15);g.lineTo(18,14);g.lineTo(14,20);g.closePath();g.fill();},
  // Saltspray Coast: sirens, pearls, driftwood
  rc_coast_h:g=>{glow(g,'#8ab8ff');g.beginPath();g.moveTo(5,24);g.lineTo(8,10);g.lineTo(12,18);g.lineTo(16,6);g.lineTo(20,18);g.lineTo(24,10);g.lineTo(27,24);g.closePath();F(g,'#5a8ac8');g.beginPath();g.roundRect(5,21,22,5,2);F(g,'#3a5a9a');
    for(const x of [8,16,24]){g.beginPath();g.arc(x,x===16?7:11,1.9,0,7);F(g,'#f4f0ff',false);}},
  rc_coast_s:g=>{glow(g,'#8ab8ff');boot(g,'#8a6a4a','#3a2818','#c8b090');g.strokeStyle='rgba(60,40,20,.6)';g.lineWidth=.9;for(const y of [9,12,15,18]){g.beginPath();g.moveTo(9,y);g.quadraticCurveTo(14,y+1,20,y);g.stroke();}g.fillStyle='#d8d0c0';for(const [x,y] of [[22,22],[25,24]])g.beginPath(),g.arc(x,y,1.6,0,7),g.fill();},
  rc_coast_a:g=>{glow(g,'#8ab8ff');g.strokeStyle=OLr;g.lineWidth=3;g.beginPath();g.arc(16,10,9,.3,Math.PI-.3);g.stroke();for(let k=0;k<7;k++){const a=.4+k*(Math.PI-.8)/6;g.beginPath();g.arc(16+Math.cos(a)*9,10+Math.sin(a)*9,1.8,0,7);F(g,'#e8ecf8',false);}
    g.beginPath();g.arc(16,22,4.2,0,7);F(g,'#f4f0ff');shine(g,14.6,20.6,1.3);},
  // Barrow Deeps: grave silk, bone, shade
  rc_barrow_h:g=>{glow(g,'#9a8ab8',16);hood(g,'#4a3a5a','#0a0610');g.strokeStyle='rgba(220,210,240,.35)';g.lineWidth=.8;for(const x of [8,11,21,24]){g.beginPath();g.moveTo(x,10);g.quadraticCurveTo(x+(x<16?-1:1),20,x,28);g.stroke();}for(const x of [13,19]){g.beginPath();g.arc(x,18,1.5,0,7);F(g,'#c8a8ff',false);}},
  rc_barrow_s:g=>{glow(g,'#9a8ab8',16);boot(g,'#2a2432','#0e0a14','#9a8ab8');g.fillStyle='rgba(154,138,184,.55)';for(const [x,y,r] of [[6,27,3],[12,28,2.4],[25,27,3]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();g.fillStyle='#e8e0d0';g.beginPath();g.arc(14,13,2.2,0,7);g.fill();},
  rc_barrow_a:g=>{glow(g,'#9a8ab8',16);g.beginPath();g.roundRect(9,11,14,16,2);F(g,'#5a4a3a');g.beginPath();g.moveTo(8,12);g.lineTo(16,6);g.lineTo(24,12);g.closePath();F(g,'#7a6a5a');
    g.beginPath();g.roundRect(12,15,8,8,1.4);F(g,'#1a1220');g.beginPath();g.arc(16,19,2.4,0,7);F(g,'#e8e0d0');g.fillStyle='#1a1220';g.fillRect(15,18,.9,.9);g.fillRect(16.6,18,.9,.9);},
  // the materials
  rcmat_bramble:g=>{glow(g,'#c8e09a');g.beginPath();g.ellipse(16,20,5,8,.5,0,7);F(g,'#8aa850');g.strokeStyle='#eaffd0';g.lineWidth=1;for(const a of [-.9,-.45,0,.45,.9]){g.beginPath();g.moveTo(14,14);g.lineTo(14+Math.sin(a)*12,14-Math.cos(a)*10);g.stroke();}},
  rcmat_mist:g=>{glow(g,'#c8d8f0');g.beginPath();g.arc(16,17,8,0,7);F(g,'rgba(210,225,250,.92)');g.fillStyle='rgba(255,255,255,.55)';for(const [x,y,r] of [[13,15,3],[19,19,2.4]])g.beginPath(),g.arc(x,y,r,0,7),g.fill();shine(g,12.6,12.6,1.5);},
  rcmat_amber:g=>{glow(g,'#f0a840');g.beginPath();g.moveTo(16,5);g.quadraticCurveTo(26,18,22,24);g.quadraticCurveTo(16,30,10,24);g.quadraticCurveTo(6,18,16,5);F(g,'#f0a030');g.fillStyle='#5a3010';g.beginPath();g.ellipse(16,21,2.6,1.4,.3,0,7);g.fill();shine(g,13,15,1.6);},
  rcmat_glen:g=>{glow(g,'#9ad8e8');g.beginPath();g.ellipse(16,18,10,7,-.2,0,7);F(g,'#6a8a9a');g.strokeStyle='rgba(154,216,232,.9)';g.lineWidth=1.4;g.beginPath();g.moveTo(8,18);g.quadraticCurveTo(16,14,24,17);g.stroke();shine(g,12,14,1.4);},
  rcmat_ridge:g=>{glow(g,'#c8a050');g.beginPath();g.moveTo(16,6);g.quadraticCurveTo(25,20,16,28);g.quadraticCurveTo(7,20,16,6);F(g,'#c89a40');g.fillStyle='rgba(255,230,150,.6)';g.beginPath();g.ellipse(14,17,2.4,4,0,0,7);g.fill();g.fillStyle='#2a5a2a';g.beginPath();g.moveTo(22,4);g.lineTo(26,10);g.lineTo(18,10);g.closePath();g.fill();},
  rcmat_isles:g=>{glow(g,'#7ad8d0');g.beginPath();g.moveTo(16,5);g.lineTo(26,25);g.lineTo(6,25);g.closePath();F(g,'#7ad8d0');g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(16,10);g.lineTo(20,19);g.lineTo(13,19);g.closePath();g.fill();},
  rcmat_coast:g=>{glow(g,'#8ab8ff');for(let k=0;k<3;k++){g.beginPath();g.arc(16,9+k*6.4,6.4,.15*Math.PI,.85*Math.PI);g.closePath();F(g,k%2?'#a8ccff':'#6a9ae8');}shine(g,13,10,1.2);},
  rcmat_barrow:g=>{glow(g,'#9a8ab8',16);g.beginPath();g.moveTo(16,4);g.quadraticCurveTo(26,14,22,24);g.quadraticCurveTo(16,30,10,24);g.quadraticCurveTo(6,14,16,4);F(g,'#3a2a4a');g.beginPath();g.moveTo(16,10);g.quadraticCurveTo(21,17,19,23);g.quadraticCurveTo(16,26,13,23);g.quadraticCurveTo(11,17,16,10);F(g,'#b8a0e8',false);},
 });}
// recipe scrolls: a parchment with the set's coloured wax seal and its piece drawn small
for(const s of RC_SETS)for(const p of s.pieces){const pid=rcPid(s,p);ART[rcScroll(pid)]=g=>{
  g.beginPath();g.roundRect(5,6,22,20,2);F(g,'#efe0b8');for(const y of [5,25]){g.beginPath();g.roundRect(3,y,26,4,2);F(g,'#c8a870');}
  g.save();g.globalAlpha=.9;g.translate(5,7);g.scale(.55,.55);ART[pid](g);g.restore();
  g.beginPath();g.arc(23,22,4.4,0,7);F(g,s.mat[2]);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(23,22,2,0,7);g.fill();};}
const _diRC=drawItemIcon;drawItemIcon=function(g,id){const f=ART[id];if(!f)return _diRC.apply(this,arguments);g.save();try{f(g);}catch(e){}g.restore();};
for(const id in ART){delete ICON_CANVAS[id];delete ICON_CACHE[id];}}

/* ---- (v2.3.110, user request) more sigil slots on map-set gear, still rare ----
   1) Lucky Forge: every piece Brannoc forges rolls its slots. Usually 1, 18% two, 5% three, never fewer than 1.
   2) Map Prism: each map's boss (rarely its elites) can drop that map's Prism. At Brannoc it cuts one more slot into a
      piece of THAT map's set, up to 3. It only works on its own set, so other gear stays as it was (js/capital.js). */
const RC_SLOTMAX=3;
function rcLuckySlots(r=Math.random()){return r<.05?3:r<.23?2:1;}
{const _mk=rcMake;rcMake=function(pid){const pc=RC_PIECE[pid],had=new Set(P?P.inv.map(e=>e.uid):[]);const r=_mk.apply(this,arguments);
  try{const e=pc&&P&&P.inv.find(x=>x.id===pc.r[0]&&x.uid&&!had.has(x.uid));if(e){if(Array.isArray(e.s)){const n=rcLuckySlots();e.s=Array(n).fill(null);
    if(n>1){const nm=ITEMS[e.id].name;sfx('fanfare');fx.push({k:'ring',x:P.x,y:P.y,r:64,col:'#ffe27a',t0:now,dur:.9});
      if(typeof floatT==='function')floatT(P.x,P.y-60,rcT(`✨ Lucky forge! ${n} slots`,`✨ ตีโชคดี! ${n} ช่อง`),'#ffe27a',17);
      addLog(rcT(`✨ Lucky forge! Your ${nm} came out with ${n} sigil slots (usually 1).`,`✨ ตีโชคดี! ${nm} ของคุณได้ ${n} ช่องซิจิล (ปกติ 1 ช่อง)`),'l-rare');
      if(typeof save==='function')save();refreshPanel();}}}}catch(e){}
  return r;};}
const rcPrism=s=>'rcprism_'+s.id;
for(const s of RC_SETS){const nm=s.mat[0].split(' ')[0],zn=[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ');
  ITEMS[rcPrism(s)]={name:nm+' Prism',type:'etc',price:s.lv*40,/* (v2.3.179) was lv*400: loot sells for 2.5× its price, so a prism sold for 6,000-93,000 gold, far above anything else */col:s.mat[2],g:'◆',w:1,keep:true,rcPrism:s.id,
    desc:rcT(`A rare prism from the bosses of ${zn}. Brannoc uses it to cut one more sigil slot into a piece of the ${nm} set (up to ${RC_SLOTMAX}). Forge → Map Sets.`,
      `ปริซึมหายากจากบอสใน ${zn} บรานน็อคใช้เจาะช่องซิจิลเพิ่ม 1 ช่องให้อุปกรณ์ชุด ${nm} (สูงสุด ${RC_SLOTMAX} ช่อง) ตีเหล็ก → ชุดประจำแผนที่`)};}
// drops: bosses 5%, elites 0.5%
{const _kmP=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena,s=RC_ZONE[zoneId],d=m&&m.d;const r=_kmP.apply(this,arguments);
  if(mine&&s&&d&&P)try{if(Math.random()<(d.boss?.05:d.elite?.005:0)){dropLoot(m,rcPrism(s),{rare:true});
    if(typeof floatT==='function')floatT(m.x,m.y-56,rcT('◆ Prism!','◆ ปริซึม!'),s.mat[2],17);}}catch(e){}
  return r;};}
// your pieces of a set, worn or in the bag
function rcOwned(setId){const out=[];if(!P)return out;
  for(const k in P.eq||{}){const e=P.eq[k];if(e&&ITEMS[e.id]&&ITEMS[e.id].rcSet===setId&&Array.isArray(e.s))out.push({e,where:rcT('worn','สวมอยู่')});}
  for(const e of P.inv||[])if(e&&e.uid&&ITEMS[e.id]&&ITEMS[e.id].rcSet===setId&&Array.isArray(e.s))out.push({e,where:rcT('in bag','ในกระเป๋า')});return out;}
function rcFindUid(uid){for(const k in P.eq||{}){const e=P.eq[k];if(e&&e.uid===uid)return e;}return (P.inv||[]).find(e=>e&&e.uid===uid);}
PANEL_ACTS.rcprism=uid=>{uid=+uid;const e=P&&rcFindUid(uid),it=e&&ITEMS[e.id],s=it&&RC_SETS.find(x=>x.id===it.rcSet);if(!s)return;
  if(!rcAtSmith()){addLog(rcT('Brannoc cuts the slot at his anvil. Visit the Smithy in Hearthvale.','บรานน็อคเจาะช่องที่ทั่งของเขา ไปที่โรงตีเหล็กใน Hearthvale'),'l-bad');return;}
  if(e.s.length>=RC_SLOTMAX){addLog(rcT(`${it.name} already has ${RC_SLOTMAX} slots, the most it can hold.`,`${it.name} มี ${RC_SLOTMAX} ช่องแล้ว ซึ่งเป็นจำนวนสูงสุด`),'l-bad');return;}
  if(!invFind(rcPrism(s))){addLog(rcT(`You need a ${ITEMS[rcPrism(s)].name} from the bosses of that map.`,`ต้องมี ${ITEMS[rcPrism(s)].name} จากบอสของแผนที่นั้น`),'l-bad');return;}
  takeItem(rcPrism(s),1);e.s.push(null);sfx('fanfare');fx.push({k:'ring',x:P.x,y:P.y,r:56,col:s.mat[2],t0:now,dur:.8});
  if(typeof floatT==='function')floatT(P.x,P.y-60,rcT(`◆ ${e.s.length} slots!`,`◆ ${e.s.length} ช่อง!`),s.mat[2],17);
  addLog(rcT(`◆ Brannoc cut a new slot: your ${it.name} now has ${e.s.length} sigil slots.`,`◆ บรานน็อคเจาะช่องใหม่ให้แล้ว: ${it.name} ของคุณมี ${e.s.length} ช่องซิจิล`),'l-rare');
  if(typeof save==='function')save();refreshPanel();};
// the Map Sets page: the lucky odds, your pieces with their slots, and the prism button
{const _sh=rcSetHtml;rcSetHtml=function(s,ro){let h=_sh.apply(this,arguments);
  const pr=ITEMS[rcPrism(s)],have=typeof haveN==='function'?haveN(rcPrism(s)):0,own=ro?[]:rcOwned(s.id);
  let x=`<div class="ds rcluck">✨ ${rcT('Lucky forge: 18% for 2 slots, 5% for 3.','ตีโชคดี: 18% ได้ 2 ช่อง, 5% ได้ 3 ช่อง')} ◆ ${esc(pr.name)}${rcT(': a rare boss drop, adds a slot (up to 3).',': ดรอปหายากจากบอส เพิ่ม 1 ช่อง (สูงสุด 3)')}${ro?'':` · ${rcT('you have','คุณมี')} <b>${have}</b>`}</div>`;
  if(own.length)x+=own.map(({e,where})=>{const n=e.s.length,full=n>=RC_SLOTMAX;
    return `<div class="row rcown">${icon({id:e.id})}<div class="grow"><div class="nm">${esc(itemName(e))}</div><div class="ds">${'◆'.repeat(n)}${'◇'.repeat(RC_SLOTMAX-n)} ${n} ${rcT(n>1?'slots':'slot',n>1?'ช่อง':'ช่อง')} · ${esc(where)}</div></div>`+
      `<button class="btn small" data-act="rcprism" data-arg="${e.uid}" ${full||!have?'disabled':''}>${full?rcT('Max','สูงสุด'):rcT('◆ Add slot','◆ เพิ่มช่อง')}</button></div>`;}).join('');
  return h.replace(/(<div class="rcbonus">[\s\S]*?<\/div><\/div>)/,'$1'+x);};}
(()=>{const st=document.createElement('style');st.textContent=`#panel .rcluck{margin:4px 0 6px;color:#ffe9a8}#panel .rcown{background:rgba(255,226,122,.06);border-radius:10px}#panel .rcown .ds{letter-spacing:.5px}#panel .rcslot{display:flex;align-items:center;gap:3px;margin:3px 0 2px;font-size:12px}#panel .rcslot i{width:11px;height:11px;border-radius:2px;border:1.5px solid #e8c98a;box-sizing:border-box}#panel .rcslot i.on{background:#ffcf4a;border-color:#ffe9a0}#panel .rcslot em{font-style:normal;margin-left:4px;color:#e8d6b0}`;document.head.appendChild(st);})();
// a prism picture: a cut crystal in the set's colour with a rainbow glint
{const _diP=drawItemIcon;drawItemIcon=function(g,id){const it=ITEMS[id];if(!it||!it.rcPrism)return _diP.apply(this,arguments);const s=RC_SETS.find(x=>x.id===it.rcPrism),c=s.mat[2];
  g.save();try{const gr=g.createRadialGradient(16,16,2,16,16,16);gr.addColorStop(0,c+'aa');gr.addColorStop(1,c+'00');g.fillStyle=gr;g.fillRect(0,0,32,32);
    const P4=[[16,3],[26,12],[16,29],[6,12]];g.beginPath();P4.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#241810';g.lineWidth=1.5;g.stroke();
    g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(16,3);g.lineTo(26,12);g.lineTo(16,12);g.closePath();g.fill();
    g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.moveTo(16,12);g.lineTo(26,12);g.lineTo(16,29);g.closePath();g.fill();
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.9;g.beginPath();g.moveTo(6,12);g.lineTo(26,12);g.moveTo(16,3);g.lineTo(16,29);g.stroke();
    const rb=['#ff6a7a','#ffd84a','#6aff9a','#6ad0ff'];rb.forEach((col,k)=>{g.strokeStyle=col;g.lineWidth=1.3;g.beginPath();g.moveTo(26,12+k*1.6);g.lineTo(31,14+k*2.4);g.stroke();});
    g.fillStyle='#fff';g.beginPath();g.arc(11,9,1.5,0,7);g.fill();}catch(e){}g.restore();};
  for(const s of RC_SETS){delete ICON_CANVAS[rcPrism(s)];delete ICON_CACHE[rcPrism(s)];}}
