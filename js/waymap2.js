"use strict";
/* ================= the world map, easier on a phone; monsters' elements on the cards (v1.64.1) =================
   With thirty-odd regions the map was squeezed to fit the window, so each square was a small diamond, hard to hit
   with a finger. Now it opens big (each square about 70 px wide) inside a box you drag to look around, centred on
   the place you picked; one button switches between the bigger map and the whole world at a glance (remembered).
   On each place's card, every monster picture carries a badge of its element, and a line says what each element
   there is weak to ("💧 Water: weak to 🌪 Wind"), so a hunter can bring the right weapon. */
const WSZ={big:true,centred:null}; // (v1.64.5) always the big map: the Bigger / Whole world button is gone
const EL_ICON={fire:'🔥',water:'💧',wind:'🌪',earth:'⛰',holy:'✨',shadow:'🌑',neutral:''};
const EL_TH={fire:'ไฟ',water:'น้ำ',wind:'ลม',earth:'ดิน',holy:'ศักดิ์สิทธิ์',shadow:'มืด',neutral:'ไร้ธาตุ'};
const elName=el=>typeof LANG!=='undefined'&&LANG==='th'?(EL_TH[el]||el):(typeof ELEM!=='undefined'&&ELEM[el]?ELEM[el].name:el);
// ---- the map in a box you can drag ----
{const _wmm=wsmMapHtml;wsmMapHtml=function(best){const h=_wmm.apply(this,arguments),cut=h.indexOf('<div class="wsmkey">');
  const map=cut<0?h:h.slice(0,cut),key=cut<0?'':h.slice(cut);
  const compass=`<div class="wsmrose" aria-hidden="true"><svg viewBox="-30 -30 60 60"><circle r="27" class="rr"/><path d="M0-4 L15-15 L4 0 L15 15 L0 4 L-15 15 L-4 0 L-15-15Z" class="rp"/>`+
    `<path d="M2-2 L15-15 L-2 2Z" class="rn"/><text x="20" y="-17">N</text><text x="20" y="23">E</text><text x="-20" y="23">S</text><text x="-20" y="-17">W</text></svg></div>`;
  // (v1.64.5) a region with stairs down to a dungeon carries a ▼ sign on its square
  let mapD=map;for(const k of Object.keys(typeof WORLD_BRANCH!=='undefined'?WORLD_BRANCH:{})){const at=mapD.indexOf(`data-arg="${k}"`);if(at<0)continue;
    const end=mapD.indexOf('</button>',at);if(end>0)mapD=mapD.slice(0,end)+'<i class="wsmdn" aria-hidden="true">▼</i>'+mapD.slice(end);}
  return `<div class="wsmwrap"><div class="wsmscroll big">${mapD}</div>${compass}<div class="wajump">${WORLD_GRID[zoneId]?`<button type="button" data-act="wajump" data-arg="${zoneId}" aria-label="Where you are"><i class="wapin"></i></button>`:''}${best?`<button type="button" data-act="wajump" data-arg="${best}" aria-label="The best place for you">⭐</button>`:''}</div></div>`+
    key.replace('<span>☁ not','<span>▼ dungeon below</span><span>☁ not');};}
// centre the picked square once each time the pick changes (not on every refresh, so a drag is not undone)
function wsmCentre(){const sc=panel&&panel.querySelector('.wsmscroll.big');if(!sc)return;const t=sc.querySelector('.wsmt.sel')||sc.querySelector('.wsmt.here');if(!t)return;
  const key=(t.dataset.arg||'')+'|'+panelKind+'|'+sc.clientWidth+'x'+sc.clientHeight;const keep=WSZ.centred===key&&WSZ.pos;if(keep){sc.scrollLeft=WSZ.pos[0];sc.scrollTop=WSZ.pos[1];return;}
  // (v2.3.705) you and the place you picked both in view when they fit; else the place you picked
  if(sc.classList.contains('waf')){const fz=typeof mzFz==='function'?mzFz(sc):1;sc.scrollLeft=parseFloat(t.style.left)*fz-sc.clientWidth/2;sc.scrollTop=parseFloat(t.style.top)*fz-sc.clientHeight/2-12;WSZ.centred=key;WSZ.pos=[sc.scrollLeft,sc.scrollTop];return;}
  const mz=typeof mzZ==='function'?mzZ():1,[x,y]=waPos(t.dataset.arg).map(v=>v*mz);let cx=x,cy=y-12;if(WORLD_GRID[zoneId]){const [hx,hy]=waPos(zoneId).map(v=>v*mz);if(Math.abs(hx-x)<sc.clientWidth-110&&Math.abs(hy-y)<sc.clientHeight-125){cx=(x+hx)/2;cy=(y+hy)/2-12;}}
  sc.scrollLeft=cx-sc.clientWidth/2;sc.scrollTop=cy-sc.clientHeight/2;
  WSZ.centred=key;WSZ.pos=[sc.scrollLeft,sc.scrollTop];}
