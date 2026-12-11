"use strict";
/* ================= look and feel =================
   1. Rarity frames: every item picture in a window (bag, shops, storage, cart, craft, cards) gets a border and a soft
      glow in its rarity colour, so uncommon, rare, sigil and legendary items stand out at a glance.
   2. New region card: the first time you step into a region, a card shows it was discovered, its level range and
      pictures of the monsters that live there (with their level). Any tap puts it away (and still reaches the game); it goes by itself after 6 seconds. */

/* ---- 1. rarity frames ---- */
if(typeof icon==='function'){const _icP=icon;icon=function(it){const h=_icP.apply(this,arguments);try{const id=typeof itemIdOf==='function'?itemIdOf(it):it&&it.id;
    const r=id&&typeof rarityOf==='function'?rarityOf(id):0;if(r>0&&h.indexOf('class="ico img"')>=0)return h.replace('class="ico img"',`class="ico img r${r}"`);}catch(e){}return h;};}

/* ---- 2. new region card ---- */
const ZONE_BLURB={meadow:'Gentle hills and slow monsters. A good place to learn to fight.',woods:'Old trees, wolves in packs and stairs down into the caverns.',
  dunes:'Hot sand, scarabs and the dead that drift on the wind.',crypt:'Ember and bone. The Ashen Warlord waits at the bottom.',frost:'Snow, ice and the strongest monsters in Sigilheart.',
  deep1:'Dark tunnels under the woods. Bring light, or at least potions.',deep2:'Crystals and stone crabs, deeper down.',deep3:'The Gloomcap King rules the deepest cave.',
  capital:'The capital: the royal market, the gemcutter, the library and the royal forge.',town:'Your home town, safe from monsters.'};
function regionCard(id,first){const D=ZONES[id];if(!D)return;if(first===undefined)first=true;let el=document.getElementById('zoneCard');
  if(!el){el=document.createElement('div');el.id='zoneCard';el.setAttribute('role','status');document.body.appendChild(el);
    // taps go through it to the game (a monster under it can still be hit); any tap also puts it away
    addEventListener('pointerdown',()=>{if(el.classList.contains('show'))setTimeout(()=>el.classList.remove('show'),150);},true);}
  const kinds=[];for(const [m] of D.mobs||[]){const d=MOBS[m];if(d&&!kinds.some(k=>k.id===m))kinds.push(d);}kinds.sort((a,b)=>(a.boss?1:0)-(b.boss?1:0)||a.lv-b.lv);
  const pics=kinds.slice(0,6).map(d=>`<span class="zcm${d.boss?' boss':''}" title="${esc(d.name)}">${typeof mobPicURL==='function'?`<img src="${mobPicURL(d.id)}" alt="">`:''}<b>Lv ${d.lv}</b></span>`).join('');
  el.classList.add('zc2');el.classList.toggle('zcnew',!!first);el.innerHTML=(first?`<div class="zck">New region discovered</div>`:'')+`<div class="zch"><span class="zcn">${esc(D.name)}</span><span class="zcl">${esc(D.lvl||'')}</span></div>`+(ZONE_BLURB[id]?`<div class="zcb">${esc(ZONE_BLURB[id])}</div>`:'')+(pics?`<div class="zcp">${pics}</div>`:'');
  el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(regionCard.t);regionCard.t=setTimeout(()=>el.classList.remove('show'),6000);
  if(first&&typeof sfx==='function')try{sfx('rare');}catch(e){}}
