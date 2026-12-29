// Thai, second pass: skill names and descriptions, item descriptions and the help page.
// Skill descriptions are made from numbers that change with the skill level, so each Thai line is a template:
// {0}, {1}… are the numbers of the English line, in the order they appear there.
const SKILL_TH={
  quickdraw:['ชักปืนไว','ยิงสองนัดในพริบตา นัดละ {0}% ATK โอกาสคริติคอลเพิ่ม {1}%'],
  piercinground:['กระสุนเจาะเกราะ','กระสุนหนัก {0}% ATK บวก {1}% ต่อ DEX ไม่มีวันพลาด'],
  scattershot:['ยิงกระจาย','ยิงกระจาย: {0}% ATK ใส่มอนสเตอร์ทุกตัวในระยะ {1}px จากจุดนั้น'],
  flareround:['กระสุนเพลิง','กระสุนติดไฟ {0}% ATK (ธาตุไฟ) แล้วเผาอีก {1}% ATK อีกสามครั้ง ทุกวินาที'],
  flashbang:['ระเบิดแสง','แสงวาบบอดตา: {0}% ATK ใส่มอนสเตอร์ทุกตัวในระยะ {1}px และมีโอกาส {2}% ทำให้มึนงง {3} วินาที'],
  steadyaim:['เล็งนิ่ง','เมื่อใช้ปืน: ATK +{0} และ HIT +{1}'],
  killshot:['ยิงปลิดชีพ','กระสุนที่ยิงเพื่อจบชีวิต {0}% ATK โอกาสคริติคอลเพิ่ม {1}% ไม่มีวันพลาด'],
  railshot:['กระสุนทะลวง','กระสุนทะลวงตรงผ่าน: {0}% ATK ต่อเป้าหมายและมอนสเตอร์ทุกตัวในแนวเส้นตรงไกลถึง {1}px ด้านหลัง'],
  pinningshot:['ยิงตรึง','{0}% ATK และตรึงมอนสเตอร์ไว้ (ช้าลง) {1} วินาที'],
  eaglesight:['ตาเหยี่ยว','เมื่อใช้ปืน: ระยะยิง +{0}px และความเสียหายคริติคอล +{1}%'],
  holdbreath:['กลั้นหายใจ','{0} วินาที: ATK +{1}% และ CRIT +{2}'],
  incendiary:['กระสุนเพลิง','กระสุนระเบิดเป็นเปลวไฟ: {0}% ATK (ไฟ) ต่อเป้าหมาย แล้ว {1}% ATK (ไฟ) ต่อทุกตัวในระยะ {2}px รอบมัน'],
  napalm:['กระสุนนาปาล์ม','กระสุนไฟเหนียวตกลงจุดเป้าหมาย: {0}% ATK (ไฟ) ต่อทุกตัวในระยะ {1}px ทุกวินาที นาน {2} วินาที'],
  powderkeg:['ถังดินปืน','วางถังดินปืนแล้วจุดระเบิด: {0}% ATK (ไฟ) ต่อมอนสเตอร์ทุกตัวในระยะ {1}px รอบตัว'],
  hotloads:['ดินปืนร้อน','เมื่อใช้ปืน: ATK +{0}% และกระสุนไฟสร้างความเสียหายเพิ่ม {1}%'],
  blazingbarrels:['ลำกล้องเพลิง','{0} วินาที: การยิงปกติระเบิดเป็นไฟเพิ่ม {1}% ATK (ไฟ) ใส่เป้าหมาย'],
  ricochet:['กระสุนแฉลบ','กระสุนแฉลบไปยังมอนสเตอร์ใกล้เป้าหมายอีกสูงสุด {0} ตัว ตัวละ {1}% ATK'],
  bulletstorm:['พายุกระสุน','หมุนตัวยิง {0} นัดใส่มอนสเตอร์ในระยะ {1}px นัดละ {2}% ATK'],
  quickhands:['มือไว','{0} วินาที: ความเร็วโจมตี +{1}% และ FLEE +{2}'],
  gunkata:['กันคาตะ','FLEE +{0} และ CRIT +{1}'],
  deathmark:['ตรามรณะ','สลักตรามรณะ {0}% ATK โอกาสคริติคอลเพิ่ม {1}% ไม่มีวันพลาด'],
  reapersharvest:['เก็บเกี่ยวของยมทูต','กวาดเคียวครั้งเดียว: {0}% ATK ต่อทุกตัวในระยะ {1}px และฟื้น HP {2}% ของ HP สูงสุดต่อมอนสเตอร์ที่ฟันโดน'],
  assassinsedge:['คมมีดนักฆ่า','เมื่อใช้มีดสั้น: ATK +{0}, ATK +{1}% และ CRIT +{2}'],
  shadowexecute:['ประหารเงา','ปิดฉาก: {0}% ATK หรือ {1}% ATK ต่อมอนสเตอร์ที่มี HP ต่ำกว่า {2}% ไม่มีวันพลาด'],
  deathbloom:['บุปผามรณะ','บาดแผลที่เบ่งบาน: {0}% ATK (ดิน) แล้วพิษ {1}% ATK ทุกวินาที นาน {2} วินาที'],
  pestilence:['โรคห่า','ปล่อยโรคระบาดที่จุดเป้าหมาย: มอนสเตอร์ทุกตัวในระยะ {0}px ติดพิษ {1}% ATK ทุกวินาที นาน {2} วินาที'],
  virulence:['พิษร้ายแรง','ATK +{0}% และ HIT +{1}'],
  blightnova:['ระเบิดโรคร้าย','โรคร้ายระเบิดออกจากตัว: {0}% ATK (ดิน) ต่อทุกตัวในระยะ {1}px และทำให้ช้าลง {2} วินาที'],
  thousandcuts:['พันบาดแผล','แปดครั้งในชั่วพริบตา ครั้งละ {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด'],
  eclipseveil:['ม่านสุริยคราส','{0} วินาที: FLEE +{1} และรับความเสียหายลดลง {2}%'],
  nightwaltz:['วอลซ์ราตรี','FLEE +{0} และความเร็วโจมตี +{1}%'],
  shadowtempest:['พายุเงา','ใบมีดเงาสามระลอก ระลอกละ {0}% ATK ต่อทุกตัวในระยะ {1}px'],
  horizonshot:['ยิงสุดขอบฟ้า','ยิงจากไกลสุดสายตา {0}% ATK โอกาสคริติคอลเพิ่ม {1}% และสร้างความเสียหายสองเท่าต่อมอนสเตอร์ที่มี HP ต่ำกว่า {2}% ไม่มีวันพลาด'],
  overwatch:['เฝ้าระวัง','{0} วินาที: ATK +{1}% HIT +{2} และระยะยิง +{3}px เมื่อใช้ปืน'],
  coldblood:['เลือดเย็น','เมื่อใช้ปืน: CRIT +{0} และความเสียหายคริติคอล +{1}%'],
  skyfallround:['กระสุนฟ้าถล่ม','ยิงขึ้นฟ้าแล้วให้ตกลงมา: {0}% ATK ต่อทุกตัวในระยะ {1}px รอบจุดเป้าหมาย ไม่มีวันพลาด'],
  cannonade:['ปืนใหญ่ถล่ม','ปืนใหญ่ระเบิดสามครั้งที่จุดเป้าหมาย ครั้งละ {0}% ATK (ไฟ) ต่อทุกตัวในระยะ {1}px'],
  firestorm:['พายุเพลิง','{0} วินาที: พายุไฟตามตัวไป ทุก {1} วินาที สร้าง {2}% ATK (ไฟ) ต่อทุกตัวในระยะ {3}px รอบตัว'],
  demolitions:['ผู้เชี่ยวชาญระเบิด','เมื่อใช้ปืน: ATK +{0}% และ DEF +{1}'],
  dragonround:['กระสุนมังกร','กระสุนอารมณ์มังกร: ระเบิดสามครั้ง ครั้งละ {0}% ATK (ไฟ) ต่อทุกตัวในระยะ {1}px รอบเป้าหมาย'],
  curvedbullet:['กระสุนโค้ง','กระสุนที่เลี้ยวหลบทุกสิ่ง: {0}% ATK บวก {1}% ต่อ AGI โอกาสคริติคอลเพิ่ม {2}% ไม่มีวันพลาด'],
  phantomstep:['ก้าวมายา','{0} วินาที: FLEE +{1} และความเร็วโจมตี +{2}%'],
  luckyround:['กระสุนนำโชค','เมื่อใช้ปืน: CRIT +{0} และโอกาสยิงสองนัด {1}%'],
  thousandbullets:['พันกระสุน','ยิงปืนทุกกระบอกจนหมด: {0} นัดใส่มอนสเตอร์ในระยะ {1}px นัดละ {2}% ATK'],
  wallshot:['ยิงหลอกล่อ','ยิงแฉลบกำแพง {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด และได้ FLEE +{2} นาน {3} วินาที'],
  fanning:['รัวนกสับ','เมื่อใช้ปืน: ความเร็วโจมตี +{0}% และโอกาสยิงสองนัด {1}%'],
  stalwart:['โจมตีกำแพงโล่','ฟาดแบบกำแพงโล่ {0}% ATK บวก {1}% ต่อ VIT ไม่มีวันพลาด ศัตรูข้างเคียงไม่เกิน {2} ตัวโดนครึ่งหนึ่ง'],
  twinfang:['เขี้ยวคู่','แทงเร็วสองครั้ง ครั้งละ {0}% ATK โอกาสคริติคอลเพิ่ม {1}%'],
  backstab:['แทงข้างหลัง','ลอบไปด้านหลังเป้าหมายแล้วแทง {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด'],
  smokestep:['ก้าวควัน','หายไปในควัน: {0} วินาที FLEE +{1} และ CRIT +{2}'],
  venomedge:['คมพิษ','ฟันอาบยาพิษ {0}% ATK (ธาตุดิน) จากนั้นพิษทำความเสียหาย {1}% ATK อีกสามครั้ง ทุกวินาที'],
  shadowsense:['สัมผัสเงา','CRIT +{0} และ FLEE +{1}'],
  nimblehands:['มือไว','ถือมีดสั้น: ความเร็วโจมตี +{0}% และการโจมตีปกติมีโอกาส {1}% โจมตีสองครั้ง'],
  runestrike:['ฟันอักขระเพลิง','ฟันด้วยอักขระเพลิง {0}% ATK เป็นธาตุไฟ บวก {1}% MATK'],
  frostrune:['อักขระน้ำแข็ง','กระแทกอักขระน้ำแข็งลงพื้น {0}% ATK ธาตุน้ำต่อศัตรูทุกตัวในระยะ {1}px ทำให้ช้าลง {2} วินาที'],
  runeward:['อักขระพิทักษ์','{0} วินาที: DEF +{1} และ MATK +{2}%'],
  runiclore:['ภูมิปัญญาอักขระ','ATK +{0}% และ MATK +{1}%'],
  stormbrand:['ตราพายุ','ฟันตราพายุ {0}% ATK บวก {1}% ต่อ INT เป็นธาตุลม ไม่มีวันพลาด'],
  runeburst:['อักขระระเบิด','อักขระทุกตัวระเบิดพร้อมกัน: {0}% ATK บวก {1}% MATK ต่อทุกตัวในระยะ {2}px ทั้งไฟ น้ำ และลม'],
  elementalavatar:['ร่างธาตุ','{0} วินาที: ATK +{1}% MATK +{2}% และความเร็วโจมตี +{3}%'],
  runemastery:['ชำนาญอักขระ','CRIT +{0} และความเสียหายคริติคอล +{1}%'],
  worldrune:['อักขระแห่งโลก','สลักอักขระแห่งโลก: {0}% ATK บวก {1}% ต่อ INT ธาตุดินต่อทุกตัวในระยะ {2}px โอกาสทำให้มึน {3}% นาน {4} วินาที'],
  timebolt:['ลูกศรกาลเวลา','ลูกพลังจากเมื่อครู่ {0}% MATK โอกาสทำให้มึน {1}% นาน {2} วินาที'],
  haste:['เร่งเวลา','{0} วินาที: ความเร็วโจมตี +{1}% และร่ายเวทเร็วขึ้น {2}%'],
  stasis:['หยุดนิ่ง','แช่แข็งมอนสเตอร์ไว้ในกาลเวลา {0} วินาที'],
  temporalflow:['กระแสกาลเวลา','ฟื้นฟู SP +{0} ต่อวินาที และร่ายเวทเร็วขึ้น {1}%'],
  echobolt:['ลูกศรสะท้อน','ลูกพลังที่โจมตีสองครั้ง: {0}% MATK บวก {1}% ต่อ DEX แล้วซ้ำอีกครั้งในอีกครู่'],
  timestop:['หยุดเวลา','หยุดเวลาของมอนสเตอร์ทุกตัวในระยะ {0}px นาน {1} วินาที'],
  paradox:['ปฏิทรรศน์','ลูกพลังที่โจมตีไปแล้ว: {0}% MATK บวก {1}% ต่อ INT'],
  eternity:['นิรันดร์','MATK +{0}% และ SP สูงสุด +{1}%'],
  moments:['พันชั่วขณะ','หลายชั่วขณะโจมตีบริเวณเป้าหมาย: {0}% MATK ต่อทุกตัวในระยะ {1}px สามครั้ง'],
  falconstrike:['เหยี่ยวจู่โจม','ส่งเหยี่ยวออกไป: {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด'],
  falcondive:['เหยี่ยวโฉบ','เหยี่ยวโฉบลงมา: {0}% ATK ต่อทุกตัวในระยะ {1}px'],
  eaglecall:['เสียงเรียกอินทรี','{0} วินาที: DEX +{1} AGI +{2} และ HIT +{3}'],
  keentalon:['กรงเล็บคม','การโจมตีปกติของคุณมีโอกาส {0}% เรียกเหยี่ยวมาช่วยโจมตีเพิ่มอีก {1}% ATK'],
  raptorstorm:['พายุนักล่า','เหยี่ยวจู่โจม {0} ครั้ง ครั้งละ {1}% ATK บวก {2}% ต่อ DEX'],
  talonstorm:['พายุกรงเล็บ','พายุกรงเล็บ: {0}% ATK ต่อทุกตัวในระยะ {1}px สองครั้ง'],
  skydominion:['เจ้าแห่งนภา','{0} วินาที: เหยี่ยวร่วมทุกการโจมตีปกติ และความเร็วโจมตี +{1}%'],
  apexhunter:['นักล่าสูงสุด','CRIT +{0} และความเสียหายคริติคอล +{1}%'],
  skyfall:['ฟ้าถล่ม','เหยี่ยวพุ่งลงจากฟ้า: {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด'],
  palmstrike:['ฝ่ามือปราณ','ฝ่ามือเปี่ยมปราณ {0}% ATK บวก {1}% ต่อ STR ไม่มีวันพลาด'],
  chiburst:['ระเบิดปราณ','ปลดปล่อยปราณ: {0}% MATK ธาตุศักดิ์สิทธิ์ต่อศัตรูทุกตัวในระยะ {1}px และฟื้นฟู {2}% ของ HP สูงสุด'],
  ironbody:['กายเหล็ก','{0} วินาที: รับความเสียหายน้อยลง {1}% และ VIT +{2}'],
  innercalm:['ใจสงบ','ความเร็วโจมตี +{0}% และฟื้นฟู SP +{1} ต่อวินาที'],
  flurry:['หมัดรัว','ต่อยรัว {0} ครั้ง ครั้งละ {1}% ATK บวก {2}% ต่อ AGI'],
  hundredpalms:['ร้อยฝ่ามือ','ร้อยฝ่ามือในพริบตา: {0} ครั้ง ครั้งละ {1}% ATK'],
  lotusbloom:['บัวบาน','ฟื้นฟู {0}% ของ HP สูงสุด และ {1} วินาทีฟื้นฟู HP {2} ทุกวินาที'],
  stillmind:['จิตนิ่ง','รับความเสียหายน้อยลง {0}% และ ATK +{1}%'],
  heavenfist:['หมัดสวรรค์','หมัดที่ถึงสวรรค์: {0}% ATK บวก {1}% ต่อ STR เป็นธาตุศักดิ์สิทธิ์'],
  unbreakable:['ไม่มีวันแตก','HP สูงสุด +{0}% และ DEF +{1}'],
  shieldcharge:['พุ่งชนด้วยโล่','พุ่งเข้าใส่ {0}% ATK บวก {1}% ต่อ VIT โอกาสทำให้มึน {2}% นาน {3} วินาที'],
  bloodlust:['กระหายเลือด','ATK +{0}% และความเร็วโจมตี +{1}%'],
  rampage:['อาละวาด','ฟาดศัตรูทุกตัวในระยะ {0}px ด้วย {1}% ATK บวก {2}% ต่อ STR ฟื้นฟู {3}% ของ HP สูงสุดต่อศัตรูที่โดน'],
  elemmastery:['ชำนาญธาตุ','MATK +{0}% และร่ายเวทเร็วขึ้น {1}%'],
  chainlightning:['สายฟ้าลูกโซ่','สายฟ้า {0}% MATK บวก {1}% ต่อ INT กระโดดไปยังศัตรูอีก {2} ตัวในระยะ {3}px ที่ {4}%'],
  darkpact:['สัญญามืด','SP สูงสุด +{0}% และรับความเสียหายน้อยลง {1}%'],
  frailty:['คำสาปเปราะบาง','สาปมอนสเตอร์: รับความเสียหายจากคุณเพิ่มขึ้น {0}% นาน {1} วินาที'],
  steadyhands:['มือนิ่ง','DEX +{0} และ ATK +{1}%'],
  deadlyarrow:['ธนูมรณะ','ยิงเต็มแรงง้าง {0}% ATK บวก {1}% ต่อ DEX ไม่มีวันพลาด'],
  predator:['นักล่า','CRIT +{0} และใช้ธนู: โอกาสโจมตีสองครั้ง {1}%'],
  rapidfire:['ยิงรัว','ยิงธนูเร็วสามดอก ดอกละ {0}% ATK บวก {1}% ต่อ AGI'],
  zeal:['ใจกล้าแกร่ง','ความเร็วโจมตี +{0}% และ ATK +{1}%'],
  sacredbulwark:['ปราการศักดิ์สิทธิ์','{0} วินาที: รับความเสียหายน้อยลง {1}% และ DEF +{2}'],
  insight:['ญาณทิพย์','การรักษา +{0}% และฟื้นฟู SP +{1} ต่อวินาที'],
  exorcism:['ขับไล่','ไฟศักดิ์สิทธิ์ {0}% MATK บวก {1}% ต่อ INT แรงเป็นสองเท่าต่อมอนสเตอร์ธาตุมืด'],
  livingfortress:['ป้อมปราการมีชีวิต','รับความเสียหายน้อยลง {0}% และ HP สูงสุด +{1}%'],
  retribution:['ตอบแทนกรรม','ตอบโต้ศัตรูทุกตัวในระยะ {0}px ด้วย {1}% ATK บวก {2}% ต่อ VIT'],
  bloodthirst:['กระหายสงคราม','ATK +{0}% และความเสียหายคริติคอล +{1}%'],
  execution:['ประหาร','ฟาดปิดฉาก {0}% ATK บวก {1}% ต่อ STR แรงเป็นสองเท่าต่อศัตรูที่ HP ต่ำกว่า {2}%'],
  stormmind:['จิตพายุ','MATK +{0}% และร่ายเวทเร็วขึ้น {1}%'],
  tempest:['พายุโหม','พายุรอบตัว: {0}% MATK บวก {1}% ต่อ INT ต่อศัตรูทุกตัวในระยะ {2}px และทำให้ช้าลง {3} วินาที'],
  voidpact:['พันธะสุญญตา','SP สูงสุด +{0}% และรับความเสียหายน้อยลง {1}%'],
  unmaking:['สลายรูป','ศัตรูทุกตัวในระยะ {0}px รอบเป้าหมายรับ {1}% MATK ธาตุมืด และรับความเสียหายจากคุณเพิ่มขึ้น {2}% นาน {3} วินาที'],
  perfectaim:['เล็งไร้ที่ติ','CRIT +{0} และความเสียหายคริติคอล +{1}%'],
  killingshot:['ยิงสังหาร','ธนูดอกเดียว {0}% ATK บวก {1}% ต่อ DEX ไม่มีวันพลาด โอกาสคริติคอลเพิ่ม {2}%'],
  alphainstinct:['สัญชาตญาณจ่าฝูง','ความเร็วโจมตี +{0}% และใช้ธนู: โอกาสโจมตีสองครั้ง {1}%'],
  stampede:['แตกตื่น','ฝูงสัตว์วิ่งผ่านบริเวณเป้าหมาย: {0}% ATK บวก {1}% ต่อ AGI ต่อทุกตัวในระยะ {2}px และทำให้ช้าลง {3} วินาที'],
  radiantsoul:['วิญญาณเรืองรอง','ATK +{0}% การรักษา +{1}% และรับความเสียหายน้อยลง {2}%'],
  solarjudgment:['พิพากษาสุริยะ','ฟาดด้วยแสงตะวัน {0}% ATK บวก {1}% ต่อ INT เป็นธาตุศักดิ์สิทธิ์ ฟื้นฟู {2}% ของ HP สูงสุด'],
  astralgrace:['พรดวงดาว','การรักษา +{0}% และฟื้นฟู SP +{1} ต่อวินาที'],
  constellation:['กลุ่มดาว','{0} วินาที: MATK +{1}% และรับความเสียหายน้อยลง {2}% ฟื้นฟู {3}% ของ HP สูงสุดทันที'],
  bladecraft:['ชำนาญดาบ','ใช้ดาบหรือขวาน: ATK +{0} และ HIT +{1}'],
  duelist:['จังหวะนักดวล','ความเร็วโจมตี +{0}% และ CRIT +{1}'],
  lethaledge:['คมมรณะ','ฟันฉับไว {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด โอกาสคริติคอลเพิ่ม {2}%'],
  endure:['ยืนหยัด','{0} วินาที: โดนตีแล้วไม่หยุดร่าย ไม่ตกจากพาหนะ ไม่ติดอาการมึนงง และรับความเสียหายน้อยลง {1}%'],
  stoneblood:['เลือดศิลา','HP สูงสุด +{0}% DEF +{1} และฟื้นฟู HP +{2} ต่อวินาที'],
  secondwind:['ลมหายใจที่สอง','ฟื้นฟู {0}% ของ HP สูงสุด บวก {1} ต่อ VIT และ DEF +{2} นาน {3} วินาที'],
  sunder:['ฟาดทลาย','ฟาดอาวุธลงมา {0}% ATK บวก {1}% ต่อ STR ไม่มีวันพลาด ดาบแรงขึ้น {2}%'],
  manaflow:['กระแสมานา','SP สูงสุด +{0}% และฟื้นฟู SP +{1} ต่อวินาที'],
  swiftcast:['ร่ายเร็ว','ร่ายเวทเร็วขึ้น {0}%'],
  arcanefocus:['สมาธิเวท','เพิ่ม MATK {0}%'],
  manashield:['โล่มานา','{0} วินาที: {1}% ของความเสียหายที่ได้รับจ่ายด้วย SP แทน HP'],
  mindspike:['หนามจิต','ลูกพลังทันที {0}% MATK บวก {1}% ต่อ DEX'],
  owleye:['ตานกฮูก','ใช้ธนู: ATK +{0} และ HIT +{1}'],
  doublenock:['พาดสองดอก','ใช้ธนู: การโจมตีปกติของคุณมีโอกาส {0}% ยิงลูกที่สอง'],
  huntersluck:['โชคนักล่า','CRIT +{0} และความเสียหายคริติคอล +{1}%'],
  aimedshot:['ยิงเล็ง','ยิงอย่างตั้งใจ {0}% ATK บวก {1}% ต่อ LUK ไม่มีวันพลาด โอกาสคริติคอลเพิ่ม {2}%'],
  fleetstep:['ฝีเท้าว่องไว','FLEE +{0} และความเร็วโจมตี +{1}%'],
  macemastery:['ชำนาญคทา','ใช้คทาหรือกระบอง: ATK +{0} และ HIT +{1}'],
  holystrike:['ฟาดศักดิ์สิทธิ์','ฟาดด้วยพร {0}% ATK บวก {1}% ต่อ INT เป็นความเสียหายธาตุศักดิ์สิทธิ์'],
  faith:['ศรัทธา','HP สูงสุด +{0}% และการรักษา +{1}%'],
  renew:['ฟื้นคืน','{0} วินาที: ฟื้นฟู HP {1} บวก {2}% ของ MATK ทุกวินาที'],
  divineguard:['พิทักษ์แห่งสวรรค์','รับความเสียหายน้อยลง {0}% และ DEF +{1}'],
  firstaid:['ปฐมพยาบาล','ฟื้นฟู {0} HP'],
  cleave:['ฟันหนัก','ฟาดหนัก {0}% ATK ไม่มีวันพลาด โอกาสทำให้มึน {1}%'],
  whirl:['ลมหมุน','หมุนตัวฟันศัตรูทุกตัวในระยะ {0}px ด้วย {1}% ATK'],
  ironwill:['จิตเหล็ก','{0} วินาที: DEF +{1} และฟื้นฟู HP +{2} ต่อวินาที'],
  emberbolt:['ลูกไฟถ่าน','ขว้างไฟใส่เป้าหมาย {0}% MATK'],
  frostnova:['ระเบิดน้ำแข็ง','ความเสียหายธาตุน้ำต่อศัตรูในระยะ {0}px: {1}% MATK ทำให้ช้าลง {2} วินาที โอกาสแช่แข็ง {3}%'],
  arcstorm:['พายุสายฟ้า','เรียกสายฟ้าลงบริเวณเป้าหมาย: {0}% MATK ต่อทุกตัวในระยะ {1}px'],
  twinshot:['ยิงคู่','ยิงธนูสองดอก ดอกละ {0}% ATK'],
  arrowrain:['ฝนธนู','ระดมธนูลงบริเวณเป้าหมาย: {0}% ATK ต่อทุกตัวในระยะ {1}px'],
  hawkeye:['ตาเหยี่ยว','{0} วินาที: DEX +{1} และ CRIT +{2}'],
  smite:['ลงทัณฑ์','แสงศักดิ์สิทธิ์ {0}% MATK แรงเป็นสองเท่าต่อมอนสเตอร์ธาตุมืด'],
  mend:['รักษา','ฟื้นฟูตัวเอง {0} + {1}% MATK และรักษาสถานะผิดปกติ สมาชิกปาร์ตี้ในระยะ {2}px ได้ด้วย'],
  blessing:['พร','{0} วินาที: STR, INT และ DEX +{1} สมาชิกปาร์ตี้ในระยะ {2}px ได้ด้วย'],
  shieldbash:['กระแทกโล่','กระแทกด้วยโล่ {0}% ATK โอกาสทำให้มึน {1}% นาน {2} วินาที'],
  bastion:['ป้อมปราการ','{0} วินาที: DEF +{1} และ HP สูงสุด +{2}%'],
  warcry:['เสียงคำรามศึก','มอนสเตอร์ทุกตัวในระยะ {0}px หันมาสู้กับคุณ และคุณได้ ATK +{1} นาน {2} วินาที สมาชิกปาร์ตี้ในระยะ {3}px ได้ด้วย'],
  rendingblow:['ฟาดฉีก','ฟาดอย่างดุดัน {0}% ATK ไม่มีวันพลาด'],
  frenzy:['คลุ้มคลั่ง','{0} วินาที: ATK +{1} และ AGI +{2} แต่ DEF −{3}'],
  earthshatter:['ปฐพีแหลก','ทุบพื้น: ความเสียหายธาตุดินต่อทุกตัวในระยะ {0}px {1}% ATK โอกาสทำให้มึน {2}%'],
  glaciallance:['หอกธารน้ำแข็ง','หอกน้ำแข็ง {0}% MATK (ธาตุน้ำ) โอกาสแช่แข็ง {1}%'],
  cinderfall:['ฝนเถ้าถ่าน','ระดมไฟลงบริเวณเป้าหมาย: {0}% MATK (ธาตุไฟ) ต่อทุกตัวในระยะ {1}px'],
  manasurge:['มานาพลุ่ง','{0} วินาที: MATK +{1} และ INT +{2}'],
  shadowlance:['หอกเงา','เวทมืด {0}% MATK และฟื้นฟู {1}% ของ HP สูงสุด'],
  hexofsloth:['คำสาปเชื่องช้า','สาปมอนสเตอร์: ช้าลง {0} วินาที โอกาสทำให้มึน {1}% นาน {2} วินาที'],
  soulsiphon:['ดูดวิญญาณ','ความเสียหายธาตุมืดต่อทุกตัวในระยะ {0}px: {1}% MATK ฟื้นฟู SP {2} ต่อมอนสเตอร์ที่โดน'],
  piercingshot:['ยิงทะลวง','ยิงอย่างประณีต {0}% ATK ไม่มีวันพลาดและเมินครึ่งหนึ่งของ DEF'],
  trueaim:['เล็งแม่น','{0} วินาที: ATK +{1}, HIT +{2} และ CRIT +{3}'],
  volley:['ห่าธนู','พายุธนูลงบริเวณเป้าหมาย: {0}% ATK ต่อทุกตัวในระยะ {1}px'],
  venomarrow:['ธนูพิษ','ธนูอาบยาพิษ {0}% ATK (ธาตุดิน) มอนสเตอร์ช้าลง {1} วินาที'],
  snareshot:['ยิงตรึง','ตรึงมอนสเตอร์อยู่กับที่: โอกาส {0}% ที่จะตรึงไว้ {1} วินาที ถ้าไม่ติดจะช้าลงแทน'],
  swiftstep:['ก้าวว่องไว','{0} วินาที: AGI +{1} และ FLEE +{2} สมาชิกปาร์ตี้ในระยะ {3}px ได้ด้วย'],
  crusade:['ฟาดครูเสด','ฟาดศักดิ์สิทธิ์ {0}% ATK (ธาตุศักดิ์สิทธิ์) ไม่มีวันพลาด'],
  holyaegis:['โล่ศักดิ์สิทธิ์','{0} วินาที: DEF +{1}, VIT +{2} และฟื้นฟู HP +{3} ต่อวินาที สมาชิกปาร์ตี้ในระยะ {4}px ได้ด้วย'],
  judgment:['พิพากษา','แสงศักดิ์สิทธิ์ระเบิดรอบตัว: {0}% MATK (ธาตุศักดิ์สิทธิ์) ต่อทุกตัวในระยะ {1}px'],
  sanctuary:['สถานศักดิ์สิทธิ์','ฟื้นฟู {0} + {1}% MATK รักษาสถานะผิดปกติ และฟื้นฟู HP {2} ต่อวินาทีนาน {3} วินาที สมาชิกปาร์ตี้ในระยะ {4}px ได้ด้วย'],
  radiance:['รัศมีแผดเผา','แสงแผดเผาลงบริเวณเป้าหมาย: {0}% MATK (ธาตุศักดิ์สิทธิ์) ต่อทุกตัวในระยะ {1}px'],
  divinegrace:['พระคุณสวรรค์','{0} วินาที: INT +{1}, SP สูงสุด +{2} และ MATK +{3} สมาชิกปาร์ตี้ในระยะ {4}px ได้ด้วย'],
  thornsnare:['กับดักหนาม','วางกับดักซ่อน (สูงสุด {0} อัน อยู่ได้ {1} วินาที): มอนสเตอร์ตัวแรกที่เหยียบรับ {2}% ATK และถูกตรึง {3} วินาที'],
  emberwall:['กำแพงเพลิง','(แตะ: กำแพงขึ้นตรงหน้ามอนสเตอร์ที่ใกล้ที่สุด ขวางทางที่มันจะเดินมาหาคุณ ลากเพื่อเล็งเอง) สร้างกำแพงไฟบนพื้น {0} วินาที: มอนสเตอร์ที่เดินผ่านรับ {1}% MATK (ธาตุไฟ) วินาทีละสองครั้งและช้าลง'],
  titanslam:['ไททันทุบ','ทุบพื้น: {0}% ATK ต่อทุกตัวในระยะ {1}px โอกาสทำให้มึน {2}% นาน {3} วินาที'],
  fortress:['ป้อมเหล็ก','{0} วินาที: DEF +{1}, HP สูงสุด +{2}% และฟื้นฟู HP +{3} ต่อวินาที สมาชิกปาร์ตี้ในระยะ {4}px ได้ด้วย'],
  cataclysm:['มหาวิบัติ','ผ่าพื้นบริเวณเป้าหมาย: {0}% ATK (ธาตุดิน) ต่อทุกตัวในระยะ {1}px ไม่มีวันพลาด'],
  bloodrage:['โทสะโลหิต','{0} วินาที: ATK +{1}, CRIT +{2} และ HIT +{3}'],
  thunderlance:['หอกอสนี','สายฟ้าฟาด {0}% MATK (ธาตุลม) โอกาสทำให้มึน {1}% นาน {2} วินาที'],
  meteor:['อุกกาบาต','เรียกอุกกาบาตลงบริเวณเป้าหมาย: {0}% MATK (ธาตุไฟ) ต่อทุกตัวในระยะ {1}px'],
  lifedrain:['สูบชีวิต','สูบพลังมอนสเตอร์ {0}% MATK (ธาตุมืด) และฟื้นฟู {1}% ของ HP สูงสุด'],
  voidrift:['รอยแยกสุญญตา','ฉีกรอยแยกบริเวณเป้าหมาย: {0}% MATK (ธาตุมืด) ต่อทุกตัวในระยะ {1}px และทำให้ช้าลง {2} วินาที'],
  headshot:['ยิงหัว','ธนูดอกเดียวที่สมบูรณ์แบบ {0}% ATK ไม่มีวันพลาด'],
  arrowstorm:['พายุธนู','ธนูบดบังฟ้าเหนือบริเวณเป้าหมาย: {0}% ATK ต่อทุกตัวในระยะ {1}px ไม่มีวันพลาด'],
  savagevolley:['ห่าธนูดุร้าย','ธนูหนามลงบริเวณเป้าหมาย: {0}% ATK (ธาตุดิน) ต่อทุกตัวในระยะ {1}px และทำให้ช้าลง {2} วินาที'],
  packhowl:['เสียงหอนฝูง','{0} วินาที: ATK +{1}, AGI +{2} และ FLEE +{3} สมาชิกปาร์ตี้ในระยะ {4}px ได้ด้วย'],
  dawnbreaker:['อรุณทะลาย','แสงอาทิตย์ระเบิดจากอาวุธ: {0}% ATK (ธาตุศักดิ์สิทธิ์) ต่อทุกตัวในระยะ {1}px ไม่มีวันพลาด'],
  sacredward:['เกราะศักดิ์สิทธิ์','{0} วินาที: DEF +{1}, HP สูงสุด +{2}% และฟื้นฟู HP +{3} ต่อวินาที สมาชิกปาร์ตี้ในระยะ {4}px ได้ด้วย'],
  starfall:['ดาวตก','ดวงดาวร่วงลงบริเวณเป้าหมาย: {0}% MATK (ธาตุศักดิ์สิทธิ์) ต่อทุกตัวในระยะ {1}px'],
  resurgence:['คืนชีพพลัง','ฟื้นฟู {0} + {1}% MATK ฟื้นฟู SP {2} และรักษาสถานะผิดปกติ สมาชิกปาร์ตี้ในระยะ {3}px ได้ด้วย'],
  mortalcut:['ฟันมรณะ','ฟันปลิดชีพ {0}% ATK โอกาสคริติคอลเพิ่ม {1}% ไม่มีวันพลาด'],
  shadowleap:['กระโจนเงา','เงาของคุณกระโจนใส่เป้าหมายแล้วโจมตี {0}% ATK บวก {1}% ต่อ AGI ไม่มีวันพลาด'],
  killingintent:['เจตนาสังหาร','{0} วินาที: CRIT +{1} และความเสียหายคริติคอล +{2}%'],
  edgemastery:['ชำนาญคมมีด','เมื่อถือมีดสั้น: ATK +{0} และความเสียหายคริติคอล +{1}%'],
  fanofblades:['พัดใบมีด','หมุนตัวขว้างมีดรอบทิศ: {0}% ATK ใส่ศัตรูทุกตัวในระยะ {1}px โอกาสคริติคอลเพิ่ม {2}%'],
  toxicfang:['เขี้ยวพิษ','กัดด้วยพิษ {0}% ATK (ธาตุดิน) จากนั้นพิษทำความเสียหาย {1}% ATK ทุกวินาที นาน {2} วินาที'],
  miasma:['หมอกพิษ','ปล่อยหมอกพิษลงบริเวณเป้าหมาย: {0}% ATK (ธาตุดิน) ใส่ทุกตัวในระยะ {1}px ทุกวินาที นาน {2} วินาที และทำให้ช้าลง'],
  venomcoat:['เคลือบพิษ','{0} วินาที: ATK +{1}% และการโจมตีปกติมีโอกาส {2}% ทำให้ติดพิษ {3}% ATK สามครั้ง'],
  toxicology:['พิษวิทยา','ATK +{0}% และพิษของคุณแรงขึ้น {1}%'],
  plagueburst:['ระเบิดโรคระบาด','ทำให้พิษในตัวมอนสเตอร์ระเบิด: {0}% ATK (ธาตุดิน) ใส่ตัวมัน และ {1}% ATK ใส่ทุกตัวในระยะ {2}px รอบมัน'],
  phantomedge:['คมมายา','โจมตีจากสองที่พร้อมกัน: {0}% ATK บวก {1}% ต่อ AGI สองครั้ง ไม่มีวันพลาด'],
  mirage:['ภาพลวงตา','{0} วินาที: FLEE +{1} และรับความเสียหายน้อยลง {2}%'],
  shadowdouble:['ร่างเงา','{0} วินาที: ร่างเงาเลียนแบบการโจมตีปกติของคุณ {1}% ATK'],
  umbralgrace:['สง่างามแห่งเงา','FLEE +{0} และความเร็วโจมตี +{1}%'],
  shadowwaltz:['วอลซ์เงา','ร่ายรำผ่านศัตรูใกล้เป้าหมายได้สูงสุด {0} ตัว: ตัวละ {1}% ATK บวก {2}% ต่อ AGI'],
  haven:['แดนพักพิง','อวยพรวงกลมบนพื้น {0} วินาที: ผู้ที่ยืนอยู่ในวงฟื้นฟู HP {1} ต่อวินาทีและได้ DEF +{2} มอนสเตอร์ในวงช้าลง'],
};
const TH_NUM=/\d+(?:\.\d+)?/g;
function thSkillDesc(id,en){const t=SKILL_TH[id];if(!t||typeof en!=='string')return en;const nums=en.match(TH_NUM)||[];
  const want=(t[1].match(/\{\d+\}/g)||[]).map(x=>+x.slice(1,-1));if(want.some(i=>i>=nums.length))return en; // the English line changed shape: keep it
  return t[1].replace(/\{(\d+)\}/g,(m,i)=>nums[+i]);}