PANEL_ACTS.wajump=id=>{const sc=panel.querySelector('.wsmscroll.big');if(!sc||!WORLD_GRID[id])return;const [x,y]=waPos(id).map(v=>v*(typeof mzZ==='function'?mzZ():1));sfx('click');sc.scrollTo({left:x-sc.clientWidth/2,top:y-12-sc.clientHeight/2,behavior:'smooth'});};
{const _rpW=refreshPanel;refreshPanel=function(){const sc=panel&&panel.querySelector('.wsmscroll.big');if(sc&&WSZ.centred)WSZ.pos=[sc.scrollLeft,sc.scrollTop];
  const r=_rpW.apply(this,arguments);try{if(panel.querySelector('.wsmscroll.big'))requestAnimationFrame(wsmCentre);}catch(e){}return r;};}
document.addEventListener('scroll',ev=>{const sc=ev.target;if(sc&&sc.classList&&sc.classList.contains('wsmscroll')&&WSZ.centred)WSZ.pos=[sc.scrollLeft,sc.scrollTop];},true);
// ---- each monster's element on the cards ----
function elBadge(m){const el=m.el||'neutral';if(el==='neutral'||!EL_ICON[el])return '';const col=typeof ELEM!=='undefined'&&ELEM[el]?ELEM[el].col:'#ccc';
  return `<i class="tcel" style="--ec:${col}" title="${esc(elName(el))}">${EL_ICON[el]}</i>`;}
{const _tcc=tcCardHtml;tcCardHtml=function(id){let h=_tcc.apply(this,arguments);const D=ZONES[id];if(!D||!D.mobs||!P.visited.includes(id))return h;
  const ms=[...new Set(D.mobs.map(([m])=>m))].map(m=>MOBS[m]).filter(m=>m&&!m.world);
  // badge each picture (its title starts with the monster's name)
  h=h.replace(/<img class="tcmob([^"]*)" src="([^"]*)" alt="" title="([^"·]+) · ([^"]*)">/g,(all,cls,src,name,rest)=>{const m=ms.find(x=>x.name===name.trim());if(!m)return all;
    return `<span class="tcmobw"><img class="tcmob${cls}" src="${src}" alt="" title="${name}· ${elName(m.el||'neutral')} · ${rest}">${elBadge(m)}</span>`;});
  return h;};}
