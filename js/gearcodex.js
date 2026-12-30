"use strict";
/* ================= the Equipment tab at the Grand Library =================
   Every piece of equipment and where it comes from: the monsters that drop it (picture, level, region and drop
   chance), the General Store price, and whether Brannoc forges it. Filter by slot, by source and by ability;
   sort by level, best drop chance, strongest stat, name or owned first. Monster sources that are world bosses you
   have not defeated stay hidden. Job (v1.53.3): only the gear that job can wear (weapons are the only job-locked
   slot, so armour and accessories show for every job), as in the Bestiary. Choices are remembered with the Sigil Codex's. */
Object.assign(CODEX,Object.assign({gslot:'all',gsrc:'drop',gab:'all',gsort:'lv',gjob:'all'},CODEX));
const GEAR_SLOTS=[['all','All'],['weapon','Weapon'],['armor','Armour'],['head','Head'],['face','Face'],['mouth','Mouth'],['shoes','Shoes'],['accessory','Accessory']];
const GEAR_SRCS=[['all','All'],['drop','Monster drop'],['shop','Shop'],['forge','Forge'],['other','Quests & events']];
const GEAR_ABS=[...CODEX_ABS,['vs_beast','vs Beast'],['vs_insect','vs Insect'],['vs_plant','vs Plant'],['vs_spirit','vs Spirit'],['vs_undead','vs Undead']];
// (v2.3.149, user request: no Move speed) the list above is fixed when the game loads, so any bonus gear has that is not
// on it (Move speed, EXP, Gold, resistances...) never got a chip. Now every bonus the gear really has gets one.
const GEAR_AB_EXTRA={move:'Move speed %',exp:'EXP %',gold:'Gold %',ailres:'Ailment resist %'};
function gearAbsFor(pool){const keys=new Set();for(const x of pool){for(const k of ['atk','matk','def'])if(x.it[k])keys.add(k);if(x.it.b)for(const k in x.it.b)if(x.it.b[k])keys.add(k);}
  const out=GEAR_ABS.filter(([k])=>keys.has(k));
  for(const k of keys)if(!out.some(a=>a[0]===k))out.push([k,gearAbName(k)]);return out;}
const gearAbName=k=>{const a=GEAR_ABS.find(a=>a[0]===k);if(a)return a[1];if(GEAR_AB_EXTRA[k])return GEAR_AB_EXTRA[k];
  if(typeof SIG3_NAME!=='undefined'&&SIG3_NAME[k])return SIG3_NAME[k]+(k.startsWith('res_')?' −%':'');return k.toUpperCase();};
const gearStat=(it,k)=>k==='atk'||k==='matk'||k==='def'?(it[k]||0)+((it.b&&it.b[k])||0):((it.b&&it.b[k])||0);
// (v2.3.29) who drops what, worked out once instead of on every tap (it went through every monster for every item)
let GEAR_DROPS=null;
function gearDropIdx(){if(GEAR_DROPS&&GEAR_DROPS.n===Object.keys(MOBS).length)return GEAR_DROPS.idx;const idx={};
  for(const m of Object.values(MOBS))for(const [d,ch] of m.drops||[])(idx[d]||(idx[d]=[])).push({m,ch});
  GEAR_DROPS={n:Object.keys(MOBS).length,idx};return idx;}
function gearAll(){const kk=codexKills(),forged=new Set(typeof FORGES!=='undefined'?FORGES.map(r=>r[0]):[]);
  return Object.entries(ITEMS).filter(([,it])=>GEAR.includes(it.type)).map(([id,it])=>{
    const src=(gearDropIdx()[id]||[]).filter(x=>!x.m.world||kk[x.m.id]);
    src.sort((a,b)=>b.ch-a.ch||a.m.lv-b.m.lv);
    const shop=typeof SHOP!=='undefined'&&(SHOP.includes(id)||(typeof ROYAL_SHOP!=='undefined'&&ROYAL_SHOP.includes(id))),rc=!!it.rcSet,forge=forged.has(id)||rc;
    return {id,it,src,shop,forge,rc,other:!src.length&&!shop&&!forge,best:src.length?src[0].ch:0};});}
