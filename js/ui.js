"use strict";
/* ================= HUD ================= */
let hudCache={};
function setT(id,v){if(hudCache[id]!==v){hudCache[id]=v;document.getElementById(id).textContent=v;}}
function setW(id,f){const v=(clamp(f,0,1)*100).toFixed(1)+'%';if(hudCache[id]!==v){hudCache[id]=v;document.getElementById(id).style.width=v;}}
function updateHud(){
  if(!P||!S)return;
  setT('hName',P.name);setT('hCls',CLASSES[P.cls].name+(P.sitting?' · resting':''));
  setW('hpI',P.hp/S.maxhp);setT('hpT',`${fmt(P.hp)} / ${fmt(S.maxhp)}`);
  setW('spI',P.sp/S.maxsp);setT('spT',`${fmt(P.sp)} / ${fmt(S.maxsp)}`);
  const en=expNeed(P.lv),jn=jexpNeed(P.jl),jm=P.jl>=jobMax(P.cls);
  setT('lvT',`Lv ${P.lv}`);{const bm=P.lv>=99;setT('exT',bm?'max':(P.exp/en*100).toFixed(1)+'%');setW('exI',bm?1:Math.min(1,P.exp/en));}
  setT('jlT',`Job ${P.jl}`);setT('jxT',jm?'max':(P.jexp/jn*100).toFixed(1)+'%');setW('jxI',jm?1:P.jexp/jn);
  setT('ailT',ailText());
  {const wt=`Weight ${fmt(carryWeight())} / ${fmt(maxWeight())}`+(P.heavy===2?(document.body.classList.contains('touchui')?' · too heavy':' · too heavy to fight'):P.heavy?' · no regen':'');
    // phones hide the gold line to keep the box small, so the gold rides at the end of the weight line
    /* v1.47.1 asking whether the gold line shows makes the browser lay the page out (the HP/SP text was just written):
       on a slow phone that was most of the HUD's cost, ~16 times a second. Once a second is plenty. */
    const ht=performance.now();if(!(ht-(hudCache.glT||0)<1000&&ht>=(hudCache.glT||0))){hudCache.glT=ht;const gl=document.getElementById('gold');hudCache.glShown=!!(gl&&gl.getClientRects().length&&getComputedStyle(gl).display!=='none');}
    const glShown=hudCache.glShown;
    const g=document.body.classList.contains('touchui')&&!P.heavy&&!glShown?goldShort(P.gold)+(innerWidth>innerHeight?'':' gold'):'',key=wt+'|'+g;
    if(hudCache.weight!==key){hudCache.weight=key;const el=document.getElementById('weight');el.textContent=wt;if(g){const s=document.createElement('span');s.className='wgold';s.textContent=g;el.appendChild(s);}}}
  {const we=$('#weight'),hv=!!P.heavy;if(we.classList.contains('heavy')!==hv)we.classList.toggle('heavy',hv);}
  setT('gold',`${goldShort(P.gold)} gold`+(P.statPts&&document.body.classList.contains('touchui')?` · ${P.statPts} stat pts`:'')+(P.skillPts&&document.body.classList.contains('touchui')?` · ${P.skillPts} skill pts`:'')+(isRested()?` · ${restedText()}`:''));
  const pc=partyCount();const pe=$('#party');if(pe.hidden!==!pc)pe.hidden=!pc;if(pc)setT('party',`Party: ${SOC.party.mode==='share'?'sharing EXP':'+25% EXP each'} · ${pc} member${pc>1?'s':''} here`);
  const qe=$('#quest');if(qe.hidden!==!P.quest)qe.hidden=!P.quest;if(P.quest)setT('quest',`Contract: ${MOBS[P.quest.mob].name} ${P.quest.have}/${P.quest.need}`);
  const t=P.target&&!P.target.dead?P.target:null;const te=$('#target');
  {const want=typeof tgtBoxWant==='function'?tgtBoxWant(t):!!t;if(te.hidden===want)te.hidden=!want;} // (v2.3.698) decided once: it was shown here and hidden again right after, 16 times a second
  if(t&&t.pvp){setT('tDrops',t.arena?'Arena: fall to 1 HP and you are out':t.gw?'Guild war: knock them back to the gate':'Duel: first to fall to 1 HP loses');setT('tName',t.d.name);setT('tLv',`Lv ${t.d.lv} · player`);setW('tI',t.hp/100);setT('tT',`${Math.round(t.hp)}%`);}
  else if(t){setT('tDrops','Drops: '+dropText(t.d));setT('tName',t.d.name);setT('tLv',`Lv ${t.d.lv} · ${ELEM[t.d.el||'neutral'].name}`+(typeof mobRace==='function'?` · ${SIZES[mobSize(t.d)].name} ${RACES[mobRace(t.d)].name}`:t.d.undead?' · undead':'')+(t.d.boss?' · boss':''));setW('tI',t.hp/t.d.hp);setT('tT',`${fmt(t.hp)} / ${fmt(t.d.hp)}`);}
  // hotbar cooldowns & counts
  for(const el of hotEls){const s=el._slot;let frac=0,off=false,n='';
    if(s.skill){const L=P.skills[s.skill]||0,l=L?castLv(s.skill):0;off=!l||P.sp<SKILLS[s.skill].sp(l||1);const r=(P.cd[s.skill]||0)-now;if(r>0)frac=r/SKILLS[s.skill].cd;n=l?(l<L?l+'/'+L:String(l)):'';}
    else if(typeof barGear==='function'&&barGear(s.item)){const g=barGearState(s.item);n=g.n;off=g.off;}
    else{const e=invFind(s.item);n=e?String(e.n):'0';off=!e;const it=ITEMS[s.item];if(it&&it.type==='use'&&typeof potGroup==='function'){const g=potGroup(it),r=(P.cd[g]||0)-now;if(r>0)frac=Math.min(1,r/((P.cdLen&&P.cdLen[g])||potCd(it)));}}
    const key=frac.toFixed(2)+off+n;if(el._k!==key){el._k=key;el.querySelector('.cd').style.height=(frac*100)+'%';el.classList.toggle('off',off);el.querySelector('.n').textContent=n;}}
}
let hotEls=[];
function hotSlots(){const sk=hotSkills();
  return [...sk.map(s=>s?{skill:s}:null),{item:'red'},{item:'orange'},{item:'blue'},{item:'scroll'}];}
// big amounts in the status box: 12.3k, 1.23M, 4.5B (the full amount is in the bag and shop windows)
function goldShort(n){n=Math.floor(n||0);const c=(v,u)=>(v>=100?Math.floor(v):v>=10?Math.floor(v*10)/10:Math.floor(v*100)/100)+u;
  return n<10000?fmt(n):n<1e6?c(n/1e3,'k'):n<1e9?c(n/1e6,'M'):c(n/1e9,'B');}
function rebuildHotbar(){
  if(!P)return;const hb=$('#hotbar');const slots=hotSlots();const sig=JSON.stringify(slots);if(hb._sig===sig)return;hb._sig=sig;
  hb.innerHTML='';hotEls=[];
  slots.forEach((s,i)=>{const b=document.createElement('button');b.className='slot';
    if(!s){b.classList.add('off');b.innerHTML=`<span class="k">${i+1}</span><span class="cd"></span><span class="n"></span>`;b.disabled=true;hb.appendChild(b);return;}
    const d=s.skill?SKILLS[s.skill]:ITEMS[s.item];
    b.title=(s.skill?d.name:d.name+' — '+d.desc)+` (${i+1})`;b.setAttribute('aria-label',b.title);
    b.innerHTML=(s.item&&typeof itemIconURL==='function'?`<img class="ic img" src="${itemIconURL(s.item)}" alt="">`:s.skill&&typeof skillIconURL==='function'?`<img class="ic img" src="${skillIconURL(s.skill)}" alt="">`:`<span class="ic" style="background:${d.col}">${d.g}</span>`)+`<span class="k">${i+1}</span><span class="cd"></span><span class="n"></span>`;
    b._slot=s;b.addEventListener('click',()=>pressSlot(i));if(s.skill)b.addEventListener('contextmenu',ev=>{ev.preventDefault();if(slotTouchHold(ev))return;lowerSlot(i);});hb.appendChild(b);hotEls.push(b);});
}
// (v1.49.6) right-click lowers a skill's cast level, but a phone sends the same event when a finger rests on a button
// (holding or dragging to aim an area skill), which lowered the level by accident. Only a real mouse right-click counts.
let LAST_TOUCH=-1e9;addEventListener('pointerdown',ev=>{if(ev.pointerType==='touch'||ev.pointerType==='pen')LAST_TOUCH=performance.now();},true);
addEventListener('touchstart',()=>{LAST_TOUCH=performance.now();},{capture:true,passive:true});
function slotTouchHold(ev){return ev.pointerType==='touch'||ev.pointerType==='pen'||performance.now()-LAST_TOUCH<2000||(typeof DA!=='undefined'&&!!DA.on);}
function lowerSlot(i){const s=hotSlots()[i];if(!s||!s.skill)return;if(!P.skills[s.skill]){addLog(`Learn ${SKILLS[s.skill].name} in the Skills window (K).`);return;}if(P.skills[s.skill]<2){floatT(P.x,P.y-44,`${SKILLS[s.skill].name} has only level 1`,'#aab4c4',12);return;}setCastLv(s.skill,castLv(s.skill)-1);}
function pressSlot(i){const s=hotSlots()[i];if(!s)return;if(s.skill){if(!P.skills[s.skill]){addLog(`Learn ${SKILLS[s.skill].name} in the Skills window (K).`);return;}useSkill(s.skill);}else useItem(s.item);}

/* ================= panels ================= */
const panel=$('#panel');let panelKind=null,panelArg=null,shopTab='buy';
const SMT={tab:'refine',peek:null}; // (v2.3.465) the smith's tab and the piece picked
// (v2.3.483, user request) the Smith's four folder tabs, no icons so they fit: Refine, Ore & smelt, Forge, Map Sets; the gold and ore above them
function smithTabs(stab){const th=typeof LANG!=='undefined'&&LANG==='th',oreN=id=>(invFind(id)||{}).n||0,
    oreChip=id=>`<span class="smore" title="${esc(ITEMS[id].name)}">${typeof itemIconURL==='function'?`<img src="${itemIconURL(id)}" alt="">`:''}×${fmt(oreN(id))}</span>`;
  const tabs=[['refine',th?'ตีบวก':'Refine'],['ore',th?'แร่':'Ore']];
  if(typeof FORGES!=='undefined')tabs.push(['forge',th?'ตีเหล็ก':'Forge']);if(typeof RC_SETS!=='undefined')tabs.push(['region',th?'ชุดแผนที่':'Map Sets']);if(typeof BC_LIST!=='undefined')tabs.push(['boss',th?'ของบอส':'Boss']);if(typeof cartCraftHtml==='function')tabs.push(['cart',th?'รถเข็น':'Cart']);
  return `<div class="smpurse"><span class="gold">${fmt(P.gold)} gold</span><span class="smores">${oreChip('emberore')}${oreChip('glintstone')}</span></div>`+
    `<div class="tabs stabs smtabs smtabs4" role="tablist">`+tabs.map(([k,l])=>`<button class="btn small ${stab===k?'on':''}" role="tab" aria-selected="${stab===k}" data-act="smtab" data-arg="${k}">${l}</button>`).join('')+`</div>`;}
const itemCat=id=>{const t=ITEMS[id].type;return t==='use'?'use':t==='sigil'?'sigil':t==='etc'?'etc':'equip';};
const CAT_TABS=[['use','Use'],['equip','Equip'],['sigil','Sigils'],['etc','Etc']];
let shopCat='use';
// the store's live weight: carried / max, a thin bar, orange near the limit, red when too heavy
function shopWeightHtml(){const w=carryWeight(),m=maxWeight(),f=m?w/m:0,cls=f>=.9?'bad':f>=.7?'warn':'';
  const lbl=(typeof LANG!=='undefined'&&LANG==='th'?'น้ำหนัก':'Weight')+` ${fmt(w)} / ${fmt(m)}`;
  return `<span class="shopwt ${cls}" title="${lbl}"><span>${lbl}</span><i style="--f:${Math.min(100,f*100).toFixed(0)}%"></i></span>`;}
// General Store, Equip tab: sub-tabs by gear type, like the forge (remembered)
let shopGear=(()=>{try{return localStorage.getItem('embervale.shopGear')||'all';}catch(e){return 'all';}})();
const GEAR_TABS=[['weapon','Weapon'],['armor','Armour'],['head','Head'],['accessory','Accessory'],['face','Face'],['mouth','Mouth'],['shoes','Shoes']];
const SLOT_NAME={acc2:'accessory II',accessory:'accessory'}; // (v1.53.0) the second accessory slot
// gear-type chips + rows grouped into sections ("All") or one type; rowOf(x) draws a row, okOf(x) lights the tab's dot
function gearTabsHtml(list,typeOf,rowOf,okOf){
  const types=GEAR_TABS.filter(([k])=>list.some(x=>typeOf(x)===k));if(shopGear!=='all'&&!types.some(([k])=>k===shopGear))shopGear='all';
  let h=`<div class="ftabs" role="tablist" aria-label="Gear type">`+[['all','All'],...types].map(([k,l])=>{const part=list.filter(x=>k==='all'||typeOf(x)===k),on=shopGear===k;
    return `<button class="cxchip${on?' on':''}" role="tab" aria-selected="${on}" data-act="shopgear" data-arg="${k}">${l} <span>${part.length}</span>${okOf&&part.some(okOf)?'<i class="fdot" title="Something here you can buy and wear now"></i>':''}</button>`;}).join('')+`</div>`;
  if(shopGear==='all')for(const [k,l] of types){const part=list.filter(x=>typeOf(x)===k);h+=`<h3 class="fsec">${l} <span class="muted">${part.length}</span></h3><div class="glist">`+part.map(rowOf).join('')+'</div>';}
  else h+='<div class="glist">'+list.filter(x=>typeOf(x)===shopGear).map(rowOf).join('')+'</div>';
  return h;}
let invTab=(()=>{try{return localStorage.getItem('embervale.invTab')||'use';}catch(e){return 'use';}})();
// other files (trade.js) register extra windows here: render, button actions, and what to do on close
const PANELS={},PANEL_ACTS={},PANEL_CLOSE={};
PANEL_ACTS.openach=()=>openPanel('ach');
PANEL_ACTS.shopcat=k=>{shopCat=k;refreshPanel();};
let invGear=(()=>{try{return localStorage.getItem('embervale.invGear')||'all';}catch(e){return 'all';}})();
PANEL_ACTS.invgear=k=>{invGear=k;invTab='equip';try{localStorage.setItem('embervale.invTab','equip');}catch(e){}INVC.e=null;try{localStorage.setItem('embervale.invGear',k);}catch(e){}sfx('click');refreshPanel();};
let shopJobOpen=false; // (v2.3.475) the Job list under Weapon in the shop's side list: tap Weapon to open it, again to fold it
PANEL_ACTS.shopgear=k=>{if(panelKind==='shop'){const was=shopCat==='equip'&&shopGear===k;shopCat='equip';shopJobOpen=k==='weapon'&&(was?!shopJobOpen:true);}shopGear=k;try{localStorage.setItem('embervale.shopGear',k);}catch(e){}sfx('click');refreshPanel();};
/* (v2.3.461) the bag's open item card */
const INVC={e:null,t:-1e9};
// rarity colours that read on parchment (the bright ones are made for the dark windows)
const paperCol=id=>['#3a2410','#1f7a32','#1f5fb8','#7a3aaa','#b0580a'][rarityOf(id)]||'#3a2410';
const tileName=e=>ITEMS[e.id].type==='sigil'?sigilTileName(e):itemName(e).replace(/\s*\[\d+\]$/,'').replace(/^\+\d+\s+/,'');
PANEL_ACTS.invopen=i=>{const e=P.inv[+i];if(!e)return;const t=performance.now(),quick=t-INVC.t<700;INVC.t=t;if(INVC.e===e&&quick)return; /* (v2.3.664) quick taps on the same item keep its card open; a calm tap, or the ✕, closes it */
  INVC.e=INVC.e===e?null:e;sfx('click');refreshPanel();};
