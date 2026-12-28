"use strict";
/* ================= choose how many =================
   Buying, selling, storing, taking out of storage and loading the pushcart ask how many when it is a stack (or when you
   could buy more than one): a small box with − / + buttons, a slider, quick picks (1, 10, half, all) and the total.
   Single pieces of gear still move with one tap, and "Sell all" stays one tap. Player trades and player shops already
   have their own number boxes (js/trade.js). */
const QTY={el:null,cb:null};
// which shop tile was tapped (lit while its card is docked in the shop)
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('#panel .stile');if(t)QTY.tile=t;},true);
// the kind of thing it is, for the shop's item card: Weapon (Sword), Headgear, Consumable...
function qtyKind(it){const T={weapon:'Weapon',armor:'Armor',accessory:'Accessory',head:'Headgear',face:'Face',mouth:'Mouth',shoes:'Shoes',use:'Consumable',etc:'Material',card:'Sigil'};
  return T[it.type]||'';}
function qtyClose(){if(QTY.el){QTY.el.hidden=true;QTY.el.classList.remove('dock','side');}QTY.cb=null;qtyUndock();}
/* (v2.3.474, user request) in the shop the item's card docks along the bottom of the shop board instead of floating
   in the middle: picture, name and kind, what it does, how many, the total and Buy, and the tapped tile stays lit.
   Scrolling or tapping another tile keeps it open (another tile shows that item); anything else closes it. */
function qtyDockable(o){return !!(o&&o.card)&&typeof panelKind!=='undefined'&&panelKind==='shop'&&typeof panel!=='undefined'&&!panel.hidden;}
function qtyUndock(){if(typeof panel==='undefined')return;panel.style.paddingBottom=panel.style.paddingRight='';panel.querySelectorAll('.stile.sel').forEach(t=>t.classList.remove('sel'));document.body.classList.remove('sdock');}
function qtyDock(el){const m=6,side=innerHeight<520&&innerWidth>innerHeight;el.classList.add('dock');el.classList.toggle('side',side);document.body.classList.add('sdock');
  // (v2.3.474) pad the board first: the panel is centred, so it grows both ways; then read where it really sits
  let r=panel.getBoundingClientRect();
  const pl=panel.classList.contains('pftwo')&&panel.querySelector('.pfl');
  if(side&&pl){const q=pl.getBoundingClientRect(),w=Math.max(200,q.width);el.style.width=w+'px';el.style.left=q.left+'px';el.style.top=(r.top+m)+'px';el.style.bottom='auto';el.style.maxHeight=Math.max(120,r.height-2*m)+'px';}
  else if(side){const w=Math.min(330,Math.round(r.width*.42));el.style.width=w+'px';panel.style.paddingRight=(w+12)+'px';r=panel.getBoundingClientRect();
    el.style.left=(r.right-w-m)+'px';el.style.top=(r.top+m)+'px';el.style.bottom='auto';el.style.maxHeight=Math.max(120,r.height-2*m)+'px';}
  else{el.style.width=Math.max(0,r.width-2*m)+'px';el.style.top='auto';panel.style.paddingBottom=(el.offsetHeight+16)+'px';r=panel.getBoundingClientRect();
    el.style.left=(r.left+m)+'px';el.style.bottom=Math.max(0,innerHeight-r.bottom+m)+'px';}
  const t=QTY.tile;panel.querySelectorAll('.stile.sel').forEach(x=>x.classList.remove('sel'));if(t&&panel.contains(t)){t.classList.add('sel');}}
