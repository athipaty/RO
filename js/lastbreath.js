"use strict";
/* ================= Last Breath (Dawnknight, v2.3.62, user request) =================
   One all-in blow. Your normal attacks and Holy strikes gather chi (up to 5, gone after 20s without fighting). With 5
   chi and at least 30% SP, Last Breath charges for a moment, then spends ALL your SP on one Holy blow that never
   misses: the more SP you pour in, the harder it lands (up to 3x at full SP). Afterwards your SP does not come back on
   its own for 6s, and the skill waits 30s. It takes the place Hundred Palms left in the Dawnknight's tree
   (merged into Solar Judgment in v2.3.61), so the tree does not grow. In player fights the safety rules still hold
   (one hit takes at most 30% of a hero's HP). */
const CHI={n:0,t:0},CHI_MAX=5,CHI_LIFE=20,LB_LOCK=6,LB_MIN_SP=.3;
const lbTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const lbMult=(l,frac)=>(4+l*.6)*(1+2*clamp(frac,0,1)); // ATK multiple: Lv 10 at full SP = 30x
const lbKnows=()=>!!(P&&P.skills&&P.skills.lastbreath>0);
function chiShow(){if(!P||!P.buffs)return;if(CHI.n>0)P.buffs.chi={name:(lbTh()?'ชี่ ':'Chi ')+CHI.n+'/'+CHI_MAX,until:CHI.t+CHI_LIFE,b:{}};else delete P.buffs.chi;}
function chiGain(n){if(!lbKnows())return;if(now-CHI.t>CHI_LIFE)CHI.n=0;const was=CHI.n;CHI.n=Math.min(CHI_MAX,CHI.n+n);CHI.t=now;
  if(CHI.n!==was)floatT(P.x+16,P.y-40,(lbTh()?'ชี่ ':'Chi ')+CHI.n,'#ffe27a',11);chiShow();}
const LBLOCK={until:0,sp:0};

SKILLS.lastbreath={name:'Last Breath',max:10,col:'#ffe27a',g:'✊',sp:l=>0,cd:30,kind:'target',range:60,
  desc:l=>lbTh()?`ต้องมีชี่ ${CHI_MAX} และ SP อย่างน้อย ${LB_MIN_SP*100}% ชาร์จพลังครู่หนึ่ง แล้วใช้ SP ทั้งหมดในการโจมตีธาตุแสงครั้งเดียวที่ไม่พลาด: ${Math.round(lbMult(l,0)*100)}% ATK และแรงขึ้นตาม SP ที่ใช้ สูงสุด ${Math.round(lbMult(l,1)*100)}% เมื่อ SP เต็ม หลังจากนั้น SP ไม่ฟื้นเอง ${LB_LOCK} วินาที การโจมตีปกติและการโจมตีธาตุแสงสะสมชี่`
    :`Needs ${CHI_MAX} chi and at least ${LB_MIN_SP*100}% SP. Charge for a moment, then pour ALL your SP into one Holy blow that never misses: ${Math.round(lbMult(l,0)*100)}% ATK, rising with the SP spent to ${Math.round(lbMult(l,1)*100)}% at full SP. Your SP does not regenerate for ${LB_LOCK}s afterwards. Normal attacks and Holy strikes gather chi.`,
  run:(l,t)=>{if(!t||t.dead)return;const spent=P.sp,frac=spent/Math.max(1,S.maxsp);P.sp=0;CHI.n=0;chiShow();LBLOCK.until=now+LB_LOCK;LBLOCK.sp=0;
    fx.push({k:'pillar',x:t.x,y:t.y,t0:now,dur:.8});fx.push({k:'ring',x:t.x,y:t.y,r:70,col:'#ffe27a',t0:now,dur:.6});
    if(typeof fxF==='function')try{fxF({k:'beam',x:t.x,y:t.y,col:'#ffe27a',w:60,sun:true,dur:.9});}catch(e){}
    texts.push({x:P.x,y:P.y-64,txt:lbTh()?'ลมหายใจสุดท้าย!':'LAST BREATH!',col:'#ffe27a',size:22,t0:now,dur:1.2});
    dealPhys(t,lbMult(l,frac),{el:'holy',sure:true});}};
if(typeof CAST!=='undefined')CAST.lastbreath=1.2;
if(typeof SKILL_REQ!=='undefined')SKILL_REQ.lastbreath={solarjudgment:3};
{const c=CLASSES.dawnknight;if(c){if(Array.isArray(c.skills)&&!c.skills.includes('lastbreath')){const at=c.skills.indexOf('firstaid');c.skills.splice(at<0?c.skills.length:at,0,'lastbreath');}
  if(Array.isArray(c.own)&&!c.own.includes('lastbreath'))c.own.push('lastbreath');}}
if(typeof TH!=='undefined')Object.assign(TH,{'Last Breath':'ลมหายใจสุดท้าย','Not enough chi':'ชี่ไม่พอ','Not enough SP':'SP ไม่พอ'});
if(typeof LANG!=='undefined'&&LANG==='th')SKILLS.lastbreath.name='ลมหายใจสุดท้าย';

// chi: normal attacks and Holy strikes
{const _baLB=basicAttack;basicAttack=function(t){const r=_baLB.apply(this,arguments);try{if(t&&!t.dead)chiGain(1);}catch(e){}return r;};}
const LB_HOLY=['crusade','judgment','solarjudgment','dawnbreaker','holystrike'];
{const _usLB=useSkill;useSkill=function(id){
  if(id==='lastbreath'&&P&&!P.dead){if(now-CHI.t>CHI_LIFE)CHI.n=0;
    if(CHI.n<CHI_MAX){floatT(P.x,P.y-40,lbTh()?`ชี่ไม่พอ (${CHI.n}/${CHI_MAX})`:`Not enough chi (${CHI.n}/${CHI_MAX})`,'#ffe27a',12);return;}
    if(P.sp<S.maxsp*LB_MIN_SP){floatT(P.x,P.y-40,lbTh()?'SP ไม่พอ':'Not enough SP','#7fb8ff',12);return;}}
  const cd0=P&&P.cd?(P.cd[id]||0):0,r=_usLB.apply(this,arguments);
  try{if(LB_HOLY.includes(id)&&P&&P.cd&&(P.cd[id]||0)>cd0)chiGain(1);}catch(e){}return r;};}
// no SP regeneration for a few seconds after (potions still work: they are not part of the frame update)
{const _upLB=update;update=function(dt){const before=P?P.sp:0;_upLB(dt);if(P&&now<LBLOCK.until&&P.sp>before)P.sp=before;
  if(P&&CHI.n&&now-CHI.t>CHI_LIFE){CHI.n=0;chiShow();}};}
// auto-skills leave it to you
if(typeof autoSkillList==='function'){const _aslLB=autoSkillList;autoSkillList=function(){return _aslLB.apply(this,arguments).filter(id=>id!=='lastbreath');};}
