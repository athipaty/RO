"use strict";
/* ================= trading and player shops ================= */
// The game server referees both: see routes/embervale/trade.js in center-kitchen-backend.
// Items you put up for trade or sale leave your bag but stay yours (and are saved with you)
// until the trade completes or the item is sold.
const TR={trade:null,ask:null,vend:null,view:null,draft:[]};
const GEAR=['weapon','armor','head','accessory','face','mouth','shoes'];

/* ---- item helpers ---- */
function validEntry(e,forView){if(!e||typeof e!=='object'||typeof e.id!=='string'||!ITEMS[e.id])return null;const it=ITEMS[e.id];
  if(!GEAR.includes(it.type)){const n=clamp(Math.floor(fin(e.n)),0,30000);return n>=1?{id:e.id,n}:null;}
  const ns=Array.isArray(e.s)?clamp(e.s.length,0,4):(it.slots||0);const s=(Array.isArray(e.s)?e.s:[]).slice(0,ns).map(x=>typeof x==='string'&&ITEMS[x]&&ITEMS[x].type==='sigil'?x:null);
  while(s.length<ns)s.push(null);
  const out={id:e.id,s,r:clamp(Math.floor(fin(e.r)),0,10)};if(!forView)out.uid=uid++;return out;}
function bagAdd(e){if(e.n!==undefined){const st=invFind(e.id);if(st&&st.n!==undefined)st.n+=e.n;else P.inv.push({id:e.id,n:e.n});}else P.inv.push(e);}
// one stack per kind (v2.3.684, player report): what was on sale is saved next to the bag, so logging in again with the shop open
// showed the same thing twice, the unsold part beside the rest. Amounts are added up, gear is left alone, the list passed in is not changed
function bagTidy(inv){const at=new Map(),out=[];for(const e of inv){if(!e||!Number.isInteger(e.n)||!(e.n>0)){out.push(e);continue;}
  const o=at.get(e.id);if(o)o.n+=e.n;else{const c={...e};at.set(e.id,c);out.push(c);}}return out;}
function bagTake(i,n){const e=P.inv[i];if(!e)return null;if(e.n===undefined){P.inv.splice(i,1);return e;}
  n=clamp(Math.floor(n)||e.n,1,e.n);e.n-=n;if(e.n<=0)P.inv.splice(i,1);return {id:e.id,n};}
const wireEntry=e=>e.n!==undefined?{id:e.id,n:e.n}:{id:e.id,s:e.s,r:e.r||0};
const entryWeight=e=>itemWeight(e.id)*(e.n||1);
const entryLabel=e=>itemName(e)+(e.n!==undefined&&e.n>1?` ×${e.n}`:'');
const itemRow=(e,right)=>`<div class="row">${icon(ITEMS[e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(e.id)}">${esc(entryLabel(e))}</div><div class="ds">${itemDesc(e)}</div></div>${right||''}</div>`;
// everything held out of the bag right now (saved with the character so nothing is lost if the tab closes)
function pendingEscrow(){const items=[...TR.draft.map(d=>d.e)];let gold=0;
  if(TR.trade){items.push(...TR.trade.mine.items);gold+=TR.trade.mine.gold;}
  if(TR.vend)for(const l of TR.vend.items)if(l.left>0)items.push(l.e.n!==undefined?{id:l.e.id,n:l.left}:l.e);
  return {items,gold};}
// (v2.3.177, anti-cheat) the server moves trades and shop sales between the saved heroes, so trading needs an account,
// and the game saves just before it asks (with its slot) so the saved hero holds what it offers
const TR_NEED_ACCT='Trading and player shops need an account. Log in from the title screen.';
const trAcct=()=>{if(typeof ACC!=='undefined'&&ACC.token)return true;addLog(TR_NEED_ACCT,'l-bad');return false;};
const trSlot=()=>typeof CS!=='undefined'?CS.slot|0:0;
const trAfterSave=fn=>typeof mkAfterSave==='function'?mkAfterSave(fn):fn();
// take something out of the bag by what it is (a sale that went through after the shop closed)
function bagRemove(e){if(e.n!==undefined){let need=e.n;for(let i=P.inv.length-1;i>=0&&need>0;i--){const a=P.inv[i];if(a.id!==e.id||a.n===undefined)continue;const k=Math.min(a.n,need);a.n-=k;need-=k;if(a.n<=0)P.inv.splice(i,1);}return;}
  const i=P.inv.findIndex(a=>a.id===e.id&&a.n===undefined&&(a.r||0)===(e.r||0)&&JSON.stringify((a.s||[]).map(x=>x||null))===JSON.stringify((e.s||[]).map(x=>x||null)));if(i>=0)P.inv.splice(i,1);}
function afterItemsChanged(){S=computeStats();rebuildHotbar();refreshPanel();save(true);}

