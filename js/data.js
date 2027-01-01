"use strict";
/* ================= constants & data ================= */
const VERSION='2.3.827';
// what players read on the update button and in the chat after updating (js/update.js). Newest first, 1-3 short lines a
// version, strict JSON: [version, [Thai lines], [English lines]]. Players who skipped versions see the newest lines of those too.
const WHATSNEW=[
["2.3.827",["คู่มือสัตว์เลี้ยงบอกท่าช่วยของแต่ละตัวแล้ว ว่าทำอะไร แรงแค่ไหน และใช้ทุกกี่วินาที"],["The pet guide now shows each pet's move: what it does, how strong and how often"]],
["2.3.826",["Grey Lupe, Glassfang Lynx และ Magma Hound เปลี่ยนรูปร่างชัดขึ้นที่ Lv 5 และ 10"],["Grey Lupe, Glassfang Lynx and Magma Hound change shape much more at Lv 5 and 10"]],
["2.3.825",["สัตว์เลี้ยงใหม่ 6 ชนิดจากแผนที่ระดับสูง และเปลี่ยนรูปร่างที่ Lv 5 กับ 10","แต่งตัวให้สัตว์เลี้ยงได้ 8 แบบ คนรอบข้างเห็นด้วย","ลูบหัวได้ เปิดให้อาหารเองได้ และแต่ละชนิดมีท่านอนของตัวเอง"],["Six new pets from the higher maps, and every pet changes shape at Lv 5 and 10","Dress your pet up in eight ways that everyone can see","Pet it, let it feed itself, and see each kind sleep in its own way"]],
["2.3.824",["คอกสัตว์เลี้ยง: เลี้ยงได้รวม 5 ตัว สลับตัวที่พาเดินได้ในหน้าต่างสัตว์เลี้ยง","ตัวที่พักในคอกไม่หิว และเก็บชื่อ เลเวล กับสายสัมพันธ์ของมันไว้"],["Pet stable: keep five companions and swap the one beside you in the pet window","Resting pets do not get hungry and keep their name, level and bond"]],
["2.3.823",["สัตว์เลี้ยงที่หยุดเดินหันมามองเจ้าของแล้ว และท่าหมุนตัวหมุนจริงรอบตัว","Frost Wisp หันได้ครบ 8 ทิศเหมือนสัตว์เลี้ยงตัวอื่น"],["A resting pet looks at its owner again, and the Spin trick really spins","The Frost Wisp now turns all 8 ways, like the other pets"]],
["2.3.822",["หน้าต้นไม้สกิล: เส้นโยงสกิลไม่ทับกล่องรายละเอียดแล้ว","ปุ่ม ✕ ไม่ทับปุ่มสัญลักษณ์แล้ว"],["Skill tree: the lines no longer run over the details card","The ✕ no longer covers the Key button"]],
["2.3.821",["นั่งพักและขี่สัตว์ หันได้ครบ 8 ทิศแล้ว ทุกอาชีพ ทุกสัตว์ขี่","สัตว์ขี่หยุดแล้วหันค้างทางที่เดินมา ไม่บิดกลับไปมุมเดิม"],["Sitting and riding now face all 8 directions, for every job and every mount","A mount that stops keeps facing the way it was going"]],
["2.3.820",["ตัวละครทุกอาชีพหันได้ครบ 8 ทิศแล้ว ทั้งยืน เดิน ร่ายเวท ยิงธนู และฟัน","ทุกอาชีพสายประชิดมีท่าฟันของตัวเอง อาชีพละ 3 ท่าสลับกันไป","หมวก แว่น หน้ากาก และผ้าพันคอ หันตามหัวครบทุกทิศด้วย"],["Every job now faces all 8 ways: standing, walking, casting, shooting and swinging","Every close-combat job swings its own way, three moves in turn","Hats, glasses, masks and scarves turn with the head too"]],
  ["2.3.819",["ท่าตีใหม่ของ Novice: ง้างแขนจริง หวด 3 ท่าสลับกัน และหันครบ 4 ทิศชัดขึ้น"],["New Novice attacks: a real wind-up, three swings in turn, and a clearer turn to each side"]],
  ["2.3.818",["มงกุฎฟรี Sigilheart Crown รับได้ถึง 31 มกราคมแล้ว! แตะ 🎉 ด้านบนจอ"],["The free Sigilheart Crown now stays until 31 January. Tap 🎉 at the top"]],
  ["2.3.817",["เปิดเกมอีกครั้ง กลับเข้าฮีโร่เดิมทันที ไม่ต้องผ่านหน้าแรก"],["Open the game again and you are straight back on your hero, without the first page"]],
  ["2.3.816",["ผู้เล่นใหม่: ลูกศรสีทองที่พื้นนำทางไปทีละก้าว อ้อมบ้านและน้ำให้ แบบเดียวกับในกิลวอร์"],["New players: a gold arrow on the ground leads the way round houses, as in the guild war"]],
  ["2.3.815",["เกมลื่นขึ้น โดยเฉพาะแผนที่หญ้าเยอะ และหน้าวันนี้ สกิล เควส เปิดเร็วขึ้น","ตลาด: หมวดของอยู่ด้านซ้ายเหมือนร้านค้า และเห็นช่องซิกิลทั้งในตลาดและกระเป๋า","ถือมือถือแนวนอน ป้ายบุกเมืองไม่ทับปุ่มขี่ นั่ง และออโต้แล้ว"],["Smoother play, above all in grassy maps; Today, Skills and Quests open faster","Market: kinds on the left like the shop; sigil slots show there and in the bag","Phone held sideways: the attack sign no longer covers Ride, Sit and Auto"]],
  ["2.3.814",["ไอคอนเมนู ปุ่ม และแท็บใหม่ทั้งชุด เข้ากับเกมและเหมือนกันทุกมือถือ","ทางเดินในเมือง Hearthvale และ Aurelmark ปูหินเต็ม ไม่มีแถบหญ้าขวางแล้ว"],["New icons for the menu, buttons and tabs: one set, the same on every phone","Paved walkways in Hearthvale and Aurelmark: no more strips of grass across them"]],
  ["2.3.813",["ไอคอนไอเทมสวยขึ้นทั้งเกม: อาวุธ เกราะ รองเท้า ยา และของดรอป"],["Prettier item icons in the whole game: weapons, armour, boots, potions and loot"]],
  ["2.3.812",["ในแอป แตะหน้าจอครั้งแรกแล้วเกมเต็มจอจริง ไม่มีแถบดำด้านบน"],["In the app, the first tap fills the whole screen: no black strip at the top"]],
  ["2.3.811",["แก้ภาพในเกมเบลอค้างบนมือถือบางรุ่น โดยเฉพาะจอ 90 Hz"],["Fixed the world staying blurry on some phones, above all those with a 90 Hz screen"]],
  ["2.3.810",["เล่นกับเพื่อนลื่นขึ้น เห็นเพื่อนเดินใกล้ตำแหน่งจริงมากขึ้น ไม่ตามหลัง","คนเยอะก็ลื่นขึ้น เครื่องวาดผู้เล่นคนอื่นเบาลงมาก"],["Smoother with friends: you see them much closer to where they really are","Crowds run smoother: other players are much lighter to draw"]],
  ["2.3.809",["เมืองหลวง Aurelmark กลายเป็นเมืองปราสาทหิน สร้างใหม่ทุกหลัง อยู่ที่เดิมทุกหลัง"],["Aurelmark is a stone castle town now: every building built anew, each where it was"]],
  ["2.3.808",["Hearthvale กลายเป็นหมู่บ้านเห็ด อาคารทั้ง 11 หลังสร้างใหม่หมด อยู่ที่เดิมทุกหลัง"],["Hearthvale is a mushroom village now: all 11 buildings built anew, each where it was"]],
  ["2.3.807",["ปราบมอนครบ 15 ชนิด รับสมุดความรู้ฟรีจาก Oren ไว้เปิดค้นข้อมูลได้ทุกที่","ปักหมุด 📌 ของที่กำลังหา แล้วดูได้ว่าดรอปจากตัวไหน แผนที่ไหน"],["Defeat 15 kinds of monster and Oren gives you a Notebook to read anywhere","Pin 📌 what you are looking for and see who drops it, and where"]],
  ["2.3.806",["เมือง Hearthvale และ Aurelmark ปูพื้นใหม่ มีสวนดอกไม้ และเข้าเมืองเร็วขึ้น","อาคารทุกหลังในสองเมืองสวยขึ้น หลังคา กำแพง และแสงเงาใหม่"],["Hearthvale and Aurelmark: new streets and flower gardens, and quicker to enter","Every building in both towns looks nicer: new roofs, walls and light"]],
  ["2.3.805",["ซิกิล The Gate Warden มีพลัง ★ ปิดประตู: ยิ่งโดนมอนรุม ยิ่งรับความเสียหายน้อยลง"],["The Gate Warden Sigil gets a ★ power: the more monsters near you, the less you are hurt"]],
  ["2.3.804",["หน้าแรกไม่ค้างแล้วถ้าแตะตอนกำลังโหลด และกดเล่นครั้งเดียวก็เข้าเลย"],["No more freeze if you tap while the game is loading, and one press on Play is enough"]],
  ["2.3.803",["หน้าสวมใส่มีกล่องใหม่ รวมพลังทั้งหมดจากซิกิลที่ใส่อยู่ และบอกว่าพลัง ★ ซ้อนได้กี่เท่าแล้ว"],["Equipment has a new box: all the power from your sigils, and how far each ★ has stacked"]],
  ["2.3.802",["วาดชาวเมืองและ NPC ใหม่ทุกคน แต่งตัวและถือของตามอาชีพของตัวเอง"],["Every townsperson and NPC drawn anew, dressed for their trade"]],
  ["2.3.801",["วาดสัตว์ขี่ใหม่ครบ 4 ตัว: Meadow Hopper, Grey Lupe, Aurel Stag, Emberdrake"],["All 4 mounts drawn anew: Meadow Hopper, Grey Lupe, Aurel Stag, Emberdrake"]],
  ["2.3.800",["บอส Lv 50 ขึ้นไปและบอสโลก เดินต่อได้แม้โดนยิงรัวๆ (สตันและแช่แข็งยังใช้ได้)"],["Bosses of Lv 50+ and world bosses keep walking while hit (stun and freeze still work)"]],
  ["2.3.799",["มอนสเตอร์ 6 ตัวใน Barrow Deeps ทั้ง 2 ชั้น วาดใหม่"],["6 monsters of the Barrow Deeps, both floors, have a new look"]],
  ["2.3.798",["มอนสเตอร์ 10 ตัวใน Sunken Grotto ทั้ง 3 ชั้น วาดใหม่"],["10 monsters of the Sunken Grotto, all 3 floors, have a new look"]],
  ["2.3.797",["มอนสเตอร์ 8 ตัวใน Stormcrown Peaks และ Starfall Expanse วาดใหม่"],["8 monsters of Stormcrown Peaks and Starfall Expanse have a new look"]],
  ["2.3.796",["มอนสเตอร์ 8 ตัวใน Skyreach Glacier และ Duskwood วาดใหม่"],["8 monsters of Skyreach Glacier and Duskwood have a new look"]],
  ["2.3.795",["มอนสเตอร์ 10 ตัวใน Molten Depths B2–B3 และ Cinder Caldera วาดใหม่"],["10 monsters of Molten Depths B2–B3 and Cinder Caldera have a new look"]],
  ["2.3.794",["มอนสเตอร์ 9 ตัวใน Mirelight Fen และ Molten Depths B1 วาดใหม่"],["9 monsters of Mirelight Fen and Molten Depths B1 have a new look"]],
  ["2.3.793",["มอนสเตอร์ 9 ตัวใน Saltspray Coast และ Hollowmoor วาดใหม่"],["9 monsters of Saltspray Coast and Hollowmoor have a new look"]],
  ["2.3.792",["มอนสเตอร์ 8 ตัวใน Tidewater Isle และ Ashfall Barrens วาดใหม่","มอนสเตอร์ 9 ตัวใน Frostpeak Pass และ Crystal Steppe วาดใหม่"],["8 monsters of Tidewater Isle and Ashfall Barrens have a new look","9 monsters of Frostpeak Pass and the Crystal Steppe too"]],
  ["2.3.791",["เปิดเกมครั้งแรกไวขึ้นมาก หน้าแรกขึ้นทันทีและกดเล่นได้เลย","มือถือที่ช้าสะดุดน้อยลงตอนเพิ่งเข้าแมพ เช่น Thornveil Jungle","มอนสเตอร์ 4 ตัวในเหมือง Quarry วาดใหม่"],["The first visit opens much faster: the first page is there at once","Slow phones stutter less on entering a map such as Thornveil Jungle","4 Quarry monsters have a new look"]],
  ["2.3.790",["มอนสเตอร์ 14 ตัววาดใหม่: Redrock Canyon, Mossdeep B3, Emberkeep 1F, Crypt และ Jungle","เพิ่มคำอธิบายตราบอสในหน้าของบอสและหน้าวิธีเล่น: ติดตัวละคร ไม่อยู่ในกระเป๋า"],["14 monsters redrawn: Redrock Canyon, Mossdeep B3, Emberkeep 1F, Crypt and Jungle","Boss Marks explained in Boss gear and How to play: they stay on your hero"]],
  ["2.3.789",["มอนสเตอร์ 8 ตัวของ Old Aurel Ruins และ Eaglecrest Crags วาดใหม่"],["The 8 monsters of Old Aurel Ruins and Eaglecrest Crags redrawn"]],
  ["2.3.788",["คริติคอลใส่บอสโลกมีเพดาน 50-60% แล้ว เหมือนบอสธรรมดา"],["Critical hits on world bosses are now capped at 50-60%, like other bosses"]],
  ["2.3.787",["บอสโลกตีโดนอย่างน้อย 45-55% แล้ว หลบได้ไม่หมดเหมือนบอสธรรมดา"],["World bosses now land at least 45-55% of their blows, like other bosses"]],
  ["2.3.786",["บอสโลกเก่งขึ้น: Dune Tyrant Lv 60 และ Rimeheart Colossus Lv 90 ย้ายไปแมพใหม่","HP ของบอสโลกเพิ่มตามจำนวนคนที่ช่วยตี มาคนเดียวก็ล้มได้ถ้าแข็งแกร่งพอ","ของบอสโลกใหม่ 9 ชิ้น รวมอาวุธ Lv 90 ครบ 6 ชนิด ดรอปหรือใช้ตราไปตีเอง"],["Stronger world bosses in new places: Dune Tyrant Lv 60, Rimeheart Colossus Lv 90","A world boss's HP grows with the number of fighters; the strong can win alone","9 new world boss pieces, with a Lv 90 weapon of all 6 kinds: drops, or forge with marks"]],
  ["2.3.785",["อาวุธบอสใหม่ 2 ชิ้นจาก Voltaris the Tempest Roc: กระบองและมีดสั้น Lv 88"],["Two new boss weapons from Voltaris the Tempest Roc: a mace and a dagger, Lv 88"]],
  ["2.3.784",["มอนสเตอร์ 8 ตัวของ Ashen Dunes และ Mossdeep Caverns B2 วาดใหม่","ร้านค้าไม่รับซื้อ Tongs Shard และ Sigil Tongs แล้ว จะได้ไม่เผลอขาย ยังขายที่กระดานตลาดได้","หน้ารถเข็นและหน้าตีของบอสบอกแผนที่ของบอส กระดานตลาดใส่ราคาต่อชิ้นได้"],["The 8 monsters of Ashen Dunes and Mossdeep Caverns B2 redrawn","Shops no longer buy Tongs Shards or Sigil Tongs, so none go by mistake (Market Board does)","Cart and boss gear pages name each boss's map; the Market Board takes a price per piece"]],
  ["2.3.783",["มอนสเตอร์ 7 ตัวของ Pinewatch Ridge และ Mossdeep Caverns B1 วาดใหม่"],["The 7 monsters of Pinewatch Ridge and Mossdeep Caverns B1 redrawn"]],
  ["2.3.782",["มอนสเตอร์ 8 ตัวของ Old Orchard และ Thornmere Wilds วาดใหม่"],["The 8 monsters of Old Orchard and Thornmere Wilds redrawn"]],
  ["2.3.781",["มอนสเตอร์ 8 ตัวของ Amberfield Hollow และ Hollowbrook Glen วาดใหม่"],["The 8 monsters of Amberfield Hollow and Hollowbrook Glen redrawn"]],
  ["2.3.780",["มอนสเตอร์ 8 ตัวของ Mistfall Vale และ Reedwater Marsh วาดใหม่ และเบาเครื่องกว่าเดิม"],["The 8 monsters of Mistfall Vale and Reedwater Marsh redrawn, and lighter to draw"]],
  ["2.3.779",["มอนสเตอร์ 8 ตัวของ Goldleaf Downs และ Bramblewind Hills วาดใหม่ และเบาเครื่องกว่าเดิม"],["The 8 monsters of Goldleaf Downs and Bramblewind Hills redrawn, and lighter to draw"]],
  ["2.3.778",["มอนสเตอร์ Whispering Woods วาดใหม่ 5 ตัว: Thornling Grey Lupe Mushcap Barkling Webspinner","ลื่นขึ้นเวลามีผู้เล่นอยู่ใกล้กันหลายคน และฉากสู้บอสวาดเบาลง"],["Whispering Woods redrawn: Thornling, Grey Lupe, Mushcap, Barkling and Webspinner","Smoother with many players close together, and boss fights are lighter to draw"]],
  ["2.3.777",["มอนสเตอร์ 13 ตัวของแมพรอบเมืองวาดใหม่ หน้าตาชัด หันได้ทุกทิศ เงาพอดีตัว"],["The 13 monsters of the maps round the town redrawn: clear faces, seen from every side"]],
  ["2.3.776",["ตัวละครวาดใหม่ทั้งเกม: Novice และครบ 30 อาชีพ หน้าใหม่ ผม 12 ทรง ชุดประจำอาชีพ","ท่านั่ง ท่าขี่ สีย้อมชุด และหมวกที่มีอยู่ ใช้กับแบบใหม่ได้ครบ"],["Every hero redrawn: Novice and all 30 jobs, with new faces, 12 hairstyles and outfits","Sitting, riding, your outfit dyes and hats all work with the new look"]],
["2.3.775",["บอสทุกตัว: เส้นขอบบางลง และปรับขนาดให้สมดุลกัน ไม่ใหญ่เกินไป"],["All bosses: thinner outlines, and sizes balanced so none is too big"]],
["2.3.774",["วาดบอสใหม่อีก 4 ตัว: Rimeheart Colossus, Reef Matriarch, Geode Colossus, Mire Matriarch"],["4 more bosses drawn anew: Rimeheart, Reef Matriarch, Geode Colossus, Mire Matriarch"]],
["2.3.773",["วาดบอสใหม่อีก 4 ตัว: Ashen Warlord, Rustbound Foreman, Queen Orchidra, Frost Matron"],["4 more bosses drawn anew: Ashen Warlord, Rustbound Foreman, Queen Orchidra, Frost Matron"]],
["2.3.772",["วาดบอสใหม่อีก 4 ตัว: Fallen Paladin, Dune Tyrant, Gloomcap King และ Canyon Tyrant"],["4 more bosses drawn anew: Fallen Paladin, Dune Tyrant, Gloomcap King, Canyon Tyrant"]],
["2.3.771",["วาดบอสใหม่ 8 ตัว: Harvest Matron, Thornmother, Glen Keeper, Gnarled Elder","Old Gnarlroot, Scarab Queen, Elder Antlerking และ Skyclaw ความยากเท่าเดิม"],["8 bosses drawn anew: Harvest Matron, Thornmother, Glen Keeper, Gnarled Elder","Old Gnarlroot, Scarab Queen, Elder Antlerking and Skyclaw, as hard as before"]],
["2.3.770",["วาดบอสใหม่ 8 ตัว: Hopper Chieftain, Old Hornback, Old Woolhorn, Greymane Alpha","Grand Scarecrow, Bramble Warden, Mother of Mists และ Marsh Hag ความยากเท่าเดิม"],["8 bosses drawn anew: Hopper Chieftain, Old Hornback, Old Woolhorn, Greymane Alpha","Grand Scarecrow, Bramble Warden, Mother of Mists and Marsh Hag, as hard as before"]],
["2.3.769",["ผู้ทดสอบแอป Android: ถ้าเปิดเกมในเบราว์เซอร์ จะมีปุ่มพาไปเปิดในแอป"],["Android app testers: playing in the browser now shows a button that opens the app"]],
["2.3.768",["วาดบอสใหม่ 5 ตัว: The Pale Regent, The Hollow King, The Barrow Queen","และบอสทะเล Kraken Matron กับ Tide Leviathan"],["5 bosses drawn anew: The Pale Regent, The Hollow King, The Barrow Queen","and two from the sea: Kraken Matron and Tide Leviathan"]],
["2.3.767",["วาดบอสใหม่อีก 3 ตัว: Ash Colossus, The Gate Warden และ Voltaris ความยากเท่าเดิม"],["Three more bosses drawn anew: Ash Colossus, The Gate Warden, Voltaris. Same difficulty."]],
["2.3.766",["วาดบอสใหม่ 4 ตัว: Cinder Wyrm, Hrimfang, Ignarok และ Astrael ความยากเท่าเดิม"],["Four bosses drawn anew: Cinder Wyrm, Hrimfang, Ignarok and Astrael. Same difficulty."]],
["2.3.765",["ใหม่: แต่งรถเข็นชั้นยอดที่ช่างตีเหล็ก มี 6 สี ของตกแต่ง 5 แบบ และทรงฟักทอง น้ำแข็ง มังกร","ลองแบบก่อนจ่ายได้ ปลดล็อกแล้วเปลี่ยนได้ฟรีตลอด ความจุรถเท่าเดิม"],["New: dress up your Grand Cart at a smith: 6 colours, 5 ornaments, 3 special shapes","Try anything on first. Once unlocked, changing is free. Carts hold the same as before"]],
["2.3.764",["หมุดและลูกศรพาไปเปลี่ยนอาชีพก่อนเสมอ แม้จะรับเควสอื่นระหว่างทาง"],["The pin and arrow always lead to your job change first, even if you take other quests"]],
["2.3.763",["หน้าเลือกอาชีพใหม่: แต่ละอาชีพมีท่ายืนและหมวกของตัวเอง เห็นครบในจอเดียว","แก้รูปมอนสเตอร์ที่บางครั้งหายไปบนมือถือ เช่น ในสถานีเดินทาง"],["Choosing a job: each one has its own pose and headpiece, all six fit on a phone","Fixed monster pictures that sometimes went missing on phones, as at the Waystation"]],
["2.3.762",["ใหม่: เจาะช่องซิกิลให้ของบอสได้ถึง 4 ช่อง ด้วยตราและวัตถุดิบของบอสตัวนั้น","ของใหม่มีสูงสุด 3 ช่อง ของบอสดรอป 1-3 ช่อง ตีเองได้ 2 ของ 4 ช่องเดิมเก็บไว้ได้","ถอด Radiant และซิกิลบอสต้องใช้ Sigil Tongs หลอมที่ช่างแกร์โรว์ใน Aurelmark"],["New: cut sigil slots into boss gear, up to 4, with that boss's marks and materials","New finds: 3 slots at most. Boss gear drops with 1-3, forged with 2. Old 4s stay","Taking out Radiant or boss sigils now needs Sigil Tongs, smelted by Garrow in Aurelmark"]],
["2.3.761",["ของบอสที่ตีเอง ได้ช่องซิกิลมากกว่าปกติ 2 ช่องแน่นอน (ตราและวัตถุดิบเท่าเดิม)","ภาษาไทยครบขึ้น: ล็อกอิน แชท คำสั่ง ป้ายตึก และข้อความแจ้งเตือน","หอปลุกพลังย้ายไปข้างกำแพงตะวันตก ไม่บังโรงหลอมซิกิล ช่างดอร์นกลับมายืนที่เดิม"],["Boss gear you forge always has 2 more sigil slots than usual (same marks and materials)","Thai mode: login, chat, command and notice messages and building signs are in Thai","The Hall of Awakening moved to the west wall; Dorn is back at the Sigil Forge door"]],
["2.3.760",["คนที่สมัครทดสอบแอป Android เกมจะเด้งบอกเมื่อแอปพร้อมให้โหลด","ทีมงานเห็นว่าผู้เล่นใหม่ติดตรงไหนก่อนเริ่มเล่น เพื่อช่วยแก้ (ไม่เก็บสิ่งที่พิมพ์)"],["Signed up to test the Android app? The game tells you when it is ready to install","The team can see where new players get stuck before playing (never what is typed)"]],
["2.3.759",["แท็บ ของบอส เลือกหมวดได้แล้ว: อาวุธ เกราะ หัว เครื่องประดับ รองเท้า และเฉพาะที่ใส่ได้","เลือกใช้รถเข็นคันไหนก็ได้ที่สร้างแล้ว ทุกคันจุเท่าคันที่ดีที่สุด","แก้: ล้อรถเข็นดูเหมือนหมุนถอยหลังตอนเดิน"],["The Boss gear tab now has kinds to pick: weapon, armour, head and more, or only what fits","Pull any cart you have built; each holds as much as your best one","Fixed: cart wheels seemed to turn backwards while walking"]],
["2.3.758",["ใหม่: ล้มบอสได้ตราแน่นอนทุกครั้ง สะสมครบแล้วคราฟต์ของบอสได้ที่โรงตีเหล็ก","ใหม่: ซิกิลชนิดเดียวกัน 5 ใบ แลกเป็น Radiant ของชนิดนั้นแน่นอน ที่โรงหลอมซิกิล","กระดานบอสในหน้าวันนี้โชว์จำนวนตราของบอสแต่ละตัว"],["New: every boss you beat gives a mark. Collect enough to forge its gear at the Smithy","New: 5 of the same sigil make its Radiant, guaranteed, at the Sigil Forge","The boss board in Today shows your marks for each boss"]],
["2.3.757",["ทีมงานเห็นประเภทเครื่องของคนที่ออนไลน์อยู่ เพื่อช่วยแก้ปัญหาได้ตรงจุด (ไม่บันทึกไว้)"],["The team can see what kind of device online players use, to help with problems (not saved)"]],
["2.3.756",["ปรับหน้าต่างทดสอบแอป Android ให้ทีมงานเชิญผู้ทดสอบได้เร็วขึ้น"],["The Android test window now helps the team invite testers faster"]],
["2.3.755",["แอปทดสอบ Android เปิดแล้ว! ลงทะเบียนและกดเข้าร่วมได้ที่ Scout Nova ใน Hearthvale"],["The Android test is open! Sign up and join through Scout Nova in Hearthvale"]],
["2.3.754",["มือถือแรมน้อยเล่นลื่นขึ้น ทั้งในเมืองและตอนสู้ ภาพหน้าตาเหมือนเดิม"],["Smoother on phones with little memory, in town and in fights. It looks the same"]],
["2.3.753",["แก้: ปุ่มยกเลิกบนการ์ดของในร้านกดได้แล้ว แม้เงินไม่พอหรือของหนักเกิน","แก้: ลากเล็งสกิลค้างเมื่อล้มหรือเปลี่ยนแมประหว่างลาก"],["Fixed: Cancel on a shop card works when you lack the gold or it is too heavy","Fixed: skill aiming no longer sticks if you fall or change map while dragging"]],
["2.3.752",["ผู้เล่นใหม่: การ์ดก้าวแรกให้สู้ในทุ่งจนถึงเลเวล 3 ก่อน แล้วค่อยกลับเมือง"],["New players: the first tips keep you fighting to Lv 3 before the walk back to town"]],
["2.3.751",["ป้ายออนไลน์ด้านบนแสดงแค่ช่องและความเร็วเน็ต ไม่แสดงจำนวนคนแล้ว"],["The online badge now shows just your channel and connection speed, not a player count"]],
["2.3.750",["มือใหม่มีสกิลโจมตี “หวดสุดแรง” ตั้งแต่ต้น ไม่ใช้แต้มสกิล แรงขึ้นเองตามเลเวลอาชีพ","ลองเล่นได้ทั้ง 6 อาชีพ อาชีพละ 2 นาที ก่อนตัดสินใจเลือก"],["Novices start with an attack skill, Brave Blow. No points needed, it grows by itself","Try any of the six jobs for 2 minutes before you choose one"]],
["2.3.749",["Google Play เร็วๆ นี้ มงกุฎฟรีถึง 9 ม.ค. และ EXP x2 วันที่ 9-15 ม.ค. ยังเหมือนเดิม","มี NPC รับสมัครผู้ทดสอบแอป Android ที่ Hearthvale บอกวิธีให้ทีละขั้น"],["Google Play: coming soon. Free crown until 9 Jan and double EXP 9-15 Jan are unchanged","Meet Scout Nova in Hearthvale: sign up to test the Android app, step by step"]],
["2.3.748",["บัฟจากซิกิลบอสโชว์ในแถวบัฟแล้ว พร้อมจำนวนสแต็ก แตะดูได้ว่าบวกเท่าไร"],["Boss sigil buffs now show in the buff row with their stacks; tap to see what they add"]],
["2.3.747",["ตัวละครในหน้าแรกใส่หมวกประจำอาชีพแล้ว"],["The heroes on the first page now wear their job's headpiece"]],
["2.3.746",["หน้าแรกสำหรับคนใหม่ มีปุ่ม \"เล่นเลย\" กดแล้วสร้างตัวละครได้ทันที ไม่ต้องสมัคร"],["New players get a \"Play now\" button on the first page, no sign-up needed"]],
["2.3.745",["ตัวละครทุกอาชีพมีแสงเงา ดูมีมิติขึ้น ชุดและท่าทางเหมือนเดิม"],["Heroes of every job now have light and shadow, with the same outfits and moves"]],
["2.3.744",["ข้ามแมพบนเครื่องที่โหลดช้า จะมีหน้าโหลดบอกชื่อแมพ แทนจอค้าง"],["Slow phones now see a loading page when changing maps, instead of a frozen screen"]],
["2.3.743",["หน้าถอดซิกิลบอกแล้วว่าโบนัสไหนเกินเพดาน และแต่ละใบเพิ่มให้จริงเท่าไร"],["The Take out page shows bonuses past their limit, and what each sigil really adds"]],
["2.3.742",["เอฟเฟกต์ใหม่ตอนถอดซิกิลที่ช่างซิกิลดอร์น"],["New effect when Sigilwright Dorn takes a sigil out"]],
["2.3.741",["แก้แล้ว: ถอดซิกิลได้ใบจากอุปกรณ์ชิ้นที่กดเสมอ","ซิกิลที่ถูกย้ายไปรถเข็นตอนเข้าเกม มีข้อความบอกชื่อในแชท"],["Fixed: a sigil always comes out of the piece you tapped","Sigils moved to your cart when you log in are now named in the chat"]],
["2.3.740",["ถอดซิกิลได้แล้ว! ไปหาช่างซิกิลดอร์นที่เมืองหลวง จ่ายโกลด์แล้วได้ซิกิลคืนเข้ากระเป๋า"],["Sigils can be taken out of gear: Sigilwright Dorn in the capital does it for gold"]],
["2.3.739",["เปิดเกมตอนกำลังอัปเดตพอดี เกมจะรอแล้วโหลดต่อเอง ไม่ค้างที่หน้าโหลด"],["Opening the game during an update: it now waits and loads by itself"]],
["2.3.738",["คลัง: ใต้ซิกิลแต่ละใบบอกค่าสถานะแล้ว ไม่ต้องเอาออกมาดูทีละใบ","แตะของในคลังเพื่อดูรายละเอียดก่อน แล้วค่อยกดฝากหรือเอาออก"],["Storage: every sigil tile now says what it gives, no need to take it out","Tap an item in Storage to see its card first, then Store or Take"]],
["2.3.737",["ป้ายข่าวสารที่ประตูเมืองบอกแล้วว่าแต่ละเวอร์ชันมีอะไรใหม่"],["The news board at the city gate now lists what is new in every version"]],
["2.3.736",["แบกของได้มากขึ้นทุกอาชีพ: น้ำหนักเพิ่ม +10 ต่อเลเวล","หอคอยซิกิล: มีปุ่ม \"ออก\" ชัดเจน และเลือกพอแค่นี้ระหว่างชั้นได้"],["Every job carries more: weight limit +10 for each level","Sigil Spire: a clear Leave button, and you can stop between floors"]],
["2.3.735",["บอร์ดของเรน: ข้อความใช้พื้นที่เต็มหน้า ไม่ถูกตัดครึ่งแล้ว"],["Wren's board: notes use the whole window and are no longer cut off"]],
["2.3.734",["แก้แล้ว: บอสและมอนสเตอร์ดรอปแค่ลูกกวาดหลังเซิร์ฟเวอร์รีสตาร์ท"],["Fixed: bosses and monsters dropped only candy after a server restart"]],
["2.3.733",["ใหม่! มอนสเตอร์บุก Hearthvale ทุกวัน 12:30, 18:30 และ 21:00 น.","สู้ด้วยกันได้ทุกเลเวลตั้งแต่ Lv 10 ปกป้องหัวใจเมือง 5 ระลอก","ทุกคนที่ช่วยได้หีบ ยิ่งช่วยมากหีบยิ่งดี"],["New! Monsters attack Hearthvale daily at 12:30, 18:30 and 21:00 (Thai time)","Any level from Lv 10 can fight together: protect the Heart for 5 waves","Everyone who helps gets a chest, and helping more earns a better one"]],
["2.3.732",["หอคอยซิกิลมันส์ขึ้น: ฝูงมอนสเตอร์ แชมเปี้ยน ห้องสมบัติ และพรใหม่ 3 อย่าง","มอนสเตอร์ในหอคอยดรอปของแล้ว และมีหีบบอสชั้นละ 1 หีบทุกวัน","ร้านแลกเหรียญ: แตะที่ของเพื่อดูรายละเอียดและจำนวนช่อง"],["The Spire is livelier: hordes, champions, treasure rooms and 3 new blessings","Monsters in the Spire drop items now, and each boss floor has a daily chest","Coin shop: tap an item to see its details and slots"]],
["2.3.731",["หอคอยซิกิลมีตัวตึกใน Hearthvale แล้ว! มองหายอดคริสตัลข้างลานน้ำพุ แตะที่ตึกได้เลย"],["The Sigil Spire now has its own tower in Hearthvale: look for the crystal, tap the tower"]],
["2.3.730",["ใหม่: หอคอยซิกิล! ปีนทีละชั้น เลือกพร สู้บอส เข้าได้ตั้งแต่ Lv 30 ที่เมนู หอคอย","เหรียญหอคอยแลกอุปกรณ์ที่ยังขาดได้ อันดับ 1-3 ของสัปดาห์ได้ฉายา"],["New: the Sigil Spire! Climb floor by floor, pick blessings, fight bosses (Lv 30+)","Trade Spire Coins for gear you are missing. The week's top 3 earn a title"]],
["2.3.729",["แตะสถานที่ 📍 ในค่าหัวหรือสัญญาล่า แผนที่จะเปิดไปที่นั่น มีปุ่มนำทางให้","เปิดแผนที่ในดันเจี้ยนจะเห็นชั้นที่คุณอยู่เลย ชั้นใต้ดินใช้ชื่อเต็มแล้ว"],["Tap the 📍 place on a bounty or contract to see it on the map and get the way there","In a dungeon the map opens on your floor, and floors show their full names"]],
["2.3.728",["สัญญาล่าของ Corvin เปลี่ยนใหม่ทุกวัน และไม่ซ้ำกับงานที่เพิ่งทำจบ"],["Corvin's hunting contracts change every day and never repeat the one just finished"]],
["2.3.727",["สมุดเควสมีรูปแล้ว ทั้งสัญญาล่า บทเนื้อเรื่อง และภารกิจรายวัน","เปิดเก็บเข้ารถอัตโนมัติไว้ ล็อกอินแล้วของย้ายเข้ารถเอง","แผนที่ชั้นใต้ดินแสดงทุกดันเจี้ยน ที่ยังไม่เคยไปเป็นเมฆ"],["The quest log has pictures for contracts, story chapters and daily quests","With cart Auto-loot on, logging in moves things into the cart by itself","The floors map shows every dungeon, unvisited ones under clouds"]],
["2.3.726",["ศิลาเดินทาง: ชั้นของ Emberkeep เรียงลงมาข้างล่าง เห็นครบในจอเดียว ไม่ต้องเลื่อนไปขวา"],["Waystone: the floors of Emberkeep now go downward, so everything fits on one screen"]],
["2.3.725",["รถเข็นทั้ง 3 ระดับมีทรงของตัวเองแล้ว: รถฟางชาวไร่ รถพ่อค้ามีกันสาด และรถม้าขอบทอง"],["Each of the 3 carts has its own look: a hay barrow, a merchant's stall, a golden carriage"]],
["2.3.724",["แผนที่ชั้นใต้ดินเปิดมาเห็นครบทุกชั้น ซูมด้วยสองนิ้วหรือปุ่ม + − ได้แล้ว"],["Floors below opens with every floor in view, and zooms with two fingers or + and −"]],
["2.3.723",["อาชีพ Master ทั้ง 12 กลับมาใส่ชุดเต็มพร้อมผ้าคลุมแล้ว"],["All 12 master jobs wear their full outfits with the cape again"]],
["2.3.722",["ทุกอาชีพมีทรงชุดของตัวเองแล้ว: ชุดคลุมยาว ฮากามะ หางงู หมัดหินยักษ์ และอื่นๆ"],["Every job has its own shape now: long robes, wide trousers, a snake tail, a stone fist"]],
["2.3.721",["ชุดใหม่ของสาย Forgehand ทั้ง 5 อาชีพ: ค้อนยักษ์ หินรูน ลาวา และเหรียญทอง"],["New outfits for all 5 Forgehand jobs: great hammers, rune stone, molten leather and gold"]],
["2.3.720",["ชุดใหม่ของสาย Shade ทั้ง 5 อาชีพ: ดาบไขว้หลัง เคียวยมทูต เขี้ยวงู และเมือกพิษ"],["New outfits for all 5 Shade jobs: crossed blades, a scythe, viper fangs and toxic slime"]],
["2.3.719",["ชุดใหม่ของสาย Cleric ทั้ง 5 อาชีพ: ผ้าคลุมปีก ตะวัน จันทร์ และหมู่ดาว"],["New outfits for all 5 Cleric jobs: winged capelets, suns, moons and starry capes"]],
["2.3.718",["ชุดใหม่ของสาย Ranger ทั้ง 5 อาชีพ: ผ้าคลุมใบไม้ โค้ทนักแม่นธนู และปีกขนนก"],["New outfits for all 5 Ranger jobs: leaf cloaks, sharpshooter coats and feathered wings"]],
["2.3.717",["ชุดใหม่ของสาย Arcanist ทั้ง 5 อาชีพ: เสื้อโค้ทยาว ไหล่เด่น ชายผ้าพลิ้ว"],["New outfits for all 5 Arcanist jobs: open long coats, bold shoulders, flowing tails"]],
["2.3.716",["ชุดใหม่ของสาย Warden ทั้ง 5 อาชีพ: เกราะคมขึ้น ไหล่เด่นขึ้น ผ้าคลุมพลิ้ว"],["New outfits for all 5 Warden jobs: sharper armour, bolder shoulders, flowing capes"]],
["2.3.715",["แก้เลือกตัวแล้วเหมือนเกมค้าง: มีหน้ากำลังเข้าเกม และกดลองใหม่ได้เมื่อเซิร์ฟเวอร์ไม่ตอบ","Emberdrake วิ่งเห็นขาก้าวชัดแล้ว ไม่ลอยเหมือนเดิม"],["Picking a character no longer looks frozen, and you can retry if the server is silent","The Emberdrake now runs on its legs instead of seeming to float"]],
["2.3.714",["แผนที่โลกซูมได้แล้ว: ใช้สองนิ้ว หรือปุ่ม + − เห็นทั้งโลกในหน้าเดียว","จอคอม: หมุนล้อเมาส์เพื่อซูม กดค้างแล้วลากเพื่อเลื่อนแผนที่"],["Zoom the world map with two fingers or + and −, out to the whole world","Computers: the mouse wheel zooms the map, hold and drag to move it"]],
["2.3.713",["แก้รูปมอนสเตอร์ว่างในการ์ดเควส ถ้ามือถือยังวาดไม่ได้ จะลองใหม่เอง","หน้าห้องแชทบนมือถือเป็นภาษาไทยแล้ว และ ✕ ไม่บังปุ่มกับข้อความ"],["Fixed empty monster pictures on quest cards: they now fill in by themselves","The ✕ no longer covers buttons and text in Settings and Skills"]],
["2.3.712",["กดน้อยลง: วิธีเล่นเปิดอ่านได้ทันที ฉายาที่มีเลือกได้จากด้านบน","รางวัลค่าหัวที่รับได้แล้วขึ้นมาอยู่บนสุด"],["Fewer presses: Help opens fully, titles you own can be worn from the top","Bounty rewards you can collect now come first"]],
["2.3.711",["โบสถ์: แตะซิสเตอร์แล้วฟื้น HP และ SP ทันที ไม่มีบทพูด"],["Chapel: tap the Sister to be healed at once, no talking"]],
["2.3.710",["จัดหน้าต่างใหม่ให้พอดีทุกจอ: มือถือ แนวนอน และคอม ปุ่มใหญ่ขึ้น กดง่ายขึ้น","ปุ่มปิดและแถบหมวดของอยู่กับที่เวลาเลื่อน","ป้ายถามเต็มจอไม่บังตอนสู้ และมือชี้ไม่ค้างบนจอแล้ว"],["Windows fit every screen: phone, sideways and computer, with bigger buttons","The close button and item kinds stay in place while you scroll","The full screen question no longer covers a fight; the pointing hand no longer sticks"]],
["2.3.709",["วิธีเล่น อารีน่า และ Emberkeep: อ่านสั้นลง มีรูป แตะเพื่อเปิดดูทีละหัวข้อ","หน้าสกิลและคู่มือสายอาชีพ: อ่านง่ายขึ้นและเป็นภาษาไทย","แก้สัญญาล่าที่โผล่ในทุกแท็บของหอกิลด์"],["How to play, Arena and Emberkeep: shorter, with pictures, tap a subject to open it","Skills and Build guide are easier to read","Fixed hunting contracts showing under every tab of the Guild Hall"]],
["2.3.708",["หน้าวันนี้ หอกิลด์ พระราชวัง และความสำเร็จ: เห็นรูป เป้าหมาย และรางวัลทันที","อุปกรณ์ สัตว์เลี้ยง สมุดซิกิล และรายชื่อแผนที่ มีรูปแทนจุดและเครื่องหมาย ?","แปลคำอังกฤษที่ยังหลงเหลือในหลายหน้าเป็นไทย"],["Today, Guild Hall, Palace, Achievements: picture, goal and rewards at a glance","Equipment, pets, sigil album and map list show pictures, not dots and ?","Leftover English in many windows is now in Thai"]],
["2.3.707",["เควสรายวันแบบการ์ด: เห็นรูป เป้าหมาย สถานที่ และรางวัลทันที กดรับได้เลย","ปุ่มรับทั้งหมด และปุ่มนำทางไปหาเป้าหมาย"],["Daily quests as cards: picture, goal, place and rewards at a glance","Accept all at once, and Show the way to each goal"]],
["2.3.706",["ชั้นใต้ดินในแผนที่วาดใหม่: เห็นดันเจี้ยนไล่ลงไปทีละชั้นใต้แผนที่จริง"],["The floors below are drawn anew: each dungeon hangs floor by floor under its region"]],
["2.3.705",["แผนที่โลกใหม่: แต่ละที่มีจุดเด่นของตัวเอง พร้อมชื่อและเลเวล","ถนนต่อกันตรงตามประตูจริง เส้นทองพาไปที่ที่เลือก","ที่ที่ยังไม่เคยไปมีเมฆบังอยู่"],["A new world map: every place shows its own landmark, name and level","Roads join at the real gates; a gold line leads to the place you pick","Clouds hide the places you have not walked to"]],
["2.3.704",["แก้: จุดเด่นของแผนที่ เช่น ต้นไม้ยักษ์ ไม่หายไปแล้วเวลากลับเข้าแผนที่เดิม"],["Fixed: a region's landmark no longer vanishes when you come back to it"]],
["2.3.703",["แผนที่กลางแจ้ง 31 แห่งกว้างขึ้น มอนสเตอร์แน่นเท่าเดิม","แต่ละแผนที่มีภูมิประเทศของตัวเอง และมีจุดเด่นใหม่ให้เดินไปดู","เข้าแผนที่เร็วขึ้น และส่งข้อมูลมอนสเตอร์น้อยลง"],["31 open regions are larger, with just as many monsters for their size","Every region has a land shape of its own, and new places to visit","Regions open faster, and monsters use less data"]],
["2.3.702",["ตอนตัวละครล้มดูดีขึ้น: ทรุดเข่า ล้มลง อาวุธหลุดมือ แล้วมีดวงแสงลอยขึ้น","หน้าต่างพ่ายแพ้ขึ้นช้าลงนิดหนึ่ง และไม่บังตัวละครแล้ว"],["A better fall when your hero is defeated: knees, weapon slipping, a rising light","The defeat window comes a moment later and no longer covers your hero"]],
["2.3.701",["แก้: สลับไปแอปอื่นแล้วเพลงในเกมไม่ขาดเป็นช่วง ๆ แล้ว"],["Fixed: the game music no longer breaks up while another app is open"]],
["2.3.700",["เครื่องที่เคยกระตุก: วาดมอนสเตอร์เบาลงมาก ตอนสู้ลื่นขึ้น","ทุกแผนที่เบาลง หญ้า ต้นไม้ และบอสหน้าตาเหมือนเดิม"],["Phones that stuttered: monsters are much lighter, fights run smoother","Every map is lighter; grass, trees and bosses look the same"]],
 ["2.3.699",["เกมส่งสรุปการเล่นรายวันแบบไม่มีชื่อ เพื่อช่วยปรับปรุงเกม","ปิดได้ที่ ตั้งค่า → บัญชี และอัปเดตหน้าความเป็นส่วนตัวแล้ว"],["The game sends a small daily play summary, without names, to help improve it","Turn it off in Settings → Account. The privacy page is updated too"]],
["2.3.698",["เกมลื่นขึ้นบนมือถือที่เคยช้า โดยเฉพาะตอนมีมอนสเตอร์เยอะ ๆ"],["Smoother on slower phones, most of all with many monsters around"]],
["2.3.697",["โนวิสเลเวล 5 ขึ้นไป: ดูอาชีพทั้งหก ชุด และสกิลได้ แล้วตั้งอาชีพที่อยากเป็น","เควสใหม่ 3 เควสกับคอร์วิน พาไปถึงอาชีพแรกเร็วขึ้น"],["Novices from Lv 5 can see all six jobs, their outfits and skills, and pick a goal","Three new quests with Corvin lead you to your first job sooner"]],
["2.3.696",["แตะตัวผู้เล่นอื่นเพื่อแลกของ ดวล ชวนปาร์ตี้ กระซิบ เพิ่มเพื่อน และอื่น ๆ","เมนู > เพื่อน > ออนไลน์ตอนนี้: ดูว่าใครออนไลน์อยู่บ้าง","อันดับไม่โชว์จำนวนเงินแล้ว และหน้าชุดในหอสมุดจัดพอดีจอแนวนอน"],["Tap another player to trade, duel, invite to your party, whisper, add a friend and more","Menu > Friends > Online now: see who is playing","Ranks no longer shows players' gold; the Library's Sets page fits sideways phones"]],
["2.3.695",["แก้: มือถือแนวนอนกดปุ่มตีแล้วแถบสถานะ ป้ายออนไลน์ และเควสไม่ขยับแล้ว"],["Fixed: phones sideways, the status box, online badge and quest no longer move as you hit"]],
["2.3.694",["มือถือแนวนอน: สกิลวงใน 4 วงนอก 4 รอบปุ่มตี ปุ่มแก้ไขใหญ่ขึ้น อยู่ล่างขวา","มือถือแนวนอน: แถบเปลี่ยนหน้าแบบใหม่ เหรียญทองบอกเลขหน้า ลากซ้ายขวาได้"],["Phones sideways: four slots inside, four outside round Attack; bigger edit, bottom right","Phones sideways: a new page strip with a gold coin; drag it left or right"]],
["2.3.693",["มือถือแนวนอน: สกิลและยารวมกันรอบปุ่มตีที่ใหญ่ขึ้น ลากแถบเหนือปุ่มซ้ายขวาเพื่อเปลี่ยนหน้า"],["Phones sideways: skills and potions round a bigger Attack; drag the strip to change page"]],
["2.3.692",["แก้: มือถือแนวนอนกดปุ่มอีโมต 😊 ได้แล้ว และกล่องปาร์ตี้ไม่ทับป้ายออนไลน์","มือถือแนวนอน: ปุ่มตีขยับเข้ามาพอดีนิ้วโป้ง สกิลเรียงโอบรอบ"],["Fixed on phones held sideways: the 😊 emotes open again; party box clear of the badge","Phones held sideways: Attack moved in under your thumb, skills curve round it"]],
["2.3.691",["มือถือแนวนอน: สกิลเรียงโค้งรอบปุ่มตี ยาแยกเป็นแถว เลือดกับ SP อยู่กลางล่าง","มือถือแนวนอน: ปุ่มกระเป๋าและเมนูมีชื่อ แชทย่อเล็ก เด้งขึ้นเมื่อมีคนพิมพ์"],["Phones held sideways: skills curve round Attack, potions in a row, HP and SP in the middle","Phones held sideways: named Bag and Menu; a small chat that opens when players write"]],
["2.3.690",["แก้การ์ดสถานที่ในสถานีเดินทาง: รูปมอนสเตอร์พอดีช่อง เรียงแถวเดียว ไม่ล้นจอ"],["Fixed the travel cards: monster pictures fit in one row again"]],
["2.3.689",["มือถือแนวนอน: ขยายกล่องแชทแล้วไม่ทับปุ่มด้านบนอีก"],["Phones held sideways: the big chat box no longer covers the buttons above it"]],
["2.3.688",["แก้: ลากสกิลหรือไอเทมในแถบสกิลแล้วย้ายช่องจริง ไม่ซ้ำสองช่องอีก","จอคอม: เลือดและ SP โชว์ที่เดียว พับการ์ดสถานะ (B) แล้วจะย้ายไปเหนือแถบสกิล","จอคอม: ชี้มอนสเตอร์แล้วเมาส์เป็นรูปดาบ ชี้คนในเมืองเป็นรูปคำพูด"],["Fixed: dragging a skill or item on the skill bar moves it, no more copies in two slots","Computers: HP and SP show once; fold the status card (B) to see them above the skill bar","Computers: the mouse turns into a sword over monsters, a speech bubble over people"]],
["2.3.687",["จอคอม: กด = (หรือ /bm) ใช้ตัวอักษรกดสกิล 3 แถว กด - ซ่อนหรือแสดงแถวเสริม","จอคอม: กด Enter แล้วพิมพ์ในกรอบแชทได้เลย กด Tab เพื่อเลือกช่อง","จอคอม: คลิกปุ่มอัตโนมัติเพื่อเริ่มล่าทันที ปุ่มตั้งค่าอยู่ด้านบน"],["Computers: = (or /bm) puts 3 skill rows on letter keys; - hides or shows extra rows","Computers: Enter types right inside the chat box; Tab picks the channel","Computers: click Auto to hunt at once; Set up above it has every choice"]],
["2.3.686",["จอคอม: เลือดและ SP อยู่เหนือแถบสกิล ปุ่มล่าอัตโนมัติใหญ่ขึ้น","จอคอม: เมนูสั้นลง (Esc ดูทั้งหมด) พับแผนที่และแชทได้ เปิดแถวสกิล 3 แถวไม่ทับกันแล้ว","คีย์ลัดใหม่บนคอม: T วันนี้ F เพื่อน L อันดับ Y สัตว์เลี้ยง U สวมใส่ N เสียง V จอโล่ง"],["Computers: HP and SP above the skill bar, a bigger Auto-hunt button","Computers: shorter menu (Esc shows all), foldable map and chat, 3 tidy skill rows","New keys: T Today, F Friends, L Ranks, Y Pet, U Equip, N sound, V clear screen"]],
["2.3.685",["การ์ดสถานที่ในสถานีเดินทาง: รูปมอนสเตอร์ใหญ่ขึ้น ชัดขึ้น และข้อความน้อยลง","ร้านของผู้เล่นโชว์เป็นไอคอนกับจำนวน แตะเพื่อซื้อ หรือแก้ราคาในร้านตัวเอง"],["Travel cards: bigger, clearer monster pictures and less text","Player shops show icons with amounts: tap one to buy, or to edit your own"]],
["2.3.684",["แก้ของชนิดเดียวกันขึ้นสองช่องในกระเป๋า หลังเข้าเกมใหม่ตอนร้านเปิดอยู่"],["Fixed the same item showing twice in the bag after logging in with a shop open"]],
["2.3.683",["เพิ่มของชนิดใหม่ในร้านได้เลย ไม่ต้องปิดร้าน (หน้าร้านของฉัน)"],["Put more things on sale while your shop is open (My shop)"]],
["2.3.682",["แก้ราคา จำนวน และชื่อร้านได้โดยไม่ต้องปิดร้าน (หน้าร้านของฉัน)","ขายของได้มีเสียงเงินเข้าและการ์ดบอกยอด หน้าต่างร้านพอดีกับของที่ขาย","ป้ายออนไลน์บอกแค่จำนวนคน ไม่แสดงรายชื่อแล้ว"],["Change prices, amounts and the shop name while it is open (My shop)","A sound and a card when something sells; shop windows fit what they sell","The online badge shows how many are playing, no longer who"]],
["2.3.681",["ร้านของผู้เล่นเปิดต่อเองเมื่อเน็ตหลุดแล้วต่อใหม่ ไม่ขึ้นว่าร้านปิดแล้ว"],["Your player shop opens again by itself after the connection drops"]],
["2.3.680",["ร้านของผู้เล่นอ่านง่ายขึ้น เลือกจำนวนด้วยปุ่ม − + และเห็นยอดรวมก่อนซื้อ","เจ้าของร้านแตะที่ตัวเองเพื่อดูว่าขายอะไรไปแล้ว ได้เงินเท่าไร"],["Player shops are easy to read: pick how many with − and +, and see the total first","Shop owners: tap your own hero to see what has sold and what you earned"]],
["2.3.679",["หน้าต่างบนคอมกว้างขึ้น อ่านง่าย และพอดีจอ","จอเล่นโล่งขึ้น: เลขบนปุ่มไม่ขาด แถบเลือดบอสไม่โดนบัง","เดือนธันวาคมเหลือเทศกาลคริสต์มาสอย่างเดียว"],["Windows on a computer are wider, clearer and fit the screen","A tidier play screen: whole numbers on buttons, nothing over the boss bar","December now has one festival: Christmas"]],
["2.3.678",["วอร์ใหม่: กำแพงกลางหอคอยเปิดเป็นทางตรง ถึงยอดหอเร็วขึ้นเท่าตัว","ชั้น 1–3 มีธงให้ยึด ได้แต้ม และเป็นจุดเกิดของกิล สู้กันได้ทุกชั้น","มีลูกศรนำทาง และแถบบอกว่ากิลไหนถือชั้นไหน"],["New guild war: the tower’s middle walls fall, so the climb takes half the time","Floors 1–3 have a flag: points, your guild’s return point, and fights on every floor","An arrow shows the way, and a bar shows which guild holds each floor"]],
["2.3.677",["แอนิเมชันตีบวกสวยขึ้น คนรอบตัวเห็นแบบย่อ และได้ยินเสียงเบาตามระยะ","ซื้อของ หลอมแร่ หรือคราฟต์แล้ว มีการ์ดบอกว่าได้รับอะไร กี่ชิ้น"],["A prettier refine animation; heroes nearby see a mini one and hear it softly","A card shows what you received when you buy, smelt or craft"]],
["2.3.676",["ก่อตั้งกิลใช้หินกิล: เก็บเศษจากบอส 5 ชิ้น แล้วคราฟต์ที่โรงตีเหล็ก","Guild Seal ที่มีอยู่แล้วเปลี่ยนเป็นหินกิลให้เลย"],["Founding a guild takes a Guild Stone: 5 shards from bosses, crafted at the Smithy","A Guild Seal you already have is now a Guild Stone"]],
["2.3.675",["แก้เสา ก้อนหิน และตัวละครหายเมื่ออยู่ใกล้ Ash Wraith หรือ Flame Wraith","ลาวารอบหอคอย Emberkeep ต่อเนื่องเต็มจอแล้ว"],["Pillars, rocks and your hero no longer vanish near an Ash Wraith or Flame Wraith","The lava around the Emberkeep tower now fills the screen"]],
["2.3.674",["ก่อตั้งกิลใหม่ต้องเลเวล 40, 500,000 โกลด์ และ Guild Seal จากบอส","หน้ารถเข็นบอกแล้วว่ายังขาดอะไร และทุกอาชีพสร้างได้"],["Founding a guild now takes level 40, 500,000 gold and a Guild Seal","The cart window says what is missing; every job can build one"]],
["2.3.673",["กิลวอร์มีแต้มผลงานส่วนตัว แลกของด้วยเหรียญสงคราม แพ้ก็ได้","จบวอร์มีการ์ดดาวเด่น: นักสู้ ฮีล และผู้พิทักษ์คริสตัล","3 นาทีสุดท้ายแต้มคริสตัล x2 และตลาดแยกตามประเภทแล้ว"],["Guild war merit: earn War Medals for what you do, win or lose","A card of the war's stars: top fighter, healer and crystal guard","Double crystal score in the last 3 minutes; the market is sorted by kind"]],
["2.3.672",["เอมเบอร์คีปเป็นหอคอยเขาวงกต 4 ชั้น ล้มผู้พิทักษ์แล้วชิงคริสตัล","กิลที่ชนะได้ห้องกิลชั้นบน มีกองไฟและหีบกิลทุกวัน","การ์ดสถานะบนคอมสวยขึ้น ศรวายุผลักผู้เล่นได้"],["Emberkeep is now a 4-floor maze tower: beat the Gate Warden, take the crystal","The winning guild gets a hall on top with a daily guild chest","A finer status card on computers; Gale Shot now pushes players too"]],
["2.3.671",["ทำเควสรายวันครบ 5 เควส รับหีบ: แร่ตีบวกทุกครั้ง ลุ้น Gear Box","เปิดครบ 7 หีบได้ Sigil Box ขาดวันไม่ต้องเริ่มใหม่"],["Finish all 5 daily quests for a chest: refining ore every time, maybe a Gear Box","Every 7th chest holds a Sigil Box. Missing a day is fine"]],
["2.3.670",["บอสทุกตัวมีฉากล้มแบบของตัวเอง สลายเป็นน้ำแข็ง เศษหิน ใบไม้ หรือดวงวิญญาณ"],["Every boss now falls in its own way: into ice, rubble, leaves or a fading soul"]],
["2.3.669",["ปรับเอฟเฟกต์สกิลทุกอาชีพให้พอดีตา ไม่มีแสงวาบเต็มจออีกแล้ว","สกิลใหม่: ศรวายุ (สาย Ranger) และ ตรีรูน (Runelord)","สกิลที่เคยมองไม่ค่อยเห็น ชัดขึ้นและสวยขึ้น"],["Skill effects of every job balanced: no more flashes over the whole screen","New skills: Gale Shot (Ranger family) and Trinity Runes (Runelord)","Skills that were hard to see are clearer and nicer"]],
["2.3.668",["ไอคอนสกิลใหม่ทุกอาชีพ ดูออกทันทีว่าสกิลอะไร"],["New skill icons for every job: see at a glance what each skill does"]],
["2.3.667",["จุดเริ่มเกมปลอดภัยขึ้น: รอบๆ มีแต่มอนสเตอร์ที่อ่อนที่สุด"],["A safer start: only the weakest monsters near where new heroes begin"]],
["2.3.666",["รูปซิกิลใหม่: ใหญ่ขึ้น ชัดขึ้น ไม่มีพื้นดำ","ชื่อซิกิลอยู่บรรทัดเดียว ช่องในคลังเท่ากันทุกช่อง"],["New sigil pictures: bigger, clearer, no black background","Sigil names on one line, even tiles in Storage"]],
["2.3.664",["แก้แล้ว: แตะไอเทมแล้วหน้าต่างปิดเอง"],["Fixed: an item's card closed by itself when tapped"]],
["2.3.663",["เอฟเฟกต์ใหม่ตอนตีบวก ปลุกพลัง และเลเวลอัป"],["New effects for refining, awakening and levelling up"]],
["2.3.662",["เอฟเฟกต์ใหม่ตอนรวมซิกิล"],["New effect for fusing sigils"]]
];
// chance that a normal monster drops its sigil (card); bosses set their own sigChance
const SIG_CHANCE=.01;
/* (v1.51.0) one damage for everyone: heroes have 3x the HP they had, and monsters hit 3x as hard, tonics and fixed heals
   heal 3x and HP regen is 3x, so hunting feels exactly as before. Player fights then use the same damage as hunting (no
   hidden player-fight scale): a skill does the same number to a player as to a monster. See js/hpscale.js. */