// o: {id, max, def, verb, unit (gold each, optional), gain (true: you receive the gold)}
function qtyAsk(o,cb){const max=Math.max(1,Math.floor(o.max));if(max<=1&&!o.card){cb(1);return;}
  let el=QTY.el;
  if(!el){el=QTY.el=document.createElement('div');el.id='qtyPick';el.className='frame';el.setAttribute('role','dialog');el.setAttribute('aria-label','How many');document.body.appendChild(el);
    el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-q]');if(!b)return;const k=b.dataset.q,inp=el.querySelector('input[type=number]');
      if(k==='cancel'||!inp){qtyClose();return;} // (v2.3.753) first: a card you cannot buy from has no number box, and Cancel did nothing
      let n=+inp.value||1;const mx=+inp.max;
      if(k==='ok'){const cb=QTY.cb;const v=Math.max(1,Math.min(mx,Math.floor(n)));qtyClose();if(cb)cb(v);return;}
      n=k==='-'?n-1:k==='+'?n+1:k==='half'?Math.max(1,Math.floor(mx/2)):k==='all'?mx:k[0]==='a'?n+(+k.slice(1)):+k;qtySet(n);}); // v1.45.4 +10 / +100 add to the number each press
    el.addEventListener('input',ev=>{if(ev.target.matches('input'))qtySet(+ev.target.value||1,ev.target);});
    el.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();el.querySelector('[data-q="ok"]').click();}if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();qtyClose();}});
    document.addEventListener('pointerdown',ev=>{if(QTY.el&&!QTY.el.hidden&&!QTY.el.contains(ev.target)&&!(QTY.el.classList.contains('dock')&&ev.target.closest&&ev.target.closest('#panel .sgrid')&&!ev.target.closest('.cxchip,.ftabs,button:not(.stile)')))qtyClose();},true);}
  const it=ITEMS[o.id],pic=typeof itemIconURL==='function'?`<img src="${itemIconURL(o.id)}" alt="">`:'',def=Math.max(1,Math.min(max,Math.floor(o.def||1)));
  const one=!!o.card&&max<=1; // (v2.3.461) a card for one piece shows no how-many controls
  QTY.o=o;QTY.cb=cb;
  el.classList.toggle('wood',!!o.card);
  el.innerHTML=`<div class="qhead">${pic}<div><div class="nm">${esc(o.name||(it?it.name:o.id))}</div>${o.card&&o.card.kind?`<div class="qk">${esc(o.card.kind)}</div>`:''}<div class="ds">${o.block||one?'':`How many? (up to ${max})`}</div></div></div>`+(o.card&&o.card.desc?`<div class="qdesc">${o.card.desc}</div>`:'')+(o.card&&o.card.warn?`<div class="qwarn">${esc(o.card.warn)}</div>`:'')+
    (o.block?'':one?`<input type="number" hidden min="1" max="1" value="1"><input type="range" hidden min="1" max="1" value="1">`:`<div class="qrow"><button class="btn small" data-q="-" aria-label="One less">−</button><input type="number" min="1" max="${max}" value="${def}" aria-label="How many"><button class="btn small" data-q="+" aria-label="One more">+</button></div>`+
    `<input type="range" min="1" max="${max}" value="${def}" aria-label="How many">`+
    `<div class="qchips">${max>1?'<button class="btn small ghost" data-q="1">1</button>':''}${[10,100].filter(v=>v<max).map(v=>`<button class="btn small ghost" data-q="a${v}" aria-label="Add ${v}">+${v}</button>`).join('')}${max>=4?'<button class="btn small ghost" data-q="half">Half</button>':''}<button class="btn small ghost" data-q="all">All (${max})</button></div>`)+
    `<div class="qtotal"></div><div class="tbtns"><button class="btn small ghost" data-q="cancel">Cancel</button><button class="btn small" data-q="ok"${o.block?' disabled':''}>${esc(o.verb||'OK')}</button></div>`;
  el.hidden=false;el.classList.remove('dock','side');el.style.left=el.style.width=el.style.bottom=el.style.top=el.style.maxHeight='';if(qtyDockable(o))qtyDock(el);else qtyUndock();qtySet(def);
  // desktop: type a number straight away; phones: no focus, so the keyboard does not pop up over the box
  if(!document.body.classList.contains('touchui')){const inp=el.querySelector('input[type=number]');try{inp.focus({preventScroll:true});inp.select();}catch(e){}}}
function qtySet(n,src){const el=QTY.el,o=QTY.o;if(!el||!o)return;if(o.block){const qt=el.querySelector('.qtotal');qt.classList.add('bad');qt.textContent=o.block;return;}const num=el.querySelector('input[type=number]'),rng=el.querySelector('input[type=range]'),mx=+num.max;
  n=Math.max(1,Math.min(mx,Math.floor(n)||1));if(src!==num)num.value=n;if(src!==rng)rng.value=n;
  const qt=el.querySelector('.qtotal');qt.classList.remove('bad');qt.textContent=o.card&&!o.unit&&mx===1?'':o.unit?`${o.gain?'You get':'Total'}: ${fmt(o.priceFn?o.priceFn(n):o.unit*n)} gold`:`${n} of ${mx}`;}
addEventListener('keydown',e=>{if(e.key==='Escape'&&QTY.el&&!QTY.el.hidden)qtyClose();},true);

const isGear=id=>{const t=ITEMS[id]&&ITEMS[id].type;return ['weapon','armor','accessory','head','face','mouth','shoes'].includes(t);};
const roomFor=id=>{const w=itemWeight(id);return w>0?Math.floor((maxWeight()-carryWeight())/w):9999;};
const qtyDone=()=>{rebuildHotbar();refreshPanel();if(typeof save==='function')save();};

