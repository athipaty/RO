"use strict";
/* ================= the notebook: the Grand Library from anywhere, and a list of what you are looking for =================
   (v2.3.807, asked for on the feedback board) "a wiki to check anywhere, no running to an NPC and then forgetting".
   The ☰ menu has a Notebook button that opens the Library's window wherever you stand (Oren keeps his). Every sigil and
   piece of gear in it, and every item card, has a 📌 button: pinned items stay at the top of the window with who drops them,
   on which map and how often, and how many you have. P.pins, saved with the hero, up to NB_MAX. Looks only: no numbers change. */
const NB_MAX=12,NB={open:true};
try{NB.open=localStorage.getItem('embervale.nbopen')!=='0';}catch(e){}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('pins');
const nbT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const nbName=id=>typeof thText==='function'?thText(ITEMS[id].name):ITEMS[id].name;
const nbPins=()=>P&&Array.isArray(P.pins)?P.pins.filter(id=>typeof id==='string'&&ITEMS[id]):[];
const nbOn=id=>nbPins().includes(id);
function nbBtn(id){const on=nbOn(id);return `<button type="button" class="nbpin${on?' on':''}" data-nb="${esc(id)}" data-noi18n aria-pressed="${on}" aria-label="${esc(nbT('Pin','ปักหมุด')+' '+nbName(id))}">📌</button>`;}
function nbToggle(id){if(!P||!ITEMS[id])return;const l=nbPins();const i=l.indexOf(id);
  if(i>=0)l.splice(i,1);else if(l.length>=NB_MAX){if(typeof plToast==="function")plToast(nbT(`Up to ${NB_MAX} pins`,`ปักหมุดได้ ${NB_MAX} อย่าง`),nbT('Take one off first','เอาอันเก่าออกก่อน'));return;}
  else l.push(id);
  P.pins=l;if(typeof sfx==='function')sfx('click');try{save(true);}catch(e){}
  for(const b of document.querySelectorAll('.nbpin'))if(b.dataset.nb===id){const on=l.includes(id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const w=b.querySelector('.nbw');if(w)w.textContent=nbWord(on);}
  nbStrip();}
const nbWord=on=>on?nbT('Pinned','ปักหมุดแล้ว'):nbT('Pin','ปักหมุด');
function nbHave(id){if(ITEMS[id].type==='sigil'){const o=codexOwned(id);return o.loose+o.sock;}return gearOwned0(id);}
// where to get it, on one line: the best monster first
function nbWhere(id){const it=ITEMS[id],kk=codexKills(),src=itemDropSources(id).filter(x=>!x.m.world||kk[x.m.id]);
  if(src.length){const {m,ch}=src[0],wh=itemMobWhere(m).split(', ')[0];return esc([m.name+' Lv '+m.lv,wh].filter(Boolean).join(' · '))+` <b>${pctTxt(ch)}</b>`+(src.length>1?` <span class="muted">${nbT(`+${src.length-1} more`,`และอีก ${src.length-1} ตัว`)}</span>`:'');}
  if(typeof SHOP!=='undefined'&&SHOP.includes(id))return nbT('General Store · ','ร้านค้าทั่วไป · ')+fmt(it.price||0)+nbT(' gold',' โกลด์');
  if(typeof ROYAL_SHOP!=='undefined'&&ROYAL_SHOP.includes(id))return nbT('Aurel Market · ','ตลาดออเรล · ')+fmt(it.price||0)+nbT(' gold',' โกลด์');
  if(it.rcSet||(typeof FORGES!=='undefined'&&FORGES.some(r=>r[0]===id)))return nbT('Forged at the Smithy','ทำที่โรงตีเหล็ก');
  if(it.radiant)return nbT('Fused at the Sigil Forge','หลอมที่โรงหลอมซิกิล');
  return nbT('Tap for how to get it','แตะเพื่อดูวิธีหา');}
// the list at the top of the window, above the tabs
function nbStrip(){if(panelKind!=='library'||!P)return;const old=panel.querySelector('.nbbox'),tabs=panel.querySelector('.cxtabs');if(old)old.remove();if(!tabs)return;
  const l=nbPins(),d=document.createElement('div');d.className='nbbox';d.setAttribute('data-noi18n','');
  d.innerHTML=l.length?`<button type="button" class="nbhd" data-nbx="fold" aria-expanded="${NB.open}">📌 ${nbT('Looking for','กำลังหา')} <b>${l.length}</b><span>${NB.open?'▴':'▾'}</span></button>`+(NB.open?`<div class="nblist">`+l.map(id=>{const n=nbHave(id),ic=typeof itemIconURL==='function'?itemIconURL(id):'';
      return `<div class="nbrow"><button type="button" class="nbgo" data-nbx="card" data-id="${esc(id)}">${ic?`<img src="${ic}" alt="">`:''}<span class="nbtx"><span class="nbnm" style="color:${rarityCol(id)}">${esc(nbName(id))}${n?` <i>✓ ${nbT('have','มี')} ${n}</i>`:''}</span><span class="nbwh">${nbWhere(id)}</span></span></button><button type="button" class="nbx" data-nb="${esc(id)}" aria-label="${esc(nbT('Unpin','เอาหมุดออก')+' '+nbName(id))}">✕</button></div>`;}).join('')+`</div>`:'')
    :`<div class="nbtip">${nbT('Tap 📌 on anything you are looking for and it stays up here.','แตะ 📌 ที่ของที่กำลังหา แล้วจะเก็บไว้ตรงนี้ให้')}</div>`;
  tabs.before(d);}
// away from Oren the window is your notebook: its own title, and none of his words
const nbByOren=()=>{const o=Z&&Z.npcs&&Z.npcs.find(n=>n.role==='library');return !!o&&Math.hypot(o.x-P.x,o.y-P.y)<TILE*8;};
{const _rpN=refreshPanel;refreshPanel=function(){const r=_rpN.apply(this,arguments);try{if(panelKind==='library'&&P){
  if(!nbByOren()){const h=panel.querySelector('h2');if(h){h.setAttribute('data-noi18n','');h.textContent=nbT('Notebook','สมุดความรู้');}const s=panel.querySelector('.say');if(s)s.remove();}
  nbStrip();}}catch(e){}return r;};}
{const _shN=showItemCard;showItemCard=function(id){const r=_shN.apply(this,arguments);try{const c=document.getElementById('itemCard'),h=c&&!c.hidden&&c.querySelector('.ichead');
  if(h&&P&&ITEMS[id]&&!c.querySelector('.nbpin'))h.insertAdjacentHTML('afterend',nbBtn(id).replace('📌</button>',`📌 <span class="nbw">${nbWord(nbOn(id))}</span></button>`).replace('class="nbpin','class="btn small nbpin nbwide'));}catch(e){}return r;};}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-nb],[data-nbx]');if(!t)return;ev.stopPropagation();
  if(t.dataset.nb)return nbToggle(t.dataset.nb);
  if(t.dataset.nbx==='fold'){NB.open=!NB.open;try{localStorage.setItem('embervale.nbopen',NB.open?'1':'0');}catch(e){}if(typeof sfx==='function')sfx('click');nbStrip();return;}
  if(t.dataset.nbx==='card')showItemCard(t.dataset.id);},true);
