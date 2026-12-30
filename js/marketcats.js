"use strict";
/* ================= the Market Board sorted by kind (v2.3.673, owner request: easier, and split by type) =================
   Browse: a row of picture buttons, one per kind of item, each with how many are for sale. "All" shows the board under a
   heading per kind; picking a kind shows only that. Beside it: the order (newest, cheapest, dearest) and "Fits me", gear
   my job and level can wear. The Sell tab's bag uses the same kinds. js/market.js calls mkcBrowse, mkcTabs and mkcIs. */
const MKC=[['weapon','Weapons','อาวุธ','bastion',t=>t==='weapon'],['armor','Armour','เกราะ','plate',t=>t==='armor'],['head','Head','หมวก/หน้า','strawhat',t=>t==='head'||t==='face'||t==='mouth'],
  ['shoes','Shoes','รองเท้า','leatherboots',t=>t==='shoes'],['accessory','Accessories','เครื่องประดับ','ring',t=>t==='accessory'],['sigil','Sigils','ซิกิล','sproutling_sig',t=>t==='sigil'],
  ['use','Use','ของใช้','red',t=>t==='use'],['etc','Materials','วัตถุดิบ','shell',()=>true]];
const MKC_SORT=[['new','Newest','ใหม่สุด'],['low','Cheapest','ถูกสุด'],['high','Dearest','แพงสุด']];
const mkcTh=()=>typeof LANG!=='undefined'&&LANG==='th';
const mkcOf=id=>{const t=(ITEMS[id]||{}).type;return MKC.find(c=>c[4](t))[0];};
const mkcIs=(e,cat)=>!cat||cat==='all'||mkcOf(e.id)===cat;
const mkcFits=e=>{const it=ITEMS[e.id];return GEAR_TYPES.includes(it.type)&&!canEquip(it);}; // canEquip gives the reason why not, or null
// the same drawn pictures as the bag's side list (js/uiicons.js)
const mkcPic=(k,pic)=>{try{if(typeof UIC!=='undefined'&&UIC.art[k])return `<img src="${UIC.make(k)}" alt="">`;}catch(e){}return pic&&ITEMS[pic]?mkPic(pic):'<i>▦</i>';};
// (v2.3.815, owner request) the kinds run down the left side of a board, as in the General Store and the bag
const mkcBoard=(tabs,rest)=>`<div class="mkbd">${tabs}<div class="mkbg">${rest}</div></div>`;
// the kinds; a kind with nothing in it is left out unless it is the one picked
function mkcTabs(entries,cat,act){const n={};for(const e of entries){const k=mkcOf(e.id);n[k]=(n[k]||0)+1;}
  return `<div class="mkcs" role="group">`+[['all',mkcTh()?'ทั้งหมด':'All',null,entries.length],...MKC.map(c=>[c[0],mkcTh()?c[2]:c[1],c[3],n[c[0]]||0])].filter(c=>c[0]==='all'||c[3]||c[0]===cat)
    .map(([k,l,pic,c])=>`<button class="mkcb${k===cat?' on':''}" data-act="${act}" data-arg="${k}" aria-pressed="${k===cat}" title="${esc(l)} · ${c}">${mkcPic(k,pic)}<span data-noi18n>${l}</span></button>`).join('')+`</div>`;}
function mkcBrowse(all){const cat=MK.bcat||'all',sort=MK.sort||'new',th=mkcTh(),unit=l=>l.price/(l.e.n||1),q=MK.q.trim();
  const base=MK.fit?all.filter(l=>mkcFits(l.e)):all,list=base.filter(l=>mkcIs(l.e,cat));
  if(sort!=='new')list.sort((a,b)=>sort==='low'?unit(a)-unit(b):unit(b)-unit(a));
  const tabs=mkcTabs(base.map(l=>l.e),cat,'mkbcat');let h='';const top=`<div class="mkcf">${MKC_SORT.map(([k,en,t])=>`<button class="btn small${sort===k?' on':''}" data-act="mksort" data-arg="${k}" aria-pressed="${sort===k}">${th?t:en}</button>`).join('')}<button class="btn small mkfit${MK.fit?' on':''}" data-act="mkfit" aria-pressed="${!!MK.fit}">${MK.fit?'✓ ':''}${th?'ฉันใส่ได้':'Fits me'}</button></div>`;
  const grid=a=>`<div class="glist mkgrid">${a.map(mkTile).join('')}</div>`;
  if(!list.length)return top+mkcBoard(tabs,`<p class="muted">${q||MK.fit||cat!=='all'?(th?'ไม่มีของแบบนี้ในตลาดตอนนี้':'Nothing like this is for sale right now.'):'Nothing is for sale yet. Be the first: open Sell.'}</p>`);
  if(cat!=='all')return top+mkcBoard(tabs,grid(list));
  for(const c of MKC){const a=list.filter(l=>mkcOf(l.e.id)===c[0]);if(a.length)h+=`<h3 class="mkch">${th?c[2]:c[1]} <span class="muted">${a.length}</span></h3>${grid(a)}`;}
  return top+mkcBoard(tabs,h);}
