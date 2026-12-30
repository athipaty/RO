"use strict";
/* ================= the Market Board (v1.20.0) =================
   Sell to players who are not online: list an item with a price (up to 8 at a time), and anyone can buy it later.
   The game server holds listed items (routes/embervale/market.js): a purchase is one atomic step, so two buyers can
   never get the same item, and the price goes to the seller's purse, collected here next time. Listing needs an
   account; guests can browse and buy. Opened from Ilsa's General Store (Market Board button) or with /market.
   An item being listed stays in your save (pendingEscrow) until the server confirms it, so nothing is lost. */
const MK={tab:'browse',q:'',board:null,pend:{},ref:0,sel:null,price:0,buyAsk:null,busy:false};
const mkSock=()=>typeof NET!=='undefined'&&NET.sock&&NET.sock.connected?NET.sock:null;
function mkSend(ev,m){const s=mkSock();if(!s){addLog('The market needs a connection to the game server.','l-bad');return false;}s.emit(ev,{...(m||{}),slot:typeof CS!=='undefined'?CS.slot|0:0});return true;}
// (v2.3.175, anti-cheat step 2) the server lists and pays from the hero it has saved, so the game saves first
// (an item on its way to the board is still in that save, see pendingEscrow) and only then asks
function mkAfterSave(fn){let p=null;try{p=save(true);}catch(e){}let done=false;const go=()=>{if(!done){done=true;fn();}};
  if(p&&p.then){p.then(go,go);setTimeout(go,10000);}else go();} // (v2.3.638) up to 10 s: a slow server can take more than 4 to store the save
function mkAttach(s){if(!s||s.__mk||typeof s.on!=='function')return;s.__mk=1;
  s.on('mkBoard',b=>{if(!b||!Array.isArray(b.items))return;
    const fix=l=>{const e=validEntry(l&&l.e,true);return e?{k:String(l.k),e,price:clamp(Math.floor(fin(l.price)),1,1e9),seller:clean(l.seller,16),mine:!!l.mine}:null;};
    MK.board={items:b.items.slice(0,120).map(fix).filter(Boolean),mine:(Array.isArray(b.mine)?b.mine:[]).slice(0,20).map(fix).filter(Boolean),
      purse:b.purse?{gold:clamp(Math.floor(fin(b.purse.gold)),0,1e12),log:(Array.isArray(b.purse.log)?b.purse.log:[]).slice(0,20).map(x=>({e:validEntry(x&&x.e,true),price:clamp(Math.floor(fin(x&&x.price)),0,1e9),buyer:clean(x&&x.buyer,16)})).filter(x=>x.e)}:null,
      account:!!b.account,max:clamp(Math.floor(fin(b.max)),1,50)||8};
    MK.at=Date.now();MK.busy=false;if(panelKind==='market')refreshPanel();});
  s.on('mkPosted',m=>{const e=MK.pend[m&&m.ref];if(!e)return;delete MK.pend[m.ref];addLog(`Listed ${entryLabel(e)} on the Market Board.`,'l-good');sfx('coin');save(true);if(panelKind==='market')mkSend('mkBrowse');});
  s.on('mkError',m=>{const r=m&&m.ref,e=r&&MK.pend[r];if(e){delete MK.pend[r];bagAdd(e);afterItemsChanged();}MK.busy=false;
    addLog(clean(m&&m.error,140)||'The market could not do that.','l-bad');if(panelKind==='market')refreshPanel();});
  s.on('mkBought',m=>{const e=validEntry(m&&m.e);if(!e)return;const price=clamp(Math.floor(fin(m.price)),0,1e9);P.gold=Math.max(0,P.gold-price);bagAdd(e);
    addLog(`Bought ${entryLabel(e)} from ${clean(m.seller,16)||'the market'} for ${fmt(price)} gold.`,'l-loot');sfx('coin');gotCard(e,e.n||1,'buy',price);afterItemsChanged();});
  s.on('mkReturned',m=>{const e=validEntry(m&&m.e);if(!e)return;bagAdd(e);addLog(`${entryLabel(e)} is back in your bag.`,'l-good');afterItemsChanged();});
  s.on('mkClaimed',m=>{const g=clamp(Math.floor(fin(m&&m.gold)),0,1e12);if(!g)return;P.gold+=g;addLog(`Collected ${fmt(g)} gold from your market sales.`,'l-loot');sfx('coin');afterItemsChanged();});
  s.on('mkSold',m=>{const e=validEntry(m&&m.e,true);if(!e)return;addLog(`★ ${clean(m.buyer,16)} bought your ${entryLabel(e)} for ${fmt(clamp(Math.floor(fin(m.price)),0,1e9))} gold. Collect it at the Market Board.`,'l-rare');sfx('coin');});}
