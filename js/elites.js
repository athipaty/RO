"use strict";
/* ================= elites, kill streaks, ultimates (v2.3.82, user request) =================
   1. Elite monsters. About 1 in 30 ordinary monsters comes with a trait. It glows in the trait's colour with a star
      over its head, is tougher, gives 4x EXP and drops more (2.5x drop chances, 3x sigils).
        Giant      4x HP, bigger, slower          Swift      2x HP, 1.6x speed, attacks faster
        Armored    3x HP, takes 40% less damage   Frenzied   2.5x HP, hits 1.7x harder
        Explosive  2x HP, blows up 0.7 s after it dies: step away from the red circle
      Online the game server picks them (center-kitchen-backend sim.js, same table) and the trait travels in the
      monster's flags (bits 7-9), so everyone sees the same elite.
   2. Kill streaks. Kills less than 4 s apart build a streak: Double Kill, Triple Kill, Rampage (5), Unstoppable (8),
      Godlike (12), Legendary (20). From the 3rd kill each one gives +3% EXP more, up to +30%.
   3. Ultimate. A ring round the Attack button fills as you fight (hits, kills, hits taken). When it is full the
      button glows gold: double-tap it (or press Q) for your family's ultimate, with a flash and its name across the
      screen. Not in town or in player fights. Others see the burst. */
const ELT={th:()=>typeof LANG!=='undefined'&&LANG==='th'};
const eT=(en,th)=>ELT.th()?th:en;

/* ---------- 1. elite monsters ---------- */
const ELITE=[null,
  {id:'giant',en:'Giant',th:'ยักษ์',col:'#ffb040',hp:4,size:1.4,spd:.85},
  {id:'swift',en:'Swift',th:'ว่องไว',col:'#7fe0ff',hp:2,spd:1.6,atkIv:1},
  {id:'armored',en:'Armored',th:'เกราะเหล็ก',col:'#c8d0e0',hp:3,armor:.6},
  {id:'frenzied',en:'Frenzied',th:'คลั่ง',col:'#ff5a48',hp:2.5,atk:1.7},
  {id:'explosive',en:'Explosive',th:'ระเบิด',col:'#ff9a30',hp:2,boom:true}];
const ELITE_CHANCE=1/30,ELITE_CACHE=new Map();
function eliteDef(base,k){const key=base.id+':'+k;if(ELITE_CACHE.has(key))return ELITE_CACHE.get(key);const e=ELITE[k];
  const d={...base,hp:Math.round(base.hp*e.hp),size:Math.round(base.size*(e.size||1)),spd:base.spd*(e.spd||1),atk:Math.round(base.atk*(e.atk||1)),atkIv:e.atkIv||base.atkIv,
    exp:Math.round(base.exp*4),jexp:Math.round((base.jexp||0)*4),drops:(base.drops||[]).map(([i,c])=>[i,Math.min(.9,c*2.5)]),
    sigChance:Math.min(.5,(base.sigChance||(typeof SIG_CHANCE!=='undefined'?SIG_CHANCE:.0005))*3),elite:k,armor:e.armor||0,boom:!!e.boom,base};
  ELITE_CACHE.set(key,d);return d;}
const eliteName=m=>{const e=m&&m.d&&ELITE[m.d.elite];return e?`${eT(e.en,e.th)} ${m.d.name}`:(m&&m.d?m.d.name:'');};
function eliteSet(m,k){const base=m.d&&m.d.base?m.d.base:m.d;if(!base)return;
  if(!k){if(m.d.elite){const f=m.hp/m.d.hp;m.d=base;m.hp=Math.max(1,Math.round(base.hp*f));}return;}
  if(m.d.elite===k)return;const f=m.d.hp?m.hp/m.d.hp:1;m.d=eliteDef(base,k);m.hp=Math.max(1,Math.round(m.d.hp*f));eliteSeen(m);}