// item descriptions: the common shapes by pattern, the rest one by one
const ITEM_TH={sigiltongs:'ช่างดอร์นใช้ถอด Radiant หรือซิกิลบอสออกจากของ ใช้แล้วหมดไป หลอมได้ที่ช่างแกร์โรว์ใน Aurelmark แลกเปลี่ยนหรือขายที่กระดานตลาดได้ ร้านค้าไม่รับซื้อ',tongshard:'เศษคีมโบราณที่ได้จากบอส ครบ 3 ชิ้นนำไปหลอมเป็น Sigil Tongs ที่ช่างแกร์โรว์ใน Aurelmark แลกเปลี่ยนหรือขายที่กระดานตลาดได้ ร้านค้าไม่รับซื้อ',guildseal:'หินสลักสำหรับก่อตั้งกิล คราฟต์ที่โรงตีเหล็กจากเศษหินกิล 5 ชิ้น แลกเปลี่ยนหรือขายที่กระดานตลาดได้',guildshard:'เศษของหินกิลที่ได้จากบอส ครบ 5 ชิ้นนำไปคราฟต์หินกิลที่โรงตีเหล็ก แลกเปลี่ยนหรือขายที่กระดานตลาดได้',gearbox:'เปิดเพื่อรับอุปกรณ์สุ่มทุกเลเวล ประมาณ 1 ใน 10 เป็นของหายาก และส่วนใหญ่มีช่องซิจิลเพิ่ม',sigilbox:'เปิดเพื่อรับซิจิลมอนสเตอร์แบบสุ่ม ประมาณ 1 ใน 20 เป็นซิจิลบอส',titanbrew:'5 นาที: ATK +45 และ STR +6',archbrew:'5 นาที: MATK +70 และ INT +6',aegisbrew:'5 นาที: DEF +50 และ VIT +6',galebrew:'5 นาที: AGI +8, FLEE +15 และ CRIT +5%',phoenix:'ฟื้นฟู HP 2000',fireoil:'5 นาที อาวุธของคุณโจมตีเป็นธาตุไฟ: การโจมตีด้วยอาวุธและสกิลกายภาพที่ไม่มีธาตุของตัวเอง',wateroil:'5 นาที อาวุธของคุณโจมตีเป็นธาตุน้ำ: การโจมตีด้วยอาวุธและสกิลกายภาพที่ไม่มีธาตุของตัวเอง',windoil:'5 นาที อาวุธของคุณโจมตีเป็นธาตุลม: การโจมตีด้วยอาวุธและสกิลกายภาพที่ไม่มีธาตุของตัวเอง',earthoil:'5 นาที อาวุธของคุณโจมตีเป็นธาตุดิน: การโจมตีด้วยอาวุธและสกิลกายภาพที่ไม่มีธาตุของตัวเอง',holyoil:'5 นาที อาวุธของคุณโจมตีเป็นธาตุศักดิ์สิทธิ์: การโจมตีด้วยอาวุธและสกิลกายภาพที่ไม่มีธาตุของตัวเอง',shadowoil:'5 นาที อาวุธของคุณโจมตีเป็นธาตุมืด: การโจมตีด้วยอาวุธและสกิลกายภาพที่ไม่มีธาตุของตัวเอง',aurelsignet:'ตราประทับหลวงแห่งออเรลมาร์ก ค่าสถานะทุกอย่าง +1',
  leaf:'วาร์ปไปจุดสุ่มในพื้นที่นี้',waystone:'พาคุณไปยังพื้นที่ใดก็ได้ที่เคยไป รวมถึงชั้นดันเจี้ยน',kinship:'ดึงคุณไปข้างสมาชิกปาร์ตี้ ไม่ว่าเขาจะอยู่ที่ไหน',
  remedy:'รักษาพิษ มึน หลับ แช่แข็ง ใบ้ และตาบอด',scroll:'พาคุณกลับเฮิร์ธเวล',emberore:'ช่างตีเหล็กใช้หนึ่งก้อนเพื่อตีบวกอาวุธ',glintstone:'ช่างตีเหล็กใช้เพื่อตีบวกเกราะ หมวก หรือเครื่องประดับ',
  tamecharm:'ใช้กับมอนสเตอร์ที่อ่อนแรงและเลี้ยงได้ (Sproutling, Hopper, Mossbug, Thornling, Grey Lupe, Mushcap, Cave Bat, Dune Scarab หรือ Frost Wisp) ยิ่งมันอ่อนแรง โอกาสยิ่งสูง',
  petsnack:'ให้อาหารสัตว์เลี้ยง: ความสุข +25'};
