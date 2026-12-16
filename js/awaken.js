"use strict";
/* ================= endgame crafting with Gemcutter Sela (Aurelmark): Awakening and Sigil Fusion =================
   Awaken: any piece of gear can be awakened with Glintstone, monster materials and gold. It rolls one random build line
     (Faint, Bright or rarely Radiant) that you can keep or throw back, then try again to chase the perfect piece.
   Fuse:   three spare sigils become one new sigil near their level, sometimes a Radiant sigil (half again as strong,
     only made here). Stored on the gear itself as e.aw = {k, v, q}; summed in computeStats (js/world.js). */
const AW_POOL={
  weapon:[['atkpct',3,8],['matkpct',3,8],['aspd',3,8],['critdmg',6,16],['dbl',2,6],['crit',2,6],['cast',3,8]],
  armor:[['dmgred',2,5],['hppct',3,8],['healpct',4,10],['sppct',3,8],['def',4,12],['vit',1,4]],
  other:[['aspd',2,5],['critdmg',4,10],['cast',2,6],['crit',1,4],['dmgred',1,3],['healpct',3,8],['str',1,3],['agi',1,3],['int',1,3],['dex',1,3],['luk',1,3],['vit',1,3]]};
const AW_Q=[{name:'Faint',col:'#a8b4c8'},{name:'Bright',col:'#8fd0ff'},{name:'Radiant',col:'#ffd76a'}];
// cost by the item's level: Glintstone (Brannoc sells it), a monster material, gold
const AW_COST=[{mats:{glintstone:1,pelt:3},gold:3000},{mats:{glintstone:2,carapace:3},gold:8000},{mats:{glintstone:3,core:2},gold:20000}];
const awTier=e=>{const lv=(ITEMS[e.id]&&ITEMS[e.id].lv)||1;return lv<20?0:lv<35?1:2;};
const awPool=e=>{const t=ITEMS[e.id].type;return AW_POOL[t==='weapon'?'weapon':t==='armor'?'armor':'other'];};
const statLabel=(k,v)=>(typeof bonusLabel==='function'&&bonusLabel(k,v))||`${k.toUpperCase().replace('MAXHP','Max HP').replace('MAXSP','Max SP')} +${v}`;
const awText=aw=>aw?`${AW_Q[aw.q||0].name}: ${statLabel(aw.k,aw.v)}`:'';
// (v2.3.47, user request) bad-luck reward: after 10 Faint lines in a row, the next try is Bright or better
// (Bright and Radiant keep their 30:5 share). The streak is per character and saved with it.
const AW_PITY=10,awPityDue=()=>(P&&P.awPity||0)>=AW_PITY;
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('awPity');
function awRoll(e){const pool=awPool(e),[k,lo,hi]=pool[Math.floor(Math.random()*pool.length)],r=awPityDue()?.65+Math.random()*.35:Math.random(),q=r>=.95?2:r>=.65?1:0;
  const v=q===2?hi:Math.max(lo,Math.round(lo+(hi-lo)*(q?(.55+Math.random()*.4):Math.random()*.5)));return {k,v,q};}
const AWK={tab:'slots',pending:null,peek:null,tray:[],fk:'all',fs:'lv'};
function awCan(e){const c=AW_COST[awTier(e)];return P.gold>=c.gold&&Object.entries(c.mats).every(([id,n])=>((invFind(id)||{}).n||0)>=n);}
function awCostChips(e){const c=AW_COST[awTier(e)];return Object.entries(c.mats).map(([id,n])=>itemChip(id,n)).join('')+goldChip(c.gold);}
function awCostText(e){const c=AW_COST[awTier(e)];return Object.entries(c.mats).map(([id,n])=>`${n} ${ITEMS[id].name} (${(invFind(id)||{}).n||0})`).join(' + ')+` + ${fmt(c.gold)} gold`;}

/* ---- Radiant sigils: every sigil gets a stronger twin that only fusion makes ---- */
const radId=id=>id+'r';
for(const m of Object.values(MOBS)){const base=ITEMS[m.id+'_sig'];if(!m.sig||!base)continue;const b={};for(const k in base.b)b[k]=Math.max(base.b[k]+1,Math.round(base.b[k]*1.5));
  const txt=Object.entries(b).map(([k,v])=>statLabel(k,v)).join(', ');
  ITEMS[radId(m.id+'_sig')]={name:'Radiant '+base.name,type:'sigil',kind:base.kind,b,price:base.price*3,col:'#ffe27a',g:'✦',radiant:true,base:m.id+'_sig',txt,
    desc:`Socket into ${/^[aeiou]/.test(base.kind)?'an':'a'} ${base.kind}: ${txt}. Only made by sigil fusion.`};
  LEGENDARY.add(radId(m.id+'_sig'));}
