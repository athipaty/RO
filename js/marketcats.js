"use strict";
/* ================= the Market Board sorted by kind (v2.3.673, owner request: easier, and split by type) =================
   Browse: a row of picture buttons, one per kind of item, each with how many are for sale. "All" shows the board under a
   heading per kind; picking a kind shows only that. Beside it: the order (newest, cheapest, dearest) and "Fits me", gear
   my job and level can wear. The Sell tab's bag uses the same kinds. js/market.js calls mkcBrowse, mkcTabs and mkcIs. */
const MKC=[['weapon','Weapons','อาวุธ','bastion',t=>t==='weapon'],['armor','Armour','เกราะ','plate',t=>t==='armor'],['head','Head','หมวก/หน้า','strawhat',t=>t==='head'||t==='face'||t==='mouth'],
  ['shoes','Shoes','รองเท้า','leatherboots',t=>t==='shoes'],['accessory','Accessories','เครื่องประดับ','ring',t=>t==='accessory'],['sigil','Sigils','ซิจิล','sproutling_sig',t=>t==='sigil'],
  ['use','Use','ของใช้','red',t=>t==='use'],['etc','Materials','วัตถุดิบ','shell',()=>true]];
const MKC_SORT=[['new','Newest','ใหม่สุด'],['low','Cheapest','ถูกสุด'],['high','Dearest','แพงสุด']];
const mkcTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const mkcOf=id=>{const t=(ITEMS[id]||{}).type;return MKC.find(c=>c[4](t))[0];};
const mkcIs=(e,cat)=>!cat||cat==='all'||mkcOf(e.id)===cat;
const mkcFits=e=>{const it=ITEMS[e.id];return GEAR_TYPES.includes(it.type)&&!canEquip(it);}; // canEquip gives the reason why not, or null
// the kinds, with counts; a kind with nothing in it is left out unless it is the one picked
function mkcTabs(entries,cat,act){const n={};for(const e of entries){const k=mkcOf(e.id);n[k]=(n[k]||0)+1;}
  return `<div class="mkcs" role="group">`+[['all',mkcTh()?'ทั้งหมด':'All',null,entries.length],...MKC.map(c=>[c[0],mkcTh()?c[2]:c[1],c[3],n[c[0]]||0])].filter(c=>c[0]==='all'||c[3]||c[0]===cat)
    .map(([k,l,pic,c])=>`<button class="mkcb${k===cat?' on':''}" data-act="${act}" data-arg="${k}" aria-pressed="${k===cat}">${pic&&ITEMS[pic]?mkPic(pic):'<i>▦</i>'}<span data-noi18n>${l}</span><b>${c}</b></button>`).join('')+`</div>`;}
function mkcBrowse(all){const cat=MK.bcat||'all',sort=MK.sort||'new',th=mkcTh(),unit=l=>l.price/(l.e.n||1),q=MK.q.trim();
  const base=MK.fit?all.filter(l=>mkcFits(l.e)):all,list=base.filter(l=>mkcIs(l.e,cat));
  if(sort!=='new')list.sort((a,b)=>sort==='low'?unit(a)-unit(b):unit(b)-unit(a));
  let h=mkcTabs(base.map(l=>l.e),cat,'mkbcat')+`<div class="mkcf">${MKC_SORT.map(([k,en,t])=>`<button class="btn small${sort===k?' on':''}" data-act="mksort" data-arg="${k}" aria-pressed="${sort===k}">${th?t:en}</button>`).join('')}<button class="btn small mkfit${MK.fit?' on':''}" data-act="mkfit" aria-pressed="${!!MK.fit}">${MK.fit?'✓ ':''}${th?'ฉันใส่ได้':'Fits me'}</button></div>`;
  const grid=a=>`<div class="glist mkgrid">${a.map(mkTile).join('')}</div>`;
  if(!list.length)return h+`<p class="muted">${q||MK.fit||cat!=='all'?(th?'ไม่มีของแบบนี้ในตลาดตอนนี้':'Nothing like this is for sale right now.'):'Nothing is for sale yet. Be the first: open Sell.'}</p>`;
  if(cat!=='all')return h+grid(list);
  for(const c of MKC){const a=list.filter(l=>mkcOf(l.e.id)===c[0]);if(a.length)h+=`<h3 class="mkch">${th?c[2]:c[1]} <span class="muted">${a.length}</span></h3>${grid(a)}`;}
  return h;}
// a short screen shows the kinds in one row that slides: keep its place when the window is drawn again
{const _rp=refreshPanel;refreshPanel=function(){const a=panelKind==='market'&&panel.querySelector('.mkcs'),x=a?a.scrollLeft:0,r=_rp.apply(this,arguments);if(x){const b=panelKind==='market'&&panel.querySelector('.mkcs');if(b)b.scrollLeft=x;}return r;};}
PANEL_ACTS.mkbcat=k=>{MK.bcat=k;MK.peek=null;MK.buyAsk=null;sfx('click');refreshPanel();};
PANEL_ACTS.mksort=k=>{MK.sort=k;sfx('click');refreshPanel();};
PANEL_ACTS.mkfit=()=>{MK.fit=!MK.fit;MK.peek=null;MK.buyAsk=null;sfx('click');refreshPanel();};
{const st=document.createElement('style');st.textContent=`#panel .mkcs{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:6px;margin:2px 0 8px}
#panel .mkcb{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0;min-height:58px;padding:5px 3px 4px;border-radius:10px;border:1px solid rgba(214,164,92,.45);background:rgba(20,10,4,.5);color:#f0dfc0;font:inherit;cursor:pointer}
#panel .mkcb img,#panel .mkcb>i{width:28px;height:28px;object-fit:contain;font-style:normal;font-size:20px;line-height:28px;text-align:center}
#panel .mkcb span{max-width:100%;font-size:12px;font-weight:700;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#panel .mkcb b{position:absolute;right:4px;top:3px;font-size:11px;color:#ffd76a}#panel .mkcb.on{background:linear-gradient(#ffe9a0,#e0a83c);border-color:#fff0b8;color:#2a1708}#panel .mkcb.on b{color:#5a3208}
#panel .mkcf{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}#panel .mkcf .btn{min-height:36px}#panel .mkcf .mkfit{margin-left:auto}
#panel .mkcf .btn.on{border-color:#f0b54a;background:rgba(240,181,74,.25);color:#ffe7a0}#panel h3.mkch{margin:10px 0 6px;font-size:14px}#panel h3.mkch .muted{font-size:12px}#panel h3.mkch{border-bottom:0!important}
@media (max-height:480px){#panel .mktop .sub{visibility:hidden;height:0;line-height:0}#panel .mktop{margin:-34px 44px 8px 0}#panel .mksearch input{margin:0 0 6px}
#panel .mkcs{display:flex;overflow-x:auto;scrollbar-width:none;margin:0 0 6px}#panel .mkcs::-webkit-scrollbar{display:none}#panel .mkcb{flex:none;flex-direction:row;gap:4px;min-height:40px;padding:3px 9px}#panel .mkcb img,#panel .mkcb>i{width:22px;height:22px;line-height:22px;font-size:16px}#panel .mkcb b{position:static}}`;document.head.appendChild(st);}