const ITEM_FLAVOR_TH={'Thin brass frames.':'กรอบทองเหลืองบางเฉียบ','Leather straps and tinted lenses.':'สายหนังกับเลนส์สี','A masquerade half-mask.':'หน้ากากครึ่งหน้าแบบงานเต้นรำ',
  'Looking cool is half the fight.':'ดูเท่ไว้ก่อน ชนะไปครึ่งแล้ว','A meadow classic.':'ของคู่ทุ่งหญ้า','Pulled up over nose and mouth.':'ดึงขึ้นมาปิดจมูกและปาก','A reed flute that glows at the tip.':'ขลุ่ยไม้อ้อที่ปลายเรืองแสง'};
const SLOT_TH={armor:'เกราะ',accessory:'เครื่องประดับ',weapon:'อาวุธ',head:'หมวก',shoes:'รองเท้า'},RACE_TH={Beasts:'สัตว์',Insects:'แมลง',Plants:'พืช','Spirits and the Undead':'วิญญาณและอันเดด'};
const thStats=s=>Object.entries(typeof TH_BONUS!=='undefined'?TH_BONUS:{}).reduce((t,[en,th])=>t.split(en).join(th),s).replace(/attacks (\d+)% faster/g,'โจมตีเร็วขึ้น $1%').replace(/spells cast (\d+)% faster/g,'ร่ายเวทเร็วขึ้น $1%').replace(/critical damage/g,'ความเสียหายคริติคอล').replace(/SP regen per second/g,'ฟื้น SP ต่อวินาที').replace(/SP per second/g,'SP ต่อวินาที').replace(/\. Not dropped by monsters\.?$/,' · มอนสเตอร์ไม่ดรอป').replace(/Max HP/g,'HP สูงสุด').replace(/Max SP/g,'SP สูงสุด').replace(/HP regen/g,'ฟื้นฟู HP').replace(/ and /g,' และ ').replace(/\.$/,'');
// boss relics (js/bossgear.js)
const TH_RELIC_RE=/^Boss relic: dropped only by (?:the )?(.+?), stronger than any shop piece of its level\.$/;
const thRelic=m=>`ของล้ำค่าจากบอส: ดรอปจาก ${m[1]} เท่านั้น แข็งแกร่งกว่าของในร้านค้าทุกชิ้นในเลเวลเดียวกัน`;
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([TH_RELIC_RE,(...a)=>thRelic(a)]);
function thItemDesc(id,en){if(typeof en!=='string')return en;if(ITEM_TH[id])return ITEM_TH[id];let m;
  if(m=en.match(/^Restores (\d+) (HP|SP)\.$/))return `ฟื้นฟู ${m[1]} ${m[2]}`;
  if(m=en.match(/^Socket into (?:an? )?(\w+): (.+)$/))return `ใส่ในช่องของ${SLOT_TH[m[1]]||m[1]}: ${thStats(m[2])}`;
  if(m=en.match(TH_RELIC_RE))return thRelic(m);
  if(m=en.match(/^Dropped by (?:the )?(.+?)\. (.+)$/))return `ดรอปจาก ${m[1]} · ${thStats(m[2])}`;
  if(m=en.match(/^Dropped by (?:the )?(.+?)\.$/))return `ดรอปจาก ${m[1]}`; // (v1.60.7) the source line under a gear's stats
  if(m=en.match(/^MVP prize from the (.+?)\.$/))return `รางวัล MVP จาก ${m[1]}`;
  if(m=en.match(/^MVP prize from the (.+?)\. (.+)$/))return `รางวัล MVP จาก ${m[1]} · ${thStats(m[2])}`;
  if(m=en.match(/^For (\d+) minutes: (.+)$/))return `${m[1]} นาที: ${thStats(m[2])}`;
  if(m=en.match(/^\+(\d+)% damage to (.+?) · (.+)$/))return `ความเสียหายต่อ${RACE_TH[m[2]]||m[2]} +${m[1]}% · ${thStats(m[3])}`;
  if(/^A festival token\./.test(en))return 'เหรียญเทศกาล นำไปแลกกับผู้ดูแลเทศกาลพิม (ปุ่มขายของทั้งหมดจะไม่ขายชิ้นนี้)';
  if(m=en.match(/^(.+) prize\. (.+)$/))return `รางวัลเทศกาล ${m[1]} · ${thStats(m[2])}`;
  if(m=en.match(/^((?:[A-Z][A-Za-z ]* \+\d+(?: · )?)+)\.?(?: (.+))?$/))return thStats(m[1].trim())+(m[2]?' · '+(ITEM_FLAVOR_TH[m[2]]||m[2]):'');
  return en;}
