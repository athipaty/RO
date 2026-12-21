"use strict";
/* ================= the World map (M) drawn like the Waystation (v2.3.571, user request) =================
   The World map window showed flat coloured squares. Now it shows the same tilted picture map as Tobin's Waystation:
   every region a little picture tile joined by its roads, with the same marks (📍 you, ⭐ best for you, 📜 quest,
   👑 world boss, 📌 pinned quest, ▼ dungeon below). Added on top:
   · a gold route on the map from where you are to the place you tapped, and the gates to walk through on its card
   · how many players are in each place (green when a party member is there)
   · the place's card (picture, level fit, monsters, what is there), with a "Show the way" button: the goal arrow and
     the line under the minimap then lead you there gate by gate until you arrive
   The list of every place, road by road, stays under the card. Floors below keeps its own view. Loaded after js/waymap3.js. */
const WM3={sel:null,guide:null};
// the shortest walk between two places (gates and stairs), as a list of places
function wm3Path(a,b){if(typeof ZGRAPH==='undefined'||!ZONES[a]||!ZONES[b])return null;if(a===b)return [a];const prev={[a]:null},q=[a];
  while(q.length){const z=q.shift();for(const n of ZGRAPH[z]||[])if(!(n in prev)){prev[n]=z;if(n===b){const p=[n];let s=n;while(prev[s]!==null){s=prev[s];p.unshift(s);}return p;}q.push(n);}}
  return null;}
const WM3_DIR={north:'North',east:'East',south:'South',west:'West'};
function wm3Gate(a,b){const L=ZONES[a].links||{};for(const d in L)if(L[d]===b)return WM3_DIR[d]||d;
  if(ZONES[a].stairs===b||ZONES[b].dungeon>(ZONES[a].dungeon||0))return '▼';if(ZONES[b].stairs===a||(ZONES[a].dungeon||0)>(ZONES[b].dungeon||0))return '▲';
  if(a==='town'&&b==='capital')return 'West';if(a==='capital'&&b==='town')return 'East';return '→';}
function wm3Best(){const ids=ZONE_ORDER.slice(1);return typeof tcBest==='function'?tcBest(ids.filter(id=>P.visited.includes(id))):null;}
function wm3Ppl(id){try{return typeof zonePeople==='function'?zonePeople(id):[];}catch(e){return [];}}
// the map: the Waystation's, with this window's pick, a gold route and the player counts
function wm3Map(){const best=wm3Best(),keep=WSMAP.sel;WSMAP.sel=WM3.sel;let h;try{h=wsmMapHtml(best);}finally{WSMAP.sel=keep;}
  h=h.replace(/data-act="wsmsel"/g,'data-act="wm3sel"');
  const ids=Object.keys(WORLD_GRID).filter(id=>ZONES[id]),iso=ids.map(wsmIso),u0=Math.min(...iso.map(p=>p[0])),v0=Math.min(...iso.map(p=>p[1]));
  const path=(wm3Path(zoneId,WM3.sel)||[]).filter(id=>WORLD_GRID[id]);
  // (v2.3.613) the way there: gold bridges between the squares along it (the roads are drawn on top of the land now)
  if(path.length>1){let seg='';for(let i=1;i<path.length;i++){const [ua,va]=wsmIso(path[i-1]),[ub,vb]=wsmIso(path[i]),f=0;
      seg+=`<line class="wm3route" x1="${ua-u0+1+(ub-ua)*f}" y1="${va-v0+1+(vb-va)*f}" x2="${ub-u0+1-(ub-ua)*f}" y2="${vb-v0+1-(vb-va)*f}"/>`;}
    h=h.replace('</svg>',seg+'</svg>');}
  for(const id of ids){const pp=wm3Ppl(id);if(!pp.length)continue;const at=h.indexOf(`data-arg="${id}"`);if(at<0)continue;const end=h.indexOf('</button>',at);if(end<0)continue;
    h=h.slice(0,end)+`<i class="wm3ppl${pp.some(p=>p.party)?' pal':''}" aria-label="${pp.length} here">☺${pp.length}</i>`+h.slice(end);}
  return h.replace('<span>numbers: lowest monster level</span>','<span>numbers: lowest monster level</span><span class="wm3k">gold line: the way there</span>');}