// a monster update from the game server or the player running this region (js/combat.js)
function eliteSync(m,k){if(!m||!m.d||m.d.boss||!(k>=0&&k<ELITE.length))return;eliteSet(m,k);}
function eliteSeen(m){if(!P||!m||m.dead||Math.hypot(m.x-P.x,m.y-P.y)>520)return;const e=ELITE[m.d.elite];
  texts.push({x:m.x,y:m.y-m.d.size*2-40,txt:eT(`★ ${e.en}!`,`★ ${e.th}!`),col:e.col,size:17,t0:now,dur:1.6});
  if(typeof addLog==='function')addLog(eT(`An elite ${eliteName(m)} appears! (4x EXP, better drops)`,`${eliteName(m)} ระดับอีลิตปรากฏตัว! (EXP x4 ของดรอปดีขึ้น)`),'l-rare');}
// monsters this game runs itself (alone, or hosting the region)
{const _smEL=spawnMob;spawnMob=function(type,m,lead){const r=_smEL.apply(this,arguments);
  try{if(r&&r.d&&!r.d.boss&&!r.d.world&&!r.arena&&!r.pvp&&!r.brawl&&!r.gw&&Z&&Z.D&&!Z.D.safe&&!(typeof serverSim==='function'&&serverSim())&&!(typeof zoneHost==='function'&&zoneHost())&&Math.random()<ELITE_CHANCE)eliteSet(r,1+Math.floor(Math.random()*5));}catch(e){}
  return r;};}
// Armored: less damage taken
{const _hmEL=hurtMob;hurtMob=function(m,dmg,crit,kind){if(m&&m.d&&m.d.armor&&dmg>0)dmg=Math.max(1,Math.round(dmg*m.d.armor));return _hmEL.call(this,m,dmg,crit,kind);};}
// Explosive: a red circle, then a blast 0.7 s after it dies
{const _kmEL=killMob;killMob=function(m){const boom=m&&!m.dead&&m.d&&m.d.boom,x=m&&m.x,y=m&&m.y,atk=m&&m.d?m.d.atk:0;const r=_kmEL.apply(this,arguments);
  if(boom){const R=80;fx.push({k:'warn',x,y,r:R,t0:now,dur:.7});
    setTimeout(()=>{if(!P||!Z)return;fx.push({k:'ring',x,y,r:R,col:'#ff9a30',t0:now,dur:.45});if(typeof fxF==='function'){fxF({k:'flare',x,y,col:'#ffb040',r:70,dur:.4,h:10});fxF({k:'quake',x,y,r:R,col:'#6a3a20',dur:.5});}
      shakeUntil=Math.max(shakeUntil,now+.25);if(typeof sfx==='function')try{sfx('slam');}catch(e){}
      if(!P.dead&&Math.hypot(P.x-x,P.y-y)<=R+PR)hurtPlayer(Math.max(1,Math.round(atk*2.5)),eT('an exploding monster','มอนสเตอร์ระเบิด'));},700);}
  return r;};}
// the glow and the star
{const _dmEL=drawMob;drawMob=function(m){const e=m&&m.d&&!m.dead&&ELITE[m.d.elite];if(!e)return _dmEL.apply(this,arguments);const s=m.d.size,p=.5+.5*Math.sin(now*5+(m.ph||0));
  ctx.save();const g=ctx.createRadialGradient(m.x,m.y-s*.6,s*.3,m.x,m.y-s*.6,s*1.9);g.addColorStop(0,rgba(e.col,.32+.15*p));g.addColorStop(1,rgba(e.col,0));
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(m.x,m.y-s*.6,s*1.9,s*1.5,0,0,7);ctx.fill();
  ctx.strokeStyle=rgba(e.col,.7);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y,s*1.25+3*p,s*.55+1.5*p,0,0,7);ctx.stroke();ctx.restore();
  const r=_dmEL.apply(this,arguments);
  ctx.save();const y=m.y-s*2-14;ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3;ctx.strokeStyle='#1a1208';ctx.strokeText('★',m.x,y);ctx.fillStyle=e.col;ctx.fillText('★',m.x,y);ctx.restore();
  return r;};}

