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
// (v2.3.29) asked through a media query: reading innerWidth right after the window is drawn forced a full layout
const PF_MQ=matchMedia('(orientation: landscape) and (max-height: 520px)');
const pfDesk=()=>typeof deskWin==='function'&&deskWin()&&DW_TWO.has(panelKind); // (v2.3.678) computers: js/deskwins.js
const pfSide=()=>pfPhone()?PF_MQ.matches:pfDesk();
// (v2.3.30, user request) most townsfolk windows split too: who they are and what they say on the left, what you can do on the right.
// The value says where the right side starts (the first part that matches).
const PF_START={shop:'.sboard, h3.fsec, .glist, .row, p.muted',storage:'.sboard', // (v2.3.480) storage's board too
  // (v2.3.458) the shop's tiles
  smith:'.smboard, .crboard', // (v2.3.482) the board on the right; title, tabs and the forge buttons on the left
  job:k=>k.find(e=>!e.matches('h2, .say, .sheetgrip, .x')),stables:'h3',palace:'.pallist, .row, .halllist, .cards',alchemy:'.row',awaken:'.row, .awbox, .awodds',fuse:'.sigsort, .row, p.muted',gemcut:'.wardtop ~ *',craft:'.crboard',status:k=>{const g=k.find(e=>e.classList.contains('stgrid'));const i=k.indexOf(g);return i>=0?k[i+1]:null;},quests:pfHalf,today:pfHalf,worldmap:'.wroad'}; // the Waystation and Stylist already lay out sideways on their own
// (v2.3.38, user request) Status, Quests and Settings: split at the section heading nearest the middle, so both sides are about as tall
function pfHalf(k){k=k.filter(e=>e.id!=='winTabs'&&!e.matches('.sheetgrip, .x'));const hs=k.map(e=>e.offsetHeight),tot=hs.reduce((a,b)=>a+b,0);let acc=0,best=null,bd=1e9;
  k.forEach((e,i)=>{if(e.tagName==='H3'&&i>0){const d=Math.abs(acc-tot/2);if(d<bd){bd=d;best=e;}}acc+=hs[i];});return best;}
// (v2.3.39, user request) sideways: the Sigil album shows its pages two by two, and each Build guide card splits into
// the route and stats (left) and the skills and gear (right). Achievements go two by two through CSS.
function pfWide(){
  if(panelKind==='album'){const pages=[...panel.querySelectorAll(':scope > .albpage')];if(pages.length>1){const g=document.createElement('div');g.className='pfgrid2';pages[0].before(g);pages.forEach(p=>g.appendChild(p));}}
  if(panelKind==='buildguide')for(const c of panel.querySelectorAll('.bgcard')){const k=[...c.children];if(k.length<6)continue;const L=document.createElement('div'),R=document.createElement('div');L.className='bgL';R.className='bgR';
    const cut=k.findIndex(e=>e.classList.contains('bgskills'));const at=cut>0?cut-1:5;k.forEach((e,i)=>(i<at?L:R).appendChild(e));c.append(L,R);c.classList.add('bgtwo');}}