// the menu button, before Settings (js/menusheet.js puts it in its group on phones)
(()=>{const m=document.getElementById('menu');if(!m||document.getElementById('mBook'))return;const b=document.createElement('button');b.className='dk';b.id='mBook';b.type='button';b.setAttribute('data-noi18n','');
  b.title=nbT('Notebook: monsters, sigils and gear','สมุดความรู้: มอนสเตอร์ ซิกิล และอุปกรณ์');b.innerHTML=`<i>▤</i><span>${nbT('Notebook','สมุดความรู้')}</span>`;
  b.addEventListener('click',()=>{if(typeof sfx==='function')sfx('click');togglePanel('library');});const set=m.querySelector('.dk[data-open="settings"]');
  // on a phone the menu is already in its groups by now: into Adventure, and into the old order for when the screen grows
  if(set&&set.parentNode===m)m.insertBefore(b,set);
  else if(typeof MS!=='undefined'&&MS.on&&MS.groups){b.querySelector('i').dataset.em=MS_ICON.mBook;MS.groups[1].querySelector('.mgb').appendChild(b);const k=MS.orig.findIndex(x=>x.dataset&&x.dataset.open==='settings');MS.orig.splice(k<0?MS.orig.length:k,0,b);}
  else m.appendChild(b);})();
(()=>{const st=document.createElement('style');st.textContent=`
.nbpin{flex:none;width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.18);font-size:16px;line-height:1;padding:0;filter:grayscale(1);opacity:.55;cursor:pointer}
.nbpin.on{filter:none;opacity:1;border-color:#ffd24a;background:rgba(255,210,74,.2)}
#itemCard .nbpin.nbwide{width:auto;height:auto;min-height:34px;padding:4px 12px;margin:8px 0 0;font-size:13px;opacity:1;filter:none}
.nbbox{margin:6px 0 8px;border-radius:12px;border:1px solid rgba(255,210,74,.4);background:rgba(255,210,74,.08);overflow:hidden}
.nbtip{padding:8px 10px;font-size:12.5px;line-height:1.35;color:#eadfc4}
.nbhd{display:flex;align-items:center;gap:6px;width:100%;min-height:36px;padding:4px 12px;background:none;border:0;color:#ffe7a0;font:inherit;font-weight:700;font-size:14px;cursor:pointer;text-align:left}.nbhd>span{margin-left:auto}
.nblist{max-height:min(34vh,240px);overflow-y:auto;overscroll-behavior:contain}
.nbrow{display:flex;align-items:center;border-top:1px solid rgba(255,255,255,.08)}
.nbgo{flex:1;min-width:0;display:flex;align-items:center;gap:9px;padding:6px 4px 6px 10px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.nbgo img{width:32px;height:32px;object-fit:contain;flex:none}
.nbtx{min-width:0;display:flex;flex-direction:column;gap:1px}.nbnm{font-weight:700;font-size:13.5px;line-height:1.25}.nbnm i{font-style:normal;font-weight:600;font-size:11.5px;color:#9fe0a8;white-space:nowrap}.nbwh{font-size:12px;line-height:1.3;color:#e2d8c0}.nbwh b{color:#ffe08a}
.nbx{flex:none;width:40px;height:40px;background:none;border:0;color:#cbbfa6;font-size:15px;cursor:pointer}`;document.head.appendChild(st);})();
