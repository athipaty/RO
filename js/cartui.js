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
  const tile=([e,i])=>`<button class="stile bag cartrow${e.lk&&side==='cart'?' culk':''}${CU.lock&&side==='cart'?' cuarm':''}" data-nm="${esc(itemName(e).toLowerCase())}" data-act="cupick" data-arg="${side}:${i}" title="${esc(itemName(e))}" aria-label="${esc(itemName(e))}${e.n>1?' ×'+e.n:''}${e.lk?' 🔒':''}">${icon(ITEMS[e.id])}${e.n!==undefined&&e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}${e.r?`<b class="rf">+${e.r}</b>`:''}${e.lk&&side==='cart'?'<b class="culki">🔒</b>':''}<span class="tn" style="color:${paperCol(e.id)}">${esc(tileName(e))}</span></button>`;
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
    qtyAsk({id:e.id,max,def:max,verb:side==='cart'?T('Take out','เอาออก'):T('Put in cart','ใส่รถเข็น'),name:itemName(e),card},go);cuUseBtn(e,side);}
  else go(1);};
/* (v2.3.528, user request) the card also has Use (potions, scrolls) or Equip (gear): from the cart it takes one out first */
function cuUseBtn(e,side){const it=ITEMS[e.id],el=document.getElementById('qtyPick');if(!it||!el||el.hidden)return;
  const gear=['weapon','armor','accessory','head','face','mouth','shoes'].includes(it.type);if(it.type!=='use'&&!gear)return;
  const row=el.querySelector('.tbtns');if(!row)return;const b=document.createElement('button');b.className='btn small cuuse';b.dataset.cu='use';
  b.textContent=gear?T('Equip','สวมใส่'):T('Use','ใช้');row.insertBefore(b,row.lastElementChild);
  b.addEventListener('click',ev=>{ev.stopPropagation();qtyClose();let i=-1;
    if(side==='cart'){const k=P.cart.indexOf(e);if(k<0)return;const n0=P.inv.length,had=e.n!==undefined?invFind(e.id):null,hadN=had?had.n:0;
      if(e.n!==undefined&&e.n>1){cuOut(e,1);const bag=invFind(e.id);if(!bag||(had&&bag.n===hadN))return;i=P.inv.indexOf(bag);}
      else{PANEL_ACTS.cartout(k);if(P.cart.includes(e))return;i=e.n!==undefined?P.inv.indexOf(invFind(e.id)):P.inv.indexOf(e);}}
    else i=P.inv.indexOf(e);
    if(i>=0){useInv(i);if(typeof rebuildHotbar==='function')rebuildHotbar();refreshPanel();if(typeof save==='function')save();}});}
// Put all in / Take all out follow the chosen kind (All too) and the search
function cuInAll(){if(!hasCart())return;let moved=0;for(const e of P.inv.filter(cuShow)){if(!cartPut(e))break;P.inv.splice(P.inv.indexOf(e),1);moved++;}
  if(moved){sfx('click');addLog(`Put ${moved} item${moved>1?'s':''} in your cart.`,'l-sys');if(typeof rebuildHotbar==='function')rebuildHotbar();save();}refreshPanel();}
function cuOutAll(){if(!hasCart())return;let moved=0;for(const e of P.cart.filter(e=>cuShow(e)&&!e.lk)){
    if(carryWeight()+itemWeight(e.id)*(e.n||1)>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');break;}
    P.cart.splice(P.cart.indexOf(e),1);const bag=e.n!==undefined?invFind(e.id):null;if(bag)bag.n+=e.n;else P.inv.push(e);moved++;}
  if(moved){sfx('click');addLog(`Took ${moved} item${moved>1?'s':''} out of your cart.`,'l-sys');if(typeof rebuildHotbar==='function')rebuildHotbar();save();}refreshPanel();}
const cuLine=e=>`<div class="row">${icon(ITEMS[e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(e.id)}">${esc(itemName(e))}${e.n!==undefined?` <span class="muted">×${fmt(e.n)}</span>`:''}</div></div></div>`;
function cuAsk(list,title,yes,note,go){if(!list.length)return;if(typeof sbConfirm!=='function'){go();return;}sbConfirm({title,lines:list.map(cuLine),yes,note},go);}
PANEL_ACTS.cartinall=()=>{if(!hasCart())return;const l=P.inv.filter(cuShow);cuAsk(l,T(`Put ${l.length} kind${l.length===1?'':'s'} in the cart?`,`ใส่ของ ${l.length} อย่างลงรถเข็น?`),T('Put all in','ใส่ทั้งหมด'),'',cuInAll);};
PANEL_ACTS.cartoutall=()=>{if(!hasCart())return;const l=P.cart.filter(e=>cuShow(e)&&!e.lk);cuAsk(l,T(`Take ${l.length} kind${l.length===1?'':'s'} out of the cart?`,`เอาของ ${l.length} อย่างออกจากรถเข็น?`),T('Take all out','เอาออกทั้งหมด'),P.cart.some(e=>e.lk)?T('Locked (🔒) stacks stay in the cart.','ของที่ล็อก (🔒) อยู่ในรถต่อ'):'',cuOutAll);};
window.cuInAll=cuInAll;window.cuOutAll=cuOutAll;
// the same wood-and-parchment look as Storage
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{const on=panelKind==='cart'&&hasCart();panel.classList.toggle('cartwood',on);if(on)panel.classList.add('shopwood','stowood');
    // (user request) a way back to the Items window, beside the title
    if(on&&!panel.querySelector('.cuback')){const h2=panel.querySelector('h2');if(h2){h2.innerHTML=h2.innerHTML.replace('🛒 ','');h2.classList.add('cuh2');}if(h2)h2.insertAdjacentHTML('afterbegin',`<button class="cuback" data-act="cuitems" aria-label="${T('Back to Items','กลับไปหน้าไอเทม')}"><span>‹</span>🎒</button>`);}}catch(e){}return r;};}
const st=document.createElement('style');st.textContent=`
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
#qtyPick .cuuse{background:linear-gradient(#e8f6d8,#b8dca0)!important;border-color:#4a7a3a!important;color:#1e3a14!important}
#panel.cartwood .cubar{padding:0 0 6px!important;min-height:0;gap:6px;background:none!important;border:0!important;box-shadow:none!important}#panel.cartwood .cubar .grow{display:none}#panel.cartwood .cubar .btn{flex:1 1 0}`;document.head.appendChild(st);
})();