/* ---- shops: buy ---- */
PANEL_ACTS.buy=id=>{const it=ITEMS[id];if(!it)return;
  // (v2.3.458, user request) a tap on a shop tile opens the item's card: what it is and does, how many, the total, Buy
  const why=it.type!=='use'&&typeof canEquip==='function'?canEquip(it):null,card={kind:qtyKind(it),desc:it.type==='use'?(it.desc||''):typeof itemDesc==='function'?itemDesc({id,s:it.slots?Array(it.slots).fill(null):[]}):'',warn:why||''};
  const block=carryWeight()+itemWeight(id)>maxWeight()?`Too heavy to carry`:P.gold<it.price?`You need ${fmt(it.price)} gold`:'';
  if(block&&!panel.querySelector('.stile')){addLog(block==='Too heavy to carry'?`You cannot carry ${it.name}: too heavy.`:`${block}.`,'l-bad');return;}
  const max=block?1:Math.min(isGear(id)?10:999,Math.floor(P.gold/Math.max(1,it.price)),roomFor(id));
  qtyAsk({id,max,def:1,verb:'Buy',unit:it.price,card,block},n=>{const cost=it.price*n;if(P.gold<cost||roomFor(id)<n)return;
    P.gold-=cost;giveItem(id,n);sfx('coin');addLog(`Bought ${n>1?n+' ':''}${it.name}${n>1?` for ${fmt(cost)} gold`:''}.`,'l-loot');gotCard({id},n,'buy',cost);qtyDone();});};

/* ---- shops: sell (a stack asks how many; one piece sells straight away) ---- */
PANEL_ACTS.sell=i=>{const e=P.inv[+i];if(!e)return;const each=typeof sellValueOf==='function'?sellValueOf(e):sellValue(e.id);
  const sellN=n=>{const k=P.inv.indexOf(e);if(k<0)return;n=e.n!==undefined?Math.min(n,e.n):1;P.gold+=each*n;sfx('coin');
    if(e.n!==undefined){e.n-=n;if(e.n<=0)P.inv.splice(k,1);}else P.inv.splice(k,1);
    if(n>1)addLog(`Sold ${n} ${ITEMS[e.id].name} for ${fmt(each*n)} gold.`,'l-loot');qtyDone();};
  if(e.n!==undefined&&e.n>1)qtyAsk({id:e.id,max:e.n,def:e.n,verb:'Sell',unit:each,gain:true},sellN);else sellN(1);};

/* ---- warehouse / bank: store and take (part of a stack) ---- */
// (v2.3.738, player request) one piece shows its card first too: what it does, then Store or Take. Nothing moves on the first tap
const stoCard=e=>({kind:ITEMS[e.id]?qtyKind({...ITEMS[e.id],type:ITEMS[e.id].type==='sigil'?'card':ITEMS[e.id].type}):'',desc:(typeof itemDesc==='function'?itemDesc(e,e.s&&e.s.length):'')+(typeof sigStripHtml==='function'?sigStripHtml(e):'')+(typeof wtLine==='function'?wtLine(e):'')});
PANEL_ACTS.store=i=>{const e=P.inv[+i];if(!e||CS.busy||CS.oldSt)return;
  const go=n=>{if(P.inv.indexOf(e)<0||CS.busy||CS.oldSt)return;const all=e.n===undefined||n>=e.n,part=all?e:{...e,n};
    const next=storageWith(P.storage,part);if(!next){addLog('Storage is full.','l-bad');return;}
    if(all)storageApply(next,()=>{const k=P.inv.indexOf(e);if(k>=0)P.inv.splice(k,1);},()=>{P.inv.push(e);});
    else storageApply(next,()=>{e.n-=n;},()=>{e.n+=n;});};
  qtyAsk({id:e.id,name:itemName(e),max:e.n||1,def:e.n||1,verb:'Store',card:stoCard(e)},go);};
/* (v2.0.40, user request) Store all: everything in your bag under the chosen tab goes into storage in one go */
PANEL_ACTS.storeall=()=>{if(CS.busy||CS.oldSt)return;const show=typeof stoShow==='function'?stoShow:()=>true,list=P.inv.filter(show);if(!list.length)return;
  let next=P.storage.map(x=>({...x}));const moved=[];for(const e of list){const t=storageWith(next,e);if(!t)break;next=t;moved.push(e);}
  if(!moved.length){addLog('Storage is full.','l-bad');return;}
  if(moved.length<list.length)addLog('Storage is full.','l-bad');
  storageApply(next,()=>{P.inv=P.inv.filter(e=>!moved.includes(e));},()=>{P.inv.push(...moved);});
  addLog(`Stored ${moved.length} item${moved.length>1?'s':''}.`,'l-sys');};
