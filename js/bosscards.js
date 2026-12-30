"use strict";
/* ================= every boss card its own special power (v2.3.86, user request) =================
   Boss sigils used to share three abilities (Last Stand, Giant Slayer, Ambush) and fifteen had only stats, so many
   boss cards felt the same. Now each boss sigil keeps its stat line and gets one power no other card has, themed on
   its boss. A Radiant twin's power is 1.5x as strong. Two copies of the same card add up (to 2x at most).
   Damage powers work on monsters only, not in player fights. */
const BCT=()=>typeof LANG!=='undefined'&&LANG==='th';
const BC={
  hopperchief:['Lucky Leap','กระโดดโชคดี','10% chance a hit on you misses: you hop away (every 4s).','10% ที่การโจมตีใส่คุณจะพลาด: คุณกระโดดหลบ (ทุก 4 วินาที)'],
  hornback:['Stubborn Hide','หนังดื้อ','Standing still for 1s: take 12% less damage.','ยืนนิ่ง 1 วินาที: รับความเสียหายน้อยลง 12%'],
  woolhorn:['Fluffy Cushion','เบาะขนฟู','A hit for more than 15% of your Max HP is cut by 30%.','การโจมตีที่แรงเกิน 15% ของ HP สูงสุดจะเบาลง 30%'],
  grandscarecrow:['Fright','ขวัญผวา','12% chance on hit: the monster is scared and knocked back.','12% ที่โจมตีแล้วมอนสเตอร์จะตกใจและกระเด็นถอยหลัง'],
  bramblewarden:['Bark Guard','เกราะเปลือกไม้','Each hit you take: +4 DEF for 5s, up to 5 times.','ทุกครั้งที่โดนตี: DEF +4 นาน 5 วินาที ซ้อนได้ 5 ครั้ง'],
  lupealpha:['Pack Howl','หอนเรียกฝูง','A kill: +15% attack speed for 6s.','ฆ่าได้: ความเร็วโจมตี +15% นาน 6 วินาที'],
  mistmother:['Mist Veil','ม่านหมอก','When hit, mist wraps you: +25 FLEE for 3s (every 8s).','เมื่อโดนตี หมอกห่อตัวคุณ: FLEE +25 นาน 3 วินาที (ทุก 8 วินาที)'],
  marshhag:['Hex','คำสาป','10% chance on hit: the monster is hexed and takes 20% more damage from everyone for 4s.','10% ที่โจมตีแล้วมอนสเตอร์ถูกสาป รับความเสียหายจากทุกคนเพิ่ม 20% นาน 4 วินาที'],
  harvestmatron:['Bountiful Harvest','เก็บเกี่ยวล้นหลาม','10% chance a kill gives its EXP twice.','10% ที่ฆ่าแล้วได้ EXP สองเท่า'],
  thornmother:["Mother's Bloom",'ดอกไม้แห่งแม่','Hit while under 50% HP: a bloom heals 15% Max HP (every 20s).','โดนตีตอน HP ต่ำกว่า 50%: ดอกไม้ฟื้น HP 15% (ทุก 20 วินาที)'],
  glenkeeper:['Glen Stride','ก้าวแห่งหุบเขา','A kill: +30% move speed for 3s.','ฆ่าได้: ความเร็วเดิน +30% นาน 3 วินาที'],
  gnarledelder:["Elder's Wisdom",'ปัญญาผู้เฒ่า','Skills give back 15% of their SP.','สกิลคืน SP 15% ของที่ใช้'],
  gnarlroot:['Deep Roots','รากลึก','Standing still: heal 1% Max HP every second.','ยืนนิ่ง: ฟื้น HP 1% ทุกวินาที'],
  scarabqueen:['Carapace','กระดองแข็ง','Every 10s a shell blocks the next hit completely.','ทุก 10 วินาที กระดองกันการโจมตีครั้งถัดไปได้ทั้งหมด'],
  antlerking:['Crown of Antlers','มงกุฎเขากวาง','Every 4th hit you land is a goring blow: +40% damage.','ทุกการโจมตีครั้งที่ 4 เป็นการขวิด: ความเสียหาย +40%'],
  skyclaw:["Roc's Eye",'ตานกยักษ์','+15% damage to monsters more than 120px away.','ความเสียหาย +15% ต่อมอนสเตอร์ที่ห่างเกิน 120px'],
  dunetyrant:['Sandstorm Swing','เหวี่ยงพายุทราย','Every 5th normal attack sends a sand wave: 200% ATK to all within 70px of the target.','การโจมตีปกติครั้งที่ 5 ปล่อยคลื่นทราย: 200% ATK ใส่ทุกตัวในระยะ 70px รอบเป้า'],
  fallenpaladin:['Last Oath','คำสาบานสุดท้าย','A hit that would kill you leaves you at 1 HP, unhurt for 1.5s (every 120s).','การโจมตีที่จะทำให้ตายจะเหลือ HP 1 และไม่โดนเจ็บ 1.5 วินาที (ทุก 120 วินาที)'],
  gloomking:['Spore Burst','สปอร์ระเบิด','25% chance a skill bursts spores on the target: 150% ATK (Shadow) to all within 80px.','25% ที่สกิลจะปล่อยสปอร์ใส่เป้า: 150% ATK (มืด) ใส่ทุกตัวในระยะ 80px'],
  canyontyrant:['Rockslide','หินถล่ม','15% chance when a monster hits you: rocks fall on it for 120% ATK and stun it 1s.','15% เมื่อมอนสเตอร์ตีคุณ: หินหล่นใส่ 120% ATK และมึน 1 วินาที'],
  warlord:['War Cry','เสียงคำรามศึก','Every 10 hits you take: a roar gives +25% ATK for 6s.','โดนตีครบ 10 ครั้ง: คำรามได้ ATK +25% นาน 6 วินาที'],
  // (v2.3.805, owner's choice of three) the last boss sigil without a power
  gatewarden:['Hold the Gate','ปิดประตู','Each monster within 100px of you: 3% less damage taken, up to 5 of them (15%).','มอนสเตอร์ทุกตัวในระยะ 100px: รับความเสียหายน้อยลงตัวละ 3% นับได้ 5 ตัว (15%)'],
  rustforeman:['Overtime','ทำงานล่วงเวลา','Skill cooldowns are 10% shorter.','คูลดาวน์สกิลสั้นลง 10%'],
  orchidra:['Pollen Bloom','ละอองเกสร','Each skill you cast heals 2% Max HP.','ทุกสกิลที่ใช้ฟื้น HP 2%'],
  frostmatron:['Frostbite Aura','ออร่าน้ำแข็งกัด','Every 3s, monsters within 90px of you are slowed.','ทุก 3 วินาที มอนสเตอร์ในระยะ 90px จะช้าลง'],
  ashcolossus:['Ashfall','ฝนเถ้า','A kill bursts into ash: 100% ATK (Fire) to all within 70px.','ฆ่าได้แล้วระเบิดเป็นเถ้า: 100% ATK (ไฟ) ใส่ทุกตัวในระยะ 70px'],
  rimeheart:['Frozen Heart','หัวใจน้ำแข็ง','Falling under 30% HP freezes every monster within 120px for 2s (every 30s).','HP ต่ำกว่า 30%: แช่แข็งมอนสเตอร์ในระยะ 120px นาน 2 วินาที (ทุก 30 วินาที)'],
  reefmatriarch:['Tidal Mend','คลื่นเยียวยา','Healing you receive is 20% stronger.','การฟื้น HP ที่ได้รับแรงขึ้น 20%'],
  geodecolossus:['Geode Shards','เศษผลึก','20% chance when hit: crystal shards strike up to 3 monsters nearby for 80% ATK each.','20% เมื่อโดนตี: เศษผลึกพุ่งใส่มอนสเตอร์ใกล้ๆ 3 ตัว ตัวละ 80% ATK'],
  mirematriarch:['Mire Venom','พิษบึง','Critical hits poison: 15% of the hit again every second for 3s.','คริติคอลทำให้ติดพิษ: 15% ของดาเมจนั้นทุกวินาที นาน 3 วินาที'],
  leviathan:['Undertow','คลื่นดูด','15% chance when hit: a wave pushes every monster within 100px back (every 5s).','15% เมื่อโดนตี: คลื่นผลักมอนสเตอร์ในระยะ 100px ถอยไป (ทุก 5 วินาที)'],
  hrimfang:['Glacier Breath','ลมหายใจธารน้ำแข็ง','8% chance on hit: the target and all within 60px of it freeze for 1.5s.','8% ที่โจมตีแล้วเป้าและทุกตัวในระยะ 60px แข็งตัว 1.5 วินาที'],
  hollowking:['Soul Harvest','เก็บวิญญาณ','Each kill holds a soul (up to 10): +2% damage per soul. They fade 8s after your last kill.','ฆ่าแล้วเก็บวิญญาณ (สูงสุด 10): ความเสียหาย +2% ต่อดวง หายไปเมื่อไม่ได้ฆ่า 8 วินาที'],
  krakenmatron:['Tentacle Grab','หนวดยักษ์','A skill pulls up to 3 monsters within 150px in to its target (every 6s).','สกิลดึงมอนสเตอร์ในระยะ 150px สูงสุด 3 ตัวเข้าหาเป้า (ทุก 6 วินาที)'],
  barrowqueen:['Grave Toll','ระฆังหลุมศพ','Your hit kills any monster (not a boss) it leaves under 15% HP.','การโจมตีที่ทำให้มอนสเตอร์ (ไม่ใช่บอส) เหลือ HP ต่ำกว่า 15% จะฆ่ามันทันที'],
  paleregent:['Pale Dominion','อาณาจักรซีด','Monsters within 100px of you deal 10% less damage.','มอนสเตอร์ในระยะ 100px ทำความเสียหายน้อยลง 10%'],
  cinderwyrm:['Dragonfire','ไฟมังกร','Your hits set monsters burning: 25% ATK (Fire) every second for 3s.','การโจมตีทำให้มอนสเตอร์ติดไฟ: 25% ATK (ไฟ) ทุกวินาที นาน 3 วินาที'],
  voltaris:['Chain Lightning','สายฟ้าลูกโซ่','12% chance on hit: lightning jumps to 3 monsters nearby for 100% ATK (Wind) each.','12% ที่โจมตีแล้วสายฟ้ากระโดดไปอีก 3 ตัว ตัวละ 100% ATK (ลม)'],
  ignarok:['Molten Core','แกนหลอมเหลว','A melee hit on you erupts lava: 150% ATK (Fire) to all within 80px (every 3s).','โดนตีระยะประชิด: ลาวาปะทุ 150% ATK (ไฟ) ใส่ทุกตัวในระยะ 80px (ทุก 3 วินาที)'],
  astrael:['Falling Star','ดาวตก','Every 10s, your next skill calls a star: 300% ATK (Holy) to all within 100px of the target.','ทุก 10 วินาที สกิลถัดไปเรียกดาวตก: 300% ATK (ศักดิ์สิทธิ์) ใส่ทุกตัวในระยะ 100px รอบเป้า'],
};
const BC_OLD=['lowhp','bossdmg','firstdmg'];
// the cards: strip the shared abilities, mark each with its power (Radiant twins too)
for(const id in BC){for(const it of Object.values(ITEMS)){if(it.type!=='sigil')continue;const mine=it===ITEMS[id+'_sig']||(it.radiant&&it.base===id+'_sig');if(!mine||!it.b)continue;
  for(const k of BC_OLD)delete it.b[k];it.bc=id;it.bcK=it.radiant?1.5:1;
  if(typeof statLabel==='function'){it.txt=Object.entries(it.b).map(([k,v])=>statLabel(k,v)).join(', ');
    it.desc=`Socket into ${/^[aeiou]/.test(it.kind)?'an':'a'} ${it.kind}: ${it.txt}.${it.radiant?' Not dropped by monsters.':''}`;}
  if(!it.radiant&&MOBS[id]&&MOBS[id].sig){MOBS[id].sig.b=it.b;MOBS[id].sig.txt=it.txt;}}}