setInterval(()=>{const s=typeof NET!=='undefined'&&NET.sock;if(s&&!s.__mk)mkAttach(s);},1000);
// items on their way to the board stay in your save until the server confirms them
if(typeof pendingEscrow==='function'){const _peM=pendingEscrow;pendingEscrow=function(){const r=_peM.apply(this,arguments);r.items.push(...Object.values(MK.pend));return r;};}

function mkOpen(){openPanel('market');MK.busy=true;mkSend('mkBrowse');}
const mkPic=id=>typeof itemIconURL==='function'?`<img src="${itemIconURL(id)}" alt="">`:icon(ITEMS[id]);
// (v2.3.33) selling helpers: how many of a stack, the store price for them, and the cheapest one other players list
const mkCount=e=>e.n!==undefined?Math.min(e.n,MK.n||e.n):1;
// (v2.3.784, user request) the price typed is for one; MK.price holds it, and the board gets the price for them all
const mkBase=e=>Math.max(1,Math.round(ITEMS[e.id].price||sellValue(e.id)*2||10));
const mkCap=e=>Math.max(1,Math.floor(1e9/mkCount(e))),mkTot=(e,p)=>fmt(clamp(Math.floor(fin(p)),0,mkCap(e))*mkCount(e));
function mkLowest(id){const b=MK.board;if(!b)return null;let each=0,count=0;
  for(const l of b.items){if(l.mine||l.e.id!==id||(l.e.r||0)>0||(Array.isArray(l.e.s)&&l.e.s.some(Boolean)))continue;
    const u=Math.max(1,Math.round(l.price/(l.e.n||1)));if(!count||u<each)each=u;count++;}
  return count?{each,count}:null;}
const mkRow=(l,btn)=>`<div class="trrow mkrow">${mkPic(l.e.id)}<span class="trtx"><b style="color:${rarityCol(l.e.id)}">${esc(itemName(l.e))}${l.e.n!==undefined&&l.e.n>1?` <span class="trn">×${l.e.n}</span>`:''}</b><small>${itemDesc(l.e)}</small><small class="mkby">${esc(l.seller)}</small></span><span class="mkprice">${fmt(l.price)}<i class="coin"></i></span>${btn||''}</div>`;
// (v2.3.465, user request: make it fit) listings are tiles (picture, count, +refine, name, price); a tap opens a card
// with everything about it (stats, seller) and Buy (tap twice to confirm) or Take back
const mkTile=l=>`<button class="stile bag mkt${l.mine?' mine':''}${MK.peek===l.k?' on':''}" data-act="mkpeek" data-arg="${l.k}" title="${esc(itemName(l.e))}">${mkPic(l.e.id)}${Array.isArray(l.e.s)?slotPips(l.e.s):''}${l.e.n!==undefined&&l.e.n>1?`<b class="cnt">${fmt(l.e.n)}</b>`:''}${l.e.r?`<b class="rf">+${l.e.r}</b>`:''}`+
  `<span class="tn" style="color:${paperCol(l.e.id)}">${esc(tileName(l.e))}</span><span class="sp"><i class="coin"></i>${fmt(l.price)}</span>${l.mine?'<span class="mkme">yours</span>':''}</button>`;
