"use strict";
/* ================= the Waystation's world map (v1.54.0) =================
   Tobin's Travel list is now one map: every region a little picture square on the grid around the city
   (WORLD_GRID, js/regions4.js), joined by its roads. A tap picks a square and its details show under the map on a
   phone held upright, or beside it on a phone held sideways: the monsters, whether it suits your level, why you
   might go (quest, bounty, world boss, gathering), the roads out of it (tap to hop along) and one Travel button.
   A place you have not walked to says which gate to walk through. Squares mark the best place for your level (⭐),
   where you are (📍), a world boss (👑), a quest (📜) and places still locked (🔒). Loaded after js/travelcards.js. */
const WSMAP={sel:null};
const WSM_DIRS=[['north','↗','north'],['east','↘','east'],['south','↙','south'],['west','↖','west']]; // arrows as on the angled map
function wsmRoad(id){const p=WORLD_GRID[id];if(!p||id==='town'||id==='capital')return '';
  const r=typeof worldRoadOf==='function'?worldRoadOf(id):'';return {north:'North road',east:'East road',south:'South road',west:'West road',mid:'Between the roads'}[r]||'';} // (v1.62.0) from the road lists
// the gate to walk through to unlock a place: the visited neighbour nearest the city
function wsmGate(id){const L=ZONES[id].links||{};let best=null;
  for(const [d] of WSM_DIRS){const n=L[d];if(!n||!ZONES[n]||!(P.visited.includes(n)||zoneId===n))continue;
    if(!best||worldRing(n)<worldRing(best.n))best={n,d:{north:'south',south:'north',east:'west',west:'east'}[d]};}
  return best;}
// (v1.54.1) drawn the way the game and the minimap draw the world: at an angle, so east runs down-right, north up-right,
// south down-left and west up-left; each region a diamond like a floor tile, the roads as lines between them
function wsmIso(id){const [x,y]=WORLD_GRID[id];return [x-y,x+y];}
// (v2.0.18) the region the pinned quest wants you in gets a 📌 and a glow, so the map shows where to travel
function wsmPinZone(){if(!P||!P.track||typeof goalWhat!=='function')return null;try{const w=goalWhat();return w&&w.zone||null;}catch(e){return null;}}
/* (v2.3.705, user request) The map drawn from the real regions: each place is its own land laid flat, with its landmark
   standing on it, its name and level under it, and roads that leave through its real gates and arrive at the next
   region's. The pictures come ready-made in one sheet (img/world.webp) and the gates in js/worldart-data.js, both made
   by tools/export-worldart.js, so opening the map draws nothing. Three layers: land, roads, landmarks. */
const WAM={DX:78,DY:53,HW:50,HH:25,PAD:[64,92,64,62]}; // one step on the map in px; half a tile; room round the edges (left, top, right, bottom)
if(typeof TH!=='undefined')Object.assign(TH,{'☁ not visited yet':'☁ ยังไม่เคยไป'});
const WA_SHORT={heights:'Windwhistle',ridge:'Pinewatch',frost:'Frostpeak',glacier:'Skyreach',peaks:'Stormcrown',meadow:'Greenmoss',woods:'Whispering',jungle:'Thornveil',fen:'Mirelight',farms:'Willowmere',dunes:'Ashen',
  crypt:'Cinder Crypt',coast:'Saltspray',caldera:'Cinderpeak',downs:'Goldleaf',ruins:'Aurel Ruins',steppe:'Crystal',dusk:'Duskwood',bramble:'Bramblewind',amber:'Amberfield',mist:'Mistfall',thornmere:'Thornmere',
  crags:'Eaglecrest',glen:'Hollowbrook',marsh:'Reedwater',orchard:'Old Orchard',canyon:'Redrock',barrens:'Ashfall',quarry:'Rustvein',moor:'Hollowmoor',starfall:'Starfall'};
/* the places not on the grid: dungeon floors, the island, the Keep and the arena (the floors map, js/waymap2.js); the small
   ones stand for what is really in that dungeon */
