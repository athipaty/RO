"use strict";
/* ================= shop safety (v2.3.0, user request: "I pressed Sell all by accident and could not get it back") =================
   1. Buy back: the shop remembers your last 10 sales (gear with its refine and cards, stacks with their count) and
      you can buy any of them back for exactly what you got, until you leave the game. Shown on top of the Sell tab.
   2. "Sell all monster loot" and a stack's "Sell all" first show what will go and the gold, with Sell and Cancel.
   3. Valuable gear (refined, with a card in it, or Rare and better) asks before it is sold; ordinary pieces stay one tap.
   4. A buy that costs more than a quarter of your gold (and at least 1,000) asks before it goes through.
   5. Settings > Shop: "Ask before selling" (on by default) turns off 2-4 for players who want speed. Buy back stays. */
const SB={list:[],max:10,el:null,cb:null};
const sbAsk=()=>SETS.askSell!==false;
const sbTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const sbT=s=>sbTh()&&typeof TH!=='undefined'&&TH[s]?TH[s]:s;
const sbEach=e=>typeof sellValueOf==='function'?sellValueOf(e):sellValue(e.id);
const sbValuable=e=>!!e&&e.n===undefined&&((e.r||0)>0||(Array.isArray(e.s)&&e.s.some(Boolean))||rarityOf(e.id)>=2);
// remember a sale (a copy: the bag's entry is gone or changed afterwards)
function sbRecord(e,n,gold){if(!e||!(gold>=0))return;const c=JSON.parse(JSON.stringify(e));if(c.n!==undefined)c.n=n;
  SB.list.unshift({e:c,gold:Math.round(gold)});if(SB.list.length>SB.max)SB.list.length=SB.max;}
function sbBack(i){const b=SB.list[+i];if(!b)return;const e=b.e,n=e.n!==undefined?e.n:1;
  if(P.gold<b.gold){addLog(sbTh()?`ต้องใช้ ${fmt(b.gold)} gold`:`You need ${fmt(b.gold)} gold.`,'l-bad');return;}
  if(carryWeight()+itemWeight(e.id)*n>maxWeight()){addLog(sbTh()?`แบก ${ITEMS[e.id].name} ไม่ไหว: หนักเกินไป`:`You cannot carry ${ITEMS[e.id].name}: too heavy.`,'l-bad');return;}
  P.gold-=b.gold;SB.list.splice(+i,1);
  if(e.n!==undefined)giveItem(e.id,n);else P.inv.push(e);
  sfx('coin');addLog(sbTh()?`ซื้อคืน ${n>1?n+' ':''}${itemName(e)} แล้ว`:`Bought back ${n>1?n+' ':''}${itemName(e)}.`,'l-loot');qtyDone();}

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
const sbBackNote=()=>sbTh()?'ขายไปแล้วซื้อคืนได้ที่ร้าน (10 รายการล่าสุด จนกว่าจะออกจากเกม)':'You can buy it back at the shop (last 10 sales, until you leave the game).';

/* ---- selling ---- */
PANEL_ACTS.sell=i=>{const e=P.inv[+i];if(!e)return;const each=sbEach(e);
  const sellN=n=>{const k=P.inv.indexOf(e);if(k<0)return;n=e.n!==undefined?Math.min(n,e.n):1;P.gold+=each*n;sfx('coin');sbRecord(e,n,each*n);
    if(e.n!==undefined){e.n-=n;if(e.n<=0)P.inv.splice(k,1);}else P.inv.splice(k,1);
    addLog(sbTh()?`ขาย ${n>1?n+' ':''}${itemName(e)} ได้ ${fmt(each*n)} gold`:`Sold ${n>1?n+' ':''}${itemName(e)} for ${fmt(each*n)} gold.`,'l-loot');qtyDone();};
  if(e.n!==undefined&&e.n>1){qtyAsk({id:e.id,max:e.n,def:e.n,verb:'Sell',unit:each,gain:true},sellN);return;}
  if(sbAsk()&&sbValuable(e))sbConfirm({title:sbTh()?`ขาย ${itemName(e)}?`:`Sell ${itemName(e)}?`,lines:[sbLine(e,1,each)],total:each,gain:true,yes:sbT('Sell'),note:sbBackNote()},()=>sellN(1));
  else sellN(1);};
PANEL_ACTS.sellstack=i=>{const e=P.inv[+i];if(!e||!(e.n>0))return;const each=sellValue(e.id);
  const go=()=>{const k=P.inv.indexOf(e);if(k<0)return;const g=each*e.n;P.gold+=g;sbRecord(e,e.n,g);P.inv.splice(k,1);sfx('coin');
    addLog(sbTh()?`ขาย ${e.n} ${ITEMS[e.id].name} ได้ ${fmt(g)} gold`:`Sold ${e.n} ${ITEMS[e.id].name} for ${fmt(g)} gold.`,'l-loot');qtyDone();};
  if(sbAsk())sbConfirm({title:sbTh()?`ขาย ${ITEMS[e.id].name} ทั้งหมด?`:`Sell all ${ITEMS[e.id].name}?`,lines:[sbLine(e,e.n,each*e.n)],total:each*e.n,gain:true,yes:sbT('Sell'),note:sbBackNote()},go);else go();};
