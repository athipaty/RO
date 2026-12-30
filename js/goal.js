"use strict";
/* ================= where to go next =================
   A small chip under the minimap says what to do next (the pinned quest, or else the first active one, a hunting
   contract, or a job change that is ready) with the distance, and an arrow at the edge of the screen points the way:
   to the person to talk to, the nearest monster you need, or the gate to the region you need. Tap the chip for the
   quest log. Settings → Goal arrow turns both off. */
const GOAL={t:null,at:0,el:null};
const goalOn=()=>!(typeof SETS!=='undefined'&&SETS.goal===false)&&!(running&&typeof wfOn==='function'&&wfOn()&&gwField()); // (v2.3.678) in the war its own arrow leads (js/warfloors.js)
// regions and the regions next to them (gates both ways)
const ZGRAPH=(()=>{const g={};const add=(a,b)=>{if(!ZONES[a]||!ZONES[b])return;(g[a]=g[a]||new Set()).add(b);(g[b]=g[b]||new Set()).add(a);};
  for(const z in ZONES){const D=ZONES[z];for(const k in D.links||{})add(z,D.links[k]);if(D.stairs)add(z,D.stairs);}add('town','capital');return g;})();
function zoneStep(from,to){if(from===to)return to;const prev={[from]:null},q=[from];
  while(q.length){const z=q.shift();for(const n of ZGRAPH[z]||[])if(!(n in prev)){prev[n]=z;if(n===to){let s=n;while(prev[s]!==from)s=prev[s];return s;}q.push(n);}}return null;}
const mobZone=id=>Object.keys(ZONES).find(z=>(ZONES[z].mobs||[]).some(m=>m[0]===id))||null;
function npcZoneOf(key){if(typeof QNPC!=='undefined'&&QNPC[key])return QNPC[key].zone;
  const name=typeof npcName==='function'?npcName(key):key;for(const z of ['town','capital'])if(zoneCache[z]&&zoneCache[z].npcs.some(n=>n.name===name))return z;
  return /Tavi|Sela|Celestine|Oren|Garrow|Valen|Liora|Dorn/.test(name)?'capital':'town';}
// what to do next: {zone, mob | npc, text}
function goalWhat(){if(!P)return null;
  const s=typeof QS==='function'?QS():null,act=s?Object.keys(s.active):[];const id=P.track&&s&&s.active[P.track]?P.track:act[0];
  if(id){const q=QUESTS[id];
    if(qReady(id))return {zone:npcZoneOf(q.to),npc:npcName(q.to),text:`Return to ${npcName(q.to)}`};
    const o=q.obj.find(o=>objHave(id,o)<objNeed(o));
    if(o&&o.kill)return {zone:mobZone(o.kill),mob:o.kill,text:objText(id,o)};
    if(o&&o.item){const src=typeof dropSources==='function'?dropSources(o.item)[0]:null;return {zone:src?mobZone(src.id):null,mob:src&&src.id,text:objText(id,o)};}
    if(o&&o.visit)return {zone:o.visit,text:`Go to ${ZONES[o.visit].name}`};
    return {zone:npcZoneOf(q.to),npc:npcName(q.to),text:`Talk to ${npcName(q.to)}`};}
  if(P.quest&&MOBS[P.quest.mob])return {zone:mobZone(P.quest.mob),mob:P.quest.mob,text:`Contract: ${MOBS[P.quest.mob].name} ${P.quest.have}/${P.quest.need}`};
  const corvin={zone:'town',npc:'Guildmaster Corvin'};
  if(P.cls==='novice'&&P.jl>=10)return {...corvin,text:'Choose your calling with Corvin'};
  if(typeof TRIALS!=='undefined'&&TRIALS[P.cls]&&typeof JOB2_LV!=='undefined'&&P.jl>=JOB2_LV&&!P.trial)return {...corvin,text:'Corvin has a trial for you'};
  if(P.trial&&typeof trialDone==='function'&&trialDone())return {...corvin,text:'Trial done: choose your calling'};
  // the next story chapter someone is offering
  const nx=typeof qAvailable==='function'?Object.keys(QUESTS).find(k=>!QUESTS[k].daily&&qAvailable(k)):null;
  if(nx){const f=QUESTS[nx].from;return {zone:npcZoneOf(f),npc:npcName(f),text:`${npcName(f)} has a quest`};}
  return null;}
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^Fight on to Lv (\d+)$/,'สู้ต่อให้ถึงเลเวล $1']);
// (v2.3.307) a brand-new hero's first goal is a fight in the meadow (js/tutorial.js steps meadow, kill and loot), not the walk back to town
{const _gwT=goalWhat;goalWhat=function(){try{if(P&&typeof P.tut==='number'&&typeof TUT_STEPS!=='undefined'&&TUT_STEPS[P.tut]&&['walk','meadow','kill','loot','points','grow'].includes(TUT_STEPS[P.tut].k)
  &&!(typeof QS==='function'&&Object.keys(QS().active).length)&&!P.quest){let id='sproutling';
    if(zoneId==='meadow'&&typeof tutEasy==='function'){const m=tutEasy();if(m)id=m.d.id;}
    return {zone:'meadow',mob:id,text:TUT_STEPS[P.tut].k==='grow'?`Fight on to Lv ${TUT_LV}`:`Defeat 1 ${MOBS[id].name}`};}}catch(e){}return _gwT.apply(this,arguments);};}