/* ---- server messages ---- */
function tradeAttach(sock){
  sock.on('tradeRequest',m=>{if(m&&m.fromPeer&&!(typeof isMuted==='function'&&isMuted(m.from)))showTradeAsk(String(m.fromPeer),clean(m.from,16)||'Someone');});
  sock.on('tradeState',st=>{if(!st||!st.me||!st.them)return;
    if(!TR.trade){TR.trade={peer:String(st.peer),name:clean(st.name,16)||'Someone',mine:{items:[],gold:0}};sfx('pop');}
    const th=st.them;
    TR.trade.state={me:{locked:!!st.me.locked,ok:!!st.me.ok},
      them:{items:(Array.isArray(th.items)?th.items:[]).slice(0,10).map(e=>validEntry(e,true)).filter(Boolean),gold:clamp(Math.floor(fin(th.gold)),0,1e9),locked:!!th.locked,ok:!!th.ok}};
    if(panelKind!=='trade')openPanel('trade');else refreshPanel();});
  sock.on('tradeDone',m=>{if(!TR.trade||!m||!m.get)return;const t=TR.trade;TR.trade=null;
    const got=(Array.isArray(m.get.items)?m.get.items:[]).slice(0,10).map(e=>validEntry(e)).filter(Boolean),gold=clamp(Math.floor(fin(m.get.gold)),0,1e9);
    for(const e of got)bagAdd(e);P.gold+=gold;
    addLog(`Trade with ${t.name} complete. You received: ${[...got.map(entryLabel),...(gold?[fmt(gold)+' gold']:[])].join(', ')||'nothing'}.`,'l-good');sfx('coin');
    if(panelKind==='trade')closePanel();afterItemsChanged();});
  sock.on('tradeClosed',m=>{if(!TR.trade)return;returnTrade();if(panelKind==='trade')closePanel();addLog(clean(m&&m.reason,120)||'The trade was cancelled.','l-bad');afterItemsChanged();});
  // (v2.3.681, owner report) the server keeps a shop by its connection: after a dropped one (a phone put away, a weak signal,
  // a server restart) the sign was still up but buyers read "That shop is closed". The shop is now opened again by itself.
  sock.on('joined',()=>{if(TR.vend){TR.again={n:0,at:0};vendAgain();}});
  sock.on('vendOpened',m=>{const keys=Array.isArray(m&&m.keys)?m.keys:[];
    if(TR.again){const ls=TR.again.items||[];TR.again=null;if(!TR.vend){soc('vendClose',{});return;}
      ls.forEach((l,j)=>{l.k=keys[j];});NET.lastSent='';addLog(vsT('Connection is back: your shop is open again.','ต่อกลับมาแล้ว ร้านของคุณเปิดต่อให้แล้ว'),'l-good');if(panelKind==='myshop')refreshPanel();return;}
    TR.vend={title:TR.pendingTitle,items:TR.draft.map((d,j)=>({k:keys[j],e:d.e,price:d.price,left:d.e.n!==undefined?d.e.n:1}))};TR.draft=[];
    P.sitting=true;P.path=[];P.target=null;closePanel();NET.lastSent='';
    addLog('Your shop is open. Other players can click your sign to buy. Stand up (X or Sit) to close it.','l-good');sfx('coin');save(true);});
  sock.on('vendClosed',m=>{if(!TR.vend)return;returnShop();const r=clean(m&&m.reason,120);if(r)addLog(r,'l-good');afterItemsChanged();});
  sock.on('vendSold',m=>{if(!m)return;const l=TR.vend&&TR.vend.items.find(x=>x.k===m.k);
    if(!l){const e=validEntry(m.e,true);if(!e)return;bagRemove(e);P.gold+=clamp(Math.floor(fin(m.gold)),0,1e9); // the shop had closed: the item was already back in the bag
      addLog(`Sold ${entryLabel(e)} to ${clean(m.buyer,16)} for ${fmt(clamp(Math.floor(fin(m.gold)),0,1e9))} gold.`,'l-good');vendRing(m,e);afterItemsChanged();return;}
    const n=clamp(Math.floor(fin(m.n)),0,l.left),gold=clamp(Math.floor(fin(m.gold)),0,1e9);l.left-=n;P.gold+=gold;l.got=(l.got||0)+gold;
    addLog(`Sold ${n}× ${itemName(l.e)} to ${clean(m.buyer,16)} for ${fmt(gold)} gold.`,'l-good');vendRing(m,l.e);save(true);if(panelKind==='myshop')refreshPanel();});
  sock.on('vendAdded',m=>{const a=TR.add;if(a)a.wait=0;if(!m||!m.ok||!TR.vend||!a||!a.sent){if(m&&m.ok&&TR.vend)soc('vendEdit',{k:m.k,price:1,n:0});if(panelKind==='myshop')refreshPanel();return;}
    const e=a.sent;bagRemove(e);TR.vend.items.push({k:clamp(Math.floor(fin(m.k)),0,1e6),e:{...e},price:clamp(Math.floor(fin(m.price)),1,1e9),left:e.n!==undefined?e.n:1});
    TR.add=null;sfx('coin');addLog(vsT(`${itemName(e)} is on sale.`,`วางขาย ${itemName(e)} แล้ว`),'l-good');afterItemsChanged();});
  sock.on('vendEdited',m=>{const w=TR.ed&&TR.ed.wait;if(TR.ed)TR.ed.wait=0;const l=m&&TR.vend&&TR.vend.items.find(x=>x.k===m.k);
    if(!m||!m.ok||!l){if(panelKind==='myshop')refreshPanel();return;}
    const n=clamp(Math.floor(fin(m.n)),0,30000),d=n-l.left;l.price=clamp(Math.floor(fin(m.price)),1,1e9)||l.price;
    if(l.e.n!==undefined){if(d>0)bagRemove({id:l.e.id,n:d});else if(d<0)bagAdd({id:l.e.id,n:-d});l.e.n+=d;}else if(!n)bagAdd(l.e);
    l.left=n;if(!n&&!l.got)TR.vend.items=TR.vend.items.filter(x=>x!==l);if(w)TR.ed=null;sfx('coin');addLog(n?vsT('Your shop is updated.','แก้ไขร้านแล้ว'):vsT('Taken off sale: it is back in your bag.','เอาออกจากร้านแล้ว ของกลับเข้ากระเป๋า'),'l-good');afterItemsChanged();});
  sock.on('vendList',m=>{if(!m){TR.view=null;if(panelKind==='vendview')closePanel();return;}
    TR.view={peer:String(m.peer),title:clean(m.title,30),seller:clean(m.seller,16),
      items:(Array.isArray(m.items)?m.items:[]).slice(0,12).map(x=>({k:clamp(Math.floor(fin(x&&x.k)),0,1e6),e:validEntry(x&&x.e,true),price:clamp(Math.floor(fin(x&&x.price)),1,1e9)})).filter(x=>x.e)};
    if(panelKind!=='vendview')openPanel('vendview');else refreshPanel();});
  sock.on('vendBought',m=>{if(!m)return;const e=validEntry(m.e);if(!e)return;const gold=clamp(Math.floor(fin(m.gold)),0,1e9);
    P.gold=Math.max(0,P.gold-gold);bagAdd(e);addLog(`Bought ${entryLabel(e)} from ${clean(m.seller,16)} for ${fmt(gold)} gold.`,'l-loot');sfx('coin');gotCard(e,e.n||1,'buy',gold);afterItemsChanged();});
}

/* ---- trading ---- */
function tradeWith(name){if(!trAcct())return;const peer=findPeerByName(name);if(!peer){addLog(`${name} is not in your channel.`,'l-bad');return;}soc('tradeRequest',{peer});}
function showTradeAsk(peer,from){const el=$('#tradeAsk');TR.ask={peer,from};el.querySelector('b').textContent=from;el.hidden=false;sfx('ping');
  clearTimeout(showTradeAsk.t);showTradeAsk.t=setTimeout(()=>{if(TR.ask&&TR.ask.peer===peer){soc('tradeDecline',{peer});hideTradeAsk();}},30000);}
function hideTradeAsk(){$('#tradeAsk').hidden=true;TR.ask=null;}
$('#taYes').addEventListener('click',()=>{if(TR.ask&&trAcct())soc('tradeAccept',{peer:TR.ask.peer});else if(TR.ask)soc('tradeDecline',{peer:TR.ask.peer});hideTradeAsk();});
$('#taNo').addEventListener('click',()=>{if(TR.ask)soc('tradeDecline',{peer:TR.ask.peer});hideTradeAsk();});
function returnTrade(){const t=TR.trade;TR.trade=null;if(!t)return;for(const e of t.mine.items)bagAdd(e);P.gold+=t.mine.gold;}
function sendOffer(){const m=TR.trade.mine;soc('tradeOffer',{items:m.items.map(wireEntry),gold:m.gold});refreshPanel();}
/* the trade window (v1.19.5): both offers side by side with where each player stands, steps 1-2-3, the bag as tiles
   (tap to add; a stack asks how many), gold with quick picks, and the next button at the bottom */
const trPic=id=>typeof itemIconURL==='function'?`<img src="${itemIconURL(id)}" alt="">`:icon(ITEMS[id]);
const trRow=(e,btn)=>`<div class="trrow">${trPic(e.id)}<span class="trtx"><b style="color:${rarityCol(e.id)}">${esc(itemName(e))}${e.n!==undefined&&e.n>1?` <span class="trn">×${e.n}</span>`:''}</b><small>${itemDesc(e)}</small></span>${btn||''}</div>`;
const trBadge=s=>s.ok?`<span class="trbadge ok">✓ Ready</span>`:s.locked?`<span class="trbadge lk">🔒 Locked</span>`:`<span class="trbadge">Adding…</span>`;
PANELS.trade=()=>{const t=TR.trade;if(!t)return '<p class="muted">No trade open.</p>';
  const st=t.state||{me:{},them:{items:[],gold:0}},me=st.me||{},them=st.them||{items:[],gold:0},lockedMe=!!me.locked;
  const step=!lockedMe?1:!them.locked?2:3;
  let h=`<h2>Trade with ${esc(t.name)}</h2>`;
  h+=`<div class="trsteps">${['Add items','Lock','Trade'].map((n,i)=>`<span class="${i+1===step?'on':i+1<step?'done':''}"><b>${i+1}</b>${n}</span>`).join('')}</div>`;
  const side=(who,s,items,gold,mine)=>`<div class="trside${s.locked?' locked':''}${mine?' mine':''}"><div class="trhead"><b>${who}</b>${trBadge(s)}</div>`+
    `<div class="trlist">${items.map((e,j)=>trRow(e,mine&&!lockedMe?`<button class="trx" data-act="tradeRemove" data-arg="${j}" aria-label="Take back">✕</button>`:'')).join('')||'<p class="muted trnone">Nothing yet</p>'}</div>`+
    `<div class="trgold"><span class="coin"></span>${fmt(gold)} gold</div></div>`;
  h+=`<div class="trboth">`+side('You',me,t.mine.items,t.mine.gold,true)+side(esc(t.name),them,them.items,them.gold,false)+`</div>`;
  if(!lockedMe){const max=P.gold+t.mine.gold;
    h+=`<div class="trgoldset"><label>Gold <input id="tGold" type="number" inputmode="numeric" min="0" max="${max}" value="${t.mine.gold}"></label>`+
      `<button class="btn small" data-act="tradeGold">Set</button></div><div class="trchips">${[['+100',100],['+1k',1000],['+10k',10000]].map(([l,v])=>`<button class="btn small trq" data-act="tradeGoldAdd" data-arg="${v}" ${t.mine.gold+v>max?'disabled':''}>${l}</button>`).join('')}`+
      `<button class="btn small trq" data-act="tradeGoldAdd" data-arg="max">All</button>${t.mine.gold?`<button class="btn small trq" data-act="tradeGoldAdd" data-arg="0">0</button>`:''}</div>`;
    const full=t.mine.items.length>=10;
    h+=`<h3 class="trbagh">Your bag <span class="muted">${full?'· the offer is full (10)':'· tap to add'}</span></h3><div class="trbag">`+
      (P.inv.map((e,i)=>`<button class="trtile" data-act="tradeAdd" data-arg="${i}" ${full?'disabled':''} title="${esc(itemName(e))}">${trPic(e.id)}${e.n!==undefined&&e.n>1?`<span class="trc">${e.n}</span>`:''}<span class="trnm" style="color:${rarityCol(e.id)}">${esc(itemName(e))}</span></button>`).join('')||'<p class="muted">Your bag is empty.</p>')+`</div>`;}
  h+=`<div class="tbtns trbar">`+(!lockedMe?`<button class="btn trmain" data-act="tradeLock">🔒 Lock my offer</button>`:
    me.ok?`<span class="muted">Waiting for ${esc(t.name)} to press Trade…</span>`:
    them.locked?`<button class="btn trmain go" data-act="tradeConfirm">✓ Trade</button>`:`<span class="muted">Waiting for ${esc(t.name)} to lock…</span>`)+
    `<button class="btn" data-act="tradeCancel">Cancel</button></div>`;
  return h;};
