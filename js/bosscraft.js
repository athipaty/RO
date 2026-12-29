"use strict";
/* ================= boss crafting (v2.3.758, player note + user request) =================
   Every boss with gear of its own leaves one Boss Mark each time you help beat it. Enough marks, plus that boss's
   material, ore and gold, and Brannoc forges the piece: 8 marks for a usual one, 20 for a 10% relic, 5 for a world boss.
   (v2.3.762, owner OK) a forged piece always has two sigil slots; js/bossdrill.js cuts more, up to 4. Drops stay exactly as they were. Marks are a count on the hero (P.bossMk): no bag slot, no weight, no trading. */
const BC_KIND=new Set(['weapon','armor','head','accessory','shoes','face','mouth']);
const BC_LIST=[],BC_BY={},BC_BOSS=new Set();
const bcT=(en,th)=>typeof LANG!=='undefined'&&LANG==='th'?th:en;
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('bossMk','bossMkTold');
/* the recipes come from the bosses' own drop lists, so a new boss gets them by itself */
for(const d of Object.values(MOBS)){if(!d||!d.boss)continue;
  const drops=d.drops||[],gear=drops.filter(([i])=>ITEMS[i]&&BC_KIND.has(ITEMS[i].type)),mat=drops.find(([i,c])=>c>=1&&i!=='guildshard'&&i!=='tongshard'&&ITEMS[i]&&ITEMS[i].type==='etc');
  if(!gear.length||!mat)continue;
  const only=!Object.values(MOBS).some(x=>!x.boss&&(x.drops||[]).some(([i])=>i===mat[0])); // only this boss drops it: fewer
  for(const [id,ch] of gear){if(BC_BY[id])continue;const relic=!d.world&&ch<.12,ore=(d.lv<30?5:d.lv<60?10:d.lv<85?15:20)*(relic?2:1);
    const r={id,boss:d.id,mat:mat[0],only,lv:d.lv,relic,marks:ITEMS[id].marks||(d.world?5:relic?20:8),mats:{[mat[0]]:only?(relic?12:5):relic?40:20,emberore:ore,glintstone:ore},gold:ITEMS[id].price};
    BC_BY[id]=r;BC_LIST.push(r);BC_BOSS.add(d.id);}}
BC_LIST.sort((a,b)=>a.lv-b.lv||a.marks-b.marks);
const bcSlots=()=>2;
const bcMarks=b=>Math.max(0,Math.floor(Number(P&&P.bossMk&&P.bossMk[b])||0));
// the marks this boss's pieces ask for, and the one you are working towards
const bcGoals=b=>[...new Set(BC_LIST.filter(r=>r.boss===b).map(r=>r.marks))].sort((x,y)=>x-y);
const bcGoal=b=>{const g=bcGoals(b),n=bcMarks(b);return g.find(k=>n<=k)||g[g.length-1];};
// a small "Marks 6/8" for the boss board in Today; green once the smallest piece can be paid
function bcTag(b){if(!BC_BOSS.has(b))return '';const n=bcMarks(b);return ` <span class="bctag${n>=bcGoals(b)[0]?' ok':''}" data-noi18n>${bcT('Marks','ตรา')} ${n}/${bcGoal(b)}</span>`;}
const bcCan=r=>bcMarks(r.boss)>=r.marks&&canMake([r.id,1,r.mats,r.gold]);
const bcWhy=r=>typeof canEquip==='function'?canEquip(ITEMS[r.id]):null;
// how close a piece is: half the marks, half the materials
function bcNear(r){let h=0,n=0;for(const [id,k] of Object.entries(r.mats)){n+=k;h+=Math.min(haveN(id),k);}return .5*Math.min(1,bcMarks(r.boss)/r.marks)+.5*h/n;}

/* ---- one mark for each boss you helped beat (not the Spire's, an invasion's or the trial hall's copies) ---- */
{const _km=killMob;killMob=function(m){const d=m&&m.d,ok=d&&!m.dead&&(m.myDmg||0)>0&&d.boss&&BC_BOSS.has(d.id)&&!m.pvp&&!m.arena&&!m.spire&&!m.siege&&!m.jt;
  const r=_km.apply(this,arguments);if(ok&&P)try{bcGain(d.id);}catch(e){}return r;};}
