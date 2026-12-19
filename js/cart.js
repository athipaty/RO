"use strict";
/* ================= Stage 8: the pushcart =================
   Rent a pushcart once from Wenna the Keeper (Warehouse). It carries a second load of
   up to CART_MAX stacks and CART_WEIGHT weight that does not count against your bag, and you can use it anywhere
   (Items window → Cart, or /cart). It rolls along behind you, and other players see it (presence field ct). */
const CART_PRICE=2500,CART_MAX=100,CART_WEIGHT=8000;
const hasCart=()=>!!(P&&Array.isArray(P.cart));
const cartWeight=()=>hasCart()?P.cart.reduce((a,e)=>a+itemWeight(e.id)*(e.n||1),0):0;
function cartPresence(){return hasCart()&&!(typeof riding==='function'&&riding());}
// one entry into the cart (stacking like items): true when it fit
function cartPut(e){if(!hasCart())return false;if(cartWeight()+itemWeight(e.id)*(e.n||1)>CART_WEIGHT){addLog(`Your cart cannot hold that much weight (${fmt(CART_WEIGHT)}).`,'l-bad');return false;}
  const st=e.n!==undefined?P.cart.find(x=>x.id===e.id&&x.n!==undefined):null;if(st){st.n+=e.n;return true;}
  if(P.cart.length>=CART_MAX){addLog(`Your cart is full (${CART_MAX} stacks).`,'l-bad');return false;}P.cart.push(e);return true;}

PANELS.cart=()=>{if(!hasCart())return `<h2>Pushcart</h2><p class="say">You don't have a pushcart. Wenna the Keeper in Hearthvale rents them out for ${fmt(CART_PRICE)} gold.</p>`;
  /* v2.0.34 gear shows its sigil slots too (pictures of the sigils in it), as in the bag */
  /* v2.0.23 each row reads like an item card: what it does and how heavy it is; tap the picture or name for the full card */
  const row=(e,i,act,label)=>{let d='';try{d=itemDesc(e,e.s&&e.s.length);}catch(x){d=(ITEMS[e.id]||{}).desc||'';}
    const lk=act==='cartout'?`<button class="btn small cartlk${e.lk?' on':''}" data-act="cartlock" data-arg="${i}" aria-pressed="${!!e.lk}" title="${e.lk?'Locked: stays in the cart when you take all out or sell':'Lock: keep it in the cart'}">${e.lk?'🔒':'🔓'}</button>`:'';
    return `<div class="row cartrow" data-nm="${esc(itemName(e).toLowerCase())}"><span class="cartpic" data-item="${e.id}" role="button" tabindex="0" aria-label="${esc(itemName(e))}">${icon(ITEMS[e.id])}</span><div class="grow"><div class="nm" data-item="${e.id}" style="color:${rarityCol(e.id)}">${esc(itemName(e))}${e.n!==undefined?` <span class="muted">×${e.n}</span>`:''}</div>${d?`<div class="ds">${d}</div>`:''}${wtLine(e)}${typeof sigStripHtml==='function'?sigStripHtml(e):''}</div>${lk}${e.n>1?`<button class="btn small" data-act="${act}1" data-arg="${i}">${label} one</button><button class="btn small" data-act="${act}" data-arg="${i}">${label} all</button>`:`<button class="btn small" data-act="${act}" data-arg="${i}">${label}</button>`}</div>`;};
  let h=`<h2>🛒 Pushcart</h2><div class="sub">Cart ${P.cart.length}/${CART_MAX} · cart weight ${fmt(cartWeight())}/${fmt(CART_WEIGHT)} · bag ${fmt(carryWeight())}/${fmt(maxWeight())}</div>`;
  if(typeof cartToolsHtml==='function')h+=cartToolsHtml();
  // v1.45.4 tabs like the bag and the shops (Use, Equip, Sigils, Etc): one choice filters both lists; the counts cover both
  const tabs=[['use','Use'],['equip','Equip'],['sigil','Sigils'],['etc','Etc']],cnt={use:0,equip:0,sigil:0,etc:0};
  for(const e of [...P.inv,...P.cart]){const c=itemCat(e.id);if(c in cnt)cnt[c]++;}
  if(!(CART_TAB in cnt))CART_TAB='use';
  h+=`<div class="tabs itabs" role="tablist">`+tabs.map(([k,l])=>`<button class="btn small ${CART_TAB===k?'on':''}" role="tab" aria-selected="${CART_TAB===k}" data-act="carttab" data-arg="${k}">${l} <span class="muted">${cnt[k]}</span></button>`).join('')+`</div>`;
  const q=(typeof CART_Q==='string'?CART_Q:'').trim().toLowerCase(),inTab=e=>itemCat(e.id)===CART_TAB&&(!q||itemName(e).toLowerCase().includes(q)),bag=P.inv.map((e,i)=>[e,i]).filter(([e])=>inTab(e)),cart=P.cart.map((e,i)=>[e,i]).filter(([e])=>inTab(e));if(typeof cartSorted==='function')cartSorted(cart);
  h+=`<div class="cartcols"><div class="cartcol"><h3>Your bag</h3>`;if(bag.length)h+=`<div class="tbtns cartall"><button class="btn small" data-act="cartinall">Put all in</button></div>`;h+=bag.length?cartGroups(bag,([e,i])=>row(e,i,'cartin','Keep')):`<p class="muted">${P.inv.length?'Nothing of this kind in your bag.':'Empty.'}</p>`;h+=`</div><div class="cartcol">`;
  h+=`<h3>In the cart</h3>`;if(cart.length)h+=`<div class="tbtns cartall"><button class="btn small" data-act="cartoutall">Take all out</button></div>`;h+=cart.length?cartGroups(cart,([e,i])=>row(e,i,'cartout','Take')):`<p class="muted">${P.cart.length?'Nothing of this kind in the cart.':'Nothing in the cart yet. Loot, potions and spare gear can ride here.'}</p>`;h+=`</div></div>`;
  return h;};