function mkCard(l){if(!l)return '';const ask=MK.buyAsk===l.k,can=P.gold>=l.price;
  const act=l.own?`<button class="btn" data-act="mkcancel" data-arg="${l.k}">Take back</button>`:l.mine?`<div class="muted">yours</div>`:
    `<button class="btn awbtn mkbuyb${ask?' mkgo':''}" data-act="mkbuy" data-arg="${l.k}" ${can?'':'disabled'}>${ask?'Confirm':'Buy'}</button>`;
  return `<div class="invback" data-act="mkpeek" data-arg=""></div><div class="invcard mkcard" role="dialog" aria-label="${esc(itemName(l.e))}"><button class="invx" data-act="mkpeek" data-arg="" aria-label="Close">✕</button>`+
    `<div class="qhead">${mkPic(l.e.id)}<div><div class="nm" style="color:${paperCol(l.e.id)}">${esc(itemName(l.e))}${l.e.n!==undefined&&l.e.n>1?` <span class="muted">×${l.e.n}</span>`:''}</div><div class="qk">${typeof LANG!=='undefined'&&LANG==='th'?'ผู้ขาย':'Seller'}: ${esc(l.seller)}</div></div></div>`+
    `<div class="qdesc">${itemDesc(l.e)}</div><div class="mkcp"><i class="coin"></i>${fmt(l.price)}${(l.e.n||1)>1?` <small class="muted" data-noi18n>${typeof LANG!=='undefined'&&LANG==='th'?`ชิ้นละ ${fmt(Math.round(l.price/l.e.n))}`:`${fmt(Math.round(l.price/l.e.n))} each`}</small>`:''}${!l.own&&!l.mine&&!can?` <span class="muted">· ${typeof LANG!=='undefined'&&LANG==='th'?'โกลด์ไม่พอ':'not enough gold'}</span>`:''}</div><div class="invacts">${act}</div></div>`;}