// sigil slots: the usual count as dots; gear from monsters rolls one fewer to two more (js/slotvar.js)
function gearSlotsHtml(x){const n=x.it.slots|0,max=typeof MAX_SLOTS!=='undefined'?MAX_SLOTS:4;
  const pips=Array.from({length:max},(_,i)=>`<i class="pip${i<n?' on':''}"></i>`).join('');
  let h=`<div class="gxslots"><span class="pips" aria-hidden="true">${pips}</span><span>${n?`${n} sigil slot${n>1?'s':''}`:'No sigil slots'}</span></div>`;
  if(x.src.length&&typeof rollSlots==='function'){const bc=typeof BC_BY!=='undefined'&&BC_BY[x.id],lo=bc?1:Math.max(0,n-1),hi=bc?3:Math.min(ROLL_SLOTS,n+2);
    if(hi>lo)h+=`<div class="ds gxroll">From monsters: ${lo}–${hi} slots (usually ${bc?(bc.relic?2:1):n})</div>`;
    if(bc)h+=`<div class="ds gxroll" data-noi18n>${bcT('Boss gear: Brannoc can cut it up to 4','ของบอส: เจาะเพิ่มที่โรงตีเหล็กได้ถึง 4 ช่อง')}</div>`;}
  return h;}
// (v2.3.43, user request) counted once per Library list, not once per card
let GEAR_OWN=null;
function gearOwned(id){if(GEAR_OWN){if(!(id in GEAR_OWN))GEAR_OWN[id]=gearOwned0(id);return GEAR_OWN[id];}return gearOwned0(id);}
function gearOwned0(id){let n=0;for(const e of [...P.inv,...(P.storage||[])])if(e.id===id)n+=e.n||1;for(const e of Object.values(P.eq||{}))if(e&&e.id===id)n++;return n;}
function gearCodexHtml(){GEAR_OWN={};try{return gearCodexHtml0.apply(this,arguments);}finally{GEAR_OWN=null;}}
function gearCodexHtml0(){
  const all=gearAll(),pct=c=>typeof pctTxt==='function'?pctTxt(c):Math.round(c*1000)/10+'%';
  const bySrc={all:x=>true,drop:x=>x.src.length,shop:x=>x.shop,forge:x=>x.forge,other:x=>x.other};
  const jobs=(typeof JOB_FIRST!=='undefined'?JOB_FIRST:[]).filter(j=>CLASSES[j]);
  if(CODEX.gjob!=='all'&&!jobs.includes(CODEX.gjob))CODEX.gjob='all';
  // (v2.3.42, user request) like the store: Slot first, and the Job row only once Weapon is picked (jobs only change weapons)
  if(CODEX.gslot!=='weapon')CODEX.gjob='all';
  const byJob=x=>CODEX.gjob==='all'||x.it.type!=='weapon'||CLASSES[CODEX.gjob].weapons.includes(x.it.wt);
  const bySlot=x=>(CODEX.gslot==='all'||x.it.type===CODEX.gslot)&&byJob(x);
  const pool=all.filter(x=>bySlot(x)&&bySrc[CODEX.gsrc](x));
  const abs=gearAbsFor(pool);
  // (v2.3.147, user request) pick several abilities at once: the list shows gear that has all of them, and each one gets
  // its own "Most ..." sort. CODEX.gab is 'all' or a comma list ('agi,hit').
  let sel=gxSel().filter(k=>abs.some(a=>a[0]===k));CODEX.gab=sel.length?sel.join(','):'all';
  if(CODEX.gsort==='stat')CODEX.gsort=sel.length?'stat:'+sel[0]:'lv';
  if(/^stat:/.test(CODEX.gsort)&&!sel.includes(CODEX.gsort.slice(5)))CODEX.gsort=sel.length?'stat:'+sel[0]:'lv';
  if(CODEX.gsort==='chance'&&CODEX.gsrc!=='drop')CODEX.gsort='lv';
  const hasAll=(x,ks)=>ks.every(k=>gearStat(x.it,k));
  let list=pool.filter(x=>hasAll(x,sel));
  const lv=x=>x.it.lv||1;
  const sorters={lv:(a,b)=>lv(a)-lv(b)||PF_COLL.compare(a.it.name,b.it.name),lvd:(a,b)=>lv(b)-lv(a)||PF_COLL.compare(a.it.name,b.it.name),
    chance:(a,b)=>b.best-a.best||lv(a)-lv(b),
    slots:(a,b)=>((b.it.slots|0)-(a.it.slots|0))||lv(a)-lv(b),name:(a,b)=>PF_COLL.compare(a.it.name,b.it.name),own:(()=>{const m={},o=x=>m[x.id]!==undefined?m[x.id]:(m[x.id]=gearOwned(x.id)>0);return (a,b)=>o(b)-o(a)||lv(a)-lv(b);})()};
  for(const k of sel)sorters['stat:'+k]=(a,b)=>gearStat(b.it,k)-gearStat(a.it,k)||lv(a)-lv(b);
  list=[...list].sort(sorters[CODEX.gsort]||sorters.lv);
  const chip=(act,val,label,on,n)=>`<button type="button" class="cxchip${on?' on':''}" aria-pressed="${on}" data-act="${act}" data-arg="${val}">${label}${n!==undefined?` <span>${n}</span>`:''}</button>`;
  const dropN=all.filter(x=>x.src.length).length;
  let h=`<div class="sub">${all.length} pieces of equipment · ${dropN} drop from monsters.</div>`;
  const myJob=P&&P.cls&&P.cls!=='novice'?((CLASSES[P.cls]&&CLASSES[P.cls].base)||P.cls):null;
  let jr='';if(jobs.length&&CODEX.gslot==='weapon')jr=`<div class="cxrow"><span class="cxlbl">Job</span><div class="cxchips">`+chip('gxjob','all','All',CODEX.gjob==='all')+jobs.map(j=>chip('gxjob',j,esc(CLASSES[j].name)+(j===myJob?' <i aria-hidden="true">★</i>':''),CODEX.gjob===j,all.filter(x=>(x.it.type!=='weapon'||CLASSES[j].weapons.includes(x.it.wt))&&bySrc[CODEX.gsrc](x)).length)).join('')+`</div></div>`;
  h+=`<div class="cxrow"><span class="cxlbl">Slot</span><div class="cxchips">`+GEAR_SLOTS.map(([k,l])=>{const n=all.filter(x=>(k==='all'||x.it.type===k)&&byJob(x)&&bySrc[CODEX.gsrc](x)).length;return n||k==='all'||CODEX.gslot===k?chip('gxslot',k,l,CODEX.gslot===k,n):'';}).join('')+`</div></div>`;h+=jr;
  if(abs.length)h+=`<div class="cxrow"><span class="cxlbl">Ability</span><div class="cxchips">`+chip('gxab','all','All',!sel.length)+abs.map(([k,l])=>{const on=sel.includes(k),n=pool.filter(x=>hasAll(x,on?sel:[...sel,k])).length;return n||on?chip('gxab',k,l,on,n):'';}).join('')+`</div></div>`+(sel.length?`<div class="ds gxhint" style="color:#ffe9a8;margin:-2px 0 4px">${sel.length>1?`Showing gear with all ${sel.length}: `:''}${sel.map(gearAbName).join(' + ')} · tap more abilities to add them, tap again to remove.</div>`:'');
  // (v2.3.30, user request) order: Job, Slot, Ability, Source, Sort
  h+=`<div class="cxrow"><span class="cxlbl">Source</span><div class="cxchips">`+GEAR_SRCS.map(([k,l])=>chip('gxsrc',k,l,CODEX.gsrc===k,all.filter(x=>bySlot(x)&&bySrc[k](x)).length)).join('')+`</div></div>`;
  const sorts=[['lv','Level ↑'],['lvd','Level ↓'],...(CODEX.gsrc==='drop'?[['chance','Best drop chance']]:[]),...sel.map(k=>['stat:'+k,`Most ${gearAbName(k)}`]),['slots','Most slots'],['name','Name'],['own','Owned first']];
  h+=`<div class="cxrow"><span class="cxlbl">Sort</span><div class="cxchips">`+sorts.map(([k,l])=>chip('gxsort',k,l,CODEX.gsort===k)).join('')+`</div></div>`;
  if(!list.length)return h+`<p class="muted">No equipment matches. Try another job, slot, source or ability.</p>`;
  h+=`<div class="cxlist gxlist">`;
  for(const x of list){const it=x.it,own=gearOwned(x.id),slot=(GEAR_SLOTS.find(s=>s[0]===it.type)||[0,it.type])[1];
    let desc='';try{desc=itemDesc({id:x.id,s:[]});}catch(e){desc='';}
    // (v2.3.28, user request) no 'Dropped by ...' line: the monster card under it already says who drops it
    desc=desc.replace(/(?:\s*·\s*)?(?:Boss relic: )?[Dd]ropped (?:only )?by [^.]*\.?/g,'').replace(/(?:\s*·\s*)?ดรอปจาก [^·]*?(?:เท่านั้น\s*)?(?=·|แข็งแกร่ง|$)/g,'').replace(/(ของล้ำค่าจากบอส:)\s*/,'$1 ').replace(/\s*·\s*$/,'').trim(); // slots get their own line below (v2.3.461: the Thai 'ดรอปจาก ...' too)
    if(sel.length)desc+=sel.map(k=>{const v=gearStat(it,k);return ` · <b class="cxon">${gearAbName(k)} ${v>0?'+':''}${v}</b>`;}).join('');
    const srcs=x.src.map(({m,ch})=>{const wh=typeof itemMobWhere==='function'?itemMobWhere(m):'',mp=typeof mobPicURL==='function'?mobPicURL(m.id):'';
      return `<div class="gxsrc">${mp?`<img src="${mp}" alt="" loading="lazy">`:''}<div class="grow"><b>${esc(m.name)}</b> <span class="muted">Lv ${m.lv}${m.boss?' · boss':''}</span>${wh?`<div class="ds">${wh.split(', ').map(z=>`<span>${esc(z)}</span>`).join(', ')}</div>`:''}</div><span class="gxpct">${pct(ch)}</span></div>`;}).join('');
    const price=(x.shop?`<span class="gxprice">Store · ${fmt(it.price||0)} gold</span>`:'')+(x.forge?`<span class="gxprice gxforge">${x.rc?'Map Set · forged by Brannoc':'Forged by Brannoc'}</span>`:'')+(x.other?`<span class="gxprice gxforge">Quests, festivals or bosses</span>`:''); // (v2.3.25, user request) the store price sits by the slot tag, top right
    h+=`<div class="cxcard gxcard${own?' have':''}" data-lv="${it.lv||1}"><div class="gxhead">${icon(it).replace(/ data-item="[^"]*"/,'')}<div class="grow"><div class="cxtop"><span class="nm" style="color:${rarityCol(x.id)}">${esc(it.name)}</span><span class="gxtagz">${own?`<span class="cxown">You have ${own}</span>`:''}${price}<span class="cxslot">${esc(slot)}</span></span></div>`+
      `<div class="ds">${desc}</div><div class="gxsl">${gearSlotsHtml(x)}</div></div>${typeof nbBtn==='function'?nbBtn(x.id):''}</div>`+
      (srcs?`<div class="gxsrcs">${srcs}</div>`:'')+`</div>`;}
  return h+`</div>`;}