// a point in this region to aim at
function goalPoint(w){if(!w||!w.zone||!Z)return null;
  if(w.zone!==zoneId){const step=zoneStep(zoneId,w.zone);const pt=step&&Z.portals.find(p=>p.to===step);return pt?{x:pt.x,y:pt.y,gate:ZONES[step].name}:null;}
  if(w.npc){const n=Z.npcs.find(n=>n.name===w.npc);return n?{x:n.x,y:n.y}:null;}
  if(w.mob){let best=null,bd=1e9;for(const m of mobs)if(!m.dead&&m.d.id===w.mob){const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m;}}return best?{x:best.x,y:best.y,m:best}:null;}
  return null;}
// the chip (refreshed twice a second)
function goalChip(timer){let el=GOAL.el;const boss=typeof bossNow==='function'&&running&&!!bossNow(); // (v2.3.484, user request) hidden in a boss fight so the boss bar sits higher and the boss is not covered
  const w=goalOn()&&running&&!boss?goalWhat():null;GOAL.t=w;
  if(!el){el=GOAL.el=document.createElement('button');el.id='goalChip';el.type='button';el.addEventListener('click',()=>{if(typeof QS==='function')openPanel('quests');});document.body.appendChild(el);}
  if(!w){if(!el.hidden){el.hidden=true;if(boss&&window.phoneLayout)setTimeout(window.phoneLayout,0);}return;}
  const pt=goalPoint(w);GOAL.pt=pt;const far=pt?Math.round(Math.hypot(pt.x-P.x,pt.y-P.y)/TILE):null;
  const where=w.zone&&w.zone!==zoneId?(pt&&pt.gate?` · via ${pt.gate}`:` · ${ZONES[w.zone]?ZONES[w.zone].name:''}`):far!=null&&far>3?` · ${far} m`:'';
  const html=`<span class="gi">➤</span><span class="gt">${esc(w.text)}</span><span class="gw">${esc(where)}</span>`;if(el._h!==html){el._h=html;el.innerHTML=html;}
  el.setAttribute('aria-label',w.text+where);el.hidden=false;
  // just under the minimap box, right-aligned with it
  // phones: in the free strip at the top centre (under the minimap the round buttons sit); desktop: under the minimap
  /* v1.47.1 phones: finding a free spot measures ~40 buttons and boxes (10-20 ms on a slow phone). The twice-a-second
     refresh only does it when the text or screen size changed, or every 2 s; a direct call always does it. */
  if(document.body.classList.contains('touchui')){const k=html+'|'+innerWidth+'x'+innerHeight+'|'+goalLayoutKey(),t=performance.now();
    if(!timer||k!==GOAL.pk||t-(GOAL.pt0||0)>2000){GOAL.pk=k;GOAL.pt0=t;goalPlacePhone(el);GOAL.phHide=el.hidden;}else if(GOAL.phHide)el.hidden=true;return;}
  const mb=document.getElementById('minibox');if(mb&&!mb.hidden){const r=mb.getBoundingClientRect(),top=Math.round(r.bottom+6)+'px',right=Math.round(innerWidth-r.right)+'px',mw=Math.round(Math.max(290,r.width))+'px';
    if(el.style.top!==top)el.style.top=top;if(el.style.right!==right)el.style.right=right;if(el.style.maxWidth!==mw)el.style.maxWidth=mw;}}