PANEL_ACTS.mkpeek=k=>{MK.peek=k||null;MK.buyAsk=null;sfx('click');refreshPanel();};
PANELS.market=()=>{const b=MK.board;const th=typeof LANG!=='undefined'&&LANG==='th';
  // (v2.3.465, user request: make it fit) a short line and your gold as a chip
  let h=`<h2>Market Board</h2><div class="mktop"><span class="sub">${th?'ซื้อขายกับผู้เล่นอื่น แม้เขาไม่ได้ออนไลน์':'Buy and sell with players, even when they are offline.'}</span><span class="mkgold"><i class="coin"></i>${fmt(P.gold)}</span></div>`;
  const nMine=b?b.mine.length:0,purse=b&&b.purse?b.purse.gold:0;
  h+=`<div class="tabs">${[['browse','Browse'],['sell','Sell'],['mine',`My listings${nMine?' ('+nMine+')':''}${purse?' ●':''}`]].map(([k,l])=>`<button class="btn small ${MK.tab===k?'on':''}" data-act="mktab" data-arg="${k}">${esc(l)}</button>`).join('')}</div>`;
  if(!mkSock())return h+`<p class="muted">The market needs a connection to the game server. Try again in a moment.</p>`;
  if(!b)return h+`<p class="muted">Loading the board…</p>`;
  if(MK.tab==='browse'){
    h+=`<div class="mksearch"><input id="mkQ" type="search" placeholder="Search items" value="${esc(MK.q)}" aria-label="Search items"></div>`;
    const q=MK.q.trim().toLowerCase(),list=b.items.filter(l=>!q||itemName(l.e).toLowerCase().includes(q));
    h+=mkcBrowse(list); // by kind (js/marketcats.js)
    h+=mkCard(list.find(l=>l.k===MK.peek));}
  else if(MK.tab==='sell'){
    if(!b.account)return h+`<p class="muted">Selling on the market needs an account, so your items are kept safe while they wait for a buyer. Log in from the title screen.</p>`;
    if(nMine>=b.max)return h+`<p class="muted">You have ${nMine} items listed, the most at a time. Take one back or wait for a sale.</p>`;
    const sel=MK.sel!=null?P.inv[MK.sel]:null;
    if(sel){const n=mkCount(sel),base=mkBase(sel),low=mkLowest(sel.id),price=MK.price||base;
      h+=`<div class="mksell">${mkPic(sel.id)}<span class="trtx"><b style="color:${rarityCol(sel.id)}">${esc(itemName(sel))}${n>1?` ×${n}`:''}</b><small>${itemDesc(sel)}</small></span></div>`+
        // (v2.3.33, user request: make selling easier) what others ask for it, and one-tap prices instead of typing
        `<div class="mkmkt">${low?`Others sell it for <b class="gold">${fmt(low.each)}</b>${n>1||low.n>1?' each':''} · ${low.count} listed`:'No one else is selling this right now.'}</div>`+
        `<div class="trgoldset"><label data-noi18n>${n>1?(th?'ราคาต่อชิ้น':'Price each'):th?'ราคา':'Price'} <input id="mkPrice" type="number" inputmode="numeric" min="1" max="${mkCap(sel)}" value="${price}"></label></div>`+
        (n>1?`<div class="mktot" data-noi18n><span>${th?`รวม ${fmt(n)} ชิ้น`:`Total for ${fmt(n)}`}</span><b><i class="coin"></i><span id="mkTot">${mkTot(sel,price)}</span></b></div>`:'')+
        `<div class="trchips mkpq"><button class="btn small trq" data-act="mkpq" data-arg="m10">−10%</button><button class="btn small trq" data-act="mkpq" data-arg="store">Store ${fmt(base)}</button>`+
        (low?`<button class="btn small trq" data-act="mkpq" data-arg="low">Match ${fmt(low.each)}</button>`:'')+`<button class="btn small trq" data-act="mkpq" data-arg="p10">+10%</button></div>`+
        `<div class="tbtns"><button class="btn trmain" data-act="mkpost">List for sale</button><button class="btn" data-act="mkunsel">Back</button></div>`;}
    else{const cat=MK.cat||'all',inCat=e=>mkcIs(e,cat);
      h+=`<h3 class="trbagh">Your bag <span class="muted">· tap an item to sell (${nMine}/${b.max} listed)</span></h3>`+
        mkcBoard(mkcTabs(P.inv,cat,'mkcat'),`<div class="trbag">`+
      (P.inv.map((e,i)=>inCat(e)?`<button class="stile bag" data-act="mksel" data-arg="${i}" title="${esc(itemName(e))}">${mkPic(e.id)}${Array.isArray(e.s)?slotPips(e.s):''}${e.n!==undefined&&e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}${e.r?`<b class="rf">+${e.r}</b>`:''}<span class="tn" style="color:${paperCol(e.id)}">${esc(tileName(e))}</span>${mkLowest(e.id)?'<span class="mkdot" title="Others are selling this"></span>':''}</button>`:'').join('')||'<p class="muted">Nothing here in your bag.</p>')+`</div>`);}}
  else{
    if(!b.account)return h+`<p class="muted">Log in to sell on the market.</p>`;
    const p=b.purse||{gold:0,log:[]};
    h+=`<div class="mkpurse"><span>${th?'ยอดขายรอรับ':'Sales waiting'} <b class="gold"><i class="coin"></i> ${fmt(p.gold)}</b></span><button class="btn small trmain go" data-act="mkclaim" ${p.gold?'':'disabled'}>Collect</button></div>`;
    h+=`<h3>For sale (${nMine}/${b.max})</h3>`+(b.mine.length?`<div class="glist mkgrid">`+b.mine.map(l=>mkTile({...l,mine:true})).join('')+`</div>`:'<p class="muted">Nothing listed. Open Sell to put something up.</p>');
    h+=mkCard(b.mine.map(l=>({...l,mine:true,own:true})).find(l=>l.k===MK.peek));
    if(p.log.length)h+=`<h3>Recent sales</h3>`+p.log.map(x=>`<div class="ds">${esc(x.buyer||'Someone')} bought ${esc(entryLabel(x.e))} for ${fmt(x.price)} gold</div>`).join('');}
  return h;};
PANEL_ACTS.mktab=k=>{MK.tab=k;MK.peek=null;MK.buyAsk=null;MK.sel=null;MK.price=0;refreshPanel();if(mkSock()&&Date.now()-(MK.at||0)>4000)mkSend('mkBrowse');};
PANEL_ACTS.mkbuy=k=>{const l=MK.board&&MK.board.items.find(x=>x.k===k);if(!l||l.mine)return;
  if(MK.buyAsk!==k){MK.buyAsk=k;MK.peek=k;refreshPanel();return;} // a second tap confirms
  MK.buyAsk=null;if(!(typeof ACC!=='undefined'&&ACC.token)){addLog('Buying on the market needs an account. Log in from the title screen.','l-bad');refreshPanel();return;}
  if(P.gold<l.price){addLog('Not enough gold.','l-bad');return;}
  if(carryWeight()+entryWeight(l.e)>maxWeight()){addLog(`You cannot carry ${itemName(l.e)}: too heavy.`,'l-bad');return;}
  MK.busy=true;MK.peek=null;refreshPanel();mkAfterSave(()=>{mkSend('mkBuy',{k,price:l.price});});};