(()=>{const st=document.createElement('style');st.textContent=`
#panel .wsmbar{display:flex;align-items:center;gap:8px;margin:2px 0 0}
#panel .wsmwrap{position:relative}
#panel .wsmpad{position:absolute;left:8px;bottom:8px;width:104px;height:104px;z-index:6}
#panel .wgwrap{position:relative}
#panel .wgscroll.big .wgrid{margin:0;gap:14px!important}
#panel .wgpad{width:132px;height:132px;left:10px;bottom:10px}
#panel .wgpd-N{left:45px;top:0}#panel .wgpd-S{left:45px;bottom:0}#panel .wgpd-W{left:0;top:45px}#panel .wgpd-E{right:0;top:45px}
#panel .wgcap{display:flex;align-items:center;gap:10px;width:100%;margin:6px 0 2px;padding:8px 12px;border-radius:12px;border:1px solid rgba(232,194,90,.45);
  background:rgba(232,194,90,.1);color:#f1e2bd;cursor:pointer;text-align:left;font:600 13px var(--ui,system-ui)}
#panel .wgcap b{font-size:15px}#panel .wgcap span{opacity:.75}#panel .wgcap i{margin-left:auto;font-style:normal;color:#ffd77a}
#panel .wc.sel{outline:3px solid #ffd77a;outline-offset:2px;z-index:2}
#panel .wsmpd{position:absolute;width:42px;height:42px;border-radius:12px;border:1px solid rgba(232,194,90,.55);background:rgba(20,28,40,.88);color:#ffd77a;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:0;font:800 10px var(--ui,system-ui);cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.5)}
#panel .wsmpd i{font-style:normal;font-size:17px;line-height:1}
#panel .wsmpd b{font-size:9px;opacity:.8;line-height:1}
#panel .wsmpd:disabled{opacity:.3;cursor:default}
#panel .wsmpd:not(:disabled):active{transform:scale(.94);background:rgba(232,194,90,.3)}
#panel .wsmpd-N{right:0;top:0}#panel .wsmpd-E{right:0;bottom:0}#panel .wsmpd-S{left:0;bottom:0}#panel .wsmpd-W{left:0;top:0}
#panel .wsmrose{position:absolute;top:6px;right:6px;width:46px;height:46px;z-index:5;pointer-events:none;opacity:.92;filter:drop-shadow(0 1px 3px rgba(0,0,0,.7))}
#panel .wsmrose svg{width:100%;height:100%;overflow:visible}
#panel .wsmrose .rr{fill:rgba(14,21,31,.82);stroke:rgba(232,194,90,.55);stroke-width:1.5}
#panel .wsmrose .rp{fill:#cfc3a4}#panel .wsmrose .rn{fill:#e85a4a}
#panel .wsmrose text{font:900 10px var(--ui,system-ui);fill:#e8c25a;text-anchor:middle;dominant-baseline:middle}
#panel .wsmbar .ds{font-size:11px;opacity:.75}
#panel .wsmscroll.big{overflow:auto;max-height:min(62vh,520px);border-radius:14px;touch-action:pan-x pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;margin:6px 0 4px;
  background:radial-gradient(circle at 50% 45%,#34627c,#1b3a50) #24465c;border:1px solid rgba(232,194,90,.28)}
#panel .wajump{position:absolute;left:8px;bottom:14px;display:flex;gap:6px;z-index:6}
#panel .wajump button{width:42px;height:42px;padding:0;border-radius:21px;border:1px solid rgba(232,194,90,.6);background:rgba(16,26,38,.86);font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}
#panel .wajump .wapin{position:static;margin:0;width:16px;height:22px;animation:none}
#panel .tcmobw{position:relative;display:block}
/* (v1.64.2) bigger monster pictures, so each one is easy to make out */
/* (v2.3.685, user request) the monsters as big as they fit, the sigil's cut-out picture, no box around them */
#panel .tcmobs{display:grid;grid-template-columns:repeat(5,minmax(0,84px));gap:6px;width:100%}
#panel .tcmobw .tcmob,#panel .tcmob{display:block;width:100%;height:auto;aspect-ratio:1;border:0;background:none;box-shadow:none;border-radius:0}#panel .tcmob.boss{filter:drop-shadow(0 0 5px rgba(255,80,70,.95))}
#panel .tcel{width:20px;height:20px;font-size:12px}
#panel .tcel{position:absolute;right:-4px;bottom:-4px;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font-style:normal;font-size:10px;line-height:1;background:#141a24;border:1.5px solid var(--ec);box-shadow:0 0 4px var(--ec);pointer-events:none}
`;document.head.appendChild(st);})();
/* ---- (v1.64.2) the World map window (M): the same bigger squares in a box you drag, centred on where you are ---- */
{const _wgh=worldGridHtml;worldGridHtml=function(){let h=_wgh.apply(this,arguments);const cut=h.indexOf('<div class="wkey');
  let grid=cut<0?h:h.slice(0,cut);const key=cut<0?'':h.slice(cut);
  grid=grid.replace('minmax(0,1fr))','64px)');
  // (v1.65.3) a direction pad and a caption for the highlighted region (the pad steps along the roads)
  if(!WSF.wsel||!WORLD_GRID[WSF.wsel])WSF.wsel=WORLD_GRID[zoneId]?zoneId:'town';
  const L=(ZONES[WSF.wsel]&&ZONES[WSF.wsel].links)||{},D=ZONES[WSF.wsel];
  const pad=[['north','↑','N'],['east','→','E'],['south','↓','S'],['west','←','W']].map(([d,a,k])=>{const to=L[d];
    return `<button type="button" class="wsmpd wgpd-${k}" ${to&&WORLD_GRID[to]?`data-act="wmstep" data-arg="${to}" aria-label="${k}: ${esc(ZONES[to].name)}" title="${esc(ZONES[to].name)}"`:`disabled aria-label="${k}: no road"`}><i aria-hidden="true">${a}</i><b>${k}</b></button>`;}).join('');
  const cap=`<button type="button" class="wgcap" data-act="wmgo" data-arg="${WSF.wsel}"><b>${esc(D.name)}</b><span>${esc(D.lvl||'')}</span><i aria-hidden="true">▸</i></button>`;
  return `<div class="wgwrap"><div class="wgscroll big">${grid}</div></div>${cap}`+key;};} /* (v1.80.0) no direction pad here either */