const PF_LEFT={job:/^(Loadouts|Retraining|ชุดตั้งค่า|ฝึกใหม่)/}; // Guild Hall: Loadouts and Retraining on the left
const PF_TWO=['shop','library',...Object.keys(PF_START)];
function pfFold(){
  // (v2.3.21, user request) the Library sideways has room: Job, Source, Ability and Sort stay open on the left
  // (v2.3.56, user request) and upright too: every Library filter row stays open on phones held either way
  if(panelKind==='library')return;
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
  const kids=[...panel.children];const ps=PF_START[panelKind];let start=typeof ps==='function'?kids.indexOf(ps(kids)):kids.findIndex(e=>e.matches(ps||'.row, .cxlist, .gxlist, .bxlist, p.muted, .cards, .bxgrid, .rcset, .rcgrp'));
  if(start<0&&panelKind==='status')start=kids.length; // (v2.3.295) no Equipment list any more: everything starts left, Combat moves right below
  if(start<0){panel.classList.remove('pftwo');return;}
  // a section heading right before the list ("Weapon 4") goes with it, on the right
  while(start>0&&kids[start-1].matches('h3.fsec'))start--;
  const L=document.createElement('div');L.className='pfl';const R=document.createElement('div');R.className='pfr';
  for(let i=0;i<kids.length;i++){const e=kids[i];if(e.classList.contains('sheetgrip')||e.classList.contains('x')||e.id==='winTabs')continue;(i<start?L:R).appendChild(e);}
  panel.appendChild(L);panel.appendChild(R);panel.classList.add('pftwo');
  // (v2.3.37, user request) some sections belong on the left: a heading and everything after it up to the next heading
  // Status: the stat list stays left, the Combat numbers start the right side
  if(panelKind==='status'){const cb=L.querySelector('.stgrid > .cbcol');if(cb)R.insertBefore(cb,R.firstChild);}
  // (v2.3.41, user request) Sigil Forge: the sort and the sigil list on the left, the fusing tray on the right
  // (v2.3.46, user request) Hall of Awakening: your gear on the left, the odds of the picked piece on the right
  // (v2.3.474) the shop's board: its kinds of goods and gear chips stay on the left with the tabs, the goods fill the right
  if(panelKind==='shop'||panelKind==='storage'||panelKind==='craft'||panelKind==='smith'){const b=R.querySelector(':scope > .sboard');if(b){b.querySelectorAll(':scope > .sside, :scope > .sgrid > .ftabs').forEach(e=>L.appendChild(e));}}
  if(panelKind==='awaken'){[...R.children].filter(e=>!e.matches('.awodds, .awbox')).forEach(e=>L.appendChild(e));L.querySelectorAll(':scope > .awodds').forEach(e=>R.appendChild(e));}
  if(panelKind==='fuse'){const keep=[...L.children].filter(e=>!e.matches('h2, .sotabs'));const r=[...R.children];r.forEach(e=>L.appendChild(e));keep.forEach(e=>R.appendChild(e));}
  const lm=PF_LEFT[panelKind];if(lm)for(const h3 of [...R.querySelectorAll(':scope > h3')].filter(e=>lm.test(e.textContent.trim()))){const part=[h3];let n=h3.nextElementSibling;while(n&&n.tagName!=='H3'){part.push(n);n=n.nextElementSibling;}part.forEach(e=>L.appendChild(e));}
  // (v2.3.23, user request) the slots (Weapon, Armour...) stay on the left with the other open filters; the v2.3.15-2.3.22 pinned bar on the right is gone
  if(PF.kind===panelKind+'|'+(typeof shopTab!=='undefined'?shopTab:'')){pfFill(PF.scroll);R.scrollTop=PF.scroll;L.scrollTop=PF.lscroll;}}

/* (v2.3.29, user request: tapping a sort in the Grand Library froze the game for a moment) a long list draws its first
   20 cards; the rest join as you scroll near the bottom. Laying out all 200+ cards with their pictures took ~3 s on a phone. */
const PF_CHUNK=12; // (v2.3.43, user request) 12 cards fill a phone screen; the rest come as you scroll
function pfLists(){return panelKind==='library'?[...panel.querySelectorAll('.cxlist, .bxlist, .gxlist, .bxgrid')]:[];}
// the window's text is cut before the browser reads it: cards past the first ones wait as text, read a few at a time
const PF_CARD=/<div class="(?:cx|bx)card[ "]/g;
function panelHtmlCut(h){PF.rest=null;if(panelKind!=='library')return h;const idx=[];let m;PF_CARD.lastIndex=0;while((m=PF_CARD.exec(h)))idx.push(m.index);
  if(idx.length<=PF_CHUNK+10)return h;const end=h.lastIndexOf('</div>'),tail=h.slice(idx[idx.length-1]);
  // only when the list is the last thing in the window (its closing tag ends the text)
  if(end<idx[idx.length-1]||(tail.match(/<\/div>/g)||[]).length-(tail.match(/<div[ >]/g)||[]).length!==1||h.slice(end+6).trim())return h;
  PF.rest=idx.slice(PF_CHUNK).map((a,i,arr)=>h.slice(a,i+1<arr.length?arr[i+1]:end));return h.slice(0,idx[PF_CHUNK])+'</div>';}
