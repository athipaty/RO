"use strict";
/* ================= How to play, for phones (v1.66.2) =================
   The help page was written for a keyboard and mouse (WASD, Tab, X, C, K, J, G, B, E, right-click) and still described
   the world of v1.20. Sigilheart is played on phones, so the page now speaks of drags, taps and buttons, and covers the
   world as it is: the winding roads, the floors below, the island, the forge and refining, elements, party voice.
   English and Thai side by side (ui.js asks for it; the rest of the help window is unchanged). */
const HELP_PHONE=[
  ['Moving and fighting','การเดินและการต่อสู้',
   'Drag anywhere on the screen to walk, or tap the ground to walk there. Tap a monster to attack it until it falls. The big red sword button attacks the nearest monster; your skills sit on the round buttons around it.',
   'ลากนิ้วที่ไหนก็ได้บนจอเพื่อเดิน หรือแตะพื้นเพื่อเดินไปตรงนั้น แตะมอนสเตอร์เพื่อโจมตีจนมันล้ม ปุ่มดาบสีแดงใหญ่จะโจมตีมอนสเตอร์ที่ใกล้ที่สุด สกิลของคุณอยู่บนปุ่มกลมรอบ ๆ'],
  ['Auto-hunt','ล่าอัตโนมัติ',
   'The Auto button fights for you: it picks the nearest monster and drinks a tonic when your HP runs low. Choose Stay here to guard one spot, or Roam to hunt the area.',
   'ปุ่ม Auto จะสู้ให้คุณ: เลือกมอนสเตอร์ที่ใกล้ที่สุดและดื่มยาเมื่อ HP ใกล้หมด เลือก “อยู่ที่นี่” เพื่อเฝ้าจุดเดียว หรือ “เดินล่า” เพื่อล่าทั่วบริเวณ'],
  ['Healing','การฟื้นฟู',
   'The red bottle button drinks a Red Tonic. Out of a fight, tap the sit button to recover HP and SP faster. The store in Hearthvale sells more tonics.',
   'ปุ่มขวดแดงคือดื่ม Red Tonic ตอนไม่ได้สู้ แตะปุ่มนั่งเพื่อฟื้น HP และ SP เร็วขึ้น ร้านค้าในHearthvaleขายยาเพิ่ม'],
  ['Levels, stats and skills','เลเวล สถานะ และสกิล',
   'Base levels give stat points, job levels give skill points. Open Stats or Skills from the buttons on the left and spend them there. At Job Lv 10, Guildmaster Corvin in Hearthvale gives you your first job (Warden, Arcanist, Ranger, Cleric, Shade or Gunslinger); at Job Lv 40 an advanced calling.',
   'เลเวลฐานให้แต้มสถานะ เลเวลอาชีพให้แต้มสกิล เปิดสถานะหรือสกิลจากปุ่มด้านซ้าย เมื่อถึง Job Lv 10 หัวหน้ากิลด์คอร์วินใน Hearthvale จะมอบอาชีพแรก และที่ Job Lv 40 อาชีพขั้นสูง'],
  ['Quests','เควส',
   'People with a gold ! have a quest for you; a ? means you can hand one in. The chip at the top of the screen and the gold arrow show where to go next; tap the chip for your quest log. Start with Elder Hollis in Travellers\' Rest.',
   'คนที่มี ! สีทองมีเควสให้คุณ ส่วน ? คือส่งเควสได้ ป้ายด้านบนจอและลูกศรสีทองบอกว่าต้องไปไหนต่อ แตะป้ายเพื่อเปิดสมุดเควส เริ่มจากผู้เฒ่าฮอลลิสที่ย่านพักนักเดินทาง'],
  ['The world','โลก',
   'Hearthvale and the capital Aurelmark stand in the middle; four winding roads lead out, and the farther you go the stronger the monsters. The map button opens the world map: drag it to look around, and use the arrows in its corner to step from region to region. A ▼ marks a region with stairs down to a dungeon.',
   'Hearthvaleและเมืองหลวงออเรลมาร์กอยู่ตรงกลาง มีถนนคดเคี้ยวสี่สายออกไป ยิ่งไกลมอนสเตอร์ยิ่งแข็ง ปุ่มแผนที่เปิดแผนที่โลก: ลากเพื่อเลื่อนดู และใช้ลูกศรที่มุมเพื่อไปทีละดินแดน ▼ คือดินแดนที่มีบันไดลงดันเจี้ยน'],
  ['Travel','การเดินทาง',
   'Tobin at the Waystation in Hearthvale sends you to any place you have walked to, for a fare; a Waystone Shard does the same anywhere, once. Both have a ⇄ toggle between the world map and the floors below.',
   'โทบินที่สถานีเดินทางในHearthvaleส่งคุณไปที่ไหนก็ได้ที่เคยเดินไป โดยเสียค่าเดินทาง ศิลาเดินทางทำแบบเดียวกันได้ทุกที่หนึ่งครั้ง ทั้งสองมีปุ่ม ⇄ สลับระหว่างแผนที่โลกกับชั้นใต้ดิน'],
  ['Dungeons and the island','ดันเจี้ยนและเกาะ',
   'Stairs in Whispering Woods lead down into the Mossdeep Caverns, and in Cinderpeak Caldera into the Molten Depths: three floors each, a boss at the bottom. The Tidewater Isle lies far out at sea: the boat at the Willowmere Farms pier takes heroes of Lv 38 and up. Everything there is water, so bring wind.',
   'บันไดในป่ากระซิบพาลงถ้ำมอสดีป และในแอ่งภูเขาไฟซินเดอร์พีคพาลงโมลเทนเดปธ์ แห่งละสามชั้น มีบอสที่ชั้นล่างสุด เกาะไทด์วอเตอร์อยู่ไกลกลางทะเล: เรือที่ท่าไร่วิลโลว์เมียร์รับผู้กล้าเลเวล 38 ขึ้นไป ทุกอย่างที่นั่นเป็นธาตุน้ำ จงพกธาตุลมไป'],
  ['Gear, forging and refining','อุปกรณ์ การตีและการตีบวก',
   'Brannoc the Smith in Hearthvale forges gear from monster materials and refines it: Ember Ore for weapons, Glintstone for armour. He sells 3 of each a day per account (all your heroes together); more comes from monsters and smelting, and he can re-smelt one ore into the other. Up to +4 a refine always works; from +5 it can fail, and a failed refine drops the piece back one level (it never breaks).',
   'แบรนน็อคช่างตีเหล็กในHearthvaleตีอุปกรณ์จากวัตถุดิบมอนสเตอร์และตีบวกให้: แร่เอมเบอร์สำหรับอาวุธ กลินต์สโตนสำหรับชุดเกราะ เขาขายให้วันละ 3 ก้อนต่อบัญชี (ทุกตัวละครรวมกัน) หาเพิ่มได้จากมอนสเตอร์ และการหลอม และหลอมแร่ชนิดหนึ่งเป็นอีกชนิดได้ ถึง +4 ตีบวกสำเร็จเสมอ ตั้งแต่ +5 อาจพลาด ถ้าพลาดของจะลดลงหนึ่งขั้น (ไม่แตก)'],
  ['Map Sets','ชุดประจำแผนที่',
   'Every hunting map has its own 3-piece set (head, shoes, accessory). 1) Hunt there for its material: elites and bosses drop the most. 2) Bring the items to Brannoc (Forge → 📜 Map Sets): no recipe needed, he forges the piece. Wear 2 pieces for a bonus, all 3 for the set\'s special power. The Library lists every set.',
   'ทุกแผนที่ล่ามอนสเตอร์มีชุด 3 ชิ้นของตัวเอง (หัว รองเท้า เครื่องประดับ) 1) ล่าที่นั่นเพื่อเก็บวัตถุดิบ อีลีทและบอสดรอปมากที่สุด 2) นำของไปให้บรานน็อค (ตีเหล็ก → 📜 ชุดประจำแผนที่) ไม่ต้องใช้สูตร เขาตีชิ้นนั้นให้เลย สวม 2 ชิ้นได้โบนัส ครบ 3 ชิ้นได้พลังพิเศษของชุด ห้องสมุดมีรายการทุกชุด'],
  ['Sigils','ซิกิล',
   'Every monster has a small chance to drop its sigil. Tap a sigil in your bag to socket it into gear with a free slot: its bonus counts while you wear the gear. Sigilwright Dorn in Aurelmark takes a sigil out again for gold. The Sigil album rewards collecting a whole region.',
   'มอนสเตอร์ทุกตัวมีโอกาสเล็กน้อยที่จะดรอปซิกิล แตะซิกิลในกระเป๋าเพื่อใส่ลงอุปกรณ์ที่มีช่องว่าง ได้โบนัสตลอดที่สวมอยู่ ถ้าอยากถอด ช่างซิกิลดอร์นในออเรลมาร์กถอดให้ได้โดยจ่ายโกลด์ สมุดสะสมซิกิลให้รางวัลเมื่อสะสมครบทั้งดินแดน'],
  ['Party and voice','ปาร์ตี้และเสียง',
   'Hunt near other players for a party bonus. In a party, tap 🎙 in the party box to talk; when someone in your party is talking you start listening by yourself. Follow walks behind a party member, through gates too.',
   'ล่าใกล้ผู้เล่นอื่นเพื่อรับโบนัสปาร์ตี้ ในปาร์ตี้ แตะ 🎙 ในกล่องปาร์ตี้เพื่อพูด เมื่อมีคนในปาร์ตี้พูด คุณจะเริ่มฟังเอง ปุ่มติดตามจะเดินตามเพื่อนในปาร์ตี้ ผ่านประตูได้ด้วย'],
  ['Duels, arena and guilds','ดวล อารีน่า และกิลด์',
   'Challenge someone in the same region: tap them, then Duel. The first to fall to 1 HP loses, nobody dies. The Arena Master in Hearthvale lets you into the open arena. With an account you can found a guild (level 40, 500,000 gold and a Guild Stone).',
   'ท้าดวลคนในดินแดนเดียวกันได้ โดยแตะตัวเขาแล้วกดท้าดวล ใครเหลือ 1 HP ก่อนแพ้ ไม่มีใครตาย ผู้ดูแลอารีน่าในHearthvaleพาเข้าอารีน่าเปิด ถ้ามีบัญชีตั้งกิลด์ได้เมื่อเลเวล 40 มีเงิน 500,000 และหินกิล'],
  ['World bosses','บอสโลก',
   'Every so often a huge boss appears somewhere and everyone online is told where. It grows tougher with every player who joins, and everyone who helps can win its gear. Whoever deals the most damage is the MVP and wins a rare hat. Bring friends.',
   'นาน ๆ ครั้งจะมีบอสยักษ์ปรากฏที่ไหนสักแห่ง และทุกคนที่ออนไลน์จะได้รับแจ้ง บอสจะมี HP เพิ่มตามจำนวนคนที่ช่วยตี และทุกคนที่ช่วยมีสิทธิ์ได้ของ ใครทำดาเมจมากที่สุดคือ MVP และได้หมวกหายาก ชวนเพื่อนไปด้วย'],
  ['Boss Marks','ตราบอส',
   'Help beat a boss that has gear of its own and you always get 1 mark of that boss; the MVP of a world boss gets 1 more. Marks are a count on your hero, not an item: no bag slot, no weight, no trading. See and use them at the Smithy → Boss gear: forge that boss\'s gear, cut sigil slots, smelt Sigil Tongs or unlock some cart looks.',
   'ช่วยล้มบอสที่มีของประจำตัว ได้ตราของบอสตัวนั้น 1 อันแน่นอน ส่วน MVP ของบอสโลกได้เพิ่มอีก 1 อัน ตรานับเป็นจำนวนที่ติดตัวละคร ไม่ใช่ของ จึงไม่กินช่องกระเป๋า ไม่มีน้ำหนัก และเทรดไม่ได้ ดูและใช้ได้ที่โรงตีเหล็ก → ของบอส เพื่อตีของบอสตัวนั้น เจาะช่องซิกิล หลอม Sigil Tongs หรือปลดล็อกของแต่งรถเข็นบางแบบ'],
  ['The screen','หน้าจอ',
   'The box at the top left shows your HP and SP; tap − to shrink it. When you fight, the box at the top shows your target; tap its + for its level, element and drops. Days last 24 minutes and nights are dark; regions have their own weather.',
   'กล่องซ้ายบนแสดง HP และ SP แตะ − เพื่อย่อ เวลาสู้ กล่องด้านบนแสดงเป้าหมาย แตะ + เพื่อดูเลเวล ธาตุ และของดรอป หนึ่งวันยาว 24 นาที กลางคืนจะมืด แต่ละดินแดนมีอากาศของตัวเอง'],
  ['Saving','การบันทึก',
   'Your progress saves by itself. Log in with an account to keep it safe and play it on another phone.',
   'ความคืบหน้าบันทึกเอง ล็อกอินด้วยบัญชีเพื่อเก็บไว้อย่างปลอดภัยและเล่นต่อบนโทรศัพท์เครื่องอื่น']];