PANEL_ACTS.wmstep=id=>{if(!ZONES[id]||!WORLD_GRID[id])return;WSF.wsel=id;sfx('click');refreshPanel();};
{const _wmgoS=PANEL_ACTS.wmgo;PANEL_ACTS.wmgo=id=>{if(WORLD_GRID[id]&&WSF.wsel!==id){WSF.wsel=id;refreshPanel();}return _wmgoS(id);};}
// the highlighted square: outlined, and kept in view when it changes
function wgMark(){const sc=panel&&panel.querySelector('.wgscroll.big');if(!sc)return;for(const b of sc.querySelectorAll('.wc.sel'))b.classList.remove('sel');
  const t=sc.querySelector(`.wc[data-arg="${WSF.wsel}"]`);if(!t)return;t.classList.add('sel');
  if(WSF.wcen!==WSF.wsel||!sc._centred){const a=sc.getBoundingClientRect(),b=t.getBoundingClientRect();sc.scrollLeft+=b.left+b.width/2-(a.left+a.width/2);sc.scrollTop+=b.top+b.height/2-(a.top+a.height/2);WSF.wcen=WSF.wsel;sc._centred=1;}}
{const _rpM=refreshPanel;refreshPanel=function(){const r=_rpM.apply(this,arguments);try{if(panelKind==='worldmap')requestAnimationFrame(wgMark);}catch(e){}return r;};}
function wgCentre(){const sc=panel&&panel.querySelector('.wgscroll.big');if(!sc||sc._centred)return;const t=sc.querySelector('.wc.here')||sc.querySelector('.wc.city');if(!t)return;
  const a=sc.getBoundingClientRect(),b=t.getBoundingClientRect();sc.scrollLeft+=b.left+b.width/2-(a.left+a.width/2);sc.scrollTop+=b.top+b.height/2-(a.top+a.height/2);sc._centred=1;}
{const _rpG=refreshPanel;refreshPanel=function(){const r=_rpG.apply(this,arguments);try{if(panelKind==='worldmap')requestAnimationFrame(wgCentre);}catch(e){}return r;};}
(()=>{const st=document.createElement('style');st.textContent=`
#panel .wgscroll.big{overflow:auto;max-height:min(58vh,460px);border-radius:12px;touch-action:pan-x pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;
  margin:6px 0 4px;padding:10px;background:#0e151f;border:1px solid rgba(232,194,90,.28)}
#panel .wgscroll.big .wgrid{max-width:none;width:max-content;gap:6px;margin:0}
#panel .wgscroll.big .wc{width:64px;font-size:15px}
#panel .wgscroll.big .wc i{font-size:13px}
#panel .wgscroll.big .wc.le::after{right:-7px;width:8px}#panel .wgscroll.big .wc.ls::before{bottom:-7px;height:8px}
`;document.head.appendChild(st);})();
/* ---- (v1.64.3) the Waystone Shard: a "Floors below" tab with a map of its own ----
   The dungeon floors (and the island, the keep and the arena) were a row of text buttons under the map that sent you
   off at once. Now two tabs sit over the map, World map and Floors below; the floors are big squares grouped by where
   they are (Mossdeep under the Woods, the Molten Depths under the Caldera, the island and its grotto, other places),
   and tapping one shows its card below, monsters and all, with the Go button, like a place on the world map. */
const WSF={view:'world',sel:null};
function wsfGroups(){const g=[],used=new Set(),B=typeof WORLD_BRANCH!=='undefined'?WORLD_BRANCH:{};
  const add=(title,ids)=>{ids=ids.filter(id=>ZONES[id]&&!used.has(id));if(!ids.length)return;ids.forEach(id=>used.add(id));g.push([title,ids]);};
  if(B.woods)add('Mossdeep Caverns · under Whispering Woods',B.woods);
  if(B.caldera)add('Molten Depths · under Cinderpeak Caldera',B.caldera);
  if(ZONES.isles)add('Across the sea · Tidewater Isle',['isles',...(B.isles||[])]);
  for(const k in B)if(!['woods','caldera','isles'].includes(k))add(`Under ${ZONES[k]?ZONES[k].name:k}`,B[k]);
  add('Other places',Object.keys(ZONES).filter(id=>typeof WORLD_GRID!=='undefined'&&!WORLD_GRID[id]&&id!=='town'));
  // (v2.3.727, user request: "why can't I find it on the map?") every dungeon's floors show from the start, the ones not
  // visited yet dimmed under ☁, so a bounty or quest in Barrow Deeps can be found before the first trip down; only
  // 'Other places' still waits until one of them is visited
  return g.filter(([t,ids])=>t!=='Other places'||ids.some(id=>P.visited.includes(id)));}
/* (v2.3.706, user request) The floors drawn like the world map: a cut through the ground. The regions with stairs stand on top,
   their floors hang below one under another, joined by the stairs from the real way down to the real way in; so do the
   Keep's floors, in the order you fight through them. Same tiles, landmarks, names and level colours. A tap on a region on top goes to it on the world map. */
const WAF={DX:108,DY:134,X:64,Y:140}; // Y: room in the sky for the buttons over the map
function wafCols(noOther){const by=wsfGroups().filter(([t])=>!noOther||t!=='Other places').map(([t,ids])=>ids),out=[],B=typeof WORLD_BRANCH!=='undefined'?WORLD_BRANCH:{};
  for(const ids of by){const par=Object.keys(B).find(k=>B[k].includes(ids[0]));
    if(par&&WORLD_GRID[par]){out.push([par,...ids]);continue;}if(ids[0]==='isles'){out.push(ids);continue;}
    // (v2.3.726, owner request) the Keep's floors go down one under another like the dungeons, so the map needs no sideways drag
    const kp=['keep1','keep2','keep3','keep'].filter(id=>ids.includes(id));if(kp.length)out.push(kp);for(const id of ids)if(!/^keep/.test(id))out.push([id]);}
  return out;}
