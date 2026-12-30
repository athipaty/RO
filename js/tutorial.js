"use strict";
/* ================= first steps for new players (v1.21.0) =================
   A small tip card walks a brand-new character through the basics and ticks each step off as it happens:
   walk, talk to Elder Hollis, head out to Greenmoss Meadow, defeat a monster, pick up loot, spend stat points.
   It never blocks the game, can be skipped (and turned back on in the quest log), and older characters never see it.
   Saved as P.tut (the step number, or 'done'). Loaded after js/quests.js, js/combat.js and js/bounties.js. */
// (v2.3.147) phones get the tap and drag wording; a computer gets click and keys (js/layout.js isTouchUI)
const tutTouch=()=>typeof isTouchUI!=='function'||isTouchUI();
const TUT_LV=3,tutAway=()=>typeof zoneId!=='undefined'&&(zoneId==='town'||zoneId==='capital');
const TUT_STEPS=[
  // (v2.3.307, user request) a new hero starts in Greenmoss Meadow by the town gate: the first fight comes first, then loot,
  // stat points, and only then the walk back to Elder Hollis (the 'meadow' step stays for old saves; it ticks itself off)
  {k:'walk',t:()=>tutTouch()?'Drag anywhere on the screen to walk.':'Click the ground (or use WASD) to walk.',th:()=>tutTouch()?'ลากนิ้วบนหน้าจอเพื่อเดิน':'คลิกที่พื้น (หรือกด WASD) เพื่อเดิน'},
  // a new hero is already there, so this ticks itself off at once; it brings back anyone who wanders into town first
  {k:'meadow',t:()=>'Head out the east gate to Greenmoss Meadow. The gold arrow shows the way.',th:()=>'ออกประตูตะวันออกไปทุ่งหญ้ากรีนมอส ลูกศรสีทองจะชี้ทางให้'},
  {k:'kill',t:()=>tutTouch()?'Tap a monster, or press the red sword button, to fight.':'Click a monster to fight it.',th:()=>tutTouch()?'แตะมอนสเตอร์ หรือกดปุ่มดาบสีแดงเพื่อต่อสู้':'คลิกมอนสเตอร์เพื่อต่อสู้'},
  {k:'loot',t:()=>`Pick up what it dropped: ${tutTouch()?'tap':'click'} it on the ground.` /* (v2.3.752) walking over it never picked it up */,th:()=>`เก็บของที่มันดรอป: ${tutTouch()?'แตะ':'คลิก'}ที่ของบนพื้น`},
  // (v2.3.7) second: a new hero has 24 stat points; spending them before the first fight makes it much easier
  {k:'points',t:()=>`You have ${P.statPts} stat points: ${tutTouch()?'tap the glowing Stats button':'click the glowing Stats button (or press C)'}, then + on the stats you want.`,th:()=>`คุณมีแต้มสถานะ ${P.statPts} แต้ม: ${tutTouch()?'แตะปุ่มสถานะที่เรืองแสง':'คลิกปุ่มสถานะที่เรืองแสง (หรือกด C)'} แล้วกด + ที่สถานะที่ต้องการ`},
  // (v2.3.752, owner's OK) fight on to Lv 3 before the walk back: a new player used to leave the meadow after one monster
  {k:'grow',t:()=>tutAway()?'Head back out to Greenmoss Meadow and fight on to Lv 3. The gold arrow shows the way.':`Keep fighting until Lv ${TUT_LV} (now Lv ${P.lv}). ${tutTouch()?'Tap':'Use'} the Brave Blow skill to hit harder!`,
    th:()=>tutAway()?'กลับไปทุ่งหญ้ากรีนมอส แล้วสู้ต่อให้ถึงเลเวล 3 ลูกศรสีทองจะชี้ทางให้':`สู้ต่อให้ถึงเลเวล ${TUT_LV} (ตอนนี้เลเวล ${P.lv}) ${tutTouch()?'แตะ':'ใช้'}สกิล “หวดสุดแรง” เพื่อตีแรงขึ้น!`},
  {k:'talk',t:()=>`${zoneId!=='town'?'Head back west to Hearthvale and t':'T'}alk to Elder Hollis in Travellers' Rest: ${tutTouch()?'tap':'click'} the person with a ! over their head. The gold arrow shows the way.`,th:()=>`${zoneId!=='town'?'กลับไปทางตะวันตกสู่เฮิร์ธเวล แล้ว':''}คุยกับผู้เฒ่าฮอลลิสที่ย่านพักนักเดินทาง: ${tutTouch()?'แตะ':'คลิก'}คนที่มี ! อยู่เหนือหัว ลูกศรสีทองจะชี้ทางให้`},
  {k:'stats',t:()=>P.statPts>0?`You have ${P.statPts} new stat points: open Stats and press + to grow stronger.`:tutTouch()?'Level up, then open Stats and press + to grow stronger.':'Level up, then open Stats (C) and click + to grow stronger.',th:()=>P.statPts>0?`คุณมีแต้มสถานะใหม่ ${P.statPts} แต้ม: เปิดหน้าสถานะแล้วกด + เพื่อเพิ่มพลัง`:tutTouch()?'เลเวลอัป แล้วเปิดหน้าสถานะและกด + เพื่อเพิ่มพลัง':'เลเวลอัป แล้วเปิดหน้าสถานะ (C) และคลิก + เพื่อเพิ่มพลัง'}];
