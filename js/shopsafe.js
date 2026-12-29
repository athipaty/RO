"use strict";
/* ================= shop safety (v2.3.0, user request: "I pressed Sell all by accident and could not get it back") =================
   (v2.3.3, user request: it took room on the screen) the Buy back list is gone; the questions below stay.
   2. "Sell all monster loot" and a stack's "Sell all" first show what will go and the gold, with Sell and Cancel.
   3. Valuable gear (refined, with a card in it, or Rare and better) asks before it is sold; ordinary pieces stay one tap.
   4. A buy that costs more than a quarter of your gold (and at least 1,000) asks before it goes through.
   5. Settings > Shop: "Ask before selling" (on by default) turns off 2-4 for players who want speed. */
const SB={el:null,cb:null};
const sbAsk=()=>SETS.askSell!==false;
const sbTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const sbT=s=>sbTh()&&typeof TH!=='undefined'&&TH[s]?TH[s]:s;
const sbEach=e=>typeof sellValueOf==='function'?sellValueOf(e):sellValue(e.id);
/* ---- (v2.3.529, user request) the shops get full of one kind of monster loot ----
   Each day a hero sells monster loot (Etc) at full price for the first 200 of each kind; the next 300 of that kind pay 60%,
   and past 500 they pay 30%. The count is per hero and per day (it starts again at midnight) and covers every shop and
   selling from the cart. Gear, potions and scrolls are not affected. */
const SELL_TIERS=[[200,1],[500,.6],[Infinity,.3]];
const sellDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function sellSold(id){const s=P.soldDay;return s&&s.d===sellDay()&&s.c?(s.c[id]||0):0;}
const sellCapped=e=>ITEMS[e.id]&&ITEMS[e.id].type==='etc';
// gold for selling n of e right now
function sellFor(e,n){const each=sbEach(e);if(!sellCapped(e))return each*n;let done=sellSold(e.id),left=n,g=0;
  for(const [upTo,k] of SELL_TIERS){if(left<=0)break;const room=Math.max(0,upTo-done),m=Math.min(left,room);if(m>0){g+=Math.max(m>0?1:0,Math.round(each*k*m));left-=m;done+=m;}}return g;}
function sellRecord(e,n){if(!sellCapped(e)||!(n>0))return;const d=sellDay();if(!P.soldDay||P.soldDay.d!==d)P.soldDay={d,c:{}};P.soldDay.c[e.id]=(P.soldDay.c[e.id]||0)+n;}
// how much the shops pay for the next one, as a share: 1, .6 or .3
function sellRate(id){const done=sellSold(id);for(const [upTo,k] of SELL_TIERS)if(done<upTo)return k;return .3;}
function sellRateNote(e){if(!sellCapped(e))return '';const k=sellRate(e.id),left=200-sellSold(e.id);
  if(k<1)return sbTh()?`วันนี้ร้านมี ${ITEMS[e.id].name} เยอะแล้ว: รับซื้อ ${Math.round(k*100)}%`:`The shops have plenty of ${ITEMS[e.id].name} today: they pay ${Math.round(k*100)}%`;
  return e.n>left?(sbTh()?`ราคาเต็มอีก ${left} ชิ้นวันนี้ ที่เหลือราคาลดลง`:`Full price for ${left} more today, then less`):'';}
window.sellFor=sellFor;window.sellRecord=sellRecord;window.sellRate=sellRate;window.sellRateNote=sellRateNote;
if(typeof SAVE_EXTRA!=='undefined'&&!SAVE_EXTRA.includes('soldDay'))SAVE_EXTRA.push('soldDay');
const sbValuable=e=>!!e&&e.n===undefined&&((e.r||0)>0||(Array.isArray(e.s)&&e.s.some(Boolean))||rarityOf(e.id)>=2);

