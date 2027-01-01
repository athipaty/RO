"use strict";
/* ================= a stable for five companions (v2.3.824, owner request: pet idea 2) =================
   P.pet is still the one companion that walks with you, helps and gives its bonus: nothing about that changes.
   P.pets holds the others at rest (up to four): each keeps its name, level, bond and happiness, and does not get hungry.
   Swapping starts the newcomer's helping move from its full wait, so changing back and forth in a fight gains nothing.
   Saved with the hero; the server needs nothing new. */
const PET_MAX=5;
SAVE_EXTRA.push('pets');
const psT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
function petRest(){if(!P)return[];if(!Array.isArray(P.pets))P.pets=[];return P.pets;}
const petCount=()=>(P&&P.pet&&petOk(P.pet)?1:0)+petRest().filter(petOk).length;
const petRoom=()=>petCount()<PET_MAX;
const petHave=k=>!!(P&&(P.pet&&P.pet.k===k||petRest().some(p=>petOk(p)&&p.k===k)));
// a newly tamed one: it walks with you if nobody does yet, else it goes to the stable. True when it went to the stable
function petAdd(p){if(!(P.pet&&petOk(P.pet))){P.pet=p;PETW.me=null;return false;}
  p.out=false;petRest().push(p);if(typeof achData==='function')achData().c.tame++;return true;} // js/achieve.js only sees the first one
function petSwap(i){const L=petRest(),b=L[i];if(!petOk(b)||P.dead)return false;const a=P.pet;
  if(a&&petOk(a)){a.out=false;L[i]=a;}else L.splice(i,1);
  b.out=b.happy>0;P.pet=b;PETW.me=null;PETW.arm=false;
  if(window.PL){PL.fetch=null;PL.idle=0;PL.cd=Math.max(PL.cd,PL_MOVE[b.k].cd);}
  S=computeStats();sfx('pop');
  if(b.out){fx.push({k:'ring',x:P.x-30,y:P.y+16,r:26,col:'#ff9ad0',t0:now,dur:.5});addLog(psT(`${petName(b)} comes out to walk with you.`,`${petName(b)} ออกมาเดินกับคุณแล้ว`),'l-good');}
  else addLog(psT(`${petName(b)} is too hungry to come out. Feed it first.`,`${petName(b)} หิวเกินไปจนออกมาไม่ได้ ให้อาหารก่อน`),'l-bad');
  save();return true;}
PANEL_ACTS.petswap=i=>{if(petSwap(+i))refreshPanel();};
// saying goodbye to the one beside you: the next one in the stable takes its place
{const _pr=PANEL_ACTS.petrelease;PANEL_ACTS.petrelease=function(){const r=_pr.apply(this,arguments);const i=petRest().findIndex(petOk);if(!P.pet&&i>=0&&petSwap(i))refreshPanel();return r;};}
function psRow(p,i){const h=Math.round(p.happy||0),lv=Math.max(1,Math.floor(+p.lv||1)),pic=typeof mobPicURL==='function'?mobPicURL(p.k):'',bn=Math.max(0,Math.min(5,Math.floor(+p.bond||0))),
  b=bn&&typeof bondTxt==='function'?bondTxt(bondB(PETS[p.k].b,bn)):PETS[p.k].txt;
  return `<div class="row psrow">${pic?`<img class="stbpet" src="${pic}" alt="">`:''}<div class="grow"><div class="nm">${esc(petName(p))} <small>Lv ${lv}</small></div><div class="ds">${esc(b)} · <span class="${h<PET_FOND?'pslow':''}">♥ ${h}</span></div></div>`+
    `<button class="btn small" data-act="petswap" data-arg="${i}" aria-label="${esc(psT('Swap to ','สลับเป็น ')+petName(p))}">${psT('Swap','สลับ')}</button></div>`;}
function psBox(){const L=petRest(),n=petCount(),free=PET_MAX-n;
  return `<h3>${psT('Stable','คอกสัตว์เลี้ยง')} · ${n}/${PET_MAX}</h3><div class="sub">${psT('One walks with you; the others rest here and do not get hungry.','พาเดินได้ทีละตัว ตัวที่พักอยู่ในคอกจะไม่หิว')}</div>`+
    L.map((p,i)=>petOk(p)?psRow(p,i):'').join('')+
    (free>0?`<div class="psfree">＋ ${psT(`Room for ${free} more: use a Taming Charm`,`เลี้ยงเพิ่มได้อีก ${free} ตัว โดยใช้ Taming Charm`)}</div>`:'');}
{const _pp=PANELS.pet;PANELS.pet=function(){const h=_pp.apply(this,arguments);if(!(P.pet&&petOk(P.pet)))return h;
  const i=h.indexOf(`<h3>${psT('Pet guide','คู่มือสัตว์เลี้ยง')}`);return i>=0?h.slice(0,i)+psBox()+h.slice(i):h+psBox();};}
{const st=document.createElement('style');st.textContent=`#panel .row.psrow{padding:7px 10px!important;gap:10px}.psrow .nm small{opacity:.75;font-weight:600}.psrow .pslow{color:var(--warn)}
.psfree{margin:6px 0 10px;padding:9px 10px;border:1px dashed rgba(255,154,208,.45);border-radius:10px;font-size:12px;opacity:.85;text-align:center}`;document.head.appendChild(st);}
