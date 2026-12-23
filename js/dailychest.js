"use strict";
/* ================= the daily quest chest (v2.3.671, owner request) =================
   Finish all five of Elder Hollis's daily quests and he hands you a chest: refining ore every time, and a chance of a
   Gear Box. Every seventh chest also holds a Sigil Box. A missed day does not start the seven again: it only waits.
   A chest that was earned is kept until it is opened, even past midnight, so nothing is lost.
     P.dchest = {day: the last day it was earned, ready: chests waiting, n: opened of this seven, all: opened ever}
   One chest a day per hero, like the quests themselves. It opens with the box popup of js/boxpop.js. */
const DCHEST={need:5,days:7,box:.2};
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('dchest');
function dcTh(){return typeof LANG!=='undefined'&&LANG==='th';}
function dcState(){if(!P)return null;let c=P.dchest;if(!c||typeof c!=='object')c=P.dchest={day:'',ready:0,n:0,all:0};
  c.ready=Math.max(0,c.ready|0);c.n=Math.min(DCHEST.days-1,Math.max(0,c.n|0));c.all=Math.max(0,c.all|0);if(typeof c.day!=='string')c.day='';return c;}
// how many of today's quests are done (a quest carried over from yesterday counts on the day it is handed in)
function dcDone(){const q=P&&P.qs,g=q&&q.dq,d=today();if(!g||!g.list||!q.daily)return 0;return Object.keys(g.list).filter(id=>q.daily[id]===d).length;}
const dcOre=()=>P.lv>=60?2:1;
// earned once a day; a clock turned back earns nothing
function dcCheck(){if(!P||P.cls==='novice')return false;const c=dcState(),d=today();if(c.day>=d||dcDone()<DCHEST.need)return false;
  c.day=d;c.ready++;addLog(dcTh()?'ทำเควสรายวันครบ 5 เควสแล้ว! คุณได้หีบเควสรายวัน':'All five daily quests done! You earned a Daily Chest.','l-rare');return true;}
function dcOpen(){const c=dcState();if(!c||c.ready<1||P.dead)return null;const o=dcOre(),got=[['emberore',o],['glintstone',o]];
  c.ready--;c.n++;c.all++;const seven=c.n>=DCHEST.days,gear=Math.random()<DCHEST.box;if(gear)got.push(['gearbox',1]);if(seven){got.push(['sigilbox',1]);c.n=0;}
  for(const [id,n] of got)giveItem(id,n);
  addLog(`${dcTh()?'หีบเควสรายวัน':'Daily Chest'}: ${got.map(([i,n])=>`${ITEMS[i].name} ×${n}`).join(', ')}`,gear||seven?'l-rare':'l-loot');
  if(!dcPop(got,seven,gear))sfx(gear||seven?'rare':'fanfare');if(typeof rebuildHotbar==='function')rebuildHotbar();refreshPanel();save(true);return {got,seven,gear};}
// seven small marks: how far to the Sigil Box
function dcPips(n){let h='<span class="dcpips">';for(let i=0;i<DCHEST.days;i++)h+=`<i class="${i<n?'on':''}${i===DCHEST.days-1?' last':''}"></i>`;return h+'</span>';}
const dcLeft=n=>dcTh()?`อีก ${DCHEST.days-n} หีบได้ Sigil Box`:`Sigil Box in ${DCHEST.days-n} chest${DCHEST.days-n>1?'s':''}`;
function dcPop(got,seven,gear,opt){try{if(typeof bpAnim!=='function')return false;bpStyle();boxPopClose();const th=dcTh(),best=got[got.length-1][0],rare=gear||seven;
  const el=document.createElement('div');el.id='boxPop';el.className='dcp';el.style.setProperty('--bpc',seven?'180,140,255':'255,196,70');
  el.innerHTML=`<div class="bpFlash"></div><div class="bpWrap"><div class="bpStage"><div class="bpRays"></div><div class="bpGlow"></div><canvas class="bpCv" width="520" height="480"></canvas></div>
    <div class="bpInfo"><div class="bpName">${opt?opt.name:th?'หีบเควสรายวัน':'Daily Chest'}</div><div class="dcgot">${got.map(([i,n])=>`<span class="${i.endsWith('box')?'big':''}"><img src="${itemIconURL(i)}" alt=""><b>${esc(ITEMS[i].name)} ×${n}</b></span>`).join('')}</div>
    ${opt?`<div class="bpSub">${opt.sub}</div>`:`${dcPips(seven?DCHEST.days:P.dchest.n)}<div class="bpSub">${seven?(th?'ครบ 7 หีบแล้ว!':'Seven chests!'):dcLeft(P.dchest.n)}</div>`}</div>
    <div class="bpBtns"><button class="bpOk">${th?'ตกลง':'OK'}</button></div></div>`;
  document.body.appendChild(el);document.body.classList.add('bpOpen');BOXPOP.el=el;BOXPOP.stage=1;BOXPOP.openAt=0;bpAnim(el.querySelector('.bpCv'),seven?'sigil':'gear',rare,itemIconURL(best));
  el.addEventListener('pointerdown',e=>{e.stopPropagation();if(BOXPOP.stage===1)boxPopReveal();else boxPopClose();});el.addEventListener('click',e=>e.stopPropagation());
  BOXPOP.timer=setTimeout(boxPopReveal,BP_OPEN*1000);bpSound(seven?'sigil':'gear',rare,0,0);return true;}catch(e){return false;}}