// help page: every piece of text between the bold labels and line breaks
const HELP_TH={
  'Sigilheart is a click-to-move action RPG. Hunt monsters for experience, gold, loot and rare sigils.':'Sigilheart เป็นเกม RPG แอ็กชันแบบคลิกเพื่อเดิน ล่ามอนสเตอร์เพื่อรับค่าประสบการณ์ โกลด์ ของดรอป และซิกิลหายาก',
  'Moving and fighting:':'การเดินและการต่อสู้:','click the ground to walk, click a monster to attack it until it falls. WASD and the arrow keys also move you. Tab targets the nearest monster.':'คลิกพื้นเพื่อเดิน คลิกมอนสเตอร์เพื่อโจมตีจนมันล้ม ใช้ WASD หรือปุ่มลูกศรเดินได้ด้วย กด Tab เพื่อเล็งมอนสเตอร์ที่ใกล้ที่สุด',
  'Levels:':'เลเวล:','base levels give stat points (C). Job levels give skill points (K). At Job Lv 10, talk to Guildmaster Corvin to become a Warden, Arcanist, Ranger or Cleric.':'เลเวลฐานให้แต้มสถานะ (C) เลเวลอาชีพให้แต้มสกิล (K) เมื่อถึงเลเวลอาชีพ 10 ไปคุยกับหัวหน้ากิลด์คอร์วินเพื่อเป็น Warden, Arcanist, Ranger หรือ Cleric',
  'Sigils:':'ซิกิล:','every monster has a small chance to drop its sigil. Socket it into equipment with a free slot to gain its bonus while you wear it.':'มอนสเตอร์ทุกตัวมีโอกาสเล็กน้อยที่จะดรอปซิกิลของมัน ใส่ลงในอุปกรณ์ที่มีช่องว่างเพื่อรับโบนัสตลอดที่สวมอยู่',
  'Resting:':'การพัก:','press X to sit and recover HP and SP faster.':'กด X เพื่อนั่งและฟื้นฟู HP กับ SP เร็วขึ้น',
  'Day and night:':'กลางวันและกลางคืน:','a day in Sigilheart lasts 24 minutes and nights are dark. Regions have their own weather: rain, fog, sandstorms, snow. /time tells you the time. Weather effects can be turned off below.':'หนึ่งวันใน Sigilheart ยาว 24 นาที และกลางคืนจะมืด แต่ละพื้นที่มีสภาพอากาศของตัวเอง: ฝน หมอก พายุทราย หิมะ พิมพ์ /time เพื่อดูเวลา ปิดเอฟเฟกต์สภาพอากาศได้ด้านล่าง',
  'Following:':'การติดตาม:','press Follow next to a party member in the party box (or /follow Name) to walk behind them, through gates too. Click the ground, move or attack to stop.':'กด Follow ข้างชื่อสมาชิกในกล่องปาร์ตี้ (หรือ /follow ชื่อ) เพื่อเดินตามเขา ผ่านประตูได้ด้วย คลิกพื้น เดิน หรือโจมตีเพื่อหยุด',
  'Duels:':'การดวล:','tap someone in the same region, then Duel, or type /duel Name. After a 3-second countdown, click them to fight. The first to fall to 1 HP loses; nobody dies or loses EXP.':'ท้าดวลคนในพื้นที่เดียวกันได้ โดยแตะตัวเขาแล้วกดท้าดวล หรือพิมพ์ /duel ชื่อ นับถอยหลัง 3 วินาทีแล้วคลิกเพื่อสู้ ใครเหลือ 1 HP ก่อนแพ้ ไม่มีใครตายหรือเสีย EXP',
  'Monster box:':'กล่องมอนสเตอร์:','the box at the top shows your target\'s name and HP; + shows its level, element, drops and an Info button.':'กล่องด้านบนแสดงชื่อและ HP ของเป้าหมาย ปุ่ม + แสดงเลเวล ธาตุ ของดรอป และปุ่มข้อมูล',
  'Status box:':'กล่องสถานะ:','the − button in its corner (or B) shrinks it to just your name, HP and SP; + brings it back.':'ปุ่ม − ที่มุมกล่อง (หรือ B) ย่อให้เหลือแค่ชื่อ HP และ SP ปุ่ม + ขยายกลับ',
  'Regions:':'พื้นที่:','Greenmoss Meadow (Lv 1–10) → Whispering Woods (10–20) → Ashen Dunes (20–32) → Cinder Crypt (32–45), home of the Ashen Warlord → Frostpeak Pass (42–55) → Mirelight Fen (55–70), home of the Mire Matriarch.':'Greenmoss Meadow (Lv 1–10) → Whispering Woods (10–20) → Ashen Dunes (20–32) → Cinder Crypt (32–45) ถิ่นของ Ashen Warlord → Frostpeak Pass (42–55) → Mirelight Fen (55–70) ถิ่นของ Mire Matriarch',
  'Dungeon:':'ดันเจี้ยน:','stairs in a clearing in Whispering Woods lead down into the Mossdeep Caverns: three dark floors (Lv 18–37) that get harder as you go deeper, with the Gloomcap King at the bottom.':'บันไดในลานโล่งของ Whispering Woods พาลงไปยัง Mossdeep Caverns: สามชั้นมืด (Lv 18–37) ที่ยากขึ้นเรื่อย ๆ และมี Gloomcap King รออยู่ชั้นล่างสุด',
  'Quests:':'เควส:','people with a gold':'คนที่มีเครื่องหมายสีทอง','over their head have a quest for you, and a':'เหนือหัวมีเควสให้คุณ ส่วนเครื่องหมาย','means you can hand one in. Start the story with Elder Hollis in Chapel Close. Press J for your quest log.':'หมายถึงส่งเควสได้แล้ว เริ่มเนื้อเรื่องกับผู้เฒ่าฮอลลิสที่ย่านโบสถ์ กด J เพื่อเปิดบันทึกเควส',
  'Second jobs:':'อาชีพขั้นสอง:','at Job Lv 40, Corvin can test you for an advanced calling.':'เมื่อถึงเลเวลอาชีพ 40 คอร์วินจะทดสอบคุณเพื่อเลื่อนเป็นอาชีพขั้นสูง',
  'Party support:':'การช่วยปาร์ตี้:','healing and buff skills marked “party” in the skill tree also land on party members standing near you.':'สกิลรักษาและบัฟที่มีป้าย “party” ในหน้าสกิล จะส่งผลกับสมาชิกปาร์ตี้ที่ยืนใกล้คุณด้วย',
  'Guilds:':'กิลด์:','with an account you can found a guild (G) at level 40 with 500,000 gold and a Guild Stone, pick its emblem, invite players (tap them, then More), and chat with /g. Leaders can name officers, who can invite and post the guild notice.':'เมื่อมีบัญชี คุณตั้งกิลด์ได้ (G) เมื่อเลเวล 40 มี 500,000 โกลด์และหินกิล เลือกตรากิลด์ ชวนผู้เล่นโดยแตะตัวเขาแล้วกดเพิ่มเติม และแชทด้วย /g หัวหน้าตั้งเจ้าหน้าที่ได้ ซึ่งชวนคนและเขียนประกาศกิลด์ได้',
  'World bosses:':'บอสโลก:','every so often a huge boss appears somewhere and everyone online is told where. Whoever deals the most damage is the MVP and wins a rare hat. Bring friends.':'บางครั้งบอสยักษ์จะโผล่ที่ไหนสักแห่ง และทุกคนที่ออนไลน์จะได้รับแจ้ง ใครทำความเสียหายมากที่สุดได้เป็น MVP และได้หมวกหายาก ชวนเพื่อนไปด้วย',
  'Hunting contracts:':'สัญญาล่า:','Guildmaster Corvin offers hunts that suit your level for bonus EXP and gold.':'หัวหน้ากิลด์คอร์วินมีงานล่าที่เหมาะกับเลเวลคุณ ให้ EXP และโกลด์เพิ่ม',
  'Hats:':'หมวก:','rare headgear drops from some monsters (and the Straw Hat and Ribbon Bow from the store). Everyone online sees what you wear.':'หมวกหายากดรอปจากมอนสเตอร์บางตัว (และมี Straw Hat กับ Ribbon Bow ขายในร้าน) ทุกคนที่ออนไลน์เห็นสิ่งที่คุณสวม',
  'Auto-hunt:':'ล่าอัตโนมัติ:','the Auto button fights the nearest monster for you and drinks tonics when HP runs low. It\'s handy on a phone.':'ปุ่ม Auto จะสู้กับมอนสเตอร์ที่ใกล้ที่สุดให้ และดื่มยาเมื่อ HP ต่ำ สะดวกมากบนมือถือ',
  'Saving:':'การบันทึก:','your progress saves automatically in this browser.':'ความคืบหน้าบันทึกอัตโนมัติในเบราว์เซอร์นี้',
  'Fire beats Earth, Earth beats Wind, Wind beats Water, Water beats Fire (×1.5); the same element resists itself. Holy and Shadow deal double to each other. Each monster picture carries a badge of its element, and Gale weapons or a Wind Sigil make your attacks wind.':'ไฟชนะดิน ดินชนะลม ลมชนะน้ำ น้ำชนะไฟ (×1.5) ธาตุเดียวกันต้านทานกันเอง ศักดิ์สิทธิ์กับมืดทำความเสียหายต่อกันสองเท่า รูปมอนสเตอร์ทุกตัวมีป้ายธาตุ และอาวุธ Gale หรือ Wind Sigil ทำให้การโจมตีเป็นธาตุลม',
  'Size and race':'ขนาดและเผ่า','Monsters are Small, Medium or Large. Axes hit Large ones hardest, bows and swords lose some bite on them, maces suit Medium ones (physical damage only). Each monster also has a race (Beast, Insect, Plant, Spirit, Undead, Fiend, Construct); charms forged at the smithy add damage against one.':'มอนสเตอร์มีขนาดเล็ก กลาง หรือใหญ่ ขวานตีตัวใหญ่แรงที่สุด ธนูและดาบแรงลดลงกับตัวใหญ่ กระบองเหมาะกับตัวกลาง (เฉพาะความเสียหายกายภาพ) มอนสเตอร์แต่ละตัวมีเผ่า (สัตว์ แมลง พืช วิญญาณ อันเดด ปีศาจ สิ่งประดิษฐ์) เครื่องรางที่ตีจากโรงตีเหล็กเพิ่มความเสียหายต่อเผ่านั้น',
  'Poison, stun, sleep, freeze, silence and blind. VIT resists poison, stun and freeze; INT resists sleep, silence and blind. Remedy Draught (General Store) and Mend cure them.':'พิษ มึน หลับ แช่แข็ง ใบ้ และตาบอด VIT ต้านพิษ มึน และแช่แข็ง INT ต้านหลับ ใบ้ และตาบอด Remedy Draught (ร้านค้า) และสกิลรักษาช่วยแก้ได้',
  'Blue: players · green: your party · grey: guests · white: calm monsters · red: monsters that attack on sight · gold: bosses':'ฟ้า: ผู้เล่น · เขียว: ปาร์ตี้ของคุณ · เทา: ผู้เยี่ยมชม · ขาว: มอนสเตอร์ไม่ดุ · แดง: มอนสเตอร์ที่โจมตีทันทีที่เห็น · ทอง: บอส',
  'Chat commands':'คำสั่งแชท','Keys':'ปุ่มลัด','Sound':'เสียง','Playing together':'เล่นด้วยกัน','Adventure':'การผจญภัย','Start a new adventure':'เริ่มการผจญภัยใหม่',
  'Everyone who has this page open at the same time shares the world. You can see each other walking around, chat with the Chat button, and send emotes from the emote button. Hunting near another player gives you both a party bonus of +25% EXP. The log announces big moments like level milestones, rare sigils and boss kills to everyone.':'ทุกคนที่เปิดหน้านี้พร้อมกันจะอยู่ในโลกเดียวกัน คุณจะเห็นกันเดินไปมา แชทด้วยปุ่ม Chat และส่งอีโมตจากปุ่มอีโมตได้ ล่าใกล้ผู้เล่นอื่นจะได้โบนัสปาร์ตี้ EXP +25% ทั้งคู่ บันทึกจะประกาศช่วงเวลาสำคัญ เช่น เลเวลสำคัญ ซิกิลหายาก และการล้มบอสให้ทุกคนรู้',
  'You are connected.':'คุณเชื่อมต่อแล้ว','Chat is offline in this view, so you are playing solo.':'แชทออฟไลน์ในหน้านี้ คุณกำลังเล่นคนเดียว',
  'Right-click monster':'คลิกขวาที่มอนสเตอร์','monster info':'ข้อมูลมอนสเตอร์','hotbar (row 3 when shown)':'แถบลัด (แถว 3 เมื่อเปิด)','hotbar row 2 (⊞ adds rows)':'แถบลัดแถว 2 (⊞ เพิ่มแถว)','sit / stand':'นั่ง / ยืน',
  'items':'ไอเทม','skills':'สกิล','stats':'สถานะ','emotes':'อีโมต','hide status box':'ซ่อนกล่องสถานะ','hide hotbar':'ซ่อนแถบลัด','Click item':'คลิกไอเทม','pick it up':'เก็บของ','chat':'แชท',
  'tonics, scroll':'ยา, ม้วนคัมภีร์','windows':'หน้าต่าง','sit':'นั่ง','target':'เล็งเป้า','attack in place':'โจมตีอยู่กับที่','Drag a title':'ลากหัวหน้าต่าง','move a window':'ย้ายหน้าต่าง','world map':'แผนที่โลก',
  'Reach Job Lv 10, then talk to Guildmaster Corvin in Hearthvale to choose a calling and unlock its skill tree.':'ไปให้ถึงเลเวลอาชีพ 10 แล้วคุยกับหัวหน้ากิลด์คอร์วินในเฮิร์ธเวลเพื่อเลือกอาชีพและปลดล็อกต้นไม้สกิล',
  '· press 1–4 under a learned skill to put it on that hotbar key · right-click a hotbar skill (or Shift+1–4) to cast it at a lower level':'· กด 1–4 ใต้สกิลที่เรียนแล้วเพื่อใส่ในแถบลัดปุ่มนั้น · คลิกขวาที่สกิลในแถบลัด (หรือ Shift+1–4) เพื่อใช้ในเลเวลที่ต่ำกว่า',
  'Dropped by':'ดรอปจาก','In the store':'ร้านค้า','How to make it':'วิธีทำ','Used to make':'ใช้ทำ','Sold at the General Store for':'มีขายที่ร้านค้าทั่วไป ราคา','boss':'บอส',
  'Not dropped by monsters. Look for it from quests, festivals, bosses or other players.':'มอนสเตอร์ไม่ดรอป ลองหาจากเควส เทศกาล บอส หรือผู้เล่นคนอื่น',
  'Trial of Ascension':'บททดสอบแห่งการเลื่อนขั้น','The trial':'บททดสอบ','Accept trial':'รับบททดสอบ',
  'Reborn heroes with an advanced calling at job level 50 and base level 50 can rise into a master calling.':'ผู้กล้าที่เกิดใหม่และมีอาชีพขั้นสูงเลเวลอาชีพ 50 กับเลเวลฐาน 50 สามารถเลื่อนเป็นอาชีพระดับปรมาจารย์ได้',
  'Only the Reborn can ascend. Take the rite of rebirth first.':'มีแต่ผู้เกิดใหม่เท่านั้นที่เลื่อนขั้นได้ ทำพิธีเกิดใหม่ก่อน','You already hold a master calling.':'คุณเป็นอาชีพระดับปรมาจารย์แล้ว',
  'Learn':'เรียน','Level up':'อัปเลเวล','Mastered':'เชี่ยวชาญแล้ว',
  'Click minimap':'คลิกแผนที่เล็ก','bigger / smaller':'ใหญ่ขึ้น / เล็กลง','close':'ปิด'};