for(const id in ITEMS)if(!ITEMS[id].id)ITEMS[id].id=id;
// radiant sigil pictures: the monster's sigil with a golden halo
{const _dii=drawItemIcon;drawItemIcon=function(g,id){const it=ITEMS[id];if(!it||!it.radiant)return _dii.apply(this,arguments);_dii.call(this,g,it.base);
  g.save();g.strokeStyle='#fff2a0';g.lineWidth=1.6;g.shadowColor='#ffd76a';g.shadowBlur=6;g.beginPath();g.arc(16,16,14,0,7);g.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(16+Math.cos(a)*14,16+Math.sin(a)*14);g.lineTo(16+Math.cos(a)*16.5,16+Math.sin(a)*16.5);g.stroke();}g.restore();};}
const sigMob=id=>MOBS[(ITEMS[id]&&ITEMS[id].base||id).replace(/_sig$/,'')];
// fusion: three sigils -> one near their level; radiant odds 12% (+8% for each radiant you put in)
// v1.36.9: three sigils of the same kind (all weapon, all armor or all accessory) always give that kind back
function fusePool(ins){const lv=ins.reduce((a,id)=>a+((sigMob(id)||{}).lv||10),0)/ins.length,kinds=new Set(ins.map(id=>ITEMS[id].kind)),kind=kinds.size===1?[...kinds][0]:null;
  const base=Object.values(MOBS).filter(m=>m.sig&&ITEMS[m.id+'_sig']&&(!kind||m.sig.kind===kind));
  let pool=base.filter(m=>m.lv>=lv-8&&m.lv<=lv+12);if(pool.length<3)pool=base.slice().sort((a,b)=>Math.abs(a.lv-lv)-Math.abs(b.lv-lv)).slice(0,Math.min(6,base.length));
  return {lv,kind,pool,lo:Math.min(...pool.map(m=>m.lv)),hi:Math.max(...pool.map(m=>m.lv))};}
const fuseRadChance=ins=>.12+.08*ins.filter(id=>ITEMS[id].radiant).length;
// (v2.3.48, user request) bad-luck reward: after 15 fusions in a row without a Radiant sigil, the next one is Radiant. Saved per character.
const FUSE_PITY=15,fusePityDue=()=>(P&&P.fusePity||0)>=FUSE_PITY;
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('fusePity');
function fusePityHtml(){const n=Math.min(FUSE_PITY,P.fusePity||0),due=n>=FUSE_PITY;
  return `<div class="awpity fusepity${due?' due rad':''}"><div class="awpt">${due?'Bad-luck reward ready: your next fusion is Radiant!':`Bad-luck reward: ${n} fusions without a Radiant`}</div>`+
    `<div class="awpips" aria-hidden="true">${Array.from({length:FUSE_PITY},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`+
    (due?'':`<div class="ds">After ${FUSE_PITY} fusions in a row without a Radiant sigil, the next one is Radiant.</div>`)+`</div>`;}
function fuseResult(ins){const {pool}=fusePool(ins),m=pool[Math.floor(Math.random()*pool.length)],rad=fusePityDue()||Math.random()<fuseRadChance(ins);return rad?radId(m.id+'_sig'):m.id+'_sig';}
const FUSE_GOLD=2000;
// (v1.54.0) only the gear you are wearing can be awakened: put a piece on to awaken it
const awList=()=>gemList().filter(x=>x.where==='equipped');
const looseSigils=()=>P.inv.filter(e=>ITEMS[e.id]&&ITEMS[e.id].type==='sigil'&&e.n>0);
const trayCount=id=>AWK.tray.filter(x=>x===id).length;

