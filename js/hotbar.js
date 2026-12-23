"use strict";
/* ================= free hotbar: any learned skill or usable item on any of the 8 slots =================
   P.bar holds 8 entries: {s:skillId}, {i:itemId} or null. The ✎ button (or an empty slot) opens the editor:
   pick a slot, then tap a skill or an item to put it there. On a computer, slots can also be dragged onto
   each other to swap, and skills or items dragged from the editor onto a slot. Old saves are converted
   from the earlier layout (skills on 1–4, potions and the scroll on 5–8). */
const BAR_N=8;
let barSel=0;
const barSkillOk=id=>!!(SKILLS[id]&&SKILLS[id].kind!=='passive'&&CLASSES[P.cls].skills.includes(id));
const BAR_GEAR=['weapon','armor','head','accessory','face','mouth','shoes'];
const barGear=id=>!!(ITEMS[id]&&BAR_GEAR.includes(ITEMS[id].type));
const barItemOk=id=>!!(ITEMS[id]&&(ITEMS[id].type==='use'||barGear(id)));
/* v2.0.28 (user request) gear on the hotbar: tap it to put that piece on (handy for swapping weapons between
   monsters). The slot is lit with ✓ while you wear it and greyed out when you have none. */
const barWorn=id=>Object.values(P.eq||{}).some(e=>e&&e.id===id);
function barGearState(id){const worn=barWorn(id),have=P.inv.some(e=>e.id===id);return {n:worn?'✓':'',off:!worn&&!have};}
function hotEquip(id){const it=ITEMS[id];if(P.dead)return;
  const i=P.inv.findIndex(e=>e.id===id);
  if(i<0){if(barWorn(id))floatT(P.x,P.y-44,`Wearing ${it.name}`,'#aab4c4',12);else addLog(`You have no ${it.name}.`,'l-bad');return;}
  const why=canEquip(it);if(why){addLog(why,'l-bad');return;}
  /* the same accessory twice: a second copy fills the empty accessory slot, otherwise it replaces the first one */
  useInv(i);sfx('click');rebuildHotbar();}
{const _useItemHB=useItem;useItem=function(id){if(barGear(id))return hotEquip(id);return _useItemHB.apply(this,arguments);};}
function barEntry(e){if(!e||typeof e!=='object')return null;if(typeof e.s==='string'&&barSkillOk(e.s))return {s:e.s};if(typeof e.i==='string'&&barItemOk(e.i))return {i:e.i};return null;}
function getBar(){
  if(!Array.isArray(P.bar)){const sk=hotSkills();P.bar=[...sk.map(s=>s?{s}:null),{i:'red'},{i:'orange'},{i:'blue'},{i:'scroll'}];}
  let b=P.bar.slice(0,BAR_N).map(barEntry);while(b.length<BAR_N)b.push(null);
  // a new job's skills: if no skill is on the bar at all, put the class's first skills in the empty skill slots
  // (v2.3.688) not when they were moved to the extra rows
  if(!b.some(x=>x&&x.s)&&!(Array.isArray(P.bars)&&P.bars.some(q=>Array.isArray(q)&&q.some(x=>{const e=barEntry(x);return e&&e.s;})))){const sk=CLASSES[P.cls].skills.slice(0,4);let k=0;for(let i=0;i<4&&k<sk.length;i++)if(!b[i])b[i]={s:sk[k++]};}
  P.bar=b;return b;}
// the game reads the bar through these
hotSlots=function(){return getBar().map(e=>e?(e.s?{skill:e.s}:{item:e.i}):null);};
function barSet(i,e){const b=getBar();if(!(i>=0&&i<BAR_N))return;
  const key=x=>x?(x.s?'s:'+x.s:'i:'+x.i):'';const was=e?b.findIndex(x=>key(x)===key(e)):-1;
  if(was>=0&&was!==i)b[was]=b[i]; // already on the bar: swap places
  b[i]=e;P.bar=b;rebuildHotbar();save();}
function barSwap(a,c){const b=getBar();if(a===c||!(a>=0&&a<BAR_N&&c>=0&&c<BAR_N))return;[b[a],b[c]]=[b[c],b[a]];P.bar=b;rebuildHotbar();save();}
// the skill tree's 1–4 picker now places onto the free bar
PANEL_ACTS.hot=arg=>{const[id,i]=arg.split(':');if(!SKILLS[id]||!P.skills[id]||!(+i>=0&&+i<BAR_N))return;barSet(+i,{s:id});refreshPanel();};
hotPicker=function(id){if(!P.skills[id])return '';const b=getBar();
  return `<div class="hotpick" aria-label="Put on hotbar key">${[0,1,2,3].map(i=>`<button class="hk${b[i]&&b[i].s===id?' on':''}" data-act="hot" data-arg="${id}:${i}" title="Put on key ${i+1}">${i+1}</button>`).join('')}</div>`;};