if(typeof LANG!=='undefined'&&LANG==='th'){
  Object.assign(TH,HELP_TH);TH_PAT.unshift([/^(.+) · (\S+) (Dawn|Dusk)(?! [A-Z][a-z]+er\b)(.*)$/,(m,a,i,d,b)=>`${thText(a)} · ${i} ${d==='Dawn'?'รุ่งเช้า':'พลบค่ำ'}${b.replace('Rain','ฝน').replace('Snow','หิมะ').replace('Fog','หมอก').replace('Blizzard','พายุหิมะ').replace('Sandstorm','พายุทราย').replace('Embers','ประกายไฟ')}`],[/^→ (.*?)(at the smithy|anywhere \(\/craft\))$/,(m,a,b)=>`→ ${a.replace(/ gold · /,' โกลด์ · ')}${b==='at the smithy'?'ที่โรงตีเหล็ก':'ที่ไหนก็ได้ (/craft)'}`],[/^(.+) · Skill points:$/,(m,a)=>`${thText(a)} · แต้มสกิล:`]);
}
/* (v1.51.3) skill and item texts are put into Thai last (js/hpscale.js calls this once every file that rewrites them,
   such as the 3x HP numbers and the Radiant sigil limits, has run), so the Thai shows the final numbers */
function thApplyLate(){if(typeof LANG==='undefined'||LANG!=='th'||thApplyLate.done)return;thApplyLate.done=true;
  for(const id in SKILL_TH){const sk=SKILLS[id];if(!sk)continue;TH[sk.name]=SKILL_TH[id][0];
    const d=sk.desc;if(typeof d==='function')sk.desc=function(){return thSkillDesc(id,d.apply(this,arguments));};else if(typeof d==='string')sk.desc=thSkillDesc(id,d);
    sk.name=SKILL_TH[id][0];}
  for(const id in ITEMS){const it=ITEMS[id];if(typeof it.desc==='string'){if(!it.descEn)it.descEn=it.desc;it.desc=thItemDesc(id,it.desc);}} // (v1.60.7) the English kept for gearNote
  if(typeof TH_MEMO!=='undefined')TH_MEMO.clear();}