PANEL_ACTS.invclose=()=>{INVC.e=null;refreshPanel();};
PANEL_ACTS.invtab=k=>{invTab=k;INVC.e=null;try{localStorage.setItem('embervale.invTab',k);}catch(e){}refreshPanel();};
const NPC_PANELS=['talk','shop','smith','storage','job','heal','warp'];
const npcBusy=()=>!!P&&NPC_PANELS.includes(panelKind)&&!panel.hidden;
let busyHintT=0;function busyHint(){if(now<busyHintT)return;busyHintT=now+3;floatT(P.x,P.y-50,'Close the window to walk','#ffe7a0',12);}
function openPanel(kind,arg){if(kind==='storage'&&panelKind!=='storage')storageRefresh();panelKind=kind;panelArg=arg;panel.hidden=false;if(NPC_PANELS.includes(kind)&&P){P.path=[];P.moving=false;P.target=null;P.queued=null;}refreshPanel();}
function closePanel(){const k=panelKind;panelKind=null;panel.hidden=true;if(PANEL_CLOSE[k])PANEL_CLOSE[k]();}
function togglePanel(kind){if(panelKind===kind)closePanel();else openPanel(kind);}
/* v2.0.24 weight line under an item (bag, storage, shop, cart): weight of one, and of the whole stack */
function wtLine(e){const w=itemWeight(e.id),n=e.n||1;return `<div class="ds wtln">Weight ${fmt(w)}${n>1?` · ×${n} = ${fmt(w*n)}`:''}</div>`;}
// (v2.3.472, user request) shop tiles show a piece's sigil slots: a gold box holds a sigil, an empty box is free
function slotPips(sl){if(!sl||!sl.length)return '';const th=typeof LANG!=='undefined'&&LANG==='th',full=sl.filter(x=>x&&ITEMS[x]).length;
  return `<b class="slp" title="${th?`ช่องซิกิล ${sl.length} (ใส่แล้ว ${full})`:`${sl.length} sigil slot${sl.length>1?'s':''}${full?`, ${full} filled`:''}`}">`+sl.map(x=>`<i class="${x&&ITEMS[x]?'on':''}"></i>`).join('')+`</b>`;}
function icon(it){return `<span class="ico" style="background:${it.col}">${it.g}</span>`;}
// the sigil slots of a piece of gear as pictures: a socketed sigil opens its item card when tapped, an empty slot is a dashed box
function sigStripHtml(e){if(!e||!Array.isArray(e.s)||!e.s.length)return '';
  return `<div class="sigstrip" aria-label="Sigil slots">`+e.s.map(s=>s&&ITEMS[s]?`<span class="sigslot full" data-item="${s}" tabindex="0" title="${esc(ITEMS[s].name)}" aria-label="${esc(ITEMS[s].name)}"><img src="${typeof itemIconURL==='function'?itemIconURL(s):''}" alt=""></span>`:
    `<span class="sigslot" title="Empty slot" aria-label="Empty slot"></span>`).join('')+`</div>`;}
/* v2.0.29 (user request) the shop's Sell list shows the sigils (cards) in a piece of gear, so you can see what goes with it */
function sellSigHtml(e){if(!e||!Array.isArray(e.s))return '';const got=e.s.filter(x=>x&&ITEMS[x]);if(!got.length)return sigStripHtml(e);
  return sigStripHtml(e)+`<div class="ds sellsig">With ${got.length>1?'sigils':'sigil'}: ${got.map(x=>`<b>${esc(ITEMS[x].name)}</b>`).join(', ')} · sold with it</div>`;}
// (v1.60.7) gear always shows what it does: its stats and abilities first, then its description. Before, an item with a
// description showed only that, so boss relics read "Boss relic: dropped only by ..." with no ATK, DEF or bonuses at all.
const GEAR_TYPES=['weapon','armor','head','accessory','face','mouth','shoes'],ALL_STATS=['str','agi','vit','int','dex','luk'];
// the description without the stat lists it repeats ("Dropped by the Kraken Matron. INT +5 · DEX +5." keeps the first sentence)
function gearNote(id){const it=ITEMS[id],src=it.descEn||it.desc;if(!src)return '';
  const statList=/^(?:[A-Za-z][A-Za-z ]*\s[+-]\d+%?(?:\s·\s|$))+$/;
  let note=src.split(/(?<=\.)\s+/).filter(x=>!statList.test(x.replace(/\.$/,'').trim())).join(' ').trim();
  // in Thai: a flavour line from its own table, the rest (where it comes from) by the item patterns
  if(note&&typeof LANG!=='undefined'&&LANG==='th')note=(typeof ITEM_FLAVOR_TH!=='undefined'&&ITEM_FLAVOR_TH[note])||(typeof thItemDesc==='function'?thItemDesc(id,note):note);
  return note;}
function itemDesc(e,noSlots){const it=ITEMS[e.id];const bits=[];
  if(it.atk)bits.push(`ATK ${it.atk}`);if(it.matk)bits.push(`MATK ${it.matk}`);if(it.def)bits.push(`DEF ${it.def}`);
  const b=it.b||{},all=ALL_STATS.every(k=>b[k]&&b[k]===b.str);if(all)bits.push(`All stats +${b.str}`);
  for(const k in b){if(all&&ALL_STATS.includes(k))continue;bits.push(typeof bonusLabel==='function'&&bonusLabel(k,b[k])||`${k.toUpperCase().replace('MAXHP','Max HP').replace('MAXSP','Max SP')} +${b[k]}`);}
  if(rarityOf(e.id))bits.push(RARITY[rarityOf(e.id)].name);if(e.r){const rb=refineBonus(e);bits.push(Object.keys(rb).map(k=>`${k.toUpperCase()} +${rb[k]}`).join(', ')+' (refine)');}
  if(it.lv>1)bits.push(`Lv ${it.lv}+`);if(it.wt)bits.push(it.wt);
  if(e.s&&e.s.length&&!noSlots)bits.push('Slots: '+e.s.map(s=>s?ITEMS[s].name.replace(' Sigil',''):'empty').join(', '));
  if(it.desc&&it.type==='use'&&(it.heal||it.sp||it.cure)&&typeof potCd==='function')return it.desc+` Cooldown ${potCd(it)}s.`;
  if(GEAR_TYPES.includes(it.type)){const note=gearNote(e.id);if(note)bits.push(note);return bits.join(' · ');}
  return it.desc||bits.join(' · ');}