const sbLoot=()=>P.inv.filter(e=>ITEMS[e.id].type==='etc'&&!ITEMS[e.id].keep);
PANEL_ACTS.sellall=()=>{const list=sbLoot();if(!list.length)return;const tot=list.reduce((a,e)=>a+sellValue(e.id)*e.n,0);
  const go=()=>{let g=0;const sold=[];P.inv=P.inv.filter(e=>{if(ITEMS[e.id].type==='etc'&&!ITEMS[e.id].keep){const v=sellValue(e.id)*e.n;g+=v;sold.push([e,v]);return false;}return true;});
    // the biggest sales are the ones worth getting back
    sold.sort((a,b)=>a[1]-b[1]);for(const [e,v] of sold)sbRecord(e,e.n,v);
    P.gold+=g;sfx('coin');addLog(sbTh()?`ขายของจากมอนสเตอร์ได้ ${fmt(g)} gold`:`Sold your loot for ${fmt(g)} gold.`,'l-loot');qtyDone();};
  if(!sbAsk()){go();return;}
  const lines=list.slice().sort((a,b)=>sellValue(b.id)*b.n-sellValue(a.id)*a.n).map(e=>sbLine(e,e.n,sellValue(e.id)*e.n));
  sbConfirm({title:sbTh()?`ขายของจากมอนสเตอร์ ${list.length} อย่าง?`:`Sell ${list.length} kind${list.length===1?'':'s'} of monster loot?`,lines,total:tot,gain:true,yes:sbT('Sell all'),note:sbBackNote()},go);};

/* ---- buying: a big buy asks first ---- */
{const _buy=PANEL_ACTS.buy;PANEL_ACTS.buy=function(id){const _qa=qtyAsk;
  // the amount box hands over n; ask before a buy that takes a big part of your gold
  qtyAsk=(o,cb)=>_qa(o,n=>{const it=ITEMS[id],cost=it.price*n;
    if(sbAsk()&&cost>=1000&&cost>P.gold/4)sbConfirm({title:sbTh()?`ซื้อ ${n>1?n+' ':''}${it.name}?`:`Buy ${n>1?n+' ':''}${it.name}?`,lines:[sbLine({id},n,cost)],total:cost,yes:sbT('Buy'),
      note:sbTh()?`เหลือ ${fmt(P.gold-cost)} gold`:`You will have ${fmt(P.gold-cost)} gold left.`},()=>cb(n));
    else cb(n);});
  try{return _buy.apply(this,arguments);}finally{qtyAsk=_qa;}};}
PANEL_ACTS.sbback=i=>sbBack(i);

/* ---- the Buy back list on the Sell tab ---- */
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{
  if(panelKind==='shop'&&shopTab!=='buy'&&SB.list.length&&!panel.querySelector('.sbbox')){
    const rows=SB.list.map((b,i)=>{const n=b.e.n!==undefined?b.e.n:1;return `<div class="row">${icon(ITEMS[b.e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(b.e.id)}">${itemName(b.e)}${n>1?` <span class="muted">×${n}</span>`:''}</div></div><span class="gold">${fmt(b.gold)}</span><button class="btn small" data-act="sbback" data-arg="${i}" ${P.gold>=b.gold?'':'disabled'}>${sbT('Buy back')}</button></div>`;}).join('');
    const box=document.createElement('div');box.className='sbbox';
    box.innerHTML=`<h3>${sbT('Buy back')}</h3><div class="ds">${sbTh()?'ของที่คุณเพิ่งขาย ซื้อคืนได้ในราคาเดิม':'What you just sold, for the gold you got for it.'}</div>${rows}`;
    // after the tabs, before the things to sell
    const first=panel.querySelector('[data-act="sellall"],[data-act="sell"],[data-act="sellstack"]'),row=first&&first.closest('.row'),none=[...panel.querySelectorAll('p.muted')].pop();
    const at=row||none;if(at&&at.parentNode)at.parentNode.insertBefore(box,at);else panel.appendChild(box);}}catch(e){}return r;};}
// a new hero (or another character) starts with an empty list
{const _sw=startWith;startWith=function(){SB.list=[];sbClose();return _sw.apply(this,arguments);};}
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
#sellAsk .sab{display:flex;gap:8px}#sellAsk .sab .btn{flex:1;min-height:42px}#sellAsk .sab .btn.primary{background:linear-gradient(#ffe08a,#e0a83a);color:#2a1a05}
#panel .sbbox{border:1px solid rgba(255,207,90,.35);border-radius:8px;padding:4px 8px 6px;margin:4px 0 8px;background:rgba(255,207,90,.05)}
#panel .sbbox h3{margin:4px 0 0}`;document.head.appendChild(st);}

if(typeof TH!=='undefined')Object.assign(TH,{'You get':'คุณได้','You pay':'คุณจ่าย','Buy back':'ซื้อคืน','Shop':'ร้านค้า','Ask before selling':'ถามก่อนขาย',
  'Sell all, valuable gear and big buys ask first':'ขายทั้งหมด ของสวมใส่มีค่า และการซื้อราคาสูงจะถามก่อน'});