/* (v2.0.41, user request) Take all: everything in storage under the chosen tab comes back to your bag, as much as you can carry */
PANEL_ACTS.takeall=()=>{if(CS.busy||CS.oldSt)return;const show=typeof stoShow==='function'?stoShow:()=>true,list=P.storage.filter(show);if(!list.length)return;
  let w=carryWeight();const moved=[];for(const e of list){const ew=itemWeight(e.id)*(e.n||1);if(w+ew>maxWeight())continue;w+=ew;moved.push(e);}
  if(!moved.length){addLog('Too heavy to carry any more.','l-bad');return;}
  if(moved.length<list.length)addLog('Too heavy to carry any more.','l-bad');
  const next=P.storage.filter(e=>!moved.includes(e)).map(x=>({...x}));let undo=[];
  storageApply(next,()=>{undo=[];for(const m of moved){const it={...m},into=it.n!==undefined?invFind(it.id):null;if(into){into.n+=it.n;undo.push([into,it.n]);}else{P.inv.push(it);undo.push([it,null]);}}},
    ()=>{for(const [x,n] of undo){if(n!==null){x.n-=n;}else{const j=P.inv.indexOf(x);if(j>=0)P.inv.splice(j,1);}}});
  addLog(`Took ${moved.length} item${moved.length>1?'s':''} from storage.`,'l-sys');};
PANEL_ACTS.take=i=>{const e=P.storage[+i];if(!e||CS.busy||CS.oldSt)return;
  const go=n=>{const k=P.storage.indexOf(e);if(k<0||CS.busy||CS.oldSt)return;n=e.n===undefined?1:Math.min(n,e.n);
    if(carryWeight()+itemWeight(e.id)*n>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');return;}
    const all=e.n===undefined||n>=e.n,next=all?P.storage.filter((_,j)=>j!==k):P.storage.map((x,j)=>j===k?{...x,n:x.n-n}:{...x});
    const moved=all?e:{...e,n};let into=null;
    storageApply(next,()=>{into=moved.n!==undefined?invFind(moved.id):null;if(into)into.n+=moved.n;else P.inv.push(moved);},
      ()=>{if(into){into.n-=moved.n;if(into.n<=0){const j=P.inv.indexOf(into);if(j>=0)P.inv.splice(j,1);}}else{const j=P.inv.indexOf(moved);if(j>=0)P.inv.splice(j,1);}});};
  const room=roomFor(e.id),mx=Math.min(e.n||1,Math.max(1,room));qtyAsk({id:e.id,max:mx,def:mx,verb:'Take',name:itemName(e),card:stoCard(e),block:room<1?'Too heavy to carry':''},go);};

/* ---- pushcart (v2.0.25, like the shop's Sell / Sell all): a stack row has Keep one / Keep all and Take one / Take all,
   each one tap with no how-many box; a single piece has one Keep / Take button ---- */
PANEL_ACTS.cartin1=i=>{const e=P.inv[+i];if(!e||!hasCart())return;if(e.n===undefined||e.n<=1)return PANEL_ACTS.cartin(i);
  if(!cartPut({...e,n:1}))return;e.n-=1;sfx('click');qtyDone();};
PANEL_ACTS.cartout1=i=>{const e=hasCart()&&P.cart[+i];if(!e)return;if(e.n===undefined||e.n<=1)return PANEL_ACTS.cartout(i);
  if(carryWeight()+itemWeight(e.id)>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');return;}
  e.n-=1;const bag=invFind(e.id);if(bag)bag.n+=1;else P.inv.push({...e,n:1});sfx('click');qtyDone();};

if(typeof TH!=='undefined')Object.assign(TH,{'Half':'ครึ่งหนึ่ง','Cancel':'ยกเลิก','Put in':'ใส่','Sell':'ขาย','How many':'จำนวน','One less':'ลดหนึ่ง','One more':'เพิ่มหนึ่ง','Too heavy to carry':'หนักเกินกว่าจะถือไหว','Weapon':'อาวุธ','Armor':'ชุดเกราะ','Accessory':'เครื่องประดับ','Headgear':'หมวก','Face':'ใบหน้า','Mouth':'ปาก','Shoes':'รองเท้า','Consumable':'ของใช้','Material':'วัตถุดิบ','Sigil':'ซิกิล'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^You need ([\d,]+) gold$/,'ต้องใช้ $1 โกลด์'],[/^How many\? \(up to (\d+)\)$/,'จำนวนเท่าไร? (สูงสุด $1)'],[/^All \((\d+)\)$/,'ทั้งหมด ($1)'],
  [/^Total: ([\d,]+) gold$/,'รวม: $1 โกลด์'],[/^You get: ([\d,]+) gold$/,'คุณได้รับ: $1 โกลด์'],[/^(\d+) of (\d+)$/,'$1 จาก $2'],
  [/^Bought (\d+) (.+) for ([\d,]+) gold\.$/,'ซื้อ $2 $1 ชิ้น ราคา $3 โกลด์'],[/^Bought (.+)\.$/,'ซื้อ $1 แล้ว'],[/^Sold (\d+) (.+) for ([\d,]+) gold\.$/,'ขาย $2 $1 ชิ้น ได้ $3 โกลด์'],
  [/^You need ([\d,]+) gold\.$/,'ต้องใช้ $1 โกลด์']);