/* ---- the confirm box ---- */
function sbConfirm(o,cb){let el=SB.el;
  if(!el){el=SB.el=document.createElement('div');el.id='sellAsk';el.innerHTML='<div class="sacard frame" role="dialog" aria-modal="true"></div>';document.body.appendChild(el);
    // a tap outside the card is Cancel
    el.addEventListener('click',ev=>{if(ev.target===el){sbClose();return;}const b=ev.target.closest('button');if(!b)return;const go=b.dataset.k==='yes',f=SB.cb;sbClose();if(go&&f)f();});}
  SB.cb=cb;
  el.firstChild.innerHTML=`<div class="sat">${esc(o.title)}</div>`+(o.lines&&o.lines.length?`<div class="sal">${o.lines.join('')}</div>`:'')+
    (o.total!==undefined?`<div class="sas"><span>${sbT(o.gain?'You get':'You pay')}</span><b class="gold">${fmt(o.total)}</b></div>`:'')+
    (o.note?`<div class="san">${esc(o.note)}</div>`:'')+
    `<div class="sab"><button class="btn" type="button" data-k="no">${sbT('Cancel')}</button><button class="btn primary" type="button" data-k="yes">${esc(o.yes)}</button></div>`;
  el.hidden=false;sfx('click');}
function sbClose(){if(SB.el)SB.el.hidden=true;SB.cb=null;}
const sbLine=(e,n,gold)=>`<div class="row">${icon(ITEMS[e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(e.id)}">${itemName(e)}${n>1||e.n!==undefined?` <span class="muted">×${n}</span>`:''}</div></div><span class="gold">${fmt(gold)}</span></div>`;

/* ---- selling ---- */
// (v2.3.784, user request) things no shop buys (Tongs Shards, Sigil Tongs): a tap shows the item's card, which says what they are for
const sbNoShop=e=>{if(!ITEMS[e.id].noShop)return false;sfx('click');if(typeof showItemCard==='function')showItemCard(e.id);return true;};
PANEL_ACTS.sell=(i,cnt)=>{const e=P.inv[+i];if(!e||sbNoShop(e))return;const each=sbEach(e);
  const sellN=n=>{const k=P.inv.indexOf(e);if(k<0)return;n=e.n!==undefined?Math.min(n,e.n):1;const got=sellFor(e,n);sellRecord(e,n);P.gold+=got;sfx('coin');
    if(e.n!==undefined){e.n-=n;if(e.n<=0)P.inv.splice(k,1);}else P.inv.splice(k,1);
    addLog(sbTh()?`ขาย ${n>1?n+' ':''}${itemName(e)} ได้ ${fmt(got)} gold`:`Sold ${n>1?n+' ':''}${itemName(e)} for ${fmt(got)} gold.`,'l-loot');qtyDone();};
  if(cnt>0){sellN(cnt);return;} // (v2.3.461) the tile's card already asked how many and showed what it is
  if(e.n!==undefined&&e.n>1){qtyAsk({id:e.id,max:e.n,def:e.n,verb:'Sell',unit:each,gain:true,priceFn:n=>sellFor(e,n)},sellN);return;}
  if(sbAsk()&&sbValuable(e))sbConfirm({title:sbTh()?`ขาย ${itemName(e)}?`:`Sell ${itemName(e)}?`,lines:[sbLine(e,1,each)],total:each,gain:true,yes:sbT('Sell')},()=>sellN(1));
  else sellN(1);};
PANEL_ACTS.sellstack=i=>{const e=P.inv[+i];if(!e||!(e.n>0)||sbNoShop(e))return;const each=sellValue(e.id);
  const go=()=>{const k=P.inv.indexOf(e);if(k<0)return;const g=sellFor(e,e.n);sellRecord(e,e.n);P.gold+=g;P.inv.splice(k,1);sfx('coin');
    addLog(sbTh()?`ขาย ${e.n} ${ITEMS[e.id].name} ได้ ${fmt(g)} gold`:`Sold ${e.n} ${ITEMS[e.id].name} for ${fmt(g)} gold.`,'l-loot');qtyDone();};
  if(sbAsk())sbConfirm({title:sbTh()?`ขาย ${ITEMS[e.id].name} ทั้งหมด?`:`Sell all ${ITEMS[e.id].name}?`,lines:[sbLine(e,e.n,sellFor(e,e.n))],total:sellFor(e,e.n),gain:true,yes:sbT('Sell'),note:sellRateNote(e)},go);else go();};
