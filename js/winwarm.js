"use strict";
/* ================= windows open with their pictures ready (v2.3.815, owner request: "make the game play faster") =================
   Quests, Today, Skills and the job page drew every monster, skill and job picture at the moment they were first opened: up to
   a second on a slow phone. Now they are made one at a time in quiet moments after you enter the game (as js/sigilpics.js does
   for the bag). Pictures that are already there cost nothing. */
const WW={q:[],key:'',t:0,made:0};
function winWarmList(){const out=[],mob=new Set(),st=new Set(),npc=new Set(),item=new Set();
  const obj=o=>{if(!o)return;if(o.kill)mob.add(o.kill);if(o.item){item.add(o.item);if(typeof dropSources==='function')for(const m of dropSources(o.item))mob.add(m.id);}};
  const S0=CLASSES[P.cls];for(const k of S0&&S0.skills||[])if(SKILLS[k]&&!SKILL_ICON_URL[k])out.push(()=>skillIconURL(k));
  for(const k in P.skills||{})if(P.skills[k]&&SKILLS[k]&&!SKILL_ICON_URL[k]&&!(S0&&S0.skills||[]).includes(k))out.push(()=>skillIconURL(k));
  const qs=typeof QS==='function'?QS():null;
  if(qs){for(const id in qs.active||{}){const q=QUESTS[id];if(q){(q.obj||[]).forEach(obj);if(q.to)npc.add(q.to);if(q.from)npc.add(q.from);}}
    for(const id in QUESTS){const q=QUESTS[id];if(q.daily||q.job||q.road)continue;const o=(q.obj||[])[0]||{};if(o.kill)mob.add(o.kill);else if(o.item)item.add(o.item);else npc.add(q.to);} // the story's row of pictures
    const g=P.cls!=='novice'&&P.qs&&P.qs.dq;for(const id in g&&g.list||{}){const q=QUESTS[id];if(q){(q.obj||[]).forEach(o=>{obj(o);if(o.kill)st.add(o.kill);});if(q.from)npc.add(q.from);}}}
  for(const m of Object.values(MOBS))if(m.boss&&!m.gate&&!m.world&&m.lv>=P.lv-10&&m.lv<=P.lv+15)mob.add(m.id); // the bosses near your level on Today
  for(const m of mob)if(MOBS[m]&&!QPIC['m:'+m])out.push(()=>mobPicURL(m));
  for(const m of st)if(MOBS[m]&&!SIGURL[m])out.push(()=>mobStickerURL(m));
  for(const n of npc)if(!QPIC['n:'+n])out.push(()=>npcPicURL(n));
  for(const i of item)if(ITEMS[i]&&!ICON_CACHE[i])out.push(()=>itemIconURL(i));
  if(P.cls&&typeof jobPicURL==='function')for(const j of [P.cls,...(typeof jobsFrom==='function'?jobsFrom(P.cls).slice(0,6):[])])out.push(()=>jobPicURL(j));
  return out;}
function winWarmStep(){WW.t=0;if(!WW.q.length||!running||!P||document.hidden)return;
  // not in the middle of a fight or while a window is open
  if((P.target||P.casting||P.moving||(typeof BS!=='undefined'&&BS.bossOn))&&performance.now()-WW.at<60000||!panel.hidden){WW.t=setTimeout(winWarmLater,1500);return;}
  const f=WW.q.shift();try{f();WW.made++;}catch(e){}if(WW.q.length)winWarmLater();}
function winWarmLater(){const go=()=>winWarmStep();if(typeof requestIdleCallback==='function')requestIdleCallback(go,{timeout:700});else setTimeout(go,120);}
setInterval(()=>{if(window.__wwOff||typeof running==='undefined'||!running||!P||document.hidden||WW.q.length)return;
  let k='';try{k=P.cls+'|'+(P.lv/5|0)+'|'+Object.keys(P.qs&&P.qs.dq&&P.qs.dq.list||{}).join()+'|'+Object.keys(typeof QS==='function'&&QS().active||{}).join()+'|'+Object.keys(P.skills||{}).length;}catch(e){}
  if(k===WW.key)return;WW.key=k;try{WW.q=winWarmList();}catch(e){WW.q=[];}WW.at=performance.now();if(WW.q.length)setTimeout(winWarmLater,1500);},4000);