// v1.49.1: the open arena (js/brawl.js), knockdowns (js/pvpdown.js) and no auto mode in player fights
if(typeof TH!=='undefined'){Object.assign(TH,{'Open PvP':'PvP แบบเปิด','inside':'อยู่ข้างใน','knockdowns':'ล้มคู่ต่อสู้','falls':'ถูกล้ม',
  'Enter the arena':'เข้าสู่อารีน่า','Leave the arena':'ออกจากอารีน่า','The arena is full. Try again in a moment.':'อารีน่าเต็มแล้ว ลองใหม่อีกครั้งในอีกสักครู่',
  'The arena needs the game server, which is not reachable right now.':'อารีน่าต้องใช้เซิร์ฟเวอร์เกม ซึ่งตอนนี้เชื่อมต่อไม่ได้',
  'Auto mode is off in player fights. Fight by hand!':'ปิดโหมดออโต้ในการต่อสู้กับผู้เล่น สู้ด้วยมือเลย!','Open fight · no queue':'สู้แบบเปิด · ไม่ต้องรอคิว',
  'Finish your duel first.':'จบการดวลก่อน','No opponent nearby.':'ไม่มีคู่ต่อสู้อยู่ใกล้ๆ','KO!':'KO!'});
  TH_PAT.unshift(
    [/^An open fight with no queue: walk in and fight anyone inside, up to (\d+) fighters at a time\. Fall to 1 HP and you are knocked down for a moment, then you stand up somewhere else in the arena at full HP\. Nobody dies or loses EXP\. Auto mode is off in the arena\.$/,'สู้แบบเปิด ไม่ต้องรอคิว: เดินเข้าไปสู้กับใครก็ได้ที่อยู่ข้างใน ได้สูงสุด $1 คนพร้อมกัน ถ้า HP เหลือ 1 คุณจะล้มลงครู่หนึ่ง แล้วลุกขึ้นที่จุดอื่นในอารีน่าพร้อม HP เต็ม ไม่มีใครตายหรือเสีย EXP ในอารีน่าปิดโหมดออโต้'],
    [/^You are in a ranked (\w+) match\. Finish it first\.$/,'คุณอยู่ในแมตช์จัดอันดับ $1 จบแมตช์ก่อน'],
    [/^You entered the arena \((\d+)\/(\d+) fighters\)\. Tap anyone to fight! Fall to 1 HP and you are knocked down, then back in the fight\. Auto mode is off here\.$/,'คุณเข้าสู่อารีน่าแล้ว ($1/$2 คน) แตะใครก็ได้เพื่อสู้! ถ้า HP เหลือ 1 คุณจะล้มลง แล้วกลับมาสู้ต่อ ที่นี่ปิดโหมดออโต้'],
    [/^The arena is full \((\d+) fighters\)\. Try again in a moment\.$/,'อารีน่าเต็มแล้ว ($1 คน) ลองใหม่อีกครั้งในอีกสักครู่'],
    [/^(.+) knocked you down!$/,'$1 ล้มคุณลงแล้ว!'],[/^You knocked down (.+)!$/,'คุณล้ม $1 ลงแล้ว!']);}