function refreshPanel(){
  if(!panelKind||!P)return;if(panel.dataset.kind!==panelKind)panel.dataset.kind=panelKind; /* CSS keys window layouts on this (cheaper than :has()) */let h=`<button class="btn small x" data-act="close" aria-label="Close">✕</button>`;
  const c=CLASSES[P.cls];
  if(panelKind==='status'){S=computeStats();
    h+=`<h2>${esc(P.name)}</h2><div class="sub">${c.name} · Base Lv ${P.lv} · Job Lv ${P.jl}</div>`;
    h+=`<div class="sub">Stat points: <span class="gold">${P.statPts}</span></div>`;
    /* stat rows and Combat sit side by side on sideways phones (.stgrid in style.css); one column elsewhere */
    h+=`<div class="stgrid"><div class="stcol">`;
    for(const k of STATS){const v=P.st[k],bonus=S[k]-v,cost=statCost(v);
      h+=`<div class="st"><b>${k.toUpperCase()}</b><span class="muted" style="font-size:12px">${STAT_DESC[k]}</span><span>${v}${bonus?`<span class="gold"> +${bonus}</span>`:''}</span><button class="btn small" data-act="stat" data-arg="${k}" ${P.statPts<cost||v>=99?'disabled':''} title="Costs ${cost} points" aria-label="Raise ${k.toUpperCase()} (costs ${cost} points)"><b>+</b>${cost>2?`<small>${cost}</small>`:''}</button></div>`;}
    h+=`</div><div class="cbcol"><h3>Combat</h3><div class="dv"><div><span>ATK</span><span>${S.atk}</span></div><div><span>ASPD</span><span>${aspdOf(S.delay)}</span></div><div><span>Weight</span><span>${fmt(carryWeight())}/${fmt(maxWeight())}</span></div><div><span>MATK</span><span>${S.matk}</span></div><div><span>DEF</span><span>${S.def}</span></div><div><span>HIT</span><span>${S.hit}</span></div><div><span>FLEE</span><span>${S.flee}</span></div><div><span>CRIT</span><span>${S.crit}%</span></div><div><span>Range</span><span>${S.range}px</span></div>`+(S.critdmg?`<div><span>Crit damage</span><span>${150+S.critdmg}%</span></div>`:'')+(S.cast?`<div><span>Cast time</span><span>−${S.cast}%</span></div>`:'')+(S.dbl?`<div><span>Double attack</span><span>${S.dbl}%</span></div>`:'')+(S.dmgred?`<div><span>Damage taken</span><span>−${S.dmgred}%</span></div>`:'')+(S.heal?`<div><span>Healing</span><span>+${S.heal}%</span></div>`:'')+(typeof pvpCounterRows==='function'?pvpCounterRows():'')+(typeof WSIZE==='function'||typeof WSIZE==='object'?['Vs small','Vs medium','Vs large'].map((t,i)=>`<div><span>${t}</span><span>${WSIZE[weaponType()][i]}%</span></div>`).join(''):'')+`</div>`;
    h+=`</div></div>`; // closes .cbcol and .stgrid
    // (v2.3.295, user request) no Equipment list here any more: the Equip window has it
  }
  else if(panelKind==='items'){
    /* (v2.3.478, user request: like the new shop) the bag is one framed board too: the gold and weight on top, the kinds
       of things down the left side (Use, each kind of gear, Sigils, Etc) and the tiles beside them; a tapped item's card
       sits at the foot of the window (css: #panel.bagwood) */
    h+=`<h2>Items</h2><div class="ibar"><button class="btn small" data-act="vendsetup">Open a shop</button><span class="shopstat"><span class="gold">${fmt(P.gold)} gold</span>${typeof shopWeightHtml==='function'?shopWeightHtml():''}</span></div>`;
    const cat=e=>itemCat(e.id);
    const cnt={use:0,equip:0,sigil:0,etc:0};for(const e of P.inv)cnt[cat(e)]++;
    const bagKinds=GEAR_TABS.filter(([k])=>P.inv.some(e=>cat(e)==='equip'&&ITEMS[e.id].type===k));
    if(invTab==='equip'&&!bagKinds.length)invTab='use';
    if(invTab==='equip'&&!bagKinds.some(([k])=>k===invGear))invGear=bagKinds[0][0];
    let side='';
    for(const [k,l] of [['use','Use'],['equip',''],['sigil','Sigils'],['etc','Etc']]){
      if(k!=='equip'){side+=`<button class="btn small ${invTab===k?'on':''}" role="tab" aria-selected="${invTab===k}" data-act="invtab" data-arg="${k}">${l} <span class="muted">${cnt[k]}</span></button>`;continue;}
      for(const [g,gl] of bagKinds){const on=invTab==='equip'&&invGear===g;side+=`<button class="btn small ${on?'on':''}" role="tab" aria-selected="${on}" data-act="invgear" data-arg="${g}">${gl}</button>`;}}
    h+=`<div class="sboard"><div class="tabs itabs sside" role="tablist" aria-orientation="vertical">${side}</div><div class="sgrid">`;
    if(!P.inv.length)h+=`<p class="muted">Your bag is empty.</p>`;
    else if(!cnt[invTab])h+=`<p class="muted">${{use:'No potions or scrolls. Ilsa sells them at the General Store.',equip:'No spare gear. What you wear is in the Equip window.',sigil:'No sigils yet. Every monster has a small chance to drop its sigil; socket it into gear with a free slot.',etc:'No monster loot yet.'}[invTab]}</p>`;
    // (v2.3.461, user request: "it looks very messy") the bag shows tiles: picture, how many, +refine, and a green ▲ / red ▼ when it
    // beats or loses to what you wear. A tap opens the item's card with everything else (stats, slots, the compare) and its buttons.
    const th=typeof LANG!=='undefined'&&LANG==='th';
    const rowOf=(e,i)=>{const it=ITEMS[e.id];const gc=invTab==='equip'&&typeof gearCompare==='function'?gearCompare(e):null,on=INVC.e===e;
      const arr=gc&&gc.verdict==='better'?'<b class="gca up">▲</b>':gc&&gc.verdict==='worse'?'<b class="gca dn">▼</b>':gc&&gc.verdict==='mixed'?'<b class="gca mx">◆</b>':'';
      h+=`<button class="stile bag${gc?' gcr-'+gc.verdict:''}${on?' on':''}" data-act="invopen" data-arg="${i}" title="${esc(itemName(e))}" aria-label="${esc(itemName(e))}${e.n>1?' ×'+e.n:''}">${icon(it)}${Array.isArray(e.s)?slotPips(e.s):''}${e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}${e.r?`<b class="rf">+${e.r}</b>`:''}${arr}<span class="tn" style="color:${paperCol(e.id)}">${esc(tileName(e))}</span></button>`;};
    const cardOf=(e,i)=>{const it=ITEMS[e.id];const verb=it.type==='use'?'Use':it.type==='sigil'?'Socket':it.type==='etc'?'':'Equip';
      const gc=itemCat(e.id)==='equip'&&typeof gearCompare==='function'?gearCompare(e):null;
      const acts=it.type==='accessory'&&P.eq.accessory&&P.eq.acc2?`<button class="btn small" data-act="equipacc" data-arg="${i}:accessory" title="Swap for ${esc(ITEMS[P.eq.accessory.id].name)}">Equip I</button><button class="btn small" data-act="equipacc" data-arg="${i}:acc2" title="Swap for ${esc(ITEMS[P.eq.acc2.id].name)}">Equip II</button>`:verb?`<button class="btn small" data-act="use" data-arg="${i}">${verb}</button>`:'';
      const armed=typeof DROPUI!=='undefined'&&DROPUI.arm===`${i}:${e.id}`&&now<DROPUI.t;
      const drop=`<button class="btn small ghost dropbtn${armed?' armed':''}" data-act="dropinv" data-arg="${i}:${e.id}" title="${th?'ทิ้งลงพื้น':'Drop on the ground'}">${armed?(e.n>1?(th?`ทิ้ง ×${e.n}?`:`Drop ×${e.n}?`):(th?'ทิ้ง?':'Drop?')):'🗑 '+(th?'ทิ้ง':'Drop')}</button>`;
      return `<div class="invback" data-act="invclose"></div><div class="invcard" role="dialog" aria-label="${esc(itemName(e))}"><button class="invx" data-act="invclose" aria-label="Close">✕</button>`+
        `<div class="qhead">${typeof itemIconURL==='function'?`<img src="${itemIconURL(e.id)}" alt="">`:icon(it)}<div><div class="nm" style="color:${paperCol(e.id)}">${itemName(e)}${e.n!==undefined?` <span class="muted">×${e.n}</span>`:''}</div>${typeof qtyKind==='function'?`<div class="qk">${qtyKind(it)}</div>`:''}${gc?gc.badge:''}</div></div>`+
        `<div class="qdesc"><div class="ds">${itemDesc(e,e.s&&e.s.length)}</div>${sigStripHtml(e)}${wtLine(e)}</div>${gc?`<div class="invgc">${gc.html}</div>`:''}<div class="invacts">${drop}${acts}</div></div>`;};
    // (v1.93.0) the Sigils tab is split by the gear each sigil goes into
    if(invTab==='sigil'){const KN={weapon:['Weapon','อาวุธ'],armor:['Armour','ชุดเกราะ'],head:['Head','หมวก'],shoes:['Shoes','รองเท้า'],accessory:['Accessory','เครื่องประดับ']};
      const order=['weapon','armor','head','shoes','accessory'],kindOf=e=>{const k=ITEMS[e.id].kind;return order.includes(k)?k:'other';};
      for(const k of [...order,'other']){const list=P.inv.map((e,i)=>[e,i]).filter(([e])=>cat(e)==='sigil'&&kindOf(e)===k);if(!list.length)continue;
        h+=`<h4 class="sgk sgk-${k}">${KN[k]?KN[k][th?1:0]:(th?'อื่น ๆ':'Other')} <i>${list.reduce((a,[e])=>a+(e.n||1),0)}</i></h4><div class="glist">`;for(const [e,i] of list)rowOf(e,i);h+='</div>';}}
    /* v2.0.30 (user request) the Equip tab is grouped by gear type (Weapon, Armour, Head ...) with chips to show one type,
       like the shop; the choice is kept apart from the shop's */
    else if(invTab==='equip'){h+='<div class="glist">';P.inv.forEach((e,i)=>{if(cat(e)==='equip'&&ITEMS[e.id].type===invGear)rowOf(e,i);});h+='</div>';}
    else{let g='';P.inv.forEach((e,i)=>{if(cat(e)===invTab){const keep=h;h='';rowOf(e,i);g+=h;h=keep;}});if(g)h+=`<div class="glist">${g}</div>`;}
    h+='</div></div>'; // .sgrid, .sboard
    {const ci=INVC.e?P.inv.indexOf(INVC.e):-1;if(ci>=0&&cat(INVC.e)===invTab)h+=cardOf(INVC.e,ci);else INVC.e=null;}
  }
  else if(panelKind==='skills'){
    h+=skillTreeHtml();
  }
  else if(panelKind==='smith'){
    if(inCapital())h+=`<h2>Smith Garrow</h2><div class="say">"Royal forge, royal hand. I take a blade all the way to +10, and my strikes miss less than most. Past +4 a bad one knocks it back a level, but nothing breaks at my anvil."</div>`;
    else h+=`<h2>Brannoc the Smith</h2><div class="say">"Bring me ore and gold and I'll make that blade sing. Up to +4 never fails. Past that, a bad strike knocks it back a level, but it never breaks."</div>`;
    // (v2.3.465, user request: make it fit) two tabs: Refine (your worn gear as tiles, tap one for its odds, cost and the
    // Refine button) and Ore (buy ore, smelt one into the other, forge links)
    /* (v2.3.482, user request: fit and nice like the General Store) folder tabs over one framed board; the gold and your ore
       on the pill; Refine shows your worn gear as tiles (the next level and its odds on the band) with the picked piece's
       card under them: the odds bar, what it needs and a big Refine button */
    const smTh=typeof LANG!=='undefined'&&LANG==='th',stab=['ore','forge','region','boss','cart'].includes(SMT.tab)?SMT.tab:'refine';
    h+=smithTabs(stab);
    /* (v2.3.483, user request) Forge and Map Sets are tabs of the Smith too (their boards come from js/craft.js and js/regioncraft.js) */
    if(stab==='cart'&&typeof cartCraftHtml==='function'){h+=cartCraftHtml();}else if((stab==='forge'||(stab==='region'&&typeof RC_SETS!=='undefined')||(stab==='boss'&&typeof BC_LIST!=='undefined'))&&PANELS.craft){CRAFT.tab=stab;h+=PANELS.craft();}else{
    h+=`<div class="sboard smboard">`;
    if(stab==='ore'){
    // (v1.65.0) a small daily stock of ore per hero (js/orestock.js): drops, ore veins, smelting and trade are the real source
    if(typeof oreLeft==='function')h+=`<div class="smnote">${smTh?'เหมืองเหลือแร่น้อยแล้ว บรานน็อคขายให้ไม่กี่ก้อนต่อวันต่อบัญชี (ทุกตัวละครรวมกัน) หาเพิ่มได้จากมอนสเตอร์ และการหลอมเหล็ก':'The mines are running low: Brannoc sells each account a few ores a day, shared by all its heroes. Find more from monsters and smelting iron.'}</div>`;
    h+=`<div class="smores2">`;
    for(const id of ['emberore','glintstone']){const it=ITEMS[id],have=(invFind(id)||{}).n||0,left=typeof oreLeft==='function'?oreLeft(id):99;
      h+=`<div class="smorec">${typeof itemIconURL==='function'?`<img src="${itemIconURL(id)}" alt="">`:icon(it)}<div class="grow"><div class="nm">${it.name} <span class="muted">×${have}</span></div><div class="ds">${it.desc}</div>${typeof oreLeft==='function'?`<div class="ds orel">${left} of ${ORE_DAILY} left today</div>`:''}</div>`+
        `<button class="btn small smbuy" data-act="buyore" data-arg="${id}" ${P.gold<it.price||left<=0?'disabled':''}>${left<=0?'Sold out':`<i class="coin"></i>${fmt(it.price)}`}</button></div>`;}
    h+=`</div>`;
    if(typeof resmeltHtml==='function')h+=`<div class="smresm">${resmeltHtml()}</div>`; // (v1.65.1) swap one ore for the other at the anvil (js/orestock.js)
    }else{
    if(!inCapital())h+=`<div class="smnote">Brannoc refines up to +${BRANNOC_MAX}. Past that, only Smith Garrow in Aurelmark has the skill.</div>`;
    const gear=['weapon','armor','head','accessory','acc2','shoes'].filter(s=>P.eq[s]).map(s=>({e:P.eq[s],key:'eq:'+s,where:'equipped'}));
    if(!gear.length)h+=`<p class="muted">You have no gear equipped. Put a piece on to refine it.</p>`;
    const cap=refineCap();if(!gear.some(g=>g.key===SMT.peek))SMT.peek=(gear.find(g=>(g.e.r||0)<cap)||gear[0]||{}).key||null;
    h+=`<div class="glist smgrid">`;let det='';
    for(const {e,key} of gear){const r=e.r||0,next=r+1,mat=refineMat(e.id),has=!!invFind(mat),fee=refineFee(next),on=SMT.peek===key,armed=refineArm===key,odds=Math.round(refineOdds(next)*100),risk=odds<100,top=r>=10||r>=cap;
      const ready=!top&&has&&P.gold>=fee;
      h+=`<button class="stile smt${on?' sel':''}${top?' max':''}" data-act="smpeek" data-arg="${key}" aria-pressed="${on}" title="${esc(itemName(e))}">${r?`<b class="rf">+${r}</b>`:''}${ready?'<b class="smok">✓</b>':''}${icon(ITEMS[e.id])}${smSlotDots(e)}`+
        `<span class="sp">${top?'MAX':`+${next} · <b class="${odds>=100?'ok':odds>=50?'mid':'low'}">${odds}%</b>`}</span></button>`;
      if(on){const oc=odds>=100?'ok':odds>=50?'mid':'low';
        det=`<div class="smcard"><div class="smhead">${typeof itemIconURL==='function'?`<img src="${itemIconURL(e.id)}" alt="">`:icon(ITEMS[e.id])}<div class="grow"><div class="nm" style="color:${paperCol(e.id)}">${itemName(e)}</div>`+
          (top?`<div class="ds">${r>=10?'Fully refined.':`+${cap} is as far as Brannoc goes. Smith Garrow in Aurelmark can take it to +10.`}</div></div></div>`+smSlotRow(e,smTh):
          `<div class="smstep"><b>+${r}</b><i>➜</i><b class="nx">+${next}</b></div></div></div>`+smSlotRow(e,smTh)+
          `<div class="smodds"><span>${smTh?'โอกาสสำเร็จ':'Success'}</span><div class="smbar ${oc}"><i style="width:${odds}%"></i></div><b class="${oc}">${odds}%</b></div>`+
          (risk?`<div class="smwarn">${smTh?'ถ้าพลาด จะลดลง 1 ขั้น (ของไม่พัง)':'If it fails it drops one level (it never breaks)'}</div>`:'')+
          `<div class="smfoot"><div class="cms">${itemChip(mat,1)}${goldChip(fee)}</div><button class="btn awbtn smgo" data-act="refine" data-arg="${key}" ${!has||P.gold<fee?'disabled':''}>${armed?'Sure?':'Refine'}</button></div>`)+`</div>`;}}
    h+=`</div>`+det;}
    h+=`</div>`; // .smboard
    }
  }
  else if(panelKind==='storage'){
    h+=`<h2>Wenna the Keeper</h2><div class="say">"Leave it with me, love. It'll be right here when you come back."</div>`;
    /* (v2.3.480, user request: like the new shop) Your bag / In storage are folder tabs over one framed board; the kinds
       run down its left side (All, Use, each kind of gear, Sigils, Etc); Store all / Take all sit on a bar over the tiles */
    const stTh=typeof LANG!=='undefined'&&LANG==='th',side=STO.side==='store'?'store':STO.side==='cart'&&typeof hasCart==='function'&&hasCart()?'cart':'bag',busy=CS.busy||CS.oldSt,stoCt=typeof hasCart==='function'&&hasCart();
    h+=`<div class="tabs stabs"><button class="btn small ${side==='bag'?'on':''}" data-act="stoside" data-arg="bag">${stoCt?(stTh?'กระเป๋า':'Bag'):'Your bag'} <span class="muted">${P.inv.length}</span></button>`+(stoCt?`<button class="btn small ${side==='cart'?'on':''}" data-act="stoside" data-arg="cart">${stTh?'รถเข็น':'Cart'} <span class="muted">${P.cart.length}</span></button>`:'')+`<button class="btn small ${side==='store'?'on':''}" data-act="stoside" data-arg="store">${stoCt?(stTh?'คลัง':'Storage'):'In storage'} <span class="muted">${P.storage.length}</span></button>`+
      `<span class="shopstat"><span class="gold stocap">${stTh?'คลัง':'Storage'} ${P.storage.length}/${STORAGE_MAX}</span>${typeof shopWeightHtml==='function'?shopWeightHtml():''}</span></div>`;
    if(CS.shared)h+=`<p class="muted stoshared">${busy?'Saving…':'Shared by all your characters.'}</p>`;
    const show=typeof stoShow==='function'?stoShow:()=>true,arr=side==='bag'?P.inv:side==='cart'?P.cart:P.storage,act=side==='bag'?'store':side==='cart'?'stoc':'take',lbl=side==='store'?'Take':'Store';
    const both=[...P.inv,...P.storage,...(side==='cart'?P.cart:[])],cnt={all:both.length,use:0,equip:0,sigil:0,etc:0};for(const e of both){const c=itemCat(e.id);if(c in cnt)cnt[c]++;}
    const kinds=GEAR_TABS.filter(([k])=>both.some(e=>itemCat(e.id)==='equip'&&ITEMS[e.id].type===k));
    if(stoTab==='equip'&&STO.gear!=='all'&&!kinds.some(([k])=>k===STO.gear))STO.gear='all';
    let sideH='';
    for(const [k,l] of [['all','All'],['use','Use'],['equip',''],['sigil','Sigils'],['etc','Etc']]){
      if(k!=='equip'){sideH+=`<button class="btn small ${stoTab===k?'on':''}" role="tab" aria-selected="${stoTab===k}" data-act="stotab" data-arg="${k}">${l} <span class="muted">${cnt[k]}</span></button>`;continue;}
      for(const [g,gl] of kinds){const on=stoTab==='equip'&&STO.gear===g;sideH+=`<button class="btn small ${on?'on':''}" role="tab" aria-selected="${on}" data-act="stogear" data-arg="${g}">${gl}</button>`;}}
    h+=`<div class="sboard"><div class="tabs itabs sside" role="tablist" aria-orientation="vertical">${sideH}</div><div class="sgrid">`;
    const list=arr.map((e,i)=>[e,i]).filter(([e])=>show(e));
    if(list.length)h+=`<div class="row sellbar stobar"><div class="grow"><span class="gold">${fmt(list.reduce((a,[e])=>a+(e.n||1),0))}</span><small>${side!=='store'?(stTh?'ชิ้น · แตะเพื่อดูและฝาก':'items · tap one to see and store it'):(stTh?'ชิ้น · แตะเพื่อดูและเอาออก':'items · tap one to see and take it')}</small></div>`+
      `<button class="btn small" data-act="${side==='bag'?'storeall':side==='cart'?'stocall':'takeall'}" ${busy?'disabled':''}>${side==='store'?'Take all':'Store all'}</button></div>`;
    else h+=`<p class="muted">${!arr.length?(side==='bag'?'Empty.':side==='cart'?(stTh?'รถเข็นว่าง':'Your cart is empty.'):'Nothing stored yet.'):'Nothing of this kind here.'}</p>`;
    // (v2.3.465, user request: make it fit) tiles: tap one in your bag to store it, one in storage to take it (a stack asks how many)
    const stoRow=([e,i])=>{const lk=side==='cart'&&e.lk;return `<button class="stile bag${lk?' culk':''}" data-act="${act}" data-arg="${i}" title="${esc(lbl+': '+itemName(e))}" aria-label="${esc(lbl+': '+itemName(e))}${lk?' 🔒':''}"${lk?' disabled':''}>${icon(ITEMS[e.id])}${typeof slotPips==='function'&&Array.isArray(e.s)?slotPips(e.s):''}${lk?'<b class="culki">🔒</b>':''}${e.n!==undefined&&e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}${e.r?`<b class="rf">+${e.r}</b>`:''}<span class="tn" style="color:${paperCol(e.id)}">${esc(tileName(e))}</span>${typeof sigTileStats==='function'?sigTileStats(e.id):''}</button>`;};
    // (v2.0.37) gear grouped by type, sigils by the gear they go into (like the bag and cart)
    if(list.length)h+=`<div class="stogrid">`+(typeof cartGroups==='function'&&((stoTab==='equip'&&STO.gear==='all')||stoTab==='sigil')?cartGroups(list,stoRow,stoTab):`<div class="glist">${list.map(stoRow).join('')}</div>`)+`</div>`;
    h+=`</div></div>`; // .sgrid, .sboard
  }
  else if(panelKind==='equip'){S=computeStats();
    const slotBox=s=>{const e=P.eq[s];return `<div class="eqslot" data-slot="${s}">${e?icon(ITEMS[e.id]):'<span class="ico" style="background:#2a3240"></span>'}<div class="grow"><div class="eqk">${SLOT_NAME[s]||s}</div>`+
      (e?`<div class="nm" style="color:${rarityCol(e.id)}">${itemName(e)}</div><div class="ds">${itemDesc(e,1)}</div>${sigStripHtml(e)}</div><button class="eqrm" data-act="unequip" data-arg="${s}" title="Remove ${esc(ITEMS[e.id].name)}" aria-label="Remove ${esc(ITEMS[e.id].name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`:`<div class="muted">Empty</div></div>`)+`</div>`;}; // (v1.53.1) Remove is a small ✕ in the card's corner
    h+=`<h2>Equipment</h2><div class="sub">Refine gear with Brannoc the Smith in Hearthvale.</div>`;
    h+=`<div class="eqgrid"><div class="eqcol">${slotBox('head')}${slotBox('face')}${slotBox('mouth')}${slotBox('accessory')}</div><canvas id="eqCv" width="240" height="300" aria-label="Your character"></canvas><div class="eqcol">${slotBox('weapon')}${slotBox('armor')}${slotBox('shoes')}${slotBox('acc2')}</div></div>`;
    if(typeof statPartsHtml==='function')h+=statPartsHtml()+`<div class="dv"><div><span>Weight</span><span>${fmt(carryWeight())}/${fmt(maxWeight())}</span></div></div>`;else // (v1.93.0) each stat split into base, skills, gear, sigils and buffs (js/statparts.js)
    h+=`<div class="dv"><div><span>ATK</span><span>${S.atk}</span></div><div><span>MATK</span><span>${S.matk}</span></div><div><span>DEF</span><span>${S.def}</span></div><div><span>HIT</span><span>${S.hit}</span></div>`+
      `<div><span>FLEE</span><span>${S.flee}</span></div><div><span>CRIT</span><span>${S.crit}</span></div><div><span>ASPD</span><span>${aspdOf(S.delay)}</span></div><div><span>Weight</span><span>${fmt(carryWeight())}/${fmt(maxWeight())}</span></div></div>`;
  }
  else if(panelKind==='mob'){const d=MOBS[panelArg];if(!d){closePanel();return;}S=computeStats();
    const pc=c=>{const v=c*100;return(v>=10||v===Math.round(v)?Math.round(v):v.toFixed(1))+'%';};
    const where=Object.values(ZONES).filter(z=>z.mobs&&z.mobs.some(([t])=>t===d.id)).map(z=>z.name).join(', ');
    h+=`<h2>${esc(d.name)}</h2><div class="sub">Lv ${d.lv}${d.boss?' · boss':''}${d.undead?' · undead':''} · ${d.aggro?'attacks on sight':'passive until hit'}${d.range?' · ranged':''}</div>`;
    h+=`<div class="dv"><div><span>HP</span><span>${fmt(d.hp)}</span></div><div><span>ATK</span><span>${d.atk*HP_K}</span></div><div><span>DEF</span><span>${d.def}</span></div><div><span>FLEE</span><span>${d.flee}</span></div>`+
      `<div><span>Base EXP</span><span>${fmt(d.exp)}</span></div><div><span>Job EXP</span><span>${fmt(d.jexp)}</span></div>`+
      `<div><span>Your hit chance</span><span>${clamp(80+S.hit-d.flee,5,100)}%</span></div><div><span>You dodge</span><span>${100-mobHitChance(d)}%</span></div><div><span>Your crit chance</span><span>${Math.round(mobCritChance(d,S.crit))}%</span></div></div>`;
    h+=`<h3>Drops</h3>`+d.drops.map(([id,c])=>`<div class="row">${icon(ITEMS[id])}<div class="grow"><div class="nm">${ITEMS[id].name}</div></div><span>${pc(c)}</span></div>`).join('')+
      `<div class="row">${icon(ITEMS[d.id+'_sig'])}<div class="grow"><div class="nm">${d.name} Sigil</div><div class="ds">${d.sig.kind}: ${d.sig.txt}</div></div><span>${pc(d.sigChance||SIG_CHANCE)}</span></div>`;
    h+=`<h3>Element</h3><div class="sub"><span style="color:${ELEM[d.el||'neutral'].col}">${ELEM[d.el||'neutral'].name}</span>`+(weakTo(d.el).length?` · weak to ${weakTo(d.el).map(e=>ELEM[e].name).join(', ')}`:'')+`</div>`+(d.ail?`<h3>Inflicts</h3><div class="sub">${AILS[d.ail[0]].name} (${Math.round(d.ail[1]*100)}% per hit, ${d.ail[2]}s): ${AILS[d.ail[0]].desc.toLowerCase()}</div>`:'');
    if(typeof mobRace==='function'){const r=mobRace(d),z=mobSize(d),rb=raceBonus(r);h+=`<h3>Size and race</h3><div class="sub">${SIZES[z].name} · <span style="color:${RACES[r].col}">${RACES[r].name}</span> · your ${weaponType()==='none'?'bare hands':weaponType()} deal ${sizePct(d)}% to ${SIZES[z].name.toLowerCase()} monsters${rb?` · your gear adds +${rb}% vs ${RACES[r].name}`:''}</div>`;}
    h+=`<h3>Found in</h3><div class="sub">${where||'Unknown'}</div>`;}
  else if(panelKind==='help'){
    h+=(typeof helpPhoneHtml==='function'?helpPhoneHtml():'')+`
    <h3>Elements</h3><div class="sub">Fire beats Earth, Earth beats Wind, Wind beats Water, Water beats Fire (×1.5); the same element resists itself. Holy and Shadow deal double to each other. Each monster picture carries a badge of its element, and Gale weapons or a Wind Sigil make your attacks wind.</div><h3>Size and race</h3><div class="sub">Monsters are Small, Medium or Large. Axes hit Large ones hardest, bows and swords lose some bite on them, maces suit Medium ones (physical damage only). Each monster also has a race (Beast, Insect, Plant, Spirit, Undead, Fiend, Construct); charms forged at the smithy add damage against one.</div><h3>Ailments</h3><div class="sub">Poison, stun, sleep, freeze, silence and blind. VIT resists poison, stun and freeze; INT resists sleep, silence and blind. Remedy Draught (General Store) and Mend cure them.</div><h3>Name colours</h3><div class="sub">Blue: players · green: your party · grey: guests · white: calm monsters · red: monsters that attack on sight · gold: bosses</div><h3>Chat commands</h3><div class="sub">/help · /where · /who · /sit · /stand · /exp · /roll · /emotes · /clear<br>/w Name text · /r text · /invite Name · /p text · /leave · /kick Name · /friend Name · /friends</div><h3>Keys</h3><div class="dv"><div><span>Right-click monster</span><span>monster info</span></div><div><span>F1–F8</span><span>hotbar (row 3 when shown)</span></div><div><span>Alt+1–8</span><span>hotbar row 2 (⊞ adds rows)</span></div><div><span>Insert</span><span>sit / stand</span></div><div><span>Alt+E</span><span>items</span></div><div><span>Alt+S</span><span>skills</span></div><div><span>Alt+A</span><span>stats</span></div><div><span>Alt+L</span><span>emotes</span></div><div><span>Alt+V</span><span>hide status box</span></div><div><span>F12</span><span>hide hotbar</span></div><div><span>Click item</span><span>pick it up</span></div><div><span>Enter</span><span>chat</span></div><div><span>E</span><span>emotes</span></div><div><span>1–4</span><span>skills</span></div><div><span>5–8</span><span>tonics, scroll</span></div><div><span>C / I / K</span><span>windows</span></div><div><span>X</span><span>sit</span></div><div><span>Tab</span><span>target</span></div><div><span>Shift+click</span><span>attack in place</span></div><div><span>Drag a title</span><span>move a window</span></div><div><span>M</span><span>world map</span></div><div><span>Click minimap</span><span>bigger / smaller</span></div><div><span>Esc</span><span>close</span></div></div>
    <h3>Sound</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-act="music">Music: ${AU.music?'on':'off'}</button><button class="btn small" data-act="sfxt">Sound effects: ${AU.sfx?'on':'off'}</button>${typeof skyOn!=='undefined'?`<button class="btn small" data-act="weathert">Weather effects: ${skyOn?'on':'off'}</button>`:''}</div>
    <h3>Playing together</h3><p class="ds"><span>Everyone who has this page open at the same time shares the world. You can see each other walking around, chat with the Chat button, and send emotes from the emote button. Hunting near another player gives you both a party bonus of +25% EXP. The log announces big moments like level milestones, rare sigils and boss kills to everyone.</span> ${NET.room?`<span class="gold">You are connected.</span>`:'<span>Chat is offline in this view, so you are playing solo.</span>'}</p>
    <h3>Adventure</h3><button class="btn" data-act="newgame">Start a new adventure</button>`;
  }
  else if(panelKind==='shop'){
    if(inCapital())h+=`<h2>Aurel Market</h2><div class="say">“Only the Royal Stock here: the city's own steel and finest tonics, made for those who have walked far. For the everyday things, Ilsa in Hearthvale has you covered.” — Tavi</div>`;
    else h+=`<h2>General Store</h2><div class="say">“Tonics, steel and sturdy cloth. And I'll buy whatever you dragged out of the wilds.” — Ilsa</div>`;
    h+=`<div class="tabs stabs"><button class="btn small ${shopTab==='buy'?'on':''}" data-act="tab" data-arg="buy">Buy</button><button class="btn small ${shopTab==='sell'?'on':''}" data-act="tab" data-arg="sell">Sell</button><span class="shopstat" style="margin-left:auto"><span class="gold">${fmt(P.gold)} gold</span>${shopWeightHtml()}</span></div>`;
    /* (v2.3.474, user request) the shop is one framed board: Buy / Sell are folder tabs on top of it, the kinds of goods
       run down its left side and the goods fill the rest (css: .sboard); a tapped item's card docks under it (js/qty.js) */
    h+=`<div class="sboard">`;
    /* (v2.3.475, user request) the side list: Use, then each kind of gear (Weapon, Armour, Head, ...) in place of one "Equip",
       then Sigils and Etc. Tapping Weapon while buying opens the Job list under it; tapping it again folds it. */
    const buyRow=id=>{const it=ITEMS[id];const why=it.type==='use'?null:canEquip(it),poor=P.gold<it.price;
      // (v2.3.458, user request) the shop shows its goods as tiles: the item's picture and its price; a tap opens the item's card to buy
      const nolv=why&&P.lv<it.lv; // (v2.3.476, user request) gear this hero can't use is greyed, with why on a badge: a red ✕ (wrong job) or the level it needs
      return `<button class="stile${poor?' poor':''}${why?' nofit':''}" data-act="buy" data-arg="${id}" title="${esc(it.name)}${why?' · '+esc(why):''}" aria-label="${esc(it.name)}, ${fmt(it.price)} gold">${icon(it)}${slotPips(it.slots?Array(it.slots).fill(null):null)}${why?`<b class="nf${nolv?' lv':''}" aria-hidden="true">${nolv?'<small>Lv</small>'+it.lv:'✕'}</b>`:''}<span class="sp"><i class="coin"></i>${fmt(it.price)}</span></button>`;};
    const sellRow=([e,i])=>{const it=ITEMS[e.id];if(it.noShop)return `<button class="stile sell nobuy" data-act="sellt" data-arg="${i}" title="${esc(itemName(e))}" aria-label="${esc(itemName(e))}${e.n>1?' ×'+e.n:''}, ${sbT('Not for shops')}">${icon(it)}${Array.isArray(e.s)?slotPips(e.s):''}${e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}<span class="sp">${sbT('Not for shops')}</span></button>`;const rate=typeof sellRate==='function'&&it.type==='etc'?sellRate(e.id):1,each=Math.max(1,Math.round((typeof sellValueOf==='function'?sellValueOf(e):sellValue(e.id))*rate));return `<button class="stile sell" data-act="sellt" data-arg="${i}" title="${esc(itemName(e))}" aria-label="${esc(itemName(e))}${e.n>1?' ×'+e.n:''}, ${fmt(each)} gold">${icon(it)}${e.n>1?`<b class="cnt">${fmt(e.n)}</b>`:''}${e.r?`<b class="rf">+${e.r}</b>`:''}${slotPips(Array.isArray(e.s)?e.s:null)}<span class="sp${rate<1?' low':''}"><i class="coin"></i>${fmt(each)}${rate<1?`<small>${Math.round(rate*100)}%</small>`:''}</span></button>`;};
    const buying=shopTab==='buy',fromCart=!buying&&typeof shopFromCart==='function'&&shopFromCart(),sellArr=fromCart?P.cart:P.inv,ids=buying?shopStock():sellArr.map(e=>e.id);const cnt={};for(const id of ids){const c=itemCat(id);cnt[c]=(cnt[c]||0)+1;}
    const tabs=CAT_TABS.filter(([k])=>cnt[k]);if(tabs.length&&!cnt[shopCat])shopCat=tabs[0][0];
    const gearIds=ids.filter(id=>itemCat(id)==='equip'),kinds=GEAR_TABS.filter(([k])=>gearIds.some(id=>ITEMS[id].type===k));
    if(shopCat==='equip'&&kinds.length&&!kinds.some(([k])=>k===shopGear))shopGear=kinds[0][0];
    if(!(buying&&shopCat==='equip'&&shopGear==='weapon'))shopJobOpen=false;
    let jobHtml='',weapons=gearIds.filter(id=>ITEMS[id].type==='weapon');
    // (v2.3.476, user request) no Job list in the shop any more: every weapon shows, and the ones this hero can't use are greyed
    const fit=id=>P.gold>=ITEMS[id].price&&!canEquip(ITEMS[id]);
    let side='';
    for(const [k,l] of tabs){
      if(k!=='equip'){side+=`<button class="btn small ${shopCat===k?'on':''}" role="tab" aria-selected="${shopCat===k}" data-act="shopcat" data-arg="${k}">${l} <span class="muted">${cnt[k]}</span></button>`;continue;}
      for(const [g,gl] of kinds){const on=shopCat==='equip'&&shopGear===g,part=gearIds.filter(id=>ITEMS[id].type===g),job=g==='weapon'&&buying&&jobHtml;
        const pick=job&&!shopJobOpen&&gearJob!=='all'&&CLASSES[gearJob]?`<small class="sjpick" translate="no">${esc(CLASSES[gearJob].name)}</small>`:'';
        side+=`<button class="btn small sgear${on?' on':''}${job?' hasjob':''}${on&&shopJobOpen?' open':''}" role="tab" aria-selected="${on}"${job?` aria-expanded="${on&&shopJobOpen}"`:''} data-act="shopgear" data-arg="${g}">${gl}${pick} <span class="muted">${part.length}</span>${buying&&part.some(fit)?'<i class="fdot" title="Something here you can buy and wear now"></i>':''}</button>`;
        if(job&&on&&shopJobOpen)side+=`<div class="sjobs">${jobHtml}</div>`;}}
    h+=`<div class="tabs itabs sside" role="tablist" aria-orientation="vertical">${side}</div>`;
    h+=`<div class="sgrid">`;
    if(buying){
      if(shopCat==='equip'){const list=shopGear==='weapon'?weapons:gearIds.filter(id=>ITEMS[id].type===shopGear);h+=`<div class="glist">${list.map(buyRow).join('')}</div>`;}
      else h+=`<div class="glist">${ids.filter(id=>itemCat(id)===shopCat).map(buyRow).join('')}</div>`;}
    else if(fromCart){ // (v2.3.530, user request) sell straight from the pushcart: its things as tiles, Sell all from the cart (locked stay)
      h+=shopSrcHtml();if(typeof cartSellBar==='function')h+=cartSellBar(shopCat);
      const mine=P.cart.map((e,i)=>[e,i]).filter(([e])=>itemCat(e.id)===shopCat&&(shopCat!=='equip'||ITEMS[e.id].type===shopGear));
      const row=x=>{const e=x[0];let t=sellRow(x).replace('data-act="sellt"','data-act="sellc"');if(e.lk)t=t.replace('class="stile sell"','class="stile sell culk" disabled').replace('</button>','<b class="culki">🔒</b></button>');return t;};
      h+=mine.length?`<div class="glist">${mine.map(row).join('')}</div>`:`<p class="muted">${P.cart.length?'Nothing of this kind in the cart.':'Your cart is empty.'}</p>`;}
    else{if(typeof shopSrcHtml==='function')h+=shopSrcHtml();const etc=P.inv.filter(e=>typeof sbLootOk==='function'?sbLootOk(e):ITEMS[e.id].type==='etc'&&!ITEMS[e.id].keep);const tot=etc.reduce((a,e)=>a+(typeof sellFor==='function'?sellFor(e,e.n):sellValue(e.id)*e.n),0);
      /* (v2.3.477, user request) every Sell tab has a Sell all bar: Etc sells the monster loot (as before); the others sell
         what the tab shows, minus anything kept and, for gear, the valuable pieces (js/shopsafe.js sbCatList) */
      if(shopCat==='etc')h+=`<div class="row sellbar"><div class="grow"><span class="gold"><i class="coin"></i>${fmt(tot)}</span><small>${P.inv.some(e=>e.id==='emberore'||e.id==='glintstone')?'Monster loot · refining ore stays':'Monster loot'}</small></div><button class="btn small" data-act="sellall" ${tot?'':'disabled'}>Sell all</button></div>`;
      else if(typeof sbCatList==='function'){const l=sbCatList(),t=l.reduce((a,e)=>a+(typeof sellFor==='function'?sellFor(e,e.n||1):sbEach(e)*(e.n||1)),0),kept=shopCat==='equip'&&P.inv.some(e=>ITEMS[e.id].type===shopGear&&sbValuable(e));
        if(l.length||kept)h+=`<div class="row sellbar"><div class="grow"><span class="gold"><i class="coin"></i>${fmt(t)}</span>${kept?'<small>Valuable gear stays</small>':''}</div><button class="btn small" data-act="sellcat" ${l.length?'':'disabled'}>Sell all</button></div>`;}
      // (user request) the cart's Sell all lives on the Cart side of the Bag / Cart switch now, not under the bag
      if(!P.inv.length)h+=`<p class="muted">Nothing to sell.</p>`;
      // (v2.3.461, user request) the Sell tab shows your things as tiles too: picture, how many, gold each; a tap opens the item's card to sell
      const mine=P.inv.map((e,i)=>[e,i]).filter(([e])=>itemCat(e.id)===shopCat);
      if(shopCat==='equip'){const g=mine.filter(([e])=>ITEMS[e.id].type===shopGear);if(g.length)h+=`<div class="glist">${g.map(sellRow).join('')}</div>`;} /* (v2.3.9, user request) selling needs no Job filter: every piece you carry shows */else if(mine.length)h+=`<div class="glist">${mine.map(sellRow).join('')}</div>`;}
    h+=`</div></div>`; // .sgrid, .sboard
  }
  else if(panelKind==='job'){
    h+=`<h2>Guild Hall</h2>`;
    if(P.cls!=='novice')h+=jobHallHtml(c);
    else if(P.jl<10)h+=`<div class="say">“Every calling starts in the meadow. Reach Job Level 10 and come see me. You're at ${P.jl} now.” — Corvin</div>`;
    else{h+=`<div class="say">“You've earned it. Every calling has its own story, and you have to live it before the guild gives you the name. Talk to me again and pick the one to begin. You can change your mind before the end.” — Corvin</div><div class="choice">`;
      for(const id of JOB_FIRST){const k=CLASSES[id];h+=`<div class="jcard">${typeof jsImg==='function'?jsImg(id):''}<b translate="no" style="color:${k.col}">${k.name}</b><small>${k.desc}</small><small>Starts with: ${ITEMS[k.gift].name}</small></div>`;}
      h+=`</div>`;}
    h+=respecHtml();
    h+=`<h3>Hunting contracts</h3>`;
    const hitNote=`<div class="ds" style="margin-bottom:4px">Only monsters that you or your pet hit are counted.</div>`; // (v2.3.729, user request)
    const mobZone=id=>(Object.values(ZONES).find(z=>(z.mobs||[]).some(x=>x[0]===id))||{}).name||'';
    if(P.quest){const q=P.quest,m=MOBS[q.mob];h+=hitNote+`<div class="row">${mobChip(q.mob,q.need,q.have)}<div class="grow"><div class="nm">Defeat ${q.need} ${m.name}</div><div class="ds">Progress ${q.have}/${q.need}</div><div class="ds">Reward ${fmt(q.exp)} EXP, ${fmt(q.gold)} gold</div><div class="ds muted">${mobZone(q.mob)}</div></div><button class="btn small" data-act="qdrop">Abandon</button></div>`;}
    else{h+=`<div class="ds" style="margin-bottom:4px">Take one contract at a time. It completes automatically wherever you are.</div>`+hitNote;
      for(const o of contractOffers()){const m=MOBS[o.mob];h+=`<div class="row">${mobChip(o.mob,o.need,null)}<div class="grow"><div class="nm">Defeat ${o.need} ${m.name} <span class="muted">Lv ${m.lv}</span></div><div class="ds">Reward ${fmt(o.exp)} EXP, ${fmt(o.jexp)} job EXP, ${fmt(o.gold)} gold</div><div class="ds muted">${mobZone(o.mob)}</div></div><button class="btn small" data-act="qtake" data-arg="${o.mob}">Accept</button></div>`;}}
  }
  else if(panelKind==='emote'){
    h+=`<h2>Emotes</h2><div class="sub">Everyone nearby sees it over your head. You can also type /heart, /gg and so on in chat.</div><div class="emgrid">`;
    for(const [k,l] of EMOTES)h+=`<button class="emb" data-act="emote" data-arg="${k}"><img alt="" src="${emoteThumb(k)}"><span>${l}</span></button>`;
    h+=`</div>`;
  }
  else if(panelKind==='heal'){
    h+=`<h2>Chapel</h2><div class="say">“Rest a moment, traveller. The light asks nothing of you.” — Sister Maren</div><button class="btn" data-act="heal">Receive a blessing (full HP and SP)</button>`;
  }
  else if(panelKind==='warp'){
    h+=`<h2>Waystation</h2><div class="say">“Where to? And if your feet are sore, the bunks upstairs are clean.” — Tobin</div>`;
    if(typeof warpCardsHtml==='function')h+=warpCardsHtml();else ZONE_ORDER.slice(1).forEach((id,i)=>{const D=ZONES[id];const ok=P.visited.includes(id);const cost=(i+1)*60; // v1.40.4 picture cards (js/travelcards.js)
      h+=`<div class="row"><div class="grow"><div class="nm">${D.name}</div><div class="ds">${D.lvl}${ok?'':' · not visited yet'}${NET.wb&&NET.wb.z===id?` · <span style="color:#ff9a7a">World boss: ${MOBS[NET.wb.b].name}</span>`:''}</div></div><span class="gold">${cost}</span><button class="btn small" data-act="warp" data-arg="${id}" ${ok&&P.gold>=cost?'':'disabled'}>Travel</button></div>`;});
    h+=innHtml();
  }
  if(PANELS[panelKind])h+=PANELS[panelKind]();
  if(typeof panelHtmlCut==="function")try{h=panelHtmlCut(h);}catch(e){}
  panel.classList.toggle("shopwood",panelKind==="shop"||panelKind==="items"||panelKind==="storage"||panelKind==="smith"||panelKind==="craft");panel.classList.toggle("crwood",panelKind==="craft"||(panelKind==="smith"&&(SMT.tab==="forge"||SMT.tab==="region"||SMT.tab==="boss")));panel.classList.toggle("stowood",panelKind==="storage");panel.classList.toggle("smwood",panelKind==="smith");panel.classList.toggle("bagwood",panelKind==="items"); // (v2.3.458) the shop in wood and parchment (css: #panel.shopwood)
  panel.classList.add("wood"); // (v2.3.460, user request) and every other window too (css: #panel.wood)
  panel.innerHTML=h;if(typeof panelHtmlDone==="function")try{panelHtmlDone();}catch(e){} // (v2.3.29) long lists are cut before anything measures them (js/panelfold.js)
  if(panelKind==='equip')drawEquipDoll();
}
const emThumbs={};function emoteThumb(k){if(!emThumbs[k]){const c=document.createElement('canvas');c.width=c.height=64;drawEmoteIcon(c.getContext('2d',{willReadFrequently:true}),k,32,32,52);emThumbs[k]=c.toDataURL();}return emThumbs[k];}
const STORAGE_MAX=300; // (user request) was 120; the server allows 400 entries (routes/embervale/index.js STORAGE_MAX_ENTRIES)
let refineArm=null;
function findGear(key){const[w,v]=key.split(':');if(w==='eq')return P.eq[v]?{e:P.eq[v],slot:v}:null;const i=P.inv.findIndex(e=>String(e.uid)===v);return i<0?null:{e:P.inv[i],idx:i};}
function doRefine(key){const g=findGear(key);if(!g){refineArm=null;refreshPanel();return;}const e=g.e,next=(e.r||0)+1;if(next>refineCap())return;
  const mat=refineMat(e.id),fee=refineFee(next),chance=refineOdds(next);
  if(!invFind(mat)||P.gold<fee){addLog(`You need ${ITEMS[mat].name} and ${fmt(fee)} gold.`,'l-bad');return;}
  if(chance<1&&refineArm!==key){refineArm=key;refreshPanel();return;} // risky: ask once more
  refineArm=null;takeItem(mat);P.gold-=fee;
  if(Math.random()<chance){e.r=next;sfx('refineOk');fx.push({k:'ring',x:P.x,y:P.y,r:46,col:'#ffcf5a',t0:now,dur:.5});
    addLog(`Success! It is now ${itemName(e)}.`,'l-good');floatT(P.x,P.y-50,`+${next}!`,'#ffcf5a',20);
    if(next>=7)announce('refine',`${next}:${e.id}`);}
  else{sfx('refineFail');shakeUntil=now+.25;fx.push({k:'poof',x:P.x,y:P.y-10,col:'#9aa0aa',t0:now,dur:.6});
    // (v2.3.174, user request) a failed refine no longer destroys the piece (and its sigils): it slips back one level
    e.r=Math.max(0,next-2);
    addLog(`The refine failed. It slipped back to ${itemName(e)}.`,'l-bad');floatT(P.x,P.y-50,'Slipped! −1','#ff8a7a',18);}
  S=computeStats();P.hp=Math.min(P.hp,S.maxhp);P.sp=Math.min(P.sp,S.maxsp);rebuildHotbar();refreshPanel();save(true);}