/* v2.0.36 (user request) grouped like the bag: on the Equip tab by gear type (Weapon, Armour, Head ...), on the Sigils tab
   by the gear the sigil goes into; each group has a heading with its count */
function cartGroups(list,rowFn,tab){if(tab===undefined)tab=CART_TAB;const th=typeof LANG!=='undefined'&&LANG==='th';
  if(tab==='equip'){const T=typeof GEAR_TABS!=='undefined'?GEAR_TABS:[];let h='';const done=new Set();
    for(const [k,l] of T){const part=list.filter(([e])=>ITEMS[e.id].type===k);if(!part.length)continue;part.forEach(x=>done.add(x));h+=`<h4 class="sgk cartgk">${esc(l)} <i>${part.length}</i></h4>`+part.map(rowFn).join('');}
    const rest=list.filter(x=>!done.has(x));return h+rest.map(rowFn).join('');}
  if(tab==='sigil'){const KN={weapon:['Weapon','อาวุธ'],armor:['Armour','ชุดเกราะ'],head:['Head','หมวก'],shoes:['Shoes','รองเท้า'],accessory:['Accessory','เครื่องประดับ']},order=['weapon','armor','head','shoes','accessory'];
    const kindOf=e=>{const k=ITEMS[e.id].kind;return order.includes(k)?k:'other';};let h='';
    for(const k of [...order,'other']){const part=list.filter(([e])=>kindOf(e)===k);if(!part.length)continue;
      h+=`<h4 class="sgk sgk-${k} cartgk">${KN[k]?KN[k][th?1:0]:(th?'อื่น ๆ':'Other')} <i>${part.reduce((a,[e])=>a+(e.n||1),0)}</i></h4>`+part.map(rowFn).join('');}
    return h;}
  return list.map(rowFn).join('');}