PANEL_ACTS.mksel=i=>{const e=P.inv[+i];if(!e)return;MK.price=0;MK.n=0;
  if(e.n!==undefined&&e.n>1&&typeof qtyAsk==='function')qtyAsk({id:e.id,max:e.n,def:e.n,verb:'Sell'},v=>{MK.sel=+i;MK.n=v;refreshPanel();});
  else{MK.sel=+i;refreshPanel();}};
PANEL_ACTS.mkunsel=()=>{MK.sel=null;refreshPanel();};
PANEL_ACTS.mkcat=k=>{MK.cat=k;sfx('click');refreshPanel();};
// one-tap prices: store price, match the cheapest other seller, or 10% down / up from what is in the box
PANEL_ACTS.mkpq=k=>{const e=P.inv[MK.sel];if(!e)return;const base=mkBase(e),low=mkLowest(e.id),cur=MK.price||base;
  MK.price=Math.max(1,Math.min(mkCap(e),k==='store'?base:k==='low'&&low?low.each:k==='m10'?Math.round(cur*.9):k==='p10'?Math.round(cur*1.1):cur));sfx('click');refreshPanel();};
PANEL_ACTS.mkpost=()=>{const i=MK.sel,e0=P.inv[i];if(e0==null)return;const price=clamp(Math.floor(+(document.getElementById('mkPrice')||{}).value||0),1,mkCap(e0))*mkCount(e0);
  if(!mkSock())return mkSend('mkPost');const e=bagTake(i,e0.n!==undefined?(MK.n||e0.n):0);if(!e)return;
  const ref='m'+(++MK.ref)+Date.now().toString(36);MK.pend[ref]=e;MK.sel=null;MK.price=0; // (v2.3.33) stay on Sell, ready for the next item
  S=computeStats();rebuildHotbar();refreshPanel();mkAfterSave(()=>mkSend('mkPost',{e:wireEntry(e),price,ref}));};
PANEL_ACTS.mkcancel=k=>{MK.peek=null;mkSend('mkCancel',{k});};
PANEL_ACTS.mkclaim=()=>mkSend('mkClaim');
// search as you type (keeps the cursor in the box)
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='mkQ'){MK.q=ev.target.value;const pos=ev.target.selectionStart;refreshPanel();const q=document.getElementById('mkQ');if(q){q.focus();try{q.setSelectionRange(pos,pos);}catch(e){}}}});
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='mkPrice'){MK.price=Math.floor(+ev.target.value||0);const t=document.getElementById('mkTot'),e=P.inv[MK.sel];if(t&&e)t.textContent=mkTot(e,MK.price);}});

// ways in: a button in Ilsa's General Store, and /market
{const _rpM=refreshPanel;refreshPanel=function(){const r=_rpM.apply(this,arguments);try{if(panelKind==='shop'&&!panel.querySelector('.mkopen')){const h2=panel.querySelector('h2');
  // (v2.3.10, user request) a short "Market Board" button beside the title, so the window has more room
  if(h2){const row=document.createElement('div');row.className='mkhead';h2.replaceWith(row);row.appendChild(h2);
    row.insertAdjacentHTML('beforeend',`<button class="btn small mkopen" data-act="mkopen" title="Market Board: buy and sell with players"><i class="coin"></i> Market Board</button>`);}}}catch(e){}return r;};}
PANEL_ACTS.mkopen=()=>mkOpen();
if(typeof chatCommand==='function'){const _ccM=chatCommand;chatCommand=function(k,arg){if(k==='market'||k==='mk'){mkOpen();return true;}return _ccM.apply(this,arguments);};
  if(typeof CMD_HELP!=='undefined')CMD_HELP.push(['/market','open the Market Board']);}