// phones: try a few spots (the top strip next to the menu button, under the quick buttons, under the status box,
// under the map) and take the first where the chip covers no button or box; with none free it hides (the arrow stays)
// which boxes are open or folded (class names, hidden flags, counts: reading these never makes the browser lay out)
const GOAL_KEYS=['hud','partyBox','target','quest','qtrack','minibox','log','buffs','quickL','quick','hotrows','actions','rideBtn','onlineBadge','emoR'];
function goalLayoutKey(){let k=document.body.className;for(const id of GOAL_KEYS){const e=document.getElementById(id);k+=e?'|'+e.className+(e.hidden?'h':'')+e.childElementCount:'|-';}return k;}
const GOAL_OBST='#hud,#minibox,#partyBox,#log,#onlineBadge,#menuBtn,#quick .qk,#quickL .qk,#quickL>button,#actions>.act,#hotbar .slot,#buffs .buff,#rideBtn,#emoR,#hotrows .hrow,#target,#quest,#qtrack';
function goalPlacePhone(el){const obs=[];for(const e of document.querySelectorAll(GOAL_OBST)){if(!e.getClientRects().length||e.closest('#panel'))continue;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)continue;const r=e.getBoundingClientRect();if(r.width>2&&r.height>2)obs.push(r);}
  const R=id=>{const e=document.getElementById(id);return e&&e.getClientRects().length?e.getBoundingClientRect():null;},H=34,W=Math.min(300,innerWidth-20),cands=[];
  // (v1.93.0) a phone held upright: always in the left column, under the status box (or under the party box when you
  // are in one), exactly as wide as the status box
  const hud=R('hud');if(hud&&innerHeight>innerWidth){const pb=R('partyBox'),pe=document.getElementById('partyBox'),a=pb&&pe&&!pe.hidden&&pb.height>4?pb:hud;
    const left=Math.round(hud.left)+'px',top=Math.round(a.bottom+6)+'px',w=Math.round(hud.width)+'px';
    if(el.style.left!==left)el.style.left=left;if(el.style.top!==top)el.style.top=top;if(el.style.width!==w){el.style.width=w;el.style.maxWidth=w;}if(el.style.right)el.style.right='';el.classList.add('gcol');return;}
  el.classList.remove('gcol');if(el.style.width){el.style.width='';}
  const mb=R('menuBtn'),mEl=document.getElementById('menuBtn');
  // (v2.3.2) sideways Menu sits in the right-hand row now (js/rideright.js): the quest line keeps the top-centre spot it had beside it
  if(mEl&&mEl.parentElement&&mEl.parentElement.id==='menuR'){const bf=document.getElementById('buffs'),bfr=bf&&bf.childElementCount&&bf.getClientRects().length?bf.getBoundingClientRect():null;
    cands.push({l:Math.round(Math.max(innerWidth*.42+29,bfr&&bfr.width&&bfr.top<60?bfr.right+10:0)),t:12});}
  else if(mb&&mb.top<60)cands.push({l:mb.right+8,t:Math.max(12,mb.top)});
  for(const id of ['quick','hud','minibox']){const r=R(id);if(r)cands.push({l:id==='minibox'?r.left:id==='quick'?10:r.left,t:r.bottom+6});}
  for(const c of cands){let right=Math.min(innerWidth-10,c.l+W);
    // shrink to the first thing on the right in this row
    for(const o of obs)if(o.top<c.t+H&&o.bottom>c.t&&o.left>=c.l+40&&o.left<right)right=o.left-6;
    if(right-c.l<130)continue;const box={left:c.l,top:c.t,right,bottom:c.t+H};
    if(obs.some(o=>Math.min(o.right,box.right)-Math.max(o.left,box.left)>2&&Math.min(o.bottom,box.bottom)-Math.max(o.top,box.top)>2))continue;
    const left=Math.round(c.l)+'px',top=Math.round(c.t)+'px',mw=Math.round(right-c.l)+'px';if(el.style.left!==left)el.style.left=left;if(el.style.top!==top)el.style.top=top;if(el.style.maxWidth!==mw)el.style.maxWidth=mw;if(el.style.right)el.style.right='';return;}
  el.hidden=true;}
