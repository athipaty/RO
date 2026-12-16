"use strict";
/* ================= tabs from a window's sections (v2.3.465, user request: "make it fit and easier") =================
   Some windows are many sections one under another (the Guild Hall: contracts, the bounty board, loadouts,
   retraining), each added by its own file. Once every file has drawn its part, each <h3> becomes a tab at the top and
   only the chosen section shows, so the window fits on a phone. The choice is kept per window. Loaded last. */
const PTABS={kinds:['job'],on:{}};
{const _rp=refreshPanel;refreshPanel=function(){const r=_rp.apply(this,arguments);try{ptabsApply();}catch(e){}return r;};}
function ptabsApply(){if(!PTABS.kinds.includes(panelKind)||panel.hidden)return;
  const kids=[...panel.children],heads=kids.filter(e=>e.tagName==='H3');if(heads.length<2)return;
  panel.querySelectorAll(':scope>.ptabs').forEach(e=>e.remove());
  const label=hd=>hd.textContent.replace(/\s*\(.*$/,'').trim();
  const keys=heads.map(label);let cur=PTABS.on[panelKind];if(!keys.includes(cur))cur=keys[0];PTABS.on[panelKind]=cur;
  // walk the children: everything after a heading belongs to that heading's section
  let sec=null;for(const el of kids){if(el.tagName==='H3')sec=label(el);if(!sec)continue;el.classList.toggle('ptoff',sec!==cur);if(el.tagName==='H3')el.classList.add('pth');}
  const bar=document.createElement('div');bar.className='tabs ptabs';bar.setAttribute('role','tablist');
  bar.innerHTML=keys.map(k=>`<button class="btn small${k===cur?' on':''}" role="tab" aria-selected="${k===cur}" data-act="ptab" data-arg="${esc(k)}">${esc(k)}</button>`).join('');
  heads[0].before(bar);}
PANEL_ACTS.ptab=k=>{PTABS.on[panelKind]=k;sfx('click');refreshPanel();try{panel.scrollTop=0;}catch(e){}};
{const st=document.createElement('style');st.textContent=`
#panel .ptoff{display:none!important}
#panel h3.pth{display:none}
#panel .ptabs{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}`;document.head.appendChild(st);}