(()=>{const st=document.createElement('style');st.textContent=`
.mkopen{font-weight:700;white-space:nowrap;flex:none}
#panel .mkhead{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;padding-right:44px;margin-bottom:4px}#panel .mkhead h2{flex:0 1 auto;width:auto!important;min-width:0;margin:0 auto 0 0!important;padding-right:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#panel.pftwo .mkhead{padding-right:0}#panel .mkhead .mkopen{padding:5px 10px}
.mksearch input{width:100%;box-sizing:border-box;padding:8px 10px;margin:4px 0 8px;background:#0b0e13;border:1px solid var(--edge-dim);border-radius:7px;color:var(--ink);font:inherit}
.mklist{display:flex;flex-direction:column;gap:2px}.mkrow{padding:6px 0}.mkby{color:#9fb8d8!important}
.mkprice{flex:none;display:flex;align-items:center;gap:4px;color:#ffd76a;font-weight:800;font-size:13.5px;margin-right:4px}
.mkprice .coin,.trgold .coin,.mkopen .coin{display:inline-block;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff0a0,#e8b030 60%,#a07010)}
.mkgo{background:#3f8a4c;border-color:#62bf86;color:#fff}.mktag{flex:none;font-size:11px;color:#8a93a3;padding:0 6px}
.mksell{display:flex;align-items:center;gap:10px;margin:8px 0;padding:10px;border:1px solid var(--edge-dim);border-radius:10px;background:#10141b}.mksell img{width:44px;height:44px}
.mkhint{font-size:12px}.mkpurse{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0;padding:10px;border:1px solid #e8c25a;border-radius:10px;background:#2a2412}
.mkpurse .trmain{flex:none}
.mkmkt{font-size:12.5px;margin:2px 0 4px;color:#c9d3e2}.mkpq{flex-wrap:wrap}.mkpq .trq{flex:1 1 auto;min-height:36px}.mkcats{margin:2px 0 8px;flex-wrap:wrap}.mkcats .trq{flex:0 0 auto;min-width:64px;min-height:32px}.mksell .trtx b{font-size:15px}.mkcats .trq.on{border-color:#f0b54a;background:rgba(240,181,74,.18);color:#ffe7a0}
.trtile .mkdot{position:absolute;left:4px;top:4px;width:7px;height:7px;border-radius:50%;background:#62bf86;box-shadow:0 0 0 2px #10141b}
#panel .mktop{display:flex;align-items:center;gap:8px;margin:-2px 0 6px}#panel .mktop .sub{flex:1;margin:0;font-size:12.5px;line-height:1.45}
#panel .mkgold{flex:none;display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:12px;border:1px solid rgba(232,194,90,.55);background:rgba(232,194,90,.12);color:#ffd76a;font-weight:800;font-size:13px}
#panel .mkgold .coin,#panel .stile .coin,#panel .mkcp .coin,#panel .mkpurse .coin{display:inline-block;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff0a0,#e8b030 60%,#a07010);flex:none}
#panel .mkgrid{grid-template-columns:repeat(auto-fill,minmax(84px,1fr))!important}
#panel .stile.mkt .sp{font-size:11.5px}
#panel .stile.mkt.mine{box-shadow:inset 0 1px 0 #fffaf0,0 0 0 2px #62bf86,0 2px 0 #2a1708}
#panel .stile .mkme{font-size:9.5px;font-weight:800;color:#2f6a2a;line-height:1.45}
#panel .stile .mkdot{position:absolute;left:4px;bottom:4px;width:8px;height:8px;border-radius:50%;background:#2f9a4a;box-shadow:0 0 0 1.5px #f6e2b4}
#panel .mkcard .mkcp{display:flex;align-items:center;gap:6px;font-size:20px;font-weight:900;color:#7a4a08}
#panel .mkcard .mkcp .coin{width:16px;height:16px}
#panel .mktot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px;padding:9px 12px;border-radius:10px;border:1px solid rgba(232,194,90,.45);background:rgba(232,194,90,.1);font-size:14px}#panel .mktot b{display:inline-flex;align-items:center;gap:5px;color:#ffd76a;font-size:17px}#panel .mktot .coin{display:inline-block;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff0a0,#e8b030 60%,#a07010)}
#panel .mkcard .mkcp small{font-size:13px;font-weight:700}#panel .mkcard .invacts .btn{flex:1;min-height:40px}
#panel .mkpurse b{display:inline-flex;align-items:center;gap:4px}
`;document.head.appendChild(st);})();

