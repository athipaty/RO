"use strict";
/* ================= the Grand Library: one short bar instead of rows of filters (v2.3.560, user request) =================
   On a phone the Library's filter rows (Type, Size, Element, Show, Slot, Ability, Source, Sort ...) took half the
   screen before the first card. Now every tab has the same short top:
     the title with the Sigil album button beside it, Oren's words on one line (tap to read them all),
     four short tabs on one line (Monsters · Sigils · Gear · Sets),
     a search box (a name or an ability: "SP", "Scarab") and a Filters button with how many filters are on,
     quick buttons (My level, Owned, Bosses, Not recorded) and one Sort button that opens its list,
     the picked filters as small chips (tap ✕ to take one off, or Clear all), and how many cards are shown.
   The filter rows themselves are the same buttons as before, folded into a box under the bar.
   It works on the window as drawn (refreshPanel), so each tab's own page is unchanged; choices stay remembered. */
const LB=(()=>{const d={q:{},quick:{},open:false,sort:false,say:false};try{const s=JSON.parse(localStorage.getItem('embervale.libbar')||'{}');if(s&&s.quick)d.quick=s.quick;}catch(e){}return d;})();
const lbSave=()=>{try{localStorage.setItem('embervale.libbar',JSON.stringify({quick:LB.quick}));}catch(e){}};
const lbT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const lbTab=()=>typeof CODEX!=='undefined'?CODEX.tab||'beast':'beast';
const LB_TABS={beast:['Monsters','มอนสเตอร์'],sig:['Sigils','ซิกิล'],gear:['Gear','อุปกรณ์'],rcsets:['Sets','ชุด']};
const LB_CARDS='.bxcard, .cxcard, .rcset';
// the quick buttons of each tab: [key, English, Thai, does a card pass]
const lbLv=()=>(typeof P!=='undefined'&&P&&P.lv)||1;
const LB_QUICK={
  beast:[['lv','My level','เลเวลฉัน',c=>Math.abs(+c.dataset.lv-lbLv())<=6],['boss','Bosses','บอส',c=>c.classList.contains('boss')],['new','Not recorded','ยังไม่บันทึก',c=>c.classList.contains('unseen')]],
  sig:[['lv','My level','เลเวลฉัน',c=>Math.abs(+c.dataset.lv-lbLv())<=10],['have','Owned','มีแล้ว',c=>c.classList.contains('have')]],
  gear:[['lv','My level','เลเวลฉัน',c=>+c.dataset.lv<=lbLv()&&+c.dataset.lv>=lbLv()-15],['have','Owned','มีแล้ว',c=>c.classList.contains('have')]],
  rcsets:[['lv','My level','เลเวลฉัน',c=>+c.dataset.lv<=lbLv()&&+c.dataset.lv>=lbLv()-15]]};
// a button's own words, without its count
const lbWords=b=>{const w=[...b.childNodes].filter(n=>n.nodeType===3||n.tagName==='I'||n.tagName==='B').map(n=>n.textContent).join('').replace(/\s+/g,' ').trim();return typeof thText==='function'?thText(w):w;};
function lbGroups(){const out={filters:[],sort:null};
  for(const row of panel.querySelectorAll('.cxrow')){const btns=[...row.querySelectorAll('button[data-act]')];if(!btns.length)continue;
    const lb=row.querySelector('.cxlbl'),g={el:row,label:lb?lb.textContent.trim():'',btns};
    if(/sort$/.test(btns[0].dataset.act))out.sort=g;else out.filters.push(g);}
  const rs=panel.querySelector('.rcsort');if(rs)out.sort={el:rs,label:'',btns:[...rs.querySelectorAll('button[data-act]')]};
  const ra=panel.querySelector('.rcabil');if(ra)out.filters.push({el:ra,label:lbT('Ability','ความสามารถ'),btns:[...ra.querySelectorAll('button[data-act]')]});
  return out;}
const lbOn=b=>b.classList.contains('on');
// the picked filters: every button that is on except each row's first one (All, or Sigils in the Show row)
function lbPicked(gs){const out=[];for(const g of gs.filters)g.btns.forEach((b,i)=>{if(i&&lbOn(b))out.push({g,b});});return out;}
// cards not drawn yet (long lists come in as you scroll) are drawn first when a search or a quick button needs them all
function lbAllCards(){if(typeof pfLists==='function'){let more=false;for(const l of pfLists()){const r=l._pfRest;if(r&&r.length){l.insertAdjacentHTML('beforeend',r.splice(0).join(''));more=true;}}if(more&&typeof pfPics==='function')pfPics();}
  return [...panel.querySelectorAll(LB_CARDS)];}