/* (v2.3.461, user request) a Sell tile opens the item's card: what it is, its sigils, how many, the gold, and Sell */
PANEL_ACTS.sellt=i=>{const e=P.inv[+i];if(!e||sbNoShop(e))return;const it=ITEMS[e.id],each=sbEach(e),gear=it.type!=='use'&&it.type!=='etc'&&it.type!=='card';
  const desc=(gear&&typeof itemDesc==='function'?itemDesc(e,true):(it.desc||''))+(typeof sellSigHtml==='function'?sellSigHtml(e):'')+(typeof wtLine==='function'?wtLine(e):'');
  const warn=sbValuable(e)?(sbTh()?'ของมีค่า: ขายแล้วซื้อคืนไม่ได้':'Valuable: once sold it is gone'):sellRateNote(e);
  const max=e.n!==undefined?Math.max(1,e.n):1;
  qtyAsk({id:e.id,name:itemName(e),max,def:max,verb:sbT('Sell'),unit:each,gain:true,priceFn:n=>sellFor(e,n),card:{kind:typeof qtyKind==='function'?qtyKind(it):'',desc,warn}},n=>{const k=P.inv.indexOf(e);if(k>=0)PANEL_ACTS.sell(k,n);});};
// (v2.3.480, user request) the smith's refining ores stay out of Sell all (one at a time they still sell)
const SB_KEEP_ORE=new Set(['emberore','glintstone']);
const sbLootOk=e=>ITEMS[e.id].type==='etc'&&!ITEMS[e.id].keep&&!ITEMS[e.id].noAsk&&!ITEMS[e.id].noShop&&!SB_KEEP_ORE.has(e.id);
const sbLoot=()=>P.inv.filter(sbLootOk);
PANEL_ACTS.sellall=()=>{const list=sbLoot();if(!list.length)return;const tot=list.reduce((a,e)=>a+sellFor(e,e.n),0);
  const go=()=>{let g=0;P.inv=P.inv.filter(e=>{if(sbLootOk(e)){g+=sellFor(e,e.n);sellRecord(e,e.n);return false;}return true;});
    P.gold+=g;sfx('coin');addLog(sbTh()?`ขายของจากมอนสเตอร์ได้ ${fmt(g)} gold`:`Sold your loot for ${fmt(g)} gold.`,'l-loot');qtyDone();};
  if(!sbAsk()){go();return;}
  const lines=list.slice().sort((a,b)=>sellFor(b,b.n)-sellFor(a,a.n)).map(e=>sbLine(e,e.n,sellFor(e,e.n)));
  sbConfirm({title:sbTh()?`ขายของจากมอนสเตอร์ ${list.length} อย่าง?`:`Sell ${list.length} kind${list.length===1?'':'s'} of monster loot?`,lines,total:tot,gain:true,yes:sbT('Sell all'),note:P.inv.some(e=>SB_KEEP_ORE.has(e.id))?(sbTh()?'แร่สำหรับตีบวก (Ember Ore, Glintstone) ไม่ถูกขาย':'Refining ore (Ember Ore, Glintstone) is kept.'):''},go);};

/* (v2.3.477, user request) Sell all on every Sell tab: what the tab shows, minus kept items and valuable gear */
function sbCatList(){const gear=shopCat==='equip';return P.inv.filter(e=>itemCat(e.id)===shopCat&&(!gear||ITEMS[e.id].type===shopGear)&&!ITEMS[e.id].keep&&!ITEMS[e.id].noShop&&!(gear&&sbValuable(e)));}
PANEL_ACTS.sellcat=()=>{const list=sbCatList();if(!list.length)return;const val=e=>sellFor(e,e.n||1),tot=list.reduce((a,e)=>a+val(e),0);
  const go=()=>{const set=new Set(list);let g=0;P.inv=P.inv.filter(e=>{if(set.has(e)){g+=val(e);sellRecord(e,e.n||1);return false;}return true;});
    P.gold+=g;sfx('coin');addLog(sbTh()?`ขาย ${list.length} อย่าง ได้ ${fmt(g)} gold`:`Sold ${list.length} item${list.length===1?'':'s'} for ${fmt(g)} gold.`,'l-loot');qtyDone();};
  if(!sbAsk()){go();return;}
  const lines=list.slice().sort((a,b)=>val(b)-val(a)).map(e=>sbLine(e,e.n||1,val(e)));
  const kept=shopCat==='equip'&&P.inv.some(e=>ITEMS[e.id].type===shopGear&&sbValuable(e));
  sbConfirm({title:sbTh()?`ขาย ${list.length} อย่าง?`:`Sell ${list.length} item${list.length===1?'':'s'}?`,lines,total:tot,gain:true,yes:sbT('Sell all'),
    note:kept?(sbTh()?'ของมีค่า (ตีบวก ใส่ซิกิล หรือหายาก) ไม่ถูกขาย':'Valuable gear (refined, with sigils, or rare) is kept.'):''},go);};