// (v2.3.296, user request) the card shows every time you enter a region (it used to be the first visit only), small and
// see-through, in place of the big name banner; "New region discovered" and the chime stay for the first visit
let zcEntering=false;
{const _ezP=enterZone;enterZone=function(id){const first=P&&Array.isArray(P.visited)&&!P.visited.includes(id)&&ZONES[id]&&!ZONES[id].safe;
  zcEntering=true;let r;try{r=_ezP.apply(this,arguments);}finally{zcEntering=false;}
  // the card for the map you just left gives way at once (it is out of date), so the new map's card is not held in the queue
  try{const zc=document.getElementById('zoneCard');if(zc&&zc.classList.contains('show')){zc.classList.remove('show');if(typeof CALM==='object')CALM.busyUntil=Math.min(CALM.busyUntil,Date.now());}}catch(e){}
  try{if(running&&ZONES[id])setTimeout(()=>{if(zoneId===id)regionCard(id,first);},first?700:300);}catch(e){}return r;};}
{const _sbZ=showBanner;showBanner=function(a,b,big){if(zcEntering&&!big&&Z&&Z.D&&a===Z.D.name)return;return _sbZ.apply(this,arguments);};}
(()=>{const st=document.createElement('style');st.textContent=`
html body #zoneCard.zc2{top:max(76px,calc(env(safe-area-inset-top) + 76px));width:auto;min-width:200px;max-width:min(340px,calc(100vw - 32px));padding:7px 14px 8px;border-radius:14px;
  background:linear-gradient(180deg,rgba(20,24,36,.62),rgba(12,15,22,.5));border:1px solid rgba(255,207,90,.32);box-shadow:0 6px 18px rgba(0,0,0,.28);
  text-shadow:0 1px 2px rgba(0,0,0,.85);transform:translate(-50%,-8px);opacity:0;transition:opacity .3s ease,transform .3s ease}
html body #zoneCard.zc2.show{opacity:1;transform:translate(-50%,0)}
html body #zoneCard.zc2 .zck{font-size:9.5px;letter-spacing:1.6px;margin-bottom:1px}
html body #zoneCard.zc2 .zch{display:flex;align-items:baseline;justify-content:center;gap:8px;flex-wrap:wrap}
html body #zoneCard.zc2 .zcn{font-size:19px;margin:0;line-height:1.15}html body #zoneCard.zc2 .zcl{font-size:11.5px;color:#c8d4e2}
html body #zoneCard.zc2 .zcb{font-size:11.5px;margin:2px 0 0;color:#e2d8c0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #zoneCard.zc2 .zcp{display:flex;flex-wrap:nowrap;gap:4px;margin-top:5px;justify-content:center}
html body #zoneCard.zc2 .zcm{width:auto;padding:1px 3px 0;border-radius:8px;background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.1)}
html body #zoneCard.zc2 .zcm img{width:24px;height:24px}html body #zoneCard.zc2 .zcm b{font-size:8.5px;line-height:1.1}
html body.touchui #zoneCard.zc2{top:max(64px,calc(env(safe-area-inset-top) + 64px))}
@media (orientation:portrait){html body.touchui #zoneCard.zc2{top:max(132px,calc(env(safe-area-inset-top) + 132px),24vh)}}`;document.head.appendChild(st);})();

if(typeof TH!=='undefined')Object.assign(TH,{'New region discovered':'ค้นพบดินแดนใหม่',
  'Gentle hills and slow monsters. A good place to learn to fight.':'เนินเขาอ่อนโยนและมอนสเตอร์เชื่องช้า ที่ฝึกต่อสู้ชั้นดี',
  'Old trees, wolves in packs and stairs down into the caverns.':'ต้นไม้เก่าแก่ หมาป่าเป็นฝูง และบันไดลงสู่ถ้ำ',
  'Hot sand, scarabs and the dead that drift on the wind.':'ทรายร้อน แมลงปีกแข็ง และวิญญาณที่ล่องลอยตามลม',
  'Ember and bone. The Ashen Warlord waits at the bottom.':'ถ่านไฟและกระดูก ขุนศึกเถ้าถ่านรออยู่ชั้นล่างสุด',
  'Snow, ice and the strongest monsters in Sigilheart.':'หิมะ น้ำแข็ง และมอนสเตอร์ที่แข็งแกร่งที่สุดใน Sigilheart',
  'Dark tunnels under the woods. Bring light, or at least potions.':'อุโมงค์มืดใต้ป่า พกแสงไฟไป หรืออย่างน้อยก็ยา',
  'Crystals and stone crabs, deeper down.':'คริสตัลและปูหิน ลึกลงไปอีก','The Gloomcap King rules the deepest cave.':'ราชาเห็ดมืดครองถ้ำที่ลึกที่สุด'});