PANEL_ACTS.gxsrc=v=>{CODEX.gsrc=v;saveCodex();sfx('click');refreshPanel();};
PANEL_ACTS.gxjob=v=>{CODEX.gjob=v;saveCodex();sfx('click');refreshPanel();};
PANEL_ACTS.gxslot=v=>{CODEX.gslot=v;saveCodex();sfx('click');refreshPanel();};
function gxSel(){return CODEX.gab&&CODEX.gab!=='all'?String(CODEX.gab).split(',').filter(Boolean):[];}
PANEL_ACTS.gxab=v=>{let sel=gxSel();
  if(v==='all'){sel=[];if(/^stat/.test(CODEX.gsort))CODEX.gsort='lv';}
  else if(sel.includes(v)){sel=sel.filter(k=>k!==v);if(CODEX.gsort==='stat:'+v)CODEX.gsort=sel.length?'stat:'+sel[0]:'lv';}
  else{sel.push(v);CODEX.gsort='stat:'+v;}
  CODEX.gab=sel.length?sel.join(','):'all';saveCodex();sfx('click');refreshPanel();};
PANEL_ACTS.gxsort=v=>{CODEX.gsort=v;saveCodex();sfx('click');refreshPanel();};
if(typeof TH!=='undefined')Object.assign(TH,{'Source':'แหล่งที่มา','Job':'อาชีพ','No equipment matches. Try another job, slot, source or ability.':'ไม่มีอุปกรณ์ที่ตรงกัน ลองเลือกอาชีพ ช่อง แหล่งที่มา หรือความสามารถอื่น','Slot':'ช่อง','Monster drop':'ดรอปจากมอนสเตอร์','Shop':'ร้านค้า','Forge':'ตีขึ้น','Quests & events':'เควสและอีเวนต์',
  'Face':'ใบหน้า','Most slots':'ช่องมากที่สุด','No sigil slots':'ไม่มีช่องซิกิล','Mouth':'ปาก','Best drop chance':'โอกาสดรอปสูงสุด','Forged by Brannoc':'แบรนน็อกตีให้ได้','Quests, festivals or bosses':'เควส เทศกาล หรือบอส',
  'No equipment matches. Try another slot, source or ability.':'ไม่มีอุปกรณ์ที่ตรงกัน ลองเลือกช่อง แหล่งที่มา หรือความสามารถอื่น'});