const HP_K=3;
const TILE=32, PR=10, SAVE_KEY='embervale.save.v1';
const BLOCK=[0,0,1,1,1,1,0,0]; // 0 ground 1 path 2 tree 3 water 4 rock 5 building 6 cobble 7 flowers
const DIRS=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const STATS=['str','agi','vit','int','dex','luk'];
const STAT_DESC={str:'Melee ATK, carry weight',agi:'Attack speed, FLEE',vit:'Max HP, DEF, regen',int:'MATK, Max SP',dex:'HIT, bow ATK',luk:'Critical hits'};

const CLASSES={
  novice:{name:'Novice',hp:1,sp:1,aspd:1.1,weapons:['club'],col:'#c9b38f',hair:'#6b4a2a',skills:['firstaid']},
  warden:{name:'Warden',hp:1.6,sp:.8,aspd:.95,weapons:['club','sword','axe'],col:'#b8473a',hair:'#3b2b20',gift:'sword',skills:['cleave','whirl','ironwill','firstaid'],
    desc:'Shield-wall fighter. The most HP, heavy melee hits and a spinning area attack.'},
  arcanist:{name:'Arcanist',hp:.85,sp:2,aspd:1.1,weapons:['club','wand'],col:'#5e4fc0',hair:'#d8d4e8',gift:'wand',magic:true,skills:['emberbolt','frostnova','arcstorm','firstaid'],
    desc:'Ranged spellcaster. Fragile, but casts fire, frost and lightning from a distance.'},
  ranger:{name:'Ranger',hp:1.15,sp:1.1,aspd:.85,weapons:['club','bow'],col:'#3f8a4c',hair:'#a5652b',gift:'bow',skills:['twinshot','arrowrain','hawkeye','firstaid'],
    desc:'Archer. Fast attacks from long range, scaling with DEX.'},
  cleric:{name:'Cleric',hp:1.3,sp:1.6,aspd:1,weapons:['club','mace','wand'],col:'#d8b84f',hair:'#e9d9a8',gift:'mace',skills:['smite','mend','blessing','firstaid'],
    desc:'Battle healer. Heals and buffs itself, and its holy Smite hits undead for double.'},
};