let CART_TAB=(()=>{try{return localStorage.getItem('embervale.cartTab')||'use';}catch(e){return 'use';}})();
PANEL_ACTS.carttab=k=>{CART_TAB=k;try{localStorage.setItem('embervale.cartTab',k);}catch(e){}sfx('click');refreshPanel();};
PANEL_ACTS.cartin=i=>{const e=P.inv[+i];if(!e||!hasCart())return;if(!cartPut(e))return;P.inv.splice(+i,1);sfx('click');rebuildHotbar();refreshPanel();save();};
PANEL_ACTS.cartout=i=>{const e=hasCart()&&P.cart[+i];if(!e)return;if(carryWeight()+itemWeight(e.id)*(e.n||1)>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');return;}
  P.cart.splice(+i,1);const bag=e.n!==undefined?invFind(e.id):null;if(bag)bag.n+=e.n;else P.inv.push(e);sfx('click');rebuildHotbar();refreshPanel();save();};
/* v2.0.23 Put all in / Take all out: moves every stack of the open tab in one tap (whole stacks, no how-many box);
   stops at the first one that does not fit (cart full or too heavy, or your bag too heavy) */
PANEL_ACTS.cartinall=()=>{if(!hasCart())return;let moved=0;for(const e of P.inv.filter(e=>itemCat(e.id)===CART_TAB)){if(!cartPut(e))break;P.inv.splice(P.inv.indexOf(e),1);moved++;}
  if(moved){sfx('click');addLog(`Put ${moved} item${moved>1?'s':''} in your cart.`,'l-sys');rebuildHotbar();save();}refreshPanel();};
PANEL_ACTS.cartoutall=()=>{if(!hasCart())return;let moved=0;for(const e of P.cart.filter(e=>itemCat(e.id)===CART_TAB&&!e.lk)){
    if(carryWeight()+itemWeight(e.id)*(e.n||1)>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');break;}
    P.cart.splice(P.cart.indexOf(e),1);const bag=e.n!==undefined?invFind(e.id):null;if(bag)bag.n+=e.n;else P.inv.push(e);moved++;}
  if(moved){sfx('click');addLog(`Took ${moved} item${moved>1?'s':''} out of your cart.`,'l-sys');rebuildHotbar();save();}refreshPanel();};
if(typeof TH!=='undefined')Object.assign(TH,{'Put all in':'ใส่ทั้งหมด','Store all':'ฝากทั้งหมด','Take all':'เอาออกทั้งหมด','Too heavy to carry any more.':'หนักเกินกว่าจะถือเพิ่มได้','Take all out':'เอาออกทั้งหมด','Keep':'เก็บ','Keep one':'เก็บหนึ่ง','Keep all':'เก็บทั้งหมด','Take one':'หยิบหนึ่ง','Take all':'หยิบทั้งหมด'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Weight ([\d,]+)$/,'น้ำหนัก $1'],[/^Weight ([\d,]+) · ×(\d+) = ([\d,]+)$/,'น้ำหนัก $1 · ×$2 = $3'],
  [/^Put (\d+) items? in your cart\.$/,'ใส่ของ $1 ชิ้นลงในรถเข็นแล้ว'],[/^Stored (\d+) items?\.$/,'ฝากของ $1 ชิ้นแล้ว'],[/^Took (\d+) items? from storage\.$/,'เอาของ $1 ชิ้นออกจากคลังแล้ว'],[/^Took (\d+) items? out of your cart\.$/,'เอาของ $1 ชิ้นออกจากรถเข็นแล้ว']);
PANEL_ACTS.cartrent=()=>{if(hasCart()||P.gold<CART_PRICE)return;P.gold-=CART_PRICE;P.cart=[];sfx('coin');fx.push({k:'ring',x:P.x,y:P.y,r:36,col:'#c8a060',t0:now,dur:.6});
  addLog(`You rent a pushcart for ${fmt(CART_PRICE)} gold. Open it from the Items window or with /cart.`,'l-good');refreshPanel();save();};
PANEL_ACTS.opencart=()=>openPanel('cart');

// the storage keepers rent carts; the Items window gets a Cart button
{const _rpCart=refreshPanel;refreshPanel=function(){const r=_rpCart.apply(this,arguments);try{
  if(panelKind==='storage'&&P){const say=panel.querySelector('.say');const html=hasCart()?`<div class="row cartoffer"><div class="grow"><div class="nm">🛒 Your pushcart</div><div class="ds">${P.cart.length}/${CART_MAX} stacks · ${fmt(cartWeight())}/${fmt(CART_WEIGHT)} weight</div></div><button class="btn small" data-act="opencart">Open</button></div>`
      :`<div class="row cartoffer"><div class="grow"><div class="nm">🛒 Rent a pushcart</div><div class="ds">A second load that rolls along behind you: ${CART_MAX} stacks, ${fmt(CART_WEIGHT)} weight, usable anywhere. Yours to keep.</div></div><span class="gold">${fmt(CART_PRICE)}</span><button class="btn small" data-act="cartrent" ${P.gold>=CART_PRICE?'':'disabled'}>Rent</button></div>`;
    if(say&&!panel.querySelector('.cartoffer'))say.insertAdjacentHTML('afterend',html);}
  // v1.45.4 the Cart button sits in the same row as Open a shop
  if(panelKind==='items'&&hasCart()&&!panel.querySelector('.cartbtn')){const v=panel.querySelector('[data-act="vendsetup"]'),cb=`<button class="btn small cartbtn" data-act="opencart">🛒 Cart <span class="muted">${P.cart.length}/${CART_MAX}</span></button>`;
    if(v)v.insertAdjacentHTML('beforebegin',cb);else{const h2=panel.querySelector('h2');if(h2)h2.insertAdjacentHTML('afterend',`<div class="tbtns" style="justify-content:flex-start;margin:4px 0">${cb}</div>`);}}
  /* v2.0.39 (user request) the title, info and tabs sit at the top of the LEFT column, so the right list (storage or cart)
     runs from the very top of the window on wide screens (phones sideways); upright phones keep the same order */
  if((panelKind==='storage'||panelKind==='cart')&&P){const cols=panel.querySelector(':scope>.cartcols'),first=cols&&cols.firstElementChild;
    if(first&&!first.querySelector('.carthead')){const head=document.createElement('div');head.className='carthead';
      for(const c of [...panel.children]){if(c===cols)break;if(c.classList.contains('sheetgrip')||c.classList.contains('x')||c.id==='winTabs')continue;head.appendChild(c);}
      first.prepend(head);cols.classList.add('colstop');}}
}catch(e){}return r;};}
if(typeof chatCommand==='function'){const _ccCart=chatCommand;chatCommand=function(k,arg){if(k==='cart'){openPanel('cart');return true;}return _ccCart.apply(this,arguments);};}

// drawn behind the hero: a little wooden cart whose wheels turn as you walk
/* the cart follows behind the hero in the hero's 4 directions (down-right, down-left, up-right, up-left, from the
   hero's facing and back view): it trails diagonally behind, turned at an angle, the handle reaches the hero's hand,
   and when the hero walks up the screen the cart is nearer the camera, so it is drawn in front of the hero */
const CART8=new Map();
function cartHeading(p){const d=typeof heroDir4==='function'?heroDir4(p):(p.back?(p.face<0?5:7):(p.face<0?3:1));CART8.set(p===P?'me':(p.name||'?'),{d});return d;}
function drawCart(p,d){if(d===undefined)d=cartHeading(p);
  const a=d*Math.PI/4,ux=Math.cos(a),uy=Math.sin(a),dist=24,x=p.x-ux*dist,y=p.y+3-uy*dist*(uy>.5?1.05:.8),spin=(p.moving?now*9:0);
  const side=d===0||d===4,end=d===2||d===6,f=ux<-.1?-1:1;
  shadow(x,y,13);ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  // the handle: from the cart's front edge to the hero's hand
  const hw=side?12:end?7:10,fx=x+ux*hw,fy=y-12+uy*(end?3:2);
  ctx.strokeStyle='#4a2c12';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(fx,fy);ctx.lineTo(p.x-ux*5,p.y-15);ctx.stroke();
  ctx.strokeStyle='#8a5a2c';ctx.lineWidth=1.6;ctx.stroke();
  const wheel=(wx,wy,rx)=>{ctx.fillStyle='#3a2410';ctx.strokeStyle='#1a1008';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(wx,wy,rx,5,0,0,7);ctx.fill();ctx.stroke();
    if(rx>2.5){ctx.strokeStyle='#c89a5a';ctx.lineWidth=1;for(let k=0;k<3;k++){const b=spin+k*1.047;ctx.beginPath();ctx.moveTo(wx-Math.cos(b)*rx*.8,wy-Math.sin(b)*4);ctx.lineTo(wx+Math.cos(b)*rx*.8,wy+Math.sin(b)*4);ctx.stroke();}}
    else{ctx.fillStyle='#c89a5a';ctx.fillRect(wx-.5,wy-4,1,8);}};
  // box size seen from this direction: long side-on, short end-on, between at an angle
  const bw=side?24:end?16:20,sk=side||end?0:(uy>0?-1:1)*f*3;
  // the far wheels first (seen end-on there is one at each side, behind the box)
  if(end){wheel(x-9,y-5,1.6);wheel(x+9,y-5,1.6);}
  else if(!side){wheel(x+f*6+sk,y-7,3.6);}
  // the box: front face, then the top with the load
  ctx.fillStyle='#8a5a2c';ctx.strokeStyle='#4a2c12';ctx.lineWidth=1.4;ctx.beginPath();
  ctx.moveTo(x-bw/2,y-8);ctx.lineTo(x+bw/2,y-8);ctx.lineTo(x+bw/2+sk,y-20);ctx.lineTo(x-bw/2+sk,y-20);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(60,34,14,.7)';ctx.lineWidth=1;for(const k of side?[-4,4]:end?[0]:[-3,3]){ctx.beginPath();ctx.moveTo(x+k,y-8);ctx.lineTo(x+k+sk,y-20);ctx.stroke();}
  if(!side){ctx.fillStyle='#a8743c';ctx.beginPath();ctx.moveTo(x-bw/2+sk,y-20);ctx.lineTo(x+bw/2+sk,y-20);ctx.lineTo(x+bw/2+sk*1.4,y-23);ctx.lineTo(x-bw/2+sk*1.4,y-23);ctx.closePath();ctx.fill();ctx.strokeStyle='#4a2c12';ctx.lineWidth=1.2;ctx.stroke();}
  ctx.fillStyle='#c89a5a';ctx.fillRect(x-bw/2+1+sk,y-22.5,bw-2,2.5);
  ctx.fillStyle='#d8b070';ctx.beginPath();ctx.ellipse(x-bw*.17+sk,y-22.5,bw*.21,3,0,0,7);ctx.fill();ctx.fillStyle='#b07a3a';ctx.beginPath();ctx.ellipse(x+bw*.2+sk,y-23.5,bw*.17,3,0,0,7);ctx.fill();
  // the near wheels
  if(side){wheel(x-7,y-5,5);wheel(x+7,y-5,5);}
  else if(!end){wheel(x-f*6,y-5,4.2);}
  ctx.restore();}
// behind the hero, or in front when the hero walks up the screen (the cart is then nearer the camera)
{const _dpCart=drawPlayer;drawPlayer=function(p,wid){let show=false,d=0;try{show=(p===P?cartPresence():!!p.ct)&&!p.dead&&!p.sitting;if(show)d=cartHeading(p);}catch(e){show=false;}
  const front=show&&(d===5||d===7);if(show&&!front)try{drawCart(p,d);}catch(e){}
  const r=_dpCart.apply(this,arguments);if(front)try{drawCart(p,d);}catch(e){}return r;};}