function lbFilter(){const tab=lbTab(),q=(LB.q[tab]||'').trim().toLowerCase(),qk=LB.quick[tab]||{},tests=(LB_QUICK[tab]||[]).filter(x=>qk[x[0]]).map(x=>x[3]);
  const busy=!!q||tests.length;let n=0;
  if(busy){for(const c of lbAllCards()){const ok=(!q||c.textContent.toLowerCase().includes(q))&&tests.every(f=>f(c));c.hidden=!ok;if(ok)n++;}}
  else{const cards=panel.querySelectorAll(LB_CARDS);cards.forEach(c=>{c.hidden=false;});n=cards.length;if(typeof pfLists==='function')for(const l of pfLists())n+=(l._pfRest||[]).length;}
  // a map-set heading with nothing left under it goes too
  for(const h of panel.querySelectorAll('.rcgrp')){let e=h.nextElementSibling,any=false;while(e&&!e.classList.contains('rcgrp')){if(e.matches(LB_CARDS)&&!e.hidden)any=true;e=e.nextElementSibling;}h.hidden=!any;}
  const cnt=panel.querySelector('.lbcnt');if(cnt)cnt.textContent=lbT(`${n} shown`,`พบ ${n} รายการ`);
  const go=panel.querySelector('.lbgo');if(go)go.textContent=lbT(`Show ${n}`,`แสดง ${n} รายการ`);
  let em=panel.querySelector('.lbempty');if(busy&&!n){if(!em){em=document.createElement('p');em.className='muted lbempty';em.textContent=lbT('Nothing matches. Try taking a filter off.','ไม่พบรายการ ลองเอาตัวกรองออกบางอัน');(panel.querySelector('.lbcnt')||panel).after(em);}}else if(em)em.remove();
  return n;}
function lbBuild(){if(panelKind!=='library'||!P)return;const tab=lbTab(),tabs=panel.querySelector('.cxtabs');if(!tabs||panel.querySelector('.lbbar'))return;
  panel.classList.add('lbon');
  // the title with the album button beside it
  const h2=panel.querySelector('h2'),alb=panel.querySelector('.albbtn');if(h2){const hd=document.createElement('div');hd.className='lbhd';h2.before(hd);hd.appendChild(h2);if(alb){alb.classList.add('lbalb');hd.appendChild(alb);}}
  const say=panel.querySelector('.say');if(say){say.classList.add('lbsay');say.classList.toggle('open',LB.say);}
  // four short tabs
  for(const b of tabs.querySelectorAll('button[data-arg]')){const n=LB_TABS[b.dataset.arg];if(n)b.textContent=lbT(n[0],n[1]);}
  // (sideways phones keep every filter row and the sort open on the left, as asked in v2.3.21: there is room)
  const side=panel.classList.contains('pftwo');
  const gs=lbGroups(),picked=lbPicked(gs),qk=LB.quick[tab]||{};if(side)gs.sort=null;
  const bar=document.createElement('div');bar.className='lbbar';
  bar.innerHTML=`<label class="lbsrch"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`+
    `<input type="search" class="lbq" id="lbq" enterkeyhint="search" autocomplete="off" placeholder="${esc(lbT('Search: name or ability','ค้นหา ชื่อ หรือ ความสามารถ'))}" aria-label="${esc(lbT('Search','ค้นหา'))}"></label>`+
    (gs.filters.length&&!side?`<button type="button" class="btn small lbfbtn${LB.open?' on':''}" data-lb="filters" aria-expanded="${LB.open}">${lbT('Filters','ตัวกรอง')}${picked.length?` <i>${picked.length}</i>`:''}</button>`:'');
  bar.querySelector('input').value=LB.q[tab]||'';
  const row=document.createElement('div');row.className='lbrow';
  const sortOn=gs.sort&&(gs.sort.btns.find(lbOn)||gs.sort.btns[0]);
  row.innerHTML=`<div class="lbqs">`+(LB_QUICK[tab]||[]).map(([k,en,th])=>`<button type="button" class="cxchip lbqc${qk[k]?' on':''}" aria-pressed="${!!qk[k]}" data-lb="quick" data-k="${k}">${lbT(en,th)}</button>`).join('')+`</div>`+
    (sortOn?`<button type="button" class="cxchip lbsortb" data-lb="sort" aria-expanded="${LB.sort}">${esc(lbT('Sort: ','เรียง: ')+lbWords(sortOn))} ▾</button>`:'');
  tabs.after(bar);bar.after(row);let at=row;
  if(gs.sort){const m=document.createElement('div');m.className='lbmenu';m.hidden=!LB.sort;gs.sort.btns.forEach(b=>m.appendChild(b));gs.sort.el.remove();row.appendChild(m);}
  if(gs.filters.length){const box=document.createElement('div');box.className='lbbox'+(side?' lbside':'');box.hidden=!LB.open&&!side;
    for(const g of gs.filters){if(!g.el.classList.contains('cxrow')){const w=document.createElement('div');w.className='cxrow';w.innerHTML=`<span class="cxlbl">${esc(g.label)}</span><div class="cxchips"></div>`;g.el.before(w);w.querySelector('.cxchips').appendChild(g.el);g.el=w;}box.appendChild(g.el);}
    const hint=panel.querySelector('.gxhint');if(hint)box.appendChild(hint);
    box.insertAdjacentHTML('beforeend',`<div class="lbboxf"><button type="button" class="btn small lbclr" data-lb="clear">${lbT('Clear','ล้าง')}</button><button type="button" class="btn small lbgo" data-lb="done"></button></div>`);
    at.after(box);at=box;}
  if(picked.length){const a=document.createElement('div');a.className='lbpick';
    a.innerHTML=picked.map(({b},i)=>`<button type="button" data-lb="unpick" data-i="${i}" aria-label="${esc(lbT('Remove ','เอาออก ')+lbWords(b))}">${esc(lbWords(b))} <b>✕</b></button>`).join('')+(picked.length>1?`<button type="button" class="lbclrall" data-lb="clear">${lbT('Clear all','ล้างทั้งหมด')}</button>`:'');
    a._picked=picked;at.after(a);at=a;}
  const cnt=document.createElement('div');cnt.className='lbcnt';at.after(cnt);
  // Sets, two columns: the sort and ability buttons first, the notes under them
  if(side&&tab==='rcsets'){const l=panel.querySelector('.pfl');if(l)l.querySelectorAll(':scope > .sub, :scope > .rcluck').forEach(e=>l.appendChild(e));}
  lbFilter();}