const ITEMS={
  red:{name:'Red Tonic',type:'use',price:15,heal:50,col:'#d9483f',g:'R',desc:'Restores 50 HP.'},
  orange:{name:'Amber Tonic',type:'use',price:70,heal:180,col:'#e08a3a',g:'A',desc:'Restores 180 HP.'},
  blue:{name:'Blue Tonic',type:'use',price:150,sp:60,col:'#4a8fd9',g:'B',desc:'Restores 60 SP.'},
  leaf:{name:'Drift Leaf',type:'use',price:40,tele:true,col:'#7fd36a',g:'L',desc:'Teleports you to a random spot in this region.'},
  waystone:{name:'Waystone Shard',type:'use',price:450,pick:true,col:'#8ff0ff',g:'W',desc:'Carries you to any region you have visited, dungeon floors too.'},
  kinship:{name:'Kinship Charm',type:'use',price:300,kin:true,col:'#8fe0a8',g:'K',desc:'Pulls you to the side of a party member, wherever they are.'},
  remedy:{name:'Remedy Draught',type:'use',price:50,cure:true,col:'#c58cff',g:'C',desc:'Cures poison, stun, sleep, freeze, silence and blindness.'},
  scroll:{name:'Hearth Scroll',type:'use',price:120,home:true,col:'#e0b84a',g:'H',desc:'Returns you to Hearthvale.'},
  sap:{name:'Sap Drop',type:'etc',price:6,col:'#9be38a',g:'•'}, tuft:{name:'Hopper Tuft',type:'etc',price:10,col:'#e3cfae',g:'•'},
  shell:{name:'Moss Shell',type:'etc',price:16,col:'#8aa45a',g:'•'}, thorn:{name:'Thorn Barb',type:'etc',price:30,col:'#5a9b48',g:'•'},
  pelt:{name:'Lupe Pelt',type:'etc',price:44,col:'#a3a8b2',g:'•'}, spore:{name:'Glow Spore',type:'etc',price:58,col:'#e0735f',g:'•'},
  carapace:{name:'Scarab Carapace',type:'etc',price:90,col:'#4f86aa',g:'•'}, dust:{name:'Wraith Dust',type:'etc',price:115,col:'#e3d6ad',g:'•'},
  needle:{name:'Cactoid Needle',type:'etc',price:140,col:'#73b064',g:'•'}, bone:{name:'Bone Shard',type:'etc',price:170,col:'#ece6d4',g:'•'},
  core:{name:'Ember Core',type:'etc',price:230,col:'#f08a3a',g:'•'}, crest:{name:'Warlord Crest',type:'etc',price:6000,col:'#ffcf5a',g:'★'},
  club:{name:'Wooden Club',type:'weapon',wt:'club',atk:8,price:40,lv:1,slots:0,col:'#b08a5a',g:'W'},
  spiked:{name:'Spiked Club',type:'weapon',wt:'club',atk:22,price:350,lv:6,slots:1,col:'#b08a5a',g:'W'},
  sword:{name:'Iron Sword',type:'weapon',wt:'sword',atk:34,price:500,lv:1,slots:1,col:'#c8ccd4',g:'W'},
  bastion:{name:'Bastion Blade',type:'weapon',wt:'sword',atk:80,price:3200,lv:25,slots:1,col:'#c8ccd4',g:'W'},
  axe:{name:'Reaver Axe',type:'weapon',wt:'axe',atk:125,price:8000,lv:36,slots:0,col:'#c8ccd4',g:'W'},
  wand:{name:'Oak Wand',type:'weapon',wt:'wand',atk:6,matk:30,price:500,lv:1,slots:1,col:'#a98dd8',g:'W'},
  rod:{name:'Starfire Rod',type:'weapon',wt:'wand',atk:10,matk:88,price:3400,lv:25,slots:1,col:'#a98dd8',g:'W'},
  bow:{name:'Hunter Bow',type:'weapon',wt:'bow',atk:30,price:500,lv:1,slots:1,col:'#8fc28a',g:'W'},
  longbow:{name:'Gale Longbow',type:'weapon',wt:'bow',atk:76,price:3400,lv:25,slots:1,col:'#8fc28a',g:'W'},
  mace:{name:'Iron Mace',type:'weapon',wt:'mace',atk:28,matk:15,price:500,lv:1,slots:1,col:'#e3cf86',g:'W'},
  solmace:{name:'Sun Mace',type:'weapon',wt:'mace',atk:64,matk:56,price:3400,lv:25,slots:1,col:'#e3cf86',g:'W'},
  tunic:{name:'Cotton Tunic',type:'armor',def:3,price:30,lv:1,slots:0,col:'#d6cbb3',g:'A'},
  vest:{name:'Leather Vest',type:'armor',def:10,price:400,lv:8,slots:1,col:'#a8774a',g:'A'},
  robe:{name:'Sage Robe',type:'armor',def:8,b:{int:3,maxsp:40},price:1500,lv:15,slots:1,col:'#7d6ad0',g:'A'},
  scale:{name:'Scale Mail',type:'armor',def:24,price:2200,lv:20,slots:1,col:'#8fa0b0',g:'A'},
  plate:{name:'Ember Plate',type:'armor',def:42,price:6500,lv:32,slots:1,col:'#c0603a',g:'A'},
  strawhat:{name:'Straw Hat',type:'head',def:1,price:120,lv:1,slots:0,col:'#e0c070',g:'^'},
  ribbon:{name:'Ribbon Bow',type:'head',b:{luk:1},price:200,lv:1,slots:0,col:'#f07ca0',g:'^'},
  sprout:{name:'Leaf Sprout',type:'head',b:{vit:1,maxhp:25},price:400,lv:1,slots:0,col:'#7fd36a',g:'^'},
  lupeears:{name:'Lupe Ears',type:'head',b:{agi:2},price:1200,lv:10,slots:0,col:'#a3a8b2',g:'^'},
  turban:{name:'Sand Turban',type:'head',def:3,b:{int:2},price:2400,lv:20,slots:0,col:'#efe6d2',g:'^'},
  imphorns:{name:'Imp Horns',type:'head',b:{atk:6,matk:15},price:4000,lv:30,slots:0,col:'#a33a2a',g:'^'},
  frostcap:{name:'Frost Cap',type:'head',def:5,b:{vit:2},price:5000,lv:40,slots:0,col:'#6fa8d8',g:'^'},
  hopcharm:{name:'Chieftain Charm',type:'accessory',b:{agi:3,luk:3,crit:2},price:4000,lv:10,slots:1,col:'#c89a6a',g:'O',desc:'Dropped by the Hopper Chieftain. AGI +3 · LUK +3 · CRIT +2.'},
  alphafang:{name:'Alpha Fang',type:'accessory',b:{str:3,atk:15,crit:3},price:8000,lv:18,slots:1,col:'#d8dce4',g:'O',desc:'Dropped by the Greymane Alpha. STR +3 · ATK +15 · CRIT +3.'},
  queenamulet:{name:'Queen\'s Amulet',type:'accessory',b:{vit:3,def:6,maxhp:200},price:14000,lv:28,slots:1,col:'#4f86aa',g:'O',desc:'Dropped by the Scarab Queen. VIT +3 · DEF +6 · Max HP +200.'},
  frostheart:{name:'Frostheart Pendant',type:'accessory',b:{int:4,matk:35,maxsp:80},price:30000,lv:48,slots:1,col:'#bfe6ff',g:'O',desc:'Dropped by the Frost Matron. INT +4 · MATK +35 · Max SP +80.'},
  glowsilk:{name:'Glow Silk',type:'etc',price:70,col:'#c8f0a0',g:'•'}, batwing:{name:'Bat Wing',type:'etc',price:80,col:'#7a6a8a',g:'•'},
  crabshell:{name:'Crab Shell',type:'etc',price:120,col:'#a8a090',g:'•'}, gloomspore:{name:'Gloom Spore',type:'etc',price:135,col:'#9a7ac0',g:'•'},
  shadeveil:{name:'Shade Veil',type:'etc',price:160,col:'#5a5a7a',g:'•'}, trollhide:{name:'Troll Hide',type:'etc',price:190,col:'#7a8a6a',g:'•'},
  gloomhat:{name:'Gloomcap Hat',type:'head',def:3,b:{int:3,matk:25,maxsp:50},price:9000,lv:30,slots:0,col:'#6a4a8a',g:'^',desc:'Dropped by the Gloomcap King. DEF 3 · INT +3 · MATK +25 · Max SP +50.'},
  thorncrown:{name:'Thorn Crown',type:'head',def:4,b:{vit:3,maxhp:250,regen:3},price:15000,lv:20,slots:0,col:'#5a9b48',g:'^',desc:'MVP prize from the Thornmother. DEF 4 · VIT +3 · Max HP +250 · HP regen +3.'},
  tyranthelm:{name:'Tyrant Helm',type:'head',def:7,b:{str:4,atk:20},price:25000,lv:32,slots:0,col:'#a07a42',g:'^',desc:'MVP prize from the Dune Tyrant. DEF 7 · STR +4 · ATK +20.'},
  rimehalo:{name:'Rime Halo',type:'head',def:5,b:{int:5,matk:50,maxsp:100},price:40000,lv:45,slots:0,col:'#bfe6ff',g:'^',desc:'MVP prize from the Rimeheart Colossus. DEF 5 · INT +5 · MATK +50 · Max SP +100.'},
  crown:{name:'Ember Crown',type:'head',def:4,b:{str:3,int:3,maxhp:150},price:20000,lv:40,slots:0,col:'#ffcf5a',g:'^'},
  emberore:{name:'Ember Ore',type:'etc',price:150,col:'#e07a3a',g:'◆',desc:'The smith uses one to refine a weapon.'},
  glintstone:{name:'Glintstone',type:'etc',price:120,col:'#9fd6ff',g:'◆',desc:'The smith uses one to refine armour, a hat or an accessory.'},
  fang:{name:'Rime Fang',type:'etc',price:260,col:'#cfe3f0',g:'•'}, shard:{name:'Frost Shard',type:'etc',price:280,col:'#9fd6ff',g:'•'}, fur:{name:'Snowhulk Fur',type:'etc',price:310,col:'#f0f4f8',g:'•'},
  // v1.7.0 Mirelight Fen materials and the Mire Matriarch's lantern
  bogmoss:{name:'Bog Moss',type:'etc',price:330,col:'#7a8a3a',g:'•'}, lurkerscale:{name:'Lurker Scale',type:'etc',price:350,col:'#4f6a4a',g:'•'},
  wispglow:{name:'Wisp Glow',type:'etc',price:370,col:'#c8f8a8',g:'•'}, rotspore:{name:'Rot Spore',type:'etc',price:380,col:'#a89a4a',g:'•'},
  mirestone:{name:'Mire Stone',type:'etc',price:400,col:'#5a6a4a',g:'•'}, mantisblade:{name:'Mantis Blade',type:'etc',price:420,col:'#8ac860',g:'•'},
  fenlantern:{name:'Fenlight Lantern',type:'accessory',b:{agi:4,crit:6,flee:12},price:42000,lv:60,slots:1,col:'#c8f8a8',g:'O',desc:'Dropped by the Mire Matriarch. AGI +4 · CRIT +6 · FLEE +12.'},
  ring:{name:'Brass Ring',type:'accessory',b:{str:2},price:300,lv:1,slots:1,col:'#d9b45a',g:'O'},
  clip:{name:'Silver Clip',type:'accessory',b:{maxsp:30},price:900,lv:10,slots:1,col:'#cfd6de',g:'O'},
  charm:{name:'Clover Charm',type:'accessory',b:{luk:4,crit:3},price:900,lv:10,slots:1,col:'#7fd38a',g:'O'},
};
// #17 item weight (explicit `w` wins, otherwise a default by type)
const WEAPON_W={club:40,sword:80,axe:150,wand:30,bow:50,mace:70},ARMOR_W={tunic:10,vest:40,robe:30,scale:120,plate:180};
function itemWeight(id){const it=ITEMS[id];if(!it)return 0;if(it.w!=null)return it.w;
  if(it.type==='weapon')return WEAPON_W[it.wt]||50;if(it.type==='armor')return ARMOR_W[id]||50;if(it.type==='head')return 15;if(it.type==='face'||it.type==='mouth')return 5;if(it.type==='accessory')return 10;if(it.type==='shoes')return 12;
  if(it.type==='sigil')return 1;if(it.type==='use')return id==='scroll'||id==='leaf'||id==='waystone'||id==='kinship'?1:5;return id==='crest'?20:2;}
