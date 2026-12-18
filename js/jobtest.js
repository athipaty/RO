"use strict";
/* ================= Trial Master Quill: a hidden job-testing NPC in Aurelmark (v2.3.325, user request) =================
   For testing every job's skills one by one. Quill stands hidden in the top-left corner of Aurelmark, behind the
   Market Row shops, and only shows up for admins (accounts in EMBERVALE_ADMINS) or on a device unlocked by opening
   the game once with #jobtester at the end of the address.
   - pick any job still in the game (31: two advanced jobs and two masters per family; retired ones are left out), then confirm: you become it at max Job Lv with every skill of that job
     at max level; SP and cooldowns work as normal (v2.3.326: the no-SP test mode is gone)
   - "Get a weapon": the strongest weapon this job can use at your level goes into your bag
   - "Restore my hero": puts back the job, job level, skills, skill points, stats and hotbar you had before the first switch */
const JT={ask:null};
if(typeof SAVE_EXTRA!=="undefined"&&!SAVE_EXTRA.includes("jtBak"))SAVE_EXTRA.push("jtBak"); // the hero before the first test switch, kept with the save
const JT_SPOT=[2.7,2.9]; // tiles: the hidden corner behind the shops
const jtT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
(()=>{try{if(/jobtester/.test(location.hash)){localStorage.setItem('sigil.jobtester','1');history.replaceState(null,'',location.pathname+location.search);}}catch(e){}})();
function jtAllowed(){let dev=false;try{dev=localStorage.getItem('sigil.jobtester')==='1';}catch(e){}
  return dev||(typeof MOD!=='undefined'&&MOD.admin)||(typeof GN!=='undefined'&&GN.admin)||(typeof FBK!=='undefined'&&FBK.admin);}
const JT_NPC={name:'Trial Master Quill',role:'jobtest',col:'#6a3a8a',hair:'#e8e0d0'};
// Quill is only in the capital while you may see him
setInterval(()=>{try{if(typeof Z==='undefined'||!Z||!Z.npcs||typeof zoneId==='undefined'||zoneId!=='capital')return;
  const i=Z.npcs.findIndex(n=>n.role==='jobtest'),ok=jtAllowed();
  if(ok&&i<0)Z.npcs.push({...JT_NPC,x:JT_SPOT[0]*TILE,y:JT_SPOT[1]*TILE});else if(!ok&&i>=0)Z.npcs.splice(i,1);}catch(e){}},500);
if(typeof NPC_PANELS!=='undefined'&&!NPC_PANELS.includes('jobtest'))NPC_PANELS.push('jobtest');
{const _opJT=openPanel;openPanel=function(kind){if(kind==='jobtest'&&!jtAllowed())return;return _opJT.apply(this,arguments);};}

const jtTier=k=>{const c=CLASSES[k];return k==='novice'?0:c.tier||(c.base?2:1);};
const jtFam=k=>{const c=CLASSES[k];return k==='novice'?'novice':c.tier===3?c.base:c.base||k;};
function jtBestWeapon(k){const ok=CLASSES[k].weapons||[];let best=null,bs=-1;
  for(const id in ITEMS){const it=ITEMS[id];if(it.type!=='weapon'||!ok.includes(it.wt)||(it.lv||1)>P.lv)continue;const s=(it.atk||0)+(it.matk||0)*1.1;if(s>bs){bs=s;best=id;}}return best;}
/* (v2.3.328, user request) each job gets its own weapon put in its hand: the strongest it can use at your level. Weapons
   Quill handed out are marked (jt) and vanish when swapped away, so switching jobs over and over does not fill the bag;
   your own weapon goes back to the bag and comes back to your hand when you restore your hero. */
function jtDropTemp(e){if(!e||!e.jt)return false;const i=P.inv.indexOf(e);if(i>=0)P.inv.splice(i,1);return true;}
function jtArm(k){const id=jtBestWeapon(k);if(!id)return;const cur=P.eq.weapon;if(cur&&cur.id===id)return;
  let e=P.inv.find(x=>x.id===id&&x.uid&&!x.jt)||P.inv.find(x=>x.id===id&&x.jt);
  if(!e){const it=ITEMS[id];e={id,uid:uid++,s:Array(it.slots||0).fill(null),jt:1};P.inv.push(e);}
  P.inv.splice(P.inv.indexOf(e),1);P.eq.weapon=e;if(cur&&!cur.jt)P.inv.push(cur);
  addLog(jtT(`Quill puts a ${ITEMS[id].name} in your hand.`,`ควิลมอบ ${ITEMS[id].name} ให้ถือ`),'l-good');}
/* (v2.3.506, owner request) each test job gets stats that suit it: every stat point you own is taken back and spent
   again in the ratio of a build for that job (js/buildguide.js), e.g. Elementalist INT 5 : DEX 3 : VIT 1. The stats
   you had before the first switch are kept in P.jtBak and come back with "Restore my hero". */