// handing in the fifth quest opens it there and then
{const _qf=PANEL_ACTS.qfinish;PANEL_ACTS.qfinish=function(){const r=_qf.apply(this,arguments);try{if(dcCheck()){save(true);const p=P;setTimeout(()=>{if(P===p&&P.dchest.ready&&!P.dead)dcOpen();},700);}}catch(e){}return r;};}
PANEL_ACTS.dcopen=()=>{dcOpen();};
// the row on the Today board and in the quest log
function dcRow(){const c=dcState(),th=dcTh(),done=Math.min(DCHEST.need,dcDone()),o=dcOre(),taken=c.day>=today()&&!c.ready;
  return `<div class="row dcrow"><span class="tdic"><img src="${itemIconURL('gearbox')}" alt=""></span><div class="grow"><div class="nm">${th?'หีบเควสรายวัน':'Daily Chest'} <span class="muted">${taken?(th?'เปิดแล้ววันนี้':'opened today'):`${c.ready?DCHEST.need:done}/${DCHEST.need}`}</span></div>`+
    `<div class="ds">${ITEMS.emberore.name} ×${o} · ${ITEMS.glintstone.name} ×${o} · ${th?`ลุ้น Gear Box ${DCHEST.box*100}%`:`${DCHEST.box*100}% chance of a Gear Box`}</div>${dcPips(c.n)}<div class="ds">${dcLeft(c.n)} · ${th?'ขาดวันไม่ต้องเริ่มใหม่':'missing a day is fine'}</div></div>`+
    (c.ready?`<button class="btn small" data-act="dcopen">${th?'เปิด':'Open'}${c.ready>1?` (${c.ready})`:''}</button>`:taken?'<span class="muted">✓</span>':'')+`</div>`;}
{const _td=PANELS.today;PANELS.today=function(){let h=_td.apply(this,arguments);try{if(P.cls==='novice')return h;const i=h.indexOf('data-arg="hollis"'),j=i<0?-1:h.indexOf('</div>',i);if(j>0)h=h.slice(0,j+6)+dcRow()+h.slice(j+6);}catch(e){}return h;};}
{const _pq=PANELS.quests;PANELS.quests=function(){let h=_pq.apply(this,arguments);try{if(P.cls!=='novice'&&P.qs&&P.qs.dq)h+=dcRow();}catch(e){}return h;};}
// a chest waiting puts the dot on ☰ and Today (and finds one earned before this update)
setInterval(()=>{try{if(!P||!running)return;if(dcCheck())save();const on=dcState().ready>0;for(const id of ['mToday','menuBtn']){const e=document.getElementById(id);if(e)e.classList.toggle('dcdot',on);}}catch(e){}},1000);
{const st=document.createElement('style');st.textContent=`
.dcpips{display:flex;gap:5px;margin:5px 0 3px}.dcpips i{width:16px;height:6px;border-radius:3px;background:rgba(255,255,255,.16)}.dcpips i.on{background:linear-gradient(90deg,#e8b84a,#ffd76a)}.dcpips i.last{background:rgba(180,140,255,.4)}.dcpips i.last.on{background:#b48cff}
#boxPop.dcp{background:radial-gradient(circle at 50% 42%,rgba(var(--bpc),.2),transparent 55%),rgba(10,7,18,.9)}
#boxPop .dcpips{justify-content:center;margin-top:12px}#boxPop .dcgot{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}
#boxPop .dcgot span{display:flex;align-items:center;gap:6px;padding:4px 10px 4px 5px;border-radius:12px;background:rgba(30,24,46,.85);border:1px solid rgba(255,255,255,.16);font-size:13px;color:#fff}#boxPop .dcgot img{width:28px;height:28px}
#boxPop .dcgot .big{border-color:rgba(var(--bpc),.95);color:#ffe6a0}
.dcdot{position:relative}.dcdot::after{content:'';position:absolute;top:4px;right:4px;width:9px;height:9px;border-radius:50%;background:#e8463a;box-shadow:0 0 0 2px rgba(10,12,18,.9)}`;document.head.appendChild(st);}