// (v2.3.46, user request) before you spend anything, Awaken shows every line the piece can roll and the odds.
// Odds come straight from awRoll: each line the same chance, then Faint 65% · Bright 30% · Radiant 5% (the top value).
const AW_QP=[65,30,5];
function awStatParts(k){const lab=statLabel(k,'#'),m=lab.match(/^(.*?)\s*([+−-]?)#(%|\/s)?$/);return m?{name:m[1]||k.toUpperCase(),fmt:v=>`${m[2]}${v}${m[3]||''}`}:{name:lab.replace('#',''),fmt:v=>String(v)};}
function awRange(lo,hi,a,b){const x=Math.max(lo,Math.round(lo+(hi-lo)*a)),y=Math.max(lo,Math.round(lo+(hi-lo)*b));return x===y?String(x):x+'–'+y;}
function awQualHtml(){return `<div class="awq">`+AW_Q.map((q,i)=>`<span style="color:${q.col}">${q.name} <b>${AW_QP[i]}%</b></span>`).join('')+`</div>`;}
function awPityHtml(){const n=Math.min(AW_PITY,P.awPity||0),due=n>=AW_PITY;
  return `<div class="awpity${due?' due':''}"><div class="awpt">${due?'Bad-luck reward ready: your next try is Bright or better!':`Bad-luck reward: ${n} Faint in a row`}</div>`+
    `<div class="awpips" aria-hidden="true">${Array.from({length:AW_PITY},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`+
    (due?'':`<div class="ds">After ${AW_PITY} Faint lines in a row, the next try is Bright or better.</div>`)+`</div>`;}
function awOddsHtml(x){const e=x.e,pool=awPool(e),n=pool.length,can=awCan(e),cur=e.aw;
  let h=`<div class="awodds"><div class="awoh">${icon({id:e.id})}<div class="grow"><div class="nm">${esc(itemName(e))}</div>`+
    `<div class="ds">Now: ${cur?`<span style="color:${AW_Q[cur.q||0].col}">${esc(awText(cur))}</span>`:'not awakened'}</div></div></div>`;
  h+=`<div class="awgo"><div class="cms">${awCostChips(e)}</div><button class="btn awbtn" data-act="awaken" data-arg="${e.uid}" ${can?'':'disabled'}>${cur?'Re-awaken':'Awaken'}</button></div>`;
  if(!can)h+=`<div class="ds awneed">You need ${esc(awCostText(e))}.</div>`;
  h+=`<div class="ds awlbl">Each try picks one of ${n} lines (${Math.round(100/n)}% each), then how strong it is:</div>`+awQualHtml();
  h+=`<div class="awtbl"><div class="awtr awth"><span>Line</span><span style="color:${AW_Q[0].col}">Faint</span><span style="color:${AW_Q[1].col}">Bright</span><span style="color:${AW_Q[2].col}">Radiant</span></div>`+
    pool.map(([k,lo,hi])=>{const p=awStatParts(k);return `<div class="awtr${cur&&cur.k===k?' cur':''}"><span>${esc(p.name)}${cur&&cur.k===k?' <i class="muted">(now)</i>':''}</span><span>${p.fmt(awRange(lo,hi,0,.4999))}</span><span>${p.fmt(awRange(lo,hi,.55,.9499))}</span><span>${p.fmt(hi)}</span></div>`;}).join('')+`</div>`;
  h+=awPityHtml();
  h+=`<div class="ds awlbl">A Radiant line on this piece: ${(5/n).toFixed(1)}% each try. Don't like the new line? Keep the old one.</div>`;
  return h+`</div>`;}
PANEL_ACTS.awpeek=uid=>{AWK.peek=String(AWK.peek)===String(uid)?null:uid;sfx('click');refreshPanel();};
/* ---- Sela's window: Slots (as before) · Awaken · Fuse sigils ---- */
// v1.37.4: Awaken has its own building (the Hall of Awakening, Awakener Liora); Sela keeps the slots (and fusing until
// the Sigil Forge opens). One page per place; SELA_TABS lists the tabs Sela still shows.
let SELA_TABS=[]; // v1.38.3 fusing moved to the Sigil Forge (Sigilwright Dorn); (v1.76.0) Sela no longer cuts slots either (js/capital.js)
{const _gem=PANELS.gemcut;const awPage=function(page){const inSela=page==='sela';if(inSela&&!SELA_TABS.some(t=>t[0]===AWK.tab))AWK.tab='slots';const tab=inSela?AWK.tab:page;
  const tabs=!inSela||SELA_TABS.length<2?'':`<div class="tabs itabs" role="tablist">`+SELA_TABS.map(([k,l])=>`<button class="btn small ${AWK.tab===k?'on':''}" role="tab" aria-selected="${AWK.tab===k}" data-act="gemtab" data-arg="${k}">${l}</button>`).join('')+`</div>`;
  if(tab==='slots'){const h=_gem.apply(this,arguments);const i=h.indexOf('</div>',h.indexOf('class="say"'));return i<0?tabs+h:h.slice(0,i+6)+tabs+h.slice(i+6);}
  let h=tab==='awaken'?`<h2>Hall of Awakening</h2>`:tab==='fuse'&&!inSela?`<h2>The Sigil Forge</h2>`:`<h2>Gemcutter Sela</h2>`;
  if(tab==='awaken'){
    h+=`<div class="say">"Every blade has a voice it hasn't used yet. Step into the circle and I will wake it. If you don't like what it says, I'll put it back to sleep and you keep the old one." — Awakener Liora</div>`+tabs;
    const pd=AWK.pending;
    if(pd){const found=awList().find(x=>x.e.uid===pd.uid);if(!found){AWK.pending=null;return PANELS.awaken();}
      h+=`<div class="awbox"><div class="nm">${esc(itemName(found.e))}</div><div class="awrow"><span class="muted">Now</span><b>${pd.old?esc(awText(pd.old)):'<span class="muted">nothing</span>'}</b></div>`+
        `<div class="awrow"><span class="muted">New</span><b style="color:${AW_Q[pd.roll.q].col}">${esc(awText(pd.roll))}</b></div>`+(pd.pity?`<div class="ds awpitygot">Bad-luck reward: Bright or better, as promised.</div>`:'')+
        `<div class="tbtns"><button class="btn small" data-act="awkeep" data-arg="new">Keep the new one</button><button class="btn small ghost" data-act="awkeep" data-arg="old">Keep ${pd.old?'the old one':'it asleep'}</button></div></div>`;return h;}
    const list=awList();if(!list.length)return h+`<div class="sub">You have no gear equipped. Put a piece on to awaken it.</div>`;
    h+=`<div class="sub">${fmt(P.gold)} gold · lines: Faint, Bright, Radiant (rare, the top value)</div>`;h+=`<div class="ds">Only the gear you are wearing is shown. Tap a piece to see what it can become.</div>`;
    const pk=list.find(x=>String(x.e.uid)===String(AWK.peek));if(!pk)AWK.peek=null;
    // (v2.3.464, user request: make it fit) your worn gear as tiles (picture, +refine, name, a coloured star once awakened);
    // a tap opens it underneath: its line now, the cost, every line it can roll with the odds, and Awaken
    let det='';h+=`<div class="awgrid">`;
    for(const {e,where} of list){const on=pk&&pk.e===e,q=e.aw?AW_Q[e.aw.q||0]:null;
      h+=`<button class="awtile${on?' on':''}" data-act="awpeek" data-arg="${e.uid}" aria-expanded="${!!on}" title="${esc(itemName(e))}">${e.r?`<b class="rf">+${e.r}</b>`:''}${q?`<b class="aws" style="background:${q.col}">★</b>`:''}<img src="${typeof itemIconURL==='function'?itemIconURL(e.id):''}" alt=""><span class="nm">${esc(itemName(e).replace(/^\+\d+\s+/,'').replace(/\s*\[\d+\]$/,''))}</span></button>`;
      if(on)det=awOddsHtml(pk);}
    h+=`</div>`+det;
    if(!pk)h+=`<div class="awodds awhint"><div class="nm">What can your gear become?</div><div class="ds">Tap Awaken on a piece to see every line it can roll and the odds, before you spend anything.</div>`+awQualHtml()+awPityHtml()+`<div class="ds">Radiant is always the top value for its line.</div></div>`;
    return h;}
  // fuse
  h+=`<div class="say">"Three sigils into one. The stone decides what it becomes, but now and then it comes out Radiant, and nobody else in Sigilheart can make those." — Sigilwright Dorn</div>`+tabs;
  const loose=looseSigils();
  h+=`<div class="fusetray">`+[0,1,2].map(i=>{const id=AWK.tray[i];return id?`<button class="fuseslot full" data-act="fuseout" data-arg="${i}" title="${esc(ITEMS[id].name)}">${icon({id})}<span>${esc(ITEMS[id].name.replace(' Sigil',''))}</span></button>`:`<div class="fuseslot"><span class="muted">empty</span></div>`;}).join('')+`</div>`;
  // the preview: what can come out of the three in the tray
  if(AWK.tray.length===3){const fp=fusePool(AWK.tray),rc=fusePityDue()?100:Math.round(fuseRadChance(AWK.tray)*100);
    h+=`<div class="fuseprev"><div class="fpt">What can come out</div>`+
      `<div class="fpr"><span>Level</span><b>Lv ${fp.lo}–${fp.hi}</b></div>`+
      `<div class="fpr"><span>Kind</span><b>${fp.kind?`${SIG_KN[fp.kind]||fp.kind} <span class="muted">(all three are ${(SIG_KN[fp.kind]||fp.kind).toLowerCase()})</span>`:`Any kind <span class="muted">(mix of kinds)</span>`}</b></div>`+
      `<div class="fpr"><span>Radiant</span><b class="${rc>12?'fprad':''}">${rc}%</b></div>`+
      `<div class="fpr"><span>Possible sigils</span><b>${fp.pool.length}</b></div>`+
      `<div class="fpmobs">${fp.pool.slice().sort((a,b)=>a.lv-b.lv).map(m=>`<figure><img src="${typeof mobPicURL==='function'?mobPicURL(m.id):''}" alt="" loading="lazy"><figcaption>${esc(m.name)}<br><span class="muted">Lv ${m.lv}</span></figcaption></figure>`).join('')}</div></div>`;}
  else h+=`<div class="sub">Add ${3-AWK.tray.length} more sigil${3-AWK.tray.length>1?'s':''}. Three of the same kind always give that kind back.</div>`;
  h+=`<div class="tbtns"><button class="btn awbtn" data-act="fusego" ${AWK.tray.length===3&&P.gold>=FUSE_GOLD?'':'disabled'}>Fuse (${fmt(FUSE_GOLD)} gold)</button></div>`+fusePityHtml();
  h+=`<div class="sub">Radiant chance 12%, +8% for each Radiant sigil you put in. The result is near the level of the three; three of the same kind give that kind.</div>`;
  if(!loose.length)h+=`<p class="muted">No loose sigils in your bag. Monsters drop them now and then.</p>`;
  // v1.36.6: show only one kind (weapon, armor, accessory) and sort by level, name or how many you hold
  const kinds=[...new Set(loose.map(e=>ITEMS[e.id].kind))].sort();if(AWK.fk!=='all'&&!kinds.includes(AWK.fk))AWK.fk='all';
  if(loose.length){h+=`<div class="sigsort"><div class="chips" role="group" aria-label="Kind">`+['all',...kinds].map(k=>`<button class="btn small ${AWK.fk===k?'on':''}" data-act="fusekind" data-arg="${k}">${k==='all'?'All':SIG_KN[k]||k} <span class="cnt">${k==='all'?loose.length:loose.filter(e=>ITEMS[e.id].kind===k).length}</span></button>`).join('')+`</div>`+
    `<div class="chips" role="group" aria-label="Sort"><span class="muted">Sort</span>`+[['lv','Level'],['name','Name'],['most','Most']].map(([k,l])=>`<button class="btn small ${AWK.fs===k?'on':''}" data-act="fusesort" data-arg="${k}">${l}</button>`).join('')+`</div></div>`;}
  const sigLv=id=>(sigMob(id)||{}).lv||0,shown=loose.filter(e=>AWK.fk==='all'||ITEMS[e.id].kind===AWK.fk)
    .sort(AWK.fs==='name'?(a,b)=>ITEMS[a.id].name.localeCompare(ITEMS[b.id].name):AWK.fs==='most'?(a,b)=>b.n-a.n||sigLv(b.id)-sigLv(a.id):(a,b)=>sigLv(b.id)-sigLv(a.id)||(ITEMS[b.id].radiant?1:0)-(ITEMS[a.id].radiant?1:0));
  // (v2.3.464, user request: make it fit) loose sigils as tiles: tap one to put it in the tray
  h+=`<div class="fzgrid">`;
  for(const e of shown){const it=ITEMS[e.id],left=e.n-trayCount(e.id),ok=left>0&&AWK.tray.length<3,txt=it.txt||(sigMob(e.id)?sigMob(e.id).sig.txt:'');
    h+=`<button class="fztile" data-act="fusein" data-arg="${e.id}" ${ok?'':'disabled'} title="${esc(it.name)}"><b class="cnt">×${left}</b>${icon({id:e.id})}<span class="nm" style="color:${paperCol(e.id)}">${esc(it.name.replace(/ Sigil$/,''))}</span><span class="lv">${SIG_KN[it.kind]||it.kind} · Lv ${sigLv(e.id)}</span><span class="tx">${esc(txt)}</span></button>`;}
  h+=`</div>`;
  return h;};
  PANELS.gemcut=function(){return awPage.call(this,'sela');};PANELS.awaken=function(){return awPage.call(this,'awaken');};PANELS.fuse=function(){return awPage.call(this,'fuse');};}
const SIG_KN={weapon:'Weapon',armor:'Armor',head:'Head',accessory:'Accessory',shoes:'Shoes'};
PANEL_ACTS.fusekind=k=>{AWK.fk=k;sfx('click');refreshPanel();};
PANEL_ACTS.fusesort=k=>{AWK.fs=k;sfx('click');refreshPanel();};
PANEL_ACTS.gemtab=k=>{AWK.tab=k;AWK.pending=null;sfx('click');refreshPanel();};
PANEL_ACTS.awaken=uid=>{const found=awList().find(x=>String(x.e.uid)===String(uid));if(!found)return;const e=found.e;if(!awCan(e)){refreshPanel();return;}
  const c=AW_COST[awTier(e)];for(const [id,n] of Object.entries(c.mats))takeItem(id,n);P.gold-=c.gold;
  const pity=awPityDue(),roll=awRoll(e);P.awPity=roll.q?0:(P.awPity||0)+1;AWK.pending={uid:e.uid,old:e.aw||null,roll,pity};sfx(roll.q===2?'rare':'jobup');
  fx.push({k:'ring',x:P.x,y:P.y,r:36,col:AW_Q[roll.q].col,t0:now,dur:.6});if(roll.q===2){fx.push({k:'critburst',x:P.x,y:P.y-30,t0:now,dur:.5});addLog(`A Radiant line! ${statLabel(roll.k,roll.v)}.`,'l-rare');}
  save();refreshPanel();};
PANEL_ACTS.awkeep=which=>{const pd=AWK.pending;if(!pd)return;const found=awList().find(x=>x.e.uid===pd.uid);AWK.pending=null;
  if(found&&which==='new'){found.e.aw=pd.roll;addLog(`${ITEMS[found.e.id].name} awakens: ${awText(pd.roll)}.`,'l-good');}
  S=computeStats();save();refreshPanel();};
PANEL_ACTS.fusein=id=>{const e=invFind(id);if(!e||AWK.tray.length>=3||trayCount(id)>=e.n)return;AWK.tray.push(id);sfx('click');refreshPanel();};
PANEL_ACTS.fuseout=i=>{AWK.tray.splice(+i,1);sfx('click');refreshPanel();};
PANEL_ACTS.fusego=()=>{if(AWK.tray.length!==3||P.gold<FUSE_GOLD)return;const need={};for(const id of AWK.tray)need[id]=(need[id]||0)+1;
  if(!Object.entries(need).every(([id,n])=>((invFind(id)||{}).n||0)>=n)){AWK.tray=[];refreshPanel();return;}
  const pity=fusePityDue(),out=fuseResult(AWK.tray);P.fusePity=ITEMS[out].radiant?0:(P.fusePity||0)+1;for(const [id,n] of Object.entries(need))takeItem(id,n);P.gold-=FUSE_GOLD;AWK.tray=[];giveItem(out,1);
  const rad=ITEMS[out].radiant;sfx(rad?'fanfare':'rare');fx.push({k:'ring',x:P.x,y:P.y,r:40,col:rad?'#ffd76a':'#c8b0ff',t0:now,dur:.7});if(rad)fx.push({k:'critburst',x:P.x,y:P.y-30,t0:now,dur:.5});
  if(pity&&rad)addLog('Bad-luck reward: a Radiant sigil, as promised.','l-rare');addLog(`The sigils fuse into ${rad?'a RADIANT ':'a '}${ITEMS[out].name.replace('Radiant ','')}!`,rad?'l-rare':'l-good');save();refreshPanel();};

// show the awakened line wherever gear is described
{const _idA=itemDesc;itemDesc=function(e){const d=_idA.apply(this,arguments);return e&&e.aw?`${d} · ✧ ${awText(e.aw)}`:d;};}
// Thai labels for the Fuse tab's kind and sort buttons (v1.36.6)
if(typeof TH!=='undefined')for(const [k,v] of [['Weapon','อาวุธ'],['Armor','เกราะ'],['Accessory','เครื่องประดับ'],['Level','เลเวล'],['Most','มากสุด'],['Sort','เรียง']])if(!TH[k])TH[k]=v;
if(typeof TH!=='undefined')for(const [k,v] of [['What can come out','ผลที่อาจได้'],['Kind','ชนิด'],['Radiant','เรเดียนต์'],['Possible sigils','ซิกิลที่เป็นไปได้'],['Any kind','ชนิดใดก็ได้'],['(mix of kinds)','(ผสมหลายชนิด)']])if(!TH[k])TH[k]=v;
if(typeof TH!=='undefined'){for(const [k,v] of [['Radiant chance 12%, +8% for each Radiant sigil you put in. The result is near the level of the three; three of the same kind give that kind.','โอกาสเรเดียนต์ 12% และ +8% ต่อซิกิลเรเดียนต์ที่ใส่ ผลจะใกล้เลเวลของทั้งสาม ถ้าทั้งสามเป็นชนิดเดียวกันจะได้ชนิดนั้น'],['Head','หัว']])if(!TH[k])TH[k]=v;
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Add (\d) more sigils?\. Three of the same kind always give that kind back\.$/,'ใส่ซิกิลอีก $1 อัน ถ้าทั้งสามเป็นชนิดเดียวกันจะได้ชนิดนั้นเสมอ'],
    [/^\(all three are (.+)\)$/,(m,a)=>`(ทั้งสามเป็น${{weapon:'อาวุธ',armor:'เกราะ',head:'หัว',accessory:'เครื่องประดับ'}[a]||a})`]);}
