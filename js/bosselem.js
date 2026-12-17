"use strict";
/* ================= boss skills that match the boss (v2.3.486, user request) =================
   "Some boss is fire element but uses an ice skill: it does not make sense." Every boss keeps its job family (it
   decides how the boss moves, which the game server knows), but a job skill that clashes with what the boss is now
   comes in the boss's own kind instead:
     fire       Cinder Wyrm, Ignarok         Flame Nova and Magma Lance instead of Frost Nova and Glacial Lance
     ice        Frost Matron, Hrimfang,      Hailstorm instead of Meteor
                Mother of Mists
     storm      Voltaris                     Thunderclap, Thunderfall and Lightning Lance
     starlight  Astrael                      Holy Nova, Comet and Lance of Light
     undead     The Fallen Paladin,          Dark Judgment, Dread Aura and Falling Souls instead of holy light,
                The Pale Regent              and a Halo of Ruin as the rage move
     sea        Kraken Matron, Tide          Tide Lance, Toxic Ink and Red Tide
                Leviathan, Reef Matriarch
     insects    Scarab Queen, Dune Tyrant    Stinger Rain, Stinger Shot and Sand Trap instead of arrows
     beasts     Skyclaw, Greymane Alpha      Feather Storm / Pack Ambush, Wind Shear / Gale Rush and Downdraft
     forest     Thornmother, Bramble Warden, Deadfall, Root Surge and Spore Burst instead of anvils and runes;
                Old Gnarlroot, Gnarled Elder Glen Keeper's arrows are Thorn Volley and Root Spear
     others     Geode Colossus a Crystal Drop, Ash Colossus a Lava Bomb, Gloomcap King a Spore Spray,
                Mire Matriarch an Acid Jet and a Spine Ring
   Each one is the same move underneath: the same circles, timing, damage and reach as the skill it stands in for
   (a freeze becomes a stun where ice makes no sense: both stop you for the same time). Only the name, the colour
   and the look change, so every game still sees the same thing from the same seed. */