/* ---------- 2. kill streaks ---------- */
const STK={n:0,t:-9,el:null,timer:0};
const STK_NAMES=[[20,'LEGENDARY!','ตำนาน!','#ff7ad0'],[12,'GODLIKE!','ดั่งเทพ!','#c890ff'],[8,'UNSTOPPABLE!','หยุดไม่อยู่!','#ff5a48'],[5,'RAMPAGE!','อาละวาด!','#ffb040'],[3,'TRIPLE KILL!','ทริปเปิลคิล!','#ffe27a'],[2,'DOUBLE KILL!','ดับเบิลคิล!','#9fe0ff']];
const stkBonus=n=>n>=3?Math.min(.3,.03*(n-2)):0;
function stkBanner(){let el=document.getElementById('streakBanner');if(el)return el;el=document.createElement('div');el.id='streakBanner';el.setAttribute('aria-live','polite');
  const st=document.createElement('style');st.textContent=`#streakBanner{position:fixed;left:50%;top:64%;transform:translate(-50%,-50%);z-index:40;pointer-events:none;text-align:center;font-weight:900;opacity:0;transition:opacity .25s}
#streakBanner.on{opacity:1}#streakBanner .sn{font-size:34px;letter-spacing:1px;-webkit-text-stroke:2px #1a1208;paint-order:stroke fill;text-shadow:0 3px 0 #1a1208,0 0 18px currentColor;animation:stkPop .35s ease-out}
#streakBanner .sx{font-size:14px;color:#fff3c8;-webkit-text-stroke:1px #1a1208;paint-order:stroke fill;margin-top:2px}
@keyframes stkPop{0%{transform:scale(2.2);opacity:0}60%{transform:scale(.92);opacity:1}100%{transform:scale(1)}}
body.touchui #streakBanner .sn{font-size:26px}`;
  document.head.appendChild(st);document.body.appendChild(el);return el;}
function stkShow(n){const row=STK_NAMES.find(r=>n>=r[0]);if(!row)return;const exact=STK_NAMES.some(r=>r[0]===n);if(!exact&&n<20&&n%5)return; // the named steps, and every 5th after
  const el=stkBanner(),b=stkBonus(n);el.innerHTML=`<div class="sn" style="color:${row[3]}">${eT(row[1],row[2])}</div><div class="sx">${eT(`${n} kills`,`${n} ตัว`)}${b?` · +${Math.round(b*100)}% EXP`:''}</div>`;
  el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(STK.timer);STK.timer=setTimeout(()=>el.classList.remove('on'),1500);
  if(typeof sfx==='function')try{sfx(n>=12?'fanfare':n>=5?'jobup':'crit');}catch(e){}}
{const _kmST=killMob;killMob=function(m){const mine=m&&!m.dead&&(m.myDmg||0)>0&&!m.pvp&&!m.arena,d=m&&m.d;const r=_kmST.apply(this,arguments);
  if(mine){if(now-STK.t>4)STK.n=0;STK.n++;STK.t=now;stkShow(STK.n);const b=stkBonus(STK.n);
    if(b&&d&&typeof gainExp==='function'){const e=Math.round((d.exp||0)*b),j=Math.round((d.jexp||0)*b);if(e||j)gainExp(e,j);}
    ultGain(3);}
  return r;};}

/* ---------- 3. ultimates ---------- */
const ULT={budget:6,last:0,tap:0,fired:0,id:0,sent:null,
  fam:{warden:['Fortress Wall','กำแพงป้อมปราการ','#ffd76a'],shade:['Thousand Cuts','พันคมดาบ','#c890ff'],arcanist:['Meteor','อุกกาบาต','#ff8a40'],
    ranger:['Arrow Storm','พายุศร','#c8f08a'],cleric:['Judgement Light','แสงพิพากษา','#fff0a0'],forgehand:['Earthbreaker','ทุบปฐพี','#e0a050'],novice:['Big Swing','ฟาดสุดแรง','#ffffff']}};
