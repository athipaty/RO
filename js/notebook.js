"use strict";
/* ================= the notebook: the Grand Library from anywhere, and a list of what you are looking for =================
   (v2.3.807, asked for on the feedback board) "a wiki to check anywhere, no running to an NPC and then forgetting".
   The ☰ menu has a Notebook button that opens the Library's window wherever you stand (Oren keeps his). Every sigil and
   piece of gear in it, and every item card, has a 📌 button: pinned items stay at the top of the window with who drops them,
   on which map and how often, and how many you have.
   (owner request) The book is earned: Oren gives it, free and for good, once you have defeated NB_KINDS different kinds of
   monster (every kind already defeated counts). Until then the menu button wears a lock and opens a page with how far you
   are; reading at Oren's stays free for everyone. P.book = when it was given. P.pins, saved with the hero, up to NB_MAX. Looks only: no numbers change. */
const NB_MAX=12,NB={open:true};
try{NB.open=localStorage.getItem('embervale.nbopen')!=='0';}catch(e){}
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('pins','book');
const nbT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
const nbName=id=>typeof thText==='function'?thText(ITEMS[id].name):ITEMS[id].name;
const nbPins=()=>P&&Array.isArray(P.pins)?P.pins.filter(id=>typeof id==='string'&&ITEMS[id]):[];
const nbOn=id=>nbPins().includes(id);
function nbBtn(id){if(!P||!P.book)return '';const on=nbOn(id);return `<button type="button" class="nbpin${on?' on':''}" data-nb="${esc(id)}" data-noi18n aria-pressed="${on}" aria-label="${esc(nbT('Pin','ปักหมุด')+' '+nbName(id))}">📌</button>`;}
function nbToggle(id){if(!P||!P.book||!ITEMS[id])return;const l=nbPins();const i=l.indexOf(id);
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
  if(!P.book){const q=document.createElement('div');q.className='nbbox nbq nbslim';q.setAttribute('data-noi18n','');q.innerHTML=nbQuest(true);tabs.before(q);return;}
  const l=nbPins(),d=document.createElement('div');d.className='nbbox';d.setAttribute('data-noi18n','');
  d.innerHTML=l.length?`<button type="button" class="nbhd" data-nbx="fold" aria-expanded="${NB.open}">📌 ${nbT('Looking for','กำลังหา')} <b>${l.length}</b><span>${NB.open?'▴':'▾'}</span></button>`+(NB.open?`<div class="nblist">`+l.map(id=>{const n=nbHave(id),ic=typeof itemIconURL==='function'?itemIconURL(id):'';
      return `<div class="nbrow"><button type="button" class="nbgo" data-nbx="card" data-id="${esc(id)}">${ic?`<img src="${ic}" alt="">`:''}<span class="nbtx"><span class="nbnm" style="color:${rarityCol(id)}">${esc(nbName(id))}${n?` <i>✓ ${nbT('have','มี')} ${n}</i>`:''}</span><span class="nbwh">${nbWhere(id)}</span></span></button><button type="button" class="nbx" data-nb="${esc(id)}" aria-label="${esc(nbT('Unpin','เอาหมุดออก')+' '+nbName(id))}">✕</button></div>`;}).join('')+`</div>`:'')
    :`<div class="nbtip">${nbT('Tap 📌 on anything you are looking for and it stays up here.','แตะ 📌 ที่ของที่กำลังหา แล้วจะเก็บไว้ตรงนี้ให้')}</div>`;
  tabs.before(d);}