setInterval(()=>{try{goalChip(true);}catch(e){}},500);
// the arrow: around the hero when the goal is off screen (v1.82.0: on every screen), a small bouncing marker over it when it is on screen
const GOAL_NEAR=220; // screen px from the hero within which the arrow gives way to the marker alone
{const _rG=render;render=function(){const r=_rG.apply(this,arguments);try{if(!running||!goalOn()||!P||P.dead||!GOAL.t)return r;
    let pt=GOAL.pt;if(pt&&pt.m){if(pt.m.dead)return r;pt={x:pt.m.x,y:pt.m.y};}if(!pt)return r;
    const p=proj(pt.x,pt.y),sx=p.x-camX,sy=p.y-camY-20,mT=78,mB=VH-(document.body.classList.contains('touchui')?120:90),mL=40,mR=VW-40;
    ctx.save();ctx.setTransform(DPR,0,0,DPR,0,0);
    /* (v2.3.241) on a big desktop screen the goal came on screen while still far off and the arrow left at once: now the
       marker shows over it whenever it is on screen, and the arrow stays round the hero until you are within GOAL_NEAR */
    const onS=sx>mL&&sx<mR&&sy>mT&&sy<mB,hp0=proj(P.x,P.y),far=Math.hypot(sx-(hp0.x-camX),sy-(hp0.y-camY-22))>GOAL_NEAR;
    if(onS){const b=Math.sin(now*5)*4,y=sy-34+b;ctx.fillStyle='rgba(255,207,90,.95)';ctx.strokeStyle='rgba(30,20,8,.8)';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(sx,y+10);ctx.lineTo(sx-8,y);ctx.lineTo(sx-3,y);ctx.lineTo(sx-3,y-8);ctx.lineTo(sx+3,y-8);ctx.lineTo(sx+3,y);ctx.lineTo(sx+8,y);ctx.closePath();ctx.stroke();ctx.fill();}
    /* (v1.82.0) on every screen the arrow circles close around the hero like a compass, just outside the body: on the
       screen edge it sat among the buttons and boxes and was far from where you look (upright phones had this since
       v1.21.3, at a wider ring) */
    if((!onS||far)&&!(typeof FA!=='undefined'&&FA.on)){const hp=proj(P.x,P.y),hx=hp.x-camX,hy=hp.y-camY-22,ang=Math.atan2(sy-hy,sx-hx),R=56,ax=hx+Math.cos(ang)*R,ay=hy+Math.sin(ang)*R*.78;
      const pulse=.8+.2*Math.sin(now*4),nudge=Math.sin(now*5)*2.5;ctx.translate(ax+Math.cos(ang)*nudge,ay+Math.sin(ang)*nudge*.78);ctx.rotate(ang);ctx.globalAlpha=pulse;
      ctx.fillStyle='rgba(14,18,26,.6)';ctx.beginPath();ctx.arc(-4,0,11,0,7);ctx.fill();
      ctx.fillStyle='#ffcf5a';ctx.strokeStyle='rgba(30,20,8,.9)';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(8,0);ctx.lineTo(-7,-7);ctx.lineTo(-3,0);ctx.lineTo(-7,7);ctx.closePath();ctx.stroke();ctx.fill();}
    ctx.restore();}catch(e){}return r;};}

if(typeof PANELS!=='undefined'&&PANELS.settings){const _psG=PANELS.settings;PANELS.settings=function(){const h=_psG.apply(this,arguments);
  const row=`<div class="setrow"><div class="grow"><div class="nm">Goal arrow</div><div class="ds">A chip under the map with what to do next, and an arrow pointing the way</div></div>${toggle('setgoal',goalOn(),'Goal arrow on or off')}</div>`;
  const at=h.indexOf('<div class="setrow"><div class="grow"><div class="nm">Monster card');return at<0?h+row:h.slice(0,at)+row+h.slice(at);};}
PANEL_ACTS.setgoal=()=>{SETS.goal=!goalOn();saveSets();goalChip();refreshPanel();};

if(typeof TH!=='undefined')Object.assign(TH,{'Goal arrow':'ลูกศรนำทาง','A chip under the map with what to do next, and an arrow pointing the way':'ป้ายใต้แผนที่บอกสิ่งที่ต้องทำต่อ และลูกศรชี้ทาง',
  'Goal arrow on or off':'เปิดหรือปิดลูกศรนำทาง','Choose your calling with Corvin':'เลือกอาชีพกับคอร์วิน','Corvin has a trial for you':'คอร์วินมีบททดสอบให้คุณ','Trial done: choose your calling':'บททดสอบสำเร็จ: เลือกอาชีพ'});