/* ---- #20 rarity: colour-coded item names ---- */
const RARITY=[{name:'Common',col:'#e8e2d2'},{name:'Uncommon',col:'#7fd38a'},{name:'Rare',col:'#6fb0ff'},{name:'Epic',col:'#c58cff'},{name:'Legendary',col:'#ffb347'}];
const LEGENDARY=new Set(['crest','crown']),RARE_DROPS=new Set(['sprout','lupeears','turban','imphorns','frostcap']);
function rarityOf(id){const it=ITEMS[id];if(!it)return 0;if(LEGENDARY.has(id))return 4;if(it.type==='sigil')return 3;if(RARE_DROPS.has(id))return 2;
  if((it.type==='weapon'||it.type==='armor'||it.type==='accessory')&&it.price>=3000)return 1;return 0;}
const rarityCol=id=>RARITY[rarityOf(id)].col;
/* ---- #18 refining ---- */
const REFINE_CHANCE=[0,1,1,1,1,.9,.75,.55,.4,.25,.15]; // chance to reach +N
// (v2.3.205) +8 to +10 are a gold sink for rich heroes: 20k / 50k / 100k a try (up to +7: 200 x the level, as before)
const REFINE_TOP_FEE={8:20000,9:50000,10:100000};
const refineFee=n=>REFINE_TOP_FEE[n]||200*n;
const refineMat=id=>ITEMS[id].type==='weapon'?'emberore':'glintstone';
function refineBonus(e){const r=e.r||0;if(!r)return {};const it=ITEMS[e.id];
  if(it.type==='weapon'){const o={atk:r*Math.max(3,Math.round((it.atk||0)*.06))};if(it.matk)o.matk=r*Math.max(2,Math.round(it.matk*.06));return o;}
  return {def:r};}
