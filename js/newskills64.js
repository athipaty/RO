"use strict";
/* ================= three skills for the trees the trim left too small (v2.3.64, user request) =================
   After v2.3.61 a Phantom (90 levels for 98 points), an Umbral Dancer (130 for 147) and a Deadeye (140 for 147) could
   max every skill and still have points with nothing to buy. One new skill each puts every tree just past its points:
   - Ambush (Phantom, and the Umbral Dancer after it): a strike that hits twice as hard from hiding (Smoke Step).
   - Night Veil (Umbral Dancer, passive): hiding lasts longer, costs less SP, walks faster; Ambush from hiding hits harder.
   - Horizon Shot (Deadeye): an arrow that hits harder the farther away the target is. */
const nsTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function nsAdd(cls,id,also){for(const c of [cls,...(also||[])]){const k=CLASSES[c];if(!k)continue;
  if(Array.isArray(k.skills)&&!k.skills.includes(id)){const at=k.skills.indexOf('firstaid');k.skills.splice(at<0?k.skills.length:at,0,id);}
  if(c===cls&&Array.isArray(k.own)&&!k.own.includes(id))k.own.push(id);}}
const nsKids=c=>Object.keys(CLASSES).filter(k=>CLASSES[k].parent===c);

// ---- Ambush (Phantom) ----
const AMBU={hid:false,t:-9};
const ambMult=l=>2.2+l*.3; // + 1% per AGI
const ambHide=()=>2+((P&&P.skills&&P.skills.nightveil)||0)*.05; // from hiding: x2, +5% per Night Veil level
SKILLS.ambush={name:'Ambush',max:10,col:'#b8a8f0',g:'☾',sp:l=>14+l*2,cd:4,kind:'target',range:55,
  desc:l=>nsTh()?`จู่โจมจากเงา ${Math.round(ambMult(l)*100)}% ATK บวก 1% ต่อ AGI ไม่พลาด ถ้าใช้ขณะซ่อนตัว (Smoke Step) แรงขึ้น ${ambHide()} เท่า`
    :`Strike out of the shadows for ${Math.round(ambMult(l)*100)}% ATK plus 1% per AGI. Never misses. Used while hidden (Smoke Step), it hits ${ambHide()}x as hard.`,
  run:(l,t)=>{if(!t||t.dead)return;const fromHide=AMBU.hid&&now-AMBU.t<3;AMBU.hid=false;
    const m=(ambMult(l)+S.agi*.01)*(fromHide?ambHide():1);
    fx.push({k:'ring',x:t.x,y:t.y,r:fromHide?44:26,col:'#b8a8f0',t0:now,dur:.35});
    if(fromHide)texts.push({x:P.x,y:P.y-56,txt:nsTh()?'ซุ่มโจมตี!':'Ambush!',col:'#d8c8ff',size:17,t0:now,dur:.9});
    dealPhys(t,m,{sure:true});}};
// remember whether I was hidden when I pressed it (hiding ends as the skill goes off)
{const _usNS=useSkill;useSkill=function(id){if(id==='ambush'){AMBU.hid=typeof hidden==='function'&&hidden();AMBU.t=now;}return _usNS.apply(this,arguments);};}

// ---- Night Veil (Umbral Dancer, passive) ----
SKILLS.nightveil={name:'Night Veil',max:10,col:'#8878c8',g:'◐',kind:'passive',sp:l=>0,cd:0,
  desc:l=>nsTh()?`ซ่อนตัวนานขึ้น ${(l*.4).toFixed(1)} วินาที ใช้ SP น้อยลง ${l*5}% เดินเร็วขึ้น ${l*2}% และซุ่มโจมตีขณะซ่อนแรงขึ้น +${l*5}%`
    :`Hiding lasts ${(l*.4).toFixed(1)}s longer, uses ${l*5}% less SP and you walk ${l*2}% faster while hidden. Ambush from hiding hits +${l*5}% harder.`,
  run:()=>{}};

// ---- Horizon Shot (Deadeye) ----
const HZ_LAST={d:0};
const hzMult=(l,d)=>(3+l*.4)*(1+Math.min(.75,Math.max(0,d)/400));
SKILLS.horizonshot={name:'Horizon Shot',max:10,col:'#ffd27a',g:'↠',sp:l=>25+l*3,cd:4,kind:'target',range:340,
  desc:l=>nsTh()?`ยิงธนูไกลสุดสายตา ${Math.round(hzMult(l,0)*100)}% ATK ยิ่งเป้าอยู่ไกลยิ่งแรง สูงสุด ${Math.round(hzMult(l,300)*100)}% ที่ระยะ 300px ไม่พลาด`
    :`An arrow loosed at the horizon: ${Math.round(hzMult(l,0)*100)}% ATK, harder the farther away the target is, up to ${Math.round(hzMult(l,300)*100)}% at 300px. Never misses.`,
  run:(l,t)=>{if(!t||t.dead)return;const d=Math.hypot(t.x-P.x,t.y-P.y);HZ_LAST.d=d;
    shoot(P,t,'arrow','#ffe6a8',()=>{fx.push({k:'critburst',x:t.x,y:t.y-(t.d?t.d.size:16),t0:now,dur:.35});dealPhys(t,hzMult(l,d),{sure:true});});}};

// ---- into the trees, with what they grow from ----
nsAdd('phantom','ambush',nsKids('phantom'));
nsAdd('umbraldancer','nightveil');
nsAdd('deadeye','horizonshot');
if(typeof SKILL_REQ!=='undefined'){SKILL_REQ.ambush={smokestep:3};SKILL_REQ.nightveil={ambush:3};
  const dk=CLASSES.deadeye?CLASSES.deadeye.skills:[];const from=['headshot','arrowstorm'].find(s=>dk.includes(s));if(from)SKILL_REQ.horizonshot={[from]:3};}
if(typeof TH!=='undefined')Object.assign(TH,{'Ambush':'ซุ่มโจมตี','Night Veil':'ม่านราตรี','Horizon Shot':'ศรขอบฟ้า'});
if(nsTh()){SKILLS.ambush.name='ซุ่มโจมตี';SKILLS.nightveil.name='ม่านราตรี';SKILLS.horizonshot.name='ศรขอบฟ้า';}
