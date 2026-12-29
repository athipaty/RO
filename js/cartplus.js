"use strict";
/* ================= the pushcart, more useful (v2.3.523, user request) =================
   1. Auto-loot into the cart: when a pickup would push your bag over 89% of your weight limit (90% is "too heavy to
      attack"), the item rides in the cart instead, if it fits there. Quest items stay in the bag. On by default,
      switched in the cart window.
   2. Sell from the cart at any shop: the Sell tab's Cart side has a Sell all bar for the same kind of things
      Sell all would (monster loot on Etc; on the other tabs what that tab shows, never kept or valuable gear).
   3. Lock, search and sort in the cart window: a locked stack stays put when you take all out or sell from the cart;
      a search box filters both lists; the cart list can be sorted by name, weight or amount. */
(function(){
if(typeof PANELS==='undefined'||!PANELS.cart)return;
const th=()=>typeof LANG!=='undefined'&&LANG==='th';
const T=(en,tt)=>th()?tt:en;
const CART_AUTO_AT=.49; // (v2.3.527, user request) loot rides in the cart before your bag reaches half full: at 50% HP and SP stop coming back
const cartAutoOn=()=>hasCart()&&P.cartAuto!==false;
window.CART_Q='';
let CART_SORT=(()=>{try{return localStorage.getItem('embervale.cartSort')||'none';}catch(e){return 'none';}})();

/* ---- 1. auto-loot into the cart ---- */
function questNeeds(id){try{const a=QS().active;for(const q in a){const Q=QUESTS[q];if(Q&&Array.isArray(Q.obj)&&Q.obj.some(o=>o.item===id))return true;}}catch(e){}return false;}
function cartFits(id,n){const w=itemWeight(id)*n;if(cartWeight()+w>CART_WEIGHT)return false;
  const st=ITEMS[id]&&!isGearId(id)&&P.cart.some(x=>x.id===id&&x.n!==undefined);return st||P.cart.length<CART_MAX;}
const isGearId=id=>{const t=ITEMS[id]&&ITEMS[id].type;return ['weapon','armor','accessory','head','face','mouth','shoes'].includes(t);};
let CP_MSG=0;
{const _pu=pickUp;pickUp=function(l){
  if(!l||l.gold||!l.id||!ITEMS[l.id]||!cartAutoOn()||loot.indexOf(l)<0)return _pu.apply(this,arguments);
  const n=l.n||1,w=itemWeight(l.id)*n;
  if(carryWeight()+w<=maxWeight()*CART_AUTO_AT||questNeeds(l.id)||!cartFits(l.id,n))return _pu.apply(this,arguments);
  // pick it up the normal way (so every pickup effect still happens), then move what arrived into the cart
  const before=new Set(P.inv),cnt=new Map(P.inv.filter(e=>e.n!==undefined).map(e=>[e,e.n])),_mw=maxWeight;
  maxWeight=()=>1e12;let r;try{r=_pu.apply(this,arguments);}finally{maxWeight=_mw;}
  let moved=0;
  for(const e of P.inv.slice()){
    if(!before.has(e)){if(cartPut(e)){P.inv.splice(P.inv.indexOf(e),1);moved++;}}
    else if(cnt.has(e)&&e.n>cnt.get(e)){const k=e.n-cnt.get(e);if(cartPut({id:e.id,n:k})){e.n-=k;if(e.n<=0)P.inv.splice(P.inv.indexOf(e),1);moved++;}}}
  if(moved){ // (v2.3.543) no '→ Cart' float
    if(now>CP_MSG){CP_MSG=now+20;addLog(T('Your bag is half full, so loot now rides in your cart. (Cart window: Auto-loot)','กระเป๋าหนักเกินครึ่งแล้ว ของที่เก็บได้จะไปอยู่ในรถเข็นแทน (ปิดได้ในหน้ารถเข็น: เก็บเข้ารถอัตโนมัติ)'),'l-sys');}
    if(typeof rebuildHotbar==='function')rebuildHotbar();if(typeof panelKind!=='undefined'&&panelKind==='cart')refreshPanel();if(typeof save==='function')save();}
  return r;};}
/* (v2.3.527, user request) turning Auto-loot on while the bag is already at half weight or more moves things into the
   cart until the bag is under it again: monster loot (Etc) first, then sigils, then spare gear, then potions and scrolls
   last; heaviest first in each kind, only as many of a stack as it takes; quest items stay in the bag */
function cartRelieve(){if(!hasCart())return 0;const lim=maxWeight()*CART_AUTO_AT;if(carryWeight()<=lim)return 0;
  const ord={etc:0,sigil:1,equip:2,use:3},list=P.inv.filter(e=>itemCat(e.id) in ord&&!questNeeds(e.id)&&itemWeight(e.id)>0)
    .sort((a,b)=>ord[itemCat(a.id)]-ord[itemCat(b.id)]||itemWeight(b.id)*(b.n||1)-itemWeight(a.id)*(a.n||1));
  const sig=[];let moved=0;for(const e of list){const over=carryWeight()-lim;if(over<=0)break;const w=itemWeight(e.id),was=moved;
    if(e.n!==undefined&&e.n>1){let k=Math.min(e.n,Math.ceil(over/w));while(k>0&&!cartFits(e.id,k))k--;if(!k)continue;
      if(k>=e.n){if(!cartPut(e))continue;P.inv.splice(P.inv.indexOf(e),1);}else{if(!cartPut({...e,n:k}))continue;e.n-=k;}moved+=k;}
    else{if(!cartFits(e.id,1)||!cartPut(e))continue;P.inv.splice(P.inv.indexOf(e),1);moved++;}
    if(moved>was&&ITEMS[e.id].type==='sigil')sig.push(ITEMS[e.id].name);}
  if(moved){if(typeof rebuildHotbar==='function')rebuildHotbar();addLog(T(`Moved ${moved} item${moved===1?'':'s'} into your cart, so your bag is under half weight.`,`ย้ายของ ${moved} ชิ้นเข้ารถเข็นแล้ว กระเป๋าหนักไม่ถึงครึ่ง`),'l-sys');
    // (v2.3.741, owner report: "the card is gone") sigils are named, so nobody thinks they are lost
    if(sig.length){const l=sig.slice(0,4).join(', ')+(sig.length>4?` +${sig.length-4}`:'');addLog(T(`Sigils now in your cart: ${l}.`,`ซิกิลที่ย้ายไปอยู่ในรถเข็น: ${l}`),'l-rare');}}
  if(carryWeight()>lim)addLog(T('Your cart is too full to take more. Your bag is still heavy.','รถเข็นเต็มแล้ว กระเป๋ายังหนักอยู่'),'l-bad');
  return moved;}
window.cartRelieve=cartRelieve;
// (v2.3.727, user request: "when I log in again ... I need to turn it off and on again") with Auto-loot on, logging in
// moves things from a bag already at half weight into the cart, as switching Auto-loot off and on did
{const _swCP=startWith;startWith=function(){const r=_swCP.apply(this,arguments);
  setTimeout(()=>{try{if(P&&cartAutoOn()&&cartRelieve()){if(typeof panelKind!=='undefined'&&panelKind==='cart')refreshPanel();if(typeof save==='function')save();}}catch(e){}},1500);return r;};}
PANEL_ACTS.cartauto=()=>{P.cartAuto=P.cartAuto===false;sfx('click');addLog(P.cartAuto?T('Auto-loot into the cart is on: once your bag is half full, loot rides in the cart.','เปิดเก็บเข้ารถอัตโนมัติ: เมื่อกระเป๋าหนักเกินครึ่ง ของจะไปอยู่ในรถเข็น'):T('Auto-loot into the cart is off.','ปิดเก็บเข้ารถอัตโนมัติแล้ว'),'l-sys');if(P.cartAuto!==false)cartRelieve();refreshPanel();if(typeof save==='function')save();};

/* ---- 3. lock, search, sort ---- */
PANEL_ACTS.cartlock=i=>{const e=hasCart()&&P.cart[+i];if(!e)return;if(e.lk)delete e.lk;else e.lk=1;sfx('click');refreshPanel();if(typeof save==='function')save();};
PANEL_ACTS.cartsort=k=>{CART_SORT=k;try{localStorage.setItem('embervale.cartSort',k);}catch(e){}sfx('click');refreshPanel();};
window.cartSorted=function(list){const nm=e=>itemName(e).toLowerCase(),wt=e=>itemWeight(e.id)*(e.n||1),am=e=>e.n||1;
  const f={name:(a,b)=>nm(a[0]).localeCompare(nm(b[0])),weight:(a,b)=>wt(b[0])-wt(a[0]),amount:(a,b)=>am(b[0])-am(a[0])}[CART_SORT];
  if(f)list.sort((a,b)=>(b[0].lk?1:0)-(a[0].lk?1:0)||f(a,b));else list.sort((a,b)=>(b[0].lk?1:0)-(a[0].lk?1:0));return list;};
window.cartToolsHtml=function(){const on=P.cartAuto!==false,sorts=[['none',T('Added','ล่าสุด')],['name',T('A–Z','ชื่อ')],['weight',T('Heaviest','หนักสุด')],['amount',T('Most','มากสุด')]];
  return `<div class="carttools">`+
    `<button class="btn small cartauto${on?' on':''}" data-act="cartauto" aria-pressed="${on}"><i class="cadot"></i>${T('Auto-loot into cart','เก็บเข้ารถอัตโนมัติ')}</button>`+
    `<input id="cartQ" class="cartq" type="search" placeholder="${T('Search items','ค้นหาไอเทม')}" value="${esc(CART_Q)}" autocomplete="off" enterkeyhint="search">`+
    `<div class="cartsort" role="group" aria-label="${T('Sort the cart','เรียงของในรถ')}">`+sorts.map(([k,l])=>`<button class="btn small${CART_SORT===k?' on':''}" data-act="cartsort" data-arg="${k}" aria-pressed="${CART_SORT===k}">${l}</button>`).join('')+`</div>`+
    `<div class="cartnote">${T(on?'When your bag is nearly too heavy, loot goes into the cart. 🔒 keeps a stack in the cart.':'Auto-loot is off: loot only goes into your bag. 🔒 keeps a stack in the cart.',on?'เมื่อกระเป๋าใกล้หนักเกิน ของที่เก็บได้จะเข้ารถเข็น · 🔒 ล็อกไว้ในรถ':'ปิดเก็บเข้ารถอัตโนมัติ: ของเข้ากระเป๋าอย่างเดียว · 🔒 ล็อกไว้ในรถ')}</div></div>`;};
// typing filters the rows right away (no re-draw, so the keyboard stays up); the words are kept for the next draw
document.addEventListener('input',ev=>{const el=ev.target;if(!el||el.id!=='cartQ')return;CART_Q=el.value;const q=CART_Q.trim().toLowerCase();
  const pan=el.closest('#panel')||document;for(const r of pan.querySelectorAll('.cartrow'))r.hidden=!!q&&!(r.dataset.nm||'').includes(q);});

/* ---- 2. sell from the cart at a shop ---- */
function cartSellList(cat){if(!hasCart())return [];const val=typeof sbValuable==='function'?sbValuable:()=>false;
  if(cat==='etc')return P.cart.filter(e=>!e.lk&&(typeof sbLootOk==='function'?sbLootOk(e):ITEMS[e.id].type==='etc'&&!ITEMS[e.id].keep));
  const gear=cat==='equip';return P.cart.filter(e=>!e.lk&&itemCat(e.id)===cat&&(!gear||typeof shopGear==='undefined'||ITEMS[e.id].type===shopGear)&&!ITEMS[e.id].keep&&!(gear&&val(e)));}
const each=e=>typeof sbEach==='function'?sbEach(e):sellValue(e.id),cartVal=e=>typeof sellFor==='function'?sellFor(e,e.n||1):each(e)*(e.n||1);
window.cartSellBar=function(cat){const l=cartSellList(cat);if(!l.length)return '';const t=l.reduce((a,e)=>a+cartVal(e),0);
  return `<div class="row sellbar cartsell"><div class="grow"><span class="gold"><i class="coin"></i>${fmt(t)}</span><small>${l.length} ${T(l.length===1?'kind':'kinds','อย่าง')}</small></div><button class="btn small" data-act="cartsellall" data-arg="${cat}">${T('Sell all','ขายทั้งหมด')}</button></div>`;};
PANEL_ACTS.cartsellall=cat=>{const l=cartSellList(cat);if(!l.length)return;const val=cartVal,tot=l.reduce((a,e)=>a+val(e),0);
  const go=()=>{const set=new Set(l);let g=0;P.cart=P.cart.filter(e=>{if(set.has(e)){g+=val(e);if(typeof sellRecord==='function')sellRecord(e,e.n||1);return false;}return true;});P.gold+=g;sfx('coin');
    addLog(T(`Sold ${l.length} kind${l.length===1?'':'s'} from your cart for ${fmt(g)} gold.`,`ขายของจากรถเข็น ${l.length} อย่าง ได้ ${fmt(g)} โกลด์`),'l-loot');
    if(typeof qtyDone==='function')qtyDone();else refreshPanel();if(typeof save==='function')save();};
  if(typeof sbConfirm!=='function'||(typeof sbAsk==='function'&&!sbAsk())){go();return;}
  const lines=l.slice().sort((a,b)=>val(b)-val(a)).map(e=>sbLine(e,e.n||1,val(e)));
  sbConfirm({title:T(`Sell ${l.length} kind${l.length===1?'':'s'} from your cart?`,`ขายของจากรถเข็น ${l.length} อย่าง?`),lines,total:tot,gain:true,yes:T('Sell','ขาย'),
    note:T('Locked (🔒) stacks and valuable gear stay in the cart.','ของที่ล็อก (🔒) และอุปกรณ์มีค่าจะอยู่ในรถต่อ')},go);};
if(typeof CG_LOSE!=='undefined'&&CG_LOSE.add)CG_LOSE.add('cartsellall');
/* (v2.3.530, user request) the Sell tab can show the cart: a Bag / Cart switch on top; tap a cart tile to sell from the cart */
let SHOP_SRC='bag';
window.shopFromCart=()=>SHOP_SRC==='cart'&&hasCart()&&typeof panelKind!=='undefined'&&panelKind==='shop';
window.shopSrcHtml=()=>hasCart()?`<div class="shopsrc" role="tablist"><button class="btn small${SHOP_SRC!=='cart'?' on':''}" data-act="shopsrc" data-arg="bag" role="tab" aria-selected="${SHOP_SRC!=='cart'}">🎒 ${T('Bag','กระเป๋า')} <span class="muted">${P.inv.length}</span></button><button class="btn small${SHOP_SRC==='cart'?' on':''}" data-act="shopsrc" data-arg="cart" role="tab" aria-selected="${SHOP_SRC==='cart'}">🛒 ${T('Cart','รถเข็น')} <span class="muted">${P.cart.length}</span></button></div>`:'';
PANEL_ACTS.shopsrc=k=>{SHOP_SRC=k==='cart'?'cart':'bag';sfx('click');refreshPanel();};
{const _cp=closePanel;closePanel=function(){SHOP_SRC='bag';return _cp.apply(this,arguments);};}
PANEL_ACTS.sellc=i=>{const e=hasCart()&&P.cart[+i];if(!e||e.lk||sbNoShop(e))return;const it=ITEMS[e.id],each=typeof sbEach==='function'?sbEach(e):sellValue(e.id),gear=it.type!=='use'&&it.type!=='etc'&&it.type!=='card';
  const desc=(gear&&typeof itemDesc==='function'?itemDesc(e,true):(it.desc||''))+(typeof sellSigHtml==='function'?sellSigHtml(e):'');
  const warn=typeof sbValuable==='function'&&sbValuable(e)?T('Valuable: once sold it is gone','ของมีค่า: ขายแล้วซื้อคืนไม่ได้'):(typeof sellRateNote==='function'?sellRateNote(e):'');
  const max=e.n!==undefined?Math.max(1,e.n):1,price=n=>typeof sellFor==='function'?sellFor(e,n):each*n;
  qtyAsk({id:e.id,name:'🛒 '+itemName(e),max,def:max,verb:T('Sell','ขาย'),unit:each,gain:true,priceFn:price,card:{kind:typeof qtyKind==='function'?qtyKind(it):'',desc,warn}},n=>{
    const k=P.cart.indexOf(e);if(k<0)return;n=e.n!==undefined?Math.min(n,e.n):1;const got=price(n);if(typeof sellRecord==='function')sellRecord(e,n);P.gold+=got;sfx('coin');
    if(e.n!==undefined){e.n-=n;if(e.n<=0)P.cart.splice(k,1);}else P.cart.splice(k,1);
    addLog(T(`Sold ${n>1?n+' ':''}${itemName(e)} from your cart for ${fmt(got)} gold.`,`ขาย ${n>1?n+' ':''}${itemName(e)} จากรถเข็น ได้ ${fmt(got)} โกลด์`),'l-loot');if(typeof qtyDone==='function')qtyDone();else refreshPanel();});};

if(typeof TH!=='undefined')Object.assign(TH,{'Lock: keep it in the cart':'ล็อก: เก็บไว้ในรถเข็น','Locked: stays in the cart when you take all out or sell':'ล็อกแล้ว: อยู่ในรถเข็นต่อเมื่อเอาออกทั้งหมดหรือขาย'});
const st=document.createElement('style');st.textContent=`
.carttools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 8px}
.carttools .cartauto{display:inline-flex;align-items:center;gap:6px}
.carttools .cartauto .cadot{width:10px;height:10px;border-radius:50%;background:#7a6a58;box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.35)}
.carttools .cartauto.on .cadot{background:#5fd07a;box-shadow:0 0 6px #5fd07a}
.carttools .cartq{flex:1 1 140px;min-width:120px;height:30px;padding:0 10px;border-radius:15px;border:1.5px solid rgba(200,160,96,.6);background:rgba(20,12,6,.35);color:inherit;font:inherit;font-size:14px}
.carttools .cartsort{display:flex;gap:4px;flex-wrap:wrap}
.carttools .cartnote{flex-basis:100%;font-size:12px;opacity:.75}
.cartrow .cartlk{min-width:34px;opacity:.55}.cartrow .cartlk.on{opacity:1;background:#6a4a1a!important;border-color:#e0b060!important}
#panel .shopsrc{display:flex;gap:6px;margin:0 0 8px}#panel .shopsrc .btn{flex:1 1 0}
#panel .stile.sell.culk{opacity:.6}#panel .stile.sell.nobuy{opacity:.75}#panel .stile.sell.nobuy .sp{font-size:10.5px;white-space:nowrap}#panel .stile.sell .culki{position:absolute;top:2px;right:3px;font-size:12px;font-style:normal}`;
document.head.appendChild(st);
})();