const BE_ARTS={
  // fire
  flamenova:{base:'frostnova',name:'Flame Nova',th:'วงเพลิง',desc:'a ring of fire bursts around it; everyone close is knocked down and stunned',col:'#ff7a3a',cmap:{freeze:'stun'},
    look:(m,k)=>{beFx({k:'flare',x:k.x,y:k.y,o:m,col:'#ff7a3a',r:k.r*.8,dur:.6,h:m.d.size},k.at);beFx({k:'icicles',x:k.x,y:k.y,r:k.r*.9,col:'#ff9a3a',seed:7,n:14,dur:.9},k.at);beFx({k:'ring',x:k.x,y:k.y,r:k.r,col:'#ffb060',dur:.45},k.at);}},
  magmalance:{base:'glaciallance',name:'Magma Lance',th:'หอกลาวา',desc:'magma bursts out of the ground in a line through you and beyond; it stuns',col:'#ff6a2a',cmap:{freeze:'stun'},
    look:(m,k)=>{beFx({k:'icicles',x:k.x,y:k.y,r:k.r*.7,col:'#ff7a2a',seed:k.i+3,n:6,dur:.8},k.at);beFx({k:'flare',x:k.x,y:k.y,col:'#ff6a2a',r:k.r,dur:.45},k.at);}},
  lavabomb:{base:'anvildrop',name:'Lava Bomb',th:'ระเบิดลาวา',desc:'a ball of lava falls where you stand: a crushing, stunning blow',col:'#ff5a1a',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#ff5a1a',size:13,r:k.r,dur:.9},k.at-.5);}},
  // ice
  hailstorm:{base:'meteor',name:'Hailstorm',th:'พายุลูกเห็บ',desc:'a great block of ice crashes down on you; the ground stays frozen and biting',col:'#8fd8ff',zcol:'#a8e0ff',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#bfe8ff',size:16,r:k.r,dur:1},k.at-.55);beFx({k:'icicles',x:k.x,y:k.y,r:k.r*.8,col:'#bfe8ff',seed:9,n:12,dur:1},k.at);}},
  // storm
  thunderclap:{base:'frostnova',name:'Thunderclap',th:'ฟ้าคำราม',desc:'a clap of thunder around it; everyone close is stunned',col:'#9fd8ff',cmap:{freeze:'stun'},
    look:(m,k)=>{for(let i=0;i<5;i++){const a=i*1.257,x=k.x+Math.cos(a)*k.r*.6,y=k.y+Math.sin(a)*k.r*.6;beFx({k:'chain',x,y,pts:[{x:x+10,y,h:220},{x:x+4,y,h:100},{x,y,h:2}],col:'#bfe8ff',dur:.35},k.at+i*.04);}
      beFx({k:'flare',x:k.x,y:k.y,o:m,col:'#bfe8ff',r:k.r*.7,dur:.5,h:m.d.size},k.at);}},
  thunderlance:{base:'glaciallance',name:'Lightning Lance',th:'หอกสายฟ้า',desc:'a bolt of lightning runs along the ground through you and beyond; it stuns',col:'#bfe8ff',cmap:{freeze:'stun'},
    look:(m,k)=>{beFx({k:'chain',x:k.x,y:k.y,pts:[{x:k.x+8,y:k.y,h:200},{x:k.x+3,y:k.y,h:90},{x:k.x,y:k.y,h:2}],col:'#bfe8ff',dur:.3},k.at);beFx({k:'flare',x:k.x,y:k.y,col:'#bfe8ff',r:k.r*.8,dur:.35},k.at);}},
  thunderfall:{base:'meteor',name:'Thunderfall',th:'อัสนีบาต',desc:'a great bolt strikes where you stand; the ground crackles after it',col:'#bfe8ff',zcol:'#9fd0ff',
    look:(m,k)=>{for(let i=0;i<3;i++)beFx({k:'chain',x:k.x,y:k.y,pts:[{x:k.x+14-i*12,y:k.y,h:260},{x:k.x+6-i*4,y:k.y,h:120},{x:k.x,y:k.y,h:2}],col:'#bfe8ff',dur:.4},k.at+i*.06);
      beFx({k:'flare',x:k.x,y:k.y,col:'#e0f4ff',r:k.r*1.1,dur:.6},k.at);}},
  // starlight
  holynova:{base:'frostnova',name:'Holy Nova',th:'แสงดาวระเบิด',desc:'a burst of starlight around it; everyone close is stunned',col:'#fff0b0',cmap:{freeze:'stun'},
    look:(m,k)=>{beFx({k:'dome',x:k.x,y:k.y,o:m,col:'#fff2b0',r:m.d.size*1.6,dur:.8},k.at-.2);beFx({k:'flare',x:k.x,y:k.y,o:m,col:'#fff0b0',r:k.r*.8,dur:.6,h:m.d.size},k.at);beFx({k:'ring',x:k.x,y:k.y,r:k.r,col:'#fff6d0',dur:.45},k.at);}},
  comet:{base:'meteor',name:'Comet',th:'ดาวหาง',desc:'a falling star crashes on you; the ground glows and burns after it',col:'#fff0b0',zcol:'#fff0b0',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#fff4c0',size:16,r:k.r,dur:1},k.at-.55);}},
  lightlance:{base:'glaciallance',name:'Lance of Light',th:'หอกแสง',desc:'a lance of light runs through you and beyond; it stuns',col:'#fff2b0',cmap:{freeze:'stun'},
    look:(m,k)=>{beFx({k:'beam',x:k.x,y:k.y,col:'#fff0a0',w:26,dur:.4},k.at);}},
  // undead: the holy skills turned dark
  darkjudgment:{base:'judgment',name:'Dark Judgment',th:'พิพากษาทมิฬ',desc:'pillars of darkness fall in a cross on you; each silences',col:'#b07aff',
    look:(m,k)=>{beFx({k:'beam',x:k.x,y:k.y,col:'#8a4ad8',w:30,dur:.5},k.at);}},
  dreadaura:{base:'radiance',name:'Dread Aura',th:'รัศมีสยอง',desc:'a wave of dread rolls out around it; everyone close is blinded',col:'#9a6ad8',
    look:(m,k)=>{beFx({k:'dome',x:k.x,y:k.y,o:m,col:'#6a3aa8',r:m.d.size*1.4,dur:1.1},k.at-1.1);beFx({k:'ring',x:k.x,y:k.y,r:k.r,col:'#b08aff',dur:.5},k.at);}},
  soulfall:{base:'starfall',name:'Falling Souls',th:'วิญญาณร่วง',desc:'wailing souls fall around you, one after another',col:'#c8a8ff',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#c8a8ff',size:7,r:k.r,dur:.8},k.at-.44);}},
  // the sea
  tidelance:{base:'shadowlance',name:'Tide Lance',th:'หอกกระแสน้ำ',desc:'a fast jet of sea water through you: little warning',col:'#5ac8f0',
    look:(m,k)=>{beFx({k:'flare',x:k.x,y:k.y,col:'#7ad8ff',r:k.r*1.1,dur:.4},k.at);beFx({k:'ring',x:k.x,y:k.y,r:k.r*.8,col:'#bff0ff',dur:.35},k.at);}},
  toxicink:{base:'fanofblades',name:'Toxic Ink',th:'หมึกพิษ',desc:'sprays two rings of poisoned ink: close to it, then wider',col:'#8a5ac8',
    look:(m,k)=>{beFx({k:'motes',x:k.x,y:k.y,o:m,col:'#5a3a8a',col2:'#2a1a40',n:22,r:k.r*.7,seed:k.i+5,dur:.8},k.at-.1);beFx({k:'ring',x:k.x,y:k.y,r:k.r,col:'#8a5ac8',dur:.45},k.at);}},
  redtide:{base:'miasma',name:'Red Tide',th:'ทะเลพิษ',desc:'three pools of poisoned sea water gather around you',col:'#e05a6a',zcol:'#d85a6a'},
  // insects
  stingerrain:{base:'arrowrain',name:'Stinger Rain',th:'ฝนเหล็กใน',desc:'a swarm of stingers rains all around you',col:'#e0c060',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#e0c060',size:4,r:k.r*.8,dur:.5},k.at-.28);}},
  stingershot:{base:'piercingshot',name:'Stinger Shot',th:'เหล็กในพุ่ง',desc:'one great stinger flies straight through you and far behind',col:'#e0c060',streak:'#ffe8a0'},
  sandtrap:{base:'thornsnare',name:'Sand Trap',th:'หลุมทราย',desc:'the sand under you sinks into a pit: it holds you and hurts while you stand in it',col:'#d8b070',zcol:'#d8b070',
    look:(m,k)=>{beFx({k:'vortex',x:k.x,y:k.y,r:k.r,col:'#d8b070',imp:1,dur:1.2},k.at);}},
  acidjet:{base:'shadowlance',name:'Acid Jet',th:'กรดพุ่ง',desc:'a fast jet of acid through you: little warning',col:'#9ad85a',
    look:(m,k)=>{beFx({k:'flare',x:k.x,y:k.y,col:'#9ad85a',r:k.r,dur:.4},k.at);}},
  spinering:{base:'fanofblades',name:'Spine Ring',th:'วงหนามพิษ',desc:'fires two rings of poisoned spines: close to it, then wider',col:'#a8c070',
    look:(m,k)=>{for(let i=0;i<6;i++)beFx({k:'claws',x:k.x,y:k.y,o:m,ang:i*1.05,r:k.r*.5,col:'#c8e090',dur:.3,h:m.d.size},k.at);}},
  // beasts and birds
  featherstorm:{base:'arrowrain',name:'Feather Storm',th:'พายุขนนก',desc:'razor feathers rain all around you',col:'#f0e6d0',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#f0e6d0',size:4,r:k.r*.8,dur:.5},k.at-.28);}},
  windshear:{base:'piercingshot',name:'Wind Shear',th:'ใบมีดลม',desc:'a blade of wind flies straight through you and far behind',col:'#d8f0ff',streak:'#e8f8ff'},
  downdraft:{base:'thornsnare',name:'Downdraft',th:'ลมกดทับ',desc:'a downdraft pins you to the ground: it holds you and batters you while you stand in it',col:'#c8e8ff',zcol:'#c8e8ff',
    look:(m,k)=>{beFx({k:'vortex',x:k.x,y:k.y,r:k.r,col:'#d8f0ff',imp:1,dur:1.2},k.at);}},
  packambush:{base:'arrowrain',name:'Pack Ambush',th:'ฝูงซุ่มโจมตี',desc:'the pack lunges at you from all around',col:'#c8ccd8',
    look:(m,k)=>{beFx({k:'claws',x:k.x,y:k.y,ang:k.i*.8,r:k.r*.7,col:'#e8ecf4',dur:.3,h:10},k.at);}},
  galerush:{base:'piercingshot',name:'Gale Rush',th:'พุ่งลมกรด',desc:'a rush of wind tears straight through you and far behind',col:'#d8f0ff',streak:'#e8f8ff'},
  // the forest
  deadfall:{base:'anvildrop',name:'Deadfall',th:'ซุงถล่ม',desc:'a great dead log crashes down where you stand: a crushing, stunning blow',col:'#a07a4a',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#8a6a3a',size:14,r:k.r,dur:.9},k.at-.5);}},
  rootsurge:{base:'hammerquake',name:'Root Surge',th:'รากพุ่ง',desc:'roots burst out of the ground in waves toward you; they slow',col:'#8a6a3a',
    look:(m,k)=>{beFx({k:'icicles',x:k.x,y:k.y,r:k.r*.8,col:'#7a5a32',seed:k.i+11,n:7,tall:1.2,dur:.8},k.at);}},
  sporeburst:{base:'runestrike',name:'Spore Burst',th:'สปอร์ระเบิด',desc:'three spore pods swell around you and burst one by one; each stuns',col:'#c8b060',
    look:(m,k)=>{beFx({k:'motes',x:k.x,y:k.y,col:'#e0d080',col2:'#8a9a40',n:18,r:k.r*.8,seed:k.i+2,dur:.8},k.at);beFx({k:'flare',x:k.x,y:k.y,col:'#d8c070',r:k.r,dur:.4},k.at);}},
  thornvolley:{base:'arrowrain',name:'Thorn Volley',th:'ห่าหนาม',desc:'a hail of thorns falls all around you',col:'#8fbf5a',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#8fbf5a',size:4,r:k.r*.8,dur:.5},k.at-.28);}},
  rootspear:{base:'piercingshot',name:'Root Spear',th:'หอกราก',desc:'roots burst out of the ground in a line through you and far behind',col:'#a08050',
    look:(m,k)=>{beFx({k:'icicles',x:k.x,y:k.y,r:k.r*.7,col:'#8a6a3a',seed:k.i+4,n:5,dur:.7},k.at);}},
  // stone and fungus
  crystaldrop:{base:'anvildrop',name:'Crystal Drop',th:'คริสตัลถล่ม',desc:'a great crystal falls where you stand: a crushing, stunning blow',col:'#b08aff',
    look:(m,k)=>{beFx({k:'meteor',x:k.x,y:k.y,col:'#b08aff',size:13,r:k.r,dur:.9},k.at-.5);beFx({k:'icicles',x:k.x,y:k.y,r:k.r*.8,col:'#c8a8ff',seed:3,n:9,dur:.9},k.at);}},
  sporespray:{base:'fanofblades',name:'Spore Spray',th:'สปอร์พ่น',desc:'sprays two rings of poison spores: close to it, then wider',col:'#9a7ad8',
    look:(m,k)=>{beFx({k:'motes',x:k.x,y:k.y,o:m,col:'#b89ae8',col2:'#5a3a8a',n:22,r:k.r*.7,seed:k.i+8,dur:.8},k.at-.1);}}};
// which boss swaps which of its family's skills
const BE_SWAP={
  cinderwyrm:{frostnova:'flamenova',glaciallance:'magmalance'},ignarok:{frostnova:'flamenova',glaciallance:'magmalance'},
  frostmatron:{meteor:'hailstorm'},hrimfang:{meteor:'hailstorm'},mistmother:{meteor:'hailstorm'},
  voltaris:{frostnova:'thunderclap',meteor:'thunderfall',glaciallance:'thunderlance'},
  astrael:{frostnova:'holynova',meteor:'comet',glaciallance:'lightlance'},
  fallenpaladin:{judgment:'darkjudgment',radiance:'dreadaura',starfall:'soulfall'},paleregent:{judgment:'darkjudgment',radiance:'dreadaura',starfall:'soulfall'},
  krakenmatron:{shadowlance:'tidelance',fanofblades:'toxicink',miasma:'redtide'},leviathan:{shadowlance:'tidelance',fanofblades:'toxicink',miasma:'redtide'},
  reefmatriarch:{shadowlance:'tidelance',fanofblades:'toxicink',miasma:'redtide'},
  scarabqueen:{arrowrain:'stingerrain',piercingshot:'stingershot',thornsnare:'sandtrap'},dunetyrant:{arrowrain:'stingerrain',piercingshot:'stingershot',thornsnare:'sandtrap'},
  skyclaw:{arrowrain:'featherstorm',piercingshot:'windshear',thornsnare:'downdraft'},lupealpha:{arrowrain:'packambush',piercingshot:'galerush',thornsnare:'downdraft'},
  glenkeeper:{arrowrain:'thornvolley',piercingshot:'rootspear'},
  thornmother:{anvildrop:'deadfall',hammerquake:'rootsurge',runestrike:'sporeburst'},bramblewarden:{anvildrop:'deadfall',hammerquake:'rootsurge',runestrike:'sporeburst'},
  gnarlroot:{anvildrop:'deadfall',hammerquake:'rootsurge',runestrike:'sporeburst'},gnarledelder:{anvildrop:'deadfall',hammerquake:'rootsurge',runestrike:'sporeburst'},
  geodecolossus:{anvildrop:'crystaldrop'},ashcolossus:{anvildrop:'lavabomb'},gloomking:{fanofblades:'sporespray'},
  mirematriarch:{shadowlance:'acidjet',fanofblades:'spinering'}};
// the rage move dressed for the boss (same move, its own name and colour)
const BE_RAGE={fallenpaladin:{name:'Halo of Ruin',th:'วงแหวนพินาศ',thd:'วงแหวนความมืดตกทุกที่ ยกเว้นใกล้ตัวบอส: วิ่งเข้าไปหาบอส',desc:'a ring of darkness lands everywhere but close to the boss: run in to it',col:'#9a6ad8'}};
BE_RAGE.paleregent=BE_RAGE.fallenpaladin;
{const hunt=(name,th,thd,desc,col)=>({name,th,thd,desc,col});
  const sting=hunt('Stinger Swarm','ฝูงเหล็กใน','เหล็กใน 5 ชุดตกตามจุดที่คุณยืนทีละชุด: เดินไปเรื่อยๆ','five swarms of stingers land one after another where you stand: keep moving','#e0c060');
  const roots=hunt('Earth Collapse','ผืนดินถล่ม','พื้นรอบบอสถล่ม แล้ววงแหวนรอบนอก: ออกไปก่อน แล้วกลับเข้ามา','the ground around it caves in, then the ring outside it: get out, then back in','#a07a4a');
  Object.assign(BE_RAGE,{scarabqueen:sting,dunetyrant:sting,
    skyclaw:hunt('Talon Barrage','กรงเล็บโหมกระหน่ำ','กรงเล็บ 5 ชุดจู่โจมตามจุดที่คุณยืนทีละชุด: เดินไปเรื่อยๆ','five talon strikes land one after another where you stand: keep moving','#f0e6d0'),
    lupealpha:hunt('Pack Hunt','ฝูงล่าเหยื่อ','ฝูงหมาป่า 5 ระลอกจู่โจมตามจุดที่คุณยืนทีละระลอก: เดินไปเรื่อยๆ','the pack strikes five times, one after another, where you stand: keep moving','#c8ccd8'),
    glenkeeper:hunt('Thorn Barrage','ห่าหนามโหม','หนาม 5 ชุดตกตามจุดที่คุณยืนทีละชุด: เดินไปเรื่อยๆ','five volleys of thorns land one after another where you stand: keep moving','#8fbf5a'),
    thornmother:roots,bramblewarden:roots,gnarlroot:roots,gnarledelder:roots});}
const beArt=(bossId,id)=>(BE_SWAP[bossId]&&BE_SWAP[bossId][id])||id;
const beArts=d=>{const F=BJ_FAM[bjFamily(d)];return F?F.arts.map(id=>beArt(d.id,id)):[];};
const BE={cmap:null};
function beFx(o,at){if(typeof fxF!=='function')return;fxF({...o,t0:Math.max(now,at)});}
// a freeze or the like turned into what suits the boss, while its own blows land
{const _bcBE=bsCurse;bsCurse=function(k,dur,m){if(BE.cmap&&BE.cmap[k])k=BE.cmap[k];return _bcBE.call(this,k,dur,m);};}
// lingering ground in the boss's colour
{const _bzBE=bsZone;bsZone=function(m,x,y,r,dur,col,tick,end){if(m&&m._bev&&now<m._bev.until&&m._bev.zcol)col=m._bev.zcol;return _bzBE.call(this,m,x,y,r,dur,col,tick,end);};}
const BE_KEEP=new Set(['bwarn','quake','flare']);
function beRun(V,m,x,y,rng){const base=BJ_ARTS[V.base];if(!base||!base.run)return;
  const f0=fx.length,h0=HZ.length;m._bev={zcol:V.zcol||null,until:now+8};const was=window.BJ_PFX_OFF;window.BJ_PFX_OFF=1;BJ.col=V.col;
  try{base.run(m,x,y,rng);}finally{window.BJ_PFX_OFF=was;}
  // the base skill's own look gives way (the warning circles and the impact flashes stay, in this skill's colour)
  for(let i=fx.length-1;i>=f0;i--)if(!BE_KEEP.has(fx[i].k))fx.splice(i,1);
  const marks=[];for(let i=h0;i<HZ.length;i++){const h=HZ[i];if(h.m!==m)continue;
    if(V.cmap)for(const key of ['hit','tick','end']){const f=h[key];if(typeof f==='function')h[key]=function(){BE.cmap=V.cmap;try{return f.apply(this,arguments);}finally{BE.cmap=null;}};}
    if(h.t==='mark')marks.push({x:h.x,y:h.y,r:h.r,at:h.at,i:marks.length});}
  m._bev.until=(marks.length?Math.max(...marks.map(k=>k.at)):now)+.3; // only this skill's own lingering ground
  if(V.look)for(const k of marks)try{V.look(m,k);}catch(e){}
  if(V.streak&&marks.length&&typeof fxF==='function'){const L=marks[marks.length-1];fxF({k:'streak',x0:m.x,y0:m.y,x:L.x,y:L.y,col:V.streak,w:6,dur:.3,t0:marks[0].at});}}
for(const id in BE_ARTS){const V=BE_ARTS[id];BJ_ARTS[id]={name:V.name,desc:V.desc,col:V.col,run:(m,x,y,rng)=>beRun(V,m,x,y,rng)};}
// a boss casts its own kind of the skill its family picked; the cast shows in that skill's colour
{const _caBE=bjCastArt;bjCastArt=function(m,id,x,y,seed){if(!m||!m.d)return;const vid=beArt(m.d.id,id),A=BJ_ARTS[vid],F=BJ_FAM[bjFamily(m.d)];
  if(!A||!A.col||!F||vid===id)return _caBE.call(this,m,id,x,y,seed);const c0=F.col;F.col=A.col;try{return _caBE.call(this,m,vid,x,y,seed);}finally{F.col=c0;}};}
// the rage move in the boss's colours and name
if(typeof rageCast==='function'){const _rcBE=rageCast;rageCast=function(m,seed){const S=m&&m.d&&BE_RAGE[m.d.id];if(!S)return _rcBE.apply(this,arguments);
  const fam=bjFamily(m.d),R=RAGE[fam],F=BJ_FAM[fam];if(!R||!F)return _rcBE.apply(this,arguments);
  const keep={name:R.name,th:R.th,thd:R.thd,desc:R.desc},c0=F.col;Object.assign(R,{name:S.name,th:S.th,thd:S.thd,desc:S.desc});F.col=S.col;
  try{return _rcBE.apply(this,arguments);}finally{Object.assign(R,keep);F.col=c0;}};}
// the bestiary lists the boss's own skills
if(typeof refreshPanel==='function'){const _rpBE=refreshPanel;refreshPanel=function(){_rpBE.apply(this,arguments);
  try{if(panelKind!=='mob'||!panel)return;const box=panel.querySelector('.bjob');const d=MOBS[panelArg];if(!box||!d||!(BE_SWAP[panelArg]||BE_RAGE[panelArg])||box._be)return;box._be=1;
    const F=BJ_FAM[bjFamily({...d,id:panelArg})];const subs=box.querySelectorAll('.sub');
    if(BE_SWAP[panelArg])F.arts.forEach((id,i)=>{const A=BJ_ARTS[beArt(panelArg,id)],s=subs[i];if(!A||!s)return;s.innerHTML=`<b style="color:${A.col||F.col}">${esc(A.name)}</b>: ${esc(A.desc[0].toUpperCase()+A.desc.slice(1))}.`;});
    const S=BE_RAGE[panelArg],R=S&&RAGE[bjFamily({...d,id:panelArg})];if(S&&R){const cap=t=>t[0].toUpperCase()+t.slice(1),pairs=[[R.thd,S.thd],[R.th,S.th],[R.name,S.name],[cap(R.desc),cap(S.desc)],[R.desc,S.desc]];
      const tw=document.createTreeWalker(panel,NodeFilter.SHOW_TEXT);for(let n;n=tw.nextNode();){let v=n.nodeValue,v0=v;for(const [a,b] of pairs)if(a&&v.includes(a))v=v.split(a).join(b);if(v!==v0)n.nodeValue=v;}}}catch(e){}};}
if(typeof TH!=='undefined'){for(const id in BE_ARTS)TH[BE_ARTS[id].name]=BE_ARTS[id].th;for(const id in BE_RAGE)TH[BE_RAGE[id].name]=BE_RAGE[id].th;}