function itemName(e){return (e.r?`+${e.r} `:'')+ITEMS[e.id].name;}
const SHOP=['red','orange','blue','remedy','leaf','scroll','waystone','kinship','strawhat','ribbon','spiked','sword','wand','bow','mace','bastion','rod','longbow','solmace','axe','tunic','vest','robe','scale','plate','ring','clip','charm'];

const MOBS={
  sproutling:{name:'Sproutling',lv:2,hp:42,atk:6,def:0,flee:3,exp:12,jexp:10,spd:38,shape:'blob',col:'#8fd16a',size:12,leaf:true,drops:[['sap',.55],['red',.08],['sprout',.012]],sig:{kind:'armor',b:{maxhp:80},txt:'+80 Max HP'}},
  hopper:{name:'Hopper',lv:4,hp:75,atk:10,def:2,flee:10,exp:22,jexp:17,spd:75,shape:'beast',col:'#d8b48a',size:11,drops:[['tuft',.5],['red',.08]],sig:{kind:'accessory',b:{agi:2},txt:'+2 AGI'}},
  mossbug:{name:'Mossbug',lv:7,hp:130,atk:15,def:8,flee:6,exp:40,jexp:30,spd:45,shape:'bug',col:'#6f8f3a',size:12,drops:[['shell',.5],['orange',.04]],sig:{kind:'armor',b:{def:4},txt:'+4 DEF'}},
  thornling:{name:'Thornling',lv:11,hp:280,atk:30,def:10,flee:14,exp:105,jexp:80,spd:60,aggro:true,shape:'blob',col:'#4e8a3d',size:13,spikes:true,drops:[['thorn',.5],['red',.1]],sig:{kind:'weapon',b:{atk:15},txt:'+15 ATK'}},
  greylupe:{name:'Grey Lupe',lv:14,hp:400,atk:42,def:12,flee:25,exp:155,jexp:115,spd:100,aggro:true,shape:'beast',col:'#8a909c',size:14,drops:[['pelt',.45],['orange',.05],['lupeears',.015]],sig:{kind:'accessory',b:{flee:10,agi:1},txt:'+10 FLEE, +1 AGI'}},
  mushcap:{name:'Mushcap',lv:17,hp:600,atk:50,def:22,flee:12,exp:230,jexp:165,spd:42,shape:'mushroom',col:'#c4523d',size:14,drops:[['spore',.5],['blue',.03]],sig:{kind:'armor',b:{vit:3,maxhp:120},txt:'+3 VIT, +120 Max HP'}},
  scarab:{name:'Dune Scarab',lv:22,hp:950,atk:72,def:42,flee:20,exp:380,jexp:260,spd:58,shape:'bug',col:'#3a6a8a',size:14,drops:[['carapace',.45],['orange',.06],['turban',.015]],sig:{kind:'armor',b:{def:10},txt:'+10 DEF'}},
  wraith:{name:'Dust Wraith',lv:26,hp:1050,atk:92,def:15,flee:55,exp:520,jexp:360,spd:85,aggro:true,undead:true,shape:'ghost',col:'#d8c99a',size:14,drops:[['dust',.45],['blue',.05]],sig:{kind:'accessory',b:{flee:20},txt:'+20 FLEE'}},
  cactoid:{name:'Cactoid',lv:30,hp:1700,atk:108,def:58,flee:15,exp:720,jexp:490,spd:34,shape:'blob',col:'#5d9b52',size:15,spikes:true,drops:[['needle',.45],['orange',.08]],sig:{kind:'weapon',b:{atk:10,str:3},txt:'+10 ATK, +3 STR'}},
  bonearcher:{name:'Bone Archer',lv:34,hp:1900,atk:120,def:35,flee:35,exp:920,jexp:640,spd:55,aggro:true,undead:true,range:190,shape:'skeleton',col:'#e8e2cf',size:13,drops:[['bone',.45],['blue',.06]],sig:{kind:'weapon',b:{dex:3,hit:15},txt:'+3 DEX, +15 HIT'}},
  emberimp:{name:'Ember Imp',lv:38,hp:2300,atk:150,def:40,flee:45,exp:1180,jexp:820,spd:105,aggro:true,shape:'imp',col:'#e06a2b',size:12,drops:[['core',.4],['orange',.1],['imphorns',.015]],sig:{kind:'weapon',b:{matk:35},txt:'+35 MATK'}},
  rimestalker:{name:'Rime Stalker',lv:44,hp:3000,atk:190,def:55,flee:60,exp:1700,jexp:1150,spd:110,aggro:true,shape:'beast',col:'#a9c6dc',size:15,drops:[['fang',.4],['orange',.1]],sig:{kind:'accessory',b:{agi:3,crit:5},txt:'+3 AGI, +5 CRIT'}},
  frostwisp:{name:'Frost Wisp',lv:47,hp:2800,atk:210,def:30,flee:80,exp:1900,jexp:1300,spd:90,aggro:true,range:160,shape:'ghost',col:'#bfe6ff',size:13,drops:[['shard',.4],['blue',.1]],sig:{kind:'weapon',b:{matk:50,int:2},txt:'+50 MATK, +2 INT'}},
  snowhulk:{name:'Snowhulk',lv:50,hp:5200,atk:240,def:85,flee:25,exp:2600,jexp:1800,spd:45,shape:'blob',col:'#e8f2f8',size:19,drops:[['fur',.4],['frostcap',.02]],sig:{kind:'armor',b:{vit:4,def:6},txt:'+4 VIT, +6 DEF'}},
  // #41 mini-bosses: each leads an escort pack and calls fallen escorts back below 60% and 30% HP
  hopperchief:{name:'Hopper Chieftain',lv:12,hp:3200,atk:75,def:15,flee:25,exp:2200,jexp:1500,spd:60,boss:true,mini:true,calls:true,shape:'beast',col:'#c89a6a',size:20,respawn:120,sigChance:.15,
    drops:[['hopcharm',.2],['tuft',1],['orange',.5],['emberore',.15]],sig:{kind:'accessory',b:{agi:3,luk:2},txt:'+3 AGI, +2 LUK'}},
  lupealpha:{name:'Greymane Alpha',lv:20,hp:7000,atk:130,def:30,flee:45,exp:6000,jexp:4000,spd:85,aggro:true,boss:true,mini:true,calls:true,shape:'beast',col:'#5a606c',size:22,respawn:120,sigChance:.15,
    drops:[['alphafang',.2],['pelt',1],['orange',.6],['emberore',.2]],sig:{kind:'weapon',b:{atk:18,crit:3},txt:'+18 ATK, +3 CRIT'}},
  scarabqueen:{name:'Scarab Queen',lv:30,hp:14000,atk:190,def:70,flee:30,exp:13000,jexp:8500,spd:50,aggro:true,boss:true,mini:true,calls:true,shape:'bug',col:'#2a5a7a',size:24,respawn:120,sigChance:.15,
    drops:[['queenamulet',.2],['carapace',1],['orange',.8],['glintstone',.3]],sig:{kind:'armor',b:{def:8,vit:3},txt:'+8 DEF, +3 VIT'}},
  frostmatron:{name:'Frost Matron',lv:52,hp:42000,atk:330,def:90,flee:60,exp:40000,jexp:26000,spd:70,aggro:true,boss:true,mini:true,calls:true,shape:'beast',col:'#dff0fa',size:24,respawn:150,sigChance:.15,
    drops:[['frostheart',.2],['fang',1],['orange',1],['glintstone',.4],['emberore',.4]],sig:{kind:'accessory',b:{int:4,maxsp:80},txt:'+4 INT, +80 Max SP'}},
  // #34 Mossdeep Caverns
  // #39 twelve more monsters (v0.67.0), appended to the end of each region's list so the server and game agree
  puffcap:{name:'Puffcap',lv:5,hp:95,atk:12,def:4,flee:6,exp:30,jexp:24,spd:40,shape:'mushroom',col:'#e8b0d0',size:11,el:'earth',drops:[['spore',.35],['red',.08]],sig:{kind:'head',b:{maxsp:25},txt:'+25 Max SP'}},
  dewdrop:{name:'Dewdrop',lv:8,hp:150,atk:17,def:5,flee:12,exp:48,jexp:36,spd:55,shape:'blob',col:'#7fc8f0',size:11,el:'water',drops:[['sap',.45],['blue',.03]],sig:{kind:'accessory',b:{int:2},txt:'+2 INT'}},
  barkling:{name:'Barkling',lv:15,hp:520,atk:44,def:28,flee:10,exp:180,jexp:130,spd:40,shape:'golem',col:'#8a6a42',size:14,el:'earth',drops:[['thorn',.45],['orange',.05]],sig:{kind:'armor',b:{def:6,vit:1},txt:'+6 DEF, +1 VIT'}},
  webspinner:{name:'Webspinner',lv:18,hp:640,atk:55,def:16,flee:30,exp:250,jexp:180,spd:70,aggro:true,shape:'bug',col:'#5a4a6a',size:13,el:'earth',ail:['poison',.15,6],drops:[['glowsilk',.35],['remedy',.05]],sig:{kind:'weapon',b:{dex:2,hit:8},txt:'+2 DEX, +8 HIT'}},
  shriekcap:{name:'Shriekcap',lv:21,hp:880,atk:76,def:20,flee:18,exp:340,jexp:230,spd:45,shape:'mushroom',col:'#d8c050',size:14,el:'earth',ail:['sleep',.12,4],drops:[['gloomspore',.35],['blue',.05]],sig:{kind:'head',b:{int:2,maxsp:30},txt:'+2 INT, +30 Max SP'}},
  crystalmite:{name:'Crystal Mite',lv:28,hp:1500,atk:105,def:65,flee:22,exp:640,jexp:430,spd:50,shape:'bug',col:'#a8d8f0',size:13,el:'water',drops:[['glintstone',.12],['crabshell',.35]],sig:{kind:'armor',b:{def:8,maxsp:40},txt:'+8 DEF, +40 Max SP'}},
  dunejackal:{name:'Dune Jackal',lv:24,hp:900,atk:84,def:22,flee:45,exp:430,jexp:300,spd:110,aggro:true,shape:'beast',col:'#c8a060',size:13,el:'earth',drops:[['pelt',.4],['orange',.06]],sig:{kind:'accessory',b:{agi:2,flee:8},txt:'+2 AGI, +8 FLEE'}},
  miragewisp:{name:'Mirage Wisp',lv:29,hp:1300,atk:104,def:18,flee:75,exp:690,jexp:470,spd:85,aggro:true,range:150,shape:'ghost',col:'#f0d890',size:13,el:'wind',ail:['blind',.12,5],drops:[['dust',.4],['blue',.07]],sig:{kind:'weapon',b:{matk:30},txt:'+30 MATK'}},
  gravehound:{name:'Grave Hound',lv:38,hp:2600,atk:160,def:38,flee:50,exp:1250,jexp:860,spd:115,aggro:true,undead:true,shape:'beast',col:'#5a5a62',size:15,el:'shadow',drops:[['bone',.45],['orange',.1]],sig:{kind:'accessory',b:{str:3,crit:3},txt:'+3 STR, +3 CRIT'}},
  ashgolem:{name:'Ash Golem',lv:42,hp:4800,atk:190,def:80,flee:15,exp:1650,jexp:1120,spd:40,aggro:true,shape:'golem',col:'#6a4a3a',size:18,el:'fire',drops:[['emberore',.08],['core',.35]],sig:{kind:'armor',b:{maxhp:300,def:4},txt:'+300 Max HP, +4 DEF'}},
  iceimp:{name:'Ice Imp',lv:46,hp:2900,atk:205,def:42,flee:70,exp:1850,jexp:1250,spd:110,aggro:true,shape:'imp',col:'#9ad0f0',size:12,el:'water',ail:['freeze',.1,2],drops:[['shard',.4],['blue',.1]],sig:{kind:'weapon',b:{matk:45,dex:2},txt:'+45 MATK, +2 DEX'}},
  glacierbeetle:{name:'Glacier Beetle',lv:49,hp:5600,atk:225,def:95,flee:20,exp:2450,jexp:1650,spd:42,shape:'bug',col:'#d0e8f8',size:16,el:'water',drops:[['fur',.35],['shard',.3]],sig:{kind:'armor',b:{def:10,vit:2},txt:'+10 DEF, +2 VIT'}},
  glowworm:{name:'Glowworm',lv:19,hp:900,atk:70,def:12,flee:22,exp:300,jexp:200,spd:40,shape:'bug',col:'#9fe08a',size:12,drops:[['glowsilk',.5],['red',.1]],sig:{kind:'accessory',b:{int:2,maxsp:30},txt:'+2 INT, +30 Max SP'}},
  cavebat:{name:'Cave Bat',lv:22,hp:820,atk:88,def:8,flee:60,exp:360,jexp:240,spd:95,aggro:true,shape:'beast',col:'#6a5a7a',size:11,drops:[['batwing',.45],['leaf',.04]],sig:{kind:'weapon',b:{agi:3},txt:'+3 AGI'}},
  stonecrab:{name:'Stone Crab',lv:26,hp:2400,atk:110,def:70,flee:15,exp:620,jexp:420,spd:35,shape:'bug',col:'#8a8478',size:15,drops:[['crabshell',.45],['glintstone',.03]],sig:{kind:'armor',b:{def:5,vit:2},txt:'+5 DEF, +2 VIT'}},
  gloomcap:{name:'Gloomcap',lv:28,hp:2000,atk:120,def:25,flee:30,exp:700,jexp:470,spd:50,aggro:true,shape:'mushroom',col:'#6a4a8a',size:14,drops:[['gloomspore',.45],['blue',.06]],sig:{kind:'head',b:{int:2,matk:12},txt:'+2 INT, +12 MATK'}},
  deepshade:{name:'Deepshade',lv:32,hp:2600,atk:150,def:30,flee:70,exp:950,jexp:640,spd:80,aggro:true,range:150,shape:'ghost',col:'#4a4a6a',size:14,drops:[['shadeveil',.4],['orange',.06]],sig:{kind:'weapon',b:{matk:25},txt:'+25 MATK'}},
  cavetroll:{name:'Cave Troll',lv:34,hp:5200,atk:200,def:60,flee:20,exp:1250,jexp:850,spd:45,aggro:true,shape:'golem',col:'#6a7a5a',size:18,drops:[['trollhide',.4],['emberore',.03]],sig:{kind:'armor',b:{maxhp:250,str:2},txt:'+250 Max HP, +2 STR'}},
  gloomking:{name:'Gloomcap King',lv:37,hp:30000,atk:260,def:60,flee:40,exp:16000,jexp:11000,spd:55,aggro:true,boss:true,shape:'mushroom',col:'#4a2a6a',size:28,respawn:150,sigChance:.2,
    drops:[['gloomhat',.25],['orange',1],['emberore',.5],['glintstone',.5],['gloomspore',1]],sig:{kind:'head',b:{int:4,matk:30,maxsp:60},txt:'+4 INT, +30 MATK, +60 Max SP'}},
  // (v2.3.786, owner OK) hp here is for one fighter: the server adds 70% for each more, up to 10 (sim.js wbScale)
  // #40 world bosses: the game server spawns one at a time in its region and announces it; the top damage dealer is the MVP
  thornmother:{name:'Thornmother',lv:24,hp:60000,atk:170,def:40,flee:30,exp:40000,jexp:26000,spd:50,aggro:true,boss:true,world:'woods',enrage:.5,shape:'blob',col:'#3f7a2a',size:30,leaf:true,sigChance:.2,
    drops:[['orange',1],['spore',1],['thorn',1],['lupeears',.15]],mvp:[['thorncrown',1],['emberore',1],['glintstone',1]],sig:{kind:'armor',b:{vit:4,maxhp:300},txt:'+4 VIT, +300 Max HP'}},
  dunetyrant:{name:'Dune Tyrant',lv:60,hp:450000,atk:480,def:125,flee:35,exp:150000,jexp:100000,spd:55,aggro:true,boss:true,world:'steppe',enrage:.5,shape:'bug',col:'#8a6a3a',size:32,sigChance:.2,
    drops:[['orange',1],['carapace',1],['needle',1],['turban',.15]],mvp:[['tyranthelm',1],['emberore',2],['glintstone',2]],sig:{kind:'weapon',b:{atk:30,str:3},txt:'+30 ATK, +3 STR'}},
  rimeheart:{name:'Rimeheart Colossus',lv:90,hp:1800000,atk:950,def:160,flee:40,exp:300000,jexp:205000,spd:45,aggro:true,boss:true,world:'glacier',enrage:.5,shape:'golem',col:'#8fc8e8',size:36,sigChance:.2,
    drops:[['orange',1],['shard',1],['fur',1],['frostcap',.15]],mvp:[['rimehalo',1],['emberore',3],['glintstone',3]],sig:{kind:'accessory',b:{int:5,matk:60},txt:'+5 INT, +60 MATK'}},
  warlord:{name:'Ashen Warlord',lv:45,hp:20000,atk:300,def:80,flee:40,exp:30000,jexp:20000,spd:70,aggro:true,boss:true,shape:'golem',col:'#7a2e1f',size:30,respawn:180,sigChance:.25,drops:[['crest',1],['orange',1],['blue',.6],['crown',.3]],sig:{kind:'armor',b:{str:5,vit:5,hppct:15},txt:'+5 STR, +5 VIT, +15% Max HP'}},
  // v1.7.0 Mirelight Fen (Lv 55-70): a misty marsh east of Frostpeak Pass; the Mire Matriarch leads a Bog Mantis escort
  bogling:{name:'Bogling',lv:54,hp:4200,atk:250,def:50,flee:40,exp:2900,jexp:1950,spd:48,shape:'blob',col:'#6b7a3a',size:14,el:'water',drops:[['bogmoss',.45],['orange',.1]],sig:{kind:'armor',b:{maxhp:350,vit:2},txt:'+350 Max HP, +2 VIT'}},
  fenlurker:{name:'Fen Lurker',lv:57,hp:5000,atk:285,def:70,flee:45,exp:3400,jexp:2300,spd:105,aggro:true,shape:'beast',col:'#3f5a3a',size:16,el:'water',drops:[['lurkerscale',.4],['orange',.1]],sig:{kind:'accessory',b:{str:3,crit:4},txt:'+3 STR, +4 CRIT'}},
  marshwisp:{name:'Marsh Wisp',lv:59,hp:3900,atk:300,def:35,flee:95,exp:3600,jexp:2450,spd:90,aggro:true,range:170,shape:'ghost',col:'#b8f0a0',size:13,el:'wind',ail:['blind',.12,5],drops:[['wispglow',.4],['blue',.1]],sig:{kind:'weapon',b:{matk:60,int:3},txt:'+60 MATK, +3 INT'}},
  rotcap:{name:'Rotcap',lv:61,hp:5600,atk:310,def:45,flee:30,exp:3900,jexp:2650,spd:45,shape:'mushroom',col:'#9a8a3a',size:15,el:'earth',ail:['poison',.18,6],drops:[['rotspore',.45],['remedy',.08]],sig:{kind:'head',b:{int:3,maxsp:60},txt:'+3 INT, +60 Max SP'}},
  miregolem:{name:'Mire Golem',lv:64,hp:8200,atk:340,def:110,flee:20,exp:4600,jexp:3100,spd:40,aggro:true,shape:'golem',col:'#4a5a3a',size:19,el:'earth',drops:[['mirestone',.4],['emberore',.06]],sig:{kind:'armor',b:{def:10,maxhp:300},txt:'+10 DEF, +300 Max HP'}},
  bogmantis:{name:'Bog Mantis',lv:67,hp:6200,atk:380,def:60,flee:75,exp:5000,jexp:3400,spd:115,aggro:true,shape:'bug',col:'#6aa04a',size:15,el:'wind',drops:[['mantisblade',.4],['orange',.12]],sig:{kind:'weapon',b:{atk:28,agi:2},txt:'+28 ATK, +2 AGI'}},
  mirematriarch:{name:'Mire Matriarch',lv:70,hp:60000,atk:420,def:100,flee:60,exp:55000,jexp:36000,spd:60,aggro:true,boss:true,mini:true,calls:true,shape:'bug',col:'#3a6a2a',size:25,respawn:150,sigChance:.15,
    drops:[['fenlantern',.2],['mantisblade',1],['orange',1],['glintstone',.4],['emberore',.4]],sig:{kind:'accessory',b:{agi:4,crit:6},txt:'+4 AGI, +6 CRIT'}},
};
// #15 monster skills run by the server (heal / blink / bolt) and #16 pack monsters that call their kind
const MOB_SKILL={mushcap:'heal',gloomcap:'heal',shriekcap:'heal',miragewisp:'blink',deepshade:'blink',emberimp:'blink',iceimp:'bolt',frostwisp:'bolt',wraith:'bolt',marshwisp:'blink',rotcap:'heal'};
const MOB_PACK=['greylupe','hopper','dunejackal','gravehound','rimestalker','fenlurker'];
for(const id in MOB_SKILL)MOBS[id].skill=MOB_SKILL[id];for(const id of MOB_PACK)MOBS[id].pack=true;
for(const id in MOBS){const m=MOBS[id];m.id=id;m.hit=m.lv*2+12;
  ITEMS[id+'_sig']={name:m.name+' Sigil',type:'sigil',kind:m.sig.kind,b:m.sig.b,price:m.boss?20000:600,col:'#ffcf5a',g:'✦',desc:`Socket into ${/^[aeiou]/.test(m.sig.kind)?'an':'a'} ${m.sig.kind}: ${m.sig.txt}.`};}

