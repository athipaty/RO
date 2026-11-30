"use strict";
/* ================= keep a skill on the hotbar but out of auto-hunt (v1.98.0) =================
   In the hotbar editor, pick a skill's slot and switch "Auto-hunt" off: the skill stays on the bar and works when you
   tap it, but auto-hunt never casts it (heals, buffs and attacks alike). The slot shows a small crossed "A" badge.
   It is per skill (the same skill on page 2 or 3 is skipped too) and saved with the hero (P.autoOff). */
const autoOffOn=id=>!!(P&&P.autoOff&&P.autoOff[id]);
function autoOffSet(id,off){if(!P||!id)return;P.autoOff=P.autoOff||{};if(off)P.autoOff[id]=1;else delete P.autoOff[id];
  autoOffTag();if(typeof save==='function')save();}
if(typeof autoSkillList==='function'){const _aslO=autoSkillList;autoSkillList=function(){return _aslO.apply(this,arguments).filter(id=>!autoOffOn(id));};}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('autoOff');
// the badge on the slots
function autoOffTag(){for(const b of document.querySelectorAll('#hotbar .slot, #hotrows .slot')){const s=b._slot,off=!!(s&&s.skill&&autoOffOn(s.skill));
  if(b.classList.contains('autoOff')!==off)b.classList.toggle('autoOff',off);}}
{const _rhAO=rebuildHotbar;rebuildHotbar=function(){const r=_rhAO.apply(this,arguments);try{autoOffTag();}catch(e){}return r;};}
// the switch in the hotbar editor, for the selected slot's skill
if(typeof PANELS!=='undefined'&&PANELS.hotbar){const _phAO=PANELS.hotbar;PANELS.hotbar=function(){let h=_phAO.apply(this,arguments);try{
  const b=getBar(),cur=(typeof editRow!=='undefined'&&editRow&&typeof rowGet==='function')?rowGet(editRow)[barSel]:b[barSel],sid=cur&&cur.s;
  if(!sid||!SKILLS[sid]||SKILLS[sid].kind==='passive')return h;const off=autoOffOn(sid);
  const row=`<div class="hbauto${off?' off':''}"><span><b>Auto-hunt</b> <i>${off?'Skips this skill (tap it yourself)':'Uses this skill'}</i></span>`+
    `<button class="btn small${off?'':' on'}" role="switch" aria-checked="${!off}" data-act="hbautooff" data-arg="${sid}">${off?'Off':'On'}</button></div>`;
  const i=h.indexOf('<h3>Skills</h3>');h=i<0?h+row:h.slice(0,i)+row+h.slice(i);}catch(e){}return h;};}
PANEL_ACTS.hbautooff=id=>{if(!SKILLS[id])return;const off=!autoOffOn(id);autoOffSet(id,off);sfx('click');
  addLog(off?`Auto-hunt will not use ${SKILLS[id].name}. It stays on your hotbar.`:`Auto-hunt will use ${SKILLS[id].name} again.`,'l-sys');refreshPanel();};
{const st=document.createElement('style');st.textContent=`
.hbauto{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:4px 0 8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(232,194,90,.25)}
.hbauto span{display:flex;flex-direction:column;gap:2px;font-size:13px}.hbauto i{font-style:normal;font-size:12px;opacity:.75}
.hbauto.off{border-color:rgba(255,122,106,.45)}.hbauto .btn{min-width:56px}
#hotbar .slot.autoOff::after,#hotrows .slot.autoOff::after{content:"A";position:absolute;left:1px;top:1px;width:15px;height:15px;border-radius:50%;
  background:#3a1a18;border:1.5px solid #ff7a6a;color:#ffb0a6;font:800 9px/12px sans-serif;text-align:center;text-decoration:line-through;pointer-events:none;z-index:2}`;
document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'Auto-hunt':'ล่าอัตโนมัติ','Skips this skill (tap it yourself)':'ไม่ใช้สกิลนี้ (กดใช้เอง)','Uses this skill':'ใช้สกิลนี้','On':'เปิด','Off':'ปิด'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Auto-hunt will not use (.+)\. It stays on your hotbar\.$/,'การล่าอัตโนมัติจะไม่ใช้ $1 สกิลยังอยู่บนแถบลัด'],[/^Auto-hunt will use (.+) again\.$/,'การล่าอัตโนมัติจะใช้ $1 อีกครั้ง']);