/* v2.3.198: on a computer (no touch screen, wide window) the page speaks of clicks and keys instead of taps and
   drags: the entries below replace the phone ones by title, and a Keyboard entry lists the default keys (they can be
   changed in Settings). Phones see exactly the page above. */
const helpDesk=()=>typeof isTouchUI==='function'&&!isTouchUI();
const HELP_DESK={
  'Moving and fighting':['Click the ground to walk there, or walk with W A S D or the arrow keys. Click a monster to attack it until it falls; Tab picks the nearest one. Your skills sit on the hotbar at the bottom: press 1 to 8 (Alt+1 to 8 and F1 to F8 for the extra rows). When your ultimate glows, press Q.',
    'คลิกที่พื้นเพื่อเดินไปตรงนั้น หรือเดินด้วย W A S D หรือปุ่มลูกศร คลิกมอนสเตอร์เพื่อโจมตีจนมันล้ม ปุ่ม Tab เลือกตัวที่ใกล้ที่สุด สกิลอยู่บนแถบด้านล่าง กด 1 ถึง 8 (Alt+1 ถึง 8 และ F1 ถึง F8 สำหรับแถวเพิ่ม) เมื่ออัลติเมตเรืองแสงให้กด Q'],
  'Auto-hunt':['Click the Auto button and it fights for you: it picks the nearest monster and drinks a tonic when your HP runs low. Choose Stay here to guard one spot, or Roam to hunt the area. Hold a walk key to steer your hero for a moment; click Auto again to stop.',
    'คลิกปุ่ม Auto แล้วระบบจะสู้ให้: เลือกมอนสเตอร์ที่ใกล้ที่สุดและดื่มยาเมื่อ HP ใกล้หมด เลือก “อยู่ที่นี่” เพื่อเฝ้าจุดเดียว หรือ “เดินล่า” เพื่อล่าทั่วบริเวณ กดปุ่มเดินค้างไว้เพื่อบังคับชั่วคราว คลิก Auto อีกครั้งเพื่อหยุด'],
  'Healing':['Put tonics on the hotbar and press their number key, or click them in your Items (I). Out of a fight, press X to sit and recover HP and SP faster. The store in Hearthvale sells more tonics.',
    'วางยาไว้บนแถบสกิลแล้วกดเลขของช่องนั้น หรือคลิกในหน้าไอเท็ม (I) ตอนไม่ได้สู้ กด X เพื่อนั่งฟื้น HP และ SP เร็วขึ้น ร้านค้าในHearthvaleขายยาเพิ่ม'],
  'Levels, stats and skills':['Base levels give stat points, job levels give skill points. Open Stats (C) or Skills (K) and spend them there. Drag a skill onto the hotbar to give it a key. At Job Lv 10, Guildmaster Corvin in Hearthvale gives you your first job (Warden, Arcanist, Ranger, Cleric, Shade or Gunslinger); at Job Lv 40 an advanced calling.',
    'เลเวลฐานให้แต้มสถานะ เลเวลอาชีพให้แต้มสกิล เปิดสถานะ (C) หรือสกิล (K) ลากสกิลไปวางบนแถบด้านล่างเพื่อใช้ด้วยปุ่มตัวเลข เมื่อถึง Job Lv 10 หัวหน้ากิลด์คอร์วินใน Hearthvale จะมอบอาชีพแรก และที่ Job Lv 40 อาชีพขั้นสูง'],
  'Quests':['People with a gold ! have a quest for you; a ? means you can hand one in. Click them to talk. The chip at the top of the screen and the gold arrow show where to go next; click the chip, or press J, for your quest log. Start with Elder Hollis in Travellers\' Rest.',
    'คนที่มี ! สีทองมีเควสให้คุณ ส่วน ? คือส่งเควสได้ คลิกเพื่อคุย ป้ายด้านบนจอและลูกศรสีทองบอกว่าต้องไปไหนต่อ คลิกป้ายหรือกด J เพื่อเปิดสมุดเควส เริ่มจากผู้เฒ่าฮอลลิสที่ย่านพักนักเดินทาง'],
  'The world':['Hearthvale and the capital Aurelmark stand in the middle; four winding roads lead out, and the farther you go the stronger the monsters. Press M for the world map: drag it with the mouse to look around, and use the arrows in its corner to step from region to region. A ▼ marks a region with stairs down to a dungeon.',
    'Hearthvaleและเมืองหลวงออเรลมาร์กอยู่ตรงกลาง มีถนนคดเคี้ยวสี่สายออกไป ยิ่งไกลมอนสเตอร์ยิ่งแข็ง กด M เพื่อเปิดแผนที่โลก: ลากด้วยเมาส์เพื่อเลื่อนดู และใช้ลูกศรที่มุมเพื่อไปทีละดินแดน ▼ คือดินแดนที่มีบันไดลงดันเจี้ยน'],
  'Sigils':['Every monster has a small chance to drop its sigil. Click a sigil in your Items (I) to socket it into gear with a free slot: its bonus counts while you wear the gear. Sigilwright Dorn in Aurelmark takes a sigil out again for gold. The Sigil album rewards collecting a whole region.',
    'มอนสเตอร์ทุกตัวมีโอกาสเล็กน้อยที่จะดรอปซิกิล คลิกซิกิลในหน้าไอเท็ม (I) เพื่อใส่ลงอุปกรณ์ที่มีช่องว่าง ได้โบนัสตลอดที่สวมอยู่ ถ้าอยากถอด ช่างซิกิลดอร์นในออเรลมาร์กถอดให้ได้โดยจ่ายโกลด์ สมุดสะสมซิกิลให้รางวัลเมื่อสะสมครบทั้งดินแดน'],
  'Party and voice':['Hunt near other players for a party bonus. In a party, click 🎙 in the party box to talk (allow the microphone when the browser asks); when someone in your party is talking you start listening by yourself. Follow walks behind a party member, through gates too; walking with the keys stops it.',
    'ล่าใกล้ผู้เล่นอื่นเพื่อรับโบนัสปาร์ตี้ ในปาร์ตี้ คลิก 🎙 ในกล่องปาร์ตี้เพื่อพูด (อนุญาตไมโครโฟนเมื่อเบราว์เซอร์ถาม) เมื่อมีคนในปาร์ตี้พูด คุณจะเริ่มฟังเอง ปุ่มติดตามจะเดินตามเพื่อนในปาร์ตี้ ผ่านประตูได้ด้วย เดินด้วยปุ่มเพื่อหยุดติดตาม'],
  'Duels, arena and guilds':['Challenge someone in the same region: tap them, then Duel. The first to fall to 1 HP loses, nobody dies. The Arena Master in Hearthvale lets you into the open arena. With an account you can found a guild (level 40, 500,000 gold and a Guild Stone); press G for your guild.',
    'ท้าดวลคนในดินแดนเดียวกันได้ โดยแตะตัวเขาแล้วกดท้าดวล ใครเหลือ 1 HP ก่อนแพ้ ไม่มีใครตาย ผู้ดูแลอารีน่าในHearthvaleพาเข้าอารีน่าเปิด ถ้ามีบัญชีตั้งกิลด์ได้เมื่อเลเวล 40 มีเงิน 500,000 และหินกิล กด G เพื่อเปิดกิลด์'],
  'The screen':['The box at the top left shows your HP and SP; press B (or click −) to shrink it. Right-click a monster for its level, element and drops. Settings (O) > Camera sets how close the view is. Days last 24 minutes and nights are dark; regions have their own weather.',
    'กล่องซ้ายบนแสดง HP และ SP กด B (หรือคลิก −) เพื่อย่อ คลิกขวาที่มอนสเตอร์เพื่อดูเลเวล ธาตุ และของดรอป ตั้งค่า (O) > กล้อง ปรับระยะภาพใกล้ไกล หนึ่งวันยาว 24 นาที กลางคืนจะมืด แต่ละดินแดนมีอากาศของตัวเอง'],
  'Saving':['Your progress saves by itself. Log in with an account to keep it safe and play it on another computer or on your phone.',
    'ความคืบหน้าบันทึกเอง ล็อกอินด้วยบัญชีเพื่อเก็บไว้อย่างปลอดภัยและเล่นต่อบนคอมเครื่องอื่นหรือบนโทรศัพท์'],
};
// the keyboard, as the player has set it (js/keybinds.js keyOf/keyName); falls back to the defaults
const helpKey=(a,d)=>{try{return typeof keyOf==='function'?keyName(keyOf(a)):d;}catch(e){return d;}};
function helpKeysEntry(){const k=helpKey;
  const en=`Move ${k('up','W')} ${k('left','A')} ${k('down','S')} ${k('right','D')} · Nearest monster ${k('target','Tab')} · Skills and items 1 to 8 · Ultimate Q · Ride R · Sit ${k('sit','X')} · Auto-hunt ${k('auto','Z')} · Chat ${k('chat','Enter')} · Emotes ${k('emotes','E')} · Stats ${k('status','C')} · Items ${k('items','I')} · Skills ${k('skills','K')} · Quests ${k('quests','J')} · Guild ${k('guild','G')} · World map ${k('map','M')} · Settings ${k('settings','O')} · Help H · Screenshot P · Close a window Esc. Settings can change the keys.`;
  const th=`เดิน ${k('up','W')} ${k('left','A')} ${k('down','S')} ${k('right','D')} · มอนสเตอร์ใกล้สุด ${k('target','Tab')} · สกิลและไอเท็ม 1 ถึง 8 · อัลติเมต Q · ขี่พาหนะ R · นั่ง ${k('sit','X')} · ล่าอัตโนมัติ ${k('auto','Z')} · แชท ${k('chat','Enter')} · อีโมต ${k('emotes','E')} · สถานะ ${k('status','C')} · ไอเท็ม ${k('items','I')} · สกิล ${k('skills','K')} · เควส ${k('quests','J')} · กิลด์ ${k('guild','G')} · แผนที่โลก ${k('map','M')} · ตั้งค่า ${k('settings','O')} · วิธีเล่น H · ถ่ายภาพ P · ปิดหน้าต่าง Esc เปลี่ยนปุ่มได้ในตั้งค่า`;
  return ['Keyboard','แป้นพิมพ์',en,th];}