// Clear: every filter of this tab back to All (the sort stays)
function lbClear(){const tab=lbTab();
  if(tab==='beast')Object.assign(CODEX,{br:'all',bz:'all',be:'all',bs:'all'});
  else if(tab==='sig'){Object.assign(CODEX,{slot:'all',ab:'all',sgear:0});if(CODEX.sort==='best')CODEX.sort='lv';}
  else if(tab==='gear'){Object.assign(CODEX,{gslot:'all',gab:'all',gsrc:'all',gjob:'all'});if(/^stat|^chance/.test(CODEX.gsort||''))CODEX.gsort='lv';}
  else if(tab==='rcsets'&&typeof RCUI!=='undefined')RCUI.abil='all';
  LB.quick[tab]={};LB.q[tab]='';lbSave();if(typeof saveCodex==='function')saveCodex();refreshPanel();}
panel.addEventListener('click',ev=>{if(panelKind!=='library')return;const t=ev.target;
  const say=t.closest('.lbsay');if(say){LB.say=!LB.say;say.classList.toggle('open',LB.say);return;}
  const b=t.closest('[data-lb]');
  if(!b){// a sort picked from the menu closes it; a tap anywhere else closes it too
    if(LB.sort&&!t.closest('.lbmenu [data-act]')){const m=panel.querySelector('.lbmenu');if(m&&!t.closest('.lbmenu')){m.hidden=true;LB.sort=false;}}
    if(t.closest('.lbmenu [data-act]'))LB.sort=false;return;}
  const k=b.dataset.lb,tab=lbTab();if(typeof sfx==='function')sfx('click');
  if(k==='filters'||k==='done'){LB.open=k==='filters'?!LB.open:false;const box=panel.querySelector('.lbbox');if(box)box.hidden=!LB.open;const f=panel.querySelector('.lbfbtn');if(f){f.classList.toggle('on',LB.open);f.setAttribute('aria-expanded',LB.open);}
    if(k==='done'){const c=panel.querySelector('.lbcnt');if(c)c.scrollIntoView({block:'nearest'});}return;}
  if(k==='sort'){LB.sort=!LB.sort;const m=panel.querySelector('.lbmenu');if(m)m.hidden=!LB.sort;b.setAttribute('aria-expanded',LB.sort);return;}
  if(k==='quick'){const q=LB.quick[tab]=LB.quick[tab]||{};q[b.dataset.k]=!q[b.dataset.k];if(!q[b.dataset.k])delete q[b.dataset.k];lbSave();b.classList.toggle('on',!!q[b.dataset.k]);b.setAttribute('aria-pressed',!!q[b.dataset.k]);lbFilter();return;}
  if(k==='clear')return lbClear();
  if(k==='unpick'){const p=(b.parentNode._picked||[])[+b.dataset.i];if(!p)return;const{g,b:on}=p;(on.dataset.act==='gxab'?on:g.btns[0]).click();return;}});
