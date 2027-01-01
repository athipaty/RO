"use strict";
/* ================= six more companions, petting, feeding by itself, things to wear (v2.3.825, owner request: pet ideas 3, 4, 6, 7) =================
   New kinds from the higher maps: the same size of bonus (+2 in all) and the same helping moves as the first nine, never stronger.
   Petting is a trick like the others. Feeding by itself (P.petAuto, off at first) gives one Pet Snack from the bag at happiness 55.
   Things to wear (PET_ACC, js/petlook.js) are bought once with gold (P.petAcc; the second tap counts after 0.6 s, js/clickguard.js) and change no number; each pet keeps its own (pet.ac)
   and everyone nearby sees it (pt.ac). */
SAVE_EXTRA.push('petAuto','petAcc');
Object.assign(PETS,{
  prismmoth:{b:{luk:2},txt:'+2 LUK'},
  glasslynx:{b:{agi:1,dex:1},txt:'+1 AGI, +1 DEX'},
  gloamstag:{b:{vit:1,int:1},txt:'+1 VIT, +1 INT'},
  frostbeak:{b:{def:2,maxsp:20},txt:'+2 DEF, +20 Max SP'},
  magmahound:{b:{str:1,vit:1},txt:'+1 STR, +1 VIT'},
  starshard:{b:{int:1,luk:1},txt:'+1 INT, +1 LUK'},
});
Object.assign(PL_MOVE,{
  prismmoth:{n:'Prism Dust',th:'ละอองปริซึม',cd:14,kind:'slow',col:'#c8b0f4'},
  glasslynx:{n:'Glass Claw',th:'กรงเล็บแก้ว',cd:9,kind:'hit',k:.14,col:'#b8f0ff'},
  gloamstag:{n:'Dusk Mend',th:'แสงสนธยารักษา',cd:18,kind:'heal',col:'#c8b8ec'},
  frostbeak:{n:'Snow Peck',th:'จิกหิมะ',cd:13,kind:'frost',k:.06,col:'#bfeeff'},
  magmahound:{n:'Ember Howl',th:'หอนเปลวเพลิง',cd:28,kind:'howl',col:'#ff9a4a'},
  starshard:{n:'Star Sip',th:'จิบแสงดาว',cd:16,kind:'sp',col:'#e8c8ff'},
});
Object.assign(PL_FAV,{prismmoth:'nectar',glasslynx:'eelskin',gloamstag:'nightbloom',frostbeak:'crabclaw',magmahound:'bone',starshard:'stardust'});
TMG_WHAT.luk=['More luck: crits and rare finds','โชคดีขึ้น ช่วยเรื่องคริติคอล'];
ITEMS.tamecharm.desc='Use on a worn-down monster that can be tamed (the pet window lists them). The weaker it is, the better the odds.';

/* ---- feeding by itself ---- */
const PET_AUTO_AT=55;let petAutoT=0;
function petAutoTick(){if(!P||!P.petAuto||!petOut()||P.pet.happy>PET_AUTO_AT||!invFind('petsnack'))return false;if(!feedPet())return false;takeItem('petsnack');save();if(typeof panelKind!=='undefined'&&panelKind==='pet')refreshPanel();return true;}
{const _nt=netTick;netTick=function(){_nt.apply(this,arguments);if(P&&now-petAutoT>1||now<petAutoT){petAutoT=now;try{petAutoTick();}catch(e){}}};}
PANEL_ACTS.petauto=()=>{P.petAuto=!P.petAuto;save();petAutoTick();refreshPanel();};

/* ---- things to wear ---- */
const petOwn=()=>Array.isArray(P.petAcc)?P.petAcc:(P.petAcc=[]);
PANEL_ACTS.petwear=id=>{const A=PET_ACC[id],p=P.pet;if(!A||!petOk(p))return;const own=petOwn();
  if(!own.includes(id)){if(P.gold<A.g)return;if(PETW.buy!==id){PETW.buy=id;refreshPanel();return;}P.gold-=A.g;own.push(id);p.ac=id;sfx('rare');addLog(psT(`You bought the ${A.n} for your companions.`,`ซื้อ${A.th}ให้สัตว์เลี้ยงแล้ว`),'l-good');}
  else{if(p.ac===id)delete p.ac;else p.ac=id;sfx('click');}
  PETW.buy=null;const w=PETW.me;if(w)w.heart=now;save();refreshPanel();};