// add from the bag: a stack asks how many (from a tap), a single piece goes in at once
function tradeAddN(i,n){const t=TR.trade;if(!t||t.state&&t.state.me.locked||t.mine.items.length>=10)return;
  const e=bagTake(+i,n||0);if(!e)return;const same=e.n!==undefined&&t.mine.items.find(x=>x.id===e.id&&x.n!==undefined);if(same)same.n+=e.n;else t.mine.items.push(e);sendOffer();}
PANEL_ACTS.tradeAdd=(i,b)=>{const e=P.inv[+i];if(!e)return;
  if(b&&e.n!==undefined&&e.n>1&&typeof qtyAsk==='function')qtyAsk({id:e.id,max:e.n,def:e.n,verb:'Add'},v=>tradeAddN(+i,v));else tradeAddN(+i,e.n);};
PANEL_ACTS.tradeGoldAdd=arg=>{const t=TR.trade;if(!t||t.state&&t.state.me.locked)return;const max=P.gold+t.mine.gold;
  const want=arg==='max'?max:+arg===0?0:clamp(t.mine.gold+(+arg||0),0,max);P.gold+=t.mine.gold-want;t.mine.gold=want;sfx('coin');sendOffer();};
PANEL_ACTS.tradeRemove=j=>{const t=TR.trade;if(!t||t.state&&t.state.me.locked)return;const e=t.mine.items.splice(+j,1)[0];if(e)bagAdd(e);sendOffer();};
PANEL_ACTS.tradeGold=()=>{const t=TR.trade;if(!t||t.state&&t.state.me.locked)return;const want=clamp(Math.floor(+document.getElementById('tGold').value||0),0,P.gold+t.mine.gold);
  P.gold+=t.mine.gold-want;t.mine.gold=want;sendOffer();};
PANEL_ACTS.tradeLock=()=>soc('tradeLock',{});
PANEL_ACTS.tradeConfirm=()=>{const t=TR.trade;if(!t||!t.state)return;const inW=t.state.them.items.reduce((a,e)=>a+entryWeight(e),0);
  if(carryWeight()+inW>maxWeight()){addLog(`You cannot carry what ${t.name} is offering. Free up weight first.`,'l-bad');return;}trAfterSave(()=>soc('tradeConfirm',{slot:trSlot()}));};
PANEL_ACTS.tradeCancel=()=>soc('tradeCancel',{});
PANEL_CLOSE.trade=()=>{if(TR.trade)soc('tradeCancel',{});};

/* ---- player shops ---- */
// a sale is heard and seen, whatever the seller is looking at (a phone in the hand also gives a short buzz)
function vendRing(m,e){sfx('sale');GC.who=clean(m&&m.buyer,16);gotCard({id:e.id,s:e.s,r:e.r},clamp(Math.floor(fin(m&&m.n)),1,30000),'sell',clamp(Math.floor(fin(m&&m.gold)),0,1e9));try{if(typeof SETS==='undefined'||SETS.vibe!==false)navigator.vibrate&&navigator.vibrate(60);}catch(err){}}
function vendAgain(){const a=TR.again;if(!a||!TR.vend||!(typeof SOCK!=='undefined'&&SOCK&&SOCK.connected)||performance.now()-a.at<5000&&a.n)return;
  if(a.n>=5){TR.again=null;closeShop();return;} // it cannot be opened again: the items go back to the bag
  a.n++;a.at=performance.now();const ls=TR.vend.items.filter(l=>l.left>0),items=ls.map(l=>({e:wireEntry(l.e.n!==undefined?{...l.e,n:l.left}:l.e),price:l.price})),title=TR.vend.title;
  trAfterSave(()=>{if(TR.again!==a||!TR.vend)return;a.items=ls;soc('vendOpen',{title,items,slot:trSlot()});});}
setInterval(()=>{if(TR.again)vendAgain();},1000);
function returnShop(){const v=TR.vend;TR.vend=null;TR.again=null;TR.ed=null;TR.add=null;TR.ren=0;if(!v)return;if(typeof panelKind!=='undefined'&&panelKind==='myshop')closePanel();for(const l of v.items)if(l.left>0)bagAdd(l.e.n!==undefined?{id:l.e.id,n:l.left}:l.e);}
function returnDraft(){for(const d of TR.draft)bagAdd(d.e);TR.draft=[];}
function closeShop(){if(!TR.vend)return;soc('vendClose',{});returnShop();addLog('Your shop is closed. Unsold items are back in your bag.');afterItemsChanged();}
setInterval(()=>{if(TR.vend&&(!P||!P.sitting||P.dead||!running))closeShop();},300);
/* v1.45.4 the shop setup is made for phones: your bag as a grid of tiles; tapping one opens a "Put on sale" card
   (how many with − / + / All, the price with − / + and quick picks from the shop price, the total); listed items are
   short rows with a ✕; "Open shop" stays at the bottom */