const TUT={x:null,y:null,kill:false,loot:false,pts:null,el:null};
const tutTh=()=>typeof LANG!=='undefined'&&LANG==='th';
function tutStart(){if(!P)return;
  if(typeof P.tut==='number'&&!P.tutV){if(P.tut>=1)P.tut++;P.tutV=2;}
  // (v2.3.307) the steps were reordered: keep an old save on the same step
  if(typeof P.tut==='number'&&P.tutV===2){const OLD=['walk','points','talk','meadow','kill','loot','stats'];const k=OLD[P.tut];
    const n=TUT_STEPS.findIndex(x=>x.k===k);if(n>=0)P.tut=n;P.tutV=4;}
  // (v2.3.752) one step more, before 'talk'
  if(typeof P.tut==='number'&&P.tutV===3){if(P.tut>=5)P.tut++;P.tutV=4;}
  if(P.tut===undefined){const old=P.lv>3||(typeof QS==='function'&&((QS().done||[]).length||Object.keys(QS().active||{}).length));P.tut=old?'done':0;P.tutV=4;}}
function tutDone(i){const s=TUT_STEPS[i];if(!s||!P)return false;
  if(s.k==='walk')return TUT.x!=null&&Math.hypot(P.x-TUT.x,P.y-TUT.y)>90;
  if(s.k==='talk')return typeof QS==='function'&&(Object.keys(QS().active||{}).length>0||(QS().done||[]).length>0);
  if(s.k==='meadow')return typeof zoneId!=='undefined'&&zoneId!=='town'&&zoneId!=='capital';
  if(s.k==='kill')return TUT.kill;
  if(s.k==='grow')return P.lv>=TUT_LV||(typeof QS==='function'&&(Object.keys(QS().active||{}).length>0||(QS().done||[]).length>0));
  // (v2.3.659) nothing dropped (a Sproutling drops something about half the time): do not leave the tip asking for it
  if(s.k==='loot'){if(TUT.loot)return true;if(loot.some(l=>!l.dropped)){TUT.noLoot=0;return false;}if(!TUT.noLoot)TUT.noLoot=Date.now();return Date.now()-TUT.noLoot>5000;}
  if(s.k==='stats')return TUT.pts!=null&&P.statPts<TUT.pts;
  if(s.k==='points')return (P.statPts|0)===0||(TUT.pts!=null&&P.statPts<TUT.pts);
  return false;}
function tutTick(){if(!P||!running)return;tutStart();if(P.tut==='done'||typeof P.tut!=='number'){if(TUT.el){if(TUT.fin&&Date.now()<TUT.fin)TUT.el.hidden=!!(panelKind&&!panel.hidden);else{TUT.fin=0;TUT.el.hidden=true;}}return;}
  const i=P.tut;if(TUT.x==null){TUT.x=P.x;TUT.y=P.y;}if(TUT.pts==null)TUT.pts=P.statPts;
  if(tutDone(i)){P.tut=i+1;TUT.kill=TUT.loot=false;TUT.pts=P.statPts;if(typeof sfx==='function')sfx('jobup');
    if(P.tut>=TUT_STEPS.length){P.tut='done';TUT.fin=Date.now()+15000;tutShow(tutTh()?'เยี่ยมมาก! คุณพร้อมผจญภัยแล้ว ทำเควสต่อเพื่อเลือกอาชีพแรกที่เลเวลอาชีพ 10':'Well done! You know the basics. Keep following the quests: at Job Level 10 you choose your first job.',true);if(typeof save==='function')save();return;}
    if(typeof save==='function')save();}
  const s=TUT_STEPS[P.tut];tutShow((tutTh()?s.th():s.t()),false);}
