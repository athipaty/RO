"use strict";
/* ================= skill pictures: the second and third callings and the movement skills (v2.3.668), drawn with js/skillpics.js ================= */
{const R1='M-5 12V-11L5 -5L-5 0L6 12',R2='M0 13V-12M-8 -11L0 -3L8 -11',R3='M0 13V-12L7 -6M0 -3L7 3',R4='M4 -13L-5 -3L5 3L-4 13',R5='M0 -12L8 -2L0 8L-8 -2ZM-4 5L-9 13M4 5L9 13',R6='M-4 13V-12L6 -6L-4 0L6 6L-4 12';
Object.assign(SKART,{
  // ---- Bulwark ----
  shieldcharge(k){k.speed([[7,22,12],[5,32,11],[7,42,12]],'#fff');k.at(37,33,-8,1.12,()=>{k.shield('#8fb4ea','#2c4a86');k.at(0,-1,0,.42,()=>k.star(20));});k.burst(54,22,3,9,6,'#ffc040');},
  ironbody(k){k.at(32,33,0,1.2,()=>{k.s('M-9 -17Q0 -11 9 -17L18 -12L15 -1L12 -2L11 18Q0 22 -11 18L-12 -2L-15 -1L-18 -12Z','#eef3fa','#66758f');k.l('M0 -13V19M-10 4Q0 9 10 4M-10 11Q0 16 10 11','rgba(30,40,70,.5)',1.6);k.at(0,-4,0,.26,()=>k.star(20));});},
  warcry(k){k.at(26,34,24,1.05,()=>{k.s('M-5 18L-3 2Q-4 -10 -16 -17L16 -17Q4 -10 3 2L5 18Z','#ffe6a0','#b0702a');k.l('M-15 -17Q0 -11 15 -17','#7a4418',2);k.s('M-6 10h12v5h-12Z','#c8463a','#7a1f22',{line:3});});k.ring(40,24,8,8,'#fff2c0',2.6,-85,35);k.ring(40,24,15,15,'#ffcf6a',2.6,-80,28);},
  unbreakable(k){k.glow(32,32,26,'#ffe9a8',.5);k.at(32,33,0,1.22,()=>k.shield('#ffe08a','#b8741c','#f2f6ff'));k.at(32,32,0,.78,()=>k.castle());},
  // ---- Ravager ----
  rendingblow(k){k.glow(32,32,24,'#ff5a4a',.5);k.at(32,32,10,1.12,()=>k.claws(['#ffe2d8','#e8302a']));k.dot(17,50,2.4,'#ff5a4a',1);k.dot(48,49,3,'#ff5a4a',1);},
  frenzy(k){k.at(32,36,0,1.22,()=>k.flame('#ff7a4a','#a81418','#ffb04a'));k.s('M19 33L29 38L20 41Z','#fff','#fff0c0',{line:2.6,rim:0});k.s('M45 33L35 38L44 41Z','#fff','#fff0c0',{line:2.6,rim:0});k.l('M24 49L28 46L32 49L36 46L40 49','#2a0e10',2.6);},
  rampage(k){k.swing(32,33,28,180,350,9,'#ff5a3a','#ffe9c8');k.swing(32,33,28,0,170,9,'#ff5a3a','#ffe9c8');k.at(31,33,-40,1,()=>{k.g.scale(-1,1);k.axe('#ffe6dc','#b04a3a');});k.at(33,33,40,1,()=>k.axe('#ffe6dc','#b04a3a'));},
  bloodlust(k){k.at(32,33,0,1.4,()=>k.drop('#ff8a7a','#a80f22'));k.at(32,36,0,.55,()=>k.skull('#fff','#ffc8b8','#7a0a18'));k.l('M50 18V28M50 18L46 22M50 18L54 22','#ffd060',2.6,1);},
  // ---- Stormcaller ----
  glaciallance(k){k.speed([[8,45,10],[12,52,9]],'#d8f4ff');k.at(33,31,45,1.02,()=>k.lance('#ffffff','#4aa8ec'));k.spark(48,43,6);k.spark(20,20,5);},
  cinderfall(k){k.ring(27,54,18,4,'#ffc060',2.4);k.at(47,17,215,.5,()=>{k.g.rotate(Math.PI);k.flame();});k.at(17,17,35,.42,()=>k.flame());k.at(29,34,35,1.05,()=>k.flame());},
  haste(k){k.at(35,33,0,1.12,()=>k.clock());k.speed([[5,24,9],[3,33,9],[6,42,9]],'#fff6c8');k.at(18,17,0,.6,()=>k.wing());},
  elemmastery(k){k.ring(32,32,21,21,'#ffffff',1.6);k.at(32,14.5,0,.52,()=>k.flame());k.at(49,40,0,.62,()=>k.drop('#b8e4ff','#2a68d8'));k.at(15,41,10,.55,()=>k.bolt());k.at(32,34,0,.62,()=>k.gem('#ffffff','#b88aff'));},
  chainlightning(k){k.g.save();k.g.shadowColor='#d8c0ff';k.g.shadowBlur=9;k.l('M12 16L25 25L19 31L37 34L31 41L51 49','#fff2a0',5,1);k.g.restore();k.l('M12 16L25 25L19 31L37 34L31 41L51 49','#fff',1.6);for(const [x,y] of [[12,16],[34,36],[51,49]])k.burst(x,y,3.4,8,6,'#b48aff');},
  // ---- Hexweaver ----
  shadowlance(k){k.glow(36,28,24,'#b06aff',.8);k.at(33,31,45,1.05,()=>k.lance('#c89aff','#2a0f4a'));k.l('M10 42Q20 38 24 46M16 54Q25 51 29 57','#d8b0ff',2.4);},
  hushfield(k){k.ring(32,46,24,9,'#c89aff',2.6);k.at(32,29,0,1.02,()=>{k.s('M-15 -13Q0 -21 15 -13Q21 -2 14 8Q5 13 -3 11L-10 18L-9 9Q-20 2 -15 -13Z','#f6eeff','#a88ad8');k.l('M-6 -8L6 4M6 -8L-6 4','#6a2a9a',3.6);});},
  soulsiphon(k){k.glow(32,32,26,'#a45aff',.7);k.at(32,29,0,1.05,()=>k.skull('#f6ecff','#9a7ac8','#4a0f7a'));k.l('M12 22Q6 38 18 50M52 22Q58 38 46 50M25 48Q26 56 32 57Q38 56 39 48','#d0a0ff',2.8);},
  darkpact(k){k.at(32,32,0,1.1,()=>{k.s('M-13 -19h23q4 0 4 4v34h-23q-4 0 -4 -4Z','#f2dcb8','#a87c50');k.l('M-7 -11h14M-7 -5h14M-7 1h9','rgba(80,40,30,.55)',1.8);});k.at(38,43,0,.78,()=>{k.coin('#ff7a8a','#7a0f2a');k.at(0,1,0,.5,()=>k.skull('#ffe0e0','#ffb0b0','#6a0a1a'));});},
  frailty(k){k.at(32,32,0,1.14,()=>k.shield('#a888c8','#3a2058','#cfc0dc'));k.l('M34 11L27 24L38 31L28 41L33 53','#140a1c',4.4);k.l('M34 11L27 24L38 31L28 41L33 53','#ff7ae0',1.6);k.l('M51 40V53M51 53L46 48M51 53L56 48','#ff7a8a',3,1);},
  stasis(k){k.glow(32,32,25,'#c8f0ff',.6);k.at(32,32,0,1.08,()=>k.glass('#b8f0ff','#3a9ae0'));k.a(.55,()=>k.s('M12 24L23 9L43 9L53 25L49 48L33 57L15 48Z','#e8fbff','#6ac0f0',{line:2}));k.spark(47,18,6);},
  // ---- Sharpshooter ----
  piercingshot(k){k.at(40,32,0,1,()=>k.target());k.at(30,33,72,1.12,()=>k.arrow());k.burst(47,28,2,7,6,'#ffd060');},
  volley(k){for(const [x,y,r,s] of [[16,38,12,.66],[48,38,-12,.66],[24,29,6,.8],[40,29,-6,.8]])k.at(x,y,r,s,()=>k.arrow());k.at(32,31,0,1.08,()=>k.arrow('#fff','#6ad06a'));},
  predator(k){k.at(32,33,0,1.2,()=>{k.s('M0 -15L-8 -14L-17 -21L-17 -5Q-18 4 -10 9L-4 18Q0 20 4 18L10 9Q18 4 17 -5L17 -21L8 -14Z','#c8d0de','#454e66');k.s('M-12 -4L-4 0L-10 2Z','#d8ff6a','#8ad02a',{line:2,rim:0});k.s('M12 -4L4 0L10 2Z','#d8ff6a','#8ad02a',{line:2,rim:0});k.s('M-3 11h6L0 15Z','#1a0e14','#1a0e14',{line:0,rim:0});k.l('M0 -8V6','rgba(20,24,40,.35)',2);});},
  rapidfire(k){k.speed([[6,18,9],[4,32,9],[6,46,9]],'#fff');for(const [x,y] of [[36,18],[40,32],[36,46]])k.at(x,y,90,.82,()=>k.arrow());},
  // ---- Wildstalker ----
  toxicfang(k){k.s('M8 24Q14 8 32 8Q50 8 56 24Q50 19 44 24Q38 19 32 23Q26 19 20 24Q14 19 8 24Z','#ff8a9a','#a02a4a');k.s('M12 23Q18 19 24 23Q25 38 18 49Q11 38 12 23Z','#fffef4','#d0c8a0');k.s('M40 23Q46 19 52 23Q53 38 46 49Q39 38 40 23Z','#fffef4','#d0c8a0');k.s('M28 23Q32 21 36 23L32 32Z','#fffef4','#d0c8a0',{line:3});k.at(18,54,0,.4,()=>k.drop('#d8ff7a','#3f9a2c'));k.at(46,54,0,.4,()=>k.drop('#d8ff7a','#3f9a2c'));k.at(32,43,0,.62,()=>k.drop('#d8ff7a','#3f9a2c'));},
  eaglecall(k){k.glow(32,28,25,'#fff0b0',.6);k.at(32,30,0,.92,()=>k.falcon());k.ring(32,50,13,5,'#ffe08a',2.4,200,340);k.ring(32,53,20,8,'#ffe08a',2.4,205,335);},
  // ---- Templar ----
  crusade(k){k.swing(30,36,28,-150,20,10,'#ffd34a','#fff');k.at(32,33,36,1.1,()=>k.sword('#fffdf0','#ffcf5a'));k.at(17,20,0,.5,()=>k.cross());},
  holyaegis(k){k.glow(32,32,28,'#fff0a8',.7);k.at(32,33,0,1.26,()=>k.shield('#fff6d8','#e0a83a'));k.at(32,31,0,.72,()=>k.cross('#ff8a7a','#c02a34'));},
  judgment(k){k.s('M27 4L37 4L47 52L17 52Z','#fff8d0','#ffd860',{line:0,rim:0});k.at(34,28,-42,.98,()=>k.hammer('#fff6c8','#e0a030'));k.burst(20,48,4,12,8,'#ffc040');},
  zeal(k){k.at(32,32,0,1.08,()=>k.sun(13,'#fffbe0','#ff8a2a'));k.at(32,32,0,.62,()=>k.fist());},
  // ---- Oracle ----
  sanctuary(k){k.glow(32,38,25,'#c8ffd8',.7);k.s('M10 25L32 9L54 25Z','#ffffff','#a8e0c0');k.s('M9 50h46v6h-46Z','#ffffff','#a8e0c0');for(const x of [14,44])k.s(`M${x} 27h6v22h-6Z`,'#ffffff','#b8e8cc');k.at(32,39,0,.6,()=>k.cross('#ffffff','#6ae0a0'));},
  radiance(k){k.glow(32,32,29,'#fff6c0',.9);k.at(32,32,0,1.12,()=>k.sun(13,'#ffffff','#ffc83a',12));k.spark(32,32,10);},
  divinegrace(k){k.glow(32,32,26,'#c8f0ff',.6);k.at(33,31,32,1.12,()=>{k.s('M0 24Q-3 10 -9 2Q-13 -12 1 -25Q12 -11 8 3Q4 11 0 24Z','#ffffff','#7ac0f0');k.l('M0 23Q1 0 1 -17M0 6L-6 0M1 -2L-7 -8M1 3L6 -3M1 -6L7 -11','rgba(40,90,150,.5)',1.4);});k.spark(16,20,6);k.spark(49,47,5);},
  insight(k){k.s('M32 8L56 50L8 50Z','#dff4ff','#5a9ad8');k.at(32,37,0,.66,()=>k.eye('#8ad8ff','#1f5ab8'));for(const [a,b] of [[14,20],[50,20]])k.spark(a,b,6);},
  // ---- Runeguard ----
  runecleave(k){k.swing(28,38,27,-130,20,9,'#ff7a2a','#fff0c0');k.at(32,33,36,1.12,()=>{k.sword();k.g.save();k.g.shadowColor='#ff6a1a';k.g.shadowBlur=6;k.at(0,-6,0,.55,()=>k.l(R1,'#ff7a2a',3.4));k.g.restore();});},
  hammerquake(k){k.at(32,25,180,1.02,()=>k.hammer());k.l('M8 47L18 45L23 50L32 45L41 50L46 45L56 47','#ffcf6a',3,1);k.l('M12 55L22 53L32 56L43 53L52 55','#ffcf6a',2.4,1);k.at(12,36,-15,.32,()=>k.rock());k.at(52,36,20,.32,()=>k.rock());},
  runeward(k){k.glow(32,32,27,'#8ad8ff',.6);k.at(32,33,0,1.22,()=>k.shield('#4a90c8','#143a66','#c8f0ff'));k.g.save();k.g.shadowColor='#a8f0ff';k.g.shadowBlur=8;k.at(32,31,0,.86,()=>k.l(R2,'#d8fbff',3.6));k.g.restore();},
  runiclore(k){k.at(32,33,0,1.1,()=>{k.s('M-21 -13Q-10 -18 0 -11Q10 -18 21 -13L21 15Q10 10 0 17Q-10 10 -21 15Z','#fff6de','#c8a470');k.l('M0 -10V16','rgba(90,60,30,.6)',1.8);k.at(-10,0,0,.6,()=>k.l(R3,'#5a7ae0',4));k.at(10,0,0,.6,()=>k.l(R4,'#5a7ae0',4));});},
  stormbrand(k){k.glow(34,28,24,'#c8a8ff',.6);k.at(31,33,36,1.12,()=>k.sword('#efe4ff','#7a5ad0'));k.at(45,38,8,.62,()=>k.bolt());k.at(17,21,-14,.48,()=>k.bolt());},
  // ---- Chronomancer ----
  stormmind(k){k.at(31,33,0,1.12,()=>k.s('M-4 -19Q15 -19 14 -3Q14 6 8 10L9 20L-8 20L-8 13L-14 12L-13 5L-17 2L-12 -5Q-13 -18 -4 -19Z','#e8f2ff','#6a8ac8'));k.at(33,25,8,.66,()=>k.bolt());k.ring(33,25,15,13,'#c8e4ff',1.8,200,380);},
  // ---- Falconer ----
  falconstrike(k){k.speed([[6,44,11],[10,51,11]],'#fff0c8');k.at(32,32,-38,.9,()=>k.falcon());k.burst(51,15,3,8,6,'#ffc040');},
  falcondive(k){k.l('M22 6V16M32 4V12M42 6V16','#fff0c8',2.4);k.at(32,31,180,.92,()=>k.falcon());k.ring(32,53,19,5,'#ffcf6a',2.6);},
  keentalon(k){k.at(32,31,0,1.05,()=>SKART.keentalonShape(k));k.spark(50,50,6);},
  // ---- Nightblade ----
  mortalcut(k){k.l('M12 50L52 14','#ff2a4a',8);k.l('M12 50L52 14','#fff',3);k.at(34,32,-48,1.02,()=>k.dagger('#ffe4ea','#c04a6a','#ff9ab0'));k.dot(15,28,2.6,'#ff4a6a',1);k.dot(24,17,2,'#ff4a6a',1);},
  killingintent(k){k.at(32,35,0,1.12,()=>k.hood('#7a2a4a','#260a1a','#ff3a4a'));k.g.save();k.g.shadowColor='#ff2a3a';k.g.shadowBlur=10;k.dot(27.6,33,1.6,'#ffe0e0');k.dot(36.4,33,1.6,'#ffe0e0');k.g.restore();},
  edgemastery(k){k.glow(32,30,23,'#ffc8d8',.5);k.at(32,33,-38,1.12,()=>k.dagger());k.at(32,33,38,1.12,()=>k.dagger());k.spark(32,18,7);},
  fanofblades(k){k.ring(32,32,9,9,'#ff9ab0',2.4);for(let i=0;i<6;i++)k.at(32,32,i*60,1,()=>k.at(0,-17,0,.6,()=>k.dagger('#fff','#c07a90','#ff9ab0')));k.dot(32,32,3.4,'#ff5a7a',1);},
  shadowdouble(k){k.a(.6,()=>k.at(43,31,0,.95,()=>k.hood('#8a6ac8','#3a2468','#d8a8ff')));k.at(26,35,0,1.05,()=>k.hood('#5a4a7c','#1c1230','#ffd0f0'));},
  // ---- Venomancer ----
  miasma(k){k.puff(20,40,11,'#c8f07a','#3f7a2a');k.puff(45,42,11,'#c8f07a','#3f7a2a');k.puff(33,30,15,'#e0ff9a','#4a9030');k.at(33,31,0,.62,()=>k.skull('#f6ffe0','#b8d890','#1f4a14'));},
  venomcoat(k){k.at(33,31,38,1.14,()=>{k.dagger('#e6ffb8','#4aa83a','#c8ff8a');});k.s('M41 10Q53 14 48 26Q45 30 42 26Q41 33 37 31Q35 38 31 34Q29 24 35 17Z','#d8ff6a','#3a9a2a',{line:2.6});k.at(47,42,0,.44,()=>k.drop('#d8ff7a','#3f9a2c'));},
  toxicology(k){k.glow(32,36,24,'#c8ff7a',.5);k.at(32,33,0,1.2,()=>k.flask());k.dot(45,17,2.6,'#d8ff8a',1);k.dot(20,15,2,'#d8ff8a',1);},
  plagueburst(k){k.burst(32,32,15,28,9,'#6ac03a','#f0ffb0');k.at(32,32,0,.92,()=>k.skull('#fbffe8','#a8c880','#1f4a14'));},
  mirage(k){for(const [x,o] of [[17,.3],[25,.5]])k.a(o,()=>k.at(x,33,0,.98,()=>k.hood('#a8d8d0','#3a6a74','#fff')));k.at(38,34,0,1.02,()=>k.hood('#5a8a90','#16323c','#c8ffe8'));},
  // ---- Phantom ----
  ambush(k){k.at(32,25,0,.98,()=>k.moon());k.at(24,42,-52,.9,()=>k.dagger());k.at(41,42,52,.9,()=>k.dagger());},
  // ---- Runesmith ----
  emberwave(k){for(const [x,y,s] of [[14,38,.55],[50,38,.55],[23,31,.72],[41,31,.72],[32,26,.9]])k.at(x,y,0,s,()=>k.flame());k.l('M6 51Q14 43 22 51T38 51T58 49','#ffcf6a',3.4,1);},
  runebrand(k){k.at(31,33,32,1.16,()=>{k.axe('#fff0dc','#b0603a');});k.at(44,23,32,.44,()=>k.l(R6,'#ff6a1a',5,1));k.glow(44,23,10,'#ffb040',.5);},
  // ---- Coinbreaker ----
  coinstrike(k){k.swing(34,36,27,175,320,9,'#ffc83a','#fff');k.at(37,35,-36,.98,()=>k.axe());for(const [x,y,s] of [[17,20,.5],[13,34,.34],[29,12,.34]])k.at(x,y,0,s,()=>k.coin());},
  cartcrash(k){k.speed([[4,24,8],[3,32,8],[5,40,7]],'#fff');k.s('M14 22L49 22L45 41L19 41Z','#d89a5a','#6e4022');k.l('M16 28h32M18 35h28','rgba(50,24,12,.5)',1.6);for(const x of [23,41]){k.dot(x,46,6.4,'#8a5a34',1);k.dot(x,46,2.4,'#ffe08a',1);}k.at(25,18,0,.4,()=>k.coin());k.at(36,17,0,.46,()=>k.coin());k.burst(53,30,3,9,6,'#ff9a3a');},
  jackpot(k){k.glow(32,32,26,'#ffe890',.5);k.at(24,37,-14,1,()=>{k.s('M-13 -13h26v26h-26Z','#ffffff','#d0c8d8');for(const [x,y] of [[-7,-7],[7,-7],[0,0],[-7,7],[7,7]])k.dot(x,y,2.4,'#d8303a');});k.at(44,25,18,.72,()=>{k.s('M-13 -13h26v26h-26Z','#ffe07a','#d08a1a');k.dot(0,0,4,'#7a2a1a');});k.spark(49,47,6);k.spark(17,14,5);},
  goldenguard(k){k.at(32,33,0,1.24,()=>k.shield('#fff0a0','#d8901c','#fff8d8'));k.at(32,31,0,.62,()=>{k.coin('#fffbe0','#ffc23c');k.at(0,1,0,.5,()=>k.star(20,'#ffb52e','#c0700c'));});},
  bigdeal(k){k.at(32,35,0,1.18,()=>{k.s('M-5 -12Q-19 0 -17 10Q-15 18 0 18Q15 18 17 10Q19 0 5 -12Z','#e0a868','#7a4622');k.s('M-9 -19Q0 -14 9 -19L5 -11L-5 -11Z','#e0a868','#7a4622');k.l('M-6 -11.5h12','#ffe08a',3,1);k.at(0,5,0,.5,()=>k.coin());});k.spark(50,17,7);k.spark(13,22,5);},
  // ---- Aegis Lord ----
  titanslam(k){k.burst(32,48,10,26,10,'#ffb040','#fff6d0');k.at(32,28,180,1.2,()=>{k.fist('#e8edf6','#74839c');});k.at(12,42,-15,.36,()=>k.rock());k.at(52,42,20,.36,()=>k.rock());},
  fortress(k){k.glow(32,32,26,'#ffe9a8',.6);k.at(32,33,0,1.26,()=>k.castle('#fff6dc','#c08a3a'));k.l('M32 11V4','#5a3820',2.4);k.s('M32 3L44 6.5L32 10Z','#ff6a5a','#b02a34',{line:2.4});},
  livingfortress(k){k.at(32,33,0,1.3,()=>k.shield('#a8b8d4','#46567a','#fff0b8'));k.at(32,31,0,.76,()=>k.heart('#ff8a8a','#c01f3a'));},
  aegisnova(k){for(let i=0;i<12;i++)k.at(32,32,i*30,1,()=>k.s('M-2.8 -20L0 -30L2.8 -20Z','#ffffff','#ffd34a',{line:0,rim:0}));k.ring(32,32,22,22,'#fff6c0',2.6);k.at(32,33,0,.95,()=>k.shield('#fff6d8','#e0a83a'));k.spark(32,31,10);},
  // ---- Warbringer ----
  cataclysm(k){k.glow(32,44,24,'#ff7a2a',.8);k.s('M5 40L22 36L28 46L22 62L4 62Z','#b08a68','#4a3020');k.s('M59 40L42 36L35 45L42 62L60 62Z','#b08a68','#4a3020');k.at(32,33,0,.92,()=>k.flame());k.at(14,23,-20,.42,()=>k.rock());k.at(50,22,25,.42,()=>k.rock());},
  bloodthirst(k){k.at(31,31,34,1.14,()=>k.sword('#ffe0dc','#c8323c','#ffb0a0'));k.at(47,40,0,.62,()=>k.drop('#ff8a7a','#a80f22'));k.at(39,51,0,.42,()=>k.drop('#ff8a7a','#a80f22'));k.at(17,22,0,.36,()=>k.drop('#ff8a7a','#a80f22'));},
  execution(k){k.at(32,24,0,1,()=>{k.g.rotate(Math.PI);k.at(0,2,0,1,()=>k.axe('#fff','#8a94ac'));});k.at(32,46,0,.6,()=>k.skull());k.swing(34,30,26,-80,30,6,'#ff4a4a','#fff');},
  ruinbreaker(k){k.burst(41,42,7,20,9,'#ff7a2a','#fff0b0');k.at(29,29,132,1.12,()=>k.hammer('#ffe0d0','#a84a38'));k.at(53,24,20,.36,()=>k.rock());k.at(22,53,-15,.36,()=>k.rock());},
  // ---- Tempest Sage ----
  thunderlance(k){k.glow(38,26,24,'#e8d8ff',.8);k.at(33,31,45,1.05,()=>k.lance('#fffbd0','#ffb52e'));k.l('M14 27L22 33L17 37L26 44M40 45L36 51L43 53L39 59','#d8c0ff',2.6,1);},
  meteor(k){k.l('M56 6L38 24M47 5L32 20M59 17L43 31','#ffb050',4);k.glow(27,37,24,'#ff9a30',.8);k.at(26,38,0,1.2,()=>{k.s('M-13 2Q-14 -12 0 -14Q14 -13 14 1Q12 14 -1 14Q-12 13 -13 2Z','#ffb060','#8a2418');k.dot(-4,-4,3.4,'rgba(90,20,14,.55)');k.dot(5,4,2.6,'rgba(90,20,14,.55)');k.dot(-3,7,1.8,'rgba(90,20,14,.55)');});},
  tempest(k){k.at(32,33,0,1.1,()=>{k.s('M-20 -17Q0 -25 20 -17Q22 -11 14 -9Q17 -4 9 -2Q12 3 5 5Q7 10 2 12L-1 21Q-6 12 -3 9Q-10 7 -7 2Q-15 0 -11 -6Q-21 -9 -20 -17Z','#e8fbff','#4a90b8');k.l('M-15 -15Q0 -10 15 -15M-8 -4Q0 -1 8 -5M-4 6Q0 8 4 5','rgba(30,70,110,.5)',1.8);});k.at(49,39,8,.46,()=>k.bolt());k.at(14,41,-8,.46,()=>k.bolt());},
  timestop(k){k.glow(32,32,27,'#c8e8ff',.6);k.at(32,32,0,1.22,()=>k.clock('#e8f8ff'));k.s('M23 25h6v15h-6ZM35 25h6v15h-6Z','#5ab8ff','#1f5ab8',{line:3.4});},
  // ---- Voidcaller ----
  lifedrain(k){k.at(42,24,0,.92,()=>k.heart('#ff8ab0','#8a1250'));k.l('M36 33Q22 34 24 44Q26 53 13 54M42 38Q32 42 33 49Q33 56 24 58','#ff7ac0',3);k.at(15,26,0,.5,()=>k.skull('#f6ecff','#9a7ac8','#4a0f7a'));},
  voidrift(k){k.glow(32,32,28,'#b06aff',.7);k.s('M34 5Q41 18 38 27Q47 33 37 42Q38 52 30 60Q24 47 27 39Q17 31 27 23Q26 13 34 5Z','#1a0530','#05010c',{ink:'#e0a8ff',line:4.6,rim:0});k.spark(32,31,5,'#f0d0ff');for(const [x,y] of [[13,19],[51,46],[50,16],[14,46]])k.at(x,y,x,.24,()=>k.gem('#e8c8ff','#6a2ab0'));},
  eternity(k){k.g.save();k.g.shadowColor='#c88aff';k.g.shadowBlur=9;const d='M32 32Q22 17 14 24Q6 32 14 40Q22 47 32 32Q42 17 50 24Q58 32 50 40Q42 47 32 32Z';k.l(d,'#e8c0ff',6.4,1);k.g.restore();k.l(d,'#ffffff',1.8);k.spark(32,14,6);k.spark(32,50,6);},
  eventhorizon(k){k.at(32,32,0,1.05,()=>k.vortex('#d89aff','#ff9ae0'));k.g.save();k.g.shadowColor='#ffd0ff';k.g.shadowBlur=10;k.dot(32,32,10.5,'#ffd8ff');k.g.restore();k.dot(32,32,9,'#08020f');},
  // ---- Deadeye ----
  headshot(k){k.at(32,34,0,1.12,()=>k.skull());k.l('M32 6V16M32 50V60M5 32H14M50 32H59','#ff5a4a',3,1);k.ring(32,32,22,22,'#ff6a5a',2.6);k.at(32,28,0,.3,()=>k.target());},
  arrowstorm(k){k.puff(32,15,14,'#b8c0d4','#444e68');for(const [x,y,s] of [[13,37,.62],[51,37,.62],[23,43,.76],[42,43,.76]])k.at(x,y,186,s,()=>k.arrow());k.at(32,38,180,.86,()=>k.arrow('#fff','#ffc23c'));},
  alphainstinct(k){k.glow(32,32,25,'#ffe9a0',.5);k.at(32,34,0,1.18,()=>k.paw('#ffe6a8','#a86a24'));k.at(32,15,0,.5,()=>k.crown());},
  horizonshot(k){k.s('M4 40h56v24h-56Z','#ffb060','#a83a3a',{line:0,rim:0});k.at(32,40,0,.95,()=>k.s('M-14 0a14 14 0 0 1 28 0Z','#fffbd8','#ffab2e'));k.l('M5 41h54','#5a1f2a',2.6);k.at(33,27,72,1.05,()=>k.arrow());k.speed([[5,36,8]],'#fff');},
  // ---- Beastlord ----
  savagevolley(k){k.at(32,34,8,1,()=>k.claws(['#f0ffd0','#4a9a2a']));k.at(20,28,192,.76,()=>k.arrow('#fff','#8ad04a'));k.at(44,28,168,.76,()=>k.arrow('#fff','#8ad04a'));},
  skydominion(k){k.puff(17,48,9,'#ffffff','#a8c4e0');k.puff(48,49,9,'#ffffff','#a8c4e0');k.glow(32,28,24,'#fff4c0',.7);k.at(32,33,0,.92,()=>k.falcon('#ffe6a8','#b87a2a'));k.at(32,11,0,.44,()=>k.crown());},
  talonstorm(k){k.ring(32,33,25,10,'#ffe0a0',2.6,10,190);k.at(24,28,-16,.72,()=>SKART.keentalonShape(k));k.at(43,39,20,.72,()=>SKART.keentalonShape(k));k.swing(32,32,28,200,330,6,'#ffc860','#fff');},
  // ---- Dawnknight ----
  dawnbreaker(k){k.at(32,42,0,1.2,()=>k.sun(13,'#fffbd8','#ff8a2a',14));k.at(32,31,0,1.12,()=>k.sword('#ffffff','#ffd060'));},
  radiantsoul(k){k.glow(32,32,28,'#fff0a8',.9);k.at(32,33,0,1.25,()=>k.flame('#ffffff','#ffd04a','#fffef0'));k.at(32,41,0,.34,()=>k.heart('#ff9a8a','#e0404a'));k.spark(50,18,6);k.spark(14,22,5);},
  solarjudgment(k){k.at(43,21,0,.72,()=>k.sun(13,'#fffbd8','#ff9a2a',12));k.at(28,37,38,1.02,()=>k.mace('#fff6c8','#e09a2a'));k.swing(28,40,26,-140,-60,5,'#ffd34a','#fff');},
  lastbreath(k){k.burst(33,31,17,29,11,'#ffc23c','#fffbe0');k.at(32,33,0,1.1,()=>k.fist('#fff0c8','#e8902a'));for(let i=0;i<5;i++)k.dot(14+i*9,54-Math.abs(i-2)*-1-2,2.4,'#aef6ff',1);},
  // ---- Starseer ----
  starfall(k){for(const [x,y,s] of [[18,23,.42],[47,20,.5],[30,40,.98]]){k.l(`M${x+3} ${y-4}L${x+17*s+6} ${y-26*s-6}`,'#d8ecff',5*s+1);k.at(x,y,-12,s,()=>k.star(20,'#ffffff','#ffd24a'));}k.ring(30,56,16,3.4,'#e8f4ff',2);},
  resurgence(k){k.glow(32,32,27,'#a8ffd8',.7);k.at(32,34,0,1.12,()=>k.heart('#c8ffe8','#1faa84'));k.l('M32 46V26M32 25L24 33M32 25L40 33','#ffffff',4.4,1);k.ring(32,52,20,5,'#c8ffe8',2.4);},
  astralgrace(k){k.glow(32,32,25,'#d0e0ff',.5);k.at(30,33,0,1.16,()=>k.moon('#ffffff','#9ab0f0'));k.at(43,28,8,.56,()=>k.star(20));k.spark(49,46,5);k.spark(39,13,4);},
  constellation(k){const p=[[12,24],[23,15],[34,25],[30,39],[46,45],[53,29]];k.l('M'+p.map(a=>a.join(' ')).join('L')+'L34 25','rgba(190,225,255,.85)',2);p.forEach(([x,y],i)=>k.at(x,y,i*13,i===2?.52:.34,()=>k.star(20,'#ffffff',i===2?'#ffd24a':'#8ac8ff')));},
  revive(k){k.s('M26 4L38 4L46 56L18 56Z','#fffce8','#ffe49a',{line:0,rim:0});k.at(46,35,0,.92,()=>k.wing('#ffffff','#e8d59a'));k.at(18,35,0,.92,()=>{k.g.scale(-1,1);k.wing('#ffffff','#e8d59a');});k.at(32,36,0,.8,()=>k.cross('#fffef4','#ffc84a'));k.ring(32,12,9,3.2,'#ffe27a',3);},
  // ---- Runelord ----
  worldrune(k){k.ring(32,46,24,9,'#ffc860',2.8);k.ring(32,46,16,5.6,'#ffe9b0',1.8);k.at(32,30,0,1.12,()=>k.rune(R5,'#ffb52e'));},
  elementalavatar(k){k.at(32,35,0,1.02,()=>k.s('M0 -20Q8 -20 8 -12Q8 -7 5 -5Q15 -3 17 14L11 15L9 6L9 22L-9 22L-9 6L-11 15L-17 14Q-15 -3 -5 -5Q-8 -7 -8 -12Q-8 -20 0 -20Z','#fff0d8','#d8743a'));k.at(13,21,-10,.44,()=>k.flame());k.at(51,21,10,.5,()=>k.drop('#b8e4ff','#2a68d8'));k.at(32,34,0,.42,()=>k.gem('#ffffff','#7ae0c8'));k.at(51,47,8,.4,()=>k.bolt());k.at(13,47,-8,.38,()=>k.rock());},
  // ---- Skywarden ----
  apexhunter(k){k.at(32,33,0,1.24,()=>k.target());k.at(32,32,0,.82,()=>k.falcon('#ffe6a8','#b87a2a'));},
  skyfall(k){k.l('M20 4L27 22M32 2V18M44 4L37 22','#fff0c0',3.4);k.glow(32,38,22,'#ffb040',.7);k.at(32,33,180,.94,()=>k.falcon('#ffd890','#c05a24'));k.burst(32,55,5,13,8,'#ff9a3a');},
  // ---- Forgemaster ----
  moltencore(k){k.s('M12 14L48 14L44 29Q42 34 30 34Q18 34 16 29Z','#8a94ac','#30384e');k.s('M14 13Q30 7 46 13Q30 20 14 13Z','#fffbd0','#ff9a2a',{line:2.6});k.s('M44 17Q52 18 50 30Q49 42 42 45L36 45Q43 37 42 28Z','#fff6b0','#ff6a1a',{line:3});k.at(36,50,0,1,()=>k.s('M-17 0Q-10 -7 0 -5Q12 -7 17 0Q12 7 0 6Q-12 7 -17 0Z','#fff0a0','#ff5a1a'));},
  masterwork(k){k.glow(32,32,26,'#ffe9a8',.6);k.at(31,33,32,1.16,()=>k.axe('#fffbe0','#e0a03a'));k.spark(47,17,9);k.spark(18,20,5);k.spark(46,47,5);},
  meteorhammer(k){k.l('M8 7L24 23M18 4L31 18M4 18L18 31','#ffb050',4);k.glow(39,39,22,'#ff8a2a',.8);k.at(35,35,135,1.08,()=>k.hammer('#ffd0a0','#c0401a'));k.burst(50,50,4,11,7,'#ffc040');},
  // ---- Goldlord ----
  goldrain(k){for(const [x,y,s] of [[17,16,.52],[45,14,.46],[31,24,.66],[14,37,.42],[49,34,.5]]){k.l(`M${x} ${y-12*s-9}V${y-12*s-3}`,'#fff0a8',2);k.at(x,y,0,s,()=>k.coin());}k.s('M10 57Q14 47 24 48Q32 41 41 48Q51 47 55 57Z','#ffe888','#c8821a');k.at(32,48,0,.4,()=>k.coin());},
  midastouch(k){k.glow(32,30,26,'#ffe890',.7);k.at(30,36,14,1.1,()=>{k.s('M-10 20L-10 3L-15 -3Q-16 -7 -12 -7L-7 -3L-7 -17Q-5 -20 -2.6 -17L-2 -6L-1 -21Q1 -24 3 -21L3 -6L5 -18Q8 -20 9 -17L8 -4L11 -11Q14 -12 14 -8L11 8L9 20Z','#fff6b8','#d8901c');});k.spark(47,16,8);k.spark(14,20,5);k.spark(51,40,5);},
  royalhaul(k){k.at(32,41,0,1.02,()=>{k.s('M-20 -7h40v20h-40Z','#c8783a','#5e2f18');k.l('M-20 1h40','#ffe08a',2.6,1);k.s('M-4 -3h8v8h-8Z','#fff0a0','#d18a1a',{line:2.6});});for(const x of [20,32,44])k.at(x,33,0,.4,()=>k.coin());k.at(32,18,0,.92,()=>k.crown());},
  fortuneblade(k){k.glow(34,28,25,'#ffe890',.6);k.at(31,34,34,1.14,()=>k.sword('#fff8c8','#e8a82a','#ff9a8a'));for(const r of [0,90,180,270])k.at(47,43,r,.5,()=>k.s('M0 -1Q-13 -6 -9 -14Q-5 -19 0 -14Q5 -19 9 -14Q13 -6 0 -1Z','#b8f58a','#2f8a3c'));k.spark(16,20,6);},
  // ---- Soulreaper ----
  deathmark(k){k.glow(32,32,26,'#ff2a4a',.6);k.ring(32,32,22,22,'#ff6a7a',3);k.l('M16 16L48 48M48 16L16 48','#ff4a5a',4,1);k.at(32,32,0,.88,()=>k.skull('#fff','#e0a8b0','#7a0a1c'));},
  reapersharvest(k){k.swing(34,38,29,170,345,11,'#ff4a6a','#fff');k.at(37,34,8,1.1,()=>k.scythe());k.dot(16,46,2.4,'#ff5a7a',1);k.dot(23,53,2,'#ff5a7a',1);},
  assassinsedge(k){k.at(32,37,0,1.05,()=>k.hood('#6a3a5c','#200c20','#ff5a7a'));k.at(32,41,90,.98,()=>k.dagger('#fff','#c07a98','#ff9ab0'));},
  eclipseveil(k){k.g.save();k.g.shadowColor='#ffb0f0';k.g.shadowBlur=14;k.dot(32,31,19,'#ffe0c0');k.g.restore();k.dot(34,32,17,'#150a26');k.spark(17,21,8);k.l('M8 50Q20 42 32 50T56 48','#b89af0',3,1);},
  // ---- Plaguelord ----
  deathbloom(k){k.l('M32 38Q34 50 28 60','#3f7a2a',4,1);for(let i=0;i<6;i++)k.at(32,29,i*60,1,()=>k.s('M0 -4Q-10 -12 0 -23Q10 -12 0 -4Z','#e8a8ff','#7a2a9a'));k.at(32,29,0,.54,()=>k.skull('#f6ffe0','#b8d890','#1f4a14'));},
  pestilence(k){k.at(32,34,0,1.02,()=>{for(const s of [-1,1]){k.l(`M${s*8} -4L${s*19} -11M${s*9} 4L${s*21} 4M${s*8} 11L${s*18} 19`,'#3a5a1a',2.8,1);}k.s('M0 -9Q12 -7 12 7Q10 21 0 21Q-10 21 -12 7Q-12 -7 0 -9Z','#d0f07a','#3f7a22');k.l('M0 -8V20','rgba(30,50,10,.6)',1.8);k.s('M-7 -8Q-7 -17 0 -17Q7 -17 7 -8Q0 -5 -7 -8Z','#8ab04a','#2c4a18');k.dot(-3,-11.4,1.5,'#ff5a4a');k.dot(3,-11.4,1.5,'#ff5a4a');for(const [x,y] of [[-5.4,4],[5.4,4],[-4.6,13],[4.6,13]])k.dot(x,y,2,'rgba(40,70,20,.6)');});},
  virulence(k){k.glow(32,32,26,'#c8ff6a',.5);for(let i=0;i<8;i++)k.at(32,32,i*45,1,()=>{k.l('M0 -13V-21','#5a9a2a',3.4,1);k.dot(0,-23,3.2,'#d8ff7a',1);});k.at(32,32,0,1,()=>k.s('M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z','#d8ff8a','#3a8a2a'));k.dot(27,28,3.2,'rgba(30,70,20,.55)');k.dot(37,31,2.4,'rgba(30,70,20,.55)');k.dot(31,38,2.8,'rgba(30,70,20,.55)');},
  blightnova(k){k.ring(32,32,25,25,'#b8f06a',2.6);k.at(32,32,0,1.05,()=>k.vortex('#d8ff7a','#5aa82a'));k.burst(32,32,6,14,8,'#7ad03a','#fbffd8');k.at(32,32,0,.4,()=>k.skull('#fff','#d8f0b0','#1f4a14'));},
  // ---- Umbral Dancer ----
  nightwaltz(k){k.at(24,24,0,.74,()=>k.moon());k.swing(34,36,27,20,170,7,'#a87aff','#fff');k.at(40,30,32,.88,()=>k.dagger());k.at(29,41,-118,.88,()=>k.dagger());},
  nightveil(k){k.at(32,34,0,1.18,()=>k.hood('#4a3a78','#140c2a','#c8a8ff'));k.a(.75,()=>k.s('M4 44Q18 34 32 43T60 41L60 64L4 64Z','#8a72c8','#2a1c4a',{line:0}));k.spark(49,16,6);k.spark(15,20,4);},
  // ---- movement ----
  shadowhop(k){k.a(.4,()=>k.at(18,42,0,.66,()=>k.hood()));k.l('M18 30Q30 8 42 24','#d8b0ff',3);k.at(43,33,0,.92,()=>k.hood('#7a68a8','#231838','#ffd0f0'));},
  shadowswap(k){k.at(22,34,0,.76,()=>k.hood('#8a78c0','#2a1c48','#ffd0f0'));k.at(43,34,0,.76,()=>k.hood('#3a2c5a','#0f0820','#c88aff'));k.l('M17 14Q32 4 46 13M47 14L39 14M47 14L46 6M47 53Q32 62 18 53M17 52L25 52M17 52L18 60','#e8d0ff',2.8,1);},
  blink(k){k.ring(18,46,11,5,'#a8c8ff',2.4);k.l('M20 42L26 34M27 45L33 36','#c8e0ff',2.4);k.glow(40,26,20,'#a8d0ff',.9);k.spark(40,26,18,'#ffffff');k.spark(20,20,5);k.spark(52,46,6);},
  backflip(k){k.ring(32,33,21,19,'#d8ffb8',3.4,-60,190);k.s('M9 34L17 23L23 36Z','#f0ffe0','#6ac04a',{line:3});k.at(36,35,-14,.86,()=>k.boot('#8fd07a','#2e6a3c'));},
  guardswap(k){k.at(32,33,0,.96,()=>k.shield('#8fb4ea','#2c4a86'));k.l('M10 26Q14 9 32 8M10 27L6 19M10 27L17 21M54 38Q50 56 32 57M54 37L58 45M54 37L47 43','#fff0b8',3.2,1);},
  hammerleap(k){k.l('M9 50Q14 12 40 13','#ffd9a0',3.4);k.at(40,28,150,.98,()=>k.hammer());k.burst(44,53,4,12,7,'#ffb040');}
});}
// one bird's foot, used twice in Talon Storm (not a skill: not listed)
Object.defineProperty(SKART,'keentalonShape',{enumerable:false,value:k=>{const toe=(r,l)=>k.at(0,-2,r,1,()=>{k.s(`M-4 0L4 0L3.4 ${l}L-3.4 ${l}Z`,'#ffdc8a','#c88a2c');k.s(`M-4 ${l-1}Q0 ${l-4} 4 ${l-1}Q4 ${l+7} -1 ${l+12}Q-1 ${l+5} -4 ${l-1}Z`,'#6a5a78','#1a1024');});
  toe(48,13);toe(-48,13);toe(0,14);k.s('M-5.4 -24h10.8L6 -4Q0 3 -6 -4Z','#ffdc8a','#c88a2c');k.l('M-3 -18h6M-3 -12h6','rgba(110,60,20,.55)',1.6);}});