function drawEquipDoll(){const c=document.getElementById('eqCv');if(!c)return;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
  g.setTransform(3,0,0,3,0,0);const main=ctx;ctx=g;
  try{drawPlayer({name:P.name,look:P.look,cls:P.cls,eq:P.eq,x:40,y:82,face:1,back:false,moving:false,sitting:false,held:true},P.eq.weapon&&P.eq.weapon.id);}finally{ctx=main;}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
// a Novice becomes a first job: since v1.16.0 only when its story is finished (js/jobstory.js calls this)
function becomeJob(arg){if(!P||P.cls!=='novice'||P.jl<10||!CLASSES[arg]||CLASSES[arg].tier)return false;const k=CLASSES[arg];P.cls=arg;P.jl=1;P.jexp=0;P.skillPts=0;giveItem(k.gift,1);
    const idx=P.inv.findIndex(e=>e.id===k.gift);if(idx>=0)useInv(idx);
    fx.push({k:'lvl',x:P.x,y:P.y,t0:now,dur:2,txt:k.name.toUpperCase(),col:k.col});sfx('fanfare');announce('job',arg);addLog(`You are now a ${k.name}! Your ${ITEMS[k.gift].name} is equipped. Earn job levels to learn new skills.`,'l-rare');rebuildHotbar();S=computeStats();
    if(typeof refreshPanel==='function')refreshPanel();if(typeof save==='function')save(true);return true;}
panel.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,arg=b.dataset.arg;
  if(a==='close')return closePanel();
  if(PANEL_ACTS[a])return PANEL_ACTS[a](arg,b);
  if(a==='refine')return doRefine(arg);
  if(a==='store'){const e=P.inv[+arg];if(!e||CS.busy||CS.oldSt)return;const next=storageWith(P.storage,e);
    if(!next){addLog('Storage is full.','l-bad');return;}
    storageApply(next,()=>{const k=P.inv.indexOf(e);if(k>=0)P.inv.splice(k,1);},()=>{P.inv.push(e);});return;}
  if(a==='take'){const i=+arg,e=P.storage[i];if(!e||CS.busy||CS.oldSt)return;if(carryWeight()+itemWeight(e.id)*(e.n||1)>maxWeight()){addLog(`Too heavy to carry ${itemName(e)}.`,'l-bad');return;}
    const next=P.storage.filter((_,k)=>k!==i);let into=null;
    storageApply(next,()=>{into=e.n!==undefined?invFind(e.id):null;if(into)into.n+=e.n;else P.inv.push(e);},
      ()=>{if(into){into.n-=e.n;if(into.n<=0){const k=P.inv.indexOf(into);if(k>=0)P.inv.splice(k,1);}}else{const k=P.inv.indexOf(e);if(k>=0)P.inv.splice(k,1);}});return;}
  if(a==='stat'){const v=P.st[arg],c=statCost(v);if(P.statPts>=c&&v<99){P.st[arg]++;P.statPts-=c;S=computeStats();}}
  if(a==='use')useInv(+arg);
  if(a==='equipacc'){const[i,sl]=arg.split(':');useInv(+i,sl);} // (v1.60.4) both accessory slots full: Equip I / Equip II
  if(a==='unequip')unequip(arg);
  if(a==='learn'){if(P.skillPts>0&&skillUnlocked(arg)&&(P.skills[arg]||0)<SKILLS[arg].max){P.skills[arg]=(P.skills[arg]||0)+1;P.skillPts--;rebuildHotbar();addLog(`Learned ${SKILLS[arg].name} level ${P.skills[arg]}.`,'l-good');}}
  if(a==='tab'){shopTab=arg;shopCat=arg==='sell'?'etc':'use';}
  if(a==='buy'){const it=ITEMS[arg];if(carryWeight()+itemWeight(arg)>maxWeight()){addLog(`You cannot carry ${it.name}: too heavy.`,'l-bad');}else if(P.gold>=it.price){P.gold-=it.price;giveItem(arg,1);sfx('coin');addLog(`Bought ${it.name}.`,'l-loot');}}
  if(a==='sellstack'){const e=P.inv[+arg];if(e&&e.n>0){const g=sellValue(e.id)*e.n;P.gold+=g;P.inv.splice(+arg,1);sfx('coin');addLog(`Sold ${e.n} ${ITEMS[e.id].name} for ${fmt(g)} gold.`,'l-loot');}}
  if(a==='sell'){const e=P.inv[+arg];if(e){sfx('coin');P.gold+=(typeof sellValueOf==='function'?sellValueOf(e):sellValue(e.id));if(e.n!==undefined)takeItem(e.id);else P.inv.splice(+arg,1);}}
  if(a==='sellall'){let g=0;P.inv=P.inv.filter(e=>{if(ITEMS[e.id].type==='etc'&&!ITEMS[e.id].keep){g+=sellValue(e.id)*e.n;return false;}return true;});P.gold+=g;sfx('coin');addLog(`Sold your loot for ${fmt(g)} gold.`,'l-loot');}
  if(a==='heal'){P.hp=S.maxhp;P.sp=S.maxsp;fx.push({k:'heal',x:P.x,y:P.y,t0:now,dur:.8});addLog('You feel refreshed.','l-good');}
  if(a==='warp'){const cost=typeof warpFare==='function'?warpFare(arg):ZONE_ORDER.indexOf(arg)*60;if(!(cost>=0)||!P.visited.includes(arg))return; /* (v1.64.4) floors too; never a negative fare */if(P.gold>=cost){zoneGo(arg,()=>{if(P.gold<cost)return;P.gold-=cost;closePanel();enterZone(arg);save();});return;}}
  if(a==='newgame'){$('#confirm').hidden=false;return;}
  if(a==='qtake'&&!P.quest){const o=contractOffers().find(o=>o.mob===arg);if(o){P.quest={...o,have:0};addLog(`Contract accepted: defeat ${o.need} ${MOBS[arg].name}.`,'l-good');sfx('click');}}
  if(a==='qdrop'){P.quest=null;addLog('Contract abandoned.');}
  if(a==='emote'){doEmote(arg);closePanel();return;}
  if(a==='music'){audioInit();setAudio(!AU.music,AU.sfx);}
  if(a==='sfxt'){audioInit();setAudio(AU.music,!AU.sfx);}
  refreshPanel();save();
});
function openNpc(n){P.face=sface(n.x-P.x,n.y-P.y);shopTab='buy';openPanel(n.role);}