function bcGain(b){if(!P.bossMk||typeof P.bossMk!=='object'||Array.isArray(P.bossMk))P.bossMk={};
  const n=P.bossMk[b]=bcMarks(b)+1,goals=bcGoals(b),goal=bcGoal(b),nm=MOBS[b].name;
  setTimeout(()=>{if(P)floatT(P.x,P.y-64,bcT(`Boss Mark ${n}/${goal}`,`ตราบอส ${n}/${goal}`),'#ffcf6a',15);},900);
  addLog(goals.includes(n)?bcT(`Boss Mark: ${nm} ${n}/${goal}. Enough to forge at Brannoc's (Smithy → Boss gear)!`,`ตราบอส ${nm} ${n}/${goal} ครบแล้ว! ไปตีของได้ที่บรานน็อค (โรงตีเหล็ก → ของบอส)`)
    :bcT(`Boss Mark: ${nm} ${n}/${goal}.`,`ตราบอส ${nm} ${n}/${goal}`),'l-rare');
  // the first mark a hero ever holds: say what it is and where it went
  if(!P.bossMkTold){P.bossMkTold=1;addLog(bcT('Boss Marks stay on your hero, not in the bag. See and use them at the Smithy → Boss gear.','ตราบอสติดตัวละคร ไม่อยู่ในกระเป๋า ดูและใช้ได้ที่โรงตีเหล็ก → ของบอส'),'l-lvl');}
  if(typeof save==='function')save();if(!panel.hidden&&bcOpen())refreshPanel();}

