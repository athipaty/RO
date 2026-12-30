"use strict";
/* ================= Thai, third pass (v2.3.761, owner request: every page that should be Thai is Thai) =================
   Messages, tooltips and rare states the first passes missed. One per line: English ⇒ Thai. {} stands for a name or a
   number, used in order as {1} {2}...; {?} may be empty. Names of items, monsters and places stay English on purpose.
   New text: write both languages where it is made (tsT/plT style), or add a line here. tests/i18nmore.test.js opens
   every window and fails if an English sentence shows. */
const TH3=String.raw`
★ Achievement: {}! New title: “{}” · +{} gold. ⇒ ★ ความสำเร็จ: {1}! ได้ฉายา “{2}” · +{3} โกลด์
a RADIANT ⇒ เรเดียนต์
You are the MVP of the {} fight!{?} ⇒ คุณคือ MVP ของการสู้กับ {1}!
🔥 Week {} in a row: gifts +{}% ⇒ 🔥 ติดต่อกัน {1} สัปดาห์: ของขวัญ +{2}%
Come back every day: missing a day starts again at day 1. Every full week in a row makes the gifts bigger. ⇒ เข้ามาทุกวัน: ขาดวันไหนจะเริ่มวันที่ 1 ใหม่ ครบสัปดาห์ติดต่อกันของขวัญจะใหญ่ขึ้น
Novices can look at every job to choose a calling. Following a build starts once you take one with Guildmaster Corvin. ⇒ มือใหม่ดูได้ทุกอาชีพเพื่อเลือก เริ่มเดินตามสายได้เมื่อรับอาชีพกับ Guildmaster Corvin แล้ว
Removes ⇒ ลบ
for good: every character, the shared storage, market sales and guild place. It cannot be undone ⇒ ถาวร: ตัวละครทุกตัว คลัง ของที่ขายในตลาด และตำแหน่งในกิลด์ กู้คืนไม่ได้
COMBO ⇒ คอมโบ
+{} EXP ⇒ +{1} EXP
+{} gold ⇒ +{1} โกลด์
{} defeated ⇒ ปราบ {1} ตัว
{} You get every point back to spend again. ⇒ {1} ได้แต้มคืนครบทุกแต้ม
Gives back {} point{?} ⇒ คืน {1} แต้ม
{} Royal Seals · weeks with every decree done: {} ⇒ Royal Seal {1} อัน · สัปดาห์ที่ทำราชโองการครบ: {2}
Royal Seals · weeks with every decree done: {} ⇒ Royal Seal · สัปดาห์ที่ทำราชโองการครบ: {1}
▼ Stairs down inside: {} ⇒ ▼ บันไดลงข้างใน: {1}
🚶 Walk out of the north gate of ⇒ 🚶 เดินออกประตูทิศเหนือของ
🚶 Walk out of the south gate of ⇒ 🚶 เดินออกประตูทิศใต้ของ
🚶 Walk out of the east gate of ⇒ 🚶 เดินออกประตูทิศตะวันออกของ
🚶 Walk out of the west gate of ⇒ 🚶 เดินออกประตูทิศตะวันตกของ
to get here. ⇒ เพื่อมาที่นี่
🚶 Walk there along the roads from a place you know. ⇒ 🚶 เดินตามถนนจากที่ที่คุณรู้จัก
▼ dungeon below ⇒ ▼ มีดันเจี้ยนข้างล่าง
☁ not visited yet ⇒ ☁ ยังไม่เคยไป
No floors yet: walk down a dungeon's stairs first. ⇒ ยังไม่มีชั้น: เดินลงบันไดดันเจี้ยนก่อน
{} player{?} here ⇒ มีผู้เล่น {1} คนที่นี่
{} here ⇒ {1} คนที่นี่
{} slot{?} ⇒ {1} ช่อง
Nothing to sell. ⇒ ไม่มีอะไรให้ขาย
Only valuable: equipment, sigils, coloured items and boss drops ⇒ เฉพาะของมีค่า: อุปกรณ์ ซิกิล ของชื่อสี และของจากบอส
Everything: materials, tonics, gold and gear ⇒ ทุกอย่าง: วัตถุดิบ ยา โกลด์ และอุปกรณ์
Pick up ⇒ เก็บของ
All drops ⇒ ทุกอย่าง
Gear, sigils, rare ⇒ อุปกรณ์ ซิกิล ของหายาก
Auto-hunt on: you fight the nearest monster and drink tonics when HP runs low. Picking up: everything. ⇒ เปิดล่าอัตโนมัติ: สู้ตัวที่ใกล้สุดและดื่มยาเมื่อ HP น้อย เก็บของ: ทุกอย่าง
Auto-hunt on: you fight the nearest monster and drink tonics when HP runs low. Picking up: only valuable things. ⇒ เปิดล่าอัตโนมัติ: สู้ตัวที่ใกล้สุดและดื่มยาเมื่อ HP น้อย เก็บของ: เฉพาะของมีค่า
Auto-hunt on: you fight the nearest monster and drink tonics when HP runs low. Collecting drops: everything (the Loot button). ⇒ เปิดล่าอัตโนมัติ: สู้ตัวที่ใกล้สุดและดื่มยาเมื่อ HP น้อย เก็บของ: ทุกอย่าง (ปรับได้ที่ปุ่มเก็บของ)
Auto-hunt on: you fight the nearest monster and drink tonics when HP runs low. Collecting drops: only equipment, sigils and boss drops (the Loot button). ⇒ เปิดล่าอัตโนมัติ: สู้ตัวที่ใกล้สุดและดื่มยาเมื่อ HP น้อย เก็บของ: เฉพาะอุปกรณ์ ซิกิล และของจากบอส (ปรับได้ที่ปุ่มเก็บของ)
🛒 Cart ⇒ 🛒 รถเข็น
“{}” — Corvin ⇒ “{1}” — Corvin
Reborn heroes with an advanced calling at job level {} and base level {} can rise into a master calling. ⇒ ฮีโร่ที่เกิดใหม่ มีอาชีพขั้นสูงเลเวลอาชีพ {1} และเลเวลฐาน {2} เลื่อนเป็นอาชีพปรมาจารย์ได้
Welcome to Sigilheart! ⇒ ยินดีต้อนรับสู่ Sigilheart!
EXP per hour (last {} min): {} ⇒ EXP ต่อชั่วโมง ({1} นาทีล่าสุด): {2}
Welcome back! ⇒ ยินดีต้อนรับกลับ!
Welcome back, {}. ⇒ ยินดีต้อนรับกลับ {1}
Account created! ⇒ สร้างบัญชีแล้ว!
Checking with the server… ⇒ กำลังตรวจสอบกับเซิร์ฟเวอร์…
Creating your account… ⇒ กำลังสร้างบัญชี…
Logging in… ⇒ กำลังเข้าสู่ระบบ…
Loading your character… ⇒ กำลังโหลดตัวละคร…
Logged out. You are playing as a guest. ⇒ ออกจากระบบแล้ว ตอนนี้เล่นแบบผู้เยี่ยมชม
Username: 3-16 letters, numbers or _ ⇒ ชื่อผู้ใช้: 3-16 ตัว ภาษาอังกฤษ ตัวเลข หรือ _
Username must be 3-16 letters, numbers or _ ⇒ ชื่อผู้ใช้ต้องมี 3-16 ตัว ภาษาอังกฤษ ตัวเลข หรือ _
Password: at least 6 characters ⇒ รหัสผ่าน: อย่างน้อย 6 ตัว
Password must be at least 6 characters ⇒ รหัสผ่านต้องมีอย่างน้อย 6 ตัว
Wrong username or password ⇒ ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง
That username is taken ⇒ ชื่อผู้ใช้นี้มีคนใช้แล้ว
Account not found ⇒ ไม่พบบัญชีนี้
Account not found. Please log in again. ⇒ ไม่พบบัญชีนี้ กรุณาเข้าสู่ระบบใหม่
Please log in ⇒ กรุณาเข้าสู่ระบบ
Your login has expired. Please log in again. ⇒ การเข้าสู่ระบบหมดอายุแล้ว กรุณาเข้าสู่ระบบใหม่
Your login has expired. Log in again from the title screen to keep saving to the server. ⇒ การเข้าสู่ระบบหมดอายุแล้ว เข้าสู่ระบบใหม่จากหน้าแรกเพื่อบันทึกลงเซิร์ฟเวอร์ต่อ
Too many attempts. Please wait a few minutes. ⇒ ลองหลายครั้งเกินไป รอสักครู่แล้วลองใหม่
The server did not answer. Try again in a moment. ⇒ เซิร์ฟเวอร์ยังไม่ตอบ ลองใหม่ในอีกสักครู่
The server refused this save because it does not look possible in the game. Your last good save is kept; going back to the title. ⇒ เซิร์ฟเวอร์ไม่รับการบันทึกนี้ เพราะข้อมูลดูเป็นไปไม่ได้ในเกม ข้อมูลที่บันทึกไว้ก่อนหน้ายังอยู่ กำลังกลับหน้าแรก
Could not reach the server to save. Will keep trying. ⇒ ติดต่อเซิร์ฟเวอร์เพื่อบันทึกไม่ได้ จะลองใหม่เรื่อยๆ
Failed to fetch ⇒ ติดต่อเซิร์ฟเวอร์ไม่ได้
Google sign-in failed or expired. Please try again. ⇒ เข้าสู่ระบบด้วย Google ไม่สำเร็จหรือหมดเวลา ลองใหม่อีกครั้ง
Google sign-in failed. Please try again. ⇒ เข้าสู่ระบบด้วย Google ไม่สำเร็จ ลองใหม่อีกครั้ง
Google sign-in is not available right now. ⇒ ตอนนี้ยังใช้ Google เข้าสู่ระบบไม่ได้
No game account uses this Google account. ⇒ ไม่มีบัญชีเกมที่ใช้บัญชี Google นี้
This Google account is already used by another game account. ⇒ บัญชี Google นี้ถูกใช้กับบัญชีเกมอื่นแล้ว
This account uses Google sign-in. Tap {} ⇒ บัญชีนี้ใช้ Google เข้าสู่ระบบ แตะ {1}
Could not log in ⇒ เข้าสู่ระบบไม่ได้
Could not sign in with Google ⇒ เข้าสู่ระบบด้วย Google ไม่ได้
Could not connect Google ⇒ เชื่อมต่อ Google ไม่ได้
Could not create the account ⇒ สร้างบัญชีไม่ได้
Could not delete the account ⇒ ลบบัญชีไม่ได้
Could not delete the character ⇒ ลบตัวละครไม่ได้
Could not load your character ⇒ โหลดตัวละครไม่ได้
Could not load your characters ⇒ โหลดตัวละครไม่ได้
Could not check your character ⇒ ตรวจสอบตัวละครไม่ได้
Could not save your character ⇒ บันทึกตัวละครไม่ได้
Could not save ⇒ บันทึกไม่ได้
Could not delete ⇒ ลบไม่ได้
Could not remove ⇒ ลบไม่ได้
Could not check ⇒ ตรวจสอบไม่ได้
Could not join ⇒ เข้าร่วมไม่ได้
Could not load the leaderboard ⇒ โหลดอันดับไม่ได้
Could not load the list ⇒ โหลดรายชื่อไม่ได้
Could not load the news ⇒ โหลดข่าวไม่ได้
Could not load the notes ⇒ โหลดข้อความไม่ได้
Could not save the news ⇒ บันทึกข่าวไม่ได้
Could not save the note ⇒ บันทึกข้อความไม่ได้
Could not save the reply ⇒ บันทึกคำตอบไม่ได้
Could not remove the news ⇒ ลบข่าวไม่ได้
Could not remove the note ⇒ ลบข้อความไม่ได้
Could not remove the reply ⇒ ลบคำตอบไม่ได้
Could not sign you up ⇒ สมัครให้ไม่ได้ ลองใหม่อีกครั้ง
Could not buy the ore ⇒ ซื้อแร่ไม่ได้
Could not check the ore ⇒ ตรวจสอบแร่ไม่ได้
Could not make the backup ⇒ สำรองข้อมูลไม่ได้
Admins only ⇒ เฉพาะแอดมิน
Only admins can post news ⇒ เฉพาะแอดมินที่ลงข่าวได้
Only admins can see the tester list ⇒ เฉพาะแอดมินที่ดูรายชื่อผู้ทดสอบได้
No such character slot ⇒ ไม่มีช่องตัวละครนี้
Not found ⇒ ไม่พบ
No message ⇒ ไม่มีข้อความ
Save is too large ⇒ ข้อมูลบันทึกใหญ่เกินไป
Saving too often. Slow down. ⇒ บันทึกถี่เกินไป รอสักครู่
That doesn't look like an email address ⇒ อีเมลนี้ดูไม่ถูกต้อง
The tester list is full. Thank you! ⇒ รายชื่อผู้ทดสอบเต็มแล้ว ขอบคุณ!
Too many sign-ups at once. Try again in a few minutes. ⇒ มีคนสมัครพร้อมกันมากเกินไป ลองใหม่ในอีกสักครู่
Too many notes at once. Try again in a few minutes. ⇒ ส่งข้อความถี่เกินไป ลองใหม่ในอีกสักครู่
Too many reports ⇒ แจ้งรายงานบ่อยเกินไป
Too many ⇒ บ่อยเกินไป รอสักครู่
That note is gone ⇒ ข้อความนี้ถูกลบไปแล้ว
That reply is gone ⇒ คำตอบนี้ถูกลบไปแล้ว
The headline is empty ⇒ ยังไม่ได้ใส่หัวข้อ
Write something first ⇒ พิมพ์ข้อความก่อน
This note has too many replies. Start a new note instead. ⇒ ข้อความนี้มีคำตอบเต็มแล้ว ตั้งข้อความใหม่แทนได้
You can only change your own notes ⇒ แก้ได้เฉพาะข้อความของตัวเอง
You can only change your own replies ⇒ แก้ได้เฉพาะคำตอบของตัวเอง
You can only remove your own notes ⇒ ลบได้เฉพาะข้อความของตัวเอง
You can only remove your own replies ⇒ ลบได้เฉพาะคำตอบของตัวเอง
You already have {} notes. Change or remove one first. ⇒ คุณมี {1} ข้อความแล้ว แก้หรือลบอันเก่าก่อน
This character was opened on another device, so this screen is out of date. ⇒ ตัวละครนี้ถูกเปิดในเครื่องอื่นแล้ว หน้าจอนี้จึงไม่ใช่ข้อมูลล่าสุด
This save was refused: it does not look possible in the game. ⇒ ไม่รับการบันทึกนี้ เพราะข้อมูลดูเป็นไปไม่ได้ในเกม
Your storage was changed by another of your characters. Try again. ⇒ คลังถูกเปลี่ยนโดยตัวละครอื่นของคุณ ลองใหม่อีกครั้ง
Type DELETE to confirm ⇒ พิมพ์ DELETE เพื่อยืนยัน
Your shop sold out. ⇒ ร้านของคุณขายหมดแล้ว
You were removed from the party. ⇒ คุณถูกนำออกจากปาร์ตี้
This account is banned for {} day{?}. ⇒ บัญชีนี้ถูกระงับ {1} วัน
Account banned ⇒ บัญชีถูกระงับ
Join a party first to use voice. ⇒ เข้าร่วมปาร์ตี้ก่อนเพื่อใช้แชทเสียง
Join the game first. ⇒ เข้าเกมก่อน
The arena is full ({} fighters). Try again in a moment. ⇒ สนามประลองเต็ม ({1} คน) ลองใหม่ในอีกสักครู่
The arena is full right now. ⇒ ตอนนี้สนามประลองเต็ม
Sigilheart is also open in another tab of this browser. {} ⇒ Sigilheart เปิดอยู่ในแท็บอื่นของเบราว์เซอร์นี้ด้วย แท็บในเบราว์เซอร์เดียวกันใช้ข้อมูลตัวละครชุดเดียวกันและจะบันทึกทับกัน ถ้าจะเล่นตัวละครที่สอง ใช้เบราว์เซอร์อื่น หน้าต่างส่วนตัว หรืออีกเครื่อง
Open in another tab ⇒ เปิดอยู่ในแท็บอื่น
Use another browser or device for a second character ⇒ ใช้เบราว์เซอร์หรือเครื่องอื่นสำหรับตัวละครที่สอง
Solo · chat offline ⇒ เล่นคนเดียว · แชทออฟไลน์
○ Connecting… ⇒ ○ กำลังเชื่อมต่อ…
Connecting… ⇒ กำลังเชื่อมต่อ…
★ Achievement: {}! New title: “{}” · +{} gold. Wear it from /ach. ⇒ ★ ความสำเร็จ: {1}! ได้ฉายา “{2}” · +{3} โกลด์ ใส่ได้ที่หน้าความสำเร็จ
★ Achievement: {}! New title: “{}”. Wear it from /ach. ⇒ ★ ความสำเร็จ: {1}! ได้ฉายา “{2}” ใส่ได้ที่หน้าความสำเร็จ
You now go by “{}”. ⇒ ตอนนี้คุณใช้ฉายา “{1}”
You took off your title. ⇒ ถอดฉายาแล้ว
{} of {} done. Each one unlocks a title to wear under your name. ⇒ สำเร็จ {1} จาก {2} แต่ละอันปลดล็อกฉายาไว้ใส่ใต้ชื่อ
Take it off ⇒ ถอดออก
Wearing: ⇒ ใช้อยู่:
no title ⇒ ไม่มีฉายา
Title: ⇒ ฉายา:
Sigil album: {} added ({} {}/{}). ⇒ สมุดซิกิล: เพิ่ม {1} แล้ว ({2} {3}/{4})
{} page complete! For good: {}. ⇒ หน้า {1} ครบแล้ว! ได้ถาวร: {2}
Every page of the sigil album is complete: +1 to every stat. ⇒ สมุดซิกิลครบทุกหน้า: ค่าสถานะทุกอย่าง +1
Verena hands you {}. ⇒ Verena ยื่น {1} ให้คุณ
Your weapon is coated with {} Oil for 5 minutes. ⇒ อาวุธเคลือบน้ำมันธาตุ {1} แล้ว 5 นาที
Your duel was cancelled: an arena match is starting. ⇒ ยกเลิกการดวล: การประลองกำลังเริ่ม
Arena match ⇒ การประลอง
You joined the {} arena queue. You'll be taken to the arena when a match is found. ⇒ เข้าคิวประลอง {1} แล้ว เมื่อเจอคู่จะพาไปสนามเอง
You left the arena queue. ⇒ ออกจากคิวประลองแล้ว
You left the arena, so you are out of the match. ⇒ คุณออกจากสนาม จึงออกจากการประลองนี้
{} is out! ⇒ {1} แพ้แล้ว!
{} knocked you out! ⇒ {1} น็อกคุณ!
{} knocked you out! You are back at the gate. ⇒ {1} น็อกคุณ! กลับมาที่ประตูแล้ว
Arena match: {} vs {}! Tap an opponent to attack. ⇒ ประลอง: {1} พบ {2}! แตะคู่ต่อสู้เพื่อโจมตี
You are out! Your team fights on without you. ⇒ คุณแพ้แล้ว! ทีมของคุณยังสู้ต่อ
You won the arena match! ⇒ คุณชนะการประลอง!
You lost the arena match. Well fought! ⇒ คุณแพ้การประลอง สู้ได้ดีมาก!
The arena match is a draw. ⇒ การประลองเสมอกัน
A Radiant line! {}. ⇒ ได้ออปชันเรเดียนต์! {1}
{} awakens: {}. ⇒ ปลุกพลัง {1}: {2}
Bad-luck reward: a Radiant sigil, as promised. ⇒ รางวัลปลอบใจ: ได้ซิกิลเรเดียนต์ตามสัญญา
The sigils fuse into a RADIANT {}! ⇒ ซิกิลหลอมเป็น {1} แบบเรเดียนต์!
The sigils fuse into a {}! ⇒ ซิกิลหลอมเป็น {1}!
Now: {} ⇒ ตอนนี้: {1}
Keep {} ⇒ เก็บ {1}
Add {} more sigil{?}. Three of the same kind always give that kind back. ⇒ ใส่ซิกิลอีก {1} อัน ชนิดเดียวกันสามอันจะได้ชนิดเดิมกลับมาเสมอ
That player is not here. ⇒ ผู้เล่นคนนั้นไม่ได้อยู่ที่นี่
{} is not here. ⇒ {1} ไม่ได้อยู่ที่นี่
{} is not in your channel. ⇒ {1} ไม่ได้อยู่แชนแนลเดียวกับคุณ
You already share a Kindred Bond with {}. /unbond first. ⇒ คุณมีสายใยผูกพันกับ {1} อยู่แล้ว พิมพ์ /unbond ก่อน
Wait for an answer before asking again. ⇒ รอคำตอบก่อนแล้วค่อยถามใหม่
You ask {} to share a Kindred Bond. ⇒ คุณขอผูกสายใยผูกพันกับ {1}
You and {} now share a Kindred Bond: +10% EXP when you hunt together, and /bondcall brings you to each other. ⇒ คุณกับ {1} มีสายใยผูกพันแล้ว: ล่าด้วยกันได้ EXP +10% และพิมพ์ /bondcall เพื่อไปหากันได้
You ended your Kindred Bond with {}. ⇒ คุณยกเลิกสายใยผูกพันกับ {1} แล้ว
{} would rather not form a bond right now. ⇒ {1} ยังไม่อยากผูกสายใยตอนนี้
{} ended your Kindred Bond. ⇒ {1} ยกเลิกสายใยผูกพันกับคุณ
{} is no longer bonded with you. ⇒ {1} ไม่มีสายใยผูกพันกับคุณแล้ว
{} isn't anywhere you can reach right now. ⇒ ตอนนี้ไปหา {1} ไม่ได้
The bond needs {} more minute{?} to gather strength. ⇒ สายใยต้องรวมพลังอีก {1} นาที
Finish your arena match first. ⇒ จบการประลองก่อน
The Kindred Bond carries you to {}'s side. ⇒ สายใยผูกพันพาคุณไปหา {1}
You share a Kindred Bond with {}. ⇒ คุณมีสายใยผูกพันกับ {1}
Usage: /{} Name ⇒ วิธีใช้: /{1} ชื่อ
Kindred Bond request ⇒ คำขอผูกสายใย
asks to share a Kindred Bond with you ♥ ⇒ ขอผูกสายใยผูกพันกับคุณ ♥
Kindred Bond: +10% EXP together, travel to each other ⇒ สายใยผูกพัน: ล่าด้วยกันได้ EXP +10% และไปหากันได้
♥ Call ⇒ ♥ ไปหา
World boss! {} has appeared in {}! Gather a party: the top damage dealer wins an MVP prize. ⇒ บอสโลก! {1} ปรากฏตัวที่ {2}! ชวนปาร์ตี้ไปสู้: คนทำดาเมจสูงสุดได้รางวัล MVP
World boss · {} ⇒ บอสโลก · {1}
World boss ⇒ บอสโลก
{} is far above your level. Keep away from it, or go with strong friends. ⇒ {1} เลเวลสูงกว่าคุณมาก อย่าเข้าใกล้ หรือไปกับเพื่อนที่แข็งแกร่ง
{} has appeared! ⇒ {1} ปรากฏตัวแล้ว!
{} has been defeated! MVP: {}. ⇒ ปราบ {1} ได้แล้ว! MVP: {2}
{} has been defeated! ⇒ ปราบ {1} ได้แล้ว!
{} defeated! ⇒ ปราบ {1} ได้แล้ว!
{} has left {}. Another world boss will appear later. ⇒ {1} ออกจาก {2} ไปแล้ว บอสโลกตัวใหม่จะมาทีหลัง
You are the MVP of the {} fight! Your prize dropped at its feet: {}. ⇒ คุณคือ MVP ของการสู้กับ {1}! รางวัลตกอยู่ตรงนั้น: {2}
You are the MVP of the {} fight! ⇒ คุณคือ MVP ของการสู้กับ {1}!
{}you are {} by a boss curse (a Remedy Draught cannot cure it). ⇒ {1}คุณติดสถานะ {2} จากคำสาปบอส (Remedy Draught แก้ไม่ได้)
Bounty claimed: {}. {} EXP, {} gold, +{} bounty point{?}. ⇒ รับรางวัลค่าหัว: {1} ได้ {2} EXP, {3} โกลด์ และแต้มค่าหัว +{4}
Weekly chest: {} and {} gold! ⇒ หีบประจำสัปดาห์: {1} และ {2} โกลด์!
Daily gift, day {}: {}! ⇒ ของขวัญรายวัน วันที่ {1}: {2}!
A full week! Next week brings bigger gifts. ⇒ ครบสัปดาห์แล้ว! สัปดาห์หน้าของขวัญใหญ่กว่าเดิม
Following the {} build. The Skills window marks your next skill. ⇒ เดินตามสาย {1} แล้ว หน้าสกิลจะบอกสกิลถัดไป
Quest complete: {}! {} ⇒ เควสสำเร็จ: {1}! {2}
Quest complete: {}! ⇒ เควสสำเร็จ: {1}!
Your cart cannot hold that much weight ({}). ⇒ รถเข็นรับน้ำหนักไม่ไหว ({1})
Your cart is full ({} stacks). ⇒ รถเข็นเต็มแล้ว ({1} ช่อง)
Your cart is empty. ⇒ รถเข็นว่าง
Too heavy to carry {}. ⇒ หนักเกินไป ถือ {1} ไม่ได้
You cannot carry {}: too heavy. ⇒ ถือ {1} ไม่ได้: หนักเกินไป
Put {} item{?} in your cart. ⇒ ใส่ของ {1} ชิ้นในรถเข็น
Took {} item{?} out of your cart. ⇒ หยิบของ {1} ชิ้นออกจากรถเข็น
You rent a pushcart for {} gold. Open it from the Items window or with /cart. ⇒ เช่ารถเข็น {1} โกลด์ เปิดได้จากหน้าไอเท็มหรือพิมพ์ /cart
You don't have a pushcart yet. Brannoc the Smith in Hearthvale builds one from monster materials: open his Cart tab. ⇒ คุณยังไม่มีรถเข็น ช่างตีเหล็ก Brannoc ใน Hearthvale สร้างให้ได้จากวัตถุดิบมอนสเตอร์: เปิดแท็บรถเข็นของเขา
You left the room {}. ⇒ ออกจากห้อง {1} แล้ว
You joined. {} here: {} ⇒ คุณเข้าห้องแล้ว มี {1} คน: {2}
Room {}: {} ⇒ ห้อง {1}: {2}
Chat rooms: {} ⇒ ห้องแชท: {1}
No chat rooms are open. Start one with /join name. ⇒ ยังไม่มีห้องแชทเปิดอยู่ เริ่มห้องใหม่ด้วย /join ชื่อห้อง
Usage: /join name (letters and numbers, 2-20). ⇒ วิธีใช้: /join ชื่อห้อง (ตัวอักษรอังกฤษหรือตัวเลข 2-20 ตัว)
Chat rooms need the game server (you are offline). ⇒ ห้องแชทต้องเชื่อมต่อเซิร์ฟเวอร์ (คุณออฟไลน์อยู่)
Chat rooms need the game server, which is not reachable right now. ⇒ ห้องแชทต้องใช้เซิร์ฟเวอร์เกม ซึ่งตอนนี้ติดต่อไม่ได้
Room: {} ⇒ ห้อง: {1}
Whisper to {} ⇒ กระซิบหา {1}
Whisper: type /w Name message ⇒ กระซิบ: พิมพ์ /w ชื่อ ข้อความ
Say something to your party ⇒ คุยกับปาร์ตี้
Say something to your guild ⇒ คุยกับกิลด์
Guild: you are not in a guild ⇒ กิลด์: คุณยังไม่มีกิลด์
Say something in {} ⇒ คุยในห้อง {1}
Room: you are not in a room ⇒ ห้อง: คุณไม่ได้อยู่ในห้องแชท
A {} Sigil dropped! Pick it up. ⇒ {1} Sigil ดรอปแล้ว! ไปเก็บเลย
The {} has been defeated! It will rise again in {} minutes. ⇒ ปราบ {1} ได้แล้ว! จะเกิดใหม่ในอีก {2} นาที
The {} has risen again in {}! ⇒ {1} เกิดใหม่แล้วที่ {2}!
You are carrying too much to pick up {}. ⇒ ของหนักเกินไป เก็บ {1} ไม่ได้
You are ready for an advanced calling. Talk to Guildmaster Corvin in Hearthvale to begin your trial. ⇒ คุณพร้อมสำหรับอาชีพขั้นสูงแล้ว คุยกับ Guildmaster Corvin ใน Hearthvale เพื่อเริ่มบททดสอบ
You were defeated by {}. ⇒ คุณพ่ายแพ้ให้ {1}
{} sells for {} gold at the General Store. ⇒ {1} ขายได้ {2} โกลด์ที่ร้านค้าทั่วไป
Drift Leaves only work outside town. ⇒ Drift Leaf ใช้ได้เฉพาะนอกเมือง
Silenced ⇒ ถูกใบ้
Silenced! ⇒ ถูกใบ้!
Cannot act ⇒ ขยับไม่ได้
Cannot act! ⇒ ขยับไม่ได้!
Select a target for {} first. ⇒ เลือกเป้าหมายให้ {1} ก่อน
You are carrying over 90% of your weight limit and cannot fight. Sell or drop something. ⇒ ของหนักเกิน 90% ของที่แบกได้ จึงสู้ไม่ได้ ขายหรือทิ้งของบ้าง
Too heavy to attack: you carry {}% of your weight limit. Sell, store or drop items to fight again. ⇒ หนักเกินไป โจมตีไม่ได้: คุณแบกอยู่ {1}% ขาย ฝากคลัง หรือทิ้งของก่อน
The ground smoulders. The Ashen Warlord stirs somewhere in this crypt. ⇒ พื้นดินคุกรุ่น The Ashen Warlord ตื่นอยู่ที่ไหนสักแห่งในสุสานนี้
{} and its pack roam this region. ⇒ {1} กับฝูงของมันเดินอยู่ในแถบนี้
Something stirs on this floor. {} is here. ⇒ มีบางอย่างเคลื่อนไหวในชั้นนี้ {1} อยู่ที่นี่
{} has worn off. ⇒ {1} หมดฤทธิ์แล้ว
Calls its pack! ⇒ เรียกฝูง!
{} calls its pack to its side! ⇒ {1} เรียกฝูงมาช่วย!
Your turn: the party's drop from the {} is yours. ⇒ ถึงตาคุณ: ของจาก {1} เป็นของคุณ
{} gets this drop (the party takes turns). ⇒ {1} ได้ของชิ้นนี้ (ปาร์ตี้ผลัดกันเก็บ)
{} reached base level {}! ⇒ {1} ถึงเลเวลฐาน {2} แล้ว!
Cursed! ⇒ ติดคำสาป!
Execute! ⇒ ปิดฉาก!
Immune ⇒ ต้านทานได้
Resist ⇒ ต้านทาน
Trap! ⇒ กับดัก!
Forging needs Brannoc's anvil. Visit the Smithy in Hearthvale. ⇒ ต้องใช้ทั่งของ Brannoc ไปที่โรงตีเหล็กใน Hearthvale
You don't have everything for {} yet. ⇒ ของสำหรับทำ {1} ยังไม่ครบ
Your bag is too heavy to carry that. Store or sell something first. ⇒ กระเป๋าหนักเกินไป ฝากหรือขายของก่อน
Forged {}. ⇒ ตีเหล็กได้ {1}
Brewed {}. ⇒ ปรุงได้ {1}
You can forge something here now ⇒ ตอนนี้มีของที่ตีได้แล้ว
You are {}: {}. ⇒ คุณติดสถานะ {1}: {2}
You pick up {}. ⇒ เก็บ {1} แล้ว
Swap for {} ⇒ สลับกับ {1}
Remove {} ⇒ ถอด {1}
You are already in a duel. ⇒ คุณกำลังดวลอยู่แล้ว
{} is in another region. Duels happen face to face. ⇒ {1} อยู่คนละพื้นที่ ต้องอยู่ใกล้กันถึงจะดวลได้
Wait a moment before challenging again. ⇒ รอสักครู่ก่อนท้าดวลใหม่
You challenge {} to a duel. ⇒ คุณท้าดวล {1}
Duel with {}! Tap them to attack. First to fall to 1 HP loses. Nobody dies. ⇒ ดวลกับ {1}! แตะเพื่อโจมตี ใครเหลือ 1 HP ก่อนแพ้ ไม่มีใครตาย
{} declined the duel. ⇒ {1} ปฏิเสธการดวล
{} is busy right now. ⇒ {1} ไม่ว่างตอนนี้
{} won the duel. You are at 1 HP. Well fought! ⇒ {1} ชนะการดวล คุณเหลือ 1 HP สู้ได้ดีมาก!
You won the duel against {}! ⇒ คุณชนะการดวลกับ {1}!
{} left the duel. ⇒ {1} ออกจากการดวล
The duel with {} is over: they left. ⇒ การดวลกับ {1} จบแล้ว: อีกฝ่ายออกไป
You fell to a monster, so the duel is lost. ⇒ คุณแพ้มอนสเตอร์ จึงแพ้การดวลด้วย
You walked away from the duel with {}. ⇒ คุณเดินออกจากการดวลกับ {1}
Time is up: the duel with {} is a draw. ⇒ หมดเวลา: การดวลกับ {1} เสมอกัน
Duel challenge ⇒ คำท้าดวล
challenges you to a duel! ⇒ ท้าดวลกับคุณ!
Duel: first to fall to 1 HP loses ⇒ ดวล: ใครเหลือ 1 HP ก่อนแพ้
Arena: fall to 1 HP and you are out ⇒ ประลอง: เหลือ 1 HP แล้วแพ้
Guild war: knock them back to the gate ⇒ กิลด์วอร์: น็อกให้กลับไปที่ประตู
Lv {} · player ⇒ Lv {1} · ผู้เล่น
Your emote bar is full ({}). Remove one first. ⇒ แถบอีโมตเต็มแล้ว ({1}) เอาออกก่อนหนึ่งอัน
On your emote bar (tap to remove) ⇒ อยู่ในแถบอีโมตแล้ว (แตะเพื่อเอาออก)
Add to your emote bar ⇒ เพิ่มในแถบอีโมต
All emotes ⇒ อีโมตทั้งหมด
More… ⇒ เพิ่มเติม…
★ {} has begun: +{}% EXP for everyone! ⇒ ★ {1} เริ่มแล้ว: ทุกคนได้ EXP +{2}%!
{} has ended. ⇒ {1} จบแล้ว
EXP Weekend ⇒ สุดสัปดาห์ EXP
Golden Hour ⇒ ชั่วโมงทอง
Celebration Week ⇒ สัปดาห์ฉลอง
The event ⇒ กิจกรรม
{}: {} min, {} defeated, {} EXP, {} job EXP. Items: {}. ⇒ {1}: {2} นาที ปราบ {3} ตัว ได้ {4} EXP, {5} EXP อาชีพ ของที่ได้: {6}
{}: {} min, {} defeated, {} EXP, {} job EXP. ⇒ {1}: {2} นาที ปราบ {3} ตัว ได้ {4} EXP, {5} EXP อาชีพ
Pim hands you a {}. Happy {}! ⇒ Pim ยื่น {1} ให้คุณ สุขสันต์ {2}!
You can only follow party members. ⇒ เดินตามได้เฉพาะคนในปาร์ตี้
Following {}. Skills go at what {} is fighting. Tap the ground, move, or attack to stop. ⇒ กำลังเดินตาม {1} สกิลจะยิงใส่ตัวที่ {2} สู้อยู่ แตะพื้น เดิน หรือโจมตีเพื่อหยุด
Usage: /follow Name (a party member). /follow on its own stops. ⇒ วิธีใช้: /follow ชื่อ (คนในปาร์ตี้) พิมพ์ /follow เฉยๆ เพื่อหยุด
{} is no longer in your party, so you stopped following. ⇒ {1} ไม่ได้อยู่ในปาร์ตี้แล้ว จึงหยุดเดินตาม
You stopped following {} to fight. ⇒ หยุดเดินตาม {1} เพื่อสู้
{} went to {}, which you can't walk to from here. ⇒ {1} ไปที่ {2} ซึ่งเดินจากตรงนี้ไปไม่ถึง
You stopped following {}. ⇒ หยุดเดินตาม {1} แล้ว
Stop following {} ⇒ หยุดเดินตาม {1}
Follow {} ⇒ เดินตาม {1}
{} You gathered {}. ⇒ {1} คุณเก็บได้ {2}
You take a good rest at the Waystation for {} gold. Well rested: +{}% EXP for {} minutes. ⇒ พักเต็มที่ที่สถานีเดินทาง จ่าย {1} โกลด์ พักผ่อนเต็มที่: EXP +{2}% นาน {3} นาที
Well rested {}m ⇒ พักผ่อนเต็มที่ {1} นาที
{}: tap the ground ⇒ {1}: แตะพื้น
{}: click the ground ⇒ {1}: คลิกพื้น
You founded {}! Tap a player, then More, To guild, to invite them. ⇒ ตั้งกิลด์ {1} แล้ว! แตะผู้เล่น แล้วเลือก เพิ่มเติม > ชวนเข้ากิลด์
Tap a player, then More, To guild, to invite them. ⇒ แตะผู้เล่น แล้วเลือก เพิ่มเติม > ชวนเข้ากิลด์
Only guild leaders and officers can invite. ⇒ ชวนได้เฉพาะหัวหน้าและผู้ช่วยกิลด์
Guild invitation ⇒ คำเชิญเข้ากิลด์
invites you to join ⇒ ชวนคุณเข้ากิลด์
Guilds need the game server, which is not reachable right now. ⇒ กิลด์ต้องใช้เซิร์ฟเวอร์เกม ซึ่งตอนนี้ติดต่อไม่ได้
{}/30 members · {} online · you are {} ⇒ สมาชิก {1}/30 · ออนไลน์ {2} · คุณเป็น {3}
No guild notice yet. ⇒ ยังไม่มีประกาศกิลด์
Write a notice for the guild ⇒ เขียนประกาศให้กิลด์
Post notice ⇒ ลงประกาศ
Make officer ⇒ ตั้งเป็นผู้ช่วย
Demote ⇒ ลดตำแหน่ง
Hand the guild to {} ⇒ ยกกิลด์ให้ {1}
Make leader ⇒ ตั้งเป็นหัวหน้า
Remove {} from the guild ⇒ เอา {1} ออกจากกิลด์
Change emblem ⇒ เปลี่ยนตรากิลด์
Save emblem ⇒ บันทึกตรากิลด์
Leave guild ⇒ ออกจากกิลด์
Disband guild ⇒ ยุบกิลด์
Really disband? Tap again ⇒ ยุบกิลด์จริงไหม? แตะอีกครั้ง
The guild passes to an officer, or the longest member ⇒ กิลด์จะตกเป็นของผู้ช่วย หรือสมาชิกที่อยู่นานที่สุด
⚔ The guild war for Emberkeep has begun! {} minutes to hold the Ember Crystal. Ask the Keep Herald in Hearthvale to go there. ⇒ ⚔ กิลด์วอร์ชิง Emberkeep เริ่มแล้ว! มีเวลา {1} นาทียึด Ember Crystal ไปได้ที่ Keep Herald ใน Hearthvale
⚔ {} has taken the Ember Crystal! ⇒ ⚔ {1} ยึด Ember Crystal ได้แล้ว!
⚔ The guild war is over. {} holds Emberkeep with {} points! Its members get +10% EXP until the next war. ⇒ ⚔ กิลด์วอร์จบแล้ว {1} ครอง Emberkeep ด้วย {2} แต้ม! สมาชิกได้ EXP +10% จนถึงกิลด์วอร์รอบหน้า
⚔ The guild war is over. {} holds Emberkeep! Its members get +10% EXP until the next war. ⇒ ⚔ กิลด์วอร์จบแล้ว {1} ครอง Emberkeep! สมาชิกได้ EXP +10% จนถึงกิลด์วอร์รอบหน้า
⚔ The guild war is over. Nobody claimed Emberkeep. ⇒ ⚔ กิลด์วอร์จบแล้ว ไม่มีใครยึด Emberkeep ได้
⚔ Guild war · {} ⇒ ⚔ กิลด์วอร์ · {1}
Guild war! ⇒ กิลด์วอร์!
Emberkeep is open ⇒ Emberkeep เปิดแล้ว
Nobody holds the crystal ⇒ ยังไม่มีใครยึดคริสตัล
Emberkeep guild war: owner, next war, scores ⇒ กิลด์วอร์ Emberkeep: เจ้าของ รอบต่อไป และคะแนน
holds the crystal ⇒ ยึดคริสตัลอยู่
Contested! ⇒ กำลังแย่งกัน!
{} capturing ⇒ {1} กำลังยึด
End the war now ⇒ จบกิลด์วอร์ตอนนี้
Start a 15-minute war now ⇒ เริ่มกิลด์วอร์ 15 นาทีตอนนี้
Shortcuts · page {} ⇒ แถบลัด · หน้า {1}
Shortcut page {} of 3: tap for page {} ⇒ แถบลัดหน้า {1} จาก 3: แตะเพื่อไปหน้า {2}
Learn {} in the Skills window. ⇒ เรียน {1} ได้ในหน้าสกิล
Learn {} in the Skills window (K). ⇒ เรียน {1} ได้ในหน้าสกิล (K)
Hotbar rows: {}. ⇒ จำนวนแถวแถบลัด: {1}
Hotbar row ⇒ แถวของแถบลัด
Hotbar slots ⇒ ช่องแถบลัด
Row {} ⇒ แถว {1}
Slot {}: Empty ⇒ ช่อง {1}: ว่าง
Slot {}: {} ⇒ ช่อง {1}: {2}
Empty slot {}: tap to choose ⇒ ช่อง {1} ว่าง: แตะเพื่อเลือก
Row {}, empty slot {}: tap to choose ⇒ แถว {1} ช่อง {2} ว่าง: แตะเพื่อเลือก
{} (row {}, slot {}) ⇒ {1} (แถว {2} ช่อง {3})
Put on key {} ⇒ ใส่ในปุ่ม {1}
Put on hotbar key ⇒ ใส่ในแถบลัด
{} has only level 1 so far. ⇒ {1} มีแค่เลเวล 1 ตอนนี้
{} has only level 1 ⇒ {1} มีแค่เลเวล 1
Cast level ⇒ เลเวลที่ร่าย
Cast one level lower ⇒ ร่ายต่ำลงหนึ่งเลเวล
Cast one level higher ⇒ ร่ายสูงขึ้นหนึ่งเลเวล
{} now casts at level {} of {} ({} SP). ⇒ {1} จะร่ายที่เลเวล {2} จาก {3} ({4} SP)
{} level {} of {} ⇒ {1} เลเวล {2} จาก {3}
{} skills ⇒ สกิล {1}
Needs {} ⇒ ต้องมี {1}
Captain Marlo: "The open sea is no place for a beginner. Come back when you are level {}." ⇒ Captain Marlo: "ทะเลเปิดไม่ใช่ที่ของมือใหม่ กลับมาใหม่ตอนเลเวล {1} นะ"
You sail down the river and out to sea. {} ⇒ คุณล่องเรือตามแม่น้ำออกสู่ทะเล ผ่านไปหนึ่งวันหนึ่งคืน Tidewater Isle ก็โผล่พ้นคลื่น ทุกอย่างที่นี่เป็นธาตุน้ำ ใช้ธาตุลมได้ผลที่สุด
The boat brings you back up the river to Willowmere Farms. ⇒ เรือพาคุณกลับตามแม่น้ำมาที่ Willowmere Farms
Ascension: all {} {} defeated. Bring {} {} to Seer Valen in Aurelmark. ⇒ เลื่อนขั้น: ปราบ {2} ครบ {1} ตัวแล้ว นำ {4} {3} ชิ้นไปให้ Seer Valen ที่ Aurelmark
Ascension: {}/{} {}. ⇒ เลื่อนขั้น: {3} {1}/{2}
You are now a {}! You keep every skill. New ones are waiting in the skill tree (K): {}. ⇒ คุณเป็น {1} แล้ว! สกิลเดิมอยู่ครบ และมีสกิลใหม่รออยู่ในหน้าสกิล (K): {2}
You are now a {}! Your {} is equipped. Earn job levels to learn new skills. ⇒ คุณเป็น {1} แล้ว! ใส่ {2} ให้แล้ว เก็บเลเวลอาชีพเพื่อเรียนสกิลใหม่
{} has ascended ⇒ {1} เลื่อนขั้นแล้ว
{} became a {}! ⇒ {1} ได้เป็น {2} แล้ว!
{} won an arena match against {}! ⇒ {1} ชนะการประลองกับ {2}!
{} found a {} Sigil! ⇒ {1} เจอ {2} Sigil!
{} helped defeat the {}! ⇒ {1} ช่วยปราบ {2}!
{} refined a +{} {}! ⇒ {1} ตีบวก {3} ถึง +{2}!
{} won a duel against {}! ⇒ {1} ชนะการดวลกับ {2}!
{} finished the story “The Ember Below” and saved Hearthvale! ⇒ {1} จบเนื้อเรื่อง “The Ember Below” และช่วย Hearthvale ไว้ได้!
{} finished a {} hunting contract. ⇒ {1} ทำสัญญาล่า {2} สำเร็จ
{} found a {} {}! ⇒ {1} เจอ {3} ({2})!
The market needs a connection to the game server. ⇒ ตลาดต้องเชื่อมต่อเซิร์ฟเวอร์เกม
The market could not do that. ⇒ ตลาดทำรายการนี้ไม่ได้
Buying on the market needs an account. Log in from the title screen. ⇒ ซื้อของในตลาดต้องใช้บัญชี เข้าสู่ระบบจากหน้าแรก
You have {} items listed, the most at a time. Take one back or wait for a sale. ⇒ คุณลงขายครบ {1} ชิ้นแล้ว ถอนออกหรือรอขายก่อน
Others sell it for ⇒ คนอื่นขายที่
The {} drops what it stole. ⇒ {1} ทำของที่ขโมยไปตก
You don't have a mount yet. Tobin at the Waystation in Hearthvale keeps a stable. ⇒ คุณยังไม่มีสัตว์พาหนะ Tobin ที่สถานีเดินทางใน Hearthvale มีคอกม้า
Mounts don't fit in here. Walk on your own feet for now. ⇒ ที่นี่ขี่สัตว์พาหนะไม่ได้ เดินไปก่อนนะ
You climb onto your {}. ⇒ คุณขึ้นขี่ {1}
Tobin hands you the reins: the {} is yours! Press R to ride. ⇒ Tobin ยื่นบังเหียนให้: {1} เป็นของคุณแล้ว! กด R เพื่อขี่
You cannot mute yourself. ⇒ ปิดเสียงตัวเองไม่ได้
{} is already muted. ⇒ {1} ถูกปิดเสียงอยู่แล้ว
Your mute list is full ({}). ⇒ รายชื่อปิดเสียงเต็มแล้ว ({1})
Muted {}. You won't see their chat, emotes or requests. /unmute {} to undo. ⇒ ปิดเสียง {1} แล้ว จะไม่เห็นแชท อีโมต หรือคำขอของเขา พิมพ์ /unmute {2} เพื่อยกเลิก
{} is not muted. ⇒ {1} ไม่ได้ถูกปิดเสียง
Unmuted {}. ⇒ เปิดเสียง {1} แล้ว
Muted: {} ⇒ ปิดเสียงอยู่: {1}
You have not muted anyone. ⇒ คุณยังไม่ได้ปิดเสียงใคร
{} left. ⇒ {1} ออกไปแล้ว
{} ({} Lv {}) is online. ⇒ {1} ({2} Lv {3}) เข้าเกมแล้ว
Unknown command /{}. Type /help to see them all. ⇒ ไม่มีคำสั่ง /{1} พิมพ์ /help เพื่อดูทั้งหมด
Nobody else can hear you here. Open the shared Sigilheart page to chat with other players. ⇒ ที่นี่ไม่มีใครได้ยินคุณ เปิดหน้าเกม Sigilheart ออนไลน์เพื่อคุยกับผู้เล่นอื่น
Commands: {} ⇒ คำสั่ง: {1}
You are in {} at ({}, {}), channel {}, room "{}". ⇒ คุณอยู่ที่ {1} ({2}, {3}) แชนแนล {4} ห้อง "{5}"
You are in {} at ({}, {}), channel {}. ⇒ คุณอยู่ที่ {1} ({2}, {3}) แชนแนล {4}
You are in {} at ({}, {}). ⇒ คุณอยู่ที่ {1} ({2}, {3})
{} online: you, {} ⇒ ออนไลน์ {1} คน: คุณ, {2}
Nobody else is online right now. ⇒ ตอนนี้ไม่มีคนอื่นออนไลน์
Nobody else yet. Send your friend the link! ⇒ ยังไม่มีใคร ส่งลิงก์ให้เพื่อนเลย!
(guest) ⇒ (ผู้เยี่ยมชม)
Emotes: {} ⇒ อีโมต: {1}
No EXP earned in the last 10 minutes. ⇒ ไม่ได้ EXP เลยใน 10 นาทีที่ผ่านมา
EXP per hour (last {} min): {} · next level in {} EXP. ⇒ EXP ต่อชั่วโมง ({1} นาทีล่าสุด): {2} · อีก {3} EXP ถึงเลเวลถัดไป
EXP per hour (last {} min): {} · base level is at the cap (99). ⇒ EXP ต่อชั่วโมง ({1} นาทีล่าสุด): {2} · เลเวลฐานเต็มแล้ว (99)
Usage: /w Name message ⇒ วิธีใช้: /w ชื่อ ข้อความ
Nobody has whispered to you yet. ⇒ ยังไม่มีใครกระซิบหาคุณ
Usage: /r message (replies to {}) ⇒ วิธีใช้: /r ข้อความ (ตอบ {1})
You are not in a party. Invite someone with /invite Name. ⇒ คุณไม่ได้อยู่ในปาร์ตี้ ชวนคนด้วย /invite ชื่อ
Usage: /kick Name (party leader only) ⇒ วิธีใช้: /kick ชื่อ (เฉพาะหัวหน้าปาร์ตี้)
Your friends list is empty. Add someone with /friend Name. ⇒ ยังไม่มีเพื่อน เพิ่มด้วย /friend ชื่อ
Usage: /trade Name (stand next to them) ⇒ วิธีใช้: /trade ชื่อ (ยืนใกล้กัน)
Spent {} stat points on a sound build. You can still change course: + buys more of any stat. ⇒ ใช้แต้มสถานะ {1} แต้มตามสายที่ดีแล้ว ยังเปลี่ยนแนวได้: กด + เพื่อเพิ่มค่าที่ต้องการ
Nothing more to learn for now: new skills come with your job. ⇒ ตอนนี้ไม่มีอะไรให้เรียนแล้ว สกิลใหม่จะมาพร้อมอาชีพ
Learned {} skill level{?} for your build. ⇒ เรียนสกิลตามสายของคุณ {1} เลเวล
Finish your quest first: follow the gold arrow to {} ⇒ ทำเควสให้เสร็จก่อน: ตามลูกศรสีทองไปที่ {1}
Night falls on {}: the {} stirs. ⇒ กลางคืนมาถึง {1}: {2} ตื่นแล้ว
Brannoc: "That is all the {} I can spare today. Try the monsters that carry it, or smelt your own iron." ⇒ Brannoc: "วันนี้แบ่ง {1} ให้ได้เท่านี้ ลองล่ามอนสเตอร์ที่ดรอป หรือหลอมเหล็กเอง"
Brannoc melts {} {} down into {} {}. ⇒ Brannoc หลอม {2} {1} ชิ้นเป็น {4} {3} ชิ้น
Royal decree fulfilled: {}. Report to Herald Cassian at the palace. ⇒ ทำราชโองการสำเร็จ: {1} ไปรายงาน Herald Cassian ที่วัง
Decree done! ⇒ ราชโองการสำเร็จ!
DECREE FULFILLED ⇒ ราชโองการสำเร็จ
The Crown thanks you: {} EXP, {} gold and a Royal Seal. ⇒ ราชวังขอบคุณคุณ: ได้ {1} EXP, {2} โกลด์ และ Royal Seal
Every decree of the week is done! The Crown grants you two more Royal Seals. ⇒ ราชโองการของสัปดาห์นี้ครบแล้ว! ได้ Royal Seal เพิ่มอีกสองอัน
The treasurer hands you a {}! ⇒ เหรัญญิกยื่น {1} ให้คุณ!
From the treasury: {} ×{}. ⇒ จากคลังหลวง: {1} ×{2}
All three done: claim {} more ⇒ ครบสามอย่างแล้ว: รับเพิ่ม {1}
Saved: {} point{?} spent. ⇒ บันทึกแล้ว: ใช้ไป {1} แต้ม
You already have a companion, {}. Release it in its window (/pet) to tame another. ⇒ คุณมีสัตว์เลี้ยงอยู่แล้ว คือ {1} ปล่อยมันในหน้าสัตว์เลี้ยง (/pet) ก่อนจับตัวใหม่
Target a monster first, then use the Taming Charm. ⇒ เลือกมอนสเตอร์ก่อน แล้วค่อยใช้ Taming Charm
A {} can't be tamed. ⇒ จับ {1} เป็นสัตว์เลี้ยงไม่ได้
Get closer to the {} first. ⇒ เข้าไปใกล้ {1} ก่อน
The {} takes a liking to you and becomes your companion! Tap it to name it. ⇒ {1} ชอบคุณและมาเป็นสัตว์เลี้ยงแล้ว! แตะเพื่อตั้งชื่อ
The {} isn't ready to trust you yet ({}% chance). Wear it down more and try again. ⇒ {1} ยังไม่ไว้ใจคุณ (โอกาส {2}%) ตีให้เลือดน้อยลงแล้วลองใหม่
{} is already full. ⇒ {1} อิ่มแล้ว
{} munches happily (happiness {}). ⇒ {1} กินอย่างมีความสุข (ความสุข {2})
{} looks hungry. Feed it a Pet Snack. ⇒ {1} ดูหิว ให้ Pet Snack หน่อย
{} was too hungry and went back to rest. Feed it, then call it from its window (/pet). ⇒ {1} หิวเกินไปเลยกลับไปพัก ให้อาหารแล้วเรียกจากหน้าสัตว์เลี้ยง (/pet)
{} isn't happy enough to help any more. ⇒ {1} ไม่ค่อยมีความสุข เลยไม่ช่วยแล้ว
Your companion is now called {}. ⇒ สัตว์เลี้ยงของคุณชื่อ {1} แล้ว
Your companion has no name now. ⇒ สัตว์เลี้ยงของคุณไม่มีชื่อแล้ว
{} is too hungry to come out. Feed it first. ⇒ {1} หิวเกินไป ออกมาไม่ได้ ให้อาหารก่อน
You said goodbye to {}. It wanders off happily. ⇒ คุณบอกลา {1} มันเดินจากไปอย่างมีความสุข
Companion name ⇒ ชื่อสัตว์เลี้ยง
Your companion ⇒ สัตว์เลี้ยงของคุณ
Happiness ⇒ ความสุข
Happiness · {} ⇒ ความสุข · {1}
{} froze you for {} s. ⇒ {1} แช่แข็งคุณ {2} วินาที
{} stunned you for {} s. ⇒ {1} ทำให้คุณมึน {2} วินาที
You can rally again in {}s. ⇒ เรียกรวมพลได้อีกครั้งใน {1} วินาที
rallies the guild! ⇒ เรียกรวมพลกิลด์!
Your leader ⇒ หัวหน้าของคุณ
Bought {} for {} gold. ⇒ ซื้อ {1} ราคา {2} โกลด์
Bought {}. ⇒ ซื้อ {1} แล้ว
Stored {} item{?}. ⇒ ฝากของ {1} ชิ้นแล้ว
Took {} item{?} from storage. ⇒ ถอนของ {1} ชิ้นจากคลังแล้ว
You are reborn! Base level 1 with {} stat points, {} ⇒ คุณเกิดใหม่แล้ว! เริ่มที่เลเวล 1 พร้อมแต้มสถานะ {1} แต้ม HP และ SP +25% และได้แต้มสถานะเพิ่มทุกเลเวล Guildmaster Corvin จะรีเซ็ตสถานะและสกิลให้ฟรีหนึ่งครั้ง
{} begins again, stronger ⇒ {1} เริ่มใหม่ แข็งแกร่งกว่าเดิม
The rite costs {} gold. ⇒ พิธีนี้ใช้ {1} โกลด์
Reborn ⇒ เกิดใหม่
Success! It is now {}. ⇒ สำเร็จ! ตอนนี้เป็น {1}
New report about {} ({}). Open Admin to review it. ⇒ มีรายงานใหม่เกี่ยวกับ {1} ({2}) เปิดหน้าแอดมินเพื่อตรวจ
An admin muted you for {} minute{?}. Others can't see your chat until then. ⇒ แอดมินปิดแชทคุณ {1} นาที ระหว่างนี้คนอื่นจะไม่เห็นข้อความของคุณ
Reports need the game server, which is not reachable right now. ⇒ การรายงานต้องใช้เซิร์ฟเวอร์เกม ซึ่งตอนนี้ติดต่อไม่ได้
You are muted for {} more minute{?}. ⇒ คุณถูกปิดแชทอีก {1} นาที
Making a backup… ⇒ กำลังสำรองข้อมูล…
The backup failed: the server could not be reached. ⇒ สำรองข้อมูลไม่สำเร็จ: ติดต่อเซิร์ฟเวอร์ไม่ได้
The backup failed: {} ⇒ สำรองข้อมูลไม่สำเร็จ: {1}
Backup saved ({} KB). ⇒ บันทึกไฟล์สำรองแล้ว ({1} KB)
Report {} ⇒ รายงาน {1}
Note for the admins ⇒ ข้อความถึงแอดมิน
Reload ⇒ โหลดใหม่
You were asked to leave "{}". ⇒ คุณถูกขอให้ออกจากห้อง "{1}"
"{}" is full ({}/{}). ⇒ ห้อง "{1}" เต็มแล้ว ({2}/{3})
Give your chat room a title (2 letters or more). ⇒ ตั้งชื่อห้องแชทก่อน (อย่างน้อย 2 ตัว)
Room updated: "{}". ⇒ อัปเดตห้องแล้ว: "{1}"
You closed your chat room. ⇒ ปิดห้องแชทแล้ว
{} closed the chat room. ⇒ {1} ปิดห้องแชทแล้ว
{} asked you to leave the chat room. ⇒ {1} ขอให้คุณออกจากห้องแชท
That chat room just filled up. ⇒ ห้องแชทนั้นเพิ่งเต็ม
That password is not right. ⇒ รหัสผ่านไม่ถูกต้อง
You asked {} to leave. ⇒ คุณขอให้ {1} ออกแล้ว
Ask to leave ⇒ ขอให้ออก
Ask {} to leave ⇒ ขอให้ {1} ออก
Open a chat room (Alt+C) ⇒ เปิดห้องแชท (Alt+C)
The signature weapons have been retired from Sigilheart. The sigils that were in yours are back in your bag. ⇒ อาวุธประจำตัวถูกถอดออกจากเกมแล้ว ซิกิลที่ใส่ไว้กลับมาอยู่ในกระเป๋าแล้ว
The signature weapons have been retired from Sigilheart. ⇒ อาวุธประจำตัวถูกถอดออกจากเกมแล้ว
The screenshot could not be made. ⇒ ถ่ายภาพหน้าจอไม่ได้
Screenshot saved as {}. ⇒ บันทึกภาพหน้าจอเป็น {1}
Take a screenshot (P) ⇒ ถ่ายภาพหน้าจอ (P)
That is {}'s loot ⇒ ของชิ้นนี้เป็นของ {1}
No fallen party member nearby ⇒ ไม่มีเพื่อนในปาร์ตี้ที่ล้มอยู่ใกล้ๆ
Revive: {} is up again. ⇒ ชุบชีวิต: {1} ลุกขึ้นแล้ว
Revive: {} are up again. ⇒ ชุบชีวิต: {1} ลุกขึ้นแล้ว
Revived! ⇒ ฟื้นแล้ว!
{} revived you. ⇒ {1} ชุบชีวิตคุณ
It is {} ({}) in Sigilheart. Weather here: {}. A full day lasts 24 minutes. ⇒ ตอนนี้ {1} น. ({2}) ในเกม อากาศตรงนี้: {3} หนึ่งวันในเกมนาน 24 นาที
It is {} ({}) in Sigilheart. No sky down here. A full day lasts 24 minutes. ⇒ ตอนนี้ {1} น. ({2}) ในเกม ข้างล่างนี้มองไม่เห็นฟ้า หนึ่งวันในเกมนาน 24 นาที
A fine find: this {} has {} sigil slot{?} (usually {}). ⇒ ของดี: {1} ชิ้นนี้มีช่องซิกิล {2} ช่อง (ปกติ {4})
You are in a party with {}. ⇒ คุณอยู่ปาร์ตี้กับ {1} แล้ว
Friends online: {} · offline: {} ⇒ เพื่อนออนไลน์: {1} · ออฟไลน์: {2}
Friends online: {} ⇒ เพื่อนออนไลน์: {1}
Parties, whispers and friends need the game server, which is not reachable right now. ⇒ ปาร์ตี้ กระซิบ และเพื่อนต้องใช้เซิร์ฟเวอร์เกม ซึ่งตอนนี้ติดต่อไม่ได้
{} is already your friend. ⇒ {1} เป็นเพื่อนคุณอยู่แล้ว
Your friends list is full (50). ⇒ รายชื่อเพื่อนเต็มแล้ว (50)
Added {} to your friends. ⇒ เพิ่ม {1} เป็นเพื่อนแล้ว
{} is not on your friends list. ⇒ {1} ไม่อยู่ในรายชื่อเพื่อน
Removed {} from your friends. ⇒ ลบ {1} ออกจากเพื่อนแล้ว
Your friend {} is online. ⇒ {1} เพื่อนของคุณออนไลน์แล้ว
Friends: who is online ⇒ เพื่อน: ใครออนไลน์อยู่
Show party members ⇒ แสดงสมาชิกปาร์ตี้
Party ({}) ⇒ ปาร์ตี้ ({1})
Loot: each own ⇒ ของดรอป: ของใครของมัน
Loot: take turns ⇒ ของดรอป: ผลัดกันเก็บ
Everyone rolls their own drops again ⇒ ทุกคนสุ่มของดรอปของตัวเอง
One drop roll per kill, given to each member in turn ⇒ สุ่มของครั้งเดียวต่อตัว แล้วผลัดกันได้
Share EXP ⇒ แบ่ง EXP
Make {} the party leader ⇒ ให้ {1} เป็นหัวหน้าปาร์ตี้
Remove {} from the party ⇒ เอา {1} ออกจากปาร์ตี้
EXP is shared · only the leader can change it ⇒ แบ่ง EXP กัน · เปลี่ยนได้เฉพาะหัวหน้า
Each keeps their own EXP · only the leader can change it ⇒ EXP ของใครของมัน · เปลี่ยนได้เฉพาะหัวหน้า
Loot by turns · only the leader can change it ⇒ ผลัดกันเก็บของ · เปลี่ยนได้เฉพาะหัวหน้า
Each rolls their own loot · only the leader can change it ⇒ ของใครของมัน · เปลี่ยนได้เฉพาะหัวหน้า
Socketed {} into {} (in your bag). {} ⇒ ใส่ {1} ใน {2} แล้ว (ในกระเป๋า) {3}
Socketed {} into {}. {} ⇒ ใส่ {1} ใน {2} แล้ว {3}
Socketed {} into {}. ⇒ ใส่ {1} ใน {2} แล้ว
Rowan works your {} hard: riding speed +{}%. ⇒ Rowan ฝึก {1} อย่างหนัก: ความเร็วขี่ +{2}%
{} trusts you more than ever: bond {} ({}). ⇒ {1} ไว้ใจคุณมากขึ้น: ความผูกพัน {2} ({3})
Lune works her magic. You look wonderful! (−{} gold) ⇒ Lune จัดทรงให้แล้ว สวยมาก! (−{1} โกลด์)
{} also reached {}. ⇒ {1} ส่งผลถึง {2} ด้วย
{} cast {} on you. ⇒ {1} ใช้ {2} ให้คุณ
The trade was cancelled. ⇒ ยกเลิกการแลกเปลี่ยนแล้ว
Your shop is open. Other players can click your sign to buy. Stand up (X or Sit) to close it. ⇒ เปิดร้านแล้ว ผู้เล่นอื่นกดที่ป้ายเพื่อซื้อได้ ลุกขึ้น (X หรือปุ่มนั่ง) เพื่อปิดร้าน
Sold {}× {} to {} for {} gold. ⇒ ขาย {2} {1} ชิ้นให้ {3} ได้ {4} โกลด์
You cannot carry what {} is offering. Free up weight first. ⇒ คุณถือของที่ {1} ให้ไม่ไหว ลดน้ำหนักก่อน
Your shop is closed. Unsold items are back in your bag. ⇒ ปิดร้านแล้ว ของที่ขายไม่หมดกลับมาในกระเป๋า
Finish your trade first. ⇒ จบการแลกเปลี่ยนก่อน
Set a price of at least 1 gold. ⇒ ตั้งราคาอย่างน้อย 1 โกลด์
{}'s shop ⇒ ร้านของ {1}
Take {} back ⇒ เอา {1} คืน
If everything sells: ⇒ ถ้าขายหมด:
(you have {}) ⇒ (คุณมี {1})
Lower price ⇒ ลดราคา
Higher price ⇒ เพิ่มราคา
(shop price {}) ⇒ (ราคาร้าน {1})
Shop price ⇒ ราคาร้าน
Shop is full (12) ⇒ ร้านเต็มแล้ว (12)
Put on sale ⇒ วางขาย
Open shop · {} item{?} ⇒ เปิดร้าน · {1} ชิ้น
The Waystone Shard crumbles and carries you to {}. ⇒ Waystone Shard แตกสลายและพาคุณไป {1}
The Kinship Charm pulls you to {}. ⇒ Kinship Charm พาคุณไปหา {1}
The Kinship Charm needs a party. Invite a friend first (/invite Name). ⇒ Kinship Charm ต้องมีปาร์ตี้ ชวนเพื่อนก่อน (/invite ชื่อ)
No party members are online to travel to. ⇒ ไม่มีคนในปาร์ตี้ออนไลน์ให้ไปหา
You have not been anywhere else yet. ⇒ คุณยังไม่เคยไปที่อื่นเลย
Close the window to walk ⇒ ปิดหน้าต่างก่อนถึงจะเดินได้
Learned {} level {}. ⇒ เรียน {1} เลเวล {2} แล้ว
No monsters nearby. ⇒ ไม่มีมอนสเตอร์อยู่ใกล้ๆ
Auto-hunt collects every drop. ⇒ ล่าอัตโนมัติจะเก็บทุกอย่าง
Auto-hunt now collects only equipment, sigils, items with a coloured name and boss drops, {} ⇒ ล่าอัตโนมัติจะเก็บเฉพาะอุปกรณ์ ซิกิล ของชื่อสี และของจากบอส ส่วนวัตถุดิบ ยา และโกลด์ทั่วไปจะทิ้งไว้ (กดเก็บเองได้)
Auto-hunt stopped · {} ⇒ หยุดล่าอัตโนมัติ · {1}
Auto-hunt off. ⇒ ปิดล่าอัตโนมัติแล้ว
Music and sound off. ⇒ ปิดเพลงและเสียงแล้ว
Music and sound on. ⇒ เปิดเพลงและเสียงแล้ว
🔊 Someone in your party is talking: you are listening now. 🎙 lets you talk; leaving the voice chat stops this. ⇒ 🔊 มีคนในปาร์ตี้กำลังพูด: คุณกำลังฟังอยู่ กด 🎙 เพื่อพูด ออกจากแชทเสียงเพื่อหยุดฟัง
🔇 The party voice chat is empty, so you stopped listening. ⇒ 🔇 ไม่มีใครในแชทเสียงแล้ว จึงหยุดฟัง
Follow the arrow to {} ⇒ ตามลูกศรไปที่ {1}
You have arrived: {} ⇒ ถึงแล้ว: {1}
Walk to {} ⇒ เดินไป {1}
World map: switch to the floors below ⇒ แผนที่โลก: สลับไปดูชั้นล่าง
Floors below: switch to the world map ⇒ ชั้นล่าง: สลับไปดูแผนที่โลก
{}, level {} and up, locked ⇒ {1} เลเวล {2} ขึ้นไป ยังไม่ปลดล็อก
{}, level {} and up ⇒ {1} เลเวล {2} ขึ้นไป
{}, locked ⇒ {1} ยังไม่ปลดล็อก
Where you are ⇒ คุณอยู่ตรงนี้
The best place for you ⇒ ที่ที่เหมาะกับคุณที่สุด
Lv {} · island ⇒ Lv {1} · เกาะ
Lv {} · tower ⇒ Lv {1} · หอคอย
Lv {} · Gate Warden ⇒ Lv {1} · ผู้เฝ้าประตู
{} · dropped by {}: {} of {} ⇒ {1} · ดรอปจาก {2}: มี {3} จาก {4}
{} · dropped by {} ⇒ {1} · ดรอปจาก {2}
{} · sold by {} ⇒ {1} · มีขายที่ {2}
Store: {} ⇒ ฝาก: {1}
Take: {} ⇒ ถอน: {1}
Something here you can buy and wear now ⇒ มีของที่ซื้อแล้วใส่ได้เลย
{}, {} gold ⇒ {1} ราคา {2} โกลด์
With {}: {} · sold with it ⇒ มี {1}: {2} · ขายไปด้วยกัน
Gear type ⇒ ชนิดอุปกรณ์
Costs {} point{?} ⇒ ใช้ {1} แต้ม
Raise {} (costs {} point{?}) ⇒ เพิ่ม {1} (ใช้ {2} แต้ม)
Your character ⇒ ตัวละครของคุณ
Your bag is empty. ⇒ กระเป๋าว่าง
No potions or scrolls. Ilsa sells them at the General Store. ⇒ ไม่มียาหรือม้วนคัมภีร์ ซื้อได้จาก Ilsa ที่ร้านค้าทั่วไป
No spare gear. What you wear is in the Equip window. ⇒ ไม่มีอุปกรณ์สำรอง ของที่ใส่อยู่ดูได้ในหน้าอุปกรณ์
No monster loot yet. ⇒ ยังไม่มีของจากมอนสเตอร์
Hair color ⇒ สีผม
Eye color ⇒ สีตา
Hair color {} ⇒ สีผม {1}
Eye color {} ⇒ สีตา {1}
Skin color {} ⇒ สีผิว {1}
Switch to English ⇒ เปลี่ยนเป็นภาษาอังกฤษ
Plant ⇒ พืช
Insert ⇒ ใส่
Insert into chat ⇒ ใส่ในช่องแชท
Hair colour {} ⇒ สีผม {1}
Eye colour {} ⇒ สีตา {1}
Skin colour {} ⇒ สีผิว {1}
Skin tone {} ⇒ สีผิว {1}
Skin {} ⇒ สีผิว {1}
Hide monster details ⇒ ซ่อนข้อมูลมอนสเตอร์
Golden antlers and a trail of gold sparkles. ⇒ เขาสีทองและประกายทองตามทาง
Wings that beat as it runs and a trail of embers. ⇒ ปีกกระพือตอนวิ่งและมีประกายไฟตามทาง
Headline (English) ⇒ หัวข้อ (อังกฤษ)
Message (English) ⇒ ข้อความ (อังกฤษ)
Click / tap ⇒ คลิก / แตะ
walk, attack, talk, pick up ⇒ เดิน โจมตี คุย เก็บของ
Shift + click ⇒ Shift + คลิก
Shift+click ⇒ Shift+คลิก
Drag a window title ⇒ ลากหัวหน้าต่าง
move the window ⇒ ย้ายหน้าต่าง
close · H help ⇒ ปิด · H ช่วยเหลือ
⊞ beside the hotbar ⇒ ⊞ ข้างแถบลัด
extra rows: Alt+1–8 row 2, F1–F8 row 3 ⇒ แถวเสริม: Alt+1–8 แถว 2, F1–F8 แถว 3
Ultimate ⇒ อัลติเมท
Press a key ⇒ กดปุ่มที่ต้องการ
Music volume ⇒ ความดังเพลง
Sound effects volume ⇒ ความดังเสียงเอฟเฟกต์
Volume of all voices ⇒ ความดังเสียงพูดทั้งหมด
Volume of {} ⇒ ความดังของ {1}
Sound: music, effects and voice chat ⇒ เสียง: เพลง เอฟเฟกต์ และแชทเสียง
{} on or off ⇒ เปิดหรือปิด{1}
Music: on ⇒ เพลง: เปิด
Music: off ⇒ เพลง: ปิด
Sound effects: on ⇒ เสียงเอฟเฟกต์: เปิด
Sound effects: off ⇒ เสียงเอฟเฟกต์: ปิด
Weather effects: on ⇒ เอฟเฟกต์อากาศ: เปิด
Weather effects: off ⇒ เอฟเฟกต์อากาศ: ปิด
Weather effects ⇒ เอฟเฟกต์อากาศ
Clear screen in battle ⇒ จอโล่งตอนสู้
Monster card ⇒ การ์ดมอนสเตอร์
Auto-hunt collects drops ⇒ เก็บของตอนล่าอัตโนมัติ
Ambient sounds ⇒ เสียงบรรยากาศ
Performance mode ⇒ โหมดประหยัดเครื่อง
Character windows ⇒ หน้าต่างตัวละคร
Filter ⇒ ตัวกรอง
Glintstone ×{} ⇒ Glintstone ×{1}
Daily Blessing: +25% EXP for 1 hour ⇒ พรประจำวัน: EXP +25% 1 ชั่วโมง
Daily Blessing ⇒ พรประจำวัน
Attack speed ⇒ ความเร็วโจมตี
Most {} ⇒ {1} มากสุด
{} sigil slot{?} ⇒ ช่องซิกิล {1} ช่อง
Townsfolk ⇒ ชาวเมือง
Status (C) ⇒ สถานะ (C)
Boss relic: {} ⇒ ของหายากจากบอส: {1}
Entering the game: {} ⇒ กำลังเข้าเกม: {1}
Setup {} ⇒ ชุดที่ {1}
Hunting contract ⇒ สัญญาล่า
· ready ⇒ · พร้อมส่ง
· next: ⇒ · ต่อไป:
· Job Lv {} ⇒ · เลเวลอาชีพ {1}
this list ⇒ รายการนี้
auto-hunt collects drops or not ⇒ ให้ล่าอัตโนมัติเก็บของหรือไม่
your region, position and channel ⇒ พื้นที่ ตำแหน่ง และแชนแนลของคุณ
who is online and where ⇒ ใครออนไลน์อยู่ที่ไหน
sit down or get up ⇒ นั่งหรือลุก
your EXP per hour ⇒ EXP ต่อชั่วโมงของคุณ
whisper, reply ⇒ กระซิบ ตอบกลับ
party ⇒ ปาร์ตี้
friends ⇒ เพื่อน
trade, open a shop ⇒ แลกเปลี่ยน เปิดร้าน
hide chat, emotes and requests from a player ⇒ ซ่อนแชท อีโมต และคำขอจากผู้เล่น
tell the admins about a player ⇒ แจ้งแอดมินเรื่องผู้เล่น
roll a number from 1 to 100 for everyone to see ⇒ สุ่มเลข 1 ถึง 100 ให้ทุกคนเห็น
list emotes (e.g. /heart, /gg) ⇒ รายการอีโมต (เช่น /heart, /gg)
clear this log ⇒ ล้างข้อความ
achievements and titles ⇒ ความสำเร็จและฉายา
ranked arena: queue, rating, top 20 ⇒ สนามประลองจัดอันดับ: คิว คะแนน 20 อันดับแรก
open arena: walk in and fight, up to 20 fighters ⇒ สนามประลองเปิด: เดินเข้าไปสู้ได้ สูงสุด 20 คน
battle mode: letter keys press the three skill rows ⇒ โหมดต่อสู้: ใช้ปุ่มตัวอักษรกดสกิลสามแถว
chat rooms across all regions ⇒ ห้องแชทข้ามทุกพื้นที่
brew tonics anywhere, forge gear at the smithy ⇒ ปรุงยาได้ทุกที่ ตีอุปกรณ์ที่โรงตีเหล็ก
challenge someone nearby to a duel ⇒ ท้าดวลคนใกล้ๆ
follow a party member (again to stop) ⇒ เดินตามคนในปาร์ตี้ (พิมพ์อีกครั้งเพื่อหยุด)
guild chat, invite to your guild ⇒ แชทกิลด์ ชวนเข้ากิลด์
open the Market Board ⇒ เปิดตลาด
get on or off your mount ⇒ ขึ้นหรือลงสัตว์พาหนะ
your pet does a trick everyone can see ⇒ ให้สัตว์เลี้ยงเล่นท่าให้ทุกคนดู
your companion: name, feed, rest, release ⇒ สัตว์เลี้ยง: ชื่อ ให้อาหาร พัก ปล่อย
open a chat room where you stand ⇒ เปิดห้องแชทตรงที่ยืน
save a screenshot ⇒ บันทึกภาพหน้าจอ
the time of day and the weather here ⇒ เวลาในเกมและอากาศตรงนี้
Following ⇒ กำลังเดินตาม
Reward {} ⇒ รางวัล {1}
Has: {} ⇒ มี: {1}
{} · fits {} ⇒ {1} · ใส่กับ {2}
OK · socket into {} ⇒ ตกลง · ใส่ใน {1}
{} free slot{?} ⇒ ว่าง {1} ช่อง
{} Pet Snacks ⇒ Pet Snack {1} ชิ้น
Showing gear with all {}: ⇒ แสดงอุปกรณ์ที่มีครบ {1} อย่าง:
{}Map Set · forged by Brannoc ⇒ {1}ชุดประจำแผนที่ · ตีโดย Brannoc
`;
// admin pages (only the owner and admins see them)
const TH3_ADMIN=String.raw`
Clear all errors ⇒ ล้างข้อผิดพลาดทั้งหมด
Hide details ⇒ ซ่อนรายละเอียด
Details ⇒ รายละเอียด
Clear ⇒ ล้าง
Unmute ⇒ เปิดแชท
Mute 1 h ⇒ ปิดแชท 1 ชม.
Mute 24 h ⇒ ปิดแชท 24 ชม.
Kick ⇒ เตะออก
Ban 7 days ⇒ แบน 7 วัน
Confirm ban 7 days ⇒ ยืนยันแบน 7 วัน
Close report ⇒ ปิดรายงาน
Bad name ⇒ ชื่อไม่เหมาะสม
just now ⇒ เมื่อกี้
admin ⇒ แอดมิน
Played in a party ⇒ เล่นกับปาร์ตี้
Auto-battle ⇒ ล่าอัตโนมัติ
Guild war ⇒ กิลด์วอร์
Is in a guild ⇒ อยู่ในกิลด์
Has a pet ⇒ มีสัตว์เลี้ยง
Has friends on the list ⇒ มีเพื่อนในรายชื่อ
Helped defeat a boss ⇒ ช่วยปราบบอส
Crafted or brewed ⇒ คราฟต์หรือปรุงยา
Tamed a pet ⇒ จับสัตว์เลี้ยง
Finished a daily quest ⇒ ทำเควสรายวันเสร็จ
Said something in chat ⇒ พิมพ์แชท
Refined gear ⇒ ตีบวกอุปกรณ์
Awakened gear ⇒ ปลุกพลังอุปกรณ์
Fused sigils ⇒ หลอมซิกิล
Traded with a player ⇒ แลกเปลี่ยนกับผู้เล่น
Opened a shop ⇒ เปิดร้าน
Sold from a shop ⇒ ขายของในร้านได้
Bought from a player shop ⇒ ซื้อจากร้านผู้เล่น
Listed on the Market Board ⇒ ลงขายในตลาด
Bought on the Market Board ⇒ ซื้อในตลาด
Players ⇒ ผู้เล่น
today ⇒ วันนี้
Typical play a day ⇒ เล่นต่อวันโดยทั่วไป
median ⇒ ค่ากลาง
Frame rate ⇒ ความลื่น (fps)
{}% of the time under 20 ⇒ ต่ำกว่า 20 อยู่ {1}% ของเวลา
Back after {} day{?} ⇒ กลับมาหลัง {1} วัน
{} of {} new players ⇒ {1} จาก {2} ผู้เล่นใหม่
{} of {} players ⇒ {1} จาก {2} ผู้เล่น
too early to tell ⇒ ยังเร็วเกินไป
Speed by game version ⇒ ความลื่นตามเวอร์ชันเกม
Speed by device ⇒ ความลื่นตามเครื่อง
⛔ Full: new players are asked to try again in a minute ⇒ ⛔ เต็ม: ผู้เล่นใหม่ต้องลองใหม่ในหนึ่งนาที
⚠ Nearly full ⇒ ⚠ ใกล้เต็ม
Busy ⇒ คนเยอะ
✓ Running smoothly ⇒ ✓ ทำงานปกติ
Players online ⇒ ผู้เล่นออนไลน์
of {} max ({}%) ⇒ จากสูงสุด {1} ({2}%)
Peak today ⇒ สูงสุดวันนี้
at {} ⇒ เวลา {1}
Server CPU ⇒ CPU เซิร์ฟเวอร์
one core ⇒ หนึ่งคอร์
Answer delay ⇒ เวลาตอบ
worst 1% of moments ⇒ 1% ที่ช้าที่สุด
Memory ⇒ หน่วยความจำ
of 2048 MB ⇒ จาก 2048 MB
Data sent ⇒ ข้อมูลที่ส่ง
{} messages/s ⇒ {1} ข้อความ/วินาที
Turned away today ⇒ เข้าไม่ได้วันนี้
server full ⇒ เซิร์ฟเวอร์เต็ม
Running for ⇒ ทำงานมาแล้ว
since the last restart ⇒ ตั้งแต่เริ่มใหม่ครั้งล่าสุด
{} over the last {} hours ⇒ {1} ใน {2} ชั่วโมงล่าสุด
Admin ⇒ แอดมิน
Admin: reports and players ⇒ แอดมิน: รายงานและผู้เล่น
Reports from players, and everyone online. Mutes and bans on accounts last across reconnects; a guest can only be muted until they reconnect, or kicked. ⇒ รายงานจากผู้เล่น และคนที่ออนไลน์อยู่ การปิดแชทและแบนบัญชีมีผลแม้ออกแล้วเข้าใหม่ ส่วนผู้เยี่ยมชมปิดแชทได้จนกว่าจะเข้าใหม่ หรือเตะออกได้
Reports ⇒ รายงาน
Online ⇒ ออนไลน์
Closed ⇒ ปิดแล้ว
Errors ⇒ ข้อผิดพลาด
📈 Server ⇒ 📈 เซิร์ฟเวอร์
🧭 New players ⇒ 🧭 ผู้เล่นใหม่
📊 Players ⇒ 📊 ผู้เล่น
↻ Refresh ⇒ ↻ โหลดใหม่
⬇ Download a backup ⇒ ⬇ ดาวน์โหลดไฟล์สำรอง
Today ⇒ วันนี้
Last {} days ⇒ {1} วันล่าสุด
Last {} h ⇒ {1} ชม. ล่าสุด
Loading… ⇒ กำลังโหลด…
Loading the timeline… ⇒ กำลังโหลดลำดับเหตุการณ์…
No report yet. ⇒ ยังไม่มีรายงาน
Nothing yet. ⇒ ยังไม่มีข้อมูล
The game server is not reachable right now. ⇒ ตอนนี้ติดต่อเซิร์ฟเวอร์เกมไม่ได้
No answer from the server. ⇒ เซิร์ฟเวอร์ไม่ตอบ
The report failed: {} ⇒ โหลดรายงานไม่สำเร็จ: {1}
Not found. ⇒ ไม่พบ
No errors reported by players' games. 🎉 ⇒ ไม่มีข้อผิดพลาดจากเกมของผู้เล่น 🎉
No open reports. 🎉 ⇒ ไม่มีรายงานค้างอยู่ 🎉
Nothing closed yet. ⇒ ยังไม่มีรายงานที่ปิดแล้ว
No chat lines recorded. ⇒ ไม่มีบันทึกแชท
Closed by {}: {} ⇒ ปิดโดย {1}: {2}
Reported by {} ⇒ รายงานโดย {1}
muted {} min ⇒ ปิดแชทอีก {1} นาที
New player {} ⇒ ผู้เล่นใหม่ {1}
← Back to the report ⇒ ← กลับไปที่รายงาน
How new players get on in their first days, and where the ones who left stopped. ⇒ ผู้เล่นใหม่เป็นยังไงบ้างในช่วงแรก และคนที่เลิกหยุดอยู่ตรงไหน
No new players in this time yet. {} ⇒ ช่วงนี้ยังไม่มีผู้เล่นใหม่
New players ⇒ ผู้เล่นใหม่
in the last day ⇒ ใน 1 วันล่าสุด
in the last {} days ⇒ ใน {1} วันล่าสุด
Left and not back ⇒ ออกแล้วยังไม่กลับ
{}% of them ⇒ {1}% ของทั้งหมด
Typical play ⇒ เล่นโดยทั่วไป
median, all visits ⇒ ค่ากลาง รวมทุกครั้ง
Typical loading ⇒ โหลดโดยทั่วไป
{} waited over 15 s ⇒ {1} คนรอเกิน 15 วินาที
to the title screen ⇒ จนถึงหน้าแรก
Answered the question ⇒ ตอบคำถาม
{} said not good ⇒ {1} คนตอบว่าไม่ค่อยดี
{} opened the link inside a chat app first and then in their browser: {} ⇒ {1} คนเปิดลิงก์ในแอปแชทก่อน แล้วค่อยเปิดในเบราว์เซอร์: นับเป็นคนเดียว (เทียบจากเครื่องและเวลา อาจผิดบ้าง)
How far new players got ⇒ ผู้เล่นใหม่ไปถึงขั้นไหน
Where the ones who left stopped ⇒ คนที่เลิก หยุดอยู่ขั้นไหน
({} players, the furthest step each reached) ⇒ ({1} คน นับขั้นไกลสุดที่ไปถึง)
Warning signs when they left ⇒ สัญญาณเตือนตอนที่ออก
{}% of leavers ⇒ {1}% ของคนที่ออก
Never started playing ⇒ ไม่เคยเริ่มเล่น
Had played, closed on the title screen ⇒ เคยเล่น แล้วปิดที่หน้าแรก
Had just died ⇒ เพิ่งตาย
Low frame rate ⇒ ภาพกระตุก
Connection problem ⇒ การเชื่อมต่อมีปัญหา
Stood still 90 s+ ⇒ ยืนนิ่งเกิน 90 วิ
Saw a script error ⇒ เจอข้อผิดพลาดของเกม
Window open when they left ⇒ หน้าต่างที่เปิดอยู่ตอนออก
Area they were in ⇒ พื้นที่ที่อยู่
Last things they did ⇒ สิ่งที่ทำล่าสุด
Quest they were on ⇒ เควสที่ทำอยู่
“How's the game so far?” ⇒ “เกมเป็นยังไงบ้าง?”
What's not great ⇒ อะไรที่ยังไม่ดี
Device ⇒ อุปกรณ์
System ⇒ ระบบ
Recent new players ⇒ ผู้เล่นใหม่ล่าสุด
(tap one for their timeline) ⇒ (แตะเพื่อดูลำดับเหตุการณ์)
never started playing ⇒ ไม่เคยเริ่มเล่น
played, then closed on the title screen ⇒ เคยเล่น แล้วปิดที่หน้าแรก
Counts new players only (a fresh device, first 3 days). {} ⇒ นับเฉพาะผู้เล่นใหม่ (เครื่องที่ไม่เคยเล่น 3 วันแรก) ไม่เก็บชื่อหรืออีเมล ข้อมูลลบเองหลัง 30 วัน "ออก" คือไม่ได้เข้าใน 30 นาทีล่าสุดและไม่เคยกลับมา
Phone / tablet ⇒ มือถือ / แท็บเล็ต
Computer ⇒ คอมพิวเตอร์
Installed app ⇒ แอปที่ติดตั้ง
Browser ⇒ เบราว์เซอร์
(title screen) ⇒ (หน้าแรก)
(no window open) ⇒ (ไม่ได้เปิดหน้าต่าง)
Opened the game ⇒ เปิดเกม
Saw the title screen ⇒ เห็นหน้าแรก
Title screen shown ⇒ เห็นหน้าแรก
Started playing a hero ⇒ เริ่มเล่นตัวละคร
Started a hero ⇒ เริ่มเล่นตัวละคร
Defeated a first monster ⇒ ปราบมอนสเตอร์ตัวแรก
First monster defeated ⇒ ปราบมอนสเตอร์ตัวแรก
Monsters defeated ⇒ ปราบมอนสเตอร์
Reached Lv {} ⇒ ถึง Lv {1}
Played {} minutes ⇒ เล่น {1} นาที
Took a job ⇒ เลือกอาชีพ
Came back for another visit ⇒ กลับมาอีกครั้ง
Played on a second day ⇒ เล่นวันที่สอง
Went to ⇒ ไปที่
Opened window ⇒ เปิดหน้าต่าง
Closed window ⇒ ปิดหน้าต่าง
Level up ⇒ เลเวลอัป
Died ⇒ ตาย
Died 3 times in 3 minutes ⇒ ตาย 3 ครั้งใน 3 นาที
New quest ⇒ เควสใหม่
Quest ready to hand in ⇒ เควสพร้อมส่ง
Connection ⇒ การเชื่อมต่อ
Script error ⇒ ข้อผิดพลาดของเกม
Hid the game (switched app or tab) ⇒ ซ่อนเกม (สลับแอปหรือแท็บ)
Hid the game ⇒ ซ่อนเกม
Came back after (s) ⇒ กลับมาหลังจาก (วิ)
Closed the game ⇒ ปิดเกม
Was asked how it is going ⇒ เกมถามว่าเป็นยังไงบ้าง
Answered ⇒ ตอบว่า
Pressed ⇒ กด
Opened a box ⇒ แตะช่อง
Logged in ⇒ เข้าสู่ระบบแล้ว
Log in did not work ⇒ เข้าสู่ระบบไม่ผ่าน
Returning player ⇒ ผู้เล่นเก่า
Too hard ⇒ ยากเกินไป
Don't know what to do ⇒ ไม่รู้ว่าต้องทำอะไร
Laggy or slow ⇒ กระตุกหรือช้า
Boring ⇒ น่าเบื่อ
Bugs ⇒ มีบั๊ก
Hard to control ⇒ บังคับยาก
Text or buttons too small ⇒ ตัวหนังสือหรือปุ่มเล็กไป
Something else ⇒ อย่างอื่น
😀 Good ⇒ 😀 ดี
😐 Okay ⇒ 😐 เฉยๆ
😕 Not good ⇒ 😕 ไม่ค่อยดี
✕ Closed it ⇒ ✕ กดปิด
Play now ⇒ เล่นเลย
I have an account ⇒ มีบัญชีแล้ว
the Google button ⇒ ปุ่ม Google
Create account (Google) ⇒ สร้างบัญชี (Google)
Cancel (Google) ⇒ ยกเลิก (Google)
Play as a guest ⇒ เล่นแบบผู้เยี่ยมชม
the language button ⇒ ปุ่มภาษา
the name dice ⇒ ปุ่มสุ่มชื่อ
Move guest hero ⇒ ย้ายตัวละครผู้เยี่ยมชม
the "open in browser" card ⇒ การ์ด "เปิดในเบราว์เซอร์"
username ⇒ ชื่อผู้ใช้
password ⇒ รหัสผ่าน
username (Google) ⇒ ชื่อผู้ใช้ (Google)
hero's name ⇒ ชื่อตัวละคร
hero's look ⇒ หน้าตาตัวละคร
that username is taken ⇒ ชื่อผู้ใช้นี้มีคนใช้แล้ว
wrong username or password ⇒ ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง
username not allowed (3-16 letters, numbers or _) ⇒ ชื่อผู้ใช้ใช้ไม่ได้ (3-16 ตัว อังกฤษ ตัวเลข หรือ _)
password under 6 characters ⇒ รหัสผ่านสั้นกว่า 6 ตัว
this account uses Google ⇒ บัญชีนี้ใช้ Google
Google sign-in failed ⇒ เข้าสู่ระบบด้วย Google ไม่สำเร็จ
no answer from the server ⇒ เซิร์ฟเวอร์ไม่ตอบ
too many tries ⇒ ลองหลายครั้งเกินไป
another reason ⇒ เหตุผลอื่น
from another site's script or a browser add-on (no details given) ⇒ มาจากสคริปต์ของเว็บอื่นหรือส่วนเสริมเบราว์เซอร์ (ไม่มีรายละเอียด)
with Google ⇒ ด้วย Google
with a password ⇒ ด้วยรหัสผ่าน
after {} s ⇒ ใน {1} วินาที
new hero (account) ⇒ ตัวละครใหม่ (มีบัญชี)
new hero (guest) ⇒ ตัวละครใหม่ (ผู้เยี่ยมชม)
existing hero Lv {} ⇒ ตัวละครเดิม Lv {1}
Title screen to playing: ⇒ จากหน้าแรกจนเริ่มเล่น:
Last left: ⇒ ออกล่าสุด:
{} min ago ⇒ {1} นาทีที่แล้ว
{} h ago ⇒ {1} ชม. ที่แล้ว
{} d ago ⇒ {1} วันที่แล้ว
Do new players come back? ⇒ ผู้เล่นใหม่กลับมาไหม?
Players from before v2.3.699 ⇒ ผู้เล่นก่อน v2.3.699
(still here after we first counted them) ⇒ (ยังเล่นอยู่หลังเริ่มนับ)
Players each day ⇒ ผู้เล่นแต่ละวัน
(new ones in brackets) ⇒ (คนใหม่อยู่ในวงเล็บ)
Where players stop ⇒ ผู้เล่นหยุดที่ตรงไหน
({} not seen for 7 days or more, by their level) ⇒ ({1} คนไม่เข้ามา 7 วันขึ้นไป แยกตามเลเวล)
Nobody yet: this needs a week of play. ⇒ ยังไม่มี: ต้องมีข้อมูลหนึ่งสัปดาห์
What gets used ⇒ อะไรถูกใช้บ้าง
(players, and how much on a day they used it) ⇒ (จำนวนคน และใช้มากแค่ไหนในวันที่ใช้)
Windows opened ⇒ หน้าต่างที่เปิด
Jobs ⇒ อาชีพ
Player days ⇒ จำนวนวันเล่น
Frames ⇒ ความลื่น (fps)
Under 20 ⇒ ต่ำกว่า 20
Low picture ⇒ ภาพแบบเบา
Only the newest rows were read. ⇒ อ่านเฉพาะข้อมูลล่าสุด
One row per device and day, kept 90 days. {} ⇒ หนึ่งแถวต่อเครื่องต่อวัน เก็บ 90 วัน คนที่ใช้สองเครื่องนับสองครั้ง ไม่เก็บชื่อ บัญชี หรือแชท ผู้เล่นปิดได้ในตั้งค่า
Nothing yet. Players are counted from game v2.3.699 on, after one minute of play. ⇒ ยังไม่มีข้อมูล เริ่มนับตั้งแต่ v2.3.699 หลังเล่นครบหนึ่งนาที
now {} · highest {} ⇒ ตอนนี้ {1} · สูงสุด {2}
Unstoppable ⇒ หยุดไม่อยู่
: hits do not stop it from walking. Stun, freeze and slow still work. ⇒ : โดนตีก็ยังเดินต่อ แต่สตัน แช่แข็ง และทำให้ช้ายังใช้ได้
Limits from the load test: {} ⇒ จากการทดสอบ: ลื่นถึงประมาณ 750 คน เล่นได้ถึงประมาณ 1,500 คน ถ้าเกินขีดจำกัดเซิร์ฟเวอร์จะแจ้งว่า "เต็ม"
`;
{const esc3=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),IDX=new Map(),ANY=[];
  const word=(re,to)=>k=>{const m=re.exec(k);return m?to.replace(/\{(\d)\}/g,(x,i)=>{const v=m[+i]||'';return TH[v]||v;}):null;};
  for(const line of (TH3+(LANG==='th'?TH3_ADMIN:'')).split('\n')){const at=line.indexOf(' ⇒ ');if(at<0)continue;const en=line.slice(0,at).trim(),th=line.slice(at+3).trim();
    if(!/\{\??\}/.test(en)){if(!(en in TH))TH[en]=th;continue;}
    const num=/^(\+?\{\}|\{\}%?) (EXP|gold|defeated|here|slot|one|all)|^at \{\}$/.test(en);
    const re=new RegExp('^'+en.split(/(\{\??\})/).map((p,i,A)=>p==='{}'?(num||(A[i+1]||'')[0]==='/'||A[i-1]==='/'?'([\\d,.:]+)':'([\\s\\S]+?)'):p==='{?}'?'([\\s\\S]{0,2}?)':esc3(p)).join('')+'$'),f=word(re,th),lead=en.split('{')[0].slice(0,4);
    if(lead.length<4)ANY.push(f);else{const a=IDX.get(lead);if(a)a.push(f);else IDX.set(lead,[f]);}}
  // only what the older tables leave alone comes here, once per text (thText keeps the answers)
  if(LANG==='th'){const _t0=thText0;thText0=function(s){const t=_t0(s);if(t!==s||!/[A-Za-z]{2}/.test(s)||s.length>600)return t;const k=s.trim();
    for(const L of [IDX.get(k.slice(0,4)),ANY])if(L)for(const f of L){const r=f(k);if(r){const o=s.replace(k,()=>r);TH_MEMO.set(o,o);TH_MEMO.set(r,r);return o;}} // the answer is final: a second look must not touch the names in it
   return t;};}}
// building signs are drawn on the game itself, from this list: the newer buildings had no Thai sign
if(LANG==='th'&&typeof NPC_TH!=='undefined')for(const n of ['Royal Palace','Sigil Forge','Hall of Awakening','Royal Stables',"Alchemist's Laboratory",'Dye & Wardrobe','Stylist','Arena','Keep Tower','Sigil Spire','Festival Tent'])
  if(!NPC_TH[n]&&TH[n])NPC_TH[n]=TH[n];