// picking a sort closes the menu before the window is drawn again
panel.addEventListener('click',ev=>{if(panelKind==='library'&&ev.target.closest&&ev.target.closest('.lbmenu [data-act]'))LB.sort=false;},true);
panel.addEventListener('input',ev=>{if(panelKind!=='library'||!ev.target.classList.contains('lbq'))return;LB.q[lbTab()]=ev.target.value;lbFilter();});
panel.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.classList&&ev.target.classList.contains('lbq'))ev.target.blur();});
{const _rp=refreshPanel;refreshPanel=function(){
  // the search box keeps its place (and the keyboard) when the window is drawn again while you type
  const a=document.activeElement,typing=a&&a.id==='lbq',pos=typing?a.selectionStart:0;
  const r=_rp.apply(this,arguments);
  try{if(panelKind!=='library')panel.classList.remove('lbon');lbBuild();if(typing&&panelKind==='library'){const i=document.getElementById('lbq');if(i){i.focus();try{i.setSelectionRange(pos,pos);}catch(e){}}}}catch(e){}
  return r;};}
// a new visit starts with the box and the menu shut and an empty search
{const _op=openPanel;openPanel=function(k){if(k==='library'&&panelKind!=='library'){LB.open=false;LB.sort=false;LB.q={};}return _op.apply(this,arguments);};}
// a new tab: the box and the menu shut
if(typeof PANEL_ACTS!=='undefined'&&PANEL_ACTS.cxtab){const _t=PANEL_ACTS.cxtab;PANEL_ACTS.cxtab=function(){LB.open=false;LB.sort=false;return _t.apply(this,arguments);};}
// Thai for words in the Library cards that were still English
if(typeof TH_PAT!=='undefined'){const tw=s=>typeof thText==='function'?thText(s):s;
  TH_PAT.unshift(
    [/^([\d,]+) defeated · drops: (.+)$/,(m,n,d)=>`ล้มแล้ว ${n} · ดรอป: ${d}`],
    [/^([\d,]+) defeated · (\d+) more for full notes$/,(m,n,k)=>`ล้มแล้ว ${n} · อีก ${k} ตัวจะได้บันทึกเต็ม`],
    [/^(?=\d)(?:(\d+) in bag)?(?: · )?(?:(\d+) socketed)?$/,(m,a,b)=>[a?`ในกระเป๋า ${a}`:'',b?`ใส่อยู่ ${b}`:''].filter(Boolean).join(' · ')||m],
    [/^Equipment with (.+)$/,(m,x)=>`อุปกรณ์ที่ให้ ${tw(x)}`],
    [/^Most (.+)$/,(m,x)=>tw(x)!==x?`${tw(x)} มากสุด`:m]);}