/* ================= input ================= */
let hoverMob=null;
// (v1.49.2) the canvas's place on the page is kept for a moment instead of measured on every pointer event: measuring
// forces the browser to lay the page out again, and desktop mice send many moves per frame
const CV_RECT={r:null,t:0};
function cvRect(){const t=performance.now();if(!CV_RECT.r||t-CV_RECT.t>500){CV_RECT.r=cv.getBoundingClientRect();CV_RECT.t=t;}return CV_RECT.r;}
addEventListener('resize',()=>{CV_RECT.r=null;});addEventListener('scroll',()=>{CV_RECT.r=null;},true);document.addEventListener('fullscreenchange',()=>{CV_RECT.r=null;});
function screenAt(ev){const r=cvRect(),k=r.width?VW/r.width:1;return{x:(ev.clientX-r.left)*k+camX,y:(ev.clientY-r.top)*k+camY};} // (v2.3.147) k: the desktop zoom
function worldAt(ev){const s=screenAt(ev);return unproj(s.x,s.y);}
let touchPick=false;
function mobAt(sc){let best=null,bd=1e9;const pad=touchPick?28:14;for(const m of mobs){if(m.dead)continue;const p=proj(m.x,m.y);const d=Math.hypot(p.x-sc.x,p.y-m.d.size*.9-sc.y);if(d<m.d.size+pad&&d<bd){bd=d;best=m;}}return best;}
cv.addEventListener('pointerdown',ev=>{
  audioInit();touchPick=ev.pointerType==='touch';closeChat(true);
  if(!P||P.dead||!running)return;if(npcBusy()){busyHint();return;}const sc=screenAt(ev),w=unproj(sc.x,sc.y);
  P.lootGoal=null;
  if(TR.vend&&myShopAt(sc)){openPanel('myshop');return;} // (v2.3.680) your own shop: look at it instead of standing up and closing it
  {const sp=shopAt(sc);if(sp){soc('vendView',{peer:sp});return;}}
  const m=mobAt(sc);
  if(!m){const l=lootAt(sc);if(l){if(P.sitting)P.sitting=false;goLoot(l);return;}
    const gl=typeof ghostAt==='function'?ghostAt(sc):null;if(gl){ghostHint(gl);return;}}
  // Shift-click: attack from where you stand (never walk to the target)
  P.holdPos=ev.shiftKey&&!!m;
  if(m){if(Z.D.safe&&!m.pvp)return;P.target=m;P.queued=null;P.npcGoal=null;P.sitting=false;if(P.holdPos)P.path=[];return;}
  for(const n of Z.npcs){const np=proj(n.x,n.y);if(Math.hypot(np.x-sc.x,np.y-22-sc.y)<(touchPick?34:26)){P.target=null;P.npcGoal=n;if(dist(P,n)<48){openNpc(n);P.npcGoal=null;}else pathTo(n.x,n.y+14,true);return;}}
  if(P.sitting||ev.shiftKey){faceTo(P,w.x-P.x,w.y-P.y);return;}
  {const n=typeof spTowerTap==='function'&&spTowerTap(sc);if(n){P.target=null;P.queued=null;P.npcGoal=n;if(dist(P,n)<48){openNpc(n);P.npcGoal=null;}else pathTo(n.x,n.y+14,true);return;}}
  P.target=null;P.queued=null;P.npcGoal=null;clickMark={x:w.x,y:w.y,t:now};pathTo(w.x,w.y,true);
});
let hoverNpc=null;
// hover (desktop mouse): worked out at most once a frame from the latest position, and the cursor is only set when it changes
const HOVER={ev:null,on:false,cur:''};
function hoverRun(){HOVER.on=false;const ev=HOVER.ev;if(!ev||!P)return;const sc=screenAt(ev);hoverNpc=null;if(Z)for(const n of Z.npcs){const np=proj(n.x,n.y);if(Math.hypot(np.x-sc.x,np.y-22-sc.y)<26){hoverNpc=n;break;}}hoverMob=mobAt(sc);hoverLoot=hoverMob?null:lootAt(sc);const gh=!hoverMob&&!hoverLoot&&typeof ghostAt==='function'?ghostAt(sc):null;
  const hit=hoverMob&&!(Z.D.safe&&!hoverMob.pvp),k=hit?'sword':hoverLoot?'grab':hoverNpc?'talk':'pointer'; // js/cursors.js draws sword and talk
  if(typeof AIM!=='undefined'&&AIM)HOVER.cur='';else if(k!==HOVER.cur){HOVER.cur=k;cv.style.cursor=k==='sword'||k==='talk'?cursorFor(k):k;}if(gh)hoverLoot=gh;}