/* ---- the bar itself: an edit button, empty slots that open the editor, drag to swap ---- */
const _rebuildHotbarF=rebuildHotbar;
rebuildHotbar=function(){_rebuildHotbarF();if(!P)return;const hb=$('#hotbar');
  [...hb.querySelectorAll('.slot')].forEach((el,i)=>{el.dataset.i=i;
    if(el.disabled){el.disabled=false;el.classList.add('empty');el.title=`Empty slot ${i+1}: tap to choose`;el.setAttribute('aria-label',el.title);el.onclick=()=>{barSel=i;openPanel('hotbar');};}
    el.draggable=true;});
  if(!document.getElementById('hbEdit')){ /* (v2.0.18) one edit button only: on phones it lives outside the ring (js/hotpage.js) */const e=document.createElement('button');e.id='hbEdit';e.type='button';e.className='slot edit';e.title='Edit the hotbar';e.setAttribute('aria-label','Edit the hotbar');e.textContent='✎';
    e.addEventListener('click',()=>{sfx('click');togglePanel('hotbar');});hb.appendChild(e);}};
// drag and drop (mouse): slot onto slot swaps; a skill or item from the editor onto a slot puts it there
let barDrag=null;
document.addEventListener('dragstart',ev=>{const s=ev.target.closest&&ev.target.closest('#hotbar .slot[data-i]'),src=ev.target.closest&&ev.target.closest('[data-bar]');
  if(s){barDrag={from:+s.dataset.i};}else if(src){barDrag={put:src.dataset.bar};}else return;try{ev.dataTransfer.setData('text/plain','bar');ev.dataTransfer.effectAllowed='move';}catch(e){}});
document.addEventListener('dragover',ev=>{if(barDrag&&ev.target.closest&&ev.target.closest('#hotbar .slot[data-i]'))ev.preventDefault();});
document.addEventListener('drop',ev=>{const s=ev.target.closest&&ev.target.closest('#hotbar .slot[data-i]');if(!barDrag||!s)return;ev.preventDefault();const to=+s.dataset.i,d=barDrag;barDrag=null;
  if(d.from!==undefined)barSwap(d.from,to);else if(d.put){const [k,id]=d.put.split(':');barSet(to,k==='s'?{s:id}:{i:id});}
  if(panelKind==='hotbar')refreshPanel();});
document.addEventListener('dragend',()=>{barDrag=null;});