// (v2.3.42, user request) the Grand Library no longer freezes: it used to draw every monster picture and item icon
// (hundreds) before showing anything. Now a picture not drawn yet starts as a see-through dot and is drawn a few at a
// time, the ones on screen first, while the game keeps running.
const PF_GIF='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',PF_PIC={done:new Set(),busy:false,mob:null,item:null};
if(typeof mobPicURL==='function'){PF_PIC.mob=mobPicURL;mobPicURL=function(id){if(panelKind==='library'&&MOBS[id]&&!PF_PIC.done.has('m:'+id)&&!(typeof QPIC!=='undefined'&&QPIC['m:'+id]))return PF_GIF+'#pfm:'+id;PF_PIC.done.add('m:'+id);return PF_PIC.mob.apply(this,arguments);};}
if(typeof itemIconURL==='function'){PF_PIC.item=itemIconURL;itemIconURL=function(id){if(panelKind==='library'&&ITEMS[id]&&!PF_PIC.done.has('i:'+id)&&!(typeof ICON_CACHE!=='undefined'&&ICON_CACHE[id]))return PF_GIF+'#pfi:'+id;PF_PIC.done.add('i:'+id);return PF_PIC.item.apply(this,arguments);};}
function pfPicURL(k){const id=k.slice(2);PF_PIC.done.add(k);return k[0]==='m'?PF_PIC.mob(id):PF_PIC.item(id);}
function pfPics(){if(PF_PIC.busy)return;PF_PIC.busy=true;requestAnimationFrame(function step(){
  const imgs=[...document.querySelectorAll('img[src*="#pf"]')];if(!imgs.length){PF_PIC.busy=false;return;}
  const vh=innerHeight,on=imgs.filter(i=>{const r=i.getBoundingClientRect();return r.bottom>-50&&r.top<vh+200&&r.width>0;}),todo=on.length?on:imgs,t=performance.now();
  for(const im of todo){const k=im.getAttribute('src').split('#pf')[1];let u='';try{u=pfPicURL(k);}catch(e){}
    for(const o of document.querySelectorAll('img[src$="#pf'+k+'"]'))o.src=u||'';if(performance.now()-t>8)break;}
  requestAnimationFrame(step);});}
