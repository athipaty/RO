"use strict";
/* ================= #32 the capital: Aurelmark =================
   A safe city west of Hearthvale (through the new west gate) with four districts, each announced as you walk in:
     Market Row        Merchant Tavi (the general store) and the Dye & Wardrobe (Dyer Celestine, js/wardrobe.js; it was Gemcutter Sela's until v1.76.0)
     Scholars' Quarter Librarian Oren's bestiary of every monster you have defeated, and Seer Valen (rebirth)
     Noble Gardens     a royal garden: flower beds and a pond
     Grand Gate        Smith Garrow (refining past +7), the road home
   v1.35.1: the bank, chapel, guild hall and waystation that only copied Hearthvale's were taken out.
   Layout lives in world.js (theme 'town', id 'capital'); no monsters, so the server needs nothing new. */
ZONES.capital={name:'Aurelmark',w:56,h:42,theme:'town',safe:true,lvl:'Capital city',links:typeof worldLinks==='function'?worldLinks('capital'):{east:'town'}}; // v1.47.0 also a west gate to Goldleaf Downs
if(!ZONE_ORDER.includes('capital'))ZONE_ORDER.push('capital');
if(typeof WORLD_ROAD!=='undefined'&&!WORLD_ROAD.includes('capital'))WORLD_ROAD.unshift('capital');
const DISTRICTS=[{name:'Market Row',sub:'Shops and the Dye & Wardrobe',x0:3,y0:3,x1:26,y1:19},
  {name:"Scholars' Quarter",sub:'The Grand Library',x0:29,y0:3,x1:53,y1:19},
  {name:'Noble Gardens',sub:'The Hall of Awakening and the Sigil Forge',x0:3,y0:22,x1:26,y1:39},
  {name:'Grand Gate',sub:'The Forge Royal and the road east to Hearthvale',x0:29,y0:22,x1:53,y1:39}];
let districtNow=null;
function districtAt(x,y){const tx=x/TILE,ty=y/TILE;return DISTRICTS.find(d=>tx>=d.x0&&tx<=d.x1&&ty>=d.y0&&ty<=d.y1)||null;}
setInterval(()=>{try{if(!running||!P||zoneId!=='capital'){districtNow=null;return;}const d=districtAt(P.x,P.y);
  // (v2.3.74) a small tag under the region name instead of a big title over the middle (it covered names; js/citylife.js)
  if(d&&d!==districtNow){districtNow=d;if(typeof distTag==='function')distTag(d);else showBanner(d.name,d.sub);}else if(!d){districtNow=null;if(typeof distTag==='function')distTag(null);}}catch(e){}},400);

/* ---- Gemcutter Sela (v1.76.0: she no longer cuts sigil slots) ----
   She used to cut a new slot into any gear, up to 4. Anyone could then fill every piece with four sigils (32 in all),
   which made lucky extra-slot drops (js/slotvar.js) meaningless and late heroes very strong. Extra slots now come only
   from monster drops; gear she cut before keeps its slots. Her window points to the Hall of Awakening and the Sigil Forge. */
// gear you carry or wear (the Hall of Awakening lists from it, js/awaken.js)
function gemList(){const out=[];for(const s of [...GEAR,'acc2'])if(P.eq[s]&&Array.isArray(P.eq[s].s))out.push({e:P.eq[s],where:'equipped'});
  for(const e of P.inv)if(e.uid&&Array.isArray(e.s)&&GEAR.includes(ITEMS[e.id].type))out.push({e,where:'in bag'});return out;}
