"use strict";
/* ================= map sets: every map its own craftable gear (v2.3.95, user request) =================
   Five maps to start: Greenmoss Meadow, Whispering Woods, Ashen Dunes, Mossdeep Caverns (B1-B3) and Frostpeak Pass.
   Each has
     - a map material that only its monsters drop (more from its elites and bosses), e.g. Greenmoss Dew
     - three pieces of gear (head, shoes, accessory), each with one sigil slot
     - recipe scrolls for those pieces, dropped by the map's elites and bosses (rarely by its other monsters).
       Use a scroll to learn the recipe for good; scrolls can be traded or sold.
     - a set bonus: wearing 2 pieces of a map's set gives stats, all 3 its own special power.
   Brannoc forges them: Forge → Map Sets (/craft). Gathering spots stay gone (v2.0.33): the materials come from hunting. */
const RCT=()=>typeof LANG!=='undefined'&&LANG==='th';
const rcT=(en,th)=>RCT()?th:en;
const RC_SETS=[
  {id:'meadow',zones:['meadow'],lv:6,mat:['Greenmoss Dew','น้ำค้างกรีนมอส','#8fe07a','💧'],
    pieces:[['h','Breezeleaf Circlet','head',{def:2,b:{agi:2,hit:4}}],['s','Windrunner Boots','shoes',{def:1,b:{agi:1,flee:5}}],['a','Clover Charm','accessory',{b:{luk:2,maxhp:60}}]],
    two:{maxhp:80,flee:4},pow:['Windrunner','วิ่งตามลม','After a kill: +25% move speed for 3s and heal 3% HP.','ฆ่าได้: ความเร็วเดิน +25% นาน 3 วินาที และฟื้น HP 3%']},
  {id:'woods',zones:['woods'],lv:15,mat:['Whisperbark','เปลือกไม้กระซิบ','#a8865a','❧'],
    pieces:[['h','Owlfeather Hood','head',{def:4,b:{dex:2,crit:2}}],['s','Mosstep Boots','shoes',{def:2,b:{vit:2,flee:6}}],['a','Hollowseed Pendant','accessory',{b:{int:2,maxsp:40}}]],
    two:{hit:8,maxsp:30},pow:['Whispering Snare','บ่วงกระซิบ','Every 6s, your next hit roots the monster in place (stunned 1.5s).','ทุก 6 วินาที การโจมตีครั้งถัดไปจะตรึงมอนสเตอร์ไว้ (มึน 1.5 วินาที)']},
  {id:'dunes',zones:['dunes'],lv:26,mat:['Mirage Glass','แก้วภาพลวง','#ffd88a','◈'],
    pieces:[['h','Sunveil Turban','head',{def:6,b:{vit:3,maxhp:150}}],['s','Dunestrider Sandals','shoes',{def:3,b:{agi:3,flee:8}}],['a','Scarab Amulet','accessory',{b:{str:3,def:4}}]],
    two:{def:8,maxhp:150},pow:['Mirage Step','ก้าวภาพลวง','12% chance a hit on you misses and the monster is dazed for 1s.','12% ที่การโจมตีใส่คุณจะพลาด และมอนสเตอร์มึนงง 1 วินาที']},
  {id:'caverns',zones:['deep1','deep2','deep3'],lv:30,mat:['Glowcrystal','ผลึกเรืองแสง','#9fe8ff','✧'],
    pieces:[['h','Glowcap Helm','head',{def:7,b:{int:3,matk:20}}],['s','Crystaltread Boots','shoes',{def:4,b:{dex:3,flee:8}}],['a','Geode Ring','accessory',{b:{str:2,int:2,crit:3}}]],
    two:{atk:15,matk:15},pow:['Crystal Echo','เสียงสะท้อนผลึก','Every 5th skill you cast costs no SP.','ทุกสกิลครั้งที่ 5 ไม่ใช้ SP']},
  {id:'frost',zones:['frost'],lv:48,mat:['Rime Crystal','ผลึกน้ำค้างแข็ง','#cfeeff','❄'],
    pieces:[['h','Rimeguard Helm','head',{def:11,b:{vit:4,maxhp:300}}],['s','Frostwalker Boots','shoes',{def:6,b:{agi:4,flee:12}}],['a','Rimeguard Charm','accessory',{b:{int:3,dmgred:3}}]],
    two:{def:14,maxhp:300},pow:['Rime Shield','โล่น้ำแข็ง','Hit while under 50% HP: a shield soaks up 15% of your Max HP for 8s (every 20s).','โดนตีตอน HP ต่ำกว่า 50%: โล่ดูดซับความเสียหาย 15% ของ HP สูงสุด นาน 8 วินาที (ทุก 20 วินาที)']},
];
const RC_PIECE={},RC_ZONE={},RC_RECIPES=[];
const rcMat=s=>'rcmat_'+s.id,rcPid=(s,p)=>'rc_'+s.id+'_'+p[0],rcScroll=pid=>'rcp_'+pid;
// two everyday drops of the map's monsters go into its recipes too
function rcZoneDrops(s){const c={};for(const z of s.zones)for(const [mid] of ((ZONES[z]&&ZONES[z].mobs)||[])){const m=MOBS[mid];if(!m||m.boss)continue;
  for(const [d] of m.drops||[])if(ITEMS[d]&&ITEMS[d].type==='etc'&&!ITEMS[d].keep&&!/^rcmat_/.test(d))c[d]=(c[d]||0)+1;}
  return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(e=>e[0]).slice(0,2);}