{const st=document.createElement('style');st.textContent=`
#panel.lbon .lbhd{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-right:50px}
#panel.lbon .lbhd h2{flex:0 1 auto;width:auto;margin:0;padding-right:0!important;min-width:0}
#panel.lbon .lbhd .lbalb{margin:0 0 0 auto!important;flex:none}
#panel.lbon .lbhd .lbalb .btn{padding:4px 9px;font-size:13px;min-height:34px}
#panel.lbon .lbsay{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;margin:4px 0 6px}
#panel.lbon .lbsay.open{white-space:normal}
#panel.lbon .cxtabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
#panel.lbon .cxtabs .btn{white-space:nowrap;padding-left:4px;padding-right:4px;min-width:0;overflow:hidden;text-overflow:ellipsis}
#panel.lbon .lbbar{display:flex;gap:6px;margin:8px 0 6px;align-items:stretch}
#panel.lbon .lbsrch{flex:1;min-width:0;display:flex;align-items:center;gap:6px;background:rgba(0,0,0,.28);border:1px solid rgba(201,162,74,.45);border-radius:12px;padding:0 10px;color:#d8c49a}
#panel.lbon .lbq{flex:1;min-width:0;background:none!important;border:0!important;box-shadow:none!important;outline:none;color:#f6ead2;font:16px var(--ui,system-ui);min-height:40px;padding:0}
#panel.lbon .lbq::placeholder{color:#b9a27c}
#panel.lbon .lbsrch:focus-within{border-color:#f3c552}
#panel.lbon .lbfbtn{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:42px}
#panel.lbon .lbfbtn i{font-style:normal;background:#f3c552;color:#3a230f;border-radius:10px;padding:0 7px;font-size:12px;font-weight:700}
#panel.lbon .lbrow{display:flex;gap:6px;align-items:center;position:relative;margin:0 0 4px}
#panel.lbon .lbqs{display:flex;gap:6px;overflow-x:auto;flex:1;min-width:0;scrollbar-width:none;padding:1px 0}
#panel.lbon .lbqs::-webkit-scrollbar{display:none}
#panel.lbon .lbqc,#panel.lbon .lbsortb{flex:none;white-space:nowrap}
#panel.lbon .lbsortb{background:rgba(0,0,0,.28)}
#panel.lbon .lbmenu{position:absolute;right:0;top:calc(100% + 4px);z-index:6;display:flex;flex-direction:column;gap:2px;padding:5px;min-width:170px;
  background:#2e1c10;border:1px solid #e0a63a;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.55)}
#panel.lbon .lbmenu[hidden]{display:none}
#panel.lbon .lbmenu .cxchip,#panel.lbon .lbmenu .btn{justify-content:flex-start;text-align:left;border-radius:8px;width:100%;margin:0}
#panel.lbon .lbbox{background:rgba(0,0,0,.22);border:1px solid rgba(201,162,74,.4);border-radius:14px;padding:8px 10px;margin:4px 0 6px}
#panel.lbon .lbbox[hidden]{display:none}
#panel.lbon .lbbox.lbside{background:none;border:0;padding:0}#panel.lbon .lbbox.lbside .lbboxf{display:none}
#panel.lbon .lbbox .cxrow{margin:4px 0 8px}
#panel.lbon .lbboxf{display:flex;gap:8px;margin-top:6px;position:sticky;bottom:0;padding-top:6px;background:linear-gradient(transparent,rgba(40,24,12,.95) 30%)}
#panel.lbon .lbboxf .btn{flex:1;min-height:42px;margin:0}
#panel.lbon .lbgo{background:linear-gradient(#ffd977,#e0a63a)!important;color:#3a230f!important;border-color:#ffe39a!important}
#panel.lbon .lbpick{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 4px}
#panel.lbon .lbpick button{display:inline-flex;align-items:center;gap:5px;min-height:30px;padding:2px 10px;border-radius:14px;border:1px solid #e0a63a;background:rgba(224,166,58,.22);color:#fbe7bd;font:600 13px var(--ui,system-ui);cursor:pointer}
#panel.lbon .lbpick button b{color:#ffd977}
#panel.lbon .lbpick .lbclrall{background:none;border:0;color:#f3c552;text-decoration:underline}
#panel.lbon .lbcnt{color:#c9b08a;font-size:13px;margin:2px 0 4px}
/* (v2.3.696, user request) Sets, sideways and on computers: filters on the left and the sets on the right, like the other tabs */
#panel.lbon.pftwo .pfl .rcsort,#panel.lbon.pftwo .pfl .rcabil{display:flex;flex-wrap:wrap;gap:4px;margin:0}
#panel.lbon.pftwo .pfl :is(.rcsort,.rcabil) .btn{flex:none;margin:0;padding:3px 9px;min-height:30px;font-size:12px}
#panel.lbon.pftwo .pfl>:is(.sub,.rcluck){font-size:12px;line-height:1.4;margin:4px 0}
#panel.lbon.pftwo .lbhd{flex-wrap:nowrap;padding-right:0}#panel.lbon.pftwo .lbhd h2{white-space:nowrap}
#panel.lbon.pftwo .cxtabs{grid-template-columns:repeat(4,auto);gap:5px}#panel.lbon.pftwo .cxtabs .btn{font-size:12.5px;padding-left:3px;padding-right:3px}
#panel.lbon.pftwo .pfr>.rcgrp:first-child,#panel.lbon.pftwo .pfr>.rcset:first-child{margin-top:0}
#panel.lbon .lbempty{text-align:center;padding:18px 6px}
#panel.lbon .rcgrp[hidden],#panel.lbon [hidden].bxcard,#panel.lbon [hidden].cxcard,#panel.lbon [hidden].rcset{display:none!important}
`;document.head.appendChild(st);}