const WA_FLOORS=['deep1','deep2','deep3','molten1','molten2','molten3','isles','grotto1','grotto2','grotto3','barrow1','barrow2','keep1','keep2','keep3','keep','arena'].filter(id=>ZONES[id]);
const WA_PROP={deep1:['glowshrooms',2],deep2:['cavecrystal',1.35],molten1:['slagcart',1.4],molten2:['firecrystal',1.3],grotto1:['giantclam',1.6],grotto2:['grottocoral',1.9],barrow1:['tombstone',1.15]};
Object.assign(WA_SHORT,{isles:'Tidewater', // (v2.3.729, user request) the dungeon floors carry their whole name, as bounties and quests write it
  ...Object.fromEntries(['deep1','deep2','deep3','molten1','molten2','molten3','grotto1','grotto2','grotto3','barrow1','barrow2'].filter(id=>ZONES[id]).map(id=>[id,ZONES[id].name])),keep1:'Keep 1F',keep2:'Keep 2F',keep3:'Keep 3F',keep:'Emberkeep',arena:'Arena'});
const waIds=()=>Object.keys(WORLD_GRID).filter(id=>ZONES[id]);
let WA_BOX=null;function waBox(){if(WA_BOX)return WA_BOX;const iso=waIds().map(wsmIso),u=iso.map(p=>p[0]),v=iso.map(p=>p[1]),u0=Math.min(...u),v0=Math.min(...v);
  return WA_BOX={u0,v0,w:(Math.max(...u)-u0)*WAM.DX+WAM.PAD[0]+WAM.PAD[2],h:(Math.max(...v)-v0)*WAM.DY+WAM.PAD[1]+WAM.PAD[3]};}
function waPos(id){const b=waBox(),[u,v]=wsmIso(id);return [(u-b.u0)*WAM.DX+WAM.PAD[0],(v-b.v0)*WAM.DY+WAM.PAD[1]];}
// a spot inside a region (0 to 1 across, 0 to 1 down) on its tile
function waAt(id,fx,fy){const [x,y]=waPos(id);return [x+(fx-fy)*WAM.HW,y+(fx+fy-1)*WAM.HH];}
const WA_OUT={east:[2,1],west:[-2,-1],south:[-2,1],north:[2,-1]},waN=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
// the road across the gap, from a's gate to b's: straight out of each gate, with one easy bend between
function waRoad(a,b){const A=(WA_LAND[a]||{gates:{}}).gates[b],B=(WA_LAND[b]||{gates:{}}).gates[a];
  const p=A?waAt(a,A[1],A[2]):waPos(a),q=B?waAt(b,B[1],B[2]):waPos(b),k=Math.max(3,Math.hypot(q[0]-p[0],q[1]-p[1])*.18),u=A?WA_OUT[A[0]]:[0,0],w=B?WA_OUT[B[0]]:[0,0];
  return {p,q,c:`C${waN([p[0]+u[0]*k,p[1]+u[1]*k])} ${waN([q[0]+w[0]*k,q[1]+w[1]*k])} ${waN(q)}`};}
// the way across a region, along its own road
function waInside(id,from,to){const R=(WA_LAND[id]||{roads:{}}).roads;let l=R[from+'>'+to];if(!l){l=R[to+'>'+from];if(l)l=[...l].reverse();}return (l||[]).map(q=>'L'+waN(waAt(id,q[0],q[1]))).join('');}
function waHere(){if(!Z||!P||!WORLD_GRID[zoneId])return null;const T=TILE;return [clamp(P.x/(Z.w*T),.06,.94),clamp(P.y/(Z.h*T),.06,.94)];}
function waRoute(to){if(!to||to===zoneId||typeof wm3Path!=='function')return '';const l=(wm3Path(zoneId,to)||[]).filter(id=>WORLD_GRID[id]);if(l.length<2)return '';
  const h=waHere();let d='M'+waN(h&&l[0]===zoneId?waAt(zoneId,h[0],h[1]):waPos(l[0]));
  for(let i=1;i<l.length;i++){const r=waRoad(l[i-1],l[i]);d+='L'+waN(r.p)+r.c;if(i+1<l.length)d+=waInside(l[i],l[i-1],l[i+1]);}
  return `<path d="${d}" class="wm3rb"/><path d="${d}" class="wm3route"/>`;}