function bcLine(id){const r=BC[id];return r?(BCT()?`★ ${r[1]}: ${r[3]}`:`★ ${r[0]}: ${r[2]}`):'';}
{const _idBC=itemDesc;itemDesc=function(e){const d=_idBC.apply(this,arguments),it=e&&ITEMS[e.id];return it&&it.bc?`${d} · ${bcLine(it.bc)}${it.bcK>1?(BCT()?' (x1.5)':' (x1.5)'):''}`:d;};}

/* ---- what you wear ---- */
let BCW={};const BCS={t:{},n:{}};// powers worn (id -> strength), timers, counters
function bcSum(){const t={};if(!P||!P.eq)return t;const add=id=>{const it=ITEMS[id];if(it&&it.bc)t[it.bc]=Math.min(2,(t[it.bc]||0)+(it.bcK||1));};
  for(const slot in P.eq){const e=P.eq[slot];if(!e||!ITEMS[e.id])continue;add(e.id);for(const s of e.s||[])if(s)add(s);}return t;}
{const _csBC=computeStats;computeStats=function(){const s=_csBC.apply(this,arguments);try{BCW=bcSum();
  if(s&&BCW.glenkeeper&&BCS.t.stride>now)s.speed=Math.round(s.speed*(1+.3*BCW.glenkeeper));}catch(e){}return s;};}