function tutShow(text,last){let el=TUT.el;
  if(!el){el=TUT.el=document.createElement('div');el.id='tutCard';el.setAttribute('role','status');document.body.appendChild(el);
    el.addEventListener('click',ev=>{const b=ev.target.closest('[data-tut]');if(!b)return;ev.stopPropagation();if(b.dataset.tut==='skip'||b.dataset.tut==='ok'){P.tut='done';TUT.fin=0;el.hidden=true;if(typeof save==='function')save();}});}
  const n=typeof P.tut==='number'?P.tut:TUT_STEPS.length,dots=TUT_STEPS.map((_,j)=>`<i class="${j<n?'d':j===n?'c':''}"></i>`).join('');
  const html=`<div class="tuthd"><b>${tutTh()?'ก้าวแรก':'First steps'}</b><span class="tutdots">${dots}</span></div><div class="tuttx">${esc(text)}</div>`+
    `<button type="button" class="tutx" data-tut="${last?'ok':'skip'}">${last?(tutTh()?'โอเค':'Got it'):(tutTh()?'ข้ามคำแนะนำ':'Skip tips')}</button>`;
  if(el._h!==html){el._h=html;el.innerHTML=html;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');}
  // sit just under whatever is at the top of the screen
  // sideways phones: the corners are full, so a narrow card at the top centre under the online badge and gift pill
  const side=innerWidth>innerHeight&&document.body.classList.contains('touchui');el.classList.toggle('side',side);
  if(side){let b=6;for(const id of ['onlineBadge','giftPill','goalChip']){const e=document.getElementById(id);if(e&&!e.hidden&&e.getClientRects().length){const r=e.getBoundingClientRect();if(r.right>innerWidth*.3&&r.left<innerWidth*.7)b=Math.max(b,r.bottom);}}
    el.style.top=Math.round(b+6)+'px';el.hidden=!!(panelKind&&!panel.hidden);return;}
  let b=0;for(const id of ['hud','minibox','goalChip','giftPill']){const e=document.getElementById(id);if(e&&!e.hidden&&e.getClientRects().length){const r=e.getBoundingClientRect();if(r.left<innerWidth*.75&&r.right>innerWidth*.25||id==='hud')b=Math.max(b,r.bottom);}}
  el.style.top=Math.round(Math.min(innerHeight*.45,b+8))+'px';el.hidden=!!(panelKind&&!panel.hidden);}
setInterval(()=>{try{tutTick();}catch(e){}},300);
// (v2.3.659) the first fight is the weakest monster around, not just the nearest: a level 4 Hopper beat a level 1 hero
// who did what the tips said (2 of 4 tries). The hand, the goal chip and the red sword button all go by this.
function tutEasy(){let b=null,bs=1e9;for(const m of mobs){if(m.dead||m.dying||m.d.boss||m.d.mini||m.d.elite)continue;
  const d=Math.hypot(m.x-P.x,m.y-P.y),s=m.d.lv*1e5+(d<600?d:600+d/100);if(s<bs){bs=s;b=m;}}return b;}
if(typeof targetNearest==='function'){const _tnT=targetNearest;targetNearest=function(keep){
  if(P&&running&&!P.dead&&typeof P.tut==='number'&&TUT_STEPS[P.tut]&&['kill','grow'].includes(TUT_STEPS[P.tut].k)&&!(P.target&&!P.target.dead)){const m=tutEasy();
    if(m&&Math.hypot(m.x-P.x,m.y-P.y)<460){P.target=m;P.queued=null;P.npcGoal=null;P.sitting=false;return;}}
  return _tnT.apply(this,arguments);};}
// (v2.3.659) the screens a new player sees first, in Thai
if(typeof TH!=='undefined')Object.assign(TH,{'Melee ATK, carry weight':'พลังโจมตีระยะใกล้, น้ำหนักที่แบกได้','Attack speed, FLEE':'ความเร็วโจมตี, หลบหลีก (FLEE)',
  'Max HP, DEF, regen':'HP สูงสุด, ป้องกัน, ฟื้นฟู','MATK, Max SP':'พลังเวท (MATK), SP สูงสุด','HIT, bow ATK':'ความแม่น (HIT), พลังธนู','Critical hits':'คริติคอล','Stat points:':'แต้มสถานะ:','First Steps':'ก้าวแรก','Fledgling':'มือใหม่',
  'Your home town, safe from monsters.':'เมืองของคุณ ปลอดภัยจากมอนสเตอร์','Gentle hills and slow monsters. A good place to learn to fight.':'เนินเขาเตี้ยกับมอนสเตอร์เชื่องช้า เหมาะสำหรับฝึกต่อสู้'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(.+) · Base Lv (\d+) · Job Lv (\d+)$/,(m,a,b,c)=>`${a} · เลเวล ${b} · เลเวลอาชีพ ${c}`],
  [/^Title unlocked: (.+?)( · \+[\d,]+ gold)?$/,(m,a,g)=>`ปลดล็อกฉายา: ${a}${g?g.replace('gold','โกลด์'):''}`]);
// what happened since the last check
{const _qkT=questKill;questKill=function(){TUT.kill=true;return _qkT.apply(this,arguments);};}
{const _puT=pickUp;pickUp=function(){TUT.loot=true;return _puT.apply(this,arguments);};}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('tut','tutV');
// (v2.3.7) the button the current step needs glows
setInterval(()=>{try{const k=P&&running&&typeof P.tut==='number'&&TUT_STEPS[P.tut]&&TUT_STEPS[P.tut].k;
  for(const b of document.querySelectorAll('.qk[data-open="status"],#menu .dk[data-open="status"]'))b.classList.toggle('tutGlow',k==='points'||k==='stats'&&P.statPts>0);}catch(e){}},400);
// the quest log can turn the tips back on
if(typeof PANELS!=='undefined'&&PANELS.quests){const _pqT=PANELS.quests;PANELS.quests=function(){let h=_pqT.apply(this,arguments);
  if(P&&P.tut==='done'&&P.lv<=15)h+=`<div class="tbtns" style="justify-content:flex-start"><button class="btn small ghost" data-act="tutagain">${tutTh()?'แสดงคำแนะนำก้าวแรกอีกครั้ง':'Show the first-steps tips again'}</button></div>`;return h;};}
if(typeof PANEL_ACTS!=='undefined')PANEL_ACTS.tutagain=()=>{P.tut=0;TUT.x=TUT.y=TUT.pts=null;closePanel();};

(()=>{const st=document.createElement('style');st.textContent=`
@keyframes tutGlow{0%,100%{box-shadow:0 0 0 2px #f0b54a,0 0 6px 2px rgba(240,181,74,.5)}50%{box-shadow:0 0 0 3px #ffe08a,0 0 18px 6px rgba(255,214,110,.75)}}
.qk.tutGlow,.dk.tutGlow{animation:tutGlow 1.1s ease-in-out infinite;border-color:#ffe08a!important}
body:not(.touchui) #menu .dk.tutGlow{position:relative;z-index:2}
#tutCard{position:fixed;left:50%;transform:translateX(-50%);z-index:7;width:min(320px,calc(100vw - 32px));box-sizing:border-box;padding:9px 12px 8px;border-radius:12px;
  border:1.5px solid #e8c25a;background:linear-gradient(180deg,#2a2412,#15130c);color:#f4ead6;box-shadow:0 0 0 3px rgba(232,194,90,.12),0 10px 26px rgba(0,0,0,.5);font-size:14px;line-height:1.4}
#tutCard.side{width:min(250px,34vw);padding:6px 9px;font-size:12px;line-height:1.3}#tutCard.side .tuthd{margin-bottom:1px}#tutCard.side .tutx{margin-top:2px;font-size:11px}
#tutCard.pop{animation:tutPop .35s ease-out}@keyframes tutPop{from{transform:translateX(-50%) scale(.9);opacity:0}to{transform:translateX(-50%) scale(1);opacity:1}}
#tutCard .tuthd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:3px}#tutCard .tuthd b{color:#ffd76a;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
#tutCard .tutdots{display:flex;gap:4px}#tutCard .tutdots i{width:7px;height:7px;border-radius:50%;background:#4a4230}#tutCard .tutdots i.d{background:#7fd38a}#tutCard .tutdots i.c{background:#ffd76a;box-shadow:0 0 6px #ffd76a}
#tutCard .tutx{margin-top:5px;background:none;border:0;color:#b0a690;font:inherit;font-size:12px;text-decoration:underline;cursor:pointer;padding:2px 0}`;document.head.appendChild(st);})();