const ultFam=()=>{const c=P&&CLASSES[P.cls];const f=c?(c.base||P.cls):'novice';return ULT.fam[f]?f:'novice';};
const ultOk=()=>P&&!P.dead&&Z&&Z.D&&!Z.D.safe&&!(typeof pvpOn==='function'&&pvpOn())&&!(typeof BRW!=='undefined'&&BRW.in);
const ultFull=()=>P&&(P.ult||0)>=100;
function ultGain(n){if(!P||!ultOk())return;const t=performance.now()/1000;ULT.budget=Math.min(6,ULT.budget+(t-ULT.last)*6);ULT.last=t;
  const g=Math.min(n,ULT.budget);if(g<=0)return;ULT.budget-=g;const was=P.ult||0;P.ult=Math.min(100,was+g);
  if(was<100&&P.ult>=100){texts.push({x:P.x,y:P.y-70,txt:eT('ULTIMATE READY!','อัลติเมทพร้อม!'),col:'#ffd76a',size:18,t0:now,dur:1.6});
    if(typeof addLog==='function')addLog(eT(`Ultimate ready: ${document.body.classList.contains('touchui')?'double-tap the Attack button':'press Q'}.`,`อัลติเมทพร้อมแล้ว: ${document.body.classList.contains('touchui')?'แตะปุ่มโจมตีสองครั้ง':'กด Q'}`),'l-good');
    if(typeof sfx==='function')try{sfx('ping');}catch(e){}}}
{const _hmUL=hurtMob;hurtMob=function(m,dmg,crit){const r=_hmUL.apply(this,arguments);if(m&&dmg>0&&!m.pvp&&!m.arena)ultGain(crit?1.4:.7);return r;};}
{const _hpUL=hurtPlayer;hurtPlayer=function(dmg){const r=_hpUL.apply(this,arguments);if(dmg>0)ultGain(2);return r;};}
// the screen flash and the name
function ultCine(name,col){let v=document.getElementById('ultFlash');if(!v){v=document.createElement('div');v.id='ultFlash';document.body.appendChild(v);
    const st=document.createElement('style');st.textContent=`#ultFlash{position:fixed;inset:0;z-index:39;pointer-events:none;opacity:0;display:flex;align-items:center;justify-content:center}
#ultFlash.on{animation:ultFl 1.1s ease-out}#ultFlash b{font-size:40px;font-weight:900;letter-spacing:2px;-webkit-text-stroke:2px #1a1208;paint-order:stroke fill;text-shadow:0 0 24px currentColor;transform:translateY(-18vh)}
@keyframes ultFl{0%{opacity:0}12%{opacity:1}70%{opacity:1}100%{opacity:0}}body.touchui #ultFlash b{font-size:30px}`;document.head.appendChild(st);}
  v.style.background=`radial-gradient(ellipse at center,rgba(0,0,0,0) 35%,${rgba(col,.28)} 75%,rgba(0,0,0,.55) 100%)`;v.innerHTML=`<b style="color:${col}">${name}</b>`;
  v.classList.remove('on');void v.offsetWidth;v.classList.add('on');}
function ultCenter(){const t=P.target&&!P.target.dead&&!P.target.dying&&Math.hypot(P.target.x-P.x,P.target.y-P.y)<320?P.target:null;
  if(t)return {x:t.x,y:t.y};let best=null,bd=300;for(const m of mobs)if(!m.dead&&!m.dying){const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;best=m;}}
  if(best)return {x:best.x,y:best.y};const u=typeof MV!=='undefined'?MV.dir:{x:1,y:0};return {x:P.x+u.x*120,y:P.y+u.y*120};}
