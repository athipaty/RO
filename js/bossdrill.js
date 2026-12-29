"use strict";
/* ================= cutting sigil slots into boss gear (v2.3.762, owner's design and OK on the numbers) =================
   Boss gear drops with 1 to 3 slots (js/slotvar.js) and is forged with 2 (js/bosscraft.js). At Brannoc's anvil that boss's
   own marks and material cut one more, each one harder than the last, up to 4: the only way to a fourth slot.
   It never fails, and the sigils inside stay. The fourth also takes a Radiant sigil the player picks. */
const BD_MAX=4,BD_MARKS={gear:[5,10,25],relic:[8,15,40],world:[3,5,10]},BD_MAT=[10,20,40],BD_ONLY=[3,5,12],BD_GOLD=[50000,200000,1000000];
const BDUI={on:0,key:null,rad:null,arm:null,armT:0};
const bdN=e=>Array.isArray(e.s)?e.s.length:0;
// what the next slot of this piece costs (a piece without any slot pays the first price); null when it is full
function bdCost(e){const r=e&&BC_BY[e.id],n=e?bdN(e):0;if(!r||n>=BD_MAX)return null;const i=Math.max(0,n-1);
  return {r,n,marks:BD_MARKS[MOBS[r.boss].world?'world':r.relic?'relic':'gear'][i],mat:r.mat,mats:(r.only?BD_ONLY:BD_MAT)[i],gold:BD_GOLD[i],rad:n+1===BD_MAX};}
const bdRads=()=>P.inv.filter(e=>e.n>0&&ITEMS[e.id]&&ITEMS[e.id].type==='sigil'&&ITEMS[e.id].radiant);
const bdPay=c=>!!c&&bcMarks(c.r.boss)>=c.marks&&haveN(c.mat)>=c.mats&&P.gold>=c.gold;
function bdOwned(){const out=[];if(!P)return out;for(const k in P.eq||{}){const e=P.eq[k];if(e&&BC_BY[e.id])out.push({key:'eq:'+k,e,worn:true});}
  for(const e of P.inv)if(e&&e.uid!==undefined&&BC_BY[e.id])out.push({key:'inv:'+e.uid,e,worn:false});return out;}
const bdReady=()=>bdOwned().filter(o=>{const c=bdCost(o.e);return bdPay(c)&&(!c.rad||bdRads().length);}).length;
const bdDots=(n,next)=>`<span class="bddots" aria-label="${n}/${BD_MAX}">${Array.from({length:BD_MAX},(_,i)=>`<i class="${i<n?'on':i===n&&next?'nx':''}"></i>`).join('')}</span>`;

/* (owner request) where a Radiant sigil comes from: under the picker here (tap to show), and on every Radiant's own item card */
const bdRadWays=()=>`<div class="bdways" data-noi18n><b>${bcT('How to get a Radiant sigil','หา Radiant Sigil ได้จาก')}</b><ul>`+[
  bcT('Sigil Forge (Dorn, Aurelmark): 5 of the same sigil make its Radiant, 100%','โรงหลอมซิกิล (ช่างดอร์น เมือง Aurelmark): ซิกิลชนิดเดียวกัน 5 ใบ ได้แน่นอน 100%'),
  bcT(`Sigil Forge: fuse any 3 sigils, ${Math.round(fuseRadChance([])*100)}% chance`,`โรงหลอมซิกิล: หลอมซิกิล 3 ใบอะไรก็ได้ มีโอกาส ${Math.round(fuseRadChance([])*100)}%`),
  bcT(`Royal Palace (Aurelmark): trade ${PAL_SHOP.find(x=>x.id==='radiant').seals} Royal Seals`,`พระราชวังหลวง (Aurelmark): แลกด้วย Royal Seal ${PAL_SHOP.find(x=>x.id==='radiant').seals} อัน`),
  bcT('Daily login gift: day 7 in a row','ของขวัญล็อกอิน: วันที่ 7 ติดต่อกัน')].map(t=>`<li>${t}</li>`).join('')+`</ul></div>`;
{const _sc=showItemCard;showItemCard=function(id){const x=_sc.apply(this,arguments),it=ITEMS[id],c=document.getElementById('itemCard');
  if(it&&it.type==='sigil'&&it.radiant&&c&&!c.hidden){for(const e of c.querySelectorAll('.ds.muted'))if(/^(Not dropped by monsters|มอนสเตอร์ไม่ดรอป)/.test(e.textContent))e.remove();c.insertAdjacentHTML('beforeend',bdRadWays());}return x;};}