cv.addEventListener('pointermove',ev=>{if(!P)return;HOVER.ev={clientX:ev.clientX,clientY:ev.clientY};if(!HOVER.on){HOVER.on=true;requestAnimationFrame(hoverRun);}});
window.addEventListener('keydown',ev=>{
  if(!running||ev.target.tagName==='INPUT')return;const k=ev.key.toLowerCase();
  // classic MMO desktop shortcuts (the single-letter keys below keep working too)
  if(ev.altKey){const pn={e:'items',q:'equip',s:'skills',a:'status',l:'emote',h:'help',u:'quests',g:'guild'}[k];
    if(pn){ev.preventDefault();togglePanel(pn);return;}
    if(k==='v'){ev.preventDefault();if(typeof dpCardKey==='function'&&dpCardKey())return;$('#hud').hidden=!$('#hud').hidden;return;}}
  if(k==='b'&&!ev.altKey){hudMini(!$('#hud').classList.contains('mini'));return;}
  if(/^f[1-9]$/.test(k)){ev.preventDefault();const i=+k.slice(1)-1;if(i<8)pressSlot(i);return;}
  if(k==='f12'){ev.preventDefault();$('#hotbar').hidden=!$('#hotbar').hidden;return;}
  if(k==='insert'){ev.preventDefault();if(!P.dead){P.sitting=!P.sitting;P.path=[];P.target=null;}return;}
  if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){ev.preventDefault();if(npcBusy()){busyHint();return;}keys[k]=true;return;}
  if(k==='enter'){ev.preventDefault();openChat();return;}
  if(k==='e'){togglePanel('emote');return;}
  if(ev.shiftKey&&/^Digit[1-4]$/.test(ev.code)){ev.preventDefault();lowerSlot(+ev.code.slice(5)-1);return;}
  if(k>='1'&&k<='8'){pressSlot(+k-1);return;}
  if(k==='c')togglePanel('status');else if(k==='i')togglePanel('items');else if(k==='k')togglePanel('skills');else if(k==='h')togglePanel('help');else if(k==='j')togglePanel('quests');else if(k==='g')togglePanel('guild');else if(k==='m')togglePanel('worldmap');else if(k==='o')togglePanel('settings');
  else if(k==='escape'){closePanel();P.target=null;}
  else if(k==='x'&&!P.dead){P.sitting=!P.sitting;P.path=[];P.target=null;}
  else if(k==='tab'){ev.preventDefault();P.holdPos=false;targetNearest(false);}
});
window.addEventListener('keyup',ev=>{keys[ev.key.toLowerCase()]=false;});
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{sfx('click');togglePanel(b.dataset.open);}));
function targetNearest(keep){
  if(!P||P.dead||!running)return;if(Z.D.safe){addLog('Monsters live outside town. Head through the glowing gate to the east.');return;}
  if(keep&&P.target&&!P.target.dead)return;
  let best=null,bd=460;for(const m of mobs)if(!m.dead&&!m.dying&&(m!==P.target||keep)){const d=dist(m,P);if(d<bd){bd=d;best=m;}}
  if(best){P.target=best;P.queued=null;P.npcGoal=null;P.sitting=false;}else addLog('No monsters nearby.');}
$('#emoteBtn').addEventListener('click',()=>{audioInit();togglePanel('emote');});
$('#autoBtn').addEventListener('click',()=>{if(!P)return;P.auto=!P.auto;$('#autoBtn').classList.toggle('on',P.auto);
  addLog(P.auto?`Auto-hunt on: you fight the nearest monster and drink tonics when HP runs low. Collecting drops: ${P.autoLoot===false?'only equipment, sigils and boss drops':'everything'} (the Loot button).`:'Auto-hunt off.',P.auto?'l-good':'l-sys');});
// #auto-loot: whether auto-hunt walks over to collect drops (saved with the character; on by default)
function setAutoLoot(on,quiet){if(!P)return;P.autoLoot=!!on;syncAutoLootBtn();if(!on&&P.lootGoal&&P.auto)P.lootGoal=null;if(!quiet)addLog(on?'Auto-hunt collects every drop.':'Auto-hunt now collects only equipment, sigils, items with a coloured name and boss drops, and leaves ordinary materials, tonics and gold (click them to pick them up yourself).');save();if(panelKind==='settings')refreshPanel();}
function syncAutoLootBtn(){const b=$('#autoLootBtn');if(!b)return;const on=!P||P.autoLoot!==false;b.classList.toggle('on',on);b.setAttribute('aria-checked',String(on));b.title=on?'Auto-hunt collects every drop':'Auto-hunt collects only equipment, sigils and boss drops';b.textContent=on?'Loot':'Best';}
$('#autoLootBtn').addEventListener('click',()=>{if(!P)return;sfx('click');setAutoLoot(P.autoLoot===false);});
$('#atkBtn').addEventListener('click',()=>{audioInit();targetNearest(true);});
$('#sitBtn').addEventListener('click',()=>{if(!P||P.dead)return;P.sitting=!P.sitting;P.path=[];P.target=null;});
$('#chatBtn').addEventListener('click',()=>{audioInit();$('#chatbar').hidden?openChat():closeChat();});
$('#muteBtn').addEventListener('click',()=>{audioInit();const on=AU.music||AU.sfx;setAudio(!on,!on);addLog(on?'Music and sound off.':'Music and sound on.');});
function openChat(){if(!running)return;$('#chatbar').hidden=false;$('#chatBtn').classList.add('on');$('#chatIn').focus();}
function closeChat(onlyIfEmpty){const i=$('#chatIn');if(onlyIfEmpty&&i.value)return;$('#chatbar').hidden=true;$('#chatBtn').classList.remove('on');i.blur();}
$('#chatbar').addEventListener('submit',ev=>{ev.preventDefault();const i=$('#chatIn');sendChat(i.value);i.value='';closeChat();});
$('#chatIn').addEventListener('keydown',ev=>{if(ev.key==='Escape'){ev.preventDefault();$('#chatIn').value='';closeChat();}ev.stopPropagation();});

/* ================= save / load: six character slots (per account, or per device for guests) and one shared storage ================= */
const SLOTS=6,SLOT_KEY='embervale.slot',GUEST_ST_KEY='embervale.storage.v1';
// slot: the chosen slot · sum: a short summary of each slot · legacy: the server only knows one character
// shared: this character uses the shared storage · storage/rev: the shared storage and its version on the server
// oldSt: items from this character's own old storage that are not yet in the shared one
// max: how many slots the account's server offers (3 on servers before v1.8.2, 6 after); guests always have SLOTS
const CS={slot:(()=>{try{const n=+localStorage.getItem(SLOT_KEY);return n>=0&&n<SLOTS?n|0:0;}catch(e){return 0;}})(),
  sum:Array(SLOTS).fill(null),max:SLOTS,legacy:false,shared:false,storage:null,rev:0,busy:false,oldSt:null};
const slotKey=n=>n?SAVE_KEY+'.s'+n:SAVE_KEY;
const ALL_SLOTS=[...Array(SLOTS).keys()];
const slotOpen=n=>!(ACC.token&&(CS.legacy?n>0:n>=CS.max));
const slotQ=()=>ACC.token&&CS.legacy?'':'?slot='+CS.slot;
function loadSlot(n){try{const s=JSON.parse(localStorage.getItem(slotKey(n))||'null');return s&&s.v===1?s:null;}catch(e){return null;}}
function loadSave(){return loadSlot(CS.slot);}
function guestStorage(){try{const a=JSON.parse(localStorage.getItem(GUEST_ST_KEY)||'null');return Array.isArray(a)?a:null;}catch(e){return null;}}
function writeGuestStorage(a){try{localStorage.setItem(GUEST_ST_KEY,JSON.stringify(a||[]));}catch(e){}}
const slotSum=s=>s&&s.p?{name:s.p.name,lv:s.p.lv,jl:s.p.jl,cls:s.p.cls,look:s.p.look,reborn:s.p.reborn,zone:s.p.zone,ward:s.p.ward||null}:null; // (v1.80.0) ward: the start screen wears your Dye & Wardrobe look
function guestSlots(){return ALL_SLOTS.filter(n=>loadSlot(n));}
function setSlot(n){CS.slot=n;try{localStorage.setItem(SLOT_KEY,String(n));}catch(e){}}
// add one entry to a storage list (stacking like items); returns a new list, or null when storage is full
function storageWith(list,e){const out=list.map(x=>({...x}));const st=e.n!==undefined?out.find(x=>x.id===e.id&&x.n!==undefined):null;
  if(st){st.n+=e.n;return out;}if(out.length>=STORAGE_MAX)return null;out.push(e);return out;}
// fields added by later modules (they push their names here): saved and loaded with the character like the rest
const SAVE_EXTRA=['trial3','callSeen','callDone','qLast']; // qLast (v2.3.728): the monster of the last hunting contract finished, left out of the next offers
function snapshot(){if(!P)return null;
  const keep=['name','look','storage','friends','cls','lv','exp','jl','jexp','st','statPts','skillPts','skills','gold','inv','eq','hp','sp','zone','visited','quest','trial','hot','bar','pet','ach','emofav','mounts','mountPick','bond','useLv','rested','qs','track','bars','hbRows','reborn','autoLoot','build','cart','album'];
  const o={};for(const k of [...keep,...SAVE_EXTRA])if(P[k]!==undefined||keep.includes(k))o[k]=P[k];o.uid=uid;
  // the shared storage lives with the account (or the device), not in the character
  if(CS.shared){if(CS.oldSt)o.storage=CS.oldSt;else{o.storage=[];o.sharedSt=1;}}
  // where you stand, and buffs still running (as seconds left: the game clock restarts with every page)
  o.pos={x:Math.round(P.x),y:Math.round(P.y)};
  o.savedBuffs={};for(const k in P.buffs){const f=P.buffs[k];if(k.startsWith('__')||!f||!(f.until-now>1))continue;o.savedBuffs[k]={name:f.name,left:Math.round(f.until-now),b:f.b,from:f.from};}
  if(typeof pendingEscrow==='function'){const ex=pendingEscrow();if(ex.items.length||ex.gold){o.inv=bagTidy([...P.inv,...ex.items]);o.gold=P.gold+ex.gold;}}
  return {v:1,p:JSON.parse(JSON.stringify(o))};}
function save(force){if(CS.stale)return;const s=snapshot();if(!s)return;
  if(ACC.token){ACC.cloud=s;return cloudSave(force);}
  else{try{localStorage.setItem(slotKey(CS.slot),JSON.stringify(s));}catch(e){}if(CS.shared&&!CS.oldSt)writeGuestStorage(P.storage);}}

/* ---- talking to the game server ---- */
const API_WAIT={ms:20000};
async function api(method,path,body,keepalive){
  // (v2.3.715) a read the server never answers gives up after 20 s, so the start screen cannot stay on "Loading" for good
  const late=()=>Object.assign(new Error(typeof LANG!=='undefined'&&LANG==='th'?'เซิร์ฟเวอร์ยังไม่ตอบ ลองแตะอีกครั้งในอีกสักครู่':'The server did not answer. Try again in a moment.'),{timeout:true});
  const ac=method==='GET'&&typeof AbortController==='function'?new AbortController():null,tm=ac&&setTimeout(()=>ac.abort(),API_WAIT.ms);
  try{
  const r=await fetch(SERVER+'/api/embervale'+path,{method,keepalive:!!keepalive,...(ac?{signal:ac.signal}:{}),
    headers:{'Content-Type':'application/json',...(ACC.token?{Authorization:'Bearer '+ACC.token}:{})},body:body?JSON.stringify(body):undefined});
  const j=await r.json().catch(()=>{if(ac&&ac.signal.aborted)throw late();return {};});
  if(!r.ok)throw Object.assign(new Error(j.error||'The server did not answer. Try again in a moment.'),{status:r.status,body:j});
  return j;}
  catch(e){if(ac&&ac.signal.aborted&&!e.status)throw late();throw e;}
  finally{clearTimeout(tm);}}
let cloudT=0,cloudTimer=null,cloudWarned=false;
function cloudSave(force){
  if(!ACC.token||!ACC.cloud)return;const wait=10000-(Date.now()-cloudT);
  if(!force&&wait>0){if(!cloudTimer)cloudTimer=setTimeout(()=>{cloudTimer=null;cloudSave(true);},wait);return;}
  clearTimeout(cloudTimer);cloudTimer=null;cloudT=Date.now();
  return api('PUT','/character'+slotQ(),{character:ACC.cloud,...(CS.sid?{sid:CS.sid}:{})},true).then(()=>{cloudWarned=false;}).catch(e=>{
    if(e.status===409&&e.body&&e.body.stale){csStale();return;}
    if(e.status===401){addLog('Your login has expired. Log in again from the title screen to keep saving to the server.','l-bad');
      const s=ACC.cloud||snapshot();if(CS.shared&&P&&!CS.oldSt){s.p.storage=P.storage;delete s.p.sharedSt;}
      const n=CS.slot;setAccount(null);CS.shared=false;CS.oldSt=null;
      try{localStorage.setItem(slotKey(n),JSON.stringify(s));}catch(_){}}
    // (v2.3.175, anti-cheat) the server refused the save as impossible: say so and go back to the title, which loads
    // the last save the server kept (only when its checks are set to enforce)
    else if(e.status===422&&e.body&&e.body.refused){if(cloudSave.refused)return;cloudSave.refused=1;
      addLog('The server refused this save because it does not look possible in the game. Your last good save is kept; going back to the title.','l-bad');
      setTimeout(()=>location.reload(),4000);}
    else if(!cloudWarned){cloudWarned=true;addLog('Could not reach the server to save. Will keep trying.','l-bad');}});}
// account: save this character and the shared storage in one write. The server refuses (409) when another
// character changed the storage since we last saw it; then we take its copy and nothing is saved.
async function storageCommit(st){
  const s=snapshot();s.p.storage=[];s.p.sharedSt=1;
  if(CS.stale)return false;
  try{const r=await api('PUT','/character'+slotQ(),{character:s,storage:st,storageRev:CS.rev,...(CS.sid?{sid:CS.sid}:{})});
    CS.rev=r.storageRev|0;CS.storage=st;ACC.cloud=s;return true;}
  catch(e){if(e.status===409&&e.body&&e.body.stale){csStale();return false;}
    if(e.status===409&&e.body){CS.rev=e.body.storageRev|0;CS.storage=Array.isArray(e.body.storage)?e.body.storage:[];if(!CS.oldSt)P.storage=CS.storage;}
    addLog(e.message,'l-bad');return false;}}
// move items between bag and storage: doInv changes the bag, undo puts it back if the server says no
async function storageApply(next,doInv,undo){
  doInv();
  if(!(ACC.token&&CS.shared)){P.storage=next;if(CS.shared)CS.storage=next;sfx('click');rebuildHotbar();refreshPanel();save(true);return;}
  CS.busy=true;refreshPanel();
  const ok=await storageCommit(next);CS.busy=false;
  if(ok){P.storage=next;sfx('click');}else undo();
  rebuildHotbar();refreshPanel();}