const bcK=id=>BCW[id]||0;
const BC_TOP15=['woolhorn','scarabqueen','fallenpaladin','rimeheart','frostmatron','barrowqueen'],bcTop=id=>BC_TOP15.includes(id)?1.5:2; // how strong a power can get (these six stop at 1.5x)
const bcReady=(k,cd)=>{if((BCS.t[k]||-99)>now)return false;BCS.t[k]=now+cd;return true;};
const bcRoll=p=>Math.random()<p;
const bcSay=(x,y,en,th,col)=>{if(typeof floatT==='function')floatT(x,y,BCT()?th:en,col,14);};
const bcFoes=(x,y,r,skip)=>mobs.filter(m=>m!==skip&&!m.dead&&!m.dying&&!m.pvp&&Math.hypot(m.x-x,m.y-y)<=r+((m.d&&m.d.size)||0));
let BC_IN=false; // a power's own damage does not set off more powers
function bcHit(m,mult,el){if(!m||m.dead)return;BC_IN=true;try{dealPhys(m,mult,{sure:true,el});}catch(e){}finally{BC_IN=false;}}
function bcRing(x,y,r,col){fx.push({k:'ring',x,y,r,col,t0:now,dur:.4});}
function bcMove(m,x,y){if(typeof canStand==='function'&&!canStand(x,y,8))return;m.x=x;m.y=y;if(m.path)m.path=null;
  if(typeof NET!=='undefined'&&NET.room&&typeof sendHit==='function'&&!m.d.boss)try{sendHit(m,0,0,{mx:Math.round(x),my:Math.round(y)});}catch(e){}}