PANELS.gemcut=()=>{const th=typeof LANG!=='undefined'&&LANG==='th';
  let h=`<h2>Gemcutter Sela</h2><div class="say">${th?'"ข้าเลิกเจาะช่องเพิ่มแล้ว อัญมณีที่ดีที่สุดต้องได้มาจากการผจญภัย อุปกรณ์ที่ดรอปจากมอนสเตอร์บางชิ้นมีช่องมากกว่าปกติ ลองตามล่าดูสิ"':'"I have put my cutting tools away. The best stones are won, not cut: gear dropped by monsters sometimes comes with more slots than usual. Go and find one."'}</div>`;
  h+=`<div class="sub">${th?'ช่องที่เคยเจาะไว้แล้วยังอยู่ครบ':'Slots she cut before stay on your gear.'}</div>`;
  h+=`<h3>${th?'ทำอะไรต่อได้บ้าง':'Where to go instead'}</h3>`;
  h+=`<div class="row"><div class="grow"><div class="nm">${th?'หอแห่งการปลุกพลัง (ลิโอร่า)':'Hall of Awakening (Awakener Liora)'}</div><div class="ds">${th?'ปลุกพลังอุปกรณ์ให้ได้บัฟพิเศษ':'Awaken gear for a bonus line of its own'}</div></div><button class="btn small" data-act="selaway" data-arg="Awakener Liora">${th?'นำทาง':'Show the way'}</button></div>`;
  h+=`<div class="row"><div class="grow"><div class="nm">${th?'โรงหลอมซิกิล (ดอร์น)':'Sigil Forge (Sigilwright Dorn)'}</div><div class="ds">${th?'หลอมซิกิล 3 อันเป็นอันใหม่ และถอดซิกิลออกจากอุปกรณ์':'Fuse three spare sigils into a new one, or take sigils out of gear'}</div></div><button class="btn small" data-act="selaway" data-arg="Sigilwright Dorn">${th?'นำทาง':'Show the way'}</button></div>`;
  return h;};
PANEL_ACTS.gemcut=()=>{};
PANEL_ACTS.selaway=name=>{if(typeof tdShowWay==='function')tdShowWay({zone:'capital',npc:name,text:(typeof LANG!=='undefined'&&LANG==='th'?'ไปหา ':'Talk to ')+name});else closePanel();};

/* ---- Librarian Oren: the bestiary of monsters you have defeated ---- */
// v1.36.7: every monster has its picture (a dark silhouette until you have defeated one), and the list can be narrowed by
// type, size, element and recorded or not, and sorted by level, name or how many you have defeated. Choices are remembered.
const BX_DEF={br:'all',bz:'all',be:'all',bs:'all',bsort:'lv'};
const bxState=()=>typeof CODEX!=='undefined'?Object.assign(CODEX,Object.fromEntries(Object.entries(BX_DEF).filter(([k])=>CODEX[k]===undefined))):Object.assign(BX_DEF);
PANELS.library=()=>{const kk=(typeof achData==='function'?achData().kk:(P.ach&&P.ach.kk))||{};const st=bxState();
  const all=Object.values(MOBS).filter(d=>!d.world||kk[d.id]);const seen=all.filter(d=>kk[d.id]);
  const race=d=>typeof mobRace==='function'?mobRace(d):'beast',size=d=>typeof mobSize==='function'?mobSize(d):'m',el=d=>d.el||'neutral';
  let h=`<h2>The Grand Library</h2><div class="say">"Every creature you defeat, I write down. Defeat ten of a kind and I'll share all I know: drops, weaknesses, the lot." — Oren</div>`;
  h+=`<div class="sub">Bestiary: ${seen.length} of ${all.length} monsters recorded.</div>`;
  const chip=(key,val,label,n)=>{const on=st[key]===val;return `<button type="button" class="cxchip${on?' on':''}" aria-pressed="${on}" data-act="bxf" data-arg="${key}|${val}">${label}${n!==undefined?` <span>${n}</span>`:''}</button>`;};
  const row=(lbl,key,opts,get)=>`<div class="cxrow"><span class="cxlbl">${lbl}</span><div class="cxchips">`+chip(key,'all','All',all.length)+opts.filter(([k])=>all.some(d=>get(d)===k)).map(([k,l])=>chip(key,k,l,all.filter(d=>get(d)===k).length)).join('')+`</div></div>`;
  if(typeof RACES!=='undefined')h+=row('Type','br',Object.entries(RACES).map(([k,v])=>[k,v.name]),race);
  if(typeof SIZES!=='undefined')h+=row('Size','bz',Object.entries(SIZES).map(([k,v])=>[k,v.name]),size);
  if(typeof ELEM!=='undefined')h+=row('Element','be',Object.entries(ELEM).map(([k,v])=>[k,v.name]),el);
  h+=`<div class="cxrow"><span class="cxlbl">Show</span><div class="cxchips">`+chip('bs','all','All',all.length)+chip('bs','seen','Recorded',seen.length)+chip('bs','unseen','Not yet',all.length-seen.length)+`</div></div>`;
  h+=`<div class="cxrow"><span class="cxlbl">Sort</span><div class="cxchips">`+[['lv','Level ↑'],['lvd','Level ↓'],['name','Name'],['most','Most defeated']].map(([k,l])=>{const on=st.bsort===k;return `<button type="button" class="cxchip${on?' on':''}" aria-pressed="${on}" data-act="bxsort" data-arg="${k}">${l}</button>`;}).join('')+`</div></div>`;
  const sorters={lv:(a,b)=>a.lv-b.lv,lvd:(a,b)=>b.lv-a.lv,name:(a,b)=>PF_COLL.compare(a.name,b.name),most:(a,b)=>(kk[b.id]||0)-(kk[a.id]||0)||a.lv-b.lv};
  const list=all.filter(d=>(st.br==='all'||race(d)===st.br)&&(st.bz==='all'||size(d)===st.bz)&&(st.be==='all'||el(d)===st.be)&&(st.bs==='all'||(st.bs==='seen')===!!kk[d.id])).sort(sorters[st.bsort]||sorters.lv);
  if(!list.length)return h+`<p class="muted">No monsters match. Try another type, size or element.</p>`;
  h+=`<div class="bxlist">`;
  for(const d of list){const n=kk[d.id]||0,full=n>=10,pic=typeof mobPicURL==='function'?mobPicURL(d.id):'';
    const tags=n?[typeof RACES!=='undefined'?RACES[race(d)].name:'',typeof SIZES!=='undefined'?SIZES[size(d)].name:'',ELEM[el(d)]?`<span style="color:${ELEM[el(d)].col}">${ELEM[el(d)].name}</span>`:''].filter(Boolean).join(' · '):'';
    h+=`<div class="bxcard${n?'':' unseen'}${d.boss?' boss':''}" data-lv="${d.lv}">${pic?`<img class="bxpic" src="${pic}" alt="${n?esc(d.name):''}" loading="lazy">`:''}<div class="grow">`+
      `<div class="nm">${n?esc(d.name):'???'} <span class="muted">Lv ${d.lv}</span>${d.boss?' <span class="bxboss">boss</span>':''}</div>`+
      (n?`<div class="ds">${tags}</div><div class="ds">${fmt(n)} defeated${full?' · drops: '+d.drops.map(([id])=>ITEMS[id].name).join(', '):` · ${10-n} more for full notes`}</div>`:`<div class="ds">Not yet recorded</div>`)+
      `</div>${full?`<button class="btn small" data-act="libinfo" data-arg="${d.id}">Notes</button>`:''}</div>`;}
  return h+`</div>`;};