function jtBuildFor(k){if(typeof BUILDS==='undefined')return null;const mine=P.build&&BUILDS.find(b=>b.id===P.build);
  if(mine&&mine.route.includes(k))return mine;return BUILDS.find(b=>b.route.includes(k))||null;}
function jtStats(k){const b=jtBuildFor(k);if(!b||!P.st)return;
  let pts=(P.statPts||0);for(const s in P.st){pts+=statSpent(P.st[s]);P.st[s]=1;}
  const w=b.stats,keys=Object.keys(w).filter(s=>s in P.st);
  for(let guard=0;guard<2000&&keys.length;guard++){let best=null,bv=1e9;
    for(const s of keys){const v=P.st[s];if(v>=99||statCost(v)>pts)continue;const r=v/w[s];if(r<bv){bv=r;best=s;}}
    if(!best)break;pts-=statCost(P.st[best]);P.st[best]++;}
  P.statPts=pts;
  addLog(jtT(`Quill sets your stats for a ${b.name} build: `,`ควิลจัดสเตตัสให้เหมาะกับสาย ${b.th||b.name}: `)+keys.map(s=>s.toUpperCase()+' '+P.st[s]).join(' · ')+(pts?jtT(` (${pts} left)`,` (เหลือ ${pts} แต้ม)`):''),'l-good');}
function jtBecome(k){const c=CLASSES[k];if(!c||!P)return;
  if(P.jtBak&&!P.jtBak.st)P.jtBak.st={...P.st},P.jtBak.statPts=P.statPts||0;
  if(!P.jtBak)P.jtBak={st:{...P.st},statPts:P.statPts||0,cls:P.cls,jl:P.jl,jexp:P.jexp,skills:{...P.skills},skillPts:P.skillPts||0,hot:Array.isArray(P.hot)?P.hot.slice():null,trial:P.trial||null,trial3:P.trial3||null,wuid:P.eq&&P.eq.weapon?P.eq.weapon.uid:null};
  P.cls=k;P.jl=typeof jobMax==='function'?jobMax(k):(k==='novice'?10:50);P.jexp=0;P.trial=null;P.trial3=null;
  const sk={};for(const s of c.skills||[])if(SKILLS[s])sk[s]=SKILLS[s].max||10;if(!sk.firstaid&&SKILLS.firstaid)sk.firstaid=P.skills.firstaid||1;
  P.skills=sk;P.skillPts=0;P.hot=null;P.casting=null;
  try{jtArm(k);}catch(e){}
  try{jtStats(k);}catch(e){}
  S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;if(typeof rebuildHotbar==='function')rebuildHotbar();
  fx.push({k:'lvl',x:P.x,y:P.y,t0:now,dur:2,txt:c.name.toUpperCase(),col:c.acc||c.col});fx.push({k:'beam',x:P.x,y:P.y,t0:now,dur:1.4});sfx('fanfare');
  addLog(jtT(`Test: you are now a ${c.name} (Job Lv ${P.jl}, every skill at max). Open the skill window (K) to put skills on your hotbar.`,`ทดสอบ: ตอนนี้คุณเป็น ${c.name} (Job Lv ${P.jl} สกิลเต็มทุกตัว) เปิดหน้าต่างสกิล (K) เพื่อวางสกิลบนแถบลัด`),'l-rare');
  save(true);refreshPanel();}
function jtRestore(){const b=P&&P.jtBak;if(!b)return;Object.assign(P,{cls:b.cls,jl:b.jl,jexp:b.jexp,skills:b.skills,skillPts:b.skillPts,hot:b.hot,trial:b.trial,trial3:b.trial3});if(b.st){P.st={...b.st};P.statPts=b.statPts||0;}delete P.jtBak;
  try{const own=b.wuid!=null?P.inv.find(x=>x.uid===b.wuid):null,cur=P.eq.weapon;if(own){P.inv.splice(P.inv.indexOf(own),1);P.eq.weapon=own;if(cur&&!cur.jt)P.inv.push(cur);}else if(cur&&cur.jt)P.eq.weapon=null;
    for(let i=P.inv.length-1;i>=0;i--)if(P.inv[i].jt)P.inv.splice(i,1);}catch(e){}
  P.casting=null;S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);if(typeof rebuildHotbar==='function')rebuildHotbar();
  sfx('click');addLog(jtT(`Your hero is back as a ${CLASSES[P.cls].name}, with the skills you had.`,`ตัวละครกลับเป็น ${CLASSES[P.cls].name} พร้อมสกิลเดิมแล้ว`),'l-good');save(true);refreshPanel();}