const bcStill=()=>P&&(now-(BCS.t.moved||0))>=1;

/* ---- your hits ---- */
{const _hmBC=hurtMob;hurtMob=function(m,dmg,crit,kind){
  if(!m||m.dead||!P||m.pvp)return _hmBC.apply(this,arguments);
  // a hex works for everyone's hits
  if(m.hexT>now)dmg=Math.round(dmg*1.2);
  if(BC_IN||!dmg)return _hmBC.call(this,m,dmg,crit,kind);
  let k=1;const d0=m.d||{};
  if(bcK('skyclaw')&&Math.hypot(m.x-P.x,m.y-P.y)>120)k+=.15*bcK('skyclaw');
  if(bcK('antlerking')){BCS.n.gore=(BCS.n.gore||0)+1;if(BCS.n.gore>=4){BCS.n.gore=0;k+=.4*bcK('antlerking');bcSay(m.x,m.y-40,'Gore!','ขวิด!','#e8c070');}}
  if(bcK('hollowking')){if(now-(BCS.t.soul||0)>8)BCS.n.soul=0;if(BCS.n.soul)k+=.02*BCS.n.soul*bcK('hollowking');}
  if(k!==1)dmg=Math.max(1,Math.round(dmg*k));
  if(bcK('barrowqueen')&&!d0.boss&&d0.hp&&m.hp-dmg>0&&m.hp-dmg<d0.hp*.15*Math.min(1.5,bcK('barrowqueen'))){dmg=m.hp;bcSay(m.x,m.y-44,'Toll!','ระฆังมรณะ!','#b8a8e8');}
  const r=_hmBC.call(this,m,dmg,crit,kind);
  try{const up=!m.dead&&!m.dying&&m.hp>0;
    if(up&&bcK('grandscarecrow')&&bcRoll(.12*bcK('grandscarecrow'))&&!d0.boss){const dx=m.x-P.x,dy=m.y-P.y,dd=Math.hypot(dx,dy)||1;bcMove(m,m.x+dx/dd*40,m.y+dy/dd*40);bcSay(m.x,m.y-40,'Boo!','แฮ่!','#ffcf5a');}
    if(up&&bcK('cinderwyrm'))bcBurn(m,.25*bcK('cinderwyrm'));
    if(up&&crit&&bcK('mirematriarch'))bcPoison(m,Math.max(1,Math.round(dmg*.15*bcK('mirematriarch'))));
    if(up&&bcK('marshhag')&&bcRoll(.1*bcK('marshhag'))){m.hexT=now+4;bcSay(m.x,m.y-44,'Hexed!','ถูกสาป!','#c070ff');bcRing(m.x,m.y,22,'#c070ff');}
    if(bcK('hrimfang')&&bcRoll(.08*bcK('hrimfang'))){for(const f of [m,...bcFoes(m.x,m.y,60,m)])if(!f.dead&&typeof ailMob==='function')ailMob(f,'freeze',1.5);bcRing(m.x,m.y,60,'#9fe0ff');bcSay(m.x,m.y-44,'Glacier!','ธารน้ำแข็ง!','#9fe0ff');}
    if(bcK('voltaris')&&bcRoll(.12*bcK('voltaris'))){const n=bcFoes(m.x,m.y,140,m).slice(0,3);let px=m.x,py=m.y;
      for(const f of n){fx.push({k:'chain',x:px,y:py,pts:[{x:px,y:py,h:16},{x:f.x,y:f.y,h:16}],col:'#cfe8ff',t0:now,dur:.3});px=f.x;py=f.y;bcHit(f,1*bcK('voltaris'),'wind');}}
  }catch(e){}
  return r;};}
