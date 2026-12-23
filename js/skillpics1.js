"use strict";
/* ================= skill pictures: Novice and the six first callings (v2.3.668), drawn with js/skillpics.js ================= */
Object.assign(SKART,{
  // ---- Novice ----
  firstaid(k){k.glow(32,32,26,'#c8ffd0',.6);k.at(32,33,-28,1.08,()=>{k.s('M-9 -20h18q6 0 6 6v28q0 6 -6 6h-18q-6 0 -6 -6v-28q0 -6 6 -6Z','#ffe9cc','#d9a878');k.s('M-15 -8h30v16h-30Z','#fff6ea','#ecc9a0',{line:0});k.at(0,0,28,.5,()=>k.cross('#ff8a80','#d8303a'));for(const y of [-14,14])for(const x of [-7,0,7])k.dot(x,y,1.2,'rgba(120,70,40,.55)');});},
  // ---- Warden ----
  cleave(k){k.swing(30,36,27,-150,20,13,'#ff8a3a','#fff2d0');k.at(32,33,38,1.08,()=>k.sword());k.spark(51,24,6,'#fff3c0');},
  whirl(k){k.ring(32,36,25,11,'#ffd9a0',3,20,170);k.at(32,30,-62,1.05,()=>k.sword());k.swing(32,34,26,175,345,8,'#ffb060','#fff');k.ring(32,42,18,7,'#ffe9c8',2.2,10,150);},
  secondwind(k){k.glow(32,32,27,'#a8ffd8',.7);k.at(32,34,0,1.02,()=>k.heart('#a6ffcf','#1f9e78'));k.l('M9 21Q24 12 34 20Q40 26 34 29M12 47Q30 56 46 45','#f2fffa',3);k.l('M23 34h5l3 -6l4 12l3 -6h5','#ffffff',2.4);},
  endure(k){k.burst(32,31,19,28,9,'#ff9a3a','#ffe9a8');k.at(32,33,0,1.12,()=>k.fist());},
  bladecraft(k){k.glow(32,32,24,'#ffe8b8',.5);k.at(32,33,-42,1.05,()=>k.sword());k.at(32,33,42,1.05,()=>k.axe());k.spark(32,17,6,'#fff');},
  duelist(k){for(const [x,o] of [[-9,.35],[-4,.6]])k.a(o,()=>k.at(32+x,33,34,1,()=>k.sword('#ffe9a8','#d89a3a')));k.at(37,33,34,1.05,()=>k.sword());k.speed([[8,22,9],[6,31,8],[8,40,8]],'#fff2c0');},
  sunder(k){k.burst(32,50,9,21,8,'#ff7a3a','#fff0b0');k.at(32,26,180,1.05,()=>k.sword());k.l('M32 50L22 58M32 50L43 57','#2a1410',2.4);for(const [x,y,r] of [[13,41,-20],[51,40,30]])k.at(x,y,r,.36,()=>k.rock());},
  stoneblood(k){k.at(32,34,0,1.25,()=>k.heart('#e8dcc8','#77675a'));k.l('M32 24L28 31L35 36L30 44M28 31L20 30M35 36L43 33','#ff5a4a',2.4,1.4);k.glow(32,35,12,'#ff6a4a',.45);},
  // ---- Arcanist ----
  emberbolt(k){k.glow(35,30,26,'#ffb040',.7);k.l('M10 53Q18 42 26 38M17 57Q25 49 31 44M9 43Q16 37 22 34','#ffb060',3);k.at(37,28,48,1.05,()=>k.flame());},
  frostnova(k){k.glow(32,32,28,'#bfeaff',.8);for(let i=0;i<6;i++)k.at(32,32,i*60,1,()=>{k.at(0,-15,0,.62,()=>k.gem('#ffffff','#58b4f0'));});for(let i=0;i<6;i++)k.at(32,32,30+i*60,1,()=>k.at(0,-19,0,.3,()=>k.gem('#e8faff','#58b4f0')));k.at(32,32,0,.55,()=>k.star(16,'#ffffff','#a8e0ff'));},
  arcstorm(k){k.puff(32,18,13,'#c9b8f5','#5a4690');k.at(32,40,0,.92,()=>k.bolt());k.l('M17 30L13 39L18 39L14 48','#fff2a0',2.6,1);k.l('M48 30L52 38L47 39L51 47','#fff2a0',2.6,1);k.glow(32,46,14,'#fff6b0',.45);},
  arcanefocus(k){k.glow(32,32,26,'#d8b0ff',.8);k.ring(32,32,23,8,'#f0dcff',2.2);k.at(32,32,60,1,()=>k.ring(0,0,23,8,'#c89aff',2.2));k.at(32,32,-60,1,()=>k.ring(0,0,23,8,'#c89aff',2.2));k.s('M22 32a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z','#fbeaff','#8a48e0');k.dot(28.5,28,2.8,'#fff');},
  manaflow(k){k.at(32,30,0,1.25,()=>k.drop('#a8dcff','#2456c8'));k.l('M9 43Q16 36 23 43T37 43T51 43T58 40','#dff3ff',3,1);k.l('M12 51Q19 45 26 51T40 51T52 50','#8ec8ff',2.6,1);},
  stoneward(k){k.ring(32,43,24,9,'#ffe2a0',2);k.at(17,33,-8,.78,()=>k.rock());k.at(47,33,8,.78,()=>k.rock());k.at(32,29,0,1.12,()=>k.rock('#f0e2c8','#7c6650'));k.at(14,47,-10,.5,()=>k.rock());k.at(50,47,12,.5,()=>k.rock());k.l('M32 24l-3 5h6l-3 6','#ffd060',2);},
  emberwall(k){k.glow(32,40,27,'#ff8a30',.7);k.at(15,37,-6,.72,()=>k.flame());k.at(49,37,6,.72,()=>k.flame());k.at(32,32,0,1.05,()=>k.flame());k.s('M7 48h50v6h-50Z','#8a4a34','#40201c',{line:3});},
  // ---- Ranger ----
  twinshot(k){k.speed([[9,44,8],[13,51,8]],'#eaffd0');k.at(27,26,45,.98,()=>k.arrow('#fff','#8fe06a'));k.at(38,39,45,.98,()=>k.arrow('#fff','#8fe06a'));},
  arrowrain(k){k.ring(32,50,20,6,'#ffe9a8',2);k.at(17,24,190,.72,()=>k.arrow());k.at(47,24,190,.72,()=>k.arrow());k.at(32,33,190,.95,()=>k.arrow());},
  hawkeye(k){k.at(32,33,0,1.1,()=>k.eye('#ffd860','#c06a10'));k.s('M9 22Q28 6 55 20Q36 16 9 22Z','#d09a58','#5e3818');k.s('M13 45Q30 57 51 44Q34 50 13 45Z','#d09a58','#5e3818',{line:3});},
  owleye(k){k.s('M12 14L22 20Q32 15 42 20L52 14Q55 34 48 45Q41 55 32 55Q23 55 16 45Q9 34 12 14Z','#d8b080','#5e3c24');for(const x of [22.5,41.5]){k.dot(x,31,8.6,'#fff3d0',1);k.dot(x,31,5.6,'#ffb52e');k.dot(x,31,3.2,'#1a0e14');k.dot(x-1.6,29,1.4,'#fff');}k.s('M32 35L36 40L32 47L28 40Z','#ffd060','#c07818',{line:3});},
  huntersluck(k){k.glow(32,32,25,'#d8ffa0',.5);k.l('M33 36Q34 47 41 53','#3f8a3a',4,1);for(const r of [0,90,180,270])k.at(32,31,r,.98,()=>{k.s('M0 -1Q-13 -6 -9 -14Q-5 -19 0 -14Q5 -19 9 -14Q13 -6 0 -1Z','#b8f58a','#2f8a3c');});k.spark(46,16,6,'#fffbd0');},
  fleetstep(k){k.speed([[7,30,10],[5,38,10],[8,46,9]],'#eaffd8');k.at(35,35,-8,1.08,()=>k.boot('#8fd07a','#2e6a3c'));k.at(24,22,8,.72,()=>k.wing());},
  thornsnare(k){k.ring(32,42,23,9,'#e8c070',2);k.s('M8 42Q32 58 56 42L52 36L47 42L43 34L38 43L32 34L26 43L21 34L17 42L12 36Z','#f0f4fa','#76849a');k.s('M12 24L17 31L22 22L27 31L32 21L37 31L42 22L47 31L52 24Q50 14 32 12Q14 14 12 24Z','#f0f4fa','#76849a');k.l('M20 50Q15 40 21 32Q28 24 25 16','#5fa04a',2.6,1);},
  // ---- Cleric ----
  smite(k){k.s('M24 4L40 4L46 50L18 50Z','#fffce8','#ffe07a',{line:0,rim:0});k.glow(32,48,20,'#fff2a0',.9);k.ring(32,50,18,5,'#fff6c8',2.2);k.at(32,29,0,1.02,()=>k.cross());k.spark(49,19,5);k.spark(15,24,4);},
  mend(k){k.glow(32,32,27,'#b8ffc8',.6);k.at(32,34,0,1.28,()=>k.heart('#9affb0','#1f9a4c'));k.at(32,33,0,.56,()=>k.cross('#ffffff','#e4ffe8'));k.spark(50,16,5,'#eaffea');},
  blessing(k){k.glow(32,28,25,'#fff2b8',.7);k.at(45,34,0,1,()=>k.wing('#ffffff','#e8d59a'));k.at(19,34,0,1,()=>{k.g.scale(-1,1);k.wing('#ffffff','#e8d59a');});k.at(32,36,0,.5,()=>k.star(20,'#fffce0','#ffc23c'));k.ring(32,14,10,3.6,'#ffe27a',3);},
  macemastery(k){k.glow(32,28,22,'#ffe9a0',.5);k.at(32,33,34,1.12,()=>k.mace());k.spark(18,20,6);k.l('M50 34Q53 43 47 50','#fff2c0',2.4);},
  holystrike(k){k.swing(34,36,26,170,320,11,'#ffd34a','#ffffff');k.at(35,35,-38,1.02,()=>k.mace('#fffbe8','#e0a83a'));k.burst(17,20,4,11,6,'#ffe27a');},
  faith(k){for(let i=0;i<9;i++)k.at(32,36,-96+i*24,1,()=>k.s('M-2.8 -20L0 -31L2.8 -20Z','#fff8c8','#ffc84a',{line:0,rim:0}));k.glow(32,28,20,'#fff0a8',.9);k.s('M8 34Q20 29 32 36Q44 29 56 34L56 51Q44 46 32 53Q20 46 8 51Z','#fffdf2','#d8c49a');k.l('M32 37V52','rgba(90,60,30,.6)',1.8);k.l('M13 39Q21 36 27 40M13 44Q21 41 27 45M51 39Q43 36 37 40M51 44Q43 41 37 45','rgba(120,90,50,.55)',1.4);k.at(32,21,0,.52,()=>k.cross());},
  purify(k){k.glow(32,32,26,'#c0fff0',.7);k.at(32,33,0,1.35,()=>k.drop('#eafffb','#35b8b0'));k.spark(32,36,9);k.spark(50,20,6);k.spark(14,25,5);k.spark(48,48,4);},
  haven(k){k.ring(32,46,24,9,'#a8ffc0',3);k.ring(32,46,15,5,'#e8ffe8',2);k.a(.55,()=>k.s('M10 46Q10 13 32 13Q54 13 54 46Q32 54 10 46Z','#d8ffe0','#58d890',{line:0}));k.l('M10 46Q10 13 32 13Q54 13 54 46','#f0fff2',2.2);k.at(32,34,0,.72,()=>k.cross('#ffffff','#a8ffb8'));},
  // ---- Shade ----
  twinfang(k){k.a(.8,()=>{k.swing(27,38,24,-120,-10,5,'#b07aff','#fff');});k.at(24,33,18,1.12,()=>k.dagger());k.at(42,33,38,1.12,()=>k.dagger());},
  backstab(k){k.s('M9 56Q9 38 20 34Q13 25 18 16Q26 8 35 16Q40 25 33 34Q45 38 45 56Z','#5a4a78','#1c1430');k.at(43,28,-128,1.1,()=>k.dagger());k.burst(33,37,3,9,6,'#ff5a7a','#fff');},
  smokestep(k){k.a(.95,()=>k.at(34,29,0,1,()=>{k.s('M-13 22Q-15 -2 -8 -11Q0 -21 8 -11Q15 -2 13 22Z','#6a5a8c','#231838');k.s('M-7 -4Q0 -13 7 -4Q6 4 0 5Q-6 4 -7 -4Z','#1a1028','#0c0716',{line:0,rim:0});k.dot(-3,-3,1.7,'#e8c8ff');k.dot(3,-3,1.7,'#e8c8ff');}));k.puff(17,47,10,'#e6def5','#8a7ab0');k.puff(46,48,11,'#f4eeff','#9a8ac0');k.puff(32,53,9,'#ffffff','#b0a2d0');},
  venomedge(k){k.at(29,30,36,1.25,()=>k.dagger('#e6ffb8','#4aa83a','#c8ff8a'));k.at(46,42,0,.55,()=>k.drop('#d8ff7a','#3f9a2c'));k.at(37,50,0,.38,()=>k.drop('#d8ff7a','#3f9a2c'));k.at(52,27,0,.34,()=>k.drop('#d8ff7a','#3f9a2c'));},
  shadowsense(k){k.glow(32,32,26,'#a878ff',.6);k.at(32,33,0,1.02,()=>k.eye('#d8a0ff','#5a1fa8'));k.l('M14 18Q32 5 50 18M14 48Q32 61 50 48','#cda8ff',2.6);k.l('M32 29v8','#0c0716',3);},
  nimblehands(k){k.at(38,33,28,1.1,()=>k.dagger());k.a(.35,()=>k.at(28,32,-4,1.1,()=>k.dagger()));k.a(.2,()=>k.at(20,34,-34,1.1,()=>k.dagger()));k.swing(35,46,33,-150,-62,4,'#c8a0ff','#fff');k.speed([[8,44,9],[11,51,8]],'#e8d8ff');},
  // ---- Forgehand ----
  hew(k){k.swing(28,38,28,-120,20,11,'#ff9a4a','#fff4d8');k.at(31,34,32,1.12,()=>k.axe());k.burst(52,43,3,9,6,'#ffb040');},
  widechop(k){k.ring(32,40,25,11,'#ffcf90',2.4,0,180);k.swing(32,34,27,150,390,9,'#ff9a4a','#fff4d8');k.at(32,33,72,.98,()=>k.axe());},
  anvildrop(k){k.l('M18 8v9M32 6v8M46 8v9','#fff2d0',2.4);k.at(32,33,0,1.05,()=>{k.s('M-21 -14h32q9 0 10 -2v6q-5 7 -14 8v5l8 6v5h-26v-5l7 -6v-5q-13 0 -17 -12Z','#dfe6f0','#56637c');});k.burst(18,52,3,9,6,'#ffb040');k.burst(47,52,3,9,6,'#ffb040');k.l('M14 55h36','#2a1814',2.4);},
  forgefire(k){k.at(32,37,0,1.12,()=>k.flame());k.at(32,29,0,1,()=>k.sword('#fff2b0','#ff7a2a'));k.spark(49,17,5,'#ffe27a');k.spark(14,24,4,'#ffe27a');},
  axemastery(k){k.glow(32,30,24,'#ffe0b0',.5);k.at(31,33,-40,1.05,()=>{k.g.scale(-1,1);k.axe();});k.at(33,33,40,1.05,()=>k.axe());k.spark(32,14,6);},
  ironback(k){k.at(32,33,0,1.18,()=>k.shield('#b8c4d6','#4c5a74','#eef3fa'));k.at(32,31,0,.55,()=>k.hammer('#fff0c0','#c88a30'));for(const [x,y] of [[17,19],[47,19]])k.dot(x,y,1.8,'#56637c');},
  luckycoin(k){k.glow(32,32,26,'#ffe890',.6);k.at(33,33,0,1.42,()=>{k.coin();k.at(0,.5,0,.34,()=>k.star(20,'#fffbe0','#e89a20'));});k.spark(48,16,7);k.spark(14,46,5);}
});