function petWearBox(){const p=P.pet,own=petOwn(),lv=Math.floor(+p.lv||1);
  return `<h3>${psT('Dress up','แต่งตัว')}</h3><div class="sub">${psT('Looks only. Buy once, and any of your pets can wear it. Everyone nearby sees it.','เปลี่ยนแค่หน้าตา ซื้อครั้งเดียวใส่ได้ทุกตัว และคนรอบข้างเห็นด้วย')}</div><div class="pwg">`+
    Object.entries(PET_ACC).map(([id,A])=>{const has=own.includes(id),on=p.ac===id&&has,ask=PETW.buy===id&&!has;
      return `<button class="pwi${on?' on':''}" data-act="petwear" data-arg="${id}" ${has||P.gold>=A.g?'':'disabled'} aria-pressed="${on}"><img src="${petPicURL(p.k,lv,id)}" alt=""><b>${esc(psT(A.n,A.th))}</b><small>${on?psT('Wearing','ใส่อยู่'):has?psT('Wear','แตะเพื่อใส่'):ask?psT('Tap again to buy','แตะอีกครั้งเพื่อซื้อ'):fmt(A.g)+' '+psT('gold','โกลด์')}</small></button>`;}).join('')+`</div>`;}
{const _pp=PANELS.pet;PANELS.pet=function(){let h=_pp.apply(this,arguments);const p=P.pet;if(!(p&&petOk(p)))return h;
  h=h.replace(/(<button class="btn small" data-act="petout">)/,`<button class="btn small${P.petAuto?' on':''}" data-act="petauto" aria-pressed="${!!P.petAuto}">${psT('Auto feed','ให้อาหารเอง')}: ${P.petAuto?psT('On','เปิด'):psT('Off','ปิด')}</button>$1`);
  h=h.replace('<button class="btn small" data-act="pettrick" data-arg="sit"',`<button class="btn small" data-act="pettrick" data-arg="pat" ${p.out?'':'disabled'}>${psT('Pet it','ลูบหัว')}</button>$&`);
  const lv=Math.floor(+p.lv||1);
  if(lv<10)h=h.replace('<div class="sub plmove">',`<div class="sub">${psT(`It grows a new shape at Lv ${lv<5?5:10}.`,`รูปร่างจะเปลี่ยนตอน Lv ${lv<5?5:10}`)}</div>$&`);
  const i=h.indexOf(`<h3>${psT('Pet guide','คู่มือสัตว์เลี้ยง')}`); // last: the buttons above have moved it
  return i>=0?h.slice(0,i)+petWearBox()+h.slice(i):h+petWearBox();};}
{const _c=PANEL_CLOSE.pet;PANEL_CLOSE.pet=function(){PETW.buy=null;return _c&&_c.apply(this,arguments);};}
{const _pp=petPresence;petPresence=function(){const o=_pp.apply(this,arguments);if(o&&P.pet.ac&&PET_ACC[P.pet.ac])o.ac=P.pet.ac;return o;};}
{const _pr=petRead;petRead=function(v){const o=_pr.apply(this,arguments);if(o&&typeof v.ac==='string'&&Object.prototype.hasOwnProperty.call(PET_ACC,v.ac))o.ac=v.ac;return o;};}
{const st=document.createElement('style');st.textContent=`.pwg{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px;margin:6px 0 10px}
.pwi{display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 4px 7px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:inherit;font:inherit;cursor:pointer;min-height:44px}
.pwi img{width:62px;height:62px}.pwi b{font-size:12px}.pwi small{font-size:11px;opacity:.8}.pwi.on{border-color:#ff9ad0;background:rgba(255,154,208,.15)}.pwi:disabled{opacity:.5;cursor:default}
#panel .btn.small.on{border-color:#9be08a;color:#c8f5b8}`;document.head.appendChild(st);}