function panelHtmlDone(){pfPics();const r=PF.rest;PF.rest=null;if(!r)return;const cards=panel.querySelectorAll('.cxcard, .bxcard');const l=cards.length?cards[cards.length-1].parentNode:null;if(l)l._pfRest=r;}
function pfMore(){let added=false;for(const l of pfLists()){const r=l._pfRest;if(!r||!r.length)continue;l.insertAdjacentHTML('beforeend',r.splice(0,PF_CHUNK).join(''));added=true;}if(added)pfPics();return added;}
const pfBox=()=>panel.querySelector('.pfr')||panel;
// fill in until the place you were at (or the bottom of the screen) is drawn
function pfFill(want){const box=pfBox();let n=0;while(n++<20&&box.scrollHeight-box.clientHeight<want+box.clientHeight&&pfMore());}
panel.addEventListener('scroll',ev=>{const box=ev.target;if(box!==panel&&!box.classList.contains('pfr'))return;
  if(box.scrollHeight-box.scrollTop-box.clientHeight<box.clientHeight*1.5)pfMore();},true);
{const _rp=refreshPanel;refreshPanel=function(){
  // remember where the right-hand list was, so a buy or a sale does not jump it back to the top
  const oldR=panel.querySelector('.pfr');if(oldR&&!PF.fresh){PF.scroll=oldR.scrollTop;}PF.fresh=false;
  // (v2.3.7, user request) the left side (filters) keeps its place too when you pick a job or a sort
  const oldL=panel.querySelector('.pfl');if(oldL)PF.lscroll=oldL.scrollTop;const pTop=panel.scrollTop;
  const r=_rp.apply(this,arguments);
  try{if(panelKind&&pfPhone()){pfTwo();pfFold();if(pfSide())pfWide();}else if(panelKind&&typeof deskWin==='function'&&deskWin()){pfTwo();pfWide();}else panel.classList.remove('pftwo');
    if(!panel.classList.contains('pftwo')&&pTop>0&&pfLists().some(l=>l._pfRest&&l._pfRest.length)){pfFill(pTop);panel.scrollTop=pTop;}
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
// (v2.3.297) the phone keyboard opening shrinks the screen; redrawing then wiped the box being typed in (the room
// password could not be typed, upright or sideways). Redraw only when the width or the two-column look changes, and not while typing.
const PF_SZ={w:innerWidth,two:PF_MQ.matches};
const pfTyping=()=>{const a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.closest&&a.closest('#panel'));};
addEventListener('resize',()=>{if(panelKind&&P)setTimeout(()=>{try{const w=innerWidth,two=PF_MQ.matches;
  if(Math.abs(w-PF_SZ.w)<2&&two===PF_SZ.two)return;if(pfTyping()&&two===PF_SZ.two)return;PF_SZ.w=w;PF_SZ.two=two;refreshPanel();}catch(e){}},150);});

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
#panel.pftwo>.pfr,#panel.pftwo>.pfl{width:auto!important;max-width:none!important;justify-self:stretch!important}#panel.pftwo>.pfr{margin:0 44px 0 0!important}#panel.pftwo>.pfl{margin:0!important} /* v2.3.44: auto side margins let a long one-line row widen the left side over the right */#panel.pftwo .pfr .bxlist{margin-top:0}
#panel.pftwo>.sheetgrip{position:absolute;top:6px;left:50%;transform:translateX(-50%)}#panel.pftwo>.x{position:absolute;z-index:2}
#panel.pftwo .pfl .say{font-size:12px}
/* (v2.3.21) the Library's open filters on the left: label above, small chips, no numbers */
#panel.pftwo[data-kind="library"] .pfl>.say{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:8px}
#panel.pftwo[data-kind="library"] .pfl>.cxrow{flex-direction:column;gap:3px;margin:4px 0 6px}#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxlbl{width:auto;padding:0;font-size:10.5px}
#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxchips{gap:4px}#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxchip{padding:3px 8px;min-height:26px;font-size:11.5px}#panel.pftwo[data-kind="library"] .pfl>.cxrow .cxchip>span{display:none}#panel.pftwo .pfr>.pfjob .cxchips{display:flex;flex-wrap:nowrap;gap:4px;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}#panel.pftwo .pfr>.pfjob .cxchips::-webkit-scrollbar{display:none}
/* (v2.3.807, owner report) a phone on its side: one to a row on the right. Two did not fit beside the notes button: the second was cut off */
#panel.pftwo[data-kind="library"] .pfr{min-width:0;overflow-x:hidden}#panel.pftwo[data-kind="library"] .pfr :is(.bxlist,.cxlist){grid-template-columns:minmax(0,1fr)!important}
#panel.pftwo>.pfl{min-width:0;overflow-x:hidden}#panel.pftwo .pfl h2{font-size:22px}
/* (v2.3.10, user request) the store's buttons without counts: Use, Equip, Weapon, Warden... */
#panel[data-kind="craft"] h3.fsec span.muted,#panel[data-kind="shop"] h3.fsec span.muted,#panel[data-kind="shop"] [data-act="shopcat"] span.muted,#panel[data-kind="shop"] .cxchip>span{display:none}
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
/* (v2.3.9, user request) sideways (and upright since v2.3.53): Buy · gold and weight in the middle · Sell at the right */
:is(#panel.pftwo .pfl, body.touchui #panel[data-kind="shop"]) .tabs:has(.shopstat){flex-wrap:nowrap;align-items:center}
:is(#panel.pftwo .pfl, body.touchui #panel[data-kind="shop"]) .tabs .shopstat{flex:1 1 auto!important;order:2;min-width:0;margin:0 6px!important;display:flex!important;flex-direction:column;align-items:center;text-align:center!important}
:is(#panel.pftwo .pfl, body.touchui #panel[data-kind="shop"]) .tabs .shopstat *{text-align:center!important;margin-left:auto!important;margin-right:auto!important}
:is(#panel.pftwo .pfl, body.touchui #panel[data-kind="shop"]) .tabs [data-arg="sell"]{order:3}
#panel.pftwo .pfl .gjrow{display:block}#panel.pftwo .pfl .gjrow .cxlbl{display:block;margin-bottom:4px}
/* (v2.3.14, user request) Grand Library cards on phones: shorter */
body.touchui #panel[data-kind="library"] .bxcard{padding:5px 8px;gap:8px;min-height:0}body.touchui #panel[data-kind="library"] .bxcard>.grow{flex:1 1 auto;min-width:0}body.touchui #panel[data-kind="library"] .bxcard>.btn{margin-left:auto;flex:none}body.touchui #panel[data-kind="library"] .bxcard .bxpic{width:40px;height:40px}
body.touchui #panel[data-kind="library"] :is(.bxcard,.cxcard) .nm{font-size:13.5px;line-height:1.2}
body.touchui #panel[data-kind="library"] :is(.bxcard,.cxcard) .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel[data-kind="library"] .cxcard .cxb{font-size:11.5px;line-height:1.25}body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard) .ds{-webkit-line-clamp:2}
body.touchui #panel[data-kind="library"] .cxcard{padding:5px 8px;gap:8px;margin:4px 0}body.touchui #panel[data-kind="library"] .cxcard .cxmob img{width:34px;height:34px}body.touchui #panel[data-kind="library"] .cxcard .cxmob figcaption{font-size:9.5px}
body.touchui #panel[data-kind="library"] .gxcard .gxsl{margin-top:2px;gap:1px 8px}body.touchui #panel[data-kind="library"] .gxcard .gxslots{display:flex;margin:0;font-size:10.5px;line-height:14px}body.touchui #panel[data-kind="library"] .gxcard .gxroll{display:block!important;margin:0;font-size:10.5px;line-height:14px}body.touchui #panel[data-kind="library"] .gxcard .gxslots .pip{width:10px;height:10px}
/* (v2.3.25, user request) Sigil Codex cards shorter: smaller sigil, one line of where it drops */
body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard){padding:4px 8px}body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard) .ds{-webkit-line-clamp:1}body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard)>.ico.img{width:32px;height:32px}body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard) .cxmob img{width:28px;height:28px}body.touchui #panel[data-kind="library"] .cxcard:not(.gxcard) .cxmob figcaption{display:none}body.touchui #panel[data-kind="library"] .cxcard .cxtop .gxprice,body.touchui #panel[data-kind="library"] .cxcard .cxtop .cxown{font-size:10.5px}
body.touchui #panel[data-kind="library"] .gxcard .gxsrcs{margin-top:4px;gap:3px}body.touchui #panel[data-kind="library"] .gxcard .gxsrc{padding:3px 8px;gap:8px;min-height:0}body.touchui #panel[data-kind="library"] .gxcard .gxsrc img{width:28px;height:28px}
body.touchui #panel[data-kind="library"] .gxcard .gxsrc .grow{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 6px;font-size:12.5px}body.touchui #panel[data-kind="library"] .gxcard .gxsrc .grow .ds{-webkit-line-clamp:1;flex:1 1 100%}body.touchui #panel[data-kind="library"] .gxcard .gxhead>.grow>.ds{display:block;-webkit-line-clamp:unset;overflow:visible}body.touchui #panel[data-kind="library"] .gxhint{font-size:11px;color:#ffe9a8;margin:-2px 0 4px}
/* (v2.3.31, user request) Guild Hall rows (contracts, bounties, the weekly gift) as short as the store's */
body.touchui #panel[data-kind="job"] .row{padding:4px 8px;margin:4px 0;gap:8px;min-height:0}body.touchui #panel[data-kind="job"] .row .cmi{width:32px;height:32px;border-radius:7px}body.touchui #panel[data-kind="job"] .row .cmi img{width:24px;height:24px}body.touchui #panel[data-kind="job"] .row .cmi b{font-size:9px;bottom:-4px}
body.touchui #panel[data-kind="job"] .row .nm{font-size:13.5px;line-height:1.2}body.touchui #panel[data-kind="job"] .row .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel[data-kind="job"] .row .btn.small{min-height:32px;padding:4px 12px}body.touchui #panel[data-kind="job"] .row.bty .ds{-webkit-line-clamp:2}
/* (v2.3.36, user request) the Forge: filters on the left without counts */
#panel.pftwo[data-kind="craft"] .pfl :is(.cxchip,.ftabs .cxchip,.gjrow button)>span{display:none}#panel.pftwo[data-kind="craft"] .pfl .gjrow,#panel.pftwo[data-kind="craft"] .pfl .ftabs{flex-wrap:wrap;gap:4px}#panel.pftwo[data-kind="craft"] .pfl .cxchip{padding:3px 8px;min-height:26px;font-size:11.5px}
/* (v2.3.32, user request) Alchemist rows shorter (and the Forge's, v2.3.36): smaller elixir, ingredients and button */
body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row{padding:5px 8px;margin:4px 0;gap:8px;min-height:0}body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row>.ico.img{width:32px;height:32px;border-radius:7px}
body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .nm{font-size:13.5px;line-height:1.2}body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .cms{margin-top:3px;gap:7px}body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .cmi{width:30px;height:30px;border-radius:7px}body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .cmi img{width:22px;height:22px}body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .cmi b{font-size:9px;bottom:-4px}
body.touchui #panel:is([data-kind="alchemy"],[data-kind="craft"]) .row .btn.small{min-height:32px;padding:4px 12px}
/* (v2.3.34, user request) Dye & Wardrobe sideways: the hero and the five tabs on the left, colours and the Buy bar on the right */
#panel.pftwo[data-kind="gemcut"] .pfl>.say{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12px}
#panel.pftwo[data-kind="gemcut"] .wardtop{flex-direction:row;align-items:flex-start;gap:8px;margin:4px 0}#panel.pftwo[data-kind="gemcut"] .wcv canvas{width:118px;height:130px}#panel.pftwo[data-kind="gemcut"] .wturn .btn{padding:3px 8px;min-height:30px}
#panel.pftwo[data-kind="gemcut"] .wtabs{grid-template-columns:1fr;gap:4px;flex:1;min-width:0}#panel.pftwo[data-kind="gemcut"] .wtab{padding:4px 8px;min-height:32px;font-size:12.5px;flex-direction:row;gap:6px}
#panel.pftwo[data-kind="gemcut"] .pfr{display:flex;flex-direction:column}#panel.pftwo[data-kind="gemcut"] .pfr>.ds{margin-top:2px}#panel.pftwo[data-kind="gemcut"] .wsws{grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:6px;margin:6px 0}
#panel.pftwo[data-kind="gemcut"] .wbar{margin:auto 0 0;padding:6px 8px}
/* (v2.3.35, user request) Brannoc the Smith: shorter rows */
body.touchui #panel[data-kind="smith"] .row{padding:4px 8px;margin:4px 0;gap:8px;min-height:0}body.touchui #panel[data-kind="smith"] .row>.ico.img{width:32px;height:32px;border-radius:7px}
body.touchui #panel[data-kind="smith"] .row .nm{font-size:13.5px;line-height:1.2}body.touchui #panel[data-kind="smith"] .row .ds{font-size:11px;line-height:1.25}body.touchui #panel[data-kind="smith"] .row .btn.small{min-height:32px;padding:4px 12px}
#panel.pftwo[data-kind="smith"] .pfl .row .ds{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}body.touchui #panel[data-kind="smith"] .arbox.oreno{font-size:11.5px;padding:6px 8px;margin:4px 0}body.touchui #panel[data-kind="smith"] h3{margin:8px 0 4px}body.touchui #panel[data-kind="smith"] .sub{margin:0 0 4px}
body.touchui #panel[data-kind="smith"] .row .cmi{width:30px;height:30px}body.touchui #panel[data-kind="smith"] .row .cmi img{width:22px;height:22px}
/* (v2.3.38, user request) Status sideways: one stat column on the left, shorter stat rows */
#panel.pftwo[data-kind="status"] .stgrid{display:block}#panel.pftwo[data-kind="status"] .pfr>.cbcol{margin-bottom:6px}#panel.pftwo[data-kind="status"] .st{padding:3px 8px;min-height:0;margin:3px 0}#panel.pftwo[data-kind="status"] .st .btn{min-height:30px}#panel.pftwo[data-kind="status"] .statauto{padding:6px 8px;margin-bottom:4px}
/* (v2.3.294, user request) sideways Stats: the stat list was squeezed into 38% while the right side had room to spare.
   Now the two sides share the width more evenly, the right side reaches the edge (only its first heading keeps clear of
   the ✕), and each stat row is compact: a narrower + and the short description beside it (two lines at most). */
#panel.pftwo[data-kind="status"]:not([hidden]){grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)!important;gap:0 16px!important}
#panel.pftwo[data-kind="status"]>.pfr{margin-right:4px!important}
#panel.pftwo[data-kind="status"] .pfr>.cbcol>h3:first-child{margin-right:44px}
#panel.pftwo[data-kind="status"] .st{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;column-gap:10px}
#panel.pftwo[data-kind="status"] .st>span.muted{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:11.5px!important;line-height:1.25}
#panel.pftwo[data-kind="status"] .st .btn{min-width:44px!important;width:44px!important;max-width:44px!important;padding:0!important}
/* (v2.3.39, user request) Achievements, Sigil album and Build guide sideways */
@media (orientation:landscape) and (max-height:520px){body.touchui #panel[data-kind="ach"] .achlist{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}body.touchui #panel[data-kind="ach"] .ach{padding:4px 8px;margin:0;min-height:0}body.touchui #panel[data-kind="ach"] .ach .nm{font-size:12.5px;line-height:1.2}body.touchui #panel[data-kind="ach"] .ach .ds{font-size:11px}body.touchui #panel[data-kind="ach"] .ach .abar{margin:3px 0 1px}
body.touchui #panel[data-kind="album"] .pfgrid2{display:grid;grid-template-columns:1fr 1fr;gap:0 10px;align-items:start}body.touchui #panel[data-kind="album"] .pfgrid2 .albgrid{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}body.touchui #panel[data-kind="album"] .pfgrid2 .albcell{font-size:11px;padding:5px 2px;gap:3px}body.touchui #panel[data-kind="album"] .pfgrid2 .albq{width:34px;height:34px;font-size:16px}body.touchui #panel[data-kind="album"] .pfgrid2 .albcell .ico{width:38px!important;height:38px!important}body.touchui #panel[data-kind="album"] .pfgrid2 .albcell .ico img{width:36px!important;height:36px!important}body.touchui #panel[data-kind="album"] .pfgrid2 .albhead .nm{font-size:15px}body.touchui #panel[data-kind="album"] .pfgrid2 .albhead .ds{font-size:12.5px}
body.touchui #panel[data-kind="buildguide"] .bgcard.bgtwo{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;align-items:start}body.touchui #panel[data-kind="buildguide"] .bgtwo .bgroute{margin:4px 0}body.touchui #panel[data-kind="buildguide"] .bgtwo .bgjob canvas,body.touchui #panel[data-kind="buildguide"] .bgtwo .bgjob img{max-height:96px}}
/* (v2.3.41, user request) store item pictures as big as the Library cards (42 px) when the list is on the right */
/* (v2.3.52, user request) the store's item pictures are 42px upright too */
body.touchui #panel[data-kind="shop"] .row>.ico{width:42px!important;height:42px!important;flex:0 0 42px}body.touchui #panel[data-kind="shop"] .row>.ico img,body.touchui #panel[data-kind="shop"] .row>.ico canvas{width:38px!important;height:38px!important}
/* (v2.3.56, user request) upright Library: every filter row open, compact: label on the same line, small chips, no counts */
body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow{display:flex;flex-direction:row;align-items:flex-start;gap:6px;margin:3px 0}body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow .cxlbl{flex:0 0 52px;width:52px;padding:6px 0 0;font-size:10px;line-height:1.1}body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow .cxchips{flex:1;min-width:0;gap:4px}body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow .cxchip{padding:2px 8px;min-height:26px;font-size:11.5px}body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow .cxchip>span{display:none}
/* (v2.3.78, user request) the long Ability row shows every ability, wrapped onto as many lines as it needs (it was two
   lines you had to swipe sideways, so most abilities were out of sight) */
body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow:has([data-act="cxab"],[data-act="gxab"]) .cxchips{display:flex;flex-wrap:wrap;overflow:visible;-webkit-mask-image:none;mask-image:none}body.touchui #panel[data-kind="library"]:not(.pftwo) .cxrow:has([data-act="cxab"],[data-act="gxab"]) .cxchip{white-space:nowrap}
/* (v2.3.56, user request) Library cards easier to read on phones: 42px pictures, bigger names and details */
body.touchui #panel[data-kind="library"] :is(.cxcard,.bxcard) .ico{width:42px!important;height:42px!important;flex:0 0 42px}body.touchui #panel[data-kind="library"] :is(.cxcard,.bxcard) .ico img,body.touchui #panel[data-kind="library"] :is(.cxcard,.bxcard) img.ico{width:42px!important;height:42px!important}body.touchui #panel[data-kind="library"] :is(.cxcard,.bxcard) .nm{font-size:15px!important;line-height:1.25}body.touchui #panel[data-kind="library"] :is(.cxcard,.bxcard) :is(.ds,.cxb){font-size:12.5px!important;line-height:1.35}body.touchui #panel[data-kind="library"] .cxcard .cxslot{font-size:12px!important}body.touchui #panel[data-kind="library"] .cxcard figure img,body.touchui #panel[data-kind="library"] .gxcard .gxsrc img,body.touchui #panel[data-kind="library"] .cxcard img:not(.ico){width:40px!important;height:40px!important}body.touchui #panel[data-kind="library"] .bxcard .bxpic{width:56px!important;height:56px!important}body.touchui #panel[data-kind="library"] .gxcard .pip{width:14px!important;height:14px!important}body.touchui #panel[data-kind="library"] .gxcard .gxsrc b{font-size:13.5px!important}
/* (v2.3.57, user request) Bestiary cards: bigger text and pictures */
body.touchui #panel[data-kind="library"] .bxcard{padding:8px 10px;gap:12px}body.touchui #panel[data-kind="library"] .bxcard .nm{font-size:17px!important;line-height:1.25}body.touchui #panel[data-kind="library"] .bxcard .nm .muted{font-size:14px}body.touchui #panel[data-kind="library"] .bxcard .ds{font-size:14px!important;line-height:1.4!important}body.touchui #panel[data-kind="library"] .bxcard .bxpic{width:64px!important;height:64px!important}body.touchui #panel[data-kind="library"] .bxcard .btn.small{font-size:14px;min-height:38px}
/* v2.3.44 (user request): every building, not only the store */
#panel.pftwo .pfr .row>.ico,#panel.pftwo[data-kind="fuse"] .pfl>.row>.ico{width:42px!important;height:42px!important;flex:0 0 42px}#panel.pftwo .pfr .row>.ico img,#panel.pftwo[data-kind="fuse"] .pfl>.row>.ico img,#panel.pftwo .pfr .row>.ico canvas,#panel.pftwo[data-kind="fuse"] .pfl>.row>.ico canvas{width:38px!important;height:38px!important}
/* (v2.3.45, user request) World map sideways: the map on the left (wider), the road list on the right; a tap on a square scrolls the list to it */
#panel.pftwo[data-kind="worldmap"]:not([hidden]){grid-template-columns:minmax(0,60%) minmax(0,1fr)}#panel.pftwo[data-kind="worldmap"] .pfr h3.warm{display:block;font-size:15px;line-height:1.25;margin:10px 0 4px}#panel.pftwo[data-kind="worldmap"] .pfr h3.warm .ds{font-size:11.5px;margin-left:6px}#panel.pftwo[data-kind="worldmap"] .pfr h3.warm::after{display:none}#panel.pftwo[data-kind="worldmap"] .pfl>.sub{font-size:11.5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
/* (v2.3.41, user request) Sigil Forge sideways: short chips and rows */
#panel.pftwo[data-kind="fuse"] .sigsort .btn.small{min-height:28px;padding:3px 10px;font-size:12px}#panel.pftwo[data-kind="fuse"] .sigsort .chips{gap:4px;margin:3px 0}#panel.pftwo[data-kind="fuse"] .pfl>.row{padding:4px 8px;margin:3px 0;min-height:0}#panel.pftwo[data-kind="fuse"] .pfl>.row .ds{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#panel.pftwo[data-kind="fuse"] .pfl>.row .btn{min-height:34px}#panel.pftwo[data-kind="fuse"] .pfl,#panel.pftwo[data-kind="fuse"] .pfl>.row .grow{min-width:0}
/* (v2.3.18, user request) storage rows (and the bag, v2.3.20) as short as the store's */
#panel:is([data-kind="storage"],[data-kind="items"]) .row .wtln{display:none!important}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row{padding:4px 8px;margin:4px 0;gap:8px;min-height:0}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .ico.img{width:32px;height:32px;border-radius:7px}
/* (v2.3.54, user request) bag pictures 42px like the store */
body.touchui #panel[data-kind="items"] .row .ico.img{width:42px!important;height:42px!important;flex:0 0 42px}body.touchui #panel[data-kind="items"] .row .ico.img img,body.touchui #panel[data-kind="items"] .row .ico.img canvas{width:38px!important;height:38px!important}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .nm{font-size:13.5px;line-height:1.2}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .ds{font-size:11px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .btn.small{min-height:32px;padding:4px 12px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .sigstrip{margin-top:2px;gap:2px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .sigslot{width:16px!important;height:16px!important;border-radius:4px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .sigslot img{width:14px!important;height:14px!important}
body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .iurow{flex-wrap:nowrap;overflow:hidden;max-height:19px;gap:2px;margin-top:2px}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .iup{width:18px;height:18px;flex:none}body.touchui #panel:is([data-kind="storage"],[data-kind="items"]) .row .iup img{width:16px;height:16px}`;document.head.appendChild(st);}