const ULT_RUN={
  warden(){fx.push({k:'ring',x:P.x,y:P.y,r:170,col:'#ffd76a',t0:now,dur:.6});fx.push({k:'ring',x:P.x,y:P.y,r:120,col:'#fff3c0',t0:now+.1,dur:.5});
    if(typeof fxF==='function')fxF({k:'flare',x:P.x,y:P.y,col:'#ffd76a',r:110,dur:.6,h:20});
    aoe(P.x,P.y,170,m=>dealPhys(m,6+S.vit*.02,{sure:true,ail:['stun',1,2]}));buff('ultwarden',eT('Fortress','ป้อมปราการ'),8,{def:40,vit:10});},
  shade(){const home={x:P.x,y:P.y},list=mobs.filter(m=>!m.dead&&!m.dying&&Math.hypot(m.x-P.x,m.y-P.y)<280).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).slice(0,6);
    list.forEach((t,i)=>setTimeout(()=>{if(!P||P.dead||t.dead)return;const b=mvBeside(t,0),r=mvReach(P.x,P.y,b.x,b.y);P.x=r.x;P.y=r.y;P.path=[];
      if(typeof fxF==='function'){fxF({k:'crescent',x:t.x,y:t.y,ang:-2.2+i,r:30,col:'#e8c8ff',dur:.22,h:t.d.size});fxF({k:'flare',x:P.x,y:P.y,col:'#c890ff',r:26,dur:.2,h:14});}
      for(let h=0;h<3;h++)dealPhys(t,2.2+S.agi*.01,{sure:true});},i*120));
    setTimeout(()=>{if(P&&!P.dead){const r=mvReach(P.x,P.y,home.x,home.y);P.x=r.x;P.y=r.y;if(typeof fxF==='function')fxF({k:'flare',x:P.x,y:P.y,col:'#c890ff',r:30,dur:.3,h:14});}},list.length*120+80);},
  arcanist(){const c=ultCenter();fx.push({k:'warn',x:c.x,y:c.y,r:150,t0:now,dur:.8});
    setTimeout(()=>{if(!P||!Z)return;if(typeof fxF==='function'){fxF({k:'streak',x0:c.x-90,y0:c.y-320,x:c.x,y:c.y,col:'#ff8a40',w:18,dur:.25});
        setTimeout(()=>{fxF({k:'flare',x:c.x,y:c.y,col:'#ffb060',r:150,dur:.5,h:10});fxF({k:'quake',x:c.x,y:c.y,r:150,col:'#5a2a10',dur:.6});},200);}
      setTimeout(()=>{if(!P||!Z)return;shakeUntil=Math.max(shakeUntil,now+.4);fx.push({k:'ring',x:c.x,y:c.y,r:150,col:'#ff8a40',t0:now,dur:.5});aoe(c.x,c.y,150,m=>dealMag(m,12+S.int*.02,'fire'));},220);},800);},
  ranger(){const c=ultCenter();fx.push({k:'ring',x:c.x,y:c.y,r:150,col:'#c8f08a',t0:now,dur:.4});
    for(let k=0;k<10;k++)setTimeout(()=>{if(!P||!Z)return;if(typeof fxF==='function')for(let i=0;i<5;i++){const a=Math.random()*6.28,r=Math.random()*140,x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r*.6;
        fxF({k:'streak',x0:x-30,y0:y-200,x,y,col:'#e8ffd0',w:3,dur:.18});}
      aoe(c.x,c.y,150,m=>dealPhys(m,1.1+S.dex*.006,{sure:true}));},150+k*180);},
  cleric(){healP(S.maxhp*.5);if(typeof cureAll==='function')try{cureAll(true);}catch(e){}if(typeof supportCast==='function')try{supportCast('sanctuary',10);}catch(e){}
    if(typeof fxF==='function')fxF({k:'beam',x:P.x,y:P.y,col:'#fff0a0',w:70,dur:1,sun:true});
    aoe(P.x,P.y,160,m=>{fx.push({k:'pillar',x:m.x,y:m.y,t0:now,dur:.6});dealMag(m,9+S.int*.02,'holy');});},
  forgehand(){mvJump(P.x,P.y,{dur:.55,arc:95,swing:true,land:()=>{shakeUntil=Math.max(shakeUntil,now+.45);
    if(typeof fxF==='function')fxF({k:'quake',x:P.x,y:P.y,r:180,col:'#6a4a28',dur:.7});fx.push({k:'ring',x:P.x,y:P.y,r:180,col:'#e0a050',t0:now,dur:.55});
    aoe(P.x,P.y,180,m=>dealPhys(m,7+S.str*.02,{sure:true,ail:['stun',1,1.5]}));}});},
  novice(){fx.push({k:'ring',x:P.x,y:P.y,r:110,col:'#ffffff',t0:now,dur:.5});aoe(P.x,P.y,110,m=>dealPhys(m,5,{sure:true}));}};
function ultFire(){if(!ultFull()||!ultOk())return false;if(typeof MV!=='undefined'&&MV.jump)return false;if(typeof ailHeld==='function'&&ailHeld())return false;
  if(P.casting&&typeof interruptCast==='function')interruptCast();
  const f=ultFam(),[en,th,col]=ULT.fam[f];P.ult=0;ULT.fired=now;
  ultCine(eT(en,th),col);hitStop(.2);shakeUntil=Math.max(shakeUntil,now+.25);if(typeof sfx==='function')try{sfx('fanfare');}catch(e){}
  ULT.sent={i:++ULT.id,f:Object.keys(ULT.fam).indexOf(f),t:now};if(typeof NET!=='undefined'){NET.lastSent='';NET.sendT=0;}
  try{ULT_RUN[f]();}catch(e){console.error(e);}
  if(typeof addLog==='function')addLog(eT(`Ultimate: ${en}!`,`อัลติเมท: ${th}!`),'l-good');return true;}