/* ---- the editor ---- */
PANELS.hotbar=()=>{const b=getBar(),c=CLASSES[P.cls];
  const icon=e=>e?(e.s?(typeof skillIconURL==='function'?`<img src="${skillIconURL(e.s)}" alt="">`:`<span>${SKILLS[e.s].g}</span>`):(typeof itemIconURL==='function'?`<img src="${itemIconURL(e.i)}" alt="">`:`<span>${ITEMS[e.i].g}</span>`)):'';
  const nameOf=e=>e?(e.s?SKILLS[e.s].name:ITEMS[e.i].name):'Empty';
  let h=`<h2>Hotbar</h2><div class="sub">Pick a slot, then tap a skill or an item to put it there. Something already on the bar swaps places. Hold any skill or item here or on the bar (or rest the mouse on it) to see what it does.${matchMedia('(pointer:fine)').matches?' You can also drag slots onto each other, or drag from this list onto the bar.':''}</div>`;
  h+=`<div class="hbslots" role="radiogroup" aria-label="Hotbar slots">`+b.map((e,i)=>`<button class="hbs${i===barSel?' on':''}" role="radio" aria-checked="${i===barSel}" data-act="hbsel" data-arg="${i}" title="Slot ${i+1}: ${esc(nameOf(e))}">${icon(e)}<em>${i+1}</em></button>`).join('')+`</div>`;
  h+=`<div class="tbtns" style="justify-content:flex-start;margin:6px 0"><span class="muted" style="font-size:12px">Slot ${barSel+1}: <b>${esc(nameOf(b[barSel]))}</b>${b[barSel]&&b[barSel].s&&typeof skTypeTag==='function'?' '+skTypeTag(b[barSel].s):''}</span>${b[barSel]?`<button class="btn small" data-act="hbclear">Clear slot</button>`:''}</div>`;
  // (v1.95.0) the selected slot's skill: choose its cast level right here (cheaper SP, smaller effect), same as in the Skills window
  {const cur=(typeof editRow!=='undefined'&&editRow&&typeof rowGet==='function')?rowGet(editRow)[barSel]:b[barSel],sid=cur&&cur.s,L=sid?P.skills[sid]||0:0;
    if(sid&&L>=2&&typeof castLvPicker==='function')h+=`<div class="hblv"><span>${esc(SKILLS[sid].name)} · ${SKILLS[sid].sp(castLv(sid))} SP</span>${castLvPicker(sid)}</div>`;
    else if(sid&&L===1)h+=`<div class="hblv muted">${esc(SKILLS[sid].name)} has only level 1 so far.</div>`;}
  const skills=c.skills.filter(id=>P.skills[id]&&SKILLS[id].kind!=='passive');
  const on=k=>b.some(x=>x&&(x.s?'s:'+x.s:'i:'+x.i)===k);
  // (v1.93.0) skills in three groups (single target, area, buffs and healing), each with its SP cost and cooldown
  const grp=id=>{const t=typeof skType==='function'?skType(id):null,k=t&&t.k;return k==='one'?0:k==='area'||k==='nova'?1:2;};
  const spOf=id=>{const s=SKILLS[id],l=castLv(id)||1;try{return Math.round(typeof s.sp==='function'?s.sp(l):(s.sp||0));}catch(e){return 0;}};
  const cdOf=id=>{const c=SKILLS[id].cd;return c?(c<10?+c.toFixed(1):Math.round(c))+'s':'';};
  const btn=id=>`<button class="hbp${on('s:'+id)?' used':''}" draggable="true" data-bar="s:${id}" data-act="hbput" data-arg="s:${id}" title="${esc(SKILLS[id].name)}">${icon({s:id})}<span>${esc(SKILLS[id].name)}${typeof skTypeTag==='function'?skTypeTag(id):''}<small class="hbcost"><b>${spOf(id)} SP</b>${cdOf(id)?` · ${cdOf(id)}`:''}</small></span></button>`;
  const GRP=['Single target','Area','Buffs & healing'];
  h+=`<h3>Skills</h3>`+(skills.length?[0,1,2].map(g=>{const ids=skills.filter(id=>grp(id)===g);return ids.length?`<h4 class="hbgrp g${g}">${GRP[g]} <i>${ids.length}</i></h4><div class="hbpick">`+ids.map(btn).join('')+`</div>`:'';}).join(''):`<div class="sub">No skills learned yet. Learn them in the Skills window.</div>`);
  const items=[...new Set(P.inv.filter(e=>barItemOk(e.id)).map(e=>e.id)),...['red','orange','blue','scroll'].filter(id=>ITEMS[id])];
  const uniq=[...new Set(items)];
  h+=`<h3>Items</h3><div class="hbpick">`+uniq.filter(id=>!barGear(id)).map(id=>{const n=invFind(id);return `<button class="hbp${on('i:'+id)?' used':''}" draggable="true" data-bar="i:${id}" data-act="hbput" data-arg="i:${id}" title="${esc(ITEMS[id].name)}">${icon({i:id})}<span>${esc(ITEMS[id].name)} <i>×${n?n.n:0}</i></span></button>`;}).join('')+`</div>`;
  {const gear=[...new Set([...Object.values(P.eq||{}).filter(Boolean).map(e=>e.id),...P.inv.map(e=>e.id)].filter(barGear))];
    h+=`<h3>Equipment</h3>`+(gear.length?`<div class="sub">Tap it on the bar to put it on, to swap gear for each monster.</div><div class="hbpick">`+gear.map(id=>`<button class="hbp${on('i:'+id)?' used':''}" draggable="true" data-bar="i:${id}" data-act="hbput" data-arg="i:${id}" title="${esc(ITEMS[id].name)}">${icon({i:id})}<span>${esc(ITEMS[id].name)}${barWorn(id)?' <i>✓ worn</i>':''}</span></button>`).join('')+`</div>`:`<div class="sub">No equipment in your bag.</div>`);}
  h+=`<div class="tbtns"><button class="btn small" data-act="hbreset">Reset to the usual layout</button><button class="btn small" data-act="close">Done</button></div>`;return h;};
PANEL_ACTS.hbsel=i=>{hbPutLast.a='';barSel=clamp(+i||0,0,BAR_N-1);refreshPanel();};
/* (v2.3.501, user report) a double tap on a phone put the same skill in twice: the first tap filled the slot and moved
   on to the next empty one, the second moved it there. The same pick again within 0.7 s is ignored now. */
let hbPutLast={a:'',t:0};
PANEL_ACTS.hbput=arg=>{const t=performance.now();if(arg===hbPutLast.a&&t-hbPutLast.t<700)return;hbPutLast={a:arg,t};const [k,id]=arg.split(':');barSet(barSel,k==='s'?{s:id}:{i:id});sfx('click');
  const b=getBar(),next=b.findIndex((x,j)=>j>barSel&&!x);barSel=next>=0?next:barSel;refreshPanel();};
PANEL_ACTS.hbclear=()=>{barSet(barSel,null);refreshPanel();};
PANEL_ACTS.hbreset=()=>{P.bar=null;P.hot=null;getBar();rebuildHotbar();save();refreshPanel();};
if(typeof TH!=='undefined')Object.assign(TH,{'Equipment':'อุปกรณ์','Tap it on the bar to put it on, to swap gear for each monster.':'แตะบนแถบเพื่อสวมใส่ เปลี่ยนอุปกรณ์ตามมอนสเตอร์','No equipment in your bag.':'ไม่มีอุปกรณ์ในกระเป๋า','✓ worn':'✓ สวมอยู่'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Wearing (.+)$/,'สวมอยู่: $1']);