// a character that had its own storage before slots existed: pour it into the shared storage once
async function mergeOldStorage(){
  for(let i=0;i<3&&CS.oldSt;i++){
    const st=(CS.storage||[]).map(x=>({...x}));for(const e of CS.oldSt){const s=e.n!==undefined?st.find(x=>x.id===e.id&&x.n!==undefined):null;if(s)s.n+=e.n;else st.push(e);}
    const old=CS.oldSt;CS.oldSt=null;
    if(!ACC.token){P.storage=CS.storage=st;save(true);return;}
    if(await storageCommit(st)){P.storage=st;if(panelKind==='storage')refreshPanel();return;}
    CS.oldSt=old;}}
// opening storage picks up changes another character made
async function storageRefresh(){
  if(!(ACC.token&&CS.shared)||CS.busy||CS.oldSt)return;
  try{const r=await api('GET','/characters');if(CS.busy||CS.oldSt||!Array.isArray(r.storage))return;
    CS.rev=r.storageRev|0;P.storage=CS.storage=r.storage;if(panelKind==='storage')refreshPanel();}catch(e){}}
function setAccount(sess){
  ACC.token=sess?sess.token:null;ACC.username=sess?sess.username:null;ACC.cloud=null;ACC.loaded=!sess;
  CS.legacy=false;CS.storage=null;CS.rev=0;CS.max=SLOTS;CS.sum=Array(SLOTS).fill(null);
  try{if(sess)localStorage.setItem('embervale.account',JSON.stringify({token:sess.token,username:sess.username}));else{localStorage.removeItem('embervale.account');localStorage.removeItem('embervale.charCache');}}catch(e){}
  if(NET.room&&NET.room.relogin)NET.room.relogin();
  if(!sess)CS.sum=ALL_SLOTS.map(n=>slotSum(loadSlot(n)));
  refreshTitle();}
// fill in the slot summaries (and the shared storage) for the title screen
// (v2.3.172, user request) the account's hero list is kept on this device too, so the front screen shows your heroes at
// once (after "back to the title" the game reloads and used to wait for the server before showing anything)
const CHAR_CACHE='embervale.charCache';
function charCacheGet(){try{const c=JSON.parse(localStorage.getItem(CHAR_CACHE)||'null');return c&&c.u===ACC.username&&Array.isArray(c.sum)?c:null;}catch(e){return null;}}
function charCachePut(){try{if(ACC.token&&ACC.loaded&&!CS.legacy)localStorage.setItem(CHAR_CACHE,JSON.stringify({u:ACC.username,max:CS.max,sum:CS.sum}));}catch(e){}}
async function loadCloud(){
  if(!ACC.token){CS.sum=ALL_SLOTS.map(n=>slotSum(loadSlot(n)));refreshTitle();return;}
  const cc=charCacheGet();
  if(cc){CS.max=Math.min(SLOTS,Math.max(1,cc.max|0||SLOTS));CS.sum=ALL_SLOTS.map(n=>cc.sum[n]||null);if(!slotOpen(CS.slot))setSlot(0);refreshTitle();acMsg('Checking with the server…',true);}
  else acMsg('Loading your characters…',true);
  const fail=e=>{if(e.status===401){setAccount(null);acMsg('Your login has expired. Please log in again.');}else acMsg(e.message);};
  try{const r=await api('GET','/characters');CS.legacy=false;CS.max=Array.isArray(r.slots)?Math.min(SLOTS,Math.max(1,r.slots.length)):SLOTS;CS.sum=ALL_SLOTS.map(n=>r.slots&&r.slots[n]||null);
    CS.storage=Array.isArray(r.storage)?r.storage:null;CS.rev=r.storageRev|0;ACC.loaded=true;acMsg('');charCachePut();}
  catch(e){
    if(e.status===404){ // an older server: one character per account
      try{const r=await api('GET','/character');CS.legacy=true;CS.sum=ALL_SLOTS.map(n=>n?null:slotSum(r.character&&r.character.v===1?r.character:null));ACC.loaded=true;acMsg('');}
      catch(e2){fail(e2);}}
    else fail(e);}
  if(!slotOpen(CS.slot))setSlot(0);
  refreshTitle();}
function acMsg(t,ok){const el=$('#acMsg');el.textContent=t||'';el.classList.toggle('ok',!!ok);}
const slotDesc=s=>`Lv ${Math.floor(+s.lv)||1} · ${(CLASSES[s.cls]&&CLASSES[s.cls].name)||'Novice'}${s.reborn?' ✦':''}`;
function renderSlots(){const box=$('#slots');if(!box)return;box.innerHTML='';
  for(let n=0;n<SLOTS;n++){if(!slotOpen(n))continue;const s=CS.sum[n],b=document.createElement('button');
    b.type='button';b.className='slotc'+(n===CS.slot?' on':'')+(s?'':' empty');b.dataset.slot=n;b.setAttribute('aria-pressed',n===CS.slot);
    const nm=document.createElement('b'),ds=document.createElement('span');
    nm.textContent=s?String(s.name).slice(0,16):'Empty slot';ds.textContent=s?slotDesc(s):'New character';
    b.append(nm,ds);b.addEventListener('click',()=>{if(CS.slot===n)return;sfx('click');setSlot(n);acMsg('');refreshTitle();});box.appendChild(b);}}
function refreshTitle(){
  const inAcct=!!ACC.token;$('#acOut').hidden=!inAcct;$('#acIn').hidden=inAcct;$('#acNote').hidden=inAcct;
  if(inAcct)$('#acName').textContent=ACC.username;
  $('#acImport').hidden=!(inAcct&&ACC.loaded&&guestSlots().length&&CS.sum.some((s,i)=>!s&&slotOpen(i)));
  renderSlots();
  const s=CS.sum[CS.slot],busy=inAcct&&!ACC.loaded,c=$('#contBtn');
  c.hidden=!s;$('#newBtn').hidden=!!s;$('#slotDel').hidden=!s;
  $('#creator').hidden=!!s;$('.t-name').hidden=!!s;$('#title .tag').hidden=!!s;
  if(s)c.textContent=`Continue as ${String(s.name).slice(0,16)} (Lv ${Math.floor(+s.lv)||1})`;
  $('#newBtn').disabled=busy;c.disabled=busy;}
async function accountSubmit(kind){
  const username=$('#acUser').value.trim().toLowerCase(),password=$('#acPass').value;
  if(!/^[a-z0-9_]{3,16}$/.test(username)){acMsg('Username: 3-16 letters, numbers or _');return;}
  if(password.length<6){acMsg('Password: at least 6 characters');return;}
  acMsg(kind==='register'?'Creating your account…':'Logging in…',true);
  try{const sess=await api('POST',kind==='register'?'/register':'/login',{username,password});$('#acPass').value='';
    setAccount(sess);acMsg(kind==='register'?'Account created!':'Welcome back!',true);await loadCloud();
    if(kind==='register'&&guestSlots().length)acMsg('Account created! You can move your guest characters into it below.',true);}
  catch(e){acMsg(e.message);}}
$('#acIn').addEventListener('submit',ev=>{ev.preventDefault();accountSubmit('login');});
$('#acReg').addEventListener('click',()=>accountSubmit('register'));
$('#acLogout').addEventListener('click',()=>{setAccount(null);acMsg('Logged out. You are playing as a guest.',true);});
// move this device's guest characters (and the guest storage) into the account's empty slots
$('#acImport').addEventListener('click',async()=>{let gst=guestStorage(),first=-1,moved=0;
  for(const g of guestSlots()){const n=CS.sum.findIndex((x,i)=>!x&&slotOpen(i));if(n<0)break;
    const c=JSON.parse(JSON.stringify(loadSlot(g)));
    if(c.p.sharedSt){c.p.storage=[];delete c.p.sharedSt;}
    if(gst&&gst.length)c.p.storage=[...(c.p.storage||[]),...gst];
    try{await api('PUT','/character'+(CS.legacy?'':'?slot='+n),{character:c});}catch(e){acMsg(e.message);break;}
    if(gst&&gst.length){gst=null;try{localStorage.removeItem(GUEST_ST_KEY);}catch(e){}}
    try{localStorage.removeItem(slotKey(g));}catch(e){}
    CS.sum[n]=slotSum(c);if(first<0)first=n;moved++;}
  if(first>=0){setSlot(first);acMsg(moved>1?'Your guest characters are now saved to your account.':'Your guest character is now saved to your account.',true);}
  refreshTitle();});
function startWith(data){
  P=newPlayer(data?data.p.name:($('#nameIn').value.trim()||'Wanderer'));
  setTimeout(()=>{if(typeof syncAutoLootBtn==='function')syncAutoLootBtn();},0);
  if(data){Object.assign(P,data.p);if(Array.isArray(P.inv))P.inv=bagTidy(P.inv);uid=Math.max(uid,data.p.uid||1);if(!('head' in P.eq))P.eq.head=null;if(!('face' in P.eq))P.eq.face=null;if(!('mouth' in P.eq))P.eq.mouth=null;if(!('shoes' in P.eq))P.eq.shoes=null;if(!('acc2' in P.eq))P.eq.acc2=null;P.look=lookDecode(lookCode(P.look))&&P.look;}
  else P.look={...newLook};
  // storage: shared by every character of the account (or of this device for guests)
  CS.shared=!(ACC.token&&CS.legacy);CS.oldSt=null;
  if(CS.shared){
    if(!ACC.token)CS.storage=guestStorage();
    const own=Array.isArray(P.storage)?P.storage:[];
    if(!P.sharedSt&&own.length)CS.oldSt=own;
    P.storage=(CS.storage||[]).map(x=>({...x}));CS.storage=P.storage;delete P.sharedSt;}
  else if(!Array.isArray(P.storage))P.storage=[];
  if(!Array.isArray(P.friends))P.friends=[];
  if(P.lv>=99)P.exp=0; // saves from before the cap fix could hold more than 100%
  if(typeof sigwSweep==='function')sigwSweep(); // v1.40.0 retired signature weapons leave old saves
  S=computeStats();if(!data||P.hp<=0){P.hp=S.maxhp;P.sp=S.maxsp;}
  $('#title').hidden=true;running=true;rebuildHotbar();
  // (v2.3.307, user request) a brand-new hero starts in Greenmoss Meadow just outside the town gate, a few steps from the first fight
  if(data)enterZone(ZONES[P.zone]?P.zone:'town');else enterZone('meadow','town');
  if(data){const pos=data.p.pos,sb=data.p.savedBuffs;delete P.pos;delete P.savedBuffs;
    // back where you logged out, if that spot is still open ground in the same region
    if(pos&&ZONES[data.p.zone]&&zoneId===data.p.zone&&Number.isFinite(pos.x)&&Number.isFinite(pos.y)&&!blockedT(Math.floor(pos.x/TILE),Math.floor(pos.y/TILE))){P.x=pos.x;P.y=pos.y;P.path=[];}
    // buffs keep the time they had left
    if(sb&&typeof sb==='object'){P.buffs={};for(const k in sb){const f=sb[k];if(f&&f.left>0&&f.b&&typeof f.b==='object')P.buffs[k]={name:String(f.name||k),until:now+Math.min(+f.left,7200),b:f.b,...(f.from?{from:f.from}:{})};}S=computeStats();}}
  if(!data){addLog(`Welcome, ${P.name}! Monsters roam Greenmoss Meadow, just outside Hearthvale.`,'l-lvl');addLog('Follow the First steps card at the top to get started.','l-good');}
  else addLog(`Welcome back, ${P.name}.`,'l-lvl');
  CS.sum[CS.slot]=slotSum({p:P});
  save();
  if(CS.oldSt)mergeOldStorage();
}
// play the chosen slot: accounts fetch the full character from the server
async function playSlot(){
  if(!CS.sum[CS.slot])return;
  if(!ACC.token){const s=loadSlot(CS.slot);if(s)startWith(s);return;}
  const c=$('#contBtn');c.disabled=true;acMsg('Loading your character…',true);
  try{const r=await api('GET','/character'+slotQ());
    if(!CS.legacy&&r.storageRev!==undefined){CS.storage=Array.isArray(r.storage)?r.storage:null;CS.rev=r.storageRev|0;}
    const s=r.character&&r.character.v===1?r.character:null;
    if(!s){CS.sum[CS.slot]=null;acMsg('That slot is empty now.');refreshTitle();return;}
    CS.sid=typeof r.sid==='string'?r.sid:null;CS.stale=false;ACC.cloud=s;acMsg('');startWith(s);}
  catch(e){if(e.status===401){setAccount(null);acMsg('Your login has expired. Please log in again.');}else acMsg(e.message);}
  finally{c.disabled=false;}}
setInterval(()=>{if(running)save();},15000);
/* (v2.3.548) one screen plays a character at a time. Opening it on another device (or tab) makes this screen out of
   date: the server refuses its saves, so the old copy here can no longer overwrite what was done there (a trade, an
   item defined...). This screen stops saving, says so, and reloads to fetch the newer copy. A phone coming back from
   the background asks the server first, before you play on with the old copy. */
function csStale(){if(CS.stale)return;CS.stale=true;clearTimeout(cloudTimer);cloudTimer=null;
  const th=typeof LANG!=='undefined'&&LANG==='th';
  const msg=th?'ตัวละครนี้ถูกเปิดเล่นบนอุปกรณ์อื่นแล้ว หน้าจอนี้เป็นข้อมูลเก่า กำลังโหลดข้อมูลล่าสุด…':'This character was opened on another device, so this screen is out of date. Loading the latest…';
  try{addLog(msg,'l-bad');}catch(e){}
  try{const d=document.createElement('div');d.id='staleNote';d.textContent=msg;
    d.style.cssText='position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;background:rgba(8,10,16,.88);color:#ffe2a8;font:600 16px Inter,sans-serif';
    document.body.appendChild(d);}catch(e){}
  setTimeout(()=>location.reload(),2500);}
let csHiddenAt=0;
async function csLiveCheck(){if(!running||!ACC.token||!CS.sid||CS.stale)return;
  try{const r=await api('GET','/character/live'+slotQ());if(r&&typeof r.sid==='string'&&r.sid!==CS.sid)csStale();}catch(e){}} // (an older server: no check)
document.addEventListener('visibilitychange',()=>{if(document.hidden){csHiddenAt=Date.now();return;}if(csHiddenAt&&Date.now()-csHiddenAt>3000)csLiveCheck();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)save(true);});
addEventListener('pagehide',()=>{if(running)save(true);});
$('#reviveBtn').addEventListener('click',()=>zoneGo('town',()=>{P.dead=false;S=computeStats();P.hp=Math.round(S.maxhp*.5);P.sp=Math.round(S.maxsp*.5);$('#death').hidden=true;enterZone('town');save();}));
$('#newBtn').addEventListener('click',()=>{audioInit();
  /* (v1.97.0) a new hero needs a name typed first: the box starts empty */
  // (v2.3.307, user request) no typing needed: an empty box gets a made-up name (the box is filled in for you on the start screen too)
  {const ni=$('#nameIn');if(!ni.value.trim())ni.value=randHeroName();}
  if(CS.sum[CS.slot]){const n=CS.sum.findIndex((s,i)=>!s&&slotOpen(i));
    if(n<0){acMsg('All your character slots are full. Delete a character first.');return;}setSlot(n);}
  startWith(null);});
$('#contBtn').addEventListener('click',()=>{audioInit();playSlot();});
// (v2.3.307) a made-up name, so a new player can start with one tap (they can still type their own; 🎲 rolls another)
function randHeroName(){const A=['Ash','Bram','Cal','Dari','Ember','Fen','Gale','Hollo','Iri','Jun','Kael','Lumi','Mira','Nox','Ori','Pip','Quill','Rook','Sol','Tamsin','Una','Vale','Wren','Yara','Zeph'],
  B=['','a','el','in','o','wyn','ix','ra','en','ley'];const r=a=>a[Math.floor(Math.random()*a.length)];
  return (r(A)+r(B)+(Math.random()<.5?Math.floor(10+Math.random()*90):'')).slice(0,16);}
{const ni=$('#nameIn');if(ni&&!ni.value.trim())ni.value=randHeroName();
  if(ni&&!document.getElementById('nameDice')){const d=document.createElement('button');d.type='button';d.id='nameDice';d.className='btn small ghost';d.textContent='🎲';
    d.setAttribute('aria-label','Another name');d.title='Another name';d.addEventListener('click',ev=>{ev.preventDefault();ni.value=randHeroName();ni.classList.remove('needName');});ni.insertAdjacentElement('afterend',d);}}