PANEL_ACTS.bxf=arg=>{const [k,v]=String(arg).split('|');if(!(k in BX_DEF))return;const st=bxState();st[k]=v;if(typeof saveCodex==='function')saveCodex();sfx('click');refreshPanel();};
PANEL_ACTS.bxsort=v=>{const st=bxState();st.bsort=v;if(typeof saveCodex==='function')saveCodex();sfx('click');refreshPanel();};
if(typeof TH!=='undefined')for(const [k,v] of [['Type','ประเภท'],['Size','ขนาด'],['Element','ธาตุ'],['Show','แสดง'],['Recorded','บันทึกแล้ว'],['Not yet','ยังไม่บันทึก'],['Most defeated','ล้มมากสุด'],
  ['No monsters match. Try another type, size or element.','ไม่มีมอนสเตอร์ที่ตรงกัน ลองเลือกประเภท ขนาด หรือธาตุอื่น']])if(!TH[k])TH[k]=v;
PANEL_ACTS.libinfo=id=>{if(MOBS[id])openPanel('mob',id);};
// Thai for the Bestiary's type, size and element names
if(typeof TH!=='undefined')for(const [k,v] of [['Beast','สัตว์'],['Insect','แมลง'],['Plant','พืช'],['Spirit','วิญญาณ'],['Undead','อันเดด'],['Fiend','ปีศาจ'],['Construct','หุ่นศิลา'],['Dragon','มังกร'],['Human','มนุษย์'],
  ['Small','เล็ก'],['Medium','กลาง'],['Large','ใหญ่'],['Neutral','ไร้ธาตุ'],['Fire','ไฟ'],['Water','น้ำ'],['Wind','ลม'],['Earth','ดิน'],['Shadow','มืด'],['Holy','ศักดิ์สิทธิ์'],['Ghost','ผี'],['Poison','พิษ']])if(!TH[k])TH[k]=v;