// away from Oren the window is your notebook: its own title, and none of his words
const nbByOren=()=>{const o=Z&&Z.npcs&&Z.npcs.find(n=>n.role==='library');return !!o&&Math.hypot(o.x-P.x,o.y-P.y)<TILE*8;};
{const _rpN=refreshPanel;refreshPanel=function(){const r=_rpN.apply(this,arguments);try{if(panelKind==='library'&&P){
  if(!nbByOren()&&P.book){const h=panel.querySelector('h2');if(h){h.setAttribute('data-noi18n','');h.textContent=nbT('Notebook','สมุดความรู้');}const s=panel.querySelector('.say');if(s)s.remove();}
  nbStrip();}}catch(e){}return r;};}
{const _shN=showItemCard;showItemCard=function(id){const r=_shN.apply(this,arguments);try{const c=document.getElementById('itemCard'),h=c&&!c.hidden&&c.querySelector('.ichead');
  if(h&&P&&P.book&&ITEMS[id]&&!c.querySelector('.nbpin'))h.insertAdjacentHTML('afterend',nbBtn(id).replace('📌</button>',`📌 <span class="nbw">${nbWord(nbOn(id))}</span></button>`).replace('class="nbpin','class="btn small nbpin nbwide'));}catch(e){}return r;};}
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-nb],[data-nbx]');if(!t)return;ev.stopPropagation();
  if(t.dataset.nb)return nbToggle(t.dataset.nb);
  if(t.dataset.nbx==='fold'){NB.open=!NB.open;try{localStorage.setItem('embervale.nbopen',NB.open?'1':'0');}catch(e){}if(typeof sfx==='function')sfx('click');nbStrip();return;}
  if(t.dataset.nbx==='take')return void nbTake();
  if(t.dataset.nbx==='way'){if(typeof sfx==='function')sfx('click');return tdShowWay({zone:'capital',npc:'Librarian Oren',text:nbT('Librarian Oren, the Grand Library','Oren ที่หอสมุดใหญ่')});}
  if(t.dataset.nbx==='card')showItemCard(t.dataset.id);},true);
/* ---- earning it ---- */
const NB_KINDS=15,nbKinds=()=>Object.keys(codexKills()).filter(id=>MOBS[id]&&codexKills()[id]>0);
function nbQuest(atOren){const k=nbKinds(),n=Math.min(k.length,NB_KINDS),ok=n>=NB_KINDS;
  // at Oren's it is one slim line, so the list below keeps its place
  if(atOren)return `<div class="nbqo"><div class="nbqh"><b>📖 ${nbT("The Traveller's Notebook",'สมุดของนักเดินทาง')}</b><span>${n}/${NB_KINDS}</span></div><p>${ok?nbT('"You have earned it. Take it with you."','"เจ้าเห็นโลกมามากพอแล้ว เอาไปเถิด"'):nbT(`${NB_KINDS-n} more kinds of monster and it is yours`,`ปราบมอนอีก ${NB_KINDS-n} ชนิด รับไปอ่านได้ทุกที่`)}</p></div>${ok?`<button type="button" class="btn nbtake" data-nbx="take">${nbT('Take it','รับสมุด')}</button>`:''}`;
  return `<div class="nbqh"><b>📖 ${nbT("The Traveller's Notebook",'สมุดของนักเดินทาง')}</b><span>${n}/${NB_KINDS}</span></div><div class="nbbar"><i style="width:${n/NB_KINDS*100}%"></i></div>`+
    `<p>${ok?nbT('All done! Go and see Librarian Oren in Aurelmark to get your notebook.','ครบแล้ว! ไปรับสมุดกับ Oren ที่หอสมุดใหญ่ใน Aurelmark')
      :nbT(`Defeat ${NB_KINDS} different kinds of monster, one of each is enough, and Oren gives you a notebook to read anywhere.`,`ปราบมอนสเตอร์ให้ครบ ${NB_KINDS} ชนิด ชนิดละ 1 ตัวก็พอ แล้ว Oren จะให้สมุดไว้เปิดอ่านได้ทุกที่`)}</p>`;}