PANEL_ACTS.mkbcat=k=>{MK.bcat=k;MK.peek=null;MK.buyAsk=null;sfx('click');refreshPanel();};
PANEL_ACTS.mksort=k=>{MK.sort=k;sfx('click');refreshPanel();};
PANEL_ACTS.mkfit=()=>{MK.fit=!MK.fit;MK.peek=null;MK.buyAsk=null;sfx('click');refreshPanel();};
{const st=document.createElement('style');st.textContent=`#panel .mkbd{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;padding:8px;border-radius:12px;background:linear-gradient(170deg,#4e3220,#3a2414 60%,#2e1c10);border:3px solid #2a1708;box-shadow:inset 0 0 0 2px #c8963e,inset 0 0 0 4px #5a3818,inset 0 0 24px rgba(0,0,0,.45),0 3px 10px rgba(0,0,0,.35)}
#panel .mkbg{min-width:0}#panel .mkbg>:first-child{margin-top:0!important}#panel .mkbg>p.muted{margin:6px 4px;color:#e8d4a8!important}
#panel .mkcs{display:flex;flex-direction:column;gap:4px;width:124px;margin:0;padding:4px 3px;box-sizing:border-box;align-self:start;position:sticky;top:6px;z-index:2;border-radius:9px;background:linear-gradient(#3a2414,#2c1a0e);box-shadow:inset 0 0 0 1px rgba(232,190,110,.25)}
#panel .mkcb{display:flex;align-items:center;gap:7px;min-width:0;min-height:42px;padding:4px 7px;border-radius:7px;border:0;border-bottom:1px solid rgba(232,190,110,.16);background:none;color:#f0dcb0;font:inherit;text-align:left;cursor:pointer}#panel .mkcb:last-child{border-bottom:0}
#panel .mkcb img,#panel .mkcb>i{width:22px;height:22px;flex:none;object-fit:contain;font-style:normal;font-size:18px;line-height:22px;text-align:center}
#panel .mkcb span{min-width:0;font-size:12.5px;font-weight:700;line-height:1.25;white-space:nowrap}
#panel .mkcb.on{background:linear-gradient(90deg,#fff3d0,#f0d49a);color:#3a2008;box-shadow:0 0 0 2px #ffd060}
#panel .mkcf{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}#panel .mkcf .btn{min-height:36px}#panel .mkcf .mkfit{margin-left:auto}
#panel .mkcf .btn.on{border-color:#f0b54a;background:rgba(240,181,74,.25);color:#ffe7a0}#panel h3.mkch{margin:10px 0 6px;font-size:14px}#panel h3.mkch .muted{font-size:12px}#panel h3.mkch{border-bottom:0!important}
@media (max-width:520px){#panel .mkcs{width:78px}#panel .mkcb{flex-direction:column;justify-content:center;gap:2px;min-height:50px;padding:5px 1px;text-align:center}#panel .mkcb span{font-size:11.5px}#panel .mkbd .mkgrid,#panel .mkbd .trbag{grid-template-columns:repeat(auto-fill,minmax(72px,1fr))!important;gap:6px}#panel .mkbd .mkt .sp{padding-left:1px;padding-right:1px;gap:2px;letter-spacing:-.02em}}
@media (max-height:480px){#panel .mktop .sub{visibility:hidden;height:0;line-height:0}#panel .mktop{margin:-34px 44px 8px 0}#panel .mksearch input{margin:0 0 6px}
#panel .mkcs{display:grid;grid-template-columns:1fr 1fr;width:158px;gap:2px}#panel .mkcb{flex-direction:column;justify-content:center;min-height:43px;padding:2px 1px;gap:0;text-align:center}#panel .mkcb span{font-size:11.5px}#panel .mkcb img{width:21px;height:21px}#panel .mkbd .mkgrid,#panel .mkbd .trbag{grid-template-columns:repeat(auto-fill,minmax(76px,1fr))!important;gap:6px}}`;document.head.appendChild(st);}