/* ---- the page: Smith → Boss gear ---- */
// (v2.3.759, user request) the kinds of gear down the left side, like the Forge; the order and "only what I can wear" above the list
const BCUI={f:'near',type:'all',me:false,arm:null,armT:0};
try{const v=JSON.parse(localStorage.getItem('embervale.bossGear')||'{}');if(v.f==='lv')BCUI.f='lv';if(BC_KIND.has(v.type))BCUI.type=v.type;BCUI.me=v.me===true;}catch(e){}
// (v2.3.790, user request) what a mark is, on every page that spends them; how=true also says how to earn one
const bcWhat=how=>`<div class="smnote bcwhat"><b>${bcT('Marks are a count on your hero, not an item in the bag.','ตราติดตัวละคร ไม่ใช่ของในกระเป๋า')}</b> ${how?bcT('Help beat a boss once for 1 of its marks. ','ช่วยล้มบอส 1 ครั้ง ได้ตราของบอสตัวนั้น 1 ตรา '):''}${bcT('No slot, no weight, no trading. Each boss has its own marks.','ไม่กินช่อง ไม่มีน้ำหนัก เทรดไม่ได้ และแยกตามบอส')}</div>`;
const BC_TYPES=[['weapon','Weapon','อาวุธ'],['armor','Armour','เกราะ'],['head','Head','หัว'],['accessory','Accessory','เครื่องประดับ'],['face','Face','หน้า'],['mouth','Mouth','ปาก'],['shoes','Shoes','รองเท้า']].filter(t=>BC_LIST.some(r=>ITEMS[r.id].type===t[0]));
const bcOpen=()=>(panelKind==='craft'&&CRAFT.tab==='boss')||(panelKind==='smith'&&SMT.tab==='boss');
// (v2.3.784, user request) where the boss of these marks lives
const bcWhere=d=>`<small class="bcwh">📍 ${esc(itemMobWhere(d))}</small>`;
function bcRow(r){const it=ITEMS[r.id],d=MOBS[r.boss],have=bcMarks(r.boss),ok=bcCan(r)&&atSmithy(),why=bcWhy(r),nolv=why&&P.lv<it.lv,arm=ok&&BCUI.arm===r.id&&Date.now()<BCUI.armT;
  const need=Object.entries(r.mats).map(([id,k])=>{const h=haveN(id),tip=ITEMS[id].name;return `<span class="cmi ${h>=k?'ok':''}" data-item="${id}" title="${esc(tip)}" aria-label="${esc(tip+': '+Math.min(h,k)+' / '+k)}" tabindex="0"><img src="${itemIconURL(id)}" alt=""><b>${Math.min(h,k)}/${k}</b></span>`;}).join('');
  const pic=typeof mobPicURL==='function'?mobPicURL(r.boss):'';
  return `<div class="row craftrow bcrow${why?' nofit':''}${ok?' can':''}" data-noi18n><span class="crpic" data-item="${r.id}">${icon({id:r.id})}${why?`<b class="nf${nolv?' lv':''}">${nolv?'<small>Lv</small>'+it.lv:'✕'}</b>`:''}</span><div class="grow"><div class="nm">${esc(it.name)}${it.lv>1?` <span class="muted">· Lv ${it.lv}+</span>`:''}${r.relic?` <span class="bcrel">${bcT('Rare','แรร์')}</span>`:''} <span class="bcslot">${bcT(`${bcSlots(r.id)} slots`,`${bcSlots(r.id)} ช่อง`)}</span></div>`+
    `<div class="ds">${esc(itemDesc({id:r.id,s:Array(bcSlots(r.id)).fill(null)}))}</div>`+
    `<div class="bcmk${have>=r.marks?' ok':''}">${pic?`<img src="${pic}" alt="">`:''}<div class="grow"><span>${esc(d.name)}${d.world?bcT(' (world boss)',' (บอสโลก)'):''}${bcWhere(d)}</span><i><u style="width:${Math.min(100,have/r.marks*100)}%"></u></i></div><b>${bcT('Marks','ตรา')} ${Math.min(have,r.marks)}/${r.marks}</b></div>`+
    `<div class="cms">${need}<span class="cm ${P.gold>=r.gold?'ok':''}">${fmt(r.gold)} ${bcT('gold','โกลด์')}</span></div></div>`+
    `<button class="btn small${arm?' bcarm':''}" data-act="bcmake" data-arg="${r.id}" ${ok?'':'disabled'}>${arm?bcT('Tap again to forge','แตะอีกครั้งเพื่อตี'):bcT('Forge','ตี')}</button></div>`;}
{const _pc=PANELS.craft;PANELS.craft=()=>{if(CRAFT.tab!=='boss')return _pc();
  const fit=BC_LIST.filter(r=>!BCUI.me||!bcWhy(r)),typeOf=r=>ITEMS[r.id].type;
  let list=fit.filter(r=>BCUI.type==='all'||typeOf(r)===BCUI.type);
  if(BCUI.f==='near'){const k=new Map(list.map(r=>[r,bcNear(r)+(bcCan(r)?2:0)+(bcMarks(r.boss)?1:0)]));list.sort((a,b)=>k.get(b)-k.get(a)||Math.abs(a.lv-P.lv)-Math.abs(b.lv-P.lv));}
  let h=craftHead(bcT('Boss gear','ของบอส'),bcT('Beat a boss to earn its mark, then forge its gear.','ล้มบอสเพื่อรับตรา แล้วนำมาตีเป็นของบอสตัวนั้น'));
  const ready=k=>fit.some(r=>(k==='all'||typeOf(r)===k)&&bcCan(r));
  h+=`<div class="sboard crboard bcboard" data-noi18n><div class="tabs itabs sside" role="tablist" aria-orientation="vertical">`+[['all','All','ทั้งหมด'],...BC_TYPES].map(([k,en,th])=>`<button class="btn small${BCUI.type===k?' on':''}" role="tab" aria-selected="${BCUI.type===k}" data-act="bctype" data-arg="${k}">${bcT(en,th)}${ready(k)?`<i class="fdot" title="${bcT('You can forge something here now','มีของที่ตีได้แล้ว')}"></i>`:''}</button>`).join('')+`</div><div class="sgrid">`;
  h+=`<div class="bcbar" role="group" aria-label="${bcT('Order','เรียง')}">`+[['near',bcT('Closest','ใกล้ครบ')],['lv',bcT('By level','ตามเลเวล')]].map(([k,l])=>`<button class="cxchip ${BCUI.f===k?'on':''}" aria-pressed="${BCUI.f===k}" data-act="bcsort" data-arg="${k}">${l}</button>`).join('')+
    `<button class="cxchip bcme ${BCUI.me?'on':''}" aria-pressed="${BCUI.me}" data-act="bcme">${BCUI.me?'✓ ':''}${bcT('Only what I can wear','เฉพาะที่ใส่ได้')}</button></div>`;
  h+=`<div class="smnote bcplus"><b>${bcT('✦ Forged here: always 2 sigil slots. Cut more later, up to 4','✦ ตีที่นี่ได้ 2 ช่องซิกิลแน่นอน เจาะเพิ่มได้ถึง 4 ช่อง')}</b></div>`;
  h+=bcWhat();
  h+=`<div class="smnote">${bcT('Each boss you help beat gives 1 mark, always. Bosses still drop their gear as before.','ช่วยล้มบอส 1 ครั้ง ได้ 1 ตราแน่นอน และบอสยังดรอปของเหมือนเดิม')}${atSmithy()?'':' '+bcT('Forging needs Brannoc\'s anvil in Hearthvale.','การตีต้องทำที่โรงตีเหล็กของบรานน็อคใน Hearthvale')}</div>`;
  if(!list.length)h+=`<p class="muted">${bcT('Nothing here for your job and level yet.','ยังไม่มีชิ้นที่อาชีพและเลเวลนี้ใส่ได้ในหมวดนี้')}</p>`;
  return h+list.map(bcRow).join('')+`</div></div>`;};}
{const _ct=PANEL_ACTS.crafttab;PANEL_ACTS.crafttab=k=>{if(k==='boss'){CRAFT.tab='boss';sfx('click');refreshPanel();return;}return _ct(k);};}
const bcView=()=>{BCUI.arm=null;try{localStorage.setItem('embervale.bossGear',JSON.stringify({f:BCUI.f,type:BCUI.type,me:BCUI.me}));}catch(e){}sfx('click');refreshPanel();};
PANEL_ACTS.bcsort=k=>{BCUI.f=k==='lv'?'lv':'near';bcView();};
PANEL_ACTS.bctype=k=>{BCUI.type=k;bcView();};
PANEL_ACTS.bcme=()=>{BCUI.me=!BCUI.me;bcView();};
/* marks take a while to earn: forging asks for a second tap */
PANEL_ACTS.bcmake=id=>{const r=BC_BY[id];if(!r||!P||P.dead)return;const it=ITEMS[id];
  if(!atSmithy()){addLog(bcT("Forging needs Brannoc's anvil. Visit the Smithy in Hearthvale.",'ต้องตีที่ทั่งของบรานน็อค ไปที่โรงตีเหล็กใน Hearthvale'),'l-bad');return;}
  if(!bcCan(r)){addLog(bcT(`You don't have everything for ${it.name} yet.`,`ยังมีของไม่ครบสำหรับ ${it.name}`),'l-bad');return;}
  if(carryWeight()+itemWeight(id)>maxWeight()){addLog(bcT('Your bag is too heavy to carry that. Store or sell something first.','กระเป๋าหนักเกินไป เก็บหรือขายของก่อน'),'l-bad');return;}
  if(BCUI.arm!==id||Date.now()>=BCUI.armT){BCUI.arm=id;BCUI.armT=Date.now()+4000;sfx('click');refreshPanel();setTimeout(()=>{if(BCUI.arm===id&&Date.now()>=BCUI.armT){BCUI.arm=null;if(!panel.hidden&&bcOpen())refreshPanel();}},4100);return;}
  BCUI.arm=null;P.bossMk[r.boss]=bcMarks(r.boss)-r.marks;for(const [m,k] of Object.entries(r.mats))takeItem(m,k);P.gold-=r.gold;const had=new Set(P.inv);giveItem(id,1);
  for(const e of P.inv)if(!had.has(e)&&e.id===id&&Array.isArray(e.s))e.s=Array(bcSlots(id)).fill(null);
  fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#ffcf6a',t0:now,dur:.6});sfx('slam');addLog(bcT(`Forged ${it.name} with ${bcSlots(id)} sigil slots.`,`ตี ${it.name} สำเร็จ มีช่องซิกิล ${bcSlots(id)} ช่อง`),'l-good');
  if(P.ach){P.ach.c=P.ach.c||{};P.ach.c.craft=(P.ach.c.craft||0)+1;}if(typeof achCheck==='function')achCheck();save();refreshPanel();};