PANELS.book=()=>{const k=nbKinds().slice(-NB_KINDS),ok=k.length>=NB_KINDS;
  return `<div data-noi18n><h2>${nbT('Notebook','สมุดความรู้')} 🔒</h2><div class="nbbox nbq">${nbQuest(false)}</div><div class="nbslots">`+
    Array.from({length:NB_KINDS},(_,i)=>k[i]?`<span class="on" title="${esc(MOBS[k[i]].name)}"><img src="${mobPicURL(k[i])}" alt="${esc(MOBS[k[i]].name)}"></span>`:'<span>?</span>').join('')+`</div>`+
    `<h3>${nbT('What it does','ได้อะไรบ้าง')}</h3><ul class="nbul"><li>${nbT('Look up monsters, sigils and gear on any map','ค้นหามอนสเตอร์ ซิกิล และอุปกรณ์ได้ทุกแผนที่')}</li><li>${nbT('Pin 📌 what you are looking for, with who drops it and where','ปักหมุด 📌 ของที่กำลังหา ดูได้ว่าดรอปจากตัวไหน แผนที่ไหน')}</li></ul>`+
    `<p class="ds">${nbT('Until then you can read all of it for free at the Grand Library.','ระหว่างนี้ไปอ่านที่หอสมุดใหญ่กับ Oren ได้ฟรี')}</p>`+
    `<button type="button" class="btn${ok?' nbtake':''}" data-nbx="way">➤ ${nbT('Show the way to Oren','นำทางไปหา Oren')}</button></div>`;};
function nbTake(){if(!P||P.book||nbKinds().length<NB_KINDS||!nbByOren())return false;P.book=Date.now();nbLock();if(typeof sfx==='function')sfx('fanfare');
  plToast(nbT('You got the Notebook!','ได้สมุดความรู้แล้ว!'),nbT('Open it any time from the ☰ menu','เปิดได้ทุกที่จากเมนู ☰'));try{save(true);}catch(e){}refreshPanel();return true;}
function nbLock(){const b=document.getElementById('mBook');if(b)b.classList.toggle('nblock',!(P&&P.book));}
{const _swN=startWith;startWith=function(){const r=_swN.apply(this,arguments);nbLock();return r;};}
// the kind that completes the count says so once
{const _qkN=questKill;questKill=function(id){const n=P&&!P.book?nbKinds().length:NB_KINDS,r=_qkN.apply(this,arguments);try{if(n<NB_KINDS&&nbKinds().length>=NB_KINDS)plToast(nbT(`${NB_KINDS} kinds of monster defeated!`,`ปราบครบ ${NB_KINDS} ชนิดแล้ว!`),nbT('Librarian Oren in Aurelmark has a notebook for you','Oren ที่หอสมุดใหญ่ใน Aurelmark มีสมุดให้คุณ'));}catch(e){}return r;};}
// and Oren wears the "ready" mark
{const _nmN=npcMark;npcMark=function(n){if(n&&n.role==='library'&&P&&!P.book&&nbKinds().length>=NB_KINDS)return 'ready';return _nmN.apply(this,arguments);};}
// the menu button, before Settings (js/menusheet.js puts it in its group on phones)
(()=>{const m=document.getElementById('menu');if(!m||document.getElementById('mBook'))return;const b=document.createElement('button');b.className='dk';b.id='mBook';b.type='button';b.setAttribute('data-noi18n','');
  b.title=nbT('Notebook: monsters, sigils and gear','สมุดความรู้: มอนสเตอร์ ซิกิล และอุปกรณ์');b.innerHTML=`<i>▤</i><span>${nbT('Notebook','สมุดความรู้')}</span>`;
  b.addEventListener('click',()=>{if(typeof sfx==='function')sfx('click');togglePanel(P&&P.book?'library':'book');});const set=m.querySelector('.dk[data-open="settings"]');
  // on a phone the menu is already in its groups by now: into Adventure, and into the old order for when the screen grows
  if(set&&set.parentNode===m)m.insertBefore(b,set);
  else if(typeof MS!=='undefined'&&MS.on&&MS.groups){b.querySelector('i').dataset.em=MS_ICON.mBook;MS.groups[1].querySelector('.mgb').appendChild(b);const k=MS.orig.findIndex(x=>x.dataset&&x.dataset.open==='settings');MS.orig.splice(k<0?MS.orig.length:k,0,b);}
  else m.appendChild(b);})();
