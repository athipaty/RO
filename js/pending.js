"use strict";
/* ================= stat and skill points: plan first, then Save (v1.19.4) =================
   A tap on + (stats) or Learn (skills) still shows the new numbers at once, but the points are only planned: a bar
   at the top of the window says what is planned, with Save and Undo. Closing the window or going to another one
   without saving gives the points back. Only the planned additions are undone (counted per stat and skill), so a
   level-up or anything else that changes points meanwhile is kept. Cloud and local saves store the hero as it was
   before the plan. Loaded after js/ui.js. */
let PEND=null; // {kind, st:{str:n}, stPts, sk:{id:n}, skPts}
const pendOn=()=>!!(PEND&&(PEND.stPts||PEND.skPts));
function pendStart(){if(!PEND)PEND={kind:panelKind,st:{},stPts:0,sk:{},skPts:0};}
// take the plan back out of P (or put it back in): used to undo, and around a save
function pendApply(sign){if(!PEND||!P)return;
  for(const k in PEND.st)P.st[k]=Math.max(1,(P.st[k]||1)-sign*PEND.st[k]);P.statPts+=sign*PEND.stPts;
  for(const id in PEND.sk){const v=(P.skills[id]||0)-sign*PEND.sk[id];if(v>0)P.skills[id]=v;else delete P.skills[id];}P.skillPts+=sign*PEND.skPts;}
function pendUndo(quiet){if(!pendOn()){PEND=null;return;}pendApply(1);const had=PEND;PEND=null;S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);
  if(had.skPts)rebuildHotbar();if(!quiet)addLog('Not saved: your planned points are back.','l-bad');}
function pendSave(){if(!pendOn()){PEND=null;return;}const n=PEND.stPts+PEND.skPts;PEND=null;addLog(`Saved: ${n} point${n>1?'s':''} spent.`,'l-good');sfx('jobup');save(true);}

PANEL_ACTS.stat=arg=>{if(!P||!P.st||!(arg in P.st))return;const v=P.st[arg],c=statCost(v);if(P.statPts<c||v>=99)return;
  pendStart();P.st[arg]++;P.statPts-=c;PEND.st[arg]=(PEND.st[arg]||0)+1;PEND.stPts+=c;S=computeStats();sfx('click');refreshPanel();};
PANEL_ACTS.learn=arg=>{const sk=SKILLS[arg];if(!sk||!(P.skillPts>0)||!skillUnlocked(arg)||(P.skills[arg]||0)>=sk.max)return;
  pendStart();P.skills[arg]=(P.skills[arg]||0)+1;P.skillPts--;PEND.sk[arg]=(PEND.sk[arg]||0)+1;PEND.skPts++;rebuildHotbar();sfx('click');refreshPanel();};
PANEL_ACTS.pendsave=()=>{pendSave();refreshPanel();};
PANEL_ACTS.pendundo=()=>{pendUndo(true);sfx('click');refreshPanel();};

// leaving the window (or switching to another) without saving gives the points back
{const _cpP=closePanel;closePanel=function(){if(PEND)pendUndo();return _cpP.apply(this,arguments);};}
{const _opP=openPanel;openPanel=function(kind){if(PEND&&kind!==PEND.kind)pendUndo();return _opP.apply(this,arguments);};}
// saves keep the hero as it was before the plan
{const _snP=snapshot;snapshot=function(){if(!pendOn())return _snP.apply(this,arguments);pendApply(1);try{return _snP.apply(this,arguments);}finally{pendApply(-1);}};}

// the bar at the top of the window
/* (v2.3.200) On a computer the bar sat in the window's flow, so the first + pushed every stat row down 60px and Save
   pulled them back up: the next click landed on the wrong row. The Stats and Skills windows now always keep the bar's
   place (a quiet "nothing planned" bar with the buttons off), on one line, so nothing moves. Phones and tablets keep
   their floating pill (css/style.css). */