const vendBase=id=>Math.max(1,(ITEMS[id]&&ITEMS[id].price)||1);
const vendStep=p=>p>=10000?500:p>=1000?50:p>=100?10:1;
PANELS.vendsetup=()=>{const full=TR.draft.length>=12;
  let h=`<h2>Open a shop</h2><div class="sub">Put items on sale, then open your shop. You sit with a sign over your head; standing up closes it.</div>`;
  h+=`<div class="vwrap"><div class="vcolA">`;
  h+=`<label class="vsign"><span>Shop sign</span><input id="vTitle" maxlength="30" value="${esc(TR.pendingTitle||P.name+"'s shop")}" placeholder="${esc(P.name)}'s shop"></label>`;
  const worth=TR.draft.reduce((a,d)=>a+d.price*(d.e.n!==undefined?d.e.n:1),0);
  h+=`<h3>For sale <span class="vcount">${TR.draft.length}/12</span></h3>`;
  h+=TR.draft.length?`<div class="vlist">`+TR.draft.map((d,j)=>{const n=d.e.n!==undefined?d.e.n:1,it=ITEMS[d.e.id];
    return `<div class="vrow"><img class="vpic" src="${itemIconURL(d.e.id)}" alt=""><div class="vtx"><b>${esc(it.name)}${n>1?` <span class="muted">×${n}</span>`:''}</b>`+
      `<span><span class="gold">${fmt(d.price)}</span> each${n>1?` · ${fmt(d.price*n)} total`:''}</span></div>`+
      `<button class="vx" data-act="vendUnlist" data-arg="${j}" aria-label="Take ${esc(it.name)} back">✕</button></div>`;}).join('')+`</div><div class="vworth">If everything sells: <b class="gold">${fmt(worth)} gold</b></div>`
    :'<p class="muted vnone">Nothing on sale yet. Tap an item in your bag.</p>';
  h+=`</div><div class="vcolB">`;
  // the "Put on sale" card for the item you tapped
  const pi=TR.pick,pe=pi!=null&&P.inv[pi];
  if(pe){const it=ITEMS[pe.id],st=pe.n!==undefined,max=st?pe.n:1,base=vendBase(pe.id),q=Math.min(max,Math.max(1,TR.pickQ||max)),pr=Math.max(1,TR.pickP||base);
    h+=`<div class="vpick frame"><div class="vph"><img class="vpic big" src="${itemIconURL(pe.id)}" alt=""><div><b>${esc(it.name)}</b><span class="muted">${esc(it.desc||'')}</span></div></div>`+
      (st?`<div class="vfield"><span>How many <small class="muted">(you have ${max})</small></span><div class="vstep"><button class="btn small" data-act="vendQ" data-arg="-1" aria-label="One less">−</button>`+
        `<input class="tq" id="vqE" type="number" min="1" max="${max}" value="${q}" inputmode="numeric" aria-label="How many"><button class="btn small" data-act="vendQ" data-arg="1" aria-label="One more">+</button>`+
        `<button class="btn small ghost" data-act="vendQ" data-arg="all">All</button></div></div>`:'')+
      `<div class="vfield"><span>Price each <small class="muted">(shop price ${fmt(base)})</small></span><div class="vstep"><button class="btn small" data-act="vendP" data-arg="-" aria-label="Lower price">−</button>`+
        `<input class="tp" id="vpE" type="number" min="1" value="${pr}" inputmode="numeric" aria-label="Price each"><button class="btn small" data-act="vendP" data-arg="+" aria-label="Higher price">+</button></div>`+
        `<div class="vchips">${[[1,'Shop price'],[1.25,'+25%'],[1.5,'+50%'],[2,'×2']].map(([k,l])=>`<button class="btn small ghost${Math.round(base*k)===pr?' on':''}" data-act="vendP" data-arg="x${k}">${l}</button>`).join('')}</div></div>`+
      `<div class="vtotal">${st?`${q} × ${fmt(pr)} = `:''}<b class="gold">${fmt(q*pr)} gold</b></div>`+
      `<div class="tbtns"><button class="btn small ghost" data-act="vendPick" data-arg="">Cancel</button><button class="btn primary" data-act="vendList" data-arg="${pi}" ${full?'disabled':''}>${full?'Shop is full (12)':'Put on sale'}</button></div></div>`;}
  h+=`<h3>Your bag</h3>`;
  h+=P.inv.length?`<div class="vbag">`+P.inv.map((e,i)=>{const it=ITEMS[e.id];if(!it)return '';const n=e.n!==undefined?e.n:1;
    return `<button class="vtile${i===pi?' sel':''}" data-act="vendPick" data-arg="${i}" ${full?'disabled':''} aria-label="${esc(it.name)}${n>1?' ×'+n:''}"><img src="${itemIconURL(e.id)}" alt="">${n>1?`<span class="vn">${n}</span>`:''}<span class="vnm">${esc(it.name)}</span></button>`;}).join('')+`</div>`
    :'<p class="muted">Your bag is empty.</p>';
  h+=`</div>`;
  h+=`<div class="tbtns vopen"><button class="btn primary" data-act="vendOpen" ${TR.draft.length?'':'disabled'}>${TR.draft.length?`Open shop · ${TR.draft.length} item${TR.draft.length>1?'s':''}`:'Open shop'}</button></div></div>`;return h;};