for(const s of RC_SETS){for(const z of s.zones)RC_ZONE[z]=s;
  ITEMS[rcMat(s)]={name:s.mat[0],type:'etc',price:Math.round(20+s.lv*3),col:s.mat[2],g:s.mat[3],w:1,keep:true,
    desc:rcT(`A material found only in ${[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ')}. Brannoc forges it into that map's set (Forge → Map Sets). Never sold by "Sell all loot".`,`วัตถุดิบ ${s.mat[1]} พบได้เฉพาะใน ${[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ')} ให้บรานน็อคตีเป็นชุดของแผนที่นั้น (ตีเหล็ก → ชุดประจำแผนที่) ไม่ถูกขายด้วย "ขายของดรอปทั้งหมด"`)};
  const drops=rcZoneDrops(s);
  s.pieces.forEach((p,i)=>{const pid=rcPid(s,p),st=p[3];
    ITEMS[pid]={name:p[1],type:p[2],def:st.def||0,b:{...st.b},price:s.lv*250,lv:s.lv,slots:1,col:s.mat[2],g:p[2]==='head'?'^':p[2]==='shoes'?'⌐':'O',craft:true,rcSet:s.id};
    ITEMS[rcScroll(pid)]={name:'Recipe: '+p[1],type:'use',price:s.lv*60,col:'#e8d8a8',g:'📜',rcLearn:pid,desc:rcT(`Use to learn how to forge ${p[1]} (${s.mat[0]} set). Brannoc can then make it any time (Forge → Map Sets).`,`ใช้เพื่อเรียนรู้วิธีตีเหล็ก ${p[1]} (ชุด ${s.mat[1]}) จากนั้นบรานน็อคตีให้ได้ทุกเมื่อ (ตีเหล็ก → ชุดประจำแผนที่)`)};
    const mats={[rcMat(s)]:6+i*2};drops.forEach((d,k)=>mats[d]=k?3:5);
    const r=[pid,1,mats,s.lv*120];RC_RECIPES.push(r);RC_PIECE[pid]={set:s,r};});}