// the card of the picked place
function wm3Card(id){const D=ZONES[id];if(!D)return '';const here=zoneId===id,seen=P.visited.includes(id)||here;
  let x='';const road=typeof wsmRoad==='function'?wsmRoad(id):'',ring=WORLD_GRID[id]&&typeof worldRing==='function'?worldRing(id):0;
  x+=`<div class="wsmwhere">${road?`${road} · ${ring===1?'next to the city':`${ring} regions from the city`}`:(id==='capital'?'The capital, west of Hearthvale':id==='town'?'Home: the middle of the world':'')}</div>`;
  if(typeof WORLD_BRANCH!=='undefined'&&WORLD_BRANCH[id]){const fl=WORLD_BRANCH[id].filter(z=>ZONES[z]);if(fl.length)x+=`<div class="wsmdown">▼ Stairs down inside: ${fl.map(z=>esc(ZONES[z].name)).join(' → ')}</div>`;}
  const pp=wm3Ppl(id),pals=pp.filter(p=>p.party);
  if(pp.length)x+=`<div class="wm3who">☺ ${pp.length===1?'1 player here':`${pp.length} players here`}${pals.length?` · <b>Party: ${pals.map(p=>esc(p.n)).join(', ')}</b>`:''}</div>`;
  if(!here){const path=wm3Path(zoneId,id);
    if(path&&path.length>1){const steps=[];for(let i=0;i+1<path.length;i++)steps.push(wm3Gate(path[i],path[i+1]));
      x+=`<div class="wm3way">🧭 <b>${path.length-1===1?'Next door':`${path.length-1} regions away`}</b> · ${steps.join(' ▸ ')}</div>`;}}
  if(!seen&&typeof wsmGate==='function'){const g=wsmGate(id);if(g)x+=`<div class="wsmgate">🚶 Walk out of the ${g.d} gate of <b>${esc(ZONES[g.n].name)}</b> to get here.</div>`;}
  const on=WM3.guide===id;
  const btn=here?'<div class="tclock">📍 You are here</div>':
    `<button type="button" class="btn tctravel${on?'':' primary'} wm3go" data-act="wm3guide" data-arg="${id}" aria-pressed="${on}">${on?'✓ Showing the way · tap to stop':'🧭 Show the way'}</button>`;
  if(id==='town'||!ZONE_ORDER.includes(id)||typeof tcCardHtml!=='function'){const th=typeof tcBanner==='function'?tcBanner(id):'';
    return `<div class="tccard wsmcard"><div class="tcban" style="background-image:url(${th})"><b>${esc(D.name)}</b></div><div class="tcbody">${x}${btn}</div></div>`;}
  return tcCardHtml(id,ZONE_ORDER.slice(1),wm3Best(),x).replace('class="tccard','class="tccard wsmcard')
    .replace(/<button class="btn tctravel[^>]*>[^<]*<\/button>|<div class="tclock">[^<]*<\/div>/,btn);}
// the world view of the map part; the floors view stays as it was
{const _wg=worldGridHtml;worldGridHtml=function(){if(typeof wsmMapHtml!=='function'||typeof WORLD_GRID==='undefined')return _wg.apply(this,arguments);
  const gs=typeof wsfGroups==='function'?wsfGroups().filter(([t])=>t!=='Other places'):[];
  if(gs.length&&WSF.mview==='floors')return _wg.apply(this,arguments);
  if(!WM3.sel||!ZONES[WM3.sel]||!WORLD_GRID[WM3.sel])WM3.sel=WORLD_GRID[zoneId]?zoneId:(wm3Best()||'town');
  const n=gs.reduce((a,[,ids])=>a+ids.filter(id=>P.visited.includes(id)).length,0);
  return (gs.length?wsfToggle('world','wmview',n):'')+`<div class="wm3map">${wm3Map()}</div>`;};}
// the card sits at the top of the list part (beside the map on a phone held sideways)
{const _pw=PANELS.worldmap;PANELS.worldmap=function(){let h=_pw.apply(this,arguments);
  h=h.replace(/<div class="sub">[\s\S]*?<\/div>/,'<div class="sub">Tap a place to see it. The gold line shows the way from where you are.</div>');
  if(WSF.mview==='floors'&&typeof wsfGroups==='function'&&wsfGroups().some(([t])=>t!=='Other places'))return h;
  return h.replace('<div class="wroad">',`<div class="wroad"><div id="wsDet" class="wm3det">${wm3Card(WM3.sel)}</div><h3 class="warm wm3all">Every place, road by road</h3>`);};}
PANEL_ACTS.wm3sel=id=>{if(!ZONES[id])return;WM3.sel=id;sfx('click');refreshPanel();
  try{const d=panel.querySelector('#wsDet');if(d){const r=d.getBoundingClientRect();if(r.top>innerHeight-140)d.scrollIntoView({block:'nearest',behavior:'smooth'});}}catch(e){}};
PANEL_ACTS.wm3guide=id=>{if(!ZONES[id])return;if(WM3.guide===id){WM3.guide=null;sfx('click');refreshPanel();return;}
  WM3.guide=id;sfx('click');closePanel();
  if(typeof goalOn==='function'&&!goalOn()&&typeof floatT==='function'&&P){floatT(P.x,P.y-50,'Turn on the goal arrow in Settings to see the way','#ffd77a',12);return;}
  if(typeof floatT==='function'&&P)floatT(P.x,P.y-50,'Follow the arrow to '+ZONES[id].name,'#ffd77a',13);};
// the goal arrow and its line lead to the place you asked for, until you get there
{const _gw=goalWhat;goalWhat=function(){if(WM3.guide&&ZONES[WM3.guide]&&P){
    if(zoneId===WM3.guide){const nm=ZONES[WM3.guide].name;WM3.guide=null;if(typeof floatT==='function')floatT(P.x,P.y-50,'You have arrived: '+nm,'#9fe8a8',13);}
    else return {zone:WM3.guide,text:'Walk to '+ZONES[WM3.guide].name};}
  return _gw.apply(this,arguments);};}
// a tap on a place in the list picks it on the map too
document.addEventListener('click',ev=>{if(typeof panelKind==='undefined'||panelKind!=='worldmap')return;const n=ev.target.closest&&ev.target.closest('#panel .wnode[data-zone]');if(!n)return;
  const id=n.dataset.zone;if(!WORLD_GRID[id]||WM3.sel===id)return;WM3.sel=id;WSZ.centred=null;refreshPanel();
  try{const sc=panel.querySelector('.wsmscroll.big');if(sc)sc.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}});
// a fresh look at the map centres on you
{const _op=openPanel;openPanel=function(k){if(k==='worldmap'&&(typeof panelKind==='undefined'||panelKind!=='worldmap')){WM3.sel=null;if(typeof WSZ!=='undefined')WSZ.centred=null;}return _op.apply(this,arguments);};}
if(typeof TH!=='undefined'){Object.assign(TH,{'Tap a place to see it. The gold line shows the way from where you are.':'แตะสถานที่เพื่อดูรายละเอียด เส้นสีทองคือทางจากที่คุณอยู่',
  'Every place, road by road':'ทุกสถานที่ ตามถนนแต่ละสาย','gold line: the way there':'เส้นทอง = ทางไป','🧭 Show the way':'🧭 นำทางไป','✓ Showing the way · tap to stop':'✓ กำลังนำทาง · แตะเพื่อหยุด',
  'Next door':'อยู่ติดกัน','1 player here':'มีผู้เล่น 1 คน','North':'เหนือ','East':'ตะวันออก','South':'ใต้','West':'ตะวันตก',
  'Turn on the goal arrow in Settings to see the way':'เปิดลูกศรเป้าหมายในการตั้งค่าเพื่อดูทาง'});
  if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Walk to (.+)$/,(m,a)=>'เดินไป '+thText(a)],[/^Follow the arrow to (.+)$/,(m,a)=>'ตามลูกศรไป '+thText(a)],[/^You have arrived: (.+)$/,(m,a)=>'ถึงแล้ว: '+thText(a)],
    [/^(\d+) regions away$/,(m,a)=>`ห่าง ${a} ภูมิภาค`],[/^(\d+) players here$/,(m,a)=>`มีผู้เล่น ${a} คน`],[/^Party: (.+)$/,(m,a)=>'ปาร์ตี้: '+a]);}