// v1.49.7: every sigil ability in the library's filter
if(typeof TH!=='undefined')Object.assign(TH,{'ATK %':'ATK เพิ่ม %','MATK %':'MATK เพิ่ม %','Damage taken −%':'ความเสียหายที่ได้รับ −%','Max SP %':'SP สูงสุด %',
  'Crit damage %':'ความเสียหายคริติคอล %','Double attack %':'โจมตีสองครั้ง %','Attack speed %':'ความเร็วโจมตี %','Cast time −%':'เวลาร่าย −%',
  'Healing %':'การรักษา %','HP regen':'ฟื้น HP','SP regen':'ฟื้น SP'});
// v1.50.1 boss area strike
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(.+) marks the ground under you: step out of the glowing circle!$/,'$1 ทำเครื่องหมายบนพื้นใต้ตัวคุณ: ออกจากวงที่เรืองแสงเร็ว!']);
// v1.51.3 boss signature skills (js/bosssig.js)
if(typeof TH!=='undefined'){const BS_TH={'Stomp Quake':'กระทืบแผ่นดินไหว','Horn Toss':'เขาขวิดเหวี่ยง','Wool Fog':'หมอกขนแกะ','Crow Swarm':'ฝูงกาโฉบ','Alpha Howl':'เสียงหอนจ่าฝูง',
  'Bramble Field':'ทุ่งหนาม','Quicksand':'ทรายดูด','Thunder Hooves':'กีบอัสนี','Sandstorm':'พายุทราย','Oath of Ruin':'คำสาบานแห่งหายนะ','Spore Cloud':'เมฆสปอร์',
  'Warcry':'เสียงคำรามศึก','Sleeping Pollen':'ละอองหลับ','Ice Field':'ลานน้ำแข็ง','Avalanche':'หิมะถล่ม','Crystal Prison':'คุกคริสตัล','Bog Grasp':'บึงรั้ง',
  'Frost Breath':'ลมหายใจเยือกแข็ง','Soul Drain':'ดูดวิญญาณ','Tidal Pull':'คลื่นดึง','Fire Rain':'ฝนไฟ','Chain Lightning':'สายฟ้าลูกโซ่','Molten Ground':'ธรณีหลอมเหลว'};
  Object.assign(TH,BS_TH);for(const [en,th] of Object.entries(BS_TH))TH[en+'!']=th+'!';
  Object.assign(TH,{'Boss skills':'สกิลบอส','Ground Slam':'กระแทกพื้น','Ground Mark':'เครื่องหมายบนพื้น',
    ': hits everyone close after a short warning, and can stun.':': โจมตีทุกคนที่อยู่ใกล้หลังการเตือนสั้นๆ และอาจทำให้มึน',
    ': marks the ground under a player; it erupts a moment later.':': ทำเครื่องหมายบนพื้นใต้ผู้เล่น แล้วระเบิดในอีกครู่',
    "Ailments from a boss's skills are curses: a Remedy Draught cannot cure them.":'สถานะผิดปกติจากสกิลบอสเป็นคำสาป: ยารักษาอาการรักษาไม่ได้',
    "A Remedy Draught cannot cure a boss curse. It wears off by itself, or a healer's cure can lift it.":'ยารักษาอาการรักษาคำสาปของบอสไม่ได้ จะหายไปเอง หรือให้ผู้รักษาช่วยถอน'});
  const BSD_TH={'three shockwaves hop toward you; each one stuns':'คลื่นกระแทกสามลูกกระโดดเข้าหาคุณ แต่ละลูกทำให้มึน',
    'gores everyone close and throws them back, stunned':'ขวิดทุกคนที่อยู่ใกล้แล้วเหวี่ยงออกไปจนมึน','a thick fog around it blinds anyone inside':'หมอกหนารอบตัวทำให้ทุกคนข้างในตาบอด',
    'crows dive at the ground around you and peck your eyes':'กาโฉบลงพื้นรอบตัวคุณและจิกตา','a howl that silences everyone near it':'เสียงหอนที่ทำให้ทุกคนที่อยู่ใกล้ใช้สกิลไม่ได้',
    'brambles burst from the ground under you: they hurt and slow while you stand in them':'หนามผุดจากพื้นใต้ตัวคุณ: ทำร้ายและทำให้ช้าขณะยืนอยู่ในนั้น',
    'the sand under you turns to quicksand: it slows you, and stuns you if you are still in it when it closes':'ทรายใต้ตัวคุณกลายเป็นทรายดูด: ทำให้ช้า และทำให้มึนถ้ายังอยู่ข้างในตอนที่มันปิด',
    'a line of stamping shockwaves runs at you; each one stuns':'แนวคลื่นกระแทกวิ่งเข้าหาคุณ แต่ละลูกทำให้มึน','a sandstorm around it hurts and blinds anyone inside':'พายุทรายรอบตัวทำร้ายและทำให้ทุกคนข้างในตาบอด',
    'a fallen oath brands the ground under you and silences you':'คำสาบานที่แตกสลายประทับพื้นใต้ตัวคุณและทำให้ใช้สกิลไม่ได้','a cloud of poison spores lingers where you stand':'เมฆสปอร์พิษลอยค้างอยู่ตรงที่คุณยืน',
    'a war cry that stuns everyone near it':'เสียงคำรามศึกที่ทำให้ทุกคนที่อยู่ใกล้มึน','pollen settles around you: still inside when it settles, you fall asleep':'ละอองเกสรโปรยรอบตัวคุณ: ถ้ายังอยู่ข้างในตอนที่มันตกลง คุณจะหลับ',
    'the ground under you freezes: it slows you, and freezes you if you are still on it when it sets':'พื้นใต้ตัวคุณเยือกแข็ง: ทำให้ช้า และแช่แข็งถ้ายังอยู่บนนั้นตอนที่มันแข็งตัว',
    'ice falls all around you; each block freezes':'น้ำแข็งร่วงลงรอบตัวคุณ แต่ละก้อนแช่แข็ง','crystal grows under you and encases you: frozen for 3 s':'คริสตัลงอกใต้ตัวคุณและห่อหุ้มคุณ: แช่แข็ง 3 วินาที',
    'the bog grabs at you: it slows and poisons you while you stand in it':'บึงรั้งตัวคุณ: ทำให้ช้าและติดพิษขณะยืนอยู่ในนั้น','a long line of frost breath runs at you; it freezes':'ลมหายใจเยือกแข็งพุ่งเป็นแนวยาวเข้าหาคุณ: แช่แข็ง',
    'marks you for its soul drain: poisoned and silenced':'ทำเครื่องหมายดูดวิญญาณบนตัวคุณ: ติดพิษและใช้สกิลไม่ได้','a wave drags everyone near it to its side and slows them':'คลื่นลากทุกคนที่อยู่ใกล้เข้าไปหาและทำให้ช้า',
    'fireballs rain around you and leave burning ground':'ลูกไฟตกรอบตัวคุณและทิ้งพื้นที่ลุกไหม้','lightning strikes you and the ground near you; each strike stuns':'สายฟ้าฟาดคุณและพื้นใกล้ตัว แต่ละครั้งทำให้มึน',
    'lava pools open around you and the ground under you erupts':'บ่อลาวาเปิดรอบตัวคุณและพื้นใต้ตัวคุณปะทุ'};
  for(const [en,th] of Object.entries(BSD_TH)){TH[': '+en[0].toUpperCase()+en.slice(1)+'.']=': '+th;}
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(?:(.+): )?you are (\w+) by a boss curse \(a Remedy Draught cannot cure it\)\.$/,(m,who,st)=>`${who?who+': ':''}คุณติดคำสาปของบอส (${(typeof thText==='function'?thText(st[0].toUpperCase()+st.slice(1)):st)}) ยารักษาอาการรักษาไม่ได้`]);}
// v1.52.2 the party keeps members who are away
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(.+) is back in the party\.$/,'$1 กลับเข้าปาร์ตี้แล้ว']);
if(typeof TH!=='undefined')Object.assign(TH,{'away':'ไม่อยู่'});
// v1.52.3 quest rewards list only what a hero can still use (no EXP at Lv 99, no job EXP at the job's top level)
if(typeof TH_PAT!=='undefined'){const thRew=s=>s.replace(/ job EXP/g,' EXP อาชีพ').replace(/ gold\b/g,' โกลด์');
  TH_PAT.unshift([/^Rewards: (.+)$/,(m,a)=>'รางวัล: '+thRew(a)],[/^Quest complete: (.+?)! (.+)$/,(m,a,b)=>`เควสสำเร็จ: ${typeof thText==='function'?thText(a):a}! ${thRew(b)}`]);}