/* ---- what you know ---- */
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('rcKnown');
const rcKnown=pid=>!!(P&&P.rcKnown&&P.rcKnown[pid]);
{const _uiRC=useItem;useItem=function(id){const it=ITEMS[id];if(!it||!it.rcLearn)return _uiRC.apply(this,arguments);if(!P||P.dead||!invFind(id))return;
  const pid=it.rcLearn,nm=ITEMS[pid].name;
  if(rcKnown(pid)){addLog(rcT(`You already know how to forge ${nm}. Sell or trade the scroll.`,`คุณรู้วิธีตีเหล็ก ${nm} แล้ว ขายหรือแลกเปลี่ยนม้วนนี้ได้`),'l-bad');return;}
  if(!P.rcKnown||typeof P.rcKnown!=='object')P.rcKnown={};P.rcKnown[pid]=1;takeItem(id);sfx('fanfare');
  fx.push({k:'ring',x:P.x,y:P.y,r:40,col:'#ffe27a',t0:now,dur:.7});addLog(rcT(`You learned to forge ${nm}! Brannoc can make it now (Forge → Map Sets).`,`คุณเรียนรู้วิธีตีเหล็ก ${nm} แล้ว! ให้บรานน็อคตีได้เลย (ตีเหล็ก → ชุดประจำแผนที่)`),'l-rare');
  if(typeof save==='function')save();if(typeof refreshPanel==='function')refreshPanel();};}

/* ---- drops: the map's material and its recipe scrolls ---- */
{const _kmRC=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena,s=RC_ZONE[zoneId],d=m&&m.d;const r=_kmRC.apply(this,arguments);
  if(mine&&s&&d&&P)try{const boss=!!d.boss,elite=!!d.elite;
    const nMat=boss?5:elite?2:Math.random()<.06?1:0;for(let i=0;i<nMat;i++)dropLoot(m,rcMat(s));
    if(Math.random()<(boss?.6:elite?.2:.003)){const all=s.pieces.map(p=>rcPid(s,p)),fresh=all.filter(pid=>!rcKnown(pid)&&!invFind(rcScroll(pid)));
      const pick=(fresh.length?fresh:all)[Math.floor(Math.random()*(fresh.length?fresh:all).length)];dropLoot(m,rcScroll(pick),{rare:true});
      if(typeof floatT==='function')floatT(m.x,m.y-40,rcT('Recipe!','สูตร!'),'#ffe27a',15);}
  }catch(e){}
  return r;};}

/* ---- forging: Forge → Map Sets ---- */
const rcAtSmith=()=>typeof atSmithy==='function'&&atSmithy();
function rcCanMake(r){return typeof canMake==='function'&&canMake(r)&&rcKnown(r[0]);}
function rcMake(pid){const pc=RC_PIECE[pid];if(!pc)return;const r=pc.r,[out,n,mats,gold]=r,it=ITEMS[out];
  if(!rcKnown(pid)){addLog(rcT('You need its recipe scroll first.','ต้องมีม้วนสูตรก่อน'),'l-bad');return;}
  if(!rcAtSmith()){addLog(rcT('Forging needs Brannoc\'s anvil. Visit the Smithy in Hearthvale.','ต้องตีเหล็กที่ทั่งของบรานน็อค ไปที่โรงตีเหล็กใน Hearthvale'),'l-bad');return;}
  if(!rcCanMake(r)){addLog(rcT(`You don't have everything for ${it.name} yet.`,`ยังมีของไม่ครบสำหรับ ${it.name}`),'l-bad');return;}
  const gw=itemWeight(out);if(gw&&carryWeight()+gw>maxWeight()){addLog(rcT('Your bag is too heavy to carry that.','กระเป๋าหนักเกินไป'),'l-bad');return;}
  for(const [id,k] of Object.entries(mats))takeItem(id,k);P.gold-=gold;giveItem(out,n);
  fx.push({k:'ring',x:P.x,y:P.y,r:40,col:pc.set.mat[2],t0:now,dur:.6});sfx('slam');addLog(rcT(`Forged ${it.name}!`,`ตีเหล็ก ${it.name} สำเร็จ!`),'l-rare');
  if(P.ach){P.ach.c=P.ach.c||{};P.ach.c.craft=(P.ach.c.craft||0)+1;}if(typeof achCheck==='function')achCheck();
  if(typeof save==='function')save();refreshPanel();}