function wafAt(p,f){return [p[0]+(f[0]-f[1])*WAM.HW,p[1]+(f[0]+f[1]-1)*WAM.HH];}
function wsfTile(id,x,y,act){const D=ZONES[id],here=zoneId===id,seen=P.visited.includes(id)||here,sel=WSF.sel===id,up=!!WORLD_GRID[id],fit=!up&&typeof tcBadge==='function'?(tcBadge(id)||{}).k||'':'',lv=typeof worldLowLv==='function'?worldLowLv(id):null;
  return `<button type="button" class="wsmt ${up?'wfup':'wft'}${here?' here':''}${seen?'':' locked'}${sel?' sel':''}${fit?' fit-'+fit:''}" data-act="${up?'wsfup':act||'wsfsel'}" data-arg="${id}" style="left:${x}px;top:${y}px" ${up?'':`aria-pressed="${sel}" `}aria-label="${esc(D.name)}${up?': on the world map':''}${seen?'':', locked'}">`+
    `<span class="waart" aria-hidden="true" style="${waCell(WA_IDS.indexOf(id))}"></span>`+(seen?'':`<span class="waart wacloud" aria-hidden="true" style="${waCell(WA_IDS.length)}"></span>`)+
    (up?'':`<b>${lv||(D.safe?'⚑':'★')}</b>`)+`<span class="waname" translate="no">${esc(WA_SHORT[id]||D.name)}</span></button>`;}
function wsfMapHtml(act,noOther){const cols=wafCols(noOther);if(!cols.length)return '<div class="ds">No floors yet: walk down a dungeon\'s stairs first.</div>';
  const rows=Math.max(...cols.map(c=>c.length)),W=WAF.X*2+(cols.length-1)*WAF.DX,H=WAF.Y+(rows-1)*WAF.DY+74,known=id=>P.visited.includes(id)||zoneId===id;let land='',st='',bt='',pin='';
  cols.forEach((c,i)=>{const pos=c.map((id,k)=>[WAF.X+i*WAF.DX+(k?(k%2?7:-7):0),WAF.Y+k*WAF.DY]);
    c.forEach((id,k)=>{const [x,y]=pos[k];land+=`<span class="waland${known(id)?'':' dim'}" style="left:${x}px;top:${y}px;${waCell(WA_IDS.indexOf(id),1)}"></span>`;bt+=wsfTile(id,x,y,act);
      if(id===zoneId&&Z){const q=wafAt([x,y],[clamp(P.x/(Z.w*TILE),.06,.94),clamp(P.y/(Z.h*TILE),.06,.94)]);pin=`<i class="wapin" style="left:${q[0].toFixed(1)}px;top:${q[1].toFixed(1)}px" aria-hidden="true"></i>`;}
      if(!k)return;const up=WA_LAND[c[k-1]]||{},dn=WA_LAND[id]||{},a=wafAt(pos[k-1],up.down||up.out||[.5,.5]),b=wafAt(pos[k],dn.in||[.5,.5]);
      // the regions on top: the stairs come out under the slab, right below the real way down; the floors: from gate to gate
      if(k===1){const o=a[0]-pos[0][0];a[1]=pos[0][1]+WAM.HH*(1-Math.abs(o)/WAM.HW)+5;}
      const d=`M${waN(a)}C${waN([a[0]+(k===1?0:16),a[1]+42])} ${waN([b[0]-20,b[1]-46])} ${waN(b)}`,ok=known(c[k-1])&&known(id)?'':' dim';
      st+=`<path d="${d}" class="wst0${ok}"/><path d="${d}" class="wst1${ok}"/>`;});});
  return `<div class="wsmwrap wafwrap"><div class="wsmscroll big waf"><div class="wafm" style="width:${W}px;height:${H}px" role="group" aria-label="Floors below"><div aria-hidden="true">${land}</div>`+
    `<svg class="wsmr" viewBox="0 0 ${W} ${H}" aria-hidden="true">${st}</svg>${bt}${pin}</div></div></div><div class="wsmkey"><span class="kf kf-easy">Easy</span><span class="kf kf-right">Right for you</span><span class="kf kf-danger">Dangerous</span><span>☁ not visited yet</span></div>`;}
