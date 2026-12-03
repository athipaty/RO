"use strict";
/* ================= shorter filters, and two columns sideways (v2.3.4, user request) =================
   1. On a phone every filter row (Type, Size, Element, Show, Sort, Job, Slot, Ability, ...) folds into one small button
      that says what is picked ("Type: All ▾"); tapping it opens that row's choices right under the buttons, and picking
      one closes it. The Grand Library's five long rows become one short line.
   2. A phone held sideways: the General Store and the Grand Library split in two. The title, tabs and filters stay on
      the left; the list of items takes the whole height on the right and scrolls on its own (and keeps its place when
      you buy or sell).
   Both work on the window as drawn (refreshPanel), so the windows themselves are unchanged. */
const PF={open:null,scroll:0,lscroll:0,kind:null};
const pfPhone=()=>document.body.classList.contains('touchui');
const pfSide=()=>pfPhone()&&innerWidth>innerHeight&&innerHeight<=520;
const PF_TWO=['shop','library'];
function pfFold(){
  // (v2.3.21, user request) the Library sideways has room: Job, Source, Ability and Sort stay open on the left
  if(panelKind==='library'&&panel.classList.contains('pftwo'))return;
  const rows=[...panel.querySelectorAll(':scope > .cxrow, :scope > .gjrow, :scope .pfl > .cxrow, :scope .pfl > .gjrow')];
  if(rows.length<2)return;
  const bar=document.createElement('div');bar.className='pfbar';let openRow=null;
  rows.forEach((row,i)=>{const lb=row.querySelector('.cxlbl'),label=(lb?lb.textContent:'').trim()||'Filter';const key=panelKind+':'+label;
    const on=row.querySelector('.cxchip.on'),pick=on?[...on.childNodes].filter(n=>n.nodeType===3||n.tagName==='I').map(n=>n.textContent).join('').trim():'';
    const b=document.createElement('button');b.type='button';b.className='pfbtn'+(PF.open===key?' open':'')+(on&&on.dataset.arg!=='all'&&i<rows.length-1?' set':'');
    b.innerHTML=`<span>${esc(label)}</span> ${esc(pick||'—')} <i>${PF.open===key?'▴':'▾'}</i>`;b.dataset.pf=key;bar.appendChild(b);
    row.classList.add('pfrow');if(PF.open===key){row.classList.add('pfopen');openRow=row;}});
  rows[0].parentNode.insertBefore(bar,rows[0]);
  // the open row's choices come right under the buttons
  if(openRow)bar.insertAdjacentElement('afterend',openRow);}
function pfTwo(){if(!pfSide()||!PF_TWO.includes(panelKind)){panel.classList.remove('pftwo');return;}
  const kids=[...panel.children];let start=kids.findIndex(e=>e.matches('.row, .cxlist, .gxlist, .bxlist, p.muted, .cards, .bxgrid'));
  if(start<0){panel.classList.remove('pftwo');return;}
  // a section heading right before the list ("Weapon 4") goes with it, on the right
  while(start>0&&kids[start-1].matches('h3.fsec'))start--;
  const L=document.createElement('div');L.className='pfl';const R=document.createElement('div');R.className='pfr';
  for(let i=0;i<kids.length;i++){const e=kids[i];if(e.classList.contains('sheetgrip')||e.classList.contains('x'))continue;(i<start?L:R).appendChild(e);}
  panel.appendChild(L);panel.appendChild(R);panel.classList.add('pftwo');
  // (v2.3.15, user request) the Library's Equipment tab: one filter row across the top of the list, pinned while it scrolls
  if(panelKind==='library'){const jr=[...L.querySelectorAll(':scope > .cxrow')].find(e=>/^slot$/i.test(((e.querySelector('.cxlbl')||{}).textContent||'').trim())); // (v2.3.19, user request) the slots (Weapon, Armour...) instead of the jobs
    if(jr){jr.classList.add('pfjob');R.insertBefore(jr,R.firstChild);}}
  if(PF.kind===panelKind+'|'+(typeof shopTab!=='undefined'?shopTab:'')){R.scrollTop=PF.scroll;L.scrollTop=PF.lscroll;}}
{const _rp=refreshPanel;refreshPanel=function(){
  // remember where the right-hand list was, so a buy or a sale does not jump it back to the top
  const oldR=panel.querySelector('.pfr');if(oldR&&!PF.fresh){PF.scroll=oldR.scrollTop;}PF.fresh=false;
  // (v2.3.7, user request) the left side (filters) keeps its place too when you pick a job or a sort
  const oldL=panel.querySelector('.pfl');if(oldL)PF.lscroll=oldL.scrollTop;
  const r=_rp.apply(this,arguments);
  try{if(panelKind&&pfPhone()){pfTwo();pfFold();}else panel.classList.remove('pftwo');
    PF.kind=panelKind+'|'+(typeof shopTab!=='undefined'?shopTab:'');}catch(e){}
  return r;};}
