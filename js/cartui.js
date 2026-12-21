"use strict";
/* ================= the cart window like the Items and Storage windows (v2.3.526, user request) =================
   "remove the sorting buttons, make it look like the items, and remove the weight of each one":
   - folder tabs Your bag / In the cart over one framed board, the kinds (All, Use, Equip, Sigils, Etc) down its left side;
   - items are tiles (picture, how many, +refine, name), no per-item weight or description lines;
   - tap a tile to move it (a stack asks how many, with the item's card), Put all in / Take all out on the bar;
   - in the cart, the 🔒 Lock button turns on lock mode: taps lock or unlock a stack instead of taking it;
   - the auto-loot switch and the search box stay; the sort buttons are gone (locked stacks come first). */
(function(){
const T=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const CU={side:'bag',lock:false};
const cuShow=e=>{const q=(typeof CART_Q==='string'?CART_Q:'').trim().toLowerCase();return (CART_TAB==='all'||itemCat(e.id)===CART_TAB)&&(!q||itemName(e).toLowerCase().includes(q));};
window.cartToolsHtml=function(){const on=P.cartAuto!==false,shown=!P.cartHide;
  // (user request: "not nice, no gap with the tabs") two small on/off switches on the cart side, then the search box
  const sw=(act,v,label,tip)=>`<button class="cartsw${v?' on':''}" data-act="${act}" role="switch" aria-checked="${v}" title="${esc(tip)}"><i class="swt"><i></i></i><span>${label}</span></button>`;
  return `<div class="carttools">`+
    (CU.side==='cart'?`<div class="cartsws">`+sw('cartshow',shown,T('Show cart','แสดงรถ'),T('Show or hide the cart behind you (it still carries your things)','แสดงหรือซ่อนรถเข็นที่ตามหลัง (ของยังอยู่ในรถ)'))+
      sw('cartauto',on,T('Auto-loot','เก็บเข้ารถอัตโนมัติ'),T('Once your bag is half full, loot goes into the cart','เมื่อกระเป๋าหนักเกินครึ่ง ของที่เก็บได้จะเข้ารถเข็น'))+`</div>`:'')+
    `<input id="cartQ" class="cartq" type="search" placeholder="${T('Search items','ค้นหาไอเทม')}" value="${esc(typeof CART_Q==='string'?CART_Q:'')}" autocomplete="off" enterkeyhint="search"></div>`;};
PANELS.cart=()=>{if(!hasCart())return `<h2>Pushcart</h2><p class="say">${T("You don't have a pushcart yet. Brannoc the Smith in Hearthvale builds one from monster materials: open his Cart tab.",'คุณยังไม่มีรถเข็น ช่างตีเหล็กแบรนน็อคในฮาร์ธเวลสร้างให้ได้จากวัตถุดิบมอนสเตอร์ ดูที่แท็บรถเข็น')}</p>`;
  if(typeof cartSync==='function')cartSync();
  const side=CU.side==='cart'?'cart':'bag',arr=side==='bag'?P.inv:P.cart;
  let h=`<h2>🛒 Pushcart</h2>`;
  h+=`<div class="tabs stabs"><button class="btn small ${side==='bag'?'on':''}" data-act="cuside" data-arg="bag">${T('Your bag','กระเป๋าของคุณ')} <span class="muted">${P.inv.length}</span></button><button class="btn small ${side==='cart'?'on':''}" data-act="cuside" data-arg="cart">${T('In the cart','ในรถเข็น')} <span class="muted">${P.cart.length}</span></button>`+
    `<span class="shopstat"><span class="gold stocap">${T('Cart','รถ')} ${P.cart.length}/${CART_MAX}</span><span class="cuwt">${fmt(cartWeight())}/${fmt(CART_WEIGHT)}</span></span></div>`;
  h+=cartToolsHtml();
  const both=[...P.inv,...P.cart],cnt={all:both.length,use:0,equip:0,sigil:0,etc:0};for(const e of both){const c=itemCat(e.id);if(c in cnt)cnt[c]++;}
  if(!(CART_TAB in cnt))CART_TAB='all';
  const sideH=[['all',T('All','ทั้งหมด')],['use',T('Use','ใช้')],['equip',T('Equip','สวมใส่')],['sigil',T('Sigils','ซิกิล')],['etc',T('Etc','อื่นๆ')]].map(([k,l])=>`<button class="btn small ${CART_TAB===k?'on':''}" role="tab" aria-selected="${CART_TAB===k}" data-act="carttab" data-arg="${k}">${l} <span class="muted">${cnt[k]}</span></button>`).join('');
  h+=`<div class="sboard cuboard"><div class="tabs itabs sside" role="tablist" aria-orientation="vertical">${sideH}</div><div class="sgrid">`;
  const list=arr.map((e,i)=>[e,i]).filter(([e])=>cuShow(e));
  if(side==='cart')list.sort((a,b)=>(b[0].lk?1:0)-(a[0].lk?1:0));
  if(list.length){const n=list.reduce((a,[e])=>a+(e.n||1),0),lockBtn=side==='cart'?`<button class="btn small culock${CU.lock?' on':''}" data-act="culock" aria-pressed="${CU.lock}">🔒 ${T('Lock','ล็อก')}</button>`:'';
    const tip=side==='bag'?T('tap one to put it in the cart','แตะเพื่อใส่รถเข็น'):CU.lock?T('tap one to lock or unlock it','แตะเพื่อล็อก/ปลดล็อก'):T('tap one to take it out','แตะเพื่อเอาออก');
    h+=`<div class="row sellbar stobar cubar" title="${esc(tip)}"><div class="grow"></div>${lockBtn}<button class="btn small" data-act="${side==='bag'?'cartinall':'cartoutall'}">${side==='bag'?T('Put all in','ใส่ทั้งหมด'):T('Take all out','เอาออกทั้งหมด')}</button></div>`;}
  else h+=`<p class="muted">${!arr.length?(side==='bag'?T('Your bag is empty.','กระเป๋าว่าง'):T('Nothing in the cart yet. Loot, potions and spare gear can ride here.','ยังไม่มีของในรถ ของดรอป ยา และอุปกรณ์สำรองใส่ไว้ที่นี่ได้')):T('Nothing of this kind here.','ไม่มีของประเภทนี้')}</p>`;
  const tile=([e,i])=>`<button class="stile bag cartrow${e.lk&&side==='cart'?' culk':''}${CU.lock&&side==='cart'?' cuarm':''}" data-nm="${esc(itemName(e).toLowerCase())}" data-act="cupick" data-arg="${side}:${i}" title="${esc(itemName(e))}" aria-label="${esc(itemName(e))}${e.n>1?' ×'+e.n:''}${e.lk?' 🔒':''}">${icon(ITEMS[e.id])}${typeof slotPips==='function'&&Array.isArray(e.s)?slotPips(e.s):''}${e.n!==undefined&&e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}${e.r?`<b class="rf">+${e.r}</b>`:''}${e.lk&&side==='cart'?'<b class="culki">🔒</b>':''}<span class="tn" style="color:${paperCol(e.id)}">${esc(tileName(e))}</span></button>`;
  if(list.length)h+=`<div class="stogrid">`+((CART_TAB==='equip'||CART_TAB==='sigil')&&typeof cartGroups==='function'?cartGroups(list,tile,CART_TAB):`<div class="glist">${list.map(tile).join('')}</div>`)+`</div>`;
  h+=`</div></div>`;return h;};
// cartGroups gives tiles under headings; wrap each group's tiles in a grid
{const _cg=cartGroups;cartGroups=function(list,rowFn,tab){const out=_cg(list,rowFn,tab);if(panelKind!=='cart')return out;
  return out.replace(/(<\/h4>)([\s\S]*?)(?=<h4|$)/g,(m,a,b)=>a+`<div class="glist">${b}</div>`);};}
// (user request) show or hide the cart behind you; hidden, it is not drawn for you or for others, but still works
PANEL_ACTS.cartshow=()=>{P.cartHide=!P.cartHide;sfx('click');addLog(P.cartHide?T('Your cart is hidden. It still carries your things.','ซ่อนรถเข็นแล้ว ของยังอยู่ในรถ'):T('Your cart rolls behind you again.','รถเข็นกลับมาตามหลังแล้ว'),'l-sys');refreshPanel();if(typeof save==='function')save();};
if(typeof cartPresence==='function'){const _cpr=cartPresence;cartPresence=function(){return !(P&&P.cartHide)&&_cpr.apply(this,arguments);};}
if(typeof SAVE_EXTRA!=='undefined'&&!SAVE_EXTRA.includes('cartHide'))SAVE_EXTRA.push('cartHide');
PANEL_ACTS.cuitems=()=>{sfx('click');openPanel('items');};
PANEL_ACTS.cuside=k=>{CU.side=k==='cart'?'cart':'bag';CU.lock=false;sfx('click');refreshPanel();};
PANEL_ACTS.culock=()=>{CU.lock=!CU.lock;sfx('click');refreshPanel();};
PANEL_ACTS.carttab=k=>{CART_TAB=k;try{localStorage.setItem('embervale.cartTab',k);}catch(e){}sfx('click');refreshPanel();};
// move n of a stack (or the whole piece)
function cuIn(e,n){const i=P.inv.indexOf(e);if(i<0)return;if(e.n===undefined||n>=e.n){PANEL_ACTS.cartin(i);return;}
  if(!cartPut({...e,n}))return;e.n-=n;sfx('click');if(typeof rebuildHotbar==='function')rebuildHotbar();refreshPanel();save();}
function cuOut(e,n){const i=P.cart.indexOf(e);if(i<0)return;if(e.n===undefined||n>=e.n){PANEL_ACTS.cartout(i);return;}
  if(carryWeight()+itemWeight(e.id)*n>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');return;}
  e.n-=n;const bag=invFind(e.id);if(bag)bag.n+=n;else P.inv.push({...e,n});sfx('click');if(typeof rebuildHotbar==='function')rebuildHotbar();refreshPanel();save();}
PANEL_ACTS.cupick=arg=>{const [side,k]=String(arg).split(':'),e=side==='cart'?P.cart[+k]:P.inv[+k];if(!e||!hasCart())return;
  if(side==='cart'&&CU.lock){PANEL_ACTS.cartlock(+k);return;}
  const go=n=>side==='cart'?cuOut(e,n):cuIn(e,n);
  const card={desc:(typeof itemDesc==='function'?itemDesc(e,e.s&&e.s.length):'')+(typeof sigStripHtml==='function'?sigStripHtml(e):'')};
  // (v2.3.528, user request: no accidental taps) every move asks first: a stack asks how many, a single piece shows its card
  if(typeof qtyAsk==='function'){let max=e.n!==undefined?e.n:1;if(side==='cart'&&e.n!==undefined){const w=itemWeight(e.id)||0;if(w>0)max=Math.min(e.n,Math.max(1,Math.floor((maxWeight()-carryWeight())/w)));}
    qtyAsk({id:e.id,max,def:max,verb:side==='cart'?T('Take out','เอาออก'):T('Put in cart','ใส่รถเข็น'),name:itemName(e),card},go);}
  else go(1);};
// Put all in / Take all out follow the chosen kind (All too) and the search
function cuInAll(){if(!hasCart())return;let moved=0;for(const e of P.inv.filter(cuShow)){if(!cartPut(e))break;P.inv.splice(P.inv.indexOf(e),1);moved++;}
  if(moved){sfx('click');addLog(`Put ${moved} item${moved>1?'s':''} in your cart.`,'l-sys');if(typeof rebuildHotbar==='function')rebuildHotbar();save();}refreshPanel();}
// (user request) Take all out takes as much as your bag can still carry; a stack too big is split and the rest stays in the cart
// (v2.3.575, user request) it stops just under half your weight limit, the same line where loot starts riding in the
// cart (CART_AUTO_AT, js/cartplus.js): from 50% HP and SP stop coming back
const CU_OUT_AT=typeof CART_AUTO_AT==='number'?CART_AUTO_AT:.49;
function cuOutAll(){if(!hasCart())return;let moved=0,left=0;for(const e of P.cart.filter(e=>cuShow(e)&&!e.lk)){
    const w=itemWeight(e.id)||0,room=maxWeight()*CU_OUT_AT-carryWeight(),n=e.n!==undefined?e.n:1,fit=w>0?Math.min(n,Math.floor(room/w)):n;
    if(fit<=0){left++;continue;}
    if(e.n!==undefined&&fit<n){e.n-=fit;const bag=invFind(e.id);if(bag)bag.n+=fit;else P.inv.push({...e,n:fit});left++;}
    else{P.cart.splice(P.cart.indexOf(e),1);const bag=e.n!==undefined?invFind(e.id):null;if(bag)bag.n+=e.n;else P.inv.push(e);}moved++;}
  if(moved){sfx('click');addLog(T(`Took ${moved} item${moved>1?'s':''} out of your cart.`,`เอาของ ${moved} อย่างออกจากรถเข็น`),'l-sys');if(typeof rebuildHotbar==='function')rebuildHotbar();save();}
  if(left)addLog(T('Your bag is at 49% of its weight (from 50% HP and SP stop coming back): the rest stays in the cart.','กระเป๋าหนักถึง 49% แล้ว (ตั้งแต่ 50% HP/SP จะไม่ฟื้น) ของที่เหลืออยู่ในรถเข็น'),moved?'l-sys':'l-bad');refreshPanel();}
const cuLine=e=>`<div class="row">${icon(ITEMS[e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(e.id)}">${esc(itemName(e))}${e.n!==undefined?` <span class="muted">×${fmt(e.n)}</span>`:''}</div></div></div>`;
function cuAsk(list,title,yes,note,go){if(!list.length)return;if(typeof sbConfirm!=='function'){go();return;}sbConfirm({title,lines:list.map(cuLine),yes,note},go);}
PANEL_ACTS.cartinall=()=>{if(!hasCart())return;const l=P.inv.filter(cuShow);cuAsk(l,T(`Put ${l.length} kind${l.length===1?'':'s'} in the cart?`,`ใส่ของ ${l.length} อย่างลงรถเข็น?`),T('Put all in','ใส่ทั้งหมด'),'',cuInAll);};
PANEL_ACTS.cartoutall=()=>{if(!hasCart())return;const l=P.cart.filter(e=>cuShow(e)&&!e.lk);cuAsk(l,T(`Take ${l.length} kind${l.length===1?'':'s'} out of the cart?`,`เอาของ ${l.length} อย่างออกจากรถเข็น?`),T('Take all out','เอาออกทั้งหมด'),[T('Fills your bag up to 49% of its weight, so HP and SP keep coming back; the rest stays in the cart.','เอาออกจนกระเป๋าหนัก 49% HP/SP ยังฟื้นได้ ที่เหลืออยู่ในรถ')].concat(P.cart.some(e=>e.lk)?[T('Locked (🔒) stacks stay in the cart.','ของที่ล็อก (🔒) อยู่ในรถต่อ')]:[]).join(' '),cuOutAll);};
window.cuInAll=cuInAll;window.cuOutAll=cuOutAll;window.cuAsk=cuAsk;
// the same wood-and-parchment look as Storage
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{const on=panelKind==='cart'&&hasCart();panel.classList.toggle('cartwood',on);if(on)panel.classList.add('shopwood','stowood');
    // (user request) a way back to the Items window, beside the title
    if(on&&!panel.querySelector('.cuback')){const h2=panel.querySelector('h2');if(h2){h2.innerHTML=h2.innerHTML.replace('🛒 ','');h2.classList.add('cuh2');}if(h2)h2.insertAdjacentHTML('afterbegin',`<button class="cuback" data-act="cuitems" aria-label="${T('Back to Items','กลับไปหน้าไอเทม')}"><span>‹</span>🎒</button>`);}}catch(e){}return r;};}
const st=document.createElement('style');st.textContent=`
.stile.cartrow .slp{bottom:auto;top:36px;right:auto;left:50%;transform:translateX(-50%)}
#panel.cartwood .carttools{display:flex;flex-direction:column;align-items:stretch;gap:8px;margin:12px 0 10px}
#panel.cartwood .cartsws{display:flex;gap:8px;flex-wrap:wrap}
#panel.cartwood .cartsw{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:8px;height:36px;padding:0 12px 0 8px;border-radius:18px;border:1.5px solid rgba(200,160,96,.45);background:rgba(20,12,6,.38);color:#e8d4a8;font:700 13.5px var(--ui);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#panel.cartwood .cartsw span{overflow:hidden;text-overflow:ellipsis}
#panel.cartwood .cartsw .swt{flex:none;position:relative;width:34px;height:20px;border-radius:10px;background:#5a4632;box-shadow:inset 0 1px 3px rgba(0,0,0,.5);transition:background .15s}
#panel.cartwood .cartsw .swt i{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#e8dcc4;box-shadow:0 1px 2px rgba(0,0,0,.5);transition:left .15s}
#panel.cartwood .cartsw.on{border-color:rgba(240,190,90,.75);color:#fff2d0}
#panel.cartwood .cartsw.on .swt{background:#4cb86a}#panel.cartwood .cartsw.on .swt i{left:16px;background:#fff}
#panel.cartwood .carttools .cartq{flex:none;width:100%;box-sizing:border-box;height:34px}
#panel.cartwood .cuwt{font-size:12px;opacity:.85;margin-left:6px}
#panel.cartwood .stile.culk{box-shadow:inset 0 1px 0 #fffaf0,0 0 0 2.5px #c89030,0 2px 0 #2a1708}
#panel.cartwood .stile .culki{position:absolute;top:2px;right:3px;font-size:12px;font-style:normal;filter:drop-shadow(0 0 1px #fff)}
#panel.cartwood .stile.cuarm{outline:2px dashed rgba(200,140,40,.7);outline-offset:-3px}
#panel.cartwood .culock.on{background:linear-gradient(#ffe48a,#f0b030)!important;color:#3a1e04!important}
#panel.cartwood .stobar .btn+.btn{margin-left:4px}
#panel.cartwood h2.cuh2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:64px}
#panel.cartwood h2 .cuback{display:inline-flex;align-items:center;gap:2px;vertical-align:middle;height:36px;padding:0 10px 0 6px;margin-right:8px;border-radius:18px;border:1.5px solid rgba(200,160,96,.55);background:rgba(20,12,6,.38);color:#f0dcb0;font:700 18px var(--ui);cursor:pointer}
#panel.cartwood h2 .cuback span{font-size:24px;line-height:1;margin-top:-3px}
#panel.cartwood .cubar{padding:0 0 6px!important;min-height:0;gap:6px;background:none!important;border:0!important;box-shadow:none!important}#panel.cartwood .cubar .grow{display:none}#panel.cartwood .cubar .btn{flex:1 1 0}`;document.head.appendChild(st);
/* (user request: move things more easily) Wenna's storage has a third folder tab, the cart: tap a cart tile to store it
   (it asks how many first), Store all puts the cart's things of the chosen kind into storage (locked 🔒 stay in the cart) */
PANEL_ACTS.stoc=i=>{const e=hasCart()&&P.cart[+i];if(!e||e.lk||CS.busy||CS.oldSt)return;
  const go=n=>{if(P.cart.indexOf(e)<0||CS.busy||CS.oldSt)return;n=e.n===undefined?1:Math.min(n,e.n);const all=e.n===undefined||n>=e.n,part=all?e:{...e,n};
    const next=storageWith(P.storage,part);if(!next){addLog(T('Storage is full.','คลังเต็มแล้ว'),'l-bad');return;}
    if(all)storageApply(next,()=>{const k=P.cart.indexOf(e);if(k>=0)P.cart.splice(k,1);},()=>{P.cart.push(e);});
    else storageApply(next,()=>{e.n-=n;},()=>{e.n+=n;});};
  const card={desc:(typeof itemDesc==='function'?itemDesc(e,e.s&&e.s.length):'')+(typeof sigStripHtml==='function'?sigStripHtml(e):'')};
  if(typeof qtyAsk==='function')qtyAsk({id:e.id,name:'🛒 '+itemName(e),max:e.n!==undefined?Math.max(1,e.n):1,def:e.n!==undefined?Math.max(1,e.n):1,verb:T('Store','ฝาก'),card},go);else go(1);};
function stoCartAll(){if(!hasCart()||CS.busy||CS.oldSt)return;const show=typeof stoShow==='function'?stoShow:()=>true,list=P.cart.filter(e=>show(e)&&!e.lk);if(!list.length)return;
  let next=P.storage.map(x=>({...x}));const moved=[];for(const e of list){const t=storageWith(next,e);if(!t)break;next=t;moved.push(e);}
  if(!moved.length){addLog(T('Storage is full.','คลังเต็มแล้ว'),'l-bad');return;}
  if(moved.length<list.length)addLog(T('Storage is full: the rest stays in the cart.','คลังเต็มแล้ว ของที่เหลืออยู่ในรถเข็น'),'l-bad');
  storageApply(next,()=>{P.cart=P.cart.filter(e=>!moved.includes(e));},()=>{P.cart.push(...moved);});
  addLog(T(`Stored ${moved.length} item${moved.length>1?'s':''} from your cart.`,`ฝากของจากรถเข็น ${moved.length} อย่าง`),'l-sys');}
PANEL_ACTS.stocall=()=>{if(!hasCart())return;const show=typeof stoShow==='function'?stoShow:()=>true,l=P.cart.filter(e=>show(e)&&!e.lk);
  cuAsk(l,T(`Store ${l.length} kind${l.length===1?'':'s'} from the cart?`,`ฝากของจากรถเข็น ${l.length} อย่าง?`),T('Store all','ฝากทั้งหมด'),P.cart.some(e=>e.lk)?T('Locked (🔒) stacks stay in the cart.','ของที่ล็อก (🔒) อยู่ในรถต่อ'):'',stoCartAll);};
{const st=document.createElement('style');st.textContent=`.stogrid .stile .slp{bottom:auto;top:36px;right:auto;left:50%;transform:translateX(-50%)}`;document.head.appendChild(st);}
})();