(()=>{const st=document.createElement('style');st.textContent=`
.nbpin{flex:none;width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.18);font-size:16px;line-height:1;padding:0;filter:grayscale(1);opacity:.55;cursor:pointer}
.nbpin.on{filter:none;opacity:1;border-color:#ffd24a;background:rgba(255,210,74,.2)}
#itemCard .nbpin.nbwide{width:auto;height:auto;min-height:34px;padding:4px 12px;margin:8px 0 0;font-size:13px;opacity:1;filter:none}
.nbbox{margin:6px 0 8px;border-radius:12px;border:1px solid rgba(255,210,74,.4);background:rgba(255,210,74,.08);overflow:hidden}
.dk#mBook{position:relative}.dk#mBook.nblock::after{content:'🔒';position:absolute;right:4px;top:3px;font-size:12px;line-height:1}
.nbslim{display:flex;align-items:center;gap:10px;padding:5px 10px!important}.nbslim .nbqo{flex:1;min-width:0}.nbslim p{font-size:12px!important;line-height:1.25!important}.nbslim .btn.nbtake{margin:0;white-space:nowrap}
.nbq{padding:9px 12px 10px}.nbqh{display:flex;justify-content:space-between;gap:8px;font-size:14px;color:#ffe7a0}.nbqh span{font-weight:700}.nbbar{height:8px;border-radius:99px;background:rgba(0,0,0,.35);margin:6px 0;overflow:hidden}.nbbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#f0b040,#ffe08a)}
.nbq p{margin:0;font-size:13px;line-height:1.4;color:#eadfc4}.btn.nbtake{margin-top:8px;background:linear-gradient(#ffe9a0,#e8b040)!important;color:#3a2408!important;font-weight:700}
.nbslots{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:8px 0;max-width:420px}.nbslots span{display:flex;align-items:center;justify-content:center;height:54px;border-radius:10px;border:1px dashed rgba(255,255,255,.2);background:rgba(0,0,0,.2);color:rgba(255,255,255,.3);font-size:18px}.nbslots .on{border:1px solid rgba(255,210,74,.5);background:rgba(255,210,74,.1)}.nbslots img{width:44px;height:44px;object-fit:contain}
.nbul{margin:4px 0 8px;padding-left:20px;font-size:13px;line-height:1.5}
.nbtip{padding:8px 10px;font-size:12.5px;line-height:1.35;color:#eadfc4}
.nbhd{display:flex;align-items:center;gap:6px;width:100%;min-height:36px;padding:4px 12px;background:none;border:0;color:#ffe7a0;font:inherit;font-weight:700;font-size:14px;cursor:pointer;text-align:left}.nbhd>span{margin-left:auto}
.nblist{max-height:min(34vh,240px);overflow-y:auto;overscroll-behavior:contain}
.nbrow{display:flex;align-items:center;border-top:1px solid rgba(255,255,255,.08)}
.nbgo{flex:1;min-width:0;display:flex;align-items:center;gap:9px;padding:6px 4px 6px 10px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.nbgo img{width:32px;height:32px;object-fit:contain;flex:none}
.nbtx{min-width:0;display:flex;flex-direction:column;gap:1px}.nbnm{font-weight:700;font-size:13.5px;line-height:1.25}.nbnm i{font-style:normal;font-weight:600;font-size:11.5px;color:#9fe0a8;white-space:nowrap}.nbwh{font-size:12px;line-height:1.3;color:#e2d8c0}.nbwh b{color:#ffe08a}
.nbx{flex:none;width:40px;height:40px;background:none;border:0;color:#cbbfa6;font-size:15px;cursor:pointer}`;document.head.appendChild(st);})();