// v1.52.5 more looks: hairstyles and builds
if(typeof TH!=='undefined'){for(const [en,th] of [['Braid','เปีย'],['Short','สั้น'],['Top bun','มวยผม'],['Mohawk','โมฮอว์ก'],['Side sweep','ปัดข้าง'],['Wavy','ลอนยาว'],['Stocky','ล่ำสัน'],['Lithe','ปราดเปรียว']])if(!TH[en])TH[en]=th;}
// v1.53.0 shoes and a second accessory
if(typeof TH!=='undefined')Object.assign(TH,{'Shoes':'รองเท้า','shoes':'รองเท้า','accessory II':'เครื่องประดับ II','No shoes':'ไม่มีรองเท้า','No accessory II':'ไม่มีเครื่องประดับ II','Equip I':'สวมใส่ I','Equip II':'สวมใส่ II'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^You already wear a (.+)\.$/,'คุณสวม $1 อยู่แล้ว']);
// v1.53.0 comma lists of names (regions a monster lives in) put into Thai name by name; bonus lists still as before
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^[A-Z][A-Za-z' ]{2,28}(?:, [A-Z][A-Za-z' ]{2,28})+$/,m=>{const parts=m.split(', '),out=parts.map(p=>TH[p]||(typeof thBonusPart==='function'?thBonusPart(p):null));
  return out.every(x=>x)?out.join(', '):m;}]);