function bdHtml(){const L=bdOwned();let h=`<div class="smnote bcplus"><b>${bcT('✦ Cut more sigil slots into boss gear, up to 4','✦ เจาะช่องซิกิลเพิ่มให้ของบอส ได้ถึง 4 ช่อง')}</b></div>`+
    `<div class="smnote">${bcT('Uses the marks and materials of that same boss. It never fails and your sigils stay in.','ใช้ตราและวัตถุดิบของบอสตัวนั้น เจาะสำเร็จแน่นอน ซิกิลที่ใส่อยู่ไม่หาย')}${atSmithy()?'':' '+bcT('Visit the Smithy in Hearthvale to do it.','ต้องเจาะที่โรงตีเหล็กใน Hearthvale')}</div>`;
  h+=bcWhat(true);
  if(!L.length)return h+`<p class="muted">${bcT('You have no boss gear yet. Beat a boss for a drop, or forge a piece.','ยังไม่มีของบอส ลองล้มบอสเพื่อลุ้นดรอป หรือตีเองที่แท็บตีของ')}</p>`;
  if(!L.some(o=>o.key===BDUI.key))BDUI.key=(L.find(o=>bdPay(bdCost(o.e)))||L.find(o=>bdCost(o.e))||L[0]).key;
  h+=`<div class="bdgrid">`+L.map(o=>{const c=bdCost(o.e),ok=bdPay(c)&&(!c.rad||bdRads().length);return `<button class="bdtile${o.key===BDUI.key?' on':''}" data-act="bdpick" data-arg="${o.key}" aria-pressed="${o.key===BDUI.key}" title="${esc(itemName(o.e))}">${icon({id:o.e.id})}${bdDots(bdN(o.e))}${o.worn?`<em>${bcT('Worn','สวมอยู่')}</em>`:''}${ok?'<i class="fdot"></i>':''}</button>`;}).join('')+`</div>`;
  const o=L.find(x=>x.key===BDUI.key),e=o.e,c=bdCost(e),n=bdN(e);
  h+=`<div class="bdcard"><div class="bdtop"><span class="crpic" data-item="${e.id}">${icon({id:e.id})}</span><div class="grow"><div class="nm">${esc(itemName(e))}</div>${bdDots(n,true)}<div class="bdto">${c?bcT(`${n} → <b>${n+1} slots</b>`,`${n} → <b>${n+1} ช่อง</b>`):bcT('4 slots: the most there is','ครบ 4 ช่องแล้ว สูงสุด')}</div></div></div>`;
  if(!c)return h+`</div>`;
  const b=c.r.boss,have=bcMarks(b),pic=typeof mobPicURL==='function'?mobPicURL(b):'',mh=haveN(c.mat),R=bdRads();if(!R.some(x=>x.id===BDUI.rad))BDUI.rad=null;
  h+=`<div class="bcmk${have>=c.marks?' ok':''}">${pic?`<img src="${pic}" alt="">`:''}<div class="grow"><span>${esc(MOBS[b].name)}${bcWhere(MOBS[b])}</span><i><u style="width:${Math.min(100,have/c.marks*100)}%"></u></i></div><b>${bcT('Marks','ตรา')} ${Math.min(have,c.marks)}/${c.marks}</b></div>`+
    `<div class="cms"><span class="cmi ${mh>=c.mats?'ok':''}" data-item="${c.mat}" title="${esc(ITEMS[c.mat].name)}" aria-label="${esc(ITEMS[c.mat].name)}: ${Math.min(mh,c.mats)} / ${c.mats}" tabindex="0"><img src="${itemIconURL(c.mat)}" alt=""><b>${Math.min(mh,c.mats)}/${c.mats}</b></span><span class="cm ${P.gold>=c.gold?'ok':''}">${fmt(c.gold)} ${bcT('gold','โกลด์')}</span></div>`;
  if(c.rad)h+=`<div class="bdrad"><b>${bcT('Pick a Radiant sigil to use up','เลือก Radiant Sigil 1 ใบที่จะใช้ (ใช้แล้วหมดไป)')}</b>`+(R.length?`<div class="bdrads">${R.map(x=>`<button class="bdr${x.id===BDUI.rad?' on':''}" data-act="bdrad" data-arg="${x.id}" aria-pressed="${x.id===BDUI.rad}">${icon({id:x.id})}<span>${esc(ITEMS[x.id].name.replace(/ Sigil$/,''))}</span><em>×${x.n}</em></button>`).join('')}</div>`:`<div class="ds">${bcT('None in your bag yet.','ยังไม่มีในกระเป๋า')}</div>`)+`<button class="bdhow" data-act="bdhow" aria-expanded="${!!BDUI.how}">✦ ${bcT('Where do I get a Radiant?','หา Radiant ได้จากไหน?')} <i>${BDUI.how?'▲':'▼'}</i></button>`+(BDUI.how?bdRadWays():'')+`</div>`;
  const ok=bdPay(c)&&(!c.rad||!!BDUI.rad)&&atSmithy(),arm=ok&&BDUI.arm===o.key&&Date.now()<BDUI.armT;
  return h+`<button class="btn bdgo${arm?' bcarm':''}" data-act="bdcut" data-arg="${o.key}" ${ok?'':'disabled'}>${arm?bcT('Tap again to cut','แตะอีกครั้งเพื่อเจาะ'):bcT(`Cut slot ${n+1}`,`เจาะช่องที่ ${n+1}`)}</button></div>`;}