const ZONES={
  town:{name:'Hearthvale',w:48,h:36,theme:'town',safe:true,lvl:'Safe town',links:{east:'meadow'}},
  meadow:{name:'Greenmoss Meadow',w:64,h:44,theme:'meadow',seed:11,density:.045,ponds:3,lvl:'Lv 1–10',mobs:[['sproutling',16],['hopper',10],['mossbug',9],['hopperchief',1],['hopper',4,'hopperchief'],['puffcap',4],['dewdrop',3]],links:{west:'town',east:'woods'}},
  woods:{name:'Whispering Woods',w:64,h:46,theme:'woods',seed:23,density:.11,ponds:2,lvl:'Lv 10–20',mobs:[['thornling',13],['greylupe',10],['mushcap',9],['lupealpha',1],['greylupe',4,'lupealpha'],['barkling',4],['webspinner',3]],links:{west:'meadow',east:'dunes'},stairs:'deep1'},
  // #34 Mossdeep Caverns: a dungeon under the woods; each floor is harder, the Gloomcap King waits at the bottom
  deep1:{name:'Mossdeep Caverns B1',w:54,h:38,theme:'cave',music:'crypt',dungeon:1,seed:81,density:.13,ponds:1,lvl:'Lv 18–25 · dungeon',mobs:[['glowworm',13],['cavebat',11],['shriekcap',4]],links:{west:'woods',east:'deep2'}},
  deep2:{name:'Mossdeep Caverns B2',w:54,h:38,theme:'cave',music:'crypt',dungeon:2,seed:93,density:.14,ponds:2,lvl:'Lv 25–31 · dungeon',mobs:[['stonecrab',12],['gloomcap',11],['cavebat',5],['crystalmite',4]],links:{west:'deep1',east:'deep3'}},
  deep3:{name:'Mossdeep Caverns B3',w:54,h:38,theme:'cave',music:'crypt',dungeon:3,seed:107,density:.15,ponds:1,lvl:'Lv 31–37 · boss',mobs:[['deepshade',11],['cavetroll',9],['gloomcap',4],['gloomking',1]],links:{west:'deep2'}},
  dunes:{name:'Ashen Dunes',w:68,h:46,theme:'dunes',seed:37,density:.04,ponds:1,lvl:'Lv 20–32',mobs:[['scarab',13],['wraith',10],['cactoid',9],['scarabqueen',1],['scarab',4,'scarabqueen'],['dunejackal',4],['miragewisp',3]],links:{west:'woods',east:'crypt'}},
  crypt:{name:'Cinder Crypt',w:60,h:44,theme:'crypt',seed:51,density:.07,ponds:3,lvl:'Lv 32–45 · boss',mobs:[['bonearcher',12],['emberimp',11],['warlord',1],['gravehound',4],['ashgolem',3]],links:{west:'dunes',east:'frost'}},
  // Stage 6 arena: four pits for ranked matches (js/arena.js); reached from the Arena Master in Hearthvale
  // Stage 6 guild war: the Ember Crystal sits in a ring at the centre (js/guildwar.js); reached from the Keep Herald in Hearthvale
  keep:{name:'Emberkeep',w:44,h:34,theme:'keep',music:'crypt',safe:true,lvl:'Guild war',links:{}},
  // (v2.3.730) the Sigil Spire's one private room (js/spire.js); the game server brings the monsters
  // (v2.3.733) Hearthvale while monsters attack it (js/siege.js): the same map as the town, a place of its own
  siege:{name:'Hearthvale Under Attack',w:48,h:36,theme:'town',music:'boss',dungeon:-8,lvl:'Lv 10+',mobs:[],links:{}},
  spire:{name:'Sigil Spire',w:28,h:28,theme:'spire',music:'crypt',dungeon:-9,lvl:'Lv 30+',mobs:[],links:{}},
  arena:{name:'Ember Arena',w:48,h:34,theme:'arena',music:'boss',safe:true,lvl:'Open PvP',links:{}},
  frost:{name:'Frostpeak Pass',w:64,h:44,theme:'frost',seed:67,density:.08,ponds:3,lvl:'Lv 42–55',mobs:[['rimestalker',12],['frostwisp',11],['snowhulk',9],['frostmatron',1],['rimestalker',3,'frostmatron'],['iceimp',4],['glacierbeetle',3]],links:{west:'crypt',east:'fen'}},
  // v1.7.0 Mirelight Fen: many ponds, willow-dark trees and green fireflies
  fen:{name:'Mirelight Fen',w:66,h:46,theme:'fen',seed:131,density:.08,ponds:13,lvl:'Lv 55–70',mobs:[['bogling',14],['fenlurker',9],['marshwisp',7],['rotcap',6],['miregolem',4],['mirematriarch',1],['bogmantis',3,'mirematriarch'],['bogmantis',2]] /* v2.3.205: roaming Bog Mantis 4 -> 2 (Lv 67, aggressive, fastest here), +2 Bogling */,links:{west:'frost'}},
};
const KEEP_C=[22,17],KEEP_R=4; // the crystal (tile) and its capture ring (tiles); the server uses the same numbers
const ARENA_PITS=[[12,9],[35,9],[12,26],[35,26]];
const ZONE_ORDER=['town','meadow','woods','dunes','crypt','frost','fen'];
const THEMES={
  town:{g:['#6aa553','#6ea957','#66a050'],path:'#c9b07a',canopy:['#3f7d34','#4e9440'],water:'#4a8fc8',cob:'#a59f93'},
  meadow:{g:['#5e9b4a','#62a04d','#5a9446'],path:'#c9b07a',canopy:['#3f7d34','#4e9440'],water:'#3f7fb8'},
  woods:{g:['#3d6b35','#406f38','#3a6532'],path:'#8a7552',canopy:['#24502a','#2f6334'],water:'#2f5f80'},
  dunes:{g:['#d9bf85','#dcc38a','#d4b97e'],path:'#c2a46c',rock:['#9c7b55','#7d6043'],water:'#3ea0b0'},
  fen:{g:['#4f6a45','#53704a','#4b6541'],path:'#7a6a4a',canopy:['#2f4a2a','#3d5a32'],water:'#3f5f4a'},
  frost:{g:['#e6edf2','#edf2f6','#e1e9ef'],path:'#b7c6d2',canopy:['#9fb8c8','#f5f9fc'],water:'#8fc0dc'},
  cave:{g:['#3b3530','#3f3833','#37312c'],path:'#55493e',rock:['#2c2622','#4d443b'],water:'#2a5f6a',dark:true},
  keep:{g:['#5d5a62','#615e66','#59565e'],path:'#c9a24a',cob:'#7a7480',rock:['#3e3a44','#5a5560'],water:'#d4521f',lava:true},
  spire:{g:['#57507a','#5c5580','#524b74'],path:'#7a6aa8',cob:'#8a7cb8',rock:['#4a3f74','#7d6fa6'],water:'#15122e',lava:true,tex:'keep',rockKind:'pillar',rocky:true},
  arena:{g:['#d2b483','#d6b98a','#cdae7c'],path:'#b8925e',cob:'#8f8375',rock:['#6e5a48','#8a735c'],water:'#3ea0b0'},
  crypt:{g:['#3a3842','#3d3b46','#37353f'],path:'#55505e',rock:['#26242c','#4a4654'],water:'#d4521f',lava:true},
};