function waCell(i,land){const [w,h,sr]=WA_SHEET;return land?`background-position:${-(i%8)*104}px ${-Math.floor(i/8)*62}px`:`background-position:${-(i%7)*112}px ${-(sr*62+Math.floor(i/7)*100)}px`;}
function wsmTile(id,best){const D=ZONES[id],here=zoneId===id,seen=P.visited.includes(id)||here,city=!!D.safe,sel=WSMAP.sel===id;
  const lv=typeof worldLowLv==='function'?worldLowLv(id):null,mk=seen&&typeof tcMarks==='function'?tcMarks(id):[];
  const boss=mk.some(m=>m[2]==='w'),quest=mk.some(m=>m[2]==='q'),pinq=WSMAP.pinz===id,fit=!city&&typeof tcBadge==='function'?(tcBadge(id)||{}).k||'':'';
  const cls=['wsmt',here?'here':'',pinq?'pinq':'',seen?'':'locked',city?'city':'',id===best?'best':'',sel?'sel':'',fit?'fit-'+fit:''].filter(Boolean).join(' '),[X,Y]=waPos(id);
  return `<button type="button" class="${cls}" data-act="wsmsel" data-arg="${id}" style="left:${X}px;top:${Y}px" aria-pressed="${sel}" aria-label="${esc(D.name)}${lv?`, level ${lv} and up`:''}${seen?'':', locked'}">`+
    `<span class="waart" aria-hidden="true" style="${waCell(WA_IDS.indexOf(id))}"></span>`+(seen?'':`<span class="waart wacloud" aria-hidden="true" style="${waCell(WA_IDS.length)}"></span>`)+
    `<b>${city?(id==='capital'?'♛':'⌂'):(lv||'')}</b><span class="waname" translate="no">${esc(WA_SHORT[id]||D.name)}</span>`+
    (id===best?'<i class="wsmbest">⭐</i>':'')+(boss?'<i class="wsmwb">👑</i>':quest?'<i class="wsmq">📜</i>':'')+(pinq?'<i class="wsmpq">📌</i>':'')+
    (sel?`<span class="wsmtag">${esc(D.name)}</span>`:'')+`</button>`;}
function wsmMapHtml(best){WSMAP.pinz=wsmPinZone();const ids=waIds(),b=waBox(),known=id=>P.visited.includes(id)||zoneId===id;let roads='',land='';
  for(const id of ids){const [x,y]=waPos(id);land+=`<span class="waland${known(id)?'':' dim'}${WSMAP.sel===id?' sel':''}" style="left:${x}px;top:${y}px;${waCell(WA_IDS.indexOf(id),1)}"></span>`;}
  for(const a of ids)for(const d of ['east','south']){const n=(ZONES[a].links||{})[d];if(!n||!WORLD_GRID[n]||!ZONES[n])continue;const r=waRoad(a,n),k=known(a)&&known(n)?'ok':'dim',dd=`d="M${waN(r.p)}${r.c}"`;
    roads+=`<path ${dd} class="war rb ${k}"/><path ${dd} class="war ${k}"/>`;}
  const h=waHere(),me=h?waAt(zoneId,h[0],h[1]):null;
  return `<div class="wsm" style="width:${b.w}px;height:${b.h}px" role="group" aria-label="World map"><div aria-hidden="true">${land}</div>`+
    `<svg class="wsmr" viewBox="0 0 ${b.w} ${b.h}" aria-hidden="true">${roads}${waRoute(WSMAP.sel)}</svg>`+ids.map(id=>wsmTile(id,best)).join('')+
    (me?`<i class="wapin" style="left:${me[0].toFixed(1)}px;top:${me[1].toFixed(1)}px" aria-hidden="true"></i>`:'')+
    `</div><div class="wsmkey"><span class="kf kf-easy">Easy</span><span class="kf kf-right">Right for you</span><span class="kf kf-danger">Dangerous</span><span>☁ not visited yet</span></div>`;}
