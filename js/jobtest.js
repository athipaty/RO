"use strict";
/* ================= Trial Master Quill: a hidden job-testing NPC in Aurelmark (v2.3.325, user request) =================
   For testing every job's skills one by one. Quill stands hidden in the top-left corner of Aurelmark, behind the
   Market Row shops, and only shows up for admins (accounts in EMBERVALE_ADMINS) or on a device unlocked by opening
   the game once with #jobtester at the end of the address.
   - pick any job still in the game (31: two advanced jobs and two masters per family; retired ones are left out), then confirm: you become it at max Job Lv with every skill of that job
     at max level; SP and cooldowns work as normal (v2.3.326: the no-SP test mode is gone)
   - "Get a weapon": the strongest weapon this job can use at your level goes into your bag
   - "Restore my hero": puts back the job, job level, skills, skill points and hotbar you had before the first switch */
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
function jtBecome(k){const c=CLASSES[k];if(!c||!P)return;
  if(!P.jtBak)P.jtBak={cls:P.cls,jl:P.jl,jexp:P.jexp,skills:{...P.skills},skillPts:P.skillPts||0,hot:Array.isArray(P.hot)?P.hot.slice():null,trial:P.trial||null,trial3:P.trial3||null};
  P.cls=k;P.jl=typeof jobMax==='function'?jobMax(k):(k==='novice'?10:50);P.jexp=0;P.trial=null;P.trial3=null;
  const sk={};for(const s of c.skills||[])if(SKILLS[s])sk[s]=SKILLS[s].max||10;if(!sk.firstaid&&SKILLS.firstaid)sk.firstaid=P.skills.firstaid||1;
  P.skills=sk;P.skillPts=0;P.hot=null;P.casting=null;
  S=computeStats();P.hp=S.maxhp;P.sp=S.maxsp;if(typeof rebuildHotbar==='function')rebuildHotbar();
  fx.push({k:'lvl',x:P.x,y:P.y,t0:now,dur:2,txt:c.name.toUpperCase(),col:c.acc||c.col});fx.push({k:'beam',x:P.x,y:P.y,t0:now,dur:1.4});sfx('fanfare');
  addLog(jtT(`Test: you are now a ${c.name} (Job Lv ${P.jl}, every skill at max). Open the skill window (K) to put skills on your hotbar.`,`ทดสอบ: ตอนนี้คุณเป็น ${c.name} (Job Lv ${P.jl} สกิลเต็มทุกตัว) เปิดหน้าต่างสกิล (K) เพื่อวางสกิลบนแถบลัด`),'l-rare');
  save(true);refreshPanel();}
function jtRestore(){const b=P&&P.jtBak;if(!b)return;Object.assign(P,{cls:b.cls,jl:b.jl,jexp:b.jexp,skills:b.skills,skillPts:b.skillPts,hot:b.hot,trial:b.trial,trial3:b.trial3});delete P.jtBak;
  P.casting=null;S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);if(typeof rebuildHotbar==='function')rebuildHotbar();
  sfx('click');addLog(jtT(`Your hero is back as a ${CLASSES[P.cls].name}, with the skills you had.`,`ตัวละครกลับเป็น ${CLASSES[P.cls].name} พร้อมสกิลเดิมแล้ว`),'l-good');save(true);refreshPanel();}

PANELS.jobtest=()=>{if(!jtAllowed())return '';const cur=CLASSES[P.cls];
  let h=`<h2>${jtT('Trial Master Quill','ปรมาจารย์ทดสอบควิล')}</h2><div class="say">${jtT('"Shh, this corner is for testing. Pick any job and I will make you a master of it on the spot."','"ชู่ว มุมนี้ไว้ทดสอบ เลือกอาชีพไหนก็ได้ เดี๋ยวข้าทำให้เจ้าเก่งสุดในอาชีพนั้นทันที"')}</div>`;
  h+=`<div class="sub">${jtT('Now','ตอนนี้')}: <b style="color:${cur.acc||cur.col}">${esc(cur.name)}</b> · Job Lv ${P.jl}</div>`;
  h+=`<div class="tbtns" style="justify-content:flex-start;flex-wrap:wrap;gap:6px;margin:6px 0">`+
    `<button class="btn small" data-act="jtweapon">${jtT('Get a weapon for this job','รับอาวุธของอาชีพนี้')}</button>`+
    (P.jtBak?`<button class="btn small" data-act="jtrestore">${jtT(`Restore my hero (${CLASSES[P.jtBak.cls].name})`,`คืนตัวละครเดิม (${CLASSES[P.jtBak.cls].name})`)}</button>`:'')+`</div>`;
  // (v2.3.326, user request) pick a job, then confirm
  if(JT.ask&&CLASSES[JT.ask]){const c=CLASSES[JT.ask];
    h+=`<div class="row" style="border:1px solid ${c.acc||c.col};border-radius:10px;padding:8px;margin:6px 0"><div class="grow"><div class="nm">${jtT(`Become a ${esc(c.name)}?`,`เปลี่ยนเป็น ${esc(c.name)}?`)}</div>`+
      `<div class="ds">${jtT(`Job Lv ${typeof jobMax==='function'?jobMax(JT.ask):50}, every ${esc(c.name)} skill at max level. SP and cooldowns work as normal.`,`Job Lv ${typeof jobMax==='function'?jobMax(JT.ask):50} สกิลทุกตัวของ ${esc(c.name)} เต็ม ใช้ SP และคูลดาวน์ตามปกติ`)}</div></div>`+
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
  giveItem(id,1,true);addLog(jtT(`Quill hands you a ${ITEMS[id].name}. Equip it from your bag.`,`ควิลมอบ ${ITEMS[id].name} ให้ สวมใส่ได้จากกระเป๋า`),'l-good');save();};