/* ---- buying: a big buy asks first ---- */
{const _buy=PANEL_ACTS.buy;PANEL_ACTS.buy=function(id){const _qa=qtyAsk;
  // the amount box hands over n; ask before a buy that takes a big part of your gold
  qtyAsk=(o,cb)=>_qa(o,n=>{const it=ITEMS[id],cost=it.price*n;
    if(sbAsk()&&cost>=1000&&cost>P.gold/4)sbConfirm({title:sbTh()?`ซื้อ ${n>1?n+' ':''}${it.name}?`:`Buy ${n>1?n+' ':''}${it.name}?`,lines:[sbLine({id},n,cost)],total:cost,yes:sbT('Buy'),
      note:sbTh()?`เหลือ ${fmt(P.gold-cost)} gold`:`You will have ${fmt(P.gold-cost)} gold left.`},()=>cb(n));
    else cb(n);});
  try{return _buy.apply(this,arguments);}finally{qtyAsk=_qa;}};}

// a new hero (or another character): no box left open
{const _sw=startWith;startWith=function(){sbClose();return _sw.apply(this,arguments);};}
// closing the window closes the box too
{const _cp=typeof closePanel==='function'?closePanel:null;if(_cp)closePanel=function(){sbClose();return _cp.apply(this,arguments);};}

/* ---- Settings > Shop ---- */
PANEL_ACTS.setasksell=()=>{SETS.askSell=!sbAsk();saveSets();sfx('click');refreshPanel();};
{const _st=PANELS.settings;PANELS.settings=function(){let h=_st.apply(this,arguments);
  const row=`<h3>${sbT('Shop')}</h3><div class="setlist"><div class="setrow"><div class="grow"><div class="nm">${sbT('Ask before selling')}</div><div class="ds">${sbT('Sell all, valuable gear and big buys ask first')}</div></div>${toggle('setasksell',sbAsk(),sbT('Ask before selling'))}</div></div>`;
  const at=h.indexOf(`<h3>${sbT('Account')}</h3>`);return at>=0?h.slice(0,at)+row+h.slice(at):h+row;};}

{const st=document.createElement('style');st.textContent=`
#sellAsk{position:fixed;inset:0;z-index:95;background:rgba(5,8,14,.7);display:flex;align-items:center;justify-content:center}
#sellAsk .sacard{width:min(340px,calc(100vw - 24px));max-height:min(80vh,560px);display:flex;flex-direction:column;gap:8px;padding:14px;background:linear-gradient(#1c2540,#121829);box-shadow:0 10px 40px rgba(0,0,0,.6)}
#sellAsk[hidden]{display:none}
#sellAsk .sat{font-weight:800;font-size:16px}
#sellAsk .sal{overflow:auto;min-height:0;flex:1 1 auto;max-height:46vh}
#sellAsk .sas{display:flex;justify-content:space-between;font-weight:700;border-top:1px solid rgba(255,255,255,.12);padding-top:6px}
#sellAsk .san{font-size:12px;opacity:.75}
#sellAsk .sab{display:flex;gap:8px}#sellAsk .sab .btn{flex:1;min-height:42px}#sellAsk .sab .btn.primary{background:linear-gradient(#ffe08a,#e0a83a);color:#2a1a05}`;document.head.appendChild(st);}

if(typeof TH!=='undefined')Object.assign(TH,{'You get':'คุณได้','You pay':'คุณจ่าย','Shop':'ร้านค้า','Ask before selling':'ถามก่อนขาย',
  'Not for shops':'ไม่รับซื้อ','Monster loot':'ของจากมอนสเตอร์','Monster loot · refining ore stays':'ของจากมอนสเตอร์ · แร่ตีบวกไม่ถูกขาย','Valuable gear stays':'ของมีค่าไม่ถูกขาย','Sell all, valuable gear and big buys ask first':'ขายทั้งหมด ของสวมใส่มีค่า และการซื้อราคาสูงจะถามก่อน'});