/* (v1.97.0) the eye beside the password shows or hides what was typed; typing a name clears the red mark */
{const eye=$('#acPassEye');if(eye)eye.addEventListener('click',()=>{const pw=$('#acPass'),show=pw.type==='password';pw.type=show?'text':'password';
  eye.setAttribute('aria-pressed',String(show));const t=show?'Hide password':'Show password';eye.title=t;eye.setAttribute('aria-label',t);eye.textContent=show?'🙈':'👁';});
 $('#nameIn').addEventListener('input',()=>{$('#nameIn').classList.remove('needName');});}
$('#slotDel').addEventListener('click',()=>{const s=CS.sum[CS.slot];if(!s)return;
  $('#cfText').textContent=`Delete ${String(s.name).slice(0,16)} (Lv ${Math.floor(+s.lv)||1})? This cannot be undone. Items in storage stay for your other characters.`;$('#confirm').hidden=false;});
$('#cfNo').addEventListener('click',()=>{$('#confirm').hidden=true;});
$('#cfYes').addEventListener('click',async()=>{$('#confirm').hidden=true;
  if(ACC.token){try{await api('DELETE','/character'+slotQ());}catch(e){acMsg(e.message);return;}}
  else try{localStorage.removeItem(slotKey(CS.slot));}catch(e){}
  CS.sum[CS.slot]=null;acMsg('Character deleted.',true);refreshTitle();});
// back to the character list: save, then start the page fresh so nothing of this character stays around
// (v2.3.172) back to the title: with an account, the reload waits for the server to have the save (at most 2.5 s) instead
// of a fixed 0.7 s, and this hero's line in the kept hero list is brought up to date first
function switchCharacter(){let p=null;
  if(running){p=save(true);try{if(ACC.token&&ACC.cloud&&CS.sum){CS.sum[CS.slot]=slotSum(ACC.cloud);charCachePut();}}catch(e){}}
  if(!ACC.token||!p||!p.then){setTimeout(()=>location.reload(),50);return;}
  let done=false;const go=()=>{if(!done){done=true;location.reload();}};p.then(go,go);setTimeout(go,2500);}

/* ================= loop ================= */
let last=performance.now();
let hitStopUntil=0;function hitStop(sec){hitStopUntil=Math.max(hitStopUntil,performance.now()+sec*1000);}
// (v1.60.5) the next frame is asked for first: one drawing error (a rare negative circle size was seen) used to stop the loop
// for good and freeze the game until a reload; now that frame is skipped and each different error is still reported
// (thrown again outside the loop, so it shows in the console and the tests' error checks)
function frame(ts){requestAnimationFrame(frame);try{let dt=Math.min(.05,(ts-last)/1000);last=ts;if(ts<hitStopUntil)dt*=.06;now+=dt;
  if(running){update(dt);if(ts-(frame.hud||0)>=60||ts<(frame.hud||0)){frame.hud=ts;updateHud();}}
  render();if(running){if(ts-(frame.mini||0)>=48||ts<(frame.mini||0)){frame.mini=ts;if(miniSeen())renderMini();}if(typeof renderBuffs==='function')renderBuffs();} /* the minimap at ~20 a second is plenty */else if(ts-(frame.look||0)>=40||ts<(frame.look||0)){frame.look=ts;drawLookPreview();}} /* (v2.3.152) the front screen's portrait at 25 a second: it took ~20 ms a frame on a phone */
  catch(err){const k=String(err&&err.message);frame.told=frame.told||new Set();if(!frame.told.has(k)){frame.told.add(k);setTimeout(()=>{throw err;});}}}
function showBanner(a,b,big){const el=$('#zoneBanner');el.querySelector('b').textContent=a;el.querySelector('span').textContent=b;el.classList.toggle('mile',!!big); /* (v2.0.19) big moments sit above everything, on a dark plate */
  el.hidden=false;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(showBanner.t);showBanner.t=setTimeout(()=>{el.hidden=true;},3300);}
cv.addEventListener('contextmenu',ev=>{ev.preventDefault();if(!P||!running)return;const m=mobAt(screenAt(ev));if(m)openPanel('mob',m.d.id);});
$('#tInfo').addEventListener('click',()=>{if(P&&P.target&&P.target.d&&MOBS[P.target.d.id])openPanel('mob',P.target.d.id);});
let newLook=null,lookTouched=false;
function setNewLook(lk,touched){newLook={style:lk.style,hair:lk.hair,eye:lk.eye,skin:lk.skin,body:lk.body|0};if(touched)lookTouched=true;refreshCreator();}
function refreshCreator(){
  $('#lkStyle').textContent=STYLE_NAMES[newLook.style];if($('#lkBuild'))$('#lkBuild').textContent=BUILD_NAMES[newLook.body|0];
  const fill=(id,list,key,label)=>{const el=$(id);if(!el.children.length)list.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.background=c;b.dataset.i=i;b.setAttribute('aria-label',`${label} ${i+1}`);
      b.addEventListener('click',()=>{sfx('click');setNewLook({...newLook,[key]:c},true);});el.appendChild(b);});
    [...el.children].forEach((b,i)=>b.classList.toggle('on',list[i]===newLook[key]));};
  fill('#swHair',HAIRS,'hair','Hair color');fill('#swEye',EYES,'eye','Eye color');fill('#swSkin',SKINS,'skin','Skin tone');}
const lookCtx=$('#lookCv').getContext('2d');
function drawLookPreview(){if(!newLook)return;const sv=typeof CS!=='undefined'&&CS.sum[CS.slot];const c=lookCtx;
  /* portrait quality (js/portrait.js): new body, job stance, light and a small stage */
  if(typeof drawPortrait==='function'&&typeof drawStance==='function'){const lk=sv?{...lookFor(sv.name),...(sv.look||{})}:{...lookFor($('#nameIn').value.trim()||'Wanderer'),...newLook};
    try{drawPortrait(c,sv&&CLASSES[sv.cls]?sv.cls:'novice',lk,1);return;}catch(e){c.canvas.width=c.canvas.height=240;}}c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,c.canvas.width,c.canvas.height);c.setTransform(c.canvas.width/60,0,0,c.canvas.width/60,0,0);
  /* the hero faces you and breathes (no turning around): a soft rise and settle from the feet, like an idle sprite;
     the new hero art (hero2.js) breathes by itself, so the stretch is only added to the classic art */
  const main=ctx;ctx=c;const face=1,back=false;
  if(typeof HERO2_ON==='undefined'||!HERO2_ON){const k=1+Math.sin(now*2.2)*.011;c.translate(30,50);c.scale(1,k);c.translate(-30,-50);}
  /* each job family stands its own way with its weapon (js/stance.js) */
  try{if(sv){const lk={...lookFor(sv.name),...(sv.look||{})};if(typeof drawStance==='function')drawStance(CLASSES[sv.cls]?sv.cls:'novice',lk,30,50,face);else drawHuman(30,50,(CLASSES[sv.cls]||CLASSES.novice).col,lk.hair,face,0,{look:lk,outfit:typeof baseOf==='function'?baseOf(sv.cls):'novice',back});}
    else{const lk={...lookFor($('#nameIn').value.trim()||'Wanderer'),...newLook};if(typeof drawStance==='function')drawStance('novice',lk,30,50,face);else drawHuman(30,50,CLASSES.novice.col,newLook.hair,face,0,{look:lk,outfit:'novice',back});}}finally{ctx=main;}}
function initCreator(){
  setNewLook(lookFor('Wanderer'));
  $('#nameIn').addEventListener('input',()=>{if(!lookTouched)setNewLook(lookFor($('#nameIn').value.trim()||'Wanderer'));});
  document.querySelectorAll('[data-build]').forEach(b=>b.addEventListener('click',()=>{sfx('click');setNewLook({...newLook,body:((newLook.body|0)+(+b.dataset.build)+BUILD_NAMES.length)%BUILD_NAMES.length},true);}));
  document.querySelectorAll('[data-style]').forEach(b=>b.addEventListener('click',()=>{sfx('click');setNewLook({...newLook,style:(newLook.style+(+b.dataset.style)+STYLE_NAMES.length)%STYLE_NAMES.length},true);}));
  // (v2.3.188) Surprise me picks from every hairstyle (it only knew the first 6 of 12) and always a different one, and a
  // different hair colour, so you can see it change
  $('#lkRand').addEventListener('click',()=>{sfx('click');const r=a=>a[Math.floor(Math.random()*a.length)],other=(n,cur)=>(cur+1+Math.floor(Math.random()*(n-1)))%n;
    setNewLook({style:other(STYLE_NAMES.length,newLook.style|0),hair:r(HAIRS.filter(h=>h!==newLook.hair&&!(typeof TC_HIDE!=='undefined'&&TC_HIDE.swHair&&TC_HIDE.swHair.includes(h)))),eye:r(EYES),skin:r(SKINS),body:Math.floor(Math.random()*BUILD_NAMES.length)},true);});
  $('#verT').textContent=`Sigilheart v${VERSION}`+(ROOM?` · private room "${ROOM}"`:'');}
function boot(hot){
  initCreator();
  resize();setAudio(AU.music,AU.sfx);netConnect();
  document.addEventListener('visibilitychange',()=>{NET.lastSent='';NET.sendT=0;if(P)netTick(0);});
  // (v2.3.682, user request) the badge only counts: a tap no longer lists who is online. The list itself is kept for whatever its buttons
  // become next; until then the same things are on a name in the chat, in the party box, in Friends and as chat commands
  $('#onlineBadge').addEventListener('click',()=>{const l=$('#whoList');if(!NET.room||!window.WHO_LIST)return;l.hidden=!l.hidden;if(!l.hidden)updateWho();});
  setInterval(()=>{if(!$('#whoList').hidden)updateWho();},1500);
  if(hot&&hot.v===1){startWith(hot);}
  else{refreshTitle();loadCloud();}
  requestAnimationFrame(frame);
}
window.claude?.hot?.snapshot?.(()=>snapshot());
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
window.__game={get cam(){return {x:camX,y:camY}},get P(){return P},get mobs(){return mobs},get Z(){return Z},enterZone,gainExp,useSkill,startWith};

/* ---- status box: full or compact (name, HP, SP and ailments); remembered on this device ---- */
function hudMini(on,quiet){const h=$('#hud'),b=$('#hudToggle');h.classList.toggle('mini',on);if(typeof renderParty==='function')setTimeout(renderParty,0);b.textContent=on?'+':'−';b.setAttribute('aria-expanded',String(!on));
  const t=on?'Expand the status box (B)':'Collapse the status box (B)';b.setAttribute('aria-label',t);b.title=t;
  if(!quiet){sfx('click');try{localStorage.setItem('embervale.hudMini',on?'1':'0');}catch(e){}}}
$('#hudToggle').addEventListener('click',ev=>{ev.stopPropagation();hudMini(!$('#hud').classList.contains('mini'));});
try{if(localStorage.getItem('embervale.hudMini')==='1')hudMini(true,true);}catch(e){}

/* ---- monster box: compact (name + HP) by default, details on demand; remembered on this device ---- */
function targetMini(on,quiet){const t=$('#target'),b=$('#tToggle');t.classList.toggle('mini',on);b.textContent=on?'+':'−';b.setAttribute('aria-expanded',String(!on));
  const l=on?'Show monster details':'Hide monster details';b.setAttribute('aria-label',l);b.title=l;
  if(!quiet){sfx('click');try{localStorage.setItem('embervale.targetFull',on?'0':'1');}catch(e){}}}
$('#tToggle').addEventListener('click',ev=>{ev.stopPropagation();targetMini(!$('#target').classList.contains('mini'));});
try{if(localStorage.getItem('embervale.targetFull')==='1')targetMini(false,true);}catch(e){}

/* ---- the game open in two tabs of one browser: they share one saved character and only the front tab runs ---- */
const TABS=(()=>{try{return new BroadcastChannel('embervale-tabs');}catch(e){return null;}})();
let tabWarned=false;
function tabWarn(){if(tabWarned||!running)return;tabWarned=true;
  addLog('Sigilheart is also open in another tab of this browser. Tabs in one browser share one saved character and would overwrite each other, and the browser pauses whichever tab is in the background. For a second character, use a different browser, a private window, or another device.','l-bad');
  showBanner('Open in another tab','Use another browser or device for a second character');}
if(TABS){TABS.onmessage=ev=>{const m=ev.data||{};if(m.k==='hello'&&running){TABS.postMessage({k:'here'});tabWarn();}else if(m.k==='here')tabWarn();};
  setInterval(()=>{if(running&&!tabWarned)TABS.postMessage({k:'hello'});},3000);}
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^With sigils?: (.+) · sold with it$/,'มีซิกิล: $1 · ขายไปพร้อมกัน'],[/^With sigils?:$/,'มีซิกิล:'],[/^· sold with it$/,'· ขายไปพร้อมกัน']);
PANEL_ACTS.smtab=k=>{SMT.tab=['ore','forge','region','boss','cart'].includes(k)?k:'refine';sfx('click');refreshPanel();try{panel.scrollTop=0;}catch(e){}};
PANEL_ACTS.smpeek=k=>{SMT.peek=k;refineArm=null;sfx('click');refreshPanel();};
{const st=document.createElement('style');st.textContent=`
#panel .stile.sell .sp.low{color:#b0501e}#panel .stile.sell .sp small{font-size:9px;margin-left:2px;opacity:.85}
#panel .smtabs{display:flex;align-items:center;gap:6px;flex-wrap:wrap}#panel .smtabs .mkgold{margin-left:auto}
#panel .smcap{font-size:12px;line-height:1.45;margin:4px 0}
#panel .smgrid{grid-template-columns:repeat(3,1fr)!important}
#panel .awtile .smok{position:absolute;top:3px;left:3px;width:17px;height:17px;border-radius:50%;background:#2f9a4a;color:#fff;font:900 11px/17px var(--ui);box-shadow:0 0 0 1.5px #f6e2b4}
#panel .smdet{border:1px solid rgba(232,194,90,.45);border-radius:10px;padding:8px!important;background:rgba(40,24,8,.35)}
#panel .smdet .smgo{flex:none}
#panel .mkgold{flex:none;display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:12px;border:1px solid rgba(232,194,90,.55);background:rgba(232,194,90,.12);color:#ffd76a;font-weight:800;font-size:13px}
#panel .mkgold .coin{display:inline-block;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff0a0,#e8b030 60%,#a07010)}`;document.head.appendChild(st);}
if(typeof TH!=='undefined')Object.assign(TH,{'Ore & smelt':'แร่และหลอม','Ore':'แร่'});
{const _drS=doRefine;doRefine=function(key){if(key)SMT.peek=key;return _drS.apply(this,arguments);};}
{const st=document.createElement('style');st.textContent=`
#panel .stogrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:7px;margin:4px 0 10px}
#panel .stogrid>h4{grid-column:1/-1;margin:4px 0 0}
#panel .stohint{font-size:12px;line-height:1.45;margin:2px 0 4px}
#panel[data-kind="storage"] .cartcol>h3{display:inline-flex;margin-right:8px}#panel[data-kind="storage"] .cartall{display:inline-flex;margin:0;vertical-align:middle}`;document.head.appendChild(st);}

/* (v2.3.521, user request) the Smith's refine board shows each piece's card slots: dots on the tiles (filled when a card
   is in), and on the chosen piece a row of sockets with the cards' names */
function smSlotDots(e){const n=Array.isArray(e.s)?e.s.length:0;if(!n)return '';
  return `<span class="smsl" title="${n} slot${n>1?'s':''}">${e.s.map(c=>`<i class="${c?'on':''}"></i>`).join('')}</span>`;}
function smSlotRow(e,th){const n=Array.isArray(e.s)?e.s.length:0;
  if(!n)return `<div class="smslots none">${th?'ไม่มีช่องซิกิล':'No sigil slots'}</div>`;
  return `<div class="smslots"><span class="lb">${th?`ช่องซิกิล ${n}`:`Sigil slots ${n}`}</span>`+e.s.map(c=>{const it=c&&ITEMS[c];
    return it?`<span class="sk on" title="${esc(it.name)}">${icon(it)}<em>${esc(it.name)}</em></span>`:`<span class="sk"><em>${th?'ว่าง':'Empty'}</em></span>`;}).join('')+`</div>`;}