(()=>{const st=document.createElement('style'),K='#panel[data-kind="worldmap"]';st.textContent=`
/* (v2.3.571, user request) every picture map (Waystation, Waystone Shard, World map): no place names on the tiles (the card
   names the place), and the tiles stand farther apart: a 64 px step instead of 52, each tile drawn the same size as before */
#panel .wsmscroll.big .wsm{width:calc(var(--U) * 92px)}
#panel .wsmscroll.big .wsmt{scale:.58}
#panel .wsm .wsmtag,#panel .wsm .wsmcity{display:none!important}
#panel .wsmscroll.big .wsmt b{font-size:19px}#panel .wsmscroll.big .wsmt i{font-size:16px}#panel .wsmscroll.big .wm3ppl{font-size:12px}
${K} .wm3map .wsmscroll.big{max-height:min(52vh,440px)}
${K} .wsmkey{gap:1px 9px;font-size:11px;line-height:1.45;margin:2px auto 6px}
#panel .wsmr .wm3route{fill:none;stroke:#ffd23a;stroke-width:5px;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:9 7;
  filter:drop-shadow(0 0 3px rgba(255,200,60,.9));animation:wm3dash 1.1s linear infinite}
@keyframes wm3dash{to{stroke-dashoffset:-16}}
@media (prefers-reduced-motion:reduce){#panel .wsmr .wm3route{animation:none}}
#panel .wm3ppl{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);z-index:5;font:800 9.5px var(--ui,system-ui);font-style:normal;line-height:1;padding:2px 5px;border-radius:8px;
  background:#16233a;color:#bfe0ff;border:1px solid #6d93c8;text-shadow:none;pointer-events:none;white-space:nowrap}
#panel .wm3ppl.pal{background:#163a22;color:#9fe8a8;border-color:#5fbf78}
${K} .wm3det{margin:6px 0 4px}
${K} .tccard{display:flex;flex-direction:column}
${K} .tcban{height:56px}${K} .tcban b{font-size:15px}
${K} .tcbody{flex:1;display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:8px 10px 10px}
${K} .tccard.locked .tcban{filter:grayscale(.85) brightness(.7)}
${K} .wm3way{font-size:12.5px;line-height:1.4;color:#ffe3a0}${K} .wm3way b{color:#ffd23a}
${K} .wm3who{font-size:12.5px;color:#bfe0ff}${K} .wm3who b{color:#9fe8a8;font-weight:700}
${K} .wm3go{min-height:40px}
${K} h3.wm3all{margin-top:14px}
@media (orientation:landscape) and (max-height:520px){
  ${K}>.sub,${K} .pfl>.sub{display:none!important}
  ${K} .wm3map .wsmscroll.big{max-height:calc(100dvh - 120px)}
  ${K} .wm3map .wsmkey{display:none}
  ${K} .wm3det{margin-top:0}
}`;document.head.appendChild(st);})();