PANELS.jobtest=()=>{if(!jtAllowed())return '';const cur=CLASSES[P.cls];
  let h=`<h2>${jtT('Trial Master Quill','ปรมาจารย์ทดสอบควิล')}</h2><div class="say">${jtT('"Shh, this corner is for testing. Pick any job and I will make you a master of it on the spot."','"ชู่ว มุมนี้ไว้ทดสอบ เลือกอาชีพไหนก็ได้ เดี๋ยวข้าทำให้เจ้าเก่งสุดในอาชีพนั้นทันที"')}</div>`;
  h+=`<div class="sub">${jtT('Now','ตอนนี้')}: <b style="color:${cur.acc||cur.col}">${esc(cur.name)}</b> · Job Lv ${P.jl}</div>`;
  h+=`<div class="tbtns" style="justify-content:flex-start;flex-wrap:wrap;gap:6px;margin:6px 0">`+
    `<button class="btn small" data-act="jtweapon">${jtT('Best weapon for this job','อาวุธที่ดีที่สุดของอาชีพนี้')}</button>`+
    (P.jtBak?`<button class="btn small" data-act="jtrestore">${jtT(`Restore my hero (${CLASSES[P.jtBak.cls].name})`,`คืนตัวละครเดิม (${CLASSES[P.jtBak.cls].name})`)}</button>`:'')+`</div>`;
  // (v2.3.326, user request) pick a job, then confirm
  if(JT.ask&&CLASSES[JT.ask]){const c=CLASSES[JT.ask];
    h+=`<div class="row" style="border:1px solid ${c.acc||c.col};border-radius:10px;padding:8px;margin:6px 0"><div class="grow"><div class="nm">${jtT(`Become a ${esc(c.name)}?`,`เปลี่ยนเป็น ${esc(c.name)}?`)}</div>`+
      `<div class="ds">${jtT(`Job Lv ${typeof jobMax==='function'?jobMax(JT.ask):50}, every ${esc(c.name)} skill at max level, and its best weapon in your hand. SP and cooldowns work as normal.`,`Job Lv ${typeof jobMax==='function'?jobMax(JT.ask):50} สกิลทุกตัวของ ${esc(c.name)} เต็ม ถืออาวุธที่ดีที่สุดของอาชีพนี้ ใช้ SP และคูลดาวน์ตามปกติ`)}</div></div>`+
      `<button class="btn small" data-act="jtyes" data-arg="${JT.ask}">${jtT('Confirm','ยืนยัน')}</button><button class="btn small" data-act="jtno">${jtT('Cancel','ยกเลิก')}</button></div>`;}
  const fams=['novice','warden','arcanist','ranger','cleric','shade','forgehand'];
  for(const f of fams){const list=Object.keys(CLASSES).filter(k=>jtFam(k)===f&&!(typeof JOB_RETIRE!=='undefined'&&JOB_RETIRE[k])).sort((a,b)=>jtTier(a)-jtTier(b));if(!list.length)continue;
    h+=`<h3>${esc(CLASSES[f].name)}</h3><div class="tbtns" style="justify-content:flex-start;flex-wrap:wrap;gap:6px">`;
    for(const k of list){const c=CLASSES[k],here=k===P.cls;
      h+=`<button class="btn small" data-act="jtjob" data-arg="${k}" ${here?'disabled':''} style="border-color:${c.acc||c.col}${JT.ask===k?';background:'+(c.acc||c.col)+'55':''}">${['','','II ','III '][jtTier(k)]}${esc(c.name)}</button>`;}
    h+='</div>';}
  h+=`<div class="sub" style="margin-top:8px">${jtT('Only you can see Quill. Your level and stats stay as they are.','มีแค่คุณที่เห็นควิล เลเวลและสเตตัสของคุณยังเหมือนเดิม')}</div>`;
  return h;};
PANEL_ACTS.jtjob=k=>{if(jtAllowed()&&CLASSES[k]&&k!==P.cls&&!(typeof JOB_RETIRE!=='undefined'&&JOB_RETIRE[k])){JT.ask=k;sfx('click');refreshPanel();}};
PANEL_ACTS.jtyes=k=>{if(jtAllowed()&&CLASSES[k]&&JT.ask===k){JT.ask=null;jtBecome(k);}};
PANEL_ACTS.jtno=()=>{JT.ask=null;sfx('click');refreshPanel();};
{const _opJA=openPanel;openPanel=function(kind){if(kind==='jobtest')JT.ask=null;return _opJA.apply(this,arguments);};}
PANEL_ACTS.jtrestore=()=>{if(jtAllowed())jtRestore();};
PANEL_ACTS.jtweapon=()=>{if(!jtAllowed())return;const id=jtBestWeapon(P.cls);if(!id){addLog(jtT('No weapon found for this job at your level.','ไม่พบอาวุธสำหรับอาชีพนี้ที่เลเวลของคุณ'),'l-bad');return;}
  jtArm(P.cls);S=computeStats();if(typeof rebuildHotbar==='function')rebuildHotbar();save();refreshPanel();};