const rcWorn=setId=>{if(!P||!P.eq)return 0;let n=0;for(const k in P.eq){const e=P.eq[k];if(e&&ITEMS[e.id]&&ITEMS[e.id].rcSet===setId)n++;}return n;};
const rcTwoTxt=s=>Object.entries(s.two).map(([k,v])=>(typeof statLabel==='function'&&statLabel(k,v))||(typeof bonusLabel==='function'&&bonusLabel(k,v))||`${k.toUpperCase()} +${v}`).join(', ');
function rcSetHtml(s,ro){const worn=rcWorn(s.id),zn=[...new Set(s.zones.map(z=>(ZONES[z]&&ZONES[z].name||z).replace(/ B\d$/,'')))].join(', ');
  let h=`<h3 class="fsec" style="color:${s.mat[2]}">${esc(s.mat[0].split(' ')[0])} ${rcT('set','ชุด')} <span class="muted">· ${esc(zn)} · Lv ${s.lv}+ · ${rcT('worn','สวมอยู่')} ${worn}/3</span></h3>`+
    `<div class="rcbonus"><div><b>2:</b> ${esc(rcTwoTxt(s))}</div><div><b>3: ★ ${esc(rcT(s.pow[0],s.pow[1]))}</b> — ${esc(rcT(s.pow[2],s.pow[3]))}</div></div>`;
  for(const p of s.pieces){const pid=rcPid(s,p),pc=RC_PIECE[pid],[out,n,mats,gold]=pc.r,it=ITEMS[out],known=rcKnown(pid),ok=known&&rcCanMake(pc.r)&&rcAtSmith();
    const need=Object.entries(mats).map(([id,k])=>{const have=haveN(id);const tip=ITEMS[id].name;return `<span class="cmi ${have>=k?'ok':''}" data-item="${id}" title="${esc(tip)}" aria-label="${esc(tip+': '+Math.min(have,k)+' of '+k)}" tabindex="0"><img src="${typeof itemIconURL==='function'?itemIconURL(id):''}" alt=""><b>${Math.min(have,k)}/${k}</b></span>`;}).join('')+`<span class="cm ${P.gold>=gold?'ok':''}">${fmt(gold)} gold</span>`;
    const stats=(typeof itemDesc==='function'?itemDesc({id:out,s:[null]}):'').split(' · '+rcT('Set','ชุด')+' (')[0];
    h+=`<div class="row craftrow${known?'':' rclock'}">${icon({id:out})}<div class="grow"><div class="nm">${esc(it.name)} <span class="muted">· ${esc((FORGE_TYPES.find(t=>t[0]===it.type)||[0,it.type])[1])}</span></div>`+
      (known||ro?`<div class="ds">${esc(stats)}</div><div class="cms">${need}</div>${ro&&!known?`<div class="ds muted">🔒 ${esc(rcT('Recipe not learned yet','ยังไม่ได้เรียนรู้สูตร'))}</div>`:''}`:`<div class="ds">🔒 ${esc(rcT(`Recipe needed: dropped by elites and bosses in ${zn} (rarely by its other monsters).`,`ต้องมีม้วนสูตร: ได้จากมอนสเตอร์อีลีทและบอสใน ${zn} (มอนสเตอร์ทั่วไปมีโอกาสน้อย)`))}</div>`)+
      `</div>${ro?'':`<button class="btn small" data-act="rcmake" data-arg="${pid}" ${ok?'':'disabled'}>${rcT('Forge','ตีเหล็ก')}</button>`}</div>`;}
  return h;}
{const _pc=PANELS.craft;PANELS.craft=()=>{
  if(CRAFT.tab!=='region'){let h=_pc();return h.replace(/(data-act="crafttab" data-arg="forge">[^<]*<\/button>)/,`$1<button class="btn small" role="tab" aria-selected="false" data-act="crafttab" data-arg="region">${rcT('Map Sets','ชุดประจำแผนที่')}</button>`);}
  let h=`<h2>${rcT('Map Sets','ชุดประจำแผนที่')}</h2><div class="sub">${rcT('Gear from each map, made from that map\'s material. Find the recipe scrolls on its elites and bosses; wear the whole set for its special power.','อุปกรณ์จากแต่ละแผนที่ ทำจากวัตถุดิบของแผนที่นั้น หาม้วนสูตรได้จากอีลีทและบอส สวมครบชุดเพื่อรับพลังพิเศษ')} ${rcT('You have','คุณมี')} ${fmt(P.gold)} gold.</div>`;
  h+=`<div class="tabs" role="tablist">`+[['brew',rcT('Brewing','ปรุงยา')],['forge',rcT('Forge','ตีเหล็ก')],['region',rcT('Map Sets','ชุดประจำแผนที่')]].map(([k,l])=>`<button class="btn small ${CRAFT.tab===k?'on':''}" role="tab" aria-selected="${CRAFT.tab===k}" data-act="crafttab" data-arg="${k}">${l}</button>`).join('')+`</div>`;
  if(!rcAtSmith())h+=`<div class="arbox">${rcT('You can look here, but forging needs Brannoc\'s anvil at the Smithy in Hearthvale.','ดูได้จากตรงนี้ แต่การตีเหล็กต้องทำที่ทั่งของบรานน็อคในโรงตีเหล็ก Hearthvale')}</div>`;
  return h+RC_SETS.map(rcSetHtml).join('');};}
{const _ct=PANEL_ACTS.crafttab;PANEL_ACTS.crafttab=k=>{if(k==='region'){CRAFT.tab='region';sfx('click');refreshPanel();return;}return _ct(k);};}
PANEL_ACTS.rcmake=pid=>rcMake(pid);