PANEL_ACTS.vendsetup=()=>{if(!trAcct())return;if(TR.vend){openPanel('myshop');return;}if(TR.trade){addLog('Finish your trade first.','l-bad');return;}TR.pick=null;openPanel('vendsetup');};
const vendKeep=()=>{const t=document.getElementById('vTitle');if(t)TR.pendingTitle=t.value;const q=document.getElementById('vqE'),pr=document.getElementById('vpE');if(q)TR.pickQ=Math.floor(+q.value||1);if(pr)TR.pickP=Math.floor(+pr.value||1);};
PANEL_ACTS.vendPick=i=>{vendKeep();TR.pick=i===''||i==null||+i===TR.pick?null:+i;const e=TR.pick!=null&&P.inv[TR.pick];TR.pickQ=e&&e.n!==undefined?e.n:1;TR.pickP=e?vendBase(e.id):1;sfx('click');refreshPanel();
  if(TR.pick!=null)requestAnimationFrame(()=>{const c=panel.querySelector('.vpick');if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest',behavior:'smooth'});});};
PANEL_ACTS.vendQ=a=>{vendKeep();const e=P.inv[TR.pick];if(!e)return;const max=e.n!==undefined?e.n:1;TR.pickQ=a==='all'?max:Math.max(1,Math.min(max,(TR.pickQ||1)+(+a)));refreshPanel();};
PANEL_ACTS.vendP=a=>{vendKeep();const e=P.inv[TR.pick];if(!e)return;const base=vendBase(e.id),p=TR.pickP||base;
  TR.pickP=a[0]==='x'?Math.max(1,Math.round(base*+a.slice(1))):Math.max(1,p+(a==='+'?1:-1)*vendStep(p));refreshPanel();};
PANEL_ACTS.vendList=i=>{const qE=document.getElementById('vqE'),pE=document.getElementById('vpE'),qO=document.getElementById('vq'+i),pO=document.getElementById('vp'+i);
  const pEl=pE||pO,price=Math.floor(pEl?+pEl.value||0:vendBase((P.inv[+i]||{}).id));if(price<1){addLog('Set a price of at least 1 gold.','l-bad');return;}if(TR.draft.length>=12)return;
  const q=qE||qO,t=document.getElementById('vTitle');if(t)TR.pendingTitle=t.value;const e=bagTake(+i,q?+q.value:0);if(!e)return;TR.draft.push({e,price});TR.pick=null;afterItemsChanged();};
PANEL_ACTS.vendUnlist=j=>{const t=document.getElementById('vTitle');if(t)TR.pendingTitle=t.value;const d=TR.draft.splice(+j,1)[0];if(d)bagAdd(d.e);TR.pick=null;afterItemsChanged();};
PANEL_ACTS.vendOpen=()=>{if(!TR.draft.length)return;TR.pendingTitle=clean(document.getElementById('vTitle').value,30)||`${P.name}'s shop`;
  const items=TR.draft.map(d=>({e:wireEntry(d.e),price:d.price}));trAfterSave(()=>soc('vendOpen',{title:TR.pendingTitle,items,slot:trSlot()}));};
PANEL_CLOSE.vendsetup=()=>{if(TR.draft.length){returnDraft();afterItemsChanged();}};
/* (v2.3.680, user request) one card per item: the picture and name, what it does across the whole width, then how many
   and a Buy button with the total. The how-many box used to share its class name (.tq) with the quest tracker, which
   stretched it over the words. TR.bq keeps the number chosen for each item while the window is redrawn. */
const vsT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const vsMax=x=>x.e.n!==undefined?Math.max(1,x.e.n):1,vsKey=x=>(TR.view?TR.view.peer:'')+':'+x.k;
const vsN=x=>clamp(Math.floor(fin((TR.bq||{})[vsKey(x)]))||1,1,vsMax(x));
const vsBuyTxt=(x,n)=>`${vsT('Buy','ซื้อ')} · ${fmt(x.price*n)} ${vsT('gold','โกลด์')}`;
function vsShow(x,skip){const n=vsN(x),c=panel.querySelector(`.vscard[data-k="${x.k}"]`);if(!c)return;const q=c.querySelector('input'),b=c.querySelector('.vsbuy');
  if(q&&q!==skip)q.value=n;b.textContent=vsBuyTxt(x,n);b.disabled=P.gold<x.price*n;c.classList.toggle('vspoor',b.disabled);}
/* (v2.3.685, user request) the goods are tiles: picture, ×how many and the price. Tapping one shows its card (what it does,
   how many, Buy) under the tiles, tapping it again puts the card away; a shop with one thing shows its card right away. */
const vsPrice=p=>p>=1e6?`${Math.ceil(p/1e4)/100}M`:fmt(p); // rounded up, the card has the exact price
const vsPicked=v=>v.items.length===1?v.items[0]:v.items.find(x=>TR.vs===vsKey(x));
function vsTile(x,on,act='vsPick',out=false){const n=x.e.n!==undefined?x.e.n:1,name=entryLabel(x.e);
  return `<button class="vstile${on?' on':''}${out?' vsout':''}" data-act="${act}" data-arg="${x.k}" aria-pressed="${on}" title="${esc(name)}" aria-label="${esc(name)}, ${vsT(`${fmt(x.price)} gold each`,`ชิ้นละ ${fmt(x.price)} โกลด์`)}"><img src="${itemIconURL(x.e.id)}" alt="">${x.e.r?`<i class="vsr">+${x.e.r}</i>`:''}<b>${out?vsT('Sold','หมด'):'×'+fmt(n)}</b><span class="gold">${vsPrice(x.price)}</span></button>`;}
PANEL_ACTS.vsPick=k=>{const x=TR.view&&TR.view.items.find(i=>i.k===+k);if(!x)return;TR.vs=TR.vs===vsKey(x)?null:vsKey(x);sfx('click');refreshPanel();
  if(TR.vs)requestAnimationFrame(()=>{const c=panel.querySelector('.vscard');if(c)c.scrollIntoView({block:'nearest'});});};
PANELS.vendview=()=>{const v=TR.view;if(!v)return `<p class="muted">${vsT('This shop is closed.','ร้านนี้ปิดแล้ว')}</p>`;
  let h=`<h2 data-noi18n>${esc(v.title)}</h2><div class="sub vssub" data-noi18n><span>${vsT(`Sold by ${esc(v.seller)}`,`ร้านของ ${esc(v.seller)}`)}</span><b class="gold">${vsT(`You have ${fmt(P.gold)} gold`,`คุณมี ${fmt(P.gold)} โกลด์`)}</b></div>`;
  const pick=vsPicked(v);if(v.items.length>1)h+=`<div class="vstiles" data-noi18n>${v.items.map(x=>vsTile(x,x===pick)).join('')}</div>`+(pick?'':`<p class="muted vshint" data-noi18n>${vsT('Tap an item to see it and buy.','แตะของเพื่อดูรายละเอียดและซื้อ')}</p>`);
  h+=v.items.length?'<div class="vsgrid">'+(pick?[pick]:[]).map(x=>{const n=vsN(x),m=vsMax(x),poor=P.gold<x.price*n;
    return `<div class="vscard${poor?' vspoor':''}" data-k="${x.k}"><div class="vstop">${icon(ITEMS[x.e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(x.e.id)}">${esc(entryLabel(x.e))}</div>`+
      `<div class="gold vseach">${vsT(`${fmt(x.price)} gold each`,`ชิ้นละ ${fmt(x.price)} โกลด์`)}</div></div></div><div class="ds">${itemDesc(x.e)}</div><div class="vsbot">`+
      (m>1?`<div class="vsqty"><button class="btn small" data-act="vendN" data-arg="${x.k}:-" aria-label="${vsT('One less','ลดหนึ่ง')}">−</button>`+
        `<input class="vsn" id="bq${x.k}" type="number" inputmode="numeric" min="1" max="${m}" value="${n}" aria-label="${vsT('How many','จำนวน')}"><button class="btn small" data-act="vendN" data-arg="${x.k}:+" aria-label="${vsT('One more','เพิ่มหนึ่ง')}">+</button>`+
        `<button class="btn small" data-act="vendN" data-arg="${x.k}:all">${vsT('All','ทั้งหมด')}</button></div>`:'')+
      `<button class="btn primary vsbuy" data-act="vendBuy" data-arg="${x.k}" ${poor?'disabled':''}>${vsBuyTxt(x,n)}</button></div></div>`;}).join('')+'</div>'
    :`<p class="muted">${vsT('Sold out.','ขายหมดแล้ว')}</p>`;
  return h;};
PANEL_ACTS.vendN=a=>{const [k,w]=String(a).split(':'),x=TR.view&&TR.view.items.find(i=>i.k===+k);if(!x)return;const n=vsN(x);
  // "all" takes as many as there are, or as many as your gold buys
  (TR.bq=TR.bq||{})[vsKey(x)]=w==='all'?clamp(Math.floor(P.gold/Math.max(1,x.price)),1,vsMax(x)):clamp(n+(w==='+'?1:-1),1,vsMax(x));sfx('click');vsShow(x);};
document.addEventListener('input',ev=>{const q=ev.target;if(!q.classList||!q.classList.contains('vsn')||!TR.view)return;const x=TR.view.items.find(i=>'bq'+i.k===q.id);if(!x)return;(TR.bq=TR.bq||{})[vsKey(x)]=+q.value;vsShow(x,q);});
document.addEventListener('focusout',ev=>{const q=ev.target;if(!q.classList||!q.classList.contains('vsn')||!TR.view)return;const x=TR.view.items.find(i=>'bq'+i.k===q.id);if(x)vsShow(x);});
{const st=document.createElement('style');st.textContent=`
#panel .vssub{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px}#panel .vssub b{font-size:14px}
#panel .vsgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:10px;margin-top:10px;align-items:start}
@media (orientation:landscape){body.touchui #panel .vssub{padding-right:56px}body.touchui #panel .vsgrid,body.touchui #panel .vssub{max-width:none}}
#panel .vstiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:8px;margin-top:10px}#panel .vshint{margin:10px 0 2px;text-align:center;font-size:13.5px}
#panel .vstile{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:8px 2px 7px;margin:0;border-radius:12px;border:1px solid rgba(240,181,74,.3);background:rgba(255,255,255,.05);color:inherit;font:inherit;cursor:pointer}
#panel .vstile img{width:48px;height:48px}#panel .vstile b{position:absolute;right:5px;top:38px;font-size:14px;color:#fff;text-shadow:0 0 3px #000,0 1px 2px #000,0 0 5px #000}
#panel .vstile span{font-size:13px;font-weight:700;white-space:nowrap}#panel .vstile .vsr{position:absolute;left:6px;top:4px;font:800 13px var(--ui,system-ui);color:#ffe27a;text-shadow:0 0 3px #000,0 1px 2px #000}
#panel .vstile.vsout{opacity:.55}#panel .vstile.vsaddt{justify-content:center;border-style:dashed;color:#ffe0a0;min-height:84px}#panel .vsaddt i{font:400 30px/1 var(--ui,system-ui)}#panel .vstile:disabled{opacity:.45}
@media (orientation:portrait){body.touchui #panel .vssub b{margin-top:6px}}
#panel .vstile.on{border-color:#f0b54a;background:rgba(240,181,74,.18);box-shadow:0 0 10px rgba(240,181,74,.3)}
#panel .vscard{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(240,181,74,.3);min-width:0}
#panel .vstop{display:flex;align-items:center;gap:12px}#panel .vstop .grow{min-width:0}#panel .vstop .ico{width:52px;height:52px;flex:none}#panel .vstop .ico img{width:44px;height:44px}
#panel .vscard .nm{font-size:16px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}#panel .vseach{font-size:14px;font-weight:600;margin-top:2px}
#panel .vscard .ds{font-size:13.5px;line-height:1.45;color:#e2d3b4;margin:0}
#panel .vsbot{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}#panel .vsqty{display:flex;gap:6px;flex:1 1 190px}
#panel .vsqty .btn{min-width:44px;min-height:44px;font-size:18px;padding:0 10px;margin:0}#panel .vsqty .btn:last-child{font-size:13.5px}
#panel input.vsn{flex:1 1 48px;width:48px;min-width:0;min-height:44px;box-sizing:border-box;text-align:center;font:700 17px var(--ui,system-ui);color:#fff3d6;background:#241509;border:1px solid rgba(240,181,74,.45);border-radius:10px;padding:0 4px;appearance:textfield;-moz-appearance:textfield}
#panel input.vsn::-webkit-inner-spin-button{appearance:none;-webkit-appearance:none;margin:0}
#panel .vsbuy{flex:1 1 150px;min-height:44px;margin:0;font-size:15px;white-space:nowrap}#panel .vspoor .vsbuy{opacity:.55}`;document.head.appendChild(st);}
PANEL_ACTS.vendBuy=k=>{const v=TR.view;if(!v)return;const x=v.items.find(i=>i.k===+k);if(!x)return;const n=vsN(x),total=x.price*n;
  if(P.gold<total){addLog(`You need ${fmt(total)} gold.`,'l-bad');return;}
  if(carryWeight()+itemWeight(x.e.id)*n>maxWeight()){addLog('Too heavy to carry that.','l-bad');return;}
  if(!trAcct())return;if(TR.bq)delete TR.bq[vsKey(x)];trAfterSave(()=>soc('vendBuy',{peer:v.peer,k:x.k,n,slot:trSlot()}));};

/* (v2.3.680, user request) the owner's own shop: what is left, what has sold and what it earned. Opened by clicking your
   own hero or sign, the "My shop" button on the screen, or "Open a shop" in the bag while the shop is open. */
const myShopAt=sc=>{const p=proj(P.x,P.y);return Math.abs(p.x-sc.x)<70&&sc.y>p.y-90&&sc.y<p.y+4;};
/* put one more thing on sale while the shop is open (v2.3.683, user request): pick it from the bag, set the price and how
   many. The server checks the saved hero has it, then it joins the shop; nothing leaves the bag before that. */
const VS_MAX=12;
function vsAdd(v){const live=v.items.filter(l=>l.left>0).length,full=live>=VS_MAX,a=TR.add;
  if(!a)return `<button class="vstile vsaddt" data-act="shopAdd" data-arg="go" ${full||TR.again?'disabled':''} aria-label="${vsT('Sell something else','เพิ่มของขาย')}"><i>＋</i><span>${full?vsT('Full','เต็มแล้ว'):vsT('Add','เพิ่มของ')}</span></button>`;
  if(a.e&&P.inv.indexOf(a.e)<0&&!a.wait)a.e=null;const dis=a.wait?'disabled':'';let h='<div class="vscard vsaddc" data-noi18n>';
  if(!a.e){h+=`<div class="vsline"><b>${vsT('Pick something from your bag','เลือกของจากกระเป๋า')}</b></div>`+(P.inv.length?`<div class="vbag vsbag">${P.inv.map((e,i)=>{const it=ITEMS[e.id];if(!it)return '';const n=e.n!==undefined?e.n:1;
      return `<button class="vtile" data-act="shopAdd" data-arg="${i}" aria-label="${esc(itemName(e))}${n>1?' ×'+n:''}"><img src="${itemIconURL(e.id)}" alt="">${n>1?`<span class="vn">${n}</span>`:''}<span class="vnm">${esc(it.name)}</span></button>`;}).join('')}</div>`:`<p class="muted">${vsT('Your bag is empty.','กระเป๋าว่าง')}</p>`)+
    `<div class="vsbot"><button class="btn small ghost" data-act="shopAdd" data-arg="no">${vsT('Cancel','ยกเลิก')}</button></div></div>`;return h;}
  const max=a.e.n!==undefined?a.e.n:1,step=(f,val,mx,name)=>`<div class="vsqty"><button class="btn small" data-act="shopAddN" data-arg="${f}:-" aria-label="−">−</button><input class="vsn vsad" data-f="${f}" type="number" inputmode="numeric" min="1" max="${mx}" value="${val}" aria-label="${name}"><button class="btn small" data-act="shopAddN" data-arg="${f}:+" aria-label="+">+</button>${f==='n'?`<button class="btn small" data-act="shopAddN" data-arg="n:all">${vsT('All','ทั้งหมด')}</button>`:''}</div>`;
  const pn=vsT(`Price each (shop price ${fmt(vendBase(a.e.id))})`,`ราคาต่อชิ้น (ราคาร้าน ${fmt(vendBase(a.e.id))})`),qn=vsT(`How many (you have ${fmt(max)})`,`จำนวนที่ขาย (มี ${fmt(max)})`);
  return h+`<div class="vstop">${icon(ITEMS[a.e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(a.e.id)}">${esc(itemName(a.e))}</div></div></div><div class="vsform"><label>${pn}</label>${step('p',a.p,1e9,pn)}${a.e.n!==undefined?`<label>${qn}</label>${step('n',a.n,max,qn)}`:''}`+
    `<div class="vsbot"><button class="btn small ghost" data-act="shopAdd" data-arg="back" ${dis}>${vsT('Pick another','เลือกใหม่')}</button><button class="btn small ghost" data-act="shopAdd" data-arg="no" ${dis}>${vsT('Cancel','ยกเลิก')}</button><button class="btn primary vsbuy" data-act="shopAdd" data-arg="ok" ${dis}>${a.wait?vsT('Saving…','กำลังบันทึก…'):vsT('Put on sale','วางขาย')}</button></div></div></div>`;}
PANEL_ACTS.shopAdd=k=>{if(!TR.vend||TR.again||TR.add&&TR.add.wait)return;const a=TR.add,see=()=>requestAnimationFrame(()=>{const c=panel.querySelector('.vsaddc');if(c)c.scrollIntoView({block:'nearest'});});
  if(k==='ok'){if(!a||!a.e||P.inv.indexOf(a.e)<0)return;const p=Math.floor(+a.p)||0,st=a.e.n!==undefined;if(p<1){addLog(vsT('Set a price of at least 1 gold.','ตั้งราคาอย่างน้อย 1 โกลด์'),'l-bad');return;}
    const id=a.wait=performance.now();a.sent=st?{id:a.e.id,n:clamp(Math.floor(+a.n)||1,1,a.e.n)}:a.e;refreshPanel();trAfterSave(()=>{if(TR.add===a&&a.wait===id&&TR.vend)soc('vendAdd',{e:wireEntry(a.sent),price:p});});
    setTimeout(()=>{if(TR.add===a&&a.wait===id){a.wait=0;a.sent=null;addLog(vsT('The shop could not be changed. Try again in a moment.','ยังแก้ร้านไม่ได้ ลองใหม่อีกครั้ง'),'l-bad');if(panelKind==='myshop')refreshPanel();}},9000);return;}
  if(k==='no')TR.add=null;else if(k==='go'||k==='back'){TR.ed=null;TR.ms=null;TR.add={e:null};}else{const e=P.inv[+k];if(!e||!a)return;TR.add={e,p:vendBase(e.id),n:e.n!==undefined?e.n:1,wait:0,sent:null};}
  sfx('click');refreshPanel();if(TR.add)see();};
PANEL_ACTS.shopAddN=x=>{const a=TR.add;if(!a||!a.e||a.wait)return;const [f,w]=String(x).split(':'),up=w==='+'?1:-1,max=a.e.n!==undefined?a.e.n:1;
  if(f==='p')a.p=clamp((Math.floor(+a.p)||0)+up*vendStep(Math.floor(+a.p)||1),1,1e9);else a.n=w==='all'?max:clamp((Math.floor(+a.n)||0)+up,1,max);
  const q=panel.querySelector(`.vsad[data-f="${f}"]`);if(q)q.value=a[f];sfx('click');};
document.addEventListener('input',ev=>{const q=ev.target;if(TR.add&&q.classList&&q.classList.contains('vsad'))TR.add[q.dataset.f]=q.value;});
const VS_PEN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.500 19z"/><path d="M14 6.500l3.500 3.500"/></svg>';
PANELS.myshop=()=>{const v=TR.vend;if(!v)return `<p class="muted">${vsT('Your shop is closed.','ร้านของคุณปิดอยู่')}</p>`;
  const ed=TR.ed,pick=v.items.find(l=>ed?l.k===ed.k:l.k===TR.ms&&!l.left);
  const got=v.items.reduce((a,l)=>a+(l.got||0),0);
  const head=TR.ren?`<h2 data-noi18n>${vsT('Name of the shop','ชื่อร้าน')}</h2><div class="vsren"><input id="vsTitle" type="text" maxlength="30" value="${esc(TR.renTxt!=null?TR.renTxt:v.title)}" aria-label="${vsT('Name of the shop','ชื่อร้าน')}"><button class="btn primary" data-act="shopRename" data-arg="ok">${vsT('Save','บันทึก')}</button><button class="btn small ghost" data-act="shopRename" data-arg="no">${vsT('Cancel','ยกเลิก')}</button></div>`
    :`<h2 data-noi18n><span class="vsname" data-act="shopRename" data-arg="go">${esc(v.title)}</span> <button class="btn small vspen" data-act="shopRename" data-arg="go" aria-label="${vsT('Rename the shop','แก้ชื่อร้าน')}">${VS_PEN}</button></h2>`;
  return head+`<div class="sub vssub" data-noi18n><span>${TR.again?vsT('Connecting again: your shop reopens in a moment.','กำลังต่อใหม่ เดี๋ยวร้านจะเปิดต่อให้เอง'):vsT('Your shop is open. Standing up closes it.','ร้านของคุณเปิดอยู่ ถ้าลุกหรือเดิน ร้านจะปิด')}</span><b class="gold">${vsT(`Earned ${fmt(got)} gold`,`ขายได้แล้ว ${fmt(got)} โกลด์`)}</b></div>`+
    `<div class="vstiles" data-noi18n>${v.items.map(l=>vsTile({k:l.k,price:l.price,e:l.e.n!==undefined?{...l.e,n:l.left}:l.e},l===pick,'vsMine',!l.left)).join('')}${TR.add?'':vsAdd(v)}</div>`+(pick||TR.add?'':`<p class="muted vshint" data-noi18n>${vsT('Tap an item to change its price or amount.','แตะของเพื่อแก้ราคาหรือจำนวน')}</p>`)+
    '<div class="vsgrid">'+(pick?[pick]:[]).map(l=>{const all=l.e.n!==undefined?l.e.n:1,sold=all-l.left;
      return `<div class="vscard${l.left?'':' vsout'}" data-noi18n><div class="vstop">${icon(ITEMS[l.e.id])}<div class="grow"><div class="nm" style="color:${rarityCol(l.e.id)}">${esc(itemName(l.e))}</div><div class="gold vseach">${vsT(`${fmt(l.price)} gold each`,`ชิ้นละ ${fmt(l.price)} โกลด์`)}</div></div></div>`+
        `<div class="vsbar"><i style="width:${Math.round(sold/Math.max(1,all)*100)}%"></i></div><div class="vsline"><span>${l.left?vsT(`Sold ${fmt(sold)} of ${fmt(all)}`,`ขายแล้ว ${fmt(sold)} จาก ${fmt(all)}`):vsT('Sold out','ขายหมดแล้ว')}</span><b class="gold">${l.got?'+'+fmt(l.got):''}</b></div>`+(ed&&ed.k===l.k&&l.left?vsEdit(l,ed):'')+`</div>`;}).join('')+'</div>'+
    (TR.add?vsAdd(v):'')+`<div class="tbtns"><button class="btn ghost" data-act="myShopClose">${vsT('Close the shop','ปิดร้าน')}</button></div>`;};
/* change the price or the amount of something while the shop is open (v2.3.682, user request): the server makes the change
   and shows a buyer who was looking the new price before they can buy */
const vsRoom=l=>l.e.n===undefined?1:l.left+P.inv.reduce((a,e)=>a+(e.id===l.e.id&&e.n!==undefined?e.n:0),0);
function vsEdit(l,ed){const max=vsRoom(l),step=(f,v,mx,name)=>`<div class="vsqty"><button class="btn small" data-act="vendEdN" data-arg="${f}:-" aria-label="−">−</button><input class="vsn vsed" data-f="${f}" type="number" inputmode="numeric" min="1" max="${mx}" value="${v}" aria-label="${name}"><button class="btn small" data-act="vendEdN" data-arg="${f}:+" aria-label="+">+</button>${f==='n'?`<button class="btn small" data-act="vendEdN" data-arg="n:all">${vsT('All','ทั้งหมด')}</button>`:''}</div>`;
  const pn=vsT('Price each','ราคาต่อชิ้น'),qn=vsT(`On sale (you have ${fmt(max)})`,`จำนวนที่ขาย (มี ${fmt(max)})`),dis=ed.wait?'disabled':'';
  return `<div class="vsform"><label>${pn}</label>${step('p',ed.p,1e9,pn)}${l.e.n!==undefined?`<label>${qn}</label>${step('n',ed.n,max,qn)}`:''}`+
    `<div class="vsbot"><button class="btn small ghost" data-act="vendEdOff" ${dis}>${vsT('Take off sale','เอาออกจากร้าน')}</button><button class="btn small ghost" data-act="vendEd" data-arg="">${vsT('Cancel','ยกเลิก')}</button><button class="btn primary vsbuy" data-act="vendEdSave" ${dis}>${ed.wait?vsT('Saving…','กำลังบันทึก…'):vsT('Save','บันทึก')}</button></div></div>`;}
const vsEdItem=()=>TR.vend&&TR.ed?TR.vend.items.find(l=>l.k===TR.ed.k&&l.left>0):null;
// tapping one of your goods opens its card with the price and amount ready to change; tapping again puts it away
PANEL_ACTS.vsMine=k=>{const l=TR.vend&&TR.vend.items.find(x=>x.k===+k);if(!l||TR.again||TR.ed&&TR.ed.wait||TR.add&&TR.add.wait)return;const was=TR.ed?TR.ed.k===l.k:TR.ms===l.k&&!l.left;TR.add=null;
  TR.ms=was||l.left?null:l.k;PANEL_ACTS.vendEd(was?'':k);if(!was)requestAnimationFrame(()=>{const c=panel.querySelector('.vscard');if(c)c.scrollIntoView({block:'nearest'});});};
PANEL_ACTS.vendEd=k=>{const l=k!==''&&TR.vend&&TR.vend.items.find(x=>x.k===+k&&x.left>0);TR.ed=l?{k:l.k,p:l.price,n:l.left,wait:0}:null;sfx('click');refreshPanel();};
PANEL_ACTS.vendEdN=a=>{const l=vsEdItem(),ed=TR.ed;if(!l||ed.wait)return;const [f,w]=String(a).split(':'),up=w==='+'?1:-1;
  if(f==='p')ed.p=clamp((Math.floor(+ed.p)||0)+up*vendStep(Math.floor(+ed.p)||1),1,1e9);else ed.n=w==='all'?vsRoom(l):clamp((Math.floor(+ed.n)||0)+up,1,vsRoom(l));
  const q=panel.querySelector(`.vsed[data-f="${f}"]`);if(q)q.value=ed[f];sfx('click');};
document.addEventListener('input',ev=>{const q=ev.target;if(TR.ed&&q.classList&&q.classList.contains('vsed'))TR.ed[q.dataset.f]=q.value;});
function vsSend(n){const l=vsEdItem(),ed=TR.ed;if(!l||ed.wait||TR.again)return;const p=Math.floor(+ed.p)||0;if(n&&p<1){addLog(vsT('Set a price of at least 1 gold.','ตั้งราคาอย่างน้อย 1 โกลด์'),'l-bad');return;}
  const id=ed.wait=performance.now();refreshPanel();trAfterSave(()=>{if(TR.ed===ed&&ed.wait===id&&TR.vend)soc('vendEdit',{k:ed.k,price:Math.max(1,p),n});});
  setTimeout(()=>{if(TR.ed===ed&&ed.wait===id){ed.wait=0;addLog(vsT('The shop could not be changed. Try again in a moment.','ยังแก้ร้านไม่ได้ ลองใหม่อีกครั้ง'),'l-bad');if(panelKind==='myshop')refreshPanel();}},9000);}
PANEL_ACTS.vendEdSave=()=>{const l=vsEdItem();if(l)vsSend(l.e.n===undefined?1:clamp(Math.floor(+TR.ed.n)||1,1,vsRoom(l)));};
PANEL_ACTS.shopRename=a=>{if(!TR.vend)return;if(a==='go'){TR.ren=1;TR.renTxt=null;refreshPanel();const q=document.getElementById('vsTitle');if(q){q.focus();q.select();}return;}
  if(a==='ok'){const q=document.getElementById('vsTitle'),n=clean(q?q.value:'',30).trim();if(!n)return;if(n!==TR.vend.title){TR.vend.title=n;soc('vendTitle',{title:n});NET.lastSent='';addLog(vsT(`Your shop is now called ${n}.`,`เปลี่ยนชื่อร้านเป็น ${n} แล้ว`),'l-good');}}
  TR.ren=0;TR.renTxt=null;sfx('click');refreshPanel();};
document.addEventListener('input',ev=>{if(ev.target.id==='vsTitle')TR.renTxt=ev.target.value;});
document.addEventListener('keydown',ev=>{if(ev.target.id==='vsTitle'&&ev.key==='Enter'){ev.preventDefault();PANEL_ACTS.shopRename('ok');}});
// a redraw while typing (something sold, the list came again) keeps the cursor in its box, so a phone's keyboard stays up
addEventListener('load',()=>{const _rpVS=refreshPanel;refreshPanel=function(){const a=document.activeElement,q=a&&a.closest&&a.closest('#panel')&&(a.id==='vsTitle'||a.classList.contains('vsn'))?a:null;
  const sel=q&&(q.id?'#'+q.id:`.${q.classList.contains('vsad')?'vsad':'vsed'}[data-f="${q.dataset.f}"]`),at=q&&q.type==='text'?[q.selectionStart,q.selectionEnd]:null,res=_rpVS.apply(this,arguments);
  if(q&&!q.isConnected){const n=panel.querySelector(sel);if(n){n.focus({preventScroll:true});if(at)try{n.setSelectionRange(...at);}catch(e){}}}return res;};});
PANEL_ACTS.vendEdOff=()=>vsSend(0);
PANEL_ACTS.myShopClose=()=>{if(!TR.vend)return;P.sitting=false;closeShop();if(panelKind==='myshop')closePanel();};
function myShopPill(){let el=document.getElementById('myShopPill');const on=!!(P&&running&&TR.vend);if(!on){if(el)el.hidden=true;return;}
  if(!el){el=document.createElement('button');el.id='myShopPill';el.type='button';el.setAttribute('data-noi18n','');el.addEventListener('click',ev=>{ev.stopPropagation();sfx('click');openPanel('myshop');});document.body.appendChild(el);}
  const t='🏪 '+vsT('My shop','ร้านของฉัน');if(el.textContent!==t)el.textContent=t;el.hidden=false;
  let top='';if(innerHeight>innerWidth&&document.body.classList.contains('touchui')){let b=0;for(const id of ['hud','minibox','goalChip','launchPill','giftPill','backPill']){const e=document.getElementById(id);if(e&&e.getClientRects().length)b=Math.max(b,e.getBoundingClientRect().bottom);}top=Math.round(b+8)+'px';}
  if(el.style.top!==top){el.style.top=top;el.style.bottom=top?'auto':'';}}
setInterval(()=>{try{myShopPill();}catch(e){}},500);
{const st=document.createElement('style');st.textContent=`
#myShopPill{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(10px,env(safe-area-inset-bottom)) + 72px);z-index:8;min-height:40px;padding:6px 18px;border-radius:999px;border:1.5px solid #d9a441;background:linear-gradient(180deg,#5a3a1c,#38220f);color:#ffe7b0;font:700 14px var(--ui,sans-serif);white-space:nowrap;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45)}
@media (orientation:landscape){body.touchui #myShopPill{bottom:max(14px,env(safe-area-inset-bottom))}}
#myShopPill[hidden],body.npcopen #myShopPill{display:none}
#panel .vsbar{height:8px;border-radius:5px;background:rgba(0,0,0,.4);overflow:hidden}#panel .vsbar i{display:block;height:100%;background:linear-gradient(90deg,#c8962a,#ffcf5a)}
#panel .vsname{cursor:pointer}#panel .vspen{margin:0 0 0 6px;vertical-align:middle}#panel .vsren{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}#panel .vsren input{flex:1 1 180px;min-width:0;min-height:44px;box-sizing:border-box;font:600 16px var(--ui,system-ui);padding:0 12px;color:#fff3d6;background:#241509;border:1px solid rgba(240,181,74,.45);border-radius:10px}#panel .vsren .btn{min-height:44px;margin:0}
#panel .vsaddc{margin-top:10px}#panel .vsbag{max-height:min(44vh,330px);overflow-y:auto;overscroll-behavior:contain}
#panel .vsform{display:flex;flex-direction:column;gap:6px;padding-top:8px;border-top:1px solid rgba(240,181,74,.25)}#panel .vsform label{font-size:13px;color:#d9c7a0}#panel .vsform .vsqty{flex:none}#panel .vsform .vsbot .btn{min-height:44px;margin:0}#panel .vspen{display:inline-grid;place-items:center;width:44px;height:44px;min-width:44px;min-height:44px;padding:0}#panel .vspen svg{pointer-events:none}
#panel .vsline{display:flex;justify-content:space-between;font-size:14px;color:#e2d3b4}#panel .vsout{opacity:.6}`;document.head.appendChild(st);}

/* ---- the sign over a seller's head ---- */
function shopSign(x,y,title){ctx.font='800 11px "Alegreya Sans",sans-serif';const w=Math.min(150,ctx.measureText(title).width)+18,bx=x-w/2,by=y-86;
  ctx.fillStyle='#6b4423';ctx.fillRect(x-1,by+18,2,10);
  ctx.fillStyle='#f4e4c0';ctx.strokeStyle='#6b4423';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(bx,by,w,20,5);ctx.fill();ctx.stroke();
  ctx.fillStyle='#e0a030';ctx.beginPath();ctx.arc(bx+9,by+10,3.5,0,7);ctx.fill();
  ctx.fillStyle='#3a2410';ctx.textAlign='left';let t=title;while(ctx.measureText(t).width>w-17&&t.length>1)t=t.slice(0,-2)+'…';ctx.fillText(t,bx+15,by+14);}
function shopAt(sc){for(const [peer,o] of NET.others){if(!o.vd||o.z!==zoneId)continue;const p=proj(o.rx,o.ry);if(Math.abs(p.x-sc.x)<70&&sc.y>p.y-90&&sc.y<p.y+4)return peer;}return null;}
if(typeof TH!=='undefined'){Object.assign(TH,{'Add items':'ใส่ของ','Lock':'ล็อก','Trade':'แลกเปลี่ยน','Adding…':'กำลังใส่ของ…','✓ Ready':'✓ พร้อม','🔒 Locked':'🔒 ล็อกแล้ว',
  'You':'คุณ','Your bag':'กระเป๋าของคุณ','· tap to add':'· แตะเพื่อใส่','· the offer is full (10)':'· ใส่ครบแล้ว (10)','🔒 Lock my offer':'🔒 ล็อกข้อเสนอ','✓ Trade':'✓ แลกเปลี่ยน',
  'Set':'ตั้ง','All':'ทั้งหมด','Nothing yet':'ยังไม่มี','Gold':'โกลด์','Take back':'เอาคืน','No trade open.':'ไม่มีการแลกเปลี่ยน'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Trade with (.+)$/,'แลกเปลี่ยนกับ $1'],[/^Waiting for (.+) to press Trade…$/,'รอ $1 กดแลกเปลี่ยน…'],[/^Waiting for (.+) to lock…$/,'รอ $1 ล็อกข้อเสนอ…']);}