if(typeof GC_ACTS!=='undefined')GC_ACTS.push('bcmake');

/* ---- the item card says it too, and no longer "dropped only by ..." ---- */
function bcTidy(){for(const r of BC_LIST){const it=ITEMS[r.id];for(const k of ['desc','descEn'])if(typeof it[k]==='string')it[k]=it[k].replace(/dropped only by [^,]*, /,'').replace(/ดรอปจาก .*? เท่านั้น\s*/,'');}}
bcTidy();addEventListener('load',bcTidy);
{const _sc=showItemCard;showItemCard=function(id){const x=_sc.apply(this,arguments),r=BC_BY[id],c=document.getElementById('itemCard');
  if(r&&c&&!c.hidden){const e=document.createElement('div');e.setAttribute('data-noi18n','');
    e.innerHTML=`<h3>${bcT('Forge it','คราฟต์ได้')}</h3><div class="icrec"><span class="bcic">${bcT('Marks','ตรา')} ${esc(MOBS[r.boss].name)} ${bcMarks(r.boss)}/${r.marks}</span>`+Object.entries(r.mats).map(([m,k])=>`<span class="icing" data-card="${m}"><img class="icpic" src="${itemIconURL(m)}" alt=""><b>${k}</b></span>`).join('')+
      `<span class="muted">${fmt(r.gold)} ${bcT('gold · Smithy → Boss gear','โกลด์ · โรงตีเหล็ก → ของบอส')}</span><span class="bcic">${bcT(`Forged: ${bcSlots(id)} sigil slots, cut up to 4`,`ตีแล้วได้ ${bcSlots(id)} ช่องซิกิล เจาะเพิ่มได้ถึง 4`)}</span></div>`;c.appendChild(e);}
  return x;};}