function bcBurn(m,mult){const was=m.bcBurnT>now;m.bcBurnT=now+3;m.bcBurnM=mult;if(was)return;
  const tick=()=>{if(!m||m.dead||!P||P.dead||now>m.bcBurnT)return;bcHit(m,m.bcBurnM,'fire');fx.push({k:'ring',x:m.x,y:m.y,r:14,col:'#ff8a40',t0:now,dur:.3});setTimeout(tick,1000);};setTimeout(tick,1000);}
function bcPoison(m,amt){for(let i=1;i<=3;i++)setTimeout(()=>{if(!m||m.dead||!P||P.dead)return;BC_IN=true;try{hurtMob(m,amt,false,'phys');}finally{BC_IN=false;}fx.push({k:'ring',x:m.x,y:m.y,r:14,col:'#9be35a',t0:now,dur:.3});},i*1000);}

/* ---- kills ---- */
{const _kmBC=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena,d=m&&m.d,x=m&&m.x,y=m&&m.y;const r=_kmBC.apply(this,arguments);
  if(mine&&P&&!P.dead)try{
    if(bcK('lupealpha'))buff('bc_howl',BCT()?'หอนเรียกฝูง':'Pack Howl',6,{aspd:Math.round(15*bcK('lupealpha'))});
    if(bcK('glenkeeper')){BCS.t.stride=now+3;S=computeStats();}
    if(bcK('harvestmatron')&&d&&bcRoll(.1*bcK('harvestmatron'))&&typeof gainExp==='function'){gainExp(d.exp||0,d.jexp||0);bcSay(x,y-40,'Harvest!','เก็บเกี่ยว!','#ffd84a');}
    if(bcK('ashcolossus')){bcRing(x,y,70,'#ff9a5a');for(const f of bcFoes(x,y,70))bcHit(f,1*bcK('ashcolossus'),'fire');}
    if(bcK('hollowking')){if(now-(BCS.t.soul||0)>8)BCS.n.soul=0;BCS.n.soul=Math.min(10,(BCS.n.soul||0)+1);BCS.t.soul=now;}
  }catch(e){}
  return r;};}