const bdTabs=()=>{const dot={1:bdReady()>0,2:tgReady()};return `<div class="bdtabs" data-noi18n role="tablist">`+[[0,bcT('Forge','ตีของ')],[1,bcT('Cut slots','เจาะช่อง')],[2,bcT('Sigil Tongs','หลอมคีม')]].map(([k,l])=>`<button class="btn small${BDUI.on===k?' on':''}" role="tab" aria-selected="${BDUI.on===k}" data-act="bdmode" data-arg="${k}">${l}${dot[k]?`<i class="fdot" title="${bcT('Ready','ทำได้แล้ว')}"></i>`:''}</button>`).join('')+`</div>`;};
{const _pc=PANELS.craft;PANELS.craft=()=>{let h=_pc();if(CRAFT.tab!=='boss')return h;const i=h.indexOf('<div class="sboard crboard bcboard"');if(i<0)return h;
  return h.slice(0,i)+bdTabs()+(BDUI.on?`<div class="sboard crboard bdboard" data-noi18n>${BDUI.on===2?tgHtml():bdHtml()}</div>`:h.slice(i));};}
const bdView=()=>{BDUI.arm=null;sfx('click');refreshPanel();};
PANEL_ACTS.bdmode=k=>{BDUI.on=+k||0;bdView();};
PANEL_ACTS.bdhow=()=>{BDUI.how=!BDUI.how;sfx('click');refreshPanel();}; // a tap shows it, another hides it
PANEL_ACTS.bdpick=k=>{BDUI.key=k;BDUI.rad=null;bdView();};
PANEL_ACTS.bdrad=id=>{BDUI.rad=BDUI.rad===id?null:id;bdView();};
/* a slot takes a while to earn: cutting asks for a second tap, and everything is checked again then */
PANEL_ACTS.bdcut=key=>{if(!P||P.dead)return;const o=bdOwned().find(x=>x.key===key),c=o&&bdCost(o.e);if(!c)return;const e=o.e;
  if(!atSmithy()){addLog(bcT('Brannoc cuts the slot at his anvil. Visit the Smithy in Hearthvale.','ต้องเจาะที่ทั่งของบรานน็อค ไปที่โรงตีเหล็กใน Hearthvale'),'l-bad');return;}
  if(typeof soHeld==='function'&&soHeld()){addLog(bcT('Finish your trade or close your shop first.','จบการแลกเปลี่ยนหรือปิดร้านก่อน'),'l-bad');return;}
  const rad=c.rad?bdRads().find(x=>x.id===BDUI.rad):null;if(!bdPay(c)||(c.rad&&!rad)){refreshPanel();return;}
  if(BDUI.arm!==key||Date.now()>=BDUI.armT){BDUI.arm=key;BDUI.armT=Date.now()+4000;sfx('click');refreshPanel();setTimeout(()=>{if(BDUI.arm===key&&Date.now()>=BDUI.armT){BDUI.arm=null;if(!panel.hidden&&bcOpen())refreshPanel();}},4100);return;}
  BDUI.arm=null;P.bossMk[c.r.boss]=bcMarks(c.r.boss)-c.marks;takeItem(c.mat,c.mats);if(rad)takeItem(rad.id,1);P.gold-=c.gold;BDUI.rad=null;
  if(!Array.isArray(e.s))e.s=[];e.s.push(null);const n=e.s.length;
  sfx(n===BD_MAX?'fanfare':'rare');fx.push({k:'ring',x:P.x,y:P.y,r:46,col:'#ffcf6a',t0:now,dur:.7});floatT(P.x,P.y-60,bcT(`◆ ${n} slots!`,`◆ ${n} ช่อง!`),'#ffcf6a',17);
  addLog(bcT(`◆ Brannoc cut a new slot: ${ITEMS[e.id].name} now has ${n} sigil slots.`,`◆ เจาะสำเร็จ: ${ITEMS[e.id].name} มีช่องซิกิล ${n} ช่องแล้ว`),'l-rare');save();refreshPanel();};