/* ---- the set on the item's card ---- */
{const _idRC=itemDesc;itemDesc=function(e){const d=_idRC.apply(this,arguments),it=e&&ITEMS[e.id],s=it&&it.rcSet&&RC_SETS.find(x=>x.id===it.rcSet);
  return s?`${d} · ${rcT('Set','ชุด')} (${rcWorn(s.id)}/3): 2 → ${rcTwoTxt(s)}; 3 → ★ ${rcT(s.pow[0],s.pow[1])}: ${rcT(s.pow[2],s.pow[3])}`:d;};}

/* ---- set bonuses ---- */
const rcHas=(id,n)=>rcWorn(id)>=n;
{const _pbRC=passiveB;passiveB=function(){const b=_pbRC.apply(this,arguments);try{for(const s of RC_SETS)if(rcHas(s.id,2))for(const k in s.two)b[k]=(b[k]||0)+s.two[k];}catch(e){}return b;};}
const RCS={stride:0,snare:0,casts:0,shield:0,shieldT:0,shieldCd:0};
{const _csRC=computeStats;computeStats=function(){const s=_csRC.apply(this,arguments);try{if(s&&RCS.stride>now&&rcHas('meadow',3))s.speed=Math.round(s.speed*1.25);}catch(e){}return s;};}
// Windrunner
{const _kmW=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp;const r=_kmW.apply(this,arguments);
  if(mine&&P&&!P.dead&&rcHas('meadow',3))try{RCS.stride=now+3;S=computeStats();healP(S.maxhp*.03);}catch(e){}return r;};}