/* ---- normal attacks ---- */
{const _baBC=basicAttack;basicAttack=function(t){const r=_baBC.apply(this,arguments);
  try{if(bcK('dunetyrant')&&t&&!t.pvp&&mobs.includes(t)){BCS.n.sand=(BCS.n.sand||0)+1;if(BCS.n.sand>=5){BCS.n.sand=0;const x=t.x,y=t.y;bcRing(x,y,70,'#e8c890');
    fx.push({k:'ring',x,y,r:40,col:'#c8a060',t0:now,dur:.5});for(const f of [t,...bcFoes(x,y,70,t)])bcHit(f,2*bcK('dunetyrant'),'earth');}}}catch(e){}
  return r;};}

/* ---- skills ---- */
{const _cnBC=castNow;castNow=function(id,l,cost,fn){const sp0=P?P.sp:0;const r=_cnBC.apply(this,arguments);
  try{if(!P||P.dead||!SKILLS[id])return r;const spent=Math.max(0,sp0-P.sp);
    const t=(P.target&&!P.target.dead&&!P.target.pvp&&mobs.includes(P.target))?P.target:bcFoes(P.x,P.y,260).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];
    if(bcK('gnarledelder')&&spent)P.sp=Math.min(S.maxsp,P.sp+Math.round(spent*.15*bcK('gnarledelder')));
    if(bcK('rustforeman')&&P.cd[id]>now)P.cd[id]=now+(P.cd[id]-now)*(1-.1*bcK('rustforeman'));
    if(bcK('orchidra')&&typeof healP==='function')healP(S.maxhp*.02*bcK('orchidra'));
    if(t&&bcK('gloomking')&&bcRoll(.25*bcK('gloomking'))){bcRing(t.x,t.y,80,'#a07ad0');for(const f of [t,...bcFoes(t.x,t.y,80,t)])bcHit(f,1.5*bcK('gloomking'),'shadow');}
    if(t&&bcK('krakenmatron')&&bcReady('kraken',6)){for(const f of bcFoes(t.x,t.y,150,t).filter(f=>!(f.d&&f.d.boss)).slice(0,3)){const dx=t.x-f.x,dy=t.y-f.y,dd=Math.hypot(dx,dy)||1,go=Math.max(0,dd-24);
      fx.push({k:'chain',x:f.x,y:f.y,pts:[{x:f.x,y:f.y,h:10},{x:t.x,y:t.y,h:10}],col:'#7ab8c8',t0:now,dur:.3});bcMove(f,f.x+dx/dd*go,f.y+dy/dd*go);}bcSay(t.x,t.y-44,'Grab!','คว้า!','#7ab8c8');}
    if(t&&bcK('astrael')&&bcReady('star',10)){const x=t.x,y=t.y;if(typeof fxF==='function')fxF({k:'streak',x0:x+40,y0:y-240,x,y,col:'#fff6c0',w:12,dur:.22});
      setTimeout(()=>{if(!P||P.dead)return;bcRing(x,y,100,'#fff2a0');fx.push({k:'pillar',x,y,t0:now,dur:.4});for(const f of bcFoes(x,y,100))bcHit(f,3*bcK('astrael'),'holy');},200);}
  }catch(e){}
  return r;};}