{const st=document.createElement('style');st.textContent=`
#panel .bdtabs{display:flex;gap:6px;margin:10px 0 8px}#panel .bdtabs .btn{position:relative;flex:1;min-height:40px;font-size:14px}
#panel .bdboard{display:block!important;padding:10px!important}
#panel .bddots{display:inline-flex;gap:4px;vertical-align:middle}#panel .bddots i{width:10px;height:10px;transform:rotate(45deg);border-radius:2px;border:1.5px solid #8a5a2a;box-sizing:border-box}#panel .bddots i.on{background:#ffcf4a}#panel .bddots i.nx{border-style:dashed;border-color:#2f7a2a;background:rgba(80,180,80,.28)}
#panel .bdgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:7px;margin:8px 0 10px}
#panel .bdtile{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;margin:0;padding:7px 3px 8px;cursor:pointer;color:#3a2410;font:inherit;background:linear-gradient(#fff6dc,#f1dfb2);border:2px solid #8a5a2a;border-radius:10px}
#panel .bdtile.on{box-shadow:0 0 0 3px #ffd060}#panel .bdtile em{position:absolute;top:2px;left:3px;padding:0 5px;border-radius:7px;background:#2a5a7a;color:#fff;font:700 9.5px/15px var(--ui)}
#panel .bdcard{padding:12px;color:#3a2410;background:linear-gradient(#fff6dc,#f1dfb2);border:2px solid #8a5a2a;border-radius:12px;box-shadow:inset 0 1px 0 #fffaf0,0 2px 0 #2a1708}
#panel .bdtop{display:flex;align-items:center;gap:12px;margin-bottom:8px}#panel .bdtop .nm{font-size:16px;font-weight:800;line-height:1.4;color:#3a2410}#panel .bdto{margin-top:3px;font-size:14px;line-height:1.5}#panel .bdto b{color:#1e6a2a}
#panel .bdcard .cms{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:10px 0}
#panel .bdcard .cm{padding:3px 12px;border:1.5px solid #b98a4a;border-radius:14px;background:#fff3d0;color:#8a2a1a;font-size:13.5px;font-weight:800}#panel .bdcard .cm.ok{border-color:#4a9a5a;background:#e2f4da;color:#1e6a2a}
#panel .bdrad{margin:8px 0;padding:8px;border-radius:9px;background:rgba(90,50,16,.13);font-size:13px;line-height:1.5}#panel .bdrad .ds{color:#5a3a1a}
#panel .bdrads{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;margin-top:6px;max-height:210px;overflow:auto;padding:3px}
#panel .bdr{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;margin:0;padding:6px 3px;cursor:pointer;color:#3a2410;font:700 11.5px/1.4 var(--ui);background:#fff8e2;border:2px solid #b98a4a;border-radius:9px}#panel .bdr.on{border-color:#2f7a2a;box-shadow:0 0 0 2px #7ad07a}#panel .bdr em{position:absolute;top:2px;right:5px;font-style:normal}
#panel .bdhow{display:block;width:100%;min-height:40px;margin:8px 0 0;padding:6px 10px;cursor:pointer;color:#6a3a00;font:800 13px/1.5 var(--ui);background:#ffe9a8;border:1.5px solid #d9a028;border-radius:9px}#panel .bdhow i{font-style:normal;font-size:10px}
#panel .bdways{margin-top:8px;font-size:12.5px;line-height:1.55;color:#4a2c12}#itemCard .bdways{margin-top:10px;font-size:13px;line-height:1.55}:is(#panel,#itemCard) .bdways ul{margin:3px 0 0;padding-left:18px}:is(#panel,#itemCard) .bdways li{margin:2px 0}
#panel .bdgo{display:block;width:100%;min-height:46px;font-size:15px}#panel .bdgo:not(:disabled):not(.bcarm){background:linear-gradient(#ffe08a,#e8a020)!important;color:#3a2008!important;border-color:#8a5a1a!important;text-shadow:none!important}#panel .bdgo.bcarm{background:linear-gradient(#8ade8a,#3f9a4a)!important;color:#0e2c12!important}`;document.head.appendChild(st);}