// Whispering Snare
{const _hmW=hurtMob;hurtMob=function(m,dmg){const r=_hmW.apply(this,arguments);
  try{if(P&&!m.pvp&&!m.dead&&dmg>0&&rcHas('woods',3)&&now>=RCS.snare){RCS.snare=now+6;if(typeof ailMob==='function')ailMob(m,'stun',1.5);floatT(m.x,m.y-40,rcT('Snared!','ติดบ่วง!'),'#a8e070',13);}}catch(e){}return r;};}
// Crystal Echo
{const _cnRC=castNow;castNow=function(id,l,cost,fn){if(P&&SKILLS[id]&&rcHas('caverns',3)&&cost>0){RCS.casts++;if(RCS.casts>=5){RCS.casts=0;floatT(P.x,P.y-50,rcT('Echo!','สะท้อน!'),'#9fe8ff',13);return _cnRC.call(this,id,l,0,fn);}}return _cnRC.apply(this,arguments);};}
// Mirage Step and Rime Shield
{const _hpRC=hurtPlayer;hurtPlayer=function(dmg,src){if(!P||P.dead)return _hpRC.apply(this,arguments);const m=typeof SFX_ATK!=='undefined'?SFX_ATK:null;
  if(rcHas('dunes',3)&&Math.random()<.12){floatT(P.x,P.y-44,rcT('Mirage!','ภาพลวง!'),'#ffd88a',14);if(m&&!m.dead&&typeof ailMob==='function')ailMob(m,'stun',1);return;}
  if(RCS.shield>0&&now<RCS.shieldT){const k=typeof HP_K!=='undefined'?HP_K:1,soak=Math.min(RCS.shield,dmg*k);RCS.shield-=soak;dmg=Math.round((dmg*k-soak)/k);
    if(dmg<=0){floatT(P.x,P.y-44,rcT('Shield','โล่'),'#cfeeff',12);return;}}
  const r=_hpRC.call(this,dmg,src);
  try{if(!P.dead&&rcHas('frost',3)&&P.hp<S.maxhp*.5&&now>=RCS.shieldCd){RCS.shieldCd=now+20;RCS.shield=S.maxhp*.15;RCS.shieldT=now+8;
    fx.push({k:'ring',x:P.x,y:P.y,r:30,col:'#cfeeff',t0:now,dur:.6});floatT(P.x,P.y-50,rcT('Rime Shield!','โล่น้ำแข็ง!'),'#cfeeff',14);}}catch(e){}
  return r;};}

{const st=document.createElement('style');st.textContent='.rcbonus{font-size:13px;margin:2px 0 6px;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.05)}.rclock .nm{opacity:.75}.rclock .ico{filter:grayscale(1) brightness(.7)}';document.head.appendChild(st);}

/* (v2.3.95) boss cards (v2.3.86) rewrote their sigils' text after the Thai pass ran: put those back in Thai too */
if(RCT()&&typeof thItemDesc==='function')for(const id in ITEMS){const it=ITEMS[id];if(typeof it.desc==='string'&&it.desc&&!/[\u0E00-\u0E7F]/.test(it.desc)){it.descEn=it.desc;it.desc=thItemDesc(id,it.desc);}}

/* ---- (v2.3.96, user request) easier to find ---- */
PANEL_ACTS.rcopen=()=>{CRAFT.tab='region';openPanel('craft');};
// 1) a Map Sets button in Brannoc's window, next to "Forge gear"
{const _rpRC=refreshPanel;refreshPanel=function(){const r=_rpRC.apply(this,arguments);
  try{const f=panel.querySelector('[data-act="openforge"]');if(f&&!panel.querySelector('[data-act="rcopen"]')){const b=document.createElement('button');b.className='btn small';b.dataset.act='rcopen';
    b.textContent=rcT('📜 Map Sets: gear from each map','📜 ชุดประจำแผนที่: อุปกรณ์จากแต่ละแผนที่');f.insertAdjacentElement('afterend',b);}}catch(e){}return r;};}