const PEND_KEEP=['status','skills'];
const pendDesk=()=>!document.body.classList.contains('touchui');
function pendBarHtml(){
  if(!pendOn()){const pts=panelKind==='skills'?(P&&P.skillPts):(P&&P.statPts);
    return `<div class="pendbar idle" role="status"><span class="pendtx">${pts>0?(panelKind==='skills'?'Pick skills to learn, then Save.':'Press + to plan your points, then Save.'):'No points to spend right now.'}</span>`+
      `<span class="pendbt"><button class="btn small pendsave" disabled>Save</button><button class="btn small" disabled>Undo</button></span></div>`;}
  const parts=[];
  for(const k in PEND.st)parts.push(`${k.toUpperCase()} +${PEND.st[k]}`);
  for(const id in PEND.sk)parts.push(`${SKILLS[id]?SKILLS[id].name:id} +${PEND.sk[id]}`);
  return `<div class="pendbar" role="status"><span class="pendtx" title="${esc(parts.join(', '))}"><b>Not saved yet:</b> ${esc(parts.join(', '))}</span>`+
    `<span class="pendbt"><button class="btn small pendsave" data-act="pendsave">Save</button><button class="btn small" data-act="pendundo">Undo</button></span></div>`;}
{const _rpP=refreshPanel;refreshPanel=function(){const r=_rpP.apply(this,arguments);try{
  const live=pendOn()&&panelKind===PEND.kind,keep=pendDesk()&&PEND_KEEP.includes(panelKind);
  if(!panel.hidden&&(live||keep)&&!panel.querySelector('.pendbar')){const h2=panel.querySelector('h2');
    if(h2)h2.insertAdjacentHTML('afterend',pendBarHtml());else panel.insertAdjacentHTML('afterbegin',pendBarHtml());}}catch(e){}return r;};}

/* (v2.3.201) The window is centred on screen, so when a skill card grows a little after Learn (or a row changes), the
   whole window slid up a few pixels. On a computer the Stats and Skills windows now keep the top edge they opened with,
   and grow downwards instead. */
const PIN={kind:null};
const pinDragged=k=>typeof winPos!=='undefined'&&!!(k&&winPos[k]);
function pinUnset(){const k=PIN.kind;PIN.kind=null;if(!panel)return;panel.style.maxHeight='';
  if(!pinDragged(k)){panel.style.left=panel.style.top=panel.style.transform='';}} // a dragged window keeps its spot (js/drag.js)
function pinPanel(){if(!pendDesk()||panel.hidden||!PEND_KEEP.includes(panelKind)){if(PIN.kind)pinUnset();return;}
  if(PIN.kind===panelKind&&panel.style.transform==='none')return; // already held by its top-left corner
  if(PIN.kind&&PIN.kind!==panelKind)pinUnset();
  const r=panel.getBoundingClientRect();if(!r.height)return;const top=Math.max(8,Math.round(r.top));
  PIN.kind=panelKind;panel.style.transform='none';panel.style.left=Math.round(r.left)+'px';panel.style.top=top+'px';
  panel.style.maxHeight=Math.max(240,Math.min(620,innerHeight-top-12))+'px';}
{const _rpPin=refreshPanel;refreshPanel=function(){const r=_rpPin.apply(this,arguments);try{pinPanel();}catch(e){}return r;};}
// after js/drag.js has placed the window (it wraps openPanel later), hold it where it landed
{const _opPin=openPanel;openPanel=function(kind){if(PIN.kind&&kind!==PIN.kind)pinUnset();const r=_opPin.apply(this,arguments);setTimeout(()=>{try{pinPanel();}catch(e){}},0);return r;};}
{const _cpPin=closePanel;closePanel=function(){const r=_cpPin.apply(this,arguments);try{pinUnset();}catch(e){}return r;};}
addEventListener('resize',()=>{try{if(PIN.kind){pinUnset();setTimeout(()=>{try{pinPanel();}catch(e){}},0);}}catch(e){}});

(()=>{const st=document.createElement('style');st.textContent=`
.pendbar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin:6px 0 8px;padding:7px 10px;border:1px solid #e8c25a;border-radius:8px;background:#2a2412;color:#f4e6c4;font-size:13px}
.pendtx{flex:1 1 160px;min-width:0}.pendbt{display:flex;gap:6px}
body:not(.touchui) .pendbar{flex-wrap:nowrap;min-height:44px;box-sizing:border-box}body:not(.touchui) .pendbar .pendtx{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pendbar.idle{border-color:rgba(232,194,90,.3);background:rgba(255,255,255,.03);color:#a99f8a}.pendbar.idle .pendsave{background:transparent;color:#7a705c;border-color:rgba(232,194,90,.3)}.pendbar .pendsave{background:#e8c25a;color:#2a2012;font-weight:800;border-color:#e8c25a}`;document.head.appendChild(st);})();

if(typeof TH!=='undefined'){Object.assign(TH,{'Not saved yet:':'ยังไม่บันทึก:','Press + to plan your points, then Save.':'กด + เพื่อวางแผนแต้ม แล้วกดบันทึก','Pick skills to learn, then Save.':'เลือกสกิลที่จะเรียน แล้วกดบันทึก','No points to spend right now.':'ตอนนี้ไม่มีแต้มให้ใช้','Save':'บันทึก','Undo':'ย้อนกลับ','Not saved: your planned points are back.':'ไม่ได้บันทึก: แต้มที่วางแผนไว้ถูกคืนแล้ว'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Saved: (\d+) points? spent\.$/,'บันทึกแล้ว: ใช้ไป $1 แต้ม']);}