function wsmDetailHtml(id,ids,best,shard){const D=ZONES[id],here=zoneId===id,seen=P.visited.includes(id)||here,L=D.links||{};
  let x=`${(w=>w?`<div class="wsmwhere">${w}</div>`:'')(id==='capital'?'The capital, west of Hearthvale':id==='town'?'Home: the middle of the world':'')}`;
  // (v1.64.2) the "Roads to" buttons are gone: the map itself shows the roads
  if(typeof WORLD_BRANCH!=='undefined'&&WORLD_BRANCH[id]){const fl=WORLD_BRANCH[id].filter(z=>ZONES[z]);if(fl.length)x+=`<div class="wsmdown">▼ Stairs down inside: ${fl.map(z=>esc(ZONES[z].name)).join(' → ')}</div>`;}
  if(!seen){const g=wsmGate(id);x+=`<div class="wsmgate">🚶 ${g?`Walk out of the ${g.d} gate of <b>${esc(ZONES[g.n].name)}</b> to get here.`:'Walk there along the roads from a place you know.'}</div>`;}
  // (v1.55.0) the Waystone Shard: the same card, with one Go button (no fare: the shard is the fare)
  if(shard){const th=typeof tcBanner==='function'?tcBanner(id):'',known=P.visited.includes(id);
    const btn=here?'<div class="tclock">📍 You are here</div>':known?`<button class="btn tctravel primary" data-act="waygo" data-arg="${id}">✦ Go · the shard crumbles</button>`:'<div class="tclock">🔒 Walk there once first</div>';
    if(id==='town'||!ids.includes(id))return `<div class="tccard wsmcard"><div class="tcban" style="background-image:url(${th})"><b>${esc(D.name)}</b></div><div class="tcbody">${x}${btn}</div></div>`;
    return tcCardHtml(id,ids,best,x).replace('class="tccard','class="tccard wsmcard').replace(/<button class="btn tctravel[^>]*>[^<]*<\/button>|<div class="tclock">[^<]*<\/div>/,btn);}
  if(id==='town'||!ids.includes(id)){ // Hearthvale: no fare, Tobin lives here
    const th=typeof tcBanner==='function'?tcBanner(id):'';
    return `<div class="tccard wsmcard"><div class="tcban" style="background-image:url(${th})"><b>${esc(D.name)}</b></div><div class="tcbody">${x}<div class="tclock">${here?'📍 You are here':'Walk home through the city gates'}</div></div></div>`;}
  let h=tcCardHtml(id,ids,best,x).replace('class="tccard','class="tccard wsmcard');
  if(here)h=h.replace(/<button class="btn tctravel[^>]*>[^<]*<\/button>/,'<div class="tclock">📍 You are here</div>');
  return h;}
// the Travel part of the Waystation: map + details (replaces the list of cards)
{const _wch=warpCardsHtml;warpCardsHtml=function(){if(typeof WORLD_GRID==='undefined'||typeof tcCardHtml!=='function')return _wch.apply(this,arguments);
  const ids=ZONE_ORDER.slice(1),best=tcBest(ids.filter(id=>P.visited.includes(id))),nOk=ids.filter(id=>P.visited.includes(id)).length;
  if(!WSMAP.sel||!ZONES[WSMAP.sel]||!WORLD_GRID[WSMAP.sel])WSMAP.sel=best||(WORLD_GRID[zoneId]?zoneId:'meadow');
  const th=typeof LANG!=='undefined'&&LANG==='th';
  const jump=`<div class="wsjump"><button class="btn small on" data-act="wsjump" data-arg="travel">🧭 Travel</button><button class="btn small" data-act="wsjump" data-arg="rest">🛏 Rest</button><button class="btn small" data-act="wsjump" data-arg="stable">🐎 Stable</button></div>`;
  return jump+`<div class="wsmw"><div class="wsmcol">`+
    `<h3 id="wsTravel">Travel <span class="wsn">${nOk} of ${ids.length} places</span></h3>`+wsmMapHtml(best)+`</div>`+
    `<div class="wsdcol"><div class="wshint">${th?'แตะช่องบนแผนที่เพื่อดูรายละเอียด โทบินส่งคุณไปที่ไหนก็ได้ที่เคยเดินไปแล้ว ยิ่งไกลยิ่งแพง':'Tap a square on the map. Tobin sends you to any place you have already walked to; farther places cost more.'}</div>`+
    `<div class="wsgold">🪙 <b class="gold">${fmt(P.gold)}</b></div><span class="wsn wsnL">${nOk} of ${ids.length} places</span><div id="wsDet">${wsmDetailHtml(WSMAP.sel,ids,best)}</div></div></div>`;};}
PANEL_ACTS.wsmsel=id=>{if(!ZONES[id])return;WSMAP.sel=id;sfx('click');refreshPanel();
  // upright: bring the details into view if they sit below the screen
  try{const d=panel.querySelector('#wsDet');if(d){const r=d.getBoundingClientRect();if(r.top>innerHeight-120||r.bottom<60)d.scrollIntoView({block:'nearest',behavior:'smooth'});}}catch(e){}};

(()=>{const st=document.createElement('style');st.textContent=`
#panel .wsm{position:relative;margin:0;flex:none}
#panel .waland{position:absolute;width:104px;height:62px;margin:-27px 0 0 -52px;background:url(img/world.webp) no-repeat;background-size:${WA_SHEET[0]}px ${WA_SHEET[1]}px;pointer-events:none}
#panel .waland.dim{opacity:.4}
#panel .wsmr{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
#panel .wsmr path{fill:none;stroke-linecap:round;stroke-linejoin:round}
#panel .wsmr .war{stroke:#dcc08c;stroke-width:4px}#panel .wsmr .war.rb{stroke:#3a2814;stroke-width:7px}
#panel .wsmr .war.dim{stroke:#8d9aa6;stroke-width:3px;stroke-dasharray:1 6}#panel .wsmr .war.rb.dim{stroke:none}
#panel .wsmr .wm3rb{stroke:#4a2c08;stroke-width:7px}#panel .wsmr .wm3route{stroke:#ffd23a;stroke-width:4px}
#panel .wsmt{position:absolute;width:100px;height:84px;margin:-46px 0 0 -50px;padding:0;border:0;background:none;box-shadow:none;cursor:pointer;transform:none!important;translate:none!important;scale:none!important;color:#fff;font:800 12px var(--ui,system-ui)}
#panel .waart{position:absolute;left:-6px;top:-38px;width:112px;height:100px;background:url(img/world.webp) no-repeat;background-size:${WA_SHEET[0]}px ${WA_SHEET[1]}px;pointer-events:none;transition:transform .15s;transform-origin:50% 88%}
#panel .wsmt.sel .waart{transform:scale(1.16)}#panel .wsmt.locked .waart{opacity:.3}#panel .wsmt.locked .wacloud{opacity:.95;top:-14px}
#panel .wsmt>b{position:absolute;left:50%;top:61px;transform:translateX(-50%);min-width:26px;box-sizing:border-box;padding:2px 6px;border-radius:9px;line-height:13px;font-size:12px;text-align:center;background:#5b6470;border:1px solid rgba(0,0,0,.55);z-index:2}
#panel .wsmt.fit-easy>b{background:#5d6b58}#panel .wsmt.fit-right>b{background:#2f8a46}#panel .wsmt.fit-danger>b{background:#a8432f}#panel .wsmt.city>b{background:#2f659a}
#panel .waname{position:absolute;left:50%;top:80px;transform:translateX(-50%);white-space:nowrap;font-size:12px;line-height:13px;color:#f6ecd2;text-shadow:0 1px 2px #0a1420,0 -1px 2px #0a1420,1px 0 2px #0a1420,-1px 0 2px #0a1420;pointer-events:none}
#panel .wsmt.locked .waname{color:#b9c4cf}#panel .wsmt.sel .waname{color:#ffe08a}#panel .wsmt.sel>b{border-color:#ffd23a;box-shadow:0 0 0 1px #ffd23a}
#panel .wsmt.sel{z-index:3}
#panel .wsmt i{position:absolute;font-style:normal;line-height:1;font-size:16px;z-index:4;filter:drop-shadow(0 1px 1px #000)}
#panel .wsmbest{left:12px;top:20px}#panel .wsmwb,#panel .wsmq{right:12px;top:20px}
#panel .wsmt i.wsmpq{left:50%;top:-22px;transform:translateX(-50%);font-size:18px}
#panel .wsmt .wsmdn{left:calc(50% + 17px);top:62px;color:#ffcf8a;font-size:12px}
#panel .wsm .wsmtag{display:none}
#panel .wapin{position:absolute;width:20px;height:27px;margin:-27px 0 0 -10px;z-index:5;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 27'%3E%3Cpath d='M10 26C4 17 1 14 1 9.500a9 9 0 0 1 18 0C19 14 16 17 10 26Z' fill='%23e8473a' stroke='%23fff' stroke-width='1.600'/%3E%3Ccircle cx='10' cy='9.500' r='3.600' fill='%23fff'/%3E%3C/svg%3E") center/contain no-repeat;animation:wapin 1.3s ease-in-out infinite}
@keyframes wapin{50%{transform:translateY(-4px)}}@media (prefers-reduced-motion:reduce){#panel .wapin{animation:none}}
#panel .kf::before{content:'';display:inline-block;width:10px;height:10px;border-radius:5px;margin-right:4px;vertical-align:-1px;background:#5d6b58;border:1px solid rgba(255,255,255,.35);box-sizing:border-box}#panel .kf-right::before{background:#2f8a46}#panel .kf-danger::before{background:#a8432f}
#panel .wsmkey{display:flex;flex-wrap:wrap;justify-content:center;gap:3px 10px;font-size:11px;color:var(--muted);margin:2px auto 8px;max-width:440px}
#panel .wsmwhere{font-size:12px;color:#c9d2e4;font-weight:600}
#panel .wsmroads{display:flex;flex-wrap:wrap;align-items:center;gap:5px}#panel .wsmroads>span{font-size:11.5px;color:var(--muted);margin-right:2px}
#panel .wsmhop i,#panel .cxchip i{font-style:normal}
#panel .wsmhop{padding:4px 9px;min-height:30px;border-radius:14px;border:1px solid rgba(217,191,134,.5);background:rgba(217,191,134,.12);color:#f1e2bd;font:700 12px var(--ui,system-ui);cursor:pointer}
#panel .wsmhop.locked{opacity:.6;border-style:dashed}
#panel .wsmdown{font-size:12px;color:#ffcf8a}
#panel .wsmgate{font-size:12.5px;color:#cfe8ff;background:rgba(120,170,255,.1);border:1px solid rgba(120,170,255,.3);border-radius:9px;padding:6px 9px}
#panel .wsmcard{animation:wsmIn .18s ease-out}@keyframes wsmIn{from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:none}}

#panel .wsdcol .wsgold{margin-bottom:6px}#panel .wsnL{display:none}
/* phone held sideways: the map on the left, as tall as the screen allows; the details beside it */
@media (orientation:landscape) and (max-height:520px){
  body.touchui #panel.npcfull[data-kind="warp"]>.say{display:none}
  body.touchui #panel.npcfull[data-kind="warp"] .wsmw{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 18px;align-items:start}
  body.touchui #panel.npcfull[data-kind="warp"] .wsmcol{position:sticky;top:0}
  body.touchui #panel.npcfull[data-kind="warp"] .wsmcol h3{display:none}
  body.touchui #panel.npcfull[data-kind="warp"]>.wsjump{position:fixed;top:max(14px,env(safe-area-inset-top));right:calc(max(12px,env(safe-area-inset-right)) + 62px);margin:0;z-index:6;flex-wrap:nowrap}
  body.touchui #panel.npcfull[data-kind="warp"] .wsmw{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)}
  body.touchui #panel.npcfull[data-kind="warp"] .wsmkey{display:none}
  body.touchui #panel.npcfull[data-kind="warp"] .wsdcol{padding-top:4px}
  body.touchui #panel.npcfull[data-kind="warp"] .wsnL{display:inline}
}`;document.head.appendChild(st);})();

if(typeof TH!=='undefined'){Object.assign(TH,{'North road':'ถนนเหนือ','East road':'ถนนตะวันออก','South road':'ถนนใต้','West road':'ถนนตะวันตก','next to the city':'ติดกับเมือง',
  'Roads to':'ถนนไป','📍 You are here':'📍 คุณอยู่ที่นี่','Walk home through the city gates':'เดินกลับผ่านประตูเมือง','The capital, west of Hearthvale':'เมืองหลวง ทางตะวันตกของเฮิร์ธเวล',
  'Home: the middle of the world':'บ้าน: ใจกลางโลก','⭐ best for you':'⭐ เหมาะกับคุณที่สุด','📍 you':'📍 คุณ','📌 pinned quest':'📌 เควสที่ปักหมุด','📜 quest':'📜 เควส','👑 world boss':'👑 บอสโลก','grey: walk there first':'สีเทา: ต้องเดินไปก่อน',
  'numbers: lowest monster level':'ตัวเลข: เลเวลมอนสเตอร์ต่ำสุด','Walk there along the roads from a place you know.':'เดินไปตามถนนจากที่ที่คุณเคยไป'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^(North|East|South|West) road · (\d+) regions from the city$/,(m,a,n)=>`${({North:'ถนนเหนือ',East:'ถนนตะวันออก',South:'ถนนใต้',West:'ถนนตะวันตก'})[a]} · ห่างจากเมือง ${n} ภูมิภาค`]);}

/* ---- (v1.55.0) the Waystone Shard shows the same map: tap a place, then Go; dungeon floors you know sit under the map ---- */
if(typeof PANELS!=='undefined'&&PANELS.waystone&&typeof WORLD_GRID!=='undefined'){const _pw=PANELS.waystone;PANELS.waystone=function(){if(typeof tcCardHtml!=='function')return _pw.apply(this,arguments);
  const ids=ZONE_ORDER.slice(1),best=tcBest(ids.filter(id=>P.visited.includes(id)));
  if(!WSMAP.sel||!ZONES[WSMAP.sel]||!WORLD_GRID[WSMAP.sel])WSMAP.sel=best||(WORLD_GRID[zoneId]?zoneId:'town');
  let h=`<h2>Waystone Shard</h2><div class="say">Hold the shard and picture the place. It crumbles once it carries you.</div>`;
  const floors=Object.keys(ZONES).filter(id=>!WORLD_GRID[id]&&P.visited.includes(id)&&id!==zoneId&&id!=='keep'&&!(ZONES[id].tower>1));
  h+=`<div class="wsmw"><div class="wsmcol">`+wsmMapHtml(best)+
    (floors.length?`<div class="wsmfl"><span>Floors below</span>${floors.map(id=>`<button type="button" class="wsmhop" data-act="waygo" data-arg="${id}"><i aria-hidden="true">▼</i> ${esc(ZONES[id].name)}</button>`).join('')}</div>`:'')+`</div>`+
    `<div class="wsdcol"><div class="wshint">Tap a place on the map. The shard takes you to any place you have walked to.</div><div id="wsDet">${wsmDetailHtml(WSMAP.sel,ids,best,true)}</div></div></div>`;
  return h;};}
(()=>{const st=document.createElement('style');st.textContent=`
#panel .wsmfl{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:0 0 8px}#panel .wsmfl>span{font-size:11.5px;color:var(--muted);margin-right:2px}
@media (orientation:landscape) and (max-height:520px){
  body.touchui #panel.npcfull[data-kind="waystone"]>.say{display:none}
  body.touchui #panel.npcfull[data-kind="waystone"] .wsmw{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:0 18px;align-items:start}
  body.touchui #panel.npcfull[data-kind="waystone"] .wsmcol{position:sticky;top:0}
  body.touchui #panel.npcfull[data-kind="waystone"] .wsmkey{display:none}
}`;document.head.appendChild(st);})();
if(typeof TH!=='undefined')Object.assign(TH,{'Floors below':'ชั้นใต้ดิน','✦ Go · the shard crumbles':'✦ ไป · ศิลาแตกสลาย','🔒 Walk there once first':'🔒 ต้องเดินไปก่อนหนึ่งครั้ง',
  'Tap a place on the map. The shard takes you to any place you have walked to.':'แตะสถานที่บนแผนที่ ศิลาพาคุณไปได้ทุกที่ที่เคยเดินไปแล้ว'});
// the shard's window fills the screen on phones like the Waystation (it was a small sheet at the bottom), with the same cards
if(typeof NPC_SHEET!=='undefined')NPC_SHEET.delete('waystone');
(()=>{const st=document.createElement('style');st.textContent=`
#panel[data-kind="waystone"] .tccard{display:flex;flex-direction:column}
#panel[data-kind="waystone"] .tcban{height:70px}#panel[data-kind="waystone"] .tcban b{font-size:15px}
#panel[data-kind="waystone"] .tcbody{flex:1;display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:8px 10px 10px}
#panel[data-kind="waystone"] .tcfit .tcbadge{font-size:12px;padding:2px 9px}
#panel[data-kind="waystone"] .tcmobs,#panel[data-kind="waystone"] .tcmarks{margin-top:0}
#panel[data-kind="waystone"] .tccard.locked .tcban{filter:grayscale(.85) brightness(.7)}`;document.head.appendChild(st);})();
// (v2.3.613, user request: "each connect point is the real connection") the squares were drawn off their spots: the
// CSS scale that shrinks them also shrank their centring shift, so each sat ~40 px right and ~20 px low of where its
// roads meet. The centring now uses the separate translate property (applied after the scale), so every road ends in
// the middle of its square. The picked square grows a little less (1.3x covered its neighbours)
{const st=document.createElement('style');st.textContent=`#panel .wsmscroll.big .wsmt{transform:none;translate:-50% -50%}
#panel .wsmscroll.big .wsmt.sel{transform:scale(1.2)}`;document.head.appendChild(st);}