function helpEntries(){if(!helpDesk())return HELP_PHONE;
  const out=HELP_PHONE.map(([t,tt,e,et])=>HELP_DESK[t]?[t,tt,HELP_DESK[t][0],HELP_DESK[t][1]]:[t,tt,e,et]);
  out.splice(1,0,helpKeysEntry());return out;}
function helpPhoneHtml(){const th=typeof LANG!=='undefined'&&LANG==='th',desk=helpDesk();
  const intro=desk?(th?'Sigilheart เป็นเกม RPG แอ็กชันที่เล่นด้วยเมาส์และแป้นพิมพ์ (หรือบนโทรศัพท์ก็ได้) ล่ามอนสเตอร์เพื่อรับค่าประสบการณ์ โกลด์ ของ และซิกิลหายาก':'Sigilheart is an action RPG you play with the mouse and keyboard (or on your phone). Hunt monsters for experience, gold, loot and rare sigils.')
    :(th?'Sigilheart เป็นเกม RPG แอ็กชันที่เล่นด้วยนิ้วโป้ง ล่ามอนสเตอร์เพื่อรับค่าประสบการณ์ โกลด์ ของ และซิกิลหายาก':'Sigilheart is an action RPG you play with your thumbs. Hunt monsters for experience, gold, loot and rare sigils.');
  return `<h2>${th?'วิธีเล่น':'How to play'}</h2><p class="say">${intro}</p>`+
    `<div class="helpph${desk?' desk':''}">`+helpEntries().map(([t,tt,e,et])=>`<div class="hph"><b>${th?tt:t}</b><span>${th?et:e}</span></div>`).join('')+`</div>`;}
(()=>{const st=document.createElement('style');st.textContent=`
#panel .helpph{display:flex;flex-direction:column;gap:8px;margin:6px 0 10px}
#panel .hph{padding:9px 12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(232,194,90,.18);line-height:1.5}
#panel .hph b{display:block;color:#ffd77a;font-size:14px;margin-bottom:2px}#panel .hph span{font-size:13px;color:#e8e2d4}`;document.head.appendChild(st);})();