{const st=document.createElement('style');st.textContent=`
#panel .bcmk{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px 8px 4px 4px;border-radius:9px;background:rgba(90,50,16,.13);color:#4a2c12;font-size:12px}
#panel .bcmk img{flex:none;width:30px;height:30px;object-fit:contain}#panel .bcmk .grow{min-width:0}#panel .bcmk small.bcwh{display:block;font-weight:500;font-size:12px;opacity:.85}#panel .bcmk span{display:block;font-weight:700;line-height:1.3}
#panel .bcmk i{display:block;height:6px;margin-top:3px;border-radius:3px;background:rgba(58,36,16,.25);overflow:hidden}#panel .bcmk u{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#d8902a,#ffcf5a)}
#panel .bcmk>b{flex:none;font-size:12.5px;white-space:nowrap;color:#7a3a1a}#panel .bcmk.ok>b{color:#1e6a2a}#panel .bcmk.ok u{background:linear-gradient(90deg,#4a9a5a,#8ad89a)}
#panel .bcmk .grow{flex:1 1 auto}#panel.crwood .bcrow .crpic{align-self:flex-start}#panel.crwood .bcrow .cms{gap:8px 10px}#panel.crwood .bcrow .cm{align-self:center}
#panel .bcbar{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 8px}#panel .bcbar .cxchip{min-height:34px;padding:4px 11px;font-size:12.5px}
#panel.smwood .smtabs4>.btn{flex:1 1 auto}
@media (max-width:520px){
  #panel.crwood.crwood .craftrow.bcrow{gap:7px 10px}#panel.crwood .bcrow>.grow{display:contents}#panel.crwood .bcrow .crpic{order:0}#panel.crwood .bcrow .nm{flex:1 1 calc(100% - 70px);align-self:center;margin:0}
  #panel.crwood .bcrow :is(.ds,.bcmk,.cms){flex:1 1 100%;margin:0;box-sizing:border-box}#panel.crwood .bcrow .ds{padding:0!important;line-height:1.4!important;max-height:2.72em;overflow:hidden}#panel.crwood .bcrow .cms{padding-bottom:4px}}
#panel .bcslot{display:inline-block;padding:0 7px;border-radius:9px;background:#2a5a7a;color:#e4f6ff;font-size:11px;font-weight:800;line-height:17px;vertical-align:1px}#panel .bcplus{color:#ffcf6a}
#panel .bcrel{display:inline-block;padding:0 7px;border-radius:9px;background:#8a3a1a;color:#ffe9b8;font-size:11px;font-weight:800;line-height:17px;vertical-align:1px}
#panel.crwood .craftrow>.btn.bcarm{background:linear-gradient(#8ade8a,#3f9a4a)!important;color:#0e2c12!important}
#panel .bctag{display:inline-block;padding:0 8px;border-radius:9px;background:#7a4a1a;color:#ffe9b8;font-size:11.5px;font-weight:800;line-height:18px;white-space:nowrap}#panel .bctag.ok{background:#2f6a2a;color:#eaffde}
#itemCard .bcic{font-weight:700;color:#ffcf6a}`;document.head.appendChild(st);}