/* ================= skills ================= */
const SKILLS={
  firstaid:{name:'First Aid',max:10,col:'#7fd38a',g:'+',sp:l=>3,cd:1.5,kind:'self',desc:l=>`Heal ${8+l*7} HP.`,run:l=>healP(8+l*7)},
  cleave:{name:'Cleave',max:10,col:'#e06a5a',g:'C',sp:l=>6+l,cd:.8,kind:'target',range:55,desc:l=>`A heavy strike for ${150+l*30}% ATK that never misses, ${15+l*2}% chance to stun.`,
    run:(l,t)=>{fx.push({k:'slash',x:t.x,y:t.y,t0:now,dur:.25});dealPhys(t,1.5+l*.3,{sure:true,ail:['stun',.15+l*.02,1.5]});}},
  whirl:{name:'Whirlwind',max:10,col:'#e0904a',g:'W',sp:l=>12+l*2,cd:2.5,kind:'self',desc:l=>`Spin and hit every foe within 95px for ${120+l*20}% ATK.`,
    run:l=>{fx.push({k:'ring',x:P.x,y:P.y,r:95,col:'#ffb070',t0:now,dur:.35});aoe(P.x,P.y,95,m=>dealPhys(m,1.2+l*.2,{sure:true}));}},
  ironwill:{name:'Iron Will',max:10,col:'#b0b8c8',g:'I',sp:l=>20,cd:20,kind:'self',desc:l=>`For 60s: +${l*4} DEF and +${l*2} HP regen per second.`,
    run:l=>buff('ironwill','Iron Will',60,{def:l*4,regen:l*2})},
  emberbolt:{name:'Ember Bolt',max:10,col:'#ff8a3a',g:'E',sp:l=>5+l*2,cd:.7,kind:'target',range:230,desc:l=>`Hurl fire for ${140+l*30}% MATK.`,
    run:(l,t)=>shoot(P,t,'orb','#ff8a3a',()=>dealMag(t,1.4+l*.3,'fire'))},
  frostnova:{name:'Frost Nova',max:10,col:'#8fd0f0',g:'F',sp:l=>14+l*2,cd:3,kind:'self',desc:l=>`Water damage to foes within 115px: ${100+l*20}% MATK, slowed for ${(2+l*.3).toFixed(1)}s, ${30+l*3}% chance to freeze them.`,
    run:l=>{fx.push({k:'nova',x:P.x,y:P.y,r:115,t0:now,dur:.5});aoe(P.x,P.y,115,m=>{dealMag(m,1+l*.2,'water',['freeze',.3+l*.03,1.5+l*.1]);slowMob(m,2+l*.3);});}},
  arcstorm:{name:'Arc Storm',max:10,col:'#c8b0ff',g:'S',sp:l=>25+l*3,cd:4,kind:'area',range:250,radius:105,desc:l=>`Call lightning on your target's area: ${220+l*40}% MATK to all within 105px.`,
    run:(l,x,y)=>{for(let i=0;i<6;i++)fx.push({k:'bolt',x:x+rnd(-80,80),y:y+rnd(-60,60),t0:now+i*.05,dur:.3});fx.push({k:'ring',x,y,r:105,col:'#c8b0ff',t0:now,dur:.4});aoe(x,y,105,m=>dealMag(m,2.2+l*.4,'wind'));}},
  twinshot:{name:'Twin Shot',max:10,col:'#9fe08a',g:'T',sp:l=>6+l,cd:.6,kind:'target',range:250,desc:l=>`Fire two arrows, each ${75+l*12.5}% ATK.`,
    run:(l,t)=>{shoot(P,t,'arrow','#e8dcb0',()=>dealPhys(t,.75+l*.125,{sure:true}));setTimeout(()=>{if(!t.dead)shoot(P,t,'arrow','#e8dcb0',()=>dealPhys(t,.75+l*.125,{sure:true}));},110);}},
  arrowrain:{name:'Arrow Rain',max:10,col:'#d8e070',g:'R',sp:l=>18+l*2,cd:3,kind:'area',range:250,radius:110,desc:l=>`Rain arrows on your target's area: ${130+l*25}% ATK to all within 110px.`,
    run:(l,x,y)=>{for(let i=0;i<14;i++)fx.push({k:'arrowfall',x:x+rnd(-100,100),y:y+rnd(-80,80),t0:now+i*.03,dur:.35});aoe(x,y,110,m=>dealPhys(m,1.3+l*.25,{sure:true}));}},
  hawkeye:{name:'Hawk Eye',max:10,col:'#e0c070',g:'H',sp:l=>22,cd:20,kind:'self',desc:l=>`For 90s: +${l*2} DEX and +${l} CRIT.`,
    run:l=>buff('hawkeye','Hawk Eye',90,{dex:l*2,crit:l})},
  smite:{name:'Smite',max:10,col:'#fff0a0',g:'S',sp:l=>7+l*2,cd:.8,kind:'target',range:210,desc:l=>`Holy light for ${150+l*30}% MATK, double against Shadow monsters.`,
    run:(l,t)=>{fx.push({k:'pillar',x:t.x,y:t.y,t0:now,dur:.45});dealMag(t,1.5+l*.3,'holy');}},
  mend:{name:'Mend',max:10,col:'#7fd38a',g:'M',sp:l=>10+l*3,cd:1.2,kind:'self',desc:l=>`Heal yourself for ${20*l} + ${100+l*40}% MATK and cure ailments.`,
    run:l=>{healP(Math.round(20*l+S.matk*(1+l*.4)));cureAll();}},
  blessing:{name:'Blessing',max:10,col:'#f0e0a0',g:'B',sp:l=>24,cd:20,kind:'self',desc:l=>`For 120s: +${l} STR, INT and DEX.`,
    run:l=>buff('blessing','Blessing',120,{str:l,int:l,dex:l})},
};