// a filter button opens (or closes) its row; picking a choice closes it
panel.addEventListener('click',ev=>{const b=ev.target.closest('.pfbtn');
  if(b){ev.stopPropagation();PF.open=PF.open===b.dataset.pf?null:b.dataset.pf;sfx('click');refreshPanel();return;}
  if(ev.target.closest('.pfrow .cxchip'))PF.open=null;
  if(ev.target.closest('.pfl .cxchip, .pfl .tabs button')){PF.fresh=true;PF.scroll=0;}},true);
// a new window starts with every row folded
{const _op=openPanel;openPanel=function(){PF.open=null;PF.scroll=0;PF.kind=null;return _op.apply(this,arguments);};}
// (v2.3.12) a closed window drops the two-column look (it kept a closed store drawn on screen, sideways)
{const _cp=closePanel;closePanel=function(){const r=_cp.apply(this,arguments);panel.classList.remove('pftwo');return r;};}
addEventListener('resize',()=>{if(panelKind&&P)setTimeout(()=>{try{refreshPanel();}catch(e){}},150);});

{const st=document.createElement('style');st.textContent=`
#panel .pfbar{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
#panel .pfbtn{display:inline-flex;align-items:center;gap:4px;padding:5px 10px;min-height:32px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);
  color:var(--ink);font:600 12.5px Inter,var(--ui);white-space:nowrap;cursor:pointer}
#panel .pfbtn span{color:var(--muted);font-weight:500;text-transform:uppercase;font-size:10.5px;letter-spacing:.04em}
#panel .pfbtn i{font-style:normal;opacity:.7;font-size:10px}
#panel .pfbtn.set{border-color:rgba(240,181,74,.55);background:rgba(240,181,74,.1)}
#panel .pfbtn.open{border-color:#f0b54a;background:rgba(240,181,74,.16)}
#panel .pfrow{display:none!important}
#panel .pfrow.pfopen{display:block!important;margin:0 0 8px;padding:8px;border-radius:10px;background:rgba(0,0,0,.25);border:1px solid rgba(240,181,74,.3)}
#panel .pfrow.pfopen .cxlbl{display:none}
#panel.pftwo:not([hidden]){display:grid!important;grid-template-columns:minmax(230px,38%) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:0 12px;overflow:hidden!important}
#panel.pftwo .pfl,#panel.pftwo .pfr{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-right:2px}
#panel.pftwo .pfl{grid-column:1;grid-row:1}#panel.pftwo .pfr{grid-column:2;grid-row:1;padding-top:4px}
#panel.pftwo>.pfr,#panel.pftwo>.pfl{width:auto!important;max-width:none!important;justify-self:stretch!important}#panel.pftwo>.pfr{margin:0 44px 0 0!important}#panel.pftwo .pfr .bxlist{margin-top:0}
#panel.pftwo>.sheetgrip{position:absolute;top:6px;left:50%;transform:translateX(-50%)}#panel.pftwo>.x{position:absolute;z-index:2}
#panel.pftwo .pfl .say{font-size:12px}
#panel.pftwo .pfr>.pfjob{position:sticky;top:0;z-index:3;margin:0 0 6px;padding:4px 4px 6px;background:linear-gradient(#1a2236 85%,rgba(26,34,54,0));display:block}
/* (v2.3.21, user request) no gap above the pinned slot bar: the list runs up to the top edge */
body.touchui #panel.npcfull.pftwo[data-kind="library"]{padding-top:0!important}#panel.pftwo[data-kind="library"]>.pfr{padding-top:0}#panel.pftwo[data-kind="library"]>.pfl{padding-top:calc(max(12px,env(safe-area-inset-top)) + 6px)}
#panel.pftwo[data-kind="library"] .pfr>.pfjob{background:#141b2b;box-shadow:0 4px 8px rgba(0,0,0,.45);padding-top:calc(max(6px,env(safe-area-inset-top)) + 2px)}
#panel.pftwo .pfr>.pfjob .cxlbl{display:none}
/* (v2.3.21) the Library's open filters on the left: label above, small chips, no numbers */
#panel.pftwo[data-kind="library"] .pfl>.say{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:8px}
#panel.pftwo[data-kind="library"] .pfl>.cxrow{flex-direction:column;gap:3px;margin:4px 0 6px}#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxlbl{width:auto;padding:0;font-size:10.5px}
#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxchips{gap:4px}#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxchip{padding:3px 8px;min-height:26px;font-size:11.5px}#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxchip>span{display:none}#panel.pftwo .pfr>.pfjob .cxchips{display:flex;flex-wrap:nowrap;gap:4px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}#panel.pftwo .pfr>.pfjob .cxchips::-webkit-scrollbar{display:none}
#panel.pftwo .pfr>.pfjob .cxchip{padding:3px 8px;min-height:28px;font-size:12px;flex:none;white-space:nowrap}@media (max-width:780px){#panel.pftwo .pfr>.pfjob .cxchip{padding:3px 6px;font-size:11.5px}}#panel.pftwo .pfr>.pfjob .cxchip>span{display:none}
#panel.pftwo>.pfl{min-width:0;overflow-x:hidden}#panel.pftwo .pfl h2{font-size:22px}
/* (v2.3.10, user request) the store's buttons without counts: Use, Equip, Weapon, Warden... */
#panel[data-kind="shop"] h3.fsec span.muted,#panel[data-kind="shop"] [data-act="shopcat"] span.muted,#panel[data-kind="shop"] .cxchip>span{display:none}
/* (v2.3.10, user request) store rows on phones: no weight line, and shorter */
#panel[data-kind="shop"] .row .wtln{display:none!important}
body.touchui #panel[data-kind="shop"] .row{padding:4px 8px;margin:4px 0;gap:8px;min-height:0}
body.touchui #panel[data-kind="shop"] .row .ico.img{width:32px;height:32px;border-radius:7px}
body.touchui #panel[data-kind="shop"] .row .nm{font-size:13.5px;line-height:1.2}
body.touchui #panel[data-kind="shop"] .row .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel[data-kind="shop"] .row .btn.small{min-height:32px;padding:4px 12px}
/* (v2.3.13, user request) Sell tab rows as short: the loot's use icons and the sigil slots in one small line */
body.touchui #panel[data-kind="shop"] .row .iurow{flex-wrap:nowrap;overflow:hidden;max-height:19px;gap:2px;margin-top:2px}
body.touchui #panel[data-kind="shop"] .row .iup{width:18px;height:18px;border-radius:4px;flex:none}body.touchui #panel[data-kind="shop"] .row .iup img{width:16px;height:16px}
body.touchui #panel[data-kind="shop"] .row .iumore{font-size:10px;flex:none}
body.touchui #panel[data-kind="shop"] .row .sigstrip{margin-top:2px;gap:2px}body.touchui #panel[data-kind="shop"] .row .sigslot{width:16px!important;height:16px!important;border-radius:4px}body.touchui #panel[data-kind="shop"] .row .sigslot img{width:14px!important;height:14px!important}
/* (v2.3.9, user request) sideways: Buy · gold and weight in the middle · Sell at the right */
#panel.pftwo .pfl .tabs:has(.shopstat){flex-wrap:nowrap;align-items:center}
#panel.pftwo .pfl .tabs .shopstat{flex:1 1 auto!important;order:2;min-width:0;margin:0 6px!important;display:flex!important;flex-direction:column;align-items:center;text-align:center!important}
#panel.pftwo .pfl .tabs .shopstat *{text-align:center!important;margin-left:auto!important;margin-right:auto!important}
#panel.pftwo .pfl .tabs [data-arg="sell"]{order:3}
#panel.pftwo .pfl .gjrow{display:block}#panel.pftwo .pfl .gjrow .cxlbl{display:block;margin-bottom:4px}
/* (v2.3.14, user request) Grand Library cards on phones: shorter */
body.touchui #panel[data-kind="library"] .bxcard{padding:5px 8px;gap:8px;min-height:0}body.touchui #panel[data-kind="library"] .bxcard>.grow{flex:1 1 auto;min-width:0}body.touchui #panel[data-kind="library"] .bxcard>.btn{margin-left:auto;flex:none}body.touchui #panel[data-kind="library"] .bxcard .bxpic{width:40px;height:40px}
body.touchui #panel[data-kind="library"] :is(.bxcard,.cxcard) .nm{font-size:13.5px;line-height:1.2}
body.touchui #panel[data-kind="library"] :is(.bxcard,.cxcard) .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel[data-kind="library"] .cxcard .cxb{font-size:11.5px;line-height:1.25}body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard) .ds{-webkit-line-clamp:2}
body.touchui #panel[data-kind="library"] .cxcard{padding:5px 8px;gap:8px;margin:4px 0}body.touchui #panel[data-kind="library"] .cxcard .cxmob img{width:34px;height:34px}body.touchui #panel[data-kind="library"] .cxcard .cxmob figcaption{font-size:9.5px}
body.touchui #panel[data-kind="library"] .gxcard .gxslots{display:inline-flex;margin:1px 8px 0 0;font-size:10.5px}body.touchui #panel[data-kind="library"] .gxcard .gxroll{display:inline!important;font-size:10.5px}
body.touchui #panel[data-kind="library"] .gxcard .gxsrcs{margin-top:4px;gap:3px}body.touchui #panel[data-kind="library"] .gxcard .gxsrc{padding:3px 8px;gap:8px;min-height:0}body.touchui #panel[data-kind="library"] .gxcard .gxsrc img{width:28px;height:28px}
body.touchui #panel[data-kind="library"] .gxcard .gxsrc .grow{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 6px;font-size:12.5px}body.touchui #panel[data-kind="library"] .gxcard .gxsrc .grow .ds{-webkit-line-clamp:1;flex:1 1 100%}
/* (v2.3.18, user request) storage rows (and the bag, v2.3.20) as short as the store's */
#panel:is([data-kind="storage"],[data-kind="items"]) .row .wtln{display:none!important}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row{padding:4px 8px;margin:4px 0;gap:8px;min-height:0}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .ico.img{width:32px;height:32px;border-radius:7px}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .nm{font-size:13.5px;line-height:1.2}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .btn.small{min-height:32px;padding:4px 12px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .sigstrip{margin-top:2px;gap:2px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .sigslot{width:16px!important;height:16px!important;border-radius:4px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .sigslot img{width:14px!important;height:14px!important}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .iurow{flex-wrap:nowrap;overflow:hidden;max-height:19px;gap:2px;margin-top:2px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .iup{width:18px;height:18px;flex:none}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .iup img{width:16px;height:16px}`;document.head.appendChild(st);}