if(typeof TH!=='undefined'){Object.assign(TH,{'Market Board':'กระดานตลาด','Browse':'เลือกซื้อ','Sell':'ขาย','Buy':'ซื้อ','Confirm':'ยืนยัน','yours':'ของคุณ','Search items':'ค้นหาไอเทม',
  'Nothing matches.':'ไม่พบไอเทม','No one else is selling this right now.':'ตอนนี้ยังไม่มีใครขายของชิ้นนี้','Nothing here in your bag.':'ไม่มีของประเภทนี้ในกระเป๋า','Others are selling this':'มีคนอื่นกำลังขายของชิ้นนี้','Equip':'สวมใส่','Use':'ใช้','Etc':'อื่นๆ','All':'ทั้งหมด','Nothing is for sale yet. Be the first: open Sell.':'ยังไม่มีของขาย ลงขายเป็นคนแรกได้ที่แท็บขาย','List for sale':'ลงขาย','Back':'กลับ','Price':'ราคา',
  'Take back':'เอาคืน','Seller':'ผู้ขาย','Buy and sell with players, even when they are offline.':'ซื้อขายกับผู้เล่นอื่น แม้เขาไม่ได้ออนไลน์','Collect':'รับเงิน','Recent sales':'ขายล่าสุด','Market Board: buy and sell with players':'กระดานตลาด: ซื้อขายกับผู้เล่น',
  'Loading the board…':'กำลังโหลดกระดาน…','Your bag':'กระเป๋าของคุณ','Not enough gold.':'โกลด์ไม่พอ','Log in to sell on the market.':'เข้าสู่ระบบเพื่อขายในตลาด',
  'Nothing listed. Open Sell to put something up.':'ยังไม่ได้ลงขาย ไปที่แท็บขายเพื่อลงขาย',
  'Selling on the market needs an account, so your items are kept safe while they wait for a buyer. Log in from the title screen.':'การขายในตลาดต้องมีบัญชี เพื่อเก็บไอเทมของคุณไว้อย่างปลอดภัยระหว่างรอผู้ซื้อ เข้าสู่ระบบจากหน้าแรก',
  'The market needs a connection to the game server. Try again in a moment.':'ตลาดต้องเชื่อมต่อกับเซิร์ฟเวอร์เกม ลองใหม่อีกสักครู่'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Sell to players who are not online, and buy what they left\. You have (.+) gold\.$/,'ขายให้ผู้เล่นที่ไม่ได้ออนไลน์ และซื้อของที่คนอื่นลงขายไว้ คุณมี $1 โกลด์'],
    [/^My listings(.*)$/,'ของที่ลงขาย$1'],[/^Sales waiting: (.+) gold$/,'ยอดขายรอรับ: $1 โกลด์'],[/^For sale \((\d+)\/(\d+)\)$/,'กำลังขาย ($1/$2)'],
    [/^· tap an item to sell \((\d+)\/(\d+) listed\)$/,'· แตะไอเทมเพื่อขาย (ลงขาย $1/$2)'],[/^store price (.+)$/,'ราคาร้าน $1'],[/^Store (.+)$/,'ราคาร้าน $1'],[/^Match (.+)$/,'เท่าราคาถูกสุด $1'],[/^(.+) each$/,'ชิ้นละ $1'],[/^Others sell it for (.+)$/,'คนอื่นขาย $1'],
    [/^(.+) bought (.+) for (.+) gold$/,'$1 ซื้อ $2 ราคา $3 โกลด์'],[/^Bought (.+) from (.+) for (.+) gold\.$/,'ซื้อ $1 จาก $2 ราคา $3 โกลด์'],
    [/^Listed (.+) on the Market Board\.$/,'ลงขาย $1 ในกระดานตลาดแล้ว'],[/^Collected (.+) gold from your market sales\.$/,'รับเงิน $1 โกลด์จากการขายในตลาด'],
    [/^(.+) is back in your bag\.$/,'$1 กลับเข้ากระเป๋าแล้ว'],[/^★ (.+) bought your (.+) for (.+) gold\. Collect it at the Market Board\.$/,'★ $1 ซื้อ $2 ของคุณ ราคา $3 โกลด์ ไปรับเงินที่กระดานตลาด']);}