if(typeof TH!=='undefined')for(const [k,v] of [['Hall of Awakening','หอปลุกพลัง'],['Awakener Liora','ผู้ปลุกพลังลิโอรา'],['The Sigil Forge','โรงหลอมซิกิล'],['The royal garden and the Hall of Awakening','สวนหลวงและหอปลุกพลัง'],
  ['"Every blade has a voice it hasn\'t used yet. Step into the circle and I will wake it. If you don\'t like what it says, I\'ll put it back to sleep and you keep the old one." — Awakener Liora','"อาวุธทุกเล่มมีเสียงที่ยังไม่เคยเปล่ง ก้าวเข้ามาในวงเวท แล้วข้าจะปลุกมัน ถ้าเจ้าไม่ชอบสิ่งที่มันบอก ข้าจะให้มันหลับต่อและเจ้าเก็บของเดิมไว้" — ผู้ปลุกพลังลิโอรา']])if(!TH[k])TH[k]=v;
if(typeof TH!=='undefined')for(const [k,v] of [['Sigilwright Dorn','ช่างซิกิลดอร์น'],['Sigil Forge','โรงหลอมซิกิล']])if(!TH[k])TH[k]=v;
if(typeof TH!=='undefined'&&!TH['The Hall of Awakening and the Sigil Forge'])TH['The Hall of Awakening and the Sigil Forge']='หอปลุกพลังและโรงหลอมซิกิล';
if(typeof TH!=='undefined')Object.assign(TH,{'Now: not awakened':'ตอนนี้: ยังไม่ปลุกพลัง','Now:':'ตอนนี้:','Only the gear you are wearing is shown. Tap a piece to see what it can become.':'แสดงเฉพาะอุปกรณ์ที่สวมอยู่ แตะชิ้นเพื่อดูว่าปลุกพลังได้อะไรบ้าง','You have no gear equipped. Put a piece on to awaken it.':'คุณยังไม่ได้สวมอุปกรณ์ สวมชิ้นที่ต้องการก่อนแล้วจึงปลุกพลัง','Only the gear you are wearing is shown. Put a piece on to awaken it.':'แสดงเฉพาะอุปกรณ์ที่สวมอยู่ สวมชิ้นที่ต้องการก่อนแล้วจึงปลุกพลัง'});
// (v2.3.46) Thai for the awakening odds
if(typeof TH!=='undefined'){Object.assign(TH,{'What can your gear become?':'อุปกรณ์ของคุณจะกลายเป็นอะไรได้บ้าง?',
  'Tap Awaken on a piece to see every line it can roll and the odds, before you spend anything.':'แตะ ปลุกพลัง ที่อุปกรณ์เพื่อดูทุกค่าที่สุ่มได้และโอกาส ก่อนจ่ายอะไร',
  'Radiant is always the top value for its line.':'ระดับ Radiant ได้ค่าสูงสุดของค่านั้นเสมอ','Line':'ค่า','(now)':'(ตอนนี้)','Now:':'ตอนนี้:'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Each try picks one of (\d+) lines \((\d+)% each\), then how strong it is:$/,'แต่ละครั้งสุ่ม 1 จาก $1 ค่า (ค่าละ $2%) แล้วสุ่มความแรง:'],
    [/^A Radiant line on this piece: (.+)% each try\. Don't like the new line\? Keep the old one\.$/,'โอกาสได้ Radiant กับชิ้นนี้: $1% ต่อครั้ง ไม่ชอบค่าใหม่? เก็บค่าเดิมไว้ได้'],
    [/^You need (.+)\.$/,'ต้องใช้ $1']);}
if(typeof TH!=='undefined'){Object.assign(TH,{'Bad-luck reward ready: your next try is Bright or better!':'รางวัลดวงไม่ดีพร้อมแล้ว: ครั้งต่อไปได้ Bright ขึ้นไปแน่นอน!',
  'Bad-luck reward: Bright or better, as promised.':'รางวัลดวงไม่ดี: ได้ Bright ขึ้นไปตามสัญญา'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Bad-luck reward: (\d+) Faint in a row$/,'รางวัลดวงไม่ดี: ได้ Faint ติดกัน $1 ครั้ง'],
    [/^After (\d+) Faint lines in a row, the next try is Bright or better\.$/,'ถ้าได้ Faint ติดกัน $1 ครั้ง ครั้งต่อไปได้ Bright ขึ้นไปแน่นอน']);}
if(typeof TH!=='undefined'){Object.assign(TH,{'Bad-luck reward ready: your next fusion is Radiant!':'รางวัลดวงไม่ดีพร้อมแล้ว: การหลอมครั้งต่อไปได้ Radiant แน่นอน!',
  'Bad-luck reward: a Radiant sigil, as promised.':'รางวัลดวงไม่ดี: ได้ซิกิล Radiant ตามสัญญา'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Bad-luck reward: (\d+) fusions without a Radiant$/,'รางวัลดวงไม่ดี: หลอม $1 ครั้งยังไม่ได้ Radiant'],
    [/^After (\d+) fusions in a row without a Radiant sigil, the next one is Radiant\.$/,'ถ้าหลอม $1 ครั้งติดกันไม่ได้ Radiant ครั้งต่อไปได้ Radiant แน่นอน']);}
// (v2.3.58) Thai for the quality names shown alone in the odds card (the test buildingsth found them in English)
if(typeof TH!=='undefined')Object.assign(TH,{'Faint':'จาง','Bright':'สว่าง','Radiant':'เรเดียนต์'});

{const st=document.createElement('style');st.textContent=`
#panel .awgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0 8px}
#panel .awtile{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 2px 5px;margin:0;font:inherit;cursor:pointer;color:#3a2410;
  background:radial-gradient(ellipse at 50% 35%,#fff6dc,#f1dfb2 55%,#dcc08a);border:2px solid #8a5a2a;border-radius:9px;box-shadow:inset 0 1px 0 #fffaf0,0 2px 0 #2a1708}
#panel .awtile.on{box-shadow:inset 0 1px 0 #fffaf0,0 0 0 3px #ffd060,0 2px 0 #2a1708}
#panel .awtile img{width:40px;height:40px}
#panel .awtile .nm{font-size:10.5px;font-weight:800;line-height:1.45;padding-top:1px;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#panel .awtile .rf{position:absolute;top:3px;right:3px;padding:0 4px;border-radius:8px;background:#2f6a2a;color:#fff;font:800 10.5px/15px var(--ui);box-shadow:0 0 0 1.5px #f6e2b4}
#panel .awtile .aws{position:absolute;top:3px;left:3px;width:17px;height:17px;border-radius:50%;color:#fff;font:900 10px/17px var(--ui);box-shadow:0 0 0 1.5px #f6e2b4}
#panel .fzgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 8px}
#panel .fztile{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 3px 6px;margin:0;font:inherit;cursor:pointer;color:#3a2410;
  background:radial-gradient(ellipse at 50% 35%,#fff6dc,#f1dfb2 55%,#dcc08a);border:2px solid #8a5a2a;border-radius:9px;box-shadow:inset 0 1px 0 #fffaf0,0 2px 0 #2a1708}
#panel .fztile:disabled{opacity:.5;filter:grayscale(.5)}
#panel .fztile .icon,#panel .fztile>span:first-of-type~*{max-width:100%}
#panel .fztile .nm{font-size:11px;font-weight:800;line-height:1.45;padding-top:1px;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#panel .fztile .lv{font-size:9.5px;font-weight:700;color:#7a5a30;line-height:1.45}
#panel .fztile .tx{font-size:9.5px;color:#4a3420;line-height:1.45;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#panel .fztile .cnt{position:absolute;top:3px;right:3px;z-index:2;padding:0 5px;border-radius:8px;background:#5a2a98;color:#fff;font:800 10.5px/15px var(--ui);box-shadow:0 0 0 1.5px #f6e2b4}
#panel .fusetray .fuseslot{min-height:52px}
#panel .tbtns:has(.awbtn){display:flex;justify-content:center}
#panel .btn.awbtn{position:relative;overflow:hidden;padding:8px 22px;font-size:15px;font-weight:900;letter-spacing:.3px;color:#fff8e6;text-shadow:0 1px 2px #2a0a4a,0 0 8px #e0b0ff;
  background:linear-gradient(180deg,#b07af0,#7a3ad0 55%,#4a1a8a);border:2px solid #ffd76a;border-radius:12px;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 0 #2a0a4a,0 0 14px rgba(190,120,255,.8);animation:awpulse 1.6s ease-in-out infinite}
#panel .btn.awbtn::before{content:'';position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:skewX(-20deg);animation:awshine 2.4s ease-in-out infinite}
#panel .btn.awbtn::after{content:'✦';position:absolute;top:0;right:5px;font-size:13px;color:#ffe9a0;animation:awtw 1.2s ease-in-out infinite}
#panel .btn.awbtn:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 1px 0 #2a0a4a,0 0 20px rgba(220,160,255,1)}
#panel .btn.awbtn:disabled{animation:none;filter:grayscale(.7) brightness(.75);box-shadow:0 3px 0 #2a0a4a;border-color:#8a7a5a}
#panel .btn.awbtn:disabled::before,#panel .btn.awbtn:disabled::after{display:none}
@keyframes awpulse{50%{box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 0 #2a0a4a,0 0 24px rgba(220,160,255,1),0 0 4px #ffd76a}}
@keyframes awshine{0%,40%{left:-60%}80%,100%{left:130%}}
@keyframes awtw{50%{opacity:.2;transform:scale(.6) rotate(45deg)}}`;document.head.appendChild(st);}