// others see it: a burst in the family's colour and the name over the hero
{const _aoUL=typeof awOut==='function'?awOut:()=>({});awOut=function(){const r=_aoUL.apply(this,arguments)||{};if(ULT.sent&&now-ULT.sent.t<2)r.ut=[ULT.sent.i,ULT.sent.f];return r;};}
{const _aiUL=typeof awIn==='function'?awIn:()=>{};awIn=function(o,s){_aiUL.apply(this,arguments);try{
  if(Array.isArray(s.ut)){const i=+s.ut[0]||0,fresh=o.utSeen===undefined;if(i>(o.utSeen||0)){o.utSeen=i;const f=Object.keys(ULT.fam)[+s.ut[1]|0];
      if(!fresh&&f&&o.z===zoneId){const [en,th,col]=ULT.fam[f],x=o.rx!==undefined?o.rx:o.x,y=o.ry!==undefined?o.ry:o.y;
        fx.push({k:'ring',x,y,r:150,col,t0:now,dur:.6});if(typeof fxF==='function')fxF({k:'flare',x,y,col,r:90,dur:.5,h:20});texts.push({x,y:y-70,txt:eT(en,th),col,size:18,t0:now,dur:1.4});}}}
  else if(o.utSeen===undefined)o.utSeen=0;}catch(e){}};}
// the ring round the Attack button
function ultRing(){const b=document.getElementById('atkBtn');let r=document.getElementById('ultRing');
  if(!b||!P){if(r)r.hidden=true;return;}
  if(!r){r=document.createElement('div');r.id='ultRing';r.setAttribute('aria-hidden','true');document.body.appendChild(r);
    const st=document.createElement('style');st.textContent=`#ultRing{position:fixed;z-index:31;pointer-events:none;border-radius:50%;
-webkit-mask:radial-gradient(closest-side,transparent calc(100% - 6px),#000 calc(100% - 5px));mask:radial-gradient(closest-side,transparent calc(100% - 6px),#000 calc(100% - 5px))}
#ultRing.full{animation:ultPulse 1s ease-in-out infinite}@keyframes ultPulse{50%{filter:brightness(1.6) drop-shadow(0 0 6px #ffd76a)}}
#atkBtn.ultReady{box-shadow:0 0 0 2px #ffd76a,0 0 22px 6px rgba(255,215,106,.75)!important}`;document.head.appendChild(st);}
  const q=b.getBoundingClientRect(),vis=q.width>0&&q.height>0&&getComputedStyle(b).visibility!=='hidden';r.hidden=!vis;if(!vis)return;
  const pad=6,pc=Math.max(0,Math.min(100,P.ult||0));Object.assign(r.style,{left:q.left-pad+'px',top:q.top-pad+'px',width:q.width+pad*2+'px',height:q.height+pad*2+'px',
    background:`conic-gradient(#ffd76a ${pc*3.6}deg,rgba(20,14,6,.55) ${pc*3.6}deg)`});
  const full=pc>=100&&ultOk();r.classList.toggle('full',full);b.classList.toggle('ultReady',full);}
setInterval(()=>{try{ultRing();}catch(e){}},150);
// phone: a double tap on the Attack button when it glows (the first tap attacks as always)
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('#atkBtn');if(!b||!ultFull())return;const t=performance.now();
  if(t-ULT.tap<380){ULT.tap=0;if(ultFire()){ev.preventDefault();ev.stopImmediatePropagation();}}else ULT.tap=t;},true);
// keyboard: Q (R is the mount)
if(typeof KEY_ACTIONS!=='undefined'&&!KEY_ACTIONS.some(a=>a[0]==='ult')){KEY_ACTIONS.push(['ult','q','Ultimate']);if(typeof rebuildKeys==='function')rebuildKeys();}
addEventListener('keydown',ev=>{if(ev.key.toLowerCase()!=='q'||ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey)return;const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
  if(!running||!P)return;if(ultFull()){ev.preventDefault();ultFire();}});