if(typeof TH_PAT!=='undefined')TH_PAT.unshift([/^ · via (.+)$/,' · ผ่าน $1'],[/^ · (\d+) m$/,' · $1 ม.'],[/^Go to (.+)$/,'ไปที่ $1'],[/^(.+) has a quest$/,(m,a)=>`${typeof NPC_TH!=='undefined'&&NPC_TH[a]||a} มีเควสให้`],[/^Contract: (.+) (\d+)\/(\d+)$/,'สัญญา: $1 $2/$3']);

/* ---- (v2.3.166, user request) phone held sideways: the quest line sits centred at the top, on one line ----
   It used to start at 42% of the width (so it looked off to the right) and the "via ..." part was pushed onto lines
   of its own. Now it measures the free strip between the status box and the round buttons, keeps the whole text on
   one line (a long quest name is cut with "..."), and centres itself in the screen as far as that strip allows. */
{const _gpp=goalPlacePhone;goalPlacePhone=function(el){
  const side=document.body.classList.contains('touchui')&&innerWidth>innerHeight,mEl=document.getElementById('menuBtn');
  if(!side||!mEl||!mEl.parentElement||mEl.parentElement.id!=='menuR'){el.classList.remove('gline');return _gpp.apply(this,arguments);}
  el.classList.remove('gcol');el.classList.add('gline');if(el.style.width)el.style.width='';if(el.style.right)el.style.right='';
  const T=12,H=34,mid=innerWidth/2;let L=8,R=innerWidth-8;
  // (v2.3.485, user request: at the top it covered the buffs and pushed the boss bar down onto the boss) it now sits in
  // the free space on the left, under the status box and its round buttons, as wide as the status box at most
  {const hud=document.getElementById('hud');if(hud&&hud.getClientRects().length){const hr=hud.getBoundingClientRect();let b=hr.bottom;
    for(const e of document.querySelectorAll('#onlineBadge,#partyBox,#vcHint,#quickL>button,#quickL .qk')){if(!e.getClientRects().length||e.hidden)continue;const r=e.getBoundingClientRect();if(r.height>2&&r.left<hr.right&&r.top<innerHeight*.6)b=Math.max(b,r.bottom);}
    const top=Math.round(b+8),lg=document.getElementById('log'),lr=lg&&lg.getClientRects().length?lg.getBoundingClientRect():null;
    if(!lr||lr.top>top+H+4){const room=Math.max(160,Math.round(hr.width),Math.min(300,Math.round(innerWidth*.36))); /* (v2.3.679) wide enough for the way there too: it used to run out of its box */el.style.maxWidth=room+'px';el.style.width='';el.style.left=Math.round(hr.left)+'px';el.style.top=top+'px';
      const w=Math.min(room,Math.ceil(el.getBoundingClientRect().width));el.style.width=w+'px';return;}}}
  for(const e of document.querySelectorAll(GOAL_OBST+',#menuR>*,#minibox')){if(!e.getClientRects().length||e.closest('#panel'))continue;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)continue;
    const r=e.getBoundingClientRect();if(r.width<3||r.height<3||r.top>=T+H||r.bottom<=T)continue;
    if(r.left+r.width/2<mid)L=Math.max(L,r.right+8);else R=Math.min(R,r.left-8);}
  const room=R-L;if(room<130){el.classList.remove('gline');return _gpp.apply(this,arguments);}
  el.style.maxWidth='none';el.style.left='0px';el.style.top=T+'px';const want=Math.ceil(el.getBoundingClientRect().width);
  const w=Math.min(want,room),left=Math.round(Math.min(R-w,Math.max(L,mid-w/2)));
  el.style.maxWidth=Math.floor(room)+'px';el.style.width=w+'px';el.style.left=left+'px';};}
{const st=document.createElement('style');st.textContent=`
body.touchui #goalChip.gline{flex-wrap:nowrap!important;max-height:34px!important;align-items:center!important;border-radius:999px!important;box-sizing:border-box;white-space:nowrap}
body.touchui #goalChip.gline .gt{white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto!important;min-width:40px;line-height:1.2}
body.touchui #goalChip.gline .gw{white-space:nowrap!important;flex:0 0 auto!important;max-width:none!important;overflow:visible!important;padding-left:0!important;font-size:11px!important}`;document.head.appendChild(st);}