/* v2.0.27 (user request) Sigil Codex: once an ability is picked (STR, say), a Show row swaps the list between the
   sigils and the equipment that gives that ability, strongest first (same cards as the Equipment tab; the
   Equipment row above narrows it to that slot) */
if(typeof codexHtml==='function'){const _cxSigGear=codexHtml;codexHtml=function(){let h=_cxSigGear.apply(this,arguments);
  if(CODEX.ab==='all'){CODEX.sgear=0;return h;}
  const ab=CODEX.ab,slot=GEAR_SLOTS.some(s=>s[0]===CODEX.slot)?CODEX.slot:'all';
  const gear=gearAll().filter(x=>gearStat(x.it,ab)>0&&(slot==='all'||x.it.type===slot));
  const sigN=(h.match(/class="cxcard/g)||[]).length,on=!!CODEX.sgear;
  const chip=(v,l,n,sel)=>`<button type="button" class="cxchip${sel?' on':''}" aria-pressed="${sel}" data-act="cxsgear" data-arg="${v}">${l} <span>${n}</span></button>`;
  const row=`<div class="cxrow cxshow"><span class="cxlbl">Show</span><div class="cxchips">${chip(0,'Sigils',sigN,!on)}${chip(1,`Equipment with ${esc(gearAbName(ab))}`,gear.length,on)}</div></div>`;
  const cut=h.search(/<div class="cxlist|<p class="muted">No sigils match/);
  const head=cut<0?h:h.slice(0,cut);
  if(!on)return head+row+(cut<0?'':h.slice(cut));
  if(!gear.length)return head+row+`<p class="muted">No equipment gives ${esc(gearAbName(ab))}${slot!=='all'?' in this slot':''}.</p>`;
  const keep={gslot:CODEX.gslot,gsrc:CODEX.gsrc,gab:CODEX.gab,gsort:CODEX.gsort,gjob:CODEX.gjob};let g='';
  try{Object.assign(CODEX,{gslot:slot,gsrc:'all',gab:ab,gsort:'stat',gjob:'all'});g=gearCodexHtml();}finally{Object.assign(CODEX,keep);}
  const k=g.indexOf('<div class="cxlist gxlist">');return head+row+(k<0?'':g.slice(k));};}
PANEL_ACTS.cxsgear=v=>{CODEX.sgear=+v?1:0;saveCodex();sfx('click');refreshPanel();};
if(typeof TH!=='undefined')Object.assign(TH,{'Show':'แสดง','Sigils':'ซิกิล'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Equipment with (.+)$/,'อุปกรณ์ที่ให้ $1'],[/^No equipment gives (.+?)( in this slot)?\.$/,'ไม่มีอุปกรณ์ที่ให้ $1']);
// (v2.3.167) Thai for the newer ability chips and the map-set piece types (the Thai buildings test found them)
if(typeof TH!=='undefined')Object.assign(TH,{'Move speed %':'ความเร็วเคลื่อนที่ %','Ailment resist %':'ต้านสถานะผิดปกติ %','Fire damage taken −%':'ความเสียหายไฟที่ได้รับ −%',
  'EXP %':'EXP %','Gold %':'โกลด์ %','· Head':'· หัว','· Shoes':'· รองเท้า','· Accessory':'· เครื่องประดับ','Head':'หัว','Accessory':'เครื่องประดับ'});
// (v2.3.464) a stat-only line such as "LUK +3 · FLEE +8 · Lv 15+" (its "Dropped by" sentence taken out) reads the level in Thai
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^((?:[A-Z]{2,4} [+−-]?\d+%? · )+)Lv (\d+)\+$/,'$1เลเวล $2+']);