PANEL_ACTS.wsfup=id=>{if(!WORLD_GRID[id])return;WSF.view=WSF.tview=WSF.mview='world';WSMAP.sel=id;if(typeof WM3!=='undefined')WM3.sel=id;WSZ.centred=null;sfx('click');refreshPanel();};
if(typeof TH!=='undefined')Object.assign(TH,{'🏟 Enter through Arena Master Vexa in Hearthvale':'🏟 เข้าได้ที่ Arena Master Vexa ใน Hearthvale','🏰 Climb up from Emberkeep 1F':'🏰 ต้องปีนขึ้นจาก Emberkeep 1F','▼ Floors below':'▼ ชั้นใต้ดิน','Waystone Shard':'ศิลาเดินทาง','“Hold the shard and picture the place. It crumbles once it carries you.”':'“ถือศิลาไว้แล้วนึกถึงที่ที่จะไป มันจะแตกสลายเมื่อพาคุณไปถึง”','Hold the shard and picture the place. It crumbles once it carries you.':'ถือศิลาไว้แล้วนึกถึงที่ที่จะไป มันจะแตกสลายเมื่อพาคุณไปถึง','⛵ By boat from Willowmere Farms':'⛵ นั่งเรือจาก Willowmere Farms'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^▼ Down the stairs in (.+)$/,(m,a)=>'▼ ลงบันไดใน '+a]);
// (v2.3.726, owner request) places the shard shows but does not go to: the arena, and the Keep above its first floor (it has to be climbed)
const wsfNoGo=id=>id==='arena'?'🏟 Enter through Arena Master Vexa in Hearthvale':/^keep[23]?$/.test(id)?'🏰 Climb up from Emberkeep 1F':'';
{const _wgN=PANEL_ACTS.waygo;PANEL_ACTS.waygo=function(id){if(id==='arena'){addLog(wsfNoGo(id),'l-bad');return;}return _wgN.apply(this,arguments);};}
function wsfDetail(id){const D=ZONES[id];if(!D)return '';const known=P.visited.includes(id),here=zoneId===id;
  const btn=here?'<div class="tclock">📍 You are here</div>':wsfNoGo(id)?`<div class="tclock">${wsfNoGo(id)}</div>`:known?`<button class="btn tctravel primary" data-act="waygo" data-arg="${id}">✦ Go · the shard crumbles</button>`:'<div class="tclock">🔒 Walk there once first</div>';
  const par=Object.keys(typeof WORLD_BRANCH!=='undefined'?WORLD_BRANCH:{}).find(k=>WORLD_BRANCH[k].includes(id));
  const x=`<div class="wsmwhere">${par?`▼ Down the stairs in ${esc(ZONES[par].name)}`:D.isle?'⛵ By boat from Willowmere Farms':''}</div>`;
  return tcCardHtml(id,[id],null,x).replace('class="tccard','class="tccard wsmcard').replace(/<button class="btn tctravel[^>]*>[^<]*<\/button>|<div class="tclock">[^<]*<\/div>/,btn);}
if(typeof PANELS!=='undefined'&&PANELS.waystone){const _pwF=PANELS.waystone;PANELS.waystone=function(){let h=_pwF.apply(this,arguments);
  const gs=wsfGroups();if(!gs.length){WSF.view='world';return h.replace(/<div class="wsmfl">[\s\S]*?<\/div>(?=<\/div><div class="wsdcol">)/,'');}
  const n=gs.reduce((a,[,ids])=>a+ids.filter(id=>P.visited.includes(id)).length,0);
  const tabs=wsfToggle(WSF.view,'wsview',n);
  const a=h.indexOf('<div class="wsmw"><div class="wsmcol">'),b=h.indexOf('</div><div class="wsdcol">');if(a<0||b<0)return h;
  const start=a+'<div class="wsmw"><div class="wsmcol">'.length;let col=h.slice(start,b).replace(/<div class="wsmfl">[\s\S]*$/,'');
  if(WSF.view==='floors'){const all=gs.flatMap(([,ids])=>ids);if(!WSF.sel||!all.includes(WSF.sel))WSF.sel=all.find(id=>P.visited.includes(id)&&id!==zoneId)||all[0];
    col=wsfMapHtml();h=h.replace(/<div id="wsDet">[\s\S]*<\/div><\/div><\/div>$/,`<div id="wsDet">${wsfDetail(WSF.sel)}</div></div></div>`);}
  return h.slice(0,start)+tabs+col+h.slice(b);};}
// (v1.64.5) one button switches between the world map and the floors: ⇄ on its left, the view you are on as its name
function wsfToggle(view,act,n){const fl=view==='floors',next=fl?'world':'floors';
  return `<div class="wsftabs over"><button type="button" class="btn wsftog${fl?' fl':''}" data-act="${act}" data-arg="${next}" aria-label="${fl?'Floors below: switch to the world map':'World map: switch to the floors below'}">`+
    `<span class="wsfarr" aria-hidden="true">⇄</span>${fl?`▼ Floors below <span class="wsn">${n}</span>`:'🗺 World map'}</button></div>`;}
PANEL_ACTS.wsview=v=>{WSF.view=v==='floors'?'floors':'world';sfx('click');refreshPanel();};
PANEL_ACTS.wsfsel=id=>{if(!ZONES[id])return;WSF.sel=id;sfx('click');refreshPanel();try{const d=panel.querySelector('#wsDet');if(d){const r=d.getBoundingClientRect();if(r.top>innerHeight-120)d.scrollIntoView({block:'nearest',behavior:'smooth'});}}catch(e){}};
if(typeof TH!=='undefined')Object.assign(TH,{'🗺 World map':'🗺 แผนที่โลก','Other places':'ที่อื่น ๆ','▼ dungeon below':'▼ มีดันเจี้ยนด้านล่าง'});
(()=>{const st=document.createElement('style');st.textContent=`
#panel .wsftabs{display:flex;gap:6px;margin:4px 0 6px}
#panel .wsftabs.over{position:relative;height:0;margin:0;z-index:7}#panel .wsftabs.over .wsftog{position:absolute;left:8px;top:14px;margin:0;min-height:34px;padding:3px 12px 3px 5px;font-size:13px;background:rgba(16,26,38,.86);border:1px solid rgba(232,194,90,.6);color:#ffe9a8;box-shadow:none}
#panel .wsftog{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 8px;min-height:38px;border-radius:20px;font-weight:800}
#panel .wsftog .wsfarr{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:rgba(232,194,90,.22);color:#ffd77a;font-size:15px}
#panel .wsmscroll.waf{background:linear-gradient(#4a86a4,#7fb0c0 calc(162px*var(--waz,1)),#5f8a48 calc(162px*var(--waz,1)),#4c7238 calc(171px*var(--waz,1)),#3a2a1c calc(171px*var(--waz,1)),#6a5442 calc(175px*var(--waz,1)),#54463c calc(344px*var(--waz,1)),#3d3634 calc(564px*var(--waz,1))) local #3d3634}
#panel .wafm{position:relative;margin:0 auto;overflow:hidden}
#panel .wafm .wft .waname{white-space:normal;text-wrap:balance;text-align:center;width:106px}
#panel .wsmscroll.waf{overflow:auto}
#panel .wsmr .wst0{stroke:#1c120a;stroke-width:9px;stroke-linecap:butt}#panel .wsmr .wst1{stroke:#c9a878;stroke-width:6px;stroke-linecap:butt;stroke-dasharray:3 2}
#panel .wsmr .wst0.dim{stroke:none}#panel .wsmr .wst1.dim{stroke:#a8a29a;stroke-width:4px;stroke-dasharray:2 6}
#panel .wfup .waname{color:#e6f2ea}
`;document.head.appendChild(st);})();
/* ---- (v1.64.4) the Waystation (Tobin) gets the Floors below tab too ----
   Tobin's fare for a place in the travel list is 60 gold per place along it. A floor costs the fare of the region it
   lies under plus 60 a floor down; the island is the Farms' fare plus 1500 for the crossing, its grotto 60 a floor more.
   (A place not in the list used to come out at -60 gold: no fare is ever below 0 now.) The keep and the arena are
   reached through their own people in Hearthvale, so Tobin's floors tab leaves them out. */
function warpFare(id){const i=ZONE_ORDER.indexOf(id);if(i>=0)return i*60;const D=ZONES[id];if(!D)return -1;
  if(id==='isles')return Math.max(0,ZONE_ORDER.indexOf('farms'))*60+1500;
  const B=typeof WORLD_BRANCH!=='undefined'?WORLD_BRANCH:{},par=Object.keys(B).find(k=>B[k].includes(id));if(!par)return -1;
  const base=warpFare(par);return base<0?-1:base+60*(D.dungeon||1);}
{const _wchF=warpCardsHtml;warpCardsHtml=function(){let h=_wchF.apply(this,arguments);
  const gs=wsfGroups().filter(([t])=>t!=='Other places');if(!gs.length){WSF.tview='world';return h;}
  const n=gs.reduce((a,[,ids])=>a+ids.filter(id=>P.visited.includes(id)).length,0),v=WSF.tview==='floors'?'floors':'world';
  const tabs=wsfToggle(v,'wstview',n);
  const a=h.indexOf('<div class="wsmwrap">'),b=h.indexOf('</div><div class="wsdcol">');if(a<0||b<0)return h;
  if(v!=='floors')return h.slice(0,a)+tabs+h.slice(a);
  const all=gs.flatMap(([,ids])=>ids);if(!WSF.tsel||!all.includes(WSF.tsel))WSF.tsel=all.find(id=>P.visited.includes(id)&&id!==zoneId)||all[0];
  const keepSel=WSF.sel;WSF.sel=WSF.tsel;const map=wsfMapHtml('wstsel',1);WSF.sel=keepSel;
  h=h.slice(0,a)+tabs+map+h.slice(b);
  return h.replace(/<div id="wsDet">[\s\S]*<\/div><\/div><\/div>$/,`<div id="wsDet">${wstDetail(WSF.tsel)}</div></div></div>`);};}
function wstDetail(id){const D=ZONES[id];if(!D)return '';const known=P.visited.includes(id),here=zoneId===id,cost=warpFare(id),poor=P.gold<cost;
  const btn=here?'<div class="tclock">📍 You are here</div>':!known?'<div class="tclock">🔒 Walk there once to unlock</div>':
    `<button class="btn tctravel${poor?'':' primary'}" data-act="warp" data-arg="${id}" ${poor?'disabled':''}>${poor?`Need ${fmt(cost)} gold`:`Travel · ${fmt(cost)} gold`}</button>`;
  const par=Object.keys(typeof WORLD_BRANCH!=='undefined'?WORLD_BRANCH:{}).find(k=>WORLD_BRANCH[k].includes(id));
  const x=`<div class="wsmwhere">${par?`▼ Down the stairs in ${esc(ZONES[par].name)}`:D.isle?'⛵ Across the sea, by boat from Willowmere Farms':''}</div>`;
  return tcCardHtml(id,[id],null,x).replace('class="tccard','class="tccard wsmcard').replace(/<button class="btn tctravel[^>]*>[^<]*<\/button>|<div class="tclock">[^<]*<\/div>/,btn);}
PANEL_ACTS.wstview=v=>{WSF.tview=v==='floors'?'floors':'world';sfx('click');refreshPanel();};
PANEL_ACTS.wstsel=id=>{if(!ZONES[id])return;WSF.tsel=id;sfx('click');refreshPanel();try{const d=panel.querySelector('#wsDet');if(d){const r=d.getBoundingClientRect();if(r.top>innerHeight-120)d.scrollIntoView({block:'nearest',behavior:'smooth'});}}catch(e){}};
/* ---- (v1.64.6) the World map window (M) gets the same ⇄ toggle: World map / Floors below ----
   The floors view shows the dungeon floors and the island as big squares grouped by where they are; a tap jumps to
   that place in the list underneath, as a square on the world map does. */
{const _wghF=worldGridHtml;worldGridHtml=function(){const h=_wghF.apply(this,arguments);if(typeof wsfGroups!=='function')return h;
  const gs=wsfGroups().filter(([t])=>t!=='Other places');if(!gs.length){WSF.mview='world';return h;}
  const n=gs.reduce((a,[,ids])=>a+ids.filter(id=>P.visited.includes(id)).length,0),v=WSF.mview==='floors'?'floors':'world',tog=wsfToggle(v,'wmview',n);
  if(v!=='floors')return tog+h;
  const keep=WSF.sel;WSF.sel=WSF.msel;const map=wsfMapHtml('wmfsel',1);WSF.sel=keep;
  return tog+map;};}
PANEL_ACTS.wmview=v=>{WSF.mview=v==='floors'?'floors':'world';sfx('click');refreshPanel();};
PANEL_ACTS.wmfsel=id=>{if(!ZONES[id])return;WSF.msel=id;for(const b of panel.querySelectorAll('.wft'))b.classList.toggle('sel',b.dataset.arg===id);PANEL_ACTS.wmgo(id);};
/* (v2.3.109, user report) phone held sideways: both sides of the Waystone Shard fit the screen. The World map switch moves up
   beside the close button, the hint goes, the picture strip and monster pictures shrink a little, the map is as tall as the
   screen allows, and the details scroll on their own with the Go button always in view at the bottom */
(()=>{const st=document.createElement('style');const K='body.touchui #panel.npcfull[data-kind="waystone"]';st.textContent=`
@media (orientation:landscape) and (max-height:520px){
  ${K}>h2{margin-bottom:6px}
  ${K} .wshint{display:none}
  ${K} .wsmscroll.big{max-height:calc(100dvh - 100px);margin:0}
  ${K} .wsmcol{top:0}
  ${K} .wsdcol{max-height:calc(100dvh - 100px);overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;border-radius:14px}
  ${K} .tcban{height:46px}${K} .tcban b{font-size:14px}
  ${K} .tcbody{gap:4px;padding:6px 9px 0}
  ${K} .tcmobs{gap:4px}
  ${K} .tccard{overflow:visible}${K} .tcban{border-radius:13px 13px 0 0;overflow:hidden}
  ${K} #wsDet [data-act="waygo"]{position:sticky;bottom:0;z-index:3;margin-top:4px;box-shadow:0 -6px 12px rgba(14,21,31,.85)}
}`;document.head.appendChild(st);})();