// 2) a one-time tip the first time you pick up a map material or a recipe scroll
if(typeof SAVE_EXTRA!=='undefined')SAVE_EXTRA.push('rcTip');
{const _giRC=giveItem;giveItem=function(id){const r=_giRC.apply(this,arguments);
  try{if(P&&!P.rcTip&&/^rc(mat|p)_/.test(id)){P.rcTip=1;const s=RC_SETS.find(x=>id==='rcmat_'+x.id||id.startsWith('rcp_rc_'+x.id+'_'));
    addLog(rcT(`★ New: ${ITEMS[id].name} is for a Map Set! Take it to Brannoc at the Smithy → "📜 Map Sets" (or type /craft to look). The Library has the full list too.`,
      `★ ใหม่: ${ITEMS[id].name} ใช้ทำชุดประจำแผนที่! นำไปให้บรานน็อคที่โรงตีเหล็ก → "📜 ชุดประจำแผนที่" (หรือพิมพ์ /craft เพื่อดู) ห้องสมุดก็มีรายการทั้งหมด`),'l-rare');
    floatT(P.x,P.y-60,rcT('Map Set material!','วัตถุดิบชุดประจำแผนที่!'),s?s.mat[2]:'#ffe27a',15);
    if(typeof save==='function')save();}}catch(e){}return r;};}
// 3) a Map Sets page in the Library, next to the Sigil Codex and Equipment
{const _lib=PANELS.library;PANELS.library=()=>{
  const say=`<div class="say">${rcT('"Each land hides its own craft: a dew, a bark, a crystal. Hunt there, find the recipe scrolls, and Brannoc can forge you a whole set." — Oren','"แต่ละดินแดนซ่อนงานฝีมือของตัวเอง: น้ำค้าง เปลือกไม้ ผลึก ล่าที่นั่น หาม้วนสูตร แล้วบรานน็อคจะตีให้ได้ทั้งชุด" — โอเรน')}</div>`;
  const tab=`<button class="btn small ${CODEX.tab==='rcsets'?'on':''}" role="tab" aria-selected="${CODEX.tab==='rcsets'}" data-act="cxtab" data-arg="rcsets">${rcT('Map Sets','ชุดประจำแผนที่')}</button>`;
  if(CODEX.tab!=='rcsets')return _lib().replace(/(data-act="cxtab" data-arg="gear">[^<]*<\/button>)/,'$1'+tab);
  CODEX.tab='beast';let h=_lib();CODEX.tab='rcsets';
  h=h.replace(/<div class="say">[\s\S]*?<\/div>/,say).replace(/(<div class="tabs cxtabs"[\s\S]*?data-arg="gear">[^<]*<\/button>)[\s\S]*$/,'$1'+tab+'</div>').replace(/aria-selected="true"([^>]*data-arg="beast")/,'aria-selected="false"$1').replace(/class="btn small on"([^>]*data-arg="beast")/,'class="btn small"$1');
  return h+`<div class="sub">${rcT('Every map set: where its material and recipe scrolls drop, what each piece needs, and the set powers. Brannoc forges them at the Smithy.','ชุดประจำแผนที่ทั้งหมด: วัตถุดิบและม้วนสูตรดรอปที่ไหน แต่ละชิ้นใช้อะไร และพลังของชุด บรานน็อคตีให้ที่โรงตีเหล็ก')}</div>`+
    RC_SETS.map(s=>rcSetHtml(s,true)).join('')+`<div class="tbtns" style="margin:8px 0"><button class="btn small" data-act="rcopen">${rcT('Open Forge → Map Sets','เปิด ตีเหล็ก → ชุดประจำแผนที่')}</button></div>`;};}
{const _cxt=PANEL_ACTS.cxtab;PANEL_ACTS.cxtab=v=>{if(v==='rcsets'){CODEX.tab='rcsets';saveCodex();sfx('click');refreshPanel();panel.scrollTop=0;return;}return _cxt(v);};}