// #8 spells take time to cast (seconds before DEX); everything else is instant
const CAST={emberbolt:.6,frostnova:.8,arcstorm:1.4,smite:.5,mend:.7,arrowrain:.4};
/* ================= utilities ================= */
const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
// (v2.3.59, user request) no stat stops growing: below `knee` a bonus counts in full (as before); above it every bit
// more still counts, less and less, getting ever closer to `top` without reaching it. So a new item always raises the
// number on the Status window, but nothing becomes 100% (never hit, always double, no damage at all).
const softCap=(v,knee,top)=>v<=knee?v:knee+(top-knee)*(1-Math.exp(-(v-knee)/(top-knee)));
// where the build stats stop counting in full, and the top they rise toward ([full until, top]); computeStats and the Sigil Forge's
// "limits" box (js/sigillimit.js) both read this
const STAT_KNEE={cast:[70,100],dbl:[60,100],dmgred:[50,90],pierce:[40,90],wound:[30,70],silence:[10,35],truestrike:[20,70],steady:[40,90]};
const soft1=(v,knee,top)=>Math.min(top-.1,Math.round(softCap(v,knee,top)*10)/10); // shown with one decimal so small gains still show
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fmt=n=>{n=Math.round(n);const s=String(Math.abs(n));let o=s.length>3?s.replace(/\B(?=(\d{3})+(?!\d))/g,','):s;return n<0?'-'+o:o;};
function seeded(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const expNeed=lv=>Math.floor(20*Math.pow(lv,1.9)+20);
const jexpNeed=jl=>Math.floor(15*Math.pow(jl,1.8)+15);
const jobMax=c=>c==='novice'?10:50;
// (v2.3.4, user request) attack speed as an ASPD number, as in the classic games: attacks a second = 50 / (200 - ASPD),
// so 1 a second is 150, 3.33 is 185 and 5 a second is 190. (v2.3.59) no top any more: it creeps on toward 200 (8 a
// second is 194). Only how it is shown: the game still runs on S.delay.
const aspdOf=delay=>delay>0?Math.max(0,Math.min(199,Math.round(200-50*delay))):0;
// the first jobs a Novice can choose (the Shade is added in js/shade.js)
const JOB_FIRST=['warden','arcanist','ranger','cleric','shade'];
const statCost=v=>Math.floor((v-1)/10)+2;


/* ================= two more regions next to Hearthvale (v1.17.0) =================
   North gate: Windwhistle Heights (Lv 5-15), windy rocky hills, old standing stones and a shepherd's camp.
   South gate: Willowmere Farms (Lv 8-18), fields, a river, scarecrows and a ferry.
   They sit between Greenmoss Meadow (1-10) and the Whispering Woods (10-20), and the first-job stories
   (js/jobstory.js) take place there. Kept in data.js so tools/export-world.js hands them to the game server. */
Object.assign(ZONES,{
  heights:{name:'Windwhistle Heights',w:60,h:44,theme:'heights',seed:149,density:.07,ponds:1,music:'meadow',lvl:'Lv 5–15',
    mobs:[['pebblet',12],['gustwisp',9],['ridgeram',9],['screebeetle',7],['hornback',1],['ridgeram',4,'hornback']],links:{south:'town'}},
  farms:{name:'Willowmere Farms',w:64,h:44,theme:'farms',seed:163,density:.035,ponds:5,music:'meadow',lvl:'Lv 8–18',
    mobs:[['turnipsprite',12],['mudpuddle',9],['cropweevil',8],['reedsnapper',6],['grandscarecrow',1],['turnipsprite',4,'grandscarecrow']],links:{north:'town'}}});
ZONES.town.links.north='heights';ZONES.town.links.south='farms';
ZONE_ORDER.splice(ZONE_ORDER.indexOf('meadow')+1,0,'heights','farms');
Object.assign(THEMES,{
  heights:{g:['#7f9a5e','#83a062','#7a955a'],path:'#b8a37a',canopy:['#3f6a3a','#4e7d44'],rock:['#a49c8e','#7e776b'],water:'#5f8fb0'},
  farms:{g:['#78b052','#7cb556','#73aa4e'],path:'#c9a66a',canopy:['#4a8a38','#5a9e44'],water:'#4a8fc8'}});
Object.assign(ITEMS,{
  pebble:{name:'Smooth Pebble',type:'etc',price:14,col:'#a49c8e',g:'•'},
  wispbreath:{name:'Wisp Breath',type:'etc',price:22,col:'#d8eef0',g:'•'},
  ramhorn:{name:'Ram Horn',type:'etc',price:34,col:'#e8e0d0',g:'•'},
  screeshell:{name:'Scree Shell',type:'etc',price:42,col:'#7a7468',g:'•'},
  turnip:{name:'Plump Turnip',type:'etc',price:20,col:'#e8e0f0',g:'•'},
  mudclump:{name:'Clump of Mud',type:'etc',price:26,col:'#7a5a3a',g:'•'},
  weevilhusk:{name:'Weevil Husk',type:'etc',price:40,col:'#a8803a',g:'•'},
  riverreed:{name:'River Reed',type:'etc',price:48,col:'#4a7a5a',g:'•'},
  hornbackcrest:{name:'Hornback Crest',type:'accessory',b:{vit:3,str:2,maxhp:150},price:5200,lv:12,slots:1,col:'#cfc4b0',g:'O',desc:'Dropped by Old Hornback. VIT +3 · STR +2 · Max HP +150.'},
  scarecrowhat:{name:'Scarecrow Hat',type:'head',b:{luk:3,flee:8},price:6400,lv:15,slots:0,col:'#d8b860',g:'^',desc:'Dropped by the Grand Scarecrow. LUK +3 · FLEE +8.'}});
Object.assign(MOBS,{
  // Windwhistle Heights
  pebblet:{name:'Pebblet',lv:6,hp:110,atk:13,def:10,flee:4,exp:34,jexp:26,spd:36,shape:'golem',col:'#a49c8e',size:11,el:'earth',drops:[['pebble',.5],['red',.08]],sig:{kind:'armor',b:{def:3,maxhp:40},txt:'+3 DEF, +40 Max HP'}},
  gustwisp:{name:'Gust Wisp',lv:8,hp:130,atk:17,def:4,flee:22,exp:46,jexp:35,spd:70,shape:'ghost',col:'#d8eef0',size:11,el:'wind',drops:[['wispbreath',.45],['blue',.03]],sig:{kind:'accessory',b:{agi:1,flee:5},txt:'+1 AGI, +5 FLEE'}},
  ridgeram:{name:'Ridge Ram',lv:10,hp:230,atk:26,def:12,flee:12,exp:80,jexp:60,spd:70,shape:'beast',col:'#e8e0d0',size:14,drops:[['ramhorn',.45],['red',.1]],sig:{kind:'weapon',b:{atk:10},txt:'+10 ATK'}},
  screebeetle:{name:'Scree Beetle',lv:12,hp:320,atk:32,def:24,flee:8,exp:115,jexp:85,spd:44,shape:'bug',col:'#7a7468',size:13,el:'earth',drops:[['screeshell',.45],['orange',.05]],sig:{kind:'armor',b:{def:6},txt:'+6 DEF'}},
  hornback:{name:'Old Hornback',lv:15,hp:4200,atk:92,def:22,flee:22,exp:3000,jexp:2000,spd:62,boss:true,mini:true,calls:true,shape:'beast',col:'#cfc4b0',size:21,respawn:120,sigChance:.15,
    drops:[['hornbackcrest',.2],['ramhorn',1],['orange',.5],['emberore',.15]],sig:{kind:'accessory',b:{vit:3,str:2},txt:'+3 VIT, +2 STR'}},
  // Willowmere Farms
  turnipsprite:{name:'Turnip Sprite',lv:9,hp:160,atk:20,def:6,flee:10,exp:55,jexp:42,spd:50,shape:'leaf',col:'#e8e0f0',size:11,el:'earth',drops:[['turnip',.5],['red',.08]],sig:{kind:'head',b:{maxhp:60},txt:'+60 Max HP'}},
  mudpuddle:{name:'Mudpuddle',lv:11,hp:260,atk:26,def:8,flee:6,exp:92,jexp:68,spd:36,shape:'blob',col:'#7a5a3a',size:13,el:'water',drops:[['mudclump',.5],['orange',.04]],sig:{kind:'armor',b:{vit:2,maxhp:60},txt:'+2 VIT, +60 Max HP'}},
  cropweevil:{name:'Crop Weevil',lv:13,hp:340,atk:36,def:18,flee:20,exp:125,jexp:92,spd:62,shape:'bug',col:'#a8803a',size:12,drops:[['weevilhusk',.45],['red',.1]],sig:{kind:'accessory',b:{dex:2},txt:'+2 DEX'}},
  reedsnapper:{name:'Reed Snapper',lv:15,hp:450,atk:44,def:20,flee:16,exp:170,jexp:125,spd:58,shape:'beast',col:'#4a7a5a',size:14,el:'water',drops:[['riverreed',.45],['orange',.06]],sig:{kind:'weapon',b:{atk:12,dex:1},txt:'+12 ATK, +1 DEX'}},
  grandscarecrow:{name:'Grand Scarecrow',night:true,lv:18,hp:6000,atk:115,def:28,flee:30,exp:5000,jexp:3400,spd:55,aggro:true,boss:true,mini:true,calls:true,shape:'golem',col:'#d8b860',size:22,respawn:120,sigChance:.12,
    drops:[['scarecrowhat',.2],['weevilhusk',1],['orange',.6],['emberore',.2]],sig:{kind:'weapon',b:{atk:15,luk:2},txt:'+15 ATK, +2 LUK'}}});
// the same setup every other monster had above: id, hit, its sigil; the Gust Wisp blinks and Ridge Rams call their herd
MOBS.gustwisp.skill='blink';MOBS.ridgeram.pack=true;
for(const id of ['pebblet','gustwisp','ridgeram','screebeetle','hornback','turnipsprite','mudpuddle','cropweevil','reedsnapper','grandscarecrow']){const m=MOBS[id];m.id=id;m.hit=m.lv*2+12;
  ITEMS[id+'_sig']={name:m.name+' Sigil',type:'sigil',kind:m.sig.kind,b:m.sig.b,price:m.boss?20000:600,col:'#ffcf5a',g:'✦',desc:`Socket into ${/^[aeiou]/.test(m.sig.kind)?'an':'a'} ${m.sig.kind}: ${m.sig.txt}.`};}