/* ---- hits you take ---- */
const bcGateN=()=>bcK('gatewarden')&&P?Math.min(5,bcFoes(P.x,P.y,100).length):0; // Hold the Gate: how many count now
{const _hpBC=hurtPlayer;hurtPlayer=function(dmg,src){
  if(!P||P.dead)return _hpBC.apply(this,arguments);
  const m=typeof SFX_ATK!=='undefined'?SFX_ATK:null;
  if(BCS.t.oath>now)return; // Last Oath: unhurt for a moment
  if(bcK('hopperchief')&&bcRoll(.1*bcK('hopperchief'))&&bcReady('hop',4)){bcSay(P.x,P.y-44,'Hop!','กระโดด!','#cfe8ff');return;}
  if(bcK('scarabqueen')&&bcReady('shell',10/Math.min(1.5,bcK('scarabqueen')))){bcSay(P.x,P.y-44,'Blocked!','กันได้!','#e8d080');bcRing(P.x,P.y,24,'#e8d080');return;}
  let k=1;
  if(bcK('hornback')&&bcStill())k*=1-.12*bcK('hornback');
  if(bcK('paleregent')&&m&&Math.hypot(m.x-P.x,m.y-P.y)<=100+((m.d&&m.d.size)||0))k*=1-.1*bcK('paleregent');
  {const n=bcGateN();if(n){k*=1-.03*n*bcK('gatewarden');
    if(n>=3&&bcReady('gate',4)){const d=m&&m.x<P.x?-1:1;if(typeof FXK!=='undefined')fx.push({k:'bcGate',x:P.x,y:P.y,o:P,d,t0:now,dur:.8});bcSay(P.x,P.y-76,'Hold!','ปิดประตู!','#ffcf7a');}}}
  if(bcK('woolhorn')&&S&&dmg*(typeof HP_K!=='undefined'?HP_K:1)>S.maxhp*.15)k*=1-.3*Math.min(1.5,bcK('woolhorn'));
  if(k!==1)dmg=Math.max(1,Math.round(dmg*k));
  const HK=(typeof HP_K!=='undefined'?HP_K:1)*(1-((S&&S.dmgred)||0)/100)||1; // what the hit really takes off
  if(bcK('fallenpaladin')&&S&&dmg*HK>=P.hp&&bcReady('oathcd',120/Math.min(1.5,bcK('fallenpaladin')))){
    dmg=Math.max(0,Math.floor((P.hp-1)/HK));BCS.t.oath=now+1.5;bcSay(P.x,P.y-50,'Last Oath!','คำสาบานสุดท้าย!','#ffe27a');bcRing(P.x,P.y,40,'#ffe27a');
    if(dmg<1)return;}
  const hp0=P.hp;const r=_hpBC.call(this,dmg,src);
  try{if(P.dead||P.hp>=hp0)return r;
    if(bcK('thornmother')&&P.hp<S.maxhp*.5&&bcReady('bloom',20)){healP(S.maxhp*.15*bcK('thornmother'));bcRing(P.x,P.y,30,'#9fe08a');}
    if(bcK('rimeheart')&&P.hp<S.maxhp*.3&&bcReady('rime',30)){bcRing(P.x,P.y,120,'#9fe0ff');for(const f of bcFoes(P.x,P.y,120))if(typeof ailMob==='function')ailMob(f,'freeze',2*Math.min(1.5,bcK('rimeheart')));bcSay(P.x,P.y-50,'Frozen Heart!','หัวใจน้ำแข็ง!','#9fe0ff');}
    if(bcK('mistmother')&&bcReady('mist',8))buff('bc_mist',BCT()?'ม่านหมอก':'Mist Veil',3,{flee:Math.round(25*bcK('mistmother'))});
    if(bcK('bramblewarden')){BCS.n.bark=(now-(BCS.t.bark||0)>5)?1:Math.min(5,(BCS.n.bark||0)+1);BCS.t.bark=now;buff('bc_bark',BCT()?'เกราะเปลือกไม้':'Bark Guard',5,{def:Math.round(4*BCS.n.bark*bcK('bramblewarden'))});}
    if(bcK('warlord')){BCS.n.rage=(BCS.n.rage||0)+1;if(BCS.n.rage>=10){BCS.n.rage=0;buff('bc_warcry',BCT()?'เสียงคำรามศึก':'War Cry',6,{atkpct:Math.round(25*bcK('warlord'))});bcSay(P.x,P.y-50,'WAR CRY!','คำรามศึก!','#ff8a5a');}}
    if(m&&!m.dead&&mobs.includes(m)){
      if(bcK('canyontyrant')&&bcRoll(.15*bcK('canyontyrant'))){if(typeof fxF==='function')fxF({k:'streak',x0:m.x,y0:m.y-160,x:m.x,y:m.y,col:'#b0987a',w:10,dur:.2});bcHit(m,1.2*bcK('canyontyrant'),'earth');if(!m.dead&&typeof ailMob==='function')ailMob(m,'stun',1);}
      if(bcK('ignarok')&&!(m.d&&m.d.range)&&bcReady('lava',3)){bcRing(P.x,P.y,80,'#ff6a2a');for(const f of bcFoes(P.x,P.y,80))bcHit(f,1.5*bcK('ignarok'),'fire');}}
    if(bcK('geodecolossus')&&bcRoll(.2*bcK('geodecolossus'))&&bcReady('geode',1)){for(const f of bcFoes(P.x,P.y,160).slice(0,3)){fx.push({k:'chain',x:P.x,y:P.y,pts:[{x:P.x,y:P.y,h:16},{x:f.x,y:f.y,h:16}],col:'#c8a0ff',t0:now,dur:.25});bcHit(f,.8*bcK('geodecolossus'));}}
    if(bcK('leviathan')&&bcRoll(.15*bcK('leviathan'))&&bcReady('wave',5)){bcRing(P.x,P.y,100,'#7ac8ff');for(const f of bcFoes(P.x,P.y,100)){if(f.d&&f.d.boss)continue;const dx=f.x-P.x,dy=f.y-P.y,dd=Math.hypot(dx,dy)||1;bcMove(f,f.x+dx/dd*50,f.y+dy/dd*50);}bcSay(P.x,P.y-50,'Undertow!','คลื่นดูด!','#7ac8ff');}
  }catch(e){}
  return r;};}

/* ---- healing you get ---- */
{const _hlBC=healP;healP=function(n){if(bcK('reefmatriarch'))n*=1+.2*bcK('reefmatriarch');return _hlBC.call(this,n);};}

/* ---- every frame: standing still, auras ---- */
{const _upBC=update;let lx=0,ly=0,acc=0;update=function(dt){const r=_upBC.apply(this,arguments);
  try{if(P&&!P.dead){if(Math.hypot(P.x-lx,P.y-ly)>.5){BCS.t.moved=now;lx=P.x;ly=P.y;}
    acc+=dt||0;if(acc>=1){acc=0;
      if(bcK('gnarlroot')&&bcStill()&&P.hp<S.maxhp){P.hp=Math.min(S.maxhp,P.hp+S.maxhp*.01*bcK('gnarlroot'));}}
    if(bcK('frostmatron')&&bcReady('aura',3)){const n=bcFoes(P.x,P.y,90);if(n.length){bcRing(P.x,P.y,90,'#cfeeff');for(const f of n)slowMob(f,2*Math.min(1.5,bcK('frostmatron')));}}}}catch(e){}
  return r;};}
